module

public import EpsNetsAnalysis.Transversals.Nodes.Scale
public import EpsNetsAnalysis.Transversals.Nodes.Binomial
public import EpsNetsAnalysis.Transversals.Rank.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def depth (k : ℕ) := k/2
def start (k : ℕ) := (k+31)/32
def step (k : ℕ) : ℝ := 65536/(k:ℝ)
def stop (n k : ℕ) := Nat.sqrt (((n-depth k)*k)/65536)

theorem step_pos (h : 64 ≤ k) : 0 < step k := by
  have : 0 < k := by omega
  unfold step;positivity

theorem start_pos (h : 64 ≤ k) : 0 < start k := by unfold start;omega

theorem depth_big (h : 64 ≤ k) : 8*start k ≤ depth k := by unfold depth start;omega

theorem step_big (h : 64 ≤ k) : 2 ≤ step k * start k := by
  have x : 0 < k := by omega
  have y : (k:ℝ) ≤ 32*start k := by
    exact_mod_cast (show k ≤ 32*start k by unfold start;omega)
  unfold step
  field_simp
  linarith [Nat.cast_nonneg (α:=ℝ) (start k)]

theorem above (h : 64 ≤ k) (u : start k ≤ j) :
    k < sequence (depth k) (step k) j ∧
    ((k-1:ℕ):ℝ) ≤ rad (start k) j ^2 * sequence (depth k) (step k) j := by
  have x : 0 < k := by omega
  have v : (0:ℝ) < k := by exact_mod_cast x
  have y : (k:ℝ) ≤ 32*start k := by
    exact_mod_cast (show k ≤ 32*start k by unfold start;omega)
  have p : (0:ℝ) < j := by exact_mod_cast (start_pos h).trans_le u
  have f : step k * (j:ℝ)^2 ≤ sequence (depth k) (step k) j := by
    have e : (1:ℝ) ≤ depth k := by exact_mod_cast (show 1 ≤ depth k by unfold depth;omega)
    rw [sequence,Nat.cast_add]
    linarith [Nat.lt_floor_add_one (step k*(j:ℝ)^2)]
  have b := mul_le_mul_of_nonneg_left f (sq_nonneg (rad (start k) j))
  have a : (k:ℝ) ≤ rad (start k) j ^2 * (step k*j^2) := by
    unfold rad step
    field_simp
    nlinarith [Nat.cast_nonneg (α:=ℝ) (start k)]
  constructor
  · have l : (k:ℝ) < step k*j^2 := by
      have t : (start k:ℝ) ≤ j := by exact_mod_cast u
      unfold step;field_simp;nlinarith
    exact_mod_cast l.trans_le f
  exact le_trans (by exact_mod_cast Nat.sub_le k 1) (a.trans b)

end
end EpsNets3D.Transversals.Rank
