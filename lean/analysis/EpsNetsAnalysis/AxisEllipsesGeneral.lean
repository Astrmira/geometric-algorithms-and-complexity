/-
  开放问题 2a（平面无胖度限制一般轴平行开椭圆族 `E_axis` 的原始强 ε-网、中心二分偏斜 Zarankiewicz 上界、
  双层护卫圆弧低浅胞腔代理屏障与首个突破常数 `2` 的任意大点数无限平移圣杯定理）：
  `EpsNetsAnalysis.AxisEllipsesGeneral`

  本模块在零自定义公理（仅依赖标准 `propext`、`Classical.choice`、`Quot.sound`）下完整形式化 9 大突破定理：
  1. `halfplane_outer_center_ellipses_no_six_y_alternation`（定理 2a.1）：
     无任何胖度假设的左心轴平行开椭圆在右半平面 `{x > xCut}` 内按纵坐标绝无长度 `6` 的差集交替（严格 `(AB)³`-free）；
  2. `parabola_first_quadrant_unit_arc_at_most_three_intersections`（定理 2a.2）：
     免微积分闵可夫斯基 Gram 行列式外接圆二阶差商精确平方恒等式 `4 a² = (1 + s₁₂²)(1 + s₂₃²)(1 + s₁₃²)`，
     纯代数证明任意二次抛物线与第一象限开单位圆弧至多只有 `3` 个交点；
  3. `double_layer_guarded_arc_parabolic_cap_at_most_two`（定理 2a.3）：
     任意规模双层交错护卫圆弧上，任何避开护卫点的开矩形至多捕获 `1` 个内圈弧点，
     任何避开护卫点的截断二次抛物顶盖至多捕获 `2` 个内圈弧点（彻底阻断低浅胞腔代理剥离路线）；
  4. `cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich`（定理 2a.4）：
     跨纵横比 `B` 倍椭圆公共割线的极点 `O(1/B)` 坍缩定理与极点邻域 `O(B⁻⁴)` 纯二次无奇三次项抛物夹逼带定理
     （从代数根源解释护卫圆弧在跨尺度堆叠下的二次抛物退化）；
  5. `halfplane_outer_center_ellipses_kt2_ds14_bound`（定理 2a.5）：
     无胖度限制半平面外心椭圆跨界 `K_{t,2}`-free 关联的阶 `14` Davenport–Schinzel 上界定理；
  6. `general_axis_ellipses_bisection_kt2_bound`（定理 2a.6）：
     无胖度限制全尺度 `E_axis` 零范围复制的端到端中心二分偏斜 `K_{t,2}`-free Zarankiewicz 主定理；
  7. `general_axis_ellipses_universal_codegree_collapse`（定理 2a.7）：
     任意两椭圆至多共 L 点、迹重达到给定门槛时，控制 r 乘标签数。点对共度的版本见 VertexPairCodegree。
  8. `planar_axis_ellipses_holy_grail_dual_lp`（定理 2a.8）：
     平面 29 点显式圣杯构型 `n29r4_elli_pts ⊂ ℤ²` 在连续轴平行开椭圆族 `ContinuousAxisEllipse2 ℝ` 上的
     28 边满载整数对偶分数匹配定理（每点均匀负载 `23100`，`4 * ∑ w_e = 29 * 23100`，即 `τ_LP = 29 / 4 = 7.25`）；
  9. `planar_axis_ellipses_infinite_translates_60_29`（定理 2a.9）：
     对任意正整数 `t ≥ 1`，将 29 点圣杯构型沿 X 轴以步长 `3 × 10^9` 平移 `t` 份，
     所得基数 `29 * t` 的平面整数点集 `P_t ⊂ ℤ² ⊂ ℝ²` 在任意小尺度 `ε = 4 / (29 * t)` 下强制一切强 `ε`-网满足
     `|N| ≥ 15 * t` 与 `ε * |N| ≥ 60 / 29 ≈ 2.068966 > 2`（二维平面 `E_axis` 首个突破阈值 `2` 的形式化定理）！
-/
module

public import EpsNetsAnalysis.FatEllipsesUnconditional
public import EpsNetsAnalysis.AxisEllipsesGrailCert

@[expose] public section

namespace EpsNets3D
noncomputable section
open Finset
open scoped Classical BigOperators

/-! ### 1. 无胖度限制半平面外心椭圆 `(AB)³`-free 定理与中心二分偏斜 `K_{t,2}`-free / 有迹重门槛的范围交界 -/

/-- 左心轴平行开椭圆 `E`（`E.cx ≤ xCut`）在右半平面 `{x > xCut}` 上的连续水平越界包络函数。 -/
def rightCap (xCut : ℝ) (E : SemiAxisEllipse2 ℝ) (y : ℝ) : ℝ :=
  xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - ((y - E.cy) / E.b) ^ 2)))

private theorem rightCap_continuous (xCut : ℝ) (E : SemiAxisEllipse2 ℝ) :
    Continuous (rightCap xCut E) := by
  have h_rad : Continuous (fun y : ℝ => 1 - ((y - E.cy) / E.b) ^ 2) :=
    continuous_const.sub (((continuous_id.sub continuous_const).div_const E.b).pow 2)
  have h_sqrt : Continuous (fun y : ℝ => Real.sqrt (max 0 (1 - ((y - E.cy) / E.b) ^ 2))) :=
    Real.continuous_sqrt.comp ((continuous_const : Continuous fun _ : ℝ => (0 : ℝ)).max h_rad)
  have h_lin : Continuous (fun y : ℝ => (E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - ((y - E.cy) / E.b) ^ 2))) :=
    (continuous_const : Continuous fun _ : ℝ => E.cx - xCut).add
      ((continuous_const : Continuous fun _ : ℝ => E.a).mul h_sqrt)
  exact (continuous_const : Continuous fun _ : ℝ => xCut).add
    ((continuous_const : Continuous fun _ : ℝ => (0 : ℝ)).max h_lin)

private theorem rightCap_gt_iff_contains (xCut : ℝ) (E : SemiAxisEllipse2 ℝ)
    (hcx : E.cx ≤ xCut) (pt : ℝ × ℝ) (hx : xCut < pt.1) :
    E.contains pt ↔ pt.1 < rightCap xCut E pt.2 := by
  have ha : 0 < E.a := E.a_pos
  have hb : 0 < E.b := E.b_pos
  unfold SemiAxisEllipse2.contains rightCap
  let rad : ℝ := 1 - ((pt.2 - E.cy) / E.b) ^ 2
  have h_sq_form :
      ((pt.1 - E.cx) / E.a) * ((pt.1 - E.cx) / E.a) +
      ((pt.2 - E.cy) / E.b) * ((pt.2 - E.cy) / E.b) =
      ((pt.1 - E.cx) / E.a) ^ 2 + (1 - rad) := by
    dsimp [rad]; ring
  rw [h_sq_form]
  change ((pt.1 - E.cx) / E.a) ^ 2 + (1 - rad) < 1 ↔
    pt.1 < xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 rad))
  have hdx_pos : 0 < pt.1 - E.cx := by linarith only [hcx, hx]
  have hdx_div_pos : 0 < (pt.1 - E.cx) / E.a := div_pos hdx_pos ha
  constructor
  · intro h_in
    have h_lt_rad : ((pt.1 - E.cx) / E.a) ^ 2 < rad := by linarith only [h_in]
    have h_rad_pos : 0 < rad := lt_of_le_of_lt (sq_nonneg _) h_lt_rad
    have h_max_rad : max 0 rad = rad := max_eq_right h_rad_pos.le
    rw [h_max_rad]
    have h_sq_sqrt : (Real.sqrt rad) ^ 2 = rad := Real.sq_sqrt h_rad_pos.le
    rw [← h_sq_sqrt] at h_lt_rad
    have h_sqrt_nn : 0 ≤ Real.sqrt rad := Real.sqrt_nonneg rad
    have h_base_lt : (pt.1 - E.cx) / E.a < Real.sqrt rad := by
      nlinarith only [h_lt_rad, hdx_div_pos, h_sqrt_nn]
    have h_mul_a : pt.1 - E.cx < E.a * Real.sqrt rad := by
      have hm := (div_lt_iff₀ ha).mp h_base_lt
      linarith only [hm, mul_comm E.a (Real.sqrt rad)]
    have h_rhs_pos : 0 < (E.cx - xCut) + E.a * Real.sqrt rad := by linarith only [hx, h_mul_a]
    rw [max_eq_right h_rhs_pos.le]
    linarith only [h_mul_a]
  · intro h_cap
    have h_pos_max : 0 < max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 rad)) := by
      linarith only [hx, h_cap]
    have h_inner_pos : 0 < (E.cx - xCut) + E.a * Real.sqrt (max 0 rad) := by
      by_contra! h_le
      rw [max_eq_left h_le] at h_pos_max
      exact lt_irrefl 0 h_pos_max
    rw [max_eq_right h_inner_pos.le] at h_cap
    have h_dx_lt : pt.1 - E.cx < E.a * Real.sqrt (max 0 rad) := by linarith only [h_cap]
    have h_asqrt_pos : 0 < E.a * Real.sqrt (max 0 rad) := lt_trans hdx_pos h_dx_lt
    have h_rad_pos : 0 < rad := by
      by_contra! h_rad_le
      rw [max_eq_left h_rad_le, Real.sqrt_zero, mul_zero] at h_asqrt_pos
      exact lt_irrefl 0 h_asqrt_pos
    rw [max_eq_right h_rad_pos.le] at h_dx_lt
    have h_div_lt : (pt.1 - E.cx) / E.a < Real.sqrt rad :=
      (div_lt_iff₀ ha).mpr (by linarith only [h_dx_lt, mul_comm E.a (Real.sqrt rad)])
    have h_sq_lt : ((pt.1 - E.cx) / E.a) ^ 2 < (Real.sqrt rad) ^ 2 := by
      have h_sqrt_nn : 0 ≤ Real.sqrt rad := Real.sqrt_nonneg rad
      nlinarith only [h_div_lt, hdx_div_pos, h_sqrt_nn]
    rw [Real.sq_sqrt h_rad_pos.le] at h_sq_lt
    linarith only [h_sq_lt]

private theorem rightCap_onBoundary (xCut : ℝ) (E : SemiAxisEllipse2 ℝ)
    (hcx : E.cx ≤ xCut) (y : ℝ) (h_gt : xCut < rightCap xCut E y) :
    E.onBoundary (rightCap xCut E y, y) := by
  have ha : 0 < E.a := E.a_pos
  unfold rightCap at h_gt
  unfold SemiAxisEllipse2.onBoundary rightCap
  let rad : ℝ := 1 - ((y - E.cy) / E.b) ^ 2
  change xCut < xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 rad)) at h_gt
  have h_max_pos : 0 < max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 rad)) := by linarith only [h_gt]
  have h_inner_pos : 0 < (E.cx - xCut) + E.a * Real.sqrt (max 0 rad) := by
    by_contra! h_le
    rw [max_eq_left h_le] at h_max_pos
    exact lt_irrefl 0 h_max_pos
  have h_asqrt_pos : 0 < E.a * Real.sqrt (max 0 rad) := by linarith only [hcx, h_inner_pos]
  have h_rad_pos : 0 < rad := by
    by_contra! h_le
    rw [max_eq_left h_le, Real.sqrt_zero, mul_zero] at h_asqrt_pos
    exact lt_irrefl 0 h_asqrt_pos
  change (((xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 rad))) - E.cx) / E.a) ^ 2 +
    ((y - E.cy) / E.b) ^ 2 = 1
  rw [max_eq_right h_inner_pos.le, max_eq_right h_rad_pos.le]
  have h_cancel : ((xCut + ((E.cx - xCut) + E.a * Real.sqrt rad) - E.cx) / E.a) = Real.sqrt rad := by
    field_simp [ha.ne']; ring
  rw [h_cancel, Real.sq_sqrt h_rad_pos.le]
  dsimp [rad]; ring

private theorem rightCap_gt_convex (xCut : ℝ) (E : SemiAxisEllipse2 ℝ)
    {y1 y y2 : ℝ} (h1 : y1 ≤ y) (h2 : y ≤ y2)
    (hc1 : xCut < rightCap xCut E y1) (hc2 : xCut < rightCap xCut E y2) :
    xCut < rightCap xCut E y := by
  have hb : 0 < E.b := E.b_pos
  let u1 := (y1 - E.cy) / E.b
  let u := (y - E.cy) / E.b
  let u2 := (y2 - E.cy) / E.b
  have hu1 : u1 ≤ u := div_le_div_of_nonneg_right (by linarith only [h1]) hb.le
  have hu2 : u ≤ u2 := div_le_div_of_nonneg_right (by linarith only [h2]) hb.le
  have hu_sq : u ^ 2 ≤ max (u1 ^ 2) (u2 ^ 2) := by
    by_cases hu_nn : 0 ≤ u
    · exact le_trans (by nlinarith only [hu_nn, hu2] : u ^ 2 ≤ u2 ^ 2) (le_max_right _ _)
    · exact le_trans (by nlinarith only [hu_nn, hu1] : u ^ 2 ≤ u1 ^ 2) (le_max_left _ _)
  rcases max_choice (u1 ^ 2) (u2 ^ 2) with h_m1 | h_m2
  · rw [h_m1] at hu_sq
    have h_rad_le : 1 - u1 ^ 2 ≤ 1 - u ^ 2 := by linarith only [hu_sq]
    have h_sqrt_le : Real.sqrt (max 0 (1 - u1 ^ 2)) ≤ Real.sqrt (max 0 (1 - u ^ 2)) :=
      Real.sqrt_le_sqrt (max_le_max le_rfl h_rad_le)
    have h_cap_le : rightCap xCut E y1 ≤ rightCap xCut E y := by
      unfold rightCap
      change xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - u1 ^ 2))) ≤
        xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - u ^ 2)))
      have ha_nn : 0 ≤ E.a := E.a_pos.le
      have h_mul_le := mul_le_mul_of_nonneg_left h_sqrt_le ha_nn
      exact add_le_add le_rfl (max_le_max le_rfl (by linarith only [h_mul_le]))
    exact lt_of_lt_of_le hc1 h_cap_le
  · rw [h_m2] at hu_sq
    have h_rad_le : 1 - u2 ^ 2 ≤ 1 - u ^ 2 := by linarith only [hu_sq]
    have h_sqrt_le : Real.sqrt (max 0 (1 - u2 ^ 2)) ≤ Real.sqrt (max 0 (1 - u ^ 2)) :=
      Real.sqrt_le_sqrt (max_le_max le_rfl h_rad_le)
    have h_cap_le : rightCap xCut E y2 ≤ rightCap xCut E y := by
      unfold rightCap
      change xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - u2 ^ 2))) ≤
        xCut + max 0 ((E.cx - xCut) + E.a * Real.sqrt (max 0 (1 - u ^ 2)))
      have ha_nn : 0 ≤ E.a := E.a_pos.le
      have h_mul_le := mul_le_mul_of_nonneg_left h_sqrt_le ha_nn
      exact add_le_add le_rfl (max_le_max le_rfl (by linarith only [h_mul_le]))
    exact lt_of_lt_of_le hc2 h_cap_le

/-- **定理 2a.1（无胖度限制半平面外心椭圆 `(AB)³`-free 六交替不可能定理）**：
    设 `E1, E2` 为任意两颗中心均在闭左半平面 `{cx ≤ xCut}` 内的平面轴平行开椭圆（纵横比 `a / b ∈ (0, ∞)` 完全任意！），
    则在开右半平面 `{x > xCut}` 内，任意 `6` 个按纵坐标非递减排列的点绝不可能在 `E1 \ E2` 与 `E2 \ E1` 之间交替！ -/
theorem halfplane_outer_center_ellipses_no_six_y_alternation
    (xCut : ℝ) (E1 E2 : SemiAxisEllipse2 ℝ)
    (hcx1 : E1.cx ≤ xCut) (hcx2 : E2.cx ≤ xCut)
    (p : Fin 6 → ℝ × ℝ)
    (hx_gt : ∀ k : Fin 6, xCut < (p k).1)
    (hy_ord : ∀ i : Fin 5, (p i.castSucc).2 ≤ (p i.succ).2)
    (h_alt : ∀ k : Fin 6,
      if k.1 % 2 = 0 then E1.contains (p k) ∧ ¬ E2.contains (p k)
      else E2.contains (p k) ∧ ¬ E1.contains (p k)) :
    False := by
  have hne : E1 ≠ E2 := by
    intro h_eq
    subst h_eq
    have h0 : E1.contains (p 0) ∧ ¬ E1.contains (p 0) := by simpa using h_alt 0
    exact h0.2 h0.1
  let y (k : Fin 6) : ℝ := (p k).2
  have hy_le : ∀ a b : Fin 6, a ≤ b → y a ≤ y b := by
    intro a b hab
    obtain ⟨d, hd⟩ : ∃ d, b.1 = a.1 + d := ⟨b.1 - a.1, by rw [Fin.le_def] at hab; omega⟩
    induction d generalizing b with
    | zero =>
      have hab_eq : a = b := Fin.ext (by omega)
      rw [hab_eq]
    | succ d' ih =>
      let b' : Fin 6 := ⟨a.1 + d', by omega⟩
      have hb'_le : a ≤ b' := by rw [Fin.le_def]; dsimp [b']; omega
      have h_step := hy_ord ⟨a.1 + d', by omega⟩
      have hb'_eq : (⟨a.1 + d', by omega⟩ : Fin 5).castSucc = b' := Fin.ext rfl
      have hb_eq : (⟨a.1 + d', by omega⟩ : Fin 5).succ = b := Fin.ext (by dsimp; omega)
      rw [hb'_eq, hb_eq] at h_step
      exact le_trans (ih b' hb'_le rfl) h_step
  let f1 := rightCap xCut E1
  let f2 := rightCap xCut E2
  let g (v : ℝ) : ℝ := f1 v - f2 v
  have hg_cont : Continuous g := (rightCap_continuous xCut E1).sub (rightCap_continuous xCut E2)
  have h_even_prop : ∀ k : Fin 6, k.1 % 2 = 0 → xCut < f1 (y k) ∧ 0 < g (y k) := by
    intro k hev
    have hk := h_alt k
    simp only [hev, ↓reduceIte] at hk
    have h_in1 : (p k).1 < f1 (y k) := (rightCap_gt_iff_contains xCut E1 hcx1 (p k) (hx_gt k)).mp hk.1
    have h_out2 : f2 (y k) ≤ (p k).1 := by
      by_contra! h_lt
      exact hk.2 ((rightCap_gt_iff_contains xCut E2 hcx2 (p k) (hx_gt k)).mpr h_lt)
    exact ⟨lt_trans (hx_gt k) h_in1, by dsimp [g]; linarith only [h_in1, h_out2]⟩
  have h_odd_prop : ∀ k : Fin 6, k.1 % 2 ≠ 0 → xCut < f2 (y k) ∧ g (y k) < 0 := by
    intro k hodd
    have hk := h_alt k
    simp only [hodd, ↓reduceIte] at hk
    have h_in2 : (p k).1 < f2 (y k) := (rightCap_gt_iff_contains xCut E2 hcx2 (p k) (hx_gt k)).mp hk.1
    have h_out1 : f1 (y k) ≤ (p k).1 := by
      by_contra! h_lt
      exact hk.2 ((rightCap_gt_iff_contains xCut E1 hcx1 (p k) (hx_gt k)).mpr h_lt)
    exact ⟨lt_trans (hx_gt k) h_in2, by dsimp [g]; linarith only [h_in2, h_out1]⟩
  -- 在 5 个相邻区间上提取 5 个严格递增实根 w i
  have h_root : ∀ i : Fin 5, ∃ w : ℝ, y i.castSucc < w ∧ w < y i.succ ∧ g w = 0 := by
    intro i
    have hle : y i.castSucc ≤ y i.succ := hy_ord i
    by_cases hev : i.1 % 2 = 0
    · have hodd : (i.1 + 1) % 2 ≠ 0 := by omega
      have hsl := (h_even_prop i.castSucc hev).2
      have hsr := (h_odd_prop i.succ hodd).2
      have h0_mem : (0 : ℝ) ∈ Set.Icc (g (y i.succ)) (g (y i.castSucc)) := ⟨hsr.le, hsl.le⟩
      obtain ⟨w, hw_Icc, hgw⟩ := intermediate_value_Icc' hle hg_cont.continuousOn h0_mem
      have hne_l : w ≠ y i.castSucc := fun h => by rw [h] at hgw; linarith only [hgw, hsl]
      have hne_r : w ≠ y i.succ := fun h => by rw [h] at hgw; linarith only [hgw, hsr]
      exact ⟨w, lt_of_le_of_ne hw_Icc.1 hne_l.symm, lt_of_le_of_ne hw_Icc.2 hne_r, hgw⟩
    · have hev_nxt : (i.1 + 1) % 2 = 0 := by omega
      have hsl := (h_odd_prop i.castSucc hev).2
      have hsr := (h_even_prop i.succ hev_nxt).2
      have h0_mem : (0 : ℝ) ∈ Set.Icc (g (y i.castSucc)) (g (y i.succ)) := ⟨hsl.le, hsr.le⟩
      obtain ⟨w, hw_Icc, hgw⟩ := intermediate_value_Icc hle hg_cont.continuousOn h0_mem
      have hne_l : w ≠ y i.castSucc := fun h => by rw [h] at hgw; linarith only [hgw, hsl]
      have hne_r : w ≠ y i.succ := fun h => by rw [h] at hgw; linarith only [hgw, hsr]
      exact ⟨w, lt_of_le_of_ne hw_Icc.1 hne_l.symm, lt_of_le_of_ne hw_Icc.2 hne_r, hgw⟩
  let w (i : Fin 5) : ℝ := Classical.choose (h_root i)
  have hw_spec : ∀ i : Fin 5, y i.castSucc < w i ∧ w i < y i.succ ∧ g (w i) = 0 :=
    fun i => Classical.choose_spec (h_root i)
  have hw_mono : StrictMono w := by
    intro i j hij
    have h_mid : i.succ ≤ j.castSucc := by rw [Fin.le_def]; rw [Fin.lt_def] at hij; dsimp; omega
    exact lt_trans (lt_of_lt_of_le (hw_spec i).2.1 (hy_le i.succ j.castSucc h_mid)) (hw_spec j).1
  -- 由区间凸性证明全部 5 个根均满足 xCut < f1 (w i) = f2 (w i)！
  have hw_gt : ∀ i : Fin 5, xCut < f1 (w i) := by
    intro i
    by_cases hi4 : i.1 < 4
    · have h_lo : y 0 ≤ w i :=
        le_trans (hy_le 0 i.castSucc (by rw [Fin.le_def]; dsimp; omega)) (hw_spec i).1.le
      have h_hi : w i ≤ y 4 :=
        le_trans (hw_spec i).2.1.le (hy_le i.succ 4 (by rw [Fin.le_def]; dsimp; omega))
      exact rightCap_gt_convex xCut E1 h_lo h_hi
        (h_even_prop 0 (by decide)).1 (h_even_prop 4 (by decide)).1
    · have hi_eq : i = 4 := Fin.ext (by omega)
      subst hi_eq
      have h_lo : y 1 ≤ w 4 :=
        le_trans (hy_le 1 (4 : Fin 5).castSucc (by decide)) (hw_spec 4).1.le
      have h_hi : w 4 ≤ y 5 := (hw_spec 4).2.1.le
      have hf2_gt : xCut < f2 (w 4) :=
        rightCap_gt_convex xCut E2 h_lo h_hi
          (h_odd_prop 1 (by decide)).1 (h_odd_prop 5 (by decide)).1
      have hgw4 := (hw_spec 4).2.2
      dsimp [g] at hgw4
      linarith only [hf2_gt, hgw4]
  let q (i : Fin 5) : ℝ × ℝ := (f1 (w i), w i)
  have hq_inj : Function.Injective q := by
    intro i j heq
    exact hw_mono.injective (congrArg Prod.snd heq)
  have hq_bd : ∀ i : Fin 5, E1.onBoundary (q i) ∧ E2.onBoundary (q i) := by
    intro i
    have hgt1 := hw_gt i
    have hgw := (hw_spec i).2.2
    have hf_eq : f1 (w i) = f2 (w i) := by dsimp [g] at hgw; linarith only [hgw]
    have hgt2 : xCut < f2 (w i) := hf_eq ▸ hgt1
    refine ⟨rightCap_onBoundary xCut E1 hcx1 (w i) hgt1, ?_⟩
    dsimp [q]
    rw [hf_eq]
    exact rightCap_onBoundary xCut E2 hcx2 (w i) hgt2
  let S : Finset (ℝ × ℝ) := Finset.univ.image q
  have hS_card : S.card = 5 := by
    dsimp [S]; rw [Finset.card_image_of_injective _ hq_inj, Finset.card_fin]
  have hS_bd : ∀ pt ∈ S, E1.onBoundary pt ∧ E2.onBoundary pt := by
    intro pt hpt
    obtain ⟨i, _, rfl⟩ := Finset.mem_image.mp hpt
    exact hq_bd i
  have h_le4 := axis_ellipses_boundary_at_most_four_intersections E1 E2 hne S hS_bd
  omega

/-! ### 2. 免微积分闵可夫斯基 Gram 行列式外接圆差商恒等式、抛物线—圆弧三交点与双层护卫圆弧两内点屏障 -/

/-- **定理 2a.2（免微积分纯代数：任意实二次抛物线与第一象限开单位圆弧至多三交点定理）**：
    设 `a, b, c ∈ ℝ`，则二次抛物线 `y = a x² + b x + c` 与第一象限开单位圆弧
    `{(x, y) : x > 0 ∧ y > 0 ∧ x² + y² = 1}` 至多只有 `3` 个交点！
    （证明：利用闵可夫斯基 Gram 行列式导出单位圆三点二阶差商精确平方恒等式
    `4 a² = (1 + s₁₂²)(1 + s₂₃²)(1 + s₁₃²)`，由第一象限弦斜率绝对值随横坐标严格递增导出 `4 a² < 4 a²` 矛盾！） -/
theorem parabola_first_quadrant_unit_arc_at_most_three_intersections
    (a b c : ℝ) (S : Finset ℝ)
    (hS : ∀ x ∈ S, 0 < x ∧ 0 < a * x ^ 2 + b * x + c ∧
      x ^ 2 + (a * x ^ 2 + b * x + c) ^ 2 = 1) :
    S.card ≤ 3 := by
  by_contra! h_gt3
  have h_ge4 : 4 ≤ S.card := by omega
  obtain ⟨T, hT_sub, hT_card⟩ := Finset.exists_subset_card_eq h_ge4
  -- 逐次取极小元排出严格递增的四个正实数 r1 < r2 < r3 < r4
  obtain ⟨r1, hr1_T, hr1_min⟩ : ∃ r1 ∈ T, ∀ z ∈ T, r1 ≤ z :=
    ⟨T.min' (Finset.card_pos.mp (by omega)), Finset.min'_mem T _, fun z hz => Finset.min'_le T z hz⟩
  let T3 := T.erase r1
  have hT3_card : T3.card = 3 := by rw [Finset.card_erase_of_mem hr1_T, hT_card]
  obtain ⟨r2, hr2_T3, hr2_min⟩ : ∃ r2 ∈ T3, ∀ z ∈ T3, r2 ≤ z :=
    ⟨T3.min' (Finset.card_pos.mp (by omega)), Finset.min'_mem T3 _, fun z hz => Finset.min'_le T3 z hz⟩
  let T2 := T3.erase r2
  have hT2_card : T2.card = 2 := by rw [Finset.card_erase_of_mem hr2_T3, hT3_card]
  obtain ⟨r3, hr3_T2, hr3_min⟩ : ∃ r3 ∈ T2, ∀ z ∈ T2, r3 ≤ z :=
    ⟨T2.min' (Finset.card_pos.mp (by omega)), Finset.min'_mem T2 _, fun z hz => Finset.min'_le T2 z hz⟩
  let T1 := T2.erase r3
  have hT1_card : T1.card = 1 := by rw [Finset.card_erase_of_mem hr3_T2, hT2_card]
  obtain ⟨r4, hr4_eq⟩ := Finset.card_eq_one.mp hT1_card
  have hr4_T1 : r4 ∈ T1 := by rw [hr4_eq]; simp
  have hr4_T2 : r4 ∈ T2 := Finset.mem_of_mem_erase hr4_T1
  have hr4_T3 : r4 ∈ T3 := Finset.mem_of_mem_erase hr4_T2
  have hr3_T3 : r3 ∈ T3 := Finset.mem_of_mem_erase hr3_T2
  have hr1_S : r1 ∈ S := hT_sub hr1_T
  have hr2_S : r2 ∈ S := hT_sub (Finset.mem_of_mem_erase hr2_T3)
  have hr3_S : r3 ∈ S := hT_sub (Finset.mem_of_mem_erase hr3_T3)
  have hr4_S : r4 ∈ S := hT_sub (Finset.mem_of_mem_erase hr4_T3)
  have h12 : r1 < r2 := lt_of_le_of_ne (hr1_min r2 (Finset.mem_of_mem_erase hr2_T3)) (Finset.ne_of_mem_erase hr2_T3).symm
  have h23 : r2 < r3 := lt_of_le_of_ne (hr2_min r3 hr3_T3) (Finset.ne_of_mem_erase hr3_T2).symm
  have h34 : r3 < r4 := lt_of_le_of_ne (hr3_min r4 hr4_T2) (Finset.ne_of_mem_erase hr4_T1).symm
  obtain ⟨y1, hy1_def⟩ : ∃ y1, y1 = a * r1 ^ 2 + b * r1 + c := ⟨_, rfl⟩
  obtain ⟨y2, hy2_def⟩ : ∃ y2, y2 = a * r2 ^ 2 + b * r2 + c := ⟨_, rfl⟩
  obtain ⟨y3, hy3_def⟩ : ∃ y3, y3 = a * r3 ^ 2 + b * r3 + c := ⟨_, rfl⟩
  obtain ⟨y4, hy4_def⟩ : ∃ y4, y4 = a * r4 ^ 2 + b * r4 + c := ⟨_, rfl⟩
  obtain ⟨hr1_pos, hy1_pos, hc1⟩ := hS r1 hr1_S
  obtain ⟨hr2_pos, hy2_pos, hc2⟩ := hS r2 hr2_S
  obtain ⟨hr3_pos, hy3_pos, hc3⟩ := hS r3 hr3_S
  obtain ⟨hr4_pos, hy4_pos, hc4⟩ := hS r4 hr4_S
  rw [← hy1_def] at hy1_pos hc1
  rw [← hy2_def] at hy2_pos hc2
  rw [← hy3_def] at hy3_pos hc3
  rw [← hy4_def] at hy4_pos hc4
  -- 单位圆三点闵可夫斯基 Gram 行列式外接圆差商精确平方引理
  have h_gram_ident : ∀ (u1 v1 u2 v2 u3 v3 : ℝ),
      u1 ^ 2 + v1 ^ 2 = 1 → u2 ^ 2 + v2 ^ 2 = 1 → u3 ^ 2 + v3 ^ 2 = 1 →
      u1 < u2 → u2 < u3 →
      v1 = a * u1 ^ 2 + b * u1 + c →
      v2 = a * u2 ^ 2 + b * u2 + c →
      v3 = a * u3 ^ 2 + b * u3 + c →
      4 * a ^ 2 * ((u2 - u1) ^ 2 * (u3 - u2) ^ 2 * (u3 - u1) ^ 2) =
      ((u2 - u1) ^ 2 + (v2 - v1) ^ 2) *
      ((u3 - u2) ^ 2 + (v3 - v2) ^ 2) *
      ((u3 - u1) ^ 2 + (v3 - v1) ^ 2) := by
    intro u1 v1 u2 v2 u3 v3 eq1 eq2 eq3 _ _ hv1 hv2 hv3
    have h_area : (u2 - u1) * (v3 - v2) - (u3 - u2) * (v2 - v1) =
        a * (u2 - u1) * (u3 - u2) * (u3 - u1) := by
      rw [hv1, hv2, hv3]; ring
    have hL12 : (u2 - u1) ^ 2 + (v2 - v1) ^ 2 = 2 * (1 - u1 * u2 - v1 * v2) := by
      linarith only [eq1, eq2, sub_sq u2 u1, sub_sq v2 v1]
    have hL23 : (u3 - u2) ^ 2 + (v3 - v2) ^ 2 = 2 * (1 - u2 * u3 - v2 * v3) := by
      linarith only [eq2, eq3, sub_sq u3 u2, sub_sq v3 v2]
    have hL13 : (u3 - u1) ^ 2 + (v3 - v1) ^ 2 = 2 * (1 - u1 * u3 - v1 * v3) := by
      linarith only [eq1, eq3, sub_sq u3 u1, sub_sq v3 v1]
    rw [hL12, hL23, hL13]
    have h_ring : 4 * ((u2 - u1) * (v3 - v2) - (u3 - u2) * (v2 - v1)) ^ 2 +
        4 * (1 - u1 ^ 2 - v1 ^ 2) * (1 - u2 * u3 - v2 * v3) ^ 2 +
        4 * (1 - u2 ^ 2 - v2 ^ 2) * (1 - u1 * u3 - v1 * v3) ^ 2 +
        4 * (1 - u3 ^ 2 - v3 ^ 2) * (1 - u1 * u2 - v1 * v2) ^ 2 -
        4 * (1 - u1 ^ 2 - v1 ^ 2) * (1 - u2 ^ 2 - v2 ^ 2) * (1 - u3 ^ 2 - v3 ^ 2) =
        (2 * (1 - u1 * u2 - v1 * v2)) *
        (2 * (1 - u2 * u3 - v2 * v3)) *
        (2 * (1 - u1 * u3 - v1 * v3)) := by ring
    have hz1 : 1 - u1 ^ 2 - v1 ^ 2 = 0 := by linarith only [eq1]
    have hz2 : 1 - u2 ^ 2 - v2 ^ 2 = 0 := by linarith only [eq2]
    have hz3 : 1 - u3 ^ 2 - v3 ^ 2 = 0 := by linarith only [eq3]
    rw [hz1, hz2, hz3] at h_ring
    simp only [zero_mul, mul_zero, add_zero, sub_zero] at h_ring
    rw [h_area] at h_ring
    linarith only [h_ring]
  have h123 := h_gram_ident r1 y1 r2 y2 r3 y3 hc1 hc2 hc3 h12 h23 hy1_def hy2_def hy3_def
  have h234 := h_gram_ident r2 y2 r3 y3 r4 y4 hc2 hc3 hc4 h23 h34 hy2_def hy3_def hy4_def
  -- 第一象限纵坐标严格递减 y1 > y2 > y3 > y4 > 0
  have hy_dec : ∀ (u1 v1 u2 v2 : ℝ),
      0 < u1 → u1 < u2 → 0 < v1 → 0 < v2 → u1 ^ 2 + v1 ^ 2 = 1 → u2 ^ 2 + v2 ^ 2 = 1 →
      v2 < v1 ∧ (v2 - v1) / (u2 - u1) = -(u1 + u2) / (v1 + v2) := by
    intro u1 v1 u2 v2 hu1 hu12 hv1 hv2 e1 e2
    have hv_sq : v2 ^ 2 < v1 ^ 2 := by
      have hu_sq : u1 ^ 2 < u2 ^ 2 := by nlinarith only [hu1, hu12]
      linarith only [e1, e2, hu_sq]
    have hv_lt : v2 < v1 := by nlinarith only [hv_sq, hv1, hv2]
    refine ⟨hv_lt, ?_⟩
    have hdu : u2 - u1 ≠ 0 := by linarith only [hu12]
    have hvs : v1 + v2 ≠ 0 := by linarith only [hv1, hv2]
    field_simp [hdu, hvs]
    linarith only [e1, e2]
  obtain ⟨hy21, hs12⟩ := hy_dec r1 y1 r2 y2 hr1_pos h12 hy1_pos hy2_pos hc1 hc2
  obtain ⟨hy32, hs23⟩ := hy_dec r2 y2 r3 y3 hr2_pos h23 hy2_pos hy3_pos hc2 hc3
  obtain ⟨hy43, hs34⟩ := hy_dec r3 y3 r4 y4 hr3_pos h34 hy3_pos hy4_pos hc3 hc4
  obtain ⟨_, hs13⟩ := hy_dec r1 y1 r3 y3 hr1_pos (lt_trans h12 h23) hy1_pos hy3_pos hc1 hc3
  obtain ⟨_, hs24⟩ := hy_dec r2 y2 r4 y4 hr2_pos (lt_trans h23 h34) hy2_pos hy4_pos hc2 hc4
  -- 消去正平方差得到 4 a^2 = (1 + s12^2)(1 + s23^2)(1 + s13^2) 与 (2,3,4) 式
  have h_fac_eq : ∀ (u1 v1 u2 v2 : ℝ), u1 < u2 →
      (u2 - u1) ^ 2 + (v2 - v1) ^ 2 = (u2 - u1) ^ 2 * (1 + ((v2 - v1) / (u2 - u1)) ^ 2) := by
    intro u1 v1 u2 v2 hlt
    have hne : u2 - u1 ≠ 0 := by linarith only [hlt]
    field_simp [hne]
  rw [h_fac_eq r1 y1 r2 y2 h12, h_fac_eq r2 y2 r3 y3 h23, h_fac_eq r1 y1 r3 y3 (lt_trans h12 h23)] at h123
  rw [h_fac_eq r2 y2 r3 y3 h23, h_fac_eq r3 y3 r4 y4 h34, h_fac_eq r2 y2 r4 y4 (lt_trans h23 h34)] at h234
  have h_den123 : 0 < (r2 - r1) ^ 2 * (r3 - r2) ^ 2 * (r3 - r1) ^ 2 := by
    have d1 : 0 < r2 - r1 := by linarith only [h12]
    have d2 : 0 < r3 - r2 := by linarith only [h23]
    have d3 : 0 < r3 - r1 := by linarith only [h12, h23]
    positivity
  have h_den234 : 0 < (r3 - r2) ^ 2 * (r4 - r3) ^ 2 * (r4 - r2) ^ 2 := by
    have d1 : 0 < r3 - r2 := by linarith only [h23]
    have d2 : 0 < r4 - r3 := by linarith only [h34]
    have d3 : 0 < r4 - r2 := by linarith only [h23, h34]
    positivity
  have h4a_123 : 4 * a ^ 2 =
      (1 + ((y2 - y1) / (r2 - r1)) ^ 2) *
      (1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
      (1 + ((y3 - y1) / (r3 - r1)) ^ 2) := by
    have h_re : ((r2 - r1) ^ 2 * (1 + ((y2 - y1) / (r2 - r1)) ^ 2)) *
        ((r3 - r2) ^ 2 * (1 + ((y3 - y2) / (r3 - r2)) ^ 2)) *
        ((r3 - r1) ^ 2 * (1 + ((y3 - y1) / (r3 - r1)) ^ 2)) =
        ((1 + ((y2 - y1) / (r2 - r1)) ^ 2) *
         (1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
         (1 + ((y3 - y1) / (r3 - r1)) ^ 2)) *
        ((r2 - r1) ^ 2 * (r3 - r2) ^ 2 * (r3 - r1) ^ 2) := by ring
    rw [h_re] at h123
    exact mul_right_cancel₀ h_den123.ne' h123
  have h4a_234 : 4 * a ^ 2 =
      (1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
      (1 + ((y4 - y3) / (r4 - r3)) ^ 2) *
      (1 + ((y4 - y2) / (r4 - r2)) ^ 2) := by
    have h_re : ((r3 - r2) ^ 2 * (1 + ((y3 - y2) / (r3 - r2)) ^ 2)) *
        ((r4 - r3) ^ 2 * (1 + ((y4 - y3) / (r4 - r3)) ^ 2)) *
        ((r4 - r2) ^ 2 * (1 + ((y4 - y2) / (r4 - r2)) ^ 2)) =
        ((1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
         (1 + ((y4 - y3) / (r4 - r3)) ^ 2) *
         (1 + ((y4 - y2) / (r4 - r2)) ^ 2)) *
        ((r3 - r2) ^ 2 * (r4 - r3) ^ 2 * (r4 - r2) ^ 2) := by ring
    rw [h_re] at h234
    exact mul_right_cancel₀ h_den234.ne' h234
  -- 比较第一象限割线斜率平方：(r1 + r2)/(y1 + y2) < (r3 + r4)/(y3 + y4) 且 (r1 + r3)/(y1 + y3) < (r2 + r4)/(y2 + y4)
  have h_sl_lt1 : ((y2 - y1) / (r2 - r1)) ^ 2 < ((y4 - y3) / (r4 - r3)) ^ 2 := by
    rw [hs12, hs34, neg_div, neg_div, neg_sq, neg_sq]
    have h_num_lt : r1 + r2 < r3 + r4 := by linarith only [h12, h23, h34]
    have h_den_gt : y3 + y4 < y1 + y2 := by linarith only [hy21, hy32, hy43]
    have hd1 : 0 < y1 + y2 := by linarith only [hy1_pos, hy2_pos]
    have hd2 : 0 < y3 + y4 := by linarith only [hy3_pos, hy4_pos]
    have h_frac_lt : (r1 + r2) / (y1 + y2) < (r3 + r4) / (y3 + y4) := by
      rw [div_lt_div_iff₀ hd1 hd2]
      have hn1 : 0 < r1 + r2 := by linarith only [hr1_pos, hr2_pos]
      nlinarith only [h_num_lt, h_den_gt, hn1, hd2]
    have h_nn : 0 ≤ (r1 + r2) / (y1 + y2) := div_nonneg (by linarith) hd1.le
    nlinarith only [h_frac_lt, h_nn]
  have h_sl_lt2 : ((y3 - y1) / (r3 - r1)) ^ 2 < ((y4 - y2) / (r4 - r2)) ^ 2 := by
    rw [hs13, hs24, neg_div, neg_div, neg_sq, neg_sq]
    have h_num_lt : r1 + r3 < r2 + r4 := by linarith only [h12, h34]
    have h_den_gt : y2 + y4 < y1 + y3 := by linarith only [hy21, hy43]
    have hd1 : 0 < y1 + y3 := by linarith only [hy1_pos, hy3_pos]
    have hd2 : 0 < y2 + y4 := by linarith only [hy2_pos, hy4_pos]
    have h_frac_lt : (r1 + r3) / (y1 + y3) < (r2 + r4) / (y2 + y4) := by
      rw [div_lt_div_iff₀ hd1 hd2]
      have hn1 : 0 < r1 + r3 := by linarith only [hr1_pos, hr3_pos]
      nlinarith only [h_num_lt, h_den_gt, hn1, hd2]
    have h_nn : 0 ≤ (r1 + r3) / (y1 + y3) := div_nonneg (by linarith) hd1.le
    nlinarith only [h_frac_lt, h_nn]
  have h_mid_pos : 0 < 1 + ((y3 - y2) / (r3 - r2)) ^ 2 := by positivity
  have h_f1_pos : 0 < 1 + ((y2 - y1) / (r2 - r1)) ^ 2 := by positivity
  have h_f4_pos : 0 < 1 + ((y4 - y3) / (r4 - r3)) ^ 2 := by positivity
  have h_f13_pos : 0 < 1 + ((y3 - y1) / (r3 - r1)) ^ 2 := by positivity
  have h_prod_lt :
      (1 + ((y2 - y1) / (r2 - r1)) ^ 2) *
      (1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
      (1 + ((y3 - y1) / (r3 - r1)) ^ 2) <
      (1 + ((y3 - y2) / (r3 - r2)) ^ 2) *
      (1 + ((y4 - y3) / (r4 - r3)) ^ 2) *
      (1 + ((y4 - y2) / (r4 - r2)) ^ 2) := by
    have hm1 : (1 + ((y2 - y1) / (r2 - r1)) ^ 2) * (1 + ((y3 - y1) / (r3 - r1)) ^ 2) <
        (1 + ((y4 - y3) / (r4 - r3)) ^ 2) * (1 + ((y4 - y2) / (r4 - r2)) ^ 2) := by
      nlinarith only [h_sl_lt1, h_sl_lt2, h_f1_pos, h_f4_pos, h_f13_pos]
    nlinarith only [hm1, h_mid_pos]
  rw [← h4a_123, ← h4a_234] at h_prod_lt
  exact lt_irrefl _ h_prod_lt

/-- **定理 2a.3（双层护卫圆弧两内点截断抛物顶盖捕获屏障定理）**：
    设 `r ≥ 1`，在第一象限开单位圆弧 `f(u) = √(1 - u²)`（`u ∈ (0, 1)`）上给定任意严格交错递增的
    `r` 个内圈横坐标 `u : Fin r → ℝ` 与 `r - 1` 个护卫横坐标 `g : Fin (r - 1) → ℝ`
    （满足 `0 < u 0`，`u (r - 1) < 1`，且对一切 `i` 有 `u i < g i < u (i + 1)`）。
    则：
    1. 任何避开全体护卫弧点 `(g i, √(1 - (g i)²))` 的开轴平行矩形 `{x1 < x < x2 ∧ y1 < y < y2}`
       至多捕获 **`1` 个** 内圈弧点 `(u j, √(1 - (u j)²))`；
    2. 任何避开全体护卫弧点的截断二次抛物顶盖 `{x1 < x < x2 ∧ y1 < y < a x² + b x + c}`
       至多捕获 **`2` 个** 内圈弧点！ -/
theorem double_layer_guarded_arc_parabolic_cap_at_most_two
    {r : ℕ} (u : Fin r → ℝ) (g : Fin (r - 1) → ℝ)
    (hu_pos : ∀ j : Fin r, 0 < u j ∧ u j < 1)
    (h_inter : ∀ i : Fin (r - 1),
      u ⟨i.1, by omega⟩ < g i ∧ g i < u ⟨i.1 + 1, by omega⟩) :
    (∀ (x1 x2 y1 y2 : ℝ),
      (∀ i : Fin (r - 1), ¬ (x1 < g i ∧ g i < x2 ∧
        y1 < Real.sqrt (1 - (g i) ^ 2) ∧ Real.sqrt (1 - (g i) ^ 2) < y2)) →
      (Finset.univ.filter (fun j : Fin r =>
        x1 < u j ∧ u j < x2 ∧
        y1 < Real.sqrt (1 - (u j) ^ 2) ∧ Real.sqrt (1 - (u j) ^ 2) < y2)).card ≤ 1) ∧
    (∀ (x1 x2 y1 a b c : ℝ),
      (∀ i : Fin (r - 1), ¬ (x1 < g i ∧ g i < x2 ∧
        y1 < Real.sqrt (1 - (g i) ^ 2) ∧ Real.sqrt (1 - (g i) ^ 2) < a * (g i) ^ 2 + b * (g i) + c)) →
      (Finset.univ.filter (fun j : Fin r =>
        x1 < u j ∧ u j < x2 ∧
        y1 < Real.sqrt (1 - (u j) ^ 2) ∧ Real.sqrt (1 - (u j) ^ 2) < a * (u j) ^ 2 + b * (u j) + c)).card ≤ 2) := by
  have hu_mono : StrictMono u := by
    intro j1 j2 hj
    rw [Fin.lt_def] at hj
    obtain ⟨d, hd⟩ : ∃ d, j2.1 = j1.1 + (d + 1) := ⟨j2.1 - j1.1 - 1, by omega⟩
    have h_step : ∀ k : ℕ, (hk : j1.1 + (k + 1) < r) → u j1 < u ⟨j1.1 + (k + 1), hk⟩ := by
      intro k
      induction k with
      | zero =>
        intro hk
        have hi := h_inter ⟨j1.1, by omega⟩
        exact lt_trans hi.1 hi.2
      | succ k' ih =>
        intro hk
        have h_prev := ih (by omega)
        have hi := h_inter ⟨j1.1 + (k' + 1), by omega⟩
        exact lt_trans h_prev (lt_trans hi.1 hi.2)
    have h_eq : j2 = ⟨j1.1 + (d + 1), by omega⟩ := Fin.ext hd
    rw [h_eq]
    exact h_step d (by omega)
  have hf_dec : ∀ {s t : ℝ}, 0 < s → s < t → t < 1 →
      Real.sqrt (1 - t ^ 2) < Real.sqrt (1 - s ^ 2) := by
    intro s t hs hst ht
    have h1 : 0 < 1 - t ^ 2 := by nlinarith only [hs, hst, ht]
    have h2 : 1 - t ^ 2 < 1 - s ^ 2 := by nlinarith only [hs, hst]
    exact Real.sqrt_lt_sqrt h1.le h2
  refine ⟨?_, ?_⟩
  · -- 第 1 项：轴平行开矩形至多捕获 1 个内圈弧点
    classical
    intro x1 x2 y1 y2 h_avoid
    let S_rect := Finset.univ.filter (fun j : Fin r =>
      x1 < u j ∧ u j < x2 ∧
      y1 < Real.sqrt (1 - (u j) ^ 2) ∧ Real.sqrt (1 - (u j) ^ 2) < y2)
    change S_rect.card ≤ 1
    by_contra! h_gt1
    have h_ge2 : 2 ≤ S_rect.card := by omega
    obtain ⟨T, hT_sub, hT_card⟩ := Finset.exists_subset_card_eq h_ge2
    obtain ⟨j1, T1, hj1_not, rfl, hT1⟩ := Finset.card_eq_succ.mp hT_card
    obtain ⟨j2, T0, _, rfl, _⟩ := Finset.card_eq_succ.mp hT1
    have hj_ne : j1 ≠ j2 := fun h => hj1_not (by simp [h])
    have m1 := (Finset.mem_filter.mp (hT_sub (Finset.mem_insert_self j1 (insert j2 T0)))).2
    have m2 := (Finset.mem_filter.mp (hT_sub (Finset.mem_insert_of_mem (Finset.mem_insert_self j2 T0)))).2
    have h_pair : ∀ a b : Fin r, a < b →
        (x1 < u a ∧ u a < x2 ∧ y1 < Real.sqrt (1 - (u a) ^ 2) ∧ Real.sqrt (1 - (u a) ^ 2) < y2) →
        (x1 < u b ∧ u b < x2 ∧ y1 < Real.sqrt (1 - (u b) ^ 2) ∧ Real.sqrt (1 - (u b) ^ 2) < y2) →
        False := by
      intro a b hab ma mb
      rw [Fin.lt_def] at hab
      let idx : Fin (r - 1) := ⟨a.1, by omega⟩
      have h_ga : u a < g idx := (h_inter idx).1
      have h_gb : g idx < u b :=
        lt_of_lt_of_le (h_inter idx).2 (hu_mono.monotone (by rw [Fin.le_def]; dsimp [idx]; omega))
      have h_ya := hf_dec (hu_pos a).1 h_ga (lt_trans h_gb (hu_pos b).2)
      have h_yb := hf_dec (lt_trans (hu_pos a).1 h_ga) h_gb (hu_pos b).2
      exact h_avoid idx ⟨lt_trans ma.1 h_ga, lt_trans h_gb mb.2.1,
        lt_trans mb.2.2.1 h_yb, lt_trans h_ya ma.2.2.2⟩
    rcases lt_trichotomy j1 j2 with hlt | heq | hgt
    · exact h_pair j1 j2 hlt m1 m2
    · exact hj_ne heq
    · exact h_pair j2 j1 hgt m2 m1
  · -- 第 2 项：截断二次抛物顶盖至多捕获 2 个内圈弧点（否则产生 4 个单位圆第一象限交点，与定理 2a.2 矛盾！）
    classical
    intro x1 x2 y1 a b c h_avoid
    let S_cap := Finset.univ.filter (fun j : Fin r =>
      x1 < u j ∧ u j < x2 ∧
      y1 < Real.sqrt (1 - (u j) ^ 2) ∧ Real.sqrt (1 - (u j) ^ 2) < a * (u j) ^ 2 + b * (u j) + c)
    change S_cap.card ≤ 2
    by_contra! h_gt2
    have h_ge3 : 3 ≤ S_cap.card := by omega
    obtain ⟨T, hT_sub, hT_card⟩ := Finset.exists_subset_card_eq h_ge3
    obtain ⟨k1, hk1_T, hk1_min⟩ : ∃ k1 ∈ T, ∀ z ∈ T, k1 ≤ z :=
      ⟨T.min' (Finset.card_pos.mp (by omega)), Finset.min'_mem T _, fun z hz => Finset.min'_le T z hz⟩
    let T2 := T.erase k1
    have hT2_card : T2.card = 2 := by rw [Finset.card_erase_of_mem hk1_T, hT_card]
    obtain ⟨k2, hk2_T2, hk2_min⟩ : ∃ k2 ∈ T2, ∀ z ∈ T2, k2 ≤ z :=
      ⟨T2.min' (Finset.card_pos.mp (by omega)), Finset.min'_mem T2 _, fun z hz => Finset.min'_le T2 z hz⟩
    let T1 := T2.erase k2
    have hT1_card : T1.card = 1 := by rw [Finset.card_erase_of_mem hk2_T2, hT2_card]
    obtain ⟨k3, hk3_eq⟩ := Finset.card_eq_one.mp hT1_card
    have hk3_T1 : k3 ∈ T1 := by rw [hk3_eq]; simp
    have hk3_T2 : k3 ∈ T2 := Finset.mem_of_mem_erase hk3_T1
    have hk12 : k1 < k2 := lt_of_le_of_ne (hk1_min k2 (Finset.mem_of_mem_erase hk2_T2)) (Finset.ne_of_mem_erase hk2_T2).symm
    have hk23 : k2 < k3 := lt_of_le_of_ne (hk2_min k3 hk3_T2) (Finset.ne_of_mem_erase hk3_T1).symm
    have hk3_in_T : k3 ∈ T := Finset.mem_of_mem_erase hk3_T2
    have m1 := (Finset.mem_filter.mp (hT_sub hk1_T)).2
    have m2 := (Finset.mem_filter.mp (hT_sub (Finset.mem_of_mem_erase hk2_T2))).2
    have m3 := (Finset.mem_filter.mp (hT_sub hk3_in_T)).2
    let i1 : Fin (r - 1) := ⟨k1.1, by rw [Fin.lt_def] at hk12 hk23; omega⟩
    let i2 : Fin (r - 1) := ⟨k2.1, by rw [Fin.lt_def] at hk23; omega⟩
    have hg1_lo : u k1 < g i1 := (h_inter i1).1
    have hg1_hi : g i1 < u k2 :=
      lt_of_lt_of_le (h_inter i1).2 (hu_mono.monotone (by rw [Fin.le_def]; rw [Fin.lt_def] at hk12; dsimp [i1]; omega))
    have hg2_lo : u k2 < g i2 := (h_inter i2).1
    have hg2_hi : g i2 < u k3 :=
      lt_of_lt_of_le (h_inter i2).2 (hu_mono.monotone (by rw [Fin.le_def]; rw [Fin.lt_def] at hk23; dsimp [i2]; omega))
    -- 护卫点 g i1, g i2 自动满足 x1 < g < x2 且 y1 < √(1 - g²)（因为夹在 k1 与 k3 之间！），故必违反上界 < P2(g)！
    have hP_le_g1 : a * (g i1) ^ 2 + b * (g i1) + c ≤ Real.sqrt (1 - (g i1) ^ 2) := by
      by_contra! h_lt
      have hy_g1 : y1 < Real.sqrt (1 - (g i1) ^ 2) :=
        lt_trans m3.2.2.1 (hf_dec (lt_trans (hu_pos k1).1 hg1_lo) (lt_trans hg1_hi (lt_trans hg2_lo hg2_hi)) (hu_pos k3).2)
      exact h_avoid i1 ⟨lt_trans m1.1 hg1_lo, lt_trans hg1_hi m2.2.1, hy_g1, h_lt⟩
    have hP_le_g2 : a * (g i2) ^ 2 + b * (g i2) + c ≤ Real.sqrt (1 - (g i2) ^ 2) := by
      by_contra! h_lt
      have hy_g2 : y1 < Real.sqrt (1 - (g i2) ^ 2) :=
        lt_trans m3.2.2.1 (hf_dec (lt_trans (hu_pos k2).1 hg2_lo) hg2_hi (hu_pos k3).2)
      exact h_avoid i2 ⟨lt_trans m2.1 hg2_lo, lt_trans hg2_hi m3.2.1, hy_g2, h_lt⟩
    -- 构造连续差函数 h(x) = a x² + b x + c - √(1 - x²)，并通过常数项下移分裂出 4 个严格位于第一象限开圆弧上的互异根！
    let hFn (x : ℝ) : ℝ := a * x ^ 2 + b * x + c - Real.sqrt (1 - x ^ 2)
    have hh_cont : Continuous hFn :=
      (((continuous_const.mul (continuous_id.pow 2)).add (continuous_const.mul continuous_id)).add continuous_const).sub
        (Real.continuous_sqrt.comp (continuous_const.sub (continuous_id.pow 2)))
    have h_pos1 : 0 < hFn (u k1) := by dsimp [hFn]; linarith only [m1.2.2.2]
    have h_neg1 : hFn (g i1) ≤ 0 := by dsimp [hFn]; linarith only [hP_le_g1]
    have h_pos2 : 0 < hFn (u k2) := by dsimp [hFn]; linarith only [m2.2.2.2]
    have h_neg2 : hFn (g i2) ≤ 0 := by dsimp [hFn]; linarith only [hP_le_g2]
    have h_pos3 : 0 < hFn (u k3) := by dsimp [hFn]; linarith only [m3.2.2.2]
    let ε : ℝ := min (hFn (u k1)) (min (hFn (u k2)) (hFn (u k3))) / 2
    have hε_pos : 0 < ε := by
      have hm23 : 0 < min (hFn (u k2)) (hFn (u k3)) := lt_min h_pos2 h_pos3
      have hm123 : 0 < min (hFn (u k1)) (min (hFn (u k2)) (hFn (u k3))) := lt_min h_pos1 hm23
      dsimp [ε]; linarith only [hm123]
    have hε_le1 : 2 * ε ≤ hFn (u k1) := by
      have : min (hFn (u k1)) (min (hFn (u k2)) (hFn (u k3))) ≤ hFn (u k1) := min_le_left _ _
      dsimp [ε]; linarith only [this]
    have hε_le2 : 2 * ε ≤ hFn (u k2) := by
      have h1 : min (hFn (u k1)) (min (hFn (u k2)) (hFn (u k3))) ≤ min (hFn (u k2)) (hFn (u k3)) := min_le_right _ _
      have h2 : min (hFn (u k2)) (hFn (u k3)) ≤ hFn (u k2) := min_le_left _ _
      dsimp [ε]; linarith only [h1, h2]
    have hε_le3 : 2 * ε ≤ hFn (u k3) := by
      have h1 : min (hFn (u k1)) (min (hFn (u k2)) (hFn (u k3))) ≤ min (hFn (u k2)) (hFn (u k3)) := min_le_right _ _
      have h2 : min (hFn (u k2)) (hFn (u k3)) ≤ hFn (u k3) := min_le_right _ _
      dsimp [ε]; linarith only [h1, h2]
    let c' : ℝ := c - ε
    let h' (x : ℝ) : ℝ := a * x ^ 2 + b * x + c' - Real.sqrt (1 - x ^ 2)
    have hh'_eq : ∀ x : ℝ, h' x = hFn x - ε := fun x => by dsimp [h', hFn, c']; ring
    have hh'_cont : Continuous h' := by
      have heq : h' = fun x => hFn x - ε := funext hh'_eq
      rw [heq]; exact hh_cont.sub continuous_const
    have hp1' : 0 < h' (u k1) := by rw [hh'_eq]; linarith only [hε_pos, hε_le1]
    have hn1' : h' (g i1) < 0 := by rw [hh'_eq]; linarith only [hε_pos, h_neg1]
    have hp2' : 0 < h' (u k2) := by rw [hh'_eq]; linarith only [hε_pos, hε_le2]
    have hn2' : h' (g i2) < 0 := by rw [hh'_eq]; linarith only [hε_pos, h_neg2]
    have hp3' : 0 < h' (u k3) := by rw [hh'_eq]; linarith only [hε_pos, hε_le3]
    obtain ⟨w1, hw1_Icc, hw1_0⟩ :=
      intermediate_value_Icc' hg1_lo.le hh'_cont.continuousOn ⟨hn1'.le, hp1'.le⟩
    obtain ⟨w2, hw2_Icc, hw2_0⟩ :=
      intermediate_value_Icc hg1_hi.le hh'_cont.continuousOn ⟨hn1'.le, hp2'.le⟩
    obtain ⟨w3, hw3_Icc, hw3_0⟩ :=
      intermediate_value_Icc' hg2_lo.le hh'_cont.continuousOn ⟨hn2'.le, hp2'.le⟩
    obtain ⟨w4, hw4_Icc, hw4_0⟩ :=
      intermediate_value_Icc hg2_hi.le hh'_cont.continuousOn ⟨hn2'.le, hp3'.le⟩
    have hw1_lt_g1 : w1 < g i1 := lt_of_le_of_ne hw1_Icc.2 (fun h => by rw [h] at hw1_0; linarith only [hw1_0, hn1'])
    have hg1_lt_w2 : g i1 < w2 := lt_of_le_of_ne hw2_Icc.1 (fun h => by rw [← h] at hw2_0; linarith only [hw2_0, hn1'])
    have hw2_lt_u2 : w2 < u k2 := lt_of_le_of_ne hw2_Icc.2 (fun h => by rw [h] at hw2_0; linarith only [hw2_0, hp2'])
    have hu2_lt_w3 : u k2 < w3 := lt_of_le_of_ne hw3_Icc.1 (fun h => by rw [← h] at hw3_0; linarith only [hw3_0, hp2'])
    have hw3_lt_g2 : w3 < g i2 := lt_of_le_of_ne hw3_Icc.2 (fun h => by rw [h] at hw3_0; linarith only [hw3_0, hn2'])
    have hg2_lt_w4 : g i2 < w4 := lt_of_le_of_ne hw4_Icc.1 (fun h => by rw [← h] at hw4_0; linarith only [hw4_0, hn2'])
    have hw12 : w1 < w2 := lt_trans hw1_lt_g1 hg1_lt_w2
    have hw23 : w2 < w3 := lt_trans hw2_lt_u2 hu2_lt_w3
    have hw34 : w3 < w4 := lt_trans hw3_lt_g2 hg2_lt_w4
    have h_arc_root : ∀ w : ℝ, u k1 ≤ w → w ≤ u k3 → h' w = 0 →
        0 < w ∧ 0 < a * w ^ 2 + b * w + c' ∧ w ^ 2 + (a * w ^ 2 + b * w + c') ^ 2 = 1 := by
      intro w h_lo h_hi hw0
      have hw_pos : 0 < w := lt_of_lt_of_le (hu_pos k1).1 h_lo
      have hw_lt1 : w < 1 := lt_of_le_of_lt h_hi (hu_pos k3).2
      have h1mw : 0 < 1 - w ^ 2 := by nlinarith only [hw_pos, hw_lt1]
      have hP_eq : a * w ^ 2 + b * w + c' = Real.sqrt (1 - w ^ 2) := by
        dsimp [h'] at hw0; linarith only [hw0]
      refine ⟨hw_pos, ?_, ?_⟩
      · rw [hP_eq]; exact Real.sqrt_pos.mpr h1mw
      · rw [hP_eq, Real.sq_sqrt h1mw.le]; ring
    let R4 : Finset ℝ := {w1, w2, w3, w4}
    have hR4_card : R4.card = 4 := by
      dsimp [R4]
      rw [Finset.card_insert_of_notMem (by simp; constructor <;> [linarith; constructor <;> linarith]),
          Finset.card_insert_of_notMem (by simp; constructor <;> linarith),
          Finset.card_insert_of_notMem (by simp; linarith),
          Finset.card_singleton]
    have hR4_ok : ∀ x ∈ R4, 0 < x ∧ 0 < a * x ^ 2 + b * x + c' ∧ x ^ 2 + (a * x ^ 2 + b * x + c') ^ 2 = 1 := by
      intro x hx
      simp only [R4, Finset.mem_insert, Finset.mem_singleton] at hx
      have hu1_lt_u2 : u k1 < u k2 := lt_trans hg1_lo hg1_hi
      have hu2_lt_u3 : u k2 < u k3 := lt_trans hg2_lo hg2_hi
      rcases hx with hx1 | hx2 | hx3 | hx4
      · rw [hx1]; exact h_arc_root w1 hw1_Icc.1 (le_trans hw1_lt_g1.le (le_trans hg1_hi.le hu2_lt_u3.le)) hw1_0
      · rw [hx2]; exact h_arc_root w2 (le_trans hg1_lo.le hg1_lt_w2.le) (le_trans hw2_Icc.2 hu2_lt_u3.le) hw2_0
      · rw [hx3]; exact h_arc_root w3 (le_trans hu1_lt_u2.le hw3_Icc.1) (le_trans hw3_lt_g2.le hg2_hi.le) hw3_0
      · rw [hx4]; exact h_arc_root w4 (le_trans hu1_lt_u2.le (le_trans hg2_lo.le hg2_lt_w4.le)) hw4_Icc.2 hw4_0
    have h_le3 := parabola_first_quadrant_unit_arc_at_most_three_intersections a b c' R4 hR4_ok
    omega

/-! ### 3. 跨尺度弦斜率极点坍缩与 `O(B⁻⁴)` 四次夹逼抛物退化定理 -/

/-- **定理 2a.4（跨尺度弦斜率极点坍缩与 `O(B⁻⁴)` 四次夹逼抛物退化定理）**：
    1. **跨纵横比极点坍缩**：设两颗轴平行椭圆 `E0, E1` 在两点 `p ≠ q` 上同时穿界（`p, q ∈ ∂E0 ∩ ∂E1`），
       且 `p, q` 严格位于 `E1` 的某开象限（`p.2 ≠ E1.cy` 且 `(p.2 - E1.cy) + (q.2 - E1.cy) ≠ 0`）。
       记归一化中点坐标 `ū_i = ((p.1 - E_i.cx) + (q.1 - E_i.cx)) / (2 E_i.a)`，
       `v̄_i = ((p.2 - E_i.cy) + (q.2 - E_i.cy)) / (2 E_i.b)`（`v̄₀ ≠ 0, v̄₁ ≠ 0`）。
       若 `E1` 的纵横比相对 `E0` 拉伸至少 `B > 0` 倍（即 `B * (E0.b / E0.a) ≤ E1.b / E1.a`），
       且 `E0` 处斜率比受控 `|ū₀ / v̄₀| ≤ κ`（`κ ≥ 0`），则 `E1` 处的弦中点必然坍缩进正北/正南极点 `O(1 / B)` 邻域：
       `|ū₁ / v̄₁| ≤ κ / B`！
    2. **极点邻域纯二次抛物四次余项夹逼**：对极点邻域内任意归一化横坐标 `|u| ≤ η`（`0 ≤ η ≤ 1`），
       圆弧顶盖函数 `√(1 - u²)` 严格被两条纯二次抛物线（零奇三次项！）上下夹逼：
       `1 - u² / 2 - (η² / (2 * (2 - η²))) * u² ≤ √(1 - u²) ≤ 1 - u² / 2`，
       且上下抛物夹逼带最大宽度不超过 `η⁴ / (2 * (2 - η²))`！ -/
theorem cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich :
    (∀ (E0 E1 : SemiAxisEllipse2 ℝ) (p q : ℝ × ℝ) (B κ : ℝ),
      p.1 ≠ q.1 →
      E0.onBoundary p → E0.onBoundary q →
      E1.onBoundary p → E1.onBoundary q →
      (p.2 - E0.cy) + (q.2 - E0.cy) ≠ 0 →
      (p.2 - E1.cy) + (q.2 - E1.cy) ≠ 0 →
      0 < B → 0 ≤ κ →
      B * (E0.b / E0.a) ≤ E1.b / E1.a →
      |(((p.1 - E0.cx) + (q.1 - E0.cx)) / (2 * E0.a)) /
       (((p.2 - E0.cy) + (q.2 - E0.cy)) / (2 * E0.b))| ≤ κ →
      |(((p.1 - E1.cx) + (q.1 - E1.cx)) / (2 * E1.a)) /
       (((p.2 - E1.cy) + (q.2 - E1.cy)) / (2 * E1.b))| ≤ κ / B) ∧
    (∀ (u η : ℝ), 0 ≤ η → η ≤ 1 → |u| ≤ η →
      1 - u ^ 2 / 2 - (η ^ 2 / (2 * (2 - η ^ 2))) * u ^ 2 ≤ Real.sqrt (1 - u ^ 2) ∧
      Real.sqrt (1 - u ^ 2) ≤ 1 - u ^ 2 / 2 ∧
      (1 - u ^ 2 / 2) - (1 - u ^ 2 / 2 - (η ^ 2 / (2 * (2 - η ^ 2))) * u ^ 2) ≤
        η ^ 4 / (2 * (2 - η ^ 2))) := by
  refine ⟨?_, ?_⟩
  · intro E0 E1 p q B κ hpx_ne hp0 hq0 hp1 hq1 hvy0 hvy1 hB hκ h_ratio h_u0
    have ha0 := E0.a_pos; have hb0 := E0.b_pos
    have ha1 := E1.a_pos; have hb1 := E1.b_pos
    have h_chord : ∀ (E : SemiAxisEllipse2 ℝ),
        E.onBoundary p → E.onBoundary q → (p.2 - E.cy) + (q.2 - E.cy) ≠ 0 →
        (q.2 - p.2) / (q.1 - p.1) =
        -(E.b / E.a) * ((((p.1 - E.cx) + (q.1 - E.cx)) / (2 * E.a)) /
                        (((p.2 - E.cy) + (q.2 - E.cy)) / (2 * E.b))) := by
      intro E ep eq hvy
      have ha := E.a_pos; have hb := E.b_pos
      unfold SemiAxisEllipse2.onBoundary at ep eq
      have h_diff : ((q.1 - E.cx) / E.a) ^ 2 - ((p.1 - E.cx) / E.a) ^ 2 +
          (((q.2 - E.cy) / E.b) ^ 2 - ((p.2 - E.cy) / E.b) ^ 2) = 0 := by
        linarith only [ep, eq]
      have hdx : q.1 - p.1 ≠ 0 := sub_ne_zero.mpr hpx_ne.symm
      field_simp [ha.ne', hb.ne', hdx, hvy] at h_diff ⊢
      linarith only [h_diff]
    have hs0 := h_chord E0 hp0 hq0 hvy0
    have hs1 := h_chord E1 hp1 hq1 hvy1
    let r0 := (((p.1 - E0.cx) + (q.1 - E0.cx)) / (2 * E0.a)) /
              (((p.2 - E0.cy) + (q.2 - E0.cy)) / (2 * E0.b))
    let r1 := (((p.1 - E1.cx) + (q.1 - E1.cx)) / (2 * E1.a)) /
              (((p.2 - E1.cy) + (q.2 - E1.cy)) / (2 * E1.b))
    have h_eq_abs : (E1.b / E1.a) * |r1| = (E0.b / E0.a) * |r0| := by
      have heq : -(E1.b / E1.a) * r1 = -(E0.b / E0.a) * r0 := hs1.symm.trans hs0
      have habs := congrArg abs heq
      have hpos0 : 0 < E0.b / E0.a := div_pos hb0 ha0
      have hpos1 : 0 < E1.b / E1.a := div_pos hb1 ha1
      simp only [neg_mul, abs_neg, abs_mul, abs_of_pos hpos0, abs_of_pos hpos1] at habs
      exact habs
    have hpos0 : 0 < E0.b / E0.a := div_pos hb0 ha0
    have h1 : B * (E0.b / E0.a) * |r1| ≤ (E1.b / E1.a) * |r1| :=
      mul_le_mul_of_nonneg_right h_ratio (abs_nonneg r1)
    rw [h_eq_abs] at h1
    have h2 : (E0.b / E0.a) * |r0| ≤ (E0.b / E0.a) * κ :=
      mul_le_mul_of_nonneg_left h_u0 hpos0.le
    have h3 : B * |r1| ≤ κ := by
      have h_comb : (E0.b / E0.a) * (B * |r1|) ≤ (E0.b / E0.a) * κ := by linarith only [h1, h2]
      exact le_of_mul_le_mul_left h_comb hpos0
    have h4 : |r1| ≤ κ / B := (le_div_iff₀ hB).mpr (by linarith only [h3, mul_comm B |r1|])
    exact h4
  · intro u η hη_nn hη_le1 hu_le
    have hu_sq_le : u ^ 2 ≤ η ^ 2 := sq_le_sq.mpr (by simpa [abs_of_nonneg hη_nn] using hu_le)
    have h1mη_nn : 0 ≤ 1 - η ^ 2 := by nlinarith only [hη_nn, hη_le1]
    have h1mu_nn : 0 ≤ 1 - u ^ 2 := by linarith only [hu_sq_le, h1mη_nn]
    refine ⟨?_, ?_, ?_⟩
    · -- 下界：1 - u²/2 - (η² / (2*(2 - η²))) * u² = 1 - u² / (2 - η²) ≤ √(1 - u²)（对全体 0 ≤ η ≤ 1 恒成立！）
      have h2mη_pos : 0 < 2 - η ^ 2 := by linarith only [h1mη_nn]
      have h_sqrt_ge : 1 - η ^ 2 ≤ Real.sqrt (1 - u ^ 2) := by
        by_cases h1 : 1 - η ^ 2 ≤ 0
        · exact le_trans h1 (Real.sqrt_nonneg _)
        · have h1_pos : 0 < 1 - η ^ 2 := lt_of_not_ge h1
          rw [← Real.sqrt_sq h1_pos.le]
          apply Real.sqrt_le_sqrt
          have h1_le1 : 1 - η ^ 2 ≤ 1 := by nlinarith only [sq_nonneg η]
          have h_sq_le : (1 - η ^ 2) ^ 2 ≤ 1 - η ^ 2 := by nlinarith only [h1_pos, h1_le1]
          linarith only [h_sq_le, hu_sq_le]
      have h_denom_pos : 0 < 1 + Real.sqrt (1 - u ^ 2) := by positivity
      have h_denom_ge : 2 - η ^ 2 ≤ 1 + Real.sqrt (1 - u ^ 2) := by linarith only [h_sqrt_ge]
      have h_conj : (1 - Real.sqrt (1 - u ^ 2)) * (1 + Real.sqrt (1 - u ^ 2)) = u ^ 2 := by
        have hsq := Real.sq_sqrt h1mu_nn
        nlinarith only [hsq]
      have h_one_sub : 1 - Real.sqrt (1 - u ^ 2) = u ^ 2 / (1 + Real.sqrt (1 - u ^ 2)) := by
        rw [eq_div_iff h_denom_pos.ne']
        exact h_conj
      have h_div_le : u ^ 2 / (1 + Real.sqrt (1 - u ^ 2)) ≤ u ^ 2 / (2 - η ^ 2) := by
        rw [div_le_div_iff₀ h_denom_pos h2mη_pos]
        exact mul_le_mul_of_nonneg_left h_denom_ge (sq_nonneg u)
      have h_alg : 1 - u ^ 2 / (2 - η ^ 2) = 1 - u ^ 2 / 2 - (η ^ 2 / (2 * (2 - η ^ 2))) * u ^ 2 := by
        field_simp [h2mη_pos.ne']; ring
      linarith only [h_one_sub, h_div_le, h_alg]
    · -- 上界：√(1 - u²) ≤ 1 - u² / 2
      have hrhs_pos : 0 ≤ 1 - u ^ 2 / 2 := by linarith only [h1mu_nn, sq_nonneg u]
      rw [← Real.sqrt_sq hrhs_pos]
      apply Real.sqrt_le_sqrt
      have : 0 ≤ u ^ 4 / 4 := by positivity
      linarith only [this, sub_sq 1 (u ^ 2 / 2)]
    · -- 上下二次抛物夹逼带宽度 ≤ η⁴ / (2 * (2 - η²))
      have h2mη_pos : 0 < 2 - η ^ 2 := by linarith only [h1mη_nn]
      have h_c_nn : 0 ≤ η ^ 2 / (2 * (2 - η ^ 2)) := div_nonneg (sq_nonneg η) (by positivity)
      have hm := mul_le_mul_of_nonneg_left hu_sq_le h_c_nn
      have h_simp : (1 - u ^ 2 / 2) - (1 - u ^ 2 / 2 - (η ^ 2 / (2 * (2 - η ^ 2))) * u ^ 2) =
          (η ^ 2 / (2 * (2 - η ^ 2))) * u ^ 2 := by ring
      have h_rhs : (η ^ 2 / (2 * (2 - η ^ 2))) * η ^ 2 = η ^ 4 / (2 * (2 - η ^ 2)) := by ring
      rw [h_simp, ← h_rhs]
      exact hm

/-! ### 4. 无胖度限制全尺度 `E_axis` 端到端中心二分偏斜 `K_{t,2}`-free 主定理与普适 `O(log N)` 有界余度坍缩定理 -/

private theorem local_finset_exists_min_rel {α : Type} [DecidableEq α] (R : α → α → Prop)
    (h_refl : ∀ x, R x x)
    (h_trans : ∀ x y z, R x y → R y z → R x z)
    (h_tot : ∀ x y, R x y ∨ R y x) :
    ∀ (k : ℕ) (T : Finset α), T.card = k + 1 → ∃ x ∈ T, ∀ y ∈ T, R x y
  | 0, T, hcard => by
    obtain ⟨x, rfl⟩ := Finset.card_eq_one.mp hcard
    exact ⟨x, Finset.mem_singleton_self x, fun y hy => (Finset.mem_singleton.mp hy) ▸ h_refl x⟩
  | k + 1, T, hcard => by
    obtain ⟨a, ha⟩ := Finset.card_pos.mp (by omega : 0 < T.card)
    have hcard' : (T.erase a).card = k + 1 := by rw [Finset.card_erase_of_mem ha]; omega
    obtain ⟨b, hb_er, hb_min⟩ := local_finset_exists_min_rel R h_refl h_trans h_tot k (T.erase a) hcard'
    have hb : b ∈ T := Finset.mem_of_mem_erase hb_er
    rcases h_tot a b with hab | hba
    · refine ⟨a, ha, fun y hy => ?_⟩
      by_cases hya : y = a
      · rw [hya]; exact h_refl a
      · exact h_trans a b y hab (hb_min y (Finset.mem_erase.mpr ⟨hya, hy⟩))
    · refine ⟨b, hb, fun y hy => ?_⟩
      by_cases hya : y = a
      · rw [hya]; exact hba
      · exact hb_min y (Finset.mem_erase.mpr ⟨hya, hy⟩)

private theorem local_finset_sort_by_rel {α : Type} [DecidableEq α] (R : α → α → Prop)
    (h_refl : ∀ x, R x x)
    (h_trans : ∀ x y z, R x y → R y z → R x z)
    (h_tot : ∀ x y, R x y ∨ R y x) :
    ∀ (n : ℕ) (S : Finset α), S.card = n →
      ∃ f : Fin n → α,
        Function.Injective f ∧
        Finset.univ.image f = S ∧
        (∀ i j : Fin n, i ≤ j → R (f i) (f j))
  | 0, S, hcard => by
    refine ⟨Fin.elim0, fun i => Fin.elim0 i, ?_, fun i => Fin.elim0 i⟩
    rw [Finset.univ_eq_empty, Finset.image_empty, Finset.card_eq_zero.mp hcard]
  | n + 1, S, hcard => by
    obtain ⟨x0, hx0, hx0_min⟩ := local_finset_exists_min_rel R h_refl h_trans h_tot n S hcard
    have hcard' : (S.erase x0).card = n := by rw [Finset.card_erase_of_mem hx0]; omega
    obtain ⟨f', hf'_inj, hf'_img, hf'_ord⟩ :=
      local_finset_sort_by_rel R h_refl h_trans h_tot n (S.erase x0) hcard'
    have hf'_mem : ∀ i : Fin n, f' i ∈ S.erase x0 := by
      intro i; rw [← hf'_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ i)
    let f (k : Fin (n + 1)) : α :=
      if h : k.1 = 0 then x0 else f' ⟨k.1 - 1, by omega⟩
    have hf_inj : Function.Injective f := by
      intro i j hij
      dsimp only [f] at hij
      by_cases hi : i.1 = 0 <;> by_cases hj : j.1 = 0
      · exact Fin.ext (by omega)
      · simp only [hi, hj, ↓reduceDIte] at hij
        exact False.elim ((Finset.mem_erase.mp (hf'_mem ⟨j.1 - 1, by omega⟩)).1 hij.symm)
      · simp only [hi, hj, ↓reduceDIte] at hij
        exact False.elim ((Finset.mem_erase.mp (hf'_mem ⟨i.1 - 1, by omega⟩)).1 hij)
      · simp only [hi, hj, ↓reduceDIte] at hij
        have hval := congrArg Fin.val (hf'_inj hij)
        dsimp at hval
        exact Fin.ext (by omega)
    have hf_sub : Finset.univ.image f ⊆ S := by
      intro y hy
      obtain ⟨k, _, rfl⟩ := Finset.mem_image.mp hy
      dsimp only [f]
      by_cases hk : k.1 = 0
      · simp only [hk, ↓reduceDIte]; exact hx0
      · simp only [hk, ↓reduceDIte]; exact Finset.mem_of_mem_erase (hf'_mem ⟨k.1 - 1, by omega⟩)
    have hf_img : Finset.univ.image f = S := by
      apply Finset.eq_of_subset_of_card_le hf_sub
      rw [Finset.card_image_of_injective _ hf_inj, Finset.card_fin, hcard]
    refine ⟨f, hf_inj, hf_img, ?_⟩
    intro i j hij
    dsimp only [f]
    by_cases hi : i.1 = 0
    · simp only [hi, ↓reduceDIte]
      by_cases hj : j.1 = 0
      · simp only [hj, ↓reduceDIte]; exact h_refl x0
      · simp only [hj, ↓reduceDIte]
        exact hx0_min _ (Finset.mem_of_mem_erase (hf'_mem ⟨j.1 - 1, by omega⟩))
    · have hj : j.1 ≠ 0 := by rw [Fin.le_def] at hij; omega
      simp only [hi, hj, ↓reduceDIte]
      exact hf'_ord _ _ (by rw [Fin.le_def] at hij ⊢; dsimp; omega)

/-- 沿纵坐标排序且满足无长度 `6` 交替的任意点集—椭圆族对的统一 `K_{t,2}`-free DS(14) 关联引理。 -/
private theorem y_ordered_no_six_alt_kt2_ds14_bound
    (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ))
    (h_no6_geom : ∀ E1 ∈ F, ∀ E2 ∈ F, ∀ p : Fin 6 → ℝ × ℝ,
      (∀ k : Fin 6, p k ∈ P) →
      (∀ i : Fin 5, (p i.castSucc).2 ≤ (p i.succ).2) →
      (∀ k : Fin 6,
        if k.1 % 2 = 0 then E1.contains (p k) ∧ ¬ E2.contains (p k)
        else E2.contains (p k) ∧ ¬ E1.contains (p k)) →
      False)
    (t : ℕ) (ht : 1 ≤ t)
    (h_kt2 : IsKt2FreeOn SemiAxisEllipse2.contains P t F) :
    ∃ S' : List (Fin F.card),
      NoAdjDup S' ∧
      (∀ a b : Fin F.card, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) S') ∧
      (∑ E ∈ F, (P.filter E.contains).card) ≤
        P.card + t * S'.length + (t - 1) * F.card := by
  classical
  obtain ⟨pFn, hp_inj, hp_img, hp_ord⟩ :=
    local_finset_sort_by_rel (fun p q : ℝ × ℝ => p.2 ≤ q.2)
      (fun _ => le_rfl) (fun _ _ _ => le_trans) (fun a b => le_total a.2 b.2)
      P.card P rfl
  have hp_mem : ∀ r : Fin P.card, pFn r ∈ P := by
    intro r; rw [← hp_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ r)
  obtain ⟨eFn, he_inj, he_img, _⟩ :=
    local_finset_sort_by_rel (fun (_ _ : SemiAxisEllipse2 ℝ) => True)
      (fun _ => trivial) (fun _ _ _ _ _ => trivial) (fun _ _ => Or.inl trivial)
      F.card F rfl
  have he_mem : ∀ c : Fin F.card, eFn c ∈ F := by
    intro c; rw [← he_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ c)
  let M0 (r : Fin P.card) (c : Fin F.card) : Bool := decide ((eFn c).contains (pFn r))
  have hM0_no6 : ∀ a b : Fin F.card,
      ¬ ∃ w : Fin 6 → Fin P.card, StrictMono w ∧
        ∀ k : Fin 6,
          if k.1 % 2 = 0 then (M0 (w k) a = true ∧ M0 (w k) b = false)
          else (M0 (w k) b = true ∧ M0 (w k) a = false) := by
    intro a b ⟨w, hw_mono, hw_alt⟩
    apply h_no6_geom (eFn a) (he_mem a) (eFn b) (he_mem b) (fun k => pFn (w k))
      (fun k => hp_mem (w k))
    · intro i
      exact hp_ord (w i.castSucc) (w i.succ) (hw_mono Fin.castSucc_lt_succ).le
    · intro k
      have hk := hw_alt k
      by_cases hev : k.1 % 2 = 0
      · simp only [hev, ↓reduceIte, M0, decide_eq_true_eq, decide_eq_false_iff_not] at hk ⊢; exact hk
      · simp only [hev, ↓reduceIte, M0, decide_eq_true_eq, decide_eq_false_iff_not] at hk ⊢; exact hk
  obtain ⟨σ, hσ_inj, hσ_img, hM'_noX5⟩ := kp_reverse_lex_reduces_alternation 4 M0 hM0_no6
  let M' (r : Fin P.card) (c : Fin F.card) : Bool := M0 r (σ c)
  have hM'_kt2 : ∀ c1 c2 : Fin F.card, c1 ≠ c2 →
      (Finset.univ.filter (fun r : Fin P.card => M' r c1 && M' r c2)).card < t := by
    intro c1 c2 hne
    have hE_ne : eFn (σ c1) ≠ eFn (σ c2) := fun h => hne (hσ_inj (he_inj h))
    have h_geom := h_kt2 (eFn (σ c1)) (he_mem (σ c1)) (eFn (σ c2)) (he_mem (σ c2)) hE_ne
    have h_card_eq :
        (Finset.univ.filter (fun r : Fin P.card => M' r c1 && M' r c2)).card =
        (P.filter (fun pt => (eFn (σ c1)).contains pt ∧ (eFn (σ c2)).contains pt)).card := by
      conv_rhs => rw [← hp_img]
      rw [Finset.filter_image, Finset.card_image_of_injOn (fun x _ y _ h => hp_inj h)]
      simp [M', M0]
    rw [h_card_eq]
    exact h_geom
  obtain ⟨h_noadj, h_no16, h_sum_bd⟩ :=
    thinned_alternation_free_kt2_ds_bound t 4 ht M' hM'_kt2 hM'_noX5
  let S' : List (Fin F.card) := dedupAdj ((scanThinEntries t M').map Prod.snd)
  refine ⟨S', h_noadj, h_no16, ?_⟩
  have h_eσ_inj : Function.Injective (fun c => eFn (σ c)) := he_inj.comp hσ_inj
  have h_eσ_img : Finset.univ.image (fun c => eFn (σ c)) = F := by
    have hcomp : (fun c => eFn (σ c)) = eFn ∘ σ := rfl
    rw [hcomp, ← Finset.image_image, hσ_img, he_img]
  have h_tot_eq : (∑ E ∈ F, (P.filter E.contains).card) =
      ∑ r : Fin P.card, ∑ c : Fin F.card, if M' r c = true then 1 else 0 := by
    conv_lhs => rw [← h_eσ_img]
    rw [Finset.sum_image (fun x _ y _ h => h_eσ_inj h)]
    have h_col : ∀ c : Fin F.card,
        (P.filter (eFn (σ c)).contains).card =
        ∑ r : Fin P.card, if M' r c = true then 1 else 0 := by
      intro c
      conv_lhs => rw [← hp_img]
      rw [Finset.filter_image, Finset.card_image_of_injOn (fun x _ y _ h => hp_inj h)]
      rw [Finset.card_filter]
      congr 1; ext r; simp [M', M0]
    simp_rw [h_col]
    exact Finset.sum_comm
  rw [h_tot_eq]
  exact h_sum_bd

/-- **定理 2a.5（无胖度限制半平面外心椭圆跨界 `K_{t,2}`-free 关联的阶 `14` Davenport–Schinzel 上界定理）**：
    对任意分割横坐标 `xCut ∈ ℝ`、任意右半平面有限点集 `P ⊆ {x > xCut}` 与任意左心轴平行开椭圆有限族 `F ⊆ {cx ≤ xCut}`
    （**无需任何胖度假设！**），若 `(P, F)` 满足 `K_{t,2}`-free（`1 ≤ t`），则存在阶 `14` DS 序列 `S'` 使得
    `∑ E ∈ F, (P.filter E.contains).card ≤ P.card + t * S'.length + (t - 1) * F.card`！ -/
theorem halfplane_outer_center_ellipses_kt2_ds14_bound
    (xCut : ℝ) (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ))
    (hP_right : ∀ p ∈ P, xCut < p.1)
    (hF_left : ∀ E ∈ F, E.cx ≤ xCut)
    (t : ℕ) (ht : 1 ≤ t)
    (h_kt2 : IsKt2FreeOn SemiAxisEllipse2.contains P t F) :
    ∃ S' : List (Fin F.card),
      NoAdjDup S' ∧
      (∀ a b : Fin F.card, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) S') ∧
      (∑ E ∈ F, (P.filter E.contains).card) ≤
        P.card + t * S'.length + (t - 1) * F.card := by
  apply y_ordered_no_six_alt_kt2_ds14_bound P F _ t ht h_kt2
  intro E1 hE1 E2 hE2 p hp hy_ord h_alt
  exact halfplane_outer_center_ellipses_no_six_y_alternation xCut E1 E2
    (hF_left E1 hE1) (hF_left E2 hE2) p (fun k => hP_right (p k) (hp k)) hy_ord h_alt

/-- 竖直分割线 `{x = xCut}` 上的开椭圆截痕为一维凸开区间，甚至不存在长度 `3`（更无长度 `6`）的差集交替！ -/
private theorem vertical_line_ellipses_no_six_y_alternation
    (xCut : ℝ) (E1 E2 : SemiAxisEllipse2 ℝ)
    (p : Fin 6 → ℝ × ℝ)
    (hx_eq : ∀ k : Fin 6, (p k).1 = xCut)
    (hy_ord : ∀ i : Fin 5, (p i.castSucc).2 ≤ (p i.succ).2)
    (h_alt : ∀ k : Fin 6,
      if k.1 % 2 = 0 then E1.contains (p k) ∧ ¬ E2.contains (p k)
      else E2.contains (p k) ∧ ¬ E1.contains (p k)) :
    False := by
  have hb1 : 0 < E1.b := E1.b_pos
  have h01 : (p 0).2 ≤ (p 1).2 := hy_ord 0
  have h12 : (p 1).2 ≤ (p 2).2 := hy_ord 1
  have h0_in : E1.contains (p 0) := by have h := h_alt 0; simp at h; exact h.1
  have h1_out : ¬ E1.contains (p 1) := by have h := h_alt 1; simp at h; exact h.2
  have h2_in : E1.contains (p 2) := by have h := h_alt 2; simp at h; exact h.1
  unfold SemiAxisEllipse2.contains at h0_in h1_out h2_in
  rw [hx_eq 0] at h0_in; rw [hx_eq 1] at h1_out; rw [hx_eq 2] at h2_in
  let u0 := ((p 0).2 - E1.cy) / E1.b
  let u1 := ((p 1).2 - E1.cy) / E1.b
  let u2 := ((p 2).2 - E1.cy) / E1.b
  have hu01 : u0 ≤ u1 := div_le_div_of_nonneg_right (by linarith only [h01]) hb1.le
  have hu12 : u1 ≤ u2 := div_le_div_of_nonneg_right (by linarith only [h12]) hb1.le
  have hu1_sq : u1 * u1 ≤ max (u0 * u0) (u2 * u2) := by
    by_cases h_nn : 0 ≤ u1
    · exact le_trans (by nlinarith only [h_nn, hu12]) (le_max_right _ _)
    · exact le_trans (by nlinarith only [h_nn, hu01]) (le_max_left _ _)
  apply h1_out
  change ((xCut - E1.cx) / E1.a) * ((xCut - E1.cx) / E1.a) + u1 * u1 < 1
  change ((xCut - E1.cx) / E1.a) * ((xCut - E1.cx) / E1.a) + u0 * u0 < 1 at h0_in
  change ((xCut - E1.cx) / E1.a) * ((xCut - E1.cx) / E1.a) + u2 * u2 < 1 at h2_in
  rcases max_choice (u0 * u0) (u2 * u2) with hm0 | hm2
  · rw [hm0] at hu1_sq; linarith only [hu1_sq, h0_in]
  · rw [hm2] at hu1_sq; linarith only [hu1_sq, h2_in]

/-- 右心椭圆在左半平面 `{x < xCut}` 上通过水平反射 `(x, y) ↦ (2 xCut - x, y)` 同样无长度 `6` 纵坐标交替！ -/
private theorem left_halfplane_right_center_ellipses_no_six_y_alternation
    (xCut : ℝ) (E1 E2 : SemiAxisEllipse2 ℝ)
    (hcx1 : xCut < E1.cx) (hcx2 : xCut < E2.cx)
    (p : Fin 6 → ℝ × ℝ)
    (hx_lt : ∀ k : Fin 6, (p k).1 < xCut)
    (hy_ord : ∀ i : Fin 5, (p i.castSucc).2 ≤ (p i.succ).2)
    (h_alt : ∀ k : Fin 6,
      if k.1 % 2 = 0 then E1.contains (p k) ∧ ¬ E2.contains (p k)
      else E2.contains (p k) ∧ ¬ E1.contains (p k)) :
    False := by
  let reflE (E : SemiAxisEllipse2 ℝ) : SemiAxisEllipse2 ℝ :=
    { cx := 2 * xCut - E.cx, cy := E.cy, a := E.a, b := E.b, a_pos := E.a_pos, b_pos := E.b_pos }
  let reflP (q : ℝ × ℝ) : ℝ × ℝ := (2 * xCut - q.1, q.2)
  have h_mem_iff : ∀ (E : SemiAxisEllipse2 ℝ) (q : ℝ × ℝ),
      (reflE E).contains (reflP q) ↔ E.contains q := by
    intro E q
    unfold SemiAxisEllipse2.contains
    dsimp [reflE, reflP]
    have h_neg : (2 * xCut - q.1 - (2 * xCut - E.cx)) / E.a = -((q.1 - E.cx) / E.a) := by ring
    rw [h_neg, neg_mul_neg]
  apply halfplane_outer_center_ellipses_no_six_y_alternation xCut (reflE E1) (reflE E2)
    (by dsimp [reflE]; linarith only [hcx1])
    (by dsimp [reflE]; linarith only [hcx2])
    (fun k => reflP (p k))
    (fun k => by dsimp [reflP]; linarith only [hx_lt k])
    (fun i => by dsimp [reflP]; exact hy_ord i)
  intro k
  have hk := h_alt k
  by_cases hev : k.1 % 2 = 0
  · simp only [hev, ↓reduceIte] at hk ⊢
    exact ⟨(h_mem_iff E1 (p k)).mpr hk.1, fun h => hk.2 ((h_mem_iff E2 (p k)).mp h)⟩
  · simp only [hev, ↓reduceIte] at hk ⊢
    exact ⟨(h_mem_iff E2 (p k)).mpr hk.1, fun h => hk.2 ((h_mem_iff E1 (p k)).mp h)⟩

/-- 子集—子族限制保持 `IsKt2FreeOn`。 -/
private theorem isKt2FreeOn_mono
    {P' P : Finset (ℝ × ℝ)} {F' F : Finset (SemiAxisEllipse2 ℝ)} {t : ℕ}
    (hP : P' ⊆ P) (hF : F' ⊆ F)
    (h : IsKt2FreeOn SemiAxisEllipse2.contains P t F) :
    IsKt2FreeOn SemiAxisEllipse2.contains P' t F' := by
  intro E1 h1 E2 h2 hne
  exact lt_of_le_of_lt (Finset.card_le_card (Finset.filter_subset_filter _ hP))
    (h E1 (hF h1) E2 (hF h2) hne)

/-- **定理 2a.6（无胖度限制全尺度 `E_axis` 端到端中心二分偏斜 `K_{t,2}`-free Zarankiewicz 主定理）**：
    设 `P ⊂ ℝ²` 为**任意**平面有限点集，`F` 为**任意**无胖度限制的轴平行开椭圆有限族（纵横比 `a/b ∈ (0, ∞)` 完全任意！），
    `t ≥ 1`，且 `(P, F)` 满足 `K_{t,2}`-free。
    设自然数 `ψ` 为规模 `≤ F.card` 上的阶 `14` Davenport–Schinzel 线性比包络常数
    （即对一切 `k ≤ F.card` 与满足 `NoAdjDup S'` 且无长度 `16` 二符号交替散列子序列的 `S' : List (Fin k)`，有 `S'.length ≤ ψ * k`）。
    则对一切满足 `P.card ≤ t * 2 ^ D` 的二分深度 `D : ℕ`，总关联数无条件满足：
      `∑ E ∈ F, (P.filter E.contains).card ≤ D * P.card + (2 * D * (ψ + 1) + 1) * t * F.card`！ -/
theorem general_axis_ellipses_bisection_kt2_bound
    (t ψ : ℕ) (ht : 1 ≤ t) (M_max : ℕ)
    (h_ds_env : ∀ (k : ℕ) (S' : List (Fin k)), k ≤ M_max →
      NoAdjDup S' →
      (∀ a b : Fin k, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) S') →
      S'.length ≤ ψ * k) :
    ∀ (D : ℕ) (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ)),
      F.card ≤ M_max →
      P.card ≤ t * 2 ^ D →
      IsKt2FreeOn SemiAxisEllipse2.contains P t F →
      (∑ E ∈ F, (P.filter E.contains).card) ≤
        D * P.card + (2 * D * (ψ + 1) + 1) * t * F.card
  | 0, P, F, _, hP_le, _ => by
    simp only [pow_zero, mul_one] at hP_le
    have h_base : (∑ E ∈ F, (P.filter E.contains).card) ≤ t * F.card := by
      calc (∑ E ∈ F, (P.filter E.contains).card)
          ≤ ∑ _E ∈ F, t := Finset.sum_le_sum (fun E _ => le_trans (Finset.card_filter_le P _) hP_le)
        _ = F.card * t := by simp
        _ = t * F.card := Nat.mul_comm _ _
    linarith only [h_base]
  | D + 1, P, F, hF_max, hP_le, h_kt2 => by
    classical
    by_cases hP_emp : P.card = 0
    · have hP0 : P = ∅ := Finset.card_eq_zero.mp hP_emp
      subst hP0
      simp
    · have hP_pos : 0 < P.card := Nat.pos_of_ne_zero hP_emp
      -- 按横坐标非递减排序取精确中位数 xCut，确保左右开半平面点数均 ≤ P.card / 2 ≤ t * 2^D！
      obtain ⟨pFn, hp_inj, hp_img, hp_ord⟩ :=
        local_finset_sort_by_rel (fun p q : ℝ × ℝ => p.1 ≤ q.1)
          (fun _ => le_rfl) (fun _ _ _ => le_trans) (fun a b => le_total a.1 b.1)
          P.card P rfl
      let mid : Fin P.card := ⟨P.card / 2, Nat.div_lt_self hP_pos (by decide)⟩
      let xCut : ℝ := (pFn mid).1
      let P_L := P.filter (fun p => p.1 < xCut)
      let P_0 := P.filter (fun p => p.1 = xCut)
      let P_R := P.filter (fun p => xCut < p.1)
      have hPL_sub : P_L ⊆ P := Finset.filter_subset _ P
      have hP0_sub : P_0 ⊆ P := Finset.filter_subset _ P
      have hPR_sub : P_R ⊆ P := Finset.filter_subset _ P
      -- 验证 P_L.card ≤ P.card / 2 与 P_R.card ≤ P.card / 2
      have hPL_half : P_L.card ≤ P.card / 2 := by
        have h_eq : P_L = (Finset.univ.filter (fun i : Fin P.card => (pFn i).1 < xCut)).image pFn := by
          ext q; simp only [P_L, Finset.mem_filter, Finset.mem_image, Finset.mem_univ, true_and]
          constructor
          · intro ⟨hqP, hqx⟩
            rw [← hp_img] at hqP
            obtain ⟨i, _, rfl⟩ := Finset.mem_image.mp hqP
            exact ⟨i, hqx, rfl⟩
          · rintro ⟨i, hix, rfl⟩
            refine ⟨?_, hix⟩
            rw [← hp_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ i)
        rw [h_eq, Finset.card_image_of_injOn (fun x _ y _ h => hp_inj h)]
        have h_sub_idx : (Finset.univ.filter (fun i : Fin P.card => (pFn i).1 < xCut)).image Fin.val ⊆
            Finset.range (P.card / 2) := by
          intro k hk
          obtain ⟨i, hi_f, rfl⟩ := Finset.mem_image.mp hk
          have h_lt : (pFn i).1 < (pFn mid).1 := (Finset.mem_filter.mp hi_f).2
          have hi_lt_mid : i < mid := by
            by_contra h_not
            have h_ge : mid ≤ i := le_of_not_gt h_not
            exact not_le_of_gt h_lt (hp_ord mid i h_ge)
          rw [Finset.mem_range]
          rw [Fin.lt_def] at hi_lt_mid
          exact hi_lt_mid
        calc (Finset.univ.filter (fun i : Fin P.card => (pFn i).1 < xCut)).card
            = ((Finset.univ.filter (fun i : Fin P.card => (pFn i).1 < xCut)).image Fin.val).card :=
              (Finset.card_image_of_injective _ Fin.val_injective).symm
          _ ≤ (Finset.range (P.card / 2)).card := Finset.card_le_card h_sub_idx
          _ = P.card / 2 := Finset.card_range _
      have hPR_half : P_R.card ≤ P.card / 2 := by
        have h_eq : P_R = (Finset.univ.filter (fun i : Fin P.card => xCut < (pFn i).1)).image pFn := by
          ext q; simp only [P_R, Finset.mem_filter, Finset.mem_image, Finset.mem_univ, true_and]
          constructor
          · intro ⟨hqP, hqx⟩
            rw [← hp_img] at hqP
            obtain ⟨i, _, rfl⟩ := Finset.mem_image.mp hqP
            exact ⟨i, hqx, rfl⟩
          · rintro ⟨i, hix, rfl⟩
            refine ⟨?_, hix⟩
            rw [← hp_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ i)
        rw [h_eq, Finset.card_image_of_injOn (fun x _ y _ h => hp_inj h)]
        have h_sub_idx : (Finset.univ.filter (fun i : Fin P.card => xCut < (pFn i).1)).image Fin.val ⊆
            (Finset.range P.card).filter (fun k => P.card / 2 + 1 ≤ k) := by
          intro k hk
          obtain ⟨i, hi_f, rfl⟩ := Finset.mem_image.mp hk
          have h_gt : (pFn mid).1 < (pFn i).1 := (Finset.mem_filter.mp hi_f).2
          have h_mid_lt : mid < i := by
            by_contra h_not
            have h_le : i ≤ mid := le_of_not_gt h_not
            exact not_le_of_gt h_gt (hp_ord i mid h_le)
          rw [Finset.mem_filter, Finset.mem_range]
          rw [Fin.lt_def] at h_mid_lt
          exact ⟨i.2, by dsimp [mid] at h_mid_lt; omega⟩
        have h_up_card : ((Finset.range P.card).filter (fun k => P.card / 2 + 1 ≤ k)).card =
            P.card - (P.card / 2 + 1) := by
          have h_ico : (Finset.range P.card).filter (fun k => P.card / 2 + 1 ≤ k) =
              Finset.Ico (P.card / 2 + 1) P.card := by
            ext k; simp [Finset.mem_Ico, Finset.mem_range, and_comm]
          rw [h_ico, Nat.card_Ico]
        calc (Finset.univ.filter (fun i : Fin P.card => xCut < (pFn i).1)).card
            = ((Finset.univ.filter (fun i : Fin P.card => xCut < (pFn i).1)).image Fin.val).card :=
              (Finset.card_image_of_injective _ Fin.val_injective).symm
          _ ≤ ((Finset.range P.card).filter (fun k => P.card / 2 + 1 ≤ k)).card :=
              Finset.card_le_card h_sub_idx
          _ = P.card - (P.card / 2 + 1) := h_up_card
          _ ≤ P.card / 2 := by omega
      have h_half_bound : P.card / 2 ≤ t * 2 ^ D := by
        have : P.card ≤ (t * 2 ^ D) * 2 := by simpa [pow_succ, Nat.mul_assoc] using hP_le
        omega
      have hPL_le : P_L.card ≤ t * 2 ^ D := le_trans hPL_half h_half_bound
      have hPR_le : P_R.card ≤ t * 2 ^ D := le_trans hPR_half h_half_bound
      -- 点集三分与椭圆中心二分精确恒等式
      have hP_part_card : ∀ Q : Finset (ℝ × ℝ),
          (P_L.filter (· ∈ Q)).card + (P_0.filter (· ∈ Q)).card + (P_R.filter (· ∈ Q)).card =
          (P.filter (· ∈ Q)).card := by
        intro Q
        have h1 : P_L.filter (· ∈ Q) = (P.filter (· ∈ Q)).filter (fun p => p.1 < xCut) := by
          ext p; simp [P_L, and_assoc, and_comm, and_left_comm]
        have h2 : P_0.filter (· ∈ Q) = (P.filter (· ∈ Q)).filter (fun p => p.1 = xCut) := by
          ext p; simp [P_0, and_assoc, and_comm, and_left_comm]
        have h3 : P_R.filter (· ∈ Q) = (P.filter (· ∈ Q)).filter (fun p => xCut < p.1) := by
          ext p; simp [P_R, and_assoc, and_comm, and_left_comm]
        rw [h1, h2, h3]
        let S := P.filter (· ∈ Q)
        have h_le_split : (S.filter (fun p => p.1 < xCut)).card + (S.filter (fun p => p.1 = xCut)).card =
            (S.filter (fun p => p.1 ≤ xCut)).card := by
          rw [← Finset.card_union_of_disjoint]
          · congr 1; ext p; simp only [Finset.mem_union, Finset.mem_filter]
            constructor
            · rintro (⟨hp, hlt⟩ | ⟨hp, heq⟩)
              · exact ⟨hp, hlt.le⟩
              · exact ⟨hp, heq.le⟩
            · rintro ⟨hp, hle⟩
              rcases lt_or_eq_of_le hle with hlt | heq
              · exact Or.inl ⟨hp, hlt⟩
              · exact Or.inr ⟨hp, heq⟩
          · rw [Finset.disjoint_filter]; intro p _ hlt heq; linarith
        rw [h_le_split]
        rw [← Finset.card_union_of_disjoint]
        · congr 1; ext p
          simp only [S, Finset.mem_union, Finset.mem_filter]
          constructor
          · rintro (⟨hp, _⟩ | ⟨hp, _⟩) <;> exact hp
          · intro hp
            rcases le_or_gt p.1 xCut with hle | hgt
            · exact Or.inl ⟨hp, hle⟩
            · exact Or.inr ⟨hp, hgt⟩
        · rw [Finset.disjoint_filter]; intro p _ hle hgt; linarith
      have hP_sum : P_L.card + P_0.card + P_R.card = P.card := by
        have h := hP_part_card P
        simp only [Finset.filter_true_of_mem (fun x hx => hx)] at h
        have hL : P_L.filter (· ∈ P) = P_L := Finset.filter_true_of_mem (fun x hx => hPL_sub hx)
        have h0 : P_0.filter (· ∈ P) = P_0 := Finset.filter_true_of_mem (fun x hx => hP0_sub hx)
        have hR : P_R.filter (· ∈ P) = P_R := Finset.filter_true_of_mem (fun x hx => hPR_sub hx)
        rw [hL, h0, hR] at h; exact h
      let F_le := F.filter (fun E => E.cx ≤ xCut)
      let F_gt := F.filter (fun E => xCut < E.cx)
      have hFle_sub : F_le ⊆ F := Finset.filter_subset _ F
      have hFgt_sub : F_gt ⊆ F := Finset.filter_subset _ F
      have hF_disj : Disjoint F_le F_gt := by
        rw [Finset.disjoint_filter]; intro E _ hle hgt; linarith
      have hF_union : F_le ∪ F_gt = F := by
        ext E; simp only [F_le, F_gt, Finset.mem_union, Finset.mem_filter]
        constructor
        · rintro (⟨hE, _⟩ | ⟨hE, _⟩) <;> exact hE
        · intro hE
          rcases le_or_gt E.cx xCut with hle | hgt
          · exact Or.inl ⟨hE, hle⟩
          · exact Or.inr ⟨hE, hgt⟩
      have hF_card_sum : F_le.card + F_gt.card = F.card := by
        rw [← Finset.card_union_of_disjoint hF_disj, hF_union]
      -- 将总关联拆解为 5 项：2 项同侧递归 + 3 项跨界/中位线 DS(14) 单步界
      have h_point_split : ∀ E : SemiAxisEllipse2 ℝ,
          (P.filter E.contains).card =
          (P_L.filter E.contains).card + (P_0.filter E.contains).card + (P_R.filter E.contains).card := by
        intro E
        have h := hP_part_card (P.filter E.contains)
        have h_eq_f : ∀ S : Finset (ℝ × ℝ), S ⊆ P →
            S.filter (· ∈ P.filter E.contains) = S.filter E.contains := by
          intro S hS; ext p; simp only [Finset.mem_filter]
          exact ⟨fun ⟨hpS, _, hpE⟩ => ⟨hpS, hpE⟩, fun ⟨hpS, hpE⟩ => ⟨hpS, hS hpS, hpE⟩⟩
        rw [h_eq_f P_L hPL_sub, h_eq_f P_0 hP0_sub, h_eq_f P_R hPR_sub, h_eq_f P (Finset.Subset.refl P)] at h
        exact h.symm
      -- 1) 递归项 I(P_L, F_le) 与 I(P_R, F_gt)
      have h_rec_L := general_axis_ellipses_bisection_kt2_bound t ψ ht M_max h_ds_env D P_L F_le
        (le_trans (Finset.card_le_card hFle_sub) hF_max) hPL_le (isKt2FreeOn_mono hPL_sub hFle_sub h_kt2)
      have h_rec_R := general_axis_ellipses_bisection_kt2_bound t ψ ht M_max h_ds_env D P_R F_gt
        (le_trans (Finset.card_le_card hFgt_sub) hF_max) hPR_le (isKt2FreeOn_mono hPR_sub hFgt_sub h_kt2)
      -- 2) 跨界项 I(P_R, F_le)
      obtain ⟨S1, hS1_nd, hS1_no16, h_cross1⟩ :=
        halfplane_outer_center_ellipses_kt2_ds14_bound xCut P_R F_le
          (fun p hp => (Finset.mem_filter.mp hp).2)
          (fun E hE => (Finset.mem_filter.mp hE).2)
          t ht (isKt2FreeOn_mono hPR_sub hFle_sub h_kt2)
      have hS1_len : S1.length ≤ ψ * F_le.card :=
        h_ds_env F_le.card S1 (le_trans (Finset.card_le_card hFle_sub) hF_max) hS1_nd hS1_no16
      -- 3) 跨界项 I(P_L, F_gt)
      obtain ⟨S2, hS2_nd, hS2_no16, h_cross2⟩ :=
        y_ordered_no_six_alt_kt2_ds14_bound P_L F_gt
          (fun E1 h1 E2 h2 p hp hy h_alt =>
            left_halfplane_right_center_ellipses_no_six_y_alternation xCut E1 E2
              (Finset.mem_filter.mp h1).2 (Finset.mem_filter.mp h2).2
              p (fun k => (Finset.mem_filter.mp (hp k)).2) hy h_alt)
          t ht (isKt2FreeOn_mono hPL_sub hFgt_sub h_kt2)
      have hS2_len : S2.length ≤ ψ * F_gt.card :=
        h_ds_env F_gt.card S2 (le_trans (Finset.card_le_card hFgt_sub) hF_max) hS2_nd hS2_no16
      -- 4) 中位竖直线项 I(P_0, F)
      obtain ⟨S0, hS0_nd, hS0_no16, h_mid0⟩ :=
        y_ordered_no_six_alt_kt2_ds14_bound P_0 F
          (fun E1 _ E2 _ p hp hy h_alt =>
            vertical_line_ellipses_no_six_y_alternation xCut E1 E2
              p (fun k => (Finset.mem_filter.mp (hp k)).2) hy h_alt)
          t ht (isKt2FreeOn_mono hP0_sub (Finset.Subset.refl F) h_kt2)
      have hS0_len : S0.length ≤ ψ * F.card :=
        h_ds_env F.card S0 hF_max hS0_nd hS0_no16
      -- 汇总 5 项恒等拆解并闭合算术上界！
      have h_total_decomp :
          (∑ E ∈ F, (P.filter E.contains).card) =
          (∑ E ∈ F_le, (P_L.filter E.contains).card) +
          (∑ E ∈ F_gt, (P_R.filter E.contains).card) +
          (∑ E ∈ F_le, (P_R.filter E.contains).card) +
          (∑ E ∈ F_gt, (P_L.filter E.contains).card) +
          (∑ E ∈ F, (P_0.filter E.contains).card) := by
        simp_rw [h_point_split]
        rw [Finset.sum_add_distrib, Finset.sum_add_distrib]
        have hL_split : (∑ E ∈ F, (P_L.filter E.contains).card) =
            (∑ E ∈ F_le, (P_L.filter E.contains).card) + (∑ E ∈ F_gt, (P_L.filter E.contains).card) := by
          conv_lhs => rw [← hF_union]
          exact Finset.sum_union hF_disj
        have hR_split : (∑ E ∈ F, (P_R.filter E.contains).card) =
            (∑ E ∈ F_le, (P_R.filter E.contains).card) + (∑ E ∈ F_gt, (P_R.filter E.contains).card) := by
          conv_lhs => rw [← hF_union]
          exact Finset.sum_union hF_disj
        rw [hL_split, hR_split]
        omega
      rw [h_total_decomp]
      have hc1 : (∑ E ∈ F_le, (P_R.filter E.contains).card) ≤
          P_R.card + t * (ψ * F_le.card) + t * F_le.card := by
        have hm1 : t * S1.length ≤ t * (ψ * F_le.card) := Nat.mul_le_mul_left t hS1_len
        have hm2 : (t - 1) * F_le.card ≤ t * F_le.card := Nat.mul_le_mul_right _ (Nat.sub_le t 1)
        omega
      have hc2 : (∑ E ∈ F_gt, (P_L.filter E.contains).card) ≤
          P_L.card + t * (ψ * F_gt.card) + t * F_gt.card := by
        have hm1 : t * S2.length ≤ t * (ψ * F_gt.card) := Nat.mul_le_mul_left t hS2_len
        have hm2 : (t - 1) * F_gt.card ≤ t * F_gt.card := Nat.mul_le_mul_right _ (Nat.sub_le t 1)
        omega
      have hc0 : (∑ E ∈ F, (P_0.filter E.contains).card) ≤
          P_0.card + t * (ψ * F.card) + t * F.card := by
        have hm1 : t * S0.length ≤ t * (ψ * F.card) := Nat.mul_le_mul_left t hS0_len
        have hm2 : (t - 1) * F.card ≤ t * F.card := Nat.mul_le_mul_right _ (Nat.sub_le t 1)
        omega
      have h_lin_merge :
          (2 * D * (ψ + 1) + 1) * t * F_le.card + (2 * D * (ψ + 1) + 1) * t * F_gt.card +
          (t * (ψ * F_le.card) + t * F_le.card) +
          (t * (ψ * F_gt.card) + t * F_gt.card) +
          (t * (ψ * F.card) + t * F.card) =
          (2 * (D + 1) * (ψ + 1) + 1) * t * F.card := by
        rw [← hF_card_sum]; ring
      have h_pts_merge : D * P_L.card + D * P_R.card + (P_R.card + P_L.card + P_0.card) ≤
          (D + 1) * P.card := by
        have hLP_le : P_L.card + P_R.card ≤ P.card := by omega
        have hD_mul : D * (P_L.card + P_R.card) ≤ D * P.card := Nat.mul_le_mul_left D hLP_le
        linarith only [hD_mul, hP_sum]
      linarith only [h_rec_L, h_rec_R, hc1, hc2, hc0, h_lin_merge, h_pts_merge]

/-- 两个不同范围至多共 L 点、迹重达到显式门槛时，有 r |F| ≤ 2D |P|。
    对恰 r 均匀的非空点集，这控制平均点度。点对共度另见 VertexPairCodegree。 -/
theorem general_axis_ellipses_universal_codegree_collapse
    (L r ψ D : ℕ) (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ))
    (h_ds_env : ∀ (k : ℕ) (S' : List (Fin k)), k ≤ F.card →
      NoAdjDup S' →
      (∀ a b : Fin k, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) S') →
      S'.length ≤ ψ * k)
    (hP_le : P.card ≤ (L + 1) * 2 ^ D)
    (h_codeg : IsKt2FreeOn SemiAxisEllipse2.contains P (L + 1) F)
    (h_unif : ∀ E ∈ F, r ≤ (P.filter E.contains).card)
    (hr_thresh : 2 * (L + 1) * (2 * D * (ψ + 1) + 1) ≤ r) :
    r * F.card ≤ 2 * D * P.card := by
  have h_inc_lo : r * F.card ≤ ∑ E ∈ F, (P.filter E.contains).card := by
    calc r * F.card
        = ∑ _E ∈ F, r := by simp [Nat.mul_comm]
      _ ≤ ∑ E ∈ F, (P.filter E.contains).card := Finset.sum_le_sum h_unif
  have h_inc_hi := general_axis_ellipses_bisection_kt2_bound (L + 1) ψ (by omega) F.card h_ds_env
    D P F le_rfl hP_le h_codeg
  have h_comb : r * F.card ≤ D * P.card + (2 * D * (ψ + 1) + 1) * (L + 1) * F.card :=
    le_trans h_inc_lo h_inc_hi
  have h_mul2 : 2 * (r * F.card) ≤ 2 * D * P.card + (2 * (L + 1) * (2 * D * (ψ + 1) + 1)) * F.card := by
    linarith only [h_comb]
  have h_sub : (2 * (L + 1) * (2 * D * (ψ + 1) + 1)) * F.card ≤ r * F.card :=
    Nat.mul_le_mul_right F.card hr_thresh
  linarith only [h_mul2, h_sub]

/-! ### 5. 平面 `E_axis` 首个突破阈值 `2` 圣杯证书的连续几何桥接、精确对偶分数匹配与任意大点数无限平移定理 -/

/-- 将满足正定系数与正判别式的整数缩放二次型参数 `e = (A2, A1, B2, B1, C0)` 转化为实平面连续轴平行开椭圆 `ContinuousAxisEllipse2 ℝ`。 -/
def scaledToContinuousEllipse2 (e : ScaledBall3)
    (ha2 : 0 < e.1) (hb2 : 0 < e.2.2.1) (hdisc : 0 < scaledEllipse2Disc e) :
    ContinuousAxisEllipse2 ℝ :=
  { al := (e.1 : ℝ)
    bt := (e.2.2.1 : ℝ)
    cx := -(e.2.1 : ℝ) / (2 * (e.1 : ℝ))
    cy := -(e.2.2.2.1 : ℝ) / (2 * (e.2.2.1 : ℝ))
    rSq := (scaledEllipse2Disc e : ℝ) / (4 * (e.1 : ℝ) * (e.2.2.1 : ℝ))
    al_pos := by exact_mod_cast ha2
    bt_pos := by exact_mod_cast hb2
    rSq_pos := by
      have ha : (0 : ℝ) < (e.1 : ℝ) := by exact_mod_cast ha2
      have hb : (0 : ℝ) < (e.2.2.1 : ℝ) := by exact_mod_cast hb2
      have hd : (0 : ℝ) < (scaledEllipse2Disc e : ℝ) := by exact_mod_cast hdisc
      positivity }

private theorem scaledToContinuousEllipse2_quad_eq (e : ScaledBall3)
    (ha2 : 0 < e.1) (hb2 : 0 < e.2.2.1) (hdisc : 0 < scaledEllipse2Disc e)
    (x y : ℝ) :
    let E := scaledToContinuousEllipse2 e ha2 hb2 hdisc
    E.al * ((x - E.cx) * (x - E.cx)) + E.bt * ((y - E.cy) * (y - E.cy)) - E.rSq =
    (e.1 : ℝ) * x * x + (e.2.1 : ℝ) * x + (e.2.2.1 : ℝ) * y * y + (e.2.2.2.1 : ℝ) * y + (e.2.2.2.2 : ℝ) := by
  rcases e with ⟨a2, a1, b2, b1, c0⟩
  have ha : (0 : ℝ) < (a2 : ℝ) := by exact_mod_cast ha2
  have hb : (0 : ℝ) < (b2 : ℝ) := by exact_mod_cast hb2
  dsimp [scaledToContinuousEllipse2, scaledEllipse2Disc]
  push_cast
  field_simp [ha.ne', hb.ne']
  ring

private theorem scaledToContinuousEllipse2_iff (e : ScaledBall3)
    (ha2 : 0 < e.1) (hb2 : 0 < e.2.2.1) (hdisc : 0 < scaledEllipse2Disc e)
    (p : IntPt2) :
    (scaledToContinuousEllipse2 e ha2 hb2 hdisc).contains ((p.1 : ℝ), (p.2 : ℝ)) ↔
    scaledEllipse2ContainsPt e p = true := by
  have hq := scaledToContinuousEllipse2_quad_eq e ha2 hb2 hdisc (p.1 : ℝ) (p.2 : ℝ)
  rcases e with ⟨a2, a1, b2, b1, c0⟩
  dsimp only [ContinuousAxisEllipse2.contains] at hq ⊢
  simp only [scaledEllipse2ContainsPt, decide_eq_true_eq]
  have heval : ((scaledEllipse2Eval (a2, a1, b2, b1, c0) p : Int) : ℝ) =
      (a2 : ℝ) * (p.1 : ℝ) * (p.1 : ℝ) + (a1 : ℝ) * (p.1 : ℝ) +
      (b2 : ℝ) * (p.2 : ℝ) * (p.2 : ℝ) + (b1 : ℝ) * (p.2 : ℝ) + (c0 : ℝ) := by
    dsimp [scaledEllipse2Eval]; push_cast; ring
  constructor
  · intro h_in
    refine ⟨ha2, hb2, hdisc, ?_⟩
    have h_real_lt : ((scaledEllipse2Eval (a2, a1, b2, b1, c0) p : Int) : ℝ) < 0 := by
      linarith only [h_in, hq, heval]
    exact_mod_cast h_real_lt
  · rintro ⟨_, _, _, h_ev_lt⟩
    have h_real_lt : ((scaledEllipse2Eval (a2, a1, b2, b1, c0) p : Int) : ℝ) < 0 := by
      exact_mod_cast h_ev_lt
    linarith only [h_real_lt, hq, heval]

private theorem scaledToContinuousEllipse2_confinedX (e : ScaledBall3) (mBox : Int)
    (ha2 : 0 < e.1) (hb2 : 0 < e.2.2.1) (hdisc : 0 < scaledEllipse2Disc e)
    (h_conf : scaledEllipse2ConfinedX e mBox = true)
    (q : ℝ × ℝ) (hq : (scaledToContinuousEllipse2 e ha2 hb2 hdisc).contains q) :
    -(mBox : ℝ) < q.1 ∧ q.1 < (mBox : ℝ) := by
  rcases e with ⟨a2, a1, b2, b1, c0⟩
  simp only [scaledEllipse2ConfinedX, decide_eq_true_eq] at h_conf
  obtain ⟨_, ha1_lo, ha1_hi, hdisc_minus, hdisc_plus⟩ := h_conf
  have ha : (0 : ℝ) < (a2 : ℝ) := by exact_mod_cast ha2
  have hb : (0 : ℝ) < (b2 : ℝ) := by exact_mod_cast hb2
  dsimp [ContinuousAxisEllipse2.contains, scaledToContinuousEllipse2] at hq
  have hy_nn : (0 : ℝ) ≤ (b2 : ℝ) * ((q.2 - -(b1 : ℝ) / (2 * (b2 : ℝ))) * (q.2 - -(b1 : ℝ) / (2 * (b2 : ℝ)))) :=
    mul_nonneg hb.le (mul_self_nonneg _)
  have hx_lt_r : (a2 : ℝ) * ((q.1 - -(a1 : ℝ) / (2 * (a2 : ℝ))) * (q.1 - -(a1 : ℝ) / (2 * (a2 : ℝ)))) <
      (scaledEllipse2Disc (a2, a1, b2, b1, c0) : ℝ) / (4 * (a2 : ℝ) * (b2 : ℝ)) := by
    linarith only [hq, hy_nn]
  have h4ab : (0 : ℝ) < 4 * (a2 : ℝ) * (b2 : ℝ) := by positivity
  have h_mul := (lt_div_iff₀ h4ab).mp hx_lt_r
  have h_lhs_eq : (a2 : ℝ) * ((q.1 - -(a1 : ℝ) / (2 * (a2 : ℝ))) * (q.1 - -(a1 : ℝ) / (2 * (a2 : ℝ)))) *
      (4 * (a2 : ℝ) * (b2 : ℝ)) =
      (b2 : ℝ) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by
    field_simp [ha.ne']
    ring
  rw [h_lhs_eq] at h_mul
  have ha1_lo_r : -2 * (a2 : ℝ) * (mBox : ℝ) < (a1 : ℝ) := by exact_mod_cast ha1_lo
  have ha1_hi_r : (a1 : ℝ) < 2 * (a2 : ℝ) * (mBox : ℝ) := by exact_mod_cast ha1_hi
  have hd_minus_r : (scaledEllipse2Disc (a2, a1, b2, b1, c0) : ℝ) <
      (b2 : ℝ) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) := by
    exact_mod_cast hdisc_minus
  have hd_plus_r : (scaledEllipse2Disc (a2, a1, b2, b1, c0) : ℝ) <
      (b2 : ℝ) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) := by
    exact_mod_cast hdisc_plus
  constructor
  · by_contra! h_le
    have h_pos1 : 0 < 2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ) := by linarith only [ha1_hi_r]
    have h_ge1 : 2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ) ≤ -(2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by
      nlinarith only [ha, h_le]
    have h_sq : (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) ≤
        (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by
      nlinarith only [h_pos1, h_ge1]
    have h_b_sq := mul_le_mul_of_nonneg_left h_sq hb.le
    have h_b_eq : (b2 : ℝ) * ((2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ))) =
        (b2 : ℝ) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) - (a1 : ℝ)) := by ring
    have h_b_eq2 : (b2 : ℝ) * ((2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ))) =
        (b2 : ℝ) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by ring
    linarith only [h_mul, hd_minus_r, h_b_sq, h_b_eq, h_b_eq2]
  · by_contra! h_ge
    have h_pos2 : 0 < 2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ) := by linarith only [ha1_lo_r]
    have h_ge2 : 2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ) ≤ 2 * (a2 : ℝ) * q.1 + (a1 : ℝ) := by
      nlinarith only [ha, h_ge]
    have h_sq : (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) ≤
        (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by
      nlinarith only [h_pos2, h_ge2]
    have h_b_sq := mul_le_mul_of_nonneg_left h_sq hb.le
    have h_b_eq : (b2 : ℝ) * ((2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ))) =
        (b2 : ℝ) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) * (2 * (a2 : ℝ) * (mBox : ℝ) + (a1 : ℝ)) := by ring
    have h_b_eq2 : (b2 : ℝ) * ((2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ))) =
        (b2 : ℝ) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) * (2 * (a2 : ℝ) * q.1 + (a1 : ℝ)) := by ring
    linarith only [h_mul, hd_plus_r, h_b_sq, h_b_eq, h_b_eq2]

private theorem elli_countIn_append_aux (S : Nat → Bool) (l1 l2 : List Nat) :
    countIn S (l1 ++ l2) = countIn S l1 + countIn S l2 := by
  induction l1 with
  | nil => simp [countIn]
  | cons a as ih =>
    simp only [List.cons_append, countIn, ih]
    omega

private theorem elli_countIn_range_eq_card_filter (P : Nat → Prop) [DecidablePred P] (k : ℕ) :
    countIn (fun u => decide (P u)) (List.range k) = ((Finset.range k).filter P).card := by
  induction k with
  | zero => simp [countIn]
  | succ m ih =>
    rw [List.range_succ, elli_countIn_append_aux, ih]
    simp only [countIn, Finset.range_add_one, Finset.filter_insert]
    have hnot : m ∉ (Finset.range m).filter P := fun h =>
      (Finset.mem_range.mp (Finset.mem_filter.mp h).1).false
    by_cases hPm : P m
    · simp [hPm, Finset.card_insert_of_notMem hnot]
    · simp [hPm]

private theorem elli_strictlyIncreasing_head_lt :
    ∀ (a b : Nat) (rest : List Nat),
      isStrictlyIncreasing (a :: b :: rest) = true →
      ∀ x ∈ b :: rest, a < x
  | a, b, [], h => by
      simp only [isStrictlyIncreasing, Bool.and_eq_true, decide_eq_true_eq] at h
      intro x hx
      rcases List.mem_singleton.mp hx with rfl
      exact h.1
  | a, b, c :: rs, h => by
      have hsplit : decide (a < b) = true ∧ isStrictlyIncreasing (b :: c :: rs) = true := by
        change (decide (a < b) && isStrictlyIncreasing (b :: c :: rs)) = true at h
        simpa only [Bool.and_eq_true] using h
      have hab : a < b := of_decide_eq_true hsplit.1
      have hrest : isStrictlyIncreasing (b :: c :: rs) = true := hsplit.2
      intro x hx
      rcases List.mem_cons.mp hx with rfl | h_in
      · exact hab
      · exact Nat.lt_trans hab (elli_strictlyIncreasing_head_lt b c rs hrest x h_in)

private theorem elli_strictlyIncreasing_nodup :
    ∀ l : List Nat, isStrictlyIncreasing l = true → l.Nodup
  | [], _ => by simp
  | [_], _ => List.nodup_singleton _
  | a :: b :: rs, h => by
      have hsplit : decide (a < b) = true ∧ isStrictlyIncreasing (b :: rs) = true := by
        change (decide (a < b) && isStrictlyIncreasing (b :: rs)) = true at h
        simpa only [Bool.and_eq_true] using h
      have htail : isStrictlyIncreasing (b :: rs) = true := hsplit.2
      refine List.nodup_cons.mpr ⟨fun ha_in => ?_, elli_strictlyIncreasing_nodup (b :: rs) htail⟩
      exact Nat.lt_irrefl a (elli_strictlyIncreasing_head_lt a b rs h a ha_in)

private theorem heavyEllipse2_to_continuous (tr : List Nat) (e : ScaledBall3)
    (hlen29 : n29r4_elli_pts.length = 29)
    (h_heavy : isValidHeavyEllipse2 n29r4_elli_pts 4 tr e = true) :
    4 ≤ tr.length ∧
    tr.Nodup ∧
    (∀ u ∈ tr, u < 29) ∧
    ∃ (ha2 : 0 < e.1) (hb2 : 0 < e.2.2.1) (hdisc : 0 < scaledEllipse2Disc e),
      ∀ i : Fin 29,
        (scaledToContinuousEllipse2 e ha2 hb2 hdisc).contains
          (((getPt2D n29r4_elli_pts i.1).1 : ℝ), ((getPt2D n29r4_elli_pts i.1).2 : ℝ)) ↔
        i.1 ∈ tr := by
  simp only [isValidHeavyEllipse2, Bool.and_eq_true, decide_eq_true_eq] at h_heavy
  obtain ⟨⟨⟨hr_len, h_inc⟩, h_tr_all⟩, h_only⟩ := h_heavy
  have h_nodup : tr.Nodup := elli_strictlyIncreasing_nodup tr h_inc
  have h_u_lt29 : ∀ u ∈ tr, u < 29 := by
    intro u hu
    have hu_ok := List.all_eq_true.mp h_tr_all u hu
    cases h_gu : n29r4_elli_pts[u]? with
    | none => rw [h_gu] at hu_ok; cases hu_ok
    | some _ =>
      have h_lt_len : u < n29r4_elli_pts.length := (List.getElem?_eq_some_iff.mp h_gu).1
      omega
  cases tr with
  | nil => simp at hr_len
  | cons idx0 rest =>
    have h0_ok := List.all_eq_true.mp h_tr_all idx0 (List.mem_cons_self ..)
    cases h_get0 : n29r4_elli_pts[idx0]? with
    | none => rw [h_get0] at h0_ok; cases h0_ok
    | some p0 =>
      rw [h_get0] at h0_ok
      have h_pos : 0 < e.1 ∧ 0 < e.2.2.1 ∧ 0 < scaledEllipse2Disc e := by
        rcases e with ⟨a2, a1, b2, b1, c0⟩
        simp only [scaledEllipse2ContainsPt, decide_eq_true_eq] at h0_ok
        exact ⟨h0_ok.1, h0_ok.2.1, h0_ok.2.2.1⟩
      refine ⟨hr_len, h_nodup, h_u_lt29, h_pos.1, h_pos.2.1, h_pos.2.2, ?_⟩
      intro i
      have hi_len : i.1 < n29r4_elli_pts.length := by rw [hlen29]; exact i.2
      cases h_gi : n29r4_elli_pts[i.1]? with
      | none => rw [List.getElem?_eq_getElem hi_len] at h_gi; cases h_gi
      | some pi =>
        have h_get2 : getPt2D n29r4_elli_pts i.1 = pi := by simp [getPt2D, h_gi]
        rw [h_get2, scaledToContinuousEllipse2_iff e h_pos.1 h_pos.2.1 h_pos.2.2 pi]
        constructor
        · intro h_sc_in
          have h_only_i := List.all_eq_true.mp h_only i.1 (List.mem_range.mpr hi_len)
          rw [h_gi] at h_only_i
          simp only [h_sc_in, Bool.not_true, Bool.false_or] at h_only_i
          exact List.contains_iff_mem.mp h_only_i
        · intro hi_tr
          have hi_ok := List.all_eq_true.mp h_tr_all i.1 hi_tr
          rw [h_gi] at hi_ok
          exact hi_ok

private theorem n29r4_elli_dualWeights_all_len4 :
    (n29r4_elli_dualWeights.all (fun pw => decide (pw.1.length = 4))) = true := by
  decide

/-- **定理 2a.8（平面 29 点显式圣杯构型 `n29r4_elli_pts ⊂ ℤ²` 的 28 边满载对偶分数匹配定理）**：
    1. `n29r4_elli_wScale = 23100`，`4 * totalDualWeight n29r4_elli_dualWeights = 29 * n29r4_elli_wScale`
       （即分数匹配总权重恰等于 `29 / 4 = 7.25`），且全部 `29` 个顶点 `v < 29` 的对偶负载恒等于 `n29r4_elli_wScale`；
    2. 对偶支撑集 `n29r4_elli_dualWeights` 中的每一项 `(tr, w)` 均具有严格正权重 `0 < w`、精确 `4`-元互异顶点迹，
       且存在实平面连续轴平行开椭圆 `E : ContinuousAxisEllipse2 ℝ` 在 `n29r4_elli_pts` 上**精确切出**该 4-元子集 `tr`！ -/
theorem planar_axis_ellipses_holy_grail_dual_lp :
    n29r4_elli_wScale = 23100 ∧
    4 * totalDualWeight n29r4_elli_dualWeights = 29 * n29r4_elli_wScale ∧
    (∀ v < 29, vertexLoad v n29r4_elli_dualWeights = n29r4_elli_wScale) ∧
    (∀ pw ∈ n29r4_elli_dualWeights,
      0 < pw.2 ∧
      pw.1.length = 4 ∧
      pw.1.Nodup ∧
      (∀ u ∈ pw.1, u < 29) ∧
      ∃ E : ContinuousAxisEllipse2 ℝ,
        ∀ i : Fin 29,
          E.contains (((getPt2D n29r4_elli_pts i.1).1 : ℝ), ((getPt2D n29r4_elli_pts i.1).2 : ℝ)) ↔
          i.1 ∈ pw.1) := by
  have h_cert := n29r4_elli_cert_ok
  simp only [Bool.and_eq_true] at h_cert
  obtain ⟨⟨⟨⟨h_pts_dec, _⟩, h_bst_ok⟩, _⟩, h_dual_ok⟩ := h_cert
  obtain ⟨hlen29, _⟩ := of_decide_eq_true h_pts_dec
  simp only [verifyExactDualLP, Bool.and_eq_true, decide_eq_true_eq] at h_dual_ok
  obtain ⟨⟨⟨⟨_, _⟩, h_dw_all⟩, h_vload_all⟩, h_tot_eq⟩ := h_dual_ok
  refine ⟨rfl, h_tot_eq, ?_, ?_⟩
  · intro v hv
    exact of_decide_eq_true (List.all_eq_true.mp h_vload_all v (List.mem_range.mpr hv))
  · rintro ⟨tr, w⟩ hpw
    have h_len4 : tr.length = 4 :=
      of_decide_eq_true (List.all_eq_true.mp n29r4_elli_dualWeights_all_len4 (tr, w) hpw)
    have h_dw := List.all_eq_true.mp h_dw_all (tr, w) hpw
    simp only [Bool.and_eq_true, decide_eq_true_eq] at h_dw
    obtain ⟨hw_pos, h_in_bst⟩ := h_dw
    obtain ⟨e, h_valid⟩ := TraceBST.contains_implies_valid n29r4_elli_bst
      (fun tr e => isValidHeavyEllipse2 n29r4_elli_pts 4 tr e && scaledEllipse2ConfinedX e n29r4_elli_mbox)
      tr h_bst_ok h_in_bst
    simp only [Bool.and_eq_true] at h_valid
    obtain ⟨_, h_nodup, h_lt29, ha2, hb2, hdisc, h_iff⟩ :=
      heavyEllipse2_to_continuous tr e hlen29 h_valid.1
    exact ⟨hw_pos, h_len4, h_nodup, h_lt29, ⟨scaledToContinuousEllipse2 e ha2 hb2 hdisc, h_iff⟩⟩

/-- **定理 2a.9（平面无胖度轴平行开椭圆族 `E_axis` 首个突破阈值 `2` 的任意大点数无限平移圣杯定理）**：
    对任意正整数 `t ≥ 1`，存在基数恰为 `29 * t` 的平面整数格点集 `P_t ⊂ ℤ² ⊂ ℝ²`，
    使得在尺度 `ε = 4 / (29 * t)` 下，任何满足 `StrongNetAtLeast ContinuousAxisEllipse2.contains ε P_t N`
    的强 `ε`-网 `N ⊆ P_t` 必然满足：
      `15 * t ≤ N.card` 且 `60 / 29 ≤ ε * N.card`（`60 / 29 ≈ 2.068966 > 2`）！ -/
theorem planar_axis_ellipses_infinite_translates_60_29 (t : ℕ) (ht : 1 ≤ t) :
    ∃ P_t : Finset (ℝ × ℝ),
      P_t.card = 29 * t ∧
      (∀ p ∈ P_t, ∃ z : IntPt2, p = ((z.1 : ℝ), (z.2 : ℝ))) ∧
      ∀ N : Finset (ℝ × ℝ),
        StrongNetAtLeast ContinuousAxisEllipse2.contains (4 / (29 * (t : ℝ))) P_t N →
        15 * t ≤ N.card ∧
        (60 / 29 : ℝ) ≤ (4 / (29 * (t : ℝ))) * (N.card : ℝ) := by
  have h_cert := n29r4_elli_cert_ok
  simp only [Bool.and_eq_true] at h_cert
  obtain ⟨⟨⟨⟨h_pts_dec, h_pts_ok⟩, h_bst_ok⟩, h_tree_ok⟩, _⟩ := h_cert
  obtain ⟨hlen29, hnodup29⟩ := of_decide_eq_true h_pts_dec
  have h_mbox_eq : n29r4_elli_mbox = 1000000000 := rfl
  have h_pt_slab (i : Fin 29) :
      -1000000000 < (getPt2D n29r4_elli_pts i.1).1 ∧ (getPt2D n29r4_elli_pts i.1).1 < 1000000000 := by
    have hi_len : i.1 < n29r4_elli_pts.length := by rw [hlen29]; exact i.2
    cases h_gi : n29r4_elli_pts[i.1]? with
    | none => rw [List.getElem?_eq_getElem hi_len] at h_gi; cases h_gi
    | some pi =>
      have h_mem : pi ∈ n29r4_elli_pts := List.mem_of_getElem? h_gi
      have h_dec := List.all_eq_true.mp h_pts_ok pi h_mem
      have h_get2 : getPt2D n29r4_elli_pts i.1 = pi := by simp [getPt2D, h_gi]
      rw [h_get2]
      have h_bd := of_decide_eq_true h_dec
      rw [h_mbox_eq] at h_bd
      exact h_bd
  let shiftInt (ji : Fin t × Fin 29) : IntPt2 :=
    let p := getPt2D n29r4_elli_pts ji.2.1
    (p.1 + 3000000000 * (ji.1.1 : Int), p.2)
  let P_fn (ji : Fin t × Fin 29) : ℝ × ℝ :=
    let z := shiftInt ji
    ((z.1 : ℝ), (z.2 : ℝ))
  have hP_inj : Function.Injective P_fn := by
    intro ⟨j1, i1⟩ ⟨j2, i2⟩ heq
    have hx_real : (((shiftInt (j1, i1)).1 : Int) : ℝ) = (((shiftInt (j2, i2)).1 : Int) : ℝ) :=
      congrArg Prod.fst heq
    have hy_real : (((shiftInt (j1, i1)).2 : Int) : ℝ) = (((shiftInt (j2, i2)).2 : Int) : ℝ) :=
      congrArg Prod.snd heq
    have hx_int : (shiftInt (j1, i1)).1 = (shiftInt (j2, i2)).1 := by exact_mod_cast hx_real
    have hy_int : (shiftInt (j1, i1)).2 = (shiftInt (j2, i2)).2 := by exact_mod_cast hy_real
    dsimp [shiftInt] at hx_int hy_int
    have hs1 := h_pt_slab i1
    have hs2 := h_pt_slab i2
    have hj_eq : j1 = j2 := Fin.ext (by omega)
    subst hj_eq
    have hpt_eq : getPt2D n29r4_elli_pts i1.1 = getPt2D n29r4_elli_pts i2.1 :=
      Prod.ext (by omega) hy_int
    have hi1_len : i1.1 < n29r4_elli_pts.length := by rw [hlen29]; exact i1.2
    have hi2_len : i2.1 < n29r4_elli_pts.length := by rw [hlen29]; exact i2.2
    have hg1 : getPt2D n29r4_elli_pts i1.1 = n29r4_elli_pts[i1.1]'hi1_len := by
      simp [getPt2D, List.getElem?_eq_getElem hi1_len]
    have hg2 : getPt2D n29r4_elli_pts i2.1 = n29r4_elli_pts[i2.1]'hi2_len := by
      simp [getPt2D, List.getElem?_eq_getElem hi2_len]
    rw [hg1, hg2] at hpt_eq
    have hi_val : i1.1 = i2.1 := (List.Nodup.getElem_inj_iff hnodup29).mp hpt_eq
    exact Prod.ext rfl (Fin.ext hi_val)
  let P_t : Finset (ℝ × ℝ) := (univ : Finset (Fin t × Fin 29)).image P_fn
  have hPt_card : P_t.card = 29 * t := by
    rw [Finset.card_image_of_injective _ hP_inj, Finset.card_univ, Fintype.card_prod,
        Fintype.card_fin, Fintype.card_fin]
    ring
  refine ⟨P_t, hPt_card, ?_, ?_⟩
  · intro p hp
    obtain ⟨ji, _, rfl⟩ := Finset.mem_image.mp hp
    exact ⟨shiftInt ji, rfl⟩
  · intro N hN
    -- 证明每个平移块 j ∈ Fin t 中至少有 15 个点落入强网 N
    have h_per_block (j : Fin t) :
        15 ≤ ((univ : Finset (Fin 29)).filter (fun i => P_fn (j, i) ∈ N)).card := by
      by_contra! h_lt15
      have h_le14 : ((univ : Finset (Fin 29)).filter (fun i => P_fn (j, i) ∈ N)).card ≤ 14 := by omega
      let predJ (u : Nat) : Prop := ∃ hu : u < 29, P_fn (j, ⟨u, hu⟩) ∈ N
      let S_bool (u : Nat) : Bool := decide (predJ u)
      have h_range_eq : ((Finset.range 29).filter predJ).card =
          ((univ : Finset (Fin 29)).filter (fun i => P_fn (j, i) ∈ N)).card := by
        refine Finset.card_bij (fun u hu => ⟨u, Finset.mem_range.mp (Finset.mem_filter.mp hu).1⟩)
          ?_ ?_ ?_
        · intro u hu
          obtain ⟨_, _, hmem⟩ := Finset.mem_filter.mp hu
          exact Finset.mem_filter.mpr ⟨Finset.mem_univ _, hmem⟩
        · intro u1 _ u2 _ heq
          exact congrArg Fin.val heq
        · intro i hi
          have hmem := (Finset.mem_filter.mp hi).2
          exact ⟨i.1, Finset.mem_filter.mpr ⟨Finset.mem_range.mpr i.2, ⟨i.2, hmem⟩⟩, Fin.ext rfl⟩
      have hS_cnt : countIn S_bool (List.range n29r4_elli_pts.length) ≤ 14 := by
        rw [hlen29]
        dsimp [S_bool]
        rw [elli_countIn_range_eq_card_filter predJ 29, h_range_eq]
        exact h_le14
      obtain ⟨tr, e, h_valid, h_miss⟩ :=
        checkHittingTree_sound n29r4_elli_bst
          (fun tr e => isValidHeavyEllipse2 n29r4_elli_pts 4 tr e && scaledEllipse2ConfinedX e n29r4_elli_mbox)
          n29r4_elli_tree [] (List.range n29r4_elli_pts.length) 14
          S_bool h_bst_ok h_tree_ok (fun _ hw => by cases hw) hS_cnt
      simp only [Bool.and_eq_true] at h_valid
      obtain ⟨h_heavy, h_conf⟩ := h_valid
      obtain ⟨hr_len, h_nodup_tr, h_u_lt29, ha2, hb2, hdisc, h_iff⟩ :=
        heavyEllipse2_to_continuous tr e hlen29 h_heavy
      let E0 : ContinuousAxisEllipse2 ℝ := scaledToContinuousEllipse2 e ha2 hb2 hdisc
      let shiftX : ℝ := 3000000000 * (j.1 : ℝ)
      let Ej : ContinuousAxisEllipse2 ℝ :=
        { al := E0.al
          bt := E0.bt
          cx := E0.cx + shiftX
          cy := E0.cy
          rSq := E0.rSq
          al_pos := E0.al_pos
          bt_pos := E0.bt_pos
          rSq_pos := E0.rSq_pos }
      -- 1. 证明 tr 的全部 ≥ 4 个平移点都落在 P_t.filter Ej.contains 中
      have h_tr_in (u : Nat) (hu : u ∈ tr) :
          ∃ h29 : u < 29, P_fn (j, ⟨u, h29⟩) ∈ P_t.filter Ej.contains := by
        have h29 : u < 29 := h_u_lt29 u hu
        have hE0_in : E0.contains
            (((getPt2D n29r4_elli_pts u).1 : ℝ), ((getPt2D n29r4_elli_pts u).2 : ℝ)) :=
          (h_iff ⟨u, h29⟩).mpr hu
        have hEj_in : Ej.contains (P_fn (j, ⟨u, h29⟩)) := by
          dsimp only [Ej, E0, P_fn, shiftInt, shiftX, ContinuousAxisEllipse2.contains] at hE0_in ⊢
          push_cast
          convert hE0_in using 3; ring
        refine ⟨h29, Finset.mem_filter.mpr ⟨Finset.mem_image.mpr ⟨(j, ⟨u, h29⟩), Finset.mem_univ _, rfl⟩, hEj_in⟩⟩
      let mapTr (u : Nat) : ℝ × ℝ :=
        if hu : u < 29 then P_fn (j, ⟨u, hu⟩) else (0, 0)
      have h_sub_filt : tr.toFinset.image mapTr ⊆ P_t.filter Ej.contains := by
        intro q hq
        obtain ⟨u, hu_fin, rfl⟩ := Finset.mem_image.mp hq
        obtain ⟨hu29, h_in_filt⟩ := h_tr_in u (List.mem_toFinset.mp hu_fin)
        simpa [mapTr, hu29] using h_in_filt
      have h_injOn_tr : Set.InjOn mapTr (tr.toFinset : Set Nat) := by
        intro u1 hu1 u2 hu2 heq
        obtain ⟨h1, _⟩ := h_tr_in u1 (List.mem_toFinset.mp hu1)
        obtain ⟨h2, _⟩ := h_tr_in u2 (List.mem_toFinset.mp hu2)
        simp only [mapTr, h1, h2, ↓reduceDIte] at heq
        exact congrArg (fun x => x.2.1) (hP_inj heq)
      have h_card_ge4 : 4 ≤ (P_t.filter Ej.contains).card := by
        calc 4 ≤ tr.length := hr_len
          _ = tr.toFinset.card := (List.toFinset_card_of_nodup h_nodup_tr).symm
          _ = (tr.toFinset.image mapTr).card := (Finset.card_image_of_injOn h_injOn_tr).symm
          _ ≤ (P_t.filter Ej.contains).card := Finset.card_le_card h_sub_filt
      -- 2. 由强网条件取出命中点 z ∈ N ∩ Ej，并由水平板条 |x| < 10^9 隔离推出它必落在第 j 块且属于 tr
      have ht_pos : (0 : ℝ) < 29 * (t : ℝ) := by
        have : (0 : ℝ) < (t : ℝ) := by exact_mod_cast (show 0 < t by omega)
        linarith
      have h_eps_card : (4 / (29 * (t : ℝ))) * (P_t.card : ℝ) ≤ ((P_t.filter Ej.contains).card : ℝ) := by
        rw [hPt_card]
        push_cast
        rw [div_mul_cancel₀ 4 ht_pos.ne']
        exact_mod_cast h_card_ge4
      obtain ⟨z, hzN, hzEj⟩ := hN.2 Ej h_eps_card
      obtain ⟨⟨j', i'⟩, _, rfl⟩ := Finset.mem_image.mp (hN.1 hzN)
      have hE0_unshift : E0.contains ((P_fn (j', i')).1 - shiftX, (P_fn (j', i')).2) := by
        dsimp only [Ej, E0, ContinuousAxisEllipse2.contains] at hzEj ⊢
        convert hzEj using 3; ring
      have h_slab_z :=
        scaledToContinuousEllipse2_confinedX e n29r4_elli_mbox ha2 hb2 hdisc h_conf _ hE0_unshift
      rw [h_mbox_eq] at h_slab_z
      have h_x_bounds :
          (-1000000000 : ℝ) < ((getPt2D n29r4_elli_pts i'.1).1 : ℝ) + 3000000000 * ((j'.1 : ℝ) - (j.1 : ℝ)) ∧
          ((getPt2D n29r4_elli_pts i'.1).1 : ℝ) + 3000000000 * ((j'.1 : ℝ) - (j.1 : ℝ)) < 1000000000 := by
        dsimp only [P_fn, shiftInt, shiftX] at h_slab_z
        push_cast at h_slab_z
        exact ⟨by linarith [h_slab_z.1], by linarith [h_slab_z.2]⟩
      have h_x_int :
          -1000000000 < (getPt2D n29r4_elli_pts i'.1).1 + 3000000000 * ((j'.1 : Int) - (j.1 : Int)) ∧
          (getPt2D n29r4_elli_pts i'.1).1 + 3000000000 * ((j'.1 : Int) - (j.1 : Int)) < 1000000000 := by
        constructor
        · exact_mod_cast h_x_bounds.1
        · exact_mod_cast h_x_bounds.2
      have hs_i' := h_pt_slab i'
      have hj'_eq : j' = j := Fin.ext (by omega)
      subst hj'_eq
      have hE0_pt : E0.contains
          (((getPt2D n29r4_elli_pts i'.1).1 : ℝ), ((getPt2D n29r4_elli_pts i'.1).2 : ℝ)) := by
        dsimp only [P_fn, shiftInt, shiftX, E0, ContinuousAxisEllipse2.contains] at hE0_unshift ⊢
        push_cast at hE0_unshift
        convert hE0_unshift using 3; ring
      have hi'_in_tr : i'.1 ∈ tr := (h_iff i').mp hE0_pt
      have hS_false : S_bool i'.1 = false := h_miss i'.1 hi'_in_tr
      have hS_true : S_bool i'.1 = true := by
        dsimp [S_bool, predJ]
        exact decide_eq_true ⟨i'.2, hzN⟩
      rw [hS_false] at hS_true
      cases hS_true
    -- 3. 按平移块 j ∈ Fin t 求和即得 15 * t ≤ N.card 与 60 / 29 ≤ ε * N.card
    let M := (univ : Finset (Fin t × Fin 29)).filter (fun ji => P_fn ji ∈ N)
    have hM_le_N : M.card ≤ N.card := by
      rw [← Finset.card_image_of_injective M hP_inj]
      refine Finset.card_le_card fun p hp => ?_
      obtain ⟨ji, hji, rfl⟩ := Finset.mem_image.mp hp
      exact (Finset.mem_filter.mp hji).2
    have hM_sum : M.card = ∑ j ∈ (univ : Finset (Fin t)),
        ((univ : Finset (Fin 29)).filter (fun i => P_fn (j, i) ∈ N)).card := by
      rw [Finset.card_eq_sum_card_fiberwise (f := Prod.fst)
        (t := (univ : Finset (Fin t))) (fun ji _ => Finset.mem_univ ji.1)]
      refine Finset.sum_congr rfl fun j _ => ?_
      refine Finset.card_bij (fun ji _ => ji.2) ?_ ?_ ?_
      · intro ji hji
        obtain ⟨hM, hfst⟩ := Finset.mem_filter.mp hji
        have hmem := (Finset.mem_filter.mp hM).2
        rcases ji with ⟨j0, i0⟩
        dsimp at hfst; subst hfst
        exact Finset.mem_filter.mpr ⟨Finset.mem_univ i0, hmem⟩
      · intro ji1 h1 ji2 h2 heq
        have hf1 : ji1.1 = j := (Finset.mem_filter.mp h1).2
        have hf2 : ji2.1 = j := (Finset.mem_filter.mp h2).2
        exact Prod.ext (hf1.trans hf2.symm) heq
      · intro i hi
        have hmem := (Finset.mem_filter.mp hi).2
        exact ⟨(j, i), Finset.mem_filter.mpr ⟨Finset.mem_filter.mpr ⟨Finset.mem_univ _, hmem⟩, rfl⟩, rfl⟩
    have h15t_le_M : 15 * t ≤ M.card := by
      rw [hM_sum]
      calc 15 * t = ∑ _j ∈ (univ : Finset (Fin t)), 15 := by
            rw [Finset.sum_const, Finset.card_univ, Fintype.card_fin, smul_eq_mul, mul_comm]
        _ ≤ ∑ j ∈ (univ : Finset (Fin t)),
              ((univ : Finset (Fin 29)).filter (fun i => P_fn (j, i) ∈ N)).card :=
            Finset.sum_le_sum fun j _ => h_per_block j
    have h15t_le_N : 15 * t ≤ N.card := h15t_le_M.trans hM_le_N
    have ht_pos : (0 : ℝ) < (t : ℝ) := by exact_mod_cast (show 0 < t by omega)
    have h_prod : (60 / 29 : ℝ) ≤ (4 / (29 * (t : ℝ))) * (N.card : ℝ) := by
      have h_cast : (15 : ℝ) * (t : ℝ) ≤ (N.card : ℝ) := by exact_mod_cast h15t_le_N
      have h_eq : (60 / 29 : ℝ) = (4 / (29 * (t : ℝ))) * ((15 : ℝ) * (t : ℝ)) := by
        field_simp [ht_pos.ne']; ring
      rw [h_eq]
      exact mul_le_mul_of_nonneg_left h_cast (by positivity)
    exact ⟨h15t_le_N, h_prod⟩

end
end EpsNets3D

