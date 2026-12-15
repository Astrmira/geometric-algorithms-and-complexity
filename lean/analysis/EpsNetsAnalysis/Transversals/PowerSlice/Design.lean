module

public import EpsNetsAnalysis.Transversals.Rim.Total

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}


structure Design where
  L : ℕ
  D : ℕ
  R : ℕ
  Q : ℕ
  M : ℝ
  K : ℝ
  K₀ : ℝ
  W : ℝ
  h : ℝ
  H : ℝ
  H₀ : ℝ

/-- 窗口、纵向格和时间估计共同使用的参数。L 同时界定标号数和频带总数。 -/
structure Fit (c : Design) (b N : ℕ) (w : ℝ) : Prop where
  rad : 0 < b
  labels : N ≤ 2^c.L
  regime : Cross.Regime N c.D c.L c.M c.K c.W (w*2*2*2*3*4*3) c.h
  threshold : 1 ≤ w
  slack : ShortWindows.slack (length b) c.L c.D ≤ c.h
  slack_pos : 0 < c.h
  small : 0 < c.K₀
  large : c.K₀ ≤ c.K
  size : 0 < c.R
  layers : c.L < c.Q*c.R
  early : 0 ≤ c.H
  early_bound : (c.L+1:ℝ)*(c.Q*((2^c.R : ℕ):ℝ)) ≤ exp c.H
  border_bound : Drops.allowance (Rim.depth b) c.D (exp (-c.K)) ≤ exp c.H₀
  border : 0 ≤ c.H₀

variable {c : Design}

theorem Fit.pos (a : Fit c b N w) : 0 < w := zero_lt_one.trans_le a.threshold

theorem Fit.depth_pos (a : Fit c b N w) : 0 < c.D := by exact_mod_cast a.regime.nonempty

theorem Fit.shrink (a : Fit c b N w) (u : 1 ≤ τ) (v : τ ≤ w) : Fit c b N τ := by
  have l : τ*2*2*2*3*4*3 ≤ w*2*2*2*3*4*3 := by linarith
  exact {a with
    regime := {a.regime with
      scale := by linarith
      thin := (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left l
        (by norm_num : (0:ℝ) ≤ 4)) (Nat.cast_nonneg c.D)).trans a.regime.thin}
    threshold := u}

def Design.fee (c : Design) (d b : ℕ) (w : ℝ) :=
  windowFee d b c.L c.M (w*2) c.h 4 +
    Rim.totalFee d b c.L c.D c.L c.Q c.M (w*2) c.h c.H c.H₀ c.K c.K₀

end
end EpsNets3D.Transversals.PowerSlice
