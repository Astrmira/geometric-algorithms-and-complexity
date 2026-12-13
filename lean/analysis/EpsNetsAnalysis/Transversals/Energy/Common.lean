module

public import EpsNetsAnalysis.Transversals.Energy.Balance

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

/-- 反演后，每组至多 d 个目标由同一个点严格覆盖。 -/
def Common (P : Finset H) :=
  ∀ A ⊆ P,A.card ≤ finrank ℝ H → ∃ y ∈ P,∀ u ∈ A,edge u y

omit [FiniteDimensional ℝ H] in
theorem Common.big (h : Common P) (s : A ⊆ P) (a : (0:H) ∈ convexHull ℝ (A:Set H)) :
    finrank ℝ H < A.card := by
  by_contra! l
  obtain ⟨y,_,g⟩ := h _ s l
  have e : (A:Set H) ⊆ {x | (0:ℝ) < (Flat.polar y).f x} := by
    intro i v
    exact (sq_nonneg ‖i‖).trans_lt (g i v)
  have f := convexHull_min e (convex_halfSpace_gt (Flat.polar y).f.isLinear 0) a
  change 0 < (Flat.polar y).f 0 at f
  simp at f

theorem Common.base (h : Common P) (s : A ⊆ P) (a : (0:H) ∈ convexHull ℝ (A:Set H))
    (b : A.card ≤ finrank ℝ H+1) :
    A.card=finrank ℝ H+1 ∧ AffineIndependent ℝ ((↑) : A → H) := by
  obtain ⟨B,t,_,e,u⟩ := simplex a
  have l := h.big (t.trans s) u
  have c : B=A := eq_of_subset_of_card_le t (by omega)
  subst B
  exact ⟨by omega,e⟩

theorem Common.balanced (h : Common P) (s : A ⊆ P) (a : (0,R) ∈ hull A)
    (b : A.card ≤ finrank ℝ H+1) (d : 2 ≤ finrank ℝ H)
    (v : ∀ i ∈ P, i ≠ 0) :
    ∃ w : A → ℝ,Balance ((↑) : A → H) w R := by
  obtain ⟨w,g,l,z,e⟩ := expand a
  have p : (0:H) ∈ convexHull ℝ (A:Set H) := Finset.mem_convexHull'.mpr ⟨w,g,l,z⟩
  obtain ⟨c,k⟩ := h.base s p b
  have y : Fintype.card A = finrank ℝ H + 1 := by rw [Fintype.card_coe,c]
  have pos (i) (f : i ∈ A) : 0 < w i := by
    by_contra! t
    have r := t.antisymm (g i f)
    have q : (0:H) ∈ convexHull ℝ (↑(A.erase i):Set H) := by
      refine Finset.mem_convexHull'.mpr ⟨w,fun _ j => g _ (mem_of_mem_erase j),?_,?_⟩ <;>
        simp [sum_erase_eq_sub f,r,l,z]
    have j := h.big ((erase_subset ..).trans s) q
    have := card_erase_lt_of_mem f
    omega
  refine ⟨fun i => w i.val,fun i => pos _ i.property,?_,?_,?_,?_,fun _ n => span_eq k y n,by omega⟩
  · exact (sum_attach A w).trans l
  · exact (sum_attach A (fun i => w i • i)).trans z
  · exact (sum_attach A (fun i => w i*‖i‖^2)).trans e
  rw [←e]
  exact sum_pos (fun i f => mul_pos (pos _ f) (sq_pos_of_pos (norm_pos_iff.mpr (v _ (s f)))))
    (card_pos.mp (by omega))

end
end EpsNets3D.Transversals.Energy
