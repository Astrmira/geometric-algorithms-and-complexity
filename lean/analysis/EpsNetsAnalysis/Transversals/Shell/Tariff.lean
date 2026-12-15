module

public import EpsNetsAnalysis.Transversals.Shell.Late

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}


theorem nonnegative (m : 0 < M) (p : 1 ≤ (D:ℝ)) (u : 1 ≤ w) (c : 0 ≤ h)
    (k : 0 < K₀) (v : K₀ ≤ K) (d b P₀ L : ℕ) :
    0 ≤ lateFee d b P₀ D L M w h K K₀ := by
  have u₁ : 0 < w := by linarith
  have k₁ := k.trans_le v
  have a := ShortWindows.rate_pos d b
  have l : 1 ≤ w*4*3*D*256 :=
    one_le_mul_of_one_le_of_one_le (one_le_mul_of_one_le_of_one_le (by linarith) p) (by norm_num)
  have q := Adaptive.price_pos d (length b) P₀ l (one_le_exp_iff.mpr k.le)
  unfold lateFee unitFee fee windowFee ShortWindows.lateFee Cross.rate Drops.allowance
  positivity

end
end EpsNets3D.Transversals.Shell
