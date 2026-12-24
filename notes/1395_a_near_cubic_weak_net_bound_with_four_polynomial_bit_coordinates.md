# 1395　五维四个坐标可用多项式位数，弱网上界仍为近三次

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [基础证明 I](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [双缺口证明 II](1386_weak_nets_from_dimension_six_on_via_two_internal_gaps_and_complex_projections.md#english) · [English proof](#english)

<a id="main"></a>

## 1　定理

给定 $\mathbb R^5$ 中任意有限非空点表，取 $R=1/\varepsilon\ge2,\ k=\lceil n/R\rceil$。假设每份 $k$ 项子表中有至少 $\eta k$ 项满足 [局部体积条件](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#main)，即在它们的齐次张成空间上有秩亏至多一的线性映射，非零极大阶子式绝对值之比至多 $\Delta$。投影方向可以逐份不同。

**定理 1。** 对每个固定 $\delta>0$，存在大小至多
$$
                   R^3\exp(C_{\eta,\delta}\log^{2/3}(2R))
                      (1+\log\Delta)^\delta                        \tag{1}
$$
的凸集弱 $1/R$ 网。因此若 $\log\Delta\le R^A$，$A$ 为任意固定常数，上界为 $R^{3+o(1)}$。特别允许任意四个坐标的有理数分子、分母各用至多 $R^A$ 比特，第五坐标为任意实数。这里 $o(1)$ 在固定 $A,\eta$ 下取极限。常数依赖 $\delta$，不得直接令 $\delta=0$。

若只要求每个查询的 $k$ 个标号中有正比例张成至多四维仿射空间，则由 [不同平坦子空间共用的网](1393_one_net_for_queries_supported_on_different_flats_in_an_arbitrary_real_vector_space.md#main) 已有 $R^3\exp(O_\eta(\sqrt{\log(2R)}))$，无须体积限制。这两种条件还可以逐个查询二选一并取两网之并。对任意五维实点表的近三次上界仍缺证明。三次上界即使无条件成立也与现有二次下界有距离。

<a id="argument"></a>

## 2　为何这里能把对数的幂降至任意小

在 [1392](1392_fewer_powers_of_log_volume_by_combining_preselection_and_dyadic_averages.md#main) 中取 $d=5,\ b=t=3,\ q=5$。最终秩六时，读数缺口至多一个，或分开两个且至少一个在端部。端部不在切口上，因此**至多一个切口未定，且它至少有一侧已读**。秩五及以下可以直接用 1393 或沿用 1392。对可能用到的未定切口，额外投影给出两行的跨组变化比界 $2\Delta$。故真实相邻比值的对数增长量至多 $2\log(2\Delta)$。

按 [1394](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md#main)，取整数 $m>2/\delta$ 并在固定抽取长度中预留对应位置。令 $L_*=\max(2,2\log(2\Delta))$。未定系数比所需的候选数变为
$$
                    O_m(L_*^{1/m}\log(2L_*))
                          =O_\delta((1+\log\Delta)^\delta).
$$
对数增长量没有大致相等的假设。关键是只选一处相邻增长量不急降的位置。与 1392 相同，候选下标可随元组改变，所有候选的像并入一张表。对数额外项过大时用经典界。若已知 $\log\Delta\le R^A$，取任意 $\xi>0$ 并先固定 $\delta$ 使 $A\delta<\xi/2$，再让 $R$ 足够大即得 $R^{3+\xi}$。下面给出独立于中文分项推导、以 I、II 为基础的英文证明。

<a id="english"></a>

# Nearly cubic weak nets with four polynomial-bit coordinates in dimension five

**Abstract.** We give a weak-net bound of $R^{3+o(1)}$ at threshold $1/R$ in dimension five if four coordinates have polynomial bit length in $R$. The fifth coordinate can be arbitrary. More generally, the projection may be chosen separately on a positive fraction of each heavy list. The proof combines recovery of a coordinate in a two-dimensional fiber with a geometric progression in the logarithm of one coefficient ratio. We also obtain bounds independent of ambient dimension for queries with enough labels in a flat of small dimension.

## 1. Statements

Use finite nonempty lists, with repetitions counted, and put $R\ge2$, $k=\lceil n/R\rceil$. A weak net must meet the convex hull of every $k$ labels, so it hits every convex set containing at least $n/R$ labels. We use [the first proof on two omitted coordinates](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md), denoted by I, and [the supplement on separated gaps](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1386_weak_nets_from_dimension_six_on_via_two_internal_gaps_and_complex_projections.md), denoted by II. We refer to their section numbers. The tight order in [Handbook Chapter 47, Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.

For homogeneous columns $v=(1,x)$ spanning a space of dimension $D$, consider a linear map $P$ on that span of image dimension $p\ge D-1$. Use any one basis in its image and no new column normalization. The spread is the largest absolute determinant of $p$ image columns divided by the smallest nonzero one. Use spread one for rank zero. This quantity is independent of the basis.

**Theorem 1.** Let $0<\eta\le1$. Suppose in every $k$-list in dimension five at least $\eta k$ labels form a list admitting such a map of spread at most $\Delta$. For every $\delta>0$ a weak net exists of size at most
$$
                     R^3\exp(C_{\eta,\delta}\log^{2/3}(2R))
                             (1+\log\Delta)^\delta .                \tag{1}
$$
In particular, for every fixed $A>0$ and $\log\Delta\le R^A$ the upper bound is $R^{3+o(1)}$. This applies if four coordinates in any fixed affine system are rational with numerators and denominators of at most $R^A$ bits, with no bound on the remaining coordinate.

**Theorem 2.** Fix $u\ge4$. In an arbitrary real vector space there is a single set meeting the hull of every $k$ labels spanning an affine flat of dimension at most $u$, of size at most
$$
    \begin{cases}
        R^{u-1}\exp(C_u\sqrt{\log(2R)})& u=4,5,\\
        R^{u-2}\exp(C_u\log^{2/3}(2R))& u=6,7,\\
        R^{u-2}\exp(C_u\sqrt{\log(2R)})& u\ge8.
    \end{cases}                                                      \tag{2}
$$
The supporting flat can vary from query to query. The bound holds for probability weights of finite support.

Both proofs allow us to restrict attention to a hereditary class of lists, requiring hits only on its $k$-lists. For Theorem 1 use the lists admitting a map as above. The kernel dimension cannot increase on restriction. Complete a basis of any restricted image to a basis of the whole image with fixed additional image columns. Every nonzero determinant on the restricted span then becomes a full determinant times a common factor, proving heredity. Apply the resulting bound at $R/\eta$ since there are at least $\lceil\eta n/R\rceil$ qualifying labels in each original list. Keeping four rational coordinates and the homogeneous coordinate is a map of rank loss at most one. Clearing denominators in each minor gives log spread $O(1+R^A)$ even after choosing independent coordinate rows in smaller rank.

For Theorem 2 the rank constraint is hereditary. A generic affine projection to dimension $2u+1$ is injective on the affine span of every two qualifying lists together. Indeed the finite data lie in a finite-dimensional space and there are only finitely many such spans of dimension at most $2u+1$. Each point of a projected net hitting some target hulls has a common preimage in those hulls by pairwise injectivity. Thus we may assume ambient dimension at most $2u+1$ and use the classical weak-net theorem for bounded $R$.

## 2. Working projections and original coordinates

For Theorem 1 set $q=5,\ t=3$. For Theorem 2 set $q=u,\ t=u-2$ when $u\ge6$, and $q=u+1,\ t=u-1$ when $u=4,5$. In all cases $q=t+2$. Use a fixed affine projection to dimension $q$ with all prefixes preserving affine independence on every independent tuple of size at most the corresponding dimension plus one. We can embed in extra coordinates first if necessary. Only finitely many nonvanishing conditions are imposed.

Take any qualifying $k$-list and restrict repeatedly to all its labels on a proper hyperplane of its current homogeneous span carrying a fraction at least $\alpha>0$. This leaves at least $\alpha^q k$ labels. Rank one is handled by taking all points occurring at least this often, at cost $O(R)$. The new homogeneous rank $D$ satisfies $2\le D\le q+1$. We use ordered coordinate systems as in I, Lemma 4, in the following spaces.

1. Always use the original span of dimension $D$.
2. For $D=q+1$ use the projection to dimension $q$ and its prefix to dimension $t$. For $D\le q$ use just the prefix to dimension $p=\min(D-1,t)$.
3. In Theorem 1 use also the image under a qualifying map, restricted to the current span.

All systems have full rank in their own spans. The inverse image of any proper image hyperplane is proper. Extract the ordered groups simultaneously as in I, Lemma 4, successively taking subsequences. For a one-dimensional image keep the same nonzero sign and reverse it if necessary. Impose also the interval of each reading in the extra image on each group when enlarging the samples. Each such reading is a determinant against fixed sample columns, so it varies across the retained labels by at most $\Delta$. The extra conditions are a bounded number of affine inequalities.

For clarity, choose the group counts and separation first. If the enlarged regions have at most $C(l+1)^a$ traces on $l$ labels, choose a first sample size $N$ sufficient for all extractions with $a+1$ entries per group. Then choose $h$ so that $2C(N+h+1)^a(N/(N+h))^{a+1}<1/4$. The two-sample argument of I, Lemma 4, gives enlargement to mass at least $1/(2h)$ outside this failure probability. Finally choose $\alpha$ small enough that dependence of any subset of the first sample of size at most the respective rank, in any of these systems, has probability below $1/4$. Expose the sample in order and use the hyperplane bound and a union bound. The original groups thus have at least $c k$ labels each, for a fixed $c>0$.

Fix one successful extraction per qualifying list. Using separation $4H$ initially, perturb just the common projected working table, including its prefixes, into the general positions in I, Section 4. All values of the finitely many chosen working coordinates on the chosen groups can be kept within relative error $1/1000$, leaving separation $H$. The original columns in the final formula are never changed.

Before perturbation apply I, (8), to the full working system of $q+1$ rows or the sole system of $p+1$ rows. On a sufficiently long piece these rows align with distinct original rows in order, to small relative error after constant rescaling. This error increases only slightly under perturbation. In Theorem 1 the additional image rows also align with distinct original rows, with at most one original row skipped. If $A,B$ are in earlier and later groups respectively, $F_i(A)/F_i(B)$ decreases with $i$ for the original ordered rows $F_i$. Hence every original row between the first and last extra aligned rows has cross-group ratios in $[1/(2\Delta),2\Delta]$. Only one endpoint can lie outside this range of indices.

## 3. Readings and thresholds

Run the preselection of I, Section 5, on the working table for $D=q+1$. The full partition is possible since $t/q<1-1/t$. The new projected chart aligns with the working system. For two consecutive gaps apply I, Sections 6–9. For two distinct internal gaps apply II, Sections 2–7. In either case we obtain readings of all but one working row. If the gaps are separate and at least one is exterior, keep the $q-1$ readings without further recovery. The full working rows align with all original rows. Thus each resulting reading $W_i$ satisfies
$$
                c_i F_i/C\le W_i\le C c_i F_i                     \tag{3}
$$
on the retained labels with a common unit $c_i>0$ for that reading and a bounded $C$. This comparison is all that is needed on the original data.

For $D\le q$ use only the projected partition in dimension $p$. The replaced chart aligns with the fixed working chart in that same dimension, so the increasing correspondence of the $p+1$ rows is the identity. The readings then align with $p+1$ of the original rows as before. At most one original row is missing. We have not transferred arbitrary ill-conditioned replacement charts across a perturbation.

For every pair of readings where positive, apply the sorting and partitioning in I, Section 11. If no part reaches its recursive threshold, the extremes of the parts include a value between the extreme reading ratios of a whole reserved group. Use additional spare groups on both sides. By (3) and large separation, after scaling away the units the selected threshold is bracketed by the true ratios at the two spare references. It has large margins to both neighboring blocks.

For Theorem 2 we may now use I, Sections 10–11, directly on the original rows. Across a missing row use the two-reference interpolation of I, Section 10. By II, Section 7, the arity is at most $1+\lceil u/2\rceil$ when $u\ge6$ and $D=u+1$. For smaller ranks, or $u=4,5$, all rows are read or just one is missing. The same arity bound follows by pairing the remaining runs after the one required singleton. This proves the required local construction for Theorem 2.

## 4. Three marks in dimension five

In Theorem 1 we may handle every qualifying list of original rank at most five using Theorem 2 with $u=4$. More generally, if a rank reduction in Section 2 occurred, the reduced list has a constant fraction of the original size, and the same net at parameter $R/\alpha^5$ suffices for all such cases. Its cost fits (1). It remains to handle rank six with no concentration.

Pair the original rows in order as $(0,1),(2,3),(4,5)$. Place an arbitrary mark in each pair between its two fixed reference columns, one reference per row. Different slots use different groups in block order. For a cut with neighboring marks $A,B$ and adjacent rows $U,V$ from the left and right blocks, respectively, write $S=V/U$. We want a coefficient ratio within a constant factor of
$$
                              U(A)s/V(B)                            \tag{4}
$$
where the threshold $s$ exceeds the ratios on the entire left block by a large factor and lies below those on the entire right block by a large factor. If both rows have readings, take the recorded threshold in Section 3 and use $W_U(A),W_V(B)$ in (4). The units cancel. Since at most one internal row is unread, at most one of the two cuts still needs a threshold, and either $U$ or $V$ has a reading there.

All four cut rows lie between the first and last rows aligned with the extra image. Thus for arbitrary earlier and later labels $x,y$ at the undetermined cut we have
$$
              \log H<\log(S(y)/S(x))\le L_*=\max(2,2\log(2\Delta)).
$$
Assume first that $V$ has a reading. The target (4) equals $(V(A)/V(B))s/S(A)$. Fix an integer $m>2/\delta$ and reserve $m+2$ fixed columns $Z_0,\ldots,Z_{m+1}$ with room for a whole block between successive columns. The right block follows this stretch. Write
$$
                w_i=\log(S(Z_{i+1})/S(Z_i)),\qquad 0\le i\le m.
$$
Since $w_m/w_0>1/L_*$ some $i<m$ satisfies $w_{i+1}\ge L_*^{-1/m}w_i$. Put the left block entirely between $Z_i$ and $Z_{i+1}$. For every choice of $A$ the number $x=\log(S(Z_{i+1})/S(A))$ lies in $(1,w_i)$. A geometric progression starting at one with ratio $1+L_*^{-1/m}$ and ending at its first value at least $L_*$ hits $[x,x+w_{i+1}]$. For such a value $z$ take
$$
                        (W_V(A)/W_V(B))\exp(z) .                    \tag{5}
$$
This satisfies (4) up to factor $C^2$ with threshold $S(A)\exp(z)$ between the ratios on $Z_{i+1}$ and $Z_{i+2}$. If only $U$ has a reading, reverse both orders and use $(W_U(A)/W_U(B))\exp(-z)$. The other cut and the third block can be placed outside the reserved stretch. The resulting menu has size
$$
                    O_m(L_*^{1/m}\log(2L_*))
                        =O_\delta((1+\log\Delta)^\delta).
$$
The successful menu index can depend on the marks.

Set the first coefficient to one and use the chosen ratios for successive coefficients. Let $X$ be the homogeneous sum of the three marks with these coefficients. In each row divide by the contribution of its own block. Within a pair the normalization ratio equals the actual row ratio at its mark. At cuts it agrees up to a fixed factor with the chosen threshold. Thus each mark peaks in its own pair and each fixed reference peaks at its assigned row, with arbitrarily large decay factors per step by choosing $H$ sufficiently large. The normalized coordinates of $X$ are between one and two. Rescale each row by the reciprocal of this last value, and each reference to unit diagonal. The resulting reference matrix differs from the identity by less than $1/4$ in maximum absolute row sum. Its inverse maps the vector of ones to a positive vector. After affine normalization the output lies in one fixed reference simplex for all the successful choices.

## 5. Counting and induction

Use the order of constants in I, Section 12. First fix the full partition base $b_*$ and $t/q<\beta<1-1/t$ if needed. The degree of each individual polynomial is now fixed. Choose the separation, the number of groups including the slots for the chosen $m$, and the simultaneous extraction and enlargement constants. Only then choose a fixed depth $J$ of the full tree to make the flat contribution in I, (7), less than $ck/10$ and the leaf recursion share small. Choose the discrepancy, exception and sorting thresholds successively to remove small enough fractions of each group.

For projection parameter $r$, cone resolution $s$ and sorted-list partition size $v_0=\lceil(rs)^{B_0}\rceil$, the numbers of children and upper bounds on their ratios of size to threshold are as follows. Here $C,A$ absorb fixed constants and exponents.
$$
\begin{array}{c|c|c}
  &\text{number}&\text{ratio}\\ \hline
 \text{full leaves}&(C_q b_*^q)^J&2R/b_*^{qJ(1-\beta)}\\
 \text{prefix components}&C r^p&CR/r\quad(1\le p\le t)\\
 \text{cone exceptions}& C r^A s^t\log^A(2s)& CR/s\\
 \text{sorted parts}& C(rs)^A v_0& CR/v_0
\end{array}
$$
The second line includes dimension $t$ for the main projection. Use the thresholds of I, Section 12, with $\lambda k/r^{p-1}$ for a prefix. The first and third lines are absent for Theorem 2 when $u=4,5$. If a qualifying list reaches a threshold in a child, heredity provides the hit. Otherwise all preselection and recovery estimates hold. In the proof of Theorem 1 this induction is in the original space and can use Theorem 2 independently.

Take $n\le R^t$ by using the entire list. Otherwise all fixed group requirements hold for large $R$. For each formula of arity $j$ evaluate all ordered tuples, keeping multiplicities. For Theorem 1 pool all choices (5), including the reversed option if appropriate. At least $(ck)^j$ tuples, after decreasing $c$ by a fixed factor, contribute one image each in a common hull of bounded size. The hull is covered by a bounded number of simplices inside it. A strong net for simplices on each pooled list therefore gives total local cost
$$
                       C(rs)^{A'} R^{b_0}\log(2R) W ,
$$
where for Theorem 1 we use $b_0=t=3,\ W=(1+\log\Delta)^\delta$ and for Theorem 2 use $b_0=1+\lceil u/2\rceil,\ W=1$. If $W\ge R^{q+1}$ in Theorem 1 use the classical weak-net bound instead. Otherwise the extra logarithm of the menu size is absorbed by $O(\log(2R))$.

Induct on the number of labels with target $C_*R^t\exp(K L^a)W$ where $L=\log(2R)$. For Theorem 1 and for Theorem 2 with $u=6,7$ take $a=2/3$. For $u\ge8$ take $a=1/2$. Use $r=\lceil\exp(L^{1-a})\rceil$ and $s=\lceil\exp(\gamma L^{2-2a})\rceil$. The four shares are bounded by
$$
       1/8,\quad O(e^{-Ka/2}),\quad
       O\big(r^A\log^A(2s)e^{-Ka\gamma L^{1-a}/2}\big),\quad
       O((rs)^A v_0^{1-t})
$$
as in I, since $p\le t$ and $W$ cancels. Take $B_0(t-1)>A+1$ and $\gamma$ sufficiently small with $B_0\gamma<1/2$ and, for $a=1/2$, $A'\gamma<t-b_0$. For Theorem 2 with $u=4,5$ instead use $a=1/2$, $r=\lceil\exp(\sqrt L)\rceil$ and $s=2$. There is no cone or full-leaf recursion. In all cases large $K$ makes the remaining recursive shares small and absorbs the local cost. In Theorem 1 the additional lower-rank cost from Theorem 2 is $R^3\exp(O(\sqrt L))$, which fits. Take $C_*$ large for bounded ratios.

Finally approximate finite probability weights in Theorem 2 by rational weights within total variation $1/(2R)$, applying the estimate with repeated labels at $2R$. The qualifying flat still carries enough mass. For the near cubic consequence of Theorem 1, given any $\xi>0$ choose $\delta$ with $A\delta<\xi/2$ and then take $R$ sufficiently large. No constants are required to be uniform as $\delta$ tends to zero. $\square$
