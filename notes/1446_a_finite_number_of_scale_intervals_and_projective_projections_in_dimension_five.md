# 1446　用有限簇尺度控制五维弱网，允许每个投影点独立缩放

2026-12-24 UTC · 手册第 2 问 · [一般维](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#english) · [五维证明](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [English proof](#english)

<a id="main"></a>

## 1　五维的投影条件

令 $R\ge2$，$k=\lceil n/R\rceil$，$\eta>0$ 和正整数 $Q$ 固定。每个 $k$ 项子表中有一份至少 $\eta k$ 项的表 $T$。设其齐次秩为 $D$。允许在 $T$ 上选齐次秩损失至多一的线性映射。对像空间任意两个线性函数 $u,v$，考察二者在同一像列上的非零有限绝对比值。

假设这些比值能放进至多 $Q$ 个区间，每区间上端至多为下端的 $\Delta$ 倍。区间随函数对和子表变化，区间之间的空档任意。此处要求覆盖该对函数的全部非零有限比值，以便递归时传给子表。则全部凸集有弱 $1/R$ 网，大小至多
$$
             R^3\exp\!\big(C_{\eta,Q,\delta}\log^{2/3}(2R)\big)
                                    (1+\log\Delta)^\delta
                  \qquad(\delta>0).
$$
这个条件允许对每个像列单独作任意非零缩放，映射本身也可逐重子表另选。同时给出一般维的单个函数读数版本。

<a id="example"></a>

## 2　整数盒的任意实射影像

例如在五维中，四个坐标可来自同一个实射影映射作用在 $[-H,H]^q$ 的整数向量上，第五个坐标任意。$q$ 固定且 $\log(2H)\le R^A$ 时，费用为 $R^{3+o(1)}$，对实映射系数和分母大小均无精度限制。比值中的分母直接消去。又允许合格投影只存在于各重子表的一个正比例部分。

证明只在额外投影的有序抽取后挑一次共同区间。它只负责给未读相邻比限制增长，不用来实际计算刺点。任意五维输入未必有这种投影，手册原题仍开放。

<a id="english"></a>

# Projective scale intervals and nearly cubic weak nets in dimension five

**Abstract.** To control a missing coefficient ratio in dimension five, it suffices to bound the spread of ratios of two linear readings on a large local projection, up to a fixed number of separate scale intervals. Each projected column may be rescaled independently. In particular, four coordinates may be a real projective image of integer vectors of fixed dimension and polynomial bit length in the reciprocal threshold, with no height restriction on the coefficients of the map. The fifth coordinate is arbitrary.

## 1. Two local hypotheses

Fix $d\ge2$, $R\ge2$, $k=\lceil n/R\rceil$, $b=\lceil(d+1)/2\rceil$, $0<\eta\le1$, an integer $Q\ge1$ and $\Delta\ge1$. Write the input columns as $(1,x)$. A scale interval means $[a,a\Delta]$ for some $a>0$. Use multiplicities in all counts.

In each list of $k$ labels suppose there is a sublist $T$ of size at least $\eta k$ and a linear map $P$ on its homogeneous span with kernel of dimension at most one. The map may depend on $T$. Consider two separate conditions.

1. For each linear form $u$ on the image, the nonzero $|u(Pv)|$ on $T$ lie in at most $Q$ scale intervals, except for at most $\rho |T|$ labels.
2. For each pair of linear forms $u,w$ on the image, all nonzero finite $|u(Pv)/w(Pv)|$ on $T$ lie in at most $Q$ scale intervals. This condition has no exceptions.

The intervals may depend on the form or pair. In condition 1 the exceptional set can depend on the form. The second condition is unchanged by arbitrary nonzero scalar multipliers on individual image columns.

**Theorem.** Under condition 1, for sufficiently small $\rho=\rho(d,Q)>0$, a weak $1/R$-net for convex sets has size at most
$$
             C_{d,\eta,Q}R^b\log(2R)(1+\log\Delta)^{b-1}.           \tag{1}
$$
For $d=5$ under condition 2, given any fixed $\delta>0$, one obtains size at most
$$
               R^3\exp(C_{\eta,Q,\delta}\log^{2/3}(2R))
                                             (1+\log\Delta)^\delta. \tag{2}
$$

We use the [ordered group and alignment lemmas](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english), the [one omitted coordinate argument](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#english), and the [five-dimensional construction](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english). We detail the modification to the hypotheses, including the necessary order of the sampling constants. In (2) only the variation of a ratio is controlled. No estimate on the absolute variation of each factor will be used.

## 2. Ordered groups with common intervals

Start with $T$. Repeatedly restrict the current list to a proper homogeneous hyperplane containing at least an $\alpha$ fraction of its labels if possible. Rank drops at each step, so at least $\alpha^d|T|$ labels remain. Restrict $P$ as well. Its kernel still has dimension at most one, and concentration in a proper image hyperplane implies concentration in a proper original hyperplane. Rank one is handled by including all sites of multiplicity at least $\eta\alpha^d k$ in the original input, at cost $O_{d,\eta,\alpha}(R)$.

Use the simultaneous ordered extraction in the original span, the additional image and any working projections of the five-dimensional construction. The constants of that construction, including the required separation factor and number of groups, are chosen first. On the additional image the positive rows on the sample are linear forms $u_0,\ldots,u_{p-1}$, where $p$ is the current image rank. The rank-one case uses a fixed nonzero functional and a common sign on the retained sequence. At rank at least two each form is a determinant against $p-1$ sample labels, up to sign and a scalar fixed by the choice of basis.

For (1) retain sample columns with one common choice of interval for **each** of these $p$ rows. For (2) retain a common interval just for $u_{p-1}/u_0$ when $p\ge2$. If $p=1$, the original rank is at most two and there is no cut to control. We need at most $Q^{d+1}$ times the previous length before this pigeonhole step. The defining anchors of the image forms lie outside the variable sequence, as in the ordered extraction.

In (1) we must also avoid the exceptional sets. For every possible tuple of anchor labels in the current span fix the intervals and exceptional set before drawing the sample. Use the same choices under sign changes of the determinants. Conditional on the at most $p-1$ anchor positions and their values, an independent sample position has probability at most $\rho\alpha^{-d}$ of being exceptional. For a fixed sample size $N$ a union bound over all anchor choices and other tested positions costs $O_d(N^{d+1}\rho\alpha^{-d})$. This also covers a fixed form in image rank one.

When enlarging the groups, impose the chosen common intervals in addition to the usual positivity and ratio constraints. A ratio interval is given by two affine inequalities because its denominator is positive on the selected groups. Thus the enlarged regions still have a trace bound $C(l+1)^a$ on $l$ labels with fixed $C,a$. Choose $N$ large enough for at least $a+1$ sampled entries in each required group after all extractions and the interval choice. As in the [two-sample argument, Lemma 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english), choose $h$ so that
$$
             2C(N+h+1)^a(N/(N+h))^{a+1}<1/8 .
$$
Except with probability less than $1/8$, all these groups have relative size at least $1/(2h)$ in the current list. Next choose $\alpha$ small enough that any forbidden dependence in the first sample has total probability less than $1/4$, using the hyperplane test on each of finitely many tuples. In (1) finally choose $\rho$ small enough to put the preceding exceptional probability below $1/4$. This proves the existence of the required groups, each of size at least $ck$ for a positive constant $c$. Bounded $k$ is handled by taking the whole input.

## 3. Passing to the actual cuts

On a long consecutive piece the image rows align, up to individual positive constants and relative error at most $1/100$, with distinct full rows $F_{i_0},\ldots,F_{i_{p-1}}$ in increasing order. This is the dominance argument of the ordered group proof. At most one full index is missing. For earlier and later labels $A,B$, write $r_j=F_j(A)/F_j(B)$. These numbers decrease with $j$.

In (1) the extreme aligned $r_j$ are in $[1/(2\Delta),2\Delta]$, and so are the intervening ones. Pair consecutive rows, placing any singleton at the end opposite an unaligned endpoint. Then all cuts between blocks use indices within this range. The [coefficient comparison](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#english) places the desired adjacent coefficient ratio between the corresponding $r_j$'s. A dyadic menu of length $O(1+\log\Delta)$ at each cut suffices. The simplex and counting argument for one omitted coordinate gives (1).

For (2), write $S_j=F_j/F_{j-1}$. For each internal cut inside the aligned span we have
$$
          1\le\frac{S_j(B)}{S_j(A)}
             =\frac{r_{j-1}}{r_j}
             \le\frac{r_{i_0}}{r_{i_{p-1}}}\le 2\Delta .             \tag{3}
$$
The last bound uses just the common interval for the ratio of the last and first image forms. In full rank six the two possible cuts use rows $1,2$ and $3,4$ in zero-based indices. Both lie within the aligned span, even when the skipped row is an endpoint.

By [Sections 2–4 of the five-dimensional proof](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english), the working projections, distinct from the additional image, give readings at both sides of all block cuts except possibly one. At that cut at least one side has a reading. Lower original ranks can also be handled directly by the flat case of that proof. The only use of determinant spread in the remaining coefficient choice is an upper bound on the logarithmic growth of $S_j$ between groups. By (3) use $L=\max(2,\log(2\Delta))$. The [one-sided geometric mesh](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md#english) costs $O_m(L^{1/m}\log(2L))$ choices for any fixed $m>2/\delta$, hence $O_\delta((1+\log\Delta)^\delta)$.

The auxiliary projection and its interval endpoints serve only to select the groups in the proof. The formulas evaluated on input tuples have no further parameters. To justify the recursion, take as qualifying lists precisely those admitting a map under condition 2. On restricting to any sublist, restrict the same map. Its kernel dimension cannot increase and any pair of forms on the restricted image extends to the original image. The original intervals therefore suffice. This proves heredity, so the recursive counts and thresholds in Section 5 of the five-dimensional proof apply unchanged. Each child can extract fresh groups. Apply that bound at parameter $R/\eta$ since the original witness $T$ has at least $\lceil\eta n/R\rceil$ labels. This proves (2). The exceptional-set allowance in (1) was used only in the direct construction without recursion. $\square$

## 4. Arbitrary real images of integer vectors

For example, suppose a projection to $d-1$ coordinates is given by a real projective map of integer vectors of dimension $q$ in $[-H,H]^q$, with nonzero denominators. The last physical coordinate is arbitrary. Here $q$ is fixed, and neither the real coefficients nor the denominators have a prescribed height. We may take the first $d$ homogeneous coordinates as $P$. A linear reading on them is a quotient of two linear readings on the integer vector. A ratio of two such forms is again such a quotient. By the [logarithmic cover lemma](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), there are at most $q^2$ intervals of binary logarithms, each of length $O_q(\log(2H))$. Thus (1) holds with the last factor replaced by $O_{d,q}((1+\log H)^{b-1})$, and in dimension five (2) holds with $O_{q,\delta}((1+\log H)^\delta)$. In particular $\log(2H)\le R^A$ for fixed $A$ gives $R^{3+o(1)}$ in dimension five.

The extra condition may also be verified separately on the indicated fraction of each heavy list. There is no uniform finite-interval hypothesis for arbitrary real inputs in this proof.
