# 1367　六维及以上凸集弱网的多对数余项，完整证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [Full proof](#english)

<a id="main"></a>

## 结论、量词与限制

任意固定 $d\ge6$，任意非空有限 $\mathbb R^d$ 点表以及 $R\ge2$，都有至多
$$
                     C_d R^{d-1}\log^{C_d}(2R)
$$
个点，能击中每个含至少 $1/R$ 比例输入的凸集。允许重复标号及有限支撑的非负权重。关键是每次对至多 $\lceil d/2\rceil+1$ 个标号求一个预定凸组合。存在正比例标号组，使组间所有元组的组合落在同一小凸包中。这个凸包只用来保证覆盖，构造网时不知道它。

本文降低了[此前上界](1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#main)中的次幂因子。与手册的紧阶要求仍有距离。分项推导见[投影](1363_aligning_a_preselected_projection_with_a_positive_order_in_full_dimension.md#main)、[分块](1364_covering_consecutive_coordinates_by_singletons_and_pairs_with_a_prescribed_positive_sum.md#main)、[缺失坐标](1365_bracketing_the_missing_coordinate_by_two_references_saves_marks_in_every_projected_chart.md#main)和[递归](1366_a_polylogarithmic_loss_at_exponent_d_minus_one_for_unrestricted_weak_nets_in_dimension_at_least_six.md#main)。[整数核验](../experiments/handbook_20261223/projected_cones.py)只检验特定有序配置的参考锥与插值。

<a id="english"></a>

# Weak epsilon-nets in higher dimensions with a polylogarithmic loss at exponent d minus one

**Abstract.** A weak net for a finite list of points must meet every convex set containing a given fraction of the list. In fixed dimension $d\ge6$ we obtain size $O_d(R^{d-1}\log^{O_d(1)}(2R))$ for the fraction $1/R$. Our main lemma prescribes a positive combination of at most $\lceil d/2\rceil+1$ input labels using coordinates available in a projection. On a product of large groups, all the combinations lie in the convex hull of the same $d+2$ or fewer labels. To deal with the coordinate lost under projection, we prove containment at two unknown values of a parameter and interpolate at a known one.

## 1. Statement and proof strategy

**Theorem.** Fix $d\ge6$. For any nonempty finite list $P$ of points in $\mathbb R^d$ and real $R\ge2$, there exists a set $N\subset\mathbb R^d$ with
$$
        |N|\le C_d R^{d-1}(\log(2R))^{p_d}
$$
meeting every convex set containing at least $|P|/R$ labels of $P$. The conclusion also holds for finite probability distributions.

The question of the tight order is [Problem 2 in Section 47.6 of the Handbook chapter by Mustafa and Varadarajan](https://arxiv.org/pdf/1702.03676#page=21). For context see [Rubin's upper bounds](https://arxiv.org/abs/2104.12654) and [Bhore, Browne and Zheng's lower bounds](https://arxiv.org/abs/2610.40982). The present result leaves the tight order open. It improves the factor multiplying $R^{d-1}$ in our [earlier argument](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1265_full_proof_of_a_dimension_minus_one_upper_exponent_for_weak_epsilon_nets.md#english), which was exponential in $O_d(\sqrt{\log(2R)})$.

Write
$$
   D=d+1,\qquad m=d,\qquad t=d-1,\qquad b=\lceil d/2\rceil+1 .
$$
Sections 2–6 give a geometric construction also valid with smaller $m\ge3$ and $D=m+1$. It is the strict inequality $b<t$ in the cost estimate that requires $d\ge6$. We write $\widehat p=(1,p)$, project away the last affine coordinate, and write $v(p)$ for the resulting homogeneous column in $\mathbb R^m$. We initially assume linear general position of the full columns and separately of the projected columns. Each point of $P$ has its own label.

Set $n=|P|$, $k=\lceil n/R\rceil$. It suffices to hit the convex hulls of all lists $S$ of $k$ labels. We partition the projection into at most $s$ parts. Inside each part we take a recursive net on the original labels. For all $S$ missed by those nets we make a list of at most $O_d(s^A)$ maps, chosen before seeing $S$. Each map takes a tuple of at most $b$ labels and returns a point. For some one map on $j$ labels, at least $(ck)^j$ images lie in a single small hull inside $\operatorname{conv}S$. Strong nets for simplices on the image lists then suffice. Since $j<t$, we can take $s$ to be a small positive power of $R$ and keep the local cost below $R^t$. This is what permits a polylogarithmic loss in the recursion.

## 2. Ordered groups in two coordinate systems

Fix $H=(100D)^4$. Say that a sequence of nonempty groups of columns is separated in positive coordinates $z_0,\ldots,z_{a-1}$ if all the coordinates are positive and, for every $1\le i<a$, all values of $z_i/z_{i-1}$ in a group exceed all values in the preceding group by a factor greater than $H$. We impose no bound on the variation within a group.

**Lemma 1.** For any fixed length $M$ and all sufficiently large $k$, there exist $M$ ordered disjoint groups in $S$, each of size at least $c_0 k$, and invertible linear changes of full and projected coordinates $f=U\widehat p$ and $u=Tv(p)$, such that the same groups are separated in both systems. Here $c_0>0$ depends only on $D,H,M$.

**Vector extraction.** We include the special case of [Pór's Theorem 1.3](https://arxiv.org/pdf/1805.07197#page=2) that we need. For $a\ge2$, every sufficiently long sequence in linear general position in $\mathbb R^a$ has a subsequence of any prescribed constant length separated in some invertible linear coordinates, with one vector per group.

Color increasing $a$-tuples by determinant sign. For an increasing $(a+2)$-tuple and $1\le j<a$, set aside the first $j-1$ and last $a-1-j$ columns as lists $L,U$. Call the remaining four $p,q,r,z$ in order. Write $[p,q]=\det(L,p,q,U)$. Use all the truth values
$$
                        [p,r][q,z]>H[p,q][r,z]
$$
as a second coloring. Two applications of finite Ramsey give an arbitrarily long prescribed subsequence homogeneous for both colorings. Orient increasing determinants positively.

Fix $j$ and choose the outside lists from the two ends, leaving at least $2\lceil H\rceil+10$ terms. In the plane modulo the outside lists every increasing pair has positive determinant. These vectors lie in a common open half-plane, as seen by putting the first at angle zero and the rest strictly between zero and $\pi$. Normalize them by positive scaling to $(1,x)$ with $x$ increasing. The quotient of the two products of determinants is
$$
   \left(1+\frac{x_r-x_q}{x_q-x_p}\right)
   \left(1+\frac{x_r-x_q}{x_z-x_r}\right).
$$
Take a smallest adjacent gap for one end pair and an adjacent gap at the far end of the longer side for the other. The middle spans at least $\lceil H\rceil$ gaps. This makes the quotient greater than $H$. Homogeneity gives the inequality throughout for each $j$.

Choose $a-1$ left and $a-1$ right anchors $l_i,h_i$ in increasing order on each side. Leave the desired length between them. The forms
$$
            z_i(x)=\det(l_1,\ldots,l_i,x,h_{i+1},\ldots,h_{a-1})
                \qquad (0\le i<a)
$$
are positive on the middle sequence. Evaluation on $l_1,\ldots,l_{a-1}$ and a middle vector gives independence by triangularity. For middle $x<y$, use the four columns $l_j,x,y,h_j$ with earlier left and later right anchors set aside. This gives $z_j(y)z_{j-1}(x)>H z_j(x)z_{j-1}(y)$.

**From a sample to large groups.** Apply vector extraction first in projection and then in full space on the resulting subsequence. All regions given by positivity and interval constraints on adjacent ratios in both systems are intersections of a bounded number of affine halfspaces. Thus on any $a$ labels they give at most $C(a+1)^g$ traces, with $g$ a fixed integer. Choose a constant sample length $N$ sufficient to retain $M(g+1)$ terms after both extractions.

There is a sample of $N$ distinct labels of $S$ such that every such region containing at least $g+1$ sampled labels has mass at least $1/(2h)$, for some fixed large $h$. Indeed take independent samples of $N$ and $h$ labels with replacement. If the first fails, fix a violating region. The second then avoids it with probability at least $1/2$. But randomly designating the first $N$ positions among the pooled samples gives probability at most
$$
                     C(N+h+1)^g (N/(N+h))^{g+1}
$$
that any trace of size at least $g+1$ lies entirely among those positions. Take $h$ making this below $1/8$. Then take $k$ large enough that the probability of a collision in the first sample is less than $1/4$.

On the extracted sequence take consecutive groups of $g+1$ terms. For each group take the closed interval between the extreme values of each ratio in each system. Include every label in $S$ satisfying all these constraints and positivity. The resulting groups have the desired mass and stay separated, proving Lemma 1. $\square$

## 3. Choosing a projected chart ahead of the query

Apply [Matoušek's simplicial partition theorem, as stated in Rubin's Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11), to the projection with $1\le s\le n$. There are at most $s$ parts of at most $4n/s$ labels each, in the relative interiors of their simplices. Each affine hyperplane strictly crosses at most $C_{\rm sp}s^{1-1/t}$ of them. Choose one representative per nonempty part.

A projected chart specifies $T$ and positive bounded closed intervals for all adjacent ratios in all $M$ groups, with the prescribed separation of intervals. The signs of $J=O_{d,M}(1)$ affine functions on projected labels test positivity and both bounds of every ratio, by clearing positive denominators. For each realizable record of these signs on the representatives, retain one admissible chart giving that record. This list depends only on $P$ and the partition. It has length $O_d(s^A)$ for a fixed $A$, since a single affine sign test, including zeros, has polynomially many records and $M$ will be fixed in terms of $d$.

Suppose every part contains fewer than $\lambda k/s^{1-1/t}$ labels of $S$. Choose the chart of Lemma 1 and replace it by the retained one with the same record. For either chart, a sign differing from its representative forces strict crossing, since both labels are in the relative interior. For both charts together at most $2JC_{\rm sp}\lambda k$ labels of $S$ need be dropped. Choose $\lambda>0$ with $2JC_{\rm sp}\lambda<c_0/2$. At least $ck$ labels remain in each group for $c=c_0/2$. The full system $f$ has not changed. Henceforth $u$ refers to this retained projected chart. In particular its interval bounds are known in advance.

**Lemma 2.** On a consecutive subsequence of groups of any required constant length, given sufficiently many initial groups, there are indices $0\le n_0<\cdots<n_{m-1}<D$ and constants $c_j>0$ such that
$$
               u_j(v)=c_j f_{n_j}(v)(1+\delta_j(v)),
                      \qquad |\delta_j(v)|\le 1/100.                \tag{1}
$$
Here and below all forms act on the same underlying full column $v$.

To see this, expand each $u_j$ in the full rows. For two nonzero terms, in order of increasing row index, the ratio of the later absolute contribution to the earlier grows between groups by a factor greater than $H$. Discard any group whose range of ratios, including the interval between the extremes, meets $[1/(100D),100D]$. At most one group is discarded per pair. Cut between groups wherever this ratio changes sides of that interval. There are only a bounded number of cuts and deletions. Take a long consecutive piece. On it the largest absolute contribution in each expansion is fixed and positive since all other contributions together have size less than one hundredth of its magnitude. This proves the approximation. An adjacent nonincreasing pair of dominant indices would contradict the separation in $u$, proving the order. $\square$

Write $F_j=f_{n_j}$ for the visible rows. The single remaining row of $f$ will be denoted by $g$. Neither the full rows nor the constants $c_j$ are available to the construction.

## 4. Positive sums from consecutive blocks

Tile the $m$ visible indices in order by singletons and pairs of consecutive indices. Assign one marked group to each block $B$, and one reference group to each visible index $j$, all distinct. All groups of one block precede all groups of the next. A marked column $a_B$ varies over the entire marked group. Fix one column $b_j$ from each reference group. In a pair $\{j,j+1\}$ require $b_j<a_B<b_{j+1}$ in group order. In a singleton either order is allowed.

For each $1\le j<m$ choose a threshold $s_j$. Inside a pair use $u_j(a_B)/u_{j-1}(a_B)$. At a block cut use the geometric mean of the upper interval bound on the last group of the preceding block and the lower bound on the first group of the next, for this ratio. In the proof we may also use the actual ratio of a column $C$ from a group strictly between those blocks. In either case the threshold separates the two blocks by factors at least $\sqrt H$ on both sides. Put
$$
     w_0=1,\qquad w_j=s_jw_{j-1},\qquad
     \mu_B=\frac{w_{\min B}}{u_{\min B}(a_B)},\qquad
     X=\sum_B\mu_B a_B .                                             \tag{2}
$$
All marked columns here are homogeneous. Dividing by the first homogeneous coordinate gives the affine output. When the block cuts use preselected values, the formula uses only the chart, group indices, and marked labels.

For the proof set $T_j=w_j/c_j$. Then
$$
 \begin{aligned}
       .98T_j\le \mu_B F_j(a_B)\le1.02T_j &\qquad(j\in B),\\
       .98T_j\le F_j(X)\le1.03T_j &\qquad(0\le j<m),\\
       \frac{F_l(b_j)/T_l}{F_j(b_j)/T_j}&\le 2/\sqrt H
                                                      \qquad(l\ne j).
 \end{aligned} \tag{3}
$$
Indeed the adjacent ratios of the rows $u_j/w_j$ are the old ratios divided by $s_j$. On a marked column the rows in its block are equal maxima. Each step away loses at least a factor $\sqrt H$. At a visible reference $b_j$ the unique maximum occurs at its index $j$, with the same decay. Now apply (1), using at most $m/\sqrt H$ for the total contribution from other blocks after dividing each row by its target. If we use the actual ratio of an intermediate column $C$ at a cut, that column has equal maxima in the two incident visible rows before the errors in (1). A column before or after all blocks has its visible maximum in the first or last row respectively.

**Cone criterion.** Suppose each full row $f_i$ has an assigned reference $b(i)$ satisfying
$$
         \frac{f_l(b(i))/f_l(X)}{f_i(b(i))/f_i(X)}
                    \le \frac{1}{4D} \qquad(l\ne i).                 \tag{4}
$$
Then $X$ is in the positive cone of these references. Divide row $i$ by $f_i(X)$ and normalize each reference column to make its diagonal entry one. The matrix is $I+E$ with maximum absolute row sum of $E$ below $1/4$. Its inverse maps the vector of ones within distance $1/3$ of that vector in maximum norm. This gives positive coefficients. All scalings were positive and the full change of coordinates is invertible.

By (3) all comparisons between visible rows in (4) hold. It remains to treat $g$. We may check (4) at two different settings of one cut, with different reference columns for $g$. For fixed marks the vector in (2) is affine in the cut threshold, since precisely the suffix coefficients are proportional to it. At every intermediate threshold the vector belongs to the cone of the union of the two reference sets. The interpolation takes place before affine normalization.

## 5. Obtaining a peak in the missing row

**Lemma 3.** There is a finite menu of formulas (2), for each retained chart, using at most $\lceil m/2\rceil+1$ marks. For some one formula and associated marked groups, the outputs for all independent choices of their labels belong to the convex hull of the same at most $D+1$ labels of $S$ outside the marked groups. The menu depends only on the chart and the dimension.

**An outside row.** If $g$ comes first, make the first visible index a singleton. Use in order a reference $b_*$ for $g$, the first mark $A$, and $b_0$. Pair the remaining indices as far as possible. All visible references $b$ follow $A$. Since $g/F_0$ drops by more than a factor $H$ between groups,
$$
     \frac{g(b)}{F_0(b)}<\frac{g(A)}{H F_0(A)},\qquad
     \frac{.98}{1.03}\frac{g(A)}{F_0(A)}
           \le\frac{g(X)}{F_0(X)}
           \le\frac{g(b_*)}{H F_0(b_*)}.
$$
The lower bound uses (3), and the upper one uses all marks following $b_*$. At $b_*$ the first normalized visible row controls the others within a factor of two. Thus (4) holds. For a last missing row reverse the order of rows and groups. The reversed thresholds are the reciprocals in reverse order and the new sum differs by a common positive factor.

**An inside row.** Let $L,J=L+1$ be the visible indices immediately before and after $g$. Define
$$
                         P_*(v)=g(v)/F_L(v),\qquad Q_*(v)=F_J(v)/g(v).
$$
Both ratios increase by more than a factor $H$ between groups. Place a block cut between $L$ and $J$. Let $A_L,A_J$ denote the marks in the two incident blocks. For now take the threshold at the actual visible ratio of an intermediate column $C$. By (1),
$$
          \tfrac12 P_*(C)Q_*(C)\le T_J/T_L\le 2 P_*(C)Q_*(C).        \tag{5}
$$
Splitting (2) on the two sides, monotonicity and (3) give
$$
 \begin{aligned}
   .98\max\{T_L P_*(A_L), T_J/Q_*(A_J)\}
        &\le g(X)\\
        &\le1.03\{T_L P_*(A_L)+T_J/Q_*(A_J)\}.
 \end{aligned} \tag{6}
$$
For instance every mark on the left is at or before $A_L$ in group order. The total of its side in row $F_L$ is at most $1.03T_L$, and the single contribution at $A_L$ is at least $.98T_L$. The other side uses the reciprocal of $Q_*$.

In particular $g(X)\le4 T_L P_*(C)/H$ by (5) and separation. At $C$ every visible normalized coordinate is at most $3F_L(C)/T_L$ by the equal maxima at the cut and (1), (3). The visible entries relative to the normalized $g$ entry are at most $12/H$. So $C$ works as the missing reference. For a visible reference $b$ before $A_L$, (6) gives
$$
             \frac{g(b)}{g(X)}\le\frac{2}{H}\frac{F_L(b)}{F_L(X)} .
$$
Likewise after $A_J$ one can use $F_J$. It would suffice to make both neighboring rows singletons with outward references. The next step saves one singleton when it matters.

## 6. Two choices of threshold with the same layout

Reserve disjoint ordered groups around the cut as follows,
$$
       L^-,\ p,\ L^+,\ C^{(1)}, C^{(2)}, C^{(3)},\ J^-,\ q,\ J^+ .
$$
Each sign slot on either side reserves three groups, enough for a whole incident block. Other blocks are outside this window in order. Take one fixed column from each of the groups $p,q,C^{(1)},C^{(2)},C^{(3)}$, using the group name for that column. At least two of the central columns satisfy the same one of the two comparisons
$$
       P_*(C)Q_*(C)\le P_*(p)Q_*(q)
       \qquad\text{or}\qquad
       P_*(C)Q_*(C)>P_*(p)Q_*(q).
$$
Call them $C_0<C_1$. These choices use the unknown full coordinates only in the proof.

* In the first case take $L^+,J^+$. Make $L$ a singleton with its reference before its mark. All references on the left are covered by Section 5. For any right reference $b$, the mark $A_L$ follows $p$ and $b$ follows $q$. For either central column, (5) gives
$$
             T_J/T_L\le 2P_*(p)Q_*(q)\le 2P_*(A_L)Q_*(b)/H^2 .
$$
Using the first term in the lower bound of (6), this gives
$g(b)/g(X)\le(3/H^2) F_J(b)/F_J(X)$.
* In the second case take $L^-,J^-$. Make $J$ a singleton with its reference after its mark. All right references are covered. Every left reference $b$ precedes $p$ and $A_J$ precedes $q$. Thus
$$
             T_J/T_L\ge P_*(p)Q_*(q)/2\ge H^2 P_*(b)Q_*(A_J)/2 .
$$
The second term in the lower bound of (6) gives
$g(b)/g(X)\le(3/H^2) F_L(b)/F_L(X)$.

The visible row on the right of each comparison is at most the normalized peak at that reference. Thus (4) holds in the same layout at both actual ratios. Choose the geometric mean of the upper interval bound of $C_0$ and the lower bound of $C_1$ for the ratio $u_J/u_L$. This value is available from the chart and lies between the two actual ratios. The interpolation of Section 4 puts all sums in the cone of the $m$ visible references and $C_0,C_1$. Affine normalization gives the required common hull.

If $i$ is the designated singleton, pairing separately on both sides costs
$$
     1+\lceil i/2\rceil+\lceil(m-1-i)/2\rceil\le\lceil m/2\rceil+1 .
$$
This pairing respects the cut since $i$ is incident to it. All layouts require only a bounded number of groups, for example $4m+30$ after Lemma 2. Take $M$ in Lemma 1 large enough to provide them. The menu enumerates group indices, tilings and choices of interval bounds for the cuts. Neither the comparison columns nor the reference labels are arguments of the formula. This proves Lemma 3. $\square$

## 7. Net sizes and arbitrary inputs

Use the [classical weak-net theorem at bounded ratios and the VC theorem for strong nets](https://arxiv.org/pdf/1702.03676). For large $R$, take all labels if $n\le R^t$. Otherwise $k>R^{t-1}$ is sufficiently large for the fixed choices in Section 2. In the partition of Section 3 take a recursive net on the original labels of each nonempty part at real threshold $\lambda k/s^{1-1/t}$. A threshold above the part size costs nothing. If $\operatorname{conv}S$ is missed, the count condition of Section 3 holds.

For every retained chart and every formula of arity $j\le b$, apply (2) to every ordered tuple of $j$ input labels with positive projected coordinates. Keep multiplicities in this image list of length at most $n^j$. By Lemma 3 for a missed $S$ some one list has at least $(ck)^j$ images in a common hull of at most $D+1$ labels of $S$. By Carathéodory this hull is covered by at most $C'_d$ simplices including possibly degenerate ones, all contained in $\operatorname{conv}S$. Take a strong net for simplices on each list at real threshold $(ck)^j/C'_d$. Simplices including lower dimensional ones have bounded VC dimension in fixed dimension, since each is described by a bounded number of affine equalities and inequalities. Skip lists shorter than the threshold. The union of these nets hits every remaining hull and costs
$$
                           O_d(s^A R^b\log(2R)).
$$

Take $s=\lceil R^\gamma\rceil$ for fixed $0<\gamma<1$ with $b+A\gamma<t$. This makes the local cost $o(R^t)$. The ratio needed in each child is at most
$$
             Q=\frac{4R}{\lambda s^{1/t}}=C_0 R/s^{1/t}.
$$
For sufficiently large $R$, $2<Q<R$ and $\log(2Q)/\log(2R)\le1-\gamma/(2t)$. In the target bound $C_d R^t\log^{p_d}(2R)$, the recursive share from all children is at most
$$
           \frac{sQ^t}{R^t}
                   \left(\frac{\log(2Q)}{\log(2R)}\right)^{p_d}
              \le C_0^t (1-\gamma/(2t))^{p_d}.
$$
Choose $p_d$ making this below $1/2$. Induct on the number of labels, since $s>4$ in this range. Increase $C_d$ for bounded $R$. The local cost fits in the other half of the budget.

Finally, there are only finitely many subfamilies of the $k$-label hulls. If their intersection is empty it stays empty for sufficiently small perturbations, by compactness of a fixed ball containing all perturbed hulls and continuity of finite hulls. Perturb into both general positions. Each resulting net point lies in some subfamily of perturbed hulls, whose original hulls therefore have nonempty intersection. Replace it by any point in that intersection, dropping unused points. This removes both general position requirements. Rational weights are repeated labels. For arbitrary finite weights, approximate by rational ones within total variation $1/(2R)$ and apply the theorem at $2R$. $\square$
