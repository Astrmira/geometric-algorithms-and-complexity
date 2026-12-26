# 1674　平面凸集弱网的对数指数低于二分之一

2026-12-26 UTC · 手册第 2 问 · [平方根对数](1673_a_square_root_of_a_logarithm_in_the_planar_weak_net_bound.md#main) · [竖段配权](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#main) · [有序表](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>
**定理 1。** 存在绝对常数 $\delta\in(0,1/2)$，使任意有限支撑的平面概率对全体凸集都有大小至多
$$
                    O\big(R^{3/2}(\log(2R))^{1/2-\delta}\big)
$$
的弱 $1/R$-网。这里没有算出可实用的 $\delta$。手册第 2 问在平面的紧阶仍开放。

## 1　把梯形预算放大到一个对数

使用[笔记 1672](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#main) 第二种配权问题。没有横距档上限，$D=n/t$，每个梯形的负载上限为 $Kt$，其中 $1\le K\le 10\log_2(2D)$。则有绝对常数 $0<\gamma<1/2$ 使
$$
                 W\lesssim D^{3/2}\sqrt K\,(\log(2D))^{-\gamma}.     \tag{1}
$$

**证明。** 由笔记 1672 在 $r=1$ 处的估计，若无此改进，可取反例序列
$$
     m=\sqrt{D/K}\longrightarrow\infty,\qquad
     L=\log(2m),\qquad W=K^2m^3 L^{o(1)} .
$$
此时 $K=O(L)$。按该文第二种情形抽样，$u=W/(2048DK)=mL^{o(1)}$。使用原行权高度前缀、区间冲突和上链三种删除，存留旗数期望为 $\Omega(Wu)$。

还需控制每个样本的历史。对每个正权行 $i$ 和其中两端点决定的梯形 $A$，令
$$
                 M_A(q)=\sum_{j:q\in T_j,\ z_{jq}\in A}\lambda_j .
$$
对整数 $a\ge1$，本行 $M_A(q)\ge a/4$ 的点至多 $4Kt/a$ 个。条件于两端点入样，除概率 $m^{-30}$ 外，这些点的入样数为 $O(Ku/a+L)$。对 $M_A(q)<a/4$ 的点，条件于行 $i$ 入样，除去该行，作贡献的入样行数均值至多 $ca/4$。故 $a\ge C L$ 时达到 $a$ 行的概率至多 $m^{-30}$，含自身可能的一行。这里用独立伯努利和的尾界。分别只需检查入样的端点对和三元组，允许重复。先乘相应不同点全部入样的概率再求和，对 $1\le a\le\lceil 3W\rceil$，每条入样行总失败概率为 $O((1+u)^3(1+W)m^{-30})$。再按行的入样概率求和，结果为 $o(1)$。

行数、点数各在均值的半倍至两倍之间，且各入样行至多 $2u$ 点，也以趋一概率成立。原旗数二阶矩为 $O(W^2u^2)$，因为条件于行样本，每行入样点数二阶矩为 $O(u^2)$，可用 Cauchy–Schwarz 再用行数二阶矩。故可固定一个好样本，原点数、行数和余旗数分别为
$$
       N=K m^3L^{o(1)},\qquad J=K^2m^3L^{o(1)},\qquad
       A_0=K^2m^4 L^{o(1)} .                                        \tag{2}
$$
最后一个上界也可直接用行长。

**先对偶切分。** 在每旗自己的区间上，应用[笔记 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 的对偶切分，取参数 $K$，高冲突门槛取充分大的常数倍 $N/K$。按行参数再切，使每组至多 $\lceil J/K^2\rceil$ 行，如[笔记 1302](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english)。共 $O(K^2)$ 组，每组 $O(N/K)$ 点，损失至多
$$
                   A_0/2+O(KN+K A_0/N).
$$
两个余项都是 $o(A_0)$。所以有一组有至少 $m^4 L^{-o(1)}$ 旗，且两边各至多 $m^3 L^{o(1)}$。若直接以较大的 $J^{1/3}$ 为度数标尺，原有的归一化密度就会损失一个固定对数幂。这一步的组数恰能抵消 (2) 中的 $K^2$。

现在只在此组内用笔记 1662 定位单一二进横距档，再按[笔记 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#main) 分高度、排序、截齐。各行长度为 $m L^{o(1)}$，两侧规模为 $m^3 L^{o(1)}$。在宽度参数 $v$ 的任意仿射带中，若某行的一批点各有至少 $a$ 次高度 $H_j\ge16v$ 的较早使用，取最左和最右点的梯形。每个被数的平移均在其中，因为较早的实际高度不超过当前高度的 $1.005$ 倍，向下平移至少 $8v$。以上同时抽样事件给出 $O(Ku/a+L)$ 个点，$a<C L$ 时另用 $2u$。因 $K=O(L)$，统一为
$$
                              O(uL/a+L).
$$
切分、删旗与事后选择行序不会增加原梯形内入样的贡献数。这个历史界正是[笔记 1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main) 所用的界。行严格凹，放缩到共同横距档后，割线的斜率区间如笔记 1664 两两分离。因此上述组不可能存在，证明了 (1)。$\square$

## 2　两条估计分别负担一部分成本

沿用笔记 1673 的分带及按占用数分组，$T=\lceil\log_2(2R)\rceil$，$B\le C_0T$ 为二次幂，$t=\lfloor ckB^{-1/4}\rfloor$，$D=n/t\asymp R B^{1/4}$。每个 $B$ 用该文第二种规划，方向记录单价一、梯形项单价 $T$，故只需 $K=2T$。令 $X=R^{3/2}\sqrt T$。对可能出现的对偶配权，(1) 和笔记 1672 (2) 分别给出
$$
       W\lesssim X B^{3/8} T^{-\gamma},
       \qquad
       W\lesssim X B^{3/8-12}+R B^{1/4}(T+B^4).                       \tag{3}
$$
取前一主项的四分之一次方与后一主项的四分之三次方相乘，并保留余项，得
$$
           W\lesssim X T^{-\gamma/4} B^{3/8-9}+R B^{1/4}(T+B^4).
$$
这是 $\min(a,b+c)\le a^{1/4}b^{3/4}+c$。取充分大的常数倍为规划预算 $W_0$，使任何配权都小于 $W_0/2$。故有总权至多 $tW_0$ 的方向记录，以及代价 $O(W_0)$ 的四边形网。对所有未中的包，上截后仍有总兼容权至少 $t/2$。乘笔记 1673 的短区间成本 $O(B^6)$，首项关于 $B$ 的指数为 $-21/8$。对二次幂求和，余项至多 $O(R T^{11})$。另有横距集中的 $O(R^{5/4})$。相同递归系数适用于 $R^{3/2}T^{1/2-\gamma/4}$，故 $\delta=\gamma/4$ 可用。$\square$

若只要对数指数 $1/2$，笔记 1673 的第一种证明无须 (1)，也不涉及这里用到的历史、代数高度和行间转移。

<a id="english"></a>

# A logarithmic exponent below one half for planar convex weak nets

**Theorem 1.** For some absolute $\delta\in(0,1/2)$ every finitely supported planar probability admits a weak $1/R$-net for all convex sets of size
$$
                     O\big(R^{3/2}(\log(2R))^{1/2-\delta}\big).
$$
This gives no practical numerical value for $\delta$. The planar order in Handbook Problem 2 remains open.

## 1. Allowing a logarithmic budget on trapezoids

Use the second angular packing problem of [Note 1672](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#english) with no cap per abscissa bin. Write $D=n/t$ and allow load $Kt$ on each trapezoid, $1\le K\le 10\log_2(2D)$. For an absolute $0<\gamma<1/2$ we have
$$
                  W\lesssim D^{3/2}\sqrt K\,(\log(2D))^{-\gamma}.    \tag{1}
$$

**Proof.** By Note 1672 at $r=1$, if the saving fails take a sequence with
$$
     m=\sqrt{D/K}\longrightarrow\infty,\qquad
     L=\log(2m),\qquad W=K^2m^3 L^{o(1)} .
$$
Then $K=O(L)$. Sample as in the second case there with $u=W/(2048DK)=mL^{o(1)}$. After the height prefix, conflict and upper chain deletions we expect $\Omega(Wu)$ flags.

For each positive row $i$ and trapezoid $A$ on two of its entries put
$$
                M_A(q)=\sum_{j:q\in T_j,\ z_{jq}\in A}\lambda_j .
$$
For integer $a\ge1$ the row has at most $4Kt/a$ labels with $M_A(q)\ge a/4$. Conditional on sampling the endpoints, at most $O(Ku/a+L)$ of these are sampled except with probability $m^{-30}$. At a label with $M_A(q)<a/4$ the expected number of contributing sampled rows other than $i$, conditional on selecting $i$, is at most $ca/4$. For $a\ge C L$ the probability of reaching $a$ rows even counting $i$ is at most $m^{-30}$. Both estimates use Bernoulli tails. Only sampled pairs and triples, allowing repetitions, are needed. Multiply first by the sampling probability of the distinct sites and sum for $1\le a\le\lceil3W\rceil$. Failure costs $O((1+u)^3(1+W)m^{-30})$ per selected row. Summing with row selection probabilities gives $o(1)$.

With probability tending to one, both vertex counts are within a factor two of their means and each selected row has at most $2u$ entries. The initial flag count has second moment $O(W^2u^2)$ by conditioning on the sampled rows, using Cauchy–Schwarz with the $O(u^2)$ second moment of each row length, and taking the row count second moment. Thus fix a good sample with original site and row counts and retained flag count
$$
       N=K m^3L^{o(1)},\qquad J=K^2m^3L^{o(1)},\qquad
       A_0=K^2m^4 L^{o(1)} .                                        \tag{2}
$$
The upper bound on the last count also follows from row lengths.

**Cut before localizing.** Apply the dual cut of [Note 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english) with the individual flag intervals, parameter $K$ and conflict threshold a large constant times $N/K$. Subdivide in row parameter order to cap each group at $\lceil J/K^2\rceil$ rows as in [Note 1302](1302_a_weighted_local_cut_for_rows_and_their_duals.md#english). There are $O(K^2)$ groups of $O(N/K)$ sites each, losing at most
$$
                   A_0/2+O(KN+K A_0/N).
$$
Both error terms are $o(A_0)$. Hence one group has at least $m^4 L^{-o(1)}$ flags and both sides at most $m^3 L^{o(1)}$. Using the larger $J^{1/3}$ as a degree scale could have lost a fixed power of the logarithm in normalized density. The number of groups cancels the $K^2$ in (2).

Now within this group apply Note 1662 to get one horizontal bin and [Note 1664](1664_extracting_ordered_concave_rows_with_sublogarithmic_losses.md#english) to group heights, order and truncate rows. The two side counts are $m^3 L^{o(1)}$ and row length $m L^{o(1)}$. For a band of half-width $v$, take entries of a row in the band with at least $a$ earlier uses of heights $H_j\ge16v$. Use the trapezoid of their extremes. Each counted shift lies inside as the earlier actual height is at most $1.005$ times the current height, and the displacement is at least $8v$. The uniform event gives $O(Ku/a+L)$ entries for $a\ge C L$. Use $2u$ for smaller $a$. Since $K=O(L)$ this is uniformly
$$
                            O(uL/a+L).
$$
The cut, the deletions and the subsequent choice of order can only reduce the number of sampled contributions in an original trapezoid. This history bound suffices for [Note 1666](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#english). Strict concavity holds, and the secant intervals after horizontal normalization are separated as in Note 1664. This contradicts that result. $\square$

## 2. Combining the two estimates

Use the slabs and bin occupancies of [Note 1673](1673_a_square_root_of_a_logarithm_in_the_planar_weak_net_bound.md#english), with $T=\lceil\log_2(2R)\rceil$, dyadic $B\le C_0T$, $t=\lfloor ckB^{-1/4}\rfloor$ and $D=n/t\asymp R B^{1/4}$. For each $B$ the second program there prices directions at one and the trapezoid term at $T$, so we need $K=2T$. Put $X=R^{3/2}\sqrt T$. For the possible dual packings, (1) and Note 1672 (2) give
$$
       W\lesssim X B^{3/8} T^{-\gamma},
       \qquad
       W\lesssim X B^{3/8-12}+R B^{1/4}(T+B^4).                       \tag{3}
$$
Use $\min(a,b+c)\le a^{1/4}b^{3/4}+c$ to obtain
$$
           W\lesssim X T^{-\gamma/4} B^{3/8-9}+R B^{1/4}(T+B^4).
$$
Take the program budget $W_0$ a sufficiently large multiple of this expression that all packings have weight less than $W_0/2$. This gives total record weight at most $tW_0$ and a quadrilateral net of cost $O(W_0)$. Every missed hull retains at least $t/2$ compatible weight after capping at the starts. Multiplying by the $O(B^6)$ cost in Note 1673 leaves exponent $-21/8$ on $B$ in the leading term. Sum over dyadic $B$. The remainder is at most $O(R T^{11})$, besides $O(R^{5/4})$ for horizontal concentration. The same recursive coefficient applies to $R^{3/2}T^{1/2-\gamma/4}$, giving $\delta=\gamma/4$. $\square$

For the exponent $1/2$ alone, the first proof of Note 1673 bypasses (1) and all uses of history, algebraic height and transfer between rows.
