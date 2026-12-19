# 749　在任意指定个数的有序行段中同时保留高次数标号

2026-12-19 · [English proof](#english) · [不平衡关联界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [一般输入的提取](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) · [共同宽度](750_one_horizontal_width_for_early_recovery_and_middle_growth.md#main)

<a id="main"></a>

## 1　近极值表的两种密度

给定 $m\to\infty$，有 $m^{3+o(1)}$ 个平面标号与 $m^{3+o(1)}$ 行，每行 $m$ 项。每行全部割线斜率落在一个闭区间内，共用标号的不同行要求区间不交，行内横坐标互异。行号有任意全序。

**引理 1。** 删去 $o(mJ)$ 条关联后（$J$ 为行数），两侧最大度数均为 $m^{1+o(1)}$ 以内。对任意标号集 $X$ 和行集 $Y$，写
$$
       a=|X|/m^3,\qquad b=|Y|/m^3,\qquad e(X,Y)=I(X,Y)/m^4 ,
$$
其中 $I(X,Y)$ 是当前关联数。则一致有
$$
 e(X,Y)\le m^{o(1)}\min\{(ab)^{3/5},\ (ab)^{2/3}+m^{-1}(a+b)\}.       \tag{1}
$$
这里的 $a,b$ 可以略大于一。

**证明。** 由 397 式 (3)，取 $T=m^{1+o(1)}$ 使 $J\log(2J)/(m T^2)=o(1)$，去掉度数至少 $T$ 的标号关联即可。用 397 式 (2) 得第二个界。设 $0<a\le b$。还可用最大度数给出的 $m^{o(1)}a$。线性项由
$$
        \min(a,b/m)\le a^{2/5}(b/m)^{3/5}
                         \le (ab)^{3/5}
$$
吸收，最后用非空时 $a\ge m^{-3}$。另一项 $(ab)^{2/3}$ 至多为 $m^{o(1)}(ab)^{3/5}$。交换两侧同理。$\square$

小集上的 $3/5$ 有直接限制。在两侧各 $m^3$ 项、平均度 $m$ 的表中，取一个度数至少 $m$ 的标号和它的 $m$ 个邻行，$a=m^{-3},b=m^{-2},e=m^{-3}$。这里不能要求无加性项的 $(ab)^{5/8}$ 界，哪怕允许乘 $m^{o(1)}$。

<a id="time"></a>

## 2　共同标号先选，宽度后选

**引理 2。** 对任意固定正整数 $k$，存在按原序排列的 $k$ 个互不重叠的连续行段，以及 $m^{3+o(1)}$ 个标号组成的集合 $U_0$，使每个 $u\in U_0$ 在每段都有至少 $m^{1-o(1)}$ 条邻行。可以在引理 1 的删边后工作。

**证明。** 取一个趋于无穷的 $H_0=m^{o(1)}$，使 (1) 的因子、两侧大小除以 $m^3$、最大度数除以 $m$ 都不超过 $H_0$，并使剩余关联数至少为 $m^4/H_0$。切成 $q=\lceil H_0^{40}\rceil$ 个长度尽量相等的连续段 $Y_j$。每个标号指派给给它次数最多的一段，得到互不相交的 $X_j$。记相应比例为 $a_j,b_j$。用 (1) 的第一项，
$$
 \sum_j e(X_j,Y_j)
  \le H_0\sum_j a_j^{3/5}b_j^{3/5}
  \le H_0(\max b_j)^{1/5}(\sum a_j)^{3/5}(\sum b_j)^{2/5}
  \le H_0^2(2H_0/q)^{1/5}=o(1/H_0).
$$
故最大段次数超过自身总度数 $1/(2k)$ 的标号只占 $o(m^4/H_0)$ 条边。再略去总度数低于 $m/(4H_0^2)$ 的标号，仍有至少 $m^3/(2H_0^2)$ 个标号。对每个这样的标号，次数低于自身度数 $1/(2q)$ 的段合计不足一半的次数，因而至少有 $k$ 个其余段。选一组 $k$ 段，按至多 $q^k$ 种选择取最多的共同标号，得证。$\square$

<a id="maximize"></a>

## 3　只在大子表上最大化

**引理 3。** 令 $H=m^{o(1)}\to\infty$ 同时控制 (1) 的因子、两侧大小除以 $m^3$ 和最大度数除以 $m$。在上述表的任意一份至少有 $m^4/(2H^2)$ 条边的子图中，存在一个进一步限制两侧得到的子图，满足

* 两侧各至少 $m^3/H^{145}$ 项，两侧最小度数均至少 $m/H^{96}$；
* 按新图重新归一化，任意两侧占比为 $s,t$ 的子集，其边占比至多
$$
                  (st)^{11/20},\qquad (st)^{5/8}+o(1)               \tag{2}
$$
两者中的较小者，余项一致。

**证明。** 对子图内的顶点集最大化 $e(X,Y)/(ab)^{5/8}$，只允许 $ab\ge m^{-1/8}$。子图本身合格，因为最大度数上界保证两侧各至少 $m^3/(2H^3)$ 项。目标值至少 $H^{-4}$。在允许范围内，$m^{-1}(a+b)\le(ab)^{2/3}$，故
$$
           H^{-4}\le 2H(ab)^{1/24}.
$$
得到 $ab\ge H^{-144}$，进而 $a,b\ge H^{-145}$，且 $e\ge H^{-94}$。删单点仍在允许范围内，直接比较目标得到两侧最小度数均至少相应平均度数的 $5/8$，给出所列数值。

只要再选子集仍满足 $abst\ge m^{-1/8}$，极大性就给无余项的 $(st)^{5/8}$。否则 $st<m^{-1/8}H^{144}$。由 (1) 的第一项，归一化边占比至多 $m^{o(1)}(st)^{3/5}$，因 $3/5>11/20$，这时既是 $o(1)$ 又至多为 $(st)^{11/20}$。$\square$

式 (2) 正好把传播所需的 $2(11/20)>1$ 和三维分割所需的 $5(5/8)>3$ 分开。

<a id="english"></a>

## English proof

Take $m^{3+o(1)}$ planar labels and $J=m^{3+o(1)}$ ordered rows of length $m$. Each row has distinct abscissae and a closed interval containing all its secant slopes. Rows sharing a label have disjoint intervals.

**Two density bounds.** Delete $o(mJ)$ incidences at labels of degree at least $T=m^{1+o(1)}$, chosen with $J\log(2J)/(mT^2)=o(1)$, by (3) of 397. Both maximum degrees are at most $m^{1+o(1)}$. For label and row subsets $X,Y$ put $a=|X|/m^3,b=|Y|/m^3$ and $e=I(X,Y)/m^4$. Then uniformly
$$
               e\le m^{o(1)}\min\{(ab)^{3/5},(ab)^{2/3}+(a+b)/m\}.
$$
The second bound is (2) of 397. For $0<a\le b$ use also the degree bound $m^{o(1)}a$. The linear term is absorbed since $\min(a,b/m)\le a^{2/5}(b/m)^{3/5}\le(ab)^{3/5}$ by $a\ge m^{-3}$. The other term is at most $m^{o(1)}(ab)^{3/5}$. The case $0<b\le a$ is symmetric. A star with one label and $m$ neighbors already has $e=m^{-3}$ at $ab=m^{-5}$, precluding a uniform exponent $5/8$ even up to subpower factors.

**Ordered intervals.** For any fixed positive integer $k$ there are $k$ disjoint consecutive blocks in their original order and a set $U_0$ of $m^{3+o(1)}$ labels, each with at least $m^{1-o(1)}$ neighbors in each block. Indeed take $H_0=m^{o(1)}\to\infty$ bounding the density factor, both side sizes divided by $m^3$, and maximum degrees divided by $m$, with at least $m^4/H_0$ incidences. Divide the rows into $q=\lceil H_0^{40}\rceil$ consecutive blocks $Y_j$ of almost equal size. Assign each label to one block of maximum degree for it to form disjoint sets $X_j$. With the corresponding fractions $a_j,b_j$,
$$
 \sum_j e(X_j,Y_j)
 \le H_0(\max b_j)^{1/5}(\sum a_j)^{3/5}(\sum b_j)^{2/5}
 \le H_0^2(2H_0/q)^{1/5}=o(1/H_0).
$$
Thus labels getting more than $1/(2k)$ of their degree from one block account for $o(m^4/H_0)$ incidences. Also remove labels of degree below $m/(4H_0^2)$. At least $m^3/(2H_0^2)$ labels remain. For each, blocks contributing less than $1/(2q)$ of its degree account for less than half, so there are at least $k$ other blocks. Choose $k$ of these and pigeonhole over at most $q^k$ choices.

**Restricted maximization.** Let $H=m^{o(1)}\to\infty$ bound the same density factor, normalized sizes and degrees. In any subgraph of at least $m^4/(2H^2)$ edges, maximize $e/(ab)^{5/8}$ on pairs with $ab\ge m^{-1/8}$. The subgraph itself qualifies by the degree cap. The maximum is at least $H^{-4}$. On this domain $(a+b)/m\le(ab)^{2/3}$, hence $H^{-4}\le 2H(ab)^{1/24}$. It follows that $ab\ge H^{-144}$, each side has at least $m^3/H^{145}$ vertices and $e\ge H^{-94}$. Removing one vertex stays in the domain, giving minimum degrees at least $5/8$ of the respective averages, hence at least $m/H^{96}$.

For fractions $s,t$ on the new sides, the edge fraction is at most $(st)^{5/8}$ whenever $abst\ge m^{-1/8}$. Otherwise $st<m^{-1/8}H^{144}$ and the first density bound gives $m^{o(1)}(st)^{3/5}$, simultaneously $o(1)$ and at most $(st)^{11/20}$. This yields both bounds in (2). The exact bound gives $2(11/20)>1$ for propagation, while $5(5/8)>3$ is available for partitioning. $\square$
