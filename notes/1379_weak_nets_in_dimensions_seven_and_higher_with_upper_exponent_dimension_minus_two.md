# 1379　七维起一般凸集弱网的维数减二上界，完整证明

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [Full proof](#english)

<a id="main"></a>

## 结果及适用范围

令 $R=1/\varepsilon$。对每个固定 $d\ge7$，任意非空有限 $\mathbb R^d$ 点表关于所有凸集的弱 $1/R$ 网大小至多
$$
              R^{d-2}\exp(C_d\log^{a_d}(2R)),\qquad
           a_d=\begin{cases}2/3 &d=7,8,\\1/2& d\ge9.\end{cases}
$$
这把[此前上界](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english)的主幂下降一。有限支撑概率分布也适用。没有证明上界主幂最优，没有得出低维改进，手册所问的紧阶仍开放。

本文给出一条从分割到递归的完整证明。前两项工具是[归一化多项式像的装填](1368_uniform_packing_of_normalized_polynomial_images_independent_of_the_number_of_coordinates.md#main)和[按参数维数计数的多面锥覆盖](1369_a_finite_cone_cover_for_polynomial_tests_at_the_parameter_dimension.md#main)。少两维的投影给出[曲线上的锚点](1370_obtaining_one_plane_curve_per_projected_anchor_by_leaving_a_flat.md#curves)和[逐项内插](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#main)。内部缺口由[两侧的指数关系](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#inside)处理。末端缺口用[相消后的平行切线](1373_two_repeated_cancellations_after_rescaling_force_a_pair_of_parallel_tangents.md#main)及[参数计数](1374_one_parameter_saved_by_a_tangent_condition_at_a_terminal_double_gap.md#main)。最后用[正组合](1375_two_isolated_missing_rows_and_one_unknown_scale_in_a_block_sum.md#sum)和[一维递归](1378_preselecting_the_remaining_two_ratios_by_one_dimensional_recursion_extends_the_bound_to_seven.md#main)。另有[共用一个门槛标号](1376_a_single_extra_label_sets_both_cuts_around_an_estimated_row.md#two)、[不加一维递归的八维起上界](1377_an_upper_exponent_of_dimension_minus_two_for_all_convex_sets_from_dimension_eight_on.md#main)。有限核验见[参数锥](../experiments/handbook_20261223/parameter_cones.py)与[双缺口](../experiments/handbook_20261223/double_gaps.py)。

<a id="english"></a>

# An upper exponent of dimension minus two for weak epsilon-nets in dimensions seven and higher

**Abstract.** For every fixed $d\ge7$ we prove that any finite list in $\mathbb R^d$ admits a weak $1/R$-net for convex sets of size $R^{d-2}\exp(O_d(\log^{a_d}(2R)))$, where $a_d=2/3$ for $d=7,8$ and $a_d=1/2$ for $d\ge9$. We project away two coordinates. The two rows of an ordered positive coordinate system lost in projection may be consecutive. In this case a partition supplies plane curves on which one can interpolate the unknown positions of the projected anchors. A cancellation at several scales gives a pair of parallel tangents. This removes one free parameter. We also prove a cone covering lemma for polynomial tests whose exponent depends only on the growth of the polynomial function spaces of the parameters.

## 1. The result

Write $f_d(R)$ for the least uniform upper bound for the following task. Given $n\ge1$ labeled points in $\mathbb R^d$, find a set of points anywhere in $\mathbb R^d$ meeting every convex set containing at least $n/R$ input labels. Repetitions count with multiplicity.

**Theorem 1.** For fixed $d\ge7$ and $R\ge2$,
$$
   f_d(R)\le R^{d-2}\exp(C_d(\log(2R))^{a_d}),\qquad
   a_d=\begin{cases}2/3 & d=7,8,\\ 1/2 & d\ge9.\end{cases}        \tag{1}
$$
The same bound holds for finitely supported probability measures at threshold $1/R$.

The tight order is [Problem 2 in Section 47.6 of the Handbook chapter by Mustafa and Varadarajan](https://arxiv.org/pdf/1702.03676#page=21). For related bounds see [Rubin](https://arxiv.org/abs/2104.12654) and [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982). Our [previous argument with one coordinate omitted](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english) has exponent $d-1$. Theorem 1 lowers this exponent by one in the stated range. The tight bound remains open.

We use natural logarithms. Put
$$
   t=d-2,\quad m=t+1=d-1,\quad D=d+1=m+2,\quad k=\lceil n/R\rceil.
$$
It suffices to hit the hulls of all $k$-label sublists $S$. Write a homogeneous column as $v=(a,y)$ with $a=(1,x)$, $x\in\mathbb R^t$, $y\in\mathbb R^2$. The first $m$ entries are the projection. All selections of points for the net must be made without knowing $S$.

**Plan.** We will use several lists of subsets of the input for recursion. If the hull of $S$ is missed by the recursive nets, the list $S$ can use only a small number of labels in each such subset. These bounds let us replace unknown coordinates by preselected functions on large groups of $S$. From the functions we form a finite menu of prescribed convex combinations. A successful formula takes at most $2+\lfloor d/2\rfloor$ independent input labels and maps an entire product of large groups into one common hull of constantly many selected labels. Strong nets for simplices on the lists of images suffice at this step.

Two issues govern the cost. First, a parameter space of dimension $t$ may support a polynomial vector in many more coordinates. We cover its image by cones whose number at resolution $s$ is $s^t$ times a polylogarithmic factor. Each cone has its own exceptional input sublist of size $O(n/s)$. Second, after projection two coordinates can disappear together. A polynomial partition in full dimension provides $m$ points on known plane curves. We will use only $m-1$ parameters either by omitting one point or by moving two of the points to a pair of parallel tangents.

## 2. Packing polynomial images in maximum norm

Let $V_l$ be nested spaces of real functions on a parameter set $\mathcal X$ containing constants, such that products of functions of degrees $i,j$ belong to $V_{i+j}$. Suppose
$$
                        \dim V_l\le C(1+l)^q                          \tag{2}
$$
for fixed $C,q$. On a product of $q$ plane algebraic curves of bounded degree, restrictions of polynomials of total degree at most $l$ have this property. Indeed in each coordinate pair reduce by the leading monomial of a nonzero defining polynomial in graded order. Only $O(1+l)$ monomials of degree at most $l$ remain in each pair.

**Lemma 2.** Let $F$ have any finite number of coordinates in $V_E$. Among vectors $F(x)/a$ for $x\in\mathcal X$, $a>0$, of maximum norm at most one, a set separated in maximum norm by a fixed $0<\delta\le1$ has size
$$
                       O_{C,q,\delta}((1+E)^q\log^{6q+7}(2+E)).
$$
There is no dependence on the number of coordinates. The bound extends to pointwise limits of such families, by simultaneously approximating any finite packing at half the separation.

**Proof.** Consider $N\ge2$ separated vectors. Set
$$
    \eta=1/(4\log(2N)),\quad p=1-\eta,\quad h=\lceil8\log(2N)/\eta\rceil .
$$
In any current subset of $M\ge2$ vectors some coordinate has span at least $\delta$. Divide its span into $h$ equal intervals. For one interval the number $c$ in its open interior is at most $\eta\min(a,b)$, where $a,b$ count the two closed sides including their endpoints. Otherwise moving from the appropriate end, the smaller side would grow by a factor greater than $1+\eta$ for at least $\lfloor h/2\rfloor$ consecutive steps, by monotonicity of the two counts. This exceeds $N$.

Keep the two closed sides as children. Assuming $a\le b$, we have
$$
               M^p\le b^p+p(1+\eta)a b^{p-1}\le b^p+a^p .
$$
At least $N^p\ge e^{-1/4}N$ singleton leaves survive. Visit the larger child first at every split, breaking ties. A path visits a second child at most $\log_2 N$ times. At any split a univariate polynomial of degree $O(\delta^{-2}h^2\log(2N))$ is valued in $[0,1]$ on $[-1,1]$, at most $(4N)^{-2}$ on the first side and at least $1-(4N)^{-2}$ on the second. Take the probability that a binomial proportion with success parameter the rescaled coordinate passes the midpoint in the desired direction, and apply Hoeffding's inequality.

For leaf $i$ multiply only the polynomials for steps to a second child. The result $P_i$ has degree at most $L=O_\delta(\log^6(2N))$ and lies in $[0,1]$ on the cube. It is at least $1/2$ on this leaf and at most $(4N)^{-2}$ on every earlier leaf, by the first divergence.

Let $r$ be the rank of their value vectors on the leaves. In an orthonormal basis of this span write $u_j$ for evaluation at leaf $j$ as a column, and $v_i$ for the coefficient vector of the values of $P_i$. Thus $\sum u_j u_j^T=I_r$ and $\|v_i\|_2^2\le N$. With $M_i=N^{-1}I_r+\sum_{j<i}u_j u_j^T$,
$$
              v_i^T M_i v_i\le2,\qquad |u_i^T v_i|\ge1/2 .
$$
Thus $u_i^TM_i^{-1}u_i\ge1/8$. At each step the determinant grows by at least $9/8$ by the matrix determinant lemma. The total factor is $(1+N)^r$. Hence $r\ge c_*N/\log(2N)$.

For every homogeneous degree $l\le L$, substitution of $F(x)/a$ gives evaluations from $V_{El}$ with a common entrywise scaling by $a^{-l}$. Thus $r\le C(L+1)(1+EL)^q$. Absorb logarithms first to obtain $\log(2N)=O_{C,q,\delta}(\log(2+E))$ and then substitute to get the bound. $\square$

## 3. A cone cover with one exception list per cone

**Lemma 3.** Let the coordinates of $z:\mathcal X\to\mathbb R^h$ belong to $V_b$ as in (2), with $b,C,q,h$ fixed. Given any $n$ linear forms $L_j$ in these coordinates and any $s\ge2$, there is a cover of $z(\mathcal X)$ by
$$
                     O(s^q\log^{7q+7}(2s))                          \tag{3}
$$
closed polyhedral cones with at most $C_h$ generators each. In each cone all but at most $n/s$ forms do not take both strict signs. In particular if $z(x)=\sum_l d_l w_l$ in one cone, $d_l\ge0$, then simultaneously on the nonexceptional indices
$$
                    |L_j(z(x))|=\sum_l d_l |L_j(w_l)| .             \tag{4}
$$
The generators need not be in the image. The exception list works for the entire cone.

**Proof.** Quotient out the common kernel and add the two signs of each kernel basis vector at the end. Ignore zero forms. Keep the notation $h$ for the resulting dimension and assume it is positive. Take a strong net on the forms for sets $\{j:L_j(a)L_j(b')<0\}$ at fraction $1/(C_h^2 s)$, where $C_h$ will exceed the generator bound below. This uses $O_h(s\log(2s))$ sampled forms by the [VC theorem](https://arxiv.org/pdf/1702.03676), since the test involves two linear signs in fixed dimension. Include a basis. Write $V$ for the matrix of the $N$ sampled rows.

Choose $u$ nonzero under all sampled forms and put $z_\epsilon=z(x)+\epsilon u$. For fixed $x$ and sufficiently small positive $\epsilon$ all sampled evaluations are nonzero. For every $h$-subset $B$ of the sample, in index order, take
$$
                A_B=\det V_B \prod_{j\notin B}L_j(z_\epsilon) .
$$
All entries are in $V_{bN}$. Normalize by the largest absolute entry and let $\epsilon$ decrease to zero. The limit exists with maximum norm one by polynomial dependence on $\epsilon$. Take a maximal $\delta$-separated subset of these limit vectors, $\delta=1/(1000h^3)$. Lemma 2 gives (3) centers. Assign each parameter to a center within distance $\delta$.

At a center take a unit absolute coordinate $B$. Write $L_j=\sum_{i\in B}c_{ji}L_i$. For $j$ outside the basis,
$$
     \frac{c_{ji}L_i(z_\epsilon)}{L_j(z_\epsilon)}
                           =\pm A_{B-i+j}/A_B ,
$$
where the sign just sorts the rows. For basis rows the fractions are unit vectors. Thus throughout the ball the limits $d_{ji}$ of the fractions exist and sum to one per row. They are within $3\delta$ of the center values $d^0_{ji}$, which have magnitude at most one.

Split further according to the eventual signs of the basis evaluations, a factor at most $2^h$. In the corresponding closed orthant of $v_i=L_i(w)$, choose for every sample row $j$ an index $k=k(j)$ with $|d^0_{jk}|\ge1/h$. Impose
$$
       \left|c_{ji}v_i-\frac{d^0_{ji}}{d^0_{jk}}c_{jk}v_k\right|
                          \le \frac{|c_{jk}v_k|}{4h}\quad (i\in B).  \tag{5}
$$
The ratio $d_{ji}/d_{jk}$ differs from $d^0_{ji}/d^0_{jk}$ by at most $12h^2\delta<1/(4h)$. Hence $z_\epsilon$ satisfies (5) for sufficiently small positive $\epsilon$. By closedness this includes $z(x)$ even at zeros. Summing (5) gives
$$
                |L_j(w)-c_{jk}v_k/d^0_{jk}|\le |c_{jk}v_k|/4 .
$$
No sample row takes both signs strictly. For each ordered pair $i,k$ the linear inequalities in the chosen orthant give only upper and lower bounds on $|v_i|$ relative to $|v_k|$. Keep the strongest of each kind. Including the orthant, there are at most $2h^2+h$ inequalities. Slicing by $\sum|v_i|=1$ gives at most $2^{2h^2+h}$ vertices and hence as many generating rays. A zero cone has none. We may take $C_h$ larger than this bound plus twice the original dimension, using the original dimension throughout in setting the sample size.

An original conflicting form takes opposite strict signs at some generator pair. Sum the sample guarantee over all pairs to obtain the claimed bound and (4). $\square$

**Use of the lemma.** For polynomial tests at input labels, take $z$ to be the vector of parameter monomials and $L_j$ the coefficient row of the test at label $j$. If there are a fixed number of tests per label, take them all together and discard any label exceptional in one of them. On the appropriate cone a nonzero absolute test value is comparable to a largest summand in (4). When that summand index is fixed across labels, this gives a known function of the label times a common unknown positive unit. Both the number of choices and the comparison factor are bounded independently of the coefficients and of $s$.

## 4. Ordered groups

For now work with inputs in general position, in the full and projected spaces and under the finitely many monomial lifts in Section 5. By general position for a lift we mean linear independence for each selection of as many or fewer labels as the number of monomials, including the constant. One can impose these dense conditions by arbitrarily small perturbations. The monomials are independent as functions, so there exist evaluation points giving an invertible matrix. Each required rank condition thus avoids a proper algebraic subset. We will remove genericity in Section 12.

A list of groups is separated in coordinates $z_0,\ldots,z_{a-1}$ if all these entries are positive and each ratio $z_i/z_{i-1}$ on each group exceeds every value of that ratio on the preceding group by a factor greater than $H$. Within a group the variation may be arbitrarily large.

**Lemma 4.** For fixed $H>1$ and length $M$, if $k$ is sufficiently large, there are $M$ ordered disjoint groups of labels of $S$, each of size at least $c_0k$, simultaneously separated in two invertible linear coordinate systems $f=Uv$ in full space and $u=Ta$ in projection. The constant $c_0>0$ depends only on $D,H,M$.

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

On the extracted sequence take consecutive groups of $g+1$ terms. For each group take the closed interval between the extreme values of each ratio in each system. Include every label in $S$ satisfying all these constraints and positivity. The resulting groups have the desired mass and stay separated, proving Lemma 4. $\square$

## 5. Two partitions and the projected anchors

**Partition facts.** In dimension $p$ and for an integer $b\ge2$, take a sequence of nonzero polynomials of total degree $O_p(b)$ with no input zeros, giving at most $C_p b^p$ strict sign classes of size at most $\lceil n/b^p\rceil$. To obtain them use [polynomial ham sandwich](https://arxiv.org/abs/1102.5391) for $\lceil\log_2 b^p\rceil$ steps. At step $i$ starting at zero, bisect at most $2^i$ current lists simultaneously at the least degree with more than $2^i$ monomials. The degree is $O_p(2^{i/p})$. The zero labels have independent lifts by genericity, as their lifts lie on a hyperplane. We can therefore perturb the coefficients to assign signs individually to them and round each half up at worst.

The complement of the product zero set has $O_p(b^p)$ connected components. The number of strict sign classes realized on an affine $t$-flat is $O_p(b^t)$, since the product restricts to a polynomial there. If it vanishes identically there are no strict signs there. A hypersurface given by any nonzero polynomial of bounded degree meets only $O(b^{p-1})$ open components. These statements follow from the [component bound of Barone and Basu](https://arxiv.org/abs/1104.0636) on the ambient space, the flat and the hypersurface respectively. The last constant can depend on the degree bound.

**Full space.** Choose $t/d<\beta<1-1/t$, possible for $d>4$. Fix $b$ large so that
$$
        C_d b^{t-d\beta}<1,\qquad C_d b^{d-dt(1-\beta)}<1 .        \tag{6}
$$
Iterate the full partition on the nonempty strict sign classes for $j$ levels. Each individual polynomial has degree bounded by a fixed $B=O_d(b)$, independent of $j$. There are at most $(C_d b^d)^j$ leaves, each with at most $n/b^{dj}+1$ labels by repeated rounding. Suppose every leaf contains fewer than $k/b^{d\beta j}$ labels of $S$. For every affine $t$-flat, the number of labels of $S$ whose entire strict sign path is realized somewhere on the flat is at most
$$
                        (C_d b^{t-d\beta})^j k .                    \tag{7}
$$
Indeed the flat realizes at most $C_d b^t$ choices at each node. The depth $j$ can thus be used to achieve any fixed positive fraction after fixing $B$.

**Projection.** Independently partition the $x$ coordinates with parameter $r$ into connected open components as above. Retain one representative per occupied component. Suppose each component contains fewer than $\lambda k/r^{t-1}$ labels of $S$. Then any bounded number of semialgebraic tests of bounded complexity agree with the results at the respective representatives on all but $O(\lambda k)$ labels of $S$. A discrepancy requires a zero of some nonidentically zero test polynomial in the component. This also works with bounded real quantifiers, by [quantifier elimination over the reals](https://www.math.uni-konstanz.de/algebra/WS0910/Notes11.pdf#page=3) applied with coefficients as free variables. The bound holds for each choice of tests, which may depend on $S$.

A projected chart consists of $T$ and positive bounded closed intervals for each adjacent ratio in each ordered group, with the prescribed separation between intervals. Membership and positivity use a fixed number of affine tests after clearing denominators. For every realizable record of all their signs on the representatives keep one admissible chart. These $r^{O(1)}$ choices suffice because there are $O(r^t)$ representatives and a fixed number of affine tests, each with polynomially many sign records. For the chart from Lemma 4 take the retained one with the same record. Applied to the two charts, the discrepancy bound allows us to discard $O(\lambda k)$ labels to satisfy the new chart on every group. We choose $\lambda$ so that each group retains at least $c_0 k/2$ labels. The full system is unchanged. Write $u$ for the retained projected system from now on.

**Visible rows.** After retaining a consecutive piece of groups of any prescribed fixed length, given sufficiently many to begin with, we have
$$
          u_i(a)=c_i F_i(v)(1+\delta_i(v)),\qquad
          c_i>0,\qquad |\delta_i(v)|\le 1/100,                   \tag{8}
$$
where $F_0,\ldots,F_{m-1}$ are distinct full rows in order. Expand each $u_i$ in the full rows. For each two nonzero terms, the absolute ratio of the later to the earlier grows by a factor greater than $H$ between groups. Discard any group whose interval of ratios meets $[1/(100D),100D]$. This deletes at most one group per pair when $H>(100D)^2$. Cut between groups wherever such a ratio passes from one side to the other. A bounded number of cuts and deletions leaves a long piece. On it the largest term per row is fixed and positive, and the sum of the other absolute terms is at most one hundredth of its size. Consecutive dominant indices must increase by the separation of $u$. This gives (8).

The two remaining full rows, in order, are $g,h$. The visible submatrix of the expansion of $u$ is invertible, by strict diagonal dominance after scaling the columns by the visible entries of any retained label. Consequently $(a,g,h)$ are invertible coordinates and
$$
                y=\Lambda a+p g(v)+q h(v)                         \tag{9}
$$
with independent physical plane vectors $p,q$. The affine part of $g=h=0$ is the $t$-flat $Z$ given by $y=\Lambda a$. All these full-space data are used only in the proof.

**Anchors on plane curves.** If $g,h$ are nonconsecutive, we can proceed directly to Section 10. Otherwise set aside one anchor group $A_i$ per visible index in order. Put all working groups in the gap between these groups corresponding to $g,h$, allowing a gap beyond the last anchor or before the first. Choose $j$ large enough that (7) is less than $c_0k/10$.

For a constant fraction of each $A_i$, one common polynomial $P_i$ from the full tree satisfies $P_i(a,y)\ne0$ and $P_i(a,\Lambda a)P_i(a,y)\le0$. Indeed, away from (7), at least one test on the path fails at $(a,\Lambda a)$, and the tree has bounded size. Put
$$
          G_i=\max_{v\in A_i}g(v)/u_i(a),\qquad
          J_i=\max_{v\in A_i}h(v)/u_i(a).
$$
The segment from $(a,\Lambda a)$ to the input certifies the following test on its projection, by (9).
$$
 \begin{gathered}
      P_i(a,\cdot)\not\equiv0,\qquad
      P_i(a,\Lambda a+p\alpha+q\gamma)=0\quad\text{for some}\\
      |\alpha|\le G_i u_i(a),\qquad |\gamma|\le J_i u_i(a).
 \end{gathered}                                                     \tag{10}
$$
For sufficiently small $\lambda$, some projected representative $a_i$ satisfies this test and the interval and positivity tests of $A_i$, by the discrepancy estimate. These representatives can be taken from the original list, without requiring membership in $S$.

Enumerate the $r^{O(1)}$ possible tuples of chart, representatives and node polynomials, retaining nonzero curves
$$
          C_i(Y)=P_i(a_i,Y).
$$
For one such tuple there are points
$$
          \zeta_i=\Lambda a_i+p\alpha_i+q\gamma_i,\qquad
          C_i(\zeta_i)=0                                           \tag{11}
$$
satisfying the bounds in (10). Only the curves and the projected columns are preselected. In particular the points $\zeta_i$ are still unknown.

## 6. Interpolation in the missing two rows

Write $L$ for the nearest visible index to the left of the gap, if present, and $J$ for the nearest to the right, if present. An initial gap can be reversed by reversing both the rows and the groups. We use the ordered projected basis $a_i$ and its linear functionals $\lambda_i$, defined by
$$
                          a=\sum_i\lambda_i(a)a_i .
$$
On any working group and for $i\le L$,
$$
 \begin{split}
     \operatorname{sign}(\lambda_i(a))&=(-1)^{L-i},\\
     |\lambda_i(a)|&=(1+O_m(1/H))\frac{u_L(a)}{u_i(a_i)}
             \prod_{\ell=i+1}^L \frac{u_{\ell-1}(a_\ell)}{u_\ell(a_\ell)} .
 \end{split}                                                       \tag{12}
$$
Indeed, an ordered projected determinant in the $u$ coordinates, with one column per group, is its diagonal product times $1+O_m(1/H)$. Correcting an adjacent inversion in the permutation of columns assigned to rows increases the absolute product by at least $H$. Apply Cramer's rule, sorting the replacement column into the gap. For $i\ge J$ the formula has sign $(-1)^{i-J}$, numerator $u_J(a)$ and product of $u_{\ell+1}(a_\ell)/u_\ell(a_\ell)$ over $J\le\ell<i$.

Take an original column $v'=(a',y')$ in $A_i$ attaining $G_i$. The product in (12) is at most $u_i(a')/u_L(a')$ by separation of the chart intervals. Hence
$$
       |\lambda_i(a)\alpha_i|
          \le 2u_L(a)g(v')/u_L(a')\le 3g(v)/H .
$$
The last inequality follows from (8) and the full order. Apply the reversed estimate on the right, and repeat with $h$ for $\gamma_i$. Consequently
$$
 \begin{split}
       y-\sum_i\lambda_i(a)\zeta_i &=p\widetilde g+q\widetilde h,\\
       \widetilde g=g-\sum_i\lambda_i\alpha_i &=g(1+O_m(1/H)),\\
       \widetilde h=h-\sum_i\lambda_i\gamma_i &=h(1+O_m(1/H)).
 \end{split}                                                       \tag{13}
$$
This estimate is componentwise in the unknown basis $p,q$ and is independent of its conditioning.

**Omit one anchor.** For $\lambda_i(a)\ne0$ use
$$
          Y_i(v)=\frac{y-\sum_{\ell\ne i}\lambda_\ell(a)\zeta_\ell}
                             {\lambda_i(a)}
                =\zeta_i+\frac{p\widetilde g+q\widetilde h}{\lambda_i(a)} .
                                                                    \tag{14}
$$
Test $C_i$ and both first partial derivatives at $Y_i(v)$. Multiplication by $\lambda_i(a)^B$ makes each a polynomial of bounded degree in the other $m-1$ points. Its coefficients are known functions of the input label. The domain is a product of $m-1=t$ known plane curves, so (2) holds with exponent $t$. Apply Lemma 3 to the three tests on all labels, setting the cleared tests to zero where the formula is unused. At resolution $s$ there are $O(s^t\log^{O(1)}(2s))$ cones, each with at most $3n/s$ exceptional labels. On working groups we can divide (4) by $|\lambda_i(a)|^B$. Different omitted indices use separate covers.

We say a preselected function $W$ **reads** the row $g$ on a sublist if $W$ is positive there and
$$
                    C^{-1}c g(v)\le W(v)\le Cc g(v)                \tag{15}
$$
for some common unknown $c>0$ and a bounded $C$ depending only on fixed data. By (4), after fixing an index of a largest summand, we can read the absolute value of any nonzero test in this sense. Products, ratios and any fixed bounded powers of such readings are also allowed on the labels where the required quantities are positive. The number of index choices per cone is bounded. We now show how to read one of $g,h$.

## 7. Recovering a row at an interior gap

Choose the nearest anchor on each side of an interior gap. For a terminal gap choose any two distinct left anchors. Work outside the corresponding exception lists for the points in (11). The later recursion will ensure that together these lists remove only a small fraction of each group.

For a left anchor $i$, set
$$
    X=\widetilde g/|\lambda_i|,\qquad Y=\widetilde h/|\lambda_i|,\qquad
    A_i(X,Y)=C_i(\zeta_i+\sigma_i(pX+qY)),\quad
    \sigma_i=\operatorname{sign}\lambda_i .
$$
Here $A_i$ denotes a polynomial, no longer an anchor group. By (8), (12) and (13), each of $X,Y,Y/X$ increases by factors of at least $H/4$ between groups. At a right anchor reverse the groups and interchange $g,h$ and $p,q$ throughout this argument. In each case $A_i$ is nonzero with zero constant term, and its value is $C_i(Y_i(v))$. Let $M_i>0$ be the largest absolute monomial contribution at the label. Fix $0<\epsilon<1/2$, to be specified in Section 8.

**Case of a large value.** Suppose $|A_i(X,Y)|\ge\epsilon M_i$. The upper bound $(B+1)^2M_i$ is automatic. If a largest term is pure, say $X^a$ times a nonzero coefficient, then $|\lambda_i||C_i(Y_i(v))|^{1/a}$ reads $g$ up to a unit, by (13). The other pure power reads $h$. In each formula an absolute test value is replaced by its known function from (4).

If a second term is within a factor $100(B+1)^3$ of the maximum, fix the two exponent pairs. This comparison forces, outside a bounded number of discarded groups,
$$
                            Y\asymp C_* X^\alpha,\qquad\alpha>1 .    \tag{16}
$$
Indeed a comparison fixes $X^eY^f$ within a bounded factor of a fixed positive number for a nonzero exponent difference $(e,f)$. If $f=0$ this is possible in only one group when $H$ is large. Otherwise put $\alpha=-e/f$. For $\alpha\le0$, $Y/X^\alpha$ increases by at least $H/4$, and for $0<\alpha\le1$ use $Y/X^\alpha=(Y/X)^\alpha Y^{1-\alpha}$. Thus all comparisons with $\alpha\le1$ cost at most a bounded number of groups in total. In (16), $C_*$ may depend on the coefficients, and the possible exponents form a fixed finite set. For a leading exponent pair $(a,b)$ the quantity $|\lambda_i||C_i(Y_i(v))|^{1/(a+\alpha b)}$ now reads $g$.

It remains to handle an isolated mixed largest term. Both $X|\partial_X A_i|$ and $Y|\partial_Y A_i|$ are between $M_i/2$ and $2BM_i$, since all other terms together contribute at most $B(B+1)^2 M_i/(100(B+1)^3)$ to either scaled derivative. In the physical gradient the two derivatives multiply, up to sign, the dual rows $p^*,q^*$ of $p,q$. Discard at most one group in which the quantities $\|p^*\|_\infty/X$ and $\|q^*\|_\infty/Y$ are comparable within $16B$. This is justified by the growth of $Y/X$. Else one gradient term dominates the other by a factor at least four. Hence
$$
                     |\lambda_i|
           \frac{|C_i(Y_i(v))|}{\|\nabla C_i(Y_i(v))\|_\infty}
$$
reads one row, even when the dual vectors are nearly parallel. Fix the dominating row, a maximizing physical component and the largest summand indices in (4).

**Two small values at an interior gap.** If $|A_i|<\epsilon M_i$, at least one other contribution has magnitude at least $M_i/(2(B+1)^2)$. Thus the comparison leading to (16) is still valid. For two small values the opposite orientations and (12) give
$$
         h/u_L\asymp c_1(g/u_L)^\alpha,\qquad
         g/u_J\asymp c_2(h/u_J)^\beta,\qquad \alpha,\beta>1 .
$$
Here the constants of proportionality absorb the fixed factors in (12), and $\beta$ denotes the second exponent in this display. Eliminating $h$ shows that the known function
$$
                u_L\left(\frac{u_J}{u_L}\right)^{(\beta-1)/(\alpha\beta-1)}
$$
reads $g$. All multiplicative errors are bounded uniformly since the exponent choices are finite.

This proves the desired recovery for an interior gap. The possible cases and summand indices give a bounded coloring of the remaining labels, once the relevant cones have been chosen. Retain a most frequent color in each group, then groups with the same color. This leaves a fixed positive fraction of $k$ in each of as many groups as desired if the initial number was sufficiently large. The same reasoning handles a terminal gap whenever at least one large value occurs on a fixed fraction of each of sufficiently many groups.

## 8. Simultaneous cancellation and parallel tangents

We isolate the case where both tested polynomials have small values in many groups on the same side. All constants in the following lemma are uniform in the two polynomials and the plane basis.

**Lemma 5.** Fix $B\ge1$ and put $N=2^{2\binom{B+2}{2}}+1$. There exist $H_0>1$ and $0<\epsilon<1/2$ depending only on $B$ with the following property. Let $C_1,C_2$ be nonzero plane polynomials of degrees at most $B$, with zeros $\zeta_1,\zeta_2$ respectively. Use independent plane vectors $p,q$. At $N$ successive positions $s$ take $g_s,h_s>0$ and nonzero real $\ell_{is}$ of fixed sign for each $i=1,2$, with
$$
      \frac12\le
      \left|\frac{\ell_{1s}\ell_{2s'}}{\ell_{2s}\ell_{1s'}}\right|
      \le 2 \qquad(1\le s,s'\le N).                                 \tag{17}
$$
Suppose $X_{is}=g_s/|\ell_{is}|$, $Y_{is}=h_s/|\ell_{is}|$ and $Y_{is}/X_{is}$ each increase by at least a factor $H_0$ between positions. Define
$$
      A_{is}(X,Y)=C_i\!\left(\zeta_i+\frac{p g_s X+q h_s Y}{\ell_{is}}\right)
$$
and let $M_{is}$ be its largest absolute coefficient. Assume $|A_{is}(1,1)|\le\epsilon M_{is}$ for every $i,s$. Then at a common position $s$ there are plane points
$$
           \zeta'_i=\zeta_i+\frac{p g_s x_i+q h_s y_i}{\ell_{is}},
                  \qquad |x_i|,|y_i|\le3                            \tag{18}
$$
and integers $0\le r_i<B$ such that $\zeta'_i$ are smooth zeros of the physical derivatives $\partial_1^{r_i} C_i$. The two tangents are parallel and both curvatures are nonzero. The physical direction of differentiation is fixed in advance.

**Proof.** If such constants do not exist, take counterexamples with growth tending to infinity and relative values tending to zero. Pass to simultaneous coefficient limits $U_{is}$ of $A_{is}/M_{is}$. They are nonzero, have zero constant term and vanish at $(1,1)$. In particular their supports contain at least two monomials each. There are two positions $s_0<s_1$ repeating the pair of supports.

For $i=1,2$ write $a_i,b_i$ for the growth factors of $X_{is},Y_{is}$ from $s_0$ to $s_1$ along the sequence of counterexamples. For each exponent difference $(e,f)$ on a repeated support one has $a_i^e b_i^f\asymp1$. Indeed the absolute ratio of the two coefficients has a finite positive limit at both positions and changes by precisely this factor. Since $a_i,b_i,b_i/a_i$ diverge, every nonzero difference has $e,f\ne0$ and $-e/f>1$. Taking logarithms gives $\log b_i/\log a_i\to-e/f$. By (17) the growth factors are comparable across the two polynomials. Thus at both positions the two supports lie on lines
$$
                               a+\alpha b=w_i
$$
in the exponent plane, with the same $\alpha>1$ for both.

Write the first physical coordinate vector as $e_1=p c+q d'$. Its direction in the rescaled variables is parallel to $(c/g_s,d'/h_s)$ for both polynomials. At one of the two positions, on a subsequence, the unit direction tends to a signed coordinate axis. Indeed, when both components are nonzero the ratio of their absolute values grows by an unbounded factor from one position to the other. If a component vanishes infinitely often, take that subsequence.

At this position, near $(1,1)$,
$$
              U_{is}(X,Y)=X^{w_i}U_{is}(1,Y/X^\alpha).
$$
The univariate polynomial $U_{is}(1,\cdot)$ is nonzero because different monomials in the support have different second exponents. If its root at one has multiplicity $\nu_i$, locally the limit is a nonvanishing smooth factor times $(Y-X^\alpha)^{\nu_i}$. Both coordinate axes are transverse to this curve near $(1,1)$. Differentiating $\nu_i-1$ times along the limiting axis gives a simple zero along the same arc.

Set $r_i=\nu_i-1$. The corresponding directional derivatives of the normalized polynomials in the rescaled unit directions converge in $C^2$ on compact sets. They are nonzero scalar multiples of the pullbacks of the physical derivatives in the statement. By the implicit function theorem, their zeros contain two graphs converging in $C^2$ to $Y=X^\alpha$ over a common small closed interval around one. The limiting slope is strictly below $\alpha$ at the left endpoint and strictly above it at the right. Both graphs therefore attain slope $\alpha$, and their curvatures stay nonzero. The points can be taken with both coordinates of magnitude at most three. Returning to physical space uses invertible linear parts that differ only by a scalar. This preserves parallelism and nonvanishing curvature, a contradiction. $\square$

## 9. The recovered parameter at a terminal gap

We first verify the precise polynomial function bound that is needed for another application of Lemma 3.

**Lemma 6.** On pairs of smooth real zeros of two given nonzero plane polynomials of degrees at most $B$, with nonzero curvatures and parallel tangents, polynomial functions of total degree at most $e$ have dimension $O_B(1+e)$.

**Proof.** At a smooth zero exactly one real irreducible factor vanishes and it occurs simply. Work with a pair of such factors $F,G$ admitting at least one pair in question. Take a small open arc of each factor near this pair with nonzero curvature throughout. A polynomial vanishing on such an arc is divisible by the factor. Otherwise choose coordinates with first coordinate nonconstant along the arc. The Euclidean algorithm in the other variable over the rational function field of the first coordinate, with denominators cleared, would give a nonzero univariate polynomial vanishing on an interval.

Thus the monomials left by graded division by each factor are separately independent as functions on the arcs. Their products are independent on the product of arcs by applying independence twice. Write $H(e)$ for the dimension of these products of total degree at most $e$, with $H(e)=0$ for $e<0$. Each plane factor leaves only $O_B(1)$ monomials in each exact degree. Consequently $H(e)-H(e-c)=O_{B,c}(1+e)$ for fixed $c$.

On the product of arcs, multiplication by
$$
                       T=\det(\nabla F,\nabla G)
$$
is injective on the span of the products. Nonparallel pairs are dense by the curvature condition, shrinking the arcs if needed. Thus the multiples by $T$ of the $H(e-\deg T)$ products remain independent after division by $F,G$. They vanish on all pairs satisfying $F=G=T=0$. Since division preserves restrictions to every such pair and does not increase degree, their space of restrictions has dimension at most $H(e)-H(e-\deg T)$. Summing this upper bound over the finitely many factor pairs proves the lemma. $\square$

**Application.** Work with a final gap, reversing both orders for an initial gap. Reserve a long later batch of groups. On a sufficiently long earlier batch use two omitted-anchor tests as in Section 7, with $\epsilon$ from Lemma 5. If enough groups have at least half of their surviving labels with at least one large value, Section 7 applies. Otherwise take one simultaneous cancellation from each of $N$ distinct groups in order. At these labels set
$$
        g_s=\widetilde g(v_s),\qquad h_s=\widetilde h(v_s),
                \qquad \ell_{is}=\lambda_i(a(v_s)),
$$
temporarily numbering the two tested anchors $1,2$. The coefficient maximum in Lemma 5 is exactly the maximum monomial contribution at the selected label in Section 7. By (12) the two denominators are each a fixed nonzero multiple of $u_L$ up to relative error $O_m(1/H)$, giving (17). The growth bounds hold for large $H$ by (13). Move the two anchors using (18), leaving the other $\zeta_i$ unchanged.

For a later working label $v$ and the position $s$ used for the move,
$$
       \left|\frac{\lambda_i(a)}{\lambda_i(a(v_s))}\right|
                   \le 2\,\frac{u_L(a)}{u_L(a(v_s))}.
$$
Both $g/u_L$ and $h/u_L$ increase between groups by at least $H/2$. Thus in the basis $p,q$ each change to (13) is bounded by $O_m(g/H)$ and $O_m(h/H)$ respectively. With the new anchors we still have
$$
      y-\sum_i\lambda_i(a)\zeta'_i=p g'+q h',\qquad
      g'=g(1+O_m(1/H)),\quad h'=h(1+O_m(1/H)).                     \tag{19}
$$

For each choice of physical derivative orders, use the parameter domain consisting of the pairs in Lemma 6 on the two derivative curves, times the $m-2$ other original curves. Zero derivative polynomials need not be used. The growth in (2) is at most $O_{m,B}((1+e)^{m-1})$ by Lemma 6 and the individual curve bounds. Apply Lemma 3 to both physical components on the left in (19). Each cone has at most $2n/s$ exceptional labels. No label $v_s$ needs to be enumerated.

Outside at most one later group, $\|p\|_\infty g'$ and $\|q\|_\infty h'$ differ by a factor greater than four by the growth of $h/g$. Thus the maximum norm in (19) reads a row after fixing the larger term, the maximizing component and a largest summand in (4). Again retain a common choice on a fixed positive fraction of sufficiently many groups. Only the two omitted-anchor exception lists and at most one moved-pair exception list have been used for this particular $S$.

## 10. Prescribing a positive sum

We now have one of two situations.

* If the two missing rows are isolated, the $m=d-1$ visible rows have readings $u_i$ from (8).
* If the two missing rows were consecutive, we have $d$ visible rows, including one newly read row from Sections 7–9. Exactly one row remains missing.

Reindex the visible rows in order as $F_0,\ldots,F_{l-1}$ with readings $V_i$. Absorb the unknown positive units into the actual rows. Thus on the retained groups
$$
                   C^{-1}F_i(v)\le V_i(v)\le C F_i(v).               \tag{20}
$$
The $F_i$ are linear. The $V_i$ may be nonlinear and are used only on single input columns. Full separation is preserved by positive row scalings. The ordinary readings have known adjacent ratio bounds after omission of the newly read row, if present. We choose $H$ sufficiently large in terms of $C,D$. In the preceding arguments $C$ is bounded independently of $H$ once $B,D$ and the constants in Lemma 5 are fixed.

**Ordering the marks and references.** Each missing row is isolated. Fix one column in each group for comparisons and references. For a missing row $g$ with visible neighbors $L,J=L+1$, put
$$
                   P=g/F_L,\qquad Q=F_J/g .
$$
Color increasing triples of the fixed columns $p<x<q$ by the truth of
$$
                       P(x)Q(x)\le P(p)Q(q),                        \tag{21}
$$
simultaneously for all internal missing rows. Use finite Ramsey to retain any required constant number of groups homogeneous for all these decisions. Marks may still vary independently over their entire groups.

Give each visible row a fixed reference $b_i$. Make blocks of visible rows with the following rules.

* When (21) holds, require $L$ to be a singleton with a mark after its reference. Otherwise require $J$ to be a singleton with a mark before its reference.
* A missing first row requires the first visible row to be a singleton with a mark before its reference. A missing last row requires the last visible row to be a singleton with a mark after its reference.
* Two requirements on the same row use two marks flanking its reference. In each remaining run make as many consecutive pairs as possible, leaving at most one singleton. None of these pairs straddles a gap since each internal gap already has an assigned singleton.

Use one mark per block except for a singleton with two requirements. In a pair $\{i,i+1\}$ place the mark between $b_i$ and $b_{i+1}$. An unassigned singleton can use either order. Place all groups of each block before all groups of the next, in distinct slots. Leave sufficiently many spare groups between slots for the comparisons and choices below. A mark $A$ is an arbitrary column from the designated group. Let $i(A)$ be the first visible row of its block and $d(A)$ the number of marks of that block.

**Thresholds.** For adjacent visible rows take a positive threshold $s_i$ for $F_i/F_{i-1}$.

* Within a pair use $s_i=V_i(A)/V_{i-1}(A)$.
* At an ordinary cut between blocks take a value exceeding the actual ratios on all earlier blocks by factors at least $H^{1/3}$ and below those on all later blocks by the same factors.
* At a cut with a missing row, temporarily take $s_J=F_J(x)/F_L(x)=P(x)Q(x)$ for a fixed intermediate reference $x$ strictly between the blocks.

Define a homogeneous sum by
$$
       w_0=1,\qquad w_i=s_i w_{i-1},\qquad
       X=\sum_A\frac{w_{i(A)}}{d(A)V_{i(A)}(A)} A .                \tag{22}
$$
Its affine output is obtained by dividing by its first coordinate. The sum is positive. Our aim is to put all outputs for independent choices of the marks inside a common convex hull of constantly many labels of $S$.

**Visible comparisons.** For each $i$ in the block of $A$, its summand contributes between $w_i/(2C)$ and $Cw_i$ to $F_i(X)$, by (20) and the internal threshold rule. In the normalized rows $F_i/w_i$ each step away from this block loses a factor at least $H^{1/3}$. Inside other pairs the loss is at least $H/C^2$ by separation from their marks. It follows that
$$
   F_i(X)\asymp_{C,D} w_i,\qquad
   \frac{F_j(b_i)/F_j(X)}{F_i(b_i)/F_i(X)}
                     =O_{C,D}(H^{-1/3})\qquad(j\ne i).             \tag{23}
$$
Indeed at $b_i$ the adjacent normalized ratios point to row $i$, including within a pair because its mark is between its two references. At a gap reference $x$ the two normalized rows $F_L/w_L,F_J/w_J$ are equal and dominate the other visible rows. At a reference outside all blocks the nearer end row dominates.

**Missing comparisons.** Let $A_L$ be the latest mark of the incident left block of an internal gap and $A_J$ the earliest mark on the right. Splitting (22) at this gap gives
$$
               g(X)\asymp_{C,D}
                  \max\{w_LP(A_L),\,w_J/Q(A_J)\}.                 \tag{24}
$$
For example $P$ on the left is at most $P(A_L)$, the total contribution in $F_L$ is $O_{C,D}(w_L)$, and $A_L$ alone contributes at least $w_L/(2C)$. On the right use $1/Q$.

Since $w_J/w_L=P(x)Q(x)$, (24) gives $g(X)=O_{C,D}(w_L P(x)/H)$. Thus at $x$ every visible entry divided by its value on $X$ is at most $O_{C,D}(1/H)$ times $g(x)/g(X)$. At any fixed reference $b$ before $A_L$, the bound $P(b)\le P(A_L)/H$ gives
$$
                     \frac{g(b)}{g(X)}
                 \le O_{C,D}(1/H)\frac{F_L(b)}{F_L(X)} .           \tag{25}
$$
After $A_J$ use $Q$ and $F_J$.

When (21) holds, all left visible references precede $A_L$. For any right visible reference $b$, use spare fixed columns $p<A_L$ and $x<q<b$ with $p<x$. Then
$$
                  w_J/w_L\le P(p)Q(q)\le P(A_L)Q(b)/H^2 .
$$
Using (24) gives (25) with $J$ in place of $L$ for this $b$. If (21) fails all right visible references follow $A_J$. For a left reference $b$ use $b<p<x$ and $q>A_J$ with $x<q$. Now $w_J/w_L\ge H^2 P(b)Q(A_J)$, giving (25). The spare positions can be chosen on the required sides of the mark groups for every choice of their labels.

The reference for another missing row is before $A_L$ or after $A_J$, since a whole block separates the gaps. Thus the current missing entry there is small relative to a visible one, which is already small relative to the assigned missing entry. For a missing initial row $g$, take a reference before all blocks. The ratio $g/F_0$ decreases by factors of at least $H$. All marks are after this reference and the first mark contributes at least $w_0/(2C)$ in $F_0$. Hence $g(X)/F_0(X)$ is at most the ratio at the initial reference divided by $H$ and at least a constant times the ratio at the first mark. Every other reference follows that mark. This proves the required comparisons on both sides. The final case follows by reversing the order.

**Containment.** For every full row $f_i$ we have an assigned reference $b(i)$ such that for large $H$,
$$
            \frac{f_j(b(i))/f_j(X)}{f_i(b(i))/f_i(X)}
                      \le 1/(4D)\qquad(j\ne i).                    \tag{26}
$$
Scale every row by the reciprocal of its value at $X$ and each reference column to put ones on the diagonal. The matrix is $I+E$ with maximum absolute row sum of $E$ below $1/4$. Its inverse sends the vector of ones within maximum distance $1/3$ of that vector, giving positive coefficients. Invertibility of the full coordinate system puts $X$ in the positive cone of the references.

If an internal gap threshold lies between the actual ratios at two fixed intermediate references, use those two choices as endpoints. Check (26) at all corners for the internal gaps together. For fixed marks (22) is affine separately in every block cut, by the prefix products defining the $w_i$. Interpolation before affine normalization puts $X$ in the cone of the union of all these references. We obtain a single hull of at most $D+2$ labels of $S$ for all the outputs.

## 11. Choosing the thresholds without additional marks

At a block cut between ordinary readings, reserve two intermediate groups. Use the geometric mean of the upper ratio bound for the first and the lower ratio bound for the second in the projected chart. Surround them by two further intermediate reference groups. The factor $H$ between the chart intervals and (20) ensure that the threshold lies between the actual ratios at the two references and has at least the margins in Section 10 from the neighboring blocks. In this use the two readings are adjacent also in the original projected chart.

There may be up to two cuts involving the newly read row. For each candidate reading and neighboring ratio separately, sort the labels where both readings are defined and positive by their ratio, breaking ties by label. Split into at most $v_0$ parts each of size at most $\lceil n/v_0\rceil$ and retain the extreme values of each nonempty part. Suppose that no part contains $\mu k$ or more labels of $S$. Every designated group of at least $2\mu k$ remaining labels then spans at least two parts. Some recorded value lies between its extreme reading ratios, also in case of ties.

Reserve such a group at the cut, between two intermediate reference groups. Its recorded value lies between the actual ratios at the two references by (20) and full separation, and has the required margins. This uses no mark. When there is a missing row at a cut, use the interpolation in Section 10. Within a pair continue to use the ratio on its mark, even if one of the readings is new.

For two isolated gaps there are $l=d-1$ visible rows. Two distinct required singletons leave at most three runs of $l-2$ rows in total. Two requirements on one row leave at most two runs of $l-1$ rows in total. Pairing within runs gives at most $2+\lfloor d/2\rfloor$ marks in either case. With one missing row there are $d$ visible rows and one required singleton, leaving at most two runs of $d-1$ rows, for at most $1+\lceil d/2\rceil$ marks. In all cases the arity is bounded by
$$
             b_0=2+\lfloor d/2\rfloor\le t,\qquad
             b_0<t\quad\text{for }d\ge9 .                          \tag{27}
$$

Everything needed to evaluate a formula is now prescribed except the marks. Enumerate the block choices, group indices, readings, and recorded thresholds described above. The full coordinates, anchor points on the curves, comparison columns, orientations chosen by Ramsey and the successful reference columns need not be known. For one formula of arity $b'\le b_0$, every tuple in the product of $b'$ groups of at least $c k$ labels each has an image in the common small hull, where $c>0$ depends only on $d$.

## 12. Recursion and proof of Theorem 1

**Order of constants.** First fix (6) and the degree bound $B$. This fixes Lemma 5 and the dimensions and degrees for Lemmas 2 and 3. All comparison factors in the readings can now be bounded uniformly for large $H$. Fix $H$ and then the length in Lemma 4 to allow the alignment, anchors, recovery, Ramsey selection and final reserved slots. All losses of groups in these steps are bounded in terms of the fixed data, or are fixed finite color selections. Lemma 4 gives $c_0>0$. Take $j$ large enough for (7) as required and for
$$
                2^t(C_d b^{d-dt(1-\beta)})^j < 1/8 .
$$
Take $\lambda$ small enough for the chart replacement and (10), whose mass requirement can depend on the tree size. Choose the exception threshold constant $\lambda'>0$ so small that the at most three lists used for a successful recovery together remove less than $c_0 k/10$. Finally take $\mu>0$ less than half the guaranteed surviving fraction per designated group. In particular the large tree depth affects the number of candidate curves, never the degree used to choose $H$.

**Recursive nets.** Use the [classical weak-net theorem](https://arxiv.org/pdf/1702.03676) for bounded $R$. For sufficiently large $R$ take all labels if $n\le R^t$. Otherwise $k>R^{t-1}$ suffices for the fixed requirements. Each recursion below takes a weak net on the original full labels of the indicated subset at a real count threshold. Skip subsets smaller than the threshold. We give the numbers of children and upper bounds on the child ratios of size to threshold. All constants are fixed in terms of $d$.

1. Take all full-tree leaves at threshold $k/b^{d\beta j}$. There are at most $(C_d b^d)^j$ children with ratio at most $2R/b^{dj(1-\beta)}$ for $n\ge b^{dj}$.
2. Take the occupied projected components at threshold $\lambda k/r^{t-1}$. There are $O(r^t)$ children with ratio at most $C_1R/r$ for $n\ge r^t$.
3. For all candidate data in Sections 5–9 take every separate cone exception list at threshold $\lambda'k$. There are at most $C r^A s^t\log^A(2s)$ children of ratio at most $C_2R/s$, by (3) and the exponent $m-1=t$. The counts add over the separate tests even though subsequent formulas may use more than one cover.
4. Among all choices so far there are at most $C(rs)^A$ candidate scalar lists in Section 11, increasing the constant $A$ as needed. Put $v_0=\lceil(rs)^{B_0}\rceil$ with $B_0(t-1)>A+1$. Recurse at threshold $\mu k$ separately on the parts of each sorted list. This gives at most $C(rs)^A v_0$ children of ratio at most $C_3R/v_0$ for $n\ge v_0$.

If $\operatorname{conv}S$ is missed by these nets, all assumed count bounds on $S$ hold simultaneously. Indeed otherwise that convex hull itself would meet the threshold of a child. There are at most $C(rs)^{A'}$ local formulas for fixed $A'$, since only bounded products of the choices and at most two recorded thresholds are used.

**Local nets.** For each formula of arity $b'$ evaluate it on all ordered input tuples where defined with the required positivity. Keep multiplicities, giving a list of size at most $n^{b'}$. For a missed $S$ some list has at least $(ck)^{b'}$ entries in the common hull in Section 10. By Carathéodory the hull is covered by at most $C'_d$ simplices contained in $\operatorname{conv}S$, allowing lower-dimensional simplices. Thus a strong net on each image list for simplices at threshold $(ck)^{b'}/C'_d$ suffices. These ranges have bounded VC dimension by their descriptions with a bounded number of affine tests. The [VC theorem](https://arxiv.org/pdf/1702.03676) gives total local cost
$$
                        O((rs)^{A'} R^{b_0}\log(2R)).                \tag{28}
$$

**Closing the recurrence.** Put $L=\log(2R)$, $a=a_d$, and take
$$
       r=\lceil\exp(L^{1-a})\rceil,\qquad
       s=\lceil\exp(\gamma L^{2-2a})\rceil .
$$
Fix $0<\gamma<1/2$ with $B_0\gamma<1/2$. For $a=1/2$ require also $A'\gamma<t-b_0$, possible by (27). For sufficiently large $R$ we have the required size bounds on $n$, the displayed upper ratios of nonempty recursions are between $2$ and $R$, and all children have fewer labels. Induct on the number of labels with target $C_* R^t\exp(K L^a)$, using the upper ratios as child parameters.

The first family costs less than $1/8$ of this target by the choice of $j$. By concavity, $(L-u)^a\le L^a-a L^{a-1}u$ for $0\le u<L$. The next two shares are therefore bounded respectively by
$$
             C C_1^t e^{-Ka/2},\qquad
             C C_2^t r^A\log^A(2s)
                     \exp(-Ka\gamma L^{1-a}/2).
$$
Taking $K$ sufficiently large makes both less than $1/8$ for all sufficiently large $R$. The fourth share is $O((rs)^A v_0^{1-t})=o(1)$. The local cost in (28) is $o(R^t)$ for $a=1/2$. For $a=2/3$ its logarithm is at most $t\log R+A'\gamma L^a+o(L^a)$. Increase $K$ to absorb this term and then choose $C_*$ to cover bounded ratios. This proves (1) by a final enlargement of $C_d$.

**Degeneracies and weights.** There are only finitely many subfamilies of the $k$-label hulls. Every empty intersection stays empty under sufficiently small perturbations, by compactness of a ball containing the perturbed hulls and continuity of finite convex hulls. Perturb the list to satisfy all the general position conditions. For each net point hitting some perturbed hulls, the corresponding original hulls have nonempty intersection. Choose any point in that intersection and drop unused net points. This transfers the bound to arbitrary lists. Rational weights use repeated labels. For arbitrary probability measures of finite support, approximate the weights by rational ones within total variation $1/(2R)$ and apply the bound at $2R$, enlarging the constant. $\square$
