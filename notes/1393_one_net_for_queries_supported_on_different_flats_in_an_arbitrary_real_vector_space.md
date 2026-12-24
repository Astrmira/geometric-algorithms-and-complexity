# 1393　每个查询可在不同的平坦子空间中，网大小不依赖环境维数

2026-12-24 UTC · 手册第 2 问 · [同时抽取](1391_preselecting_all_but_a_bounded_number_of_adjacent_coefficient_ratios.md#sim) · [正组合 I](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [双缺口 II](1386_weak_nets_from_dimension_six_on_via_two_internal_gaps_and_complex_projections.md#english) · [English proof](#english)

<a id="main"></a>

## 1　用每份证据的仿射维数计费

设 $P$ 是任意实向量空间中的 $n\ge1$ 项点表。对 $R\ge2$ 和整数 $u\ge4$，考虑所有至少含有 $k=\lceil n/R\rceil$ 个标号落在**同一个至多 $u$ 维仿射平坦子空间上**的凸集。不同凸集可以用不同的平坦子空间，凸集本身也可以更高维。

**定理。** 存在一份网同时刺中全部上述凸集，其大小至多
$$
\begin{array}{c|c}
   u&\text{上界，}L=\log(2R)\\ \hline
    4,5 & R^{u-1}\exp(C_u L^{1/2})\\
    6,7 & R^{u-2}\exp(C_u L^{2/3})\\
    u\ge8 & R^{u-2}\exp(C_u L^{1/2})
\end{array}                                                         \tag{1}
$$
常数不依赖环境维数、支持的平坦子空间有多少个或它们的交叠方式。有限支撑概率权重也可。譬如在一百维，所有能在某个六维仿射子空间内找到足够多标号的凸集共用四次幂的界。若整个点表就在六维，这当然回到 II 的结论。这里没有给一百维一般凸集四次幂的上界。

<a id="ambient"></a>

## 2　先把环境维数限制到 $2u+1$

只考虑仿射维数至多 $u$ 的 $k$ 项子表的凸包。先取全表的有限维张成空间。对任意两个这样的子表，它们并集的仿射包维数至多 $2u+1$。取一份仿射投影到 $\mathbb R^{2u+1}$，在每一个这样的仿射包上都单射。只要求有限多份独立向量保持独立，故可实现。

若投影后有一份网，丢弃未刺中任何目标凸包的点。每个剩余点在自己刺中的每个凸包内各有一个原像。两两原像在上述单射的仿射包中，故全都相同。逐点取回得到原空间的网，大小不增。环境已经有界，后面可以无条件使用固定维数的经典弱网处理有界 $R$，并用单形强网。这个步骤只在开始时做一次。

<a id="high"></a>

## 3　六维及以上的证明

取 $q=u,\ t=u-2$，在上节的有界环境中用 1391 预选与递归。归纳目标仅为命中有 $k$ 个标号张成至多 $u$ 维仿射空间的子表凸包。这个性质在限制到递归子表时自动遗传。各次取成功证据的 $k$ 个标号，先降至正比例无超平面集中的部分。原秩 $D$ 至多 $u+1$，故只出现以下情形。

1. $D=u+1$。$q+1$ 个工作行全都与原行对准。用 I、II 的恢复方法后，或有一个未读行，或有两个分开的未读行且至少一行在外端。用 I 第 10、11 节在**原行**上构造正组合，按 II 第 7 节至多 $1+\lceil u/2\rceil$ 个标记。
2. $D\le u$。用 1391 的较小前缀分割，有全读数或至多一个未读行。全读时把原行成对分块。有未读行时按 I 第 10 节处理，至多 $1+\lceil(D-1)/2\rceil$ 个标记，亦在所需界内。

说明一个细节。I 第 10、11 节的特殊门槛要夹在两个**真实**行比之间。我们对所有读数对使用 1391 的标量分块，额外预留的组前后各留固定参考列。记录值与组中极值的夹逼及比较常数保证消去单位后满足该条件。若某切口跨越未读行，用 I 第 10 节的两个端点作正锥内插。恒等式和所有参考列的正性只在原来的 $D$ 维张成空间里使用。未将一般位置扰动后的凸包交点逐个投回低维空间。

因此局部代价至多 $C(rs)^A R^{1+\lceil u/2\rceil}\log(2R)$，子表数与比值见 1391 式 (1)。按 I 第 12 节，令 $r=\lceil\exp(L^{1-a})\rceil,\ s=\lceil\exp(\gamma L^{2-2a})\rceil$。当 $u=6,7$ 标记上界等于 $t$，用 $a=2/3$。当 $u\ge8$ 标记上界严格小于 $t$，用 $a=1/2$ 及充分小的 $\gamma$。按同样的份额估计归纳即得 (1)。

<a id="low"></a>

## 4　四维和五维

令 $t=u-1$，只用 1391 的低秩情形，即在原秩 $D$ 上用 $p=\min(t,D-1)$ 维投影。$D\le t+2$，故缺至多一行。用上节的正组合，标记数至多 $1+\lceil u/2\rceil=t$。前缀分割参数取 $r=\lceil\exp(\sqrt L)\rceil$，只有 1391 式 (1) 的第二类递归。事实上所有读数都是同一预选图表中的普通行。切口处所需门槛直接用其比值区间，故第四类也可省略。若保留第四类，则取 $v_0=\lceil r^{B_0}\rceil$ 及足够大的 $B_0$，使其总费用份额为 $O(r^A v_0^{1-t})=o(1)$。

局部代价 $O(r^{A'} R^t\log(2R))$，第 $p$ 维子表数至多 $C r^p$，子比值至多 $CR/r$。在目标 $C_*R^t\exp(K\sqrt L)$ 下递归总份额为 $O_u(e^{-K/4})$，取 $K$ 足够大同时控制局部代价即可。$n\le R^t$ 直接用全表。有限权重用有理近似及 $2R$ 门槛，既有的仿射维数限制不会变。$\square$

<a id="english"></a>

## English proof

For $u\ge4$ consider an arbitrary finite list in a real vector space. We require a hit in the convex hull of each $k=\lceil n/R\rceil$ labels of affine dimension at most $u$. The supporting flats may vary with the list of $k$ labels. We obtain (1) independently of ambient dimension.

A generic affine projection to dimension $2u+1$ is injective on the affine span of every two qualifying lists together. These finitely many conditions can be imposed in the finite-dimensional span of the data. A point hitting projected hulls has a unique preimage in their union, by pairwise injectivity. This reduces the ambient dimension to $2u+1$, permitting the classical weak-net bound for bounded ratios.

For $u\ge6$ use 1391 with $q=u,\ t=u-2$. Qualifying lists retain the rank bound under restriction to recursive children. After the concentration reductions the original homogeneous rank $D$ is at most $u+1$. At equality the working rows align with every original row. After the recovery of I and II there is either one unread row or a pair of separated unread rows including an endpoint. By I, Sections 10–11, and II, Section 7, at most $1+\lceil u/2\rceil$ marks suffice. For $D\le u$ the smaller projected partition leaves at most one missing row and needs at most the same number of marks. All comparisons use the original rows. For every reading pair use the sorted lists of 1391. Reserve the intermediate group between two spare references so the recorded ratio after scaling lies between their actual ratios, as required for the cone interpolation of I.

The local cost is $C(rs)^A R^{1+\lceil u/2\rceil}\log(2R)$ and recursive counts are those in 1391. Apply the recurrence of I, Section 12, with $a=2/3$ at equality of the arity bound with $t$ and $a=1/2$ for $u\ge8$ where the inequality is strict.

For $u=4,5$ take $t=u-1$ and use only the lower-rank case of 1391 with $p=\min(t,D-1)$. At most one row is unread and $1+\lceil u/2\rceil=t$ marks suffice. Take $r=\lceil\exp(\sqrt L)\rceil$ where $L=\log(2R)$. The local cost is $O(r^{A'}R^t\log(2R))$. For each $p$ there are at most $Cr^p$ children of ratio at most $CR/r$. The recursive share in $C_*R^t\exp(K\sqrt L)$ is $O_u(e^{-K/4})$. The readings are ordinary projected chart rows so we may use chart thresholds directly, or retain the sorted lists at cost share $O(r^A v_0^{1-t})=o(1)$ for $v_0=\lceil r^{B_0}\rceil$ with large $B_0$. Large $K$ suffices. Take all labels if $n\le R^t$ and use rational approximation at parameter $2R$ for finite probability weights. $\square$
