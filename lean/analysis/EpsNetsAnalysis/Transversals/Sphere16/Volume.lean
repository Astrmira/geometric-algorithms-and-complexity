module

public import EpsNetsAnalysis.Transversals.Sphere16.Caps

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Polar16
open MeasureTheory Metric
open scoped ENNReal
variable {d : ℕ} {A : Finset (Space d)} {x y u : Space d}

theorem cover (p : 0 < d) (g : Strict A)
    (h : ∀ u : Space d, ‖u‖ = 1 → ∃ v ∈ A, 1/2 ≤ inner ℝ u v) :
    ball 0 1 ⊆ ⋃ v ∈ A, ball (center v) radius := by
  intro x e
  have j : ‖x‖ < 1 := by simpa [mem_ball] using e
  apply Set.mem_iUnion₂.mpr
  by_cases z : x = 0
  · let f := EuclideanSpace.basisFun (Fin d) ℝ
    obtain ⟨v,m,_⟩ := h (f ⟨0,p⟩) (f.orthonormal.1 _)
    exact ⟨v,m,centered j (g.unit v m) (by simp [z])⟩
  obtain ⟨v,m,a⟩ := h _ (axis_norm z)
  refine ⟨v,m,centered j (g.unit v m) ?_⟩
  rw [axis,real_inner_smul_left,←div_eq_inv_mul,le_div_iff₀ (norm_pos_iff.mpr z)] at a
  linarith

theorem count (c : ball 0 1 ⊆ ⋃ v ∈ A, ball (center v) radius) :
    1 ≤ (A.card:ℝ)*radius^d := by
  borelize (Space d)
  let μ : Measure (Space d) := Measure.addHaar
  have a := (measure_mono (μ:=μ) c).trans (measure_biUnion_finset_le A (fun v => ball (center v) radius))
  simp only [μ.addHaar_ball_of_pos _ radius_pos,finrank_euclideanSpace_fin,sum_const,
    nsmul_eq_mul,←mul_assoc] at a
  have s := measure_ball_pos μ (0 : Space d) zero_lt_one
  have z : (1 : ℝ≥0∞) ≤ A.card * ENNReal.ofReal (radius^d) := by
    apply (ENNReal.mul_le_mul_iff_left s.ne' measure_ball_lt_top.ne).mp
    rwa [one_mul]
  have u := ENNReal.toReal_mono (show (A.card:ℝ≥0∞)*ENNReal.ofReal (radius^d) ≠ ⊤ from
    ENNReal.mul_ne_top (by simp) ENNReal.ofReal_ne_top) z
  rwa [ENNReal.toReal_one,ENNReal.toReal_mul,ENNReal.toReal_natCast,
    ENNReal.toReal_ofReal (pow_nonneg radius_pos.le _)] at u

theorem strict_code (p : 0 < d) :
    ∃ A : Finset (Space d),Strict A ∧ (√((4:ℝ)/3))^d ≤ A.card := by
  obtain ⟨A,g,h⟩ := maximal d
  have c := count (cover p g h)
  have e : √((4:ℝ)/3) = 1/radius := by
    rw [radius,one_div,←sqrt_inv];norm_num
  refine ⟨A,g,?_⟩
  rwa [e,div_pow,one_pow,div_le_iff₀ (pow_pos radius_pos _)]

theorem kissing_lower (p : 0 < d) :
    (d:ℝ)/2 * log (4/3) ≤ log (kappa d) := by
  obtain ⟨A,g,q⟩ := strict_code p
  have c := log_le_log (by positivity) (q.trans (Nat.cast_le.mpr g.spherical.le))
  rw [log_pow,log_sqrt (by norm_num : (0:ℝ)≤4/3)] at c
  unfold Shared.kappa
  linarith

end
end EpsNets3D.Transversals.Sphere16
