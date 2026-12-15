module

public import EpsNetsAnalysis.Transversals.Proof17.ExactCosts

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem one_far (h : 2 ≤ z) :
    (∫ x in (2:ℝ)..z, x*roof x) ≤ 5/1000 := by
  have u : 0 < z := by linarith
  have r : 0 ∉ Set.uIcc 2 z := by rw [Set.uIcc_of_le h];simp
  have e : Set.EqOn (fun x => x*roof x) (fun x => 48/25 * x^(-7:ℤ)) (Set.uIcc 2 z) := by
    rw [Set.uIcc_of_le h]
    intro x p
    have t : 0 < x := by linarith [p.1]
    dsimp only
    norm_num [past p.1,high_end]
    field_simp
    ring
  rw [intervalIntegral.integral_congr e,intervalIntegral.integral_const_mul,
    integral_zpow (Or.inr ⟨by decide,r⟩)]
  norm_num
  linarith only [show 0 ≤ (z^6)⁻¹ by positivity]

theorem one_bound (u : 0 ≤ z) :
    (∫ x in (0:ℝ)..z, x*roof x) ≤ 5989/1000 := by
  have c : Continuous (fun x => x * roof x) := continuous_id'.mul roof_ct
  rcases le_total z 2 with p|p
  · refine (intervalIntegral.integral_mono_interval le_rfl u p ?_
      (c.intervalIntegrable _ _)).trans (one_small.trans (by norm_num))
    filter_upwards [ae_restrict_mem measurableSet_Ioc] with x v
    exact mul_nonneg v.1.le (roof_nn x)
  rw [← intervalIntegral.integral_add_adjacent_intervals
    (c.intervalIntegrable 0 2) (c.intervalIntegrable 2 z)]
  linarith only [one_far p,one_small]

theorem two_bound (u : 98/80 ≤ z) :
    287/100 ≤ ∫ x in (0:ℝ)..z, x^2*roof x := by
  refine two_big.trans (intervalIntegral.integral_mono_interval le_rfl (by norm_num) u
    ?_ (((continuous_id'.fun_pow 2).mul roof_ct).intervalIntegrable _ _))
  exact ae_of_all _ fun x => mul_nonneg (sq_nonneg _) (roof_nn _)

theorem large_bound (u : 98/80 ≤ z) : 2/3*z^3*roof z ≤ 78/100 := by
  have v : 0 < z := by linarith
  rcases le_total z 2 with t|t
  · obtain ⟨i,p,h,l,r⟩ := cell_exists (m:=98) (by decide) (by simpa) t
    have w := roof_down (show (i:ℝ)/80 ≤ z by linarith)
    rw [at_node h] at w
    refine (mul_le_mul (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ v.le ?_ 3)
      (by norm_num)) w (roof_nn _) (by positivity)).trans (large_node p h)
    linarith
  rw [past t,high_end]
  have e := pow_le_pow_left₀ (by norm_num) t 5
  field_simp
  linarith only [e]

end
end EpsNets3D.Transversals.Records.Large
