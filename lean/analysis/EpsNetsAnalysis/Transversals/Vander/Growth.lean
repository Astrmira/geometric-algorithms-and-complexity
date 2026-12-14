module

public import EpsNetsAnalysis.Transversals.Vander.Matrix

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def size (b : ℕ) := ∑ i : Fin (b+1),∑ j : Fin (b+1),|table b i j|
def bound (b : ℕ) := (b:ℝ)+1+size b

theorem size_nonneg (b : ℕ) : 0 ≤ size b := by unfold size;positivity

theorem row (b : ℕ) (i : Fin (b+1)) :
    ∑ j : Fin (b+1),|table b i j| ≤ bound b :=
  (single_le_sum (f:=fun i => ∑ j : Fin (b+1),|table b i j|)
    (fun i _ => by positivity) (mem_univ i)).trans
    (le_add_of_nonneg_left (by positivity))

theorem length (b : ℕ) : (b:ℝ)+1 ≤ bound b := le_add_of_nonneg_right (size_nonneg b)
theorem lower (b : ℕ) : 1 ≤ bound b := by linarith [length b,Nat.cast_nonneg (α:=ℝ) b]
theorem pos (b : ℕ) : 0 < bound b := zero_lt_one.trans_le (lower b)

structure Growth (b : ℕ) (P : ℝ[X]) (a : ℝ) : Prop where
  deg : P.natDegree ≤ b
  zero : P.eval 0=0
  rise : StrictMonoOn (fun x => P.eval x) (Set.Icc 0 a)

def term (P : ℝ[X]) (i : ℕ) (t : ℝ) := |P.coeff i| * t^i

theorem Growth.nonneg (h : Growth b P a) (m : 0 ≤ t) (u : t ≤ a) : 0 ≤ P.eval t :=
  h.zero.symm.trans_le (h.rise.monotoneOn ⟨le_rfl,m.trans u⟩ ⟨m,u⟩ m)

theorem Growth.positive (h : Growth b P a) (m : 0 < t) (u : t ≤ a) : 0 < P.eval t :=
  h.zero.symm.trans_lt (h.rise ⟨le_rfl,m.le.trans u⟩ ⟨m.le,u⟩ m)

theorem Growth.coeff_zero (h : Growth b P a) : P.coeff 0=0 := by
  rw [Polynomial.coeff_zero_eq_eval_zero,h.zero]

/-- 区间上单调的多项式，每个单项式都受端点值与固定逆矩阵的总绝对值控制。 -/
theorem Growth.control (h : Growth b P a) (r : 0 ≤ t) (u : t ≤ a) (l : i ≤ b) :
    term P i t ≤ bound b*P.eval t := by
  let k : Fin (b+1) := ⟨i,by omega⟩
  have e : term P i t=|P.coeff k.val*t^k.val| := by
    rw [abs_mul,abs_of_nonneg (pow_nonneg r _)]
    rfl
  rw [e,recover h.deg]
  apply (abs_sum_le_sum_abs ..).trans
  apply le_trans _ (mul_le_mul_of_nonneg_right (row b k) (h.nonneg r u))
  rw [sum_mul]
  apply sum_le_sum
  intro j _
  have v : t*node b j ≤ t := mul_le_of_le_one_right r (segment b j).2
  have m := mul_nonneg r (segment b j).1
  rw [abs_mul,abs_of_nonneg (h.nonneg m (v.trans u))]
  exact mul_le_mul_of_nonneg_left (h.rise.monotoneOn ⟨m,v.trans u⟩ ⟨r,u⟩ v) (abs_nonneg _)

end
end EpsNets3D.Transversals.Vander
