module

public import EpsNetsAnalysis.Transversals.LocalSample.Tail

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


def budget (d : ℕ) (K W : ℝ) := 128*(1+log (scale d K*W))

theorem scale_one (d : ℕ) (h : 1 ≤ K) : 1 ≤ scale d K :=
  one_le_pow₀ (by linarith)

theorem budget_one (d : ℕ) (h : 1 ≤ K) (b : 1 ≤ t) : 1 ≤ budget d K t := by
  unfold budget
  linarith [log_nonneg (one_le_mul_of_one_le_of_one_le (scale_one d h) b)]

theorem trials (P : Law I) (D : 0 < d) (hi : ∀ S ∈ H, Strict A S)
    (hs : 0 < s) (k : 1 ≤ K) (v : mass P U ≤ K*s) (b : 1 ≤ t)
    (len : budget d K t ≤ m*s) :
    (iid m P).pr (Miss P (H.image fun S => S ∩ U) s) ≤ 1/t := by
  have bt := budget_one d k b
  have mp : 0 < m := Nat.pos_of_ne_zero fun e => by simp [e] at len; linarith
  have st := one_le_mul_of_one_le_of_one_le (scale_one d k) b
  have t0 : 0 < t := by linarith
  have inc : scale d K*t ≤ exp (m*s/128) := by
    rw [←log_le_iff_le_exp (by linarith : 0 < scale d K*t)]
    unfold budget at len
    linarith
  apply le_of_mul_le_mul_right _ (exp_pos (m*s/128))
  apply (tail P D hi mp hs k v).trans
  have r := mul_le_mul_of_nonneg_left inc (by positivity : 0 ≤ 1/t)
  rw [mul_left_comm,one_div,inv_mul_cancel₀ t0.ne',mul_one] at r
  rwa [one_div]


end
end EpsNets3D.Transversals.LocalSample
