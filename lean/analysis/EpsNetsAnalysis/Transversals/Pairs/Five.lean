module

public import EpsNetsAnalysis.Transversals.Pairs.Connected

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A T : Finset E} {a b x y z c : E}

theorem Exact.shrink (w : Exact P A) {n : ℕ} (hn : 0 < n) (h : n ≤ A.card) :
    ∃ T ⊆ A, T.card = n ∧ Exact P T := by
  induction A using Finset.strongInductionOn with
  | _ A ih =>
    by_cases e : A.card = n
    · exact ⟨A,Subset.rfl,e,w⟩
    obtain ⟨c,d⟩ := w.separate
    obtain ⟨x,i,m⟩ := A.exists_max_image (dist c) (card_pos.mp (hn.trans_le h))
    have l : n ≤ (A.erase x).card := by rw [card_erase_of_mem i];omega
    have v : Exact P (A.erase x) := by
      refine drop_contact (c:=c) ((erase_subset _ _).trans w.1)
        (card_pos.mp (hn.trans_le l)) (notMem_erase _ _) ?_ ?_
      · intro y j
        unfold gap
        nlinarith [m y (mem_erase.mp j).2,dist_nonneg (x:=c) (y:=y)]
      intro z j k f
      exact d x i z j (fun g => k (mem_erase.mpr ⟨f,g⟩))
    obtain ⟨T,r,g⟩ := ih (A.erase x) (erase_ssubset i) v l
    exact ⟨T,r.trans (erase_subset ..),g⟩

def Resists (P : Finset E) (m : ℕ) :=
  ∀ S ⊆ P, S.card ≤ m → ∃ A, Exact P A ∧ 3 ≤ A.card ∧ Disjoint S A

def Five (P : Finset E) := ∀ S ⊆ P, S.card = 5 → ∃ T ⊆ S, T.card = 3 ∧ Exact P T

theorem five (n : P.card = 16) (h : Resists P 11) : Five P := by
  intro S i e
  obtain ⟨A,v,a,d⟩ := h (P \ S) sdiff_subset
    (by rw [card_sdiff_of_subset i,n,e])
  obtain ⟨T,s,b,g⟩ := v.shrink (by decide : 0 < 3) a
  refine ⟨T,?_,b,g⟩
  intro x j
  by_contra f
  exact disjoint_left.mp d (mem_sdiff.mpr ⟨v.1 (s j),f⟩) (s j)

theorem neighbour (aT : a ∈ T) (t : T.card = 3) (h : Exact P T) :
    ∃ b ∈ T, b ≠ a ∧ Exact P {a,b} := by
  obtain ⟨b,x,k,e⟩ := card_eq_two.mp
    (show (T.erase a).card=2 from by rw [card_erase_of_mem aT,t])
  have q : T = {a,b,x} := by rw [← e,insert_erase aT]
  have g : a ∉ ({b,x} : Finset E) := by rw [← e];simp
  simp only [mem_insert,mem_singleton,not_or] at g
  rw [q] at h ⊢
  rcases connected g.1 g.2 k.symm h with l|r
  · exact ⟨b,by simp,Ne.symm g.1,l⟩
  exact ⟨x,by simp,Ne.symm g.2,r⟩

def Missing (P : Finset E) (x y : E) := ¬ Exact P {x,y}

theorem Missing.symm (h : Missing P x y) : Missing P y x := by
  unfold Missing
  rw [Finset.pair_comm]
  exact h

/-- 两个公共缺失邻点迫使原三元组在全样本上可截取。 -/
theorem forced (h : Five P) (i : a ∈ P) (j : b ∈ P) (n : a ≠ b)
    (s : A ⊆ P) (k : A.card = 3) (p : a ∉ A) (q : b ∉ A)
    (o : ∀ x ∈ A, Missing P x a ∧ Missing P x b) : Exact P A := by
  have w : insert a (insert b A) ⊆ P := insert_subset i (insert_subset j s)
  have f : (insert a (insert b A)).card = 5 := by
    rw [card_insert_of_notMem (by simp [n,p]),card_insert_of_notMem q,k]
  obtain ⟨T,r,l,u⟩ := h _ w f
  have m : ∃ z ∈ T, z ∈ A := by
    by_contra! bad
    have y : T ⊆ {a,b} := by
      intro z g
      simpa [bad z g] using r g
    have small := card_le_card y
    rw [card_pair n,l] at small
    omega
  obtain ⟨z,t,v⟩ := m
  obtain ⟨x,i',d,c⟩ := neighbour t l u
  have hx : x ∈ A := by
    rcases mem_insert.mp (r i') with rfl|b'
    · exact ((o z v).1 c).elim
    rcases mem_insert.mp b' with rfl|b'
    · exact ((o z v).2 c).elim
    exact b'
  have cover : T ⊆ A := by
    intro y j'
    by_contra hy
    have nt : T = {y,x,z} := by
      symm
      apply eq_of_subset_of_card_le
      · exact insert_subset j' (insert_subset i' (singleton_subset_iff.mpr t))
      have ka : ({y,x,z} : Finset E).card=3 := card_eq_three.mpr
        ⟨y,x,z,(ne_of_mem_of_not_mem hx hy).symm,(ne_of_mem_of_not_mem v hy).symm,d,rfl⟩
      rw [ka,l]
    obtain ⟨v',hv',e',f'⟩ := neighbour j' l u
    rw [nt] at hv'
    have hv : v' ∈ A := by simp at hv';grind
    rcases mem_insert.mp (r j') with rfl|b'
    · exact (o v' hv).1.symm f'
    rcases mem_insert.mp b' with rfl|g
    · exact (o v' hv).2.symm f'
    exact hy g
  rwa [← eq_of_subset_of_card_le cover (by omega)]

end
end EpsNets3D.Transversals.Pairs
