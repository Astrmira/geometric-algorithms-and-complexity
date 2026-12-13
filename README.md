# 几何算法与计算复杂性研究工作区

从近似最近邻（ANN）的严格可导航图出发，我们研究最少边构图、自诱导覆盖、带重量门槛的奇偶判定及几何强网。研究问题和证据按三条主线维护。

**总稿 Geometric Transversals across Scales**　[完整 PDF](paper/geometric-transversals/geometric-transversals.pdf) · [源码与编译](paper/geometric-transversals/README.md) · [逐章 Lean 证明对照](lean/analysis/checks/Transversals.md) · [公理依赖查询](lean/analysis/checks/Transversals.lean)

**[本阶段研究计划](notes/136_exact_algorithm_plan.md)** · [17 组待研究问题](notes/132_research_frontiers.md) · [按主题查全部笔记](notes/research_sources.md) · [旧题号与现状](notes/132_research_frontiers.md#crosswalk) · [已有结果及复核范围](notes/55_research_review_guide.md)

**三维球与轴平行椭圆的强网**　[具名预印本](paper/arxiv/preview.pdf) · [匿名稿](paper/focs26_3d_balls_eps_nets.pdf) · [形式化定理](lean/analysis/EpsNetsAnalysis/TightBounds.lean) · [打包和分仓说明](paper/arxiv/README.md)

**内接四维多胞体的刻面横截数与三维 Delaunay 四面体**　[具名预印本](paper/facet-transversals/main.pdf) · [TeX 源码](paper/facet-transversals/main.tex) · [投稿字段](paper/facet-transversals/submission-fields.txt) · [本地打包与复核](paper/facet-transversals/README.md)

**高维半空间与球的强网准确首项和门槛分布**　[具名预印本](paper/strong-net-asymptotics/main.pdf) · [TeX 源码](paper/strong-net-asymptotics/main.tex) · [投稿字段](paper/strong-net-asymptotics/submission-fields.txt) · [本地打包与复核](paper/strong-net-asymptotics/README.md)

**欧氏导航图的 LP 整数间隙**　[具名预印本](paper/navigation-lp/main.pdf) · [TeX 源码](paper/navigation-lp/main.tex) · [投稿字段](paper/navigation-lp/submission-fields.txt) · [本地打包与复核](paper/navigation-lp/README.md)

**三次多项式包络与轴平行椭圆的强网**　[具名预印本](paper/ellipse-nets/main.pdf) · [TeX 源码](paper/ellipse-nets/main.tex) · [投稿字段](paper/ellipse-nets/submission-fields.txt) · [本地打包与复核](paper/ellipse-nets/README.md)

**轴比随门槛增长的统一分类（研究笔记）**　令 $R=1/\varepsilon\ge 2$，轴比区间为 $[1/c,c]$，$c>1$ 可依赖 $R$。从输入点选点时，区间放宽带来的附加项为 $R\min\{\ln R,\ln(1+\ln c)\}$。从输入椭圆中选椭圆时，附加项为 $R\min\{\ln R,\ln c\}$。两项均按数量级计。[原始强网证明](notes/129_uniform_ellipse_aspect_bound.md) · [对偶强网证明](notes/130_uniform_dual_ellipse_aspect_bound.md) · [有限核验](experiments/ellipse_evidence/verify_growing_aspect.py)

**固定轴比桶的后续研究（完整 2b）**　令 $r=1/\varepsilon$。任意固定正宽有界轴比桶内，轴平行椭圆的最坏原始强网大小为 $\Theta(r\alpha(r))$，其中 $\alpha$ 是逆 Ackermann 函数。固定单一轴比时为 $\Theta(r)$。[结论与复核方法](notes/38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) · [展开后的原命题](lean/analysis/EpsNetsAnalysis/TwoB/Question.lean) · [独立复核](lean/analysis/checks/TwoB.md) · [Lean 4 匹配定理](lean/analysis/EpsNetsAnalysis/TwoB/Sharp.lean) · [精确分界](notes/38jw_single_ratio_and_exact_finite_extrema.md) · [线性界的否定](lean/analysis/EpsNetsAnalysis/TwoB/Goal.lean) · [整数证书](notes/38jx_integral_certificates_and_arbitrarily_narrow_buckets.md) · [固定光滑弧的反例](notes/38jz_one_smooth_arc_for_all_thresholds.md) · [解析弧的线性界](notes/38ka_analytic_arcs_and_infinite_order_contact.md) · [研究索引](notes/37_fat_ellipse_union_and_strong_nets.md)

## 1. 精确数学模型（纯离散、零浮点噪声）

- **输入**：整数坐标点集 $P = \{p_1, \dots, p_n\} \subset \mathbb{Z}^d$，输入规模按比特长度计。
- **单点覆盖谓词（纯整数多项式，不开根号）**：
  固定起点 $s \in P$，有向边 $s \to u$（$u \in P \setminus \{s\}$）**严格覆盖**目标点 $t \in P \setminus \{s\}$，当且仅当：
  $$\|t - u\|_2^2 < \|t - s\|_2^2 \iff 2\langle u - s, t - s\rangle > \|u - s\|_2^2.$$
- **问题定义（Minimum Navigable Directed Graph / Self-Halfspace Cover）**：
  求有向图 $G = (P, E)$，使对任意有序点对 $(s, t)$（$s \ne t$），$s$ 均存在至少一条出边 $s \to u$ 覆盖 $t$，且总边数 $|E|$ 最小。
  - 因为各起点出边完全解耦，全图最优解等于各起点局部最小覆盖数之和：
    $$\operatorname{OPT}(P) = \sum_{s \in P} \operatorname{OPT}_s(P).$$
  - 每个起点的局部问题是**自诱导半空间覆盖**：候选半空间由点集自身 $u \in P\setminus\{s\}$ 锁定法向与截距，符号秩（Sign-Rank）至多为 $d + 1$。

---

## 2. 研究方向与当前进度

**目前主攻最坏情形的精确判定。** 从严格导航预算出发，先研究最大度至多三的图上怎样精确求最小顶点覆盖。含 $M$ 个三文字子句的公式可转成 $9M$ 个顶点的图，判定覆盖数是否至多 $5M$ 就能回答原公式的可满足性。[计划 136](notes/136_exact_algorithm_plan.md) 给出第一项可计算的指标、反例、时间基准及检验方法。

**下一步。** 在连通非二部三正则图、3-SAT 输出图和递归余图上，比较不同极大独立集与分组需要多少代表，研究如何高效生成这些选择。并行复核[对数维精确归约 135](notes/135_navigation_transfer.md)。它还给出了线性扩展复杂性的候选下界。一般最坏时间界仍待突破。

| 研究方向 | 当前问题 | 先读 |
|---|---|---|
| 精确算法与复杂性 | 分批选择、预算还原、确定性最坏时间界、导航多面体 | [B1](notes/132_research_frontiers.md#b1) · [小图对照与分组任务](notes/136_exact_algorithm_plan.md#pilot) · [时间基准](notes/136_exact_algorithm_plan.md#time) |
| 奇偶约束与证明系统 | 受限困难实例、线性密度强检测、分布归约、非局部证明系统 | [B2–B5](notes/132_research_frontiers.md#b2) · [两种抽样模型](experiments/parity_weight/linear_density.md) · [分裂轮数](notes/134_linear_split_rank.md) |
| ANN 与导航图 | 检索稳定性、平面无向复杂性与逼近、三维 LP 常数、维数参数化 | [A1–A5](notes/132_research_frontiers.md#a1) · [维数归约候选证明](notes/133_dimension_parameter_hardness.md) |
| 离散几何 | 三维自由样本全门槛、位长、多套样本、有限轴比集、球迹、刻面与包络 | [C1–C7](notes/132_research_frontiers.md#c1) · [原七项路线图](notes/33_open_problems_and_next_frontiers_roadmap.md#L40) |

**原始算法目标。** 对数维欧氏有向图的精确求解与绝对常数逼近沿用两种不同的归约。精确算法可在保留预算的实例族上研究。逼近困难性另见 [Conway 等人定理 9](https://arxiv.org/abs/2507.13296) 与[笔记 12](notes/12_path_b_sos_and_moment_embedding.md)。固定费用平移一般不保持乘法差距。

**易混结论。** 平面无向的 $27/17$ 近似独立成立，困难性归约仍缺[统一拼接](notes/132_research_frontiers.md#a2)。固定维无预算优化的 SoS 最坏精确次数为平方根阶，显式预算判定另见 [46](notes/46_fixed_dimension_sos_rank.md)。原七项中六项有答案，第七项仍缺[欧氏三维精确常数](notes/132_research_frontiers.md#a4)。

---

## 3. 实验与验证铁律

1. **零浮点覆盖判定**：所有覆盖矩阵 $A_s(u, t)$ 必须由精确大整数（Python `int` / `fractions.Fraction`）计算生成，严禁使用 `float64` 决定组合覆盖关系。
2. **非精确求解 + 精确证书核验（Certifying）**：可用 HiGHS 等高速求解器计算 LP / ILP，但每一个报告的上界（可行边集）与下界（LP 对偶向量 $y \ge 0$），必须经过**纯有理数/整数精确校验器**核验无误后才算数。

---

## 4. 工作区目录结构（早期文件选录，全部研究笔记见[分类索引](notes/research_sources.md)）

```text
PvsNP/
├── README.md                  # 本说明文档
├── pyproject.toml             # uv / Python 依赖管理
├── papers/                    # 核心参考论文 PDF 与源码（如 2507.13296）
├── paper/                     # 论文源码与发布材料
│   └── manuscript.tex         # 早期导航稿。无向归约和固定维 SoS 的现状见笔记 132
├── notes/                     # 数学解剖笔记与猜想记录
│   ├── 01_conway_theorem9_anatomy.md   # Conway 欧氏归约漏洞复现与 O(k^2 log n) 正交修补
│   ├── 02_slashline_b_hierarchies.md   # SA_1/SA_2/SDP_1 闭式定理与相变阈值 v*=k^2-k+1
│   ├── 03_geometric_cuts_anatomy.md    # 极点对偶几何割 + 精准自覆盖闭包擂台与边界解剖
│   ├── 04_crucible_verdict.md          # 终极试金石总测：旋转不变优势与高围长局部树状硬壁
│   ├── 05_low_dim_gap_limits.md        # 正道二：低维极限 g(d)、二维 9/7 猜想（已在 07 推翻）与维数崩溃图谱
│   ├── 06_nonlocal_global_weapons.md   # 全局非局部重炮：ODD/F2/F3 奇偶割与 +O(1) 抬升天花板
│   ├── 07_2d_exact_gap_theorem.md      # 二维精确极限主定理：推翻 9/7，完整证明 g_1(S^1)=4/3、g_1(R^2)=g_1(H^2)=2 与 H^2 in P
│   ├── 08_3d_4d_gap_phase_transition.md # 三维与高维极限跃升：g_1(3)>=7/3（含 SDP_1>2）、线性维数矩双曲线 g_1(2r)>=r+1 与吻合数有限性
│   ├── 09_hyperbolic_blowup_and_3d_33_14.md # 双曲爆裂定理 g_1(H^5)=∞（vs R^5<=43）与 EGSW-28 GL_2(Q) 抬升 g_1(3)>=33/14 (SDP_1>=2.148)
│   ├── 10_2d_undirected_np_hardness.md # 二维无向覆盖的装置与条件归约，尚缺统一拼接
│   ├── 11_focs_stoc_roadmap.md         # 早期四条研究路径及现行编号
│   ├── 12_path_b_sos_and_moment_embedding.md # 路径 B：欧氏 O(log N) 维近线性阶紧致 Omega(log N) SoS 下界、d=2k+O(log N) 矩曲线嵌入与常维双曲 H^{2k+1} 相变
│   ├── 13_path_a_algorithms_and_eth.md       # 两种平面的无向 12/7 近似、维数相关算法与 SH 假设下的时间下界
│   ├── 14_path_c_h4_and_3d_balls.md          # 双曲四维、三维球早期下界与带规模条件的空球界
│   ├── 15_route1_low_dim_dichotomy.md        # 双曲三维有向判定、平面无向 27/17 近似与待证的无向推广
│   ├── 16_path_d_beyond_sos_and_hyperbolic_barriers.md # 指定同调割、迭代 SoS 与 AIP、双曲谱界及最坏情形固定比例间隙
│   ├── 17_noisy_parity_and_kikuchi_dichotomy.md # 旁观自旋、奇割可行点、独立伯努利模型的 Pasch 强检测、谱恢复实验及普适 2r-加性二状态坍缩（定理 17.5）
│   ├── 18_pure_binary_rigidity_and_decompilation.md # 纯二元系统 Phi_pure 的 h>=2 精确无损刚性、无标签线性时间盲反编译、偶对谱边界与克隆提升 SoS=0 壁垒
│   ├── 19_pasch_certificates_and_zero_diamond_steiner.md # 零钻石射影 Steiner 系 Pasch 证书打包、无条件常因子上边缘扩张、真阶-2 Kikuchi K_CS 与稀疏对偶距离天花板
│   ├── 20_kikuchi_concentration_and_high_girth_hardness.md # 独立边模型的高密度谱恢复推导、无叶高围长归约和无桥对偶障碍
│   ├── 21_extended_cg_rounds_and_quotient_lifts.md # 扩展耦合模型 Q_eq(x, z) 的线性 CG 轮数壁垒、纤维盒桥接定理、1.7-闭集极小奇 SCC 证明与 (3,3)-双正则穿孔端口谱
│   ├── 22_strict_biregular_wl_blind_hardness.md # 严格双正则、任意固定高围长的判定归约，重量公式适用范围见 §3
│   ├── 23_split_closure_and_disjunctive_barriers.md # 早期平方根轮数证明，固定比例目标的线性加强见 134
│   ├── 24_primal_3d_balls_frontiers_and_ellipse_reduction.md # 3D 球原始 eps-net 前沿突破：4-边盒子抛物嵌入、轴平行椭圆精确归约与 AES 双重失效、R(3,3,3)/R(4,3,3) 满秩 Q^3 有界球实现
│   ├── 25_hoshen_samotij_extension_and_3d_ball_codegree_barriers.md # 有界共度数 Hoshen-Samotij 随机抽样下界推广、三维有界正圆柱紧下界与三维球 rL/(r-2) 共度坍缩屏障
│   ├── 26_axis_ellipse_proxy_barriers_and_fatness_hierarchy.md # 平面轴平行椭圆代理集系上界分解、三大曲率刚性不可能定理、四进制缓冲窗口直接下界与三维球-全椭圆-胖椭圆三级分离阶梯
│   ├── 27_fat_ellipses_and_3d_twisted_ball_amplification.md # 二维 c-胖椭圆显式 O(c^4/eps) 弱网、双侧曲率锁死与分层强网（方向1），及三维对称指数 Halton 球突破与全球 50% 放大定理（方向2）
│   ├── 28_cantor_halton_and_fat_ellipse_duality.md # c-胖椭圆对偶子对数相变、核吸附强网与对抗反超（方向1），及主宰轴三扇区轮换耦合与大基数二元康托尔 12 倍常数提升定理（方向2）
│   ├── 29_last_breath_alteration_and_s3_frontiers.md # 去 log|V| 截断版 Hoshen-Samotij 主定理、深度 d=4 满秩 S^3/Q^3 球面突破、球冠与有界球的 Radon 分离及六点跨层证书与四重非常规几何屏障
│   ├── 30_volumetric_paradox_and_moat_collapse.md # 双线总攻：超图容器 k-影空阈值屏障、S^3 体积壳层度数坍缩悖论（路线2），及有界跳层护城河定理与 tau*eps=11/6 新纪录（路线1）
│   ├── 31_holy_grail_3d_ball_breaking_2.md # 圣杯告破：三维开球四面体+平面完备分片定理、19点整数构造 tau*eps=40/19>2.10、r=5 突破与空球坍缩相变
│   ├── 32_tightening_four_pillars.md # 椭圆弱网与准均匀强网、四维富维面最佳统一常数 8、强网双对数下界单位系数、六至八点极值与 Lean 4 映射表
│   ├── 33_open_problems_and_next_frontiers_roadmap.md # 原七项及后续问题
│   ├── 34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md # 固定胖度椭圆的分层上界和三次曲线障碍，一般固定胖度族的线性强网已由 38jl–38jn 否定（c>1）
│   ├── 35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md # 2a 早期尝试、29 点证书
│   ├── 36_t2_star_packing_aes_peeling_and_column0_frontiers.md # 早期三角形上界路线，见 36x 的单对数下界
│   ├── 37_fat_ellipse_union_and_strong_nets.md # 固定桶强网、对偶与 38 系列
│   ├── 55_research_review_guide.md # 对原题的回答与复核入口
│   ├── 132_research_frontiers.md # 现行三条主线与 17 组研究问题
│   ├── 133_dimension_parameter_hardness.md # 待独立复核的多色团归约
│   ├── 134_linear_split_rank.md # 原联合模型、任意支撑、固定比例目标的线性分裂轮数
│   ├── 135_navigation_transfer.md # 待独立复核的精确归约与扩展复杂性
│   ├── 136_exact_algorithm_plan.md # 精确判定主线、切分对照和时间目标
│   └── research_sources.md     # 逐篇索引
├── src/                       # 精确整数算术引擎、高阶松弛与几何/非局部割认证器
│   ├── exact_nav.py           # 精确大整数覆盖矩阵与全图/单点可行性核验
│   ├── lp_cert.py             # SA_1 求解 + 纯有理数对偶下界严格认证器
│   ├── relaxations.py         # SA_2 与 SDP_1 (1-阶 Lasserre 整数特征向量割) 认证器
│   ├── geom_cuts.py           # 极点对偶几何割 (G1/G2/G3) + 自覆盖闭包 + SDP 点火器
│   ├── nonlocal_cuts.py       # 全局最短奇圈 + F_2/F_3 奇偶近偶覆盖割 + Hoffman 谱界
│   ├── low_dim_search.py      # 低维对称构型库、EGSW-9/28 3D 抬升、有理矩双曲线与定向进化搜索
│   ├── hyperbolic_embed.py    # 零开方纯有理庞加莱-Minkowski 双曲嵌入与 Pach-Tardos 4D 构造
│   ├── undirected_nav.py      # 2D 无向最少边严格可导航图精确整数引擎、有理 LP 证书与交叉/Gabriel 检测
│   ├── undirected_gadgets.py  # 100Z^2 法拉第笼、Z_2xZ_2 导线套件、极简双点 3 臂枢纽与 K_2/P_3/K_3 拼装器
│   ├── sos_lower_bound.py     # 齐次无云 F_q-MDS 高阶 SoS 伪期望/有理 LDL^T 认证器、d=2k+O(log N) 矩曲线嵌入与常维 H^{2k+1} 嵌入
│   ├── path_a_algorithms.py   # 路径 A：零浮点 1D Voronoi 对偶图 DG(P) (R^2/H^2)、12/7-近似引擎、LP+eps-net 近似、VC-dim=d 验证与 3D Greedy-Killer
│   ├── path_c_h4_and_3d_balls.py # 路径 C：对称/非对称纯有理 Cantor-Clifford 环面、零守卫 H^4 嵌入与 Q^3 精确 3D 球引擎
│   ├── route1_low_dim_dichotomy.py # 路线 1：H^3 极限球面归约、严格一般位置 2D/H^2 反对称法拉第笼与 LEGO 1.5A-GP、2D 无向 27/17-近似引擎
│   ├── path_d_beyond_sos.py   # 路径 D：模 p 天花板、Möbius/Hybrid SoS+AIP、Cholesky-Gershgorin 谱认证、H_9 反例与 Gabber-Galil 线性规模固定正比例不可避噪间隙认证引擎
│   ├── noisy_parity_dichotomy.py # 笔记 17：有理数核验、已知基准边概率的 Pasch 检测、经验中心化钻石谱算法与普适 2r-加性核验
│   ├── pure_binary_system.py  # 笔记 18：纯二元系统 Phi_pure 的 h>=2 刚性认证、无标签盲反编译与带号偶对谱引擎
│   ├── pasch_certificates.py  # 笔记 19：零钻石 PG(k-1,2) 与一般 3-LIN 的零浮点 Pasch 打包认证、确定性旗自纠错解码、真阶-2 Kikuchi K_CS 与稀疏天花板引擎
│   ├── kikuchi_concentration_and_high_girth.py # 笔记 20：经验中心化钻石 Kikuchi 谱集中、K 折交叉拟合见证分离整图恢复与无叶围长 6/8 立方对偶难例引擎
│   ├── extended_cg_bounds.py  # 笔记 21：扩展耦合模型 Q_eq(x, z) 的纤维盒桥接见证器、Fischetti-Lodi 秩-1 CG 审计、1.7-闭包极小奇 SCC 与 (3,3)-双正则穿孔谱引擎
│   ├── strict_biregular_hardness.py # 笔记 22：W(2) 与 GH(2,2) 分裂手术可分三端口装置、零配重立方归约、1-WL 树球盲化审计与精确见证引擎
│   ├── split_closure_bounds.py # 有界方向及乘子的分裂搜索与偏置陪集分解，核验限制见 134
│   ├── primal_3d_balls_frontiers.py # 笔记 24：4-边三维盒子抛物嵌入、平面轴平行椭圆 3D 球归约与 AES 屏障失效、满秩 Q^3 有界球认证引擎
│   ├── hoshen_samotij_3d_barriers.py # 笔记 25：有界共度数 Hoshen-Samotij 着色分解、Q^3 有界正圆柱嵌入与双弧共度坍缩认证引擎
│   ├── axis_ellipse_proxy_and_hierarchy.py # 笔记 26：代理集系分解与对数谱上界、双切点/内球刺穿/超切触曲率屏障、四进制窗口直接下界与三级分离认证引擎
│   ├── fat_ellipses_and_3d_twisted_balls.py # 笔记 27：c-胖椭圆贪心弱网与相变、双侧曲率锁死与分层强网、三维对称指数 Halton 球突破与全球放大认证引擎
│   ├── cantor_halton_and_fat_duality.py # 笔记 28：三十二进制护城河对偶紧下界、局部核吸附强网与对抗反超、主宰轴三扇区轮换及大基数二元康托尔全同构引擎
│   ├── last_breath_alteration_and_s3_frontiers.py # 笔记 29：去 log|V| 截断版 Hoshen-Samotij、d=4 满秩 S^3/Q^3 球面突破、十点球冠实现全部 20 条标签与非常规几何屏障认证引擎
│   ├── volumetric_paradox_and_moat_collapse.py # 笔记 30：容器 k-影空阈值屏障、S^3 体积壳层度数悖论、有界跳层护城河坍缩与一维外接轴切割平面对抗认证引擎
│   ├── holy_grail_3d_ball_breaking_2.py # 笔记 31：二次项精确吸收四面体完备分片、Radon-Farkas 双向证书、纯整数位掩码 B&B 与 tau*eps>2 圣杯阶梯认证引擎
│   ├── radon_layer_certificates.py # 笔记 29-31 独立修订证书：六点跨层球迹模板、25 边 S^3/H_4 最小核与 19 点 10 边精确分数匹配
│   ├── tightening_four_pillars.py # 笔记 32 的有限几何实例、鞍面提升和分数匹配
│   ├── facet_pair_budget.py # 从完整四维维面表检查顶点对计数和 Euler 关系
│   ├── fat_ellipses_unconditional_op2b.py # 笔记 34 的历史试验，2b 现状见 38jv–38jw
│   ├── axis_ellipses_general_op2a.py # 笔记 35 的有限证书与代理方法
│   ├── t2_star_packing_and_column0_op2a.py # 笔记 36：T_2^* 自对偶性、一维区间刺穿双射、pi^2/6 对数面积、范围树三参数壁垒与 Column-0 压缩字典树 HLD 精确核验引擎
│   └── constructions.py       # Conway 归约 / 正交球面码 / 高围长超图 / 精确 JL 压缩器
├── tests/                     # 精确算术与证书核验单元测试
│   └── test_exact_engine.py
├── experiments/               # 可复现理论验证脚本
    ├── verify_dimension.py     # 笔记 133 的单源与全图整数核验
    ├── exp01_conway_gap.py             # 实验 01：Conway 漏洞复现、正交修补与 SA_1 间隙
    ├── exp02_hierarchy_and_dim_gap.py  # 实验 02：SA_1/SA_2/SDP_1 天梯与低维极值相变
    ├── exp03_geometric_cuts.py         # 实验 03：几何有效割 vs 黑盒 SDP_1 擂台与压力测试
    ├── exp04_stress_crucible.py        # 实验 04：SDP点火 + 高围长低度曲线 + 随机JL消融
    ├── exp05_low_dim_limits.py         # 实验 05：正道二低维高对称、进化极限与维数崩溃曲线
    ├── exp05b_2d_exact_audit.py        # 实验 05b：全方位冲击 2D 9/7 壁垒专项精查
    ├── exp06_nonlocal_weapons.py       # 实验 06：全局非局部重炮轰炸高围长 Boss 与天花板探测
    ├── exp07*_2d_*.py                  # 实验 07 系列：2D 极端多尺度反例、双曲线 H_m (gap->2)、单圆 4/3 与引理验算
    ├── exp08*_3d_4d_*.py               # 实验 08 系列：3D EGSW-9 抛物面抬升击穿 2 (-> 7/3) 与 4D/6D 有理矩双曲线 (-> 3, 4)
    ├── exp09_hyperbolic_h5_blowup.py   # 实验 09：H^5 纯有理无畸变双曲嵌入与 Pach-Tardos 无界爆裂验证
    ├── exp09b_3d_egsw28_shatter.py     # 实验 09b：EGSW X_{28m} + GL_2(Q) 抬升至 Z^3，实测 131/56=2.3393 > 7/3 (-> 33/14)
    ├── exp10_2d_undirected_probe.py    # 实验 10：2D 无向可导航图结构探针（7 点分数核 16/15、交叉边与非 Gabriel 边）
    ├── exp10b_2d_undirected_np_hardness.py # 实验 10b，局部装置和有限图核验
    ├── exp11_sos_and_moment_embedding.py   # 实验 11：路径 B —— 齐次无云 F_q-MDS 度 2/4/6 SoS 有理 LDL^T、d=2k+O(log N) 矩曲线欧氏与常维 H^{2k+1} 认证
    ├── exp12_path_a_algorithms.py          # 实验 12：路径 A —— R^2/H^2 12/7-近似算法、VC-dim=d 与 O(d^2) 坍缩、3D Greedy-Killer 与 SH (Weak ETH) 3-正则图认证
    ├── exp13_path_c_h4_and_3d_balls.py     # 实验 13：路径 C —— 零守卫 H^4 爆裂 (破 tau(4)=24)、3D 球对偶 VC-dim=2 与原始 3D 球超线性认证
    ├── exp14_route1_low_dim_dichotomy.py   # 实验 14，双曲有向、平面去平局和近似算法的有限实例
    ├── exp15_path_d_beyond_sos.py          # 实验 15：路径 D —— 模 p +O(1) 天花板、Möbius+Hybrid SoS+AIP、Ramanujan 谱界、H_9 反例与 Gabber-Galil 线性规模固定正比例不可避噪间隙族认证
    ├── exp16_noisy_parity_dichotomy.py     # 实验 16：笔记 17 —— 旁观自旋恒等式、奇割穷举与抽样、Pasch 统计量和固定种子恢复实验
    ├── exp17_pure_binary_anatomy.py        # 实验 17：笔记 18 —— 纯二元系统 h>=2 精确刚性、3.6万点无标签超图盲反编译与带号偶对谱实验
    ├── exp18_pasch_and_zero_diamond.py     # 实验 18：笔记 19 —— 零钻石 PG(k-1,2) Pasch 有理打包、确定性旗自纠错解码、真阶-2 Kikuchi K_CS 与稀疏偶围长天花板认证
    ├── exp19_kikuchi_concentration_and_high_girth.py # 实验 19 对照高密度谱恢复、无叶围长 6/8 实例和对偶障碍
    ├── exp20_extended_cg_and_regular_girth.py # 实验 20：笔记 21 —— 耦合扩展模型 Q_eq(x, z) 的纤维盒桥接与 Fischetti-Lodi 零违约核验、1.7-闭集极小奇 SCC 与穿孔双正则端口谱认证
    ├── exp21_strict_biregular_hardness.py  # 实验 21：笔记 22 —— 全图严格 (3,3)-双正则高围长归约、1-WL 单色与 read_source 彻底失效审计及双生超图认证
    ├── exp22_split_closure_bounds.py      # 实验 22 的有界搜索与陪集分解
    ├── verify_navigation_transfer.py    # 笔记 135 的三种预算与线性规划证书
    ├── verify_exact_batches.py          # 计划 136 的余图公式、分批选择与切分反例
    ├── verify_note23.py                  # 笔记 134 的十点实例、整数包和共同取整核验
    ├── exp23_primal_3d_balls_frontiers.py  # 实验 23：笔记 24 —— 4-边三维盒子抛物嵌入、平面轴平行椭圆归约与 AES 失效、R(3,3,3)/R(4,3,3) 满秩 Q^3 有界球认证
    ├── exp24_hoshen_samotij_and_3d_barriers.py # 实验 24：笔记 25 —— 有界共度数 HS 推广、Q^3 正圆柱全等认证与矩曲线 O(1) 共度坍缩 vs VDC 对数增长
    ├── exp25_axis_ellipse_proxy_and_hierarchy.py # 实验 25：笔记 26 —— 代理集系分解、双切点 Farkas 与内球刺穿爆炸认证、保序拉伸横截跃迁及三级分离阶梯
    ├── exp26_fat_ellipses_and_3d_twisted_balls.py # 实验 26：笔记 27 —— 方向 1 (c-胖椭圆弱网/曲率锁死/分层强网) 与方向 2 (3D 对称指数 Halton 与全球放大突破) 认证
    ├── exp27_cantor_halton_and_fat_duality.py # 实验 27：笔记 28 —— 对偶护城河相变、核吸附强网与对抗反超（17>16, 13>12）、主宰轴三扇区轮换及二元康托尔零损耗全同构认证
    ├── exp28_last_breath_alteration_and_s3_frontiers.py # 实验 28：笔记 29 —— 去 log|V| 截断版 HS、R(3,4,r=4)[216/216] 球面突破、十点球冠 20/20、有界球至少 19/20 与四重非常规屏障认证
    ├── exp29b_local_ball_traces.py # 六点跨层球迹和 19 点实例的独立整数核验
    ├── exp29_volumetric_paradox_and_moat_collapse.py # 实验 29：笔记 30 —— 路线 2 (容器空影屏障 & 体积壳层度数悖论) 与路线 1 (护城河坍缩 & N=36,r=3 横截 11/6 新纪录) 认证
    ├── exp30_holy_grail_3d_ball_breaking_2.py # 实验 30：笔记 31 —— 330子集双向完备证书、r=3 新纪录 60/31、19点整数构造 40/19>2.10 与 r=5 及空球坍缩纯整数认证
    └── exp31_tightening_four_pillars.py # 复核笔记 32 的有限见证，输出具体球迹数、最小网和 LP 值
└── lean/                      # Lean 核心层与 Mathlib 分析层，命题及复核范围见 lean/README.md
    ├── EpsNets3D.lean         # 有限强网证书、连续开球与几何分离
    ├── EpsNets3D/             # 几何、分阶段二项概率、胖椭圆微格与精确证书模块
    ├── analysis/              # 实数分析、单对数紧界、固定轴比桶、多胞体等
    └── check.ps1              # 构建两层工程，检查语义契约与清单所列定理的公理依赖
```

---

## 5. 快速运行

```powershell
# 同步依赖环境
uv sync

# 运行首批精确整数覆盖与 LP 证书核验实验
uv run python experiments/exp01_conway_gap.py

# 可分别运行精确归约和分批选择的整数核验，两项只需 Python 标准库
python -X utf8 -B experiments/verify_navigation_transfer.py
python -X utf8 -B experiments/verify_exact_batches.py

# 构建 ε-网的核心库和实数分析层，并检查语义契约
& ./lean/check.ps1
```
