# 394　每张小表都能实现任意分层和方向分离

2026-12-17 · [English proof](#english) · [分层匹配](379_reduction_to_linear_matchings_and_separated_directions.md#main) · [网格的局部约束](393_local_projective_rigidity_for_five_slopes_on_four_columns.md#main) · [全局不相容](395_global_obstructions_in_locally_realizable_layered_matchings.md#main)

<a id="main"></a>

## 1　即使让同时检查的边数缓慢增长

把标号分在 $\ell$ 个窗口中，边是从每个窗口各取一个标号的元组。称一张表线性，若不同边至多共用一个标号。分层要求每个层内的边两两无公共标号。以下 $\log$ 取自然对数。

**定理 1。** 当 $n$ 充分大，
$$
   3\le\ell\le\log n,\qquad
   2\le k\le\frac{\log n}{200\log\log n},\qquad
                \gamma=\frac1{8k},
$$
存在至多 $n$ 个标号的线性表。它有 $\Theta(n^{3/2+\gamma})$ 条边，最大点度至多 $4\ell n^{1/2+\gamma}$，并满足以下性质。

固定任意 $0<\delta<1/10$。可一次性选好每个标号的互异横坐标，窗口中心为 $0,\ldots,\ell-1$。任意给边分层，取任意满足 $a_{b+1}\ge4\ell^2a_b>0$ 的正数序列，使用误差区间
$$
                       [a_b/2,\ \ell^2 a_b] .                    \tag{1}
$$
则**任取至多 $k$ 条边**，都能选纵坐标满足 [379](379_reduction_to_linear_matchings_and_separated_directions.md#main) 的全部条件。共点边的斜率分离倍数可以任意预先指定。每次小表共用原横坐标、层号和区间，纵坐标可随所选小表变化。

取固定 $k$ 时边数超过 $n^{3/2}$ 一个固定幂。取最大的 $k$ 时还至少有常数倍的 $n^{3/2}(\log n)^{25}$ 条边。[395](395_global_obstructions_in_locally_realizable_layered_matchings.md#main) 会选一份分层，使得即使放开横坐标和区间也没有大规模的同时实现。

<a id="sparse"></a>

## 2　一个足以逐小表求解的条件

每次从 $1\le j\le k$ 条边中，各标出若干关联位置。禁止同时出现以下情况。

* 每边至少两处被标出，除至多两条边外，每边至少三处。
* 每个出现的被标标号都被标出至少两次。

设无此情形。在第 $r$ 个窗口中心 $r$ 附近的 $\delta/2$ 内任取互异横坐标 $x_v$。对任意至多 $k$ 条边，以每个涉及的标号的 $y_v$ 和每条边的 $s_e,t_e$ 为未知量，取关联算子
$$
                   (Ly)_{ve}=y_v-s_e x_v-t_e,\qquad v\in e .      \tag{2}
$$
这里 $y$ 在算子记号中包含全部未知量。

**引理 2。** $L$ 满行秩。其次存在一个齐次解，使不同边的 $s_e$ 两两不同。

**证明。** 若若干行有非零线性关系，以非零系数处为标记。每个出现的标号列要求系数和为零，故至少出现两次。每个使用的边在 $t_e,s_e$ 两列上要求系数和及横坐标加权和均为零。横坐标互异，故至少标出三处，矛盾。

若任意齐次解都使某两条边 $e,f$ 的斜率相等，则线性形式 $s_e-s_f$ 在 $L$ 的行空间内。对表示它的系数作同样标记，只在这两条边上不再要求横坐标加权和为零。它们的系数和仍为零，因此仍各需两处。这也是禁止的情形。在齐次解空间中避开有限个真子空间即可。$\square$

对边 $e$ 的层号 $b$，在 (2) 的右端指定 $a_b x_v^2$。由引理 2 有解。每个三点误差恰为
$$
                    a_b(x_1-x_0)(x_2-x_1),\qquad x_0<x_1<x_2 .
$$
两横距各至少 $0.9$，跨度小于 $\ell$，故落入 (1)。斜率区间宽度至多 $2a_b\ell$，满足 [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) 的 $200B_b/w'$ 上界。加入引理 2 的齐次解的大倍数，各边斜率区间按互不相同的速度平移，内部宽度及竖直误差均不变。表有限，所有分离要求可以同时满足。

<a id="prob"></a>

## 3　随机选边再删去少量边

每个窗口放 $p=\lfloor n/\ell\rfloor$ 个标号。独立抽 $M=\lceil n^{3/2+\gamma}\rceil$ 条边，每条边每个窗口独立均匀选一个标号。初始允许相同的边多次抽到。

两条抽取记录在至少两处重合的对数期望为
$$
                   O(M^2\ell^2/p^2)=O(\ell^4 n^{1+2\gamma})=o(M).
$$
任一标号的度数是均值 $M/p$ 的二项变量。由二项尾界取并，以趋于一的概率最大度数不超过 $4\ell n^{1/2+\gamma}$。

固定 $j$ 条不同抽取记录，在其上共标出 $t$ 处。第二节所禁的情形要求 $t\ge3j-2$。若没有一个被标标号只出现一次，这 $t$ 个位置可以分到至多 $t/2$ 个相等组。固定分组后，其发生概率至多 $p^{-t/2}$。跨窗口的相等要求根本不能发生，同窗口内各个被抽位置独立。分组数至多 $t^t$。置
$$
                          B=(\ell k)^2\sqrt{2\ell}.
$$
用 $\binom{\ell j}{t}t^t\le(\ell k)^{2t}$，所有禁止标记的期望总数至多
$$
 \begin{aligned}
    \sum_{j=1}^k M^j\sum_{t\ge3j-2}(B/\sqrt n)^t
       &\le 2\sum_{j=1}^k (2B^3)^j n^{1+\gamma j}\\
       &=o(M).
 \end{aligned}                                                    \tag{3}
$$
确实，$B\le(\log n)^5$，$2B^3\le(\log n)^{16}$，$\gamma k=1/8$，故右侧至多 $2k n^{1+1/8+16/200}$。选择同时满足度数界、坏对和禁止标记数为 $o(M)$ 的结果。每个坏对和每份禁止标记删去一条相关记录。删边不产生新的禁止标记，余下至少 $M/2$ 条边，定理得证。$\square$

这个构造不声称同一份纵坐标能通过所有检验。它排除的是仅凭抽出的常数规模子表的可实现性来压低边数的策略。若先通过全局分区、共享坐标或特定的长行结构得到额外条件，仍可研究那些条件下的小构型。

<a id="english"></a>

## English proof

An edge is a tuple with one label from each of $\ell$ windows. A table is linear if distinct edges share at most one label. A layering assigns a matching to each layer. Logarithms are natural.

**Theorem 1.** For sufficiently large $n$, let
$$
 3\le\ell\le\log n,\qquad 2\le k\le\frac{\log n}{200\log\log n},
                       \qquad \gamma=\frac1{8k}.
$$
There is a linear table on at most $n$ labels with $\Theta(n^{3/2+\gamma})$ edges and maximum degree at most $4\ell n^{1/2+\gamma}$ having the following property.

Fix $0<\delta<1/10$. One can fix distinct abscissae once and for all, with window centres $0,\ldots,\ell-1$. For any layering and any positive scales with $a_{b+1}\ge4\ell^2a_b$, use intervals $[a_b/2,\ell^2a_b]$. Every set of at most $k$ edges can be assigned heights satisfying all conditions of [379](379_reduction_to_linear_matchings_and_separated_directions.md#main), with any prescribed separation factor. Abscissae, layers and intervals remain fixed. Heights may depend on the subtable.

Fixed $k$ gives a polynomial excess over $n^{3/2}$. Even the largest allowed $k$ gives $\Omega(n^{3/2}(\log n)^{25})$ edges. [395](395_global_obstructions_in_locally_realizable_layered_matchings.md#main) will choose a layering with no large simultaneous realization.

**A sufficient sparsity condition.** Forbid any marking of incidences on $1\le j\le k$ edges in which every edge has at least two marks, all but at most two edges have at least three, and every marked label occurs at least twice among the marks. Assume this condition. Choose distinct abscissae within $\delta/2$ of the respective window centres. On any subtable of at most $k$ edges form the linear map with entries
$$
                 y_v-s_e x_v-t_e,\qquad v\in e,
$$
in the label heights and two variables per edge.

**Lemma 2.** This map has full row rank and its kernel contains a vector with all slopes $s_e$ distinct.

A nonzero row dependence would give a marking at its nonzero coefficients. Each label column requires coefficient sum zero, hence at least two marks per used label. Both the sum and the abscissa-weighted sum vanish on each used edge by the intercept and slope columns. Distinct abscissae force at least three marks. This is forbidden. If two slopes agreed throughout the kernel, their difference would belong to the row space. Marking a representation of this difference gives the same conditions except for two edges where only the intercept condition is available. They still need two marks each, again impossible. Avoid finitely many proper subspaces in the kernel. $\square$

Set the right hand side on edge $e$ in layer $b$ to $a_b x_v^2$. The system is solvable. Each triple has error $a_b(x_1-x_0)(x_2-x_1)$ for $x_0<x_1<x_2$. Each gap is at least $0.9$ and the span is less than $\ell$. Thus the error is in the required interval. Slope width is at most $2a_b\ell$, satisfying [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main). Add a large multiple of the kernel vector from Lemma 2. Slope intervals translate at distinct rates and all widths and errors stay fixed. This gives every required separation.

**Sampling and deletion.** Put $p=\lfloor n/\ell\rfloor$ labels in each window. Draw $M=\lceil n^{3/2+\gamma}\rceil$ edges independently, choosing one label uniformly and independently per window. Allow repeated draws. The expected number of pairs agreeing in at least two places is $O(M^2\ell^2/p^2)=O(\ell^4n^{1+2\gamma})=o(M)$. Each label degree is binomial of mean $M/p$. Binomial tails and a union bound give the desired maximum degree with probability tending to one.

On $j$ distinct draws mark $t$ incidences. A forbidden marking requires $t\ge3j-2$. With no singleton marked label the positions partition into at most $t/2$ equality classes. Each prescribed partition occurs with probability at most $p^{-t/2}$ by independence, with cross-window equalities impossible. There are at most $t^t$ partitions. Put $B=(\ell k)^2\sqrt{2\ell}$. Since $\binom{\ell j}{t}t^t\le(\ell k)^{2t}$, the expected number of forbidden markings is at most
$$
      \sum_{j=1}^k M^j\sum_{t\ge3j-2}(B/\sqrt n)^t
                \le2\sum_{j=1}^k(2B^3)^j n^{1+\gamma j}=o(M).
$$
Indeed $B\le(\log n)^5$, $2B^3\le(\log n)^{16}$ and $\gamma k=1/8$, so the last expression is at most $2k n^{1+1/8+16/200}$. Choose a sample meeting the degree bound with $o(M)$ bad pairs and forbidden markings. Remove one incident draw per violation. Deletion creates no new forbidden markings and leaves at least $M/2$ edges. $\square$

This rules out obtaining the desired extremal estimate solely from realizability tests on constant-size subtables. The use of shared coordinates across the whole table, geometric partitions or additional long-row structure remains possible.
