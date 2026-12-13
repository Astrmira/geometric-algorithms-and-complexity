module

public import EpsNetsAnalysis.Transversals.Nodes.Grid
public import EpsNetsAnalysis.Transversals.Nodes.Large

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def steps (n k : ℕ) := Nat.sqrt (n/(128*(k+1)))
def indices (n k : ℕ) := Icc 0 (steps n k-1)
def lowGrid (k : ℕ) := grid (k+1) 128

theorem exp_small : Real.exp (6/64) < 11/10 + 1/100 := by
  have t := Real.exp_bound' (show 0 ≤ (6:ℝ)/64 by norm_num) (by norm_num) (n:=2) (by decide)
  norm_num [sum_range_succ,Nat.factorial] at t ⊢
  linarith

theorem steps_le (h : 2 ≤ k) (g : 512*k ≤ n) :
    1 ≤ steps n k ∧ (steps n k)^2*(128*(k+1)) ≤ n ∧
    n < (steps n k+1)^2*(128*(k+1)) := by
  have e : 0 < 128*(k+1) := by omega
  exact ⟨Nat.le_sqrt'.mpr ((Nat.le_div_iff_mul_le e).mpr (by norm_num;omega)),
    (Nat.le_div_iff_mul_le e).mp (Nat.sqrt_le' _),
    (Nat.div_lt_iff_lt_mul e).mp (Nat.lt_succ_sqrt' _)⟩

theorem grid_cap (h : 2 ≤ k) (g : 512*k ≤ n) (e : i ∈ indices n k) : lowGrid k i ≤ n := by
  obtain ⟨a,v,_⟩ := steps_le h g
  have b : i+1 ≤ steps n k := by
    have := (mem_Icc.mp e).2;omega
  apply le_trans _ v
  unfold lowGrid grid
  linarith only [Nat.mul_le_mul_left (k+1) (show 1+128*i^2 ≤ 128*(steps n k)^2 by
    nlinarith [Nat.pow_le_pow_left b 2])]

theorem count_grid (h : 2 ≤ k) (g : 512*k ≤ n) (v : k < 64) :
    2*(indices n k).card < n-k+1 ∧ n*k < (2048*(indices n k).card)^2 := by
  obtain ⟨a,p,q⟩ := steps_le h g
  have b : (indices n k).card = steps n k := by
    unfold indices
    rw [Nat.card_Icc];omega
  rw [b]
  have e := Nat.mul_le_mul_left ((steps n k)^2)
    (show 128 ≤ 128*(k+1) by omega)
  have y := Nat.mul_le_mul_left ((steps n k+1)^2)
    (show 128*(k+1) ≤ 8192 by omega)
  have u : n < (steps n k)^2*32768 := by
    nlinarith only [q,y,Nat.pow_le_pow_left (show steps n k+1 ≤ 2*steps n k by omega) 2]
  have t : 128*steps n k ≤ n := by nlinarith only [p,e,Nat.le_mul_self (steps n k)]
  exact ⟨by omega,by nlinarith [Nat.mul_le_mul_left n v.le]⟩

theorem small_nodes (h : 2 ≤ k) (g : 512*k ≤ n) :
    Nodes n k 0 (indices n k) (lowGrid k) (fun _ => 1) := by
  refine ⟨by omega,by omega,fun i _ => ?_,fun i t => grid_cap h g t,
    (grid_inj (D:=k+1) (B:=128) (by omega) (by decide)).injOn,
      fun _ _ => zero_lt_one,fun _ _ => by simp [ways]⟩
  unfold lowGrid grid
  exact lt_of_lt_of_le (Nat.lt_succ_self k) (Nat.le_mul_of_pos_right _ (by omega))

theorem small_failure (I : Type) [Fintype I] (h : 2 ≤ k) (v : k < 64) (g : 512*k ≤ Fintype.card I)
    (c : Bool) :
    Fintype.card I*k < (2048 * level (sym I k) c)^2 := by
  have w := small_nodes h g
  obtain ⟨q,d⟩ := count_grid h g v
  have t : scale (indices (Fintype.card I) k) (lowGrid k) 0 (fun _ => 1) ≤ Real.exp (6/128) := by
    simpa [scale,indices,lowGrid] using simple_bound (D:=k+1) (B:=128) (by omega)
      (by decide) (steps (Fintype.card I) k-1)
  have b := t.trans (Real.exp_le_exp.mpr (by norm_num : (6:ℝ)/128 ≤ 6/64))
  have e : (2:ℝ) ≤ k := by exact_mod_cast h
  have z := w.lower q c (by
    rw [Nat.cast_zero]
    nlinarith only [w.nonneg,b.trans_lt exp_small,e])
  exact d.trans_le (Nat.pow_le_pow_left (by omega) _)

theorem wide (I : Type) [Fintype I] (h : 2 ≤ k) (g : 512*k ≤ Fintype.card I)
    (c : Bool) :
    Fintype.card I*k < (2048 * level (sym I k) c)^2 := by
  rcases lt_or_ge k 64 with v|v
  · exact small_failure I h v g c
  exact (large_failure I v g c).trans_le (Nat.pow_le_pow_left (by omega) _)

end
end EpsNets3D.Transversals.Rank
