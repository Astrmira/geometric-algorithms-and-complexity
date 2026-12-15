module

public import EpsNetsAnalysis.Transversals.Remaining.HardCells

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

open BinaryGrid

variable {d h : ℕ} {r D : ℝ}

def loss (d : ℕ) : ℝ := 18 + 2^d*(2*(d:ℝ)+4)

theorem loss_pos (d : ℕ) : 0 < loss d := by unfold loss; positivity

theorem occupied {N : ℕ} (n : 0 < N) (p : 0 ≤ D) (u : D ≤ log N) :
    ∃ q : ℕ, 0 < q ∧ q ≤ N ∧ log ((N:ℝ)/q) ≤ D ∧ (q:ℝ)*exp D ≤ 2*N := by
  let x : ℝ := N / exp D
  have np : 0 < (N:ℝ) := by exact_mod_cast n
  have z : 1 ≤ x := by
    unfold x
    rw [le_div_iff₀ (exp_pos _),one_mul,← log_le_log_iff (exp_pos _) np,log_exp]
    exact u
  have zp : 0 < x := by linarith
  have v : x ≤ N := div_le_self np.le (Real.one_le_exp_iff.mpr p)
  let q := ⌈x⌉₊
  have a : x ≤ q := Nat.le_ceil _
  have qp := zp.trans_le a
  refine ⟨q,Nat.cast_pos.mp qp,Nat.ceil_le.mpr v,?_,?_⟩
  · rw [← exp_le_exp,exp_log (div_pos np qp),div_le_iff₀ qp,mul_comm]
    exact (div_le_iff₀ (exp_pos _)).mp a
  · rw [← le_div_iff₀ (exp_pos _),mul_div_assoc]
    exact (Nat.ceil_lt_add_one zp.le).le.trans (show x+1 ≤ 2*x by linarith)

theorem inverse_size (s : InScale d h r) (large : 2*d+3 ≤ D) {q : ℕ} (p : 0 < q)
    (b : (q:ℝ)*exp D ≤ 2*Fintype.card (Cube d h)) :
    (q:ℝ)/r ≤ 1/2 ∧ r*(1+D)/loss d ≤ q*logBound ((q:ℝ)/r) := by
  have rp : 0 < r := zero_lt_one.trans_le s.1
  have qp : 0 < (q:ℝ) := Nat.cast_pos.mpr p
  have t := Real.log_pos (by norm_num : (1:ℝ) < 2)
  have l : (q:ℝ)*exp D ≤ 2^(d+1)*r := by
    rw [pow_succ]
    linarith only [b,s.2.2]
  have a := log_le_log (by positivity) l
  rw [log_mul qp.ne' (exp_pos _).ne',log_exp,log_mul (by positivity) rp.ne',log_pow,
    Nat.cast_add,Nat.cast_one] at a
  have l2 := log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2)
  have high : 1+D ≤ 2*log (r/q) := by
    rw [log_div rp.ne' qp.ne']
    linarith only [a,large,l2,mul_le_mul_of_nonneg_left l2 (Nat.cast_nonneg d)]
  constructor
  · have u : 2 ≤ r/(q:ℝ) :=
      (log_le_log_iff (by norm_num) (by positivity)).mp
        (by linarith [Nat.cast_nonneg (α:=ℝ) d])
    rw [div_le_div_iff₀ rp (by norm_num),one_mul,mul_comm]
    exact (le_div_iff₀ qp).mp u
  · have zp : 0 ≤ 1+D := by linarith [Nat.cast_nonneg (α:=ℝ) d]
    have lp : 18 ≤ loss d := by unfold loss; exact le_add_of_nonneg_right (by positivity)
    rw [logBound,one_div,inv_div]
    calc
      _ ≤ r*(1+D)/18 := div_le_div_of_nonneg_left (by positivity) (by norm_num) lp
      _ ≤ _ := by
        field_simp
        linarith only [high,mul_le_mul_of_nonneg_right l2 zp]

end
end EpsNets3D.Transversals.GridEntropy
