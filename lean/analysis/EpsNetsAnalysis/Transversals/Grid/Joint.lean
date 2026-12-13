module

public import EpsNetsAnalysis.Transversals.Grid.Lower
public import EpsNetsAnalysis.Transversals.Shallow.Lifts

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Substitution
variable {α ρ : Type} {R : ρ → α → Prop} {N k d : ℕ} {t : ℝ}

theorem upper_4 (T : 1 ≤ t) : Shallow.upper 4 t ≤ 640*(t*(1+Real.log t)) := by
  have p : 0 < t := by linarith
  have g := Real.log_le_sub_one_of_pos (Shallow.ell_pos T)
  unfold Shallow.ell at g
  have c : Real.log (4*t) = 2*Real.log 2 + Real.log t := by
    rw [Real.log_mul (by norm_num) p.ne',Real.log_four_eq]
  unfold Shallow.upper
  norm_num
  have e := mul_le_mul_of_nonneg_left g p.le
  nlinarith [mul_le_mul_of_nonneg_left Real.log_two_lt_d9.le p.le,
    congrArg (t*·) c,mul_nonneg p.le (Real.log_nonneg T)]

theorem H_upper [Infinite α] (a : 0 < N) (b : 0 < k) (r : Shallow.Lifted R 4)
    (t : ℝ) (T : 1 ≤ t) (eq : 1/t = (k:ℝ)/N) :
    (H R N k:ℝ) ≤ 640 * profile N t := by
  obtain ⟨P,c,f⟩ := H_witness R a b
  have e := r.minimum (le_refl 4) T (P := P) (card_pos.mp (a.trans_eq c.symm))
  rw [eq,f] at e
  unfold profile
  rcases le_total (N:ℝ) (t*(1+Real.log t)) with h|h
  · rw [min_eq_left h]
    linarith [(Nat.cast_le.mpr (H_cap R a b) : (H R N k:ℝ) ≤ N),Nat.cast_nonneg (α := ℝ) N]
  rw [min_eq_right h]
  exact e.trans (upper_4 T)

/-- 整数门槛的联合估计。两个常数与样本大小和门槛无关。 -/
theorem joint [Infinite α] (a : 0 < k) (b : k ≤ N)
    (f : Multiple R) (h : Shallow.Lifted R 4) :
    profile N ((N:ℝ)/k) / 32 ≤ (H R N k:ℝ) ∧
    (H R N k:ℝ) ≤ 640 * profile N ((N:ℝ)/k) := by
  have p := a.trans_le b
  have T : 1 ≤ (N:ℝ)/k := (one_le_div (by positivity : 0 < (k:ℝ))).mpr (by exact_mod_cast b)
  have eq : 1/((N:ℝ)/k) = (k:ℝ)/N := by rw [one_div,inv_div]
  exact ⟨H_lower p a b f _ T eq,H_upper p a h _ T eq⟩

theorem joint_balls (a : 0 < k) (b : k ≤ N) :
    profile N ((N:ℝ)/k) / 32 ≤ (H (ContinuousBall3.contains (F := ℝ)) N k:ℝ) ∧
    (H (ContinuousBall3.contains (F := ℝ)) N k:ℝ) ≤ 640 * profile N ((N:ℝ)/k) :=
  joint a b multiple_balls Shallow.balls

theorem joint_ellipses (a : 0 < k) (b : k ≤ N) :
    profile N ((N:ℝ)/k) / 32 ≤ (H (ContinuousAxisEllipse2.contains (F := ℝ)) N k:ℝ) ∧
    (H (ContinuousAxisEllipse2.contains (F := ℝ)) N k:ℝ) ≤ 640 * profile N ((N:ℝ)/k) :=
  joint a b multiple_ellipses Shallow.ellipses

end
end EpsNets3D.Transversals.Grid
