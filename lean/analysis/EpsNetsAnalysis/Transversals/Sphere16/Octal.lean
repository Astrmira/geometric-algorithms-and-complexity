module

public import EpsNetsAnalysis.Transversals.Sphere16.Rate

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Polar16
open MeasureTheory Metric
open scoped ENNReal
variable {d : ℕ} {A : Finset (Space d)} {x y u : Space d}

open Navigation16 Fusion16
variable {N : ℕ}

theorem octal_gain (p : 0 < d) :
    log Oct16.base / log 2 * (d:ℝ)^2 / 32 ≤ (1-1/4)*leading d (kappa d) := by
  have a : Oct16.base ≤ (4:ℝ)/3 := by norm_num [Oct16.base,Oct16.mean,Oct16.average,Oct16.ratio]
  have e := log_le_log (zero_lt_one.trans Oct16.base_bounds.1) a
  have x : 0 ≤ log (4/3) := log_nonneg (by norm_num)
  have y : log Oct16.base / log 2 ≤ 2*log (4/3) := by
    rw [div_le_iff₀ (show 0 < log 2 by linarith [log_floor])]
    nlinarith only [e,mul_le_mul_of_nonneg_left log_floor x]
  have u := mul_le_mul_of_nonneg_right y (sq_nonneg (d:ℝ))
  have v := mul_le_mul_of_nonneg_left (kissing_lower p) (Nat.cast_nonneg (α:=ℝ) d)
  unfold leading
  linarith only [u,v,mul_nonneg x (sq_nonneg (d:ℝ))]

theorem joint_octal :
    ∃ T : ℝ, 8 ≤ T ∧ ∀ {d N : ℕ},T ≤ d → T ≤ N →
      Example d N (kappa d) (min (log Oct16.base / log 2 * (d:ℝ)^2 / 32)
        (log N / log 2 / 8)) ((N:ℝ)^285) := by
  obtain ⟨T,c,h⟩ := Window16.uniform_both (by norm_num : (0:ℝ)<1/4)
  refine ⟨T,c,?_⟩
  intro d N p q
  apply (h p q).2.2.mono le_rfl _ le_rfl
  rw [totalBase,mul_min_of_nonneg _ _ (by norm_num : (0:ℝ)≤1-1/4)]
  exact min_le_min (octal_gain (by have := value_two c p;omega))
    (binary_size (by have := value_two c q;omega))

end
end EpsNets3D.Transversals.Sphere16
