# 1475　相交子族可任选一个终点支付时，矩估计中的损失达到紧阶

2026-12-25 UTC · 手册第 2 问 · [两端矩估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) · [两个指定的极值终点](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [English proof](#english)

<a id="main"></a>

## 1　定理

在[矩估计的条件 (1)](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)下，每个有公共点的非空矩形子族的总权至多为其起点标值的最大值，同时至多为其终点标值的最大值。仍记两种标值为 $a_p,b_z$，总边权为 $\alpha$，对数底数为二。

**定理 1。** 任取整数 $J\ge2$、$d\ge2(J+1)$，有一族例子满足
$$
 \frac{\alpha^2}
      {\log(4/\alpha)\sum_z\nu_z b_z}\ \ge cJ .
$$
终点只需 $J$ 种标值。并且对 $0<\theta<1$，同一例子满足
$$
 \frac{\alpha^2}
      {\log(4/\alpha)(\sum_p\mu_p a_p^\theta)
                         (\sum_z\nu_z b_z^{1-\theta})}
     \ \ge cJ\,2^{-\theta J}.
$$
取 $J=\lfloor1/\theta\rfloor$ 就说明 $\theta$ 趋零时的 $1/\theta$ 损失不可省。对调两端并反射两轴，得到另一端的同一结论。常数 $c>0$ 绝对。

## 2　共同起点的多组位逆序表

设 $N=2^d$。起点为所有 $d$ 位二进词，横坐标按词典序读，纵坐标按逆位序读，质量均为 $1/N$。对 $\ell=2,\ldots,J+1$ 各设一份同坐标的终点表，每项质量 $c_0 2^{-\ell}/N$，其中 $c_0$ 使终点总质量为一。

在长 $\ell$ 的每一段连续位上，固定段外各位。段的首尾位均为零的起点，连向首尾位均为一的终点，取满乘积权。横纵坐标都严格增加。两词的首个和最后一个不同位确定这段，故不会重边。这是[单组位逆序紧例](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md)的一种定向及多组叠加。

每段分成 $N/2^\ell$ 格，每格两侧各有 $2^{\ell-2}$ 个可用词。写 $h_\ell=d-\ell+1$。该组总边权与最大覆盖权满足
$$
         e_\ell=\frac{c_0 h_\ell}{16 N},\qquad
         D_\ell\le\frac{c_0 h_\ell 2^\ell}{16 N^2}.
$$
第二式来自固定段的不同格在至少一条轴上的投影分离。置
$$
                  B_\ell=\frac{c_0 d\,2^\ell}{8N^2}.
$$
所有起点标 $B_{J+1}$，第 $\ell$ 组终点标 $B_\ell$。每个相交子族取最大的组号 $l$，其总权至多 $\sum_{\ell\le l}D_\ell\le B_l$。故满足条件。

由 $d/2\le h_\ell\le d$ 可知 $\alpha\asymp dJ/N$ 且 $\log(4/\alpha)=O(d)$。终点一阶矩为 $c_0^2 dJ/(8N^2)$。两端矩的乘积至多为一阶矩的 $2^{\theta J}$ 倍。代入即证。

## 3　适用边界

例中可支付总权的终点是组号最大的一个。[纵向最大值的增量引理](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)指定横坐标最小和纵坐标最小的两个终点。这种限制确实排除了上例中的标值，哪怕允许常数倍放宽。

设 $d\ge16$，取 $5\le\ell\le J+1$ 为奇数。取第 2 组终点 $u$，其词先写 $11$，其后为交替的 $1010\cdots$。它有一条来自前两位改为 $00$ 的边。只看交替部分，至少有 $d/8$ 个长 $\ell$ 的段首尾均为一且两端紧邻的内侧位均为零。在各段中固定与 $u$ 相同的段外各位。所有可用起点均在 $u$ 的左下，令可用终点的这两个内侧位也为一，则它们均严格在 $u$ 的右上。每段给出 $2^{\ell-2}2^{\ell-4}$ 条含 $u$ 的边。加上原来以 $u$ 为终点的边，两个最小坐标都只在 $u$ 取到，总权却至少为 $2^\ell B_2/256$。故无法将支付者换成这两个极值终点。单端横坐标熵问题仍开放。

<a id="english"></a>

# Sharp moment loss for a certificate at an unspecified target

**Abstract.** Suppose every intersecting subfamily of weighted rectangles has a target with a certificate at least the weight of the subfamily. Even when all source certificates equal a common depth bound, the first moment of the target certificates can be too small by a factor linear in the number of different target levels. The reciprocal loss in the two-endpoint moment inequality is sharp under this hypothesis.

## 1. Statement

Take comparable pairs $p\le z$ with weights bounded by $\mu_p\nu_z$ for finite probability lists $\mu,\nu$. Write $\alpha$ for total weight. For each nonempty subfamily $\mathcal F$ of positive pairs with a common point suppose
$$
           w(\mathcal F)\le\max_{pz\in\mathcal F}a_p,\qquad
           w(\mathcal F)\le\max_{pz\in\mathcal F}b_z.
$$
All logarithms are binary.

**Theorem 1.** Given integers $J\ge2$ and $d\ge2(J+1)$ there are examples with $J$ target levels such that
$$
                  \frac{\alpha^2}{\log(4/\alpha)\sum_z\nu_z b_z}
                       \ge cJ.
$$
For every $0<\theta<1$ the same examples give
$$
      \frac{\alpha^2}{\log(4/\alpha)(\sum_p\mu_p a_p^\theta)
                               (\sum_z\nu_z b_z^{1-\theta})}
                       \ge cJ\,2^{-\theta J}
$$
with $c>0$ absolute. Setting $J=\lfloor1/\theta\rfloor$ for small $\theta$ proves sharpness at zero of the reciprocal loss in the [moment bound](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english). Exchange the lists and reflect both axes for the other endpoint.

## 2. Several levels with the same sources

Let $N=2^d$. Use all binary words of length $d$ as sources with masses $1/N$. The coordinates read the word in the forward and reverse directions. For every $\ell=2,\ldots,J+1$ take one target list at the same coordinates with mass $c_0 2^{-\ell}/N$ per entry, where $c_0$ normalizes the total target mass to one. In particular $2<c_0\le 8/3$.

For each consecutive segment of $\ell$ digits, fix the digits outside the segment. Join all sources having zero at both ends of the segment to all targets of this level having one at both ends, with full product weights. Both coordinates increase strictly. The first and last differing bits recover the segment, so no pair is repeated. This superposes oriented versions of the [bit-reversal construction](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#english).

For a fixed segment there are $N/2^\ell$ cells with $2^{\ell-2}$ available words on each side in each cell. Distinct cells have disjoint spans on at least one axis, since their fixed initial or final bits differ. Thus, with $h_\ell=d-\ell+1$, the total weight and maximum depth for this level satisfy
$$
                  e_\ell=\frac{c_0 h_\ell}{16N},\qquad
                  D_\ell\le\frac{c_0 h_\ell 2^\ell}{16N^2}.
$$
Put $B_\ell=c_0 d\,2^\ell/(8N^2)$, take $a_p=B_{J+1}$ for every source, and take $b_z=B_\ell$ on level $\ell$. For an intersecting subfamily with greatest level $l$ its weight is at most $\sum_{\ell\le l}D_\ell\le B_l$, which verifies the two certificate conditions.

Now $d/2\le h_\ell\le d$ gives $\alpha\asymp dJ/N$ and $\log(4/\alpha)=O(d)$. The first target moment equals $c_0^2dJ/(8N^2)$. The product of the two moments in the second assertion is at most $2^{\theta J}$ times this first moment by comparing each $B_\ell$ to $B_{J+1}$. The claims follow. $\square$

## 3. The extremal targets matter

The [vertical maximum argument](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english) specifies the targets attaining the two coordinate minima. The present certificates fail that requirement by an unbounded factor.

Take $d\ge16$ and an odd $\ell$ with $5\le\ell\le J+1$. Use the level-two target $u$ whose word begins with $11$ followed by alternating digits $1010\cdots$. It has an incoming edge obtained by changing the first two digits to zeros. Within the alternating suffix at least $d/8$ segments of length $\ell$ have one at each end and zero at both neighboring inner digits. In each such segment, use the outside digits of $u$. All available sources are strictly below $u$ in both coordinates. Restrict the targets to have ones at those two inner digits as well. These targets are strictly above $u$ in both coordinates. This gives $2^{\ell-2}2^{\ell-4}$ rectangles containing $u$ per segment. Add the original edge ending at $u$. Both target minima occur only at $u$, whereas the weight is at least $2^\ell B_2/256$. Thus this example leaves the one-sided coordinate entropy question open.
