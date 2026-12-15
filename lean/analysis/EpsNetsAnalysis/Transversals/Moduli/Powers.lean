module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Analysis.SpecialFunctions.Pow.Real

@[expose] public section

namespace EpsNets3D.Transversals.Moduli
noncomputable section
open scoped Classical
open Finset Real

variable {a b p q m d C r t : ℝ}

def dominated (f g : ℝ → ℝ) :=
  ∃ C r : ℝ, 0 < C ∧ 0 < r ∧ ∀ t, 0 < t → t ≤ r → f t ≤ C * g t

theorem power_test : dominated (fun t => t^a) (fun t => t^p) ↔ p ≤ a := by
  constructor
  · rintro ⟨K,δ,hk,hd,h⟩
    by_contra! ha
    let s := ((K+1)⁻¹)^((p-a)⁻¹)
    let t := min δ s
    have hs : 0 < s := by unfold s; positivity
    have ht : 0 < t := lt_min hd hs
    have hw := h t ht (min_le_left _ _)
    have m : t^(p-a) ≤ (K+1)⁻¹ := by
      calc
        _ ≤ s^(p-a) := rpow_le_rpow ht.le (min_le_right ..) (sub_nonneg.mpr ha.le)
        _ = _ := rpow_inv_rpow (by positivity) (sub_ne_zero.mpr ha.ne')
    have o : t^p ≤ t^a * (K+1)⁻¹ := by
      simpa [← rpow_add ht] using mul_le_mul_of_nonneg_left m (rpow_nonneg ht.le a)
    have l : t^p*(K+1) ≤ t^a := (le_div_iff₀ (by positivity : 0 < K+1)).mp
      (by rwa [div_eq_mul_inv])
    linarith [rpow_pos_of_pos ht p]
  · intro h
    exact ⟨1,1,by norm_num,by norm_num,fun t ht hd => by
      simpa only [one_mul] using rpow_le_rpow_of_exponent_ge ht hd h⟩

theorem power_comp :
    dominated (fun t => (t^(m-d)*t^a)^b) (fun t => t^p) ↔ p ≤ b*(m+a-d) := by
  have eqn (t : ℝ) (ht : 0 < t) : (t^(m-d)*t^a)^b = t^(b*(m+a-d)) := by
    rw [← rpow_add ht,← rpow_mul ht.le]
    ring_nf
  rw [← power_test]
  unfold dominated
  constructor <;> rintro ⟨K,δ,hk,hd,h⟩ <;> refine ⟨K,δ,hk,hd,fun t ht hδ => ?_⟩
  · dsimp only
    rw [← eqn t ht]
    exact h t ht hδ
  · dsimp only
    rw [eqn t ht]
    exact h t ht hδ

def slow (t : ℝ) : ℝ := t * (1 - log t)

theorem slow_fails : ¬ dominated slow (fun t => t) := by
  rintro ⟨C,δ,hc,hd,h⟩
  let t := min δ (exp (-C))
  have ht : 0 < t := lt_min hd (exp_pos _)
  have hh := h t ht (min_le_left ..)
  have he : log t ≤ -C := by
    simpa only [log_exp] using log_le_log ht (show t ≤ exp (-C) from min_le_right ..)
  have hh' : 1 - log t ≤ C := by
    apply le_of_mul_le_mul_left _ ht
    rw [mul_comm t C]
    exact hh
  linarith

theorem linear_test : dominated (fun t => t) (fun t => t) := by
  exact ⟨1,1,by norm_num,by norm_num,fun _ _ _ => by simp⟩

end
end EpsNets3D.Transversals.Moduli
