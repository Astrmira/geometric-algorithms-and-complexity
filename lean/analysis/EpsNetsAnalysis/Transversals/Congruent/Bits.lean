module

public import EpsNetsAnalysis.Transversals.Congruent.Integers
public import EpsNetsAnalysis.Transversals.Congruent.Centers

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

def box (b : ℝ) (p : Point) := |p.1| ≤ b ∧ |p.2.1| ≤ b ∧ |p.2.2| ≤ b

theorem center_box (k : 1 ≤ K) (d : ℕ) (z : Cell) :
    box (rad K d) (center K d z) := by
  have hp : 0 < (K:ℝ) := by exact_mod_cast (k : 0 < K)
  have kp : (1:ℝ) ≤ K := by exact_mod_cast k
  have p := rad_pos k d
  have e : ‖dir K d z.2‖ = 1 := dir_unit ..
  have g := (ax_bound k d z.1).le.trans
    ((div_le_one (by positivity : (0:ℝ) < 21*K)).mpr (by linarith))
  simp only [box,center,Nat.abs_cast,abs_mul]
  exact ⟨(div_le_one p).mp g, mul_le_of_le_one_right p.le ((Complex.abs_re_le_norm _).trans_eq e),
    mul_le_of_le_one_right p.le ((Complex.abs_im_le_norm _).trans_eq e)⟩

theorem site_box (k : 1 ≤ K) (m : r ∈ labels d) : box (2*(rad K d:ℝ)) (site K d r) := by
  let z := corner d r
  let p := site K d r
  let q := center K d z
  let R := (rad K d:ℝ)
  have a := (sign k m (corner_mem m)).1 (corner_hit d r)
  have v : 0 < delta K d z r := lt_trans (by have := gap_lo k r.1;positivity) a
  have u := mul_pos (sq_pos_of_pos (theta_pos k d r.1)) v
  rw [←identity k] at u
  have h : (p.1-q.1)^2 + (p.2.1-q.2.1)^2 + (p.2.2-q.2.2)^2 < R^2 := sub_pos.mp u
  have t (x y : ℝ) (b : |y| ≤ R) (w : (x-y)^2 ≤ R^2) : |x| ≤ 2*R := by
    have n : |x-y| ≤ R := by nlinarith [rad_pos k d,show 0 ≤ R from (rad_pos k d).le,sq_abs (x-y)]
    exact (abs_le.mpr (by have := abs_le.mp n;have := abs_le.mp b;constructor <;> linarith))
  obtain ⟨e,f,g⟩ := center_box k d z
  exact ⟨t p.1 _ e (by change (p.1-q.1)^2 ≤ R^2;nlinarith [sq_nonneg (p.2.1-q.2.1),sq_nonneg (p.2.2-q.2.2)]),
    t p.2.1 _ f (by change (p.2.1-q.2.1)^2 ≤ R^2;nlinarith [sq_nonneg (p.1-q.1),sq_nonneg (p.2.2-q.2.2)]),
    t p.2.2 _ g (by change (p.2.2-q.2.2)^2 ≤ R^2;nlinarith [sq_nonneg (p.1-q.1),sq_nonneg (p.2.1-q.2.1)])⟩

theorem box_scale {p : Point} {u v t : ℝ} (q : 0 ≤ t) (h : box u p) (l : t*u ≤ v) :
    box v (scale t p) := by
  simp only [scale,box,abs_mul,abs_of_nonneg q]
  exact ⟨(mul_le_mul_of_nonneg_left h.1 q).trans l,
    (mul_le_mul_of_nonneg_left h.2.1 q).trans l,(mul_le_mul_of_nonneg_left h.2.2 q).trans l⟩

/-- 用同一整数倍率消去所有分母，保留正负裕量，公共半径和所有坐标
均有与格深及中心邻域参数显式相关的位数界。 -/
theorem integer_grid {a : ℕ} (k : 1 ≤ K) (h : K ≤ 2^a) (d : ℕ) :
    let L := (magnify K d:ℝ)
    let R := (magnify K d * rad K d : ℕ)
    let B := (2:ℝ)^(32*(d+1)*(d+a+1)+1 : ℕ)
    0 < R ∧ (R:ℝ) ≤ B ∧
    (∀ z ∈ cells d, IntegerPoint (scale L (center K d z)) ∧ box B (scale L (center K d z))) ∧
    (∀ r ∈ labels d, IntegerPoint (scale L (site K d r)) ∧ box B (scale L (site K d r))) ∧
    ∀ z ∈ cells d, ∀ r ∈ labels d,
      let F := (R:ℝ)^2 - sqDist (scale L (site K d r)) (scale L (center K d z))
      let c := (L*theta K d r.1*gap K r.1)^2/3
      (hit d z r → c < F) ∧ (¬hit d z r → F < -c) := by
  have q := scale_pos k d
  have v := rad_pos k d
  have w : (magnify K d:ℝ) * (rad K d:ℝ) ≤ (2:ℝ)^(32*(d+1)*(d+a+1)) := by
    exact_mod_cast total_bits h
  have p := mul_pos q v
  dsimp only
  rw [pow_succ]
  push_cast
  exact ⟨by exact_mod_cast p,by linarith,fun z _ =>
    ⟨center_int ..,box_scale q.le (center_box k d z) (by linarith)⟩,fun r m =>
    ⟨site_int k m,box_scale q.le (site_box k m) (by linarith)⟩,
    fun _ e _ m => scaled_margin k q m e⟩

end
end EpsNets3D.Transversals.UnitBall
