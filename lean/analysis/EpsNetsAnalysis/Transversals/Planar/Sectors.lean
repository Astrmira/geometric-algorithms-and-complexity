module

public import EpsNetsAnalysis.Transversals.Navigation.Sweep
public import Mathlib.Analysis.SpecialFunctions.Complex.Arg

@[expose] public section

namespace EpsNets3D.Transversals.Planar
noncomputable section
open scoped Classical
open Finset

open Real

variable {I : Type} {x : I → ℂ} {S G : Finset I} {i j : I}

/-- 选定的起始方向为零，半开的六个扇区避免重复计数端点。 -/
def phase (u v : ℂ) : ℝ :=
  if v.arg < u.arg then v.arg-u.arg+2*π else v.arg-u.arg

theorem phase_range (u v : ℂ) : 0 ≤ phase u v ∧ phase u v < 2*π := by
  have h := Complex.arg_lt_arg_add_two_pi u v
  have g := Complex.arg_lt_arg_add_two_pi v u
  unfold phase
  split <;> constructor <;> linarith

theorem cos_phase (u v w : ℂ) :
    cos (phase u v - phase u w) = cos (v.arg-w.arg) := by
  unfold phase
  split_ifs
  · congr 1; ring
  · rw [show v.arg-u.arg+2*π-(w.arg-u.arg) = v.arg-w.arg+2*π by ring,cos_add_two_pi]
  · rw [show v.arg-u.arg-(w.arg-u.arg+2*π) = v.arg-w.arg-2*π by ring,cos_sub_two_pi]
  · congr 1; ring

theorem cos_limit {u v : ℂ} (hu : u ≠ 0) (hv : v ≠ 0)
    (h : ‖u‖ ≤ ‖v‖) (b : ¬dist u v < ‖v‖) :
    cos (u.arg-v.arg) ≤ 1/2 ∧
    (‖u‖ < ‖v‖ → cos (u.arg-v.arg) < 1/2) := by
  have p := norm_pos_iff.mpr hu
  have q := norm_pos_iff.mpr hv
  rw [dist_eq_norm,not_lt] at b
  have e : ‖u‖^2 = u.re*u.re + u.im*u.im := by
    rw [← Complex.normSq_eq_norm_sq,Complex.normSq_apply]
  have f : ‖v‖^2 = v.re*v.re + v.im*v.im := by
    rw [← Complex.normSq_eq_norm_sq,Complex.normSq_apply]
  have g : ‖v‖^2 ≤ (u.re-v.re)*(u.re-v.re)+(u.im-v.im)*(u.im-v.im) := by
    have t := pow_le_pow_left₀ q.le b 2
    rwa [← Complex.normSq_eq_norm_sq (u-v),Complex.normSq_apply,Complex.sub_re,Complex.sub_im] at t
  have a : 2*(u.re*v.re+u.im*v.im) ≤ ‖u‖^2 := by nlinarith only [e,f,g]
  rw [cos_sub,Complex.cos_arg hu,Complex.cos_arg hv,Complex.sin_arg,Complex.sin_arg]
  constructor
  · field_simp
    nlinarith only [a,mul_le_mul_of_nonneg_left h p.le]
  · intro lt
    field_simp
    nlinarith only [a,mul_lt_mul_of_pos_left lt p]

theorem apart {t : ℝ} (h : cos t ≤ 1/2) : π/3 ≤ |t| := by
  by_contra! b
  have h' := cos_lt_cos_of_nonneg_of_le_pi (abs_nonneg t)
    (show π/3 ≤ π by linarith [pi_pos]) b
  rw [cos_abs,cos_pi_div_three] at h'
  exact (not_lt.mpr h) h'

theorem interior {u v : ℂ} (h : cos (u.arg-v.arg) < 1/2) :
    π/3 < phase u v ∧ phase u v < 5*(π/3) := by
  have q : cos (phase u v) < 1/2 := by
    have e := cos_phase u v u
    rw [show phase u u=0 by simp [phase],sub_zero,show v.arg-u.arg = -(u.arg-v.arg) by ring,
      cos_neg] at e
    exact e.trans_lt h
  have hr := phase_range u v
  constructor
  · by_contra! h'
    have z := cos_le_cos_of_nonneg_of_le_pi hr.1 (show π/3 ≤ π by linarith [pi_pos]) h'
    rw [cos_pi_div_three] at z
    exact q.not_ge z
  · by_contra! h'
    have z := cos_le_cos_of_nonneg_of_le_pi (show 0 ≤ 2*π-phase u v by linarith [hr.2])
      (show π/3 ≤ π by linarith [pi_pos]) (show 2*π-phase u v ≤ π/3 by linarith)
    rw [cos_pi_div_three,cos_two_pi_sub] at z
    exact q.not_ge z

theorem sectors {f : I → ℝ} {k : ℕ}
    (span : ∀ i ∈ S, 0 ≤ f i ∧ f i < k*(π/3))
    (sep : ∀ i ∈ S, ∀ j ∈ S, i ≠ j → π/3 ≤ |f i - f j|) : S.card ≤ k := by
  let a := π/3
  have p : 0 < a := by unfold a; positivity
  let bin := fun i => ⌊f i/a⌋₊
  have hb (i) (m : i ∈ S) : (bin i:ℝ)*a ≤ f i ∧ f i < ((bin i:ℝ)+1)*a := by
    exact ⟨(le_div_iff₀ p).mp (Nat.floor_le (div_nonneg (span i m).1 p.le)),
      (div_lt_iff₀ p).mp (Nat.lt_floor_add_one _)⟩
  rw [← card_range k]
  apply card_le_card_of_injOn bin
  · intro i m
    exact mem_range.mpr ((Nat.floor_lt (div_nonneg (span i m).1 p.le)).mpr
      ((div_lt_iff₀ p).mpr (span i m).2))
  intro i hi j hj e
  have h := hb i hi
  have g := hb j hj
  rw [e] at h
  by_contra ne
  have := sep i hi j hj ne
  change a ≤ |f i - f j| at this
  exact (not_lt.mpr this) (abs_lt.mpr ⟨by linarith,by linarith⟩)

end
end EpsNets3D.Transversals.Planar
