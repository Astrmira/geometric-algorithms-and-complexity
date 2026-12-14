module

public import EpsNetsAnalysis.Transversals.SwitchLine.Scales

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


/-- 从每段增量减去四角误差，便得到严格超可加性。允许空段保留这一负常数。 -/
structure Increment (Q : ℕ → ℕ → ℝ) (K M : ℝ) : Prop where
  lower : ∀ a b,a ≤ b → -K ≤ Q a b
  upper : ∀ a b,a ≤ b → Q a b ≤ M*((b:ℝ)-a)
  split : ∀ a b c,a ≤ b → b ≤ c → Q a b+Q b c ≤ Q a c

def line (Q : ℕ → ℕ → ℝ) (a B : ℕ) := Q a (a+B)/(B:ℝ)

def energy (M : ℝ) (Q : ℕ → ℕ → ℝ) (a B : ℕ) :=
  (B:ℝ)*(M-line Q a B)^2

def start (a B i : ℕ) := a+i*B

theorem start_mono (a B : ℕ) : Monotone (start a B) :=
  fun _ _ e => Nat.add_le_add_left (Nat.mul_le_mul_right B e) _

@[simp] theorem start_zero (a B : ℕ) : start a B 0=a := by simp [start]
@[simp] theorem start_next (a B i : ℕ) : start a B (i+1)=start a B i+B := by
  simp [start,add_mul,add_assoc]

theorem line_mul (q : 0 < B) (Q : ℕ → ℕ → ℝ) (a : ℕ) :
    (B:ℝ)*line Q a B = Q a (a+B) := mul_div_cancel₀ _ (by positivity)

theorem Increment.ceiling (h : Increment Q K M) (a : ℕ) (q : 0 < B) :
    line Q a B ≤ M := by
  rw [line,div_le_iff₀ (by positivity)]
  simpa using h.upper a (a+B) (by omega)

theorem Increment.floor (h : Increment Q K M) (a : ℕ) (q : 0 < B) (r : K ≤ B) :
    -1 ≤ line Q a B := by
  rw [line,le_div_iff₀ (by positivity)]
  linarith only [r,h.lower a (a+B) (by omega)]

theorem Increment.top (h : Increment Q K M) (a : ℕ) (q : 0 < B) (r : K ≤ B) :
    energy M Q a B ≤ (B:ℝ)*(M+1)^2 :=
  mul_le_mul_of_nonneg_left (pow_le_pow_left₀
    (sub_nonneg.mpr (h.ceiling a q)) (by linarith [h.floor a q r]) 2) (Nat.cast_nonneg _)

theorem Increment.tile (h : Increment Q K M) (a B : ℕ) (p : 0 < n) :
    ∑ i ∈ range n,Q (start a B i) (start a B i+B) ≤ Q a (start a B n) := by
  induction n, p using Nat.le_induction with
  | base => simp
  | succ k _ ih =>
    rw [sum_range_succ,start_next]
    apply (add_le_add_left ih _).trans
    exact h.split _ _ _ (Nat.le_add_right ..) (by omega)

theorem Increment.sum_lines (h : Increment Q K M) (a : ℕ) (b : 0 < B) (p : 0 < n) :
    (∑ i ∈ range n,(B:ℝ)*line Q (start a B i) B) ≤
      (↑(n*B):ℝ)*line Q a (n*B) := by
  simp only [line_mul b,line_mul (Nat.mul_pos p b)]
  exact h.tile a B p

end
end EpsNets3D.Transversals.TimeGrid
