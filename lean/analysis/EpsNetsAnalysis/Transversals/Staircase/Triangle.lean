module

public import EpsNetsAnalysis.Transversals.Staircase.Altitude

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    {x a b c d : E} {w s : ℝ}

theorem height_transport (x a b d : E) :
    altitude x a b ≤ altitude x a d + |along x a d| * altitude d a b := by
  obtain ⟨u,hu,ho,he⟩ := normal_witness x a b
  have ht := abs_real_inner_le_norm u (off x a d)
  have hT := (le_abs_self _).trans (ht.trans (mul_le_of_le_one_left (norm_nonneg _) hu))
  change ⟪u, off x a d⟫ ≤ altitude x a d at hT
  rw [off,inner_sub_right,real_inner_smul_right,he] at hT
  have hb := mul_le_mul_of_nonneg_left (dual_altitude hu ho d) (abs_nonneg (along x a d))
  rw [← abs_mul] at hb
  linarith [le_abs_self (along x a d * ⟪u,d-a⟫)]

theorem foot_length (x a d : E) : |along x a d| * ‖d-a‖ ≤ ‖x-a‖ := by
  by_cases hd : d = a
  · simp [hd]
  have hp : 0 < ‖d-a‖ := norm_pos_iff.mpr (sub_ne_zero.mpr hd)
  rw [along,abs_div,abs_of_pos (pow_pos hp 2)]
  have ht := abs_real_inner_le_norm (x-a) (d-a)
  field_simp
  rwa [mul_comm ‖d-a‖]

theorem height_small (x a b : E) : altitude x a b ≤ ‖x-a‖ := by
  obtain ⟨u,hu,_,he⟩ := normal_witness x a b
  rw [← he]
  exact (le_abs_self _).trans ((abs_real_inner_le_norm _ _).trans
    (mul_le_of_le_one_left (norm_nonneg _) hu))

omit [InnerProductSpace ℝ E] in
theorem other_side (x a b : E) : ‖x-b‖ ≤ ‖x-a‖ + ‖b-a‖ := by
  simpa [dist_eq_norm, norm_sub_rev b a] using dist_triangle x a b

theorem to_opposite (h : w < altitude x a b) (hp : 0 < ‖b-a‖)
    (hmax : ‖x-a‖ ≤ ‖b-a‖) : w < altitude b a x := by
  have ht := mul_lt_mul_of_pos_right h hp
  rw [swap_area] at ht
  exact lt_of_mul_lt_mul_right
    (ht.trans_le (mul_le_mul_of_nonneg_left hmax (altitude_nonneg _ _ _))) hp.le

-- 最高点与第三个旧点确定的细长三角形，即使底边选得很短也保持三分之一高度。
theorem robust_side (hw : 0 ≤ w) (h : w < altitude c a b)
    (hm : altitude d a b ≤ altitude c a b) (hd : w < altitude d a c) :
    w / 3 < altitude c a d ∧ w / 3 < altitude a c d := by
  have hc : 0 < ‖c-a‖ := (hw.trans_lt h).trans_le (height_small _ _ _)
  have ht := mul_lt_mul_of_pos_right hd hc
  have he := swap_area d a c
  have hf : altitude d a c * ‖c-a‖ = altitude a c d * ‖d-c‖ := by
    rw [altitude_flip d,norm_sub_rev c,swap_area]
  have hh := other_side d a c
  by_cases hl : ‖d-a‖ ≤ 2 * ‖c-a‖
  · have h1 := mul_le_mul_of_nonneg_left hl (altitude_nonneg c a d)
    have h2 := mul_le_mul_of_nonneg_left (show ‖d-c‖ ≤ 3 * ‖c-a‖ by linarith) (altitude_nonneg a c d)
    constructor
    · apply lt_of_mul_lt_mul_right _ hc.le
      linarith [mul_nonneg hw hc.le]
    · apply lt_of_mul_lt_mul_right _ hc.le
      linarith
  have hp : 0 < ‖d-a‖ := by linarith
  have ha : |along c a d| ≤ 1/2 := by
    apply le_of_mul_le_mul_right _ hp
    linarith [foot_length c a d]
  have hb : w/2 < altitude c a d := by
    have hl' := mul_le_mul ha hm (altitude_nonneg _ _ _) (by norm_num)
    linarith [height_transport c a b d]
  refine ⟨by linarith, ?_⟩
  apply lt_of_mul_lt_mul_right _ hp.le
  have hu := mul_le_mul_of_nonneg_left (show ‖d-c‖ ≤ 3/2 * ‖d-a‖ by linarith)
    (altitude_nonneg a c d)
  linarith [mul_lt_mul_of_pos_right hb hp]

-- 端点与每个旧点至少相隔一半的直径。
theorem far_end (hw : 0 ≤ w) (hs : 0 < s) (he : w < altitude x a b)
    (ha : s ≤ 2 * ‖b-a‖) (hb : ‖x-a‖ ≤ s) : w / 2 < altitude b a x := by
  apply lt_of_mul_lt_mul_right _ hs.le
  have hp : 0 < ‖b-a‖ := by linarith
  have h1 := mul_lt_mul_of_pos_right he hp
  rw [swap_area] at h1
  linarith [mul_le_mul_of_nonneg_left ha hw, mul_le_mul_of_nonneg_left hb (altitude_nonneg b a x)]

-- 若 D 靠近 AB 和 AC，它离 A 不足半个直径。对称地对 B 使用一次即得矛盾。
theorem corner_close (hw : 0 ≤ w) (hh : w < altitude c a b)
    (hs : ‖c-a‖ ≤ s) (hd : altitude d a b ≤ w/6)
    (he : altitude d a c ≤ w/6) : ‖d-a‖ < s/2 := by
  have hl : w < s := (hh.trans_le (height_small _ _ _)).trans_le hs
  obtain ⟨u,hu,ho,huv⟩ := normal_witness c a b
  have h1 := dual_altitude hu ho d
  have h2 := (abs_real_inner_le_norm u (off d a c)).trans
    (mul_le_of_le_one_left (norm_nonneg _) hu)
  change |⟪u,off d a c⟫| ≤ altitude d a c at h2
  rw [off,inner_sub_right,real_inner_smul_right,huv] at h2
  have ht : |along d a c| ≤ 1/3 := by
    apply le_of_mul_le_mul_right _ (hw.trans_lt hh)
    conv => lhs; rhs; rw [← abs_of_nonneg (altitude_nonneg c a b)]
    rw [← abs_mul,abs_le]
    obtain ⟨h3,h4⟩ := abs_le.mp h1
    obtain ⟨h5,h6⟩ := abs_le.mp h2
    constructor <;> linarith
  have hf : ‖d-a‖ ≤ altitude d a c + |along d a c| * ‖c-a‖ := by
    have hj := norm_add_le (off d a c) (along d a c • (c-a))
    rw [show off d a c + along d a c • (c-a) = d-a by unfold off; abel, norm_smul,Real.norm_eq_abs] at hj
    exact hj
  linarith [mul_le_mul ht hs (norm_nonneg _) (by norm_num : (0:ℝ) ≤ 1/3)]

end
end EpsNets3D.Transversals.Staircase
