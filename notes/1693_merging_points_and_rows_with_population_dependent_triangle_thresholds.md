# 1693　按邻域人数定三角形门槛，同时合并极近的点和行

2026-12-26 UTC · 手册第 2 问 · [局部三角形网](1675_local_triangle_nets_and_nearest_dominated_sites.md#main) · [样本上的聚类](1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main) · [图表和间距](1677_an_early_table_of_high_relative_density_and_a_finite_choice_of_coordinates.md#main) · [English proof](#english)

<a id="main"></a>

## 1　预刺点成本降至抽样人数的常数倍

仍用 1675 的 $n$ 个原始标号、$0<\pi\le1$、$Q_i,T_i,\Delta_i(p)$ 和支配关系。预列分级的可逆仿射图，第 $j$ 级至多 $2^{C(j+1)}$ 张，$j\ge0$。点数一律按标号计。

**引理 1。** 一次选取 $O_C(n\pi)$ 个原始标号即可保证以下结论。在第 $j$ 级任一张图中，若以某点为中心、半径 $12s$ 的最大范数球有 $P$ 个原始标号，则未中闭三角形在同心半径 $s$ 球内至多含
$$
                  C'\pi^{-1}(1+j+\log(2+\pi P))                     \tag{1}
$$
个原始标号。这里未中指整个三角形不含所选标号。

用 1675 的九套格。对每一图及整数 $a\ge0$，每套取人数至多 $2^a/\pi$ 的极大非空迹，迹间不交。全局共享一次概率 $\pi$ 的独立抽样。对任一这样的迹，未能命中所有含至少 $K(1+a+j)/\pi$ 个迹中标号的三角形的概率至多 $2^{-M(1+a+j)}$，其中 $M>C+3$ 固定，$K$ 足够大。事实上，人数 $v$ 不足门槛时自动成功，否则样本少于 $\pi v/2$ 用二项下尾。给定样本数用有界 VC 维网估计，所需数至多
$$
 C_1\frac{\pi v}{K(1+a+j)}
       \left(\log(2+\pi v)+M(1+a+j)\right)\le \pi v/2 .
$$
失败迹另补 $O(\pi v)$ 个标号即可。对 $a,j$ 和各图求和，修补期望 $O(n\pi)$。取 $a$ 为使 $2^a\ge\pi P$ 的最小非负整数，按 1675 选一格包含小球而在大球内，即得 (1)。若用无限多级，可先取有限级再用原始标号的有限性。

**引理 2。** 对每个原始行项 $(i,p)$，按横距排列本行被 $p$ 支配的标号，平局按标号。独立抽样后可删掉一些旗，使每个余旗的任意前 $v$ 个这样的标号中最多有
$$
                                  K_1(1+\pi v)                      \tag{2}
$$
个入样。对每条行，条件于该行入样，被删期望至多 $\pi|T_i|/100$。每次按原始点样本检查。

条件于 $p$ 入样，检查前 $\lceil 2^a/\pi\rceil$ 项，不足则全取。均值不超过 $2^a+1$，用二项上尾并对 $a\ge0$ 求和，取大常数 $K_1$ 即可。这里不再预先删除所有同时入样的最近支配对。

## 2　只保留早段表的精度到中段所需的位置

用 1676 第 2 节及 1688 式 (5) 的早段数据，允许其规模指数为任意固定大常数。仍用 $m,L,G,\tau,H_-,H_+,B=m^5$，$L\asymp\log m$，$G\ge m^{1-o(1)}$，$0<\tau\le\min(1,H_-)e^{-G}$。令 $N,J,A$ 是早段点数、行数、旗数，分别在 $m^3,m^3,m^4$ 的固定对数幂因子内。原始标号都用同一坐标变换，活动点和行均有坐标界。每个活动点都有 1688 第 3 节所用的中段出现。设 $x=N/N_*$，其中 $N_*\ge\max(N,\pi n)$ 且 $x^{-1}\le L^{O(1)}$。要求有引理 1 第 $j=O(1+\log(1/x))$ 级的一张预备图，与归一图互换的 Lipschitz 常数不超过 $Z_*$，$\log Z_*\le G/m^{0.0002}$。使用 (1)、(2) 和 1677 式 (1) 的样本人数转移。

**命题 3。** 在这些条件下，可得到双向割线图，两侧和旗数仍分别在 $m^3,m^3,m^4$ 的固定对数幂因子内。任意两侧比例 $a,b$ 之间的旗比例至多 $(ab)^{11/20}$，相对密度至少为
$$
               c\,\frac{A}{(NJ)^{2/3}}\frac1{\sqrt{1+\log(1/x)}} .   \tag{3}
$$
最大度若在原表为 $mL^{O(1)}$，新表亦然。代表点仍是真实标号，保有原中段出现。代表行仍是原来的抬高直线。新残差至多 $4\tau e^{G/2}$，同行横距和共点斜率差均超过同一个 $\xi$，$\log(1/\xi)\le G/m^{0.0001}$。

### 2.1　先使每个活动端点附近只有对数幂个原样本

执行 1676 第 2 节证明到删完近斜率冲突为止。具体地，用 1675 引理 3 分色，各色用 1660，合并后用 1676 引理 1，未用点样本照计。令 $T=L^{12(C+1)}$，其中 $C$ 包住该篇全部输入指数。保留除 $o(A)$ 外的旗，每个仍有旗的端点在某公共半径 $4r_0$ 内同侧人数小于 $T$，$\log(1/r_0)\le G/m^{0.0002}$。用原行对共点数至多 $8h+1$，$h=L^{O(1)}$ 为梯形上限，删去每一共点的近方向冲突。可取 $\xi=r_0^2/100$，在任一余标号的邻行中，斜率差都超过 $\xi$。这些步骤均在该篇使用最近支配对之前，不需要该项删除。

### 2.2　在空隙中同时合并

令 $D_*=\exp(G/m^{0.00005})$。在 $[\tau,\tau e^{G/2}]$ 内取形如 $(r,D_* r]$ 的连续不交区段，共 $\lfloor m^{0.00005}/2\rfloor$ 个。对每个端点，至多 $T$ 段内存在同侧其他端点到它的距离，采用两平面各自的最大范数。对旗平均，选一段，删去任一端有上述邻居的旗，合计 $o(A)$。在两侧各自的余端点中，距离至多 $r$ 是等价关系，类内直径至多 $r$，异类距离超过 $D_*r$。

每类取一个活动代表。两类间有原旗就连一次，暂记为代表边。代表旗的关联误差至多 $\tau+3r\le4r$，用 $0\le x',s\le1$。代表点距原标号至多 $r$。共用代表点的两代表行若斜率差不超过 $\xi$，则两行距离至多 $3\xi$，每行这样的候选至多 $T$。所有共同代表点的横跨度小于 $\xi$，否则由两处残差得行距离至多 $40r/\xi<D_*r$，与异类分离矛盾。因此这些共同代表点至多 $T$ 个，因它们在同一代表行附近，直径至多 $3\xi$。交换两侧，用 $b=Y-sx'$，同理处理同行近横距。删去全部这些冲突两端的代表边，至多 $O((N+J)T^2)$ 条，每条最多承载 $T^2$ 条原旗。由 1305 第 2 节有双向割线表示。

### 2.3　控制原旗的重数

同一点类内两标号在一条原行上互不支配时，其割线斜率同时属于两端的角区间，故这对标号至多在一条原行上互不支配。删去这类出现的两端仅付 $O(NT)$ 条原旗。单条原行在一个点类内的余项现在两两可比较。

对一个点类，记 $a_0$ 为活动标号数，$P_0$ 为归一图中以代表为中心、半径 $30 Z_*^2 r$ 球内的**原始人口**，置
$$
                           U=a_0+x\pi P_0 .
$$
因 $D_*>100 Z_*^2$，各球不交，故 $\sum U\le N+x\pi n\le2N$。各球半径小于 $r_0$，由人数转移，$\pi P_0\le 2(T+L^2)$，故 $1\le U\le L^{O(1)}$。

若类内 $p$ 支配同行的 $q$，则横距不超过 $r$。所有同一原行上被 $p$ 支配且横距至多 $r$ 的原始标号，均离 $p$ 至多 $r+2\tau$。这里可取 $r\ge2\tau$，在选段时略去首段即可。它们在预备图上落在半径 $2Z_* r$ 的球内。将球放大十二倍拉回，仍在上述人口球内。三角形 $\Delta_i(p)$ 未中，(1)、(2) 说明 $p$ 在该类内至多支配
$$
                    C_2(1+\log(1/x)+\log(2+U))                     \tag{4}
$$
个本行入样标号。因各对可比较，按对计数，每条原行在本类内的余项数也满足 (4)，仅改常数。

行类大小为 $V$ 时，原旗重数至多为 $U$ 与 $V$ 乘 (4) 这两数的较小者。第一项用第 2.1 节的共点斜率分离，同一原标号不可能接本行类中的两条原行。

### 2.4　对两种类大小求和

按点侧 $U$ 及行侧 $V$ 各自在二进档 $u,w$ 内分块，记所计非空代表块的最大相对密度为 $\delta$。计原旗有
$$
 \begin{aligned}
     A/2
       &\le C\delta (NJ)^{2/3}
               \sum_{u,w}(uw)^{-2/3}
                 \sqrt{uw(1+\log(1/x)+\log(2u))}\\
       &\le C'\delta (NJ)^{2/3}\sqrt{1+\log(1/x)} .
 \end{aligned}                                                       \tag{5}
$$
还应保证取得密度的块足够大。各档权重至多固定对数幂，非空档对数也至多固定对数幂。可先舍去代表边数小于 $m^4 L^{-C_3}$ 的块，取 $C_3$ 充分大，原旗损失 $o(A)$。仅在余块中取最大值，(5) 仍成立。按 1303，达标块两侧均有 $m^3 L^{-O(1)}$ 个代表。

最后在所取块内最大化边数除以两侧大小乘积的 $11/20$ 次方。相对密度不减，比例条件成立。由代表最大度至多原最大度的 $T$ 倍，在原最大度 $m L^{O(1)}$ 的使用情形，沿 1677 第 2 节知两侧及旗数仍合格。若未给最大度，先按 1303 去掉度超过 $m L^{C_4}$ 的部分，$C_4$ 充分大，只付 $o(1)$ 比例的旗。代表点均可按其本来身份调用中段。$\square$

<a id="english"></a>

## Merging points and rows with population-dependent triangle thresholds

**Preliminary piercing.** Use the notation of 1675. At level $j\ge0$ list at most $2^{C(j+1)}$ invertible affine charts. Then $O_C(n\pi)$ original labels suffice to guarantee (1) for every missed closed triangle in every chart. Here $P$ counts the original population of the concentric ball of twelve times the radius.

Indeed use the nine grids of 1675. Per grid, chart and $a\ge0$ take maximal nonempty traces of size at most $2^a/\pi$. They are disjoint for fixed choices. Use a single Bernoulli sample at rate $\pi$. In a trace of size $v$ the probability of missing a triangle containing at least $K(1+a+j)/\pi$ of its labels is at most $2^{-M(1+a+j)}$ for fixed $M>C+3$ and sufficiently large $K$. This follows from the binomial lower tail and the bounded VC estimate displayed after (1), conditioning on sample size. Repair failed traces for $O(\pi v)$ each, a summable expected cost. Take the least $a\ge0$ with $2^a\ge \pi P$ and a grid cell containing the small ball and contained in the larger one.

For each row entry order its dominated original labels by horizontal distance, breaking ties by label. After independent sampling, delete flags violating (2) for some prefix of length $v$. Conditional on row selection this costs at most $\pi|T_i|/100$ in expectation per row. Conditional on the label being sampled, apply binomial upper tails at the first $\lceil 2^a/\pi\rceil$ positions or the entire shorter list and sum over $a\ge0$. This replaces deletion of all simultaneously sampled nearest pairs.

**Proposition 3.** Start with the early data of Section 2 of 1676 and (5) of 1688, allowing any fixed powers of $L\asymp\log m$ in the scale bounds. The early counts $N,J,A$ are within such factors of $m^3,m^3,m^4$. Every point retains its middle occurrences. Assume $0<\tau\le \min(1,H_-)e^{-G}$, $G\ge m^{1-o(1)}$. Write $x=N/N_*$ with $N_*\ge\max(N,\pi n)$ and $x^{-1}\le L^{O(1)}$. Use (1), (2), the sample transfer (1) of 1677 and a preliminary chart at level $O(1+\log(1/x))$ with both Lipschitz bounds $Z_*$ satisfying $\log Z_*\le G/m^{0.0002}$.

There is a two-sided secant table at the same scales up to fixed powers of $L$, with rectangle fractions bounded by $(ab)^{11/20}$ for side fractions $a,b$, and relative density at least (3). Maximum degree $m L^{O(1)}$ is preserved up to powers of $L$. Representatives are actual points with their middle occurrences and actual raised lines. The error is at most $4\tau e^{G/2}$, with both gaps above $\xi$ where $\log(1/\xi)\le G/m^{0.0001}$.

**Proof.** Run Section 2 of 1676 through near-slope deletion. Its color step, the application of 1660, recombination and Lemma 1 of 1676 precede the use of nearest dominated pairs. For $T=L^{12(C+1)}$ with sufficiently large input exponent $C$, lose $o(A)$ flags and obtain fewer than $T$ same-side neighbors within $4r_0$ of every active endpoint, counting unused point samples, with $\log(1/r_0)\le G/m^{0.0002}$. Use the original row codegree bound $8h+1$ to separate slopes sharing an actual label by more than $\xi=r_0^2/100$.

Set $D_*=\exp(G/m^{0.00005})$. Fit successive disjoint intervals $(r,D_*r]$ in $[\tau,\tau e^{G/2}]$, omitting the first. Each endpoint has same-side distances in at most $T$ of these intervals. Averaging over flags selects one interval for which deleting flags at either such endpoint costs $o(A)$. Distance at most $r$ among remaining endpoints is now an equivalence relation on each side. Distinct classes are farther than $D_*r$ apart.

Choose one active representative per class, joining classes once if linked. The errors are at most $\tau+3r\le4r$ since $0\le x',s\le1$. Two representative rows at slope distance at most $\xi$ with a common point are within $3\xi$, hence at most $T$ candidates per row. Their common representative points have horizontal diameter less than $\xi$, since otherwise interpolation puts the rows within $40r/\xi<D_*r$. Thus all common points lie within diameter $3\xi$ and number at most $T$. The dual calculation uses $b=Y-sx'$. Delete both conflicts, at most $O((N+J)T^2)$ representative edges carrying at most $T^2$ original flags each. Apply Section 2 of 1305 for two-sided representations.

Two actual labels in the same class are incomparable by domination on at most one common row, by the secant and angular interval property. Remove both such occurrences at cost $O(NT)$. The surviving entries of any original row in one point class are pairwise comparable.

For a point class of size $a_0$ let $P_0$ count all original labels within $30 Z_*^2 r$ of its representative in normalized coordinates. Put $U=a_0+x\pi P_0$. These balls are disjoint since $D_*>100 Z_*^2$, so $\sum U\le2N$. Transfer gives $\pi P_0\le2(T+L^2)$. For an entry $p$ dominating another class member on the row, all dominated original row entries at horizontal distance at most $r$ lie within $r+2\tau\le2r$ of $p$. Their chart ball of radius $2 Z_* r$, enlarged twelvefold and pulled back, fits in the population ball. By (1) and (2) the number dominated in the class is at most (4). Pairwise comparability gives the same order for the original row's occupancy. For a row class of size $V$, multiplicity is at most the minimum of $U$ and $V$ times (4). The first bound holds by slope separation at each actual point.

Group $U,V$ dyadically at $u,w$. There are at most $2N/u,J/w$ classes. As all sizes and multiplicities are at most fixed powers of $L$, first discard blocks with fewer than $m^4 L^{-C_3}$ representative edges, at cost $o(A)$ for large $C_3$. Using the largest remaining relative density $\delta$, bound multiplicity by the geometric mean of its two bounds and sum the convergent series (5). This proves (3). The retained scale bounds follow from 1303. If necessary trim degrees above $mL^{C_4}$ for sufficiently large $C_4$, losing a vanishing fraction. Finally maximize edge count divided by the product of side sizes to power $11/20$ within the chosen block. Relative density does not decrease and Section 2 of 1677 preserves the scales. $\square$
