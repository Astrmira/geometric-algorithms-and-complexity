# 1362　二元分支的逐线排除定理和分档平面弱网，独立证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [Full proof](#english)

<a id="main"></a>

## 结论与适用范围

对 $M$ 条仿射直线逐条排除横坐标的二进档，询问同一横坐标上还会有多少不同斜率通过同一点。还考虑有余高时的斜率分离，以及允许排除两种正高档时的不交区间。设每张表和余下装填数共用同一预算 $F$。本文证明三种任务均有
$$
                \log F=\sqrt{(\log2)\log M}+O(\log\log M).
$$
若只许剩下固定 $s$ 项，表长的紧阶见下文定理 1。对 $R=1/\varepsilon$，平面上横坐标逐层分档、叶节点共线的输入，定理 2 给出深度常数。单层情形得到 $O(R(\log R)^{7/2}\exp\sqrt{(\log2)\log R})$。**任意平面点集的紧阶仍开放。** 局部模型的下界不直接下传为凸集弱网下界。

分项推导见 [切换](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md)、[调权](1349_a_single_reweighting_controls_conditional_scale_losses_in_both_coordinates.md)、[共同质量](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md)、[确定性树](1351_deterministic_branch_depth_and_the_two_integer_packing_bounds.md)、[前缀](1352_internal_prefix_lines_and_the_exact_packing_staircases_away_from_their_jumps.md)、[样本](1353_from_disjoint_intervals_in_short_samples_to_common_keys_for_all_rows.md)、[共用键](1354_rounding_arbitrary_local_keys_to_shared_lines_at_a_cost_independent_of_the_number_of_rows.md)、[平面转化](1355_a_short_sample_planar_net_with_the_binary_branching_constant_and_no_baseline_discretization.md)、[深度](1356_optimized_depth_constants_for_planar_lacunary_hierarchies.md)、[平滑](1357_a_smooth_digit_distribution_lowers_the_cost_of_simultaneous_binary_switches.md)、[预测](1358_predicting_large_pencils_from_the_digits_of_each_line_even_at_arbitrary_real_abscissae.md)、[错位](1359_at_positive_heights_a_third_continuation_reveals_the_scale_of_the_shift.md)、[条件熵](1360_conditional_entropy_pays_for_small_losses_and_rare_survivals_at_different_rates.md)、[三门槛](1361_sharp_list_length_for_every_fixed_packing_limit_and_a_uniform_bound_without_the_coloring_loss.md)。本篇把表长紧阶用于平面转化，在两类行中分别估计误差，进一步省去对数。数位模型中对全部实横坐标的反向估计参见 1358–1359。

<a id="english"></a>

# Binary branching in line pencils and weak nets for lacunary planar sets

**Abstract.** For each affine function we may rule out a list of dyadic intervals of positive abscissae. How many distinct slopes can still occur through one point? We determine the order of the list size for every fixed multiplicity limit. With a common budget for this limit and the lists, its logarithm is $\sqrt{(\log 2)\log M}+O(\log\log M)$ for $M$ functions. Two versions for positive residuals have the same leading term and different fixed-limit behavior. We transfer the estimates to weak nets using short samples of rows of intervals and finite minimax. For planar sets whose positive abscissae are lacunary, this gives weak $1/R$-nets of size $O(R(\log R)^{7/2}\exp\sqrt{(\log 2)\log R})$. We give explicit leading constants for recursive hierarchies. The lower bounds concern the line problem. The order of weak nets on arbitrary planar inputs remains open.

## 1. Three local problems and their geometric application

Write $[v]=\lfloor\log_2 v\rfloor$ for $v>0$ and use natural logarithms unless a base is shown. For $M\ge2$ labeled affine functions $g_i(x)=a_i x+b_i$, at a point $(x,y)$ with $x>0$ put
$$
 h_i=y-g_i(x),\qquad d_i=h_i/x,\qquad
 z_i=a_i,\qquad w_i=(y-b_i)/x.
$$
When $h_i\ge0$ the interval $I_i=[z_i,w_i]$ has length $d_i$. Each label gets a list $X_i$ of integers. A label can be used only if $[x]\notin X_i$. In the third problem we also allow lists $H_i,D_i$ excluding $[h_i],[d_i]$, respectively. Count the maximum size of a family at any one point under each of the following rules.

1. **Pencils.** Heights vanish and the slopes are distinct.
2. **Separation.** Heights are nonnegative and $|a_i-a_j|>128\max(d_i,d_j)$ for all distinct members.
3. **Packing.** Heights are positive and the closed intervals $I_i$ are pairwise disjoint. All three lists apply.

For each rule let $L_s(M)$ be the least integer such that for every input, lists of this size or smaller can enforce a maximum of $s$. Put $F(M)=\min\{s:L_s(M)\le s\}$. All lists precede the choice of the point.

**Theorem 1.** For every fixed integer $s\ge1$,
$$
 L_s(M)=\Theta_s(M^{1/r}),\qquad
 r=\begin{cases}
   \lfloor\log_2 s\rfloor+1 & \text{for pencils and separation},\\
   \lfloor\log_2(s+1)\rfloor & \text{for packing}.
 \end{cases}                                                        \tag{1}
$$
For each rule, with $V=\log(2M)$ and $a=\log 2$,
$$
 \sqrt{aV}-\tfrac18\log V-O(1)
 \ \le\ \log F(M)\ \le\
 \sqrt{aV}+\tfrac12\log V+O(1).                                     \tag{2}
$$
In the separation rule the same conclusions hold if one requires strictly positive heights and allows both additional lists.

A weak $1/R$-net for a nonempty finite list of planar points meets every convex set containing at least a $1/R$ fraction of the labels. Its points may lie anywhere. At a node of a hierarchy one may choose a nonconstant affine function $x$ and split the labels by the sign of $x$ and the bin $[|x|]$, with zero separate. Choices at different nodes are independent. We require that each leaf be collinear.

**Theorem 2.** Let $R\ge2$, $L=\log(2R)$, $c_0=0$, and define $c_i>0$ by $c_i(c_i-c_{i-1})=a$. If such a hierarchy has depth at most $d$, where $1\le d=o(L/\log L)$, there is a weak $1/R$-net of size at most
$$
                     R\exp(c_d\sqrt L+O(d\log L)).                  \tag{3}
$$
For depth one the size is at most $C R L^{7/2}\exp\sqrt{aL}$. This includes nonnegative abscissae with consecutive distinct positive values in ratio at least two, with no restriction on ordinates or multiplicities.

We first give the upper bounds for Theorem 1. To control both endpoints by a single mass we need estimates for conditional distributions on arbitrary intervals.

## 2. Conditional estimates in both coordinates

For positive weights $p_i$ summing to one let $p(S)$ count the weight of labels satisfying $S$. Put
$$
 A_i^{(t)}(j)=\sup_{I\ni b_i}
 \left(1-
 \frac{p(b\in I,\ |a-a_i|\le2^{j-t-3})}
      {p(b\in I,\ |a-a_i|\le2^{j+3})}\right),
$$
where $I$ runs over intervals, $j$ is integral and $t\ge1$ is integral. In this expression $a,b$ denote the two coordinates. Let $B_i^{(t)}(j)$ interchange their roles.

**Lemma 3.** Fix $u\ge4$ and $\theta=e^{-u}$. There are common weights $p_i\ge1/(2M)$ such that, for $D$ equal to either $A$ or $B$ and all $i,t$,
$$
\begin{aligned}
  \#\{j:D_i^{(t)}(j)\ge\theta\}
       &\le C(t+1)^3 V/(u\theta),\\
  \#\{j:D_i^{(t)}(j)\ge\sqrt\theta\}
       &\le C(t+1)^3 V/(u\sqrt\theta),\\
  \#\{j:1-D_i^{(t)}(j)\le\sqrt\theta\}
       &\le C(t+1)^3 V/u .
\end{aligned}                                                        \tag{4}
$$

*Proof.* First fix any weights in the indicated simplex. In a parent cell $P$ of the first coordinate, partitioned into children, fix a positive-mass child $Q$. Write $q=p(Q)/p(P)$ and $r=1-q$. For $i\in Q$ let $T_i$ be the largest fraction from $P\setminus Q$ in $P$ restricted to an interval of the second coordinate containing $b_i$. For $0<\lambda<1$,
$$
           p(i\in Q:T_i\ge\lambda)/p(P)
                     \le\min(q,2r(1-\lambda)/\lambda).
$$
Indeed, take a minimal cover of the affected labels by witnessing intervals on the finite coordinate traces. No location belongs to three intervals, since among intervals through that location the two extreme extensions cover the others. In each witness the child mass is at most $(1-\lambda)/\lambda$ times the complementary mass.

Write $H(q)=q\log(1/q)+r\log(1/r)$ with continuous endpoint values. For $0<\delta\le e^{-2}$ let $\psi_\delta$ be zero up to $\delta/2$, one from $\delta$ onwards and linear in between. The contribution of $Q$ to the parent mean of $\delta\log(1/\delta)\psi_\delta(T_i)$ is $O(H(q))$. For $q\le1/2$ use the child mass. Otherwise use $\min(\delta,4r)\log(1/\delta)$ and split at $r=\delta$. For the mean of $\log(1/(1-T_i))$ the child contributes at most
$$
 \int_0^\infty\min(q,2r/(e^s-1))\,ds
    = q\log(1+2r/q)+2r\log(1+q/(2r))\le2H(q)
$$
for $r>0$, and zero for $r=0$. Moreover $\sum_Q H(q)\le C\sum_Q q\log(1/q)$. For each child of mass at most half, its complementary term is at most $q$. For the unique heavier child, if any, its complementary term is paid by the entropy terms of the other children.

Use the increasing continuous cost
$$
 G(D)=\theta u\,\psi_\theta(D)+\tfrac12\sqrt\theta u\,
       \psi_{\sqrt\theta}(D)+\log(1/(1-D)).
$$
In the first coordinate take three nested dyadic grids, with endpoints at level $s$ given by $2^s(\mathbb Z+(-1)^s l/3)$ for $l=0,1,2$. Use half-open cells. The outer interval for $A_i^{(t)}(j)$ fits inside a level $j+6$ cell in some grid. Its length is less than the minimum spacing of the three endpoint sets at that level. The level $j-t-3$ descendant containing $a_i$ lies inside the inner interval. Hence $A_i^{(t)}(j)\le T_i$ for this pair of levels. The conditioning interval may vary with every label and level.

Within each grid and residue class modulo $t+9$ these are successive levels. The sum over parents of $\sum_{Q\subset P}p(Q)\log(p(P)/p(Q))$ telescopes along each path, giving at most $V$ after averaging since each atom has mass at least $1/(2M)$. Thus
$$
              \sum_i p_i\sum_j G(A_i^{(t)}(j))\le C(t+9)V ,
$$
and likewise in the other coordinate. Sum the two costs for label $i$ over $t$ with weights $(t+1)^{-3}$ to obtain $F_i(p)$. For fixed $t$ the possible nonzero scales are finite, by the finite set of nonzero coordinate differences. The mean bound and the positive minimum weight give uniform convergence for fixed $M$. All functions are continuous, and $\overline F=\sum_i p_iF_i\le CV$.

Apply Brouwer's theorem to the self-map of this compact simplex given by
$$
            p_i\longmapsto\frac1{2M}
                           +\frac{p_i(1+F_i)}{2(1+\overline F)} .
$$
At a fixed point $F_i\le1+2\overline F$ for every label. The three terms of $G$ give (4). $\square$

## 3. Decay at every binary split

At any label with fixed $t$ exclude a scale pair $(j,k)$ provisionally if $A=A_i^{(t)}(j)$ and $B=B_i^{(t)}(j+k)$ satisfy at least one of
$$
 \begin{aligned}
       A\ge\sqrt\theta,\quad & B\ge\sqrt\theta,\\
       1-A\le\sqrt\theta,\quad & B\ge\theta,\\
       1-B\le\sqrt\theta,\quad & A\ge\theta .
 \end{aligned}                                                       \tag{5}
$$
By (4) the number of pairs is at most
$$
                           C(t+1)^6 e^u(V/u)^2.                     \tag{6}
$$
Indeed the two scale indices $j,j+k$ can be counted independently.

At a fixed $(x,y)$ give any rectangle the mass of **all** $M$ labels whose pair $(z_i,w_i)$ belongs to the rectangle, including those with negative height. Condition on a parent rectangle. Split each coordinate into two sides and let $p_b,q_b$ be the respective marginal probabilities of side $b=0,1$. Suppose each side has a witness in both of its coordinate halves with losses $A,B$ dominating $1-p_b,1-q_b$ and passing (5), meaning that none of its three conditions holds. Then
$$
                            \min(p_b,q_b)<\theta
                                   \quad (b=0,1).                   \tag{7}
$$
Otherwise, on a side with both probabilities at least $\theta$, the first test forces one probability above $1-\sqrt\theta$. On the opposite side this triggers the second or third test. In particular, each of the two diagonal child rectangles has mass less than $\theta$ times the parent mass.

**Fixed multiplicity.** To rule out $m=s+1$ members it suffices to reason about subfamilies of size at most $m$. Use $t=\lceil\log_2(256m)\rceil$. Exclude all $k$ occurring in (6) as horizontal bins. For packing, in the normalized height list put all scales where $A_i^{(t)}$ is at least $\theta$, and in the height list those where $B_i^{(t)}$ is at least $\theta$. Enlarge both by $t+2$ bins on either side.

For a family of total span $F$ from its leftmost to its rightmost endpoint, take the rectangle of its two coordinate hulls padded by $F/(64m)$ on each side. Subfamilies give nested rectangles. At a nonsingleton node set $j=[F]$ and $k=[x]$. Conditional on this rectangle the probabilities of leaving the balls about a member's respective endpoints of radii $2^{j-t-3}$ and $2^{j+k-t-3}/x$ are at most $A_i^{(t)}(j)$ and $B_i^{(t)}(j+k)$. Indeed, the inner balls have radii at most $F/(2048m)$ and fit in the projections, while the outer balls cover them. The opposite projection is the conditioning interval, using the affine correspondence between $w$ and the intercept.

At a gap of width at least $F/(2m)$ between successive intervals split at the midpoint, using the same cut in each coordinate. Both projections of each child rectangle and both small balls of each of its members lie on its side. Thus (7) bounds each mass ratio by $\theta$. Under separation such a gap always exists since the sum of lengths is at most $2F/128$ by successive left endpoint differences.

Otherwise in the packing case some interval $i$ has length at least $F/(2m)$. Record it at this node and recurse on the nonempty sides. Both losses for $i$ are below $\theta$ by the two additional lists, since $|j-[d_i]|\le t+1$ and $|j+k-[h_i]|\le t+2$. The left child misses the small ball about $w_i$ in its second coordinate, and the right child misses the small ball about $z_i$ in its first. Thus both ratios are at most $\theta$ even with only one child.

Choose $u=V/r+1$ with $r$ as in (1), using sufficiently large $M$. Each nonempty rectangle has mass at least $1/(2M)$, so depth is at most $r-1$. Count only leaves for pencils or separation and all vertices for packing. These numbers are at most $2^{r-1}$ and $2^r-1$, respectively. In each case $m$ members are impossible. The list costs by (4) and (6) are $O_s(M^{1/r})$.

## 4. Uniform estimates when the packing number grows

**Lemma 4.** For $u\ge 4$ one can choose
$$
         |X_i|\le C e^u(V/u)^2,\qquad |H_i|+|D_i|\le C e^u V/u       \tag{8}
$$
so that all three sizes are at most $C2^{V/u}$. Only the horizontal list is needed for the first two. Alternatively one may restrict the last two lists to $O(V)$ entries each at the cost of a factor $V$ in the packing bound alone.

*Proof.* For label $i$ and bin $k$, sum $4\cdot2^{-t}$ over all $(t,j)$ triggering (5). Exclude $k$ if this exceeds $1/8$. Summing (6) gives (8) for the horizontal lists. For packing initially use
$$
       D_i=\{j:A_i^{(7)}(j+6)\ge\theta\},\qquad
       H_i=\{j:B_i^{(7)}(j+6)\ge\theta\}.
$$
The remaining list sizes follow from (4).

Fix a point and a family passing the lists. Take one common random shift of finitely many nested dyadic levels on the real line, uniform over the largest period. A cell $J$ has the mass of $J\times J$ in endpoint coordinates. At child length $2^j$, let the smaller distance of the two endpoints to their cell boundaries lie in $[2^{j-t-1},2^{j-t})$. Except on null events $t\ge1$ suffices, and each distance event has probability at most $4\cdot2^{-t}$. When both endpoints are in the same child, the conditional probabilities of entering the other side in each coordinate are bounded by $A_i^{(t)}(j),B_i^{(t)}(j+[x])$. The inner balls fit in the child and the outer balls cover the parent. Consequently the probability of any bad test on a label's path is at most $1/8$.

For each positive-length interval use a stopping cell length in $[16d_i,32d_i)$ and require both endpoints in the cell with margin at least $d_i$. Failure probability is at most $3/16$. For singletons use a common length smaller than all nonzero left endpoint differences. Make the root level large enough to have all endpoints in one cell except with probability $1/16$ or less. Thus a single shift retains at least half the members, with a common root and no bad tests on their paths. Use the tree of paths to their stopping cells. At any true branching both children have a witness, so (7) applies. Under separation the stopping cells are disjoint, since a larger cell containing two left endpoints would contradict separation or the length chosen for singletons. There are at most $2^{V/u}$ leaves.

For packing, record each member at its stopping cell, allowing this cell to have descendants. At most 32 members stop in the same cell, by disjointness. For one such member $i$ the inner radii from its two additional lists are $2^{[d_i]-4},2^{[h_i]-4}/x$, both at most $d_i/16$. The outer balls cover the cell. Conditional on both endpoints in the cell, each endpoint is outside its own inner ball with probability below $\theta$. Any descendant six or more levels down has length less than $d_i/2$, so it misses at least one of these balls. Its mass is at most $\theta$ times that of the stopping cell.

Nodes with $b$ strict branching ancestors lie in at most $2^b$ unbranched chains, including their possible final fork. Each begins with mass at most $\theta^b$. Starting with the first recorded node on a chain and skipping the next five levels after every selection, successive selected nodes lose a factor at least $e^u$. Hence there are at most $6(1+\lfloor V/u\rfloor-b)$ recorded nodes per chain. Summing gives at most
$$
                 192\sum_{b=0}^{\lfloor V/u\rfloor}
                        2^b(1+\lfloor V/u\rfloor-b)=O(2^{V/u})
$$
records, proving the first assertion.

**Shorter height lists.** Let $\mu,\nu$ count all slopes and all intercepts respectively. In $D_i$ put every $j$ for which the $\mu$-mass of the closed ball about $a_i$ of radius $2^{j+22}$ is at least twice its mass at radius $2^{j-15}$. Use $\nu,b_i$ for $H_i$. Splitting the scales modulo 37 bounds each list by $37\log_2 M$. At an allowed interval each endpoint measure, now in the common endpoint coordinates, puts more than half its mass at radius $2^{20}d_i$ into the ball of radius $2^{-14}d_i$ about that endpoint.

Enlarge the intervals to balls of radius $256d_i$ about $z_i$. At any fixed location $v$ only a bounded number covering it have lengths in each bin, since the original intervals are disjoint. Take one per bin and separate the bins modulo 26. In each class order them by decreasing length. For successive members $i,j$ we have $d_j\le2^{-25}d_i$. The ball about $v$ of radius $2^{18}d_i$ contains both small endpoint balls and lies inside both large balls. The next such ball misses at least one small endpoint ball of $i$, since one endpoint of $i$ is at distance at least $d_i$ from $z_j$. Thus the product of the two endpoint counts falls by at least a factor two, from at most $M^2$ to at least one. The enlarged balls therefore have depth $O(V)$. Greedy coloring by left endpoint splits them into $O(V)$ disjoint families, each satisfying separation for the original intervals. This proves the alternative. $\square$

Taking $u=\sqrt{aV}-\tfrac12\log V$ in (8) gives the upper half of (2) for large $M$, since $aV/u=\sqrt{aV}+\tfrac12\log V+O(1)$.

## 5. Binary switches and additional internal intervals

At position $j$ choose a digit $B^j2^v x$ or $B^j2^w$ with $0\le v,w<U$. Read positions $h-1$ down to 0. Use all sums of $h$ digits, with integral $B=2^{10(U+K+1)}$ for the values of $U,K$ below. At $x=2^k$ the two choices with $w=v+k$ agree. Independent switches give $2^h$ lines with distinct slopes through a common point.

**Fixed limits.** Give each list an integer budget $L'\ge1$. For fixed $h$ put $K=2^{2h+7}(L'+1)$ and $U=2K$. Include also one line for each proper prefix, adding $(B^j/8)(x+1)$ to its sum where $j$ is the next position. Scaling ordinates by eight gives distinct integer coefficients by base $B$ expansion. This common scaling only shifts the height and length bins. The total number of lines is at most $C_h(L')^h$.

Choose $k$ uniformly in $1,\ldots,K$ and independently $v_j$ uniformly in $0,\ldots,K-1$ at each position. Use the full binary tree of switches with the two indices $v_j,v_j+k$. Its leaves concur at $x=2^k$, $y_0=\sum_j B^j2^{v_j+k}$. Raise the ordinate by $0<\delta<1/16$. For an internal node with prefix slope $a_0$ and next position $j$, put
$$
              T=B^j2^{v_j},\qquad
              W=\sum_{\ell<j}B^\ell2^{v_\ell}+\delta/x<B^j/16 .
$$
Its interval is $[a_0+B^j/8,a_0+T+W-B^j/(8x)]$. The constant and variable subtrees lie in $[a_0,a_0+W]$ and $[a_0+T,a_0+T+W]$ respectively, by nonnegativity of all further contributions. Thus all $2^{h+1}-1$ intervals are disjoint.

Conditional on $k$, a fixed left-right pattern of depth $d$ gives any particular word with probability at most $K^{-d}$, with at most $(2K)^d$ possible words over all $k$. Its horizontal failure probability is at most $2^d L'/K$. At an internal node conditional on $k$ and the prefix, $v_j$ remains uniform. The length and height bins are within one of $\log_2(B^j)+v_j$ and $\log_2(B^j)+v_j+k$, since the length is between $T/2$ and $2T$. Failure costs at most $6L'/K$ uniformly over the perturbation. The sum over nodes is below one. Fix a successful tree, then take $\delta$ small enough to avoid every finite additional leaf list and to separate all leaf slopes. For concurrence take $\delta=0$ and use the leaves only. Taking $h=r$ and padding to $M$ lines gives the lower half of (1).

**Growing limits.** Use only leaves. We show that $M\ge(C L'\sqrt h)^h$ suffices for at least $2^{h-1}$ surviving distinct slopes through a common point. Put $K=4L'$, $U=\lceil16K\sqrt h\rceil$. On $0,\ldots,U-1$ take the probability $p=f^2$ with
$$
          f(v)=\sqrt{2/(U+1)}\sin(\pi(v+1)/(U+1))
$$
extended by zero. Its squared Euclidean distance to its unit translate is $2-2\cos(\pi/(U+1))$ by the sine addition formula. Translation by $k$ costs at most $\pi k/(U+1)$ in Euclidean norm.

Choose $k$ uniformly in $1,\ldots,K$, a uniform type string $\sigma$ with 1 denoting a variable digit, and independent input exponents $v_j$ of law $p$. Horizontal failure probability is at most $1/4$. The output exponents at $x=2^k$ are $z_j=v_j+k\sigma_j$. In a second experiment instead choose the $z_j$ independently with law $p$ and set $v_j=z_j-k\sigma_j$, counting out-of-range inputs as failures. Conditional on $k,\sigma$, the inner product of the square roots of the two joint output laws is the product of their one-coordinate inner products. By $1-\prod_j b_j\le\sum_j(1-b_j)$ for $0\le b_j\le1$, the Euclidean distance of their square roots is at most $\sqrt h\,\pi K/(U+1)<1/4$. Total variation is no larger by Cauchy–Schwarz. The second experiment therefore succeeds with probability at least half. Conditional on $k,z$ the type string is still uniform in this experiment, so some fixed $k,z$ give the required pencil. A small upward motion handles the other rules.

Take $L'=2^{h-2}$ and
$$
              h=\left\lfloor\sqrt{V/a}-\frac{\log V}{8a}-C_0\right\rfloor .
$$
For sufficiently large fixed $C_0$ and large $M$, $h\log(C 2^h\sqrt h)\le\log M$. Indeed the correction of order $\sqrt V\log V$ in $a h^2$ cancels that in $h\log h/2$. The surviving pencil proves the lower half of (2). This completes Theorem 1.

## 6. From a sample of rows to a simultaneous choice of keys

Each of a finite family of rows specifies $k$ distinct labels among $N$, with a nonempty closed bounded interval at each specified label. A key is a number assigned to one label, hitting intervals there that contain it.

**Lemma 5.** Suppose that in every sample of $M$ rows with repetition the sum over labels of the maximum disjoint family sizes at the labels is at most $W$. There is a system of at most $4W$ keys in total such that every row misses at most $2(2W+N)/M$ intervals.

*Proof.* Put an arbitrary probability on the rows. At each label, scan intervals by increasing right endpoint, skipping any already hit at that label. Accumulate weights given by their row probabilities. Close a block as soon as the weight reaches $1/M$, select the current right endpoint and begin a new block. Earlier missed intervals of a closed block are left behind. Their weight is less than $1/M$ because the closing interval was hit. The final unfinished block has weight less than $1/M$ as well.

Every later block lies strictly to the right of the closing key of any earlier block, so choosing one interval from each of any number of different closed blocks gives a disjoint family there. In $M$ independent draws each closed block is seen with probability at least $1-e^{-1}$. The hypothesis bounds the total number of closed blocks by $2W$. We have obtained a system of at most $2W$ keys with average row loss at most $(2W+N)/M$.

Use finite minimax for rows against such systems of keys chosen among the interval right endpoints at each label, with the number of missed intervals as payoff. There is a random system with expected loss at most $(2W+N)/M$ on every row. Give each key its inclusion probability. At each label take the quantiles at all positive multiples of $1/2$ up to the total mass there. This costs at most $4W$ keys. Every closed interval of mass at least $1/2$ is hit. Every interval still missed had probability greater than $1/2$ of being missed by the random system, proving the assertion. $\square$

## 7. Turning real keys into geometric points

At each positive-abscissa label $(x_v,y_v)$ give a finite set of real keys, $T$ records in total. Fix $1\le D\le T$. Suppose a convex set contains segments from $D$ distinct labels vertically down to one affine function $ax+b$. Each has height $h_v=y_v-ax_v-b\ge0$ and a key $q_v$. Consider either of the following conditions throughout these labels.

1. $a\le q_v\le(y_v-b)/x_v$, allowing zero heights.
2. $H\le h_v<2H$ and $|q_v-a|\le128h_v/x_v$ for some common $H>0$.

**Lemma 6.** All such sets are hit by $O((T/D)\log^4(2T/D))$ points of positive abscissa, without prior choices of $a,b,H$.

*Proof.* Build a median search tree on any real field of the records, ending equal keys at the node and stopping without a key at sizes at most $D/8$. Paths have length at most $l=\lceil\log_2(8T/D)\rceil+2$. For any real target, apart from at most $D/8$ records, there is a search key lying between it and the record value, endpoints allowed, on both search paths. Take the first split or the first key equal to either value. Only the terminal small bucket of the target can be exceptional.

In the first case register each record at all pairs of path keys for $q_v$ and $y_v-q_vx_v$. Deduplicate each label within each pair. Among $D$ witness records at most $D/4$ are exceptional for the targets $a,b$. For all others intermediate keys $q',r'$ give $ax_v+b\le q'x_v+r'\le y_v$ since $x_v>0$. Some pair on the target paths works for at least $\lceil D/(2l^2)\rceil$ labels. For every pair take every such rank in sorted abscissa on its line. The segment between the extreme selected points on that line is contained in the convex set. The total number of registrations is at most $Tl^2$.

In the second case register only the slope paths. Some intermediate key $q'$ works on at least $D/(2l)$ labels. The values $y_v-q'x_v$ are within $258H$ of $b$. Subdividing this range gives at least $D'=\lceil D/(1032l)\rceil$ labels of span at most $H$ in the sheared coordinate and with downward segments of length $H$.

For each deduplicated key list of size $T'\ge D'$ split by rank in the sheared coordinate until leaf sizes are at most $D'/2$. Take all labels if $D'\le3$. On the path to the first designated label the right siblings account for at least $D'/2$ designated labels. Some right sibling therefore contains at least $\lceil D'/(2l')\rceil$ of them, where $l'$ is the tree height. Their downward segments reach the cut at the left child's maximum. At each such cut take this rank spacing in sorted abscissa of the right sibling. This costs $O((T'/D')\log^2(2T'/D'))$. Summing over at most $Tl$ registrations proves the bound. $\square$

## 8. A dispersed planar subset

Fix $N$ positive-abscissa labels, $1\le K\le N$, $Y=\max(2,N/K)$ and $L=\log(2Y)$. In this section take $4\le u\le\log Y$, with $\rho=a/u$.

**Lemma 7.** For an absolute constant $A$, at most
$$
                      C(YL)^{1/(1-\rho)}L^4                         \tag{9}
$$
points hit every convex set containing $K$ labels with at most
$$
                          K/(A e^u L^3/u^2)                         \tag{10}
$$
in any one dyadic abscissa bin.

*Proof.* First work with an arbitrary finite collection of rows, each a selection of $K$ such labels together with downward segments to a common affine function depending on the row. We hit the hull of each row's segments.

Set $M=\lceil(B Y L)^{1/(1-\rho)}\rceil$, $V=\log(2M)$ and $s=\lceil K/(B_1 V)\rceil$. We have $V\le C(1+\log B)L$. Choose $B_1$ so the two shorter height lists of Lemma 4 together have size at most $B_1V/128$. Then take $B$ sufficiently large and finally $A$ sufficiently large.

If a positive height bin has at least $s$ entries retain $s$ of them. Otherwise if a positive normalized height bin has at least $s$ entries, do the same after $(x,y)\mapsto(1/x,y/x)$. This projectivity on the positive half-plane preserves segments in both directions, swaps slopes and intercepts and makes heights equal to normalized heights. Each new horizontal bin meets at most two original ones. In these two groups assign to a label the interval of radius $128h_v/x_v$ centered at the row slope, using the current coordinates. In the remaining group keep all $K$ entries with the intervals $I_i$ of Section 1 at the corresponding labels. In each group let $k$ be the retained row size.

Take any sample of $M$ rows with repetition in a group. Apply Lemma 4 with the shorter height lists to the sampled functions. At most
$$
                  C e^u(V/u)^2\cdot 2K/(A e^u L^3/u^2)\le k/128
$$
entries per row are in its horizontal list, by $k\ge K/(B_1 V)$. Temporarily remove these entries. In the group of full rows remove also the positive entries in either additional list. Each such bin had strictly fewer than $K/(B_1 V)$ entries, so this costs at most another $k/128$ per row.

For either of the first two groups disjoint intervals imply separation, bounding packing at each label by $C M^\rho$. For the full rows count positive disjoint intervals and distinct singletons separately to obtain $C M^\rho V$. Restoring all removed entries, the respective bounds on total packing are
$$
 \begin{aligned}
                Ms/64+C N M^\rho     &\le Ms/32,\\
                MK/64+C N M^\rho V   &\le MK/32.
 \end{aligned}
$$
Indeed $M^{1-\rho}\ge B Y L$, $N/s\le B_1YV$ and $B/(1+\log B)$ can be arbitrarily large. Also $M\ge16N/k$. The distinction between row sizes here saves one factor of $L$ in the choice of sample size.

Lemma 5 now gives at most $Mk/8$ records hitting at least three quarters of every row. Apply Lemma 6 with $D=\lceil k/2\rceil$, invert the second group and sum to get (9). The temporary lists were computed only within each sample.

Finally, for every qualifying $K$-subset use the line through a leftmost and a rightmost point, whose abscissae differ by (10). At least $\lceil K/2\rceil$ points are on one closed side. Their vertical segments to the line are contained in the hull. Use both reflections and the halved threshold, increasing $A$ initially by a constant factor. The new ratio lies between $Y$ and $2Y$ in the stated parameter range. There are only finitely many subsets. $\square$

One may also use (9) and (10) for $u>\log Y$: whenever $L$ is replaced by a larger common logarithmic bound $L_*$ with $4\le u\le L_*$, one can keep the local parameter $Y$ in (9), replacing both occurrences of $L$ there and the one in (10) by $L_*$. To see this put $M=\lceil(BY L_*)^{1/(1-\rho)}\rceil$. Still $V\le C(1+\log B)L_*$. The lists of Lemma 4 have the same bounds even when $u>V$, since the estimates (4) still hold and the permitted depth is then zero. This proves the same estimates, taking $L_*$ at least $\log(4Y)$ to absorb halving.

## 9. Paying for successive levels

For Theorem 2 put $R_0=R$ and $k_j=\lceil n/R_j\rceil$, where $n$ counts the input labels. At level $j<d$, with $l=d-j$ levels left, use
$$
          u_l=4+a\sqrt L/c_l,\qquad
          R_{j+1}=R_j C_0 e^{u_l} L^3/u_l^2 .
$$
We have $c_l^2-c_{l-1}^2=2a-a^2/c_l^2\in[a,2a]$ and $c_l\asymp\sqrt l$. Telescoping therefore gives
$$
            \log(R_j/R)=(c_d-c_{d-j})\sqrt L+O(j\log L)=o(L).
$$
Use $L_*=2L$ in the extended form of Lemma 7. Ignore nodes with fewer than $k_j$ labels, and in each leaf take every $k_j$-th rank on its line. On each nonzero side at an internal node use the positive distance coordinate and an independent affine second coordinate. Apply Lemma 7 at threshold $\lceil k_j/3\rceil$ if there are enough labels. All local ratios are at most $3R_j$. A missed convex set containing at least $k_j$ labels either has this side threshold on the zero child or has it on a nonzero side. In the latter case some bin exceeds the allowance (10). For sufficiently large $C_0$ some child thus contains at least $k_{j+1}$ labels.

The local ratios sum to at most $6R_j$ by disjointness at each level. Since $a/(u_l-a)\le c_l/\sqrt L$, (9) and the leaf charges give a level cost at most
$$
                C R_j(2L)^6 \exp(c_l\log(3R_j)/\sqrt L).
$$
Its logarithm minus $\log R$ is at most $c_d\sqrt L+O(d\log L)$, including the cross term $O(c_l c_d)$. The final leaves cost at most $R_d$. Summing proves (3). For fixed depth, balancing $a/v$ with $v+c_{l-1}$ gives the stated constants in this budget calculation.

For one level instead take $u=\sqrt{aL}+\tfrac32\log L$ for large $L$. The price of the children is at most
$$
                    C R e^u L^3/u^2=O(R e^{\sqrt{aL}}L^{7/2}).
$$
In (9) use the common bound $2L$ and sum over the two sides. The extra exponent is at most
$$
        \frac{a\log(6RL)}{u-a}
                  =\sqrt{aL}-\tfrac32\log L+O(1).
$$
The polynomial factor in $L$ outside this exponential is $O(L^5)$, giving the same cost. Bounded values of $R$ are absorbed by taking a fixed sufficiently large parameter in the one-level bound. This proves Theorem 2. $\square$

A matching leading term for the local line problem does not imply a matching weak-net lower bound. Arbitrarily many concurrent lines can still share a single geometric hitting point.
