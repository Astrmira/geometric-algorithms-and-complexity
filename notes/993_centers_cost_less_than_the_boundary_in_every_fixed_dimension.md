# 993　固定维数中，整片留在一格的冲突只需低阶费用

2026-12-23 · [原问题](182_single_logarithm_cuttings_in_all_dimensions.md#result) · [两类标签](988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md#main) · [整体凸包](992_a_single_barycentric_polytope_for_all_vertical_lifts_of_a_simplex.md#main) · [English proof](#english)

<a id="main"></a>

## 1　自适应空单形里的输入中心

每个标签有一个事先固定的点 $c_i\in\mathbb R^d$。令 $p=r/n$，$1\le r\le n$。$A,S_0$ 独立，分别以概率 $p$ 选各标签。令 $L=A\cup S_0$，$A\subseteq R\subseteq L$。包括 983 的分布，重叠时只记录 $A$ 身份。取 $\mu_i=p+{\bf1}_{i\in L}$。给定任意一批内部两两不交的满维单形 $\sigma$，要求内部不含 $R$ 点。整批允许看过两份样本后自适应选择，格数不设上限。记
$$
                         c(\sigma)=\sum_{c_i\in\sigma^\circ}\mu_i .
$$

**定理 1。** 固定 $s\ge1$，
$$
                  \mathbb E\sum_\sigma c(\sigma)^s
                     =O_{d,s}\big(r(1+\log r)^{s-1}\big).         \tag{1}
$$
对于 $d\ge3$，右端是 $o(r^{d-1})$，这里取 $r\to\infty$。不必恢复这些格的任何名字。

<a id="proof"></a>

## 2　只在两份样本的并上数迹

给定 $L$，其中各标签独立，以 $1/(2-p)\ge1/2$ 的概率在 $A$ 中。任意 $b$ 个带标号点上的开单形迹有 $O_d((1+b)^{(d+1)^2})$ 种。确实单个严格半空间用 $d+1$ 个系数，在系数空间按点的等式分室即可。有限点上可将门槛向内略移，不改变开迹而消去等号。逐个加平面，新增室数不超过它上面低一维排列的室数，归纳得每个半空间 $O_d((1+b)^{d+1})$ 种。最后交 $d+1$ 次。

令 $Z$ 为所有避开 $A$ 的开单形中 $L$ 点数的最大值。给定 $L$，
$$
         \Pr(Z\ge t\mid L)\le
              \min(1,C_d(1+|L|)^{(d+1)^2}2^{-t}).
$$
故任意固定 $q>0$ 有 $\mathbb E Z^q=O_{d,q}((1+\log r)^q)$。先对上式积分，再用 $\mathbb E |L|\le2r$。例如把 $\log(1+|L|)$ 写成 $\log(1+2r)+\log((1+|L|)/(1+2r))$，第二项的正部由 Markov 不等式有指数尾。

另令 $M$ 为同一类避开 $A$ 的开单形中全部标签点数的最大值。只看 $A$，从有限迹中选一个取到它的。其 $S_0$ 点数条件均值为 $pM$，且不超过 $Z$。故对 $q\ge1$，
$$
                      \mathbb E(pM)^q\le\mathbb E Z^q .
$$
较小的正指数用一阶矩。每只实际单形有 $c(\sigma)\le pM+Z$，且因内部不交，总和至多 $r+|L|$。在
$$
               \sum_\sigma c(\sigma)^s
                  \le (r+|L|)(pM+Z)^{s-1}
$$
用 Cauchy–Schwarz，及 $\mathbb E(r+|L|)^2=O(r^2)$，得 (1)。$s=1$ 可直接求和。$\square$

<a id="boundary"></a>

## 3　剩下的冲突必在一个面上横穿

令各 $T_i$ 是一般位置的 $(d-1)$ 维单形，$c_i$ 是其重心。只用到每个空间点在至多 $d$ 个输入支撑超平面上。设满维单形 $\sigma$ 的开部遇 $T_i$。以下三类至少有一类成立。

1. $c_i\in\sigma^\circ$。
2. 输入支撑经过 $\sigma$ 的某个顶点。每格这类标签不超过 $d(d+1)$。
3. $\sigma$ 有一个余维一的面 $F$，使两片的相对内部相交，输入支撑在 $F$ 上取到严格两侧。

确实，从 $\sigma^\circ$ 内的一点 $y\in\operatorname{relint}T_i$ 沿片走向重心。若重心不在开部，首次遇边界的位置 $x$ 仍在输入片的相对内部。取 $\sigma$ 上包含 $x$ 的最小面 $E$。若输入支撑不经过任何顶点，它在 $E$ 上必取到两个严格符号，因为 $x$ 是正重心组合。选任意含 $E$ 的余维一面 $F$。在 $E$ 上紧靠 $x$ 取两个异号点，向 $F$ 内略移，连段在输入支撑上交于 $x$ 的小邻域，从而仍在输入片相对内部。这给第 3 类。

因此给一批开部避开全部 $R$ 输入片、内点不交的单形计 $d$ 次冲突矩时，只剩下单形数及其各面上的第 3 类。第 1 类已由 (1) 支付。重心可以换成每张输入片的任一固定相对内点。

<a id="english"></a>

## English proof

Fix one point per label. Let $A,S_0$ be independent Bernoulli samples at rate $p=r/n$, let $L$ be their union, and let the real sample contain $A$. For any family of interior-disjoint open simplices missing the real sample points, (1) holds with point weight $p+{\bf1}_L$, even when the family depends on all samples.

Conditional on $L$, every label in it belongs to $A$ independently with probability at least one half. Open simplex traces on $b$ points number $O_d((1+b)^{(d+1)^2})$ by counting regions in the coefficient space of each strict halfspace. Equality can be avoided by moving the threshold inward. Inserting a hyperplane creates at most the number of regions induced on it, giving the polynomial bound by induction. A union bound for empty traces gives the conditional tail in Section 2 for the largest $L$ count $Z$. Its fixed positive moments are $O_{d,q}((1+\log r)^q)$ since $\mathbb E|L|\le2r$. Select the largest trace on all points missing $A$ using only $A$, of size $M$. Its conditional mean count in $S_0$ is $pM$ and its realized count is at most $Z$. Jensen's inequality bounds the moments of $pM$. The total weight of the disjoint open cells is at most $r+|L|$, and each has weight at most $pM+Z$. Cauchy–Schwarz proves (1).

For hypersimplices take the centroid as the fixed point. Walk in the relative interior of a hit input from an interior hit toward the centroid. If the centroid is outside the open cell, the first boundary point is still in the relative interior of the input. Unless the input plane passes through a cell vertex, the smallest face containing that point has both strict signs. Move nearby opposite signs into the relative interior of any incident facet. This gives a transverse relative interior hit on that facet. In general position at most $d(d+1)$ labels per cell pass through a vertex. Hence only the number of cells and transverse facet conflicts remain to be priced.
