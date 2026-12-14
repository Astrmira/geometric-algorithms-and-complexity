module

public import EpsNetsAnalysis.Transversals.Remaining.MomPower

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

theorem chooseR (n s t : ℕ) (h : n = s+t) :
    (n.choose s:ℝ) = factR n / (factR s * factR t) := by
  subst n
  rw [eq_div_iff (mul_pos (factR_pos _) (factR_pos _)).ne',← mul_assoc]
  unfold factR
  have e := Nat.choose_mul_factorial_mul_factorial (Nat.le_add_right s t)
  rw [Nat.add_sub_cancel_left] at e
  exact_mod_cast e

theorem triple_choose (a b : ℕ) :
    ((a+1+(b+2)).choose 3:ℝ) * ((a+b).choose a:ℝ) =
    ((a+1+(b+2)).choose (a+1):ℝ) * ((a:ℝ)+1) * (b+2) * (b+1)/6 := by
  rw [chooseR _ _ (a+b) (by omega),chooseR _ _ b rfl,chooseR _ _ (b+2) rfl,
    show factR 3 = 6 by norm_num [factR,Nat.factorial],
    factR_step a,factR_step (b+1),factR_step b]
  push_cast
  have := factR_pos a
  have := factR_pos b
  have := factR_pos (a+b)
  field_simp
  ring

theorem triple_first (r k : ℕ) :
    ((r+3+(k+2)).choose 3:ℝ) * ((r+k+2).choose (r+2):ℝ) =
    ((r+3+(k+2)).choose (r+3):ℝ) * ((r:ℝ)+3) * (k+2) * (k+1)/6 := by
  have a := triple_choose (r+2) k
  rw [show r+2+k = r+k+2 by omega] at a
  push_cast at a
  rw [a]
  ring

theorem triple_second (r k : ℕ) :
    ((r+3+(k+2)).choose 3:ℝ) * ((r+k+2).choose (r+1):ℝ) =
    ((r+3+(k+2)).choose (r+3):ℝ) * ((r:ℝ)+3) * (r+2) * (k+2)/6 := by
  have a := triple_choose (k+1) (r+1)
  rw [show k+1+1+(r+1+2) = r+3+(k+2) by omega,
      show k+1+(r+1) = r+k+2 by omega] at a
  have s (n i j : ℕ) (h : n = i+j) : n.choose i = n.choose j := by
    rw [← Nat.choose_symm (show i ≤ n by omega),show n-i = j by omega]
  rw [s _ (k+1) (r+1) (by omega),s _ (k+1+1) (r+3) (by omega)] at a
  push_cast at a
  rw [a]
  ring

end
end EpsNets3D.Transversals.Records
