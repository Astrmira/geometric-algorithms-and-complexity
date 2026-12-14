module

public import EpsNetsAnalysis.Transversals.Precision.Copies

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


def logarithmic (N b : ℕ) := 16777216*(Nat.log 2 N+1) ≤ b

theorem bits_room (a : logarithmic N b) (v : (1048576:ℝ)*8^d ≤ 1048576*8+b) :
    budgetOK b (length d) (Nat.log 2 N+1) := by
  have u : 1048576*8^d ≤ 1048576*8+b := by exact_mod_cast v
  unfold logarithmic at a
  unfold budgetOK length
  omega

theorem depth (h : 2 ≤ s) (u : 1 ≤ b) :
    ∃ d : ℕ,1 ≤ d ∧ (2:ℝ)^d ≤ s ∧
      (1048576:ℝ)*8^d ≤ 1048576*8+b ∧
      1+log (min s b) ≤ 32*(d+3:ℝ) := by
  have pos : 0 < min s (b:ℝ) := lt_min (by linarith) (by positivity)
  have cost (d : ℕ) (v : min s b < 1048576*(8:ℝ)^(d+1)) :
      1+log (min s b) ≤ 32*(d+3:ℝ) := by
    have eq : 1048576*(8:ℝ)^(d+1) = 2^(20+3*(d+1)) := by
      rw [pow_add (2:ℝ),pow_mul]
      norm_num
    rw [eq] at v
    have r := log_le_log pos v.le
    rw [log_pow] at r
    push_cast at r
    linarith only [r,mul_le_mul_of_nonneg_left (show log 2 ≤ 1 by linarith only [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2)])
      (show 0 ≤ 20+3*((d:ℝ)+1) by positivity),Nat.cast_nonneg (α:=ℝ) d]
  by_cases g : 8 ≤ min s b / 1048576
  · obtain ⟨d,p,v⟩ := exists_nat_pow_near (show (1:ℝ) ≤ min s b / 1048576 by linarith)
      (by norm_num : (1:ℝ)<8)
    have l : 1 ≤ d := by
      by_contra! a
      rw [show d=0 by omega] at v
      norm_num at v
      linarith
    rw [le_div_iff₀ (by norm_num)] at p
    rw [div_lt_iff₀ (by norm_num)] at v
    obtain ⟨x,y⟩ := le_min_iff.mp p
    exact ⟨d,l,(pow_le_pow_left₀ (by norm_num : (0:ℝ) ≤ 2) (by norm_num : (2:ℝ)≤8) d).trans
      (by linarith only [x,show (0:ℝ) ≤ 8^d by positivity]),by linarith only [y],cost d
      (by linarith only [v])⟩
  have z := lt_of_not_ge g
  exact ⟨1,by decide,by simpa using h,by norm_num, cost 1 (by
    exact ((div_lt_iff₀ (by norm_num : (0:ℝ)<1048576)).mp z).trans (by norm_num))⟩

theorem groups (_a : 1 ≤ d) (p : (2:ℝ)^d ≤ s) (v : s ≤ N) :
    ∃ q : ℕ,0 < q ∧ q ≤ N ∧ s ≤ 2*q*(2:ℝ)^d ∧ (q:ℝ)*2^d ≤ s := by
  let q := ⌊s/2^d⌋₊
  have w : 1 ≤ s/2^d := (one_le_div (by positivity : (0:ℝ)<2^d)).mpr p
  have x : 1 ≤ q := Nat.floor_pos.mpr w
  have e : (q:ℝ)*2^d ≤ s := (le_div_iff₀ (by positivity)).mp (Nat.floor_le (by linarith))
  have g := (div_lt_iff₀ (by positivity : (0:ℝ)<2^d)).mp (Nat.lt_floor_add_one (s/2^d))
  refine ⟨q,x,Nat.cast_le (α:=ℝ) |>.mp ?_,?_,e⟩
  · exact (le_mul_of_one_le_right (by positivity) (one_le_pow₀ (by norm_num))).trans (e.trans v)
  have j : 1 ≤ (q:ℝ) := by exact_mod_cast x
  change s < (q+1:ℝ)*2^d at g
  linarith only [g,mul_le_mul_of_nonneg_right j (by positivity : (0:ℝ) ≤ 2^d)]

end
end EpsNets3D.Transversals.Precision
