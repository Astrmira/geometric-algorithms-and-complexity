# 笔记 33　原七项研究问题与历史路线

> **2026-12-13**　[当前全部研究方向](132_research_frontiers.md) · [七项与三条主线的对照](132_research_frontiers.md#crosswalk) · [证据和复核范围](55_research_review_guide.md) · [按主题查笔记](research_sources.md)
> §2 按原题编号记录最新回答。§1、§3 和 §4 保留研究形成过程，其中的阶段性判断、旧常数、论文筹划和早期形式化清单不代表现状。
> - 原七项中六项有答案。第 7 项高维部分已答，剩余[欧氏三维精确间隙](132_research_frontiers.md#a4)。
> - [自由三维球共用点集](132_research_frontiers.md#c1)、[精度](132_research_frontiers.md#c2)、[多套样本](132_research_frontiers.md#c3) 是后续加强，逐门槛的单对数问题已经解决。
> - [椭圆有限轴比集](132_research_frontiers.md#c4)、[球迹遗漏数](132_research_frontiers.md#c5)、[刻面横截](132_research_frontiers.md#c6)、[包络和表实现](132_research_frontiers.md#c7) 各有后续问题。
> - 更早的 ANN、导航预算与复杂性问题见 [A1–A5](132_research_frontiers.md#a1) 和 [B1–B5](132_research_frontiers.md#b1)。

---

## 1. 历史基线（截至笔记 32）

针对三维欧氏有界开球原始集系（**Primal 3D Balls $\mathcal{B}_3$**），截至笔记 32 的精确渐近与有限极值坐标如下：

$$\liminf_{\varepsilon\downarrow0}\frac{\varepsilon F_{\mathcal B_3}(\varepsilon)}{\ln\ln(1/\varepsilon)}\ge1,\qquad F_{\mathcal B_3}(\varepsilon)=O\!\left(\varepsilon^{-1}\log(1/\varepsilon)\right).$$

笔记 32.2b 当时只得到双对数下界。此后 [36x](36x_multiscale_triangle_packing.md) 解决单对数阶，[108](108_interval_switches.md) 给出准确首项。

### 1.1 已拿下的单调攀升圣杯 $\tau\varepsilon = \frac{40}{19} \to \frac{15}{7} \to \frac{54}{25} = 2.16$ 意味着什么？
- **有限实例。** 三个构造分别给出 $40/19,15/7,54/25$，均有精确分数匹配证书。此处用至少 $r$ 个样本点的重球及 $\varepsilon=r/N$。将最后一个构造平移复制，给出 $\varepsilon=6/(25t)$ 上的常数下界 $54/25$。四维富维面的统一计数常数已改为 $8$；该计数不推出所有 $n,\varepsilon$ 上的线性强网。
- **渐近目标。** 要得到单对数下界，需要让 $\varepsilon\tau$ 以 $\Omega(\log(1/\varepsilon))$ 增长。若要对所有充分小的 $\varepsilon$ 作结论，还需覆盖这些尺度。重复同一固定比例的下界证书不能证明该增长。

### 1.2 早期下界方法的限制及保留的构型问题
经过笔记 25–32 与独立核验脚本 [exp29b_local_ball_traces.py](../experiments/exp29b_local_ball_traces.py) 的地毯式排查，现有两大下界证明机器在 $\mathcal{B}_3$ 上的卡口已精确锁定：

1. **概率抽样修改法卡口（Hoshen–Samotij 2026 + 笔记 29 定理 29.1 去 $\log|V|$ 截断定理）**：
   - 定理 29.1 已证：在定理 29.1 的近似正则性、规模及保留率条件下，若能在 $\mathbb{R}^3$ 中构造 $N$ 点集，使其**有界共度（$\Delta_2 \le L = O(1)$）的 $r$-元开球子超图平均度**达到 $d(\mathcal{H}) \ge e^{C r}$（在 $r = \Theta(\log N)$ 时即需多项式平均度 $d(\mathcal{H}) = N^\delta$），即可一步证出 $\Omega(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon})$（而超图容器法已被定理 30.1 的 $k$-影空阈值屏障证实在 $k \ge 2$ 时严格弱于概率修改法）。
   - **几何障碍**：平面直线在 $\sqrt{N}\times\sqrt{N}$ 格点上有丰富的互不共线斜率族，给出 $d(\mathcal{H}) \approx N / r^2$；而三维球在二维 Clifford 环面上仅有 $d(\mathcal{H}) = \Theta(\log N)$（仅够支撑 $e^{Cr} \le \log N \implies r = \Theta(\log\log N)$），铺向三维体积壳层又触发**度数坍缩悖论**（定理 30.2：唯一纵横比角 $\Phi$ 被迫同时承担壳层纬度定位，线性度反而跌回 $O(1)$）。目前**本工作区尚未给出有界共度平均度超过 $\Theta(\log^2 N)$ 的三维球点云构造**。
2. **组合分层树卡口（Pach–Tardos 2013 + 笔记 29–30 护城河坍缩与 7 点粘合悬念）**：
   - 四维半空间 $\mathcal{H}_4$ 依靠径向范数自由伸缩实现了任意深度 $d$ 的三元错排树 $R(c, d, r)$；压到 $\mathbb{S}^3$ / $\mathbb{Q}^3$ 后，受 **$\mathbb{S}^3$ 纬度凹性墙**与**有界跳层护城河坍缩定理**（定理 30.3：跨层间隔 $\le G$ 的全部边可被大小 $\le G/\varepsilon$ 的周期护城河一网打尽）夹击。
   - **最新微光（笔记 29 修订版）**：在 5 层 135 点实例 $R(3, 4, 3)$（共 `621` 条三元边）上，**任取至多 6 个点，全部 `621` 条边留下的局部迹都能在有界三维开球上实现**！这意味着一切 $\le 6$ 点的局部 Radon 论证都无法否决该 5 层实例；若局部不可实现障碍存在，至少需要 **7 个点**的跨子集坐标相容性冲突。
3. **必须正视的颠覆性可能——双向悬案（Truth Verdict）**：
   - 笔记 32.4 的有限分离表只比较能实现的标号超图。这些严格包含不决定各族最小网的增长阶。
     $$\mathcal E_{\mathrm{axis}}\subsetneq\mathcal B_3\subsetneq\mathcal C(S^3)\subsetneq\mathcal H_4.$$
   - 二维轴平行矩形与三维轴平行箱的强网阶均为 $\Theta(\varepsilon^{-1}\log\log(1/\varepsilon))$，四维轴平行箱已可达单对数阶。可分别对照 [Aronov、Ezra 与 Sharir 的上界](https://epubs.siam.org/doi/abs/10.1137/090762968) 和 [Pach 与 Tardos 的下界](https://arxiv.org/abs/1012.1240)。这些比较不决定轴平行椭圆或三维球的精确阶。

---

## 2. 七个研究问题及其当前状态

记 $R=1/\varepsilon$，$\alpha$ 为逆 Ackermann 函数。项目题号与 [Mustafa–Varadarajan 手册 §47.6](https://arxiv.org/pdf/1702.03676#page=21) 的题号分开。下表以原问题的量词判定是否已答，详情见 [55](55_research_review_guide.md#L19)。

### 2.1 几何强网、弱网与尺度

| 项目编号 | 原问题 | 已有回答 | 依据 | 仍可推进 |
|---|---|---|---|---|
| 1（手册 5） | 三维球原始强网精确阶 | $\Theta(R\ln R)$，允许按门槛选点集 | [36x](36x_multiscale_triangle_packing.md)、[49](49_congruent_balls_tangent_to_a_line.md)、[108](108_interval_switches.md) | [共用样本](132_research_frontiers.md#c1)、[短坐标](132_research_frontiers.md#c2) |
| 2 | 2a 一般轴平行椭圆的精确阶。2b 固定胖度能否线性 | 2a 为 $\Theta(R\ln R)$。2b 单一轴比线性，固定正宽有界区间为 $\Theta(R\alpha(R))$，否定一般线性猜想 | [36x](36x_multiscale_triangle_packing.md)、[38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)、[38jw](38jw_single_ratio_and_exact_finite_extrema.md) | [有限轴比集与精度](132_research_frontiers.md#c4)、[可实现词](132_research_frontiers.md#c7) |
| 3（手册 3） | 轴平行矩形弱网是否线性 | 是。最坏规模为 $\Theta(R)$，加权上界为 $74R$ | [53](53_rectangle_piercing_and_weak_nets.md) | [对偶矩形的样本套数](132_research_frontiers.md#c3) 另计 |
| 4（手册 4、6） | 半空间首项系数及同一组互异点对所有有效门槛的存在性 | 固定 $d\ge4$ 的系数为 $\lfloor d/2\rfloor-1$，排除 $d/2$。四维单位球已满足全门槛存在性 | [44](44_halfspace_leading_constants.md)、[108](108_interval_switches.md)、[93](93_fixed_sequence_unit_balls.md) | [指定三维](132_research_frontiers.md#c1) 仍开放 |

### 2.2 有限极值和导航整数间隙

| 项目编号 | 原问题 | 已有回答 | 仍可推进 |
|---|---|---|---|
| 5 | 三点门槛下是否总能用 $\lfloor 2N/3\rfloor$ 点命中 | 十点见证 $7>6$ 否定。另有 $N-H_N=\Theta(\sqrt N)$，见 [77](77_grid_corner_triples.md) | [16–19 点与遗漏数首项](132_research_frontiers.md#c5) |
| 6 | $r\in\{6,7,8,10,12\}$、$6\le N/r\le15$ 的高门槛窗口内能否使 $\tau r/N>3$，固定有理 $N/r=R$ 的归一化上确界随 $R$ 怎样增长 | [54](54_moment_curve_clusters.md) 的 $(N,r,\tau)=(66,10,20)$ 给 $100/33$。[45](45_joint_sample_threshold_bounds.md) 给 $\Theta(1+\ln R)$ | [门槛过渡](132_research_frontiers.md#c5) |
| 7 | 欧氏自诱导覆盖的高维阶与三维精确常数 | [111](111_navigation_leading_terms.md) 给 $g_1(\mathbb R^d)\sim(d/2)\ln\kappa(d)=\Theta(d^2)$。[114](114_navigation_records.md) 给 $33/14\le g_1(\mathbb R^3)\le4.90$ | **部分回答**。[三维问题](132_research_frontiers.md#a4) |

---

## 3. 早期五条研究路线及其后续去向（原方案存档）

### 路线一　三点球迹的后续极值

三维有界开球在 $N$ 点集、阈值 $r=3$ 上的最坏最小网记为 $H_N$。九点与十点的精确值分别为 $6$ 和 $7$。两组整数点集、精确球迹和核验方法已收入[独立成稿](../paper/focs26_3d_balls_eps_nets.tex)。九点排除了 $\tau<2N/3$，十点也排除了 $\tau\le\lfloor2N/3\rfloor$；无需再搜索这两个规模来判定原猜想。

十一点起普遍至多 $N-4$，到十五点均取等。后续从 [16 点的符号障碍](62_sixteen_sign_obstruction.md) 开始，见 [C5](132_research_frontiers.md#c5)。

---
### 路线二　高门槛的有限窗口与极值比较
**现状**　原窗口目标由 [54](54_moment_curve_clusters.md) 完成。下列内容保留当时的候选搜索方法。

- **为何 $N=25, r=6$ 的 $2.16$ 远非终点？**
  在 `PTS_Z3_N25_R6` 中，尺度比 $N/r=25/6$。拟选 $r\in\{6,7,8,10,12\}$ 和 $N/r\in[6,15]$，在有限预算内寻找归一化横截数超过 2.5 或 3 的可复核实例。这个窗口是搜索选择。
- **突破 $N \in [42, 120]$ 算力墙的三项引擎升级**：
  1. **横截数直导（最小网全歼）搜索目标**：采纳兄弟 Agent 在 64 点 `1142` 球迹核验中提炼的黄金准则——绝不盲目追求总球迹条数 $|E|$，而是每轮维护当前全部最小网族 $\mathcal{M}_k = \{S \subseteq P : |S| \le k_{\mathrm{budget}},\ S \text{ 命中当前 } E\}$（等价于其补集阻碍独立集池 $\mathcal{I}_k = \{P \setminus S : S \in \mathcal{M}_k\}$），在 $\mathbb{S}^3$ 上驱动点坐标与杀手球法向**最大化对剩余存活最小网的同时击穿率**；
  2. **局部子集惰性分片提取（Lazy Blocker Shattering）**：在梯度进化迭代期内，无需对全集 $N = 80$ 暴力枚举全部 $\binom{80}{4} = 1.58\times 10^6$ 个四面体——只需在每个活跃阻碍集 $I_m$（$|I_m| = N - k_{\mathrm{budget}} \approx 0.7 N$）的局部邻域四元组上提取切入 $I_m$ 的 $r$-球；仅当预算可行性告破后再在量化后的 $\mathbb{Z}^3$ 点集上执行一次全量精确有理分片与对偶证书提取！
  3. **对偶核引导分支定界（LP-Dual Core Guided B&B）**：在 $N \in [45, 90]$ 的纯整数精确横截认证中，在每个 B&B 节点引入增量贪心不交边打包 / 对偶分数下界剪枝，应在同一实例上对照记录有无剪枝时的搜索节点数；用于排除分支的界须以整数或有理数复核；
  4. **四集系同台斜率判决曲线**：在固定尺度网格 $1/\varepsilon \in \{4, 6, 8, 10, 12, 16\}$ 上同步测绘 $\mathcal{E}_{\mathrm{axis}}$、$\mathcal{B}_3$、$\mathcal{C}(\mathbb{S}^3)$ 与 $\mathcal{H}_4$ 的经验极值比 $\tau_{\max}\cdot\varepsilon$，比较有限尺度上构造的差异，并为理论分析挑选实例。

---

### 路线三　椭圆与三角形的历史上界尝试（2a、2b 均已回答）

- **子目标 3A　任意点集上固定胖度椭圆的强网。**
  定理 32.1a 给出 $O(1+\log c)$ 个归一化桶和线性于 $1/\varepsilon$ 的弱网构造。一般强网的证明与形式化范围分列如下。
  1. [笔记 34 §3.3](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md) 对末层采用 $u=\min(m,T_{i+1})$。纸面证明用浅切割建立每层点组数及成本，再用局部 VC 网完成渐近估计。Lean 验证带这些输入的求和与强网转换；这是当时笔记 34 的形式化范围。后续已从任意点集出发给出[完整 2b 定理](../lean/analysis/EpsNetsAnalysis/TwoB/Sharp.lean)。
  2. **原始侧、连通对偶支撑与广义 Pyrga–Ray $(\alpha, \tau)$-稠密对偶支撑路线全面封死**：原始侧上，对任意 $\eta > 0$，$(1+\eta)$-胖原点刺穿开椭圆 $\mathcal{E}_{[1, 1+\eta]}^o$ 零损失有理嵌入三次下图像 $\mathcal{P}_3$，导致原始 Delaunay 图可为完全图 $K_m$ 且 $\chi_2 = \infty$（严格异于 $c$-胖矩形凭借精确三正方形并分解达到的 $O((1+\log c)/\varepsilon)$ 强网）；对偶侧上，不仅 $ABABA$-free 超图的严格连通对偶支撑需 $\Omega(m\alpha(m))$ 条边，而且 Nivasch 阶 $3$ 分块 DS 矩阵 $Z_d(4d+2)$ 迫使**任意 $(\alpha > 0, \tau \ge 0)$ 的非连通 Pyrga–Ray 稠密对偶支撑图**仍需 $\Omega_{\alpha,\tau}(m\alpha(m))$ 条边，Nivasch 递归方阵 $S^4_k(2^k)$（严格 **$C_4$-free / $K_{2,2}$-free** 且 $(AB)^3$-free，含 $2^k N_k = \Omega(N_k \cdot 2^{\alpha(N_k)})$ 个 `1`）更在 $4$-相交拓扑曲线层面上同时彻底否定了 $t = 2$ 线性偏斜 Zarankiewicz 界 $O(n + t m)$ 与一切线性对偶支撑图；
  3. **阶段 4 二次代数刚性三定理、HMST $C_4$-free 等价归约与对抗最小网常数天花板**：在 Lean 4 中进一步无公理证明两互异轴平行椭圆四交点**零交叉项弦斜率精确对消恒等式**、**单开象限至多 $3$ 交点刚性定理**与**全圆周球极四维子空间 $\operatorname{span}\{1, u+u^3, u^2, u^4\}$ 韦达锁死恒等式 $e_1(r) = e_3(r)$**（并用 $4 \times 4$ 有理行列式 Farkas 对偶证书严格分离了任意旋转椭圆与全圆周轴平行近圆椭圆在紧凑 $C_2(2)$ 极小 $5 \times 2$ 核上的可实现性）；结合 HMST (`arXiv:2506.23942`) 半代数密度 EH 约化及官方 $S^4_2(2)$（$128 \times 64, 4N$）、$Z_2(6)$（$5m$）、$Z_3(2)$（$7m$）在 $\mathcal{P}_3 \hookrightarrow \mathcal{E}_{[1,1.01]}^o$ 中的精确代数实现，证明用 Zarankiewicz 路线将 $2^{O(\log^*(1/\varepsilon))}$ 闭合至 $O(1)$ 等价于解决 Sharir–Agarwal 35 年经典未解问题（代数三次曲线能否实现无界深度 $d \to \infty$ 的 $Z_d(4d+2)$），而在此次搜索的 $r=3,4$ 样本中，$\mathcal{E}_{[1,2]}$ 的归一化横截数最高观察值为 $1.5$，该搜索不提供全体点集的上界。
- **子目标 3B　一般轴平行椭圆与 29 点有限见证。** 当前分析层审计清单另含点对共度的抽取及代回定理。下文单列首篇稿的历史清单。
  **笔记 35**（候选搜索与整数证书核验程序 [src/axis_ellipses_general_op2a.py](../src/axis_ellipses_general_op2a.py)，Lean 4 模块 `EpsNetsAnalysis.AxisEllipsesGrailCert` + `EpsNetsAnalysis.AxisEllipsesGeneral` 共 **10 条**零自定义公理新定理）将中心二分上界路线与分形护卫圆弧下界路线正面碰撞，取得四项里程碑突破：
  1. [笔记 35 §2.3](35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md) 区分两范围共同含点与两点共同所属范围。若每两范围至多共一点，且满足迹重门槛，则 $r|\mathcal F|\le 2D|P|$。仅有点对共度 $\Delta_2\le L$ 时，对恰 $r$ 均匀族还需乘 $1+(L-1)\binom r2$。不据此排除门槛以下的概率构造。
  2. **免微积分闵可夫斯基外接圆差商恒等式与双层护卫圆弧低浅胞腔代理屏障**：用纯多项式恒等式 $4a^2 = (1+s_{12}^2)(1+s_{23}^2)(1+s_{13}^2)$ 证出抛物线与第一象限开单位圆弧至多 $3$ 交点（`parabola_first_quadrant_unit_arc_at_most_three_intersections`），并证明在任意规模双层交错护卫圆弧上，避开护卫点的开矩形至多捕获 $1$ 个内点、避开护卫点的截断二次抛物顶盖至多捕获 $2$ 个内点（`double_layer_guarded_arc_parabolic_cap_at_most_two`），锁死朴素矩形/二次抛物代理剥离路线；
  3. **跨尺度弦斜率极点坍缩与 $O(B^{-4})$ 纯偶次抛物退化定理**：证明纵横比拉伸 $B$ 倍迫使公共弦中点坍缩进极点邻域 $|\bar{u}_1/\bar{v}_1| \le \kappa/B$，而在极点 $|u|\le \eta$ 内 $\sqrt{1-u^2}$ 的奇三次项消失，被两条纯偶二次抛物线以 $O(B^{-4})$ 带宽上下夹逼（`cross_scale_chord_polar_collapse_and_quartic_parabolic_sandwich`），从代数根源解释跨桶分形圆弧树的退化，并将下一阶段上界决胜口精确收敛至**中心二分跨界单侧椭圆弧/分段三次浅切割代理剥离**；
  4. **29 点轴平行椭圆。** 在 $r=4$ 时，595 条 Lean 见证认证下界 $\tau\ge15$；[15 点网的有理证书](../experiments/ellipse_evidence/certificates/verify.py)给出连续开椭圆族的上界 $\tau\le15$。同点集矩形的横截数为 12。28 边满载对偶匹配给出 $\tau_{\rm LP}=29/4$，水平分离平移得到 $\varepsilon_t\tau\ge60/29$ 的无限族。
  5. [36](36_t2_star_packing_aes_peeling_and_column0_frontiers.md) 的分层方法与[历史样本](../experiments/ellipse_evidence/observations/comparison.tsv)留作受限族参考。普遍双对数上界已被 [36x](36x_multiscale_triangle_packing.md) 排除。固定桶见 [37](37_fat_ellipse_union_and_strong_nets.md)。

---

### 路线四　原下界已解决，135 点表和低共度构造仍可独立研究

1. **子路线 4A（135 点 5 层实例 $R(3, 4, 3)$ 的 $\ge 7$ 点粘合判决）**：
   沿着笔记 29 修订版「任意 $\le 6$ 点子集诱导球迹全部可实现」的重大线索，编写 **7–12 点跨层耦合子超图抽取器**（优先抽取共享多条三元边的跨 5 层稠密小核），通过 $\mathbb{S}^3$ Gram 矩阵半正定规划（SDP）+ 有理平方和（Positivstellensatz）不可行证书做双向判决：
   - 若找出不可实现的 $7 \sim 9$ 点最小障碍核，即可提炼出 $\mathcal{B}_3$ 区别于 $\mathcal{H}_4$ 的**全新高阶拓扑禁迹定理**（直接支撑上界反攻！）；
   - 若 $7 \sim 12$ 点核依然可粘合，则用黎曼流形流形优化（$(\mathbb{S}^3)^{135}$ 上全体 `621` 条边的最小网维持松弛：不强求 `621/621` 全实现，只求实现的球迹子族在 `135` 点上迫使 $\tau$ 严格超越双对数基线！）直接冲击深度 $d = 5, 6$！
2. **子路线 4B（打破定理 29.1 有界共度平均度天花板 $\Theta(\log^2 N)$）**：
   跳出二维 Clifford 环面与固定倾角体积壳层，在 $\mathbb{S}^3$ 上测试代数超曲面/扭曲 Hopf 纤维丛采样点云（利用不同球心方向下球冠截面曲率张量的各向异性旋转，使每对点共属至多 $L = O(1)$ 颗选定 $r$-球，同时保持多方向斜切自由度）。

---

### 路线五　矩形弱网与导航间隙的初始设想（状态见 §2，旧拆稿安排仅存档）

1. **支线 A（开放问题 3 —— 平面矩形 $\mathcal{R}_2$ 弱 $\varepsilon$-net $O(1/\varepsilon)$ vs $\omega(1/\varepsilon)$）**：在我们的 $q$-元大基数康托尔点集（定理 32.2b）上用精确 MILP / LP 测试**允许在 $\mathbb{R}^2$ 任意连续坐标选撒网点**（固定有限候选矩形族后，按所有矩形的横、纵边界划分单元，并在各维单元选代表点）时的最小弱网规模 $\tau_{\mathrm{weak}}$，比较不同规模下的弱网大小，用于选择有希望证明的上界或下界。有限样本不判定增长阶！
2. **支线 B（开放问题 7 —— 回师工作区导航图主线）**：将在三维球上磨炼成熟的「多选杀手半空间张量流 + 常零目标最小覆盖全歼切割平面引擎」直接迁回 $\mathbb{R}^3$ / $\mathbb{R}^d$ 欧氏自诱导半空间覆盖，冲击 $g_1(\mathbb{R}^3) > \frac{33}{14} \approx 2.3571$ 的更高三维纪录，并探测 $d = 4, 5, 6, 8$ 下 $g_1(\mathbb{R}^d)$ 随 $d$ 呈线性 $\Theta(d)$ 还是二次 $\Theta(d^2)$ 增长！
3. **三篇独立顶会/顶刊论文无损拆解蓝图**：
   - **第一篇（计算与离散几何）。** 成文时将 32.2b 的双对数下界、32.2a 的富维面计数常数 $8$、有限实例的分数匹配及三点球迹小规模定理分开陈述。空球强网沿用 14.6 的规模条件，原拟去掉规模条件的 $(2+o(1))/\varepsilon$ 上界已被四点接触构造排除。待研究的门槛过渡见 [C6](132_research_frontiers.md#c6)。
   - **导航图。** [A2](132_research_frontiers.md#a2) 的无向一般拼接仍待证明。原导航稿的固定维 SoS 陈述须按 [46](46_fixed_dimension_sos_rank.md) 区分预算和优化。
   - **带噪奇偶。** 分别追踪[最坏情形](132_research_frontiers.md#b2)、[种植检测](132_research_frontiers.md#b3)、[分布归约](132_research_frontiers.md#b4)和[证明系统](132_research_frontiers.md#b5)。

---

## 4. 2026-12-07 的文献与写作记录（历史口径，请勿沿用旧问题状态）

结合截至 2026 年 12 月 7 日的系统文献与正向引文筛查（对照《离散与计算几何手册》第 47 章表 47.4.1 及开放问题 5、OpenAlex 引文网与 2024–2026 年最新预印本），在撰写第一篇计算与离散几何独立论文时，严格遵循以下四项高标准学术规范：

1. **主结果的严谨学术定位与审慎优先权措辞**：
   - 在已检索的公开期刊、会议与预印本中，未发现此前已对**三维欧氏有界球的原始强 $\varepsilon$-net** 公开证明超线性下界的工作（手册表 47.4.1 记录下界为 $\Omega(1/\varepsilon)$，第 47.6 节问题 5 目标为 $\Omega(\varepsilon^{-1}\log(1/\varepsilon))$；手册中固定维欧氏球 $O(1/\varepsilon)$ 上界仅针对**弱 $\varepsilon$-net**）。
   - 行文时采取严谨、克制的学术表述（如 *"To the best of our knowledge, this breaks the linear $\Omega(1/\varepsilon)$ barrier tabulated in the Handbook [MV17, Table 47.4.1] for primal strong $\varepsilon$-nets of balls in $\mathbb{R}^3$, while leaving an asymptotic gap to the $\Omega(\varepsilon^{-1}\log(1/\varepsilon))$ target of Open Problem 5"*），不使用绝对化的“全球首次”口号；对三维球**对偶网**亦如实说明是将 Pach–Tardos (2013) 对偶矩形关联矩阵零误差实现为三维有界开球（且指明 $\operatorname{VC-dim} = 2$ 系针对有限见证查询点子集，允许全空间 $\mathbb{R}^3$ 查询只会扩大范围族而不会削弱下界）。
2. **最具说服力的「先几何实现、后概率提常数」两段式证明架构（已同步固化至笔记 32 §2.2）**：
   - 明确交代随机矩形构造的思想谱系：**Chen–Pach–Szegedy–Tardos (2009, Theorem 9)** $\to$ **Pach–Tardos (2013, Lemma 3.1 / Theorem 4)**；
   - **第一步先给纯确定性几何定理**：证明 Pach–Tardos 引理 3.1 实际用到的特殊条带族（横坐标为前缀区间、纵坐标为任意区间）无需实现全部平面矩形，就能在同一组点上先转为严格分离的轴平行椭圆、再由笔记 32 §2.2 的共同鞍面提升 $\Phi_h(x, y) = (x, y, h(x^2 - y^2))$（或定理 24.2 有理 Clifford 环面立体投影）**全部精确切出为三维有界开球**——读者一旦确认这一步，黑盒代入引理 3.1 即可无争议接受 $\Omega(\varepsilon^{-1}\log\log(1/\varepsilon))$ 超线性下界！
   - **第二步再给 $q$-元分阶段二项分布 + Jensen 凸不等式初等证明**：透明展示为何将二进字母表升为大叉数 $q$-元字母表可消除内点 $2^{-r}$ 指数损耗，严格推出连续全量词下的 $\liminf_{\varepsilon \to 0^+} \frac{\varepsilon F(\mathcal{B}_3, \varepsilon)}{\ln\ln(1/\varepsilon)} \ge 1$（避免把整篇论文的可信度绑在常数优化上，同时严格区分二进对数 $\log_2$ 与自然对数 $\ln$ 换算）。
3. **用 Hoshen–Samotij (2026) 直线突破点明「轴平行（共用主轴）」的几何分水岭**：
   - 在引言中给出一个一针见血的对比观察：由 **Hoshen–Samotij (2026)** 平面直线的 $\Omega(\varepsilon^{-1}\log(1/\varepsilon))$ 强网下界，立即推出**允许任意旋转且不限纵横比的平面一般椭圆**同样具有 $\Omega(\varepsilon^{-1}\log(1/\varepsilon))$ 单对数强网下界（在有限样本上，沿每条直线取覆盖全部线上点且短轴小于一切线外点正距离的扁长椭圆即可精确复现线迹！）。
   - 然而，将二维椭圆经抛物面/鞍面或 Clifford 环面提升为三维欧氏有界球时，二次项各向同性迫使**所有椭圆必须共用同一组正交主轴（即 $\mathcal{E}_{\mathrm{axis}}$）**！这一对比极为清晰地向审稿人揭示了从平面直线/任意旋转椭圆跨越到 $\mathcal{E}_{\mathrm{axis}}$ 与 $\mathcal{B}_3$ 的本质几何鸿沟：**能否在不允许逐条旋转主轴的前提下，依然保留足够稠密的低共度困难关联？**
4. **近期（2025–2026）相邻工作的精确边界区分（严防误引与混排）**：
   - **Keller & Smorodinsky (2025/2026, `arXiv:2507.07269`)**：给出从遗传图类关联边数界导出线性强网的充分条件，其中涉及**无 $K_{2, t}$** 的线性 Zarankiewicz 界；而我们的四维球内接多胞体点-维面关联图仅保证**无 $K_{3, 3}$**（不满足无 $K_{2, t}$ 条件），因此我们基于 2-面支撑槽位互斥不等式 $4a + b \le 2f_2(\operatorname{conv}(S))$ 的直接 Clarkson–Shor 证明不可或缺，同时该文可作为空球与受限椭圆上界讨论的重要参照。
   - **Bhore, Browne & Zheng (2026-10, `arXiv:2610.40982`) 与 Rubin (2026, `DCG`)**：研究**三维一般凸集族的弱 $\varepsilon$-net**（下界 $\Omega(\varepsilon^{-3/2})$），其范围族（任意凸集 vs 欧氏球）与选点规则（样本外弱网 vs 样本内强网）均与本文不同。
   - **Bertschinger et al. (2025, `Innov. Graph Theory`)**：证明球与椭球若干平移/位似族的超图几何可实现性识别是 $\exists\mathbb{R}$-完全的——恰可用来印证为何从抽象超图回到三维球坐标（如 135 点跨层实例从 6 点局部可实现粘合到全局坐标）是一道实质性的代数几何关口，但不将其误用为具体有限实例或 $\varepsilon$-net 规模的直接推论。
   - **Ajwani et al. (2026, `arXiv:2606.17854`) 与 Bal (2026, `arXiv:2607.11318`)**：研究平面矩形 Wegner 猜想反例与矩形刺穿/打包（独立集 LP）比值（最高 $5/2$）；这与我们在固定 25 点三维整数集上球迹横截数与分数横截数的精确 LP 整性间隙 $54/25 = 2.16$ 属于不同优化对偶量，绝不混排在同一张纪录表中。
   - **Kim & Park (`Contrib. Discrete Math.`)、Chan & Grant (2014) 与 Ashok, Azmi & Govindarajan (`arXiv:1208.2785`)**：严格区分线性点面关联和 $\sum k_F$ 与二次富面计数、区分对象集合覆盖 APX-困难性与点强/弱网规模增长阶、区分固定小预算强网与固定 $N$ 点三维球横截比。
5. **Lean 4（`v4.36.0`）机器验证证据的精确论文表述规范**：
   - 早期的 67 条审计记录仅描述当时的版本。核对[独立稿](../paper/focs26_3d_balls_eps_nets.tex)及后续结果时，逐条检查 [Lean 命题清单](../lean/README.md)、[构建脚本](../lean/check.ps1)、[完整 2b 的覆盖范围](../lean/analysis/checks/TwoB.md)及[合并复核](55_research_review_guide.md#L45)。计算机辅助枚举、书面渐近估计和已形式化命题分开标注。
   - 论文形式化说明段仅保留唯一一项计算模型说明：`direct_cfat_weak_net_poly_candidates` 形式化的是确定性纯函数的 $M(\lfloor n/r\rfloor+1)n^4$ 候选圆盘评估次数界，而非实数域上的图灵机位复杂度模型。

---

## 5. 核心参考文献完整链接（经 2026-12-07 文献调研与 DOI 交叉核对）

1. N. H. Mustafa and K. Varadarajan (2017), *Epsilon-approximations and epsilon-nets*, Handbook of Discrete and Computational Geometry, Ch. 47: `https://arxiv.org/abs/1702.03676v3`
2. X. Chen, J. Pach, M. Szegedy, and G. Tardos (2009), *Delaunay graphs of point sets in the plane with respect to axis-parallel rectangles*, Random Struct. Algorithms 34(1): 11–23: `https://doi.org/10.1002/rsa.20246`
3. J. Pach and G. Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, J. Amer. Math. Soc. 26: 645–658: `https://arxiv.org/abs/1012.1240` (`https://doi.org/10.1090/S0894-0347-2012-00759-0`)
4. B. Aronov, E. Ezra, and M. Sharir (2010), *Small-size epsilon-nets for axis-parallel rectangles and boxes*, SIAM J. Comput. 39(7): 3248–3282: `https://doi.org/10.1137/090762968`
5. A. Kupavskii, N. H. Mustafa, and J. Pach (2016), *New Lower Bounds for epsilon-Nets*, SoCG 2016 (LIPIcs, Vol. 51, pp. 54:1–54:13): `https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2016.54`
6. Y. Hoshen and W. Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*: `https://arxiv.org/abs/2608.11457`
7. C. Keller and S. Smorodinsky (2025/2026), *New Sufficient Conditions for Linear-Sized Epsilon-Nets and $(p,2)$-Theorems*: `https://arxiv.org/abs/2507.07269`
8. D. Bertschinger, T. Miltzow, et al. (2025), *The Complexity of Recognizing Geometric Hypergraphs*, Innovations in Graph Theory: `https://doi.org/10.5802/igt.9`
9. S. Bhore, A. Browne, and D. Zheng (2026), *Lower bounds for weak epsilon-nets for convex sets*: `https://arxiv.org/abs/2610.40982` (with upper-bound counterpart N. Rubin, *Stronger Bounds for Weak Epsilon-Nets in Higher Dimensions*, Discrete Comput. Geom. 2026: `https://doi.org/10.1007/s00454-026-00878-y`)
10. D. Ajwani et al. (2026), *Counterexamples to Wegner's Conjecture for Rectangles*: `https://arxiv.org/abs/2606.17854` & K. Bal (2026), *A 64-Rectangle Counterexample to Wegner's Conjecture and LP Gaps up to $5/2$*: `https://arxiv.org/abs/2607.11318`
11. T. M. Chan and E. Grant (2014), *Exact algorithms and APX-hardness results for geometric packing and covering problems*, Comput. Geom. 47(2): 112–124: `https://doi.org/10.1016/j.comgeo.2012.04.001`
12. P. Ashok, U. Azmi, and S. Govindarajan (2014), *Small strong epsilon nets*, Comput. Geom. 47(9): 899–909: `https://arxiv.org/abs/1208.2785`
13. T. M. Chan and S. Har-Peled (2023), *Small-Size $\varepsilon$-Nets for Axis-Parallel Rectangles and More*, SODA 2023 (pp. 1236–1255): `https://arxiv.org/abs/2112.14829` *(retrieved via `literature-search-arxiv`)*
