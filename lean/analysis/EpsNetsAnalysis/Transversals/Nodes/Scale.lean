module

public import EpsNetsAnalysis.Transversals.Nodes.Loss

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def rad (m j : ℕ) := (m:ℝ)/(8*(j:ℝ))
def weightR (m l j : ℕ) := rad m j ^ l

theorem rad_pos (v : 0 < m) (u : m ≤ j) : 0 < rad m j :=
  div_pos (Nat.cast_pos.mpr v) (mul_pos (by norm_num) (Nat.cast_pos.mpr (v.trans_le u)))

theorem rad_le (v : 0 < m) (u : m ≤ j) : rad m j ≤ 1 := by
  have b : (0:ℝ) < j := Nat.cast_pos.mpr (v.trans_le u)
  rw [rad,div_le_iff₀ (by positivity)]
  linarith [show (m:ℝ) ≤ j by exact_mod_cast u]

def boundL (m l : ℕ) := 2*((m:ℝ)+1)^2 * (3:ℝ)^(2*m) * (m:ℝ)^2 / 8^l

theorem term (v : 0 < m) (u : m ≤ j) (g : 8*m ≤ l) :
    2*(3*j/(m:ℝ))^(2*m)*((m:ℝ)+1)^2*weightR m l j ≤
      boundL m l * (1/(j:ℝ)^2) := by
  have x : (0:ℝ) < m := by exact_mod_cast v
  have y : (m:ℝ) ≤ j := by exact_mod_cast u
  have w : (0:ℝ) < j := x.trans_le y
  have k : weightR m l j = ((m:ℝ)/j)^l/8^l := by
    rw [weightR,rad,←div_pow];congr 1;ring
  have b := pow_le_pow_of_le_one (show 0 ≤ (m:ℝ)/j by positivity)
    ((div_le_one w).mpr y) (show 2*m+2 ≤ l by omega)
  rw [k]
  refine (mul_le_mul_of_nonneg_left (div_le_div_of_nonneg_right b
    (show 0 ≤ (8:ℝ)^l by positivity)) (by positivity)).trans_eq ?_
  rw [boundL,pow_add,div_pow,div_pow,mul_pow]
  field_simp

theorem tail_bound (v : 0 < m) (g : 8*m ≤ l) : boundL m l * (2/(m:ℝ)) < 1 := by
  have x : (0:ℝ) < m := by exact_mod_cast v
  unfold boundL
  field_simp
  have a : (m:ℝ)+1 ≤ 2^m := by
    convert (one_add_mul_le_pow (show (-2:ℝ) ≤ 1 by norm_num) m) using 1 <;> norm_num <;> ring
  have e : (4:ℝ) ≤ 4^m := by simpa using (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 4) (show 1 ≤ m from v))
  have t : 4*((m:ℝ)+1)^2*(3:ℝ)^(2*m)*m ≤ (4:ℝ)^m*(2^m)^2*3^(2*m)*2^m := by gcongr <;> linarith
  have h : (4:ℝ)^m*(2^m)^2*3^(2*m)*2^m < 8^(8*m) := by
    rw [←pow_mul,mul_comm m 2,pow_mul,pow_mul,pow_mul,←mul_pow,←mul_pow,←mul_pow]
    exact pow_lt_pow_left₀ (by norm_num) (by norm_num) v.ne'
  have r := (t.trans_lt h).trans_le (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 8) g)
  linarith only [r]

end
end EpsNets3D.Transversals.Rank
