module

public import EpsNetsAnalysis.Transversals.Remaining.Quadratic

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

def capBase (d : ℕ) : ℝ := 2*fan d
def betaCost (d : ℕ) :=
  1+(1+log (momentCap (columnConstant d) (capBase d)))/exponent d

def universal (d : ℕ) : ℝ :=
  (1+4*grain (d+1))*2^d+1 + 16*grain (d+1)*capBase d*betaCost d

def InScale (d h : ℕ) (r : ℝ) :=
  1 ≤ r ∧ r ≤ Fintype.card (Cube d h) ∧ (Fintype.card (Cube d h):ℝ) ≤ 2^d*r

variable {d h : ℕ} {r E : ℝ}

theorem base_pos (d : ℕ) : 0 < capBase d :=
  mul_pos (by norm_num) (Nat.cast_pos.mpr (fan_pos _))

theorem log_cost (d : ℕ) : 0 ≤ log (momentCap (columnConstant d) (capBase d)) := by
  have p := base_pos d
  apply log_nonneg
  unfold momentCap columnConstant
  exact le_add_of_nonneg_right (by positivity)

theorem beta_pos (D : 1 ≤ d) : 0 < betaCost d :=
  add_pos zero_lt_one (div_pos (by linarith [log_cost d]) (expo D).1)

theorem universal_pos (D : 1 ≤ d) : 0 < universal d := by
  have a := grain_one (d+1)
  have b := beta_pos D
  have c := base_pos d
  unfold universal
  positivity

theorem beta_large (D : 1 ≤ d) (p : 0 ≤ E) :
    1+(E+log (momentCap (columnConstant d) (capBase d)))/exponent d ≤
      betaCost d * (1+E) := by
  unfold betaCost
  have a := (expo D).1
  field_simp
  linarith only [a,mul_nonneg p (log_cost d),mul_nonneg a.le p]

theorem spend (D : 1 ≤ d) (s : InScale d h r) (p : 0 ≤ E) :
    Fintype.card (Cube d h) +
      (16*grain (d+1)*(fan d*(2*r))*(1+(E+log
      (momentCap (columnConstant d) (capBase d)))/exponent d)+1+
      Fintype.card (Box d h)*grain (d+1)) ≤ universal d*(r*(1+E)) := by
  have g : 0 < grain (d+1) := zero_lt_one.trans_le (grain_one _)
  have b := base_pos d
  have l := s.1
  have m : 1 ≤ r*(1+E) := one_le_mul_of_one_le_of_one_le l (le_add_of_nonneg_right p)
  have z : (Fintype.card (Cube d h):ℝ) ≤ 2^d*(r*(1+E)) :=
    s.2.2.trans (mul_le_mul_of_nonneg_left
      (le_mul_of_one_le_right (by positivity) (le_add_of_nonneg_right p)) (by positivity))
  have w := mul_le_mul_of_nonneg_right ((count_boxes D h).trans
    (mul_le_mul_of_nonneg_left z (by norm_num : (0:ℝ) ≤ 4))) g.le
  have u := mul_le_mul_of_nonneg_left (beta_large D p)
    (by positivity : 0 ≤ 16*grain (d+1)*(capBase d*r))
  rw [show (fan d:ℝ)*(2*r) = capBase d*r by unfold capBase;ring]
  unfold universal
  linarith only [u,z,w,m]

end
end EpsNets3D.Transversals.GridEntropy
