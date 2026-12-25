# 1454　预先给出横区间表，弦高法只付一个对数

2026-12-24 UTC · 手册第 2 问 · [固定原点估计](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [移动原点](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#main) · [弦高](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#main) · [English proof](#english)

<a id="main"></a>

## 1　上界

平面有限支撑概率为 $\mu$，取轴使各点横坐标不同。$R\ge2$，$L=\log_2(2R)$。对每个点 $p$，考察所有横跨它的弦 $uv$，把到弦所在直线的非零竖直距离按二进档计数。若档集为 $J_p$，记 $A=\sum_p\mu_p|J_p|$。对任意固定 $\xi>0$，刺中所有质量至少 $1/R$ 的凸集所需的弱网满足
$$
                 f(\mu,R)=O_\xi\big(R^{1+\xi}+R(1+A)L\big).
$$
这里没有另乘横距档数、某条弦上方的高度档数或支撑点数的对数。若点是实仿射或射影映射下 $q$ 维整向量的像，向量高度至多 $H$，写 $U=\log_2(2qH)$，第二项可分别取为 $O(Rq^3UL)$ 和 $O(Rq^4UL)$。旧的 $O(Rq^4U^2)$ 和 $O(Rq^6U^2)$ 在小参数区间仍有用。这里也可和[局部面积法](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#main)取较小值。

## 2　区间表和抽样

固定方向后，可预先给出 $R^{O_\xi(1)}$ 张各含 $O_\xi(L)$ 个互不相交区间的表。给定原点 $c$，其右边任取质量至少 $1/(8R)$ 的点群，若凸包漏掉预布的 $O_\xi(R^{1+\xi})$ 个点，就有一张表承载其中 $\Omega_\xi(1/R)$ 质量，且同一区间内到 $c$ 的距离相差至多两倍。

关键在于 [1434 引理 5](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 的每个固定原点上，候选基线所带的两张横距例外表可以事先列出。任意重选择都保留一批带竖段的点。若有足够多落在对应的例外表外，原引理后半的登记和刺点已命中。原引理用每档上限迫使这种情况发生，在此把另一种情况直接留下。按秩分树处理移动原点时只需取一个重后缀。重合副本还原为一个点时把后缀首点的原横坐标单列，其余档各补相邻两档。

固定表后，在每个区间内截取同一条斜线上方的带，厚度可逐个指定。双抽样把 $2N$ 个样本分成两半。给定公共底线决定的次序和截口，每一带都是一张表中的前缀。若第二半需要恰好 $k$ 个位置，$t$ 张表分配这 $k$ 个位置的方式数至多 $\binom{k+t-1}{t-1}$，当 $k$ 为足够大常数倍的 $t$ 时至多 $2^{k/2}$。这免去了逐个枚举 $t$ 个高度的额外对数。

每个上方点按 [1444 的候选表](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#proof) 下移到原高度的 $1/16$ 到 $3/16$ 之间。在弦的左半段，每个区间上的三角形至少达到该区间最高点的一半。故全部平移点落在一组可独立定厚的内接带中。完整的量词、赋权与退化情况见下文。

<a id="english"></a>

# A prescribed family of horizontal intervals and a single logarithm for chord heights

**Abstract.** For a finitely supported probability in the plane let $A$ be the mean number of dyadic bins of positive vertical distances from a site to chords spanning it. For each fixed $\xi>0$ we obtain weak $1/R$-nets for convex sets of size $O_\xi(R^{1+\xi}+R(1+A)\log(2R))$. The factor multiplying $1+A$ is independent of support size and horizontal spread. The proof keeps a polynomial number of choices of interval lists in a horizontal concentration argument. For each choice, the heights of the inscribed strips can vary independently.

## 1. Choosing intervals before the set is given

Let $P$ be a finite set of planar sites of distinct abscissae and let $\mu$ be a probability on $P$ with positive masses. Put $R\ge2$, $L=\log_2(2R)$ and $0<\xi\le1$. A bin of a positive number $z$ is $[z]=\lfloor\log_2 z\rfloor$.

**Lemma 1.** There are $O_\xi(R^{1+\xi})$ guards and at most $R^{O_\xi(1)}$ lists, each of $O_\xi(L)$ disjoint horizontal intervals, with the following property. For every real $c$ and every subset $S$ of mass at least $1/(8R)$ with $x_p>c$ for $p\in S$, if its hull misses the guards, some list covers mass $\Omega_\xi(1/R)$ of $S$. Every interval $I$ of this list is contained in $(c,\infty)$ and
$$
                 \sup_{x\in I}(x-c)\le 2\inf_{x\in I}(x-c).          \tag{1}
$$
Singletons and half-open intervals are allowed.

*Proof.* We record the choices in the [fixed-origin argument, Lemmas 4 and 5](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). For $N$ labels in general position with distinct positive abscissae and an integer threshold $1\le k\le N$, put $D=\max(2,N/k)$. There are $O_\xi(D^{1+\xi/4})$ guards and $D^{O(1)}$ lists of $O_\xi(\log(2D))$ abscissa bins such that every $k$-selection whose hull is missed has at least $k/40$ labels in one list.

Here are the details of the change to that argument. For $k\le C_\xi\log(2D)$ take all labels. Otherwise the triangulation in Lemma 5 supplies $M=O(D^2\log^2(2D))$ fixed graphs in either vertical orientation. For any selection at least $k/20$ of its labels have downward segments of positive length to one graph in their hull in the chosen orientation. For each graph take the union of its horizontal exceptional bins from Lemma 4 in the direct and reciprocal charts, converting each reciprocal bin to at most two original bins. Use the parameter $\eta=\min(1/64,\xi/32)$ there. This gives the prescribed lists. If fewer than $k/40$ of the labels are in the chosen list, at least $k/40$ still have their segments and are outside both horizontal exceptions.

The registration part of Lemma 5 now applies without any cap on the selection in a bin. Indeed at least $k/80$ of these labels either avoid both remaining exceptions or belong to their union. In the first case common keys on the two search paths give a hit on a registered graph. In the second, one chart and one exceptional height bin leave $\Omega_\xi(k/\log(2M))$ labels. A common slope key and the subdivision in that lemma leave $\Omega_\xi(k/\log^2(2M))$ downward segments for its rank bisection. These guards are all placed in advance, with the same cost $O_\xi(DM^\eta\log^6(2MD))=O_\xi(D^{1+\xi/4})$. The cap was used only to force the case outside the horizontal exceptions. This proves the fixed-origin assertion.

Use the [rank partition for a moving origin](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#english). First suppose there are $n$ equally weighted labels of distinct abscissae in general position. We prove the assertion even for mass $1/(16R)$. Take $b=\lceil R^{\xi/4}\rceil$ and $h=\lceil\log_b(128R)\rceil=O_\xi(1)$. Split in horizontal order into $b$ children as equally as possible down to depth $h$ or singletons, omitting empty children. We may take all the labels as guards if $n\le 1024R(h+1)$. Otherwise each leaf has size at most $n/(64R)$.

At every internal node store each nonempty suffix of its children as one block. In a block let $s$ be the first abscissa. Discard the first label and use the fixed-origin assertion for $x-s$ with
$$
                    k=\left\lceil n/(64R(h+1))\right\rceil .
$$
Skip blocks with fewer than $k$ labels left. At each depth each label occurs at most $b$ times. Thus the total cost at a depth is
$$
          O_\xi\big((n/k)^{\xi/4} b n/k\big)=O_\xi(R^{1+\xi/2}).
$$
The number of non-skipped blocks is $O_\xi(bn/k)$ per depth, so the total number of lists is polynomial in $R$ for fixed $\xi$.

The suffix strictly to the right of $c$ splits into at most $h+1$ stored blocks and at most one part of a leaf, by following the last excluded label. If the entire input is to the right use the root block. After removing the leaf part and the first labels, some block contains at least $k$ of the specified labels. A $k$-selection there has its hull in the given hull. The resulting bins for $x-s$ satisfy (1) because $s>c$.

For general masses approximate them by positive rational masses within total variation $1/(256R)$, replicate to a common denominator and perturb in general position, keeping the copies of each site consecutive in abscissa. Take all perturbations smaller than one tenth of the least positive abscissa gap, and use any small perturbation for a single site. Each original suffix is a perturbed suffix if we keep whole groups of copies. In particular the suffix used for an original $c$ can be selected by a cut between the corresponding groups. Replace each perturbed block origin by the original abscissa $s_0$ of its first label. Add $\{s_0\}$ to the list and augment each listed bin by its two neighbors, removing duplicates. For original abscissae greater than $s_0$ the bin relative to the origin changes by at most one. The intervals now satisfy (1) for the original $c$ since $s_0>c$. To transfer covered mass back, take the rational approximation error also below $1/(10^6 R(h+1))$. The count $k/40$ then gives the required positive fraction in original mass.

Finally, there are only finitely many hulls of original subsets. For sufficiently small perturbations, every empty intersection of such hulls stays empty for the corresponding hulls of all their copies, by compactness. Replace each perturbed guard by a point common to the original hulls corresponding to those it hit, ignoring unused guards. Thus a missed original hull has its perturbed counterpart missed. The lists come from this one perturbation and do not depend on the subsequent choice of $S$ or $c$. $\square$

## 2. Sampling disjoint lists with one common baseline

**Lemma 2.** Suppose there are $P_0\ge1$ prescribed lists of at most $t\ge1$ disjoint horizontal intervals each. Choose a list, a common horizontal clipping interval $J$, an affine function $b$ and a number $d_I\ge0$ for each interval of the list. For any finite probability distribution in the plane, sets of the form
$$
       \bigcup_I\{(x,y): x\in I\cap J,\quad 0\le y-b(x)\le d_I\}
$$
of mass at least $\delta$, $0<\delta\le1$, have a strong net of size
$$
           O\big(\delta^{-1}(t+\log(2P_0)+\log(2/\delta))\big).
$$

*Proof.* Take two independent samples of size $N$ equal to the ceiling of a sufficiently large constant times the stated bound. If the first misses a heavy set, fix one such set. Conditionally the second sample has at least $k=\lceil\delta N/2\rceil$ positions in it with probability at least $1/2$, by the binomial lower tail. Pool the samples and split the $2N$ positions uniformly into two halves. Repeated positions are counted with multiplicities.

For a fixed list, the clipping interval has $O((2N+1)^2)$ traces. The signs of $y-b(x)$ and the pairwise comparisons of these residuals have only $(2N+1)^{O(1)}$ patterns, by the arrangement of $O(N^2)$ lines in the two parameters of $b$, including faces of lower dimension. Break ties by position. Keep the eligible positions of nonnegative residual in each clipped interval, in increasing residual order. A set in the family takes an initial part of each of these disjoint lists of positions.

If all its positions are in the second half and there are at least $k$ of them, we can shorten the initial parts to total exactly $k$ for counting purposes. For a fixed pattern there are at most $\binom{k+t-1}{t-1}$ choices of lengths, each with probability at most $2^{-k}$ to lie in the second half. For $k\ge C t$ with a sufficiently large absolute $C$ the binomial coefficient is at most $2^{k/2}$ by $\binom{k+t}{t}\le(e(k+t)/t)^t$. The probability of any such choice is at most $P_0(2N+1)^{O(1)}2^{-k/2}<1/2$ for the chosen constant. The first sample therefore succeeds with positive probability. $\square$

## 3. Chords

Write $b_{uv}$ for the line through $u,v\in P$ as a graph. Put
$$
 \begin{split}
   J_p&=\{[|y_p-b_{uv}(x_p)|]: x_u<x_p<x_v,\ y_p\ne b_{uv}(x_p)\},\\
   A&=\sum_{p\in P}\mu_p|J_p|.
 \end{split}
$$

**Theorem 3.** The minimum size of a weak $1/R$-net for all convex sets satisfies
$$
                   f(\mu,R)=O_\xi\big(R^{1+\xi}+R(1+A)L\big).       \tag{2}
$$

*Proof.* Use Lemma 1 in both horizontal orientations. Prepare the [chord candidates](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#english), namely every original site and the translates
$$
                 p+(0,\pm m2^j/16),\quad j\in J_p,\quad
                              m=14,\ldots,29.
$$
Give each copy weight $\mu_p$, for total weight $W=1+32A$. If $W\ge R$, use the elementary quadratic weak-net bound from [Section 3 of the planar argument](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). Otherwise apply Lemma 2 to the normalized candidates with $\delta=c_\xi/(RW)$ for a sufficiently small $c_\xi>0$, in both horizontal and vertical orientations. This costs $O_\xi(RWL)$, since $t$ and $\log(2P_0)$ are $O_\xi(L)$. Include also a strong net for segments in the original measure at threshold $1/(2R)$, of size $O(RL)$ by the finite VC dimension net theorem.

Consider the hull of the sites of any heavy convex set missing the guards and segment net. Its horizontal extremes $u,v$ are distinct. The chord between them carries less than $1/(2R)$. After reflections we may take at least $1/(8R)$ mass strictly above $b=b_{uv}$ in the left half of the span. Apply Lemma 1 to this subset with $c=x_u$. Its hull is contained in the original one. The selected list covers mass at least $c_\xi/R$ of the subset.

Clip the list to $J=[x_u,(x_u+x_v)/2]$. In each clipped interval with selected sites take their maximum height $H_I$ above $b$. The triangle on a maximizing site and the two extremes reaches height at least $H_I/2$ throughout the clipped interval. To the left of the maximizing site this follows from (1), and to its right from the choice of half. Thus the strips of Lemma 2 with $d_I=H_I/2$ lie in the hull, using $d_I=0$ for empty intervals.

For a covered site of height $h$ take $j=[h]$ and $m=\lfloor16h/2^j\rfloor-2$. Its downward translate has residual in $[2,3)2^j/16$, strictly between $h/16$ and $3h/16$. The union of strips therefore carries normalized weight at least $c_\xi/(RW)$ and is hit. This proves (2). $\square$

For affine and projective images of integer vectors of dimension $q$ and height at most $H$, put $U=\log_2(2qH)$. The [determinant counts at a fixed site](1444_vertical_distances_to_chords_on_affine_and_projective_integer_images.md#english) give respectively $A=O(q^3U)$ and $A=O(q^4U)$, with no precision restriction on the real map. In these bounds the size of the support and the horizontal bin count introduce no additional logarithm. One can also take the minimum with the [local area bounds](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english). The estimates concern restricted inputs of [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
