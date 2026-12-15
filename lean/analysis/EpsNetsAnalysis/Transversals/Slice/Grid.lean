module

public import EpsNetsAnalysis.Transversals.Slice.Top

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


def base (b : ℕ) := (2:ℝ)^b
def thin (b : ℕ) := 1/(base b)^4
def step (b n : ℕ) := (2:ℝ)^n / (base b)^32

theorem base_two (h : 1 ≤ b) : 2 ≤ base b := by
  simpa [base] using pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) h

theorem base_pos (b : ℕ) : 0 < base b := by unfold base; positivity
theorem step_pos (b n : ℕ) : 0 < step b n := by unfold step base; positivity
theorem thin_pos (b : ℕ) : 0 < thin b := by unfold thin base; positivity

theorem thin_large (h : 1 ≤ b) : step b 0 ≤ thin b / 32 := by
  have y := base_pos b
  have z : (32:ℝ) ≤ base b ^ 28 :=
    (show (32:ℝ) ≤ 2^28 by norm_num).trans (pow_le_pow_left₀ (by norm_num) (base_two h) _)
  unfold step thin
  rw [pow_zero]
  field_simp
  nlinarith [mul_le_mul_of_nonneg_left z (show 0 ≤ base b^4 by positivity)]

theorem step_end (h : 1 ≤ b) : 4*base b < step b (36*b) := by
  have p := base_pos b
  have e : step b (36*b) = base b^4 := by
    unfold step
    rw [mul_comm 36 b,pow_mul]
    change base b^36 / base b^32=base b^4
    field_simp
  rw [e,show base b^4=base b^3*base b by ring]
  exact mul_lt_mul_of_pos_right
    ((show (4:ℝ)<2^3 by norm_num).trans_le (pow_le_pow_left₀ (by norm_num) (base_two h) 3)) p

theorem choose_step (h : 1 ≤ b) (l : step b 0 ≤ x) (u : x ≤ 4*base b) :
    ∃ n < 36*b, step b n ≤ x ∧ x < 2*step b n := by
  let R := fun i => step b i ≤ x
  let n := Nat.findGreatest R (36*b)
  have m : step b n ≤ x := Nat.findGreatest_spec (P:=R) (Nat.zero_le _) l
  have r : n ≤ 36*b := Nat.findGreatest_le _
  have p : n < 36*b := lt_of_le_of_ne r fun e => (step_end h).not_ge
    (by rw [←e]; exact m.trans u)
  refine ⟨n,p,m,?_⟩
  have a : x < step b (n+1) := lt_of_not_ge (Nat.findGreatest_is_greatest
    (P:=R) (show n<n+1 by omega) p)
  simpa only [step,pow_succ',mul_div_assoc] using a

def cell (r x : ℝ) := ⌊x/r⌋

def wall (r : ℝ) (k : ℤ) := (k:ℝ)*r

theorem wall_le (p : 0 < r) (x : ℝ) : wall r (cell r x) ≤ x :=
  (le_div_iff₀ p).mp (Int.floor_le _)

theorem wall_lt (p : 0 < r) (x : ℝ) : x < wall r (cell r x)+r := by
  simpa only [wall,cell,add_mul,one_mul] using (div_lt_iff₀ p).mp (Int.lt_floor_add_one (x/r))

theorem nearby (p : 0 < r) {k : ℤ} (l : wall r k-8*r ≤ x) (t : x ≤ wall r k) :
    k ∈ Icc (cell r x) (cell r x+8) := by
  have a := wall_le p x
  have c := wall_lt p x
  unfold wall at *
  have f : (cell r x:ℝ) ≤ k := le_of_mul_le_mul_right (a.trans t) p
  have g : (k:ℝ) < (cell r x:ℝ) + 9 := by apply lt_of_mul_lt_mul_right _ p.le; linarith
  have z : k < cell r x+9 := by exact_mod_cast g
  exact mem_Icc.mpr ⟨by exact_mod_cast f,by omega⟩


end
end EpsNets3D.Transversals.Slice
