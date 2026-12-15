module

public import EpsNetsAnalysis.Transversals.LocalSample.Exponential
public import EpsNetsAnalysis.Transversals.LocalSample.Count

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


theorem absorb (D : 0 < d) (n : ℕ) (a : 0 < u) (b : u ≤ 1) :
    (64*(1+n/(d:ℝ)))^d ≤ (64/u)^d * exp (u*n) := by
  have e : (d:ℝ) * (u*n/d) = u*n := by field_simp
  rw [←e,exp_nat_mul,←mul_pow]
  apply pow_le_pow_left₀ (by positivity)
  rw [div_mul_eq_mul_div,le_div_iff₀ a]
  have v := add_one_le_exp (u*n/d)
  rw [mul_div_assoc u] at v ⊢
  nlinarith

theorem average (P : Law I) (m : ℕ) (D : 0 < d) (hi : ∀ S ∈ H, Strict A S)
    (U : Finset I) (a : 0 < u) (b : u ≤ 1/2)
    :
    (both P m).avg (fun z => ((H.image fun S => panel (pool z) (S ∩ U)).card:ℝ)) ≤
      (64/u)^d * exp (4*m*u*mass P U) := by
  apply le_trans _ (mul_le_mul_of_nonneg_left (pool_exp P U m a.le b) (show 0 ≤ (64/u)^d by positivity))
  rw [←Law.avg_mul]
  exact Law.avg_le _ fun z => (local_count D (pool z) U hi).trans (absorb D _ a (by linarith))

end
end EpsNets3D.Transversals.LocalSample
