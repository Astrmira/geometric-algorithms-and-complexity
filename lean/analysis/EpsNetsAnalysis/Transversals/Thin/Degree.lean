module

public import EpsNetsAnalysis.Transversals.Thin.Shadow

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]

def star (M : V → X → Prop) (I : Finset V) (k : ℕ) (i : V) :=
  (sides M I k).filter (fun B => i ∈ B)

def neighbors (M : V → X → Prop) (I : Finset V) (k : ℕ) (i : V) :=
  insert i ((star M I k i).biUnion id)

theorem degree_sum (M : V → X → Prop) (I : Finset V) (k : ℕ) :
    ∑ i ∈ I, (star M I k i).card = (sides M I k).card * 2 := by
  have eq (i : V) : (star M I k i).card =
      ∑ B ∈ sides M I k, if i ∈ B then 1 else 0 := by simp [star]
  simp_rw [eq]
  rw [sum_comm]
  calc
    _ = ∑ _ ∈ sides M I k, 2 := by
      apply sum_congr rfl
      intro B h
      obtain ⟨u,w⟩ := mem_powersetCard.mp (mem_filter.mp h).1
      simp [inter_eq_right.mpr u,w]
    _ = _ := by simp

theorem Simple.low (h : Simple M L) (e : I.Nonempty) (a : 0 < k) :
    ∃ i ∈ I, (star M I k i).card ≤ 8*L*k := by
  by_contra! w
  have b := sum_lt_sum_of_nonempty e w
  rw [sum_const,smul_eq_mul,degree_sum] at b
  linarith only [b,h.shadow I a]

theorem neighbors_small (t : (star M I k i).card ≤ 8*L*k) :
    (neighbors M I k i).card ≤ 16*L*k+1 := by
  have w : ((star M I k i).biUnion id).card ≤ ∑ _ ∈ star M I k i, 2 := by
    apply card_biUnion_le.trans
    apply sum_le_sum
    intro B r
    exact (mem_powersetCard.mp (mem_filter.mp (mem_filter.mp r).1).1).2.le
  rw [sum_const,smul_eq_mul] at w
  exact (card_insert_le ..).trans (by linarith)

theorem neighbors_in (q : E ∈ small M I k) (p : i ∈ E) :
    E ⊆ neighbors M I k i := by
  intro j r
  by_cases n : j=i
  · exact n ▸ mem_insert_self _ _
  have g : ({j,i} : Finset V) ⊆ E := insert_subset r (singleton_subset_iff.mpr p)
  have v : ({j,i} : Finset V) ∈ star M I k i := by
    exact mem_filter.mpr ⟨mem_filter.mpr ⟨mem_powersetCard.mpr
      ⟨g.trans (sub (mem_filter.mp q).1),by simp [n]⟩,E,q,g⟩,by simp⟩
  exact mem_insert_of_mem (mem_biUnion.mpr ⟨_,v,by simp⟩)

theorem neighbors_sub (p : i ∈ I) : neighbors M I k i ⊆ I := by
  apply insert_subset p
  intro j r
  obtain ⟨B,v,h⟩ := mem_biUnion.mp r
  exact (mem_powersetCard.mp (mem_filter.mp (mem_filter.mp v).1).1).1 h

open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]

theorem Simple.exact (g : Simple M L) (a : 0 < k) (I : Finset V) :
    (exactRows M I k).card ≤ I.card*(16*L*k+2)^9 := by
  induction I using Finset.strongInductionOn with
  | _ I ih =>
    rcases eq_empty_or_nonempty I with b|b
    · subst I
      have e : exactRows M ∅ k = ∅ := by
        apply eq_empty_iff_forall_notMem.mpr
        intro E r
        obtain ⟨p,w⟩ := mem_filter.mp r
        have q := subset_empty.mp (sub p)
        simp [q,a.ne] at w
      simp [e]
    obtain ⟨i,h,t⟩ := g.low b a
    let T := neighbors M I k i
    have r : exactRows M I k ⊆ exactRows M (I.erase i) k ∪ views M T := by
      intro E p
      obtain ⟨v,w⟩ := mem_filter.mp p
      by_cases j : i ∈ E
      · have q : E ∩ T ∈ views M T := view_cut v (neighbors_sub h)
        rw [inter_eq_left.mpr (neighbors_in (mem_filter.mpr ⟨v,w.le⟩) j)] at q
        exact mem_union_right _ q
      have q := view_cut v (erase_subset i I)
      have s : E ⊆ I.erase i := fun z m => mem_erase.mpr
        ⟨fun u => j (u ▸ m),sub v m⟩
      rw [inter_eq_left.mpr s] at q
      exact mem_union_left _ (mem_filter.mpr ⟨q,w⟩)
    have z := ih _ (erase_ssubset h)
    have u : (views M T).card ≤ (16*L*k+2)^9 :=
      (g.growth _).trans (Nat.pow_le_pow_left (Nat.add_le_add_right (neighbors_small t) 1) _)
    have e := (card_le_card r).trans ((card_union_le _ _).trans (Nat.add_le_add z u))
    rw [←Nat.succ_mul,Nat.succ_eq_add_one,card_erase_add_one h] at e
    exact e

end
end EpsNets3D.Transversals.Thin
