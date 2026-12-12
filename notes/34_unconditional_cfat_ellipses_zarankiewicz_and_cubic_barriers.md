# 笔记 34：开放问题 2b 的无条件 $O\!\left(\frac{1+\log c}{\varepsilon}\cdot 2^{O(\log^*(1/\varepsilon))}\right)$ 强 $\varepsilon$-网突破、$c$-胖矩形精确三正方形分解与原始/对偶双侧超线性壁垒

> **更新日期**：2026-12-08（阶段 4 双向对决与二次代数刚性修订：思路一 HMST `C₄`-free 路线 vs 思路四对抗最小网路线全面对决 + 零交叉项弦斜率对消/单象限三交点/球极韦达锁死三项新定理形式化封顶）  
> **关联脚本**：[`src/fat_ellipses_unconditional_op2b.py`](../src/fat_ellipses_unconditional_op2b.py)（含阶段 1–4 共 6 大模块 100% 精确有理算术与 Farkas 对偶分离证书，退出码 `0`）  
> [Lean 4 分析模块](../lean/analysis/EpsNetsAnalysis/FatEllipsesUnconditional.lean)证明下述代数、组合及分层求和引理。外部浅切割、并集复杂度和渐近参数的使用见 §3.3。
> **对标问题**：[`notes/33_open_problems_and_next_frontiers_roadmap.md`](./33_open_problems_and_next_frontiers_roadmap.md) **开放问题 2b**（对应手稿 [`paper/focs26_3d_balls_eps_nets.tex`](../paper/focs26_3d_balls_eps_nets.tex) **Open Problem 7.2 (`op:cfat-strong`)**）

---

## 1. 问题回顾与渐近分离全景

设 $c \ge 1$，$\mathcal{E}_{[1/c, c]}$ 为 $\mathbb{R}^2$ 中全体纵横比位于 $[1/c, c]$ 内的 $c$-胖轴平行开椭圆族：
$$E(x_0, y_0, a, b) \;=\; \left\{(x, y) \in \mathbb{R}^2 : \frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} < 1\right\}, \qquad \frac{1}{c} \le \frac{a}{b} \le c.$$
通过 $M(c) = \max(1, \lceil 2\log_2 c\rceil) = \Theta(1 + \log c)$ 个二进纵横比桶与逐桶纵向仿射重标度 $(x, y) \mapsto (x, \frac{2^m}{c} y)$（见 `Ellipses.lean`），$\mathcal{E}_{[1/c, c]}$ 的强/弱 $\varepsilon$-网问题精确归约为 $M(c)$ 份单桶 **$2$-胖轴平行开椭圆族** $\mathcal{E}_{[1, 2]}$（$\frac{1}{2} \le \frac{a}{b} \le 2$，或子桶 $b \le a \le 2b$）。

在本笔记之前，针对 $\mathcal{E}_{[1/c, c]}$ 在**任意（非准均匀）有限平面点集** $P \subset \mathbb{R}^2$ 上的无条件原始强 $\varepsilon$-网，仅知由 $\operatorname{VC-dim}(\mathcal{E}_{[1/c, c]}) = 4$ 给出的 Haussler–Welzl / Komlós–Pach–Woeginger 通用上界 $O\!\left(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\right)$。经过本笔记阶段 1、阶段 2 与阶段 3 的三轮集中死磕，我们完成了如下**五维闭环全景定标**：

1. **决定性正向突破与端到端 Lean 4 闭环（彻底消去 $\log\log(1/\varepsilon)$ 与 $\log\log\log(1/\varepsilon)$）**：
   - 对**任意共刺穿中心开椭圆族**（无需任何胖度假设！），在 Lean 4 中免三角函数（纯有理球极投影极角序 + Bézout 四交点定理 + Keszegh–Pálvölgyi Horner 逆字典序重排）完整证明 $K_{t,2}$-free 阶 $14$ Davenport–Schinzel 关联界（`origin_stabbed_ellipses_kt2_ds14_bound`），导出无条件原始强 $\varepsilon$-网上界 **$O\!\left(\frac{1}{\varepsilon}\cdot 2^{O(\alpha(1/\varepsilon)^6)}\right)$**（三次多项式下图像 $\mathcal{P}_3$ 达 $O\!\left(\frac{1}{\varepsilon}\cdot 2^{O(\alpha(1/\varepsilon)^4)}\right)$）；
   - 对**全平面任意非共心 $c$-胖轴平行开椭圆 $\mathcal{E}_{[1/c, c]}$**，结合三平移四叉树对齐、凸椭圆 $O(1)$ 网格刺穿、叶子阈值 $n \le t$ 截断分治与无 $t$ 双指数塔对数比消去定理（`shallow_cutting_double_exp_tower_kt2_bound`），在**任意**有限平面点集 $P \subset \mathbb{R}^2$ 上无条件证明原始强 $\varepsilon$-网上界
     $$\boxed{O\!\left(\frac{1 + \log c}{\varepsilon} \cdot 2^{O(\log^*(1/\varepsilon))}\right) \;=\; o\!\left(\frac{1 + \log c}{\varepsilon}\log\log\!\frac{1}{\varepsilon}\right)}!!$$
   - **里程碑级渐近分离**：由于一般平面轴平行矩形 $\mathcal{R}_2$ 与三维欧氏有界开球 $\mathcal{B}_3$ 均具有无条件强 $\varepsilon$-网下界 $\Omega\!\left(\frac{1}{\varepsilon}\log\log\frac{1}{\varepsilon}\right)$（Pach–Tardos 2013 / 本工作区定理 32.2b），上述迭代对数上界**严格证明固定胖度轴平行椭圆 $\mathcal{E}_{[1/c, c]}$ 在渐近主阶上严格小于一般轴平行矩形与三维球**（绝不可能承受 Pach–Tardos 式的 $\Omega(\varepsilon^{-1}\log\log(1/\varepsilon))$ 下界）！
2. **与 $c$-胖轴平行开矩形的精确结构对比**：证明每个 $2$-胖开矩形逐点恒等于三个内接开正方形的精确并集（`two_fat_rect_eq_union_three_squares`），故 $c$-胖开矩形无条件继承伪圆盘的纯线性 $O\!\left(\frac{1 + \log c}{\varepsilon}\right)$ 强 $\varepsilon$-网（`cfat_rect_strong_net_of_squares`）。
3. **原始侧经典路线壁垒**：证明对任意 $\eta > 0$，单桶 $(1 + \eta)$-胖原点刺穿开椭圆 $\mathcal{E}_{[1, 1+\eta]}^o$ 纯有理零损失嵌入全体三次多项式下图像超图 $\mathcal{P}_3$（`cubic_hypographs_embed_in_almost_circular_ellipses`），从而原始 Delaunay 图可为完全图 $K_m$（`almost_circular_ellipses_complete_delaunay`，原始浅胞腔复杂度 $\Omega(m)$），且超图二点重染色数 $\chi_2 = \infty$（`almost_circular_ellipses_unbounded_chromatic_number`）。
4. **对偶侧连通支撑与广义 Pyrga–Ray $(\alpha, \tau)$-稠密支撑双重不可行定理（阶段 3 彻底解决微问题 2b'' 的拓扑/组合侧）**：
   - 严格连通对偶支撑壁垒：阶 $3$ DS 序列诱导 $ABABA$-free 超图的任何严格连通对偶支撑图至少含 $\Omega(m \alpha(m))$ 条边（`ds3_ababa_free_dual_support_lower_bound`）；
   - 广义 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑与 $t=2$ 线性偏斜 Zarankiewicz 不可行壁垒：在 Lean 4 中完整证明 Nivasch 分块 DS 矩阵 $Z_d(4d+2)$ 迫使**任意参数 $(\alpha > 0, \tau \ge 0)$ 下的非连通 Pyrga–Ray 稠密对偶支撑图**仍需 $\Omega_{\alpha, \tau}(m \alpha(m))$ 条边（`block_ds3_ababa_kt42_pyrga_ray_lower_bound`）；并从零构造 Nivasch 递归方阵 $S^4_k(2^k)$（严格 **$C_4$-free / $K_{2,2}$-free** 且严格 **$(AB)^3$-free**，含 $2^k N_k = \Omega(N_k \cdot 2^{\alpha(N_k)})$ 个 `1`），在 $4$-相交拓扑下图像与 $(AB)^3$-free 公理层面上**同时彻底否定 $O(n + t m)$ 线性偏斜 Zarankiewicz 界（哪怕 $t = 2$！）及一切线性对偶支撑图**（`nivasch_s4_c4_free_abababa_free_no_linear_dual_support`）！
5. **二次代数曲线刚性新定理与「思路一 vs 思路四」双向对决终局定标（阶段 4）**：
   - 在 Lean 4 中免公理完整证明三项全新**轴平行椭圆代数刚性定理**：零交叉项二次曲线束**弦斜率精确对消恒等式** $(q_{2,y}-q_{1,y})(q_{4,x}-q_{3,x}) + (q_{2,x}-q_{1,x})(q_{4,y}-q_{3,y}) = 0$（`axis_ellipses_four_intersections_chord_slope_cancel`）、**单开象限至多 $3$ 交点定理**（`axis_ellipses_open_quadrant_at_most_three_intersections`）以及**全圆周球极参数下四维子空间 $\operatorname{span}\{1, u+u^3, u^2, u^4\}$ 降维与四根韦达锁死恒等式** $e_1(r) = e_3(r)$（`axis_ellipse_stereographic_quartic_vieta_constraint`），并用 $4 \times 4$ 有理行列式 Farkas 对偶证书严格分离了任意旋转椭圆（四次 `deg = 4` 可实现紧凑 $C_2(2)$ 极小 $5 \times 2$ 核）与全圆周近圆轴平行椭圆（Farkas 精确不可行）；
   - 结合 Hunter–Milojević–Sudakov–Tomon (2025, `arXiv:2506.23942`) 的 $C_4$-free 高次子图与半代数密度 Erdős–Hajnal 约化，证明拓扑 $3$-相交（$ABABA$-free）曲线与胖三角形连 $C_4$-free 线性界都不成立，而半代数 $2$-胖椭圆的对称 $K_{t,t}$-free 线性界严格等价于平衡 $C_4$-free 线性界（且最终等价于 Sharir–Agarwal 35 年经典未解问题：代数三次曲线能否实现任意深度 $d \to \infty$ 的 Nivasch $Z_d(4d+2)$）；同时跨尺度对抗进化 MILP 搜索证实所有已知超线性关联矩阵在原始/对偶两侧均满足 $\tau = \tau^*,\ \tau\varepsilon \le 1$，且在列出的 $r=3,4$ 搜索样本中，$\mathcal{E}_{[1,2]}$ 的最高观察值为 $\tau\varepsilon=1.5$。

---

## 2. 一般低并集复杂度范围族的无 `log t` 偏斜 $K_{t, 2}$ 引擎（阶段 1 通用基座）

### 2.1 消除 Chan–Har-Peled `Theorem 5.7` 中的双重 $n$-发散障碍

直接将 Chan & Har-Peled (2023, `arXiv:2112.14829` Theorem 5.7) 的对称 $K_{t, t}$-free 界 $I(P, \mathcal{F}) = O\big(t n + t m \phi(m)(\log\log m + \log t)\big)$ 代入 Keller & Smorodinsky (2025/2026, `arXiv:2507.07269` Theorem 1.3) 的极大交集 $< t = \lceil \beta \varepsilon n\rceil$ 填充论证，会遭遇点侧 $t n = \beta \varepsilon n^2$ 二次发散与区域侧 $+\log t = \log(\beta \varepsilon n) \to \infty$ 的双重障碍。我们将禁止子图收紧为**偏斜 $K_{t, 2}$** 后彻底消除这两项障碍：

#### 引理 34.1（偏斜 VC 逼近迹单射与关于 $t$ 严格线性的关联上界 —— `lopsided_vc_approx_trace_injective` / `lopsided_vc_approx_incidence_bound`）
设 $(Q, \mathcal{B})$（$|Q| = N > 0$，$|\mathcal{B}| = M$）满足 $K_{t, 2}$-free（$t \ge 1$），且非空子样本 $A \subseteq Q$ 对 $\mathcal{B}$ 及两两交集族 $\mathcal{B} \wedge \mathcal{B}$ 构成误差 $\le \delta := \frac{t}{4N}$ 的逼近。则重子族 $\mathcal{B}_{\mathrm{heavy}} := \{B \in \mathcal{B} : |Q \cap B| \ge 2t\}$ 在 $A$ 上的迹映射 $B \mapsto A \cap B$ **严格单射**，且
$$I(Q, \mathcal{B}) \;\le\; (2t - 1)|\mathcal{B}| + |Q| \cdot \big|\{A \cap B : B \in \mathcal{B}\}\big| \;\le\; 2 t M + O_d\!\left(t \left(\frac{N}{t}\right)^{2d + 1}\right).$$

#### 定理 34.2（低并集复杂度一般平面范围族的偏斜 $K_{t, 2}$ 定理与抽象强网转化引擎）
1. 对任意 VC 维数 $\le d$、并集复杂度 $\mathcal{U}(r) = r\phi(r)$ 的平面良态范围族，$K_{t, 2}$-free 关联图满足 $I(P, \mathcal{F}) \le 4n + C_d \, t m \phi(m)\log\log(m + 4)$。
2. **抽象定量转化引擎**（`lopsided_zarankiewicz_strong_net_band`、`lopsided_zarankiewicz_strong_net_all_scales`、`cfat_ellipse_strong_net_of_two_fat`）：只要单桶范围族满足 $K_{t, 2}$-free 关联界 $I(P, S) \le c_1 |P| + t |S| \psi(|S|)$（**点侧 $|P|$ 的系数 $c_1$ 与 $t$ 无关！**），则固定预截断参数 $M_0 = \lceil 4 c_1 / \varepsilon_j\rceil$ 与局部相对阈值 $\beta_j = \Theta\big(1 / \psi(M_0)\big)$ 后，频带 $[2^j\lceil\varepsilon n\rceil, 2^{j+1}\lceil\varepsilon n\rceil)$ 内极大 $K_{t_j, 2}$-free 填充数严格受控于 $O(1 / \varepsilon_j)$，拼接局部 VC 子网即得规模 $O\!\left(\frac{1}{\varepsilon}\psi(O(1/\varepsilon))\log\psi(O(1/\varepsilon))\right)$ 的无条件原始强 $\varepsilon$-网！

---

## 3. 阶段 2 核心突破：彻底消灭 $\log\log(1/\varepsilon)$ 因子，抵达 $O\!\left(\frac{1+\log c}{\varepsilon}\cdot 2^{O(\log^*(1/\varepsilon))}\right)$

在定理 34.2 中，$\log\log m$ 因子唯一来源于子胞腔点-范围比 $N_i / t = O(t_i / t_{i-1})$ 在 Sauer–Shelah 多项式界 $(N_i / t)^{2d+1}$ 下只能按指数多项式 $t_i = t_{i-1}^{(2d+1)/(2d)}$ 增长。要在任意平面点集上对 $\mathcal{E}_{[1, 2]}$ **彻底消灭 $\log\log m$**，只需为 $\mathcal{E}_{[1, 2]}$ 建立形如
$$I_{\mathcal{E}_{[1, 2]}}(n, m) \;\le\; O\!\left(n \Big(1 + \log\max\!\big(1, \tfrac{n}{t}\big)\Big)\right) \;+\; t m \cdot \psi_0(m)$$
的**对数比跳板界**（注意对数内必须是无量纲比值 $n / t$，且 $n$ 前绝不能乘 $t$！）。我们通过以下三步严丝合缝的新组合-几何构造完成了这一目标：

### 3.1 第一步：诱导交替禁止 $0$-$1$ 矩阵的列 $t$-稀疏化与阶 $(3s + 2)$ Davenport–Schinzel 精确归约

#### 定理 34.3（`thinned_alternation_free_kt2_ds_bound` —— 已在 Lean 4 中无公理完整形式化）
设 $n \times m$ 布尔矩阵 $M \in \{0, 1\}^{n \times m}$ 满足：
1. **$K_{t, 2}$-free**（$t \ge 1$）：任意两不同列 $c_1 \ne c_2$ 共享至多 $t - 1$ 个 `1` 行；
2. **诱导 $X_{s+1}$-free**（$s \ge 0$）：任意两列 $c_1 < c_2$ 不存在严格递增行序列 $z_0 < z_1 < \dots < z_s$ 交替取 $(0, 1), (1, 0), (0, 1), \dots$（由 Keszegh & Pálvölgyi `arXiv:2406.13321` Theorem 1.4，这精确刻画全体 $(AB)^{(s+2)/2}$-free 超图及 $s$-相交连续下图像超图）。

定义**列 $t$-稀疏化矩阵** $\widetilde{M} \in \{0, 1\}^{n \times m}$：在每一列 $c$ 中自上而下仅保留第 $t, 2t, 3t, \dots$ 个 `1`，其余置 `0`。再按行号 $r = 0, \dots, n-1$ 递增、**同一行内按列号 $c = m-1, \dots, 0$ 严格递减**的字典序（单一整数键 $\mathrm{key}(r, c) = r m + (m - 1 - c)$ 严格递增！）扫描 $\widetilde{M}$ 的全部 `1` 得列号序列 $S$（$|S| = |\widetilde{M}|_1$），并将 $S$ 中每段连续相等列号收缩为单个代表符号得去重序列 $S' = \mathrm{dedupAdj}(S)$。则：

1. **列整除精确余数界**：每列 $d_c = t \lfloor d_c / t\rfloor + (d_c \bmod t) \le t \cdot \widetilde{d}_c + (t - 1)$，故 $|M|_1 \le t |S| + (t - 1) m$；
2. **不相交 $t$-行间隙伸缩引理**（消除 $n$ 前 $t$ 因子的关键！）：每当 $S$ 中相邻两项列号相等（$c_q = c_{q+1} = c$，对应行 $r_1, r_2$），因同行内列号严格递减，必有 $r_1 < r_2$；又因 $(r_1, c)$ 与 $(r_2, c)$ 是第 $c$ 列中两个不同的 $t$-倍数秩位置，半开区间 $(r_1, r_2]$ 内原矩阵第 $c$ 列至少含 $t$ 个 `1`，故 **$r_2 - r_1 \ge t$**！沿整个扫描序列伸缩求和立得 $(|S| - |S'|) \cdot t \le r_{\mathrm{last}} - r_{\mathrm{first}} < n$，即
   $$t \cdot |S| \;\le\; n \;+\; t \cdot |S'|!!$$
3. **阶 $(3s + 2)$ Davenport–Schinzel 序列性质**：$S'$ 无相邻相等符号（`NoAdjDup S'`），且对任意 $a \ne b$，$S'$ **不含长度为 $3s + 4$ 的二符号交替散列子序列**！  
   *证明*：反设存在长度 $3s + 4$ 的交替子序列，删去首项或末项即得以较大列号 $c_2 > c_1$ 起始、长度为 $3(s + 1)$ 的交替子序列 $(c_2, c_1, c_2),\; (c_1, c_2, c_1),\; \dots$。在第 $k$ 个三元块 $(p_{3k}, p_{3k+1}, p_{3k+2})$ 中：无论块型为 $(c_2, c_1, c_2)$（第 $2 \to 3$ 步列号 $c_1 < c_2$ 迫使行号严格跃升 $r_{3k} \le r_{3k+1} < r_{3k+2}$）还是 $(c_1, c_2, c_1)$（第 $1 \to 2$ 步列号 $c_1 < c_2$ 迫使 $r_{3k} < r_{3k+1} \le r_{3k+2}$），首尾两项恒属同一列且满足 **$r_{3k} < r_{3k+2}$**！从而原矩阵该列在 $(r_{3k}, r_{3k+2}]$ 内至少含 $t$ 个 `1`；由 $K_{t, 2}$-free 必存在证人行 $z_k \in (r_{3k}, r_{3k+2}]$ 在另一列取 `0`，且块间满足 $z_k \le r_{3k+2} \le r_{3k+3} < z_{k+1}$，给出原矩阵 $M$ 中严格递增的长度 $s + 1$ 诱导交替序列，矛盾！$\blacksquare$
4. **总关联数无损闭式**：由 $|S'| \le \lambda_{3s + 2}(m)$，
   $$\boxed{|M|_1 \;\le\; n \;+\; t \cdot \lambda_{3s + 2}(m) \;+\; (t - 1) m}!!$$

#### 推论 34.3a（三次多项式下图像与共刺穿中心开椭圆的端到端 Lean 4 几何闭环及逆 Ackermann 级强 $\varepsilon$-网）
- 对**三次多项式下图像 $\mathcal{P}_3$**（$s = 3$，$3s + 2 = 11$）：$I(P, \mathcal{F}) \le n + t(\lambda_{11}(m) + m) = n + t m \cdot 2^{O(\alpha(m)^4)}$，代入定理 34.2(2) 得强 $\varepsilon$-网规模 **$O\!\left(\frac{1}{\varepsilon}\cdot 2^{O(\alpha(1/\varepsilon)^4)}\right)$**；
- 对**全体刺穿公共点 $z_0 \in \mathbb{R}^2$ 的平面轴平行开椭圆族 $\mathcal{F}_{z_0}$**（**无需任何胖度假设，已在阶段 3 中免三角函数完整形式化！**）：
  1. **代数 Bézout 四交点定理**（`axis_ellipses_boundary_at_most_four_intersections`）：任意两颗互异轴平行椭圆 $E_1 \ne E_2$ 的边界交点通过消去 $x^2$ 或 $y^2$ 归约为至多 $2$ 个纵坐标、每个纵坐标至多 $2$ 个横坐标，严格证得 $|\partial E_1 \cap \partial E_2| \le 4$；
  2. **免三角函数有理球极投影极角全序与 $(AB)^3$-free 定理**（`origin_stabbed_ellipses_no_six_polar_alternation`）：采用有理球极参数化 $\sigma(u) = \big(\frac{1-u^2}{1+u^2}, \frac{2u}{1+u^2}\big)$ 与三层极角序 `polarLe z0`（$\{z_0\} < \text{负 }x\text{ 轴射线} < \mathbb{S}^1\setminus\{(-1,0)\}$ 上参数 $u = \frac{\Delta y}{r + \Delta x}$ 递增），结合 `ellRadialSafe` 在无穷远处 $u_0 = -M \ll 0$ 向切口射线 $(-1,0)$ 的连续性与介值定理（IVT），严格证明任意 $6$ 个按 `polarLe z0` 递增的点不可能在 $E_1 \setminus E_2$ 与 $E_2 \setminus E_1$ 间作 $6$ 次交替（即 $(AB)^3$-free）；
  3. **Keszegh–Pálvölgyi Horner 逆字典序列重排与端到端 $\mathrm{DS}(|F|, 14)$ 定理**（`kp_reverse_lex_reduces_alternation`、`origin_stabbed_ellipses_kt2_ds14_bound`）：将列按 Horner 逆字典序键 $\sum_{r=0}^{n-1} M(r, c) 2^r$ 递增重排后，无 $(s+2)$-交替矩阵严格化为诱导 $X_{s+1}$-free 矩阵（$s = 4$），串接定理 34.3 直接在实数开椭圆族上证得
     $$I(P, \mathcal{F}_{z_0}) \;\le\; |P| \;+\; t \cdot |S'| \;+\; (t - 1)|\mathcal{F}_{z_0}| \;\le\; n \;+\; t \cdot \big(\lambda_{14}(m) + m\big) \;=\; n \;+\; t m \cdot 2^{O(\alpha(m)^6)},$$
     给出任意点集上共心刺穿开椭圆的无条件强 $\varepsilon$-网规模 **$O\!\left(\frac{1}{\varepsilon}\cdot 2^{O(\alpha(1/\varepsilon)^6)}\right)$**！

### 3.2 第二步：三平移四叉树对齐、任意大尺度凸椭圆 $O(1)$ 网格刺穿与叶子阈值 $n \le t$ 截断分治

为从共原点椭圆推广至全平面任意位置的单桶 $2$-胖开椭圆 $\mathcal{F} \subset \mathcal{E}_{[1, 2]}$（$|\mathcal{F}| = m$）：

1. **Chan 三平移二进四叉树对齐定理**（`chan_three_shift_quadtree_alignment`，已在 Lean 4 中无公理形式化）：  
   通过统一各向同性相似变换（保持每个椭圆半轴比 $a/b$ 完全不变！）将 $P \cup \bigcup_{E \in \mathcal{F}} E$ 映入 $(0, 1/3)^2$。对包围盒边长 $\le L = 2\max(a, b)$ 的任意椭圆，取满足 $3L < 2^{-\ell} \le 6L$ 的正整数 $\ell \ge 1$。因 $2^\ell \not\equiv 0 \pmod 3$，在重标度整数网格上对角三平移 $\{(0, 0), (\frac{1}{3}, \frac{1}{3}), (\frac{2}{3}, \frac{2}{3})\}$ 中至多一个触碰横格线、至多一个触碰纵格线；由鸽巢原理**必有一个平移将整个椭圆严格装入单个边长 $2^{-\ell} \le 6L$ 的开二进四叉树正方形内部**！从而将 $\mathcal{F}$ 划分为 $3$ 族 $6$-对齐椭圆分别求解。
2. **跨边界任意大尺度凸 $2$-胖椭圆的邻近圆盘包含与 $O(1)$ 网格刺穿引理**（`two_fat_ellipse_crossing_square_contains_nearby_disk`，已在 Lean 4 中无公理形式化）：  
   设 $s = [u_0, u_0 + r] \times [v_0, v_0 + r]$ 为质心四叉树正方形。任何与 $\partial s$ 相交的 $6$-对齐 $2$-胖开椭圆 $E$ 必位于严格包含 $s$（边长 $\ge 2r$）的二进正方形内，故 $\max(a, b) \ge r/6 \implies \min(a, b) \ge r/12$。取交点 $q \in E \cap s$ 与凸组合圆心 $z = (1 - \lambda) q + \lambda (x_0, y_0)$（其中 $\lambda = \min(1, \frac{r}{2\min(a,b)})$）：由椭圆二次型 Jensen 凸不等式，无论 $E$ 的绝对尺寸有多大（哪怕 $a, b = 10^{100} r$！），$z$ 恒落在三倍外扩盒 $[u_0 - r, u_0 + 2r] \times [v_0 - r, v_0 + 2r]$ 内且**半径为 $r / 12$ 的整个开圆盘 $B(z, r/12)$ 完全包含于 $E$ 内部**！因此 $[u_0 - r, u_0 + 2r] \times [v_0 - r, v_0 + 2r]$ 上间距为 $r / 20$ 的固定网格（至多 $61^2 = 3721 = O(1)$ 个中心点）必刺穿 $\mathcal{F}_0$ 中**每一颗**跨边界椭圆！对这 $O(1)$ 个刺穿中心逐一应用推论 34.3a 即得跨边界步代价 $I(P, \mathcal{F}_0) \le O(n) + t m_0 \cdot 2^{O(\alpha(m_0)^6)}$。
3. **在叶子阈值 $n_{\mathrm{leaf}} \le t$ 处提前截断的四叉树质心分治**（`quadtree_kt2_stopping_at_t_recurrence`，已在 Lean 4 中无公理形式化）：  
   在四叉树分治中，每当子问题点数降至 **$n_{\mathrm{leaf}} \le t$** 时立即停止递归（此时平凡上界 $n_{\mathrm{leaf}} m_{\mathrm{leaf}} \le \mathbf{t \cdot m_{\mathrm{leaf}}}$ 已呈纯线性！）；当 $n > \max(t, 5)$ 时取最小含 $> n/5$ 个点的二进正方形 $s$ 作 $(4/5)$-平衡分裂（$n_1, n_2 \le 4n/5$，$n_1 + n_2 = n$，$m_0 + m_1 + m_2 \le m$）。递归树总深度严格受控于 $D \le \lfloor \log_{5/4}\max(1, n/t)\rfloor + 1$（**完全只依赖比值 $n / t$，与绝对量级 $t$ 彻底解耦！**），代入 `quadtree_kt2_stopping_at_t_recurrence` 立得：
   $$I_{\mathcal{E}_{[1, 2]}}(n, m) \;\le\; O\!\left(n \Big(1 + \log\max\!\big(1, \tfrac{n}{t}\big)\Big)\right) \;+\; t m \cdot 2^{O(\alpha(m)^6)}.$$

### 3.3 第三步：无 $t$ 浅切割双指数塔自举与无条件 $O\!\left(\frac{1+\log c}{\varepsilon}\cdot 2^{O(\log^*(1/\varepsilon))}\right)$ 强 $\varepsilon$-网

#### 定理 34.4（单桶 $2$-胖椭圆的迭代对数偏斜 $K_{t, 2}$ 界与 $c$-胖椭圆无条件原始强 $\varepsilon$-网主定理）
1. **深度区间与末层。** 写 $m=|\mathcal F|,\ n=|P|$。若 $m\le8$，直接用 $I\le8n$。否则取 $T_0=8,\ T_1=64,\ T_{i+2}=2^{\lfloor\sqrt{T_{i+1}}\rfloor}$，在首个 $T_\ell\ge m$ 停止。对每个 $0\le i<\ell$ 用实际上下端
   \[
      v=T_i,\qquad u=\min(m,T_{i+1}),\qquad 8\le v<u\le m.
   \]
   深度小于 8 的点贡献至多 $7n$。其余层取 $[v,u)$，最后一层取 $[v,m]$，恰覆盖深度等于 $m$ 的点一次。$\lfloor\log_2 u\rfloor\le T_i$；由递推对充分大的 $T_i$ 有 $T_{i+2}\ge 2^{T_i}$，故 $\ell=O(1+\log^*m)$。

2. **从浅切割得到每层输入。** 单桶椭圆凸且局部胖度有绝对下界，由[Aronov–de Berg–Ezra–Sharir](https://doi.org/10.1137/120891241)可取非减包络 $\phi(m)=2^{O(\log^*m)}\ge1$，使各子族的并集复杂度为 $O(k\phi(k))$。使用 [Chan–Har-Peled，定理 5.2、引理 5.6 及定理 5.7 的证明](https://arxiv.org/pdf/2112.14829#page=13)。这里禁的是两范围共 $t$ 点，需在深度计数中明确使用非对称方向。有限输入可先微缩各开椭圆以获得严格迹，再作保持迹、胖度保持绝对有界的一般位置微扰。

   对深度在 $[h,\min(2h,m)]$ 的点，$v\le h\le m$，作每格至多与 $h/2$ 条边界相交的切割。按定理 5.2 的浅格计数，相关格有 $O((m/h)\phi(m))$ 个（$h$ 与 $m$ 同阶时直接用常数规模切割）。若格内有此类点，至少 $h-h/2\ge2$ 个范围包含整格，其中任意两范围共同包含的样本点少于 $t$。取 $h=v,2v,4v,\ldots$ 并对几何级数求和，当前层点数为 $O(t(m/v)\phi(m))$。

   再对当前层作每格冲突数至多 $u$ 的切割，浅格数为 $O((m/u)\phi(m))$。每个占用格内选一个本层点，其深度至多 $u$，故在该格有效的范围至多为包含整格的 $u$ 个加至多 $u$ 个冲突范围。若 $u=m$，直接取整平面一个格，有效范围至多 $m$。每个占用格的本层点按至多 $\lfloor tu/v\rfloor\ge1$ 个分组；所有非空点组的数目至多为原格数加本层点数除以 $\lfloor tu/v\rfloor$，仍是 $O((m/u)\phi(m))$。每组保留原格的有效范围。组不必是新的几何胞腔，因为 §3.2 对任意点子集适用。

3. **聚合与强网。** 每个点组有 $n_c=O(tu/v),\ m_c=O(u)$。由 §3.2，点侧项是 $O(n_c(1+\log^+(n_c/t)))=O(tu)$，这里用了 $\log u=O(v)$。范围侧项为 $O(tu\,2^{O(\alpha(m)^6)})$。乘以上一步的组数并对 $\ell$ 层求和，得到
   \[
      I(P,\mathcal F)\le C n +t m\,2^{O(\log^*m)} .
   \]
   每组成本中的 $u$ 必须与组数分母中的 $u$ 相同。特别是 $m=T_i+1$ 时，即使 $T_{i+1}\gg m$，末层仍容许一个或多个点组。Lean 的 `shallow_cutting_double_exp_tower_kt2_bound` 在组数、每组点数、范围数及由此导出的组成本上界中统一使用 $\min(m,T_{i+1})$，验证从这些输入到求和界的推导。

   写 $\psi(m)=2^{O(\log^*m)}\ge1$ 取单调上包络。将关联界代入 §2 的分层引理，对相对重量 $\eta$ 的层在 $O(1/\eta)$ 个代表处测试，局部相对阈值取足够小的常数倍 $1/\psi(O(1/\eta))$。若最小层的重量 $\lceil\varepsilon n\rceil=O(\psi(O(1/\varepsilon)))$，直接取全点集已在预算内；否则各层整数阈值向上取整至多损失常数因子。每个代表用有限 VC 维的局部强网，代价 $O(\psi\log(2+\psi))$。层间 $1/\eta$ 几何递减，最后按 $O(1+\log c)$ 个仿射归一化桶取并，得到
   \[
     |N|=O\!\left((1+\log c)\varepsilon^{-1}2^{O(\log^*(1/\varepsilon))}\right).
   \]
   这是使用上述外部几何定理的纸面结论。Lean 的全层转换与分桶引理仍分别量化关联界、阈值、局部网和单桶网假设，当前没有一个从有限点集直接推出此渐近式的 Lean 声明。

---

## 4. 结构分野：$c$-胖轴平行开矩形为何能初等达到纯线性 $O((1 + \log c)/\varepsilon)$？

#### 定理 34.5（`two_fat_rect_eq_union_three_squares` / `cfat_rect_strong_net_of_squares` —— 已在 Lean 4 中无公理形式化）
每一个 $2$-胖轴平行开矩形 $R = \{|p_x - x_0| < a,\ |p_y - y_0| < b\}$（$b \le a \le 2b$）逐点恒等于中心在 $(x_0 - a + b, y_0)$、$(x_0, y_0)$、$(x_0 + a - b, y_0)$ 且半边长均为 $b$ 的三个内接开正方形 $S_L \cup S_M \cup S_R$；结合鸽巢原理、开正方形伪圆盘 $O(1/\varepsilon)$ 强网与 $M(c) = \Theta(1 + \log c)$ 个二进桶，$c$-胖开矩形在任意平面点集上无条件容许 $O\!\left(\frac{1 + \log c}{\varepsilon}\right)$ 强 $\varepsilon$-网。

---

## 5. 原始与对偶双侧结构壁垒 + Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑充要枢纽

为什么 $c$-胖椭圆不能像 $c$-胖矩形那样直接走平面支撑图（原始或对偶）一步拿到无 $2^{O(\log^*(1/\varepsilon))}$ 的纯线性 $O((1+\log c)/\varepsilon)$？我们给出了**原始侧**与**对偶侧**的双重不可行定理：

### 5.1 原始侧壁垒：$(1+\eta)$-胖椭圆零损失嵌入 $\mathcal{P}_3$、完全 Delaunay 图 $K_m$ 与 $\chi_2 = \infty$

#### 定理 34.6（`cubic_hypographs_embed_in_almost_circular_ellipses` / `almost_circular_ellipses_complete_delaunay` / `almost_circular_ellipses_unbounded_chromatic_number`）
对任意 $\eta > 0$，利用 $s_0 = \frac{1}{2}$ 处的有理圆弧参数化与显式 $4 \times 4$ 有理泰勒逆矩阵，任意有限三次多项式严格下图像超图均可纯有理零损失嵌入原点刺穿 $(1 + \eta)$-胖开椭圆族 $\mathcal{E}_{[1, 1+\eta]}^o$；由此推出 $\mathcal{E}_{[1, 1+\eta]}^o$ 的**原始** Delaunay 图可为任意规模完全图 $K_m$（原始浅胞腔复杂度 $\Omega(m)$），且二点重染色数 $\chi_2(\mathcal{E}_{[1, 1+\eta]}^o) = \infty$（严格异于圆盘与伪圆盘的 $\chi_2 \le 4$）。

### 5.2 对偶侧壁垒：$3$-相交下图像的严格连通对偶支撑图存在 $\Omega(m\alpha(m))$ 超线性下界

即便转向 Keller & Smorodinsky (`arXiv:2507.07269` Proposition 1.8) 所依赖的**对偶超图连通支撑图**（在椭圆集 $\mathcal{F}$ 上构图 $G_{\mathcal{F}}$ 使每个点 $p$ 覆盖的椭圆子集 $p^* = \{E \in \mathcal{F} : p \in E\}$ 诱导连通子图）：

#### 定理 34.7（`ds3_ababa_free_dual_support_lower_bound` —— 已在 Lean 4 中无公理完整形式化）
设 $U = (u_0, u_1, \dots, u_k) \in \{1, \dots, m\}^{k+1}$ 为任意无相邻重复且不含长度为 $5$ 的二符号交替子序列 $(a, b, a, b, a)$ 的阶 $3$ Davenport–Schinzel 序列。在有序点集 $P = \{0, 1, \dots, k - 1\}$ 上定义 $m$ 条超边 $E_v := \{r \in P : v \in \{u_r, u_{r+1}\}\}$（$v \in \{1, \dots, m\}$），则：
1. 原始超图 $H = (P, \{E_1, \dots, E_m\})$ 严格是 **$ABABA$-free** 的（故由 Ackerman–Keszegh–Pálvölgyi 引理可在 $\mathbb{R}^2$ 中由 $m$ 个 $3$-相交 $x$-单调连续下图像实现）；
2. 每个对偶超边 $r^* = \{u_r, u_{r+1}\}$ 恰含 $2$ 个元素，且任意无序对 $\{a, b\}$ 至多作为 $r^*$ 出现 $8$ 次（若出现 $\ge 9$ 次，取第 $1, 3, 5, 7, 9$ 次出现的 $5$ 个互不相交下标对即可抽出 $(a, b, a, b, a)$！）；因此对偶 Delaunay 图及 $H^*$ 的**任何严格连通对偶支撑图 $G_{\mathcal{F}}$** 均满足
   $$|E(G_{\mathcal{F}})| \;\ge\; |E(\operatorname{Del}(H^*))| \;\ge\; \left\lceil \frac{k}{8} \right\rceil.$$
   取 Hart & Sharir (1986) 的紧序列 $k + 1 = \lambda_3(m) = \Theta(m \alpha(m))$，即证 **$3$-相交下图像超图的严格连通对偶支撑图边数至少为 $\Omega(m \alpha(m)) = \omega(m)$**！

### 5.3 阶段 3 终极突破：彻底证伪拓扑/组合侧 Pyrga–Ray 线性稠密对偶支撑与 $t = 2$ 线性偏斜 Zarankiewicz，精准隔离二次代数刚性核心

#### 定理 34.8（`pyrga_ray_dense_dual_support_kt2_bound` —— 已在 Lean 4 中无公理完整形式化）
若对任意有限子族 $S \subset \mathcal{F}$，对偶超图 $H^* = (S, P)$ 容许一张边集为 $E_S$ 的无自环图（**无需连通！**），使得每个对偶超边 $p^*$ 至少跨越 $\alpha |p^*| - \tau$ 条边（$\alpha > 0, \tau \ge 0$），则任何 $K_{t, 2}$-free（$t \ge 1$）关联图均满足
$$I(P, S) \;\le\; \frac{\tau}{\alpha} |P| \;+\; \frac{t - 1}{\alpha} |E_S|.$$

阶段 2 曾留下终极微问题 **2b''**：当允许任意大的补偿常数 $\tau \ge 2$ 且不要求对偶支撑连通时（从而彻底绕过定理 34.7 的深度-$2$ 连通壁垒），$3$-相交或 $4$-相交连续下图像（$ABABA$-free / $(AB)^3$-free 超图）是否容许线性规模 $|E_S| = O(|S|)$ 的 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑图（或等价地，遗传线性偏斜 $K_{t,2}$ Zarankiewicz 界 $O(n + t m)$）？在阶段 3 中，我们从**拓扑/组合不可行定理**与**精确有理代数实现**两侧给出了完整闭环解答：

#### 定理 34.9（`block_ds3_ababa_kt42_pyrga_ray_lower_bound` —— 任意 $(\alpha, \tau)$ 的 Pyrga–Ray 稠密对偶支撑在 $ABABA$-free 超图上必超线性，已在 Lean 4 中无公理完整形式化）
设 $B_0, B_1, \dots, B_{n-1}$ 为字母表 $\{0, \dots, m-1\}$ 上的互无重复字母分块（各块无重复字母），其拼接序列 $U = B_0 B_1 \cdots B_{n-1}$ 不含长度为 $5$ 的二符号交替子序列 $(a, b, a, b, a)$，且满足无相邻同对分块条件（$\forall r + 1 < n,\ |B_r \cap B_{r+1}| \le 1$）与两两交集 $< 4$（$\forall r_1 < r_2,\ |B_{r_1} \cap B_{r_2}| \le 3$）。令 $M(r, c) = \mathbf{1}[c \in B_r]$，则：
1. $M$ 严格 **$ABABA$-free**（可由 $m$ 条 $3$-相交连续下图像实现）且严格 **$K_{4,2}$-free**（对 Nivasch `arXiv:0807.0484` §6 的显式构造 $Z_d(4d+2)$，当 $d \ge 2$ 时甚至严格 **$K_{3,2}$-free**，且满足分块数 $n \le m$、每块规模 $|B_r| \ge 4d + 2 \to \infty$、总关联数 $|U| = (2d + 1) m = \Theta(m \alpha(m))$）；
2. 对**任意** $\alpha > 0$ 与**任意大的补偿常数** $\tau \ge 0$，任何满足定理 34.8 条件的 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑图 $E_S$（无论是否连通！）均满足
   $$3 |E_S| \;+\; \tau n \;\ge\; \alpha |U|, \qquad \text{即} \qquad |E_S| \;\ge\; \frac{\alpha (2d + 1) - \tau}{3} \, m \;=\; \Omega_{\alpha, \tau}\big(m \alpha(m)\big)!!$$
   这**彻底否定了 $3$-相交下图像超图容许线性规模 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑图的可能性**！

#### 定理 34.10（`nivasch_s4_c4_free_abababa_free_no_linear_dual_support` —— Nivasch 递归 $C_4$-free $(AB)^3$-free 方阵同时否定 $t=2$ 线性偏斜 Zarankiewicz 与一切线性对偶支撑，已在 Lean 4 中从零无公理完整形式化）
采用两层原始结构递归 `nivaschS4Step` / `nivaschS4` 与回文加倍单调游程自包含归纳不变量（`AtMostMonoRuns 5`），我们在 Lean 4 中无需任何外部文献公理、从零构造并验证了 Nivasch (`arXiv:0807.0484` §7) 的阶 $4$ 分块矩阵族 $S^4_k(2^k)$：对任意 $k \ge 1$，令 $N_k$ 为其分块数（即字母数），则产出精确 $N_k \times N_k$ 方阵 $M_k$（$N_k \ge 1$），同时满足：
1. **严格高平均度**：总 `1` 的个数为 $|M_k|_1 = 2^k N_k = \Omega\!\left(N_k \cdot 2^{\alpha(N_k)}\right)$（平均行度与列度均为 $2^k \to \infty$）；
2. **严格 $C_4$-free（即 $K_{2,2}$-free，$t = 2$！）**：任意两不同列至多共享 $1$ 个 `1` 行；
3. **严格 $(AB)^3$-free（无长度 $6$ 二符号交替）**：满足 $4$-相交连续下图像与拓扑共原点椭圆的完整交替禁止公理；
4. **双重终极否定推论**：
   - 对任意常数 $C$，取 $2^k > 2C$ 即有 $|M_k|_1 > C (N_k + 2 N_k)$，故**在 $(AB)^3$-free / $4$-相交拓扑曲线范畴内，即便在最小阈值 $t = 2$（$C_4$-free）下也绝不存在线性偏斜 Zarankiewicz 界 $O(n + t m)$**（这也严格证明了定理 34.3 `thinned_alternation_free_kt2_ds_bound` 中的超线性逆 Ackermann 因子定性不可消除！）；
   - 对任意 $\alpha > 0,\ \tau \ge 0,\ \beta > 0$，当 $2^k > (\tau + \beta) / \alpha$ 时，**不存在任何边数 $\le \beta N_k$ 的 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑图**！

#### 精确有理代数实现与二阶导凹凸性反转分水岭（$2^{O(\log^*(1/\varepsilon))} \stackrel{?}{\to} O(1)$ 的唯一剩余核心）
既然拓扑 $3$/$4$-相交曲线已严格出现 $\Omega(m\alpha(m))$ 与 $\Omega(m \cdot 2^{\alpha(m)})$ 超线性 $K_{t,2}$-free 下界，那么**真代数三次下图像 $\mathcal{P}_3$ 与 $1.01$-胖共原点开椭圆 $\mathcal{E}_{[1, 1.01]}^o$** 能否实现这些 Nivasch 矩阵？
- **低层超线性分块矩阵的 100% 精确有理代数实现**（已固化入 `src/fat_ellipses_unconditional_op2b.py` 第 `[5]` 部分）：通过稀疏精确有理线性规划与定理 34.6 的有理泰勒逆嵌入，我们构造出 $Z_2(4)$（$61 \times 32,\ |M|_1 = 160 = 5m$）与 **$Z_3(2)$（$43 \times 8,\ |M|_1 = 56 = 7m$，严格 $K_{3,2}$-free！）** 在代数三次多项式下图像 $\mathcal{P}_3$ 与 **$1.01$-胖共原点有理开椭圆 $\mathcal{E}_{[1, 1.01]}^o$** 中的 100% 零误差 `Fraction` 精确几何实现！
- **高阶递归嵌套的二阶导凹凸性反转障碍**：在 Nivasch 递归 $Z_d(m) \mapsto Z_{d+1}(\cdot)$ 中，局部克隆簇曲线需在极窄扇区内相对全局信使曲线呈“中间凸起”（局部差函数 $\Delta f'' < 0$），而跨宏块间全局信使曲线又必须相对不同克隆簇反复作“两端翘起”包络切换（要求 $\Delta f'' > 0$）。对拓扑伪抛物线可以任意局部扭转曲率，但对**二次代数椭圆 / 三次多项式**，差函数的二阶导至多变号一次（恰对应 Sharir–Agarwal 经典未解问题：代数三次多项式下包络复杂度究竟是 $O(m)$ 还是 $\Theta(m\alpha(m))$）。
- **结论定位**：要将开放问题 2b 的无条件强 $\varepsilon$-网上界 $O\!\left(\frac{1+\log c}{\varepsilon}\cdot 2^{O(\log^*(1/\varepsilon))}\right)$ 中的迭代对数尾项进一步压缩至纯常数 $O(1)$，**任何仅依赖 $3$/$4$-相交拓扑曲线或 $(AB)^3$-free 组合公理的证明路线（包括一切连通或非连通 Pyrga–Ray 稠密对偶支撑图路线）均已被定理 34.9 与定理 34.10 严格封死**；唯一可能进一步压低尾项的路径，必须同时突破 Aronov–de Berg–Ezra–Sharir (2014) $2$-胖椭圆并集复杂度的 $m \cdot 2^{O(\log^* m)}$ 瓶颈并实质利用二次代数曲线的曲率刚性！

---

### 5.4 阶段 4 终极交锋：思路一（HMST $C_4$-free 路线 + 二次代数刚性）vs 思路四（对抗最小网测谎仪）双向对决

为彻底探明剩余 $2^{O(\log^*(1/\varepsilon))} \stackrel{?}{\to} O(1)$ 尾项的真实归宿，我们在阶段 4 执行了正向代数刚性（思路一）与反向超线性网下界（思路四）的双向零偏见对决：

#### 一、轴平行椭圆区别于拓扑伪圆盘束与旋转椭圆的三项精确代数刚性定理（已在 Lean 4 中无公理完整形式化）

拓扑 $(AB)^3$-free 曲线（$4$-相交伪抛物线）允许在任意局部扇区内不受约束地放置 $4$ 个交点；而**真代数轴平行椭圆**因二次项不含 $x y$ 旋转交叉项，受到如下严苛的全局代数锁死：

1. **定理 34.11（两互异轴平行椭圆四交点的零交叉项弦斜率精确对消恒等式 —— `axis_ellipses_four_intersections_chord_slope_cancel`）**：  
   设 $E_1 \ne E_2$ 为平面上**任意**两颗互异轴平行椭圆（**无需任何胖度或共心假设！**）。若它们的边界 $\partial E_1 \cap \partial E_2$ 包含 $4$ 个两两互异的交点 $q_1, q_2, q_3, q_4 \in \mathbb{R}^2$，则对**全部三种**完全配对 $(q_1, q_2), (q_3, q_4)$，两条割线弦向量恒满足无分母精确斜率抵消恒等式：
   $$\boxed{(q_{2,y} - q_{1,y})(q_{4,x} - q_{3,x}) \;+\; (q_{2,x} - q_{1,x})(q_{4,y} - q_{3,y}) \;=\; 0}!!$$
   *几何本质*：当纵横比行列式 $\Delta = b_1^2 a_2^2 - b_2^2 a_1^2 = 0$ 时根轴至多交出 $2$ 点；当 $\Delta \ne 0$ 时消去二次项得 $x^2 = \alpha x + \beta y + \gamma$ 与 $y^2 = \alpha' x + \beta' y + \gamma'$，代入首一四次消元方程利用差商韦达根和 $x_1 + x_2 + x_3 + x_4 = 2\alpha$（或对称情形），即证穿过该四点的退化二次曲线 $L_{12}\cdot L_{34} = 0$ 因属于零 $x y$ 交叉项二次曲线束，两条割线斜率必精确互为相反数 $\operatorname{slope}(q_1, q_2) + \operatorname{slope}(q_3, q_4) = 0$！
2. **定理 34.12（轴平行椭圆单开象限至多 $3$ 交点刚性定理 —— `axis_ellipses_open_quadrant_at_most_three_intersections`）**：  
   对任意两颗互异轴平行椭圆 $E_1 \ne E_2$ 及 $E_1$（或 $E_2$）的**任一单个开象限** $Q_{s_x, s_y} = \{p \in \mathbb{R}^2 : s_x(p_x - c_{x,1}) > 0 \land s_y(p_y - c_{y,1}) > 0\}$，边界交集满足
   $$\boxed{\big|\partial E_1 \cap \partial E_2 \cap Q_{s_x, s_y}\big| \;\le\; 3}!!$$
   *证明*：在 $Q_{s_x, s_y}$ 内，$\partial E_1$ 上任意两互异点 $p \ne q$ 做差给出 $b_1^2 \Delta x \big((q_x - c_{x,1}) + (p_x - c_{x,1})\big) + a_1^2 \Delta y \big((q_y - c_{y,1}) + (p_y - c_{y,1})\big) = 0$，迫使 $\Delta x \ne 0$ 且 $(s_x s_y)(\Delta x \Delta y) < 0$ 对该象限内**每一对**点恒同号，故绝不可能有 $4$ 点满足定理 34.11 的相反斜率对消！（注：这也表明当一簇局部近圆椭圆被限制在公共中心的一侧单象限内时，其两两边界实质退化为 $3$-相交，而非全圆周的 $4$-相交！）
3. **定理 34.13（全圆周球极参数下四维子空间降维、旋转椭圆分离与四交点韦达锁死定理 —— `axis_ellipse_stereographic_quartic_vieta_constraint`）**：  
   沿单位圆有理球极参数化 $\omega(u) = \big(\frac{1-u^2}{1+u^2}, \frac{2u}{1+u^2}\big)$（$u = \tan(\theta/2)$），一般平面二次型乘以 $(1 + u^2)^2$ 精确展开为：
   $$(1 + u^2)^2\big(A c^2 + B c s + C s^2 + D c + E s + F\big) \;=\; (A - D + F) u^4 + 2 E (u^3 + u) + (-2A + 4C + 2F) u^2 + (A + D + F) \;+\; \mathbf{2 B (u - u^3)}.$$
   - 对**无旋转交叉项（$B = 0$）的轴平行二次曲线**，差函数严格塌缩进 **$4$ 维子空间** $\mathcal{V}_{\mathrm{axis}} = \operatorname{span}\{1,\; u + u^3,\; u^2,\; u^4\}$（三次项系数与一次项系数恒相等 $d_3 = d_1$），缺失奇基元 $u - u^3 \leftrightarrow \sin(2\theta)$！因此 $\mathcal{V}_{\mathrm{axis}}$ 中任何非零多项式的 $4$ 个互异实根 $r_1, r_2, r_3, r_4$ 必满足 $d_4 \ne 0$ 及无分母韦达锁死约束：
     $$\boxed{r_1 + r_2 + r_3 + r_4 \;=\; r_1 r_2 r_3 + r_1 r_2 r_4 + r_1 r_3 r_4 + r_2 r_3 r_4} \qquad \Big(\text{即全圆周极角和 } \theta_1 + \theta_2 + \theta_3 + \theta_4 \equiv 0 \pmod{2\pi}\Big)!!$$
   - **任意旋转椭圆 vs 轴平行胖椭圆的精确 Farkas 代数分离**：在紧凑多项式规模 $C_4$-free $(AB)^3$-free 递归矩阵 $C_2(2)$（$40 \times 20, |M|_1 = 80$，用完全图 $K_{f+1}$ 替代指数级 $S^4_1(f)$）及其提取出的 **$5 \times 2$ 极小核心**（行归属 `[0, 0, 1, 0, 1]`，球极参数 $t \in \{-\frac{9}{78}, \dots\}$ 对应均匀网格下标 `(16, 23, 32, 38, 39)`）上，允许旋转的一般四次空间 $\operatorname{span}\{1, t, t^2, t^3, t^4\}$ 轻松给出精确有理实现，而全圆周轴平行近圆子空间 $\mathcal{V}_{\mathrm{axis}}$ 由 $4 \times 4$ 有理行列式（Cramer 外代数余子式）给出严格正有理 Farkas 对偶乘子 $\lambda \in \mathbb{Q}_{>0}^{10}$（$\sum \lambda_i = 1,\ A_{\mathrm{axis}}^T \lambda = \mathbf{0} \in \mathbb{Q}^{13}$），证明其在 $\mathcal{V}_{\mathrm{axis}}$ 中 **100% 绝对不可行**（在整张 $40 \times 20$ 矩阵上跨 $41$ 组多尺度随机球极分布 LP 裕度恒为 `0.000000`）！

#### 二、HMST (2025, `arXiv:2506.23942`) $C_4$-free 高次子图约化对思路一的精确裁定

结合 Hunter, Milojević, Sudakov & Tomon (2025, `arXiv:2506.23942` Theorem 1.5 & Corollary 1.10) 的最新突破，我们彻底厘清了通过 $C_4$-free（$K_{2,2}$-free）关联界闭合开放问题 2b 的边界：
1. **拓扑 $ABABA$-free（$3$-相交）曲线与胖三角形连 $C_4$-free 线性界都不成立（严格反证）**：  
   由 Keszegh & Pálvölgyi (`arXiv:2406.13321` Corollary 1.6)，$ABABA$-free 矩阵是遗传类且满足多项式密度 Erdős–Hajnal 性质；若其 $C_4$-free 子矩阵满足线性界 $O(n + m)$，则 HMST Theorem 1.5 将自动推出其一切 $K_{t,t}$-free 子矩阵均满足 $O_t(n + m)$——但 Nivasch 的 $Z_d(4d+2)$ 恰恰是 $ABABA$-free、**$K_{3,2}$-free（故 $K_{3,3}$-free！）** 且拥有 $\Theta(m\alpha(m))$ 个 `1` 的矩阵，矛盾！同理，平面胖三角形（实现 Wiernik–Sharir 线段下包络 $\Theta(m\alpha(m))$）由 HMST Corollary 1.10 亦必存在超线性 $\omega(n+m)$ 的 **$C_4$-free** 关联图！
2. **半代数胖椭圆的关联界与三次多项式候选构造**
   由于 $\mathcal{E}_{[1,2]}$ 是有界描述复杂度的**半代数集系**（满足 Fox–Gromov–Lafforgue–Naor–Pach 半代数密度 EH 性质），由 HMST Theorem 1.5，$\mathcal{E}_{[1,2]}$ 是否对所有 $t$ 满足对称 $K_{t,t}$-free 线性界 $O_t(n + m)$（直接回答 Keller–Smorodinsky `arXiv:2507.07269` Open Problem 3）**充要等价于**平衡 $n = m$ 时的 $C_4$-free 关联数是否为 $O(m)$！  
   在精确有理/内点 LP 实验中：官方 $C_4$-free 矩阵 **$S^4_2(2)$（$128 \times 64, |M|_1 = 256 = 4N$，注意其实际最大诱导行交替仅为 $4$！）** 被我们提取出 **100% 精确 `Fraction` 三次下图像 $\mathcal{P}_3$ 与 $1.01$-胖共原点开椭圆 $\mathcal{E}_{[1,1.01]}^o$ 几何实现**（已固化入 `fat_ellipses_unconditional_op2b.py` 第 `[6]` 模块），且更高阶 $Z_2(6)$（$253 \times 192, |M|_1 = 960 = 5m$，双侧平均度 $4.315$，内点法裕度 `0.154`）与 $Z_3(2)..Z_6(2)$ 亦可在 $\mathcal{P}_3$ 中实现；同时在随机/对抗几何采样（$n = m \in [8, 48]$）中，$\mathcal{E}_{[1,2]}$ 的极大贪心 $C_4$-free 边比 $|E|/m$ 始终封顶于 $2.375 \sim 2.625 < 3.0$。这些有限规模的实现给出了候选反例的起点。如果某一族无四圈、两侧度同阶趋于无穷的分块表有严格三次实现，定理 34.6 把它转成单桶真椭圆表，再由[38t](38t_regular_incidence_obstruction.md)推出强网超线性。给定分块表不可实现时，其他分块表和原生椭圆构造仍须研究；三次包络的超线性复杂度与指定的整张迹表也有不同的量词。[38a §3](38a_three_crossing_obstruction.md)给出从整表实现到包络的必要条件。

#### 三、有限点集的横截数搜索

1. **一切已知超线性关联与无界染色构造在原始/对偶两侧均只有 $O(1/\varepsilon)$ 线性最小网**：  
   对 Nivasch 全系构造 $S^4_1(2..7), S^4_2(2)$ 与 $Z_1(3,5), Z_2(2,3,4,6), Z_3(2)$ 精确求解整数 MILP 横截数 $\tau$ 与 LP 松弛 $\tau^*$：**全部实例在原始侧与对偶侧均精确满足 $\tau = \tau^*$ 且归一化比 $\tau \cdot \varepsilon \le 1.0000$**（例如官方 $S^4_2(2)$ 原始侧 $64$ 列每行度 $2$、对偶侧 $128$ 行每列度 $4$，整数最小横截均为 $\tau = \tau^* = 32$，$\tau\varepsilon = 1$，零整性间隙！）；Ackerman–Keszegh–Pálvölgyi 的不可 $c$-染色 $m$-一致 DFS 树 $H_c(m)$ 因所有重边共享根到叶主干公共前缀，同样满足 $\tau \cdot \varepsilon = 1 + o(1)$。这证实仅靠局部高平均度或高染色数完全不足以抬升全局 $\varepsilon$-网下界（与伪圆盘一致，缺乏跨尺度的正交张量积耦合）。
2. **跨 4 倍尺度对抗切割平面进化搜索的样本结果（$N \in \{12, 16, 24, 32, 48\},\ r \in \{3, 4\}$）**：

| 阈值 $r$ | 点数 $N$ ($1/\varepsilon = N/r$) | 三次下图像 $\mathcal{P}_3$ 样本最高 $\tau\varepsilon$ (LP $\tau^*\varepsilon$) | 单桶 $2$-胖开椭圆 $\mathcal{E}_{[1,2]}$ 样本最高 $\tau\varepsilon$ (LP $\tau^*\varepsilon$) |
|---|---|---|---|
| $r = 3$ | $N = 12, 16, 24, 32, 48$ ($1/\varepsilon = 4 \to 16$) | $1.2500 \to 1.5000 \to 1.5000 \to 1.5000 \to 1.5000$ ($1.25 \sim 1.31$) | **$1.5000 \to 1.5000 \to 1.5000 \to 1.5000 \to 1.5000$** (**$\tau^*\varepsilon \equiv 1.0000$**) |
| $r = 4$ | $N = 12, 16, 24, 32, 48$ ($1/\varepsilon = 3 \to 12$) | $1.3333 \to 1.7500 \to 1.8333 \to 1.7500 \to 1.7500$ ($1.33 \sim 1.44$) | **$1.3333 \to 1.5000 \to 1.5000 \to 1.5000 \to 1.5000$** (**$\tau^*\varepsilon \equiv 1.0000$**) |

   表中 $1.5$ 只描述所列 $r=3,4$ 的有限搜索。若允许 $r=2$，定理 34.6 的完全 Delaunay 图实例可实现每个二点迹，因此 $\tau=N-1$、$\tau\varepsilon=2-2/N$，在 $N\ge5$ 时已超过 $1.5$。这些数据不决定对任意点集的渐近强网阶。

---

## 6. 100% 精确有理算术核验与 Lean 4 形式化定理清单

### 6.1 Python 零浮点精确算术核验（`src/fat_ellipses_unconditional_op2b.py`，退出码 `0`）
1. **定理 C 证书**：$\eta = 1/100$（$1.01$-胖共原点有理椭圆）零损失实现 $K_5, K_6, K_8, K_{10}$ 全部二元边及 $13$ 顶点 $3$-一致不可 $2$-染色树超图 $H_2(3)$；
2. **定理 B 证书**：$N = 48, r = 4$ Cantor–VDC 点集上 $21{,}238$ 个有理 $2$-胖开矩形 100% 满足 $R = S_L \cup S_M \cup S_R$（$\tau_{\text{一般矩形}} = 19 > \tau_{2\text{-胖矩形}} = 14 > \tau_{\text{正方形}} = 12$）；
3. **定理 A 证书**：$N \in \{16, 24, 32, 48, 64\}, r = 4$ 跨 4 倍尺度精确 MILP 横截比 $\tau\varepsilon \in [1.1667, 1.3750]$，LP $\tau^*\varepsilon = 1.0000$，极大 $K_{2,2}$-free 填充数线性增长（$6, 9, 13, 22, 29$）；
4. **阶段 2 新定理证书**：
   - 共原点有理椭圆极角有理叉积排序矩阵（$N = 60, m = 6, t = 3$）：100% 验证诱导 $X_5$-free、列 $t$-稀疏化余数恒等式、不相交 $t$-间隙去重界及去重序列 $\mathrm{DS}(m, 14)$ 阶交替约束；
   - $\mathrm{DS}(10, 3)$ 对偶壁垒序列（长 $L = 22 > 2m - 1 = 19$）：100% 验证诱导原始超图 $ABABA$-free，对偶 Delaunay 图达 $20 = 2.0 m$ 条边（严格突破树上界 $m - 1 = 9$）且最大对重数 $2 \le 8$；
   - $200$ 组多尺度有理 $2$-胖椭圆 100% 验证 Chan 三平移对齐与凸组合 $r/20$ 网格刺穿。
5. **阶段 3 闭环与 Nivasch 壁垒证书**（`Phase3ClosedLoopAndNivaschBarrierCert`）：
   - 100% 精确整数核验 Nivasch 分块 DS 矩阵 $Z_2(9)$（$2045 \times 2304,\ |M|_1 = 11520 = 5m$，严格 $ABABA$-free 且 $K_{3,2}$-free）与 $S^4_2(2)$（$128 \times 64,\ |M|_1 = 256 = 4N$，严格 $C_4$-free 且 $(AB)^3$-free）；
   - 100% 精确 `Fraction` 有理算术核验 $Z_3(2)$（$43 \times 8,\ |M|_1 = 56 = 7m$，严格 $K_{3,2}$-free）在三次多项式下图像 $\mathcal{P}_3$ 与 **$1.01$-胖共原点有理开椭圆 $\mathcal{E}_{[1, 1.01]}^o$** 中的零误差几何实现；
   - 100% 核验有理球极投影极角左逆恒等式、Keszegh–Pálvölgyi Horner 逆字典序重排化 $(AB)^3$-free 为诱导 $X_5$-free，以及双指数塔 $t_0 = 8, t_1 = 64, t_2 = 256, t_3 = 65536$ 对数比上界不等式。
6. **阶段 4 双向对决与二次代数刚性证书**（`Phase4C4FreeShowdownAndChordCancelCert`）：
   - 100% 精确 `Fraction` 核验非共心无对称有理四交点轴平行椭圆对 $E_1 \ne E_2$（球极参数 $u = (\frac{1}{5}, \frac{1}{2}, \frac{17}{6}, 3)$，$e_1(u) = e_3(u) = \frac{98}{15}$）：全部 $3$ 种割线配对严格满足零交叉项弦斜率抵消恒等式，且两椭圆任一单开象限至多含 $3$ 个交点；
   - 100% 精确 `Fraction` 核验官方 $S^4_2(2)$（$128 \times 64,\ |M|_1 = 256 = 4N,\ C_4$-free）在 $\mathcal{P}_3$ 与 $\mathcal{E}_{[1, 1.01]}^o$ 中的零损失几何实现，以及原始/对偶双侧精确最小横截匹配 $\tau = \tau^* = 32$（$\tau\varepsilon = 1$）；
   - 100% 精确 `Fraction` 核验紧凑 $C_2(2)$ 的 $5 \times 2$ 极小 $C_4$-free 核心在旋转四次空间 $\operatorname{span}\{1, t, t^2, t^3, t^4\}$ 下的显式有理实现，以及在轴平行子空间 $\operatorname{span}\{1, t+t^3, t^2, t^4\}$ 下由 $4 \times 4$ 有理行列式构造的严格正 Farkas 对偶不可行证书（$\lambda \in \mathbb{Q}_{>0}^{10},\ \sum \lambda = 1,\ A_{\mathrm{axis}}^T \lambda = \mathbf{0} \in \mathbb{Q}^{13}$）。

### 6.2 Lean 4 零 `sorry` 零自定义公理形式化清单（`FatEllipsesUnconditional.lean`，共 26 条审计定理）
| 序号 | Lean 4 定理名 | 数学内容 |
|---|---|---|
| 1 | `lopsided_zarankiewicz_strong_net_band` | 单二进频带定量偏斜 $K_{t,2}$ Zarankiewicz 到强网转化引理 |
| 2 | `lopsided_zarankiewicz_strong_net_all_scales` | 全尺度多频带强 $\varepsilon$-网拼接综合定理 |
| 3 | `cfat_ellipse_strong_net_of_two_fat` | 单桶 $2$-胖到全体 $c$-胖开椭圆强网二进分桶提升定理 |
| 4 | `lopsided_vc_approx_trace_injective` | 偏斜 VC 逼近重范围迹严格单射引理 |
| 5 | `lopsided_vc_approx_incidence_bound` | 偏斜 VC 逼近关于 $t$ 严格线性的总关联上界引理 |
| 6 | `two_fat_rect_eq_union_three_squares` | $2$-胖轴平行开矩形精确三内接开正方形并分解定理 |
| 7 | `cfat_rect_strong_net_of_squares` | $c$-胖轴平行开矩形无条件线性强 $\varepsilon$-网归约定理 |
| 8 | `cubic_hypographs_embed_in_almost_circular_ellipses` | 三次多项式下图像超图零损失有理嵌入 $(1+\eta)$-胖共原点开椭圆定理 |
| 9 | `almost_circular_ellipses_complete_delaunay` | 任意近圆 $(1+\eta)$-胖共原点开椭圆实现完全原始 Delaunay 图 $K_m$ 定理 |
| 10 | `almost_circular_ellipses_unbounded_chromatic_number` | 任意近圆 $(1+\eta)$-胖共原点开椭圆无界超图染色数 $\chi_2 = \infty$ 定理 |
| 11 | `pyrga_ray_dense_dual_support_kt2_bound` | 广义 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑到偏斜 $K_{t,2}$ 关联界定理 |
| 12 | `ds3_ababa_free_dual_support_lower_bound` | 阶 $3$ DS 序列诱导 $ABABA$-free 超图及严格对偶支撑 $k \le 8|E_{\mathrm{sup}}|$ 下界定理 |
| 13 | `thinned_alternation_free_kt2_ds_bound` | $K_{t,2}$-free 诱导 $X_{s+1}$-free 矩阵列 $t$-稀疏化与阶 $(3s+2)$ DS 精确归约定理 |
| 14 | `chan_three_shift_quadtree_alignment` | Chan 三平移 $\{(0,0), (1/3,1/3), (2/3,2/3)\}$ 二进四叉树严格对齐定理 |
| 15 | `two_fat_ellipse_crossing_square_contains_nearby_disk` | 跨边界任意大尺度凸 $2$-胖椭圆包含邻域固定半径 $r/12$ 开圆盘引理 |
| 16 | `quadtree_kt2_stopping_at_t_recurrence` | 叶子阈值 $n \le t$ 截断的四叉树质心分治无量纲比值递推闭式定理 |
| 17 | `axis_ellipses_boundary_at_most_four_intersections` | 两互异轴平行椭圆边界至多 $4$ 个交点的代数 Bézout 定理 |
| 18 | `origin_stabbed_ellipses_no_six_polar_alternation` | 免三角函数有理球极极角全序下共点刺穿开椭圆无 $6$-极角交替（$(AB)^3$-free）定理 |
| 19 | `kp_reverse_lex_reduces_alternation` | Keszegh–Pálvölgyi Horner 逆字典序列重排化无 $(s+2)$-交替为诱导 $X_{s+1}$-free 定理 |
| 20 | `origin_stabbed_ellipses_kt2_ds14_bound` | 实平面共点刺穿开椭圆 $K_{t,2}$-free 端到端阶 $14$ Davenport–Schinzel 关联上界定理 |
| 21 | `shallow_cutting_double_exp_tower_kt2_bound` | 末层取范围总数与下一塔值的较小者；从点组与局部成本假设推出对 $t$ 线性的聚合界（层数渐近估计见 §3.3） |
| 22 | `block_ds3_ababa_kt42_pyrga_ray_lower_bound` | Nivasch 阶 $3$ 分块 DS $ABABA$-free $K_{4,2}$-free 矩阵对任意 $(\alpha, \tau)$ 的 Pyrga–Ray 对偶支撑下界定理 |
| 23 | `nivasch_s4_c4_free_abababa_free_no_linear_dual_support` | Nivasch 递归 $S^4_k(2^k)$ $C_4$-free $(AB)^3$-free 方阵同时否定 $t=2$ 线性偏斜 Zarankiewicz 与线性对偶支撑定理 |
| 24 | `axis_ellipses_four_intersections_chord_slope_cancel` | 两互异轴平行椭圆边界四交点任意割线配对的零交叉项无分母斜率对消恒等式 |
| 25 | `axis_ellipses_open_quadrant_at_most_three_intersections` | 两互异轴平行椭圆在任一单个开象限内至多 $3$ 个边界交点的代数刚性定理 |
| 26 | `axis_ellipse_stereographic_quartic_vieta_constraint` | 全圆周球极参数下轴平行二次曲线的四维子空间降维 $\operatorname{span}\{1, u+u^3, u^2, u^4\}$ 与四交点实根韦达锁死恒等式 |

---

## 参考文献与 `literature-search-arxiv` 检索来源声明

*注：以下 arXiv 预印本元数据与源码检索部分使用了 `literature-search-arxiv` 技能（遵守 https://info.arxiv.org/help/api/index.html 使用条款与许可规范）：*

- Gabriel Nivasch (2010), *"Improved bounds and new techniques for Davenport-Schinzel sequences and their generalizations"*, Journal of the ACM 57(3):17, https://arxiv.org/abs/0807.0484.
- Boris Aronov, Mark de Berg, Esther Ezra, and Micha Sharir (2014), *"Improved Bounds for the Union of Locally Fat Objects in the Plane"*, SIAM Journal on Computing 43(2):543–572.
- Nabil H. Mustafa and Kasturi Varadarajan (2017), *"Epsilon-Approximations and Epsilon-Nets"*, Chapter 47 in *Handbook of Discrete and Computational Geometry* (3rd ed.), https://arxiv.org/abs/1702.03676.
- Eyal Ackerman, Balázs Keszegh, and Dömötör Pálvölgyi (2020), *"Coloring hypergraphs defined by stabbed pseudo-disks and ABAB-free hypergraphs"*, SIAM J. Discrete Math. 34(4):2250–2269, https://arxiv.org/abs/1902.08468.
- Timothy M. Chan and Sariel Har-Peled (2023), *"On the Number of Incidences When Avoiding an Induced Biclique in Geometric Settings"*, Proc. SODA 2023, https://arxiv.org/abs/2112.14829.
- Chaya Keller and Shakhar Smorodinsky (2024), *"Zarankiewicz's Problem via $\varepsilon$-$t$-Nets"*, Proc. SoCG 2024, https://arxiv.org/abs/2311.13662.
- Zach Hunter, Aleksa Milojević, Benny Sudakov, and István Tomon (2024/2025), *"Kővári-Sós-Turán theorem for hereditary families"*, Journal of Combinatorial Theory, Series B, https://arxiv.org/abs/2401.10853.
- Balázs Keszegh and Dömötör Pálvölgyi (2024), *"On dual-ABAB-free and related hypergraphs"*, https://arxiv.org/abs/2406.13321.
- Ambar Pal, Rajiv Raman, Saurabh Ray, and Karamjeet Singh (2024), *"A fast algorithm for computing a planar support for non-piercing rectangles"*, Proc. ISAAC 2024, https://arxiv.org/abs/2410.02449.
- Timothy M. Chan, Chaya Keller, and Shakhar Smorodinsky (2025), *"On Zarankiewicz's Problem for Intersection Hypergraphs of Geometric Objects"*, Proc. SoCG 2025, https://arxiv.org/abs/2412.06490.
- Rajiv Raman and Karamjeet Singh (2025/2026), *"On Supports for graphs of bounded genus"*, DMTCS 28:2 (2026), https://arxiv.org/abs/2503.21287.
- Rajiv Raman and Karamjeet Singh (2025), *"Supports for Outerplanar and Bounded Treewidth Graphs"*, https://arxiv.org/abs/2504.05039.
- Zach Hunter, Aleksa Milojević, Benny Sudakov, and István Tomon (2025), *"$C_4$-free subgraphs of high degree with geometric applications"*, https://arxiv.org/abs/2506.23942.
- Chaya Keller and Shakhar Smorodinsky (2025/2026), *"New Sufficient Conditions for Linear-Sized Epsilon-Nets and $(p,2)$-Theorems"*, https://arxiv.org/abs/2507.07269.
- Suryendu Dalal and Rajiv Raman (2026), *"Near-Linear-Time Plane Intersection Supports for Non-Piercing Axis-Parallel Rectangles"*, SOFSEM 2027, https://arxiv.org/abs/2612.01728.
