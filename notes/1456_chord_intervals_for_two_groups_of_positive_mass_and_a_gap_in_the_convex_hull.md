# 1456　两批正质量端点的弦高区间，空隙上的两条公共边

2026-12-24 UTC · 手册第 2 问 · [区间表与抽样](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#main) · [分散选择的代价](1455_an_explicit_tradeoff_between_chord_heights_and_horizontal_dispersion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　哪些弦真正需要付费

平面有限支撑概率 $\mu$，各点横坐标互异，$R\ge2$。固定 $p$。在它的左右各取一批点 $U,V$，各有质量至少 $1/(8R)$。要求 $p$ 严格高于全部跨接弦，或严格低于全部跨接弦。取这些弦在 $x_p$ 处到 $p$ 的最小、最大竖直距离 $l,h$。定义

- $E_p$ 为所有这类 $[l,h]$ 中两两不交的最大个数，
- $Q_p$ 为改用 $[l/2,2h]$ 后两两不交的最大个数。

空族取零。记 $E,Q$ 为各自按 $\mu$ 的平均，$L=\ln(2R)$。有
$$
 \begin{split}
        f(\mu,R)&=O(R(1+E)L),\\
        f(\mu,R)&=O_\xi(R^{1+\xi}+R(1+Q)L),\qquad \xi>0 .
 \end{split}
$$
[1455](1455_an_explicit_tradeoff_between_chord_heights_and_horizontal_dispersion.md#english) 的全部显式估计也可取 $W=1+2Q$。有 $Q_p\le E_p$ 且 $Q_p\le |J_p|$，这里 $J_p$ 包含所有跨过 $p$ 的非零弦高二进档。现在只需在每个可由整批端点要求的区间中放一个值。无需逐弦读出高度。

## 2　共用一对直边

先用线段网。对漏掉的重凸包按横坐标分三块。连续改变斜率，使左右两块的截距中位数相同。中间块有正质量严格落在某一侧，取左右块在另一闭半平面内的点作为 $U,V$。反射后中间选出的点全部高于所有跨接弦。

左右两批的凸包在中间空隙内没有新顶点。其上下边是两条固定的跨接弦 $b_+,b_-$。所有中间点的 $l,h$ 分别是到这两条边的竖距。精确区间的代表值直接把点送入同一只梯形。扩大区间的代表值减半后，仍不会越过下边，且每点至少向下走了到上边距离的四分之一。用 [1454](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) 的横区间表，每个区间四等分，以靠近上边左端点的一半为例，内接三角形在细分区间中至少达到本区间最大高度的四分之三。抽样时把下边与上边基线分别作为自由直线。

单位区间内均匀横距的抛物线点上，$Q_p=O(\log R)$，与点数无关，而普通弦高档的平均数可随点数任意增大。末节还给出真实点集上 $E_p$ 和 $Q_p$ 各可达二次的例子。因此上述替换本身没有压低任意输入的主幂。

<a id="english"></a>

# Chord intervals for two groups of positive mass and a gap in the convex hull

**Abstract.** At a planar site, replace the heights of individual spanning chords by intervals, each required by two groups of endpoints of mass at least $1/(8R)$ apiece. An exact interval transversal gives a weak net by sampling trapezoids. Even after doubling the upper and halving the lower endpoints of the intervals, the corresponding transversal gives a bound with just one logarithm and an additive $O_\xi(R^{1+\xi})$. A median line and the two edges over a gap in the convex hull make the intervals usable simultaneously at many sites.

## 1. Interval counts

Let $\mu$ be a probability on a finite planar set $P$ with distinct abscissae and positive masses. Let $R\ge2$, $\delta=1/(8R)$ and $L=\log(2R)$ with natural logarithms. At a site $p$, consider all pairs of subsets $U,V$ satisfying
$$
 \mu(U),\mu(V)\ge\delta,\qquad
            x_u<x_p<x_v\quad (u\in U,\ v\in V).
$$
Write $b_{uv}$ for the affine graph through $u,v$. Require that the signed residuals $y_p-b_{uv}(x_p)$ for all these pairs are either all positive or all negative. Let $l,h$ be the minimum and maximum of their absolute values. Define $E_p$ to be the largest number of pairwise disjoint closed intervals $[l,h]$ so obtained, and $Q_p$ the analogous number for $[l/2,2h]$. Use zero for an empty family and write $E=\sum_p\mu_p E_p$, $Q=\sum_p\mu_p Q_p$.

The minimum number of real numbers meeting a finite family of closed intervals equals its maximum disjoint count. Repeatedly take a smallest right endpoint and drop the intervals containing it. The intervals supplying the chosen endpoints are disjoint. In particular,
$$
             Q_p\le E_p\le \delta^{-2},\qquad Q_p\le |J_p|,         \tag{1}
$$
where $J_p$ consists of all bins $\lfloor\log_2 z\rfloor$ of positive vertical distances $z$ to individual spanning chords. Indeed disjoint intervals require disjoint products $U\times V$, of product mass at least $\delta^2$ each. The powers of two from $J_p$ meet every enlarged interval.

**Theorem 1.** Let $f(\mu,R)$ be the smallest size of a weak $1/R$-net for all convex sets. For every fixed $\xi>0$,
$$
 \begin{split}
      f(\mu,R)&=O(R(1+E)L),\\
      f(\mu,R)&=O_\xi(R^{1+\xi}+R(1+Q)L).
 \end{split} \tag{2}
$$
The [explicit tradeoff and both of its corollary bounds](1455_an_explicit_tradeoff_between_chord_heights_and_horizontal_dispersion.md#english) also hold with $W=1+2Q$.

## 2. Two common edges

Include a strong net on the original measure for segments of mass at least $1/(64R)$. Its cost is $O(RL)$ by the finite VC dimension net theorem. Let $K$ be the hull of the sites of a heavy convex set missing this net. Every line carries less than $1/(64R)$ of the mass of its sites in $K$, since the extreme such sites span a segment in $K$. This includes the bound on each atom in $K$.

Divide the sites of $K$ in horizontal order into three consecutive blocks at the first cumulative masses reaching one and two thirds of the total in $K$. Each block has mass at least $(1/3-1/64)/R$. There is a line bisecting both outer blocks in the sense that each closed side has at least half the mass of each of them. Indeed take the lower weighted medians of $y-sx$ in the two blocks. They are continuous in the slope $s$, by the uniform change bound for quantiles. Their difference changes sign between large negative and large positive $s$, by horizontal separation.

After vertical reflection if needed, the middle sites strictly above this line have mass at least $1/(8R)$, by the line mass bound. Call them $S$. Take the portions $U,V$ of the two outer blocks on or below the line. Each has mass at least $1/(8R)$. Every $p\in S$ is strictly above all their connecting chords.

Over the open horizontal gap between $U$ and $V$ the top and bottom of $\operatorname{conv}(U\cup V)$ are each one affine graph, say $b_+$ and $b_-$. There are no vertices in the gap, and the edges have one endpoint in each group. The graphs may coincide. They are the maximum and minimum chord values throughout the gap. Thus for every $p\in S$ the *same* two edges give
$$
                l_p=y_p-b_+(x_p),\qquad h_p=y_p-b_-(x_p) .
                                                                    \tag{3}
$$
The closed gap is also covered by these edges by continuity.

## 3. Exact intervals

At each $p$ take a minimum transversal of the exact intervals. Place copies vertically above and below $p$ at every selected distance with weight $\mu_p$ each, and include the original site at the same weight. The total weight is $1+2E$. For each $p\in S$, one downward copy lies between the two graphs in (3). Their common trapezoid over the gap lies in $K$ and has normalized weight at least $1/(8R(1+2E))$. A strong net for trapezoids on these weighted copies costs $O(R(1+E)L)$ by (1) and bounded VC dimension, including degeneracies. This proves the first bound.

## 4. Enlarged intervals

Now take minimum transversals of the enlarged intervals and use both vertical translates at **half** each selected distance. With the originals the weight is $W=1+2Q$. At every $p\in S$ one copy has ordinate $y'_p$ satisfying
$$
                   b_-(x_p)\le y'_p\le b_+(x_p)+3l_p/4.             \tag{4}
$$

Let $c,d$ be the left and right abscissae of the endpoints of the upper edge. Keep a half of $[c,d]$ containing at least $1/(16R)$ mass of $S$, reflecting horizontally to use the left half. The guards and candidate nets are prepared for both orientations of both axes. Use the [prescribed lists, Lemma 1](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) with parameter $2R$ and origin $c$. If the hull of this subset is missed, one list covers $\Omega_\xi(1/R)$ of it, and on each interval the ratio of largest to smallest distance from $c$ is at most two. Divide every nonsingleton interval into four equal pieces, assigning shared endpoints only once. These lists are still prescribed in advance. Clip to the intersection of the closed gap with the chosen half.

In each resulting piece containing selected sites put $H_I=\max l_p$ over them. Let $x_*$ be the abscissa of a maximizing site. The piece has length at most $(x_*-c)/4$, hence also at most $(d-x_*)/4$. The triangle on this maximizing site and the two endpoints of the upper edge reaches height at least $3H_I/4$ above $b_+$ throughout the piece. Put $H_I=0$ on empty pieces. Consequently the union of
$$
             x\in I,\qquad b_-(x)\le y\le b_+(x)+3H_I/4
$$
lies in $K$. By (4) it carries $\Omega_\xi(1/(RW))$ normalized mass.

The [sampling lemma for prefixes, Lemma 2](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) allows a different affine graph for the lower cutoff. In its proof, eligibility uses the signs of $y-b_-(x)$, while sorting uses the pair comparisons of $y-b_+(x)$. The number of joint patterns is still polynomial in the sample size, by the two planar arrangements. Disjointness of the lists of positions and the count of initial parts are unchanged. By (1), $\log(2RW)=O(L)$. The cost of the strong net is $O_\xi(RWL)$ in addition to the horizontal guards, proving the second bound of (2).

For the explicit version use the single interval from [Section 1, formula (2) of the dispersion proof](1455_an_explicit_tradeoff_between_chord_heights_and_horizontal_dispersion.md#english) at parameter $2R$, followed by four equal pieces and the same clipping. At least one piece retains a quarter of the certified mass. The corresponding trapezoid gives the second cost of that proof with $W=1+2Q$. Replacing $R$ by $2R$ changes its first estimate by at most an absolute factor uniformly for $4\le u\le20L$. Optimizing as there proves the assertion. $\square$

## 5. Examples

On the equally weighted points $(i/n,(i/n)^2)$, $1\le i\le n$, the height for endpoints $u,v$ is $(x_p-x_u)(x_v-x_p)$. For any admissible groups there is a left and a right gap at least $\delta$, so $h\ge\delta^2$. There is also $h\le1$. Thus $Q_p=O(L)$, by the powers of two between $\delta^2/2$ and $1$. In contrast the mean of $|J_p|$ grows at least as $\log n$ by fixing one endpoint far away and varying the other gap over dyadic multiples of $1/n$ for a central site.

For the opposite behavior take $R$ integral, $R$ left sites $(-d_i,0)$ with $d_i=2^{-5Ri}$, $1\le i\le R$, and $R$ right sites $(r_j,2^{4j}r_j)$ with distinct $1<r_j<2$. At the origin the heights have magnitudes
$$
                        d_i 2^{4j} r_j/(r_j+d_i) .
$$
Their bins before the last factor are separated by at least four, since consecutive blocks of $j$ leave a gap of $R+4$. The factor belongs to $(1/2,1)$, so the enlarged singleton intervals are disjoint. Assign mass $1/(4R)$ per outer site and put the remaining half of the mass on arbitrarily many sites with distinct abscissae sufficiently close to the origin and between the two lists. Strict separation persists at all these sites by continuity. Hence even $Q=\Omega(R^2)$ is possible. The input can be made free of collinear triples by a further sufficiently small perturbation. This limitation concerns the counts in (1). The unrestricted tight order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.
