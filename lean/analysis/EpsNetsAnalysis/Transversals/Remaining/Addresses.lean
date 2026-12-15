module

public import EpsNetsAnalysis.Transversals.Remaining.ManyLayers

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

abbrev Point (d : ℕ) := Fin d → ℝ
variable {d h : ℕ}

def Inside (i : Cube d h) (x : Point d) :=
  ∀ k, ((i k).val:ℝ) ≤ x k ∧ x k ≤ (i k).val+1

def sqdist (x c : Point d) := ∑ k,(x k-c k)^2

def parent (j : Level h) (i : Cube d h) : Cube d (h-j.val) :=
  fun k => ⟨(i k).val/2^j.val,by
    rw [Nat.div_lt_iff_lt_mul (by positivity),← pow_add,Nat.sub_add_cancel (by omega : j.val ≤ h)]
    exact (i k).isLt⟩

def residue (j : Level h) (i : Cube d h) : Cube d j.val :=
  fun k => ⟨(i k).val%2^j.val,Nat.mod_lt _ (by positivity)⟩

theorem recover_cell {j : Level h} {i w : Cube d h} (p : parent j i = parent j w)
    {k : Fin d} (r : residue j i k = residue j w k) : i k = w k := by
  have g : (i k).val/2^j.val = (w k).val/2^j.val := congrArg Fin.val (congrFun p k)
  have t : (i k).val%2^j.val = (w k).val%2^j.val := congrArg Fin.val r
  apply Fin.ext
  exact (Nat.mod_add_div (i k).val (2^j.val)).symm.trans (by
    rw [t,g,Nat.mod_add_div])

theorem parent_bounds {i : Cube d h} {x : Point d} (a : Inside i x)
    (j : Level h) (k : Fin d) :
    ((parent j i k).val:ℝ)*2^j.val ≤ x k ∧
      x k ≤ ((parent j i k).val+1:ℝ)*2^j.val := by
  have q : 0 < (2:ℕ)^j.val := by positivity
  have b : (parent j i k).val*2^j.val ≤ (i k).val := Nat.div_mul_le_self _ _
  have t : (i k).val+1 ≤ ((parent j i k).val+1)*2^j.val :=
    Nat.lt_mul_div_succ _ q |>.trans_eq (Nat.mul_comm ..)
  exact ⟨le_trans (by exact_mod_cast b) (a k).1,(a k).2.trans (by exact_mod_cast t)⟩

theorem near_point {i w : Cube d h} {x y : Point d} {k : Fin d}
    (a : Inside i x) (b : Inside w y) (e : i k = w k) : |y k-x k| ≤ 1 := by
  have g := a k
  rw [e] at g
  exact abs_le.mpr ⟨by linarith [b k],by linarith [b k]⟩

theorem near_parent {i w : Cube d h} {x y : Point d} {j : Level h}
    (a : Inside i x) (b : Inside w y) (e : parent j i = parent j w) (k : Fin d) :
    |y k-x k| ≤ 2^j.val := by
  have g := parent_bounds a j k
  rw [e] at g
  have l := parent_bounds b j k
  rw [abs_le]
  constructor <;> linarith

theorem gap_mod {a b n : ℕ} (e : a % n = b % n) (p : a < b) : a+n ≤ b := by
  have l := Nat.mod_add_div a n
  have u := Nat.mod_add_div b n
  have k : a/n < b/n := by
    by_contra! h
    have t := Nat.mul_le_mul_left n h
    omega
  have t := Nat.mul_le_mul_left n (show a/n+1 ≤ b/n from k)
  rw [Nat.mul_add,Nat.mul_one] at t
  omega

theorem far_point {i w : Cube d h} {x y : Point d} {k : Fin d}
    (a : Inside i x) (b : Inside w y) (e : (i k).val+4*d+1 ≤ (w k).val) :
    4*(d:ℝ) ≤ y k-x k := by
  have g : ((i k).val:ℝ)+4*(d:ℝ)+1 ≤ (w k).val := by exact_mod_cast e
  linarith [a k,b k]

end
end EpsNets3D.Transversals.GridEntropy
