# 2101　兼用两种谱投影，几何格号的熵公式到十六条路

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [1919](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md) · [2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) · [2100](2100_weighted_level_sets_for_eleven_geometric_path_reports.md) · [2102](2102_geometric_reports_on_arbitrary_fixed_stars_with_unequal_precisions.md) · [有限核验](../experiments/handbook_20261223/two_projections_for_sixteen_paths.py)

<a id="main"></a>

下文引用中，G 指[笔记 2098](2098_third_moments_of_four_step_counts_and_three_hidden_incidence_paths.md)、H 指[笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md)、I 指[笔记 2100](2100_weighted_level_sets_for_eleven_geometric_path_reports.md)。

沿用 [笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) 的假设及 [笔记 2100](2100_weighted_level_sets_for_eleven_geometric_path_reports.md) 的尾界。共同末行 $j$ 由 $k$ 条三步路到达。给出起点串 $p$、末行自身两个坐标的格号 $B_j$，以及每条路的首步斜率或中间横坐标的一个格号，合记 $Z$。网格宽 $r=m^{-\epsilon}$。这里允许每个位置的起终对各有 $m^{o(1)}$ 个预留选择，任取 $m^{3+3k-o(1)}$ 份记录作均匀分布。

**定理 1。** 每个固定 $1\le k\le16$，$0<\epsilon\le1$，均有
$$
 \boxed{\displaystyle H(j\mid p,B_j,Z)
                   =\big((3-(k+2)\epsilon)_++o(1)\big)\ln m.}       \tag{1}
$$
除比例 $o(1)$ 的记录以外，候选末行数至多 $m^{(3-(k+2)\epsilon)_++o(1)}$。对固定 $k>16$，熵除以 $\ln m$ 的上界可取
$$
                         \left(3-\frac{2k+22}{3}\epsilon\right)_++o(1).
                                                                    \tag{2}
$$
同样有候选数的典型上界。严格唯一性仍按 I 的条件。此处的谱论证允许每条末行有次幂数量的难区分对象。

由于 H、I 已处理 $\epsilon>2/9,\ k\ge12$，只须考虑 $0<\epsilon\le 2/9,\ k\ge12$。我们会用短表截断，还会用完整图的三个矩阵。二者不能混淆。

<a id="s1"></a>

## 1　固定图上的两个矩阵

令 $T=A/m$，以行为第一下标。分格均用 $R=r m^{o(1)}$，覆盖 H 式 (4) 的误差。把每点 $p$ 按其邻行的斜率格 $I$ 拆成 $(p,I)$，每面旗只去相应副本，得到矩阵 $U$。另把每行 $j$ 按邻点的横坐标格 $K$ 拆成 $(j,K)$，得到矩阵 $V$。即 $U$ 的两个下标是 $i,(p,I)$，$V$ 的是 $(j,K),q$。定义
$$
                S_1=U^\top TT^\top,\qquad S_2=U^\top TV^\top .
$$
第一矩阵以 $m^{-3}$ 为单位计首步斜率已分格的全部三步路。第二矩阵同时保留最后一点的横坐标格。允许回退。

按 [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) 式 (1)，第 $a$ 个奇异值的平方满足
$$
 \sigma_a(T)^2\lesssim_* a^{-1/3},\qquad
 \sigma_a(U)^2,\ \sigma_a(V)^2\lesssim_* m^{-1}+(r/a)^{1/3}.
$$
拆点不增加同行的横坐标重数，同一点的不同副本没有共同邻行，其余点对的共邻数不增加。对 $V$ 用对偶。故两个稀疏度因子可分别使用。把三个因子各截去最大的 $l-1$ 项，余乘积的算子范数至多三项第 $l$ 奇异值之积，截去部分的总秩至多 $3(l-1)$，由此对 $G_b=S_b^\top S_b$ 有
$$
 \begin{aligned}
 \lambda_a(G_1)&\lesssim_*m^{-1}a^{-2/3}+r^{1/3}/a,\\
 \lambda_a(G_2)&\lesssim_*m^{-2}a^{-1/3}+r^{2/3}/a .                \tag{3}
 \end{aligned}
$$
第二个矩阵虽有许多副本，但中间的 $T$ 使总秩至多 $m^{3+o(1)}$。第一式也可直接用 1917。

<a id="s2"></a>

## 2　从谱分解到逐对重合率

对同一末行方格中的 $j,j'$，令 $P_{jj'}$ 为 H 保留的短表中，两条路具有同一起点且指定读数相同的选择数，除以 $m^3$。位置不同的路表可先取并，匹配条件可放宽为两个读数任一匹配。由短表长，$0\le P_{jj'}\lesssim_*1$。未在同一方格内的条目置零。

给对称矩阵 $G$ 记 $\mathcal D(G)_{jj'}=\sum_{|K-K'|\le2}G_{(j,K),(j',K')}$。两个接近的首步斜率可能分在相邻格，$G_b$ 却只计算格号相同的情形。用两套宽度为 $4R$ 的斜率网格，第二套平移 $2R$。每对相距至多 $R$ 的斜率至少在其中一套网格同格。用 $G_b^{(a)}$ 区分两套网格。由 H 式 (4)，
$$
 \begin{aligned}
 P_{jj'} &\lesssim_* m^3\sum_{a=1}^2\mathcal D(G_2^{(a)})_{jj'},\\
 P_{jj'} &\lesssim_* m^3\sum_{a=1}^2 (G_1^{(a)})_{jj'} .             \tag{4}
 \end{aligned}
$$
两处都只以非负的完整计数来控制所选路的数目。以下按一套网格写式子，最后合并常数份。

**引理 2。** 允许再丢去比例极小的一批末行，丢弃方式同 H 第四节。对留下的末行，有非负数组 $A_{jj'},B_{jj'}$ 满足
$$
 \begin{aligned}
         P_{jj'}&\lesssim_* r^{1/3}+A_{jj'},&
                              \sum_{jj'} A_{jj'}^3&\lesssim_* m^3,\\
         P_{jj'}&\lesssim_* r^{2/3}+B_{jj'},&
                              \sum_{jj'} B_{jj'}^2&\lesssim_* m^3/r .
                                                                    \tag{5}
 \end{aligned}
$$

**证明第一行。** 令 $n_0=\lceil m^3r\rceil$，分出 $G_1$ 的前 $n_0$ 个谱方向，若不够则全取。从 (3) 得这部分迹至多 $\lesssim_* r^{1/3}$。对角元非负，剔除例外末行后每个保留对角元至多 $\lesssim_*m^{-3}r^{1/3}$。正半定性用两个对角元的几何平均控制相应条目。

其余方向按秩 $a\in[l,2l)$ 分成二进块 $G^{(l)}$。因 $l\ge n_0$，每块迹至多 $\lesssim_* m^{-1}l^{1/3}$，平方范数和至多 $\lesssim_*m^{-2}l^{-1/3}$。再次按对角元在全部二进块上同时剔除例外末行。留下的条目绝对值至多 $\lesssim_*m^{-4}l^{1/3}$，于是
$$
                \sum_{jj'}|m^3 G^{(l)}_{jj'}|^3
                  \lesssim_*m^9(m^{-4}l^{1/3})(m^{-2}l^{-1/3})
                  =m^3 .
$$
把这些绝对值相加作为 $A_{jj'}$，二进档数只给次幂因子。

**证明第二行。** 对 $G_2$ 同取前 $n_0$ 个谱方向，记其矩阵为 $G_{\rm top}$。由 (3) 迹至多 $\lesssim_*r^{2/3}$。按每条末行上全部副本的对角元之和来剔除例外，保留下的每行这项和至多 $\lesssim_* m^{-3}r^{2/3}$。对每个副对角线 $K-K'=j_0$ 用正半定性再用 Cauchy 得
$$
                 |\mathcal D(G_{\rm top})_{jj'}|
                                      \lesssim_*m^{-3} r^{2/3}.
$$
余矩阵 $G_{\rm bot}$ 的平方范数和至多
$$
 \lesssim_* m^{-4}\sum_{a\le m^{3+o(1)}}a^{-2/3}
                         +r^{4/3}/n_0\lesssim_*m^{-3}.
$$
$\mathcal D$ 的每项最多加 $O(1/r)$ 个条目，且不同位置用不同条目，所以
$\sum_{jj'}|m^3\mathcal D(G_{\rm bot})_{jj'}|^2\lesssim_*m^3/r$。取绝对值为 $B_{jj'}$ 即得。所有对角截断只用了常数或对数次 Markov 不等式，符合 H 的剔除约定。引理证毕。

<a id="s3"></a>

## 3　只在较小重合率上用局部几何

当 $k\ge5$，(5) 给
$$
                \sum_{\{P_{jj'}>K r^{2/3}\}}P_{jj'}^k\lesssim_*m^3,
                                                                    \tag{6}
$$
这里 $K=m^{o(1)}$ 充分大。先对 $P_{jj'}>K r^{1/3}$ 用第一行及短表上界。对剩下介于两门槛间的条目用第二行，上界为
$$
                  \lesssim_* r^{(k-2)/3}\,m^3/r\le m^3.
$$
只用第一种拆分达不到 (6) 的低门槛。

在 $P_{jj'}\le K r^{2/3}$ 的范围，先按 H 第六节去掉中间点相同的项，其对非对角 $k$ 次矩的贡献仍至多 $\lesssim_*m^3$，因 $k\ge5$。其余部分用 I 第二节的尾界，$P$ 已除过 $m^3$，现在只需控制
$$
               P\lesssim_* r\,\min\{ Z(j,j'),r^{-1/3}\}.
$$
故只在 $0\le u\le\epsilon/3$ 需要 $I_3(u)$。在这个区间，$8u\le1-\epsilon$，所以 I 式 (2) 的三次递推全都使用第一项，
$$
                            I_3(u)=16u .
$$
合并 (6) 和 I 式 (4) 的分档计算，得到
$$
           \sum_{jj'} P_{jj'}^k\lesssim_* m^3+
                    m^6 r^{2+k}\max\{1,r^{-(k-16)/3}\}.             \tag{7}
$$
乘 $m^{3k}$ 即控制同一输入、同一报告的有序记录对总数。除以 $m^{3+3k-o(1)}$，对候选数用 Markov 不等式，按 H 第六节回到原表，便得 (1)、(2) 的上界。下界由报告数和预留表长度直接给出。证毕。

<a id="s4"></a>

## 4　从共同末行到固定图

取任意固定简单二部图，两侧顶点分别赋予点和行标号。每条边按两端标号选用预定短表中的一条三步路，中间只读一个标量。对 $n$ 个顶点、$e$ 条边的任意 $m^{3n-o(1)}$ 份保留记录，同时读出所有顶点的两个坐标格号和所有中间格号，记为 $Y$。允许同侧重复标号。

指定一个顶点次序，令 $k_v$ 为顶点 $v$ 在它之前的邻居数。若每个 $k_v\le16$，则
$$
             H(Y)\ge
       \left(\sum_v\min\{3,(2+k_v)\epsilon\}-o(1)\right)\ln m .       \tag{8}
$$
特别当 $\epsilon\le 3/(\max_v k_v+2)$ 时，
$$
                       H(Y)=((2n+e)\epsilon+o(1))\ln m .             \tag{9}
$$
这给出普通几何网格上的联合信息量。与档案 1919 排除低次零集邻域的结论不同，这里考察整个离散分布。若有更大的 $k_v$，(8) 中该顶点可用 $\min\{3,(2k_v+22)\epsilon/3\}$。

**证明。** 给定报告，从前向后恢复标号。已有 $k_v>0$ 个邻居时，用这些已知标号作起点，当前标号作末端。在点侧换成对偶，列坐标 $(s,-b)$ 与点坐标 $(x,-y)$ 的换号至多增加常数份相邻格候选。所需的两个中间读数在对偶下互换。

为处理相关删选，可在每个星形的全部预留记录中剔去不合格项，再剔除报告桶大于上面门槛一个 $m^\eta$ 因子的记录。由 (7) 及 H、I 的证明，在固定 $\eta>0$ 下所删个数是满规模乘可任取充分慢趋零的次幂小量。一个星形扩到全图，选择数至多 $m^{3(n-1-k_v)+o(1)}$，来自其余顶点及各短表。因而同时删去这些例外后仍有比例 $1-o(1)$ 的全图记录。若 $k_v=0$，直接用 H 第二节的单格点数。

固定一个报告，逐顶点的候选数上界可相乘。全体标号决定后，中间路表又只多 $m^{o(1)}$ 个选择。于是对好记录，给定报告后的条件熵至多为各候选数对数之和。坏记录比例趋零，熵至多 $O(\ln m)$。令 $\eta$ 趋零，总熵减去条件熵给 (8)。格号总数给 (9) 的另一侧。证毕。

**例子。** 完全二部图 $K_{16,t}$ 可先摆十六个顶点，再摆其余 $t$ 个，$t$ 任意固定。在 $\epsilon=1/6$ 时，全部 $32+18t$ 个标量的格号有 $(16/3+3t+o(1))\ln m$ 的熵。已知前十六个标号后，其余每个标号虽只读到 $m^{-1/6}$ 精度，却都只剩次幂多个候选。该断言只针对上述保留规模的记录。
