module

public import EpsNetsAnalysis.Transversals.Proof17.Euler
public import EpsNetsAnalysis.Transversals.Remaining.RecordColor

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

def peak (v : A → Space 3) (S : Finset A) : Set Score :=
  {a | (∀ i ∈ S, ∀ j ∈ S, a (v i) = a (v j)) ∧ a ∈ strict v S}

def facet (v : A → Space 3) (S : Finset A) : Prop := (peak v S).Nonempty

omit [DecidableEq A] in
theorem peak_wall (v : A → Space 3) (h : p ∈ S) :
    peak v S = (wall v p S : Set Score) ∩ strict v S := by
  ext x
  change (_ ∧ _) ↔ x ∈ wall v p S ∧ _
  rw [wall_sub]
  refine and_congr_left fun _ => ⟨fun t i hi => in_level.mpr (t i hi p h),?_⟩
  exact fun t i hi j hj => (in_level.mp (t hi)).trans (in_level.mp (t hj)).symm

omit [DecidableEq A] in
theorem peak_value (g : General v univ) (h : p ∈ S) (b : S.card ≤ 4) :
    cells (signs v) (test (peak v S)) = (-1:ℝ)^(4-S.card) * flag (facet v S) := by
  have t : Reads (signs v) Set.univ (strict v S) :=
    fun _ _ _ _ c r i m j n => (c _ (belongs v i j)).2.mp (r i m j n)
  have r : Reads (signs v) Set.univ (peak v S) := by
    rw [peak_wall v h]
    exact fun _ hx _ hy c l => ⟨wall_read v p S hx hy c l.1,t hx hy c l.2⟩
  have d : Patch (wall v p S) (peak v S) := by
    rw [peak_wall v h]
    simpa using (whole (wall v p S)).both (strict_open v S)
  have e := wall_dim g h b
  rw [value _ d r,mass,show Module.finrank ℝ (wall v p S) = 4-S.card by omega]
  unfold flag facet
  split <;> simp

omit [DecidableEq A] in
theorem peak_level (h : AtRank v a 1 p) (ne : S.Nonempty) :
    a ∈ peak v S ↔ S = level v a p := by
  have m (i : A) : a (v i) ≤ a (v p) := by
    by_contra! t
    have := card_pos.mpr (show (topAt v p a).Nonempty from ⟨i,in_top.mpr t⟩)
    have := h.1
    omega
  constructor
  · rintro ⟨t,w⟩
    obtain ⟨i,u⟩ := ne
    have r : p ∈ S := by
      by_contra e
      exact (m i).not_gt (sub_pos.mp (w p e i u))
    ext j
    exact ⟨fun l => in_level.mpr (t j l p r),fun l => by
      by_contra z
      exact (in_level.mp l).not_lt (sub_pos.mp (w j z p r))⟩
  rintro rfl
  refine ⟨fun _ x _ y => (in_level.mp x).trans (in_level.mp y).symm,fun i l j y => ?_⟩
  exact sub_pos.mpr ((lt_of_le_of_ne (m i) (mt in_level.mpr l)).trans_eq (in_level.mp y).symm)

omit [DecidableEq A] in
theorem no_peak_zero (v : A → Space 3) (ne : S.Nonempty) (lt : S.card < Fintype.card A) :
    (0 : Score) ∉ peak v S := by
  intro h
  obtain ⟨i,m⟩ := ne
  obtain ⟨j,_,n⟩ := exists_mem_notMem_of_card_lt_card
    (show S.card < (univ : Finset A).card by simpa using lt)
  simpa using h.2 j n i m

end
end EpsNets3D.Transversals.Records.Fan
