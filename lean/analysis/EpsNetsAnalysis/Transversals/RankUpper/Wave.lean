module

public import EpsNetsAnalysis.Transversals.RankUpper.Kernel

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

def span4 (t w : ℕ) := 4^(t-w)
def gridM (D w : ℕ) := 4 * 2^w * D
def powerK (t w : ℕ) := 16 * span4 t w * (w+1)
def wave (n D t : ℕ) := ∏ w ∈ range (t+1),kernel n (gridM D w) ^ powerK t w

theorem grid_pos (p : 0 < D) (w : ℕ) : 0 < gridM D w := by unfold gridM;positivity

theorem four_mul (u : w ≤ t) : span4 t w * 4^w = 4^t := by
  rw [span4,←pow_add,Nat.sub_add_cancel u]

theorem grid_sq (u : w ≤ t) : gridM D w ^ 2 * span4 t w = 16 * D^2 * 4^t := by
  rw [gridM,mul_pow,mul_pow,←pow_mul,mul_comm w 2,pow_mul,←four_mul u]
  norm_num;ring

theorem grid_sum (t : ℕ) :
    (∑ w ∈ range (t+1),(w+1)*2^(t-w)) + (t+3) = 4*2^t := by
  induction t with
  | zero => simp
  | succ t ih =>
    have e : (∑ w ∈ range (t+1),(w+1)*2^(t+1-w)) =
        2 * ∑ w ∈ range (t+1),(w+1)*2^(t-w) := by
      rw [mul_sum]
      apply sum_congr rfl
      intro i h
      have := mem_range.mp h
      rw [show t+1-i=t-i+1 by omega,pow_succ]
      ring
    rw [sum_range_succ,e,pow_succ,Nat.sub_self,pow_zero]
    omega

theorem grid_deg (u : w ≤ t) :
    powerK t w * gridM D w = 64 * D * 2^t * ((w+1)*2^(t-w)) := by
  have q : 2^t = 2^(t-w)*2^w := by rw [←pow_add,Nat.sub_add_cancel u]
  rw [powerK,gridM,span4,show 4=2*2 from rfl,mul_pow,q]
  ring

theorem wave_deg (n D t : ℕ) : (wave n D t).natDegree ≤ 256*D*4^t := by
  apply (natDegree_prod_le ..).trans
  calc
    _ ≤ ∑ w ∈ range (t+1),64*D*2^t*((w+1)*2^(t-w)) := by
      apply sum_le_sum
      intro w h
      rw [←grid_deg (Nat.le_of_lt_succ (mem_range.mp h))]
      exact natDegree_pow_le.trans (Nat.mul_le_mul_left _ (kernel_deg ..))
    _ ≤ 64*D*2^t*(4*2^t) := by
      rw [←mul_sum]
      exact Nat.mul_le_mul_left _ (by have := grid_sum t;omega)
    _ = _ := by rw [show 4=2*2 from rfl,mul_pow];ring

theorem wave_zero (n t : ℕ) (p : 0 < D) : (wave n D t).eval 0 = 1 := by
  rw [wave,eval_prod]
  exact prod_eq_one fun w _ => by rw [eval_pow,kernel_zero _ (grid_pos p _),one_pow]

end
end EpsNets3D.Transversals.Rank
