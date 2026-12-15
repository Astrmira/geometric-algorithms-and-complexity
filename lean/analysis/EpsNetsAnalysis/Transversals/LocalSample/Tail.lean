module

public import EpsNetsAnalysis.Transversals.LocalSample.Average
public import EpsNetsAnalysis.Transversals.LocalSample.Miss

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


def scale (d : ℕ) (K : ℝ) := (32768*K)^d

/-- 只为局部支撑中出现的迹付出代价。 -/
theorem tail (P : Law I) (D : 0 < d) (hi : ∀ S ∈ H, Strict A S) (hm : 0 < m)
    (hs : 0 < s) (k : 1 ≤ K) (v : mass P U ≤ K*s) :
    (iid m P).pr (Miss P (H.image fun S => S ∩ U) s) * exp (m*s/128) ≤ scale d K := by
  let u := 1/(512*K)
  have k0 : 0 < K := by linarith
  have a : 0 < u := by unfold u; positivity
  have b : u ≤ 1/2 := by unfold u; rw [div_le_iff₀ (by positivity)];linarith
  have e : 64/u = 32768*K := by unfold u; field_simp;ring
  have r := miss_pool P (H.image fun S => S ∩ U) hm hs
  simp only [image_image,Function.comp_def] at r
  have p := r.trans (average P m D hi U a b)
  rw [e,show (m:ℝ)*s/64=m*s/128+m*s/128 by ring,exp_add,←mul_assoc] at p
  apply le_of_mul_le_mul_right _ (exp_pos (m*s/128))
  apply p.trans
  apply mul_le_mul_of_nonneg_left _ (by positivity)
  rw [exp_le_exp]
  apply (mul_le_mul_of_nonneg_left v (show 0 ≤ 4*m*u by positivity)).trans_eq
  unfold u
  field_simp
  ring


end
end EpsNets3D.Transversals.LocalSample
