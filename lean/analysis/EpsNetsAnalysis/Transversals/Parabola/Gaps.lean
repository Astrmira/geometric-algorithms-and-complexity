module

public import EpsNetsAnalysis.Transversals.Parabola.Score

@[expose] public section

namespace EpsNets3D.Transversals.Parabola
noncomputable section
open scoped Classical
open Finset

/-- 两层纵向比较排除高曲率行。末两项来自相邻代表点和横向三点的间隔。 -/
theorem sparse_curvature {K K' K₀ r τ τ' x y z u v L a b : ℝ}
    (hx : x < y) (hy : y < z) (hu : u < y) (hv : y < v)
    (hp : 0 < score K τ r x) (hq : 0 < score K τ r z)
    (hs : score K τ r y ≤ L^2)
    (hx' : score K' τ' r u ≤ a) (hz' : score K' τ' r v ≤ a)
    (hb : b < score K' τ' r y) (ha : L^2 ≤ b-a)
    (hK : 0 < K') (ht : K' < 4*K₀)
    (hgap : 100*((y-u)*(v-y)) ≤ (y-x)*(z-y)) :
    K < K₀/4 := by
  have low := (inside hx hy hp hq).trans_le hs
  have high := ha.trans_lt (spread hu hv hx' hz' hb)
  have pos := mul_pos (sub_pos.mpr hx) (sub_pos.mpr hy)
  have hg := mul_le_mul_of_nonneg_left hgap hK.le
  have hg' := mul_lt_mul_of_pos_right ht pos
  have hp' := lt_trans hK ht
  apply lt_of_mul_lt_mul_right _ pos.le
  nlinarith [mul_pos (by linarith : 0 < K₀) pos]

theorem single_side {x y a t w : ℝ} (hxy : x ≤ y)
    (hx : t ≤ |x-a|) (hy : t ≤ |y-a|)
    (h : |(x-a)^2-(y-a)^2| ≤ w) (side : a ≤ x ∨ y ≤ a) :
    2*t*(y-x) ≤ w := by
  have hxy' := sub_nonneg.mpr hxy
  obtain ⟨hl,hu⟩ := abs_le.mp h
  rcases side with h|h
  · rw [abs_of_nonneg (sub_nonneg.mpr h)] at hx
    rw [abs_of_nonneg (sub_nonneg.mpr (h.trans hxy))] at hy
    nlinarith [mul_le_mul_of_nonneg_right (add_le_add hx hy) hxy']
  · rw [abs_of_nonpos (sub_nonpos.mpr h)] at hy
    rw [abs_of_nonpos (sub_nonpos.mpr (hxy.trans h))] at hx
    nlinarith [mul_le_mul_of_nonneg_right (add_le_add hx hy) hxy']

theorem three_levels {D d e α M L l r : ℝ}
    (hD : 0 < D) (hd : 0 ≤ d) (he : 0 ≤ e) (hm : 0 < M) (hu : 0 < L)
    (h₁ : d*M ≤ 12*D) (h₂ : e*M ≤ 8*α*D)
    (hin : l*D ≤ 2*r*d*e) (hout : r*D ≤ 2*L) :
    M^2*l ≤ 384*α*L := by
  have hde := mul_le_mul h₁ h₂ (by positivity) (by positivity)
  apply le_of_mul_le_mul_right _ (sq_pos_of_pos hD)
  calc
    _ = l*D*(M^2*D) := by ring
    _ ≤ 2*r*d*e*(M^2*D) := mul_le_mul_of_nonneg_right hin (by positivity)
    _ = 2*(r*D)*(d*M*(e*M)) := by ring
    _ ≤ 2*(2*L)*(12*D*(8*α*D)) := mul_le_mul
      (mul_le_mul_of_nonneg_left hout (by norm_num)) hde (by positivity) (by positivity)
    _ = _ := by ring

end
end EpsNets3D.Transversals.Parabola
