module

public import EpsNetsAnalysis.Transversals.Progress.Cube
public import Mathlib.Analysis.InnerProductSpace.Projection.Reflection

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
open Nav Submodule
noncomputable section

abbrev V := Space 3
def vec (x y z : ℝ) : V := WithLp.toLp 2 ![x,y,z]

theorem dot (p q : V) :
    inner ℝ p q = p 0*q 0 + p 1*q 1 + p 2*q 2 := by
  rw [inner_sum,Fin.sum_univ_three]

theorem len (p : V) : ‖p‖^2 = (p 0)^2 + (p 1)^2 + (p 2)^2 := by
  rw [← real_inner_self_eq_norm_sq,dot]
  ring

theorem dot0 (x y z : ℝ) (p : V) : inner ℝ (vec x y z) p = x*p 0+y*p 1+z*p 2 := by
  rw [dot]; rfl

theorem len0 (x y z : ℝ) : ‖vec x y z‖^2 = x^2+y^2+z^2 := by
  rw [len]; rfl

-- 两次反射同时确定首轴与正向第二轴。零横向分量也允许。
set_option maxHeartbeats 520000 in
theorem frame (h w : V) :
    ∃ (T : V ≃ₗᵢ[ℝ] V) (a b : ℝ), T w = vec ‖w‖ 0 0 ∧ T h = vec a b 0 ∧
      0 ≤ b ∧ a^2+b^2 = ‖h‖^2 := by
  let w' := vec ‖w‖ 0 0
  have n : ‖w‖ = ‖w'‖ := by
    have p := norm_nonneg w'
    have q := norm_nonneg w
    have e : ‖w'‖^2 = ‖w‖^2 := by dsimp [w']; rw [len0]; ring
    nlinarith
  let U := reflection (ℝ ∙ (w - w'))ᗮ
  have uw : U w = w' := reflection_sub n
  let a := (U h) 0
  let b := Real.sqrt (((U h) 1)^2 + ((U h) 2)^2)
  let h' := vec a b 0
  have eq : b^2 = ((U h) 1)^2 + ((U h) 2)^2 := Real.sq_sqrt (by positivity)
  have e : a^2+b^2 = ‖U h‖^2 := by
    rw [eq,len,add_assoc]
  have hn : ‖U h‖ = ‖h'‖ := by
    have s : ‖h'‖^2 = ‖U h‖^2 := by dsimp only [h']; rw [len0,e]; ring
    nlinarith [norm_nonneg h',norm_nonneg (U h)]
  let R := reflection (ℝ ∙ (U h - h'))ᗮ
  have rw' : R w' = w' := by
    apply reflection_mem_subspace_eq_self
    rw [mem_orthogonal_singleton_iff_inner_left,inner_sub_right,dot0,dot0]
    change ‖w‖ * a + 0 * _ + 0 * _ - (‖w‖ * a + 0 * _ + 0 * _) = 0
    ring
  have rh : R (U h) = h' := reflection_sub hn
  refine ⟨U.trans R,a,b,?_,?_,Real.sqrt_nonneg _,?_⟩
  · rw [LinearIsometryEquiv.trans_apply,uw,rw']
  · rw [LinearIsometryEquiv.trans_apply,rh]
  · rwa [U.norm_map] at e

def root := Real.sqrt 3

theorem root_sq : root^2 = 3 := Real.sq_sqrt (by norm_num)
theorem root_pos : 0 < root := by unfold root; positivity

theorem root_range : (1732:ℝ) ≤ 1000*root ∧ 1000*root ≤ 1733 := by
  constructor <;> nlinarith [root_sq,root_pos]

-- 在 a ≥ H/2 时，用圆方程直接比较斜率，免去导数和除零情形。
theorem steep {H a b X Y : ℝ} (hh : 0 < H) (hb : 0 ≤ b)
    (sq : a^2+b^2 = H^2) (ha : H ≤ 2*a) (hx : H < 2*X)
    (hy : 2*(a*X+b*Y) ≤ H^2) : X + root*Y ≤ H := by
  have aH : a ≤ H := le_of_sq_le_sq (by nlinarith) hh.le
  have rb : b ≤ root*a := by
    apply le_of_sq_le_sq _ (mul_nonneg root_pos.le (by linarith))
    rw [mul_pow,root_sq]
    nlinarith
  have ar : root*(H-a) ≤ b := by
    apply le_of_sq_le_sq _ hb
    rw [mul_pow,root_sq]
    nlinarith [mul_nonneg (sub_nonneg.mpr aH) (sub_nonneg.mpr ha)]
  have p : 0 < b := by
    by_contra! e
    have z : b = 0 := le_antisymm e hb
    subst b
    have m : H = a := by nlinarith
    rw [← m] at hy
    nlinarith
  apply le_of_mul_le_mul_left _ p
  linarith only [mul_nonneg (sub_nonneg.mpr rb) (sub_nonneg.mpr hx.le),
    mul_le_mul_of_nonneg_left ar hh.le,mul_le_mul_of_nonneg_left hy root_pos.le]

theorem shallow {H W a b X Y : ℝ} (hh : 0 < H) (hw : H ≤ W) (hb : 0 ≤ b)
    (sq : a^2+b^2 = H^2) (ha : 2*a*W > H^2) (hx : W < 2*X)
    (hy : 2*(a*X+b*Y) ≤ H^2) (y : 0 ≤ Y) : X + root*Y ≤ W := by
  by_cases e : H ≤ 2*a
  · exact (steep hh hb sq e (hw.trans_lt hx) hy).trans hw
  have p : 0 < a := by nlinarith [hh.trans_le hw]
  have m : root*a ≤ b := by
    apply le_of_sq_le_sq _ hb
    rw [mul_pow,root_sq]
    nlinarith
  apply le_of_mul_le_mul_left _ p
  linarith only [mul_le_mul_of_nonneg_right m y,ha,hy]

end
end EpsNets3D.Transversals.GreedyCap
