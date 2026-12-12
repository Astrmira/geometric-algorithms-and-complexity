/-
  开放问题 2b（任意平面点集上 `c`-胖轴平行开椭圆的无条件强 ε-网与结构壁垒）：
  `EpsNetsAnalysis.FatEllipsesUnconditional`

  本模块在零自定义公理（仅依赖标准 `propext`、`Classical.choice`、`Quot.sound`）下完整形式化：
  1. **定量偏斜 `K_{t,2}` Zarankiewicz 到强 ε-网转化定理**
     （`lopsided_zarankiewicz_strong_net_band`、`lopsided_zarankiewicz_strong_net_all_scales`）：
     将 Keller–Smorodinsky (2025/2026) 的严格线性准则推广至任意增长因子 `ψ(m)`，支持不可数几何范围族 `ρ`；
     并给出从单桶 `2`-胖椭圆无条件强网提升至全体 `c`-胖开椭圆的通用二进分桶转移定理
     （`cfat_ellipse_strong_net_of_two_fat`）；
  2. **偏斜 VC 逼近迹单射与关于 `t` 严格线性的关联上界引理**
     （`lopsided_vc_approx_trace_injective`、`lopsided_vc_approx_incidence_bound`）：
     消除 Chan–Har-Peled (2023) 浅切割递推中的 `+ log t` 障碍项，使得大 `t = β ε |P|` 下网规模完全独立于 `|P|`；
  3. **`c`-胖轴平行开矩形的精确三内接开正方形并分解与无条件线性强网归约定理**
     （`two_fat_rect_eq_union_three_squares`、`cfat_rect_strong_net_of_squares`）：
     严格证明每个 `2`-胖开矩形恒等于三个内接开正方形的并集，从而无条件继承开正方形的 `O((1 + log c)/ε)` 强网；
  4. **任意 `(1 + η)`-胖原点刺穿开椭圆对三次多项式下图像超图 `P_3` 的纯代数零损失嵌入定理及结构壁垒推论**
     （`cubic_hypographs_embed_in_almost_circular_ellipses`、
      `almost_circular_ellipses_complete_delaunay`、
      `almost_circular_ellipses_unbounded_chromatic_number`）：
     对任意 `η > 0`，利用 `s₀ = 1/2` 处的有理圆参数化与显式 `4 × 4` 有理泰勒逆矩阵，证明：
     - 任意有限三次多项式严格下图像超图均可零损失嵌入原点刺穿单桶 `(1 + η)`-胖开椭圆族；
     - 任意规模 `m` 的完全图 `K_m` 均可由原点刺穿 `(1 + η)`-胖开椭圆实现为精确 `2` 点交集（故原始 Delaunay 图可为 `K_m`，
       原始浅胞腔复杂度 `Ω(m)`）；
     - 超图二点重染色数 `χ₂(E_{[1, 1+η]}) = ∞`（对任意颜色数 `k ≥ 1`，均存在不可 `k`-染色的有限平面点集，
       严格分离于圆盘与伪圆盘的 `χ₂ ≤ 4`）；
  5. **阶段 2 彻底消除 `log log(1/ε)` 因子的新组合核心与对偶支撑超线性壁垒**
     （`pyrga_ray_dense_dual_support_kt2_bound`、`ds3_ababa_free_dual_support_lower_bound`、
      `thinned_alternation_free_kt2_ds_bound`、`chan_three_shift_quadtree_alignment`、
      `two_fat_ellipse_crossing_square_contains_nearby_disk`、`quadtree_kt2_stopping_at_t_recurrence`）：
     - 广义 Pyrga–Ray `(α, τ)`-稠密对偶支撑双计数到偏斜 `K_{t,2}` Zarankiewicz 界转化定理；
     - 阶 `3` Davenport–Schinzel 序列诱导 `ABABA`-free 超图的严格对偶支撑 `k ≤ 8 |E_sup|` 超线性下界定理；
     - `K_{t,2}`-free 诱导交替禁止 `0-1` 矩阵的列 `t`-稀疏化、行扫描不相交 `t`-间隙去重与阶 `(3s + 2)` DS 序列归约定理；
     - Chan 三平移 `{(0,0), (1/3,1/3), (2/3,2/3)}` 二进四叉树对齐定理、凸 `2`-胖椭圆邻近圆盘包含刺穿引理与叶子阈值 `n ≤ t` 截断递推闭式定理；
  6. **阶段 3 端到端几何/组合闭环形式化与微问题 2b'' 广义对偶支撑/偏斜线性 Zarankiewicz 彻底证伪**
     （`axis_ellipses_boundary_at_most_four_intersections`、`origin_stabbed_ellipses_no_six_polar_alternation`、
      `kp_reverse_lex_reduces_alternation`、`origin_stabbed_ellipses_kt2_ds14_bound`、
      `shallow_cutting_double_exp_tower_kt2_bound`、`block_ds3_ababa_kt42_pyrga_ray_lower_bound`、
      `nivasch_s4_c4_free_abababa_free_no_linear_dual_support`）：
     - 轴平行椭圆边界 Bézout 四交点精确上界定理（纯代数差商消元证明）；
     - 无任何胖度假设的 `z0`-刺穿开椭圆在零三角函数有理球极极角序下无 `6` 点交替（严格 `(AB)³`-free）定理、Keszegh–Pálvölgyi 逆字典序列重排到诱导 `X_{s+1}`-free 归约定理，以及共中心开椭圆 `K_{t,2}`-free 关联的阶 `14` Davenport–Schinzel 端到端闭环上界定理；
     - 无 `t` 浅切割双指数塔 `t₀ = 8, t₁ = 64, t_{i+2} = 2 ^ ⌊√t_{i+1}⌋` 对数比精确消去与线性-`t` 聚合闭式定理；
     - Nivasch 阶 `3` 块 DS 序列诱导 `ABABA`-free 且 `K_{4,2}`-free 矩阵的广义 Pyrga–Ray `(α, τ)`-稠密对偶支撑下界定理，以及 Nivasch `S⁴_k(2^k)` 正则 `C₄`-free（`K_{2,2}`-free）且 `(AB)³`-free 布尔方阵定理（在零外部公理下从头构造并彻底证伪 `s ≥ 3` 相交拓扑下图像的一切线性 Pyrga–Ray 稠密对偶支撑与偏斜线性 `K_{t,2}` Zarankiewicz 路线）；
  7. **阶段 4 二次代数曲线零交叉项弦斜率精确对消、单开象限三交点刚性与球极四维子空间韦达锁死定理**
     （`axis_ellipses_four_intersections_chord_slope_cancel`、
      `axis_ellipses_open_quadrant_at_most_three_intersections`、
      `axis_ellipse_stereographic_quartic_vieta_constraint`）：
     - 两互异轴平行椭圆边界四交点的任意配对割线无分母精确斜率抵消恒等式
       `(q₂.y - q₁.y)(q₄.x - q₃.x) + (q₂.x - q₁.x)(q₄.y - q₃.y) = 0`；
     - 轴平行椭圆在任一单个开象限内边界交点数 `≤ 3` 的严格代数刚性定理；
     - 全圆周球极参数下无旋转项轴平行二次曲线的四维子空间降维 `span{1, u + u³, u², u⁴}` 及四交点实根韦达锁死恒等式
       `r₁ + r₂ + r₃ + r₄ = r₁ r₂ r₃ + r₁ r₂ r₄ + r₁ r₃ r₄ + r₂ r₃ r₄`（精确揭示任意旋转椭圆与轴平行椭圆在实现 `C₄`-free `(AB)³`-free 构型上的代数自由度分离）。
-/
module

public import EpsNetsAnalysis.Ellipses
public import Mathlib.Analysis.Real.Sqrt
public import Mathlib.Data.Fintype.Pigeonhole

@[expose] public section

namespace EpsNets3D
noncomputable section
open Finset Real
open scoped BigOperators Classical

/-! ### 1. 定量偏斜 `K_{t,2}` Zarankiewicz 到强 ε-网转化定理与多桶提升 -/

/-- 有限范围子族 `S` 在点集 `P` 上满足 `K_{t,2}`-free 条件：任意两个不同范围在 `P` 上至多共享 `t - 1` 个样本点。 -/
def IsKt2FreeOn {α ρ : Type} (ranges : ρ → α → Prop) (P : Finset α) (t : ℕ) (S : Finset ρ) : Prop :=
  ∀ A ∈ S, ∀ B ∈ S, A ≠ B → (P.filter (fun x => ranges A x ∧ ranges B x)).card < t

/-- 对称二元关系在列表满足 `Pairwise` 时对任意不同元素成立。 -/
private theorem pairwise_symm_ne {β : Type} {R : β → β → Prop}
    (hsym : ∀ a b, R a b → R b a) :
    ∀ {l : List β}, l.Pairwise R → ∀ a ∈ l, ∀ b ∈ l, a ≠ b → R a b
  | [], _, _, ha, _, _, _ => nomatch ha
  | _ :: _, hp, a, ha, b, hb, hab => by
    obtain ⟨hx, hxs⟩ := List.pairwise_cons.mp hp
    rcases List.mem_cons.mp ha with rfl | ha' <;>
      rcases List.mem_cons.mp hb with rfl | hb'
    · exact False.elim (hab rfl)
    · exact hx b hb'
    · exact hsym b a (hx a ha')
    · exact pairwise_symm_ne hsym hxs a ha' b hb' hab

/-- 在有限迹列表上贪心抽取极大两两交集 `< t` 的子列表。 -/
private noncomputable def greedyKt2Traces {α : Type} (t : ℕ) :
    List (Finset α) → List (Finset α)
  | [] => []
  | e :: rest =>
    let acc := greedyKt2Traces t rest
    if ∀ m ∈ acc, (e ∩ m).card < t then e :: acc else acc

private theorem greedyKt2Traces_spec {α : Type} (t r : ℕ) (htr : t ≤ r)
    (L : List (Finset α)) (hnd : L.Nodup) (hcard : ∀ e ∈ L, r ≤ e.card) :
    let acc := greedyKt2Traces t L
    acc.Nodup ∧
    (∀ m ∈ acc, m ∈ L) ∧
    acc.Pairwise (fun m1 m2 => (m1 ∩ m2).card < t) ∧
    (∀ e ∈ L, ∃ m ∈ acc, t ≤ (e ∩ m).card) := by
  induction L with
  | nil =>
    simp [greedyKt2Traces]
  | cons e rest ih =>
    obtain ⟨he_not, hrest_nd⟩ := List.nodup_cons.mp hnd
    obtain ⟨ih_nd, ih_sub, ih_pw, ih_cov⟩ :=
      ih hrest_nd (fun x hx => hcard x (List.mem_cons_of_mem e hx))
    dsimp only [greedyKt2Traces]
    split_ifs with h_ok
    · refine ⟨List.nodup_cons.mpr ⟨fun hm => he_not (ih_sub e hm), ih_nd⟩, ?_,
        List.pairwise_cons.mpr ⟨h_ok, ih_pw⟩, ?_⟩
      · intro m hm
        rcases List.mem_cons.mp hm with rfl | hm'
        · exact List.mem_cons_self ..
        · exact List.mem_cons_of_mem e (ih_sub m hm')
      · intro x hx
        rcases List.mem_cons.mp hx with rfl | hx'
        · refine ⟨x, List.mem_cons_self .., ?_⟩
          rw [Finset.inter_self]
          exact htr.trans (hcard x (List.mem_cons_self ..))
        · obtain ⟨m, hm, htm⟩ := ih_cov x hx'
          exact ⟨m, List.mem_cons_of_mem e hm, htm⟩
    · refine ⟨ih_nd, fun m hm => List.mem_cons_of_mem e (ih_sub m hm), ih_pw, ?_⟩
      intro x hx
      rcases List.mem_cons.mp hx with rfl | hx'
      · have ⟨m, hm, htm⟩ : ∃ m, ∃ (_ : m ∈ greedyKt2Traces t rest), t ≤ (x ∩ m).card := by
          simpa only [not_forall, not_lt] using h_ok
        exact ⟨m, hm, htm⟩
      · exact ih_cov x hx'

/-- **单频带定量偏斜 `K_{t,2}` Zarankiewicz 到强网转化引理**：
    若任何规模为 `xMax + 1` 的 `K_{t,2}`-free 子族的总关联数受控于 `c1 * |P| + t * (xMax + 1) * ψ(xMax + 1)`，
    且该上界严格小于 `(xMax + 1) * r`，同时每个规模落在 `[r, 2r)` 的子集均容许基数 `≤ g` 的阈值-`t` 局部子网，
    则存在基数 `≤ xMax * g` 的子集 `N ⊆ P`，同时刺穿（可为不可数族 `ρ` 中）一切含点数位于 `[r, 2r)` 的范围。 -/
theorem lopsided_zarankiewicz_strong_net_band {α ρ : Type} (ranges : ρ → α → Prop)
    (P : Finset α) (r t xMax g : ℕ) (c1 : ℝ) (ψ : ℕ → ℝ)
    (htr : t ≤ r)
    (h_zaran : ∀ S : Finset ρ, S.card = xMax + 1 → IsKt2FreeOn ranges P t S →
      (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) ≤
        c1 * (P.card : ℝ) + (t : ℝ) * ((xMax + 1 : ℕ) : ℝ) * ψ (xMax + 1))
    (h_cutoff : c1 * (P.card : ℝ) + (t : ℝ) * ((xMax + 1 : ℕ) : ℝ) * ψ (xMax + 1) <
      ((xMax + 1 : ℕ) : ℝ) * (r : ℝ))
    (h_subnet : ∀ Q : Finset α, Q ⊆ P → r ≤ Q.card → Q.card < 2 * r →
      ∃ NQ : Finset α, NQ ⊆ Q ∧ NQ.card ≤ g ∧
        ∀ A : ρ, t ≤ (Q.filter (ranges A)).card → ∃ z ∈ NQ, ranges A z) :
    ∃ N : Finset α, N ⊆ P ∧ N.card ≤ xMax * g ∧
      ∀ A : ρ, r ≤ (P.filter (ranges A)).card → (P.filter (ranges A)).card < 2 * r →
        ∃ z ∈ N, ranges A z := by
  classical
  -- 在有限幂集 P.powerset 上收集全部由 ρ 实现的 [r, 2r) 频带迹，避免对 ρ 施加任何有限性或可数性限制
  let bandTraces : Finset (Finset α) :=
    P.powerset.filter (fun e => r ≤ e.card ∧ e.card < 2 * r ∧ ∃ A : ρ, P.filter (ranges A) = e)
  let L := bandTraces.toList
  have hL_nd : L.Nodup := bandTraces.nodup_toList
  have hL_card : ∀ e ∈ L, r ≤ e.card := by
    intro e he
    have hm : e ∈ bandTraces := bandTraces.mem_toList.mp he
    exact (Finset.mem_filter.mp hm).2.1
  obtain ⟨acc_nd, acc_subL, acc_pw, acc_cov⟩ := greedyKt2Traces_spec t r htr L hL_nd hL_card
  let acc : List (Finset α) := greedyKt2Traces t L
  let M : Finset (Finset α) := acc.toFinset
  have hM_sub : M ⊆ bandTraces := by
    intro m hm
    exact bandTraces.mem_toList.mp (acc_subL m (List.mem_toFinset.mp hm))
  have hM_pair : ∀ m1 ∈ M, ∀ m2 ∈ M, m1 ≠ m2 → (m1 ∩ m2).card < t := by
    intro m1 hm1 m2 hm2 hne
    exact pairwise_symm_ne (fun a b h => by simpa [Finset.inter_comm] using h) acc_pw
      m1 (List.mem_toFinset.mp hm1) m2 (List.mem_toFinset.mp hm2) hne
  -- 第一步：用偏斜 Zarankiewicz 上界证明极大填充基数 M.card ≤ xMax
  have hM_le : M.card ≤ xMax := by
    by_contra! h_gt
    have h_ge : xMax + 1 ≤ M.card := by omega
    obtain ⟨M0, hM0_sub, hM0_card⟩ := Finset.exists_subset_card_eq h_ge
    let pickRep (m : {e // e ∈ M0}) : ρ :=
      Classical.choose (Finset.mem_filter.mp (hM_sub (hM0_sub m.2))).2.2.2
    have h_rep_spec : ∀ m : {e // e ∈ M0}, P.filter (ranges (pickRep m)) = m.1 := fun m =>
      Classical.choose_spec (Finset.mem_filter.mp (hM_sub (hM0_sub m.2))).2.2.2
    have h_rep_inj : Function.Injective pickRep := by
      intro m1 m2 heq
      apply Subtype.ext
      rw [← h_rep_spec m1, ← h_rep_spec m2, heq]
    let S0 : Finset ρ := M0.attach.image pickRep
    have hS0_card : S0.card = xMax + 1 := by
      rw [Finset.card_image_of_injective _ h_rep_inj, Finset.card_attach, hM0_card]
    have hS0_kt2 : IsKt2FreeOn ranges P t S0 := by
      intro A hA B hB hAB
      obtain ⟨m1, _, rfl⟩ := Finset.mem_image.mp hA
      obtain ⟨m2, _, rfl⟩ := Finset.mem_image.mp hB
      have hm_ne : m1.1 ≠ m2.1 := fun h => hAB (congrArg pickRep (Subtype.ext h))
      have h_inter_eq : P.filter (fun x => ranges (pickRep m1) x ∧ ranges (pickRep m2) x) =
          m1.1 ∩ m2.1 := by
        rw [← h_rep_spec m1, ← h_rep_spec m2]
        ext x
        simp only [Finset.mem_filter, Finset.mem_inter]
        tauto
      rw [h_inter_eq]
      exact hM_pair m1.1 (hM0_sub m1.2) m2.1 (hM0_sub m2.2) hm_ne
    have h_sum_lo : ((xMax + 1 : ℕ) : ℝ) * (r : ℝ) ≤
        ∑ A ∈ S0, ((P.filter (ranges A)).card : ℝ) := by
      have h_each : ∀ A ∈ S0, (r : ℝ) ≤ ((P.filter (ranges A)).card : ℝ) := by
        intro A hA
        obtain ⟨m, _, rfl⟩ := Finset.mem_image.mp hA
        rw [h_rep_spec m]
        exact_mod_cast (Finset.mem_filter.mp (hM_sub (hM0_sub m.2))).2.1
      calc ((xMax + 1 : ℕ) : ℝ) * (r : ℝ)
          = (S0.card : ℝ) * (r : ℝ) := by rw [hS0_card]
        _ = ∑ _A ∈ S0, (r : ℝ) := by rw [Finset.sum_const, nsmul_eq_mul]
        _ ≤ ∑ A ∈ S0, ((P.filter (ranges A)).card : ℝ) := Finset.sum_le_sum h_each
    have h_sum_hi := h_zaran S0 hS0_card hS0_kt2
    linarith
  -- 第二步：在每个极大填充代表迹 m ∈ M 上取局部子网并求并集
  let localNet (m : Finset α) : Finset α :=
    if hm : m ∈ M then
      have hmb := Finset.mem_filter.mp (hM_sub hm)
      have hm_sub : m ⊆ P := Finset.mem_powerset.mp hmb.1
      Classical.choose (h_subnet m hm_sub hmb.2.1 hmb.2.2.1)
    else ∅
  have h_loc_spec : ∀ m (hm : m ∈ M),
      localNet m ⊆ m ∧ (localNet m).card ≤ g ∧
      (∀ A : ρ, t ≤ (m.filter (ranges A)).card → ∃ z ∈ localNet m, ranges A z) := by
    intro m hm
    have hmb := Finset.mem_filter.mp (hM_sub hm)
    have hm_sub : m ⊆ P := Finset.mem_powerset.mp hmb.1
    have hspec := Classical.choose_spec (h_subnet m hm_sub hmb.2.1 hmb.2.2.1)
    simpa [localNet, hm] using hspec
  let N : Finset α := M.biUnion localNet
  refine ⟨N, ?_, ?_, ?_⟩
  · intro z hz
    obtain ⟨m, hm, hzm⟩ := Finset.mem_biUnion.mp hz
    have hm_sub : m ⊆ P := Finset.mem_powerset.mp (Finset.mem_filter.mp (hM_sub hm)).1
    exact hm_sub ((h_loc_spec m hm).1 hzm)
  · calc N.card
        ≤ ∑ m ∈ M, (localNet m).card := Finset.card_biUnion_le
      _ ≤ ∑ _m ∈ M, g := Finset.sum_le_sum (fun m hm => (h_loc_spec m hm).2.1)
      _ = M.card * g := by rw [Finset.sum_const, smul_eq_mul]
      _ ≤ xMax * g := Nat.mul_le_mul_right g hM_le
  · intro A hA_lo hA_hi
    let e := P.filter (ranges A)
    have he_mem : e ∈ bandTraces := Finset.mem_filter.mpr
      ⟨Finset.mem_powerset.mpr (Finset.filter_subset _ P), hA_lo, hA_hi, ⟨A, rfl⟩⟩
    obtain ⟨m, hm_acc, htm⟩ := acc_cov e (bandTraces.mem_toList.mpr he_mem)
    have hm_M : m ∈ M := List.mem_toFinset.mpr hm_acc
    have hm_sub : m ⊆ P := Finset.mem_powerset.mp (Finset.mem_filter.mp (hM_sub hm_M)).1
    have h_eq_filt : e ∩ m = m.filter (ranges A) := by
      ext x
      simp only [e, Finset.mem_inter, Finset.mem_filter]
      exact ⟨fun ⟨⟨_, hAx⟩, hxm⟩ => ⟨hxm, hAx⟩, fun ⟨hxm, hAx⟩ => ⟨⟨hm_sub hxm, hAx⟩, hxm⟩⟩
    rw [h_eq_filt] at htm
    obtain ⟨z, hzm, hAz⟩ := (h_loc_spec m hm_M).2.2 A htm
    exact ⟨z, Finset.mem_biUnion.mpr ⟨m, hm_M, hzm⟩, hAz⟩

/-- 正整数区间覆盖辅助引理：若 `r0 > 0` 且 `r0 ≤ k < 2^J * r0`，则存在 `j < J` 使 `2^j * r0 ≤ k < 2^(j+1) * r0`。 -/
private theorem exists_dyadic_band {r0 k : ℕ} (hr0 : 0 < r0) :
    ∀ J : ℕ, r0 ≤ k → k < 2 ^ J * r0 → ∃ j < J, 2 ^ j * r0 ≤ k ∧ k < 2 ^ (j + 1) * r0
  | 0, hlo, hhi => by simp at hhi; omega
  | J + 1, hlo, hhi => by
    by_cases h_low : k < 2 ^ J * r0
    · obtain ⟨j, hj, h1, h2⟩ := exists_dyadic_band hr0 J hlo h_low
      exact ⟨j, Nat.lt_succ_of_lt hj, h1, h2⟩
    · exact ⟨J, Nat.lt_succ_self J, le_of_not_gt h_low, hhi⟩

/-- **全尺度多频带偏斜 `K_{t,2}` Zarankiewicz 强 ε-网综合定理**：
    将二进频带 `[2^j ⌈ε|P|⌉, 2^(j+1) ⌈ε|P|⌉)` (`j < J`) 的单频带强网拼接，得到覆盖全部 `ε`-重范围的真强 ε-网。 -/
theorem lopsided_zarankiewicz_strong_net_all_scales {α ρ : Type} (ranges : ρ → α → Prop)
    (P : Finset α) (hne : P.Nonempty) (ε : ℝ) (hε : 0 < ε)
    (J : ℕ) (hJ : P.card < 2 ^ J * Nat.ceil (ε * (P.card : ℝ)))
    (t xMax g : ℕ → ℕ) (c1 : ℝ) (ψ : ℕ → ℝ)
    (htr : ∀ j < J, t j ≤ 2 ^ j * Nat.ceil (ε * (P.card : ℝ)))
    (h_zaran : ∀ j < J, ∀ S : Finset ρ, S.card = xMax j + 1 → IsKt2FreeOn ranges P (t j) S →
      (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) ≤
        c1 * (P.card : ℝ) + (t j : ℝ) * ((xMax j + 1 : ℕ) : ℝ) * ψ (xMax j + 1))
    (h_cutoff : ∀ j < J,
      c1 * (P.card : ℝ) + (t j : ℝ) * ((xMax j + 1 : ℕ) : ℝ) * ψ (xMax j + 1) <
        ((xMax j + 1 : ℕ) : ℝ) * ((2 ^ j * Nat.ceil (ε * (P.card : ℝ)) : ℕ) : ℝ))
    (h_subnet : ∀ j < J, ∀ Q : Finset α, Q ⊆ P →
      2 ^ j * Nat.ceil (ε * (P.card : ℝ)) ≤ Q.card →
      Q.card < 2 * (2 ^ j * Nat.ceil (ε * (P.card : ℝ))) →
      ∃ NQ : Finset α, NQ ⊆ Q ∧ NQ.card ≤ g j ∧
        ∀ A : ρ, t j ≤ (Q.filter (ranges A)).card → ∃ z ∈ NQ, ranges A z) :
    ∃ N : Finset α, StrongNetAtLeast ranges ε P N ∧
      N.card ≤ ∑ j ∈ Finset.range J, xMax j * g j := by
  classical
  let r0 := Nat.ceil (ε * (P.card : ℝ))
  have hr0 : 0 < r0 := Nat.ceil_pos.mpr (mul_pos hε (by exact_mod_cast Finset.card_pos.mpr hne))
  let bandNet (j : ℕ) : Finset α :=
    if hj : j < J then
      Classical.choose (lopsided_zarankiewicz_strong_net_band ranges P
        (2 ^ j * r0) (t j) (xMax j) (g j) c1 ψ
        (htr j hj) (h_zaran j hj) (h_cutoff j hj) (h_subnet j hj))
    else ∅
  have h_band_spec : ∀ j (hj : j < J),
      bandNet j ⊆ P ∧ (bandNet j).card ≤ xMax j * g j ∧
      (∀ A : ρ, 2 ^ j * r0 ≤ (P.filter (ranges A)).card →
        (P.filter (ranges A)).card < 2 * (2 ^ j * r0) → ∃ z ∈ bandNet j, ranges A z) := by
    intro j hj
    have hs := Classical.choose_spec (lopsided_zarankiewicz_strong_net_band ranges P
      (2 ^ j * r0) (t j) (xMax j) (g j) c1 ψ
      (htr j hj) (h_zaran j hj) (h_cutoff j hj) (h_subnet j hj))
    simpa [bandNet, hj] using hs
  let N := (Finset.range J).biUnion bandNet
  refine ⟨N, ⟨?_, ?_⟩, ?_⟩
  · intro z hz
    obtain ⟨j, hj, hzj⟩ := Finset.mem_biUnion.mp hz
    exact (h_band_spec j (Finset.mem_range.mp hj)).1 hzj
  · intro A hA
    have hr0_le : r0 ≤ (P.filter (ranges A)).card := Nat.ceil_le.mpr hA
    have h_lt_top : (P.filter (ranges A)).card < 2 ^ J * r0 :=
      lt_of_le_of_lt (Finset.card_filter_le P _) hJ
    obtain ⟨j, hjJ, h_lo, h_hi⟩ := exists_dyadic_band hr0 J hr0_le h_lt_top
    have h_hi' : (P.filter (ranges A)).card < 2 * (2 ^ j * r0) := by
      have : 2 ^ (j + 1) * r0 = 2 * (2 ^ j * r0) := by ring
      omega
    obtain ⟨z, hzj, hAz⟩ := (h_band_spec j hjJ).2.2 A h_lo h_hi'
    exact ⟨z, Finset.mem_biUnion.mpr ⟨j, Finset.mem_range.mpr hjJ, hzj⟩, hAz⟩
  · calc N.card
        ≤ ∑ j ∈ Finset.range J, (bandNet j).card := Finset.card_biUnion_le
      _ ≤ ∑ j ∈ Finset.range J, xMax j * g j :=
          Finset.sum_le_sum (fun j hj => (h_band_spec j (Finset.mem_range.mp hj)).2.1)

/-- **无条件单桶 `2`-胖到 `c`-胖开椭圆强 ε-网多桶提升定理**：
    若对每个与 `P` 等基数的平面有限点集 `P'`，单桶 `2`-胖开椭圆均存在基数 `≤ B` 的强 ε-网，
    则对任意 `c ≥ 1` 与满足 `c² ≤ 2^M` 的桶数 `M ≥ 1`，点集 `P` 上全体 `c`-胖开椭圆无条件存在基数 `≤ M * B` 的强 ε-网。 -/
theorem cfat_ellipse_strong_net_of_two_fat (P : Finset (ℝ × ℝ))
    (ε : ℝ) (c : ℝ) (hc : 1 ≤ c) (M : ℕ) (hM : 0 < M) (hcM : c * c ≤ pow2F M)
    (B : ℕ)
    (h_two_fat : ∀ P' : Finset (ℝ × ℝ), P'.card = P.card →
      ∃ N' : Finset (ℝ × ℝ),
        StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ // E.isTwoFat}) p => E.val.contains p) ε P' N' ∧
        N'.card ≤ B) :
    ∃ N : Finset (ℝ × ℝ),
      StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ // E.isFat c}) p => E.val.contains p) ε P N ∧
      N.card ≤ M * B := by
  classical
  have hc0 : 0 < c := by linarith
  let scaleFactor (m : ℕ) : ℝ := pow2F m / c
  have hs_pos : ∀ m, 0 < scaleFactor m := fun m => div_pos (pow2F_pos m) hc0
  let up (m : ℕ) (p : ℝ × ℝ) : ℝ × ℝ := (p.1, scaleFactor m * p.2)
  let down (m : ℕ) (q : ℝ × ℝ) : ℝ × ℝ := (q.1, q.2 / scaleFactor m)
  have h_up_inj : ∀ m, Function.Injective (up m) := by
    intro m ⟨x1, y1⟩ ⟨x2, y2⟩ h
    have hne := (hs_pos m).ne'
    simpa [up, hne] using h
  have h_card_im : ∀ m, (P.image (up m)).card = P.card := fun m =>
    Finset.card_image_of_injective P (h_up_inj m)
  let bucketNet (m : ℕ) : Finset (ℝ × ℝ) :=
    (Classical.choose (h_two_fat (P.image (up m)) (h_card_im m))).image (down m)
  have h_bnet_spec : ∀ m,
      bucketNet m ⊆ P ∧ (bucketNet m).card ≤ B ∧
      (∀ E : SemiAxisEllipse2 ℝ, scaleFactor m * E.b ≤ E.a → E.a ≤ (2 * scaleFactor m) * E.b →
        ε * (P.card : ℝ) ≤ ((P.filter E.contains).card : ℝ) → ∃ z ∈ bucketNet m, E.contains z) := by
    intro m
    obtain ⟨⟨hN_sub, hN_hit⟩, hN_card⟩ :=
      Classical.choose_spec (h_two_fat (P.image (up m)) (h_card_im m))
    let Nm := Classical.choose (h_two_fat (P.image (up m)) (h_card_im m))
    refine ⟨?_, ?_, ?_⟩
    · intro z hz
      obtain ⟨q, hq, rfl⟩ := Finset.mem_image.mp hz
      obtain ⟨p, hp, rfl⟩ := Finset.mem_image.mp (hN_sub hq)
      have h_inv : down m (up m p) = p :=
        Prod.ext rfl (mul_div_cancel_left₀ p.2 (hs_pos m).ne')
      rwa [h_inv]
    · exact le_trans Finset.card_image_le hN_card
    · intro E hlo hhi h_heavy
      obtain ⟨h2, h_up_iff, h_down_iff⟩ :=
        scaleEllY_isTwoFat_and_iff (scaleFactor m) (hs_pos m) E hlo hhi
      let Es := scaleEllY (scaleFactor m) (hs_pos m) E
      have h_filt_eq : (P.image (up m)).filter Es.contains = (P.filter E.contains).image (up m) := by
        ext q
        simp only [Finset.mem_filter, Finset.mem_image]
        constructor
        · rintro ⟨⟨p, hp, rfl⟩, hEs⟩
          exact ⟨p, ⟨hp, (h_up_iff p).mp hEs⟩, rfl⟩
        · rintro ⟨p, ⟨hp, hEp⟩, rfl⟩
          exact ⟨⟨p, hp, rfl⟩, (h_up_iff p).mpr hEp⟩
      have h_cnt_eq : ((P.image (up m)).filter Es.contains).card = (P.filter E.contains).card := by
        rw [h_filt_eq, Finset.card_image_of_injective _ (h_up_inj m)]
      have hEs_heavy : ε * ((P.image (up m)).card : ℝ) ≤
          (((P.image (up m)).filter Es.contains).card : ℝ) := by
        rwa [h_card_im m, h_cnt_eq]
      obtain ⟨q, hq, hEsq⟩ := hN_hit ⟨Es, h2⟩ hEs_heavy
      exact ⟨down m q, Finset.mem_image.mpr ⟨q, hq, rfl⟩, (h_down_iff q).mp hEsq⟩
  let N := (Finset.range M).biUnion bucketNet
  refine ⟨N, ⟨?_, ?_⟩, ?_⟩
  · intro z hz
    obtain ⟨m, _, hzm⟩ := Finset.mem_biUnion.mp hz
    exact (h_bnet_spec m).1 hzm
  · rintro ⟨E, hE_fat⟩ hE_heavy
    obtain ⟨m, hm_lt, hlo, hhi⟩ := dyadic_buckets_cover_cfat c E.a E.b hc0 E.a_pos E.b_pos M hM
      hE_fat.2 (by
        calc c * E.a ≤ c * (c * E.b) := mul_le_mul_of_nonneg_left hE_fat.1 hc0.le
          _ = (c * c) * E.b := by ring
          _ ≤ pow2F M * E.b := mul_le_mul_of_nonneg_right hcM E.b_pos.le)
    obtain ⟨z, hzm, hEz⟩ := (h_bnet_spec m).2.2 E hlo hhi hE_heavy
    exact ⟨z, Finset.mem_biUnion.mpr ⟨m, Finset.mem_range.mpr hm_lt, hzm⟩, hEz⟩
  · calc N.card
        ≤ ∑ m ∈ Finset.range M, (bucketNet m).card := Finset.card_biUnion_le
      _ ≤ ∑ _m ∈ Finset.range M, B := Finset.sum_le_sum (fun m _ => (h_bnet_spec m).2.1)
      _ = M * B := by rw [Finset.sum_const, Finset.card_range, smul_eq_mul]

/-! ### 2. 偏斜 VC 逼近迹单射引理与关于 `t` 严格线性的关联上界 -/

/-- **偏斜 VC 逼近迹单射引理**：
    若 `(Q, B_fam)` 是 `K_{t,2}`-free 的，且非空子样本 `A` 对 `B_fam` 及两两交集同时构成误差 `≤ t / (4|Q|)` 的逼近，
    则所有在 `Q` 中含点数 `≥ 2t` 的重范围在 `A` 上的迹映射 `B ↦ A.filter (ranges B)` 严格单射！ -/
theorem lopsided_vc_approx_trace_injective {α ρ : Type} (ranges : ρ → α → Prop)
    (Q A : Finset α) (hQ : 0 < Q.card) (hA : 0 < A.card)
    (B_fam : Finset ρ) (t : ℕ) (ht : 1 ≤ t)
    (h_kt2 : IsKt2FreeOn ranges Q t B_fam)
    (h_app1 : ∀ B ∈ B_fam,
      |((A.filter (ranges B)).card : ℝ) / (A.card : ℝ) -
       ((Q.filter (ranges B)).card : ℝ) / (Q.card : ℝ)| ≤ (t : ℝ) / (4 * (Q.card : ℝ)))
    (h_app2 : ∀ B1 ∈ B_fam, ∀ B2 ∈ B_fam,
      |((A.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) / (A.card : ℝ) -
       ((Q.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) / (Q.card : ℝ)| ≤
       (t : ℝ) / (4 * (Q.card : ℝ))) :
    ∀ B1 ∈ B_fam, 2 * t ≤ (Q.filter (ranges B1)).card →
    ∀ B2 ∈ B_fam, 2 * t ≤ (Q.filter (ranges B2)).card →
    A.filter (ranges B1) = A.filter (ranges B2) → B1 = B2 := by
  intro B1 hB1 h1_heavy B2 hB2 _ h_eq
  by_contra hne
  have hQ_pos : (0 : ℝ) < (Q.card : ℝ) := by exact_mod_cast hQ
  have hA_pos : (0 : ℝ) < (A.card : ℝ) := by exact_mod_cast hA
  have ht_pos : (1 : ℝ) ≤ (t : ℝ) := by exact_mod_cast ht
  -- 下界：由 |Q ∩ B1| ≥ 2t 及单范围逼近推出 |A ∩ B1| / |A| ≥ 7t / (4|Q|)
  have h_cQ1 : 2 * (t : ℝ) ≤ ((Q.filter (ranges B1)).card : ℝ) := by exact_mod_cast h1_heavy
  have h_lo_raw := (abs_le.mp (h_app1 B1 hB1)).1
  have h_lo_div : (2 * (t : ℝ)) / (Q.card : ℝ) ≤ ((Q.filter (ranges B1)).card : ℝ) / (Q.card : ℝ) :=
    div_le_div_of_nonneg_right h_cQ1 hQ_pos.le
  have h_lo : (7 * (t : ℝ)) / (4 * (Q.card : ℝ)) ≤
      ((A.filter (ranges B1)).card : ℝ) / (A.card : ℝ) := by
    have h_alg : (2 * (t : ℝ)) / (Q.card : ℝ) - (t : ℝ) / (4 * (Q.card : ℝ)) =
        (7 * (t : ℝ)) / (4 * (Q.card : ℝ)) := by
      field_simp [hQ_pos.ne']
      ring
    linarith
  -- 上界：由 A ∩ B1 = A ∩ B2 知 A ∩ (B1 ∧ B2) = A ∩ B1，而 |Q ∩ B1 ∩ B2| < t，故 < 5t / (4|Q|)
  have h_inter_A : A.filter (fun x => ranges B1 x ∧ ranges B2 x) = A.filter (ranges B1) := by
    ext x
    simp only [Finset.mem_filter]
    constructor
    · rintro ⟨hx, h1, _⟩; exact ⟨hx, h1⟩
    · rintro ⟨hx, h1⟩
      have hx2 : x ∈ A.filter (ranges B2) := h_eq ▸ Finset.mem_filter.mpr ⟨hx, h1⟩
      exact ⟨hx, h1, (Finset.mem_filter.mp hx2).2⟩
  have h_cQ12_lt : ((Q.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) < (t : ℝ) := by
    exact_mod_cast h_kt2 B1 hB1 B2 hB2 hne
  have h_hi_raw := (abs_le.mp (h_app2 B1 hB1 B2 hB2)).2
  rw [h_inter_A] at h_hi_raw
  have h_hi_div :
      ((Q.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) / (Q.card : ℝ) <
      (t : ℝ) / (Q.card : ℝ) :=
    div_lt_div_of_pos_right h_cQ12_lt hQ_pos
  have h_hi : ((A.filter (ranges B1)).card : ℝ) / (A.card : ℝ) <
      (5 * (t : ℝ)) / (4 * (Q.card : ℝ)) := by
    have h_alg : (t : ℝ) / (Q.card : ℝ) + (t : ℝ) / (4 * (Q.card : ℝ)) =
        (5 * (t : ℝ)) / (4 * (Q.card : ℝ)) := by
      field_simp [hQ_pos.ne']
      ring
    linarith
  have h_lt_frac : (7 * (t : ℝ)) / (4 * (Q.card : ℝ)) < (5 * (t : ℝ)) / (4 * (Q.card : ℝ)) :=
    lt_of_le_of_lt h_lo h_hi
  have h4Q : (0 : ℝ) < 4 * (Q.card : ℝ) := by positivity
  have h_mul := mul_lt_mul_of_pos_right h_lt_frac h4Q
  rw [div_mul_cancel₀ _ h4Q.ne', div_mul_cancel₀ _ h4Q.ne'] at h_mul
  linarith

/-- **偏斜 VC 逼近线性于 `t` 的总关联上界引理**（消除 `+ log t` 的组合核心）：
    在 `lopsided_vc_approx_trace_injective` 的条件下，`Q` 与 `B_fam` 的总关联数满足
      `∑ B ∈ B_fam, |Q ∩ B| ≤ (2t - 1)|B_fam| + |Q| * |{A ∩ B : B ∈ B_fam}|`。 -/
theorem lopsided_vc_approx_incidence_bound {α ρ : Type} (ranges : ρ → α → Prop)
    (Q A : Finset α) (hQ : 0 < Q.card) (hA : 0 < A.card)
    (B_fam : Finset ρ) (t : ℕ) (ht : 1 ≤ t)
    (h_kt2 : IsKt2FreeOn ranges Q t B_fam)
    (h_app1 : ∀ B ∈ B_fam,
      |((A.filter (ranges B)).card : ℝ) / (A.card : ℝ) -
       ((Q.filter (ranges B)).card : ℝ) / (Q.card : ℝ)| ≤ (t : ℝ) / (4 * (Q.card : ℝ)))
    (h_app2 : ∀ B1 ∈ B_fam, ∀ B2 ∈ B_fam,
      |((A.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) / (A.card : ℝ) -
       ((Q.filter (fun x => ranges B1 x ∧ ranges B2 x)).card : ℝ) / (Q.card : ℝ)| ≤
       (t : ℝ) / (4 * (Q.card : ℝ))) :
    (∑ B ∈ B_fam, (Q.filter (ranges B)).card) ≤
      (2 * t - 1) * B_fam.card + Q.card * (B_fam.image (fun B => A.filter (ranges B))).card := by
  classical
  let B_heavy := B_fam.filter (fun B => 2 * t ≤ (Q.filter (ranges B)).card)
  let B_light := B_fam.filter (fun B => ¬ (2 * t ≤ (Q.filter (ranges B)).card))
  have h_split : (∑ B ∈ B_fam, (Q.filter (ranges B)).card) =
      (∑ B ∈ B_light, (Q.filter (ranges B)).card) + (∑ B ∈ B_heavy, (Q.filter (ranges B)).card) := by
    rw [add_comm]
    exact (Finset.sum_filter_add_sum_filter_not B_fam
      (fun B => 2 * t ≤ (Q.filter (ranges B)).card) (fun B => (Q.filter (ranges B)).card)).symm
  have h_light_sum : (∑ B ∈ B_light, (Q.filter (ranges B)).card) ≤ (2 * t - 1) * B_fam.card := by
    calc (∑ B ∈ B_light, (Q.filter (ranges B)).card)
        ≤ ∑ _B ∈ B_light, (2 * t - 1) := by
          apply Finset.sum_le_sum
          intro B hB
          have hnot := (Finset.mem_filter.mp hB).2
          omega
      _ = B_light.card * (2 * t - 1) := by rw [Finset.sum_const, smul_eq_mul]
      _ ≤ B_fam.card * (2 * t - 1) := Nat.mul_le_mul_right _ (Finset.card_filter_le _ _)
      _ = (2 * t - 1) * B_fam.card := Nat.mul_comm _ _
  have h_inj : Set.InjOn (fun B => A.filter (ranges B)) (B_heavy : Set ρ) := by
    intro B1 hB1 B2 hB2 heq
    have h1 := Finset.mem_filter.mp hB1
    have h2 := Finset.mem_filter.mp hB2
    exact lopsided_vc_approx_trace_injective ranges Q A hQ hA B_fam t ht h_kt2 h_app1 h_app2
      B1 h1.1 h1.2 B2 h2.1 h2.2 heq
  have h_heavy_card : B_heavy.card ≤ (B_fam.image (fun B => A.filter (ranges B))).card := by
    rw [← Finset.card_image_of_injOn h_inj]
    exact Finset.card_le_card (Finset.image_subset_image (Finset.filter_subset _ B_fam))
  have h_heavy_sum : (∑ B ∈ B_heavy, (Q.filter (ranges B)).card) ≤
      Q.card * (B_fam.image (fun B => A.filter (ranges B))).card := by
    calc (∑ B ∈ B_heavy, (Q.filter (ranges B)).card)
        ≤ ∑ _B ∈ B_heavy, Q.card :=
          Finset.sum_le_sum (fun B _ => Finset.card_filter_le Q _)
      _ = B_heavy.card * Q.card := by rw [Finset.sum_const, smul_eq_mul]
      _ ≤ (B_fam.image (fun B => A.filter (ranges B))).card * Q.card :=
          Nat.mul_le_mul_right _ h_heavy_card
      _ = Q.card * (B_fam.image (fun B => A.filter (ranges B))).card := Nat.mul_comm _ _
  omega

/-! ### 3. `c`-胖轴平行开矩形的精确三正方形并分解与无条件线性强网归约 -/

/-- 以中心 `(cx, cy)` 与正半边长 `(a, b)` 表示的平面轴平行开矩形。 -/
structure SemiAxisRect2 where
  cx : ℝ
  cy : ℝ
  a  : ℝ
  b  : ℝ
  a_pos : 0 < a
  b_pos : 0 < b

/-- 点 `p` 严格位于开矩形内部：`|p.1 - cx| < a ∧ |p.2 - cy| < b`。 -/
def SemiAxisRect2.contains (R : SemiAxisRect2) (p : ℝ × ℝ) : Prop :=
  |p.1 - R.cx| < R.a ∧ |p.2 - R.cy| < R.b

/-- 轴平行开正方形判据：`a = b`。 -/
def SemiAxisRect2.isSquare (R : SemiAxisRect2) : Prop :=
  R.a = R.b

/-- `c`-胖轴平行开矩形判据：`a ≤ c * b ∧ b ≤ c * a`。 -/
def SemiAxisRect2.isFat (c : ℝ) (R : SemiAxisRect2) : Prop :=
  R.a ≤ c * R.b ∧ R.b ≤ c * R.a

/-- `2`-胖轴平行开矩形判据。 -/
def SemiAxisRect2.isTwoFat (R : SemiAxisRect2) : Prop :=
  R.isFat 2

/-- 一维 `2`-胖开区间精确三等长子开区间覆盖恒等式。 -/
private theorem interval_two_fat_three_cover (cx x a b : ℝ)
    (_hb : 0 < b) (h_lo : b ≤ a) (h_hi : a ≤ 2 * b) :
    (|x - cx| < a) ↔
      (|x - (cx - a + b)| < b ∨ |x - cx| < b ∨ |x - (cx + a - b)| < b) := by
  constructor
  · intro hx
    obtain ⟨hx1, hx2⟩ := abs_lt.mp hx
    by_cases h1 : x - cx < -a + 2 * b
    · exact Or.inl (abs_lt.mpr ⟨by linarith, by linarith⟩)
    · by_cases h2 : x - cx < b
      · exact Or.inr (Or.inl (abs_lt.mpr ⟨by linarith, by linarith⟩))
      · exact Or.inr (Or.inr (abs_lt.mpr ⟨by linarith, by linarith⟩))
  · rintro (hL | hM | hR)
    · obtain ⟨h1, h2⟩ := abs_lt.mp hL; exact abs_lt.mpr ⟨by linarith, by linarith⟩
    · obtain ⟨h1, h2⟩ := abs_lt.mp hM; exact abs_lt.mpr ⟨by linarith, by linarith⟩
    · obtain ⟨h1, h2⟩ := abs_lt.mp hR; exact abs_lt.mpr ⟨by linarith, by linarith⟩

/-- **定理 B1（`2`-胖轴平行开矩形精确三内接开正方形并分解）**：
    不同于受双切刚性阻碍的 `2`-胖开椭圆，平面上每一个 `2`-胖轴平行开矩形都恒等于三个内接开正方形的精确并集！ -/
theorem two_fat_rect_eq_union_three_squares (R : SemiAxisRect2) (h2 : R.isTwoFat) :
    ∃ S1 S2 S3 : SemiAxisRect2,
      S1.isSquare ∧ S2.isSquare ∧ S3.isSquare ∧
      (∀ p : ℝ × ℝ, R.contains p ↔ S1.contains p ∨ S2.contains p ∨ S3.contains p) := by
  obtain ⟨h_ab, h_ba⟩ := h2
  by_cases h_horiz : R.b ≤ R.a
  · let S1 : SemiAxisRect2 := ⟨R.cx - R.a + R.b, R.cy, R.b, R.b, R.b_pos, R.b_pos⟩
    let S2 : SemiAxisRect2 := ⟨R.cx, R.cy, R.b, R.b, R.b_pos, R.b_pos⟩
    let S3 : SemiAxisRect2 := ⟨R.cx + R.a - R.b, R.cy, R.b, R.b, R.b_pos, R.b_pos⟩
    refine ⟨S1, S2, S3, rfl, rfl, rfl, fun p => ?_⟩
    unfold SemiAxisRect2.contains
    dsimp only [S1, S2, S3]
    rw [interval_two_fat_three_cover R.cx p.1 R.a R.b R.b_pos h_horiz h_ab]
    tauto
  · have h_vert : R.a ≤ R.b := le_of_not_ge h_horiz
    let S1 : SemiAxisRect2 := ⟨R.cx, R.cy - R.b + R.a, R.a, R.a, R.a_pos, R.a_pos⟩
    let S2 : SemiAxisRect2 := ⟨R.cx, R.cy, R.a, R.a, R.a_pos, R.a_pos⟩
    let S3 : SemiAxisRect2 := ⟨R.cx, R.cy + R.b - R.a, R.a, R.a, R.a_pos, R.a_pos⟩
    refine ⟨S1, S2, S3, rfl, rfl, rfl, fun p => ?_⟩
    unfold SemiAxisRect2.contains
    dsimp only [S1, S2, S3]
    rw [interval_two_fat_three_cover R.cy p.2 R.b R.a R.a_pos h_vert h_ba]
    tauto

/-- **定理 B2（`c`-胖轴平行开矩形无条件线性强 ε-网归约定理）**：
    借助精确三正方形分解与 `M` 个二进纵向重标度桶（`c² ≤ 2^M`），任何对开正方形在阈值 `ε / 3` 下容量 `≤ B` 的强网界
    直接给出任意平面有限点集 `P` 上全体 `c`-胖开矩形基数 `≤ M * B` 的无条件强 ε-网！ -/
theorem cfat_rect_strong_net_of_squares (P : Finset (ℝ × ℝ))
    (ε : ℝ) (c : ℝ) (hc : 1 ≤ c) (M : ℕ) (hM : 0 < M) (hcM : c * c ≤ pow2F M)
    (B : ℕ)
    (h_sq : ∀ P' : Finset (ℝ × ℝ), P'.card = P.card →
      ∃ N' : Finset (ℝ × ℝ),
        StrongNetAtLeast (fun (S : {S : SemiAxisRect2 // S.isSquare}) p => S.val.contains p) (ε / 3) P' N' ∧
        N'.card ≤ B) :
    ∃ N : Finset (ℝ × ℝ),
      StrongNetAtLeast (fun (R : {R : SemiAxisRect2 // R.isFat c}) p => R.val.contains p) ε P N ∧
      N.card ≤ M * B := by
  classical
  have hc0 : 0 < c := by linarith
  let sf (m : ℕ) : ℝ := pow2F m / c
  have hsf : ∀ m, 0 < sf m := fun m => div_pos (pow2F_pos m) hc0
  let up (m : ℕ) (p : ℝ × ℝ) : ℝ × ℝ := (p.1, sf m * p.2)
  let down (m : ℕ) (q : ℝ × ℝ) : ℝ × ℝ := (q.1, q.2 / sf m)
  have h_up_inj : ∀ m, Function.Injective (up m) := by
    intro m ⟨x1, y1⟩ ⟨x2, y2⟩ h
    simpa [up, (hsf m).ne'] using h
  have h_card_im : ∀ m, (P.image (up m)).card = P.card := fun m =>
    Finset.card_image_of_injective P (h_up_inj m)
  let bucketNet (m : ℕ) : Finset (ℝ × ℝ) :=
    (Classical.choose (h_sq (P.image (up m)) (h_card_im m))).image (down m)
  have h_bnet_spec : ∀ m,
      bucketNet m ⊆ P ∧ (bucketNet m).card ≤ B ∧
      (∀ R : SemiAxisRect2, sf m * R.b ≤ R.a → R.a ≤ (2 * sf m) * R.b →
        ε * (P.card : ℝ) ≤ ((P.filter R.contains).card : ℝ) → ∃ z ∈ bucketNet m, R.contains z) := by
    intro m
    obtain ⟨⟨hN_sub, hN_hit⟩, hN_card⟩ :=
      Classical.choose_spec (h_sq (P.image (up m)) (h_card_im m))
    refine ⟨?_, le_trans Finset.card_image_le hN_card, ?_⟩
    · intro z hz
      obtain ⟨q, hq, rfl⟩ := Finset.mem_image.mp hz
      obtain ⟨p, hp, rfl⟩ := Finset.mem_image.mp (hN_sub hq)
      have h_inv : down m (up m p) = p := Prod.ext rfl (mul_div_cancel_left₀ p.2 (hsf m).ne')
      rwa [h_inv]
    · intro R hlo hhi h_heavy
      let Pm := P.image (up m)
      let Rs : SemiAxisRect2 :=
        ⟨R.cx, sf m * R.cy, R.a, sf m * R.b, R.a_pos, mul_pos (hsf m) R.b_pos⟩
      have hRs_2fat : Rs.isTwoFat := by
        refine ⟨?_, ?_⟩ <;> dsimp [Rs] <;> linarith [R.a_pos]
      have h_up_iff : ∀ p : ℝ × ℝ, Rs.contains (up m p) ↔ R.contains p := by
        intro p
        unfold SemiAxisRect2.contains
        dsimp only [Rs, up]
        have hy : |sf m * p.2 - sf m * R.cy| = sf m * |p.2 - R.cy| := by
          rw [← mul_sub, abs_mul, abs_of_pos (hsf m)]
        rw [hy]
        exact ⟨fun ⟨hx, hy'⟩ => ⟨hx, lt_of_mul_lt_mul_left hy' (hsf m).le⟩,
               fun ⟨hx, hy'⟩ => ⟨hx, mul_lt_mul_of_pos_left hy' (hsf m)⟩⟩
      have h_down_iff : ∀ q : ℝ × ℝ, Rs.contains q ↔ R.contains (down m q) := by
        intro q
        have hinv : up m (down m q) = q := Prod.ext rfl (mul_div_cancel₀ q.2 (hsf m).ne')
        simpa [hinv] using h_up_iff (down m q)
      have h_filt_eq : Pm.filter Rs.contains = (P.filter R.contains).image (up m) := by
        ext q
        simp only [Pm, Finset.mem_filter, Finset.mem_image]
        constructor
        · rintro ⟨⟨p, hp, rfl⟩, hRs⟩; exact ⟨p, ⟨hp, (h_up_iff p).mp hRs⟩, rfl⟩
        · rintro ⟨p, ⟨hp, hRp⟩, rfl⟩; exact ⟨⟨p, hp, rfl⟩, (h_up_iff p).mpr hRp⟩
      have hRs_cnt : (Pm.filter Rs.contains).card = (P.filter R.contains).card := by
        rw [h_filt_eq, Finset.card_image_of_injective _ (h_up_inj m)]
      obtain ⟨S1, S2, S3, hS1, hS2, hS3, h_union⟩ := two_fat_rect_eq_union_three_squares Rs hRs_2fat
      have h_sub_u : Pm.filter Rs.contains ⊆
          (Pm.filter S1.contains) ∪ (Pm.filter S2.contains) ∪ (Pm.filter S3.contains) := by
        intro q hq
        obtain ⟨hqP, hqR⟩ := Finset.mem_filter.mp hq
        rcases (h_union q).mp hqR with h1 | h2 | h3
        · exact Finset.mem_union_left _ (Finset.mem_union_left _ (Finset.mem_filter.mpr ⟨hqP, h1⟩))
        · exact Finset.mem_union_left _ (Finset.mem_union_right _ (Finset.mem_filter.mpr ⟨hqP, h2⟩))
        · exact Finset.mem_union_right _ (Finset.mem_filter.mpr ⟨hqP, h3⟩)
      have h_sum_cards : (Pm.filter Rs.contains).card ≤
          (Pm.filter S1.contains).card + (Pm.filter S2.contains).card + (Pm.filter S3.contains).card := by
        calc (Pm.filter Rs.contains).card
            ≤ ((Pm.filter S1.contains) ∪ (Pm.filter S2.contains) ∪ (Pm.filter S3.contains)).card :=
              Finset.card_le_card h_sub_u
          _ ≤ ((Pm.filter S1.contains) ∪ (Pm.filter S2.contains)).card + (Pm.filter S3.contains).card :=
              Finset.card_union_le _ _
          _ ≤ (Pm.filter S1.contains).card + (Pm.filter S2.contains).card + (Pm.filter S3.contains).card :=
              Nat.add_le_add_right (Finset.card_union_le _ _) _
      have h_sum_real : ε * (Pm.card : ℝ) ≤
          ((Pm.filter S1.contains).card : ℝ) + ((Pm.filter S2.contains).card : ℝ) +
          ((Pm.filter S3.contains).card : ℝ) := by
        have h1 : ((Pm.filter Rs.contains).card : ℝ) ≤
            ((Pm.filter S1.contains).card : ℝ) + ((Pm.filter S2.contains).card : ℝ) +
            ((Pm.filter S3.contains).card : ℝ) := by exact_mod_cast h_sum_cards
        have h2 : ε * (Pm.card : ℝ) ≤ ((Pm.filter Rs.contains).card : ℝ) := by
          simpa [Pm, h_card_im m, hRs_cnt] using h_heavy
        linarith
      -- 鸽巢原理：三个内接开正方形中必有一个包含至少 (ε / 3) |Pm| 个样本点
      have h_pick_sq : ∃ S : SemiAxisRect2, S.isSquare ∧ (∀ q, S.contains q → Rs.contains q) ∧
          (ε / 3) * (Pm.card : ℝ) ≤ ((Pm.filter S.contains).card : ℝ) := by
        by_cases hc1 : (ε / 3) * (Pm.card : ℝ) ≤ ((Pm.filter S1.contains).card : ℝ)
        · exact ⟨S1, hS1, fun q hq => (h_union q).mpr (Or.inl hq), hc1⟩
        · by_cases hc2 : (ε / 3) * (Pm.card : ℝ) ≤ ((Pm.filter S2.contains).card : ℝ)
          · exact ⟨S2, hS2, fun q hq => (h_union q).mpr (Or.inr (Or.inl hq)), hc2⟩
          · exact ⟨S3, hS3, fun q hq => (h_union q).mpr (Or.inr (Or.inr hq)), by linarith⟩
      obtain ⟨S, hS_sq, hS_in, hS_heavy⟩ := h_pick_sq
      obtain ⟨q, hq_net, hSq⟩ := hN_hit ⟨S, hS_sq⟩ hS_heavy
      exact ⟨down m q, Finset.mem_image.mpr ⟨q, hq_net, rfl⟩, (h_down_iff q).mp (hS_in q hSq)⟩
  let N := (Finset.range M).biUnion bucketNet
  refine ⟨N, ⟨?_, ?_⟩, ?_⟩
  · intro z hz
    obtain ⟨m, _, hzm⟩ := Finset.mem_biUnion.mp hz
    exact (h_bnet_spec m).1 hzm
  · rintro ⟨R, hR_fat⟩ hR_heavy
    obtain ⟨m, hm_lt, hlo, hhi⟩ := dyadic_buckets_cover_cfat c R.a R.b hc0 R.a_pos R.b_pos M hM
      hR_fat.2 (by
        calc c * R.a ≤ c * (c * R.b) := mul_le_mul_of_nonneg_left hR_fat.1 hc0.le
          _ = (c * c) * R.b := by ring
          _ ≤ pow2F M * R.b := mul_le_mul_of_nonneg_right hcM R.b_pos.le)
    obtain ⟨z, hzm, hRz⟩ := (h_bnet_spec m).2.2 R hlo hhi hR_heavy
    exact ⟨z, Finset.mem_biUnion.mpr ⟨m, Finset.mem_range.mpr hm_lt, hzm⟩, hRz⟩
  · calc N.card
        ≤ ∑ m ∈ Finset.range M, (bucketNet m).card := Finset.card_biUnion_le
      _ ≤ ∑ _m ∈ Finset.range M, B := Finset.sum_le_sum (fun m _ => (h_bnet_spec m).2.1)
      _ = M * B := by rw [Finset.sum_const, Finset.card_range, smul_eq_mul]

/-! ### 4. 三次多项式下图像超图零损失嵌入原点刺穿 `(1 + η)`-胖开椭圆、完全 Delaunay 图与 `χ₂ = ∞` -/

/-- 实系数三次多项式 `C(t) = c0 + c1 * t + c2 * t² + c3 * t³`。 -/
structure CubicPoly where
  c0 : ℝ
  c1 : ℝ
  c2 : ℝ
  c3 : ℝ

/-- 三次多项式在点 `t` 处的求值。 -/
def CubicPoly.eval (C : CubicPoly) (t : ℝ) : ℝ :=
  C.c0 + t * (C.c1 + t * (C.c2 + t * C.c3))

private theorem abs_add_three_le (x y z b1 b2 b3 : ℝ)
    (h1 : |x| ≤ b1) (h2 : |y| ≤ b2) (h3 : |z| ≤ b3) :
    |x + y + z| ≤ b1 + b2 + b3 :=
  le_trans (abs_add_le (x + y) z) (add_le_add (le_trans (abs_add_le x y) (add_le_add h1 h2)) h3)

/-- `s₀ = 1/2` 处的 `4 × 4` 有理泰勒逆矩阵恒等式（由 `ring` 一步核验）。 -/
private theorem wronskian_half_identity (d0 d1 d2 d3 τ : ℝ) :
    let s := (1 : ℝ) / 2 + τ
    let u1 := (1 / 4) * d0 - (53 / 96) * d1 + (71 / 96) * d2 - (115 / 384) * d3
    let u2 := (1 / 4) * d0 - (5 / 96) * d1 - (25 / 96) * d2 + (125 / 384) * d3
    let u3 := (2 / 3) * d1 - (2 / 3) * d2 + (1 / 3) * d3
    let u4 := (1 / 2) * d0 + (1 / 16) * d1 - (3 / 16) * d2 - (9 / 64) * d3
    let r4 := -(2 / 3) * d1 + (2 / 3) * d2 + (1 / 6) * d3
    u1 * (1 + s ^ 2) ^ 2 + u2 * (1 - s ^ 2) ^ 2 + u3 * (2 * s * (1 + s ^ 2)) + u4 * (1 - s ^ 4) =
      d0 + d1 * τ + d2 * τ ^ 2 + d3 * τ ^ 3 + r4 * τ ^ 4 := by
  dsimp only
  ring

/-- 有理圆弧微扰点映射：`s = 1/2 + ε t`，`(2s/(1+s²), (1-s²)/(q(1+s²)) + ε⁴ w / (2q(1-s²)(1+s²)))`。 -/
private def cubicArcPoint (q ε : ℝ) (pt : ℝ × ℝ) : ℝ × ℝ :=
  let s := (1 : ℝ) / 2 + ε * pt.1
  (2 * s / (1 + s ^ 2),
   (1 - s ^ 2) / (q * (1 + s ^ 2)) + (ε ^ 4) * pt.2 / (2 * q * (1 - s ^ 2) * (1 + s ^ 2)))

/-- 原子变量 `s` 上的圆弧二次型分子展开恒等式（不含 `1/2` 嵌套分式，`field_simp; ring` 瞬时完成）。 -/
private theorem cubicArcNumeratorIdentity (q s δw u1 u2 u3 u4 : ℝ)
    (hq : q ≠ 0) (hs_plus : 1 + s ^ 2 ≠ 0) (hs_minus : 1 - s ^ 2 ≠ 0) :
    let px := 2 * s / (1 + s ^ 2)
    let py := (1 - s ^ 2) / (q * (1 + s ^ 2)) + δw / (2 * q * (1 - s ^ 2) * (1 + s ^ 2))
    let lam := (q * q) * (1 + u2)
    let γ := 1 - u1
    (1 + s ^ 2) ^ 2 * (px ^ 2 + lam * (py ^ 2) + u3 * px + (q * u4) * py - γ) =
      (u1 * (1 + s ^ 2) ^ 2 + u2 * (1 - s ^ 2) ^ 2 + u3 * (2 * s * (1 + s ^ 2)) + u4 * (1 - s ^ 4)) +
      δw * (1 + u2 + u4 * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))) +
      (δw ^ 2) * ((1 + u2) / (4 * (1 - s ^ 2) ^ 2)) := by
  dsimp only
  field_simp [hq, hs_plus, hs_minus]
  ring

/-- 核心代数恒等式：结合 `cubicArcNumeratorIdentity` 与 `wronskian_half_identity` 完成四阶消去。 -/
private theorem cubicArcMasterIdentity (q ε t w : ℝ) (C' : CubicPoly)
    (hq : q ≠ 0) (he : ε ≠ 0)
    (hd_plus : 1 + ((1 : ℝ) / 2 + ε * t) ^ 2 ≠ 0)
    (hd_minus : 1 - ((1 : ℝ) / 2 + ε * t) ^ 2 ≠ 0) :
    let s := (1 : ℝ) / 2 + ε * t
    let p := cubicArcPoint q ε (t, w)
    let d0 := -(ε ^ 4) * C'.c0
    let d1 := -(ε ^ 3) * C'.c1
    let d2 := -(ε ^ 2) * C'.c2
    let d3 := -ε * C'.c3
    let u1 := (1 / 4) * d0 - (53 / 96) * d1 + (71 / 96) * d2 - (115 / 384) * d3
    let u2 := (1 / 4) * d0 - (5 / 96) * d1 - (25 / 96) * d2 + (125 / 384) * d3
    let u3 := (2 / 3) * d1 - (2 / 3) * d2 + (1 / 3) * d3
    let u4 := (1 / 2) * d0 + (1 / 16) * d1 - (3 / 16) * d2 - (9 / 64) * d3
    let r4 := -(2 / 3) * d1 + (2 / 3) * d2 + (1 / 6) * d3
    let lam := (q * q) * (1 + u2)
    let γ := 1 - u1
    let errTerm :=
      r4 * (t ^ 4) +
      w * (u2 + u4 * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))) +
      (ε ^ 4) * (w ^ 2) * ((1 + u2) / (4 * (1 - s ^ 2) ^ 2))
    ((1 + s ^ 2) ^ 2 / (ε ^ 4)) * (p.1 ^ 2 + lam * (p.2 ^ 2) + u3 * p.1 + (q * u4) * p.2 - γ) =
      (w - C'.eval t) + errTerm := by
  have he4 : ε ^ 4 ≠ 0 := pow_ne_zero 4 he
  let d0 := -(ε ^ 4) * C'.c0
  let d1 := -(ε ^ 3) * C'.c1
  let d2 := -(ε ^ 2) * C'.c2
  let d3 := -ε * C'.c3
  let u1 := (1 / 4) * d0 - (53 / 96) * d1 + (71 / 96) * d2 - (115 / 384) * d3
  let u2 := (1 / 4) * d0 - (5 / 96) * d1 - (25 / 96) * d2 + (125 / 384) * d3
  let u3 := (2 / 3) * d1 - (2 / 3) * d2 + (1 / 3) * d3
  let u4 := (1 / 2) * d0 + (1 / 16) * d1 - (3 / 16) * d2 - (9 / 64) * d3
  have h_num := cubicArcNumeratorIdentity q ((1 : ℝ) / 2 + ε * t) ((ε ^ 4) * w) u1 u2 u3 u4 hq hd_plus hd_minus
  have h_wron := wronskian_half_identity d0 d1 d2 d3 (ε * t)
  dsimp only [cubicArcPoint]
  rw [div_mul_eq_mul_div]
  change ((1 + ((1 : ℝ) / 2 + ε * t) ^ 2) ^ 2 *
    ((2 * ((1 : ℝ) / 2 + ε * t) / (1 + ((1 : ℝ) / 2 + ε * t) ^ 2)) ^ 2 +
     (q * q * (1 + u2)) *
       (((1 - ((1 : ℝ) / 2 + ε * t) ^ 2) / (q * (1 + ((1 : ℝ) / 2 + ε * t) ^ 2)) +
         (ε ^ 4 * w) / (2 * q * (1 - ((1 : ℝ) / 2 + ε * t) ^ 2) * (1 + ((1 : ℝ) / 2 + ε * t) ^ 2))) ^ 2) +
     u3 * (2 * ((1 : ℝ) / 2 + ε * t) / (1 + ((1 : ℝ) / 2 + ε * t) ^ 2)) +
     (q * u4) *
       ((1 - ((1 : ℝ) / 2 + ε * t) ^ 2) / (q * (1 + ((1 : ℝ) / 2 + ε * t) ^ 2)) +
         (ε ^ 4 * w) / (2 * q * (1 - ((1 : ℝ) / 2 + ε * t) ^ 2) * (1 + ((1 : ℝ) / 2 + ε * t) ^ 2))) -
     (1 - u1))) / (ε ^ 4) = _
  rw [h_num, h_wron]
  dsimp only [d0, d1, d2, d3, u2, u4, CubicPoly.eval]
  field_simp [he4]
  ring

/-- **定理 C1（三次多项式严格下图像超图到原点刺穿 `(1 + η)`-胖开椭圆族的零损失嵌入定理）**：
    对任意胖度余量 `η > 0`、任意单射有限平面点列 `Q : Fin n → ℝ × ℝ` 与任意有限三次多项式列 `C : Fin m → CubicPoly`，
    均存在单射平面点列 `P : Fin n → ℝ × ℝ` 及开椭圆列 `E : Fin m → SemiAxisEllipse2 ℝ`，使得每个 `E j`：
    1. 半轴严格落在单桶 `[1, 1 + η]` 内：`(E j).b ≤ (E j).a ∧ (E j).a ≤ (1 + η) * (E j).b`；
    2. 严格包含坐标原点 `(0, 0)`；
    3. 完美保持下图像超边结构：`∀ i, (E j).contains (P i) ↔ (Q i).2 < (C j).eval ((Q i).1)`！ -/
theorem cubic_hypographs_embed_in_almost_circular_ellipses
    (η : ℝ) (hη : 0 < η) {n m : ℕ}
    (Q : Fin n → ℝ × ℝ) (hQ_inj : Function.Injective Q)
    (C : Fin m → CubicPoly) :
    ∃ (P : Fin n → ℝ × ℝ) (E : Fin m → SemiAxisEllipse2 ℝ),
      Function.Injective P ∧
      (∀ j : Fin m, (E j).b ≤ (E j).a ∧ (E j).a ≤ (1 + η) * (E j).b ∧ (E j).contains (0, 0)) ∧
      (∀ (i : Fin n) (j : Fin m), (E j).contains (P i) ↔ (Q i).2 < (C j).eval ((Q i).1)) := by
  classical
  -- 第一步：用不透明存在量词抽取正间隙 δ0 > 0，阻断后续算术策略展开 Finset.min'
  have h_exists_δ0 : ∃ δ0 : ℝ, 0 < δ0 ∧
      ∀ (i : Fin n) (j : Fin m),
        (Q i).2 < (C j).eval ((Q i).1) → δ0 ≤ (C j).eval ((Q i).1) - (Q i).2 := by
    let posPairs := (Finset.univ ×ˢ Finset.univ).filter
      (fun ij : Fin n × Fin m => (Q ij.1).2 < (C ij.2).eval ((Q ij.1).1))
    let gapSet : Finset ℝ := insert 1 (posPairs.image (fun ij => (C ij.2).eval ((Q ij.1).1) - (Q ij.1).2))
    have hgap_ne : gapSet.Nonempty := Finset.insert_nonempty 1 _
    refine ⟨gapSet.min' hgap_ne, ?_, ?_⟩
    · have hmem := gapSet.min'_mem hgap_ne
      rcases Finset.mem_insert.mp hmem with h1 | h_im
      · linarith
      · obtain ⟨ij, hij, h_eq⟩ := Finset.mem_image.mp h_im
        have hlt := (Finset.mem_filter.mp hij).2
        linarith
    · intro i j hlt
      apply gapSet.min'_le
      exact Finset.mem_insert_of_mem (Finset.mem_image.mpr
        ⟨(i, j), Finset.mem_filter.mpr ⟨Finset.mem_product.mpr ⟨Finset.mem_univ _, Finset.mem_univ _⟩, hlt⟩, rfl⟩)
  obtain ⟨δ0, hδ0_pos, hδ0_le⟩ := h_exists_δ0

  let C' (j : Fin m) : CubicPoly := ⟨(C j).c0 - δ0 / 2, (C j).c1, (C j).c2, (C j).c3⟩
  have hC'_eval : ∀ j t, (C' j).eval t = (C j).eval t - δ0 / 2 := by
    intro j t; unfold CubicPoly.eval; dsimp only [C']; ring
  have hC'_gap : ∀ (i : Fin n) (j : Fin m),
      ((Q i).2 < (C j).eval ((Q i).1) → (Q i).2 - (C' j).eval ((Q i).1) ≤ -δ0 / 2) ∧
      (¬ ((Q i).2 < (C j).eval ((Q i).1)) → δ0 / 2 ≤ (Q i).2 - (C' j).eval ((Q i).1)) := by
    intro i j
    rw [hC'_eval]
    constructor
    · intro hlt; have := hδ0_le i j hlt; linarith
    · intro hnlt; have := le_of_not_gt hnlt; linarith

  -- 第二步：用不透明存在量词抽取基准半轴比 q ∈ (1, 1 + η) 及常数上界 Bt, Bw, Bc ≥ 1
  have h_exists_q : ∃ q : ℝ, 0 < q ∧ 1 < q * q ∧ q * q < (1 + η) * (1 + η) := by
    let η' : ℝ := min η 1
    have h1 : 0 < η' := lt_min hη zero_lt_one
    have h2 : η' ≤ η := min_le_left η 1
    refine ⟨1 + η' / 2, by linarith, by nlinarith, by nlinarith⟩
  obtain ⟨q, hq_pos, hq2_gt1, hq2_lt⟩ := h_exists_q

  have h_exists_bounds : ∃ (Bt Bw Bc : ℝ),
      1 ≤ Bt ∧ 1 ≤ Bw ∧ 1 ≤ Bc ∧
      (∀ i : Fin n, |(Q i).1| ≤ Bt ∧ |(Q i).2| ≤ Bw) ∧
      (∀ j : Fin m, |(C' j).c0| ≤ Bc ∧ |(C' j).c1| ≤ Bc ∧ |(C' j).c2| ≤ Bc ∧ |(C' j).c3| ≤ Bc) := by
    let tSet : Finset ℝ := insert 1 (Finset.univ.image (fun i : Fin n => |(Q i).1|))
    let wSet : Finset ℝ := insert 1 (Finset.univ.image (fun i : Fin n => |(Q i).2|))
    let cNorm (j : Fin m) : ℝ := max (max |(C' j).c0| |(C' j).c1|) (max |(C' j).c2| |(C' j).c3|)
    let cSet : Finset ℝ := insert 1 (Finset.univ.image cNorm)
    refine ⟨tSet.max' (Finset.insert_nonempty 1 _),
            wSet.max' (Finset.insert_nonempty 1 _),
            cSet.max' (Finset.insert_nonempty 1 _),
            Finset.le_max' tSet 1 (Finset.mem_insert_self 1 _),
            Finset.le_max' wSet 1 (Finset.mem_insert_self 1 _),
            Finset.le_max' cSet 1 (Finset.mem_insert_self 1 _), ?_, ?_⟩
    · intro i
      exact ⟨Finset.le_max' tSet _ (Finset.mem_insert_of_mem (Finset.mem_image_of_mem _ (Finset.mem_univ i))),
             Finset.le_max' wSet _ (Finset.mem_insert_of_mem (Finset.mem_image_of_mem _ (Finset.mem_univ i)))⟩
    · intro j
      have hm := Finset.le_max' cSet _ (Finset.mem_insert_of_mem (Finset.mem_image_of_mem _ (Finset.mem_univ j)))
      have h01 := le_trans (le_max_left _ _) hm
      have h23 := le_trans (le_max_right _ _) hm
      exact ⟨le_trans (le_max_left _ _) h01, le_trans (le_max_right _ _) h01,
             le_trans (le_max_left _ _) h23, le_trans (le_max_right _ _) h23⟩
  obtain ⟨Bt, Bw, Bc, hBt_ge1, hBw_ge1, hBc_ge1, hQ_bd, hBc_bd⟩ := h_exists_bounds
  have hBt_pos : 0 < Bt := by linarith
  have hBc_pos : 0 < Bc := by linarith

  -- 第三步：用不透明存在量词抽取满足四重约束的正小量 ε > 0
  have h_exists_eps : ∃ (uCap ε : ℝ),
      0 < ε ∧ ε ≤ 1 ∧
      uCap ≤ 1 / 4 ∧
      uCap ≤ (q * q - 1) / (2 * (q * q)) ∧
      uCap ≤ ((1 + η) * (1 + η) - q * q) / (2 * (q * q)) ∧
      ε * Bt ≤ 1 / 4 ∧
      2 * ε * Bc ≤ uCap ∧
      ε * (2 * Bc * (Bt ^ 4) + 10 * Bc * Bw + 8 * (Bw ^ 2)) ≤ δ0 / 4 := by
    let uCap : ℝ := min (1 / 4)
      (min ((q * q - 1) / (2 * (q * q))) (((1 + η) * (1 + η) - q * q) / (2 * (q * q))))
    have huCap_pos : 0 < uCap := lt_min (by norm_num)
      (lt_min (div_pos (by linarith) (by positivity)) (div_pos (by linarith) (by positivity)))
    let Merr : ℝ := 2 * Bc * (Bt ^ 4) + 10 * Bc * Bw + 8 * (Bw ^ 2)
    have hMerr_pos : 0 < Merr := by dsimp [Merr]; positivity
    let ε : ℝ := min (1 / (4 * Bt)) (min (uCap / (2 * Bc)) (δ0 / (4 * Merr)))
    have hε_pos : 0 < ε := lt_min (div_pos zero_lt_one (by positivity))
      (lt_min (div_pos huCap_pos (by positivity)) (div_pos hδ0_pos (by positivity)))
    have h1 : ε ≤ 1 / (4 * Bt) := min_le_left _ _
    have h2 : ε ≤ uCap / (2 * Bc) := le_trans (min_le_right _ _) (min_le_left _ _)
    have h3 : ε ≤ δ0 / (4 * Merr) := le_trans (min_le_right _ _) (min_le_right _ _)
    have h4Bt : (1 : ℝ) ≤ 4 * Bt := by linarith
    refine ⟨uCap, ε, hε_pos, le_trans h1 (div_le_one_of_le₀ h4Bt (by positivity)),
      min_le_left _ _,
      le_trans (min_le_right _ _) (min_le_left _ _),
      le_trans (min_le_right _ _) (min_le_right _ _), ?_, ?_, ?_⟩
    · calc ε * Bt ≤ (1 / (4 * Bt)) * Bt := mul_le_mul_of_nonneg_right h1 hBt_pos.le
        _ = 1 / 4 := by field_simp [hBt_pos.ne']
    · calc 2 * ε * Bc = ε * (2 * Bc) := by ring
        _ ≤ (uCap / (2 * Bc)) * (2 * Bc) := mul_le_mul_of_nonneg_right h2 (by positivity)
        _ = uCap := div_mul_cancel₀ uCap (by positivity)
    · change ε * Merr ≤ δ0 / 4
      calc ε * Merr ≤ (δ0 / (4 * Merr)) * Merr := mul_le_mul_of_nonneg_right h3 hMerr_pos.le
        _ = δ0 / 4 := by field_simp [hMerr_pos.ne']
  obtain ⟨uCap, ε, hε_pos, hε_le1, huCap_14, huCap_lo, huCap_hi, hεBt, h2eBc_le, hεMerr⟩ := h_exists_eps

  -- 第四步：构造点集 P 与椭圆族 E
  let P (i : Fin n) : ℝ × ℝ := cubicArcPoint q ε (Q i)
  have hs_bounds : ∀ i : Fin n,
      1 / 4 ≤ (1 : ℝ) / 2 + ε * (Q i).1 ∧ (1 : ℝ) / 2 + ε * (Q i).1 ≤ 3 / 4 := by
    intro i
    have h_abs : |ε * (Q i).1| ≤ 1 / 4 := by
      rw [abs_mul, abs_of_pos hε_pos]
      exact le_trans (mul_le_mul_of_nonneg_left (hQ_bd i).1 hε_pos.le) hεBt
    obtain ⟨h1, h2⟩ := abs_le.mp h_abs
    exact ⟨by linarith, by linarith⟩

  have hP_inj : Function.Injective P := by
    intro i1 i2 hEq
    have hxEq : (P i1).1 = (P i2).1 := congrArg Prod.fst hEq
    have hyEq : (P i1).2 = (P i2).2 := congrArg Prod.snd hEq
    let s1 := (1 : ℝ) / 2 + ε * (Q i1).1
    let s2 := (1 : ℝ) / 2 + ε * (Q i2).1
    obtain ⟨hs1_lo, hs1_hi⟩ := hs_bounds i1
    obtain ⟨hs2_lo, hs2_hi⟩ := hs_bounds i2
    have hd1 : 0 < 1 + s1 ^ 2 := by positivity
    have hd2 : 0 < 1 + s2 ^ 2 := by positivity
    have hs1_lo' : 1 / 4 ≤ s1 := hs1_lo
    have hs1_hi' : s1 ≤ 3 / 4 := hs1_hi
    have hs2_lo' : 1 / 4 ≤ s2 := hs2_lo
    have hs2_hi' : s2 ≤ 3 / 4 := hs2_hi
    have hs_eq : s1 = s2 := by
      change 2 * s1 / (1 + s1 ^ 2) = 2 * s2 / (1 + s2 ^ 2) at hxEq
      have hcross : 2 * s1 * (1 + s2 ^ 2) = 2 * s2 * (1 + s1 ^ 2) := by
        have h1 := congrArg (fun z => z * ((1 + s1 ^ 2) * (1 + s2 ^ 2))) hxEq
        field_simp [hd1.ne', hd2.ne'] at h1
        linarith
      have h_prod_lt : 0 < 1 - s1 * s2 := by nlinarith only [hs1_lo', hs1_hi', hs2_lo', hs2_hi']
      nlinarith only [hcross, h_prod_lt]
    have ht_eq : (Q i1).1 = (Q i2).1 := by
      have : ε * ((Q i1).1 - (Q i2).1) = 0 := by dsimp [s1, s2] at hs_eq; linarith
      rcases mul_eq_zero.mp this with h0 | hdiff
      · linarith
      · linarith
    have hw_eq : (Q i1).2 = (Q i2).2 := by
      change (1 - s1 ^ 2) / (q * (1 + s1 ^ 2)) + (ε ^ 4) * (Q i1).2 / (2 * q * (1 - s1 ^ 2) * (1 + s1 ^ 2)) =
             (1 - s2 ^ 2) / (q * (1 + s2 ^ 2)) + (ε ^ 4) * (Q i2).2 / (2 * q * (1 - s2 ^ 2) * (1 + s2 ^ 2)) at hyEq
      rw [← hs_eq] at hyEq
      have h_sub_y : (ε ^ 4) * (Q i1).2 / (2 * q * (1 - s1 ^ 2) * (1 + s1 ^ 2)) =
          (ε ^ 4) * (Q i2).2 / (2 * q * (1 - s1 ^ 2) * (1 + s1 ^ 2)) := by linarith
      have hm1 : 0 < 1 - s1 ^ 2 := by nlinarith only [hs1_lo', hs1_hi']
      have hden_pos : 0 < 2 * q * (1 - s1 ^ 2) * (1 + s1 ^ 2) := by positivity
      have hnum := (div_left_inj₀ hden_pos.ne').mp h_sub_y
      have he4 : 0 < ε ^ 4 := by positivity
      exact mul_left_cancel₀ he4.ne' hnum
    exact hQ_inj (Prod.ext ht_eq hw_eq)

  let d0Of (j : Fin m) : ℝ := -(ε ^ 4) * (C' j).c0
  let d1Of (j : Fin m) : ℝ := -(ε ^ 3) * (C' j).c1
  let d2Of (j : Fin m) : ℝ := -(ε ^ 2) * (C' j).c2
  let d3Of (j : Fin m) : ℝ := -ε * (C' j).c3
  let u1Of (j : Fin m) : ℝ :=
    (1 / 4) * d0Of j - (53 / 96) * d1Of j + (71 / 96) * d2Of j - (115 / 384) * d3Of j
  let u2Of (j : Fin m) : ℝ :=
    (1 / 4) * d0Of j - (5 / 96) * d1Of j - (25 / 96) * d2Of j + (125 / 384) * d3Of j
  let u3Of (j : Fin m) : ℝ := (2 / 3) * d1Of j - (2 / 3) * d2Of j + (1 / 3) * d3Of j
  let u4Of (j : Fin m) : ℝ :=
    (1 / 2) * d0Of j + (1 / 16) * d1Of j - (3 / 16) * d2Of j - (9 / 64) * d3Of j
  let r4Of (j : Fin m) : ℝ := -(2 / 3) * d1Of j + (2 / 3) * d2Of j + (1 / 6) * d3Of j

  have he2_le : ε ^ 2 ≤ ε := by nlinarith only [hε_pos, hε_le1]
  have he3_le : ε ^ 3 ≤ ε := by nlinarith only [hε_pos, hε_le1, he2_le]
  have he4_le : ε ^ 4 ≤ ε := by nlinarith only [hε_pos, hε_le1, he3_le]

  have hd_bounds : ∀ j : Fin m,
      |d0Of j| ≤ ε * Bc ∧ |d1Of j| ≤ ε * Bc ∧ |d2Of j| ≤ ε * Bc ∧ |d3Of j| ≤ ε * Bc := by
    intro j
    obtain ⟨hc0, hc1, hc2, hc3⟩ := hBc_bd j
    refine ⟨?_, ?_, ?_, ?_⟩
    · dsimp [d0Of]; rw [abs_mul, abs_neg, abs_of_pos (by positivity : 0 < ε ^ 4)]
      exact mul_le_mul he4_le hc0 (abs_nonneg _) hε_pos.le
    · dsimp [d1Of]; rw [abs_mul, abs_neg, abs_of_pos (by positivity : 0 < ε ^ 3)]
      exact mul_le_mul he3_le hc1 (abs_nonneg _) hε_pos.le
    · dsimp [d2Of]; rw [abs_mul, abs_neg, abs_of_pos (by positivity : 0 < ε ^ 2)]
      exact mul_le_mul he2_le hc2 (abs_nonneg _) hε_pos.le
    · dsimp [d3Of]; rw [abs_mul, abs_neg, abs_of_pos hε_pos]
      exact mul_le_mul_of_nonneg_left hc3 hε_pos.le

  have hu_bounds : ∀ j : Fin m,
      |u1Of j| ≤ 2 * ε * Bc ∧ |u2Of j| ≤ 2 * ε * Bc ∧
      |u4Of j| ≤ 2 * ε * Bc ∧ |r4Of j| ≤ 2 * ε * Bc ∧
      |u1Of j| ≤ uCap ∧ |u2Of j| ≤ uCap := by
    intro j
    obtain ⟨b0, b1, b2, b3⟩ := hd_bounds j
    obtain ⟨b0l, b0r⟩ := abs_le.mp b0
    obtain ⟨b1l, b1r⟩ := abs_le.mp b1
    obtain ⟨b2l, b2r⟩ := abs_le.mp b2
    obtain ⟨b3l, b3r⟩ := abs_le.mp b3
    have hu1 : |u1Of j| ≤ 2 * ε * Bc := by dsimp [u1Of]; exact abs_le.mpr ⟨by linarith, by linarith⟩
    have hu2 : |u2Of j| ≤ 2 * ε * Bc := by dsimp [u2Of]; exact abs_le.mpr ⟨by linarith, by linarith⟩
    have hu4 : |u4Of j| ≤ 2 * ε * Bc := by dsimp [u4Of]; exact abs_le.mpr ⟨by linarith, by linarith⟩
    have hr4 : |r4Of j| ≤ 2 * ε * Bc := by dsimp [r4Of]; exact abs_le.mpr ⟨by linarith, by linarith⟩
    exact ⟨hu1, hu2, hu4, hr4, le_trans hu1 h2eBc_le, le_trans hu2 h2eBc_le⟩

  let γOf (j : Fin m) : ℝ := 1 - u1Of j
  let lamOf (j : Fin m) : ℝ := (q * q) * (1 + u2Of j)
  let αOf (j : Fin m) : ℝ := u3Of j
  let βOf (j : Fin m) : ℝ := q * u4Of j
  let rSqOf (j : Fin m) : ℝ := γOf j + (αOf j) ^ 2 / 4 + (βOf j) ^ 2 / (4 * lamOf j)

  have h_ell_params : ∀ j : Fin m,
      (3 : ℝ) / 4 ≤ γOf j ∧ 1 < lamOf j ∧ lamOf j < (1 + η) * (1 + η) ∧ 0 < rSqOf j := by
    intro j
    obtain ⟨_, _, _, _, hu1_cap, hu2_cap⟩ := hu_bounds j
    have hu1_14 : |u1Of j| ≤ 1 / 4 := le_trans hu1_cap huCap_14
    have hu2_lo_cap : |u2Of j| ≤ (q * q - 1) / (2 * (q * q)) := le_trans hu2_cap huCap_lo
    have hu2_hi_cap : |u2Of j| ≤ ((1 + η) * (1 + η) - q * q) / (2 * (q * q)) := le_trans hu2_cap huCap_hi
    obtain ⟨u1l, u1r⟩ := abs_le.mp hu1_14
    obtain ⟨u2_ll, _⟩ := abs_le.mp hu2_lo_cap
    obtain ⟨_, u2_hr⟩ := abs_le.mp hu2_hi_cap
    have hγ : (3 : ℝ) / 4 ≤ γOf j := by dsimp [γOf]; linarith
    have hq2_pos : 0 < q * q := by positivity
    have hlam_lo : 1 < lamOf j := by
      have hm := mul_le_mul_of_nonneg_left u2_ll hq2_pos.le
      have hc : (q * q) * (-((q * q - 1) / (2 * (q * q)))) = -(q * q - 1) / 2 := by
        field_simp [hq2_pos.ne']
      dsimp [lamOf]; linarith
    have hlam_hi : lamOf j < (1 + η) * (1 + η) := by
      have hm := mul_le_mul_of_nonneg_left u2_hr hq2_pos.le
      have hc : (q * q) * (((1 + η) * (1 + η) - q * q) / (2 * (q * q))) =
          ((1 + η) * (1 + η) - q * q) / 2 := by
        field_simp [hq2_pos.ne']
      dsimp [lamOf]; linarith
    have hrsq : 0 < rSqOf j := by
      dsimp [rSqOf]
      have h1 : 0 ≤ (αOf j) ^ 2 / 4 := by positivity
      have h2 : 0 ≤ (βOf j) ^ 2 / (4 * lamOf j) := div_nonneg (sq_nonneg _) (by linarith)
      linarith
    exact ⟨hγ, hlam_lo, hlam_hi, hrsq⟩

  let E (j : Fin m) : SemiAxisEllipse2 ℝ :=
    have ⟨_, hlam1, _, hrsq⟩ := h_ell_params j
    have hlam_pos : 0 < lamOf j := by linarith
    { cx := -αOf j / 2
      cy := -βOf j / (2 * lamOf j)
      a := Real.sqrt (rSqOf j)
      b := Real.sqrt (rSqOf j / lamOf j)
      a_pos := Real.sqrt_pos.mpr hrsq
      b_pos := Real.sqrt_pos.mpr (div_pos hrsq hlam_pos) }

  have hE_quad_iff : ∀ (j : Fin m) (p : ℝ × ℝ),
      (E j).contains p ↔
        p.1 ^ 2 + lamOf j * (p.2 ^ 2) + αOf j * p.1 + βOf j * p.2 - γOf j < 0 := by
    intro j p
    obtain ⟨_, hlam1, _, hrsq⟩ := h_ell_params j
    have hlam_pos : 0 < lamOf j := by linarith
    have hdiv_pos : 0 < rSqOf j / lamOf j := div_pos hrsq hlam_pos
    unfold SemiAxisEllipse2.contains
    dsimp only [E]
    have ha_sq : Real.sqrt (rSqOf j) * Real.sqrt (rSqOf j) = rSqOf j := Real.mul_self_sqrt hrsq.le
    have hb_sq : Real.sqrt (rSqOf j / lamOf j) * Real.sqrt (rSqOf j / lamOf j) = rSqOf j / lamOf j :=
      Real.mul_self_sqrt hdiv_pos.le
    have h_lhs :
        ((p.1 - (-αOf j / 2)) / Real.sqrt (rSqOf j)) * ((p.1 - (-αOf j / 2)) / Real.sqrt (rSqOf j)) +
        ((p.2 - (-βOf j / (2 * lamOf j))) / Real.sqrt (rSqOf j / lamOf j)) *
          ((p.2 - (-βOf j / (2 * lamOf j))) / Real.sqrt (rSqOf j / lamOf j)) =
        ((p.1 + αOf j / 2) ^ 2 + lamOf j * (p.2 + βOf j / (2 * lamOf j)) ^ 2) / rSqOf j := by
      rw [div_mul_div_comm, div_mul_div_comm, ha_sq, hb_sq]
      field_simp [hrsq.ne', hlam_pos.ne']
      ring
    rw [h_lhs, div_lt_one hrsq]
    have h_expand :
        (p.1 + αOf j / 2) ^ 2 + lamOf j * (p.2 + βOf j / (2 * lamOf j)) ^ 2 - rSqOf j =
        p.1 ^ 2 + lamOf j * (p.2 ^ 2) + αOf j * p.1 + βOf j * p.2 - γOf j := by
      dsimp [rSqOf]; field_simp [hlam_pos.ne']; ring
    constructor <;> intro h <;> linarith

  refine ⟨P, E, hP_inj, ?_, ?_⟩
  · intro j
    obtain ⟨hγ, hlam1, hlam_hi, hrsq⟩ := h_ell_params j
    have hlam_pos : 0 < lamOf j := by linarith
    refine ⟨?_, ?_, ?_⟩
    · dsimp only [E]
      exact Real.sqrt_le_sqrt (div_le_self hrsq.le hlam1.le)
    · dsimp only [E]
      have h_rhs : (1 + η) * Real.sqrt (rSqOf j / lamOf j) =
          Real.sqrt (((1 + η) * (1 + η)) * (rSqOf j / lamOf j)) := by
        rw [Real.sqrt_mul (by positivity), Real.sqrt_mul_self (by linarith)]
      rw [h_rhs]
      apply Real.sqrt_le_sqrt
      have hm := (le_div_iff₀ hlam_pos).mpr (by nlinarith only [hrsq, hlam_hi] : rSqOf j * lamOf j ≤ ((1 + η) * (1 + η)) * rSqOf j)
      simpa [mul_div_assoc] using hm
    · rw [hE_quad_iff j (0, 0)]; linarith
  · intro i j
    rw [hE_quad_iff j (P i)]
    let t := (Q i).1
    let w := (Q i).2
    let s := (1 : ℝ) / 2 + ε * t
    obtain ⟨hs_lo, hs_hi⟩ := hs_bounds i
    have hs_lo' : 1 / 4 ≤ s := hs_lo
    have hs_hi' : s ≤ 3 / 4 := hs_hi
    have hd_plus : 0 < 1 + s ^ 2 := by positivity
    have hd_minus : 0 < 1 - s ^ 2 := by nlinarith only [hs_lo', hs_hi']
    have h_scale_pos : 0 < (1 + s ^ 2) ^ 2 / (ε ^ 4) := by positivity
    let errTerm : ℝ :=
      r4Of j * (t ^ 4) +
      w * (u2Of j + u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))) +
      (ε ^ 4) * (w ^ 2) * ((1 + u2Of j) / (4 * (1 - s ^ 2) ^ 2))
    have hP_eq : P i = cubicArcPoint q ε (t, w) := by
      dsimp [P, t, w]
    have h_master :
        ((1 + s ^ 2) ^ 2 / (ε ^ 4)) *
          ((P i).1 ^ 2 + lamOf j * ((P i).2 ^ 2) + αOf j * (P i).1 + βOf j * (P i).2 - γOf j) =
        (w - (C' j).eval t) + errTerm := by
      rw [hP_eq]
      exact cubicArcMasterIdentity q ε t w (C' j) hq_pos.ne' hε_pos.ne' hd_plus.ne' hd_minus.ne'
    obtain ⟨_, hu2_b, hu4_b, hr4_b, _, hu2_cap⟩ := hu_bounds j
    have hu2_14 : |u2Of j| ≤ 1 / 4 := le_trans hu2_cap huCap_14
    obtain ⟨ht_b, hw_b⟩ := hQ_bd i
    have ht4_b : t ^ 4 ≤ Bt ^ 4 := by
      have hsq : t ^ 2 ≤ Bt ^ 2 := sq_le_sq.mpr (by simpa [abs_of_pos hBt_pos] using ht_b)
      have htsq_nn : 0 ≤ t ^ 2 := sq_nonneg t
      nlinarith only [hsq, htsq_nn]
    have hw2_b : w ^ 2 ≤ Bw ^ 2 :=
      sq_le_sq.mpr (by simpa [abs_of_pos (by linarith : 0 < Bw)] using hw_b)
    have h_rat1_pos : 0 < (1 + s ^ 2) / (2 * (1 - s ^ 2)) :=
      div_pos hd_plus (mul_pos zero_lt_two hd_minus)
    have h_rat1 : (1 + s ^ 2) / (2 * (1 - s ^ 2)) ≤ 4 := by
      rw [div_le_iff₀ (mul_pos zero_lt_two hd_minus)]; nlinarith only [hs_lo', hs_hi']
    have h_denom2_pos : 0 < 4 * (1 - s ^ 2) ^ 2 :=
      mul_pos (by norm_num) (sq_pos_of_pos hd_minus)
    have h_rat2 : (1 + u2Of j) / (4 * (1 - s ^ 2) ^ 2) ≤ 8 := by
      rw [div_le_iff₀ h_denom2_pos]
      have hu2_r := (abs_le.mp hu2_14).2
      have h1ms : (7 : ℝ) / 16 ≤ 1 - s ^ 2 := by nlinarith only [hs_lo', hs_hi']
      nlinarith only [hu2_r, h1ms]
    have h_rat2_nn : 0 ≤ (1 + u2Of j) / (4 * (1 - s ^ 2) ^ 2) :=
      div_nonneg (by linarith [(abs_le.mp hu2_14).1]) h_denom2_pos.le
    have h2eBc_nn : 0 ≤ 2 * ε * Bc :=
      mul_nonneg (mul_nonneg zero_le_two hε_pos.le) hBc_pos.le
    have ht4_nn : 0 ≤ t ^ 4 := by
      have hsq4 : t ^ 4 = (t ^ 2) ^ 2 := by ring
      rw [hsq4]; exact sq_nonneg _
    have h_err1 : |r4Of j * (t ^ 4)| ≤ 2 * ε * Bc * (Bt ^ 4) := by
      rw [abs_mul, abs_of_nonneg ht4_nn]
      exact mul_le_mul hr4_b ht4_b ht4_nn h2eBc_nn
    have h_err2 : |w * (u2Of j + u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2))))| ≤ 10 * ε * Bc * Bw := by
      rw [abs_mul]
      have h_in : |u2Of j + u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))| ≤ 10 * ε * Bc := by
        have h_prod : |u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))| ≤ 8 * ε * Bc := by
          rw [abs_mul, abs_of_pos h_rat1_pos]
          have hm := mul_le_mul hu4_b h_rat1 h_rat1_pos.le h2eBc_nn
          linarith only [hm]
        have h_sum := add_le_add hu2_b h_prod
        have h_tri := abs_add_le (u2Of j) (u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2))))
        linarith only [h_tri, h_sum]
      have h10_nn : 0 ≤ 10 * ε * Bc := by linarith only [h2eBc_nn]
      have hm := mul_le_mul hw_b h_in (abs_nonneg _) (by linarith only [hBw_ge1])
      linarith only [hm]
    have h_err3 : |(ε ^ 4) * (w ^ 2) * ((1 + u2Of j) / (4 * (1 - s ^ 2) ^ 2))| ≤ 8 * ε * (Bw ^ 2) := by
      have he4_nn : 0 ≤ ε ^ 4 := pow_nonneg hε_pos.le 4
      have hBw2_nn : 0 ≤ Bw ^ 2 := sq_nonneg Bw
      rw [abs_of_nonneg (mul_nonneg (mul_nonneg he4_nn (sq_nonneg w)) h_rat2_nn)]
      have hm1 := mul_le_mul he4_le hw2_b (sq_nonneg w) hε_pos.le
      have hm2 := mul_le_mul hm1 h_rat2 h_rat2_nn (mul_nonneg hε_pos.le hBw2_nn)
      linarith only [hm2]
    have h_err_abs : |errTerm| ≤ δ0 / 4 := by
      have h_sum3 := abs_add_three_le
        (r4Of j * (t ^ 4))
        (w * (u2Of j + u4Of j * ((1 + s ^ 2) / (2 * (1 - s ^ 2)))))
        ((ε ^ 4) * (w ^ 2) * ((1 + u2Of j) / (4 * (1 - s ^ 2) ^ 2)))
        (2 * ε * Bc * (Bt ^ 4)) (10 * ε * Bc * Bw) (8 * ε * (Bw ^ 2))
        h_err1 h_err2 h_err3
      have h_tri : |errTerm| ≤ ε * (2 * Bc * (Bt ^ 4) + 10 * Bc * Bw + 8 * (Bw ^ 2)) := by
        have h_rhs_eq : 2 * ε * Bc * (Bt ^ 4) + 10 * ε * Bc * Bw + 8 * ε * (Bw ^ 2) =
            ε * (2 * Bc * (Bt ^ 4) + 10 * Bc * Bw + 8 * (Bw ^ 2)) := by ring
        dsimp only [errTerm]
        linarith only [h_sum3, h_rhs_eq]
      exact le_trans h_tri hεMerr
    obtain ⟨herr_lo, herr_hi⟩ := abs_le.mp h_err_abs
    obtain ⟨hgap_lt, hgap_ge⟩ := hC'_gap i j
    constructor
    · intro hF_neg
      by_contra h_not_lt
      have hg : δ0 / 2 ≤ w - (C' j).eval t := hgap_ge h_not_lt
      have h_prod_neg : ((1 + s ^ 2) ^ 2 / (ε ^ 4)) *
          ((P i).1 ^ 2 + lamOf j * ((P i).2 ^ 2) + αOf j * (P i).1 + βOf j * (P i).2 - γOf j) < 0 :=
        mul_neg_of_pos_of_neg h_scale_pos hF_neg
      rw [h_master] at h_prod_neg
      linarith only [h_prod_neg, hg, herr_lo, hδ0_pos]
    · intro h_lt
      have hg : w - (C' j).eval t ≤ -δ0 / 2 := hgap_lt h_lt
      have h_rhs_neg : (w - (C' j).eval t) + errTerm < 0 := by linarith only [hg, herr_hi, hδ0_pos]
      rw [← h_master] at h_rhs_neg
      exact neg_of_mul_neg_right h_rhs_neg h_scale_pos.le

/-- **定理 C2（任意近圆 `(1 + η)`-胖原点刺穿开椭圆的完全 Delaunay 图 `K_m` 定理）**：
    对任意胖度余量 `η > 0` 与任意点数 `m : ℕ`，均存在基数恰为 `m` 的平面有限点集 `P`，
    使得 `P` 中**每一对**互异点 `{p, q}` 都恰由某颗刺穿原点且半轴比位于 `[1, 1 + η]` 的开椭圆精确切出（`P ∩ E = {p, q}`）！
    这直接证明原始 Delaunay 图可为完全图 `K_m`（`m ≥ 5` 时非平面，且无线性边数上界），原始浅胞腔复杂度 `Ω(m)`。 -/
theorem almost_circular_ellipses_complete_delaunay (η : ℝ) (hη : 0 < η) (m : ℕ) :
    ∃ P : Finset (ℝ × ℝ), P.card = m ∧
      ∀ p ∈ P, ∀ q ∈ P, p ≠ q →
        ∃ E : SemiAxisEllipse2 ℝ,
          E.b ≤ E.a ∧ E.a ≤ (1 + η) * E.b ∧ E.contains (0, 0) ∧
          P.filter E.contains = ({p, q} : Finset (ℝ × ℝ)) := by
  classical
  -- 在四次曲线 W = t^4 上放置 m 个整数点 Q i = (i, i^4)，用四次完全平方展开构造 C(m,2) 个三次多项式
  let Q (i : Fin m) : ℝ × ℝ := ((i.1 : ℝ), (i.1 : ℝ) ^ 4)
  have hQ_inj : Function.Injective Q := by
    intro i1 i2 h
    have h1 : ((i1.1 : ℝ) : ℝ) = (i2.1 : ℝ) := congrArg Prod.fst h
    exact Fin.ext (Nat.cast_injective h1)
  let pairCubic (ij : Fin m × Fin m) : CubicPoly :=
    let a := (ij.1.1 : ℝ)
    let b := (ij.2.1 : ℝ)
    { c0 := -(a ^ 2 * b ^ 2) + 1 / 2
      c1 := 2 * a * b * (a + b)
      c2 := -(a ^ 2 + 4 * a * b + b ^ 2)
      c3 := 2 * (a + b) }
  -- 将 Fin m × Fin m 编码至 Fin (m * m)
  let eqv : (Fin m × Fin m) ≃ Fin (m * m) := finProdFinEquiv
  let C (k : Fin (m * m)) : CubicPoly := pairCubic (eqv.symm k)
  obtain ⟨P_map, E_map, hP_inj, hE_fat, hE_iff⟩ :=
    cubic_hypographs_embed_in_almost_circular_ellipses η hη Q hQ_inj C
  let P : Finset (ℝ × ℝ) := Finset.univ.image P_map
  have hP_card : P.card = m := by
    rw [Finset.card_image_of_injective _ hP_inj, Finset.card_fin]
  refine ⟨P, hP_card, ?_⟩
  intro p hp q hq hpq
  obtain ⟨i, _, rfl⟩ := Finset.mem_image.mp hp
  obtain ⟨j, _, rfl⟩ := Finset.mem_image.mp hq
  have hij_ne : i ≠ j := fun h => hpq (congrArg P_map h)
  let idx := eqv (i, j)
  obtain ⟨hb_le_a, ha_le, h_orig⟩ := hE_fat idx
  refine ⟨E_map idx, hb_le_a, ha_le, h_orig, ?_⟩
  have hC_idx : C idx = pairCubic (i, j) := by dsimp [C, idx]; rw [Equiv.symm_apply_apply]
  ext z
  simp only [P, Finset.mem_filter, Finset.mem_image, Finset.mem_univ, true_and,
    Finset.mem_insert, Finset.mem_singleton]
  constructor
  · rintro ⟨⟨r, rfl⟩, hEr⟩
    have h_ineq := (hE_iff r idx).mp hEr
    rw [hC_idx] at h_ineq
    dsimp only [Q, pairCubic, CubicPoly.eval] at h_ineq
    have h_sq : ((r.1 : ℝ) - (i.1 : ℝ)) ^ 2 * ((r.1 : ℝ) - (j.1 : ℝ)) ^ 2 < 1 / 2 := by linarith
    -- 两个整数平方之积严格小于 1/2 迫使其必为零！
    have h_zero : r = i ∨ r = j := by
      by_cases hri : r = i
      · exact Or.inl hri
      · right
        by_cases hrj : r = j
        · exact hrj
        · exfalso
          have hri_nat : i.1 + 1 ≤ r.1 ∨ r.1 + 1 ≤ i.1 := by omega
          have hrj_nat : j.1 + 1 ≤ r.1 ∨ r.1 + 1 ≤ j.1 := by omega
          have h1 : (1 : ℝ) ≤ ((r.1 : ℝ) - (i.1 : ℝ)) ^ 2 := by
            rcases hri_nat with h | h
            · have hr : (i.1 : ℝ) + 1 ≤ (r.1 : ℝ) := by exact_mod_cast h
              nlinarith only [hr]
            · have hr : (r.1 : ℝ) + 1 ≤ (i.1 : ℝ) := by exact_mod_cast h
              nlinarith only [hr]
          have h2 : (1 : ℝ) ≤ ((r.1 : ℝ) - (j.1 : ℝ)) ^ 2 := by
            rcases hrj_nat with h | h
            · have hr : (j.1 : ℝ) + 1 ≤ (r.1 : ℝ) := by exact_mod_cast h
              nlinarith only [hr]
            · have hr : (r.1 : ℝ) + 1 ≤ (j.1 : ℝ) := by exact_mod_cast h
              nlinarith only [hr]
          nlinarith only [h_sq, h1, h2]
    rcases h_zero with rfl | rfl
    · exact Or.inl rfl
    · exact Or.inr rfl
  · rintro (rfl | rfl)
    · refine ⟨⟨i, rfl⟩, (hE_iff i idx).mpr ?_⟩
      rw [hC_idx]; dsimp only [Q, pairCubic, CubicPoly.eval]; linarith
    · refine ⟨⟨j, rfl⟩, (hE_iff j idx).mpr ?_⟩
      rw [hC_idx]; dsimp only [Q, pairCubic, CubicPoly.eval]; linarith

/-- **定理 C3（任意近圆 `(1 + η)`-胖原点刺穿开椭圆的无界染色数定理 `χ₂(E_{[1, 1+η]}) = ∞`）**：
    对任意胖度余量 `η > 0` 与任意颜色数 `k ≥ 1`，均存在基数为 `k + 1` 的有限平面点集 `P`，
    使得对 `ℝ²` 的**任意** `k`-染色 `χ : ℝ × ℝ → Fin k`，都存在一颗刺穿原点、半轴比位于 `[1, 1 + η]` 的开椭圆 `E`，
    其内部至少包含 `P` 的 `2` 个样本点且 `P ∩ E` **完全单色**！
    （严格分离于平面圆盘及一切伪圆盘族恒成立的四色上界 `χ₂ ≤ 4`！） -/
theorem almost_circular_ellipses_unbounded_chromatic_number
    (η : ℝ) (hη : 0 < η) (k : ℕ) (_hk : 1 ≤ k) :
    ∃ P : Finset (ℝ × ℝ), P.card = k + 1 ∧
      ∀ χ : (ℝ × ℝ) → Fin k,
        ∃ E : SemiAxisEllipse2 ℝ,
          E.b ≤ E.a ∧ E.a ≤ (1 + η) * E.b ∧ E.contains (0, 0) ∧
          2 ≤ (P.filter E.contains).card ∧
          ∃ c : Fin k, ∀ p ∈ P.filter E.contains, χ p = c := by
  classical
  obtain ⟨P, hP_card, h_pairs⟩ := almost_circular_ellipses_complete_delaunay η hη (k + 1)
  refine ⟨P, hP_card, ?_⟩
  intro χ
  have h_lt : Fintype.card (Fin k) < Fintype.card {p // p ∈ P} := by
    rw [Fintype.card_fin, Fintype.card_coe, hP_card]
    omega
  obtain ⟨p1, p2, hp_ne, hχ_eq⟩ :=
    Fintype.exists_ne_map_eq_of_card_lt (fun p : {p // p ∈ P} => χ p.1) h_lt
  have hval_ne : p1.1 ≠ p2.1 := fun h => hp_ne (Subtype.ext h)
  obtain ⟨E, hb_a, ha_b, h_orig, h_filt⟩ := h_pairs p1.1 p1.2 p2.1 p2.2 hval_ne
  refine ⟨E, hb_a, ha_b, h_orig, ?_, ⟨χ p1.1, ?_⟩⟩
  · rw [h_filt, Finset.card_pair hval_ne]
  · intro p hp
    rw [h_filt] at hp
    rcases Finset.mem_insert.mp hp with rfl | h_sing
    · rfl
    · rw [Finset.mem_singleton.mp h_sing]
      exact hχ_eq.symm

/-! ### 5. 阶段 2：消除 `log log(1/ε)` 因子的矩阵稀疏化 DS 归约、四叉树对齐截断与对偶支撑壁垒 -/

/-- **定理 E（广义 Pyrga–Ray `(α, τ)`-稠密对偶支撑图到偏斜 `K_{t,2}` Zarankiewicz 关联上界定理）**：
    若 `(P, S)` 满足 `K_{t,2}`-free（`1 ≤ t`），且在 `S` 上存在边集 `E_S`（每条边两端点互异且属于 `S`），
    使得对每个点 `p ∈ P`，对偶超边 `p* = {A ∈ S : p ∈ A}` 至少诱导 `α * |p*| - τ` 条 `E_S` 中的边（`α > 0`），
    则总关联数满足 `∑ A ∈ S, |P ∩ A| ≤ (τ / α) * |P| + ((t - 1) / α) * |E_S|`。
    （特化 `α = 1, τ = 1` 即复原 Keller–Smorodinsky Proposition 1.8 的连通对偶支撑情形。） -/
theorem pyrga_ray_dense_dual_support_kt2_bound {α_pt ρ : Type} (ranges : ρ → α_pt → Prop)
    (P : Finset α_pt) (S : Finset ρ) (E_S : Finset (ρ × ρ))
    (t : ℕ) (ht : 1 ≤ t) (α τ : ℝ) (hα : 0 < α)
    (h_kt2 : IsKt2FreeOn ranges P t S)
    (h_edges : ∀ e ∈ E_S, e.1 ∈ S ∧ e.2 ∈ S ∧ e.1 ≠ e.2)
    (h_dense : ∀ p ∈ P,
      α * ((S.filter (fun A => ranges A p)).card : ℝ) - τ ≤
        ((E_S.filter (fun e => ranges e.1 p ∧ ranges e.2 p)).card : ℝ)) :
    (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) ≤
      (τ / α) * (P.card : ℝ) + (((t - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ) := by
  classical
  -- 第一步：样本点与范围的关联双计数恒等式
  have h_inc_eq : (∑ A ∈ S, (P.filter (ranges A)).card) =
      ∑ p ∈ P, (S.filter (fun A => ranges A p)).card := by
    simp only [Finset.card_filter]
    exact Finset.sum_comm
  -- 第二步：对偶支撑边在各对偶超边中的出现次数双计数上界
  have h_edge_eq : (∑ p ∈ P, (E_S.filter (fun e => ranges e.1 p ∧ ranges e.2 p)).card) =
      ∑ e ∈ E_S, (P.filter (fun p => ranges e.1 p ∧ ranges e.2 p)).card := by
    simp only [Finset.card_filter]
    exact Finset.sum_comm
  have h_edge_ub_nat : (∑ p ∈ P, (E_S.filter (fun e => ranges e.1 p ∧ ranges e.2 p)).card) ≤
      E_S.card * (t - 1) := by
    rw [h_edge_eq]
    calc (∑ e ∈ E_S, (P.filter (fun p => ranges e.1 p ∧ ranges e.2 p)).card)
        ≤ ∑ _e ∈ E_S, (t - 1) := by
          apply Finset.sum_le_sum
          intro e he
          obtain ⟨he1, he2, hne⟩ := h_edges e he
          have hlt := h_kt2 e.1 he1 e.2 he2 hne
          omega
      _ = E_S.card * (t - 1) := by rw [Finset.sum_const, smul_eq_mul]
  -- 第三步：在 ℝ 上对 p ∈ P 求和并除以 α > 0
  have h_sum_dense : (∑ p ∈ P, (α * ((S.filter (fun A => ranges A p)).card : ℝ) - τ)) ≤
      ∑ p ∈ P, ((E_S.filter (fun e => ranges e.1 p ∧ ranges e.2 p)).card : ℝ) :=
    Finset.sum_le_sum h_dense
  have h_lhs_rw : (∑ p ∈ P, (α * ((S.filter (fun A => ranges A p)).card : ℝ) - τ)) =
      α * (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) - (P.card : ℝ) * τ := by
    rw [Finset.sum_sub_distrib, ← Finset.mul_sum, Finset.sum_const, nsmul_eq_mul]
    have h_cast : (∑ p ∈ P, ((S.filter (fun A => ranges A p)).card : ℝ)) =
        (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) := by
      exact_mod_cast h_inc_eq.symm
    rw [h_cast]
  have h_rhs_ub : (∑ p ∈ P, ((E_S.filter (fun e => ranges e.1 p ∧ ranges e.2 p)).card : ℝ)) ≤
      (E_S.card : ℝ) * ((t - 1 : ℕ) : ℝ) := by
    exact_mod_cast h_edge_ub_nat
  have h_mul_target : α * ((τ / α) * (P.card : ℝ) + (((t - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ)) =
      (P.card : ℝ) * τ + (E_S.card : ℝ) * ((t - 1 : ℕ) : ℝ) := by
    field_simp [hα.ne']
  have h_α_le : α * (∑ A ∈ S, ((P.filter (ranges A)).card : ℝ)) ≤
      α * ((τ / α) * (P.card : ℝ) + (((t - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ)) := by
    linarith
  exact le_of_mul_le_mul_left h_α_le hα

/-- 从基数至少为 `n` 的 `Finset (Fin k)` 中提取严格递增的 `n` 元下标映射。 -/
private theorem finset_strictMono_extract {k : ℕ} :
    ∀ (n : ℕ) (F : Finset (Fin k)), n ≤ F.card →
      ∃ f : Fin n → Fin k, StrictMono f ∧ ∀ i : Fin n, f i ∈ F
  | 0, _, _ => ⟨Fin.elim0, fun i => Fin.elim0 i, fun i => Fin.elim0 i⟩
  | n + 1, F, hcard => by
    have hne : F.Nonempty := Finset.card_pos.mp (by omega)
    let m0 := F.min' hne
    have hm0 : m0 ∈ F := Finset.min'_mem F hne
    let F' := F.erase m0
    have hcard' : n ≤ F'.card := by
      have hc := Finset.card_erase_of_mem hm0
      dsimp [F']
      omega
    obtain ⟨f', hf'_mono, hf'_mem⟩ := finset_strictMono_extract n F' hcard'
    let f (i : Fin (n + 1)) : Fin k :=
      if h : i.1 = 0 then m0 else f' ⟨i.1 - 1, by omega⟩
    refine ⟨f, ?_, ?_⟩
    · intro i j hij
      dsimp only [f]
      by_cases hi : i.1 = 0
      · have hj : j.1 ≠ 0 := by rw [Fin.lt_def] at hij; omega
        simp only [hi, hj, ↓reduceDIte]
        have hmem' := Finset.mem_erase.mp (hf'_mem ⟨j.1 - 1, by omega⟩)
        have hle : m0 ≤ f' ⟨j.1 - 1, by omega⟩ := Finset.min'_le F _ hmem'.2
        exact lt_of_le_of_ne hle (Ne.symm hmem'.1)
      · have hj : j.1 ≠ 0 := by rw [Fin.lt_def] at hij; omega
        simp only [hi, hj, ↓reduceDIte]
        apply hf'_mono
        rw [Fin.lt_def] at hij ⊢
        dsimp
        omega
    · intro i
      dsimp only [f]
      by_cases hi : i.1 = 0
      · simp only [hi, ↓reduceDIte]; exact hm0
      · simp only [hi, ↓reduceDIte]; exact Finset.mem_of_mem_erase (hf'_mem ⟨i.1 - 1, by omega⟩)

/-- **定理 D（阶 `3` Davenport–Schinzel 序列诱导 `ABABA`-free 超图的严格对偶支撑超线性下界定理）**：
    设序列 `u : Fin (k + 1) → Fin m` 无相邻相同符号，且不含长度为 `5` 的交替子序列 `(a, b, a, b, a)`。
    定义原始超图 `H = (Fin k, Fin m)` 的关联关系为 `inc v r ↔ (u r.castSucc = v ∨ u r.succ = v)`。则：
    1. 原始超图严格是 `ABABA`-free 的（故由 Ackerman–Keszegh–Pálvölgyi 引理可由 `3`-相交下图像实现）；
    2. 对 `Fin m` 上任何覆盖全部双元对偶超边 `{u r.castSucc, u r.succ}` 的无向边集 `E_sup`，必有 `k ≤ 8 * E_sup.card`！
    代入 Hart–Sharir 的 `k + 1 = λ₃(m) = Θ(m α(m))` 即严格证明 `3`-相交下图像超图的严格连通对偶支撑边数 `≥ Ω(m α(m))`。 -/
theorem ds3_ababa_free_dual_support_lower_bound {m k : ℕ}
    (u : Fin (k + 1) → Fin m)
    (_h_adj : ∀ r : Fin k, u r.castSucc ≠ u r.succ)
    (h_no_ababa : ¬ ∃ (a b : Fin m) (idx : Fin 5 → Fin (k + 1)),
      StrictMono idx ∧
      u (idx 0) = a ∧ u (idx 1) = b ∧ u (idx 2) = a ∧ u (idx 3) = b ∧ u (idx 4) = a) :
    let inc (v : Fin m) (r : Fin k) : Prop := u r.castSucc = v ∨ u r.succ = v
    (¬ ∃ (a b : Fin m) (r : Fin 5 → Fin k),
      StrictMono r ∧
      (inc a (r 0) ∧ ¬ inc b (r 0)) ∧
      (inc b (r 1) ∧ ¬ inc a (r 1)) ∧
      (inc a (r 2) ∧ ¬ inc b (r 2)) ∧
      (inc b (r 3) ∧ ¬ inc a (r 3)) ∧
      (inc a (r 4) ∧ ¬ inc b (r 4))) ∧
    (∀ E_sup : Finset (Fin m × Fin m),
      (∀ r : Fin k, ∃ e ∈ E_sup,
        (e.1 = u r.castSucc ∧ e.2 = u r.succ) ∨ (e.1 = u r.succ ∧ e.2 = u r.castSucc)) →
      k ≤ 8 * E_sup.card) := by
  classical
  dsimp only
  constructor
  · -- 第一部分：证明诱导原始超图是 ABABA-free 的
    rintro ⟨a, b, r, hr_mono, h0, h1, h2, h3, h4⟩
    have hab : a ≠ b := fun h => h0.2 (h ▸ h0.1)
    have h_pick : ∀ q : Fin 5, ∃ idx_q : Fin (k + 1),
        (idx_q = (r q).castSucc ∨ idx_q = (r q).succ) ∧
        u idx_q = (if q.1 % 2 = 0 then a else b) := by
      intro q
      match q with
      | ⟨0, _⟩ =>
        rcases h0.1 with h | h
        · exact ⟨(r 0).castSucc, Or.inl rfl, h⟩
        · exact ⟨(r 0).succ, Or.inr rfl, h⟩
      | ⟨1, _⟩ =>
        rcases h1.1 with h | h
        · exact ⟨(r 1).castSucc, Or.inl rfl, h⟩
        · exact ⟨(r 1).succ, Or.inr rfl, h⟩
      | ⟨2, hlt⟩ =>
        have h2' : u (r ⟨2, hlt⟩).castSucc = a ∨ u (r ⟨2, hlt⟩).succ = a := h2.1
        rcases h2' with h | h
        · exact ⟨(r ⟨2, hlt⟩).castSucc, Or.inl rfl, by simpa using h⟩
        · exact ⟨(r ⟨2, hlt⟩).succ, Or.inr rfl, by simpa using h⟩
      | ⟨3, hlt⟩ =>
        have h3' : u (r ⟨3, hlt⟩).castSucc = b ∨ u (r ⟨3, hlt⟩).succ = b := h3.1
        rcases h3' with h | h
        · exact ⟨(r ⟨3, hlt⟩).castSucc, Or.inl rfl, by simpa using h⟩
        · exact ⟨(r ⟨3, hlt⟩).succ, Or.inr rfl, by simpa using h⟩
      | ⟨4, hlt⟩ =>
        have h4' : u (r ⟨4, hlt⟩).castSucc = a ∨ u (r ⟨4, hlt⟩).succ = a := h4.1
        rcases h4' with h | h
        · exact ⟨(r ⟨4, hlt⟩).castSucc, Or.inl rfl, by simpa using h⟩
        · exact ⟨(r ⟨4, hlt⟩).succ, Or.inr rfl, by simpa using h⟩
    let idx (q : Fin 5) : Fin (k + 1) := Classical.choose (h_pick q)
    have h_spec : ∀ q : Fin 5,
        (idx q = (r q).castSucc ∨ idx q = (r q).succ) ∧
        u (idx q) = (if q.1 % 2 = 0 then a else b) :=
      fun q => Classical.choose_spec (h_pick q)
    have h_idx_mono : StrictMono idx := by
      intro q1 q2 hlt
      have hr_lt : (r q1).1 < (r q2).1 := hr_mono hlt
      have h_b1 : (idx q1).1 ≤ (r q1).1 + 1 := by
        rcases (h_spec q1).1 with h | h <;> simp [h]
      have h_b2 : (r q2).1 ≤ (idx q2).1 := by
        rcases (h_spec q2).1 with h | h <;> simp [h]
      by_cases h_step : (r q1).1 + 2 ≤ (r q2).1
      · rw [Fin.lt_def]; omega
      · -- 此时 (r q2).1 = (r q1).1 + 1，且由 q1 < q2 ≤ 4 及严格单调知必有 q2.1 = q1.1 + 1（奇偶不同）
        have hq_adj : q2.1 = q1.1 + 1 := by
          by_contra hne_adj
          have hq_gap : q1.1 + 2 ≤ q2.1 := by omega
          let q_mid : Fin 5 := ⟨q1.1 + 1, by omega⟩
          have h1m : (r q1).1 < (r q_mid).1 := hr_mono (by rw [Fin.lt_def]; dsimp [q_mid]; omega)
          have hm2 : (r q_mid).1 < (r q2).1 := hr_mono (by rw [Fin.lt_def]; dsimp [q_mid]; omega)
          omega
        have h_u_ne : u (idx q1) ≠ u (idx q2) := by
          rw [(h_spec q1).2, (h_spec q2).2, hq_adj]
          by_cases hev : q1.1 % 2 = 0
          · have hodd : (q1.1 + 1) % 2 ≠ 0 := by omega
            simp [hev, hodd, hab]
          · have hev2 : (q1.1 + 1) % 2 = 0 := by omega
            simp [hev, hev2, Ne.symm hab]
        have h_idx_ne : (idx q1).1 ≠ (idx q2).1 := fun h => h_u_ne (congrArg u (Fin.ext h))
        rw [Fin.lt_def]; omega
    exact h_no_ababa ⟨a, b, idx, h_idx_mono,
      (h_spec 0).2, (h_spec 1).2, (h_spec 2).2, (h_spec 3).2, (h_spec 4).2⟩
  · -- 第二部分：由纤维鸽巢原理与 5 个不相交偶下标块证明 k ≤ 8 * E_sup.card
    intro E_sup h_cov
    by_contra! h_gt
    let pickE (r : Fin k) : Fin m × Fin m := Classical.choose (h_cov r)
    have h_pick_spec : ∀ r : Fin k, pickE r ∈ E_sup ∧
        (((pickE r).1 = u r.castSucc ∧ (pickE r).2 = u r.succ) ∨
         ((pickE r).1 = u r.succ ∧ (pickE r).2 = u r.castSucc)) :=
      fun r => Classical.choose_spec (h_cov r)
    have h_sum_fib : (∑ e ∈ E_sup, (Finset.univ.filter (fun r : Fin k => pickE r = e)).card) = k := by
      simp only [Finset.card_filter]
      rw [Finset.sum_comm]
      have h_each : ∀ r : Fin k, (∑ e ∈ E_sup, if pickE r = e then 1 else 0) = 1 := by
        intro r
        rw [← Finset.card_filter]
        have h_sing : E_sup.filter (fun e => pickE r = e) = {pickE r} := by
          ext e
          simp only [Finset.mem_filter, Finset.mem_singleton]
          exact ⟨fun h => h.2.symm, fun h => ⟨h ▸ (h_pick_spec r).1, h.symm⟩⟩
        rw [h_sing, Finset.card_singleton]
      simp only [h_each, Finset.sum_const, Finset.card_univ, Fintype.card_fin, smul_eq_mul, mul_one]
    have h_has_9 : ∃ e ∈ E_sup, 9 ≤ (Finset.univ.filter (fun r : Fin k => pickE r = e)).card := by
      by_contra! h_all8
      have h_le : (∑ e ∈ E_sup, (Finset.univ.filter (fun r : Fin k => pickE r = e)).card) ≤
          8 * E_sup.card := by
        calc (∑ e ∈ E_sup, (Finset.univ.filter (fun r : Fin k => pickE r = e)).card)
            ≤ ∑ _e ∈ E_sup, 8 := Finset.sum_le_sum (fun e he => by have := h_all8 e he; omega)
          _ = E_sup.card * 8 := by rw [Finset.sum_const, smul_eq_mul]
          _ = 8 * E_sup.card := Nat.mul_comm _ _
      omega
    obtain ⟨e0, _, h9⟩ := h_has_9
    obtain ⟨f, hf_mono, hf_mem⟩ := finset_strictMono_extract 9
      (Finset.univ.filter (fun r : Fin k => pickE r = e0)) h9
    let a := e0.1
    let b := e0.2
    have h_blk : ∀ q : Fin 5, ∃ idx_q : Fin (k + 1),
        (idx_q = (f ⟨2 * q.1, by omega⟩).castSucc ∨ idx_q = (f ⟨2 * q.1, by omega⟩).succ) ∧
        u idx_q = (if q.1 % 2 = 0 then a else b) := by
      intro q
      let rq := f ⟨2 * q.1, by omega⟩
      have heq : pickE rq = e0 := (Finset.mem_filter.mp (hf_mem ⟨2 * q.1, by omega⟩)).2
      have hor := heq ▸ (h_pick_spec rq).2
      by_cases hev : q.1 % 2 = 0
      · simp only [hev, ↓reduceIte]
        rcases hor with ⟨h1, _⟩ | ⟨h1, _⟩
        · exact ⟨rq.castSucc, Or.inl rfl, h1.symm⟩
        · exact ⟨rq.succ, Or.inr rfl, h1.symm⟩
      · simp only [hev, ↓reduceIte]
        rcases hor with ⟨_, h2⟩ | ⟨_, h2⟩
        · exact ⟨rq.succ, Or.inr rfl, h2.symm⟩
        · exact ⟨rq.castSucc, Or.inl rfl, h2.symm⟩
    let idx (q : Fin 5) : Fin (k + 1) := Classical.choose (h_blk q)
    have h_b_spec : ∀ q : Fin 5,
        (idx q = (f ⟨2 * q.1, by omega⟩).castSucc ∨ idx q = (f ⟨2 * q.1, by omega⟩).succ) ∧
        u (idx q) = (if q.1 % 2 = 0 then a else b) :=
      fun q => Classical.choose_spec (h_blk q)
    have h_mono : StrictMono idx := by
      intro q1 q2 hlt
      have h1 : (f ⟨2 * q1.1, by omega⟩).1 < (f ⟨2 * q1.1 + 1, by omega⟩).1 :=
        hf_mono (by rw [Fin.lt_def]; dsimp; omega)
      have h2 : (f ⟨2 * q1.1 + 1, by omega⟩).1 < (f ⟨2 * q2.1, by omega⟩).1 :=
        hf_mono (by rw [Fin.lt_def]; dsimp; omega)
      have hb1 : (idx q1).1 ≤ (f ⟨2 * q1.1, by omega⟩).1 + 1 := by
        rcases (h_b_spec q1).1 with h | h <;> simp [h]
      have hb2 : (f ⟨2 * q2.1, by omega⟩).1 ≤ (idx q2).1 := by
        rcases (h_b_spec q2).1 with h | h <;> simp [h]
      rw [Fin.lt_def]; omega
    exact h_no_ababa ⟨a, b, idx, h_mono,
      (h_b_spec 0).2, (h_b_spec 1).2, (h_b_spec 2).2, (h_b_spec 3).2, (h_b_spec 4).2⟩

/-- 列表相邻元素互异谓词（Davenport–Schinzel 序列第一公理）。 -/
def NoAdjDup {β : Type} : List β → Prop
  | [] => True
  | [_] => True
  | x :: y :: rest => x ≠ y ∧ NoAdjDup (y :: rest)

/-- 散列子序列谓词：`pat` 按顺序（不必相邻）出现在 `l` 中。 -/
def IsScatteredSubseq {β : Type} : List β → List β → Prop
  | [], _ => True
  | _ :: _, [] => False
  | a :: as, b :: bs => (a = b ∧ IsScatteredSubseq as bs) ∨ IsScatteredSubseq (a :: as) bs

/-- 连续相等元素收缩去重函数。 -/
def dedupAdj {β : Type} [DecidableEq β] : List β → List β
  | [] => []
  | [x] => [x]
  | x :: y :: rest => if x = y then dedupAdj (y :: rest) else x :: dedupAdj (y :: rest)

/-- 由两个符号交替构成的固定长度列表：`[a, b, a, b, ...]`。 -/
def altTwoList {β : Type} (a b : β) : ℕ → List β
  | 0 => []
  | k + 1 => a :: altTwoList b a k

private theorem dedupAdj_cons_head {β : Type} [DecidableEq β] (y : β) :
    ∀ rest : List β, ∃ tl : List β, dedupAdj (y :: rest) = y :: tl
  | [] => ⟨[], rfl⟩
  | z :: zs => by
    obtain ⟨tl, htl⟩ := dedupAdj_cons_head z zs
    dsimp only [dedupAdj]
    split_ifs with hyz
    · subst hyz; exact ⟨tl, htl⟩
    · exact ⟨z :: tl, congrArg (y :: ·) htl⟩

private theorem dedupAdj_noAdjDup {β : Type} [DecidableEq β] :
    ∀ l : List β, NoAdjDup (dedupAdj l)
  | [] => trivial
  | [_] => trivial
  | x :: y :: rest => by
    have ih := dedupAdj_noAdjDup (y :: rest)
    dsimp only [dedupAdj]
    split_ifs with hxy
    · exact ih
    · obtain ⟨tl, htl⟩ := dedupAdj_cons_head y rest
      rw [htl] at ih ⊢
      exact ⟨hxy, ih⟩

private theorem isScatteredSubseq_refl {β : Type} :
    ∀ l : List β, IsScatteredSubseq l l
  | [] => trivial
  | _x :: xs => Or.inl ⟨rfl, isScatteredSubseq_refl xs⟩

private theorem isScatteredSubseq_cons_right {β : Type} {p : List β} (b : β) {bs : List β}
    (h : IsScatteredSubseq p bs) : IsScatteredSubseq p (b :: bs) := by
  cases p with
  | nil => exact trivial
  | cons a as => exact Or.inr h

private theorem isScatteredSubseq_trans {β : Type} :
    ∀ {l1 l2 l3 : List β}, IsScatteredSubseq l1 l2 → IsScatteredSubseq l2 l3 → IsScatteredSubseq l1 l3
  | [], _, _, _, _ => by simp [IsScatteredSubseq]
  | _ :: _, [], _, h12, _ => nomatch h12
  | _ :: _, _ :: _, [], _, h23 => nomatch h23
  | a :: as, b :: bs, c :: cs, h12, h23 => by
    rcases h23 with ⟨rfl, h_bs_cs⟩ | h_bbs_cs
    · rcases h12 with ⟨rfl, h_as_bs⟩ | h_aas_bs
      · exact Or.inl ⟨rfl, isScatteredSubseq_trans h_as_bs h_bs_cs⟩
      · exact Or.inr (isScatteredSubseq_trans h_aas_bs h_bs_cs)
    · exact Or.inr (isScatteredSubseq_trans h12 h_bbs_cs)

private theorem dedupAdj_subseq {β : Type} [DecidableEq β] :
    ∀ l : List β, IsScatteredSubseq (dedupAdj l) l
  | [] => trivial
  | [_x] => Or.inl ⟨rfl, trivial⟩
  | x :: y :: rest => by
    have ih := dedupAdj_subseq (y :: rest)
    dsimp only [dedupAdj]
    split_ifs with hxy
    · exact isScatteredSubseq_cons_right x ih
    · exact Or.inl ⟨rfl, ih⟩

private theorem altTwoList_drop_last_subseq {β : Type} :
    ∀ (a b : β) (k : ℕ), IsScatteredSubseq (altTwoList a b k) (altTwoList a b (k + 1))
  | _, _, 0 => trivial
  | a, b, k + 1 => Or.inl ⟨rfl, altTwoList_drop_last_subseq b a k⟩

private theorem altTwoList_drop_first_subseq {β : Type} (a b : β) (k : ℕ) :
    IsScatteredSubseq (altTwoList b a k) (altTwoList a b (k + 1)) :=
  isScatteredSubseq_cons_right a (isScatteredSubseq_refl (altTwoList b a k))

/-- 散列子序列在 `List.map` 下的逆向提取引理（同时保持原列表的 `Pairwise` 严格序与成员性质）。 -/
private theorem subseq_map_extract {α β : Type} (f : α → β) :
    ∀ {pat : List β} {L : List α}, IsScatteredSubseq pat (L.map f) →
      ∃ sub : List α, IsScatteredSubseq sub L ∧ sub.map f = pat
  | [], _, _ => ⟨[], by simp [IsScatteredSubseq], rfl⟩
  | _ :: _, [], h => nomatch h
  | a :: as, x :: xs, h => by
    rcases h with ⟨hfx, h_rest⟩ | h_skip
    · obtain ⟨sub', h_sub', h_map'⟩ := subseq_map_extract f h_rest
      exact ⟨x :: sub', Or.inl ⟨rfl, h_sub'⟩, by simp [h_map', hfx]⟩
    · obtain ⟨sub', h_sub', h_map'⟩ := subseq_map_extract f h_skip
      exact ⟨sub', isScatteredSubseq_cons_right x h_sub', h_map'⟩

private theorem subseq_mem {α : Type} :
    ∀ {sub L : List α}, IsScatteredSubseq sub L → ∀ x ∈ sub, x ∈ L
  | [], _, _, _, hx => nomatch hx
  | _ :: _, [], h, _, _ => nomatch h
  | a :: as, b :: bs, h, x, hx => by
    rcases h with ⟨rfl, h_rest⟩ | h_skip
    · rcases List.mem_cons.mp hx with rfl | h_in
      · exact List.mem_cons_self ..
      · exact List.mem_cons_of_mem a (subseq_mem h_rest x h_in)
    · exact List.mem_cons_of_mem b (subseq_mem h_skip x hx)

private theorem subseq_pairwise {α : Type} {R : α → α → Prop} :
    ∀ {sub L : List α}, IsScatteredSubseq sub L → L.Pairwise R → sub.Pairwise R
  | [], _, _, _ => List.Pairwise.nil
  | _ :: _, [], h, _ => nomatch h
  | a :: as, b :: bs, h, hpw => by
    obtain ⟨hb_all, hbs_pw⟩ := List.pairwise_cons.mp hpw
    rcases h with ⟨rfl, h_rest⟩ | h_skip
    · refine List.pairwise_cons.mpr ⟨?_, subseq_pairwise h_rest hbs_pw⟩
      intro y hy
      exact hb_all y (subseq_mem h_rest y hy)
    · exact subseq_pairwise h_skip hbs_pw

/-- 一维布尔序列前缀 `1` 计数器。 -/
private def prefCnt (f : ℕ → Bool) : ℕ → ℕ
  | 0 => 0
  | k + 1 => prefCnt f k + (if f k then 1 else 0)

/-- 仅在前缀计数为 `t` 的正整数倍处保留 `1` 的列 `t`-稀疏化函数。 -/
private def thinHit (t : ℕ) (f : ℕ → Bool) (k : ℕ) : Bool :=
  f k && decide (t ∣ prefCnt f (k + 1))

private def thinPrefCnt (t : ℕ) (f : ℕ → Bool) : ℕ → ℕ
  | 0 => 0
  | k + 1 => thinPrefCnt t f k + (if thinHit t f k then 1 else 0)

private theorem thinPrefCnt_eq_div (t : ℕ) (ht : 1 ≤ t) (f : ℕ → Bool) :
    ∀ N : ℕ, thinPrefCnt t f N = prefCnt f N / t
  | 0 => by simp [thinPrefCnt, prefCnt]
  | N + 1 => by
    rw [thinPrefCnt, thinPrefCnt_eq_div t ht f N]
    unfold thinHit
    by_cases hfN : f N = true
    · have hc1 : prefCnt f (N + 1) = prefCnt f N + 1 := by simp [prefCnt, hfN]
      rw [hc1]
      let c := prefCnt f N
      let q := c / t
      let r := c % t
      have hdiv : t * q + r = c := Nat.div_add_mod c t
      have hr_lt : r < t := Nat.mod_lt c (by omega)
      by_cases hr_eq : r + 1 = t
      · have h_mult : prefCnt f N + 1 = (prefCnt f N / t + 1) * t := by
          dsimp [c, q] at hdiv; nlinarith
        have hdvd : t ∣ (prefCnt f N + 1) := ⟨prefCnt f N / t + 1, by nlinarith⟩
        have hdvd_b : decide (t ∣ (prefCnt f N + 1)) = true := decide_eq_true hdvd
        rw [hfN, hdvd_b]
        simp only [Bool.and_self, ↓reduceIte]
        rw [h_mult, Nat.mul_div_cancel _ (by omega)]
      · have hr1_lt : r + 1 < t := by omega
        have h_ndvd : ¬ (t ∣ (prefCnt f N + 1)) := by
          rintro ⟨k, hk⟩
          by_cases hkq : k ≤ q
          · have hm : t * k ≤ t * (prefCnt f N / t) := Nat.mul_le_mul_left t hkq
            dsimp [c, q, r] at hdiv hm
            omega
          · have hkq' : q + 1 ≤ k := by omega
            have hm : t * (prefCnt f N / t) + t ≤ t * k := by
              simpa [q, Nat.mul_add, mul_one] using Nat.mul_le_mul_left t hkq'
            dsimp [c, q, r] at hdiv hr1_lt
            omega
        have h_ndvd_b : decide (t ∣ (prefCnt f N + 1)) = false := decide_eq_false h_ndvd
        rw [hfN, h_ndvd_b]
        simp only [Bool.and_false, Bool.false_eq_true, ↓reduceIte, add_zero]
        have h_decomp : prefCnt f N + 1 = (r + 1) + t * (prefCnt f N / t) := by
          dsimp [c, q] at hdiv; omega
        rw [h_decomp, Nat.add_mul_div_left _ _ (by omega), Nat.div_eq_of_lt hr1_lt, zero_add]
    · have hfN' : f N = false := Bool.eq_false_iff.mpr hfN
      simp [prefCnt, hfN']

private theorem prefCnt_eq_card_range (f : ℕ → Bool) :
    ∀ N : ℕ, prefCnt f N = ((Finset.range N).filter (fun i => f i = true)).card
  | 0 => by simp [prefCnt]
  | N + 1 => by
    rw [prefCnt, prefCnt_eq_card_range f N, Finset.range_add_one, Finset.filter_insert]
    by_cases hf : f N = true
    · simp only [hf, ↓reduceIte]
      rw [Finset.card_insert_of_notMem (by simp)]
    · have hf' : f N = false := Bool.eq_false_iff.mpr hf
      simp [hf']

/-- 矩阵列前缀秩：第 `c` 列在行 `0..r` 中的 `1` 的个数。 -/
def colRank {n m : ℕ} (M : Fin n → Fin m → Bool) (r : Fin n) (c : Fin m) : ℕ :=
  (Finset.univ.filter (fun r' : Fin n => r' ≤ r ∧ M r' c = true)).card

/-- 矩阵列 `t`-稀疏化：在每列中仅保留第 `t, 2t, 3t, ...` 个 `1`。 -/
def thinMatrix {n m : ℕ} (t : ℕ) (M : Fin n → Fin m → Bool) (r : Fin n) (c : Fin m) : Bool :=
  M r c && decide (t ∣ colRank M r c)

private theorem colRank_eq_prefCnt {n m : ℕ} (M : Fin n → Fin m → Bool) (r : Fin n) (c : Fin m) :
    let f (i : ℕ) : Bool := if h : i < n then M ⟨i, h⟩ c else false
    colRank M r c = prefCnt f (r.1 + 1) := by
  intro f
  rw [prefCnt_eq_card_range]
  unfold colRank
  let toNat (r' : Fin n) : ℕ := r'.1
  have h_inj : Function.Injective toNat := fun a b h => Fin.ext h
  rw [← Finset.card_image_of_injective _ h_inj]
  congr 1
  ext k
  simp only [toNat, Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, Finset.mem_range]
  constructor
  · rintro ⟨r', ⟨hr_le, hMr⟩, rfl⟩
    have hlt : r'.1 < r.1 + 1 := by rw [Fin.le_def] at hr_le; omega
    exact ⟨hlt, by dsimp [f]; simp [r'.2, hMr]⟩
  · rintro ⟨hk_lt, hfk⟩
    have hk_n : k < n := by omega
    dsimp [f] at hfk
    simp only [hk_n, ↓reduceDIte] at hfk
    exact ⟨⟨k, hk_n⟩, ⟨by rw [Fin.le_def]; dsimp; omega, hfk⟩, rfl⟩

/-- 同一列 `c` 中两个稀疏保留行 `r1 < r2` 之间的行数间隙 `≥ t` 且存在非共同覆盖证人行。 -/
private theorem thinMatrix_gap_and_witness {n m : ℕ} (t : ℕ) (_ht : 1 ≤ t)
    (M : Fin n → Fin m → Bool) (r1 r2 : Fin n) (c : Fin m)
    (hr_lt : r1 < r2)
    (h1 : thinMatrix t M r1 c = true) (h2 : thinMatrix t M r2 c = true) :
    r1.1 + t ≤ r2.1 ∧
      (∀ c' : Fin m, (Finset.univ.filter (fun r : Fin n => M r c && M r c')).card < t →
        ∃ z : Fin n, r1 < z ∧ z ≤ r2 ∧ M z c = true ∧ M z c' = false) := by
  classical
  have ⟨hM1, hd1⟩ : M r1 c = true ∧ (t ∣ colRank M r1 c) := by
    simpa [thinMatrix] using h1
  have ⟨hM2, hd2⟩ : M r2 c = true ∧ (t ∣ colRank M r2 c) := by
    simpa [thinMatrix] using h2
  let Seg : Finset (Fin n) := Finset.univ.filter (fun r : Fin n => r1 < r ∧ r ≤ r2 ∧ M r c = true)
  let Pre1 : Finset (Fin n) := Finset.univ.filter (fun r : Fin n => r ≤ r1 ∧ M r c = true)
  let Pre2 : Finset (Fin n) := Finset.univ.filter (fun r : Fin n => r ≤ r2 ∧ M r c = true)
  have h_union : Pre2 = Pre1 ∪ Seg := by
    ext r
    simp only [Pre2, Pre1, Seg, Finset.mem_union, Finset.mem_filter, Finset.mem_univ, true_and]
    constructor
    · intro ⟨hle2, hMr⟩
      by_cases hle1 : r ≤ r1
      · exact Or.inl ⟨hle1, hMr⟩
      · exact Or.inr ⟨lt_of_not_ge hle1, hle2, hMr⟩
    · rintro (⟨hle1, hMr⟩ | ⟨_, hle2, hMr⟩)
      · exact ⟨le_trans hle1 hr_lt.le, hMr⟩
      · exact ⟨hle2, hMr⟩
  have h_disj : Disjoint Pre1 Seg := by
    rw [Finset.disjoint_left]
    intro r hr1 hr2
    have a1 := (Finset.mem_filter.mp hr1).2.1
    have a2 := (Finset.mem_filter.mp hr2).2.1
    exact not_lt_of_ge a1 a2
  have h_rank_add : colRank M r2 c = colRank M r1 c + Seg.card := by
    change Pre2.card = Pre1.card + Seg.card
    rw [h_union, Finset.card_union_of_disjoint h_disj]
  have hr2_mem : r2 ∈ Seg := Finset.mem_filter.mpr ⟨Finset.mem_univ _, hr_lt, le_rfl, hM2⟩
  have hSeg_pos : 0 < Seg.card := Finset.card_pos.mpr ⟨r2, hr2_mem⟩
  have hSeg_ge_t : t ≤ Seg.card := by
    obtain ⟨q1, hq1⟩ := hd1
    obtain ⟨q2, hq2⟩ := hd2
    have hq_lt : q1 < q2 := by nlinarith
    have hq_ge : q1 + 1 ≤ q2 := by omega
    nlinarith
  constructor
  · -- 将 Seg 单射映入 Finset.range (r2.1 - r1.1) 从而导出 Seg.card ≤ r2.1 - r1.1
    let shiftIdx (r : Fin n) : ℕ := r.1 - (r1.1 + 1)
    have h_inj_on : Set.InjOn shiftIdx (Seg : Set (Fin n)) := by
      intro a ha b hb heq
      have ha1 : r1.1 < a.1 := (Finset.mem_filter.mp ha).2.1
      have hb1 : r1.1 < b.1 := (Finset.mem_filter.mp hb).2.1
      dsimp [shiftIdx] at heq
      exact Fin.ext (by omega)
    have h_sub_rng : Seg.image shiftIdx ⊆ Finset.range (r2.1 - r1.1) := by
      intro k hk
      obtain ⟨a, ha, rfl⟩ := Finset.mem_image.mp hk
      have ha1 : r1.1 < a.1 := (Finset.mem_filter.mp ha).2.1
      have ha2 : a.1 ≤ r2.1 := (Finset.mem_filter.mp ha).2.2.1
      rw [Finset.mem_range]
      dsimp [shiftIdx]
      omega
    have h_card_le : Seg.card ≤ r2.1 - r1.1 := by
      calc Seg.card
          = (Seg.image shiftIdx).card := (Finset.card_image_of_injOn h_inj_on).symm
        _ ≤ (Finset.range (r2.1 - r1.1)).card := Finset.card_le_card h_sub_rng
        _ = r2.1 - r1.1 := Finset.card_range _
    omega
  · -- 由 K_{t, 2}-free 导出在 Seg ⊆ (r1, r2] 中必存在 M z c' = false 的行 z
    intro c' h_kt2
    by_contra! h_all_true
    have h_sub : Seg ⊆ Finset.univ.filter (fun r : Fin n => M r c && M r c') := by
      intro z hz
      obtain ⟨_, ⟨hz1, hz2, hMz⟩⟩ := Finset.mem_filter.mp hz
      have hMz' : M z c' = true := by
        cases hval : M z c'
        · exfalso; exact h_all_true z hz1 hz2 hMz hval
        · rfl
      exact Finset.mem_filter.mpr ⟨Finset.mem_univ _, by simp [hMz, hMz']⟩
    have h_le := Finset.card_le_card h_sub
    omega

/-- 相邻相同列号的伸缩距离引理：每消除一个相邻重复列号，行坐标至少跨越 `t` 行。 -/
private theorem dedup_gap_telescope {n m : ℕ} (t : ℕ) :
    ∀ (p : Fin n × Fin m) (rest : List (Fin n × Fin m)),
      (p :: rest).Pairwise (fun a b => a.1.1 ≤ b.1.1 ∧ (a.2 = b.2 → a.1.1 + t ≤ b.1.1)) →
      ∃ last_r : Fin n,
        ((p :: rest).length - (dedupAdj ((p :: rest).map Prod.snd)).length) * t + p.1.1 ≤ last_r.1
  | p, [], _ => ⟨p.1, by simp [dedupAdj]⟩
  | p, q :: qs, hpw => by
    obtain ⟨hp_all, hq_pw⟩ := List.pairwise_cons.mp hpw
    have hpq := hp_all q (List.mem_cons_self ..)
    obtain ⟨last_r, ih⟩ := dedup_gap_telescope t q qs hq_pw
    refine ⟨last_r, ?_⟩
    have h_pos_len : 1 ≤ (dedupAdj ((q :: qs).map Prod.snd)).length := by
      obtain ⟨tl, htl⟩ := dedupAdj_cons_head q.2 (qs.map Prod.snd)
      simp [htl]
    have h_le_len : (dedupAdj ((q :: qs).map Prod.snd)).length ≤ (q :: qs).length := by
      -- 由散列子序列长度单调性或直接归纳可得，此处用辅助不等式
      have h_sub_len : ∀ l : List (Fin m), (dedupAdj l).length ≤ l.length := by
        intro l
        induction l with
        | nil => simp [dedupAdj]
        | cons a as ihl =>
          cases as with
          | nil => simp [dedupAdj]
          | cons b bs =>
            dsimp only [dedupAdj]
            split_ifs <;> simp at ihl ⊢ <;> omega
      simpa using h_sub_len ((q :: qs).map Prod.snd)
    change ((p :: q :: qs).length - (dedupAdj (p.2 :: q.2 :: qs.map Prod.snd)).length) * t + p.1.1 ≤ last_r.1
    dsimp only [dedupAdj]
    split_ifs with heq
    · have hgap := hpq.2 heq
      simp only [List.length_cons, List.map_cons] at ih h_le_len ⊢
      have h_sub_eq : (qs.length + 1 + 1 - (dedupAdj (q.2 :: List.map Prod.snd qs)).length) =
          (qs.length + 1 - (dedupAdj (q.2 :: List.map Prod.snd qs)).length) + 1 := by omega
      rw [h_sub_eq, Nat.add_mul, one_mul]
      omega
    · have hmono := hpq.1
      simp only [List.length_cons, List.map_cons] at ih h_le_len ⊢
      have h_sub_same : (qs.length + 1 + 1 - ((dedupAdj (q.2 :: List.map Prod.snd qs)).length + 1)) =
          qs.length + 1 - (dedupAdj (q.2 :: List.map Prod.snd qs)).length := by omega
      rw [h_sub_same]
      omega

/-- 按行递增、同行内按列严格递减枚举稀疏矩阵的全部 `1` 位置。 -/
def scanThinEntries {n m : ℕ} (t : ℕ) (M : Fin n → Fin m → Bool) : List (Fin n × Fin m) :=
  let rec go : List (Fin n) → List (Fin n × Fin m)
    | [] => []
    | r :: rs =>
      (((List.finRange m).reverse.filter (fun c => thinMatrix t M r c)).map (fun c => (r, c))) ++ go rs
  go (List.finRange n)

/-- 行递增、同行内列递减扫描序的唯一严格单调整数编码键。 -/
private def scanKey {n : ℕ} (m : ℕ) (p : Fin n × Fin m) : ℕ :=
  p.1.1 * m + (m - 1 - p.2.1)

private theorem finRange_pairwise_lt (k : ℕ) : (List.finRange k).Pairwise (· < ·) := by
  rw [List.pairwise_iff_getElem]
  intro i j hi hj hij
  simp [hij]

private theorem scanThinEntries_spec {n m : ℕ} (t : ℕ) (_ht : 1 ≤ t) (M : Fin n → Fin m → Bool) :
    let L := scanThinEntries t M
    L.length = (∑ r : Fin n, (Finset.univ.filter (fun c : Fin m => thinMatrix t M r c = true)).card) ∧
    (∀ p ∈ L, thinMatrix t M p.1 p.2 = true) ∧
    L.Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) := by
  classical
  intro L
  -- 对任意严格递增行列表 rs 归纳证明 go rs 的三条性质
  have h_go : ∀ rs : List (Fin n), rs.Pairwise (· < ·) →
      (scanThinEntries.go t M rs).length =
        (rs.map (fun r => (Finset.univ.filter (fun c : Fin m => thinMatrix t M r c = true)).card)).sum ∧
      (∀ p ∈ scanThinEntries.go t M rs, p.1 ∈ rs ∧ thinMatrix t M p.1 p.2 = true) ∧
      (scanThinEntries.go t M rs).Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) := by
    intro rs hrs_pw
    induction rs with
    | nil =>
      simp [scanThinEntries.go]
    | cons r rs ih =>
      obtain ⟨hr_lt_all, hrs_pw'⟩ := List.pairwise_cons.mp hrs_pw
      obtain ⟨ih_len, ih_mem, ih_pw⟩ := ih hrs_pw'
      let rowL := ((List.finRange m).reverse.filter (fun c => thinMatrix t M r c)).map (fun c => (r, c))
      have h_row_len : rowL.length = (Finset.univ.filter (fun c : Fin m => thinMatrix t M r c = true)).card := by
        dsimp [rowL]
        rw [List.length_map]
        have h_nodup : ((List.finRange m).reverse.filter (fun c => thinMatrix t M r c)).Nodup :=
          (List.nodup_reverse.mpr (List.nodup_finRange m)).filter _
        rw [← List.toFinset_card_of_nodup h_nodup]
        congr 1
        ext c
        simp
      have h_row_mem : ∀ p ∈ rowL, p.1 = r ∧ thinMatrix t M p.1 p.2 = true := by
        intro p hp
        obtain ⟨c, hc, rfl⟩ := List.mem_map.mp hp
        exact ⟨rfl, (List.mem_filter.mp hc).2⟩
      have h_rev_gt : ((List.finRange m).reverse).Pairwise (fun c1 c2 : Fin m => c2 < c1) := by
        rw [List.pairwise_reverse]
        exact finRange_pairwise_lt m
      have h_row_pw : rowL.Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) := by
        dsimp [rowL]
        rw [List.pairwise_map]
        refine ((h_rev_gt).filter _).imp ?_
        intro c1 c2 hgt
        dsimp [scanKey]
        have hc1 : c1.1 < m := c1.2
        have hc2 : c2.1 < m := c2.2
        rw [Fin.lt_def] at hgt
        omega
      dsimp only [scanThinEntries.go]
      refine ⟨?_, ?_, ?_⟩
      · rw [List.length_append, h_row_len, ih_len, List.map_cons, List.sum_cons]
      · intro p hp
        rcases List.mem_append.mp hp with h1 | h2
        · obtain ⟨rfl, hth⟩ := h_row_mem p h1
          exact ⟨List.mem_cons_self .., hth⟩
        · obtain ⟨hin, hth⟩ := ih_mem p h2
          exact ⟨List.mem_cons_of_mem r hin, hth⟩
      · rw [List.pairwise_append]
        refine ⟨h_row_pw, ih_pw, ?_⟩
        intro p1 hp1 p2 hp2
        obtain ⟨hp1_r, _⟩ := h_row_mem p1 hp1
        obtain ⟨hp2_in, _⟩ := ih_mem p2 hp2
        have hr_lt : p1.1 < p2.1 := hp1_r ▸ hr_lt_all p2.1 hp2_in
        dsimp [scanKey]
        have hc1 : p1.2.1 < m := p1.2.2
        have hm_pos : 0 < m := by omega
        have hr_le : p1.1.1 + 1 ≤ p2.1.1 := by rw [Fin.lt_def] at hr_lt; omega
        have h_rem : m - 1 - p1.2.1 < m := by omega
        have h_mul : (p1.1.1 + 1) * m ≤ p2.1.1 * m := Nat.mul_le_mul_right m hr_le
        nlinarith
  obtain ⟨hL_len, hL_mem, hL_pw⟩ := h_go (List.finRange n) (finRange_pairwise_lt n)
  refine ⟨?_, fun p hp => (hL_mem p hp).2, hL_pw⟩
  change (scanThinEntries.go t M (List.finRange n)).length = _
  rw [hL_len]
  -- List.finRange n 上的列表求和等于 Finset.univ 上的求和
  have h_sum_eq : ∀ (g : Fin n → ℕ), ((List.finRange n).map g).sum = ∑ r : Fin n, g r := by
    intro g
    rw [← List.sum_toFinset _ (List.nodup_finRange n)]
    congr 1
    ext r
    simp
  exact h_sum_eq _

/-- 从长度为 `3 * q` 的交替稀疏条目子序列中归纳抽取长度为 `q` 的严格递增诱导交替行序列。 -/
private theorem extract_induced_alternation_from_blocks {n m : ℕ} (t : ℕ) (ht : 1 ≤ t)
    (M : Fin n → Fin m → Bool)
    (h_kt2_pair : ∀ c cur oth : Fin m, cur ≠ oth → c = cur →
      (Finset.univ.filter (fun r : Fin n => M r cur && M r oth)).card < t) :
    ∀ (q : ℕ) (cur oth : Fin m) (sub : List (Fin n × Fin m)),
      (cur < oth ∨ oth < cur) →
      sub.map Prod.snd = altTwoList cur oth (3 * q) →
      sub.Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) →
      (∀ p ∈ sub, thinMatrix t M p.1 p.2 = true) →
      ∃ zL : List (Fin n),
        zL.length = q ∧
        zL.Pairwise (· < ·) ∧
        (∀ x ∈ zL, ∀ p0 ∈ sub.head?, p0.1 < x) ∧
        (∀ k : ℕ, (hk : k < zL.length) →
          if k % 2 = 0 then (M (zL[k]) cur = true ∧ M (zL[k]) oth = false)
          else (M (zL[k]) oth = true ∧ M (zL[k]) cur = false))
  | 0, _, _, _, _, _, _, _ => by
    exact ⟨[], rfl, List.Pairwise.nil, by simp, fun _ hk => (Nat.not_lt_zero _ hk).elim⟩
  | q + 1, cur, oth, sub, h_neq, h_map, h_pw, h_thin => by
    -- 展开前 3 个元素：cur, oth, cur，后接 altTwoList oth cur (3 * q)
    have h_3q : 3 * (q + 1) = (3 * q) + 3 := by ring
    have h_alt_3 : altTwoList cur oth (3 * (q + 1)) = cur :: oth :: cur :: altTwoList oth cur (3 * q) := by
      change altTwoList cur oth (3 * q + 3) = _
      rfl
    rw [h_alt_3] at h_map
    obtain ⟨p0, p1, p2, rest, rfl, hp0_c, hp1_c, hp2_c, h_rest_map⟩ :
        ∃ p0 p1 p2 rest, sub = p0 :: p1 :: p2 :: rest ∧
          p0.2 = cur ∧ p1.2 = oth ∧ p2.2 = cur ∧ rest.map Prod.snd = altTwoList oth cur (3 * q) := by
      cases sub with
      | nil => simp at h_map
      | cons p0 s1 =>
        cases s1 with
        | nil => simp at h_map
        | cons p1 s2 =>
          cases s2 with
          | nil => simp at h_map
          | cons p2 rest =>
            simp only [List.map_cons, List.cons.injEq] at h_map
            exact ⟨p0, p1, p2, rest, rfl, h_map.1, h_map.2.1, h_map.2.2.1, h_map.2.2.2⟩
    obtain ⟨hp0_all, h_pw1⟩ := List.pairwise_cons.mp h_pw
    obtain ⟨hp1_all, h_pw2⟩ := List.pairwise_cons.mp h_pw1
    obtain ⟨hp2_all, h_pw_rest⟩ := List.pairwise_cons.mp h_pw2
    have hk01 : scanKey m p0 < scanKey m p1 := hp0_all p1 (List.mem_cons_self ..)
    have hk12 : scanKey m p1 < scanKey m p2 := hp1_all p2 (List.mem_cons_self ..)
    -- 关键步骤：任何 scanKey a < scanKey b 恒蕴涵 a.1 ≤ b.1，且当 a.2 < b.2 时严格蕴涵 a.1 < b.1！
    have key_row_le : ∀ a b : Fin n × Fin m, scanKey m a < scanKey m b → a.1 ≤ b.1 := by
      intro a b hk
      dsimp [scanKey] at hk
      rw [Fin.le_def]
      by_contra! hgt
      have hge : b.1.1 + 1 ≤ a.1.1 := by omega
      have hmul : b.1.1 * m + m ≤ a.1.1 * m := by
        simpa [Nat.add_mul, one_mul] using Nat.mul_le_mul_right m hge
      have hb_lt : b.2.1 < m := b.2.2
      have hb_rem : m - 1 - b.2.1 < m := by omega
      omega
    have key_row_lt_of_col_lt : ∀ a b : Fin n × Fin m, scanKey m a < scanKey m b → a.2 < b.2 → a.1 < b.1 := by
      intro a b hk hcol
      dsimp [scanKey] at hk
      rw [Fin.lt_def] at hcol ⊢
      have ha_m : a.2.1 < m := a.2.2
      have hb_m : b.2.1 < m := b.2.2
      have hrem : m - 1 - b.2.1 < m - 1 - a.2.1 := by omega
      by_contra! hge
      have hmul : b.1.1 * m ≤ a.1.1 * m := Nat.mul_le_mul_right m hge
      omega
    have hp02_lt : p0.1 < p2.1 := by
      rcases h_neq with h_lt | h_gt
      · have h01 : p0.1 < p1.1 := key_row_lt_of_col_lt p0 p1 hk01 (by rw [hp0_c, hp1_c]; exact h_lt)
        exact lt_of_lt_of_le h01 (key_row_le p1 p2 hk12)
      · have h12 : p1.1 < p2.1 := key_row_lt_of_col_lt p1 p2 hk12 (by rw [hp1_c, hp2_c]; exact h_gt)
        exact lt_of_le_of_lt (key_row_le p0 p1 hk01) h12
    have h_th0 : thinMatrix t M p0.1 cur = true := hp0_c ▸ h_thin p0 (by simp)
    have h_th2 : thinMatrix t M p2.1 cur = true := hp2_c ▸ h_thin p2 (by simp)
    have h_cur_ne_oth : cur ≠ oth := by
      rcases h_neq with h | h
      · exact ne_of_lt h
      · exact (ne_of_lt h).symm
    obtain ⟨_, h_wit⟩ := thinMatrix_gap_and_witness t ht M p0.1 p2.1 cur hp02_lt h_th0 h_th2
    obtain ⟨z0, hz0_gt, hz0_le, hz0_cur, hz0_oth⟩ :=
      h_wit oth (h_kt2_pair cur cur oth h_cur_ne_oth rfl)
    obtain ⟨zRest, hz_len, hz_pw, hz_head, hz_alt⟩ :=
      extract_induced_alternation_from_blocks t ht M h_kt2_pair q oth cur rest
        h_neq.symm h_rest_map h_pw_rest (fun p hp => h_thin p (by simp [hp]))
    refine ⟨z0 :: zRest, by simp [hz_len], ?_, ?_, ?_⟩
    · refine List.pairwise_cons.mpr ⟨?_, hz_pw⟩
      intro x hx
      cases h_rest_eq : rest with
      | nil =>
        rw [h_rest_eq] at h_rest_map
        have hq0 : q = 0 := by
          by_contra hq_ne
          have : 0 < 3 * q := by omega
          cases h3 : 3 * q with
          | zero => omega
          | succ k' => simp [h3, altTwoList] at h_rest_map
        subst hq0
        simp at hz_len
        rw [hz_len] at hx
        simp at hx
      | cons p3 rs' =>
        have hk23 : scanKey m p2 < scanKey m p3 := hp2_all p3 (by simp [h_rest_eq])
        have hp23_le : p2.1 ≤ p3.1 := key_row_le p2 p3 hk23
        have hp3_lt_x : p3.1 < x := hz_head x hx p3 (by simp [h_rest_eq])
        exact lt_of_le_of_lt (le_trans hz0_le hp23_le) hp3_lt_x
    · intro x hx p_hd hp_hd
      simp only [List.head?_cons, Option.mem_def, Option.some.injEq] at hp_hd
      subst hp_hd
      rcases List.mem_cons.mp hx with rfl | hx_in
      · exact hz0_gt
      · -- z0 < x 已在上面证明，为避免重复可分情况
        cases h_rest_eq : rest with
        | nil =>
          rw [h_rest_eq] at h_rest_map
          have hq0 : q = 0 := by
            by_contra hq_ne
            cases h3 : 3 * q with
            | zero => omega
            | succ k' => simp [h3, altTwoList] at h_rest_map
          subst hq0
          simp at hz_len
          rw [hz_len] at hx_in
          simp at hx_in
        | cons p3 rs' =>
          have hk23 : scanKey m p2 < scanKey m p3 := hp2_all p3 (by simp [h_rest_eq])
          have hp23_le : p2.1 ≤ p3.1 := key_row_le p2 p3 hk23
          have hp3_lt_x : p3.1 < x := hz_head x hx_in p3 (by simp [h_rest_eq])
          exact lt_of_lt_of_le hp02_lt (le_trans hp23_le hp3_lt_x.le)
    · intro k hk
      cases k with
      | zero =>
        simp [hz0_cur, hz0_oth]
      | succ k' =>
        have hk' : k' < zRest.length := by simp at hk; omega
        have h_ih_k := hz_alt k' hk'
        simp only [List.getElem_cons_succ]
        by_cases hev : (k' + 1) % 2 = 0
        · have hodd : k' % 2 ≠ 0 := by omega
          simp [hev, hodd] at h_ih_k ⊢
          exact h_ih_k
        · have hev' : k' % 2 = 0 := by omega
          simp [hev, hev'] at h_ih_k ⊢
          exact h_ih_k

/-- **定理 A1+（`K_{t,2}`-free 且诱导 `X_{s+1}`-free `0-1` 矩阵的列 `t`-稀疏化与阶 `(3s + 2)` Davenport–Schinzel 精确归约定理）**：
    设 `n × m` 布尔矩阵 `M`（如共原点开椭圆按极角与初始射线退出半径排序的关联矩阵，此时 `s = 4`）满足：
    1. `K_{t,2}`-free（任意两不同列共享至多 `t - 1` 个 `true` 行，`1 ≤ t`）；
    2. 诱导 `X_{s+1}`-free（任意两列 `c₁ < c₂` 不含长度为 `s + 1` 且以 `(false, true)` 起始的诱导交替行序列）。
    记 `S' := dedupAdj ((scanThinEntries t M).map Prod.snd)` 为稀疏矩阵按行扫描并收缩相邻重复列号所得的 `Fin m` 序列，则：
    - `S'` 严格满足阶 `(3s + 2)` Davenport–Schinzel 序列公理：`NoAdjDup S'`，且对任意 `a ≠ b`，`S'` 不含长度为 `3s + 4` 的二符号交替子序列 `altTwoList a b (3 * s + 4)`；
    - 原始矩阵总关联数（全部 `true` 的个数）精确受控于：
        `∑ r, ∑ c, (if M r c then 1 else 0) ≤ n + t * S'.length + (t - 1) * m`！
    （特别地，对 `n` 的系数恒为 `1`，完全不含因子 `t`，从而无缝接入 `lopsided_zarankiewicz_strong_net_all_scales`！） -/
theorem thinned_alternation_free_kt2_ds_bound {n m : ℕ} (t s : ℕ) (ht : 1 ≤ t)
    (M : Fin n → Fin m → Bool)
    (h_kt2 : ∀ c1 c2 : Fin m, c1 ≠ c2 →
      (Finset.univ.filter (fun r : Fin n => M r c1 && M r c2)).card < t)
    (h_no_X : ∀ c1 c2 : Fin m, c1 < c2 →
      ¬ ∃ z : Fin (s + 1) → Fin n, StrictMono z ∧
        ∀ k : Fin (s + 1),
          if k.1 % 2 = 0 then (M (z k) c1 = false ∧ M (z k) c2 = true)
          else (M (z k) c1 = true ∧ M (z k) c2 = false)) :
    let S' : List (Fin m) := dedupAdj ((scanThinEntries t M).map Prod.snd)
    NoAdjDup S' ∧
    (∀ a b : Fin m, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b (3 * s + 4)) S') ∧
    (∑ r : Fin n, ∑ c : Fin m, if M r c = true then 1 else 0) ≤
      n + t * S'.length + (t - 1) * m := by
  classical
  intro S'
  let L := scanThinEntries t M
  obtain ⟨hL_len, hL_thin, hL_pw⟩ := scanThinEntries_spec t ht M
  refine ⟨dedupAdj_noAdjDup _, ?_, ?_⟩
  · -- 第一结论：反证法证明去重序列 S' 不含长度为 3s + 4 的二符号交替子序列
    intro a b hab h_sub_S'
    have h_sub_Lmap : IsScatteredSubseq (altTwoList a b (3 * s + 4)) (L.map Prod.snd) :=
      isScatteredSubseq_trans h_sub_S' (dedupAdj_subseq _)
    -- 统一截断为长度为 3 * (s + 1) 且以较大列号 c2 > c1 起始的交替模式
    have h_canon : ∃ c1 c2 : Fin m, c1 < c2 ∧
        IsScatteredSubseq (altTwoList c2 c1 (3 * (s + 1))) (L.map Prod.snd) := by
      rcases lt_or_gt_of_ne hab with hlt | hgt
      · refine ⟨a, b, hlt, ?_⟩
        have h_eq : 3 * s + 4 = (3 * (s + 1)) + 1 := by ring
        rw [h_eq] at h_sub_Lmap
        exact isScatteredSubseq_trans (altTwoList_drop_first_subseq a b (3 * (s + 1))) h_sub_Lmap
      · refine ⟨b, a, hgt, ?_⟩
        have h_eq : 3 * s + 4 = (3 * (s + 1)) + 1 := by ring
        rw [h_eq] at h_sub_Lmap
        exact isScatteredSubseq_trans (altTwoList_drop_last_subseq a b (3 * (s + 1))) h_sub_Lmap
    obtain ⟨c1, c2, hc12, h_sub_3⟩ := h_canon
    obtain ⟨sub, h_sub_in_L, h_sub_map⟩ := subseq_map_extract Prod.snd h_sub_3
    have h_sub_pw : sub.Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) := subseq_pairwise h_sub_in_L hL_pw
    have h_sub_thin : ∀ p ∈ sub, thinMatrix t M p.1 p.2 = true :=
      fun p hp => hL_thin p (subseq_mem h_sub_in_L p hp)
    obtain ⟨zL, hz_len, hz_pw, _, hz_alt⟩ :=
      extract_induced_alternation_from_blocks t ht M
        (fun _ cur oth hne _ => h_kt2 cur oth hne)
        (s + 1) c2 c1 sub (Or.inr hc12) h_sub_map h_sub_pw h_sub_thin
    -- 将长度为 s + 1 且严格递增的列表 zL 转为 Fin (s + 1) → Fin n
    let zFn (k : Fin (s + 1)) : Fin n := zL[k.1]'(by rw [hz_len]; exact k.2)
    have h_pairwise_idx : ∀ {l : List (Fin n)}, l.Pairwise (· < ·) →
        ∀ (i j : ℕ) (hi : i < l.length) (hj : j < l.length), i < j → l[i] < l[j] := by
      intro l hpw
      induction l with
      | nil => intro _ _ hi; nomatch hi
      | cons x xs ih =>
        obtain ⟨hx, hxs⟩ := List.pairwise_cons.mp hpw
        intro i j hi hj hij
        cases i with
        | zero =>
          cases j with
          | zero => omega
          | succ j' =>
            simp only [List.getElem_cons_zero, List.getElem_cons_succ]
            exact hx _ (List.getElem_mem _)
        | succ i' =>
          cases j with
          | zero => omega
          | succ j' =>
            simp only [List.getElem_cons_succ]
            exact ih hxs i' j' (by simp at hi; omega) (by simp at hj; omega) (by omega)
    have hz_mono : StrictMono zFn := fun i j hij =>
      h_pairwise_idx hz_pw i.1 j.1 (by rw [hz_len]; exact i.2) (by rw [hz_len]; exact j.2) hij
    apply h_no_X c1 c2 hc12
    refine ⟨zFn, hz_mono, fun k => ?_⟩
    have hk_spec := hz_alt k.1 (by rw [hz_len]; exact k.2)
    by_cases hev : k.1 % 2 = 0
    · simp only [hev, ↓reduceIte] at hk_spec ⊢
      exact ⟨hk_spec.2, hk_spec.1⟩
    · simp only [hev, ↓reduceIte] at hk_spec ⊢
      exact ⟨hk_spec.1, hk_spec.2⟩
  · -- 第二结论：总 1 个数 ≤ t * L.length + (t - 1) * m ≤ n + t * S'.length + (t - 1) * m
    -- 先按列求和证明每列 M r c 的 1 个数 ≤ t * (thinMatrix 列 1 个数) + (t - 1)
    have h_col_bound : ∀ c : Fin m,
        (∑ r : Fin n, if M r c = true then 1 else 0) ≤
          t * (Finset.univ.filter (fun r : Fin n => thinMatrix t M r c = true)).card + (t - 1) := by
      intro c
      let f (i : ℕ) : Bool := if h : i < n then M ⟨i, h⟩ c else false
      have h_tot_eq : (∑ r : Fin n, if M r c = true then 1 else 0) = prefCnt f n := by
        rw [prefCnt_eq_card_range, ← Finset.card_filter]
        let toNat (r : Fin n) : ℕ := r.1
        have h_inj : Function.Injective toNat := fun a b h => Fin.ext h
        rw [← Finset.card_image_of_injective _ h_inj]
        congr 1
        ext k
        simp only [toNat, Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, Finset.mem_range]
        constructor
        · rintro ⟨r, hMr, rfl⟩
          exact ⟨r.2, by dsimp [f]; simp [r.2, hMr]⟩
        · rintro ⟨hkn, hfk⟩
          dsimp [f] at hfk; simp only [hkn, ↓reduceDIte] at hfk
          exact ⟨⟨k, hkn⟩, hfk, rfl⟩
      have h_thin_eq : (Finset.univ.filter (fun r : Fin n => thinMatrix t M r c = true)).card =
          thinPrefCnt t f n := by
        have h_thin_rng : ∀ N : ℕ, thinPrefCnt t f N =
            ((Finset.range N).filter (fun i => thinHit t f i = true)).card := by
          intro N
          induction N with
          | zero => simp [thinPrefCnt]
          | succ N ih =>
            rw [thinPrefCnt, ih, Finset.range_add_one, Finset.filter_insert]
            by_cases hh : thinHit t f N = true
            · simp only [hh, ↓reduceIte]
              rw [Finset.card_insert_of_notMem (by simp)]
            · have hh' : thinHit t f N = false := Bool.eq_false_iff.mpr hh
              simp [hh']
        rw [h_thin_rng n]
        let toNat (r : Fin n) : ℕ := r.1
        have h_inj : Function.Injective toNat := fun a b h => Fin.ext h
        rw [← Finset.card_image_of_injective _ h_inj]
        congr 1
        ext k
        simp only [toNat, Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, Finset.mem_range]
        constructor
        · rintro ⟨r, htr, rfl⟩
          refine ⟨r.2, ?_⟩
          unfold thinHit
          have hcr := colRank_eq_prefCnt M r c
          dsimp only at hcr
          have hfr : f r.1 = M r c := by dsimp [f]; simp [r.2]
          rw [hfr, ← hcr]
          exact htr
        · rintro ⟨hkn, htk⟩
          refine ⟨⟨k, hkn⟩, ?_, rfl⟩
          unfold thinHit at htk
          have hcr := colRank_eq_prefCnt M ⟨k, hkn⟩ c
          dsimp only at hcr
          have hfk : f k = M ⟨k, hkn⟩ c := by dsimp [f]; simp [hkn]
          rw [hfk, ← hcr] at htk
          exact htk
      rw [h_tot_eq, h_thin_eq, thinPrefCnt_eq_div t ht f n]
      have h_div_mod := Nat.div_add_mod (prefCnt f n) t
      have h_rem_lt : prefCnt f n % t < t := Nat.mod_lt _ (by omega)
      omega
    -- 对全体列求和并切换稀疏矩阵的行列求和顺序
    have h_sum_cols : (∑ r : Fin n, ∑ c : Fin m, if M r c = true then 1 else 0) ≤
        t * L.length + (t - 1) * m := by
      rw [Finset.sum_comm]
      calc (∑ c : Fin m, ∑ r : Fin n, if M r c = true then 1 else 0)
          ≤ ∑ c : Fin m, (t * (Finset.univ.filter (fun r : Fin n => thinMatrix t M r c = true)).card + (t - 1)) :=
            Finset.sum_le_sum (fun c _ => h_col_bound c)
        _ = t * (∑ c : Fin m, (Finset.univ.filter (fun r : Fin n => thinMatrix t M r c = true)).card) +
              (t - 1) * m := by
            rw [Finset.sum_add_distrib, ← Finset.mul_sum, Finset.sum_const, Finset.card_univ,
              Fintype.card_fin, smul_eq_mul, Nat.mul_comm m (t - 1)]
        _ = t * L.length + (t - 1) * m := by
            rw [hL_len]
            congr 2
            simp only [Finset.card_filter]
            rw [Finset.sum_comm]
    -- 再用伸缩距离引理证明 t * L.length ≤ n + t * S'.length
    have h_tL_le : t * L.length ≤ n + t * S'.length := by
      cases hL_eq : L with
      | nil => simp
      | cons p0 rest =>
        have hL_raw : scanThinEntries t M = p0 :: rest := hL_eq
        have h_gap_pw : (p0 :: rest).Pairwise
            (fun a b => a.1.1 ≤ b.1.1 ∧ (a.2 = b.2 → a.1.1 + t ≤ b.1.1)) := by
          have hpw' : (p0 :: rest).Pairwise (fun p1 p2 => scanKey m p1 < scanKey m p2) := hL_raw ▸ hL_pw
          refine List.Pairwise.imp_of_mem ?_ hpw'
          intro a b ha hb hk
          have ha_th : thinMatrix t M a.1 a.2 = true := hL_thin a (hL_raw.symm ▸ ha)
          have hb_th : thinMatrix t M b.1 b.2 = true := hL_thin b (hL_raw.symm ▸ hb)
          have h_le : a.1.1 ≤ b.1.1 := by
            dsimp [scanKey] at hk
            by_contra! hgt
            have hmul : b.1.1 * m + m ≤ a.1.1 * m := by
              simpa [Nat.add_mul, one_mul] using Nat.mul_le_mul_right m (by omega : b.1.1 + 1 ≤ a.1.1)
            have hbm : b.2.1 < m := b.2.2
            have hbm_rem : m - 1 - b.2.1 < m := by omega
            omega
          refine ⟨h_le, fun heq => ?_⟩
          have h_lt_r : a.1 < b.1 := by
            dsimp [scanKey] at hk
            rw [heq] at hk
            rw [Fin.lt_def]
            by_contra! hge
            have hmul : b.1.1 * m ≤ a.1.1 * m := Nat.mul_le_mul_right m hge
            omega
          exact (thinMatrix_gap_and_witness t ht M a.1 b.1 b.2 h_lt_r (heq ▸ ha_th) hb_th).1
        obtain ⟨last_r, h_tele⟩ := dedup_gap_telescope t p0 rest h_gap_pw
        have h_last_lt : last_r.1 < n := last_r.2
        have h_S_le_L : (dedupAdj ((p0 :: rest).map Prod.snd)).length ≤ (p0 :: rest).length := by
          have h_sub_len : ∀ l : List (Fin m), (dedupAdj l).length ≤ l.length := by
            intro l
            induction l with
            | nil => simp [dedupAdj]
            | cons x xs ihl =>
              cases xs with
              | nil => simp [dedupAdj]
              | cons y ys =>
                dsimp only [dedupAdj]
                split_ifs <;> simp at ihl ⊢ <;> omega
          simpa using h_sub_len ((p0 :: rest).map Prod.snd)
        have hS'_eq : S' = dedupAdj ((p0 :: rest).map Prod.snd) := by
          change dedupAdj (L.map Prod.snd) = _
          rw [hL_eq]
        rw [hS'_eq]
        have h_split_t : (p0 :: rest).length * t =
            ((p0 :: rest).length - (dedupAdj ((p0 :: rest).map Prod.snd)).length) * t +
            (dedupAdj ((p0 :: rest).map Prod.snd)).length * t := by
          rw [← Nat.add_mul, Nat.sub_add_cancel h_S_le_L]
        nlinarith
    omega

private theorem pow2_int_mod_three_ne_zero :
    ∀ ℓ : ℕ, 1 ≤ ℓ → ((2 : ℤ) ^ ℓ) % 3 ≠ 0
  | 0, h => by omega
  | 1, _ => by decide
  | ℓ + 1, _ => by
    by_cases h0 : ℓ = 0
    · subst h0; decide
    · have ih := pow2_int_mod_three_ne_zero ℓ (by omega)
      rw [pow_succ, Int.mul_emod]
      omega

/-- **定理 A2+ 几何对齐核心（Chan 三平移 `{(0,0), (1/3,1/3), (2/3,2/3)}` 四叉树对齐定理）**：
    对任意平面轴平行包围盒 `[xlo, xhi] × [ylo, yhi]`（边长 `≤ L`，`xlo ≤ xhi`，`ylo ≤ yhi`）与满足
    `3 * L < (1 / 2) ^ ℓ` 的正整数层级 `ℓ ≥ 1`，必存在对角平移下标 `j ∈ {0, 1, 2}`（平移量 `(j/3, j/3)`）
    及整数格坐标 `(ux, uy) ∈ ℤ²`，使得平移后的包围盒**严格落入单个步长 `(1/2)^ℓ` 的开二进四叉树正方形内部**！ -/
theorem chan_three_shift_quadtree_alignment (xlo xhi ylo yhi L : ℝ) (ℓ : ℕ)
    (hℓ : 1 ≤ ℓ) (hx_le : xlo ≤ xhi) (hy_le : ylo ≤ yhi)
    (hx_len : xhi - xlo ≤ L) (hy_len : yhi - ylo ≤ L)
    (hL_step : 3 * L < ((1 / 2 : ℝ) ^ ℓ)) :
    ∃ j ∈ ({0, 1, 2} : Finset ℕ), ∃ ux uy : ℤ,
      (ux : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < xlo + (j : ℝ) / 3 ∧
      xhi + (j : ℝ) / 3 < ((ux + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ) ∧
      (uy : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < ylo + (j : ℝ) / 3 ∧
      yhi + (j : ℝ) / 3 < ((uy + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ) := by
  classical
  have h2_pos : (0 : ℝ) < (2 : ℝ) ^ ℓ := by positivity
  have h_step_pos : (0 : ℝ) < (1 / 2 : ℝ) ^ ℓ := by positivity
  have h_mul_inv : ((1 / 2 : ℝ) ^ ℓ) * ((2 : ℝ) ^ ℓ) = 1 := by
    rw [← mul_pow]; norm_num
  -- 一维重标度排斥引理：在乘上 2^ℓ 后的整数网格上，{0, 1, 2} 中至多一个平移下标 j 会触碰整数格点！
  let Nz : ℤ := (2 : ℤ) ^ ℓ
  have hNz_mod : Nz % 3 ≠ 0 := pow2_int_mod_three_ne_zero ℓ hℓ
  have hNz_cast : (Nz : ℝ) = (2 : ℝ) ^ ℓ := by push_cast [Nz]; rfl
  have h1d_at_most_one : ∀ (alo ahi : ℝ), alo ≤ ahi → ahi - alo ≤ L →
      ∀ j1 ∈ ({0, 1, 2} : Finset ℕ), ∀ j2 ∈ ({0, 1, 2} : Finset ℕ), j1 ≠ j2 →
      ¬ ((¬ ∃ u1 : ℤ, (u1 : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < alo + (j1 : ℝ) / 3 ∧
                      ahi + (j1 : ℝ) / 3 < ((u1 + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ)) ∧
         (¬ ∃ u2 : ℤ, (u2 : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < alo + (j2 : ℝ) / 3 ∧
                      ahi + (j2 : ℝ) / 3 < ((u2 + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ))) := by
    intro alo ahi h_le h_len j1 hj1 j2 hj2 hj_ne ⟨hbad1, hbad2⟩
    let A := alo * ((2 : ℝ) ^ ℓ)
    let B := ahi * ((2 : ℝ) ^ ℓ)
    have hAB_le : A ≤ B := mul_le_mul_of_nonneg_right h_le h2_pos.le
    have h3AB : 3 * (B - A) < 1 := by
      have h1 : B - A ≤ L * ((2 : ℝ) ^ ℓ) := by
        dsimp [A, B]; rw [← sub_mul]; exact mul_le_mul_of_nonneg_right h_len h2_pos.le
      have h2 : 3 * L * ((2 : ℝ) ^ ℓ) < ((1 / 2 : ℝ) ^ ℓ) * ((2 : ℝ) ^ ℓ) :=
        mul_lt_mul_of_pos_right hL_step h2_pos
      rw [h_mul_inv] at h2
      linarith
    -- 从 ¬ ∃ u 严格包含 推出平移区间 [A + j*Nz/3, B + j*Nz/3] 必包含某个整数 k : ℤ
    have h_hit_int : ∀ j : ℕ,
        (¬ ∃ u : ℤ, (u : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < alo + (j : ℝ) / 3 ∧
                    ahi + (j : ℝ) / 3 < ((u + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ)) →
        ∃ k : ℤ, A + ((j : ℝ) * (Nz : ℝ)) / 3 ≤ (k : ℝ) ∧ (k : ℝ) ≤ B + ((j : ℝ) * (Nz : ℝ)) / 3 := by
      intro j hbad
      let sj : ℝ := ((j : ℝ) * (Nz : ℝ)) / 3
      let u0 : ℤ := ⌊A + sj⌋
      have hu_lo : (u0 : ℝ) ≤ A + sj := Int.floor_le (A + sj)
      have hu_hi : A + sj < (u0 : ℝ) + 1 := Int.lt_floor_add_one (A + sj)
      by_cases h_eq_lo : (u0 : ℝ) = A + sj
      · exact ⟨u0, by dsimp [sj] at h_eq_lo; linarith, by dsimp [sj] at h_eq_lo; linarith⟩
      · have h_strict_lo : (u0 : ℝ) < A + sj := lt_of_le_of_ne hu_lo h_eq_lo
        by_cases h_strict_hi : B + sj < (u0 : ℝ) + 1
        · exfalso
          apply hbad
          refine ⟨u0, ?_, ?_⟩
          · have hm := mul_lt_mul_of_pos_right h_strict_lo h_step_pos
            have h_rw : (A + sj) * ((1 / 2 : ℝ) ^ ℓ) = alo + (j : ℝ) / 3 := by
              dsimp [A, sj]; rw [hNz_cast, add_mul, mul_assoc, div_mul_eq_mul_div, mul_assoc]
              rw [show ((2 : ℝ) ^ ℓ) * ((1 / 2 : ℝ) ^ ℓ) = 1 by rw [mul_comm]; exact h_mul_inv]
              ring
            linarith
          · have hm := mul_lt_mul_of_pos_right h_strict_hi h_step_pos
            have h_rw : (B + sj) * ((1 / 2 : ℝ) ^ ℓ) = ahi + (j : ℝ) / 3 := by
              dsimp [B, sj]; rw [hNz_cast, add_mul, mul_assoc, div_mul_eq_mul_div, mul_assoc]
              rw [show ((2 : ℝ) ^ ℓ) * ((1 / 2 : ℝ) ^ ℓ) = 1 by rw [mul_comm]; exact h_mul_inv]
              ring
            push_cast
            linarith
        · exact ⟨u0 + 1, by push_cast; dsimp [sj] at hu_hi; linarith,
                         by push_cast; dsimp [sj] at h_strict_hi; linarith⟩
    obtain ⟨k1, hk1_lo, hk1_hi⟩ := h_hit_int j1 hbad1
    obtain ⟨k2, hk2_lo, hk2_hi⟩ := h_hit_int j2 hbad2
    let Z : ℤ := 3 * (k1 - k2) - ((j1 : ℤ) - (j2 : ℤ)) * Nz
    have hZ_cast : (Z : ℝ) = 3 * ((k1 : ℝ) - (k2 : ℝ)) - ((j1 : ℝ) - (j2 : ℝ)) * (Nz : ℝ) := by
      dsimp [Z]; push_cast; ring
    have hZ_lt1 : -1 < (Z : ℝ) ∧ (Z : ℝ) < 1 := by
      rw [hZ_cast]
      constructor <;> linarith
    have hZ_int : -1 < Z ∧ Z < 1 := ⟨by exact_mod_cast hZ_lt1.1, by exact_mod_cast hZ_lt1.2⟩
    have hZ_zero : Z = 0 := by omega
    have hj1_c : j1 = 0 ∨ j1 = 1 ∨ j1 = 2 := by simpa using hj1
    have hj2_c : j2 = 0 ∨ j2 = 1 ∨ j2 = 2 := by simpa using hj2
    have h_eq_int : 3 * (k1 - k2) = ((j1 : ℤ) - (j2 : ℤ)) * Nz := by dsimp [Z] at hZ_zero; omega
    generalize (Nz : ℤ) = Mz at h_eq_int hNz_mod
    rcases hj1_c with rfl | rfl | rfl <;> rcases hj2_c with rfl | rfl | rfl <;> omega
  -- 鸽巢排除：x 方向至多坏 1 个 j，y 方向至多坏 1 个 j，故 {0, 1, 2} 中必有一个同时在两方向成功！
  let okX (j : ℕ) : Prop :=
    ∃ ux : ℤ, (ux : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < xlo + (j : ℝ) / 3 ∧
              xhi + (j : ℝ) / 3 < ((ux + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ)
  let okY (j : ℕ) : Prop :=
    ∃ uy : ℤ, (uy : ℝ) * ((1 / 2 : ℝ) ^ ℓ) < ylo + (j : ℝ) / 3 ∧
              yhi + (j : ℝ) / 3 < ((uy + 1 : ℤ) : ℝ) * ((1 / 2 : ℝ) ^ ℓ)
  by_contra h_none
  have h_fail : ∀ j ∈ ({0, 1, 2} : Finset ℕ), ¬ okX j ∨ ¬ okY j := by
    intro j hj
    by_cases hx : okX j
    · right; intro hy
      obtain ⟨ux, hux1, hux2⟩ := hx
      obtain ⟨uy, huy1, huy2⟩ := hy
      exact h_none ⟨j, hj, ux, uy, hux1, hux2, huy1, huy2⟩
    · exact Or.inl hx
  have h0_mem : (0 : ℕ) ∈ ({0, 1, 2} : Finset ℕ) := by simp
  have h1_mem : (1 : ℕ) ∈ ({0, 1, 2} : Finset ℕ) := by simp
  have h2_mem : (2 : ℕ) ∈ ({0, 1, 2} : Finset ℕ) := by simp
  rcases h_fail 0 h0_mem with hx0 | hy0 <;>
    rcases h_fail 1 h1_mem with hx1 | hy1 <;>
    rcases h_fail 2 h2_mem with hx2 | hy2
  · exact h1d_at_most_one xlo xhi hx_le hx_len 0 h0_mem 1 h1_mem (by decide) ⟨hx0, hx1⟩
  · exact h1d_at_most_one xlo xhi hx_le hx_len 0 h0_mem 1 h1_mem (by decide) ⟨hx0, hx1⟩
  · exact h1d_at_most_one xlo xhi hx_le hx_len 0 h0_mem 2 h2_mem (by decide) ⟨hx0, hx2⟩
  · exact h1d_at_most_one ylo yhi hy_le hy_len 1 h1_mem 2 h2_mem (by decide) ⟨hy1, hy2⟩
  · exact h1d_at_most_one xlo xhi hx_le hx_len 1 h1_mem 2 h2_mem (by decide) ⟨hx1, hx2⟩
  · exact h1d_at_most_one ylo yhi hy_le hy_len 0 h0_mem 2 h2_mem (by decide) ⟨hy0, hy2⟩
  · exact h1d_at_most_one ylo yhi hy_le hy_len 0 h0_mem 1 h1_mem (by decide) ⟨hy0, hy1⟩
  · exact h1d_at_most_one ylo yhi hy_le hy_len 0 h0_mem 1 h1_mem (by decide) ⟨hy0, hy1⟩

/-- **定理 A2+ 几何刺穿核心（跨边界任意尺度凸 `2`-胖开椭圆包含正方形邻域固定半径开圆盘引理）**：
    设 `2`-胖开椭圆 `E` 的两半轴均不小于 `r / 12`（`r > 0`，无论 `E` 比 `r` 大多少倍乃至任意巨型尺度！），
    且 `E` 与边长为 `r` 的正方形 `[u0, u0 + r] × [v0, v0 + r]` 相交于某点 `q`。
    则在外扩三倍盒 `[u0 - r, u0 + 2r] × [v0 - r, v0 + 2r]` 内必存在圆心 `z`，
    使得以 `z` 为心、半径为 `r / 12` 的整个开圆盘完全包含于 `E` 内部（从而必被间距 `r / 20` 的 `O(1)` 网格刺穿）！ -/
theorem two_fat_ellipse_crossing_square_contains_nearby_disk
    (E : SemiAxisEllipse2 ℝ) (h2 : E.isTwoFat)
    (u0 v0 r : ℝ) (hr : 0 < r) (ha_lo : r / 12 ≤ E.a) (hb_lo : r / 12 ≤ E.b)
    (q : ℝ × ℝ) (hq_in : E.contains q)
    (hq_box : u0 ≤ q.1 ∧ q.1 ≤ u0 + r ∧ v0 ≤ q.2 ∧ q.2 ≤ v0 + r) :
    ∃ z : ℝ × ℝ,
      u0 - r ≤ z.1 ∧ z.1 ≤ u0 + 2 * r ∧ v0 - r ≤ z.2 ∧ z.2 ≤ v0 + 2 * r ∧
      ∀ p : ℝ × ℝ, (p.1 - z.1) ^ 2 + (p.2 - z.2) ^ 2 < (r / 12) ^ 2 → E.contains p := by
  obtain ⟨hab, hba⟩ := h2
  have ha_pos : 0 < E.a := E.a_pos
  have hb_pos : 0 < E.b := E.b_pos
  obtain ⟨m, hm_def⟩ : ∃ m : ℝ, m = min E.a E.b := ⟨_, rfl⟩
  have hm_lo : r / 12 ≤ m := hm_def ▸ le_min ha_lo hb_lo
  have hr12_pos : 0 < r / 12 := by linarith only [hr]
  have hm_pos : 0 < m := lt_of_lt_of_le hr12_pos hm_lo
  have hm_le_a : m ≤ E.a := hm_def ▸ min_le_left _ _
  have hm_le_b : m ≤ E.b := hm_def ▸ min_le_right _ _
  have ha_le_2m : E.a ≤ 2 * m := by
    rw [hm_def, min_def]; split_ifs with h <;> linarith
  have hb_le_2m : E.b ≤ 2 * m := by
    rw [hm_def, min_def]; split_ifs with h <;> linarith
  -- 从 E.contains q 提取 |q.1 - E.cx| < E.a 与 |q.2 - E.cy| < E.b
  have hq_ell : ((q.1 - E.cx) / E.a) ^ 2 + ((q.2 - E.cy) / E.b) ^ 2 < 1 := by
    unfold SemiAxisEllipse2.contains at hq_in
    have h_eq : ((q.1 - E.cx) / E.a) * ((q.1 - E.cx) / E.a) +
        ((q.2 - E.cy) / E.b) * ((q.2 - E.cy) / E.b) =
        ((q.1 - E.cx) / E.a) ^ 2 + ((q.2 - E.cy) / E.b) ^ 2 := by ring
    linarith only [hq_in, h_eq]
  have hqx_abs : |q.1 - E.cx| < E.a := by
    have hnn := sq_nonneg ((q.2 - E.cy) / E.b)
    have hsq : ((q.1 - E.cx) / E.a) ^ 2 < 1 := by linarith only [hq_ell, hnn]
    have habs_div : |(q.1 - E.cx) / E.a| < 1 := by
      rw [← sq_lt_one_iff_abs_lt_one]; exact hsq
    rw [abs_div, abs_of_pos ha_pos, div_lt_one ha_pos] at habs_div
    exact habs_div
  have hqy_abs : |q.2 - E.cy| < E.b := by
    have hnn := sq_nonneg ((q.1 - E.cx) / E.a)
    have hsq : ((q.2 - E.cy) / E.b) ^ 2 < 1 := by linarith only [hq_ell, hnn]
    have habs_div : |(q.2 - E.cy) / E.b| < 1 := by
      rw [← sq_lt_one_iff_abs_lt_one]; exact hsq
    rw [abs_div, abs_of_pos hb_pos, div_lt_one hb_pos] at habs_div
    exact habs_div
  obtain ⟨hqx1, hqx2⟩ := abs_lt.mp hqx_abs
  obtain ⟨hqy1, hqy2⟩ := abs_lt.mp hqy_abs
  obtain ⟨hqb1, hqb2, hqb3, hqb4⟩ := hq_box
  by_cases h_small : 2 * m ≤ r
  · -- 情形 1：2m ≤ r，直接取椭圆中心 z = (E.cx, E.cy)
    refine ⟨(E.cx, E.cy), by linarith only [hqb1, hqx2, ha_le_2m, h_small],
      by linarith only [hqb2, hqx1, ha_le_2m, h_small],
      by linarith only [hqb3, hqy2, hb_le_2m, h_small],
      by linarith only [hqb4, hqy1, hb_le_2m, h_small], ?_⟩
    intro p hp_disk
    unfold SemiAxisEllipse2.contains
    have hr12_sq : 0 < (r / 12) ^ 2 := sq_pos_of_pos hr12_pos
    have h_ax : ((p.1 - E.cx) / E.a) ^ 2 ≤ ((p.1 - E.cx) / (r / 12)) ^ 2 := by
      rw [div_pow (p.1 - E.cx), div_pow (p.1 - E.cx)]
      exact div_le_div_of_nonneg_left (sq_nonneg _) hr12_sq (pow_le_pow_left₀ hr12_pos.le ha_lo 2)
    have h_by : ((p.2 - E.cy) / E.b) ^ 2 ≤ ((p.2 - E.cy) / (r / 12)) ^ 2 := by
      rw [div_pow (p.2 - E.cy), div_pow (p.2 - E.cy)]
      exact div_le_div_of_nonneg_left (sq_nonneg _) hr12_sq (pow_le_pow_left₀ hr12_pos.le hb_lo 2)
    have h_sum_disk : ((p.1 - E.cx) / (r / 12)) ^ 2 + ((p.2 - E.cy) / (r / 12)) ^ 2 < 1 := by
      rw [div_pow (p.1 - E.cx), div_pow (p.2 - E.cy), ← add_div, div_lt_one hr12_sq]
      exact hp_disk
    have h_sq1 : ((p.1 - E.cx) / E.a) * ((p.1 - E.cx) / E.a) +
        ((p.2 - E.cy) / E.b) * ((p.2 - E.cy) / E.b) =
        ((p.1 - E.cx) / E.a) ^ 2 + ((p.2 - E.cy) / E.b) ^ 2 := by ring
    linarith only [h_sq1, h_ax, h_by, h_sum_disk]
  · -- 情形 2：2m > r（大尺度椭圆），取凸组合点 z = (1 - λ) q + λ (cx, cy)，其中 λ = r / (2m) ∈ (0, 1)
    have h_2m_gt : r < 2 * m := lt_of_not_ge h_small
    obtain ⟨lam, hlam_def⟩ : ∃ lam : ℝ, lam = r / (2 * m) := ⟨_, rfl⟩
    have h2m_pos : 0 < 2 * m := by linarith only [hm_pos]
    have hlam_pos : 0 < lam := by rw [hlam_def]; exact div_pos hr h2m_pos
    have hlam_lt1 : lam < 1 := by rw [hlam_def, div_lt_one h2m_pos]; exact h_2m_gt
    have h1_lam_pos : 0 < 1 - lam := by linarith only [hlam_lt1]
    have hlam_m : lam * m = r / 2 := by rw [hlam_def]; field_simp [hm_pos.ne']
    obtain ⟨zx, hzx_def⟩ : ∃ zx : ℝ, zx = (1 - lam) * q.1 + lam * E.cx := ⟨_, rfl⟩
    obtain ⟨zy, hzy_def⟩ : ∃ zy : ℝ, zy = (1 - lam) * q.2 + lam * E.cy := ⟨_, rfl⟩
    have hzx_diff : |zx - q.1| < r := by
      have heq : zx - q.1 = -(lam * (q.1 - E.cx)) := by rw [hzx_def]; ring
      rw [heq, abs_neg, abs_mul, abs_of_pos hlam_pos]
      calc lam * |q.1 - E.cx|
          < lam * (2 * m) := mul_lt_mul_of_pos_left (lt_of_lt_of_le hqx_abs ha_le_2m) hlam_pos
        _ = r := by linarith only [hlam_m]
    have hzy_diff : |zy - q.2| < r := by
      have heq : zy - q.2 = -(lam * (q.2 - E.cy)) := by rw [hzy_def]; ring
      rw [heq, abs_neg, abs_mul, abs_of_pos hlam_pos]
      calc lam * |q.2 - E.cy|
          < lam * (2 * m) := mul_lt_mul_of_pos_left (lt_of_lt_of_le hqy_abs hb_le_2m) hlam_pos
        _ = r := by linarith only [hlam_m]
    obtain ⟨hzx1, hzx2⟩ := abs_lt.mp hzx_diff
    obtain ⟨hzy1, hzy2⟩ := abs_lt.mp hzy_diff
    refine ⟨(zx, zy), by linarith only [hzx1, hqb1], by linarith only [hzx2, hqb2],
      by linarith only [hzy1, hqb3], by linarith only [hzy2, hqb4], ?_⟩
    intro p hp_disk
    unfold SemiAxisEllipse2.contains
    obtain ⟨Ux, hUx_def⟩ : ∃ Ux : ℝ, Ux = (p.1 - zx) / (lam * E.a) := ⟨_, rfl⟩
    obtain ⟨Vx, hVx_def⟩ : ∃ Vx : ℝ, Vx = (q.1 - E.cx) / E.a := ⟨_, rfl⟩
    obtain ⟨Uy, hUy_def⟩ : ∃ Uy : ℝ, Uy = (p.2 - zy) / (lam * E.b) := ⟨_, rfl⟩
    obtain ⟨Vy, hVy_def⟩ : ∃ Vy : ℝ, Vy = (q.2 - E.cy) / E.b := ⟨_, rfl⟩
    have h_decomp_x : (p.1 - E.cx) / E.a = lam * Ux + (1 - lam) * Vx := by
      rw [hUx_def, hVx_def, hzx_def]; field_simp [ha_pos.ne', hlam_pos.ne']; ring
    have h_decomp_y : (p.2 - E.cy) / E.b = lam * Uy + (1 - lam) * Vy := by
      rw [hUy_def, hVy_def, hzy_def]; field_simp [hb_pos.ne', hlam_pos.ne']; ring
    have h_jensen_x : (lam * Ux + (1 - lam) * Vx) ^ 2 ≤ lam * Ux ^ 2 + (1 - lam) * Vx ^ 2 := by
      have hnn : 0 ≤ lam * (1 - lam) * (Ux - Vx) ^ 2 :=
        mul_nonneg (mul_nonneg hlam_pos.le h1_lam_pos.le) (sq_nonneg _)
      have hid : lam * Ux ^ 2 + (1 - lam) * Vx ^ 2 - (lam * Ux + (1 - lam) * Vx) ^ 2 =
          lam * (1 - lam) * (Ux - Vx) ^ 2 := by ring
      linarith only [hnn, hid]
    have h_jensen_y : (lam * Uy + (1 - lam) * Vy) ^ 2 ≤ lam * Uy ^ 2 + (1 - lam) * Vy ^ 2 := by
      have hnn : 0 ≤ lam * (1 - lam) * (Uy - Vy) ^ 2 :=
        mul_nonneg (mul_nonneg hlam_pos.le h1_lam_pos.le) (sq_nonneg _)
      have hid : lam * Uy ^ 2 + (1 - lam) * Vy ^ 2 - (lam * Uy + (1 - lam) * Vy) ^ 2 =
          lam * (1 - lam) * (Uy - Vy) ^ 2 := by ring
      linarith only [hnn, hid]
    have hU_sum_lt1 : Ux ^ 2 + Uy ^ 2 < 1 := by
      have h_la : r / 2 ≤ lam * E.a := by
        calc r / 2 = lam * m := hlam_m.symm
          _ ≤ lam * E.a := mul_le_mul_of_nonneg_left hm_le_a hlam_pos.le
      have h_lb : r / 2 ≤ lam * E.b := by
        calc r / 2 = lam * m := hlam_m.symm
          _ ≤ lam * E.b := mul_le_mul_of_nonneg_left hm_le_b hlam_pos.le
      have hr2_pos : 0 < r / 2 := by linarith only [hr]
      have hr2_sq_pos : 0 < (r / 2) ^ 2 := sq_pos_of_pos hr2_pos
      have h1 : Ux ^ 2 ≤ ((p.1 - zx) / (r / 2)) ^ 2 := by
        rw [hUx_def, div_pow (p.1 - zx), div_pow (p.1 - zx)]
        exact div_le_div_of_nonneg_left (sq_nonneg _) hr2_sq_pos (pow_le_pow_left₀ hr2_pos.le h_la 2)
      have h2 : Uy ^ 2 ≤ ((p.2 - zy) / (r / 2)) ^ 2 := by
        rw [hUy_def, div_pow (p.2 - zy), div_pow (p.2 - zy)]
        exact div_le_div_of_nonneg_left (sq_nonneg _) hr2_sq_pos (pow_le_pow_left₀ hr2_pos.le h_lb 2)
      have h3 : ((p.1 - zx) / (r / 2)) ^ 2 + ((p.2 - zy) / (r / 2)) ^ 2 < 1 := by
        rw [div_pow (p.1 - zx), div_pow (p.2 - zy), ← add_div, div_lt_one hr2_sq_pos]
        have hr_cmp : (r / 12) ^ 2 ≤ (r / 2) ^ 2 := by
          have h_diff : (r / 2) ^ 2 - (r / 12) ^ 2 = (35 / 144) * r ^ 2 := by ring
          have hr_sq_nn : 0 ≤ r ^ 2 := sq_nonneg r
          linarith only [h_diff, hr_sq_nn]
        have hp_disk' : (p.1 - zx) ^ 2 + (p.2 - zy) ^ 2 < (r / 12) ^ 2 := hp_disk
        linarith only [hp_disk', hr_cmp]
      linarith only [h1, h2, h3]
    have hV_sum_lt1 : Vx ^ 2 + Vy ^ 2 < 1 := by
      rw [hVx_def, hVy_def]; exact hq_ell
    have h_sq_eq : ((p.1 - E.cx) / E.a) * ((p.1 - E.cx) / E.a) +
        ((p.2 - E.cy) / E.b) * ((p.2 - E.cy) / E.b) =
        ((p.1 - E.cx) / E.a) ^ 2 + ((p.2 - E.cy) / E.b) ^ 2 := by ring
    have h_j_sum : (lam * Ux + (1 - lam) * Vx) ^ 2 + (lam * Uy + (1 - lam) * Vy) ^ 2 ≤
        lam * (Ux ^ 2 + Uy ^ 2) + (1 - lam) * (Vx ^ 2 + Vy ^ 2) := by
      have h_comb : (lam * Ux ^ 2 + (1 - lam) * Vx ^ 2) + (lam * Uy ^ 2 + (1 - lam) * Vy ^ 2) =
          lam * (Ux ^ 2 + Uy ^ 2) + (1 - lam) * (Vx ^ 2 + Vy ^ 2) := by ring
      linarith only [h_jensen_x, h_jensen_y, h_comb]
    have h_t1 : lam * (Ux ^ 2 + Uy ^ 2) < lam * 1 :=
      mul_lt_mul_of_pos_left hU_sum_lt1 hlam_pos
    have h_t2 : (1 - lam) * (Vx ^ 2 + Vy ^ 2) < (1 - lam) * 1 :=
      mul_lt_mul_of_pos_left hV_sum_lt1 h1_lam_pos
    rw [h_sq_eq, h_decomp_x, h_decomp_y]
    linarith only [h_j_sum, h_t1, h_t2]

/-- 四叉树质心分治在叶子点数阈值 `n ≤ t` 处截断的递归分解树。 -/
inductive CentroidThresholdTree (t : ℕ) where
  | leaf (n m cost : ℕ) (hn : n ≤ t) (hcost : cost ≤ n * m)
  | split (n m m0 stepCost : ℕ) (left right : CentroidThresholdTree t)

/-- 递归树根节点点数。 -/
def CentroidThresholdTree.pts {t : ℕ} : CentroidThresholdTree t → ℕ
  | .leaf n _ _ _ _ => n
  | .split n _ _ _ _ _ => n

/-- 递归树根节点范围数。 -/
def CentroidThresholdTree.shapes {t : ℕ} : CentroidThresholdTree t → ℕ
  | .leaf _ m _ _ _ => m
  | .split _ m _ _ _ _ => m

/-- 递归树总关联代价。 -/
def CentroidThresholdTree.totalCost {t : ℕ} : CentroidThresholdTree t → ℕ
  | .leaf _ _ cost _ _ => cost
  | .split _ _ _ stepCost l r => stepCost + l.totalCost + r.totalCost

/-- 递归树深度。 -/
def CentroidThresholdTree.depth {t : ℕ} : CentroidThresholdTree t → ℕ
  | .leaf _ _ _ _ _ => 0
  | .split _ _ _ _ l r => 1 + max l.depth r.depth

/-- 递归树各内部节点的点划分与范围不交划分合法性谓词。 -/
def CentroidThresholdTree.Valid {t : ℕ} (Cn Cm : ℕ) : CentroidThresholdTree t → Prop
  | .leaf _ _ _ _ _ => True
  | .split n m m0 stepCost l r =>
      l.pts + r.pts = n ∧
      m0 + l.shapes + r.shapes ≤ m ∧
      stepCost ≤ Cn * n + Cm * t * m0 ∧
      l.Valid Cn Cm ∧ r.Valid Cn Cm

/-- **定理 A2+ 递推闭式核心（叶子阈值 `n ≤ t` 截断的四叉树分治线性-对数比闭式定理）**：
    对任意深度 `≤ D` 且满足 `Valid Cn Cm` 的截断四叉树分治树 `T`（其中叶子满足 `n_leaf ≤ t`，故 `cost ≤ t * m_leaf`；
    内部节点分裂满足 `n₁ + n₂ = n`、`m₀ + m₁ + m₂ ≤ m` 且跨边界步代价 `≤ Cn * n + Cm * t * m₀`），
    总关联数精确满足：
      `T.totalCost ≤ Cn * D * T.pts + max 1 Cm * t * T.shapes`！
    当质心分裂使点数按 `4/5` 衰减时，深度 `D = O(1 + log max(1, n / t))` 完全只依赖比值 `n / t`（与绝对规模 `t` 解耦！），
    代入浅切割指数塔子胞腔 `n_∇ / t = O(t_i / t_{i-1})` 即可在 `O(log* m)` 层内彻底消灭全部 `log log` 因子！ -/
theorem quadtree_kt2_stopping_at_t_recurrence {t : ℕ} (Cn Cm : ℕ) :
    ∀ (T : CentroidThresholdTree t) (D : ℕ),
      T.Valid Cn Cm → T.depth ≤ D →
      T.totalCost ≤ Cn * D * T.pts + (max 1 Cm) * t * T.shapes
  | .leaf n m cost hn hcost, D, _, _ => by
    dsimp [CentroidThresholdTree.totalCost, CentroidThresholdTree.pts, CentroidThresholdTree.shapes]
    have h1 : cost ≤ t * m := le_trans hcost (Nat.mul_le_mul_right m hn)
    have h3 : t * m ≤ (max 1 Cm) * t * m := by
      rw [mul_assoc]
      simpa using Nat.mul_le_mul_right (t * m) (le_max_left 1 Cm)
    omega
  | .split n m m0 stepCost l r, 0, _, hdepth => by
    dsimp [CentroidThresholdTree.depth] at hdepth
    omega
  | .split n m m0 stepCost l r, D + 1, hval, hdepth => by
    obtain ⟨hn_sum, hm_sum, hstep, hl_val, hr_val⟩ := hval
    dsimp [CentroidThresholdTree.depth] at hdepth
    have hl_d : l.depth ≤ D := by omega
    have hr_d : r.depth ≤ D := by omega
    have ihl := quadtree_kt2_stopping_at_t_recurrence Cn Cm l D hl_val hl_d
    have ihr := quadtree_kt2_stopping_at_t_recurrence Cn Cm r D hr_val hr_d
    dsimp [CentroidThresholdTree.totalCost, CentroidThresholdTree.pts, CentroidThresholdTree.shapes]
    have hCm_le : Cm ≤ max 1 Cm := le_max_right 1 Cm
    have h_m0_term : Cm * t * m0 ≤ (max 1 Cm) * t * m0 :=
      Nat.mul_le_mul_right m0 (Nat.mul_le_mul_right t hCm_le)
    have h_shapes_mul : (max 1 Cm) * t * (m0 + l.shapes + r.shapes) ≤ (max 1 Cm) * t * m :=
      Nat.mul_le_mul_left ((max 1 Cm) * t) hm_sum
    have h_pts_expand : Cn * (D + 1) * n = Cn * n + Cn * D * l.pts + Cn * D * r.pts := by
      rw [← hn_sum]; ring
    have h_sh_expand : (max 1 Cm) * t * (m0 + l.shapes + r.shapes) =
        (max 1 Cm) * t * m0 + (max 1 Cm) * t * l.shapes + (max 1 Cm) * t * r.shapes := by
      ring
    omega

/-! ### 6. 阶段 3：端到端几何/组合闭环（Bézout 四交点、有理球极极角序、KP 逆字典序、双指数浅切割塔）与 Nivasch 广义对偶支撑/C₄-free 终极不可行壁垒 -/

/-- 点 `p = (x, y)` 位于轴平行椭圆 `E` 的精确边界上：`((x - cx)/a)² + ((y - cy)/b)² = 1`。 -/
def SemiAxisEllipse2.onBoundary (E : SemiAxisEllipse2 ℝ) (p : ℝ × ℝ) : Prop :=
  ((p.1 - E.cx) / E.a) ^ 2 + ((p.2 - E.cy) / E.b) ^ 2 = 1

/-- 非零实二次多项式至多有 `2` 个不同实根（纯代数差商分解证明）。 -/
private theorem real_quad_at_most_two_roots (c2 c1 c0 : ℝ)
    (hc : c2 ≠ 0 ∨ c1 ≠ 0 ∨ c0 ≠ 0) (S : Finset ℝ)
    (hS : ∀ x ∈ S, c2 * x ^ 2 + c1 * x + c0 = 0) :
    S.card ≤ 2 := by
  by_contra! hgt
  obtain ⟨x0, hx0⟩ := Finset.card_pos.mp (by omega : 0 < S.card)
  have h2_card : 2 ≤ (S.erase x0).card := by rw [Finset.card_erase_of_mem hx0]; omega
  obtain ⟨x1, hx1_er⟩ := Finset.card_pos.mp (by omega : 0 < (S.erase x0).card)
  have hx1 : x1 ∈ S := Finset.mem_of_mem_erase hx1_er
  have hx10 : x1 ≠ x0 := Finset.ne_of_mem_erase hx1_er
  have h3_card : 1 ≤ ((S.erase x0).erase x1).card := by
    rw [Finset.card_erase_of_mem hx1_er]; omega
  obtain ⟨x2, hx2_er⟩ := Finset.card_pos.mp (by omega : 0 < ((S.erase x0).erase x1).card)
  have hx21 : x2 ≠ x1 := Finset.ne_of_mem_erase hx2_er
  have hx2_er0 : x2 ∈ S.erase x0 := Finset.mem_of_mem_erase hx2_er
  have hx2 : x2 ∈ S := Finset.mem_of_mem_erase hx2_er0
  have hx20 : x2 ≠ x0 := Finset.ne_of_mem_erase hx2_er0
  have r0 := hS x0 hx0
  have r1 := hS x1 hx1
  have r2 := hS x2 hx2
  have d10 : (x1 - x0) * (c2 * (x1 + x0) + c1) = 0 := by
    have : (x1 - x0) * (c2 * (x1 + x0) + c1) =
        (c2 * x1 ^ 2 + c1 * x1 + c0) - (c2 * x0 ^ 2 + c1 * x0 + c0) := by ring
    rw [this, r1, r0, sub_self]
  have q1 : c2 * (x1 + x0) + c1 = 0 :=
    (mul_eq_zero.mp d10).resolve_left (sub_ne_zero.mpr hx10)
  have d20 : (x2 - x0) * (c2 * (x2 + x0) + c1) = 0 := by
    have : (x2 - x0) * (c2 * (x2 + x0) + c1) =
        (c2 * x2 ^ 2 + c1 * x2 + c0) - (c2 * x0 ^ 2 + c1 * x0 + c0) := by ring
    rw [this, r2, r0, sub_self]
  have q2 : c2 * (x2 + x0) + c1 = 0 :=
    (mul_eq_zero.mp d20).resolve_left (sub_ne_zero.mpr hx20)
  have d21 : (x2 - x1) * c2 = 0 := by
    have : (x2 - x1) * c2 = (c2 * (x2 + x0) + c1) - (c2 * (x1 + x0) + c1) := by ring
    rw [this, q2, q1, sub_self]
  have hc2 : c2 = 0 := (mul_eq_zero.mp d21).resolve_left (sub_ne_zero.mpr hx21)
  have hc1 : c1 = 0 := by rw [hc2] at q1; linarith only [q1]
  have hc0 : c0 = 0 := by rw [hc2, hc1] at r0; linarith only [r0]
  rcases hc with h | h | h
  · exact h hc2
  · exact h hc1
  · exact h hc0

/-- 首项系数非零的实四次多项式至多有 `4` 个不同实根。 -/
private theorem real_quartic_at_most_four_roots (c4 c3 c2 c1 c0 : ℝ)
    (hc4 : c4 ≠ 0) (S : Finset ℝ)
    (hS : ∀ x ∈ S, c4 * x ^ 4 + c3 * x ^ 3 + c2 * x ^ 2 + c1 * x + c0 = 0) :
    S.card ≤ 4 := by
  by_contra! hgt
  obtain ⟨x0, hx0⟩ := Finset.card_pos.mp (by omega : 0 < S.card)
  have hS1_card : 4 ≤ (S.erase x0).card := by rw [Finset.card_erase_of_mem hx0]; omega
  obtain ⟨x1, hx1_er⟩ := Finset.card_pos.mp (by omega : 0 < (S.erase x0).card)
  let S2 := (S.erase x0).erase x1
  have hS2_card : 3 ≤ S2.card := by
    dsimp [S2]; rw [Finset.card_erase_of_mem hx1_er]; omega
  let d2 := c4 * x0 + c3
  let d1 := c4 * x0 ^ 2 + c3 * x0 + c2
  let d0 := c4 * x0 ^ 3 + c3 * x0 ^ 2 + c2 * x0 + c1
  have hP3 : ∀ x ∈ S.erase x0, c4 * x ^ 3 + d2 * x ^ 2 + d1 * x + d0 = 0 := by
    intro x hx_er
    have hx : x ∈ S := Finset.mem_of_mem_erase hx_er
    have hne : x ≠ x0 := Finset.ne_of_mem_erase hx_er
    have h_fac : (x - x0) * (c4 * x ^ 3 + d2 * x ^ 2 + d1 * x + d0) =
        (c4 * x ^ 4 + c3 * x ^ 3 + c2 * x ^ 2 + c1 * x + c0) -
        (c4 * x0 ^ 4 + c3 * x0 ^ 3 + c2 * x0 ^ 2 + c1 * x0 + c0) := by
      dsimp [d2, d1, d0]; ring
    rw [hS x hx, hS x0 hx0, sub_self] at h_fac
    exact (mul_eq_zero.mp h_fac).resolve_left (sub_ne_zero.mpr hne)
  let e1 := c4 * x1 + d2
  let e0 := c4 * x1 ^ 2 + d2 * x1 + d1
  have hP2 : ∀ x ∈ S2, c4 * x ^ 2 + e1 * x + e0 = 0 := by
    intro x hx_er2
    have hx_er1 : x ∈ S.erase x0 := Finset.mem_of_mem_erase hx_er2
    have hne : x ≠ x1 := Finset.ne_of_mem_erase hx_er2
    have h_fac : (x - x1) * (c4 * x ^ 2 + e1 * x + e0) =
        (c4 * x ^ 3 + d2 * x ^ 2 + d1 * x + d0) -
        (c4 * x1 ^ 3 + d2 * x1 ^ 2 + d1 * x1 + d0) := by
      dsimp [e1, e0]; ring
    rw [hP3 x hx_er1, hP3 x1 hx1_er, sub_self] at h_fac
    exact (mul_eq_zero.mp h_fac).resolve_left (sub_ne_zero.mpr hne)
  have h_le2 := real_quad_at_most_two_roots c4 e1 e0 (Or.inl hc4) S2 hP2
  omega

/-- **定理 17（轴平行椭圆边界 Bézout 四交点精确上界定理）**：
    任意两个互异轴平行椭圆 `E1 ≠ E2` 的边界至多相交于 `4` 个点！ -/
theorem axis_ellipses_boundary_at_most_four_intersections
    (E1 E2 : SemiAxisEllipse2 ℝ) (hne : E1 ≠ E2)
    (S : Finset (ℝ × ℝ)) (hS : ∀ p ∈ S, E1.onBoundary p ∧ E2.onBoundary p) :
    S.card ≤ 4 := by
  have ha1 : 0 < E1.a := E1.a_pos
  have hb1 : 0 < E1.b := E1.b_pos
  have ha2 : 0 < E2.a := E2.a_pos
  have hb2 : 0 < E2.b := E2.b_pos
  have h_eq1 : ∀ p ∈ S,
      E1.b ^ 2 * (p.1 - E1.cx) ^ 2 + E1.a ^ 2 * (p.2 - E1.cy) ^ 2 - E1.a ^ 2 * E1.b ^ 2 = 0 := by
    intro p hp
    have h := (hS p hp).1
    unfold SemiAxisEllipse2.onBoundary at h
    have ha1_sq : E1.a ^ 2 ≠ 0 := pow_ne_zero 2 ha1.ne'
    have hb1_sq : E1.b ^ 2 ≠ 0 := pow_ne_zero 2 hb1.ne'
    rw [div_pow, div_pow] at h
    field_simp [ha1_sq, hb1_sq] at h
    linarith only [h]
  have h_eq2 : ∀ p ∈ S,
      E2.b ^ 2 * (p.1 - E2.cx) ^ 2 + E2.a ^ 2 * (p.2 - E2.cy) ^ 2 - E2.a ^ 2 * E2.b ^ 2 = 0 := by
    intro p hp
    have h := (hS p hp).2
    unfold SemiAxisEllipse2.onBoundary at h
    have ha2_sq : E2.a ^ 2 ≠ 0 := pow_ne_zero 2 ha2.ne'
    have hb2_sq : E2.b ^ 2 ≠ 0 := pow_ne_zero 2 hb2.ne'
    rw [div_pow, div_pow] at h
    field_simp [ha2_sq, hb2_sq] at h
    linarith only [h]
  obtain ⟨L0, hL0_def⟩ : ∃ L0 : ℝ, L0 = 2 * E1.a ^ 2 * E2.a ^ 2 * (E2.cy - E1.cy) := ⟨_, rfl⟩
  obtain ⟨K2, hK2_def⟩ : ∃ K2 : ℝ, K2 = E2.a ^ 2 * E1.b ^ 2 - E1.a ^ 2 * E2.b ^ 2 := ⟨_, rfl⟩
  obtain ⟨K1, hK1_def⟩ : ∃ K1 : ℝ,
      K1 = -2 * (E2.a ^ 2 * E1.b ^ 2 * E1.cx - E1.a ^ 2 * E2.b ^ 2 * E2.cx) := ⟨_, rfl⟩
  obtain ⟨K0, hK0_def⟩ : ∃ K0 : ℝ,
      K0 = E2.a ^ 2 * E1.b ^ 2 * E1.cx ^ 2 - E1.a ^ 2 * E2.b ^ 2 * E2.cx ^ 2 +
        E1.a ^ 2 * E2.a ^ 2 * (E1.cy ^ 2 - E2.cy ^ 2) -
        E1.a ^ 2 * E2.a ^ 2 * (E1.b ^ 2 - E2.b ^ 2) := ⟨_, rfl⟩
  have h_elim : ∀ p ∈ S, L0 * p.2 + (K2 * p.1 ^ 2 + K1 * p.1 + K0) = 0 := by
    intro p hp
    have e1 := h_eq1 p hp
    have e2 := h_eq2 p hp
    have hid : L0 * p.2 + (K2 * p.1 ^ 2 + K1 * p.1 + K0) =
        E2.a ^ 2 * (E1.b ^ 2 * (p.1 - E1.cx) ^ 2 + E1.a ^ 2 * (p.2 - E1.cy) ^ 2 - E1.a ^ 2 * E1.b ^ 2) -
        E1.a ^ 2 * (E2.b ^ 2 * (p.1 - E2.cx) ^ 2 + E2.a ^ 2 * (p.2 - E2.cy) ^ 2 - E2.a ^ 2 * E2.b ^ 2) := by
      rw [hL0_def, hK2_def, hK1_def, hK0_def]; ring
    rw [hid, e1, e2]; ring
  by_cases hcy : E1.cy ≠ E2.cy
  · have hL0_ne : L0 ≠ 0 := by
      rw [hL0_def]
      have h1 : 2 * E1.a ^ 2 * E2.a ^ 2 ≠ 0 := by positivity
      exact mul_ne_zero h1 (sub_ne_zero.mpr hcy.symm)
    have h_inj : Set.InjOn Prod.fst (S : Set (ℝ × ℝ)) := by
      intro p1 hp1 p2 hp2 hx_eq
      have he1 := h_elim p1 hp1
      have he2 := h_elim p2 hp2
      rw [hx_eq] at he1
      have h_diff : L0 * (p1.2 - p2.2) = 0 := by linarith only [he1, he2]
      have hy_eq : p1.2 = p2.2 := sub_eq_zero.mp ((mul_eq_zero.mp h_diff).resolve_left hL0_ne)
      exact Prod.ext hx_eq hy_eq
    rw [← Finset.card_image_of_injOn h_inj]
    obtain ⟨q4, q3, q2, q1, q0, hq4, hq3_k0, hq2_k0, h_poly⟩ :
        ∃ q4 q3 q2 q1 q0 : ℝ,
          q4 = E1.a ^ 2 * K2 ^ 2 ∧
          (K2 = 0 → q3 = 0) ∧
          (K2 = 0 → q2 = L0 ^ 2 * E1.b ^ 2 + E1.a ^ 2 * K1 ^ 2) ∧
          (∀ x y : ℝ, L0 * y + (K2 * x ^ 2 + K1 * x + K0) = 0 →
            E1.b ^ 2 * (x - E1.cx) ^ 2 + E1.a ^ 2 * (y - E1.cy) ^ 2 - E1.a ^ 2 * E1.b ^ 2 = 0 →
            q4 * x ^ 4 + q3 * x ^ 3 + q2 * x ^ 2 + q1 * x + q0 = 0) := by
      refine ⟨E1.a ^ 2 * K2 ^ 2,
        2 * E1.a ^ 2 * K2 * K1,
        L0 ^ 2 * E1.b ^ 2 + E1.a ^ 2 * (K1 ^ 2 + 2 * K2 * (K0 + L0 * E1.cy)),
        -2 * L0 ^ 2 * E1.b ^ 2 * E1.cx + 2 * E1.a ^ 2 * K1 * (K0 + L0 * E1.cy),
        L0 ^ 2 * E1.b ^ 2 * E1.cx ^ 2 + E1.a ^ 2 * (K0 + L0 * E1.cy) ^ 2 - L0 ^ 2 * E1.a ^ 2 * E1.b ^ 2,
        rfl, ?_, ?_, ?_⟩
      · intro hk2; rw [hk2]; ring
      · intro hk2; rw [hk2]; ring
      · intro x y h_lin h_ell
        have h_ly : L0 * y = -(K2 * x ^ 2 + K1 * x + K0) := by linarith only [h_lin]
        have h_id :
            E1.a ^ 2 * K2 ^ 2 * x ^ 4 + (2 * E1.a ^ 2 * K2 * K1) * x ^ 3 +
            (L0 ^ 2 * E1.b ^ 2 + E1.a ^ 2 * (K1 ^ 2 + 2 * K2 * (K0 + L0 * E1.cy))) * x ^ 2 +
            (-2 * L0 ^ 2 * E1.b ^ 2 * E1.cx + 2 * E1.a ^ 2 * K1 * (K0 + L0 * E1.cy)) * x +
            (L0 ^ 2 * E1.b ^ 2 * E1.cx ^ 2 + E1.a ^ 2 * (K0 + L0 * E1.cy) ^ 2 - L0 ^ 2 * E1.a ^ 2 * E1.b ^ 2) =
            L0 ^ 2 * (E1.b ^ 2 * (x - E1.cx) ^ 2 + E1.a ^ 2 * (y - E1.cy) ^ 2 - E1.a ^ 2 * E1.b ^ 2) +
            E1.a ^ 2 * ((K2 * x ^ 2 + K1 * x + K0 + L0 * E1.cy) ^ 2 - (L0 * y - L0 * E1.cy) ^ 2) := by
          ring
        rw [h_id, h_ell, h_ly]
        ring
    by_cases hK2 : K2 ≠ 0
    · apply real_quartic_at_most_four_roots q4 q3 q2 q1 q0
      · rw [hq4]; exact mul_ne_zero (pow_ne_zero 2 ha1.ne') (pow_ne_zero 2 hK2)
      · intro x hx
        obtain ⟨p, hp, rfl⟩ := Finset.mem_image.mp hx
        exact h_poly p.1 p.2 (h_elim p hp) (h_eq1 p hp)
    · have hK2 : K2 = 0 := not_ne_iff.mp hK2
      have hq4_0 : q4 = 0 := by rw [hq4, hK2]; ring
      have hq3_0 : q3 = 0 := hq3_k0 hK2
      have hq2_pos : 0 < q2 := by
        rw [hq2_k0 hK2]
        have h_l0b : 0 < L0 ^ 2 * E1.b ^ 2 := mul_pos (sq_pos_of_ne_zero hL0_ne) (sq_pos_of_pos hb1)
        have h_ak1 : 0 ≤ E1.a ^ 2 * K1 ^ 2 := mul_nonneg (sq_nonneg _) (sq_nonneg _)
        linarith only [h_l0b, h_ak1]
      have h_le2 : (S.image Prod.fst).card ≤ 2 := by
        apply real_quad_at_most_two_roots q2 q1 q0 (Or.inl hq2_pos.ne')
        intro x hx
        obtain ⟨p, hp, rfl⟩ := Finset.mem_image.mp hx
        have hp4 := h_poly p.1 p.2 (h_elim p hp) (h_eq1 p hp)
        rw [hq4_0, hq3_0] at hp4
        linarith only [hp4]
      omega
  · have hcy : E1.cy = E2.cy := not_ne_iff.mp hcy
    have hL0_0 : L0 = 0 := by rw [hL0_def, hcy]; ring
    have hK_ne : K2 ≠ 0 ∨ K1 ≠ 0 ∨ K0 ≠ 0 := by
      by_contra! h_all0
      obtain ⟨hK2_0, hK1_0, hK0_0⟩ := h_all0
      have h_ab : E2.a ^ 2 * E1.b ^ 2 = E1.a ^ 2 * E2.b ^ 2 := by
        rw [hK2_def] at hK2_0; linarith only [hK2_0]
      have hcx : E1.cx = E2.cx := by
        rw [hK1_def, h_ab] at hK1_0
        have h_prod : (E1.a ^ 2 * E2.b ^ 2) * (E1.cx - E2.cx) = 0 := by linarith only [hK1_0]
        have h_pos : 0 < E1.a ^ 2 * E2.b ^ 2 := by positivity
        exact sub_eq_zero.mp ((mul_eq_zero.mp h_prod).resolve_left h_pos.ne')
      have hb_eq : E1.b = E2.b := by
        rw [hK0_def, h_ab, hcx, hcy] at hK0_0
        have h_prod : (E1.a ^ 2 * E2.a ^ 2) * (E1.b ^ 2 - E2.b ^ 2) = 0 := by linarith only [hK0_0]
        have h_pos : 0 < E1.a ^ 2 * E2.a ^ 2 := by positivity
        have hb_sq : E1.b ^ 2 - E2.b ^ 2 = 0 := (mul_eq_zero.mp h_prod).resolve_left h_pos.ne'
        have hb_fac : (E1.b - E2.b) * (E1.b + E2.b) = 0 := by linarith only [hb_sq, sq_sub_sq E1.b E2.b]
        exact sub_eq_zero.mp ((mul_eq_zero.mp hb_fac).resolve_right (by linarith only [hb1, hb2]))
      have ha_eq : E1.a = E2.a := by
        rw [hb_eq] at h_ab
        have hb2_pos : 0 < E2.b ^ 2 := by positivity
        have ha_sq : (E1.a ^ 2 - E2.a ^ 2) * E2.b ^ 2 = 0 := by linarith only [h_ab]
        have ha_diff : E1.a ^ 2 - E2.a ^ 2 = 0 := (mul_eq_zero.mp ha_sq).resolve_right hb2_pos.ne'
        have ha_fac : (E1.a - E2.a) * (E1.a + E2.a) = 0 := by linarith only [ha_diff, sq_sub_sq E1.a E2.a]
        exact sub_eq_zero.mp ((mul_eq_zero.mp ha_fac).resolve_right (by linarith only [ha1, ha2]))
      apply hne
      cases E1; cases E2
      simp only [SemiAxisEllipse2.mk.injEq] at *
      exact ⟨hcx, hcy, ha_eq, hb_eq⟩
    have hx_le2 : (S.image Prod.fst).card ≤ 2 := by
      apply real_quad_at_most_two_roots K2 K1 K0 hK_ne
      intro x hx
      obtain ⟨p, hp, rfl⟩ := Finset.mem_image.mp hx
      have he := h_elim p hp
      rw [hL0_0, zero_mul, zero_add] at he
      exact he
    have h_fiber_le2 : ∀ x ∈ S.image Prod.fst, (S.filter (fun p => p.1 = x)).card ≤ 2 := by
      intro x _
      have h_inj_y : Set.InjOn Prod.snd ((S.filter (fun p => p.1 = x)) : Set (ℝ × ℝ)) := by
        intro p1 hp1 p2 hp2 hy
        have hx1 : p1.1 = x := (Finset.mem_filter.mp hp1).2
        have hx2 : p2.1 = x := (Finset.mem_filter.mp hp2).2
        exact Prod.ext (hx1.trans hx2.symm) hy
      rw [← Finset.card_image_of_injOn h_inj_y]
      apply real_quad_at_most_two_roots (E1.a ^ 2) (-2 * E1.a ^ 2 * E1.cy)
        (E1.a ^ 2 * E1.cy ^ 2 + E1.b ^ 2 * (x - E1.cx) ^ 2 - E1.a ^ 2 * E1.b ^ 2)
        (Or.inl (pow_ne_zero 2 ha1.ne'))
      intro y hy
      obtain ⟨p, hp_f, rfl⟩ := Finset.mem_image.mp hy
      obtain ⟨hp_S, hpx⟩ := Finset.mem_filter.mp hp_f
      have he1 := h_eq1 p hp_S
      rw [hpx] at he1
      linarith only [he1, sq_sub_sq p.2 E1.cy, sub_sq p.2 E1.cy]
    have h_sub : S ⊆ (S.image Prod.fst).biUnion (fun x => S.filter (fun p => p.1 = x)) := by
      intro p hp
      exact Finset.mem_biUnion.mpr ⟨p.1, Finset.mem_image_of_mem _ hp, Finset.mem_filter.mpr ⟨hp, rfl⟩⟩
    calc S.card
        ≤ ((S.image Prod.fst).biUnion (fun x => S.filter (fun p => p.1 = x))).card :=
          Finset.card_le_card h_sub
      _ ≤ ∑ x ∈ S.image Prod.fst, (S.filter (fun p => p.1 = x)).card := Finset.card_biUnion_le
      _ ≤ ∑ _x ∈ S.image Prod.fst, 2 := Finset.sum_le_sum h_fiber_le2
      _ = (S.image Prod.fst).card * 2 := by simp
      _ ≤ 4 := by omega

/-- 有理球极单位圆参数化 `ω(u) = ((1 - u²)/(1 + u²), 2u/(1 + u²))`（覆盖 `𝕊¹ \ {(-1, 0)}`）。 -/
def stereoDir (u : ℝ) : ℝ × ℝ :=
  ((1 - u ^ 2) / (1 + u ^ 2), (2 * u) / (1 + u ^ 2))

private theorem stereoDir_unit (u : ℝ) :
    (stereoDir u).1 ^ 2 + (stereoDir u).2 ^ 2 = 1 := by
  dsimp [stereoDir]
  have hpos : 1 + u ^ 2 ≠ 0 := by positivity
  field_simp [hpos]; ring

private theorem stereoDir_injective : Function.Injective stereoDir := by
  intro u1 u2 h
  have h1 : 1 + u1 ^ 2 ≠ 0 := by positivity
  have h2 : 1 + u2 ^ 2 ≠ 0 := by positivity
  have h_inv : ∀ u : ℝ, 1 + u ^ 2 ≠ 0 → (stereoDir u).2 / (1 + (stereoDir u).1) = u := by
    intro u hu
    dsimp [stereoDir]
    have h_den : 1 + (1 - u ^ 2) / (1 + u ^ 2) = 2 / (1 + u ^ 2) := by field_simp [hu]; ring
    rw [h_den]
    field_simp [hu]
  calc u1 = (stereoDir u1).2 / (1 + (stereoDir u1).1) := (h_inv u1 h1).symm
    _ = (stereoDir u2).2 / (1 + (stereoDir u2).1) := by rw [h]
    _ = u2 := h_inv u2 h2

/-- 围绕中心 `z0` 的三层极角分层：`0` 为 `z0` 本身，`1` 为负 `x` 射线，`2` 为其余方向 `𝕊¹ \ {(-1, 0)}`。 -/
def polarTier (z0 p : ℝ × ℝ) : ℕ :=
  if p = z0 then 0
  else if p.2 - z0.2 = 0 ∧ p.1 - z0.1 < 0 then 1
  else 2

/-- 围绕中心 `z0` 的有理半角参数 `u(p) = dy / (r + dx)`。 -/
def polarU (z0 p : ℝ × ℝ) : ℝ :=
  let dx := p.1 - z0.1
  let dy := p.2 - z0.2
  dy / (Real.sqrt (dx ^ 2 + dy ^ 2) + dx)

/-- 围绕中心 `z0` 的完备极角全预序（无需任何三角函数！）。 -/
def polarLe (z0 p q : ℝ × ℝ) : Prop :=
  polarTier z0 p < polarTier z0 q ∨
    (polarTier z0 p = polarTier z0 q ∧ polarU z0 p ≤ polarU z0 q)

/-- 在第 `2` 层（非中心且不在负 `x` 射线上）的点精确满足 `p = z0 + r · stereoDir (polarU z0 p)`。 -/
private theorem tier2_eq_stereoDir (z0 p : ℝ × ℝ) (ht : polarTier z0 p = 2) :
    ∃ r > 0,
      p.1 = z0.1 + r * (stereoDir (polarU z0 p)).1 ∧
      p.2 = z0.2 + r * (stereoDir (polarU z0 p)).2 := by
  unfold polarTier at ht
  by_cases hpz : p = z0
  · simp only [hpz, ↓reduceIte] at ht; omega
  by_cases hneg : p.2 - z0.2 = 0 ∧ p.1 - z0.1 < 0
  · simp only [hpz, hneg.1, hneg.2, and_self, ↓reduceIte] at ht; omega
  obtain ⟨dx, hdx⟩ : ∃ dx, dx = p.1 - z0.1 := ⟨_, rfl⟩
  obtain ⟨dy, hdy⟩ : ∃ dy, dy = p.2 - z0.2 := ⟨_, rfl⟩
  have h_not_both0 : dx ≠ 0 ∨ dy ≠ 0 := by
    by_contra! h0
    apply hpz
    exact Prod.ext (by linarith only [hdx, h0.1]) (by linarith only [hdy, h0.2])
  have h_sq_pos : 0 < dx ^ 2 + dy ^ 2 := by
    rcases h_not_both0 with h | h
    · exact add_pos_of_pos_of_nonneg (sq_pos_of_ne_zero h) (sq_nonneg _)
    · exact add_pos_of_nonneg_of_pos (sq_nonneg _) (sq_pos_of_ne_zero h)
  obtain ⟨r, hr_def⟩ : ∃ r, r = Real.sqrt (dx ^ 2 + dy ^ 2) := ⟨_, rfl⟩
  have hr_pos : 0 < r := by rw [hr_def]; exact Real.sqrt_pos.mpr h_sq_pos
  have hr_sq : r ^ 2 = dx ^ 2 + dy ^ 2 := by rw [hr_def]; exact Real.sq_sqrt h_sq_pos.le
  have h_rdx_pos : 0 < r + dx := by
    have h_abs : |dx| ≤ r := by
      have : dx ^ 2 ≤ r ^ 2 := by linarith only [hr_sq, sq_nonneg dy]
      exact (sq_le_sq.mp this).trans_eq (abs_of_pos hr_pos)
    have h_ge : -r ≤ dx := (abs_le.mp h_abs).1
    by_contra! h_le0
    have h_eq : dx = -r := by linarith only [h_ge, h_le0]
    have hdy2 : dy ^ 2 = 0 := by
      have : (-r) ^ 2 + dy ^ 2 = r ^ 2 := by rw [← h_eq, hr_sq]
      linarith only [this, neg_sq r]
    have hdy0 : dy = 0 := sq_eq_zero_iff.mp hdy2
    have hdx_lt : dx < 0 := by linarith only [h_eq, hr_pos]
    exact hneg ⟨hdy.symm ▸ hdy0, hdx.symm ▸ hdx_lt⟩
  have hu_eq : polarU z0 p = dy / (r + dx) := by
    dsimp [polarU]
    rw [← hdx, ← hdy, ← hr_def]
  refine ⟨r, hr_pos, ?_, ?_⟩
  · rw [hu_eq]; dsimp [stereoDir]
    have hrdx_ne : r + dx ≠ 0 := h_rdx_pos.ne'
    have h1u : 1 + (dy / (r + dx)) ^ 2 = (2 * r) / (r + dx) := by
      field_simp [hrdx_ne]; linarith only [hr_sq]
    have h1mu : 1 - (dy / (r + dx)) ^ 2 = (2 * dx) / (r + dx) := by
      field_simp [hrdx_ne]; linarith only [hr_sq]
    rw [h1u, h1mu]
    have hr_ne : r ≠ 0 := hr_pos.ne'
    field_simp [hrdx_ne, hr_ne]
    linarith only [hdx]
  · rw [hu_eq]; dsimp [stereoDir]
    have hrdx_ne : r + dx ≠ 0 := h_rdx_pos.ne'
    have h1u : 1 + (dy / (r + dx)) ^ 2 = (2 * r) / (r + dx) := by
      field_simp [hrdx_ne]; linarith only [hr_sq]
    rw [h1u]
    have hr_ne : r ≠ 0 := hr_pos.ne'
    field_simp [hrdx_ne, hr_ne]
    linarith only [hdy]

/-- `z0`-刺穿开椭圆 `E` 沿任意全平面方向 `(c, s)` 的安全归一化径向边界函数（在 `c² + s² = 1` 上给出精确退出半径）。 -/
private def ellRadialSafe (z0 : ℝ × ℝ) (E : SemiAxisEllipse2 ℝ) (cs : ℝ × ℝ) : ℝ :=
  let A := max ((max E.a E.b) ^ 2)⁻¹ (cs.1 ^ 2 / E.a ^ 2 + cs.2 ^ 2 / E.b ^ 2)
  let B := ((E.cx - z0.1) * cs.1) / E.a ^ 2 + ((E.cy - z0.2) * cs.2) / E.b ^ 2
  let C := max 0 (1 - ((z0.1 - E.cx) / E.a) ^ 2 - ((z0.2 - E.cy) / E.b) ^ 2)
  (B + Real.sqrt (B ^ 2 + A * C)) / A

private theorem ellRadialSafe_continuous (z0 : ℝ × ℝ) (E : SemiAxisEllipse2 ℝ) :
    Continuous (ellRadialSafe z0 E) := by
  unfold ellRadialSafe
  have hA_cont : Continuous (fun cs : ℝ × ℝ =>
      max ((max E.a E.b) ^ 2)⁻¹ (cs.1 ^ 2 / E.a ^ 2 + cs.2 ^ 2 / E.b ^ 2)) := by
    exact continuous_const.max
      (((continuous_fst.pow 2).div_const _).add ((continuous_snd.pow 2).div_const _))
  have hB_cont : Continuous (fun cs : ℝ × ℝ =>
      ((E.cx - z0.1) * cs.1) / E.a ^ 2 + ((E.cy - z0.2) * cs.2) / E.b ^ 2) := by
    exact ((continuous_const.mul continuous_fst).div_const _).add
      ((continuous_const.mul continuous_snd).div_const _)
  have hA_ne : ∀ cs : ℝ × ℝ,
      max ((max E.a E.b) ^ 2)⁻¹ (cs.1 ^ 2 / E.a ^ 2 + cs.2 ^ 2 / E.b ^ 2) ≠ 0 := by
    intro cs
    have hm : 0 < max E.a E.b := lt_max_of_lt_left E.a_pos
    have hinv : 0 < ((max E.a E.b) ^ 2)⁻¹ := inv_pos.mpr (sq_pos_of_pos hm)
    exact (lt_of_lt_of_le hinv (le_max_left _ _)).ne'
  exact (hB_cont.add ((hB_cont.pow 2).add (hA_cont.mul continuous_const)).sqrt).div hA_cont hA_ne

private theorem ellRadialSafe_spec (z0 : ℝ × ℝ) (E : SemiAxisEllipse2 ℝ) (hz0 : E.contains z0)
    (cs : ℝ × ℝ) (hunit : cs.1 ^ 2 + cs.2 ^ 2 = 1) :
    let ρ := ellRadialSafe z0 E cs
    0 < ρ ∧
      E.onBoundary (z0.1 + ρ * cs.1, z0.2 + ρ * cs.2) ∧
      (∀ r : ℝ, 0 < r → (E.contains (z0.1 + r * cs.1, z0.2 + r * cs.2) ↔ r < ρ)) := by
  have ha : 0 < E.a := E.a_pos
  have hb : 0 < E.b := E.b_pos
  have hz0' : ((z0.1 - E.cx) / E.a) ^ 2 + ((z0.2 - E.cy) / E.b) ^ 2 < 1 := by
    unfold SemiAxisEllipse2.contains at hz0
    have : ((z0.1 - E.cx) / E.a) * ((z0.1 - E.cx) / E.a) +
        ((z0.2 - E.cy) / E.b) * ((z0.2 - E.cy) / E.b) =
        ((z0.1 - E.cx) / E.a) ^ 2 + ((z0.2 - E.cy) / E.b) ^ 2 := by ring
    linarith only [hz0, this]
  obtain ⟨A, hA_def⟩ : ∃ A, A = cs.1 ^ 2 / E.a ^ 2 + cs.2 ^ 2 / E.b ^ 2 := ⟨_, rfl⟩
  obtain ⟨B, hB_def⟩ : ∃ B, B = ((E.cx - z0.1) * cs.1) / E.a ^ 2 + ((E.cy - z0.2) * cs.2) / E.b ^ 2 := ⟨_, rfl⟩
  obtain ⟨C, hC_def⟩ : ∃ C, C = 1 - ((z0.1 - E.cx) / E.a) ^ 2 - ((z0.2 - E.cy) / E.b) ^ 2 := ⟨_, rfl⟩
  have hC_pos : 0 < C := by rw [hC_def]; linarith only [hz0']
  have hA_lo : ((max E.a E.b) ^ 2)⁻¹ ≤ A := by
    have hm_pos : 0 < max E.a E.b := lt_max_of_lt_left ha
    have ha_le : E.a ^ 2 ≤ (max E.a E.b) ^ 2 := pow_le_pow_left₀ ha.le (le_max_left _ _) 2
    have hb_le : E.b ^ 2 ≤ (max E.a E.b) ^ 2 := pow_le_pow_left₀ hb.le (le_max_right _ _) 2
    have h1 : cs.1 ^ 2 / (max E.a E.b) ^ 2 ≤ cs.1 ^ 2 / E.a ^ 2 :=
      div_le_div_of_nonneg_left (sq_nonneg _) (sq_pos_of_pos ha) ha_le
    have h2 : cs.2 ^ 2 / (max E.a E.b) ^ 2 ≤ cs.2 ^ 2 / E.b ^ 2 :=
      div_le_div_of_nonneg_left (sq_nonneg _) (sq_pos_of_pos hb) hb_le
    calc ((max E.a E.b) ^ 2)⁻¹
        = (cs.1 ^ 2 + cs.2 ^ 2) / (max E.a E.b) ^ 2 := by rw [hunit, one_div]
      _ = cs.1 ^ 2 / (max E.a E.b) ^ 2 + cs.2 ^ 2 / (max E.a E.b) ^ 2 := add_div _ _ _
      _ ≤ A := by rw [hA_def]; linarith only [h1, h2]
  have hA_pos : 0 < A := by
    have hm_pos : 0 < max E.a E.b := lt_max_of_lt_left ha
    exact lt_of_lt_of_le (inv_pos.mpr (sq_pos_of_pos hm_pos)) hA_lo
  have hρ_eq : ellRadialSafe z0 E cs = (B + Real.sqrt (B ^ 2 + A * C)) / A := by
    unfold ellRadialSafe
    rw [← hA_def, ← hB_def, ← hC_def, max_eq_right hA_lo, max_eq_right hC_pos.le]
  dsimp only
  obtain ⟨S, hS_def⟩ : ∃ S, S = Real.sqrt (B ^ 2 + A * C) := ⟨_, rfl⟩
  have hdisc_pos : 0 < B ^ 2 + A * C := add_pos_of_nonneg_of_pos (sq_nonneg _) (mul_pos hA_pos hC_pos)
  have hS_sq : S ^ 2 = B ^ 2 + A * C := by rw [hS_def]; exact Real.sq_sqrt hdisc_pos.le
  have hS_gt_abs : |B| < S := by
    have h_lt : B ^ 2 < S ^ 2 := by linarith only [hS_sq, mul_pos hA_pos hC_pos]
    have hS_pos : 0 < S := by rw [hS_def]; exact Real.sqrt_pos.mpr hdisc_pos
    exact (sq_lt_sq.mp h_lt).trans_eq (abs_of_pos hS_pos)
  have hBS_pos : 0 < B + S := by linarith only [(abs_lt.mp hS_gt_abs).1]
  have hBS_neg : B - S < 0 := by linarith only [(abs_lt.mp hS_gt_abs).2]
  obtain ⟨ρ, hρ_var⟩ : ∃ ρ, ρ = ellRadialSafe z0 E cs := ⟨_, rfl⟩
  rw [← hρ_var]
  have hρ_val : ρ = (B + S) / A := by rw [hρ_var, hρ_eq, ← hS_def]
  have hρ_pos : 0 < ρ := by rw [hρ_val]; exact div_pos hBS_pos hA_pos
  -- 统一二次展开：对任意 r : ℝ，椭圆归一化平方和 - 1 等于 A * r^2 - 2 * B * r - C
  have h_quad : ∀ r : ℝ,
      (((z0.1 + r * cs.1) - E.cx) / E.a) ^ 2 + (((z0.2 + r * cs.2) - E.cy) / E.b) ^ 2 - 1 =
      A * r ^ 2 - 2 * B * r - C := by
    intro r
    rw [hA_def, hB_def, hC_def]
    have ha2 : E.a ^ 2 ≠ 0 := pow_ne_zero 2 ha.ne'
    have hb2 : E.b ^ 2 ≠ 0 := pow_ne_zero 2 hb.ne'
    rw [div_pow, div_pow, div_pow, div_pow]
    field_simp [ha2, hb2]
    ring
  have h_roots : ∀ r : ℝ,
      A * r ^ 2 - 2 * B * r - C = A * (r - ρ) * (r - (B - S) / A) := by
    intro r
    rw [hρ_val]
    have hA_ne : A ≠ 0 := hA_pos.ne'
    field_simp [hA_ne]
    linarith only [hS_sq, (by ring : (A * r - (B + S)) * (A * r - (B - S)) = A ^ 2 * r ^ 2 - 2 * A * B * r + (B ^ 2 - S ^ 2))]
  refine ⟨hρ_pos, ?_, ?_⟩
  · unfold SemiAxisEllipse2.onBoundary
    have hq := h_quad ρ
    rw [h_roots ρ, sub_self, mul_zero, zero_mul] at hq
    linarith only [hq]
  · intro r hr
    unfold SemiAxisEllipse2.contains
    have h_sq : (((z0.1 + r * cs.1) - E.cx) / E.a) * (((z0.1 + r * cs.1) - E.cx) / E.a) +
        (((z0.2 + r * cs.2) - E.cy) / E.b) * (((z0.2 + r * cs.2) - E.cy) / E.b) =
        (((z0.1 + r * cs.1) - E.cx) / E.a) ^ 2 + (((z0.2 + r * cs.2) - E.cy) / E.b) ^ 2 := by ring
    have hq := h_quad r
    rw [h_roots r] at hq
    have h_second_pos : 0 < r - (B - S) / A := by
      have h_neg_div : (B - S) / A < 0 := div_neg_of_neg_of_pos hBS_neg hA_pos
      linarith only [hr, h_neg_div]
    constructor
    · intro h_in
      have h_prod_neg : (A * (r - (B - S) / A)) * (r - ρ) < 0 := by linarith only [h_in, h_sq, hq]
      have h_pos_fac : 0 < A * (r - (B - S) / A) := mul_pos hA_pos h_second_pos
      by_contra! h_ge
      have : 0 ≤ (A * (r - (B - S) / A)) * (r - ρ) := mul_nonneg h_pos_fac.le (by linarith only [h_ge])
      linarith only [h_prod_neg, this]
    · intro h_lt
      have h_prod_neg : A * (r - ρ) * (r - (B - S) / A) < 0 := by
        have h1 : A * (r - ρ) < 0 := mul_neg_of_pos_of_neg hA_pos (by linarith only [h_lt])
        exact mul_neg_of_neg_of_pos h1 h_second_pos
      linarith only [h_sq, hq, h_prod_neg]

/-- **定理 18（无胖度假设共中心开椭圆有理极角序无 `6` 点交替定理）**：
    设 `E1, E2` 为任意两颗均包含 `z0` 的轴平行开椭圆（**无需任何胖度假设！**）。
    则在围绕 `z0` 的有理球极极角序 `polarLe z0` 下，绝不存在 `6` 个有序点 `p₀, ..., p₅`
    交替属于 `E1 \ E2` 与 `E2 \ E1`（即共中心开椭圆超图严格为 `(AB)³`-free，`s = 4`）！ -/
theorem origin_stabbed_ellipses_no_six_polar_alternation
    (z0 : ℝ × ℝ) (E1 E2 : SemiAxisEllipse2 ℝ)
    (hz1 : E1.contains z0) (hz2 : E2.contains z0)
    (p : Fin 6 → ℝ × ℝ)
    (h_ord : ∀ i : Fin 5, polarLe z0 (p i.castSucc) (p i.succ))
    (h_alt : ∀ k : Fin 6,
      if k.1 % 2 = 0 then (E1.contains (p k) ∧ ¬ E2.contains (p k))
      else (E2.contains (p k) ∧ ¬ E1.contains (p k))) :
    False := by
  have h0 : E1.contains (p 0) ∧ ¬ E2.contains (p 0) := by simpa using h_alt 0
  have h1 : E2.contains (p 1) ∧ ¬ E1.contains (p 1) := by simpa using h_alt 1
  have hne : E1 ≠ E2 := fun heq => h0.2 (heq ▸ h0.1)
  -- 没有点能处于第 0 层（p k ≠ z0）
  have h_tier_pos : ∀ k : Fin 6, 1 ≤ polarTier z0 (p k) := by
    intro k
    unfold polarTier
    by_cases hpz : p k = z0
    · exfalso
      have hk := h_alt k
      rw [hpz] at hk
      by_cases hmod : k.1 % 2 = 0
      · simp [hmod, hz1, hz2] at hk
      · simp [hmod, hz1, hz2] at hk
    · simp only [hpz, ↓reduceIte]
      split_ifs <;> omega
  have h_tier_le2 : ∀ q : ℝ × ℝ, polarTier z0 q ≤ 2 := by
    intro q; unfold polarTier
    split_ifs <;> omega
  have h_tier_mono : ∀ i : Fin 5, polarTier z0 (p i.castSucc) ≤ polarTier z0 (p i.succ) := by
    intro i
    rcases h_ord i with hlt | ⟨heq, _⟩ <;> omega
  -- 证明 p 1 必在第 2 层（不可能 p 0 与 p 1 同在第 1 层负 x 射线上交替！）
  have h_p1_tier2 : polarTier z0 (p 1) = 2 := by
    have h_le := h_tier_le2 (p 1)
    have h_ge := h_tier_pos 1
    by_contra h_ne2
    have ht1 : polarTier z0 (p 1) = 1 := by omega
    have ht0 : polarTier z0 (p 0) = 1 := by
      have hm0 : polarTier z0 (p 0) ≤ polarTier z0 (p 1) := h_tier_mono 0
      have hp0 := h_tier_pos 0
      omega
    -- 第 1 层点形如 z0 + r * (-1, 0) (r > 0)
    have h_ray : ∀ q : ℝ × ℝ, polarTier z0 q = 1 →
        ∃ r > 0, q = (z0.1 + r * (-1 : ℝ), z0.2 + r * (0 : ℝ)) := by
      intro q hq
      unfold polarTier at hq
      by_cases hqz : q = z0
      · simp only [hqz, ↓reduceIte] at hq; omega
      by_cases hqn : q.2 - z0.2 = 0 ∧ q.1 - z0.1 < 0
      · refine ⟨-(q.1 - z0.1), by linarith only [hqn.2], ?_⟩
        exact Prod.ext (by ring) (by linarith only [hqn.1])
      · simp only [hqz, hqn, ↓reduceIte] at hq; omega
    obtain ⟨r0, hr0, hp0_eq⟩ := h_ray (p 0) ht0
    obtain ⟨r1, hr1, hp1_eq⟩ := h_ray (p 1) ht1
    have hunit_neg : ((-1 : ℝ), (0 : ℝ)).1 ^ 2 + ((-1 : ℝ), (0 : ℝ)).2 ^ 2 = 1 := by norm_num
    obtain ⟨_, _, h_sp1⟩ := ellRadialSafe_spec z0 E1 hz1 (-1, 0) hunit_neg
    obtain ⟨_, _, h_sp2⟩ := ellRadialSafe_spec z0 E2 hz2 (-1, 0) hunit_neg
    have h0_in1 : r0 < ellRadialSafe z0 E1 (-1, 0) := (h_sp1 r0 hr0).mp (hp0_eq ▸ h0.1)
    have h0_out2 : ellRadialSafe z0 E2 (-1, 0) ≤ r0 :=
      le_of_not_gt (fun hlt => h0.2 (hp0_eq.symm ▸ (h_sp2 r0 hr0).mpr hlt))
    have h1_in2 : r1 < ellRadialSafe z0 E2 (-1, 0) := (h_sp2 r1 hr1).mp (hp1_eq ▸ h1.1)
    have h1_out1 : ellRadialSafe z0 E1 (-1, 0) ≤ r1 :=
      le_of_not_gt (fun hlt => h1.2 (hp1_eq.symm ▸ (h_sp1 r1 hr1).mpr hlt))
    linarith only [h0_in1, h0_out2, h1_in2, h1_out1]
  have hp2_t2 : polarTier z0 (p 2) = 2 := by
    have hm1 : polarTier z0 (p 1) ≤ polarTier z0 (p 2) := h_tier_mono 1
    have hle := h_tier_le2 (p 2); omega
  have hp3_t2 : polarTier z0 (p 3) = 2 := by
    have hm2 : polarTier z0 (p 2) ≤ polarTier z0 (p 3) := h_tier_mono 2
    have hle := h_tier_le2 (p 3); omega
  have hp4_t2 : polarTier z0 (p 4) = 2 := by
    have hm3 : polarTier z0 (p 3) ≤ polarTier z0 (p 4) := h_tier_mono 3
    have hle := h_tier_le2 (p 4); omega
  have hp5_t2 : polarTier z0 (p 5) = 2 := by
    have hm4 : polarTier z0 (p 4) ≤ polarTier z0 (p 5) := h_tier_mono 4
    have hle := h_tier_le2 (p 5); omega
  have h_ge1_tier2 : ∀ k : Fin 6, 1 ≤ k.1 → polarTier z0 (p k) = 2 := by
    intro k hk
    match k with
    | ⟨0, _⟩ => dsimp at hk; omega
    | ⟨1, _⟩ => exact h_p1_tier2
    | ⟨2, _⟩ => exact hp2_t2
    | ⟨3, _⟩ => exact hp3_t2
    | ⟨4, _⟩ => exact hp4_t2
    | ⟨5, _⟩ => exact hp5_t2
  -- 定义连续径向差函数 g(u) = ρ₁(stereoDir u) - ρ₂(stereoDir u)
  let G (cs : ℝ × ℝ) : ℝ := ellRadialSafe z0 E1 cs - ellRadialSafe z0 E2 cs
  have hG_cont : Continuous G := (ellRadialSafe_continuous z0 E1).sub (ellRadialSafe_continuous z0 E2)
  have hstereo_cont : Continuous stereoDir := by
    unfold stereoDir
    have hden : Continuous (fun u : ℝ => 1 + u ^ 2) := continuous_const.add (continuous_id.pow 2)
    have hne_den : ∀ u : ℝ, 1 + u ^ 2 ≠ 0 := fun u => by positivity
    exact Continuous.prodMk
      ((continuous_const.sub (continuous_id.pow 2)).div hden hne_den)
      ((continuous_const.mul continuous_id).div hden hne_den)
  let g (u : ℝ) : ℝ := G (stereoDir u)
  have hg_cont : Continuous g := hG_cont.comp hstereo_cont
  -- 第 2 层点的符号性质
  have h_tier2_sign : ∀ k : Fin 6, polarTier z0 (p k) = 2 →
      if k.1 % 2 = 0 then 0 < g (polarU z0 (p k)) else g (polarU z0 (p k)) < 0 := by
    intro k htk
    obtain ⟨rk, hrk, hpx, hpy⟩ := tier2_eq_stereoDir z0 (p k) htk
    have hp_eq : p k = (z0.1 + rk * (stereoDir (polarU z0 (p k))).1,
        z0.2 + rk * (stereoDir (polarU z0 (p k))).2) := Prod.ext hpx hpy
    have hunit := stereoDir_unit (polarU z0 (p k))
    obtain ⟨_, _, hsp1⟩ := ellRadialSafe_spec z0 E1 hz1 _ hunit
    obtain ⟨_, _, hsp2⟩ := ellRadialSafe_spec z0 E2 hz2 _ hunit
    have hk_alt := h_alt k
    by_cases hmod : k.1 % 2 = 0
    · simp only [hmod, ↓reduceIte] at hk_alt ⊢
      have hin1 : rk < ellRadialSafe z0 E1 (stereoDir (polarU z0 (p k))) :=
        (hsp1 rk hrk).mp (hp_eq ▸ hk_alt.1)
      have hout2 : ellRadialSafe z0 E2 (stereoDir (polarU z0 (p k))) ≤ rk :=
        le_of_not_gt (fun hlt => hk_alt.2 (hp_eq.symm ▸ (hsp2 rk hrk).mpr hlt))
      dsimp [g, G]; linarith only [hin1, hout2]
    · simp only [hmod, ↓reduceIte] at hk_alt ⊢
      have hin2 : rk < ellRadialSafe z0 E2 (stereoDir (polarU z0 (p k))) :=
        (hsp2 rk hrk).mp (hp_eq ▸ hk_alt.1)
      have hout1 : ellRadialSafe z0 E1 (stereoDir (polarU z0 (p k))) ≤ rk :=
        le_of_not_gt (fun hlt => hk_alt.2 (hp_eq.symm ▸ (hsp1 rk hrk).mpr hlt))
      dsimp [g, G]; linarith only [hin2, hout1]
  -- 为索引 0 统一选取实参数 u0 ≤ polarU z0 (p 1) 使 0 < g u0（无论 p 0 在第 2 层还是第 1 层！）
  have h_u0_exists : ∃ u0 : ℝ, u0 ≤ polarU z0 (p 1) ∧ 0 < g u0 := by
    by_cases ht0 : polarTier z0 (p 0) = 2
    · refine ⟨polarU z0 (p 0), ?_, ?_⟩
      · have ho0 : polarLe z0 (p 0) (p 1) := h_ord 0
        rcases ho0 with hlt | ⟨_, hle⟩
        · rw [ht0, h_p1_tier2] at hlt; omega
        · exact hle
      · have hs0 := h_tier2_sign 0 ht0
        simpa using hs0
    · have ht0_1 : polarTier z0 (p 0) = 1 := by
        have := h_tier_pos 0; have := h_tier_le2 (p 0); omega
      unfold polarTier at ht0_1
      have hp0z : p 0 ≠ z0 := by intro h; simp only [h, ↓reduceIte] at ht0_1; omega
      have hneg0 : (p 0).2 - z0.2 = 0 ∧ (p 0).1 - z0.1 < 0 := by
        by_contra hn; simp only [hp0z, hn, ↓reduceIte] at ht0_1; omega
      let r0 := -((p 0).1 - z0.1)
      have hr0 : 0 < r0 := by dsimp [r0]; linarith only [hneg0.2]
      have hp0_eq : p 0 = (z0.1 + r0 * (-1 : ℝ), z0.2 + r0 * (0 : ℝ)) :=
        Prod.ext (by dsimp [r0]; ring) (by linarith only [hneg0.1])
      have hunit_neg : ((-1 : ℝ), (0 : ℝ)).1 ^ 2 + ((-1 : ℝ), (0 : ℝ)).2 ^ 2 = 1 := by norm_num
      obtain ⟨_, _, hsp1⟩ := ellRadialSafe_spec z0 E1 hz1 (-1, 0) hunit_neg
      obtain ⟨_, _, hsp2⟩ := ellRadialSafe_spec z0 E2 hz2 (-1, 0) hunit_neg
      have hin1 : r0 < ellRadialSafe z0 E1 (-1, 0) := (hsp1 r0 hr0).mp (hp0_eq ▸ h0.1)
      have hout2 : ellRadialSafe z0 E2 (-1, 0) ≤ r0 :=
        le_of_not_gt (fun hlt => h0.2 (hp0_eq.symm ▸ (hsp2 r0 hr0).mpr hlt))
      have hG_neg_pos : 0 < G (-1, 0) := by dsimp [G]; linarith only [hin1, hout2]
      obtain ⟨δ, hδ_pos, hδ_ball⟩ :=
        Metric.continuous_iff.mp hG_cont (-1, 0) (G (-1, 0) / 2) (by linarith only [hG_neg_pos])
      let M := max 2 (max (-polarU z0 (p 1) + 1) (4 / δ))
      have hM_ge2 : 2 ≤ M := le_max_left _ _
      have hM_u1 : -polarU z0 (p 1) + 1 ≤ M := le_trans (le_max_left _ _) (le_max_right _ _)
      have hM_δ : 4 / δ ≤ M := le_trans (le_max_right _ _) (le_max_right _ _)
      let u0 := -M
      refine ⟨u0, by dsimp [u0]; linarith only [hM_u1], ?_⟩
      have hM_pos : 0 < M := by linarith only [hM_ge2]
      have h1u0 : M ^ 2 < 1 + u0 ^ 2 := by dsimp [u0]; linarith only [neg_sq M]
      have h_d1 : |(stereoDir u0).1 - (-1)| < δ := by
        have h_eq : (stereoDir u0).1 - (-1) = 2 / (1 + u0 ^ 2) := by
          dsimp [stereoDir]; have : 1 + u0 ^ 2 ≠ 0 := by positivity
          field_simp [this]; ring
        rw [h_eq, abs_of_pos (by positivity)]
        have h_le1 : 2 / (1 + u0 ^ 2) < 2 / M := by
          have hM_le_sq : M ≤ M ^ 2 := by nlinarith only [hM_ge2]
          exact div_lt_div_of_pos_left (by norm_num) hM_pos (lt_of_le_of_lt hM_le_sq h1u0)
        have h_2M_δ : 2 / M < δ := by
          rw [div_lt_iff₀ hM_pos]
          have : 4 ≤ δ * M := by
            have hd := (div_le_iff₀ hδ_pos).mp hM_δ
            linarith only [hd, mul_comm M δ]
          linarith only [this]
        exact lt_trans h_le1 h_2M_δ
      have h_d2 : |(stereoDir u0).2| < δ := by
        dsimp [stereoDir, u0]
        rw [abs_div, abs_of_pos (by positivity : 0 < 1 + (-M) ^ 2)]
        have h_num : |2 * (-M)| = 2 * M := by
          rw [abs_mul, abs_of_pos (by norm_num : (0 : ℝ) < 2), abs_neg, abs_of_pos hM_pos]
        rw [h_num]
        have h_lt1 : (2 * M) / (1 + (-M) ^ 2) < 2 / M := by
          rw [div_lt_div_iff₀ (by positivity) hM_pos]
          nlinarith only [hM_pos]
        have h_2M_δ : 2 / M < δ := by
          rw [div_lt_iff₀ hM_pos]
          have hd := (div_le_iff₀ hδ_pos).mp hM_δ
          linarith only [hd, mul_comm M δ]
        exact lt_trans h_lt1 h_2M_δ
      have h_dist : dist (stereoDir u0) (-1, 0) < δ := by
        rw [Prod.dist_eq, max_lt_iff]
        refine ⟨?_, ?_⟩
        · rw [Real.dist_eq]; exact h_d1
        · rw [Real.dist_eq, sub_zero]; exact h_d2
      have h_close := hδ_ball (stereoDir u0) h_dist
      rw [Real.dist_eq] at h_close
      have h_lo := (abs_lt.mp h_close).1
      dsimp [g]
      linarith only [h_lo, hG_neg_pos]
  obtain ⟨u0, hu0_le, hu0_pos⟩ := h_u0_exists
  let u (k : Fin 6) : ℝ := if k.1 = 0 then u0 else polarU z0 (p k)
  have hu_mono : ∀ i : Fin 5, u i.castSucc ≤ u i.succ := by
    intro i
    match i with
    | ⟨0, _⟩ => dsimp [u]; exact hu0_le
    | ⟨1, _⟩ =>
      dsimp [u]
      have ho : polarLe z0 (p 1) (p 2) := h_ord 1
      rcases ho with hlt | ⟨_, hle⟩
      · rw [h_p1_tier2, hp2_t2] at hlt; omega
      · exact hle
    | ⟨2, _⟩ =>
      dsimp [u]
      have ho : polarLe z0 (p 2) (p 3) := h_ord 2
      rcases ho with hlt | ⟨_, hle⟩
      · rw [hp2_t2, hp3_t2] at hlt; omega
      · exact hle
    | ⟨3, _⟩ =>
      dsimp [u]
      have ho : polarLe z0 (p 3) (p 4) := h_ord 3
      rcases ho with hlt | ⟨_, hle⟩
      · rw [hp3_t2, hp4_t2] at hlt; omega
      · exact hle
    | ⟨4, _⟩ =>
      dsimp [u]
      have ho : polarLe z0 (p 4) (p 5) := h_ord 4
      rcases ho with hlt | ⟨_, hle⟩
      · rw [hp4_t2, hp5_t2] at hlt; omega
      · exact hle
  have hu_sign : ∀ k : Fin 6, if k.1 % 2 = 0 then 0 < g (u k) else g (u k) < 0 := by
    intro k
    match k with
    | ⟨0, _⟩ => simpa [u] using hu0_pos
    | ⟨1, _⟩ => simpa [u] using h_tier2_sign 1 h_p1_tier2
    | ⟨2, _⟩ => simpa [u] using h_tier2_sign 2 hp2_t2
    | ⟨3, _⟩ => simpa [u] using h_tier2_sign 3 hp3_t2
    | ⟨4, _⟩ => simpa [u] using h_tier2_sign 4 hp4_t2
    | ⟨5, _⟩ => simpa [u] using h_tier2_sign 5 hp5_t2
  -- 在 5 个相邻开区间 (u i, u (i+1)) 上由介值定理各提取 1 个根 w i
  have h_root : ∀ i : Fin 5, ∃ w : ℝ, u i.castSucc < w ∧ w < u i.succ ∧ g w = 0 := by
    intro i
    have hle := hu_mono i
    by_cases heven : i.1 % 2 = 0
    · have h_odd : (i.1 + 1) % 2 ≠ 0 := by omega
      have hs_l := hu_sign i.castSucc
      have hs_r := hu_sign i.succ
      simp only [Fin.val_castSucc, heven, ↓reduceIte] at hs_l
      simp only [Fin.val_succ, h_odd, ↓reduceIte] at hs_r
      have h0_mem : (0 : ℝ) ∈ Set.Icc (g (u i.succ)) (g (u i.castSucc)) := ⟨hs_r.le, hs_l.le⟩
      obtain ⟨w, hw_Icc, hgw⟩ :=
        intermediate_value_Icc' hle hg_cont.continuousOn h0_mem
      have hw_ne_l : w ≠ u i.castSucc := fun h => by rw [h] at hgw; linarith only [hgw, hs_l]
      have hw_ne_r : w ≠ u i.succ := fun h => by rw [h] at hgw; linarith only [hgw, hs_r]
      exact ⟨w, lt_of_le_of_ne hw_Icc.1 hw_ne_l.symm, lt_of_le_of_ne hw_Icc.2 hw_ne_r, hgw⟩
    · have h_even_next : (i.1 + 1) % 2 = 0 := by omega
      have hs_l := hu_sign i.castSucc
      have hs_r := hu_sign i.succ
      simp only [Fin.val_castSucc, heven, ↓reduceIte] at hs_l
      simp only [Fin.val_succ, h_even_next, ↓reduceIte] at hs_r
      have h0_mem : (0 : ℝ) ∈ Set.Icc (g (u i.castSucc)) (g (u i.succ)) := ⟨hs_l.le, hs_r.le⟩
      obtain ⟨w, hw_Icc, hgw⟩ :=
        intermediate_value_Icc hle hg_cont.continuousOn h0_mem
      have hw_ne_l : w ≠ u i.castSucc := fun h => by rw [h] at hgw; linarith only [hgw, hs_l]
      have hw_ne_r : w ≠ u i.succ := fun h => by rw [h] at hgw; linarith only [hgw, hs_r]
      exact ⟨w, lt_of_le_of_ne hw_Icc.1 hw_ne_l.symm, lt_of_le_of_ne hw_Icc.2 hw_ne_r, hgw⟩
  let w (i : Fin 5) : ℝ := Classical.choose (h_root i)
  have hw_spec : ∀ i : Fin 5, u i.castSucc < w i ∧ w i < u i.succ ∧ g (w i) = 0 :=
    fun i => Classical.choose_spec (h_root i)
  have hu_le : ∀ (a b : Fin 6), a ≤ b → u a ≤ u b := by
    intro a b hab
    obtain ⟨k, hk⟩ : ∃ k, b.1 = a.1 + k := ⟨b.1 - a.1, by rw [Fin.le_def] at hab; omega⟩
    induction k generalizing b with
    | zero =>
      have hab_eq : a = b := Fin.ext (by omega)
      rw [hab_eq]
    | succ k' ih =>
      let b' : Fin 6 := ⟨a.1 + k', by omega⟩
      have hb'_le : a ≤ b' := by rw [Fin.le_def]; dsimp [b']; omega
      have h_step := hu_mono ⟨a.1 + k', by omega⟩
      have hb'_eq : (⟨a.1 + k', by omega⟩ : Fin 5).castSucc = b' := Fin.ext rfl
      have hb_eq : (⟨a.1 + k', by omega⟩ : Fin 5).succ = b := Fin.ext (by dsimp; omega)
      rw [hb'_eq, hb_eq] at h_step
      exact le_trans (ih b' hb'_le rfl) h_step
  have hw_mono : StrictMono w := by
    intro i j hij
    have h_mid : i.succ ≤ j.castSucc := by
      rw [Fin.le_def]; rw [Fin.lt_def] at hij; dsimp; omega
    exact lt_trans (lt_of_lt_of_le (hw_spec i).2.1 (hu_le i.succ j.castSucc h_mid)) (hw_spec j).1
  let ρ (i : Fin 5) : ℝ := ellRadialSafe z0 E1 (stereoDir (w i))
  let q (i : Fin 5) : ℝ × ℝ :=
    (z0.1 + ρ i * (stereoDir (w i)).1, z0.2 + ρ i * (stereoDir (w i)).2)
  have hρ_pos : ∀ i : Fin 5, 0 < ρ i :=
    fun i => (ellRadialSafe_spec z0 E1 hz1 (stereoDir (w i)) (stereoDir_unit (w i))).1
  have hq_bd : ∀ i : Fin 5, E1.onBoundary (q i) ∧ E2.onBoundary (q i) := by
    intro i
    have hbd1 := (ellRadialSafe_spec z0 E1 hz1 (stereoDir (w i)) (stereoDir_unit (w i))).2.1
    have hbd2 := (ellRadialSafe_spec z0 E2 hz2 (stereoDir (w i)) (stereoDir_unit (w i))).2.1
    have hgw := (hw_spec i).2.2
    have hρ_eq : ρ i = ellRadialSafe z0 E2 (stereoDir (w i)) := by
      dsimp [ρ, g, G] at hgw ⊢
      linarith only [hgw]
    refine ⟨hbd1, ?_⟩
    dsimp [q]
    rw [hρ_eq]
    exact hbd2
  have hq_inj : Function.Injective q := by
    intro i j hq_eq
    have hx : ρ i * (stereoDir (w i)).1 = ρ j * (stereoDir (w j)).1 := by
      have := congrArg Prod.fst hq_eq; dsimp [q] at this; linarith only [this]
    have hy : ρ i * (stereoDir (w i)).2 = ρ j * (stereoDir (w j)).2 := by
      have := congrArg Prod.snd hq_eq; dsimp [q] at this; linarith only [this]
    have h_sq_eq : ρ i ^ 2 = ρ j ^ 2 := by
      calc ρ i ^ 2
          = ρ i ^ 2 * ((stereoDir (w i)).1 ^ 2 + (stereoDir (w i)).2 ^ 2) := by
              rw [stereoDir_unit, mul_one]
        _ = (ρ i * (stereoDir (w i)).1) ^ 2 + (ρ i * (stereoDir (w i)).2) ^ 2 := by ring
        _ = (ρ j * (stereoDir (w j)).1) ^ 2 + (ρ j * (stereoDir (w j)).2) ^ 2 := by rw [hx, hy]
        _ = ρ j ^ 2 * ((stereoDir (w j)).1 ^ 2 + (stereoDir (w j)).2 ^ 2) := by ring
        _ = ρ j ^ 2 := by rw [stereoDir_unit, mul_one]
    have hρ_i_pos := hρ_pos i
    have hρ_j_pos := hρ_pos j
    have hρ_fac : (ρ i - ρ j) * (ρ i + ρ j) = 0 := by linarith only [h_sq_eq, sq_sub_sq (ρ i) (ρ j)]
    have hρ_ij : ρ i = ρ j :=
      sub_eq_zero.mp ((mul_eq_zero.mp hρ_fac).resolve_right (by linarith only [hρ_i_pos, hρ_j_pos]))
    rw [hρ_ij] at hx hy
    have hst1 : (stereoDir (w i)).1 = (stereoDir (w j)).1 := mul_left_cancel₀ hρ_j_pos.ne' hx
    have hst2 : (stereoDir (w i)).2 = (stereoDir (w j)).2 := mul_left_cancel₀ hρ_j_pos.ne' hy
    exact hw_mono.injective (stereoDir_injective (Prod.ext hst1 hst2))
  let S : Finset (ℝ × ℝ) := Finset.univ.image q
  have hS_card : S.card = 5 := by
    dsimp [S]
    rw [Finset.card_image_of_injective _ hq_inj, Finset.card_fin]
  have hS_bd : ∀ pt ∈ S, E1.onBoundary pt ∧ E2.onBoundary pt := by
    intro pt hpt
    obtain ⟨i, _, rfl⟩ := Finset.mem_image.mp hpt
    exact hq_bd i
  have h_le4 := axis_ellipses_boundary_at_most_four_intersections E1 E2 hne S hS_bd
  omega

/-- 在非空有限集 `T` 上就任意自反、传递、完全二元关系 `R` 选取最小元。 -/
private theorem finset_exists_min_rel {α : Type} [DecidableEq α] (R : α → α → Prop)
    (h_refl : ∀ x, R x x)
    (h_trans : ∀ x y z, R x y → R y z → R x z)
    (h_tot : ∀ x y, R x y ∨ R y x) :
    ∀ (k : ℕ) (T : Finset α), T.card = k + 1 → ∃ x ∈ T, ∀ y ∈ T, R x y
  | 0, T, hcard => by
    obtain ⟨x, hx⟩ := Finset.card_pos.mp (by omega : 0 < T.card)
    refine ⟨x, hx, fun y hy => ?_⟩
    have hsub : ({x} : Finset α) ⊆ T := Finset.singleton_subset_iff.mpr hx
    have heq := Finset.eq_of_subset_of_card_le hsub (by simp [hcard])
    rw [← heq] at hy
    rw [Finset.mem_singleton.mp hy]
    exact h_refl x
  | k + 1, T, hcard => by
    obtain ⟨a, ha⟩ := Finset.card_pos.mp (by omega : 0 < T.card)
    have hcard' : (T.erase a).card = k + 1 := by rw [Finset.card_erase_of_mem ha]; omega
    obtain ⟨b, hb_er, hb_min⟩ := finset_exists_min_rel R h_refl h_trans h_tot k (T.erase a) hcard'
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

/-- 将任意有限集 `S` 按自反、传递、完全关系 `R` 非递减双射枚举为 `Fin S.card → α`。 -/
private theorem finset_sort_by_rel {α : Type} [DecidableEq α] (R : α → α → Prop)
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
    obtain ⟨x0, hx0, hx0_min⟩ := finset_exists_min_rel R h_refl h_trans h_tot n S hcard
    have hcard' : (S.erase x0).card = n := by rw [Finset.card_erase_of_mem hx0]; omega
    obtain ⟨f', hf'_inj, hf'_img, hf'_ord⟩ :=
      finset_sort_by_rel R h_refl h_trans h_tot n (S.erase x0) hcard'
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
        exfalso
        exact (Finset.mem_erase.mp (hf'_mem ⟨j.1 - 1, by omega⟩)).1 hij.symm
      · simp only [hi, hj, ↓reduceDIte] at hij
        exfalso
        exact (Finset.mem_erase.mp (hf'_mem ⟨i.1 - 1, by omega⟩)).1 hij
      · simp only [hi, hj, ↓reduceDIte] at hij
        have heq := hf'_inj hij
        have hval := congrArg Fin.val heq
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

/-- 列前 `k` 行的 Horner 二进制逆字典序键（`true ↦ 0, false ↦ 1`，第 `0` 行为最高有效位）。 -/
def colPrefixKey {n m : ℕ} (M : Fin n → Fin m → Bool) (c : Fin m) : ℕ → ℕ
  | 0 => 0
  | k + 1 =>
      2 * colPrefixKey M c k +
        (if h : k < n then (if M ⟨k, h⟩ c = true then 0 else 1) else 0)

private theorem colPrefixKey_lt_mono {n m : ℕ} (M : Fin n → Fin m → Bool) (a b : Fin m)
    {k : ℕ} (hlt : colPrefixKey M a k < colPrefixKey M b k) :
    ∀ d : ℕ, colPrefixKey M a (k + d) < colPrefixKey M b (k + d)
  | 0 => hlt
  | d + 1 => by
    have ih := colPrefixKey_lt_mono M a b hlt d
    rw [← Nat.add_assoc]
    dsimp only [colPrefixKey]
    have hbit_a : (if h : k + d < n then (if M ⟨k + d, h⟩ a = true then 0 else 1) else 0) ≤ 1 := by
      split_ifs <;> omega
    have hbit_b : 0 ≤ (if h : k + d < n then (if M ⟨k + d, h⟩ b = true then 0 else 1) else 0) := by
      split_ifs <;> omega
    omega

private theorem colPrefixKey_lt_witness {n m : ℕ} (M : Fin n → Fin m → Bool) (a b : Fin m) :
    ∀ k : ℕ, k ≤ n → colPrefixKey M a k < colPrefixKey M b k →
      ∃ r : Fin n, r.1 < k ∧ M r a = true ∧ M r b = false
  | 0, _, hlt => by simp [colPrefixKey] at hlt
  | k + 1, hk_le, hlt => by
    have hk_lt : k < n := by omega
    by_cases h_prev : colPrefixKey M a k < colPrefixKey M b k
    · obtain ⟨r, hr_lt, hra, hrb⟩ := colPrefixKey_lt_witness M a b k (by omega) h_prev
      exact ⟨r, by omega, hra, hrb⟩
    · dsimp [colPrefixKey] at hlt
      simp only [hk_lt, ↓reduceDIte] at hlt
      have h_eq : colPrefixKey M a k = colPrefixKey M b k := by
        have hba : colPrefixKey M b k ≤ colPrefixKey M a k := by omega
        by_cases hba_lt : colPrefixKey M b k < colPrefixKey M a k
        · have h1 : (if M ⟨k, hk_lt⟩ b = true then 0 else 1) ≤ 1 := by split_ifs <;> omega
          omega
        · omega
      rw [h_eq] at hlt
      cases hMa : M ⟨k, hk_lt⟩ a <;> cases hMb : M ⟨k, hk_lt⟩ b
      · simp [hMa, hMb] at hlt
      · simp [hMa, hMb] at hlt
      · exact ⟨⟨k, hk_lt⟩, by dsimp; omega, hMa, hMb⟩
      · simp [hMa, hMb] at hlt

/-- **定理 19a（Keszegh–Pálvölgyi 逆字典序列重排将无 `(s + 2)`-交替矩阵归约为诱导 `X_{s+1}`-free 矩阵定理）**：
    若布尔矩阵 `M : Fin n → Fin m → Bool` 的任意两列之间不存在长度为 `s + 2` 的诱导交替行序列，
    则按 Horner 列二进制键 `colPrefixKey M c n` 非递减重排列（双射 `σ : Fin m → Fin m`）后，
    所得矩阵 `M' r c = M r (σ c)` 严格为诱导 `X_{s+1}`-free！ -/
theorem kp_reverse_lex_reduces_alternation {n m : ℕ} (s : ℕ)
    (M : Fin n → Fin m → Bool)
    (h_no_alt : ∀ a b : Fin m,
      ¬ ∃ w : Fin (s + 2) → Fin n, StrictMono w ∧
        ∀ k : Fin (s + 2),
          if k.1 % 2 = 0 then (M (w k) a = true ∧ M (w k) b = false)
          else (M (w k) b = true ∧ M (w k) a = false)) :
    ∃ σ : Fin m → Fin m,
      Function.Injective σ ∧
      Finset.univ.image σ = Finset.univ ∧
      ∀ c1 c2 : Fin m, c1 < c2 →
        ¬ ∃ z : Fin (s + 1) → Fin n, StrictMono z ∧
          ∀ k : Fin (s + 1),
            if k.1 % 2 = 0 then (M (z k) (σ c1) = false ∧ M (z k) (σ c2) = true)
            else (M (z k) (σ c1) = true ∧ M (z k) (σ c2) = false) := by
  classical
  let R (a b : Fin m) : Prop := colPrefixKey M a n ≤ colPrefixKey M b n
  obtain ⟨σ, hσ_inj, hσ_img, hσ_ord⟩ :=
    finset_sort_by_rel R (fun _ => le_rfl) (fun _ _ _ => le_trans) (fun a b => le_total _ _)
      m Finset.univ (Finset.card_fin m)
  refine ⟨σ, hσ_inj, hσ_img, ?_⟩
  intro c1 c2 hc12 ⟨z, hz_mono, hz_alt⟩
  have h_key_le : colPrefixKey M (σ c1) n ≤ colPrefixKey M (σ c2) n :=
    hσ_ord c1 c2 hc12.le
  have hz0 : M (z 0) (σ c1) = false ∧ M (z 0) (σ c2) = true := by simpa using hz_alt 0
  have h_pref_lt : colPrefixKey M (σ c1) (z 0).1 < colPrefixKey M (σ c2) (z 0).1 := by
    by_contra h_not_lt
    have h_ge : colPrefixKey M (σ c2) (z 0).1 ≤ colPrefixKey M (σ c1) (z 0).1 := by omega
    have h_step_lt : colPrefixKey M (σ c2) ((z 0).1 + 1) < colPrefixKey M (σ c1) ((z 0).1 + 1) := by
      dsimp only [colPrefixKey]
      simp only [(z 0).2, ↓reduceDIte, hz0.1, hz0.2, Bool.false_eq_true, ↓reduceIte]
      omega
    have h_n_lt := colPrefixKey_lt_mono M (σ c2) (σ c1) h_step_lt (n - ((z 0).1 + 1))
    have h_idx : ((z 0).1 + 1) + (n - ((z 0).1 + 1)) = n := by
      have := (z 0).2; omega
    rw [h_idx] at h_n_lt
    omega
  obtain ⟨r_pre, hr_pre_lt, hr_pre1, hr_pre2⟩ :=
    colPrefixKey_lt_witness M (σ c1) (σ c2) (z 0).1 (z 0).2.le h_pref_lt
  let w (k : Fin (s + 2)) : Fin n :=
    if h : k.1 = 0 then r_pre else z ⟨k.1 - 1, by omega⟩
  have hw_mono : StrictMono w := by
    intro i j hij
    dsimp only [w]
    by_cases hi : i.1 = 0
    · have hj : j.1 ≠ 0 := by rw [Fin.lt_def] at hij; omega
      simp only [hi, hj, ↓reduceDIte]
      have hz0_le : z 0 ≤ z ⟨j.1 - 1, by omega⟩ :=
        hz_mono.monotone (by rw [Fin.le_def]; dsimp; omega)
      exact lt_of_lt_of_le (by rw [Fin.lt_def]; exact hr_pre_lt) hz0_le
    · have hj : j.1 ≠ 0 := by rw [Fin.lt_def] at hij; omega
      simp only [hi, hj, ↓reduceDIte]
      exact hz_mono (by rw [Fin.lt_def] at hij ⊢; dsimp; omega)
  apply h_no_alt (σ c1) (σ c2)
  refine ⟨w, hw_mono, ?_⟩
  intro k
  by_cases hk0 : k.1 = 0
  · dsimp only [w]
    simp only [hk0, ↓reduceDIte, Nat.zero_mod, ↓reduceIte]
    exact ⟨hr_pre1, hr_pre2⟩
  · have h_prev := hz_alt ⟨k.1 - 1, by omega⟩
    dsimp only [w]
    simp only [hk0, ↓reduceDIte]
    by_cases hev : k.1 % 2 = 0
    · have hodd : (k.1 - 1) % 2 ≠ 0 := by omega
      simp only [hev, ↓reduceIte]
      simp only [hodd, ↓reduceIte] at h_prev
      exact h_prev
    · have hev' : (k.1 - 1) % 2 = 0 := by omega
      simp only [hev, ↓reduceIte]
      simp only [hev', ↓reduceIte] at h_prev
      exact ⟨h_prev.2, h_prev.1⟩

/-- **定理 19b（无胖度假设共中心开椭圆 `K_{t, 2}`-free 关联的阶 `14` Davenport–Schinzel 端到端闭环上界定理）**：
    设 `z0 ∈ ℝ²`，`P` 为任意平面有限点集，`F` 为任意有限族均包含 `z0` 的轴平行开椭圆（**无需任何胖度假设！**）。
    若 `(P, F)` 满足 `K_{t, 2}`-free（`1 ≤ t`），则存在 `Fin F.card` 上的阶 `14` Davenport–Schinzel 序列 `S'`
    （相邻元素互异，且任意两不同符号不含长度为 `16` 的交替散列子序列），使得总关联数精确满足：
      `∑ E ∈ F, (P.filter E.contains).card ≤ P.card + t * S'.length + (t - 1) * F.card`！ -/
theorem origin_stabbed_ellipses_kt2_ds14_bound
    (z0 : ℝ × ℝ) (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ))
    (hz0 : ∀ E ∈ F, E.contains z0)
    (t : ℕ) (ht : 1 ≤ t)
    (h_kt2 : IsKt2FreeOn SemiAxisEllipse2.contains P t F) :
    ∃ S' : List (Fin F.card),
      NoAdjDup S' ∧
      (∀ a b : Fin F.card, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) S') ∧
      (∑ E ∈ F, (P.filter E.contains).card) ≤
        P.card + t * S'.length + (t - 1) * F.card := by
  classical
  -- 第一步：按完备有理球极极角序 `polarLe z0` 对点集 P 非递减排序
  have h_polar_refl : ∀ x, polarLe z0 x x := fun _ => Or.inr ⟨rfl, le_rfl⟩
  have h_polar_trans : ∀ x y z, polarLe z0 x y → polarLe z0 y z → polarLe z0 x z := by
    intro x y z hxy hyz
    rcases hxy with h1 | ⟨h1, hu1⟩ <;> rcases hyz with h2 | ⟨h2, hu2⟩
    · exact Or.inl (lt_trans h1 h2)
    · exact Or.inl (h2 ▸ h1)
    · exact Or.inl (h1 ▸ h2)
    · exact Or.inr ⟨h1.trans h2, le_trans hu1 hu2⟩
  have h_polar_tot : ∀ x y, polarLe z0 x y ∨ polarLe z0 y x := by
    intro x y
    rcases lt_trichotomy (polarTier z0 x) (polarTier z0 y) with hlt | heq | hgt
    · exact Or.inl (Or.inl hlt)
    · rcases le_total (polarU z0 x) (polarU z0 y) with hle | hge
      · exact Or.inl (Or.inr ⟨heq, hle⟩)
      · exact Or.inr (Or.inr ⟨heq.symm, hge⟩)
    · exact Or.inr (Or.inl hgt)
  obtain ⟨pFn, hp_inj, hp_img, hp_ord⟩ :=
    finset_sort_by_rel (polarLe z0) h_polar_refl h_polar_trans h_polar_tot P.card P rfl
  -- 第二步：任取椭圆族 F 的双射枚举 eFn : Fin F.card → SemiAxisEllipse2 ℝ
  obtain ⟨eFn, he_inj, he_img, _⟩ :=
    finset_sort_by_rel (fun (_ _ : SemiAxisEllipse2 ℝ) => True)
      (fun _ => trivial) (fun _ _ _ _ _ => trivial) (fun _ _ => Or.inl trivial)
      F.card F rfl
  have he_mem : ∀ c : Fin F.card, eFn c ∈ F := by
    intro c; rw [← he_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ c)
  -- 第三步：构造原始关联矩阵 M0 并由定理 18 证明无长度 6 的交替
  let M0 (r : Fin P.card) (c : Fin F.card) : Bool := decide ((eFn c).contains (pFn r))
  have hM0_no6 : ∀ a b : Fin F.card,
      ¬ ∃ w : Fin 6 → Fin P.card, StrictMono w ∧
        ∀ k : Fin 6,
          if k.1 % 2 = 0 then (M0 (w k) a = true ∧ M0 (w k) b = false)
          else (M0 (w k) b = true ∧ M0 (w k) a = false) := by
    intro a b ⟨w, hw_mono, hw_alt⟩
    apply origin_stabbed_ellipses_no_six_polar_alternation z0 (eFn a) (eFn b)
      (hz0 _ (he_mem a)) (hz0 _ (he_mem b)) (fun k => pFn (w k))
    · intro i
      exact hp_ord (w i.castSucc) (w i.succ) (hw_mono Fin.castSucc_lt_succ).le
    · intro k
      have hk := hw_alt k
      by_cases hev : k.1 % 2 = 0
      · simp only [hev, ↓reduceIte, M0, decide_eq_true_eq, decide_eq_false_iff_not] at hk ⊢
        exact hk
      · simp only [hev, ↓reduceIte, M0, decide_eq_true_eq, decide_eq_false_iff_not] at hk ⊢
        exact hk
  -- 第四步：由定理 19a 的 Keszegh–Pálvölgyi 逆字典序列重排化为诱导 X_5-free 矩阵 M'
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
  -- 第五步：接入定理 A1+（`thinned_alternation_free_kt2_ds_bound`, s = 4, 3 * 4 + 4 = 16）
  have h_ds := thinned_alternation_free_kt2_ds_bound t 4 ht M' hM'_kt2 hM'_noX5
  let S' : List (Fin F.card) := dedupAdj ((scanThinEntries t M').map Prod.snd)
  obtain ⟨h_noadj, h_no16, h_sum_bd⟩ := h_ds
  refine ⟨S', h_noadj, h_no16, ?_⟩
  -- 第六步：验证双射重排下的总关联数恒等式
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
      congr 1; ext r
      simp [M', M0]
    simp_rw [h_col]
    exact Finset.sum_comm
  rw [h_tot_eq]
  exact h_sum_bd

/-- 自然数底 `2` 向下取整对数 `⌊log₂ n⌋`（`n ≤ 1` 时为 `0`）。 -/
def natLog2 (n : ℕ) : ℕ :=
  if n ≤ 1 then 0 else 1 + natLog2 (n / 2)

private theorem natLog2_pow2 : ∀ k : ℕ, natLog2 (2 ^ k) = k
  | 0 => by unfold natLog2; simp
  | k + 1 => by
    conv_lhs => unfold natLog2
    have hge2 : ¬ (2 ^ (k + 1) ≤ 1) := by
      have : 1 ≤ 2 ^ k := Nat.one_le_pow k 2 (by decide)
      have hmul : 2 ^ (k + 1) = 2 ^ k * 2 := pow_succ 2 k
      omega
    simp only [hge2, ↓reduceIte]
    have hdiv : 2 ^ (k + 1) / 2 = 2 ^ k := by
      rw [pow_succ, Nat.mul_div_cancel _ (by decide)]
    rw [hdiv, natLog2_pow2 k]
    omega

private theorem natLog2_mono {a b : ℕ} (hab : a ≤ b) : natLog2 a ≤ natLog2 b := by
  induction a using Nat.strong_induction_on generalizing b with
  | ind a ih =>
    unfold natLog2
    by_cases ha : a ≤ 1
    · simp only [ha, ↓reduceIte]; exact Nat.zero_le _
    · have hb : ¬ (b ≤ 1) := by omega
      simp only [ha, hb, ↓reduceIte]
      have hdiv : a / 2 ≤ b / 2 := Nat.div_le_div_right hab
      exact Nat.add_le_add_left (ih (a / 2) (by omega) hdiv) 1

private theorem lt_two_pow_natLog2_succ (a : ℕ) : a < 2 ^ (natLog2 a + 1) := by
  induction a using Nat.strong_induction_on with
  | ind a ih =>
    conv_rhs => unfold natLog2
    by_cases ha : a ≤ 1
    · simp only [ha, ↓reduceIte]; omega
    · simp only [ha, ↓reduceIte]
      have h_sub := ih (a / 2) (by omega)
      have h_pow : 2 ^ (1 + natLog2 (a / 2) + 1) = 2 * 2 ^ (natLog2 (a / 2) + 1) := by
        have : 1 + natLog2 (a / 2) + 1 = (natLog2 (a / 2) + 1) + 1 := by omega
        rw [this, pow_succ]; ring
      omega

private theorem natLog2_two_mul_le (x : ℕ) : natLog2 (2 * x) ≤ natLog2 x + 1 := by
  by_cases hx0 : x = 0
  · subst hx0; conv_lhs => unfold natLog2
    simp
  · conv_lhs => unfold natLog2
    have h2 : ¬ (2 * x ≤ 1) := by omega
    simp only [h2, ↓reduceIte, Nat.mul_div_right x (by decide : 0 < 2)]
    omega

private theorem natLog2_two_pow_mul_le : ∀ (k x : ℕ), natLog2 (2 ^ k * x) ≤ k + natLog2 x
  | 0, x => by simp
  | k + 1, x => by
    have h_rw : 2 ^ (k + 1) * x = 2 * (2 ^ k * x) := by rw [pow_succ]; ring
    rw [h_rw]
    have h1 := natLog2_two_mul_le (2 ^ k * x)
    have h2 := natLog2_two_pow_mul_le k x
    omega

/-- 与阈值 `t` 完全无关的浅切割双指数深度塔：`t₀ = 8, t₁ = 64, t_{i+2} = 2 ^ ⌊√t_{i+1}⌋`。 -/
def doubleExpTower : ℕ → ℕ
  | 0 => 8
  | 1 => 64
  | i + 2 => 2 ^ Nat.sqrt (doubleExpTower (i + 1))

private theorem sq_succ_le_two_pow : ∀ s : ℕ, 8 ≤ s → (s + 1) ^ 2 ≤ 2 ^ s
  | 0, h => by omega
  | s + 1, hs => by
    by_cases hs8 : s = 7
    · subst hs8; decide
    · have hs_ge8 : 8 ≤ s := by omega
      have ih := sq_succ_le_two_pow s hs_ge8
      have h_step : (s + 1 + 1) ^ 2 ≤ 2 * (s + 1) ^ 2 := by nlinarith only [hs_ge8]
      have h_pow : 2 ^ (s + 1) = 2 * 2 ^ s := by rw [pow_succ]; ring
      omega

private theorem nat_sqrt_64 : Nat.sqrt 64 = 8 := by
  simpa using Nat.sqrt_eq 8

private theorem doubleExpTower_ge_64_succ : ∀ i : ℕ, 64 ≤ doubleExpTower (i + 1)
  | 0 => by simp [doubleExpTower]
  | i + 1 => by
    have ih := doubleExpTower_ge_64_succ i
    have h_sqrt : 8 ≤ Nat.sqrt (doubleExpTower (i + 1)) := by
      rw [← nat_sqrt_64]
      exact Nat.sqrt_le_sqrt ih
    change 64 ≤ 2 ^ Nat.sqrt (doubleExpTower (i + 1))
    calc (64 : ℕ) ≤ 2 ^ 8 := by decide
      _ ≤ 2 ^ Nat.sqrt (doubleExpTower (i + 1)) := Nat.pow_le_pow_right (by decide) h_sqrt

/-- **定理 20（无 `t` 浅切割双指数塔对数比精确消去与线性-`t` 聚合闭式定理）**：
    双指数塔 `t_i = doubleExpTower i` 严格递增且恒满足 `⌊log₂ u_i⌋ ≤ t_i`；
    将点集分解为基础浅层 `P₀`（每点命中 `< 8` 个范围）与 `ℓ` 层浅切割子胞腔族 `Cells i`
    （记 `u_i = min m t_{i+1}`，满足 `|Cells i| · u_i ≤ C_cut · φ · m`，每个子胞腔 `(n_c, m_c)` 满足
    `n_c · t_i ≤ C_pts · t · u_i`、`m_c ≤ C_cfg · u_i` 及截断四叉树对数比界
    `cost_c ≤ C_q · n_c · (1 + ⌊log₂(n_c / t)⌋) + C_m · ψ₀ · t · m_c`），
    则各层子胞腔内的对数因子 `⌊log₂(n_c / t)⌋` 被分母 `t_i` 彻底无损抵消，总关联数严格受控于：
      `totalCost ≤ 7 * n + ℓ * ((C_q * (natLog2 C_pts + 3) * C_pts + C_m * ψ₀ * C_cfg) * C_cut * φ) * t * m`！ -/
theorem shallow_cutting_double_exp_tower_kt2_bound
    (n m t ℓ C_cut φ C_pts C_cfg C_q C_m ψ₀ : ℕ) (ht : 1 ≤ t)
    (baseCost : ℕ) (h_base : baseCost ≤ 7 * n)
    (cellCount : Fin ℓ → ℕ)
    (cellPts cellShapes cellCost : ∀ i : Fin ℓ, Fin (cellCount i) → ℕ)
    (h_cells_ub : ∀ i : Fin ℓ, cellCount i * (min m (doubleExpTower (i.1 + 1))) ≤ C_cut * φ * m)
    (h_pts_ub : ∀ (i : Fin ℓ) (c : Fin (cellCount i)),
      cellPts i c * doubleExpTower i.1 ≤ C_pts * t * (min m (doubleExpTower (i.1 + 1))))
    (h_shapes_ub : ∀ (i : Fin ℓ) (c : Fin (cellCount i)),
      cellShapes i c ≤ C_cfg * (min m (doubleExpTower (i.1 + 1))))
    (h_cell_cost : ∀ (i : Fin ℓ) (c : Fin (cellCount i)),
      cellCost i c ≤ C_q * cellPts i c * (1 + natLog2 (cellPts i c / t)) +
        C_m * ψ₀ * t * cellShapes i c) :
    (∀ i : ℕ, doubleExpTower i < doubleExpTower (i + 1)) ∧
    (∀ i : ℕ, natLog2 (doubleExpTower (i + 1)) ≤ doubleExpTower i) ∧
    (baseCost + ∑ i : Fin ℓ, ∑ c : Fin (cellCount i), cellCost i c ≤
      7 * n + ℓ * ((C_q * (natLog2 C_pts + 3) * C_pts + C_m * ψ₀ * C_cfg) * C_cut * φ) * t * m) := by
  have h_strict : ∀ i : ℕ, doubleExpTower i < doubleExpTower (i + 1) := by
    intro i
    cases i with
    | zero => simp [doubleExpTower]
    | succ k =>
      have h64 := doubleExpTower_ge_64_succ k
      have hs8 : 8 ≤ Nat.sqrt (doubleExpTower (k + 1)) := by
        rw [← nat_sqrt_64]; exact Nat.sqrt_le_sqrt h64
      have h1 : doubleExpTower (k + 1) < (Nat.sqrt (doubleExpTower (k + 1)) + 1) ^ 2 := by
        simpa [sq] using Nat.lt_succ_sqrt (doubleExpTower (k + 1))
      have h2 := sq_succ_le_two_pow (Nat.sqrt (doubleExpTower (k + 1))) hs8
      change doubleExpTower (k + 1) < 2 ^ Nat.sqrt (doubleExpTower (k + 1))
      omega
  have h_log_le : ∀ i : ℕ, natLog2 (doubleExpTower (i + 1)) ≤ doubleExpTower i := by
    intro i
    cases i with
    | zero =>
      have h64 : (64 : ℕ) = 2 ^ 6 := by decide
      change natLog2 64 ≤ 8
      rw [h64, natLog2_pow2]
      decide
    | succ k =>
      change natLog2 (2 ^ Nat.sqrt (doubleExpTower (k + 1))) ≤ doubleExpTower (k + 1)
      rw [natLog2_pow2]
      exact Nat.sqrt_le_self _
  have h_ge8 : ∀ i : ℕ, 8 ≤ doubleExpTower i := by
    intro i
    cases i with
    | zero => simp [doubleExpTower]
    | succ k => have := doubleExpTower_ge_64_succ k; omega
  refine ⟨h_strict, h_log_le, ?_⟩
  let K_cell : ℕ := C_q * (natLog2 C_pts + 3) * C_pts + C_m * ψ₀ * C_cfg
  have h_each_cell : ∀ (i : Fin ℓ) (c : Fin (cellCount i)),
      cellCost i c ≤ K_cell * t * (min m (doubleExpTower (i.1 + 1))) := by
    intro i c
    have hti_pos : 1 ≤ doubleExpTower i.1 := by have := h_ge8 i.1; omega
    -- 由 n_c * t_i ≤ C_pts * t * u_i 及 1 ≤ t_i 得 n_c / t ≤ C_pts * u_i
    have h_nc_le : cellPts i c ≤ t * (C_pts * (min m (doubleExpTower (i.1 + 1)))) := by
      have h1 : cellPts i c * 1 ≤ cellPts i c * doubleExpTower i.1 :=
        Nat.mul_le_mul_left _ hti_pos
      have h2 := h_pts_ub i c
      have h3 : C_pts * t * (min m (doubleExpTower (i.1 + 1))) = t * (C_pts * (min m (doubleExpTower (i.1 + 1)))) := by ring
      omega
    have h_ratio_le : cellPts i c / t ≤ C_pts * (min m (doubleExpTower (i.1 + 1))) :=
      (Nat.div_le_iff_le_mul_add_pred ht).mpr (by omega)
    have h_log_ratio : 1 + natLog2 (cellPts i c / t) ≤ (natLog2 C_pts + 3) * doubleExpTower i.1 := by
      have hl1 : natLog2 (cellPts i c / t) ≤ natLog2 (C_pts * (min m (doubleExpTower (i.1 + 1)))) :=
        natLog2_mono h_ratio_le
      have h_pow_c : C_pts ≤ 2 ^ (natLog2 C_pts + 1) := (lt_two_pow_natLog2_succ C_pts).le
      have hl2 : natLog2 (C_pts * (min m (doubleExpTower (i.1 + 1)))) ≤
          natLog2 (2 ^ (natLog2 C_pts + 1) * (min m (doubleExpTower (i.1 + 1)))) :=
        natLog2_mono (Nat.mul_le_mul_right _ h_pow_c)
      have hl3 := natLog2_two_pow_mul_le (natLog2 C_pts + 1) ((min m (doubleExpTower (i.1 + 1))))
      have hl4 := (natLog2_mono (min_le_right m (doubleExpTower (i.1 + 1)))).trans (h_log_le i.1)
      have hl_sum : 1 + natLog2 (cellPts i c / t) ≤ (natLog2 C_pts + 2) + doubleExpTower i.1 := by omega
      have h_mul_ti : (natLog2 C_pts + 2) + doubleExpTower i.1 ≤
          (natLog2 C_pts + 3) * doubleExpTower i.1 := by
        have h_one : natLog2 C_pts + 2 ≤ (natLog2 C_pts + 2) * doubleExpTower i.1 := by
          simpa using Nat.mul_le_mul_left (natLog2 C_pts + 2) hti_pos
        have h_ring : (natLog2 C_pts + 3) * doubleExpTower i.1 =
            (natLog2 C_pts + 2) * doubleExpTower i.1 + doubleExpTower i.1 := by ring
        omega
      omega
    have h_term1 : C_q * cellPts i c * (1 + natLog2 (cellPts i c / t)) ≤
        C_q * (natLog2 C_pts + 3) * C_pts * t * (min m (doubleExpTower (i.1 + 1))) := by
      calc C_q * cellPts i c * (1 + natLog2 (cellPts i c / t))
          ≤ C_q * cellPts i c * ((natLog2 C_pts + 3) * doubleExpTower i.1) :=
            Nat.mul_le_mul_left _ h_log_ratio
        _ = C_q * (natLog2 C_pts + 3) * (cellPts i c * doubleExpTower i.1) := by ring
        _ ≤ C_q * (natLog2 C_pts + 3) * (C_pts * t * (min m (doubleExpTower (i.1 + 1)))) :=
            Nat.mul_le_mul_left _ (h_pts_ub i c)
        _ = C_q * (natLog2 C_pts + 3) * C_pts * t * (min m (doubleExpTower (i.1 + 1))) := by ring
    have h_term2 : C_m * ψ₀ * t * cellShapes i c ≤
        C_m * ψ₀ * C_cfg * t * (min m (doubleExpTower (i.1 + 1))) := by
      calc C_m * ψ₀ * t * cellShapes i c
          ≤ C_m * ψ₀ * t * (C_cfg * (min m (doubleExpTower (i.1 + 1)))) :=
            Nat.mul_le_mul_left _ (h_shapes_ub i c)
        _ = C_m * ψ₀ * C_cfg * t * (min m (doubleExpTower (i.1 + 1))) := by ring
    have hc_bd := h_cell_cost i c
    have h_k_eq : K_cell * t * (min m (doubleExpTower (i.1 + 1))) =
        C_q * (natLog2 C_pts + 3) * C_pts * t * (min m (doubleExpTower (i.1 + 1))) +
        C_m * ψ₀ * C_cfg * t * (min m (doubleExpTower (i.1 + 1))) := by
      dsimp [K_cell]; ring
    omega
  have h_each_layer : ∀ i : Fin ℓ,
      (∑ c : Fin (cellCount i), cellCost i c) ≤ (K_cell * C_cut * φ) * t * m := by
    intro i
    calc (∑ c : Fin (cellCount i), cellCost i c)
        ≤ ∑ _c : Fin (cellCount i), (K_cell * t * (min m (doubleExpTower (i.1 + 1)))) :=
          Finset.sum_le_sum (fun c _ => h_each_cell i c)
      _ = cellCount i * (K_cell * t * (min m (doubleExpTower (i.1 + 1)))) := by
          rw [Finset.sum_const, Finset.card_fin, smul_eq_mul]
      _ = K_cell * t * (cellCount i * (min m (doubleExpTower (i.1 + 1)))) := by ring
      _ ≤ K_cell * t * (C_cut * φ * m) := Nat.mul_le_mul_left _ (h_cells_ub i)
      _ = (K_cell * C_cut * φ) * t * m := by ring
  have h_all_layers : (∑ i : Fin ℓ, ∑ c : Fin (cellCount i), cellCost i c) ≤
      ℓ * ((K_cell * C_cut * φ) * t * m) := by
    calc (∑ i : Fin ℓ, ∑ c : Fin (cellCount i), cellCost i c)
        ≤ ∑ _i : Fin ℓ, ((K_cell * C_cut * φ) * t * m) :=
          Finset.sum_le_sum (fun i _ => h_each_layer i)
      _ = ℓ * ((K_cell * C_cut * φ) * t * m) := by
          rw [Finset.sum_const, Finset.card_fin, smul_eq_mul]
  have h_assoc : ℓ * ((K_cell * C_cut * φ) * t * m) =
      ℓ * ((C_q * (natLog2 C_pts + 3) * C_pts + C_m * ψ₀ * C_cfg) * C_cut * φ) * t * m := by
    dsimp [K_cell]; ring
  omega

/-- 空散列子序列对任意列表恒成立。 -/
private theorem isScatteredSubseq_nil {β : Type} : ∀ l : List β, IsScatteredSubseq [] l
  | [] => by simp [IsScatteredSubseq]
  | _ :: _ => by simp [IsScatteredSubseq]

private theorem isScatteredSubseq_refl' {β : Type} : ∀ l : List β, IsScatteredSubseq l l
  | [] => by simp [IsScatteredSubseq]
  | x :: xs => by simp [IsScatteredSubseq]; exact Or.inl (isScatteredSubseq_refl' xs)

private theorem isScatteredSubseq_trans' {β : Type} :
    ∀ {a b c : List β}, IsScatteredSubseq a b → IsScatteredSubseq b c → IsScatteredSubseq a c
  | [], _, c, _, _ => isScatteredSubseq_nil c
  | _ :: _, [], _, hab, _ => by simp [IsScatteredSubseq] at hab
  | _ :: _, _ :: _, [], _, hbc => by simp [IsScatteredSubseq] at hbc
  | x :: xs, y :: ys, z :: zs, hab, hbc => by
    simp only [IsScatteredSubseq] at hab hbc ⊢
    rcases hbc with ⟨rfl, hbc'⟩ | hbc'
    · rcases hab with ⟨rfl, hab'⟩ | hab'
      · exact Or.inl ⟨rfl, isScatteredSubseq_trans' hab' hbc'⟩
      · exact Or.inr (isScatteredSubseq_trans' hab' hbc')
    · exact Or.inr (isScatteredSubseq_trans' (by simpa [IsScatteredSubseq] using hab) hbc')

/-- 散列子序列在列表拼接下的串联保持引理。 -/
private theorem isScatteredSubseq_append {β : Type} :
    ∀ {p1 p2 l1 l2 : List β},
      IsScatteredSubseq p1 l1 → IsScatteredSubseq p2 l2 →
      IsScatteredSubseq (p1 ++ p2) (l1 ++ l2)
  | [], p2, [], l2, _, h2 => by simpa using h2
  | [], p2, _ :: ls, l2, _, h2 => by
    simp only [List.nil_append, List.cons_append]
    cases p2 with
    | nil => simp [IsScatteredSubseq]
    | cons _ _ =>
      simp only [IsScatteredSubseq]
      exact Or.inr (isScatteredSubseq_append (p1 := []) (isScatteredSubseq_nil ls) h2)
  | _ :: _, _, [], _, h1, _ => by simp [IsScatteredSubseq] at h1
  | a :: as, p2, b :: bs, l2, h1, h2 => by
    simp only [IsScatteredSubseq] at h1
    simp only [List.cons_append, IsScatteredSubseq]
    rcases h1 with ⟨rfl, h1'⟩ | h1'
    · exact Or.inl ⟨rfl, isScatteredSubseq_append h1' h2⟩
    · exact Or.inr (isScatteredSubseq_append h1' h2)

private theorem isScatteredSubseq_singleton {β : Type} (x : β) :
    ∀ {l : List β}, x ∈ l → IsScatteredSubseq [x] l
  | [], h => nomatch h
  | y :: ys, h => by
    rcases List.mem_cons.mp h with rfl | hy
    · simp [IsScatteredSubseq]
    · simp only [IsScatteredSubseq]
      exact Or.inr (isScatteredSubseq_singleton x hy)

private theorem isScatteredSubseq_flatMap_subseq {β γ : Type} (B : β → List γ) :
    ∀ {idx full : List β}, IsScatteredSubseq idx full →
      IsScatteredSubseq (idx.flatMap B) (full.flatMap B)
  | [], _, _ => isScatteredSubseq_nil _
  | _ :: _, [], h => by simp [IsScatteredSubseq] at h
  | x :: xs, y :: ys, h => by
    simp only [IsScatteredSubseq] at h
    rcases h with ⟨rfl, h'⟩ | h'
    · rw [List.flatMap_cons, List.flatMap_cons]
      exact isScatteredSubseq_append (isScatteredSubseq_refl' (B x))
        (isScatteredSubseq_flatMap_subseq B h')
    · rw [List.flatMap_cons]
      have ih := isScatteredSubseq_flatMap_subseq B h'
      simpa using isScatteredSubseq_append (p1 := []) (l1 := B y) (isScatteredSubseq_nil _) ih

private theorem strictMono_list_subseq_finRange {n : ℕ} :
    ∀ {k : ℕ} (z : Fin k → Fin n), StrictMono z →
      IsScatteredSubseq ((List.finRange k).map z) (List.finRange n) := by
  suffices h_gen : ∀ (l : List (Fin n)) (bound : ℕ),
      l.Pairwise (· < ·) → (∀ x ∈ l, bound ≤ x.1) →
      IsScatteredSubseq l ((List.finRange n).drop bound) by
    intro k z hz
    have h_fr_pw : ∀ m : ℕ, (List.finRange m).Pairwise (· < ·) := by
      intro m
      rw [List.pairwise_iff_getElem]
      intro i j hi hj hij
      simp [hij]
    have h_pw : ((List.finRange k).map z).Pairwise (· < ·) := by
      rw [List.pairwise_map]
      exact (h_fr_pw k).imp (fun h => hz h)
    simpa using h_gen ((List.finRange k).map z) 0 h_pw (fun _ _ => Nat.zero_le _)
  intro l
  induction l with
  | nil =>
    intro bound _ _
    exact isScatteredSubseq_nil _
  | cons x xs ih =>
    intro bound hpw hbd
    obtain ⟨hx_lt_xs, hxs_pw⟩ := List.pairwise_cons.mp hpw
    have hbx : bound ≤ x.1 := hbd x (List.mem_cons_self ..)
    have h_drop_step : ∀ (b : ℕ), b ≤ x.1 →
        IsScatteredSubseq (x :: xs) ((List.finRange n).drop (x.1)) →
        IsScatteredSubseq (x :: xs) ((List.finRange n).drop b) := by
      intro b hle h_at_x
      obtain ⟨d, hd⟩ : ∃ d, x.1 = b + d := ⟨x.1 - b, by omega⟩
      induction d generalizing b with
      | zero =>
        have h_eq : x.1 = b := by omega
        rwa [← h_eq]
      | succ d' ihd =>
        have hb_lt_n : b < n := by have := x.2; omega
        have h_drop_eq : (List.finRange n).drop b =
            ⟨b, hb_lt_n⟩ :: (List.finRange n).drop (b + 1) := by
          have hlen : b < (List.finRange n).length := by simp [hb_lt_n]
          rw [List.drop_eq_getElem_cons hlen]
          simp
        rw [h_drop_eq]
        simp only [IsScatteredSubseq]
        exact Or.inr (ihd (b + 1) (by omega) (by omega))
    apply h_drop_step bound hbx
    have hx_len : x.1 < (List.finRange n).length := by simp [x.2]
    rw [List.drop_eq_getElem_cons hx_len]
    have hget : (List.finRange n)[x.1]'hx_len = x := by simp
    rw [hget]
    simp only [IsScatteredSubseq]
    refine Or.inl ⟨trivial, ih (x.1 + 1) hxs_pw ?_⟩
    intro y hy
    have hxy : x < y := hx_lt_xs y hy
    rw [Fin.lt_def] at hxy; omega

private theorem pair_mem_subseq_either {β : Type} (a b : β) (hab : a ≠ b) :
    ∀ {l : List β}, a ∈ l → b ∈ l →
      IsScatteredSubseq [a, b] l ∨ IsScatteredSubseq [b, a] l
  | [], ha, _ => nomatch ha
  | x :: xs, ha, hb => by
    rcases List.mem_cons.mp ha with rfl | ha_xs
    · rcases List.mem_cons.mp hb with rfl | hb_xs
      · exact (hab rfl).elim
      · simp only [IsScatteredSubseq]
        exact Or.inl (Or.inl ⟨trivial, isScatteredSubseq_singleton b hb_xs⟩)
    · rcases List.mem_cons.mp hb with rfl | hb_xs
      · simp only [IsScatteredSubseq]
        exact Or.inr (Or.inl ⟨trivial, isScatteredSubseq_singleton a ha_xs⟩)
      · rcases pair_mem_subseq_either a b hab ha_xs hb_xs with h1 | h2
        · simp only [IsScatteredSubseq]; exact Or.inl (Or.inr h1)
        · simp only [IsScatteredSubseq]; exact Or.inr (Or.inr h2)

/-- **定理 21（Nivasch 阶 `3` 块 Davenport–Schinzel 序列诱导 `ABABA`-free 且 `K_{4, 2}`-free 矩阵及广义 Pyrga–Ray 对偶支撑下界定理）**：
    设 `B : Fin n → List (Fin m)` 为一族无内部重复符号（`Nodup`）的块，且其拼接序列
    `U := (List.finRange n).flatMap B` 不含长度为 `5` 的二符号交替子序列 `[a, b, a, b, a]`（如 Nivasch `Z_d(4d + 2)`，
    此时 `n ≤ m` 且 `|U| = (2d + 1) m = Ω(m α(m))`）。定义关联关系 `inc c r ↔ c ∈ B r`，则：
    1. 总关联数精确等于序列长度 `U.length`；
    2. 诱导原始矩阵严格为 `ABABA`-free（可实现为 `3`-相交连续下图像）；
    3. 诱导原始矩阵严格为 `K_{4, 2}`-free（任意两不同列共享至多 `3` 行）；
    4. 对任意 `α > 0` 与**任意**（含不连通、任意大补偿常数 `τ`）Pyrga–Ray `(α, τ)`-稠密对偶支撑图 `E_S`，
       必有 `α * |U| ≤ τ * n + 3 * |E_S|`（彻底证伪 `3`-相交拓扑下图像存在线性 Pyrga–Ray 稠密对偶支撑图的猜想）！ -/
theorem block_ds3_ababa_kt42_pyrga_ray_lower_bound {n m : ℕ}
    (B : Fin n → List (Fin m))
    (h_nodup : ∀ r : Fin n, (B r).Nodup)
    (h_no_alt5 : ∀ a b : Fin m, a ≠ b →
      ¬ IsScatteredSubseq (altTwoList a b 5) ((List.finRange n).flatMap B)) :
    let U := (List.finRange n).flatMap B
    let inc (c : Fin m) (r : Fin n) : Prop := c ∈ B r
    ((∑ c : Fin m, ((Finset.univ : Finset (Fin n)).filter (inc c)).card) = U.length) ∧
    (∀ a b : Fin m,
      ¬ ∃ z : Fin 5 → Fin n, StrictMono z ∧
        ∀ k : Fin 5,
          if k.1 % 2 = 0 then (inc a (z k) ∧ ¬ inc b (z k))
          else (inc b (z k) ∧ ¬ inc a (z k))) ∧
    IsKt2FreeOn inc Finset.univ 4 Finset.univ ∧
    (∀ (E_S : Finset (Fin m × Fin m)) (α τ : ℝ), 0 < α →
      (∀ e ∈ E_S, e.1 ≠ e.2) →
      (∀ r : Fin n,
        α * (((Finset.univ : Finset (Fin m)).filter (fun c => inc c r)).card : ℝ) - τ ≤
          ((E_S.filter (fun e => inc e.1 r ∧ inc e.2 r)).card : ℝ)) →
      α * (U.length : ℝ) ≤ τ * (n : ℝ) + 3 * (E_S.card : ℝ)) := by
  intro U inc
  -- 第一结论：双计数证明总关联数精确等于 U.length
  have h_sum_eq : (∑ c : Fin m, ((Finset.univ : Finset (Fin n)).filter (inc c)).card) = U.length := by
    have h_comm : (∑ c : Fin m, ((Finset.univ : Finset (Fin n)).filter (inc c)).card) =
        ∑ r : Fin n, ((Finset.univ : Finset (Fin m)).filter (fun c => inc c r)).card := by
      simp only [Finset.card_filter]
      exact Finset.sum_comm
    rw [h_comm]
    have h_row_card : ∀ r : Fin n,
        ((Finset.univ : Finset (Fin m)).filter (fun c => inc c r)).card = (B r).length := by
      intro r
      have h_tf : ((Finset.univ : Finset (Fin m)).filter (fun c => inc c r)) = (B r).toFinset := by
        ext c; simp [inc]
      rw [h_tf, List.toFinset_card_of_nodup (h_nodup r)]
    simp_rw [h_row_card]
    have h_flat_len : U.length = ((List.finRange n).map (fun r => (B r).length)).sum := by
      dsimp [U]; rw [List.length_flatMap]
    rw [h_flat_len, ← List.sum_toFinset _ (List.nodup_finRange n)]
    congr 1; ext r; simp
  -- 第二结论：严格 ABABA-free
  have h_ababa : ∀ a b : Fin m,
      ¬ ∃ z : Fin 5 → Fin n, StrictMono z ∧
        ∀ k : Fin 5,
          if k.1 % 2 = 0 then (inc a (z k) ∧ ¬ inc b (z k))
          else (inc b (z k) ∧ ¬ inc a (z k)) := by
    intro a b ⟨z, hz_mono, hz_alt⟩
    have hz0 : inc a (z 0) ∧ ¬ inc b (z 0) := by simpa using hz_alt 0
    have hz1 : inc b (z 1) ∧ ¬ inc a (z 1) := by simpa using hz_alt 1
    have hz2 : inc a (z 2) ∧ ¬ inc b (z 2) := by simpa using hz_alt 2
    have hz3 : inc b (z 3) ∧ ¬ inc a (z 3) := by simpa using hz_alt 3
    have hz4 : inc a (z 4) ∧ ¬ inc b (z 4) := by simpa using hz_alt 4
    have hab : a ≠ b := fun h => hz0.2 (h ▸ hz0.1)
    have h_idx_sub : IsScatteredSubseq [z 0, z 1, z 2, z 3, z 4] (List.finRange n) := by
      have hm := strictMono_list_subseq_finRange z hz_mono
      have hfr : (List.finRange 5).map z = [z 0, z 1, z 2, z 3, z 4] := rfl
      rwa [hfr] at hm
    have h_blk_sub : IsScatteredSubseq
        (B (z 0) ++ (B (z 1) ++ (B (z 2) ++ (B (z 3) ++ (B (z 4) ++ []))))) U :=
      isScatteredSubseq_flatMap_subseq B h_idx_sub
    have h_pat : IsScatteredSubseq [a, b, a, b, a]
        (B (z 0) ++ (B (z 1) ++ (B (z 2) ++ (B (z 3) ++ (B (z 4) ++ []))))) := by
      have s0 := isScatteredSubseq_singleton a hz0.1
      have s1 := isScatteredSubseq_singleton b hz1.1
      have s2 := isScatteredSubseq_singleton a hz2.1
      have s3 := isScatteredSubseq_singleton b hz3.1
      have s4 : IsScatteredSubseq ([a] ++ []) (B (z 4) ++ []) :=
        isScatteredSubseq_append (isScatteredSubseq_singleton a hz4.1) (isScatteredSubseq_nil _)
      exact isScatteredSubseq_append s0
        (isScatteredSubseq_append s1
          (isScatteredSubseq_append s2
            (isScatteredSubseq_append s3 s4)))
    have h_alt5_eq : altTwoList a b 5 = [a, b, a, b, a] := by
      simp [altTwoList]
    exact h_no_alt5 a b hab (h_alt5_eq ▸ isScatteredSubseq_trans' h_pat h_blk_sub)
  -- 第三结论：严格 K_{4, 2}-free
  have h_kt42 : IsKt2FreeOn inc Finset.univ 4 Finset.univ := by
    intro a _ b _ hab
    by_contra! h_ge4
    let Cab := (Finset.univ : Finset (Fin n)).filter (fun r : Fin n => inc a r ∧ inc b r)
    have hCab_ge4 : 4 ≤ Cab.card := by convert h_ge4
    obtain ⟨f_all, hf_inj, hf_img, hf_ord⟩ :=
      finset_sort_by_rel (· ≤ · : Fin n → Fin n → Prop)
        (fun _ => le_rfl) (fun _ _ _ => le_trans) (fun _ _ => le_total _ _)
        Cab.card Cab rfl
    let z (i : Fin 4) : Fin n := f_all ⟨i.1, by omega⟩
    have hz_mono : StrictMono z := by
      intro i j hij
      have hle := hf_ord ⟨i.1, by omega⟩ ⟨j.1, by omega⟩ (by rw [Fin.le_def]; rw [Fin.lt_def] at hij; dsimp; omega)
      have hne : z i ≠ z j := fun h => by
        have hv := congrArg Fin.val (hf_inj h); dsimp at hv; rw [Fin.lt_def] at hij; omega
      exact lt_of_le_of_ne hle hne
    have h_in : ∀ i : Fin 4, a ∈ B (z i) ∧ b ∈ B (z i) := by
      intro i
      have hmem : z i ∈ Cab := by
        rw [← hf_img]; exact Finset.mem_image_of_mem _ (Finset.mem_univ _)
      exact (Finset.mem_filter.mp hmem).2
    have h_idx_sub : IsScatteredSubseq [z 0, z 1, z 2, z 3] (List.finRange n) := by
      have hm := strictMono_list_subseq_finRange z hz_mono
      have hfr : (List.finRange 4).map z = [z 0, z 1, z 2, z 3] := rfl
      rwa [hfr] at hm
    have h_blk_sub : IsScatteredSubseq
        (B (z 0) ++ (B (z 1) ++ (B (z 2) ++ (B (z 3) ++ [])))) U :=
      isScatteredSubseq_flatMap_subseq B h_idx_sub
    rcases pair_mem_subseq_either a b hab (h_in 3).1 (h_in 3).2 with hab3 | hba3
    · have s0 := isScatteredSubseq_singleton b (h_in 0).2
      have s1 := isScatteredSubseq_singleton a (h_in 1).1
      have s2 := isScatteredSubseq_singleton b (h_in 2).2
      have s3 : IsScatteredSubseq ([a, b] ++ []) (B (z 3) ++ []) :=
        isScatteredSubseq_append hab3 (isScatteredSubseq_nil _)
      have h_pat : IsScatteredSubseq [b, a, b, a, b]
          (B (z 0) ++ (B (z 1) ++ (B (z 2) ++ (B (z 3) ++ [])))) :=
        isScatteredSubseq_append s0 (isScatteredSubseq_append s1 (isScatteredSubseq_append s2 s3))
      have h_alt5_ba : altTwoList b a 5 = [b, a, b, a, b] := by simp [altTwoList]
      exact h_no_alt5 b a hab.symm (h_alt5_ba ▸ isScatteredSubseq_trans' h_pat h_blk_sub)
    · have s0 := isScatteredSubseq_singleton a (h_in 0).1
      have s1 := isScatteredSubseq_singleton b (h_in 1).2
      have s2 := isScatteredSubseq_singleton a (h_in 2).1
      have s3 : IsScatteredSubseq ([b, a] ++ []) (B (z 3) ++ []) :=
        isScatteredSubseq_append hba3 (isScatteredSubseq_nil _)
      have h_pat : IsScatteredSubseq [a, b, a, b, a]
          (B (z 0) ++ (B (z 1) ++ (B (z 2) ++ (B (z 3) ++ [])))) :=
        isScatteredSubseq_append s0 (isScatteredSubseq_append s1 (isScatteredSubseq_append s2 s3))
      have h_alt5_ab : altTwoList a b 5 = [a, b, a, b, a] := by simp [altTwoList]
      exact h_no_alt5 a b hab (h_alt5_ab ▸ isScatteredSubseq_trans' h_pat h_blk_sub)
  refine ⟨h_sum_eq, h_ababa, h_kt42, ?_⟩
  -- 第四结论：直接接入定理 E（`pyrga_ray_dense_dual_support_kt2_bound`, t = 4）
  intro E_S α τ hα h_edges h_dense
  have h_pr := pyrga_ray_dense_dual_support_kt2_bound inc
    (Finset.univ : Finset (Fin n)) (Finset.univ : Finset (Fin m)) E_S
    4 (by decide) α τ hα h_kt42
    (fun e he => ⟨Finset.mem_univ _, Finset.mem_univ _, h_edges e he⟩)
    (fun r _ => by convert h_dense r)
  have h_sum_pr : (∑ A ∈ (Finset.univ : Finset (Fin m)),
      ((Finset.univ : Finset (Fin n)).filter (inc A)).card) = U.length := by
    convert h_sum_eq
  have h_lhs : (∑ A ∈ (Finset.univ : Finset (Fin m)),
      (((Finset.univ : Finset (Fin n)).filter (inc A)).card : ℝ)) = (U.length : ℝ) := by
    exact_mod_cast h_sum_pr
  have h_pr' : (U.length : ℝ) ≤
      (τ / α) * (n : ℝ) + (((4 - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ) := by
    rw [Finset.card_fin] at h_pr
    have h_le_lhs : (U.length : ℝ) ≤
        ∑ A ∈ (Finset.univ : Finset (Fin m)),
          (((@Finset.filter (Fin n) (inc A) (fun a => Classical.propDecidable (inc A a)) Finset.univ).card : ℝ)) := by
      convert le_of_eq h_lhs.symm
    exact le_trans h_le_lhs h_pr
  have h_mul := mul_le_mul_of_nonneg_left h_pr' hα.le
  have h_rhs_simp : α * ((τ / α) * (n : ℝ) + (((4 - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ)) =
      τ * (n : ℝ) + 3 * (E_S.card : ℝ) := by
    have h41 : ((4 - 1 : ℕ) : ℝ) = 3 := by norm_num
    rw [h41]; field_simp [hα.ne']
  linarith only [h_mul, h_rhs_simp]

/-- 散列子序列的元素成员保持性。 -/
private theorem isScatteredSubseq_mem {β : Type} :
    ∀ {pat l : List β}, IsScatteredSubseq pat l → ∀ x ∈ pat, x ∈ l
  | [], _, _, _, hx => nomatch hx
  | _ :: _, [], h, _, _ => by simp [IsScatteredSubseq] at h
  | a :: as, b :: bs, h, x, hx => by
    simp only [IsScatteredSubseq] at h
    rcases h with ⟨rfl, h'⟩ | h'
    · rcases List.mem_cons.mp hx with rfl | hxs
      · exact List.mem_cons_self ..
      · exact List.mem_cons_of_mem _ (isScatteredSubseq_mem h' x hxs)
    · exact List.mem_cons_of_mem _ (isScatteredSubseq_mem h' x hx)

/-- 散列子序列在拼接列表上的逆向拆分引理。 -/
private theorem isScatteredSubseq_append_split {β : Type} :
    ∀ {l1 l2 pat : List β}, IsScatteredSubseq pat (l1 ++ l2) →
      ∃ p1 p2 : List β, pat = p1 ++ p2 ∧ IsScatteredSubseq p1 l1 ∧ IsScatteredSubseq p2 l2
  | [], l2, pat, h => ⟨[], pat, rfl, isScatteredSubseq_nil [], by simpa using h⟩
  | y :: ys, l2, [], _ => ⟨[], [], rfl, isScatteredSubseq_nil _, isScatteredSubseq_nil _⟩
  | y :: ys, l2, x :: xs, h => by
    simp only [List.cons_append, IsScatteredSubseq] at h
    rcases h with ⟨rfl, h'⟩ | h'
    · obtain ⟨p1, p2, h_eq, hp1, hp2⟩ := isScatteredSubseq_append_split h'
      refine ⟨x :: p1, p2, by simp [h_eq], ?_, hp2⟩
      simp only [IsScatteredSubseq]
      exact Or.inl ⟨trivial, hp1⟩
    · obtain ⟨p1, p2, h_eq, hp1, hp2⟩ := isScatteredSubseq_append_split h'
      refine ⟨p1, p2, h_eq, ?_, hp2⟩
      cases p1 with
      | nil => exact isScatteredSubseq_nil _
      | cons a as =>
        simp only [IsScatteredSubseq]
        exact Or.inr hp1

private theorem noAdjDup_tail {β : Type} :
    ∀ {x : β} {xs : List β}, NoAdjDup (x :: xs) → NoAdjDup xs
  | _, [], _ => by simp [NoAdjDup]
  | _, _ :: _, h => by simp only [NoAdjDup] at h; exact h.2

private theorem noAdjDup_of_append {β : Type} :
    ∀ {p1 p2 : List β}, NoAdjDup (p1 ++ p2) → NoAdjDup p1 ∧ NoAdjDup p2
  | [], p2, h => ⟨by simp [NoAdjDup], by simpa using h⟩
  | [x], [], _ => ⟨by simp [NoAdjDup], by simp [NoAdjDup]⟩
  | [x], y :: ys, h => by
    simp only [List.cons_append, List.nil_append, NoAdjDup] at h
    exact ⟨by simp [NoAdjDup], h.2⟩
  | x :: z :: zs, p2, h => by
    simp only [List.cons_append, NoAdjDup] at h ⊢
    obtain ⟨h1, h2⟩ := noAdjDup_of_append (p1 := z :: zs) (p2 := p2) h.2
    exact ⟨⟨h.1, h1⟩, h2⟩

private theorem altTwoList_noAdjDup {β : Type} {a b : β} (hab : a ≠ b) :
    ∀ k : ℕ, NoAdjDup (altTwoList a b k)
  | 0 => by dsimp [altTwoList, NoAdjDup]
  | 1 => by dsimp [altTwoList, NoAdjDup]
  | k + 2 => by
    have ih := altTwoList_noAdjDup hab.symm (k + 1)
    change NoAdjDup (a :: b :: altTwoList a b k)
    simp only [NoAdjDup]
    exact ⟨hab, ih⟩

/-- 列表 `L` 可分解为至多 `d` 段单色子列表的拼接。 -/
inductive AtMostMonoRuns : ℕ → List ℕ → Prop
  | zero : AtMostMonoRuns 0 []
  | succ {d : ℕ} (c : ℕ) {R L : List ℕ} :
      (∀ z ∈ R, z = c) → AtMostMonoRuns d L → AtMostMonoRuns (d + 1) (R ++ L)

private theorem atMostMonoRuns_single (c : ℕ) {R : List ℕ} (hR : ∀ z ∈ R, z = c) :
    AtMostMonoRuns 1 R := by
  simpa using AtMostMonoRuns.succ c hR AtMostMonoRuns.zero

private theorem atMostMonoRuns_append {d1 d2 : ℕ} {L1 L2 : List ℕ}
    (h1 : AtMostMonoRuns d1 L1) (h2 : AtMostMonoRuns d2 L2) :
    AtMostMonoRuns (d1 + d2) (L1 ++ L2) := by
  induction h1 with
  | zero => simpa [Nat.zero_add] using h2
  | @succ d c R L hR _ ih =>
    rw [List.append_assoc, Nat.succ_add]
    exact AtMostMonoRuns.succ c hR ih

private theorem atMostMonoRuns_subseq_len_le {d : ℕ} {L : List ℕ} (h : AtMostMonoRuns d L) :
    ∀ {pat : List ℕ}, NoAdjDup pat → IsScatteredSubseq pat L → pat.length ≤ d := by
  induction h with
  | zero =>
    intro pat _ hsub
    cases pat with
    | nil => simp
    | cons _ _ => simp [IsScatteredSubseq] at hsub
  | @succ d' c R L' hR _ ih =>
    intro pat hna hsub
    obtain ⟨p1, p2, hp_eq, hp1, hp2⟩ := isScatteredSubseq_append_split hsub
    rw [hp_eq] at hna
    obtain ⟨hna1, hna2⟩ := noAdjDup_of_append hna
    have hp1_le : p1.length ≤ 1 := by
      match p1 with
      | [] => simp
      | [_] => simp
      | x :: y :: rest =>
        simp only [NoAdjDup] at hna1
        have hx := hR x (isScatteredSubseq_mem hp1 x (by simp))
        have hy := hR y (isScatteredSubseq_mem hp1 y (by simp))
        exact (hna1.1 (hx.trans hy.symm)).elim
    have hp2_le := ih hna2 hp2
    rw [hp_eq, List.length_append]
    omega

private theorem isScatteredSubseq_filter {β : Type} (p : β → Bool) :
    ∀ {l pat : List β}, (∀ x ∈ pat, p x = true) →
      IsScatteredSubseq pat l → IsScatteredSubseq pat (l.filter p)
  | [], [], _, _ => isScatteredSubseq_nil _
  | [], _ :: _, _, hsub => by simp [IsScatteredSubseq] at hsub
  | y :: ys, [], _, _ => isScatteredSubseq_nil _
  | y :: ys, x :: xs, hpat, hsub => by
    simp only [IsScatteredSubseq] at hsub
    rcases hsub with ⟨rfl, h'⟩ | h'
    · have hpx : p x = true := hpat x (List.mem_cons_self ..)
      rw [List.filter_cons_of_pos hpx]
      simp only [IsScatteredSubseq]
      exact Or.inl ⟨trivial, isScatteredSubseq_filter p (fun z hz => hpat z (List.mem_cons_of_mem _ hz)) h'⟩
    · have ih := isScatteredSubseq_filter p hpat h'
      by_cases hpy : p y = true
      · rw [List.filter_cons_of_pos hpy]
        simp only [IsScatteredSubseq]
        exact Or.inr ih
      · have hpy_f : ¬ (p y = true) := hpy
        rw [List.filter_cons_of_neg hpy_f]
        exact ih

private theorem isScatteredSubseq_of_map_add (off : ℕ) :
    ∀ {l pat : List ℕ},
      IsScatteredSubseq pat (l.map (fun s => off + s)) →
      IsScatteredSubseq (pat.map (fun x => x - off)) l
  | [], [], _ => isScatteredSubseq_nil _
  | [], _ :: _, hsub => by simp [IsScatteredSubseq] at hsub
  | _ :: _, [], _ => isScatteredSubseq_nil _
  | s :: ss, x :: xs, hsub => by
    simp only [List.map_cons, IsScatteredSubseq] at hsub ⊢
    rcases hsub with ⟨rfl, h'⟩ | h'
    · exact Or.inl ⟨by omega, isScatteredSubseq_of_map_add off h'⟩
    · exact Or.inr (isScatteredSubseq_of_map_add off h')

private theorem altTwoList_map_sub (off a b : ℕ) :
    ∀ k : ℕ, (altTwoList a b k).map (fun x => x - off) = altTwoList (a - off) (b - off) k
  | 0 => rfl
  | k + 1 => by
    change (a - off) :: ((altTwoList b a k).map (fun x => x - off)) =
      (a - off) :: altTwoList (b - off) (a - off) k
    rw [altTwoList_map_sub off b a k]

private theorem isScatteredSubseq_of_dupEach :
    ∀ {l pat : List ℕ}, NoAdjDup pat →
      IsScatteredSubseq pat (l.flatMap (fun h => [h, h])) →
      IsScatteredSubseq pat l
  | [], [], _, _ => isScatteredSubseq_nil _
  | [], _ :: _, _, hsub => by simp [IsScatteredSubseq] at hsub
  | _ :: _, [], _, _ => isScatteredSubseq_nil _
  | h :: hs, x :: xs, hna, hsub => by
    rw [List.flatMap_cons] at hsub
    simp only [List.cons_append, List.nil_append, IsScatteredSubseq] at hsub ⊢
    rcases hsub with ⟨rfl, hsub1⟩ | hsub1
    · cases xs with
      | nil => exact Or.inl ⟨rfl, isScatteredSubseq_nil _⟩
      | cons y ys =>
        simp only [NoAdjDup] at hna
        simp only [IsScatteredSubseq] at hsub1
        rcases hsub1 with ⟨hyh, _⟩ | hsub2
        · exact (hna.1 hyh.symm).elim
        · exact Or.inl ⟨rfl, isScatteredSubseq_of_dupEach hna.2 hsub2⟩
    · rcases hsub1 with ⟨rfl, hsub2⟩ | hsub2
      · exact Or.inl ⟨rfl, isScatteredSubseq_of_dupEach (noAdjDup_tail hna) hsub2⟩
      · exact Or.inr (isScatteredSubseq_of_dupEach hna hsub2)

/-- 将块列表中每个块 `B` 替换为其回文加倍块 `B ++ B.reverse`。 -/
def dblBlocks (blks : List (List ℕ)) : List (List ℕ) :=
  blks.map (fun B => B ++ B.reverse)

private theorem flatten_subseq_dblBlocks :
    ∀ blks : List (List ℕ), IsScatteredSubseq blks.flatten (dblBlocks blks).flatten
  | [] => isScatteredSubseq_nil _
  | B :: Bs => by
    dsimp only [dblBlocks, List.map_cons, List.flatten_cons]
    have hB : IsScatteredSubseq (B ++ []) (B ++ B.reverse) :=
      isScatteredSubseq_append (isScatteredSubseq_refl' B) (isScatteredSubseq_nil B.reverse)
    rw [List.append_nil] at hB
    exact isScatteredSubseq_append hB (flatten_subseq_dblBlocks Bs)

/-- Nivasch 阶 `4` 构造的拷贝合并算子：对 `shat` 中每个全局块 `hat`（长 `f`），
    将局部模板 `blks_p`（长 `f`）整体平移 `off` 后与 `hat` 逐块拼接。 -/
def expandS4Copies (n_p : ℕ) (blks_p : List (List ℕ)) : ℕ → List (List ℕ) → List (List ℕ)
  | _, [] => []
  | off, hat :: hats =>
      List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat ++
        expandS4Copies n_p blks_p (off + n_p) hats

/-- Nivasch (2010, Section 7) 阶 `4` 正则 `C₄`-free 块序列对参数 `d` 的内层纯结构递归步。 -/
def nivaschS4Step (k : ℕ) (prev : ℕ → ℕ × List (List ℕ)) : ℕ → ℕ × List (List ℕ)
  | 0 => (1, List.replicate (2 ^ (k + 1)) [0])
  | d + 1 =>
      let sp := nivaschS4Step k prev d
      let n_p := sp.1
      let blks_p := sp.2
      let f := blks_p.length
      let ss := prev (f - 1)
      let n_s := ss.1
      let shat := ss.2.flatMap (fun B => [B, B.reverse])
      (n_s + shat.length * n_p, expandS4Copies n_p blks_p n_s shat)

/-- Nivasch (2010, Section 7) 阶 `4` 正则 `C₄`-free 块序列 `S⁴_k(d + 1)`：
    通过纯结构递归（外层对 `k`、内层对 `d`）返回 `(符号数 n_sym, 块列表 blks)`。 -/
def nivaschS4 : ℕ → ℕ → ℕ × List (List ℕ)
  | 0, d => (d + 1, [List.range (d + 1)])
  | k + 1, d => nivaschS4Step k (nivaschS4 k) d

/-- Nivasch `S⁴_k(d + 1)` 的完整归纳不变量规约。 -/
private def NivaschS4Spec (k d n_sym : ℕ) (blks : List (List ℕ)) : Prop :=
  (0 < n_sym ∧ 0 < blks.length) ∧
  (∀ B ∈ blks, B.length = d + 1 ∧ B.Nodup ∧ (∀ x ∈ B, x < n_sym)) ∧
  (∀ x < n_sym, (blks.filter (fun B => decide (x ∈ B))).length = 2 ^ k) ∧
  (∀ a b : ℕ, a ≠ b → (blks.filter (fun B => decide (a ∈ B ∧ b ∈ B))).length ≤ 1) ∧
  (∀ a b : ℕ, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 6) (dblBlocks blks).flatten)

private theorem nodup_two_symbol_runs (a b : ℕ) :
    ∀ {A : List ℕ}, A.Nodup →
      AtMostMonoRuns 2 (A.filter (fun z => decide (z = a ∨ z = b))) := by
  intro A hnd
  let F := A.filter (fun z => decide (z = a ∨ z = b))
  have hF_nd : F.Nodup := hnd.filter _
  have hF_mem : ∀ z ∈ F, z = a ∨ z = b := by
    intro z hz; simpa [F] using (List.mem_filter.mp hz).2
  show AtMostMonoRuns 2 F
  match F with
  | [] =>
    have h0 : AtMostMonoRuns 1 ([] : List ℕ) :=
      atMostMonoRuns_single a (fun _ hz => nomatch hz)
    exact atMostMonoRuns_append h0 h0
  | [x0] =>
    have h1 : AtMostMonoRuns 1 [x0] :=
      atMostMonoRuns_single x0 (fun _ hz => List.mem_singleton.mp hz)
    have h0 : AtMostMonoRuns 1 ([] : List ℕ) :=
      atMostMonoRuns_single x0 (fun _ hz => nomatch hz)
    simpa using atMostMonoRuns_append h1 h0
  | [x0, x1] =>
    have h1 : AtMostMonoRuns 1 [x0] :=
      atMostMonoRuns_single x0 (fun _ hz => List.mem_singleton.mp hz)
    have h2 : AtMostMonoRuns 1 [x1] :=
      atMostMonoRuns_single x1 (fun _ hz => List.mem_singleton.mp hz)
    simpa using atMostMonoRuns_append h1 h2
  | x0 :: x1 :: x2 :: rest =>
    exfalso
    obtain ⟨hx0_not, hnd1⟩ := List.nodup_cons.mp hF_nd
    obtain ⟨hx1_not, _⟩ := List.nodup_cons.mp hnd1
    have h01 : x0 ≠ x1 := fun h => hx0_not (by simp [h])
    have h02 : x0 ≠ x2 := fun h => hx0_not (by simp [h])
    have h12 : x1 ≠ x2 := fun h => hx1_not (by simp [h])
    rcases hF_mem x0 (by simp) with hx0 | hx0 <;>
      rcases hF_mem x1 (by simp) with h1 | h1 <;>
      rcases hF_mem x2 (by simp) with h2 | h2
    · exact h01 (hx0.trans h1.symm)
    · exact h01 (hx0.trans h1.symm)
    · exact h02 (hx0.trans h2.symm)
    · exact h12 (h1.trans h2.symm)
    · exact h12 (h1.trans h2.symm)
    · exact h02 (hx0.trans h2.symm)
    · exact h01 (hx0.trans h1.symm)
    · exact h01 (hx0.trans h1.symm)

-- 单个合并拷贝 `zipWith (fun bp h => bp.map (off + ·) ++ [h]) blks_p hat` 的结构引理群
private theorem zipCopy_blocks_spec {d n_p n_s off : ℕ} (hns_le : n_s ≤ off)
    {blks_p : List (List ℕ)} {hat : List ℕ}
    (hlen : blks_p.length = hat.length)
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (hhat : ∀ h ∈ hat, h < n_s) :
    let C := List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat
    C.length = blks_p.length ∧
    (∀ B ∈ C, B.length = d + 2 ∧ B.Nodup ∧
      (∀ x ∈ B, x < n_s ∨ (off ≤ x ∧ x < off + n_p))) := by
  induction blks_p generalizing hat with
  | nil =>
    cases hat with
    | nil => simp
    | cons _ _ => simp at hlen
  | cons bp bps ih =>
    cases hat with
    | nil => simp at hlen
    | cons h hs =>
      simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
      obtain ⟨ih_len, ih_mem⟩ := ih hlen
        (fun b hb => hbp b (List.mem_cons_of_mem _ hb))
        (fun z hz => hhat z (List.mem_cons_of_mem _ hz))
      obtain ⟨hbp_len, hbp_nd, hbp_lt⟩ := hbp bp (List.mem_cons_self ..)
      have hh_lt : h < n_s := hhat h (List.mem_cons_self ..)
      refine ⟨by simp [ih_len], ?_⟩
      intro B hB
      simp only [List.zipWith_cons_cons, List.mem_cons] at hB
      rcases hB with rfl | hB_tl
      · refine ⟨by simp [hbp_len], ?_, ?_⟩
        · rw [List.nodup_append]
          refine ⟨hbp_nd.map (fun s1 s2 hs => by omega), List.nodup_singleton h, ?_⟩
          intro x hx y hy
          obtain ⟨s, _, rfl⟩ := List.mem_map.mp hx
          rw [List.mem_singleton.mp hy]
          omega
        · intro x hx
          rcases List.mem_append.mp hx with hx_l | hx_r
          · obtain ⟨s, hs_in, rfl⟩ := List.mem_map.mp hx_l
            have hs_lt := hbp_lt s hs_in
            exact Or.inr ⟨by omega, by omega⟩
          · rw [List.mem_singleton.mp hx_r]
            exact Or.inl hh_lt
      · exact ih_mem B hB_tl

private theorem zipCopy_count_global {n_s off : ℕ} (hns_le : n_s ≤ off)
    {blks_p : List (List ℕ)} {hat : List ℕ} (hlen : blks_p.length = hat.length)
    (x : ℕ) (hx : x < n_s) :
    ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
      (fun B => decide (x ∈ B))).length =
    (hat.filter (fun h => decide (x = h))).length := by
  induction blks_p generalizing hat with
  | nil =>
    cases hat with
    | nil => simp
    | cons _ _ => simp at hlen
  | cons bp bps ih =>
    cases hat with
    | nil => simp at hlen
    | cons h hs =>
      simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
      have h_mem_iff : (x ∈ bp.map (fun s => off + s) ++ [h]) ↔ x = h := by
        simp only [List.mem_append, List.mem_map, List.mem_singleton]
        constructor
        · rintro (⟨s, _, rfl⟩ | h_eq)
          · omega
          · exact h_eq
        · intro h_eq; exact Or.inr h_eq
      simp only [List.zipWith_cons_cons, List.filter_cons, h_mem_iff]
      by_cases hxh : x = h
      · simp only [hxh, decide_true, ↓reduceIte, List.length_cons]
        rw [← hxh, ih hlen]
      · simp only [hxh, decide_false, Bool.false_eq_true, ↓reduceIte]
        exact ih hlen

private theorem zipCopy_count_local {n_s off : ℕ} (hns_le : n_s ≤ off)
    {blks_p : List (List ℕ)} {hat : List ℕ}
    (hlen : blks_p.length = hat.length)
    (hhat : ∀ h ∈ hat, h < n_s)
    (x : ℕ) (hx_lo : off ≤ x) :
    ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
      (fun B => decide (x ∈ B))).length =
    (blks_p.filter (fun bp => decide (x - off ∈ bp))).length := by
  induction blks_p generalizing hat with
  | nil =>
    cases hat with
    | nil => simp
    | cons _ _ => simp at hlen
  | cons bp bps ih =>
    cases hat with
    | nil => simp at hlen
    | cons h hs =>
      simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
      have hh_lt : h < n_s := hhat h (List.mem_cons_self ..)
      have h_mem_iff : (x ∈ bp.map (fun s => off + s) ++ [h]) ↔ x - off ∈ bp := by
        simp only [List.mem_append, List.mem_map, List.mem_singleton]
        constructor
        · rintro (⟨s, hs, rfl⟩ | rfl)
          · simpa using hs
          · omega
        · intro hs
          exact Or.inl ⟨x - off, hs, by omega⟩
      simp only [List.zipWith_cons_cons, List.filter_cons, h_mem_iff]
      by_cases h_in : x - off ∈ bp <;>
        simp [h_in, ih hlen (fun z hz => hhat z (List.mem_cons_of_mem _ hz))]

private theorem nodup_filter_eq_le_one (x : ℕ) :
    ∀ {l : List ℕ}, l.Nodup → (l.filter (fun h => decide (x = h))).length ≤ 1
  | [], _ => by simp
  | h :: hs, hnd => by
    obtain ⟨hh_not, hnd_s⟩ := List.nodup_cons.mp hnd
    by_cases hxh : x = h
    · subst hxh
      rw [List.filter_cons_of_pos (by simp)]
      have h_zero : hs.filter (fun z => decide (x = z)) = [] := by
        rw [List.filter_eq_nil_iff]
        intro z hz; simp; intro hxz; exact hh_not (hxz ▸ hz)
      simp [h_zero]
    · rw [List.filter_cons_of_neg (by simp [hxh])]
      exact nodup_filter_eq_le_one x hnd_s

private theorem nodup_mem_filter_eq_one {x : ℕ} :
    ∀ {l : List ℕ}, l.Nodup →
      (l.filter (fun h => decide (x = h))).length = (if x ∈ l then 1 else 0)
  | [], _ => by simp
  | h :: hs, hnd => by
    obtain ⟨hh_not, hnd_s⟩ := List.nodup_cons.mp hnd
    by_cases hxh : x = h
    · subst hxh
      rw [List.filter_cons_of_pos (by simp)]
      have h_zero : hs.filter (fun z => decide (x = z)) = [] := by
        rw [List.filter_eq_nil_iff]
        intro z hz; simp; intro hxz; exact hh_not (hxz ▸ hz)
      simp [h_zero]
    · rw [List.filter_cons_of_neg (by simp [hxh])]
      have ih := nodup_mem_filter_eq_one (x := x) hnd_s
      by_cases hxin : x ∈ hs <;> simp [hxh, hxin, ih]

private theorem zipCopy_dbl_filter_global {n_s off : ℕ} (hns_le : n_s ≤ off) :
    ∀ {blks_p : List (List ℕ)} {hat : List ℕ},
      blks_p.length = hat.length →
      (∀ h ∈ hat, h < n_s) →
      ((dblBlocks (List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat)).flatten).filter
        (fun z => decide (z < n_s)) =
      hat.flatMap (fun h => [h, h])
  | [], [], _, _ => rfl
  | [], _ :: _, hlen, _ => by simp at hlen
  | _ :: _, [], hlen, _ => by simp at hlen
  | bp :: bps, h :: hs, hlen, hhat => by
    simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
    have hh_lt : h < n_s := hhat h (List.mem_cons_self ..)
    have ih := zipCopy_dbl_filter_global hns_le hlen (fun z hz => hhat z (List.mem_cons_of_mem _ hz))
    have h_map_nil : ∀ l : List ℕ,
        (l.map (fun s => off + s)).filter (fun z => decide (z < n_s)) = [] := by
      intro l
      rw [List.filter_eq_nil_iff]
      intro z hz
      obtain ⟨s, _, rfl⟩ := List.mem_map.mp hz
      simp; omega
    have h_rev_nil :
        ((bp.map (fun s => off + s)).reverse).filter (fun z => decide (z < n_s)) = [] := by
      rw [List.filter_eq_nil_iff]
      intro z hz
      obtain ⟨s, _, rfl⟩ := List.mem_map.mp (List.mem_reverse.mp hz)
      simp; omega
    simp only [List.zipWith_cons_cons, dblBlocks, List.map_cons, List.flatten_cons,
      List.reverse_append, List.reverse_singleton, List.filter_append, List.flatMap_cons]
    rw [h_map_nil bp, h_rev_nil]
    simp [hh_lt, dblBlocks] at ih ⊢
    exact ih

private theorem zipCopy_dbl_filter_local {n_p n_s off : ℕ} (hns_le : n_s ≤ off) :
    ∀ {blks_p : List (List ℕ)} {hat : List ℕ},
      blks_p.length = hat.length →
      (∀ bp ∈ blks_p, ∀ s ∈ bp, s < n_p) →
      (∀ h ∈ hat, h < n_s) →
      ((dblBlocks (List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat)).flatten).filter
        (fun z => decide (off ≤ z ∧ z < off + n_p)) =
      ((dblBlocks blks_p).flatten).map (fun s => off + s)
  | [], [], _, _, _ => rfl
  | [], _ :: _, hlen, _, _ => by simp at hlen
  | _ :: _, [], hlen, _, _ => by simp at hlen
  | bp :: bps, h :: hs, hlen, hbp, hhat => by
    simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
    have hh_lt : h < n_s := hhat h (List.mem_cons_self ..)
    have hbp_cur := hbp bp (List.mem_cons_self ..)
    have ih := zipCopy_dbl_filter_local hns_le hlen
      (fun b hb => hbp b (List.mem_cons_of_mem _ hb))
      (fun z hz => hhat z (List.mem_cons_of_mem _ hz))
    have h_keep : ∀ l : List ℕ, (∀ s ∈ l, s < n_p) →
        (l.map (fun s => off + s)).filter (fun z => decide (off ≤ z ∧ z < off + n_p)) =
        l.map (fun s => off + s) := by
      intro l hl
      rw [List.filter_eq_self]
      intro z hz
      obtain ⟨s, hs, rfl⟩ := List.mem_map.mp hz
      have := hl s hs
      simp; omega
    have h_keep_bp := h_keep bp hbp_cur
    have h_keep_rev :
        ((bp.map (fun s => off + s)).reverse).filter (fun z => decide (off ≤ z ∧ z < off + n_p)) =
        (bp.reverse).map (fun s => off + s) := by
      rw [← List.map_reverse]
      exact h_keep bp.reverse (fun s hs => hbp_cur s (List.mem_reverse.mp hs))
    have hh_out : ¬ (off ≤ h ∧ h < off + n_p) := by omega
    simp only [List.zipWith_cons_cons, dblBlocks, List.map_cons, List.flatten_cons,
      List.reverse_append, List.reverse_singleton, List.filter_append, List.map_append]
    rw [h_keep_bp, h_keep_rev]
    simp [hh_out, dblBlocks] at ih ⊢
    exact ih

private theorem zipCopy_dbl_filter_mixed {n_s off : ℕ} (hns_le : n_s ≤ off)
    (a b : ℕ) (ha_lo : off ≤ a) (hb : b < n_s) :
    ∀ {blks_p : List (List ℕ)} {hat : List ℕ},
      blks_p.length = hat.length →
      hat.Nodup →
      (∀ h ∈ hat, h < n_s) →
      ∃ A1 B_mid A2 : List ℕ,
        ((dblBlocks (List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat)).flatten).filter
          (fun z => decide (z = a ∨ z = b)) = A1 ++ B_mid ++ A2 ∧
        (∀ z ∈ A1, z = a) ∧ (∀ z ∈ B_mid, z = b) ∧ (∀ z ∈ A2, z = a)
  | [], [], _, _, _ =>
    ⟨[], [], [], rfl, by intro z hz; simp at hz, by intro z hz; simp at hz, by intro z hz; simp at hz⟩
  | [], _ :: _, hlen, _, _ => by simp at hlen
  | _ :: _, [], hlen, _, _ => by simp at hlen
  | bp :: bps, h :: hs, hlen, hnd, hhat => by
    simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen
    obtain ⟨hh_not, hnd_s⟩ := List.nodup_cons.mp hnd
    have hh_lt : h < n_s := hhat h (List.mem_cons_self ..)
    have hhat_s : ∀ z ∈ hs, z < n_s := fun z hz => hhat z (List.mem_cons_of_mem _ hz)
    have h_only_a : ∀ l : List ℕ,
        ∀ z ∈ (l.map (fun s => off + s)).filter (fun z => decide (z = a ∨ z = b)), z = a := by
      intro l z hz
      obtain ⟨hz_map, hz_ab⟩ := List.mem_filter.mp hz
      obtain ⟨s, _, rfl⟩ := List.mem_map.mp hz_map
      simp at hz_ab
      rcases hz_ab with h1 | h2
      · exact h1
      · omega
    let F_bp := (bp.map (fun s => off + s)).filter (fun z => decide (z = a ∨ z = b))
    let F_rev := ((bp.map (fun s => off + s)).reverse).filter (fun z => decide (z = a ∨ z = b))
    have hF_bp : ∀ z ∈ F_bp, z = a := h_only_a bp
    have hF_rev : ∀ z ∈ F_rev, z = a := by
      dsimp [F_rev]; rw [← List.map_reverse]; exact h_only_a bp.reverse
    by_cases hhb : h = b
    · subst hhb
      have h_rest_only_a : ∀ {bps' : List (List ℕ)} {hs' : List ℕ},
          bps'.length = hs'.length → h ∉ hs' → (∀ z ∈ hs', z < n_s) →
          ∀ z ∈ ((dblBlocks (List.zipWith (fun bp' h' => bp'.map (fun s => off + s) ++ [h']) bps' hs')).flatten).filter
            (fun z => decide (z = a ∨ z = h)), z = a := by
        intro bps' hs' hlen' hnot hhs_lt
        induction bps' generalizing hs' with
        | nil =>
          cases hs' with
          | nil => intro z hz; simp [dblBlocks] at hz
          | cons _ _ => simp at hlen'
        | cons bp1 bps1 ih1 =>
          cases hs' with
          | nil => simp at hlen'
          | cons h1 hs1 =>
            simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen'
            have hh1_ne : h1 ≠ h := fun heq => hnot (by simp [heq])
            have hh1_lt : h1 < n_s := hhs_lt h1 (List.mem_cons_self ..)
            have hh1_ne_a : h1 ≠ a := by omega
            have hh_not1 : h ∉ hs1 := fun hin => hnot (by simp [hin])
            have hhs1_lt : ∀ z ∈ hs1, z < n_s := fun z hz => hhs_lt z (List.mem_cons_of_mem _ hz)
            have h_h1_nil : ([h1] : List ℕ).filter (fun z => decide (z = a ∨ z = h)) = [] := by
              simp [hh1_ne_a, hh1_ne]
            intro z hz
            simp only [List.zipWith_cons_cons, dblBlocks, List.map_cons, List.flatten_cons,
              List.reverse_append, List.reverse_singleton, List.filter_append] at hz
            rw [h_h1_nil] at hz
            simp only [List.append_nil, List.nil_append, List.mem_append] at hz
            rcases hz with (hz1 | hz4) | hz5
            · exact h_only_a bp1 z hz1
            · rw [← List.map_reverse] at hz4; exact h_only_a bp1.reverse z hz4
            · exact ih1 hlen' hh_not1 hhs1_lt z hz5
      let F_tail := ((dblBlocks (List.zipWith (fun bp' h' => bp'.map (fun s => off + s) ++ [h']) bps hs)).flatten).filter
        (fun z => decide (z = a ∨ z = h))
      have h_fh_self : ([h] : List ℕ).filter (fun z => decide (z = a ∨ z = h)) = [h] := by simp
      refine ⟨F_bp, [h, h], F_rev ++ F_tail, ?_, hF_bp, by simp, ?_⟩
      · simp only [List.zipWith_cons_cons, dblBlocks, List.map_cons, List.flatten_cons,
          List.reverse_append, List.reverse_singleton, List.filter_append]
        rw [h_fh_self]
        dsimp only [F_bp, F_rev, F_tail, dblBlocks]
        simp [List.append_assoc]
      · intro z hz
        rcases List.mem_append.mp hz with hz1 | hz2
        · exact hF_rev z hz1
        · exact h_rest_only_a hlen hh_not hhat_s z hz2
    · have hh_ne_a : h ≠ a := by omega
      have h_fh_nil : ([h] : List ℕ).filter (fun z => decide (z = a ∨ z = b)) = [] := by
        simp [hh_ne_a, hhb]
      obtain ⟨A1, B_mid, A2, ih_eq, hA1, hB, hA2⟩ :=
        zipCopy_dbl_filter_mixed hns_le a b ha_lo hb hlen hnd_s hhat_s
      refine ⟨(F_bp ++ F_rev) ++ A1, B_mid, A2, ?_, ?_, hB, hA2⟩
      · simp only [List.zipWith_cons_cons, dblBlocks, List.map_cons, List.flatten_cons,
          List.reverse_append, List.reverse_singleton, List.filter_append]
        rw [h_fh_nil]
        dsimp only [F_bp, F_rev, dblBlocks] at ih_eq ⊢
        rw [ih_eq]
        simp [List.append_assoc]
      · intro z hz
        simp only [List.mem_append] at hz
        rcases hz with (hz1 | hz2) | hz3
        · exact hF_bp z hz1
        · exact hF_rev z hz2
        · exact hA1 z hz3

-- `expandS4Copies` 上的整体归纳性质群
private theorem expandS4Copies_blocks_spec {d n_p n_s : ℕ}
    {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p)) :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      let E := expandS4Copies n_p blks_p off hats
      E.length = hats.length * blks_p.length ∧
      (∀ B ∈ E, B.length = d + 2 ∧ B.Nodup ∧
        (∀ x ∈ B, x < n_s ∨ (off ≤ x ∧ x < off + hats.length * n_p))) := by
  intro off hats
  induction hats generalizing off with
  | nil => intro _ _; simp [expandS4Copies]
  | cons hat hats ih =>
    intro hns_le hhats
    obtain ⟨hhat_len, _, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    obtain ⟨hc_len, hc_mem⟩ := zipCopy_blocks_spec hns_le hhat_len.symm hbp hhat_lt
    obtain ⟨ih_len, ih_mem⟩ := ih (off + n_p) (by omega)
      (fun h hh => hhats h (List.mem_cons_of_mem _ hh))
    refine ⟨?_, ?_⟩
    · simp only [expandS4Copies, List.length_append, List.length_cons, hc_len, ih_len]
      ring
    · intro B hB
      simp only [expandS4Copies, List.mem_append] at hB
      rcases hB with hB_hd | hB_tl
      · obtain ⟨hl, hnd, hrg⟩ := hc_mem B hB_hd
        refine ⟨hl, hnd, fun x hx => ?_⟩
        rcases hrg x hx with h1 | ⟨h2, h3⟩
        · exact Or.inl h1
        · refine Or.inr ⟨h2, ?_⟩
          have : (hats.length + 1) * n_p = n_p + hats.length * n_p := by ring
          simp only [List.length_cons, this]; omega
      · obtain ⟨hl, hnd, hrg⟩ := ih_mem B hB_tl
        refine ⟨hl, hnd, fun x hx => ?_⟩
        rcases hrg x hx with h1 | ⟨h2, h3⟩
        · exact Or.inl h1
        · refine Or.inr ⟨by omega, ?_⟩
          have : (hats.length + 1) * n_p = n_p + hats.length * n_p := by ring
          simp only [List.length_cons, this]; omega

private theorem expandS4Copies_filter_empty {d n_p n_s : ℕ}
    {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (off : ℕ) (hats : List (List ℕ)) (hns_le : n_s ≤ off)
    (hhats : ∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s))
    (x : ℕ) (hx_out : (n_s ≤ x ∧ x < off) ∨ off + hats.length * n_p ≤ x) :
    ((expandS4Copies n_p blks_p off hats).filter (fun B => decide (x ∈ B))).length = 0 := by
  obtain ⟨_, h_mem⟩ := expandS4Copies_blocks_spec hbp off hats hns_le hhats
  have h_nil : (expandS4Copies n_p blks_p off hats).filter (fun B => decide (x ∈ B)) = [] := by
    rw [List.filter_eq_nil_iff]
    intro B hB
    simp only [decide_eq_true_eq]
    intro hxB
    have hrg := (h_mem B hB).2.2 x hxB
    rcases hx_out with ⟨h1, h2⟩ | h3 <;> rcases hrg with h4 | ⟨h5, h6⟩ <;> omega
  simp [h_nil]

private theorem expandS4Copies_deg {d k n_p n_s : ℕ}
    {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (hdeg_p : ∀ s < n_p, (blks_p.filter (fun bp => decide (s ∈ bp))).length = 2 ^ (k + 1)) :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      (∀ x < n_s,
        ((expandS4Copies n_p blks_p off hats).filter (fun B => decide (x ∈ B))).length =
        (hats.filter (fun hat => decide (x ∈ hat))).length) ∧
      (∀ x : ℕ, off ≤ x → x < off + hats.length * n_p →
        ((expandS4Copies n_p blks_p off hats).filter (fun B => decide (x ∈ B))).length =
        2 ^ (k + 1)) := by
  intro off hats
  induction hats generalizing off with
  | nil =>
    intro _ _
    refine ⟨by simp [expandS4Copies], fun x hx1 hx2 => by simp at hx2; omega⟩
  | cons hat hats ih =>
    intro hns_le hhats
    obtain ⟨hhat_len, hhat_nd, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    have hhats_tl : ∀ h ∈ hats, h.length = blks_p.length ∧ h.Nodup ∧ (∀ z ∈ h, z < n_s) :=
      fun h hh => hhats h (List.mem_cons_of_mem _ hh)
    obtain ⟨ih_glob, ih_loc⟩ := ih (off + n_p) (by omega) hhats_tl
    refine ⟨?_, ?_⟩
    · intro x hx
      simp only [expandS4Copies, List.filter_append, List.length_append, List.filter_cons]
      rw [zipCopy_count_global hns_le hhat_len.symm x hx,
        nodup_mem_filter_eq_one hhat_nd, ih_glob x hx]
      by_cases hxin : x ∈ hat
      · simp [hxin]; omega
      · simp [hxin]
    · intro x hx_lo hx_hi
      simp only [expandS4Copies, List.filter_append, List.length_append]
      have h_mul : (hats.length + 1) * n_p = n_p + hats.length * n_p := by ring
      simp only [List.length_cons, h_mul] at hx_hi
      by_cases hx_cur : x < off + n_p
      · -- x 位于当前首拷贝 [off, off + n_p)，在尾拷贝中出现次数为 0
        have h_tl0 := expandS4Copies_filter_empty hbp (off + n_p) hats (by omega) hhats_tl x
          (Or.inl ⟨by omega, hx_cur⟩)
        rw [h_tl0, Nat.add_zero,
          zipCopy_count_local hns_le hhat_len.symm hhat_lt x hx_lo,
          hdeg_p (x - off) (by omega)]
      · -- x ≥ off + n_p，在当前首拷贝中出现次数为 0
        obtain ⟨_, hc_mem⟩ := zipCopy_blocks_spec hns_le hhat_len.symm hbp hhat_lt
        have h_hd0 : ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
            (fun B => decide (x ∈ B))).length = 0 := by
          have h_nil : (List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
              (fun B => decide (x ∈ B)) = [] := by
            rw [List.filter_eq_nil_iff]
            intro B hB; simp only [decide_eq_true_eq]; intro hxB
            rcases (hc_mem B hB).2.2 x hxB with h1 | ⟨_, h3⟩ <;> omega
          simp [h_nil]
        rw [h_hd0, Nat.zero_add]
        exact ih_loc x (by omega) (by omega)

private theorem filter_sub_len_le {α : Type} (p q : α → Bool)
    (hpq : ∀ x, p x = true → q x = true) :
    ∀ l : List α, (l.filter p).length ≤ (l.filter q).length
  | [] => by simp
  | x :: xs => by
    have ih := filter_sub_len_le p q hpq xs
    by_cases hpx : p x = true
    · rw [List.filter_cons_of_pos hpx, List.filter_cons_of_pos (hpq x hpx)]
      simp; omega
    · rw [List.filter_cons_of_neg hpx]
      by_cases hqx : q x = true
      · rw [List.filter_cons_of_pos hqx]; simp; omega
      · rw [List.filter_cons_of_neg hqx]; exact ih

private theorem expandS4Copies_c4 {d n_p n_s : ℕ}
    {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (hc4_p : ∀ a b : ℕ, a ≠ b → (blks_p.filter (fun bp => decide (a ∈ bp ∧ b ∈ bp))).length ≤ 1) :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      ∀ a b : ℕ, a ≠ b →
        ((expandS4Copies n_p blks_p off hats).filter
          (fun B => decide (a ∈ B ∧ b ∈ B))).length ≤ 1 := by
  intro off hats
  induction hats generalizing off with
  | nil => intro _ _ _ _ _; simp [expandS4Copies]
  | cons hat hats ih =>
    intro hns_le hhats a b hab
    obtain ⟨hhat_len, hhat_nd, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    have hhats_tl : ∀ h ∈ hats, h.length = blks_p.length ∧ h.Nodup ∧ (∀ z ∈ h, z < n_s) :=
      fun h hh => hhats h (List.mem_cons_of_mem _ hh)
    obtain ⟨_, hc_mem⟩ := zipCopy_blocks_spec hns_le hhat_len.symm hbp hhat_lt
    obtain ⟨_, htl_mem⟩ := expandS4Copies_blocks_spec hbp (off + n_p) hats (by omega) hhats_tl
    simp only [expandS4Copies, List.filter_append, List.length_append]
    -- 分情况：若首拷贝中不存在同时含 a 和 b 的块，则首项 = 0，直接归约为尾项 IH！
    by_cases h_hd_zero :
        ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
          (fun B => decide (a ∈ B ∧ b ∈ B))).length = 0
    · rw [h_hd_zero, Nat.zero_add]
      exact ih (off + n_p) (by omega) hhats_tl a b hab
    · -- 首拷贝存在某块 B0 同时含 a 和 b！
      have h_nonempty :
          ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
            (fun B => decide (a ∈ B ∧ b ∈ B))) ≠ [] :=
        List.ne_nil_of_length_pos (by omega)
      obtain ⟨B0, hB0_f⟩ := List.exists_mem_of_ne_nil _ h_nonempty
      obtain ⟨hB0_in, hB0_ab⟩ := List.mem_filter.mp hB0_f
      simp only [decide_eq_true_eq] at hB0_ab
      have ha_rg := (hc_mem B0 hB0_in).2.2 a hB0_ab.1
      have hb_rg := (hc_mem B0 hB0_in).2.2 b hB0_ab.2
      -- 先证 a 与 b 不可能同时 < n_s（单个块 B = bp_off ++ [h] 中至多 1 个元素 < n_s！）
      have h_not_both_glob : ¬ (a < n_s ∧ b < n_s) := by
        rintro ⟨ha_s, hb_s⟩
        have h_zero := zipCopy_count_global hns_le hhat_len.symm a ha_s
        -- 直接在 B0 ∈ zipWith 中拆解：任何 < n_s 的成员必等于末尾唯一的 h
        have h_uniq_glob : ∀ {bps' : List (List ℕ)} {hs' : List ℕ} {B : List ℕ},
            B ∈ List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) bps' hs' →
            ∀ x y : ℕ, x ∈ B → y ∈ B → x < n_s → y < n_s → x = y := by
          intro bps' hs' B hBin x y hxB hyB hxs hys
          induction bps' generalizing hs' with
          | nil => simp at hBin
          | cons bp1 bps1 ih1 =>
            cases hs' with
            | nil => simp at hBin
            | cons h1 hs1 =>
              rcases List.mem_cons.mp hBin with rfl | htl
              · have hx_eq : x = h1 := by
                  rcases List.mem_append.mp hxB with hx1 | hx2
                  · obtain ⟨s, _, rfl⟩ := List.mem_map.mp hx1; omega
                  · exact List.mem_singleton.mp hx2
                have hy_eq : y = h1 := by
                  rcases List.mem_append.mp hyB with hy1 | hy2
                  · obtain ⟨s, _, rfl⟩ := List.mem_map.mp hy1; omega
                  · exact List.mem_singleton.mp hy2
                exact hx_eq.trans hy_eq.symm
              · exact ih1 htl
        exact hab (h_uniq_glob hB0_in a b hB0_ab.1 hB0_ab.2 ha_s hb_s)
      -- 因此 a 或 b 中必有一个位于 [off, off + n_p)，故尾拷贝中不可能有任何块同时包含 a 与 b！
      have h_one_loc : (off ≤ a ∧ a < off + n_p) ∨ (off ≤ b ∧ b < off + n_p) := by
        rcases ha_rg with ha1 | ha2 <;> rcases hb_rg with hb1 | hb2
        · exact (h_not_both_glob ⟨ha1, hb1⟩).elim
        · exact Or.inr hb2
        · exact Or.inl ha2
        · exact Or.inl ha2
      have h_tl_zero :
          ((expandS4Copies n_p blks_p (off + n_p) hats).filter
            (fun B => decide (a ∈ B ∧ b ∈ B))).length = 0 := by
        have h_nil : (expandS4Copies n_p blks_p (off + n_p) hats).filter
            (fun B => decide (a ∈ B ∧ b ∈ B)) = [] := by
          rw [List.filter_eq_nil_iff]
          intro B hB h_dec
          have habB : a ∈ B ∧ b ∈ B := of_decide_eq_true h_dec
          rcases h_one_loc with ⟨ha1, ha2⟩ | ⟨hb1, hb2⟩
          · rcases (htl_mem B hB).2.2 a habB.1 with h1 | ⟨h2, _⟩ <;> omega
          · rcases (htl_mem B hB).2.2 b habB.2 with h1 | ⟨h2, _⟩ <;> omega
        rw [h_nil]; rfl
      rw [h_tl_zero, Nat.add_zero]
      -- 现在只需证明首拷贝中同时含 a, b 的块数 ≤ 1！
      rcases ha_rg with ha_glob | ⟨ha_lo, ha_hi⟩
      · -- a < n_s（全局），则含 a ∧ b 的块数 ≤ 含 a 的块数 ≤ 1（因 hat.Nodup）！
        have h_le_a :
            ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
              (fun B => decide (a ∈ B ∧ b ∈ B))).length ≤
            ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
              (fun B => decide (a ∈ B))).length := by
          apply filter_sub_len_le
          intro B h_ab; exact decide_eq_true (of_decide_eq_true h_ab).1
        rw [zipCopy_count_global hns_le hhat_len.symm a ha_glob] at h_le_a
        exact le_trans h_le_a (nodup_filter_eq_le_one a hhat_nd)
      · rcases hb_rg with hb_glob | ⟨hb_lo, hb_hi⟩
        · -- b < n_s（全局），同理 ≤ 含 b 的块数 ≤ 1！
          have h_le_b :
              ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
                (fun B => decide (a ∈ B ∧ b ∈ B))).length ≤
              ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat).filter
                (fun B => decide (b ∈ B))).length := by
            apply filter_sub_len_le
            intro B h_ab; exact decide_eq_true (of_decide_eq_true h_ab).2
          rw [zipCopy_count_global hns_le hhat_len.symm b hb_glob] at h_le_b
          exact le_trans h_le_b (nodup_filter_eq_le_one b hhat_nd)
        · -- a, b 均位于 [off, off + n_p)，一一对应于 blks_p 中同时含 (a - off) 与 (b - off) 的块！
          have h_eq_p : ∀ {bps' : List (List ℕ)} {hs' : List ℕ},
              bps'.length = hs'.length → (∀ h ∈ hs', h < n_s) →
              ((List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) bps' hs').filter
                (fun B => decide (a ∈ B ∧ b ∈ B))).length =
              (bps'.filter (fun bp => decide (a - off ∈ bp ∧ b - off ∈ bp))).length := by
            intro bps' hs' hlen' hhs'
            induction bps' generalizing hs' with
            | nil => cases hs' <;> simp at hlen' ⊢
            | cons bp1 bps1 ih1 =>
              cases hs' with
              | nil => simp at hlen'
              | cons h1 hs1 =>
                simp only [List.length_cons, Nat.add_right_cancel_iff] at hlen'
                have hh1 : h1 < n_s := hhs' h1 (List.mem_cons_self ..)
                have h_iff : (a ∈ bp1.map (fun s => off + s) ++ [h1] ∧
                    b ∈ bp1.map (fun s => off + s) ++ [h1]) ↔
                    (a - off ∈ bp1 ∧ b - off ∈ bp1) := by
                  have ha_iff : a ∈ bp1.map (fun s => off + s) ++ [h1] ↔ a - off ∈ bp1 := by
                    simp only [List.mem_append, List.mem_map, List.mem_singleton]
                    exact ⟨fun h => h.elim (fun ⟨s, hs, heq⟩ => by subst heq; simpa using hs) (fun heq => by omega),
                      fun hs => Or.inl ⟨a - off, hs, by omega⟩⟩
                  have hb_iff : b ∈ bp1.map (fun s => off + s) ++ [h1] ↔ b - off ∈ bp1 := by
                    simp only [List.mem_append, List.mem_map, List.mem_singleton]
                    exact ⟨fun h => h.elim (fun ⟨s, hs, heq⟩ => by subst heq; simpa using hs) (fun heq => by omega),
                      fun hs => Or.inl ⟨b - off, hs, by omega⟩⟩
                  rw [ha_iff, hb_iff]
                have h_rec := ih1 hlen' (fun z hz => hhs' z (List.mem_cons_of_mem _ hz))
                have h_dec_eq :
                    decide (a ∈ bp1.map (fun s => off + s) ++ [h1] ∧
                      b ∈ bp1.map (fun s => off + s) ++ [h1]) =
                    decide (a - off ∈ bp1 ∧ b - off ∈ bp1) :=
                  decide_eq_decide.mpr h_iff
                simp only [List.zipWith_cons_cons, List.filter_cons]
                rw [h_dec_eq]
                cases h_case : decide (a - off ∈ bp1 ∧ b - off ∈ bp1)
                · simp only [Bool.false_eq_true, ↓reduceIte, h_rec]
                · simp only [↓reduceIte, List.length_cons, h_rec]
          rw [h_eq_p hhat_len.symm hhat_lt]
          exact hc4_p (a - off) (b - off) (by omega)

-- `(dblBlocks (expandS4Copies ...)).flatten` 的全部符号范围与三情况无 6-交替引理
private theorem dblBlocks_flatten_mem {B_list : List (List ℕ)} {x : ℕ}
    (hx : x ∈ (dblBlocks B_list).flatten) : ∃ B ∈ B_list, x ∈ B := by
  obtain ⟨D, hD_in, hxD⟩ := List.mem_flatten.mp hx
  obtain ⟨B, hB_in, rfl⟩ := List.mem_map.mp hD_in
  rcases List.mem_append.mp hxD with h1 | h2
  · exact ⟨B, hB_in, h1⟩
  · exact ⟨B, hB_in, List.mem_reverse.mp h2⟩

private theorem expandS4Copies_dbl_filter_global {n_p n_s : ℕ} {blks_p : List (List ℕ)} :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      ((dblBlocks (expandS4Copies n_p blks_p off hats)).flatten).filter (fun z => decide (z < n_s)) =
      (hats.flatten).flatMap (fun h => [h, h]) := by
  intro off hats
  induction hats generalizing off with
  | nil => intro _ _; rfl
  | cons hat hats ih =>
    intro hns_le hhats
    obtain ⟨hhat_len, _, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    simp only [expandS4Copies, dblBlocks, List.map_append, List.flatten_append,
      List.filter_append, List.flatten_cons, List.flatMap_append]
    have h_hd := zipCopy_dbl_filter_global hns_le hhat_len.symm hhat_lt
    have h_tl := ih (off + n_p) (by omega) (fun h hh => hhats h (List.mem_cons_of_mem _ hh))
    dsimp only [dblBlocks] at h_hd h_tl
    rw [h_hd, h_tl]

private theorem expandS4Copies_dbl_mixed_runs {d n_p n_s : ℕ} {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (a b : ℕ) (hb : b < n_s) :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off → off ≤ a →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      ∃ P M Q : List ℕ,
        ((dblBlocks (expandS4Copies n_p blks_p off hats)).flatten).filter
          (fun z => decide (z = a ∨ z = b)) = P ++ M ++ Q ∧
        (∀ z ∈ P, z = b) ∧ AtMostMonoRuns 3 M ∧ (∀ z ∈ Q, z = b) := by
  intro off hats
  induction hats generalizing off with
  | nil =>
    intro _ _ _
    refine ⟨[], [], [], rfl, by simp, ?_, by simp⟩
    exact atMostMonoRuns_append (atMostMonoRuns_single a (R := []) (by simp))
      (atMostMonoRuns_append (atMostMonoRuns_single b (R := []) (by simp))
        (atMostMonoRuns_single a (R := []) (by simp)))
  | cons hat hats ih =>
    intro hns_le ha_lo hhats
    obtain ⟨hhat_len, hhat_nd, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    have hhats_tl : ∀ h ∈ hats, h.length = blks_p.length ∧ h.Nodup ∧ (∀ z ∈ h, z < n_s) :=
      fun h hh => hhats h (List.mem_cons_of_mem _ hh)
    let C_hd := List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat
    let C_tl := expandS4Copies n_p blks_p (off + n_p) hats
    have h_split :
        ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
          (fun z => decide (z = a ∨ z = b)) =
        ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b)) ++
        ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b)) := by
      simp [expandS4Copies, dblBlocks, C_hd, C_tl]
    by_cases ha_cur : a < off + n_p
    · obtain ⟨A1, B_mid, A2, hM_eq, hA1, hB, hA2⟩ :=
        zipCopy_dbl_filter_mixed hns_le a b ha_lo hb hhat_len.symm hhat_nd hhat_lt
      have hM_runs : AtMostMonoRuns 3 (A1 ++ B_mid ++ A2) := by
        rw [List.append_assoc]
        exact atMostMonoRuns_append (atMostMonoRuns_single a hA1)
          (atMostMonoRuns_append (atMostMonoRuns_single b hB) (atMostMonoRuns_single a hA2))
      obtain ⟨_, htl_mem⟩ := expandS4Copies_blocks_spec hbp (off + n_p) hats (by omega) hhats_tl
      let Q := ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b))
      have hQ_b : ∀ z ∈ Q, z = b := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · rw [hza] at hz_in
          obtain ⟨B, hB_in, haB⟩ := dblBlocks_flatten_mem hz_in
          rcases (htl_mem B hB_in).2.2 a haB with h1 | ⟨h2, _⟩ <;> omega
        · exact hzb
      refine ⟨[], A1 ++ B_mid ++ A2, Q, ?_, by intro z hz; simp at hz, hM_runs, hQ_b⟩
      rw [h_split]
      dsimp only [C_hd, Q] at hM_eq ⊢
      rw [hM_eq, List.nil_append]
    · obtain ⟨_, hc_mem⟩ := zipCopy_blocks_spec hns_le hhat_len.symm hbp hhat_lt
      let P0 := ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b))
      have hP0_b : ∀ z ∈ P0, z = b := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · rw [hza] at hz_in
          obtain ⟨B, hB_in, haB⟩ := dblBlocks_flatten_mem hz_in
          rcases (hc_mem B hB_in).2.2 a haB with h1 | ⟨_, h3⟩ <;> omega
        · exact hzb
      obtain ⟨P1, M, Q, ih_eq, hP1_b, hM_runs, hQ_b⟩ :=
        ih (off + n_p) (by omega) (by omega) hhats_tl
      refine ⟨P0 ++ P1, M, Q, ?_, ?_, hM_runs, hQ_b⟩
      · rw [h_split]
        dsimp [P0, C_tl] at ih_eq ⊢
        rw [ih_eq]; simp [List.append_assoc]
      · intro z hz
        rcases List.mem_append.mp hz with h1 | h2
        · exact hP0_b z h1
        · exact hP1_b z h2

private theorem expandS4Copies_dbl_local_no6 {d n_p n_s : ℕ} {blks_p : List (List ℕ)}
    (hbp : ∀ bp ∈ blks_p, bp.length = d + 1 ∧ bp.Nodup ∧ (∀ s ∈ bp, s < n_p))
    (hdbl_p : ∀ a b : ℕ, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 6) (dblBlocks blks_p).flatten) :
    ∀ (off : ℕ) (hats : List (List ℕ)),
      n_s ≤ off →
      (∀ hat ∈ hats, hat.length = blks_p.length ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s)) →
      ∀ a b : ℕ, a ≠ b → off ≤ a → off ≤ b →
        ¬ IsScatteredSubseq (altTwoList a b 6)
            (dblBlocks (expandS4Copies n_p blks_p off hats)).flatten := by
  intro off hats
  induction hats generalizing off with
  | nil =>
    intro _ _ a b _ _ _ hsub
    simp [expandS4Copies, dblBlocks, altTwoList, IsScatteredSubseq] at hsub
  | cons hat hats ih =>
    intro hns_le hhats a b hab ha_lo hb_lo hsub
    obtain ⟨hhat_len, _, hhat_lt⟩ := hhats hat (List.mem_cons_self ..)
    have hhats_tl : ∀ h ∈ hats, h.length = blks_p.length ∧ h.Nodup ∧ (∀ z ∈ h, z < n_s) :=
      fun h hh => hhats h (List.mem_cons_of_mem _ hh)
    let C_hd := List.zipWith (fun bp h => bp.map (fun s => off + s) ++ [h]) blks_p hat
    let C_tl := expandS4Copies n_p blks_p (off + n_p) hats
    obtain ⟨_, hc_mem⟩ := zipCopy_blocks_spec hns_le hhat_len.symm hbp hhat_lt
    obtain ⟨_, htl_mem⟩ := expandS4Copies_blocks_spec hbp (off + n_p) hats (by omega) hhats_tl
    by_cases ha_cur : a < off + n_p <;> by_cases hb_cur : b < off + n_p
    · -- a, b 均在首拷贝 [off, off + n_p)：过滤到 [off, off + n_p) 时尾拷贝为空！
      have h_filt := isScatteredSubseq_filter (fun z => decide (off ≤ z ∧ z < off + n_p))
        (by
          intro x hx
          have h_mem_ab : ∀ z ∈ altTwoList a b 6, z = a ∨ z = b := by
            intro z hz; simp [altTwoList] at hz; tauto
          rcases h_mem_ab x hx with rfl | rfl <;> simp [ha_lo, ha_cur, hb_lo, hb_cur])
        hsub
      have h_tl_nil :
          ((dblBlocks C_tl).flatten).filter (fun z => decide (off ≤ z ∧ z < off + n_p)) = [] := by
        rw [List.filter_eq_nil_iff]
        intro z hz; simp only [decide_eq_true_eq]; rintro ⟨_, hz_hi⟩
        obtain ⟨B, hB_in, hzB⟩ := dblBlocks_flatten_mem hz
        rcases (htl_mem B hB_in).2.2 z hzB with h1 | ⟨h2, _⟩ <;> omega
      have h_eq_filt :
          ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
            (fun z => decide (off ≤ z ∧ z < off + n_p)) =
          ((dblBlocks blks_p).flatten).map (fun s => off + s) := by
        simp only [expandS4Copies, dblBlocks, List.map_append, List.flatten_append, List.filter_append]
        change ((dblBlocks C_hd).flatten).filter _ ++ ((dblBlocks C_tl).flatten).filter _ = _
        rw [h_tl_nil, List.append_nil]
        exact zipCopy_dbl_filter_local hns_le hhat_len.symm
          (fun bp hbp_in => (hbp bp hbp_in).2.2) hhat_lt
      rw [h_eq_filt] at h_filt
      have h_mapped := isScatteredSubseq_of_map_add off h_filt
      rw [altTwoList_map_sub off a b 6] at h_mapped
      exact hdbl_p (a - off) (b - off) (by omega) h_mapped
    · -- a 在首拷贝，b ≥ off + n_p 在尾拷贝：过滤到 {a, b} 为 a* ++ b*（至多 2 段单色 < 6）！
      have h_filt := isScatteredSubseq_filter (fun z => decide (z = a ∨ z = b))
        (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
      let R1 := ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b))
      let R2 := ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b))
      have hR1 : ∀ z ∈ R1, z = a := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · exact hza
        · rw [hzb] at hz_in
          obtain ⟨B, hB_in, hbB⟩ := dblBlocks_flatten_mem hz_in
          rcases (hc_mem B hB_in).2.2 b hbB with h1 | ⟨_, h3⟩ <;> omega
      have hR2 : ∀ z ∈ R2, z = b := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · rw [hza] at hz_in
          obtain ⟨B, hB_in, haB⟩ := dblBlocks_flatten_mem hz_in
          rcases (htl_mem B hB_in).2.2 a haB with h1 | ⟨h2, _⟩ <;> omega
        · exact hzb
      have h_runs : AtMostMonoRuns 2 (R1 ++ R2) :=
        atMostMonoRuns_append (atMostMonoRuns_single a hR1) (atMostMonoRuns_single b hR2)
      have h_eq : ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
          (fun z => decide (z = a ∨ z = b)) = R1 ++ R2 := by
        simp [expandS4Copies, dblBlocks, R1, R2, C_hd, C_tl]
      rw [h_eq] at h_filt
      have h_len := atMostMonoRuns_subseq_len_le h_runs (altTwoList_noAdjDup hab 6) h_filt
      have h6 : (altTwoList a b 6).length = 6 := rfl
      omega
    · have h_filt := isScatteredSubseq_filter (fun z => decide (z = a ∨ z = b))
        (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
      let R1 := ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b))
      let R2 := ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b))
      have hR1 : ∀ z ∈ R1, z = b := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · rw [hza] at hz_in
          obtain ⟨B, hB_in, haB⟩ := dblBlocks_flatten_mem hz_in
          rcases (hc_mem B hB_in).2.2 a haB with h1 | ⟨_, h3⟩ <;> omega
        · exact hzb
      have hR2 : ∀ z ∈ R2, z = a := by
        intro z hz
        obtain ⟨hz_in, hz_ab⟩ := List.mem_filter.mp hz
        simp only [decide_eq_true_eq] at hz_ab
        rcases hz_ab with hza | hzb
        · exact hza
        · rw [hzb] at hz_in
          obtain ⟨B, hB_in, hbB⟩ := dblBlocks_flatten_mem hz_in
          rcases (htl_mem B hB_in).2.2 b hbB with h1 | ⟨h2, _⟩ <;> omega
      have h_runs : AtMostMonoRuns 2 (R1 ++ R2) :=
        atMostMonoRuns_append (atMostMonoRuns_single b hR1) (atMostMonoRuns_single a hR2)
      have h_eq : ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
          (fun z => decide (z = a ∨ z = b)) = R1 ++ R2 := by
        simp [expandS4Copies, dblBlocks, R1, R2, C_hd, C_tl]
      rw [h_eq] at h_filt
      have h_len := atMostMonoRuns_subseq_len_le h_runs (altTwoList_noAdjDup hab 6) h_filt
      have h6 : (altTwoList a b 6).length = 6 := rfl
      omega
    · have h_hd_nil :
          ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b)) = [] := by
        rw [List.filter_eq_nil_iff]
        intro z hz hdec
        rcases of_decide_eq_true hdec with hza | hzb
        · rw [hza] at hz
          obtain ⟨B, hB_in, haB⟩ := dblBlocks_flatten_mem hz
          rcases (hc_mem B hB_in).2.2 a haB with h1 | ⟨_, h3⟩ <;> omega
        · rw [hzb] at hz
          obtain ⟨B, hB_in, hbB⟩ := dblBlocks_flatten_mem hz
          rcases (hc_mem B hB_in).2.2 b hbB with h1 | ⟨_, h3⟩ <;> omega
      have h_filt := isScatteredSubseq_filter (fun z => decide (z = a ∨ z = b))
        (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
      have h_eq : ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
          (fun z => decide (z = a ∨ z = b)) =
          ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b)) := by
        have h_app : ((dblBlocks (expandS4Copies n_p blks_p off (hat :: hats))).flatten).filter
            (fun z => decide (z = a ∨ z = b)) =
            ((dblBlocks C_hd).flatten).filter (fun z => decide (z = a ∨ z = b)) ++
            ((dblBlocks C_tl).flatten).filter (fun z => decide (z = a ∨ z = b)) := by
          simp [expandS4Copies, dblBlocks, C_hd, C_tl]
        rw [h_app, h_hd_nil, List.nil_append]
      rw [h_eq] at h_filt
      have h_sub_tl : IsScatteredSubseq (altTwoList a b 6) (dblBlocks C_tl).flatten := by
        have h_f_sub : ∀ (L : List ℕ) (p : ℕ → Bool), IsScatteredSubseq (L.filter p) L := by
          intro L p
          induction L with
          | nil => exact isScatteredSubseq_nil _
          | cons y ys ihl =>
            by_cases hpy : p y = true
            · rw [List.filter_cons_of_pos hpy]; simp only [IsScatteredSubseq]; exact Or.inl ⟨trivial, ihl⟩
            · rw [List.filter_cons_of_neg hpy]
              cases h_ys : ys.filter p with
              | nil => exact isScatteredSubseq_nil _
              | cons _ _ =>
                rw [h_ys] at ihl
                simp only [IsScatteredSubseq]; exact Or.inr ihl
        exact isScatteredSubseq_trans' h_filt (h_f_sub _ _)
      exact ih (off + n_p) (by omega) hhats_tl a b hab (by omega) (by omega) h_sub_tl

/-- Nivasch `S⁴_k(d + 1)` 满足完整不变量规约的主归纳证明。 -/
private theorem nivaschS4_spec : ∀ (k d : ℕ), NivaschS4Spec k d (nivaschS4 k d).1 (nivaschS4 k d).2
  | 0, d => by
    dsimp only [nivaschS4, NivaschS4Spec]
    refine ⟨⟨by omega, by simp⟩, ?_, ?_, ?_, ?_⟩
    · intro B hB
      rw [List.mem_singleton.mp hB]
      exact ⟨List.length_range, List.nodup_range, fun x hx => List.mem_range.mp hx⟩
    · intro x hx
      have hmem : x ∈ List.range (d + 1) := List.mem_range.mpr hx
      simp [hmem]
    · intro a b _
      have : ([List.range (d + 1)].filter (fun B => decide (a ∈ B ∧ b ∈ B))).length ≤
          [List.range (d + 1)].length := List.length_filter_le _ _
      simpa using this
    · intro a b hab hsub
      have h_filt := isScatteredSubseq_filter (fun z => decide (z = a ∨ z = b))
        (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
      have h_dbl_eq : (dblBlocks [List.range (d + 1)]).flatten =
          List.range (d + 1) ++ (List.range (d + 1)).reverse := by
        simp [dblBlocks]
      rw [h_dbl_eq, List.filter_append] at h_filt
      have hr1 := nodup_two_symbol_runs a b (List.nodup_range (n := d + 1))
      have hr2 := nodup_two_symbol_runs a b (List.nodup_reverse.mpr (List.nodup_range (n := d + 1)))
      have h_runs4 := atMostMonoRuns_append hr1 hr2
      have h_le4 := atMostMonoRuns_subseq_len_le h_runs4 (altTwoList_noAdjDup hab 6) h_filt
      have h6 : (altTwoList a b 6).length = 6 := rfl
      omega
  | k + 1, 0 => by
    dsimp only [nivaschS4, nivaschS4Step, NivaschS4Spec]
    have hpow_pos : 0 < 2 ^ (k + 1) := Nat.pos_of_ne_zero (by positivity)
    refine ⟨⟨by decide, by simp [hpow_pos]⟩, ?_, ?_, ?_, ?_⟩
    · intro B hB
      rw [List.eq_of_mem_replicate hB]
      exact ⟨rfl, List.nodup_singleton 0, fun x hx => by rw [List.mem_singleton.mp hx]; decide⟩
    · intro x hx
      have hx0 : x = 0 := by omega
      subst hx0
      have h_all : (List.replicate (2 ^ (k + 1)) [0]).filter (fun B => decide (0 ∈ B)) =
          List.replicate (2 ^ (k + 1)) [0] := by
        rw [List.filter_eq_self]
        intro B hB; rw [List.eq_of_mem_replicate hB]; simp
      rw [h_all, List.length_replicate]
    · intro a b hab
      have h_nil : (List.replicate (2 ^ (k + 1)) [0]).filter (fun B => decide (a ∈ B ∧ b ∈ B)) = [] := by
        rw [List.filter_eq_nil_iff]
        intro B hB; rw [List.eq_of_mem_replicate hB]; simp; omega
      rw [h_nil]; decide
    · intro a b hab hsub
      have h_all0 : ∀ z ∈ (dblBlocks (List.replicate (2 ^ (k + 1)) [0])).flatten, z = 0 := by
        intro z hz
        obtain ⟨B, hB, hzB⟩ := dblBlocks_flatten_mem hz
        rw [List.eq_of_mem_replicate hB] at hzB
        exact List.mem_singleton.mp hzB
      have ha0 : a = 0 := h_all0 a (isScatteredSubseq_mem hsub a (by simp [altTwoList]))
      have hb0 : b = 0 := h_all0 b (isScatteredSubseq_mem hsub b (by simp [altTwoList]))
      exact hab (ha0.trans hb0.symm)
  | k + 1, d + 1 => by
    have ih_p := nivaschS4_spec (k + 1) d
    let sp := nivaschS4 (k + 1) d
    let n_p := sp.1
    let blks_p := sp.2
    let f := blks_p.length
    obtain ⟨⟨hnp_pos, hf_pos⟩, hbp_spec, hdeg_p, hc4_p, hdbl_p⟩ := ih_p
    have hf_pos' : 0 < f := hf_pos
    have ih_s := nivaschS4_spec k (f - 1)
    let ss := nivaschS4 k (f - 1)
    let n_s := ss.1
    let shat := ss.2.flatMap (fun B => [B, B.reverse])
    obtain ⟨⟨hns_pos, hss_pos⟩, hss_spec, hdeg_s, _, hdbl_s⟩ := ih_s
    have hns_pos' : 0 < n_s := hns_pos
    have hss_pos' : 0 < ss.2.length := hss_pos
    have hf_eq : (f - 1) + 1 = f := by omega
    have hshat_spec : ∀ hat ∈ shat, hat.length = f ∧ hat.Nodup ∧ (∀ h ∈ hat, h < n_s) := by
      intro hat hhat
      obtain ⟨B, hB_in, hhat_B⟩ := List.mem_flatMap.mp hhat
      obtain ⟨hB_len, hB_nd, hB_lt⟩ := hss_spec B hB_in
      rw [hf_eq] at hB_len
      simp only [List.mem_cons, List.not_mem_nil, or_false] at hhat_B
      rcases hhat_B with rfl | rfl
      · exact ⟨hB_len, hB_nd, hB_lt⟩
      · exact ⟨by simp [hB_len], List.nodup_reverse.mpr hB_nd,
          fun h hh => hB_lt h (List.mem_reverse.mp hh)⟩
    have hshat_len : shat.length = 2 * ss.2.length := by
      dsimp [shat]
      induction ss.2 with
      | nil => simp
      | cons B Bs ihb => simp [List.flatMap_cons, ihb]; omega
    have hshat_deg : ∀ x < n_s, (shat.filter (fun hat => decide (x ∈ hat))).length = 2 ^ (k + 1) := by
      intro x hx
      have h_double : ∀ L : List (List ℕ),
          ((L.flatMap (fun B => [B, B.reverse])).filter (fun hat => decide (x ∈ hat))).length =
          2 * (L.filter (fun B => decide (x ∈ B))).length := by
        intro L
        induction L with
        | nil => simp
        | cons B Bs ihl =>
          rw [List.flatMap_cons, List.filter_append, List.length_append, ihl, List.filter_cons]
          by_cases hxin : x ∈ B
          · simp [hxin]; omega
          · simp [hxin]
      dsimp [shat]
      rw [h_double, hdeg_s x hx, pow_succ]
      ring
    have hshat_flat : shat.flatten = (dblBlocks ss.2).flatten := by
      dsimp [shat, dblBlocks]
      induction ss.2 with
      | nil => rfl
      | cons B Bs ihl => simp [List.flatMap_cons, ihl, List.append_assoc]
    change NivaschS4Spec (k + 1) (d + 1)
      (n_s + shat.length * n_p) (expandS4Copies n_p blks_p n_s shat)
    obtain ⟨hout_len, hout_mem⟩ :=
      expandS4Copies_blocks_spec hbp_spec n_s shat le_rfl hshat_spec
    obtain ⟨hout_deg_g, hout_deg_l⟩ :=
      expandS4Copies_deg hbp_spec hdeg_p n_s shat le_rfl hshat_spec
    refine ⟨⟨by omega, ?_⟩, ?_, ?_, ?_, ?_⟩
    · rw [hout_len, hshat_len]
      exact Nat.mul_pos (by omega) hf_pos
    · intro B hB
      obtain ⟨hl, hnd, hrg⟩ := hout_mem B hB
      exact ⟨hl, hnd, fun x hx => by rcases hrg x hx with h1 | ⟨_, h3⟩ <;> omega⟩
    · intro x hx
      by_cases hxs : x < n_s
      · rw [hout_deg_g x hxs, hshat_deg x hxs]
      · exact hout_deg_l x (by omega) hx
    · exact expandS4Copies_c4 hbp_spec hc4_p n_s shat le_rfl hshat_spec
    · intro a b hab hsub
      by_cases ha_s : a < n_s <;> by_cases hb_s : b < n_s
      · -- 情况 1：a, b 均为全局符号 (< n_s)
        have h_filt := isScatteredSubseq_filter (fun z => decide (z < n_s))
          (by
            intro x hx
            have h_ab : x = a ∨ x = b := by simp [altTwoList] at hx; tauto
            rcases h_ab with rfl | rfl <;> simp [ha_s, hb_s])
          hsub
        rw [expandS4Copies_dbl_filter_global n_s shat le_rfl hshat_spec, hshat_flat] at h_filt
        exact hdbl_s a b hab (isScatteredSubseq_of_dupEach (altTwoList_noAdjDup hab 6) h_filt)
      · -- 情况 2：a < n_s（全局），n_s ≤ b（局部）：至多 5 段单色 < 6！
        have h_filt := isScatteredSubseq_filter (fun z => decide (z = b ∨ z = a))
          (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
        obtain ⟨P, M, Q, h_eq, hP, hM, hQ⟩ :=
          expandS4Copies_dbl_mixed_runs hbp_spec b a ha_s n_s shat le_rfl (by omega) hshat_spec
        rw [h_eq] at h_filt
        have h_runs5 : AtMostMonoRuns 5 (P ++ M ++ Q) := by
          rw [List.append_assoc]
          exact atMostMonoRuns_append (atMostMonoRuns_single a hP)
            (atMostMonoRuns_append hM (atMostMonoRuns_single a hQ))
        have h_le5 := atMostMonoRuns_subseq_len_le h_runs5 (altTwoList_noAdjDup hab 6) h_filt
        have h6 : (altTwoList a b 6).length = 6 := rfl
        omega
      · -- 情况 3：n_s ≤ a（局部），b < n_s（全局）：至多 5 段单色 < 6！
        have h_filt := isScatteredSubseq_filter (fun z => decide (z = a ∨ z = b))
          (by intro x hx; simp [altTwoList] at hx ⊢; tauto) hsub
        obtain ⟨P, M, Q, h_eq, hP, hM, hQ⟩ :=
          expandS4Copies_dbl_mixed_runs hbp_spec a b hb_s n_s shat le_rfl (by omega) hshat_spec
        rw [h_eq] at h_filt
        have h_runs5 : AtMostMonoRuns 5 (P ++ M ++ Q) := by
          rw [List.append_assoc]
          exact atMostMonoRuns_append (atMostMonoRuns_single b hP)
            (atMostMonoRuns_append hM (atMostMonoRuns_single b hQ))
        have h_le5 := atMostMonoRuns_subseq_len_le h_runs5 (altTwoList_noAdjDup hab 6) h_filt
        have h6 : (altTwoList a b 6).length = 6 := rfl
        omega
      · -- 情况 4：a, b 均为局部符号 (≥ n_s)
        exact expandS4Copies_dbl_local_no6 hbp_spec hdbl_p n_s shat le_rfl hshat_spec
          a b hab (by omega) (by omega) hsub

/-- **定理 22（Nivasch `S⁴_k(2^k)` 正则 `C₄`-free 且 `(AB)³`-free 布尔方阵定理 —— 彻底证伪偏斜线性 Zarankiewicz 与一切 Pyrga–Ray 稠密对偶支撑路线）**：
    对任意层级 `k : ℕ`，均存在规模 `N ≥ 1` 的精确 `N × N` 方阵关联关系 `inc : Fin N → Fin N → Prop`，同时满足：
    1. **精确 `2^k`-正则稠密度**：总关联数恒等于 `2 ^ k * N`（随 `k` 增长平均度数无上界！）；
    2. **严格 `C₄`-free（`K_{2, 2}`-free，`t = 2`！）**：任意两不同列共享至多 `1` 行；
    3. **严格 `(AB)³`-free**：任意两列之间不存在长度为 `6` 的诱导交替行序列（故由 Ackerman–Keszegh–Pálvölgyi 引理可由 `4`-相交连续下图像 / 拓扑共中心椭圆实现）；
    4. **彻底证伪任意参数的线性 Pyrga–Ray `(α, τ)`-稠密对偶支撑图**：对任意 `α > 0`、任意补偿常数 `τ` 与任意线性斜率 `β`，
       只要 `(τ + β) / α < 2 ^ k`，则任何 `(α, τ)`-稠密对偶支撑无自环边集 `E_S` 必满足 `|E_S| > β * N`！ -/
theorem nivasch_s4_c4_free_abababa_free_no_linear_dual_support (k : ℕ) :
    ∃ (N : ℕ) (inc : Fin N → Fin N → Prop),
      1 ≤ N ∧
      ((∑ c : Fin N, ((Finset.univ : Finset (Fin N)).filter (inc c)).card) = 2 ^ k * N) ∧
      IsKt2FreeOn inc Finset.univ 2 Finset.univ ∧
      (∀ a b : Fin N,
        ¬ ∃ z : Fin 6 → Fin N, StrictMono z ∧
          ∀ q : Fin 6,
            if q.1 % 2 = 0 then (inc a (z q) ∧ ¬ inc b (z q))
            else (inc b (z q) ∧ ¬ inc a (z q))) ∧
      (∀ (E_S : Finset (Fin N × Fin N)) (α τ β : ℝ), 0 < α →
        (τ + β) / α < (2 ^ k : ℝ) →
        (∀ e ∈ E_S, e.1 ≠ e.2) →
        (∀ r : Fin N,
          α * (((Finset.univ : Finset (Fin N)).filter (fun c => inc c r)).card : ℝ) - τ ≤
            ((E_S.filter (fun e => inc e.1 r ∧ inc e.2 r)).card : ℝ)) →
        β * (N : ℝ) < (E_S.card : ℝ)) := by
  have h2k_pos : 1 ≤ 2 ^ k := Nat.one_le_pow k 2 (by decide)
  let res := nivaschS4 k (2 ^ k - 1)
  let N := res.1
  let blks := res.2
  obtain ⟨⟨hN_pos, hR_pos⟩, hblk_spec, hdeg_spec, hc4_spec, hdbl_no6⟩ := nivaschS4_spec k (2 ^ k - 1)
  have hN_pos' : 0 < N := hN_pos
  have hd_eq : (2 ^ k - 1) + 1 = 2 ^ k := by omega
  -- 先在原始行空间 Fin blks.length 上双计数证明 blks.length = N（精确方阵！）
  let B_fn (r : Fin blks.length) : List ℕ := blks[r.1]'r.2
  have hB_mem : ∀ r : Fin blks.length, B_fn r ∈ blks := fun r => List.getElem_mem r.2
  have h_row_sum :
      (∑ r : Fin blks.length,
        ((Finset.univ : Finset (Fin N)).filter (fun c => c.1 ∈ B_fn r)).card) =
      blks.length * 2 ^ k := by
    have h_each_row : ∀ r : Fin blks.length,
        ((Finset.univ : Finset (Fin N)).filter (fun c => c.1 ∈ B_fn r)).card = 2 ^ k := by
      intro r
      obtain ⟨hlen, hnd, hlt⟩ := hblk_spec (B_fn r) (hB_mem r)
      rw [hd_eq] at hlen
      have h_img : ((Finset.univ : Finset (Fin N)).filter (fun c => c.1 ∈ B_fn r)).image Fin.val =
          (B_fn r).toFinset := by
        ext x
        simp only [Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, List.mem_toFinset]
        exact ⟨fun ⟨c, hc, hval⟩ => hval ▸ hc, fun hx => ⟨⟨x, hlt x hx⟩, hx, rfl⟩⟩
      have h_card := congrArg Finset.card h_img
      rw [Finset.card_image_of_injOn (fun a _ b _ h => Fin.ext h),
        List.toFinset_card_of_nodup hnd, hlen] at h_card
      exact h_card
    simp_rw [h_each_row]
    simp
  have h_col_sum :
      (∑ c : Fin N,
        ((Finset.univ : Finset (Fin blks.length)).filter (fun r => c.1 ∈ B_fn r)).card) =
      N * 2 ^ k := by
    have h_filter_len : ∀ (P : List ℕ → Bool),
        ((Finset.univ : Finset (Fin blks.length)).filter (fun r => P (B_fn r) = true)).card =
        (blks.filter P).length := by
      intro P
      have h_map_eq : blks = (List.finRange blks.length).map B_fn := by
        apply List.ext_getElem (by simp)
        intro i hi1 hi2; simp [B_fn]
      conv_rhs => rw [h_map_eq, List.filter_map, List.length_map]
      have h_tf : ((List.finRange blks.length).filter (P ∘ B_fn)).toFinset =
          (Finset.univ : Finset (Fin blks.length)).filter (fun r => P (B_fn r) = true) := by
        ext r; simp [Function.comp]
      rw [← List.toFinset_card_of_nodup ((List.nodup_finRange _).filter _), h_tf]
    have h_each_col : ∀ c : Fin N,
        ((Finset.univ : Finset (Fin blks.length)).filter (fun r => c.1 ∈ B_fn r)).card = 2 ^ k := by
      intro c
      have hf := h_filter_len (fun B => decide (c.1 ∈ B))
      simp only [decide_eq_true_eq] at hf
      rw [hf]
      exact hdeg_spec c.1 c.2
    simp_rw [h_each_col]
    simp
  have h_comm :
      (∑ c : Fin N,
        ((Finset.univ : Finset (Fin blks.length)).filter (fun r => c.1 ∈ B_fn r)).card) =
      (∑ r : Fin blks.length,
        ((Finset.univ : Finset (Fin N)).filter (fun c => c.1 ∈ B_fn r)).card) := by
    simp only [Finset.card_filter]
    exact Finset.sum_comm
  have h_len_eq_N : blks.length = N := by
    have h_eq_mul : N * 2 ^ k = blks.length * 2 ^ k := by omega
    exact Nat.eq_of_mul_eq_mul_right (by omega : 0 < 2 ^ k) h_eq_mul.symm
  -- 定义精确 N × N 方阵关联关系 inc，并先建立总关联数与 C_4-free 两条共用性质
  let inc (c r : Fin N) : Prop := c.1 ∈ blks[r.1]'(by rw [h_len_eq_N]; exact r.2)
  let castR (r : Fin N) : Fin blks.length := ⟨r.1, by rw [h_len_eq_N]; exact r.2⟩
  have h_castR_inj : Function.Injective castR := by
    intro a b h
    exact Fin.ext (by simpa [castR] using congrArg (fun z : Fin blks.length => z.1) h)
  have h_tot_inc :
      (∑ c : Fin N, ((Finset.univ : Finset (Fin N)).filter (inc c)).card) = 2 ^ k * N := by
    have h_reindex :
        (∑ c : Fin N, ((Finset.univ : Finset (Fin N)).filter (inc c)).card) =
        (∑ c : Fin N, ((Finset.univ : Finset (Fin blks.length)).filter (fun r => c.1 ∈ B_fn r)).card) := by
      congr 1; ext c
      have h_img : ((Finset.univ : Finset (Fin N)).filter (inc c)).image castR =
          (Finset.univ : Finset (Fin blks.length)).filter (fun r => c.1 ∈ B_fn r) := by
        ext r'
        simp only [Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, castR, inc, B_fn]
        exact ⟨fun ⟨r, hr, heq⟩ => by subst heq; exact hr,
          fun hr' => ⟨⟨r'.1, by rw [← h_len_eq_N]; exact r'.2⟩, hr', Fin.ext rfl⟩⟩
      rw [← h_img, Finset.card_image_of_injective _ h_castR_inj]
    rw [h_reindex, h_col_sum, Nat.mul_comm]
  have h_kt22 : IsKt2FreeOn inc Finset.univ 2 Finset.univ := by
    intro a _ b _ hab
    have hab_val : a.1 ≠ b.1 := fun h => hab (Fin.ext h)
    have h_img : ((Finset.univ : Finset (Fin N)).filter (fun r => inc a r ∧ inc b r)).image castR =
        (Finset.univ : Finset (Fin blks.length)).filter (fun r => a.1 ∈ B_fn r ∧ b.1 ∈ B_fn r) := by
      ext r'
      simp only [Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and, castR, inc, B_fn]
      exact ⟨fun ⟨r, hr, heq⟩ => by subst heq; exact hr,
        fun hr' => ⟨⟨r'.1, by rw [← h_len_eq_N]; exact r'.2⟩, hr', Fin.ext rfl⟩⟩
    have h_card_eq :
        ((Finset.univ : Finset (Fin N)).filter (fun r => inc a r ∧ inc b r)).card =
        (blks.filter (fun B => decide (a.1 ∈ B ∧ b.1 ∈ B))).length := by
      rw [← Finset.card_image_of_injective _ h_castR_inj, h_img]
      have h_map_eq : blks = (List.finRange blks.length).map B_fn := by
        apply List.ext_getElem (by simp)
        intro i hi1 hi2; simp [B_fn]
      conv_rhs => rw [h_map_eq, List.filter_map, List.length_map]
      have h_tf : ((List.finRange blks.length).filter
          ((fun B => decide (a.1 ∈ B ∧ b.1 ∈ B)) ∘ B_fn)).toFinset =
          (Finset.univ : Finset (Fin blks.length)).filter (fun r => a.1 ∈ B_fn r ∧ b.1 ∈ B_fn r) := by
        ext r; simp [Function.comp]
      rw [← List.toFinset_card_of_nodup ((List.nodup_finRange _).filter _), h_tf]
    have h_lt2 : ((Finset.univ : Finset (Fin N)).filter (fun r => inc a r ∧ inc b r)).card < 2 := by
      rw [h_card_eq]
      have h_le1 : (blks.filter (fun B => decide (a.1 ∈ B ∧ b.1 ∈ B))).length ≤ 1 :=
        hc4_spec a.1 b.1 hab_val
      omega
    convert h_lt2
  refine ⟨N, inc, by omega, ?_, h_kt22, ?_, ?_⟩
  · convert h_tot_inc
  · -- 3. 严格 (AB)^3-free（由 blks.flatten 无 altTwoList a.1 b.1 6 导出）
    intro a b ⟨z, hz_mono, hz_alt⟩
    have hz0 : inc a (z 0) ∧ ¬ inc b (z 0) := by simpa using hz_alt 0
    have hz1 : inc b (z 1) ∧ ¬ inc a (z 1) := by simpa using hz_alt 1
    have hz2 : inc a (z 2) ∧ ¬ inc b (z 2) := by simpa using hz_alt 2
    have hz3 : inc b (z 3) ∧ ¬ inc a (z 3) := by simpa using hz_alt 3
    have hz4 : inc a (z 4) ∧ ¬ inc b (z 4) := by simpa using hz_alt 4
    have hz5 : inc b (z 5) ∧ ¬ inc a (z 5) := by simpa using hz_alt 5
    have hab_val : a.1 ≠ b.1 := fun h => hz0.2 ((Fin.ext h) ▸ hz0.1)
    let z' (q : Fin 6) : Fin blks.length := ⟨(z q).1, by rw [h_len_eq_N]; exact (z q).2⟩
    have hz'_mono : StrictMono z' := fun q1 q2 hlt => by
      have := hz_mono hlt; rw [Fin.lt_def] at this ⊢; exact this
    have h_idx_sub : IsScatteredSubseq [z' 0, z' 1, z' 2, z' 3, z' 4, z' 5]
        (List.finRange blks.length) := by
      have hm := strictMono_list_subseq_finRange z' hz'_mono
      have hfr : (List.finRange 6).map z' = [z' 0, z' 1, z' 2, z' 3, z' 4, z' 5] := rfl
      rwa [hfr] at hm
    have h_flat_eq : (List.finRange blks.length).flatMap B_fn = blks.flatten := by
      have h_map_eq : blks = (List.finRange blks.length).map B_fn := by
        apply List.ext_getElem (by simp)
        intro i hi1 hi2; simp [B_fn]
      conv_rhs => rw [h_map_eq, ← List.flatMap_def]
    have h_blk_sub : IsScatteredSubseq
        (B_fn (z' 0) ++ (B_fn (z' 1) ++ (B_fn (z' 2) ++
          (B_fn (z' 3) ++ (B_fn (z' 4) ++ (B_fn (z' 5) ++ [])))))) blks.flatten := by
      rw [← h_flat_eq]
      exact isScatteredSubseq_flatMap_subseq B_fn h_idx_sub
    have h_pat : IsScatteredSubseq [a.1, b.1, a.1, b.1, a.1, b.1]
        (B_fn (z' 0) ++ (B_fn (z' 1) ++ (B_fn (z' 2) ++
          (B_fn (z' 3) ++ (B_fn (z' 4) ++ (B_fn (z' 5) ++ [])))))) := by
      have s0 := isScatteredSubseq_singleton a.1 hz0.1
      have s1 := isScatteredSubseq_singleton b.1 hz1.1
      have s2 := isScatteredSubseq_singleton a.1 hz2.1
      have s3 := isScatteredSubseq_singleton b.1 hz3.1
      have s4 := isScatteredSubseq_singleton a.1 hz4.1
      have s5 : IsScatteredSubseq ([b.1] ++ []) (B_fn (z' 5) ++ []) :=
        isScatteredSubseq_append (isScatteredSubseq_singleton b.1 hz5.1) (isScatteredSubseq_nil _)
      exact isScatteredSubseq_append s0
        (isScatteredSubseq_append s1
          (isScatteredSubseq_append s2
            (isScatteredSubseq_append s3
              (isScatteredSubseq_append s4 s5))))
    have h_alt6 : altTwoList a.1 b.1 6 = [a.1, b.1, a.1, b.1, a.1, b.1] := by simp [altTwoList]
    have h_in_flat := h_alt6 ▸ isScatteredSubseq_trans' h_pat h_blk_sub
    exact hdbl_no6 a.1 b.1 hab_val (isScatteredSubseq_trans' h_in_flat (flatten_subseq_dblBlocks blks))
  · -- 4. 接入定理 E（`pyrga_ray_dense_dual_support_kt2_bound`, t = 2）严格证伪 β-线性边数上界
    intro E_S α τ β hα h_thresh h_edges h_dense
    have h_pr := pyrga_ray_dense_dual_support_kt2_bound inc
      (Finset.univ : Finset (Fin N)) (Finset.univ : Finset (Fin N)) E_S
      2 (by decide) α τ hα h_kt22
      (fun e he => ⟨Finset.mem_univ _, Finset.mem_univ _, h_edges e he⟩)
      (fun r _ => by convert h_dense r)
    have h_lhs : (2 ^ k : ℝ) * (N : ℝ) ≤
        (∑ A ∈ (Finset.univ : Finset (Fin N)),
          (((@Finset.filter (Fin N) (inc A) (fun a => Classical.propDecidable (inc A a)) Finset.univ).card : ℝ))) := by
      have h_cast : (∑ A ∈ (Finset.univ : Finset (Fin N)),
          (((Finset.univ : Finset (Fin N)).filter (inc A)).card : ℝ)) =
          (2 ^ k : ℝ) * (N : ℝ) := by
        have hc : (∑ A ∈ (Finset.univ : Finset (Fin N)),
            (((Finset.univ : Finset (Fin N)).filter (inc A)).card : ℝ)) =
            ((2 ^ k * N : ℕ) : ℝ) := by
          exact_mod_cast h_tot_inc
        rw [hc]; push_cast; ring
      convert le_of_eq h_cast.symm
    rw [Finset.card_fin] at h_pr
    have h_pr' : (2 ^ k : ℝ) * (N : ℝ) ≤
        (τ / α) * (N : ℝ) + (((2 - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ) :=
      le_trans h_lhs h_pr
    have h_mul := mul_le_mul_of_nonneg_left h_pr' hα.le
    have h_rhs_simp : α * ((τ / α) * (N : ℝ) + (((2 - 1 : ℕ) : ℝ) / α) * (E_S.card : ℝ)) =
        τ * (N : ℝ) + (E_S.card : ℝ) := by
      have h21 : ((2 - 1 : ℕ) : ℝ) = 1 := by norm_num
      rw [h21]; field_simp [hα.ne']
    have h_tb_lt : τ + β < α * (2 ^ k : ℝ) := by
      have hd := (div_lt_iff₀ hα).mp h_thresh
      linarith only [hd, mul_comm (2 ^ k : ℝ) α]
    have hN_real_pos : (0 : ℝ) < (N : ℝ) := Nat.cast_pos.mpr hN_pos'
    have h_strict_N : (τ + β) * (N : ℝ) < (α * (2 ^ k : ℝ)) * (N : ℝ) :=
      mul_lt_mul_of_pos_right h_tb_lt hN_real_pos
    nlinarith only [h_mul, h_rhs_simp, h_strict_N]

/-! ### 7. 阶段 4：轴平行椭圆零交叉项弦斜率对消、单开象限三交点刚性与球极四维子空间韦达锁死定理 -/

/-- 四次首一多项式根和与三次对称和韦达引理（纯初等差商分解，无需引入多项式环库）：
    若四个两两互异实数 `x1, x2, x3, x4` 均满足 `x^4 - S * x^3 + c2 * x^2 + c1 * x + c0 = 0`，
    则必有 `x1 + x2 + x3 + x4 = S` 且
    `x1 * x2 * x3 + x1 * x2 * x4 + x1 * x3 * x4 + x2 * x3 * x4 = -c1`。 -/
private theorem monic_quartic_four_roots_vieta
    (S c2 c1 c0 x1 x2 x3 x4 : ℝ)
    (h12 : x1 ≠ x2) (h13 : x1 ≠ x3) (h14 : x1 ≠ x4)
    (h23 : x2 ≠ x3) (h24 : x2 ≠ x4) (h34 : x3 ≠ x4)
    (hr1 : x1 ^ 4 - S * x1 ^ 3 + c2 * x1 ^ 2 + c1 * x1 + c0 = 0)
    (hr2 : x2 ^ 4 - S * x2 ^ 3 + c2 * x2 ^ 2 + c1 * x2 + c0 = 0)
    (hr3 : x3 ^ 4 - S * x3 ^ 3 + c2 * x3 ^ 2 + c1 * x3 + c0 = 0)
    (hr4 : x4 ^ 4 - S * x4 ^ 3 + c2 * x4 ^ 2 + c1 * x4 + c0 = 0) :
    x1 + x2 + x3 + x4 = S ∧
    x1 * x2 * x3 + x1 * x2 * x4 + x1 * x3 * x4 + x2 * x3 * x4 = -c1 := by
  -- 第一步：对 x = x2, x3, x4 与 x1 做差并消去非零因子 (x - x1)
  have hd2 : x2 ^ 3 + (x1 - S) * x2 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x2 +
      (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1) = 0 := by
    have hsub : (x2 - x1) * (x2 ^ 3 + (x1 - S) * x2 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x2 +
        (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1)) = 0 := by
      linarith only [hr1, hr2]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h12.symm)
  have hd3 : x3 ^ 3 + (x1 - S) * x3 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x3 +
      (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1) = 0 := by
    have hsub : (x3 - x1) * (x3 ^ 3 + (x1 - S) * x3 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x3 +
        (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1)) = 0 := by
      linarith only [hr1, hr3]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h13.symm)
  have hd4 : x4 ^ 3 + (x1 - S) * x4 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x4 +
      (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1) = 0 := by
    have hsub : (x4 - x1) * (x4 ^ 3 + (x1 - S) * x4 ^ 2 + (x1 ^ 2 - S * x1 + c2) * x4 +
        (x1 ^ 3 - S * x1 ^ 2 + c2 * x1 + c1)) = 0 := by
      linarith only [hr1, hr4]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h14.symm)
  -- 第二步：对 x = x3, x4 与 x2 做差并消去非零因子 (x - x2)
  have hq3 : x3 ^ 2 + (x1 + x2 - S) * x3 +
      (x2 ^ 2 + (x1 - S) * x2 + (x1 ^ 2 - S * x1 + c2)) = 0 := by
    have hsub : (x3 - x2) * (x3 ^ 2 + (x1 + x2 - S) * x3 +
        (x2 ^ 2 + (x1 - S) * x2 + (x1 ^ 2 - S * x1 + c2))) = 0 := by
      linarith only [hd2, hd3]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h23.symm)
  have hq4 : x4 ^ 2 + (x1 + x2 - S) * x4 +
      (x2 ^ 2 + (x1 - S) * x2 + (x1 ^ 2 - S * x1 + c2)) = 0 := by
    have hsub : (x4 - x2) * (x4 ^ 2 + (x1 + x2 - S) * x4 +
        (x2 ^ 2 + (x1 - S) * x2 + (x1 ^ 2 - S * x1 + c2))) = 0 := by
      linarith only [hd2, hd4]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h24.symm)
  -- 第三步：对 x4 与 x3 做差并消去非零因子 (x4 - x3) 得 S = e1，再回代 hq3 与 hd2 得 c1 = -e3
  have hlin : x1 + x2 + x3 + x4 - S = 0 := by
    have hsub : (x4 - x3) * (x1 + x2 + x3 + x4 - S) = 0 := by
      linarith only [hq3, hq4]
    exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h34.symm)
  have hS : S = x1 + x2 + x3 + x4 := by linarith only [hlin]
  have hc2 : c2 = x1 * x2 + x1 * x3 + x1 * x4 + x2 * x3 + x2 * x4 + x3 * x4 := by
    rw [hS] at hq3; linarith only [hq3]
  have hc1 : x1 * x2 * x3 + x1 * x2 * x4 + x1 * x3 * x4 + x2 * x3 * x4 = -c1 := by
    rw [hS, hc2] at hd2; linarith only [hd2]
  exact ⟨hS.symm, hc1⟩

/-- 平面点落在给定半轴椭圆精确边界上的无分母二次恒等式：`b²(x - cx)² + a²(y - cy)² = a² b²`。 -/
private theorem ellipse_boundary_mul_eq (E : SemiAxisEllipse2 ℝ) (p : ℝ × ℝ)
    (hp : E.onBoundary p) :
    E.b ^ 2 * (p.1 - E.cx) ^ 2 + E.a ^ 2 * (p.2 - E.cy) ^ 2 = E.a ^ 2 * E.b ^ 2 := by
  have ha : 0 < E.a := E.a_pos
  have hb : 0 < E.b := E.b_pos
  unfold SemiAxisEllipse2.onBoundary at hp
  rw [div_pow, div_pow] at hp
  field_simp at hp
  linarith only [hp]

/-- **定理 24（两互异轴平行椭圆四交点的零交叉项弦斜率精确对消恒等式）**：
    设 `E1 ≠ E2` 为平面上任意两颗互异轴平行椭圆（无需任何胖度假设！），
    若它们的边界 `∂E1 ∩ ∂E2` 包含四个两两互异的交点 `q1, q2, q3, q4`，则对任意配对 `(q1, q2)` 与 `(q3, q4)`，
    两条割线弦向量必满足无分母精确斜率对消恒等式：
    `(q2.2 - q1.2) * (q4.1 - q3.1) + (q2.1 - q1.1) * (q4.2 - q3.2) = 0`！
    （几何意义：穿过该四点的退化二次曲线 `L_{12} · L_{34} = 0` 属于无 `xy` 交叉项的轴平行二次曲线束，
    故两条对边/对角割线的斜率必互为相反数 `slope(q1, q2) + slope(q3, q4) = 0`！） -/
theorem axis_ellipses_four_intersections_chord_slope_cancel
    (E1 E2 : SemiAxisEllipse2 ℝ) (hne : E1 ≠ E2)
    (q1 q2 q3 q4 : ℝ × ℝ)
    (h12 : q1 ≠ q2) (h13 : q1 ≠ q3) (h14 : q1 ≠ q4)
    (h23 : q2 ≠ q3) (h24 : q2 ≠ q4) (h34 : q3 ≠ q4)
    (hq1 : E1.onBoundary q1 ∧ E2.onBoundary q1)
    (hq2 : E1.onBoundary q2 ∧ E2.onBoundary q2)
    (hq3 : E1.onBoundary q3 ∧ E2.onBoundary q3)
    (hq4 : E1.onBoundary q4 ∧ E2.onBoundary q4) :
    (q2.2 - q1.2) * (q4.1 - q3.1) + (q2.1 - q1.1) * (q4.2 - q3.2) = 0 := by
  have e1_1 := ellipse_boundary_mul_eq E1 q1 hq1.1
  have e1_2 := ellipse_boundary_mul_eq E2 q1 hq1.2
  have e2_1 := ellipse_boundary_mul_eq E1 q2 hq2.1
  have e2_2 := ellipse_boundary_mul_eq E2 q2 hq2.2
  have e3_1 := ellipse_boundary_mul_eq E1 q3 hq3.1
  have e3_2 := ellipse_boundary_mul_eq E2 q3 hq3.2
  have e4_1 := ellipse_boundary_mul_eq E1 q4 hq4.1
  have e4_2 := ellipse_boundary_mul_eq E2 q4 hq4.2
  have ha1_pos := E1.a_pos; have hb1_pos := E1.b_pos
  have ha2_pos := E2.a_pos; have hb2_pos := E2.b_pos
  -- 设行列式 Δ = b1² a2² - b2² a1²
  let Δ : ℝ := E1.b ^ 2 * E2.a ^ 2 - E2.b ^ 2 * E1.a ^ 2
  by_cases hΔ : Δ = 0
  · -- 分支 1：Δ = 0（两椭圆纵横比完全相同），消去二次项后得同一条根轴直线，至多 2 个交点，不可能有 4 个互异交点！
    exfalso
    -- 对任一点 q，E2.a^2 * e_1 - E1.a^2 * e_2 消去 x^2 与 y^2：
    let Lx : ℝ := -2 * E1.b ^ 2 * E2.a ^ 2 * E1.cx + 2 * E2.b ^ 2 * E1.a ^ 2 * E2.cx
    let Ly : ℝ := -2 * E1.a ^ 2 * E2.a ^ 2 * E1.cy + 2 * E1.a ^ 2 * E2.a ^ 2 * E2.cy
    let L0 : ℝ := E2.a ^ 2 * (E1.b ^ 2 * E1.cx ^ 2 + E1.a ^ 2 * E1.cy ^ 2 - E1.a ^ 2 * E1.b ^ 2) -
                   E1.a ^ 2 * (E2.b ^ 2 * E2.cx ^ 2 + E2.a ^ 2 * E2.cy ^ 2 - E2.a ^ 2 * E2.b ^ 2)
    have hL (q : ℝ × ℝ)
        (h_1 : E1.b ^ 2 * (q.1 - E1.cx) ^ 2 + E1.a ^ 2 * (q.2 - E1.cy) ^ 2 = E1.a ^ 2 * E1.b ^ 2)
        (h_2 : E2.b ^ 2 * (q.1 - E2.cx) ^ 2 + E2.a ^ 2 * (q.2 - E2.cy) ^ 2 = E2.a ^ 2 * E2.b ^ 2) :
        Lx * q.1 + Ly * q.2 + L0 = 0 := by
      have hcomb : Δ * q.1 ^ 2 + Lx * q.1 + Ly * q.2 + L0 = 0 := by
        dsimp [Δ, Lx, Ly, L0]; linear_combination E2.a ^ 2 * h_1 - E1.a ^ 2 * h_2
      rw [hΔ, zero_mul, zero_add] at hcomb
      exact hcomb
    have hL1 := hL q1 e1_1 e1_2
    have hL2 := hL q2 e2_1 e2_2
    have hL3 := hL q3 e3_1 e3_2
    by_cases hLy : Ly = 0
    · -- Ly = 0 => E1.cy = E2.cy
      have hcy : E1.cy = E2.cy := by
        dsimp [Ly] at hLy
        have ha12 : E1.a ^ 2 * E2.a ^ 2 > 0 := by positivity
        nlinarith only [hLy, ha12]
      by_cases hLx : Lx = 0
      · -- Lx = 0 且 Δ = 0 => E1.cx = E2.cx，继而两椭圆同心且同比例，由公共点 q1 推出完全重合！
        have hcx : E1.cx = E2.cx := by
          dsimp [Lx] at hLx
          have hba : E1.b ^ 2 * E2.a ^ 2 = E2.b ^ 2 * E1.a ^ 2 := by dsimp [Δ] at hΔ; linarith only [hΔ]
          have hpos : E2.b ^ 2 * E1.a ^ 2 > 0 := by positivity
          have h_prod : (E2.b ^ 2 * E1.a ^ 2) * (E2.cx - E1.cx) = 0 := by
            linear_combination (1 / 2 : ℝ) * hLx + E1.cx * hba
          have h_sub := (mul_eq_zero.mp h_prod).resolve_left hpos.ne'
          linarith only [h_sub]
        have hba : E1.b ^ 2 * E2.a ^ 2 = E2.b ^ 2 * E1.a ^ 2 := by dsimp [Δ] at hΔ; linarith only [hΔ]
        -- 代入 q1：E2.a^2 * e1_1 与 E1.a^2 * e1_2
        have h_rad : E1.a ^ 2 * E2.a ^ 2 * (E1.b ^ 2 - E2.b ^ 2) = 0 := by
          rw [← hcx, ← hcy] at e1_2
          nlinarith only [e1_1, e1_2, hba]
        have hb_eq : E1.b = E2.b := by
          have hb2_eq : E1.b ^ 2 = E2.b ^ 2 := by
            have hpos : E1.a ^ 2 * E2.a ^ 2 > 0 := by positivity
            nlinarith only [h_rad, hpos]
          nlinarith only [hb2_eq, hb1_pos, hb2_pos]
        have ha_eq : E1.a = E2.a := by
          rw [hb_eq] at hba
          have hb2_pos : E2.b ^ 2 > 0 := by positivity
          have ha2_eq : E1.a ^ 2 = E2.a ^ 2 := by nlinarith only [hba, hb2_pos]
          nlinarith only [ha2_eq, ha1_pos, ha2_pos]
        apply hne
        cases E1; cases E2; simp only [SemiAxisEllipse2.mk.injEq] at *; exact ⟨hcx, hcy, ha_eq, hb_eq⟩
      · -- Lx ≠ 0 且 Ly = 0 => 所有交点横坐标唯一 x = -L0 / Lx，故 3 个点中必有两个纵坐标也相等！
        rw [hLy, zero_mul, add_zero] at hL1 hL2 hL3
        have hx12 : q1.1 = q2.1 := by
          have : Lx * (q1.1 - q2.1) = 0 := by linarith only [hL1, hL2]
          exact sub_eq_zero.mp ((mul_eq_zero.mp this).resolve_left hLx)
        have hx13 : q1.1 = q3.1 := by
          have : Lx * (q1.1 - q3.1) = 0 := by linarith only [hL1, hL3]
          exact sub_eq_zero.mp ((mul_eq_zero.mp this).resolve_left hLx)
        have hy_sq12 : (q1.2 - E1.cy) ^ 2 = (q2.2 - E1.cy) ^ 2 := by
          rw [hx12] at e1_1
          have hapos : E1.a ^ 2 > 0 := by positivity
          nlinarith only [e1_1, e2_1, hapos]
        have hy_sq13 : (q1.2 - E1.cy) ^ 2 = (q3.2 - E1.cy) ^ 2 := by
          rw [hx13] at e1_1
          have hapos : E1.a ^ 2 > 0 := by positivity
          nlinarith only [e1_1, e3_1, hapos]
        rcases sq_eq_sq_iff_eq_or_eq_neg.mp hy_sq12 with h12y | h12y
        · exact h12 (Prod.ext hx12 (by linarith only [h12y]))
        · rcases sq_eq_sq_iff_eq_or_eq_neg.mp hy_sq13 with h13y | h13y
          · exact h13 (Prod.ext hx13 (by linarith only [h13y]))
          · exact h23 (Prod.ext (hx12.symm.trans hx13) (by linarith only [h12y, h13y]))
    · -- Ly ≠ 0 => q.2 = (-Lx * q.1 - L0) / Ly，代入 E1 得关于 q.1 的首项严格正二次方程，至多 2 个根！
      let m_s : ℝ := -Lx / Ly
      let c_s : ℝ := -L0 / Ly
      have hy_of (q : ℝ × ℝ) (hLq : Lx * q.1 + Ly * q.2 + L0 = 0) : q.2 = m_s * q.1 + c_s := by
        dsimp [m_s, c_s]; field_simp [hLy]; linarith only [hLq]
      have hy1 := hy_of q1 hL1
      have hy2 := hy_of q2 hL2
      have hy3 := hy_of q3 hL3
      have hx_ne12 : q1.1 ≠ q2.1 := fun h => h12 (Prod.ext h (by rw [hy1, hy2, h]))
      have hx_ne13 : q1.1 ≠ q3.1 := fun h => h13 (Prod.ext h (by rw [hy1, hy3, h]))
      have hx_ne23 : q2.1 ≠ q3.1 := fun h => h23 (Prod.ext h (by rw [hy2, hy3, h]))
      let A_q : ℝ := E1.b ^ 2 + E1.a ^ 2 * m_s ^ 2
      have hAq_pos : A_q > 0 := by dsimp [A_q]; positivity
      let B_q : ℝ := -2 * E1.b ^ 2 * E1.cx + 2 * E1.a ^ 2 * m_s * (c_s - E1.cy)
      let C_q : ℝ := E1.b ^ 2 * E1.cx ^ 2 + E1.a ^ 2 * (c_s - E1.cy) ^ 2 - E1.a ^ 2 * E1.b ^ 2
      have hQ1 : A_q * q1.1 ^ 2 + B_q * q1.1 + C_q = 0 := by
        rw [hy1] at e1_1; dsimp [A_q, B_q, C_q]; linarith only [e1_1]
      have hQ2 : A_q * q2.1 ^ 2 + B_q * q2.1 + C_q = 0 := by
        rw [hy2] at e2_1; dsimp [A_q, B_q, C_q]; linarith only [e2_1]
      have hQ3 : A_q * q3.1 ^ 2 + B_q * q3.1 + C_q = 0 := by
        rw [hy3] at e3_1; dsimp [A_q, B_q, C_q]; linarith only [e3_1]
      have hd12 : A_q * (q1.1 + q2.1) + B_q = 0 := by
        have : (q1.1 - q2.1) * (A_q * (q1.1 + q2.1) + B_q) = 0 := by linarith only [hQ1, hQ2]
        exact (mul_eq_zero.mp this).resolve_left (sub_ne_zero.mpr hx_ne12)
      have hd13 : A_q * (q1.1 + q3.1) + B_q = 0 := by
        have : (q1.1 - q3.1) * (A_q * (q1.1 + q3.1) + B_q) = 0 := by linarith only [hQ1, hQ3]
        exact (mul_eq_zero.mp this).resolve_left (sub_ne_zero.mpr hx_ne13)
      have : A_q * (q2.1 - q3.1) = 0 := by linarith only [hd12, hd13]
      exact hx_ne23 (sub_eq_zero.mp ((mul_eq_zero.mp this).resolve_left (ne_of_gt hAq_pos)))
  · -- 分支 2：Δ ≠ 0（两椭圆纵横比不同），分别消去 y² 与 x²！
    let α : ℝ := (2 * E1.b ^ 2 * E2.a ^ 2 * E1.cx - 2 * E2.b ^ 2 * E1.a ^ 2 * E2.cx) / Δ
    let β : ℝ := (2 * E1.a ^ 2 * E2.a ^ 2 * (E1.cy - E2.cy)) / Δ
    let γ : ℝ := (E2.a ^ 2 * (E1.a ^ 2 * E1.b ^ 2 - E1.b ^ 2 * E1.cx ^ 2 - E1.a ^ 2 * E1.cy ^ 2) -
                  E1.a ^ 2 * (E2.a ^ 2 * E2.b ^ 2 - E2.b ^ 2 * E2.cx ^ 2 - E2.a ^ 2 * E2.cy ^ 2)) / Δ
    let α' : ℝ := (2 * E1.b ^ 2 * E2.b ^ 2 * (E2.cx - E1.cx)) / Δ
    let β' : ℝ := (2 * E1.b ^ 2 * E2.a ^ 2 * E2.cy - 2 * E2.b ^ 2 * E1.a ^ 2 * E1.cy) / Δ
    let γ' : ℝ := (E1.b ^ 2 * (E2.a ^ 2 * E2.b ^ 2 - E2.b ^ 2 * E2.cx ^ 2 - E2.a ^ 2 * E2.cy ^ 2) -
                   E2.b ^ 2 * (E1.a ^ 2 * E1.b ^ 2 - E1.b ^ 2 * E1.cx ^ 2 - E1.a ^ 2 * E1.cy ^ 2)) / Δ
    have hx_eq (q : ℝ × ℝ)
        (h_1 : E1.b ^ 2 * (q.1 - E1.cx) ^ 2 + E1.a ^ 2 * (q.2 - E1.cy) ^ 2 = E1.a ^ 2 * E1.b ^ 2)
        (h_2 : E2.b ^ 2 * (q.1 - E2.cx) ^ 2 + E2.a ^ 2 * (q.2 - E2.cy) ^ 2 = E2.a ^ 2 * E2.b ^ 2) :
        q.1 ^ 2 = α * q.1 + β * q.2 + γ := by
      dsimp [α, β, γ]
      field_simp [hΔ]
      dsimp [Δ]
      linear_combination E2.a ^ 2 * h_1 - E1.a ^ 2 * h_2
    have hy_eq (q : ℝ × ℝ)
        (h_1 : E1.b ^ 2 * (q.1 - E1.cx) ^ 2 + E1.a ^ 2 * (q.2 - E1.cy) ^ 2 = E1.a ^ 2 * E1.b ^ 2)
        (h_2 : E2.b ^ 2 * (q.1 - E2.cx) ^ 2 + E2.a ^ 2 * (q.2 - E2.cy) ^ 2 = E2.a ^ 2 * E2.b ^ 2) :
        q.2 ^ 2 = α' * q.1 + β' * q.2 + γ' := by
      dsimp [α', β', γ']
      field_simp [hΔ]
      dsimp [Δ]
      linear_combination E1.b ^ 2 * h_2 - E2.b ^ 2 * h_1
    have hx1 := hx_eq q1 e1_1 e1_2; have hy1 := hy_eq q1 e1_1 e1_2
    have hx2 := hx_eq q2 e2_1 e2_2; have hy2 := hy_eq q2 e2_1 e2_2
    have hx3 := hx_eq q3 e3_1 e3_2; have hy3 := hy_eq q3 e3_1 e3_2
    have hx4 := hx_eq q4 e4_1 e4_2; have hy4 := hy_eq q4 e4_1 e4_2
    by_cases hβ : β = 0
    · -- 子情形 2a：β = 0（即 E1.cy = E2.cy），若 α' ≠ 0 则对称地由 y 表示 x；若 α' = 0 则四点构成轴平行矩形四角！
      by_cases hα' : α' = 0
      · -- β = 0 且 α' = 0 => E1.cy = E2.cy 且 E1.cx = E2.cx（共心轴平行椭圆的四交点必为对称矩形 (±u, ±v)！）
        have hcy : E1.cy = E2.cy := by
          dsimp [β] at hβ
          have hpos : E1.a ^ 2 * E2.a ^ 2 > 0 := by positivity
          have hnum : 2 * E1.a ^ 2 * E2.a ^ 2 * (E1.cy - E2.cy) = 0 :=
            (div_eq_zero_iff.mp hβ).resolve_right hΔ
          nlinarith only [hnum, hpos]
        have hcx : E1.cx = E2.cx := by
          dsimp [α'] at hα'
          have hpos : E1.b ^ 2 * E2.b ^ 2 > 0 := by positivity
          have hnum : 2 * E1.b ^ 2 * E2.b ^ 2 * (E2.cx - E1.cx) = 0 :=
            (div_eq_zero_iff.mp hα').resolve_right hΔ
          nlinarith only [hnum, hpos]
        have hα_val : α = 2 * E1.cx := by
          dsimp only [α]; rw [← hcx]; field_simp [hΔ]; rfl
        have hβ'_val : β' = 2 * E1.cy := by
          dsimp only [β']; rw [← hcy]; field_simp [hΔ]; rfl
        have hdx_sq (q : ℝ × ℝ) (hqx : q.1 ^ 2 = α * q.1 + β * q.2 + γ) :
            (q.1 - E1.cx) ^ 2 = E1.cx ^ 2 + γ := by
          rw [hβ, hα_val] at hqx; linarith only [hqx]
        have hdy_sq (q : ℝ × ℝ) (hqy : q.2 ^ 2 = α' * q.1 + β' * q.2 + γ') :
            (q.2 - E1.cy) ^ 2 = E1.cy ^ 2 + γ' := by
          rw [hα', hβ'_val] at hqy; linarith only [hqy]
        have ux1 := hdx_sq q1 hx1; have ux2 := hdx_sq q2 hx2
        have ux3 := hdx_sq q3 hx3; have ux4 := hdx_sq q4 hx4
        have uy1 := hdy_sq q1 hy1; have uy2 := hdy_sq q2 hy2
        have uy3 := hdy_sq q3 hy3; have uy4 := hdy_sq q4 hy4
        rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux1.trans ux2.symm) with hx12 | hx12 <;>
        rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy1.trans uy2.symm) with hy12 | hy12
        · exact False.elim (h12 (Prod.ext (by linarith only [hx12]) (by linarith only [hy12])))
        · have hq3x : q3.1 - E1.cx = -(q1.1 - E1.cx) := by
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux3.trans ux1.symm) with h31 | h31
            · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy3.trans uy1.symm) with hy31 | hy31
              · exact False.elim (h13 (Prod.ext (by linarith only [h31]) (by linarith only [hy31])))
              · exact False.elim (h23 (Prod.ext (by linarith only [hx12, h31]) (by linarith only [hy12, hy31])))
            · exact h31
          have hq4x : q4.1 - E1.cx = -(q1.1 - E1.cx) := by
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux4.trans ux1.symm) with h41 | h41
            · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy4.trans uy1.symm) with hy41 | hy41
              · exact False.elim (h14 (Prod.ext (by linarith only [h41]) (by linarith only [hy41])))
              · exact False.elim (h24 (Prod.ext (by linarith only [hx12, h41]) (by linarith only [hy12, hy41])))
            · exact h41
          have h12x_eq : q2.1 - q1.1 = 0 := by linarith only [hx12]
          have h34x_eq : q4.1 - q3.1 = 0 := by linarith only [hq3x, hq4x]
          rw [h12x_eq, h34x_eq]; ring
        · have hq3y : q3.2 - E1.cy = -(q1.2 - E1.cy) := by
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy3.trans uy1.symm) with h31 | h31
            · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux3.trans ux1.symm) with hx31 | hx31
              · exact False.elim (h13 (Prod.ext (by linarith only [hx31]) (by linarith only [h31])))
              · exact False.elim (h23 (Prod.ext (by linarith only [hx12, hx31]) (by linarith only [hy12, h31])))
            · exact h31
          have hq4y : q4.2 - E1.cy = -(q1.2 - E1.cy) := by
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy4.trans uy1.symm) with h41 | h41
            · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux4.trans ux1.symm) with hx41 | hx41
              · exact False.elim (h14 (Prod.ext (by linarith only [hx41]) (by linarith only [h41])))
              · exact False.elim (h24 (Prod.ext (by linarith only [hx12, hx41]) (by linarith only [hy12, h41])))
            · exact h41
          have h12y_eq : q2.2 - q1.2 = 0 := by linarith only [hy12]
          have h34y_eq : q4.2 - q3.2 = 0 := by linarith only [hq3y, hq4y]
          rw [h12y_eq, h34y_eq]; ring
        · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux3.trans ux1.symm) with hx31 | hx31 <;>
          rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy3.trans uy1.symm) with hy31 | hy31
          · exact False.elim (h13 (Prod.ext (by linarith only [hx31]) (by linarith only [hy31])))
          · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux4.trans ux1.symm) with hx41 | hx41 <;>
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy4.trans uy1.symm) with hy41 | hy41
            · exact False.elim (h14 (Prod.ext (by linarith only [hx41]) (by linarith only [hy41])))
            · exact False.elim (h34 (Prod.ext (by linarith only [hx31, hx41]) (by linarith only [hy31, hy41])))
            · have dx12 : q2.1 - q1.1 = -2 * (q1.1 - E1.cx) := by linarith only [hx12]
              have dy12 : q2.2 - q1.2 = -2 * (q1.2 - E1.cy) := by linarith only [hy12]
              have dx34 : q4.1 - q3.1 = -2 * (q1.1 - E1.cx) := by linarith only [hx31, hx41]
              have dy34 : q4.2 - q3.2 = 2 * (q1.2 - E1.cy) := by linarith only [hy31, hy41]
              rw [dx12, dy12, dx34, dy34]; ring
            · exact False.elim (h24 (Prod.ext (by linarith only [hx12, hx41]) (by linarith only [hy12, hy41])))
          · rcases sq_eq_sq_iff_eq_or_eq_neg.mp (ux4.trans ux1.symm) with hx41 | hx41 <;>
            rcases sq_eq_sq_iff_eq_or_eq_neg.mp (uy4.trans uy1.symm) with hy41 | hy41
            · exact False.elim (h14 (Prod.ext (by linarith only [hx41]) (by linarith only [hy41])))
            · have dx12 : q2.1 - q1.1 = -2 * (q1.1 - E1.cx) := by linarith only [hx12]
              have dy12 : q2.2 - q1.2 = -2 * (q1.2 - E1.cy) := by linarith only [hy12]
              have dx34 : q4.1 - q3.1 = 2 * (q1.1 - E1.cx) := by linarith only [hx31, hx41]
              have dy34 : q4.2 - q3.2 = -2 * (q1.2 - E1.cy) := by linarith only [hy31, hy41]
              rw [dx12, dy12, dx34, dy34]; ring
            · exact False.elim (h34 (Prod.ext (by linarith only [hx31, hx41]) (by linarith only [hy31, hy41])))
            · exact False.elim (h24 (Prod.ext (by linarith only [hx12, hx41]) (by linarith only [hy12, hy41])))
          · exact False.elim (h23 (Prod.ext (by linarith only [hx12, hx31]) (by linarith only [hy12, hy31])))
      · -- 子情形 2b：β = 0 但 α' ≠ 0 => 由 y² = α' x + β' y + γ' 解出 x = (y² - β' y - γ') / α'，关于 y 构成首一四次方程！
        have h_x_of_y (q : ℝ × ℝ) (hqy : q.2 ^ 2 = α' * q.1 + β' * q.2 + γ') :
            q.1 = (q.2 ^ 2 - β' * q.2 - γ') / α' := by
          field_simp [hα']; linarith only [hqy]
        have fx1 := h_x_of_y q1 hy1; have fx2 := h_x_of_y q2 hy2
        have fx3 := h_x_of_y q3 hy3; have fx4 := h_x_of_y q4 hy4
        have hy_ne12 : q1.2 ≠ q2.2 := fun h => h12 (Prod.ext (by rw [fx1, fx2, h]) h)
        have hy_ne13 : q1.2 ≠ q3.2 := fun h => h13 (Prod.ext (by rw [fx1, fx3, h]) h)
        have hy_ne14 : q1.2 ≠ q4.2 := fun h => h14 (Prod.ext (by rw [fx1, fx4, h]) h)
        have hy_ne23 : q2.2 ≠ q3.2 := fun h => h23 (Prod.ext (by rw [fx2, fx3, h]) h)
        have hy_ne24 : q2.2 ≠ q4.2 := fun h => h24 (Prod.ext (by rw [fx2, fx4, h]) h)
        have hy_ne34 : q3.2 ≠ q4.2 := fun h => h34 (Prod.ext (by rw [fx3, fx4, h]) h)
        let c2_y : ℝ := β' ^ 2 - 2 * γ' - α * α'
        let c1_y : ℝ := 2 * β' * γ' + α * α' * β'
        let c0_y : ℝ := γ' ^ 2 + α * α' * γ' - α' ^ 2 * γ
        have h_quart_y (q : ℝ × ℝ) (hqx : q.1 ^ 2 = α * q.1 + β * q.2 + γ)
            (hfx : q.1 = (q.2 ^ 2 - β' * q.2 - γ') / α') :
            q.2 ^ 4 - (2 * β') * q.2 ^ 3 + c2_y * q.2 ^ 2 + c1_y * q.2 + c0_y = 0 := by
          rw [hβ, zero_mul, add_zero, hfx] at hqx
          have hmul := congrArg (fun z => z * α' ^ 2) hqx
          field_simp [hα'] at hmul
          dsimp [c2_y, c1_y, c0_y]; linarith only [hmul]
        have hsum_y : q1.2 + q2.2 + q3.2 + q4.2 = 2 * β' :=
          (monic_quartic_four_roots_vieta (2 * β') c2_y c1_y c0_y q1.2 q2.2 q3.2 q4.2
            hy_ne12 hy_ne13 hy_ne14 hy_ne23 hy_ne24 hy_ne34
            (h_quart_y q1 hx1 fx1) (h_quart_y q2 hx2 fx2)
            (h_quart_y q3 hx3 fx3) (h_quart_y q4 hx4 fx4)).1
        rw [fx1, fx2, fx3, fx4]
        field_simp [hα']
        have : (q2.2 - q1.2) * (q4.2 - q3.2) * (q1.2 + q2.2 + q3.2 + q4.2 - 2 * β') = 0 := by
          rw [hsum_y, sub_self, mul_zero]
        linarith only [this]
    · -- 主情形 2c：β ≠ 0 => 由 x² = α x + β y + γ 解出 y = (x² - α x - γ) / β，关于 x 构成首一四次方程！
      have h_y_of_x (q : ℝ × ℝ) (hqx : q.1 ^ 2 = α * q.1 + β * q.2 + γ) :
          q.2 = (q.1 ^ 2 - α * q.1 - γ) / β := by
        field_simp [hβ]; linarith only [hqx]
      have fy1 := h_y_of_x q1 hx1; have fy2 := h_y_of_x q2 hx2
      have fy3 := h_y_of_x q3 hx3; have fy4 := h_y_of_x q4 hx4
      have hx_ne12 : q1.1 ≠ q2.1 := fun h => h12 (Prod.ext h (by rw [fy1, fy2, h]))
      have hx_ne13 : q1.1 ≠ q3.1 := fun h => h13 (Prod.ext h (by rw [fy1, fy3, h]))
      have hx_ne14 : q1.1 ≠ q4.1 := fun h => h14 (Prod.ext h (by rw [fy1, fy4, h]))
      have hx_ne23 : q2.1 ≠ q3.1 := fun h => h23 (Prod.ext h (by rw [fy2, fy3, h]))
      have hx_ne24 : q2.1 ≠ q4.1 := fun h => h24 (Prod.ext h (by rw [fy2, fy4, h]))
      have hx_ne34 : q3.1 ≠ q4.1 := fun h => h34 (Prod.ext h (by rw [fy3, fy4, h]))
      let c2_x : ℝ := α ^ 2 - 2 * γ - β * β'
      let c1_x : ℝ := 2 * α * γ + β * β' * α - β ^ 2 * α'
      let c0_x : ℝ := γ ^ 2 + β * β' * γ - β ^ 2 * γ'
      have h_quart_x (q : ℝ × ℝ) (hqy : q.2 ^ 2 = α' * q.1 + β' * q.2 + γ')
          (hfy : q.2 = (q.1 ^ 2 - α * q.1 - γ) / β) :
          q.1 ^ 4 - (2 * α) * q.1 ^ 3 + c2_x * q.1 ^ 2 + c1_x * q.1 + c0_x = 0 := by
        rw [hfy] at hqy
        have hmul := congrArg (fun z => z * β ^ 2) hqy
        field_simp [hβ] at hmul
        dsimp [c2_x, c1_x, c0_x]; linarith only [hmul]
      have hsum_x : q1.1 + q2.1 + q3.1 + q4.1 = 2 * α :=
        (monic_quartic_four_roots_vieta (2 * α) c2_x c1_x c0_x q1.1 q2.1 q3.1 q4.1
          hx_ne12 hx_ne13 hx_ne14 hx_ne23 hx_ne24 hx_ne34
          (h_quart_x q1 hy1 fy1) (h_quart_x q2 hy2 fy2)
          (h_quart_x q3 hy3 fy3) (h_quart_x q4 hy4 fy4)).1
      rw [fy1, fy2, fy3, fy4]
      field_simp [hβ]
      have : (q2.1 - q1.1) * (q4.1 - q3.1) * (q1.1 + q2.1 + q3.1 + q4.1 - 2 * α) = 0 := by
        rw [hsum_x, sub_self, mul_zero]
      linarith only [this]

/-- 同一开象限内椭圆边界上任意两不同点的弦向量横差非零且弦斜率与象限符号乘积严格为负。 -/
private theorem ellipse_open_quadrant_chord_strict_neg
    (E : SemiAxisEllipse2 ℝ) (sx sy : ℝ) (p q : ℝ × ℝ) (hpq : p ≠ q)
    (hp_bd : E.onBoundary p) (hq_bd : E.onBoundary q)
    (hpx : 0 < sx * (p.1 - E.cx)) (hpy : 0 < sy * (p.2 - E.cy))
    (hqx : 0 < sx * (q.1 - E.cx)) (hqy : 0 < sy * (q.2 - E.cy)) :
    q.1 - p.1 ≠ 0 ∧ (sx * sy) * ((q.1 - p.1) * (q.2 - p.2)) < 0 := by
  have ep := ellipse_boundary_mul_eq E p hp_bd
  have eq := ellipse_boundary_mul_eq E q hq_bd
  have ha2 : 0 < E.a ^ 2 := by have := E.a_pos; positivity
  have hb2 : 0 < E.b ^ 2 := by have := E.b_pos; positivity
  have hsy_ne : sy ≠ 0 := fun h0 => by rw [h0, zero_mul] at hpy; exact lt_irrefl 0 hpy
  let Ux : ℝ := sx * ((q.1 - E.cx) + (p.1 - E.cx))
  let Uy : ℝ := sy * ((q.2 - E.cy) + (p.2 - E.cy))
  have hUx_pos : 0 < Ux := by dsimp [Ux]; linarith only [hpx, hqx]
  have hUy_pos : 0 < Uy := by dsimp [Uy]; linarith only [hpy, hqy]
  have h_diff : E.b ^ 2 * (q.1 - p.1) * ((q.1 - E.cx) + (p.1 - E.cx)) +
      E.a ^ 2 * (q.2 - p.2) * ((q.2 - E.cy) + (p.2 - E.cy)) = 0 := by
    linarith only [ep, eq]
  have h_dx_ne : q.1 - p.1 ≠ 0 := by
    intro hdx0
    have h_y : E.a ^ 2 * Uy * (q.2 - p.2) = 0 := by
      have hm := congrArg (fun z => sy * z) h_diff
      dsimp only [Uy]
      rw [hdx0] at hm
      linarith only [hm]
    have hAU_pos : 0 < E.a ^ 2 * Uy := mul_pos ha2 hUy_pos
    have hdy0 : q.2 - p.2 = 0 := (mul_eq_zero.mp h_y).resolve_left hAU_pos.ne'
    exact hpq (Prod.ext (by linarith only [hdx0]) (by linarith only [hdy0]))
  refine ⟨h_dx_ne, ?_⟩
  have h_scaled : (E.b ^ 2 * Ux) * (sy * (q.1 - p.1)) +
      (E.a ^ 2 * Uy) * (sx * (q.2 - p.2)) = 0 := by
    have hm := congrArg (fun z => sx * sy * z) h_diff
    dsimp only [Ux, Uy]
    linarith only [hm]
  have h_prod : (E.a ^ 2 * Uy) * ((sx * sy) * ((q.1 - p.1) * (q.2 - p.2))) =
      -(E.b ^ 2 * Ux) * (sy * (q.1 - p.1)) ^ 2 := by
    have hm := congrArg (fun z => (sy * (q.1 - p.1)) * z) h_scaled
    linarith only [hm]
  have hA_pos : 0 < E.b ^ 2 * Ux := mul_pos hb2 hUx_pos
  have hB_pos : 0 < E.a ^ 2 * Uy := mul_pos ha2 hUy_pos
  have h_sq_pos : 0 < (sy * (q.1 - p.1)) ^ 2 := sq_pos_of_ne_zero (mul_ne_zero hsy_ne h_dx_ne)
  have h_rhs_neg : -(E.b ^ 2 * Ux) * (sy * (q.1 - p.1)) ^ 2 < 0 := by
    nlinarith only [hA_pos, h_sq_pos]
  rw [← h_prod] at h_rhs_neg
  nlinarith only [hB_pos, h_rhs_neg]

/-- **定理 25（轴平行椭圆单开象限至多三交点刚性定理）**：
    设 `E1 ≠ E2` 为平面上任意两颗互异轴平行椭圆（无需任何胖度假设！），
    `sx, sy ∈ ℝ` 指定 `E1` 的任意一个开象限 `{p : sx * (p.1 - E1.cx) > 0 ∧ sy * (p.2 - E1.cy) > 0}`，
    则 `∂E1 ∩ ∂E2` 在该开象限内**至多只有 3 个交点**！
    （证明：在同一开象限内，`∂E1` 上任意两不同点的割线弦斜率均与 `-sx * sy` 严格同号，
    不可能满足定理 24 的弦斜率相反数对消恒等式！） -/
theorem axis_ellipses_open_quadrant_at_most_three_intersections
    (E1 E2 : SemiAxisEllipse2 ℝ) (hne : E1 ≠ E2)
    (sx sy : ℝ) (S : Finset (ℝ × ℝ))
    (hS : ∀ p ∈ S, E1.onBoundary p ∧ E2.onBoundary p ∧
      0 < sx * (p.1 - E1.cx) ∧ 0 < sy * (p.2 - E1.cy)) :
    S.card ≤ 3 := by
  by_contra! h_gt3
  have h_ge4 : 4 ≤ S.card := by omega
  obtain ⟨T, hT_sub, hT_card⟩ := Finset.exists_subset_card_eq h_ge4
  obtain ⟨q1, T3, hq1_not, rfl, hT3⟩ := Finset.card_eq_succ.mp hT_card
  obtain ⟨q2, T2, hq2_not, rfl, hT2⟩ := Finset.card_eq_succ.mp hT3
  obtain ⟨q3, T1, hq3_not, rfl, hT1⟩ := Finset.card_eq_succ.mp hT2
  obtain ⟨q4, T0, hq4_not, rfl, _⟩ := Finset.card_eq_succ.mp hT1
  have h12 : q1 ≠ q2 := fun h => hq1_not (by simp [h])
  have h13 : q1 ≠ q3 := fun h => hq1_not (by simp [h])
  have h14 : q1 ≠ q4 := fun h => hq1_not (by simp [h])
  have h23 : q2 ≠ q3 := fun h => hq2_not (by simp [h])
  have h24 : q2 ≠ q4 := fun h => hq2_not (by simp [h])
  have h34 : q3 ≠ q4 := fun h => hq3_not (by simp [h])
  have s1 := hS q1 (hT_sub (by simp))
  have s2 := hS q2 (hT_sub (by simp))
  have s3 := hS q3 (hT_sub (by simp))
  have s4 := hS q4 (hT_sub (by simp))
  have h_cancel := axis_ellipses_four_intersections_chord_slope_cancel
    E1 E2 hne q1 q2 q3 q4 h12 h13 h14 h23 h24 h34
    ⟨s1.1, s1.2.1⟩ ⟨s2.1, s2.2.1⟩ ⟨s3.1, s3.2.1⟩ ⟨s4.1, s4.2.1⟩
  obtain ⟨hdx12_ne, hneg12⟩ := ellipse_open_quadrant_chord_strict_neg
    E1 sx sy q1 q2 h12 s1.1 s2.1 s1.2.2.1 s1.2.2.2 s2.2.2.1 s2.2.2.2
  obtain ⟨hdx34_ne, hneg34⟩ := ellipse_open_quadrant_chord_strict_neg
    E1 sx sy q3 q4 h34 s3.1 s4.1 s3.2.2.1 s3.2.2.2 s4.2.2.1 s4.2.2.2
  have hdx12_sq : 0 < (q2.1 - q1.1) ^ 2 := sq_pos_of_ne_zero hdx12_ne
  have hdx34_sq : 0 < (q4.1 - q3.1) ^ 2 := sq_pos_of_ne_zero hdx34_ne
  have h_zero : (q4.1 - q3.1) ^ 2 * ((sx * sy) * ((q2.1 - q1.1) * (q2.2 - q1.2))) +
      (q2.1 - q1.1) ^ 2 * ((sx * sy) * ((q4.1 - q3.1) * (q4.2 - q3.2))) = 0 := by
    have hm := congrArg (fun z => (sx * sy) * ((q2.1 - q1.1) * (q4.1 - q3.1)) * z) h_cancel
    linarith only [hm]
  nlinarith only [hdx12_sq, hdx34_sq, hneg12, hneg34, h_zero]

/-- **定理 26（全圆周球极参数下轴平行与旋转二次曲线的四维子空间降维及四交点韦达锁死恒等式）**：
    1. 沿有理球极单位圆参数化 `stereoDir u = ((1 - u²)/(1 + u²), 2u/(1 + u²))`，
       任意无 `xy` 交叉项的轴平行二次型 `A c² + C s² + D c + E s + F` 乘以 `(1 + u²)²` 后，
       恒精确落入 **4 维子空间** `span{1, u + u³, u², u⁴}`（三次项系数与一次项系数恒相等 `d₃ = d₁ = 2E`）；
       唯有引入旋转交叉项 `B c s` 才会产生缺失的奇基元 `2 B (u - u³)`；
    2. 对该 4 维轴平行子空间中任意非零四次多项式 `d₄ t⁴ + d₁ (t³ + t) + d₂ t² + d₀`
       （`d₄ ≠ 0 ∨ d₂ ≠ 0 ∨ d₁ ≠ 0 ∨ d₀ ≠ 0`），若其拥有四个两两互异实根 `r₁, r₂, r₃, r₄`，
       则必有 `d₄ ≠ 0` 且四根严格满足无分母韦达锁死约束：
       `r₁ + r₂ + r₃ + r₄ = r₁ r₂ r₃ + r₁ r₂ r₄ + r₁ r₃ r₄ + r₂ r₃ r₄`
       （对应全圆周四交点极角之和 `θ₁ + θ₂ + θ₃ + θ₄ ≡ 0 (mod 2π)`！）。 -/
theorem axis_ellipse_stereographic_quartic_vieta_constraint :
    (∀ (A B C D E F u : ℝ),
      (1 + u ^ 2) ^ 2 *
        (A * (stereoDir u).1 ^ 2 + B * (stereoDir u).1 * (stereoDir u).2 +
         C * (stereoDir u).2 ^ 2 + D * (stereoDir u).1 + E * (stereoDir u).2 + F) =
      (A - D + F) * u ^ 4 + (2 * E) * (u ^ 3 + u) + (-2 * A + 4 * C + 2 * F) * u ^ 2 +
        (A + D + F) + (2 * B) * (u - u ^ 3)) ∧
    (∀ (d4 d2 d1 d0 r1 r2 r3 r4 : ℝ),
      (d4 ≠ 0 ∨ d2 ≠ 0 ∨ d1 ≠ 0 ∨ d0 ≠ 0) →
      r1 ≠ r2 → r1 ≠ r3 → r1 ≠ r4 → r2 ≠ r3 → r2 ≠ r4 → r3 ≠ r4 →
      d4 * r1 ^ 4 + d1 * (r1 ^ 3 + r1) + d2 * r1 ^ 2 + d0 = 0 →
      d4 * r2 ^ 4 + d1 * (r2 ^ 3 + r2) + d2 * r2 ^ 2 + d0 = 0 →
      d4 * r3 ^ 4 + d1 * (r3 ^ 3 + r3) + d2 * r3 ^ 2 + d0 = 0 →
      d4 * r4 ^ 4 + d1 * (r4 ^ 3 + r4) + d2 * r4 ^ 2 + d0 = 0 →
      d4 ≠ 0 ∧ r1 + r2 + r3 + r4 =
        r1 * r2 * r3 + r1 * r2 * r4 + r1 * r3 * r4 + r2 * r3 * r4) := by
  refine ⟨?_, ?_⟩
  · intro A B C D E F u
    dsimp [stereoDir]
    have hpos : 1 + u ^ 2 ≠ 0 := by positivity
    field_simp [hpos]
    ring
  · intro d4 d2 d1 d0 r1 r2 r3 r4 h_nontriv h12 h13 h14 h23 h24 h34 eq1 eq2 eq3 eq4
    have hd4 : d4 ≠ 0 := by
      intro hd4_0
      rw [hd4_0, zero_mul, zero_add] at eq1 eq2 eq3 eq4
      have c2 : d1 * (r2 ^ 2 + r2 * r1 + r1 ^ 2) + d2 * (r2 + r1) + d1 = 0 := by
        have hsub : (r2 - r1) * (d1 * (r2 ^ 2 + r2 * r1 + r1 ^ 2) + d2 * (r2 + r1) + d1) = 0 := by
          linarith only [eq1, eq2]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h12.symm)
      have c3 : d1 * (r3 ^ 2 + r3 * r1 + r1 ^ 2) + d2 * (r3 + r1) + d1 = 0 := by
        have hsub : (r3 - r1) * (d1 * (r3 ^ 2 + r3 * r1 + r1 ^ 2) + d2 * (r3 + r1) + d1) = 0 := by
          linarith only [eq1, eq3]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h13.symm)
      have c4 : d1 * (r4 ^ 2 + r4 * r1 + r1 ^ 2) + d2 * (r4 + r1) + d1 = 0 := by
        have hsub : (r4 - r1) * (d1 * (r4 ^ 2 + r4 * r1 + r1 ^ 2) + d2 * (r4 + r1) + d1) = 0 := by
          linarith only [eq1, eq4]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h14.symm)
      have l3 : d1 * (r3 + r2 + r1) + d2 = 0 := by
        have hsub : (r3 - r2) * (d1 * (r3 + r2 + r1) + d2) = 0 := by linarith only [c2, c3]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h23.symm)
      have l4 : d1 * (r4 + r2 + r1) + d2 = 0 := by
        have hsub : (r4 - r2) * (d1 * (r4 + r2 + r1) + d2) = 0 := by linarith only [c2, c4]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h24.symm)
      have hd1_0 : d1 = 0 := by
        have hsub : (r4 - r3) * d1 = 0 := by linarith only [l3, l4]
        exact (mul_eq_zero.mp hsub).resolve_left (sub_ne_zero.mpr h34.symm)
      have hd2_0 : d2 = 0 := by rw [hd1_0] at l3; linarith only [l3]
      have hd0_0 : d0 = 0 := by rw [hd1_0, hd2_0] at eq1; linarith only [eq1]
      rcases h_nontriv with h | h | h | h
      · exact h hd4_0
      · exact h hd2_0
      · exact h hd1_0
      · exact h hd0_0
    have norm_eq (r : ℝ) (heq : d4 * r ^ 4 + d1 * (r ^ 3 + r) + d2 * r ^ 2 + d0 = 0) :
        r ^ 4 - (-d1 / d4) * r ^ 3 + (d2 / d4) * r ^ 2 + (d1 / d4) * r + (d0 / d4) = 0 := by
      field_simp [hd4]
      linarith only [heq]
    obtain ⟨h_sum, h_e3⟩ := monic_quartic_four_roots_vieta
      (-d1 / d4) (d2 / d4) (d1 / d4) (d0 / d4) r1 r2 r3 r4
      h12 h13 h14 h23 h24 h34
      (norm_eq r1 eq1) (norm_eq r2 eq2) (norm_eq r3 eq3) (norm_eq r4 eq4)
    refine ⟨hd4, ?_⟩
    rw [neg_div] at h_sum
    linarith only [h_sum, h_e3]

end
end EpsNets3D
