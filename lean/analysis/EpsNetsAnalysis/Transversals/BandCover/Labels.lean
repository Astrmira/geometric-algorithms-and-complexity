module

public import EpsNetsAnalysis.Transversals.TimeGrid.Budget

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}


/-- 优化变量为标号子集，坐标相同的不同标号各计一次。 -/
def optimum (S : J → Finset I) (r : ℕ) :=
  sInf {n : ℕ | ∃ V : Finset I,V.card=n ∧ ∀ j,r ≤ (S j).card → ∃ x ∈ V,x ∈ S j}

def band (S : J → Finset I) (A : Finset J) (i : ℕ) :=
  A.filter fun j => 2^i ≤ (S j).card ∧ (S j).card < 2*2^i

theorem in_band {a : J} : a ∈ band S A i ↔
    a ∈ A ∧ 2^i ≤ (S a).card ∧ (S a).card < 2*2^i := mem_filter

theorem index (u : 0 < n) (m : n ≤ N) (v : N < 2^L) :
    ∃ i ∈ range L,2^i ≤ n ∧ n < 2*2^i := by
  have a := Nat.pow_log_le_self 2 u.ne'
  have h : Nat.log 2 n < L := by
    by_contra! r
    have t := Nat.pow_le_pow_right (by decide : 0 < 2) r
    omega
  refine ⟨_,mem_range.mpr h,a,?_⟩
  rw [←pow_succ']
  exact Nat.lt_pow_succ_log_self (by decide) _

def covers (S : J → Finset I) (A : Finset J) := ∀ a,∃ b ∈ A,S b=S a

theorem finite [Fintype I] (S : J → Finset I) : ∃ A,covers S A := by
  let T := {s // s ∈ Set.range S}
  have r : ∀ t : T,∃ j,S j=t.val := fun t => t.property
  choose f p using r
  refine ⟨univ.image f,fun a => ?_⟩
  let x : T := ⟨S a,a,rfl⟩
  exact ⟨f x,mem_image_of_mem _ (mem_univ _),p x⟩

def used (L r : ℕ) := (range L).filter fun i => r ≤ 2*2^i

theorem combine [DecidableEq I] {V : ℕ → Finset I}
    (g : covers S A) (m : ∀ j,(S j).card ≤ N) (l : N < 2^L)
    (a : ∀ i ∈ range L,∀ j ∈ band S A i,∃ x ∈ V i,x ∈ S j) (p : 0 < r) :
    optimum S r ≤ ∑ i ∈ used L r,(V i).card := by
  apply le_trans _ (card_biUnion_le (s:=used L r) (t:=V))
  apply Nat.sInf_le
  refine ⟨_,rfl,fun j u => ?_⟩
  obtain ⟨k,b,c⟩ := g j
  obtain ⟨i,h,d,e⟩ := index (p.trans_le u) (m j) l
  have s : k ∈ band S A i := in_band.mpr ⟨b,by rw [c];exact ⟨d,e⟩⟩
  obtain ⟨x,y,z⟩ := a _ h _ s
  exact ⟨x,mem_biUnion.mpr ⟨i,mem_filter.mpr ⟨h,u.trans e.le⟩,y⟩,c ▸ z⟩

end
end EpsNets3D.Transversals.BandCover
