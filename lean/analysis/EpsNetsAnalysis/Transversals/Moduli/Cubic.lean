module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Moduli
noncomputable section
open scoped Classical
open Finset

variable {x y b B κ : ℝ}

def input (D a b κ x : ℝ) := -D*x^3 - a*x^2 + b*x - κ*b^2
def code (β c d X : ℝ) := -(β^2)*X^3+β*X^2+c*X+d

theorem inverse_code (D a : ℝ) (hB : 0 < B) (hx : 0 < x) :
    code (b/B) (-κ*a) (-κ^2*B*D) (κ*B/x) =
    κ^2*B/x^3 * input D a b κ x := by
  unfold code input
  field_simp
  ring

theorem inverse_test (D a : ℝ) (h : 0 < b) (hb : b < B) (hx : 0 < x) (hk : 0 < κ) :
    0 < b/B ∧ b/B < 1 ∧
    (κ^2*B/x^3 * y < code (b/B) (-κ*a) (-κ^2*B*D) (κ*B/x) ↔ y < input D a b κ x) := by
  have hB := h.trans hb
  rw [inverse_code _ _ hB hx]
  exact ⟨by positivity,(div_lt_one hB).mpr hb,mul_lt_mul_iff_right₀ (by positivity)⟩

theorem copies (D a r : ℝ) (hr : 0 < r) :
    r^2 * input D a b κ (x/r) = input (D/r) a (r*b) κ x := by
  unfold input
  field_simp

def liftY (G J w H l X Y : ℝ) :=
  w*(l*X)+(G-H*l)*(l*X)^2+(J+H)*(l*X)^3+H*l^3*Y

def jet (G J w H l β c d X : ℝ) :=
  H*l^3*d+(w+H*l^2*c)*(l*X)+(G+H*l*(β-1))*(l*X)^2+(J+H*(1-β^2))*(l*X)^3

theorem jet_identity (G J w H l β c d X Y e : ℝ) :
    jet G J w H l β c d X + e - liftY G J w H l X Y =
    H*l^3*(code β c d X-Y)+e := by
  unfold jet liftY code
  ring

theorem robust_test (G J w H l β c d X Y e : ℝ)
    (hH : 0 < H) (hl : 0 < l) (he : |e| < H*l^3*|code β c d X-Y|) :
    (liftY G J w H l X Y < jet G J w H l β c d X+e ↔ Y < code β c d X) ∧
    (jet G J w H l β c d X+e < liftY G J w H l X Y ↔ code β c d X < Y) := by
  have t : 0 < H*l^3 := by positivity
  have eqn := jet_identity G J w H l β c d X Y e
  rcases le_total Y (code β c d X) with h|h
  · rw [abs_of_nonneg (sub_nonneg.mpr h)] at he
    have hp := (abs_lt.mp he).1
    have hw := pos_of_mul_pos_right ((abs_nonneg _).trans_lt he) t.le
    exact ⟨iff_of_true (by linarith) (by linarith),iff_of_false (by linarith) h.not_gt⟩
  rw [abs_of_nonpos (sub_nonpos.mpr h)] at he
  have hp := (abs_lt.mp he).2
  have hw := pos_of_mul_pos_right ((abs_nonneg _).trans_lt he) t.le
  exact ⟨iff_of_false (by linarith) h.not_gt,iff_of_true (by linarith) (by linarith)⟩

end
end EpsNets3D.Transversals.Moduli
