module

public import EpsNetsAnalysis.Transversals.Congruent.Sites

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

theorem ax_bound (k : 1 ≤ K) (d s : ℕ) :
    (bits (base K d) d s:ℝ)/(rad K d) < 1/(21*K) := by
  have b : 4096 ≤ (base K d:ℝ) := by exact_mod_cast base_ge k d
  have bp : 0 < (base K d:ℝ) := by linarith
  have kp : 0 < (K:ℝ) := by exact_mod_cast (k : 0 < K)
  have a : (K:ℝ) ≤ den K d := by
    exact_mod_cast (le_mul_of_one_le_right (Nat.zero_le _) (one_le_pow₀ (by decide : 1 ≤ (8:ℕ))) :
      K ≤ K*8^d)
  have g := bits_tail ((by decide : 2 ≤ 4096).trans (base_ge k d)) d s
  have p : 0 < (base K d:ℝ)-1 := by linarith
  have f : 21*(K:ℝ)*(bits (base K d) d s:ℝ) < (base K d:ℝ)^d*(den K d:ℝ) := by
    have w := (lt_div_iff₀ p).mp g
    apply lt_of_le_of_lt _ (mul_lt_mul_of_pos_right w (by linarith : (0:ℝ) < den K d))
    have e : 21*(K:ℝ) ≤ ((base K d:ℝ)-1)*den K d :=
      mul_le_mul (by linarith) a kp.le p.le
    linarith only [mul_le_mul_of_nonneg_right e
      (Nat.cast_nonneg (bits (base K d) d s) : (0:ℝ) ≤ bits (base K d) d s)]
  rw [div_lt_div_iff₀ (rad_pos k d) (by positivity),rad,Nat.cast_mul,Nat.cast_pow]
  linarith

def unitSite (K d : ℕ) (r : Label) := scale (rad K d:ℝ)⁻¹ (site K d r)
def unitCenter (K d : ℕ) (z : Cell) := scale (rad K d:ℝ)⁻¹ (center K d z)
def common : Point := (0,1,0)

theorem center_form (k : 1 ≤ K) (d : ℕ) (z : Cell) :
    unitCenter K d z = ((bits (base K d) d z.1:ℝ)/(rad K d),(dir K d z.2).re,(dir K d z.2).im) := by
  simp only [unitCenter,scale,center,←mul_assoc,inv_mul_cancel₀ (rad_pos k d).ne',one_mul,
    inv_mul_eq_div]

theorem tangent (k : 1 ≤ K) (d : ℕ) (z : Cell) :
    (unitCenter K d z).2.1^2 + (unitCenter K d z).2.2^2 = 1 := by
  rw [center_form k]
  exact norm_eq _ (dir_unit ..)

theorem center_dist (k : 1 ≤ K) (d : ℕ) (z : Cell) :
    sqDist common (unitCenter K d z) < (1/(3*K))^2 := by
  have kp : 0 < (K:ℝ) := by exact_mod_cast (k : 0 < K)
  have q := ax_bound k d z.1
  have p : 0 ≤ (bits (base K d) d z.1:ℝ)/(rad K d) := by positivity
  have a := pow_lt_pow_left₀ q p (by decide : 2 ≠ 0)
  have g := pow_le_pow_left₀ (norm_nonneg _) (dir_near k d z.2) 2
  rw [Complex.sq_norm,Complex.normSq_apply,Complex.sub_re,Complex.sub_im,
    Complex.one_re,Complex.one_im] at g
  have h : (1/(21*K:ℝ))^2 + (2/(7*K:ℝ))^2 ≤ (1/(3*K:ℝ))^2 := by
    field_simp
    norm_num
  rw [center_form k]
  simp only [sqDist,common]
  linarith only [g,a,h]

theorem unit_compare (k : 1 ≤ K) (m : r ∈ labels d) (e : z ∈ cells d) :
    (hit d z r → sqDist (unitSite K d r) (unitCenter K d z) < 1) ∧
    (¬hit d z r → 1 < sqDist (unitSite K d r) (unitCenter K d z)) := by
  have g := scaled_margin k (inv_pos.mpr (rad_pos k d)) m e
  dsimp only at g
  rw [inv_mul_cancel₀ (rad_pos k d).ne',one_pow] at g
  unfold unitSite unitCenter
  exact ⟨fun v => by linarith [g.1 v,sq_nonneg ((rad K d:ℝ)⁻¹*theta K d r.1*gap K r.1)],
    fun v => by linarith [g.2 v,sq_nonneg ((rad K d:ℝ)⁻¹*theta K d r.1*gap K r.1)]⟩

end
end EpsNets3D.Transversals.UnitBall
