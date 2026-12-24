# 1404　低秩矩阵的短乘积表，秩二的紧阶和凸集弱网的条件上界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [English proof](#english)

<a id="main"></a>

## 读法及当前边界

[乘积表的条件](1396_a_finite_matrix_condition_for_half_the_homogeneous_dimension_without_height_bounds.md#condition)给每行定长表、每列次幂长度的表，用两表中的一对数近似一项的绝对值。每项可单独选下标。[余子式](1397_cofactor_columns_and_disjoint_scale_sets_for_finite_rank_matrices.md#main)说明无须给任意多列做独立的假设。本文把数学结果与仍待证明的条件分开。

* 对秩至多二的所有矩阵，固定 $K$ 个行数值和任意固定近似因子 $C>1$ 后，[最坏所需列长](1399_the_sharp_list_size_tradeoff_for_all_rank_two_matrices.md#main)为 $\Theta_{K,C}(M^{1/K})$。这是矩阵问题的紧阶。
* [同向行](1398_finite_row_lists_from_positive_successive_differences_and_ordered_minors.md#main)和[同向列](1402_short_row_lists_for_arbitrarily_many_ordered_columns_via_interval_covers.md#main)都给出所需的表。后者允许任意多列。因而[非负秩三情形](1403_nonnegative_rank_three_evaluations_and_few_sign_errors_per_column.md#main)成立，这里指元素非负、普通实秩至多三。每列改变至多 $s$ 项的符号即可非负的情形有 $O_\xi(\sqrt{s+1}M^\xi)$ 的列长界，也允许事先作固定行符号调整和逐列换号。
* [一般秩的基准](1400_row_lists_for_arbitrary_fixed_rank_from_a_simplicial_partition_tree.md#main)仍有一个固定正幂。[逐行横档限制](1401_reading_affine_residuals_outside_a_short_list_of_horizontal_bins.md#main)进一步约束了秩三需要处理的深相消项。一般秩三至六都没有在本文中获得定长行表与任意小幂的列长同时成立的结论。
* 若秩至多 $d+1$ 的所有实矩阵都满足所需表长，则 $d$ 维凸集弱网上界为 $R^{\lceil(d+1)/2\rceil+o(1)}$，包括无位数限制的输入。本文没有据此提升任何维数的一般点集上界。[五维多项式位数条件下的近三次上界](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#main)不依赖这里的矩阵假设。

下文给出统一证明。第 1 至 5 节可单独阅读。第 6 节只引用 [1379](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的锥覆盖、抽取及基础弱网事实。[有限复算](../experiments/handbook_20261223/matrix_lists.py)检验小规模分段和数值比较。

<a id="english"></a>

# Short multiplicative lists for low-rank matrices and a conditional bound for weak nets

**Abstract.** Each nonzero entry of a real matrix is to be read, up to a constant factor in magnitude, as one number from its row times one from its column. For matrices of rank at most two with $M$ rows and up to $K$ numbers per row, the worst necessary column length is of order $M^{1/K}$ for fixed $K$. We also obtain constant row length and arbitrarily small positive powers of $M$ on the columns for ordered configurations and nonnegative matrices of ordinary rank three. We give a conditional application to weak nets for convex sets. The required general matrix estimate is open here even at rank three.

## 1. The question and a finite set of columns

Let $M\ge2$. A matrix $A$ has lists of lengths $(K,L)$ with accuracy $C\ge1$ if there are sets of positive real numbers $U_i,V_j$ with $|U_i|\le K$, $|V_j|\le L$, such that
$$
      A_{ij}\ne0\quad\Longrightarrow\quad
          C^{-1}|A_{ij}|\le uv\le C |A_{ij}|
             \quad\text{for some }u\in U_i,\ v\in V_j.
$$
Different entries can use different indices. Row and column scalings by nonzero constants are harmless. Any fixed accuracy factor can be improved to any given factor above one by multiplying column values by a fixed geometric mesh.

Write $\mathcal C(p)$ for the following assertion. For each $\gamma>0$, there are $K,C$ depending only on $p,\gamma$ such that every real matrix of rank at most $p$ with $M$ rows and any finite number of columns has lists of lengths $(K,CM^\gamma)$ with accuracy $C$.

It suffices to test a single finite set of columns for each spanning set of row vectors $a_1,\ldots,a_M\in\mathbb R^r$, $1\le r\le p$. These are the cofactor queries
$$
                     B_{iJ}=\det(a_i,a_{j_1},\ldots,a_{j_{r-1}})
$$
for increasing tuples $J$. For any query $x\ne0$ consider the closed cone of its evaluation signs, imposing equality at zeros. It has no line by spanning. The sum of the sign-adjusted rows is strictly positive on its nonzero vectors. At height one for this sum, the section is a compact polytope whose vertices have at least $r-1$ independent zero rows. Thus $x$ is a nonnegative combination of at most $r$ signed cofactor vectors in the cone. It follows that
$$
                  |a_i\cdot x|=\sum_{l=1}^{r'}\lambda_l|B_{iJ_l}|
             \qquad (r'\le r,\ \lambda_l>0)
$$
for all $i$ simultaneously. Taking a largest term and the union of the scaled column lists costs at most a factor $r$ in accuracy and column length. The converse holds since $B$ has rank at most $r$. This also proves that the row lists can be prepared before seeing the columns.

## 2. Sharp tradeoff in rank two

**Theorem.** For matrices of rank at most two, fixed row length $K\ge1$ and fixed accuracy $C>1$, the minimum sufficient column length in the worst case is $\Theta_{K,C}(M^{1/K})$.

**Upper bound.** In a generic basis normalize the nonzero rows to $(1,t_i)$, restoring absolute row factors at the end. It suffices to read constants and $|t_i-y|$ up to column factors. Merge equal parameters. Split their sorted list into $B=\lceil M^{1/K}\rceil$ consecutive pieces as equally as possible, omitting empty pieces, and repeat to depth $K-1$. Then each remaining piece has at most $B$ entries. Give each row the number one. In each of its pieces after a split, with endpoints $a,b$, store the smaller distance to an endpoint if positive. This uses at most $K$ numbers.

At each split continue only in the unique piece, if any, whose closed span contains $y$. For every other piece with nearer endpoint $z$ to $y$, put the nonzero values among $|y-z|, b-a$ in the column list. Include one in the column. In
$$
                    |t_i-y|=|y-z|+|t_i-z|
$$
the second term when positive is either stored in the row or between $(b-a)/2$ and $b-a$. The larger of the available estimates for these terms is within a factor two of the sum. Store the remaining at most $B$ distances directly. This costs at most $1+2(K-1)B+B$ numbers. Multiplying each column entry by a fixed geometric mesh of $[1/2,2]$ permits any factor $C>1$.

**Lower bound.**

Take $B=\lfloor M^{1/K}\rfloor\ge2$ and a complete $B$-ary tree of depth $K$. Number the edges from zero in order of depth, respecting sibling order. Put $E=1+\log_2 C$, choose an integer $T>2BE+4$ and put $H_e=T2^{m(e)}$ for edge number $m(e)$. Give leaf $i$ the coordinate $t_i=1+\sum_e 2^{-H_e}$ over its path edges. Pad by repeated rows. Take the differences $t_i-y$ for a column at zero and one column per internal node $p$ at a leaf coordinate in its last child. The first column has entries in $[1,2]$. For any nonlast child edge $e$ of $p$ the absolute differences below it in column $p$ are within factor two of $2^{-H_e}$. After the common prefix cancels, the total absolute tail is at most $\sum_{m>m(e)}2^{-T2^m}<2^{-H_e}/2$.

Pass to base-two logarithms of the lists. Below $e$ each row must hit the union of closed radius-$E$ intervals about $-H_e-v$ for $v$ in the log list of column $p$. Start with the analogous requirement at the zero column with exponent zero. At any node reached by descent there are at most $K$ previous requirements. Their centers form a list $W$ of size at most $KL$.

For each nonlast child whose requirement meets any old one, choose a witnessing pair $v,w$ with $w\in W$ and $|H_e+v+w|\le 2E$. Join that pair in a bipartite multigraph with edge label $e$. A cycle would cancel the vertex terms by alternating summation. The signed sum of distinct $H_e$ would have absolute value at most $2BE<T$, impossible since the largest power of two exceeds the sum of its predecessors. This also excludes parallel edges.

Thus at most $(K+1)L-1$ children conflict. If $B>(K+1)L$, one can descend at each step through a nonlast child whose requirement is disjoint from all previous ones. The resulting leaf needs $K+1$ row entries, a contradiction. This proves $L\ge B/(K+1)$ and completes the proof. $\square$

## 3. Ordered rows or columns

We say a sequence of vectors in dimension $r$ is ordered here if all increasing full determinants have the same strict sign. We allow reordering and nonzero rescaling first. If either the row vectors or the column vectors of a factorization are ordered, then for each integer $h\ge1$ row lists of length $O_r(h)$ and column lists of length $O_r(hM^{1/h})$ suffice, at factor $r$. The case $r=1$ is immediate.

**Positive differences.** Reserve the first $r-1$ rows as anchors and handle them directly. Small lists are immediate. Choose a basis of linear forms such that the common kernel of the first $j$ is spanned by the first $r-j$ anchors. The leading $j$ forms evaluated at increasing $j$-tuples of the remaining rows have determinant proportional to the full determinant with these anchors prepended. Choose signs successively to make all leading minors positive. Divide each row by its first value, remembering that factor for its row list.

It now suffices to have positive consecutive leading minors and first column one. Replace every nonconstant column by its forward difference divided by the forward difference of the second column, which is positive. A consecutive leading minor of size $j$ in the new table equals the corresponding original minor of size $j+1$ divided by the product of the $j$ normalizing differences. This follows by subtracting consecutive rows from bottom to top. Starting with the normalized evaluations $h_0$ of any query, iteration gives
$$
          h_{j+1}(i)=\frac{h_j(i+1)-h_j(i)}{w_{ji}},
          \qquad w_{ji}>0,\qquad 0\le j\le r-2 .
$$
Here the weights are independent of the query and $h_{r-1}$ is constant. Each $h_j$ has at most $r-1-j$ sign changes ignoring zeros, since successive opposite signs force a difference of their new sign somewhere in between.

Call an interval good if the differences internal to it at each level have a single weak sign. Each absolute difference sequence there is monotone. Starting from its smaller end, its values equal the endpoint value plus the positive weighted sums of the absolute differences at the next level. Substitute recursively, obtaining a sum of at most $r$ terms, each a coefficient determined by the row data and the choices of ends times one actual absolute endpoint value. Include all nonzero coefficients for all $2^r$ possible choices in the row list, with the original normalizing factor. Store the at most $r$ actual nonzero endpoints in the column list. A largest term suffices.

Split into $B=\max(2,\lceil M^{1/h}\rceil)$ equal consecutive parts up to rounding, repeatedly to singletons. A row lies in only $O(h)$ nodes. For each query split only bad nodes. There are at most $r(r-1)/2$ of these per level by the sign-change bound, so the number of good terminal nodes is $O_r(hM^{1/h})$. This proves the assertion.

**Ordered columns.** Use the normalized positive differences from this construction on the columns, handling the bounded number of anchors directly in each row. Short tables are immediate. In every row, whenever consecutive nonzero differences at one level have opposite signs, cut after the earlier starting index. There are at most $r(r-1)/2$ cuts per row. Every interval between its cuts, and every subinterval thereof, has a single weak sign at each internal difference level. Collect all cuts over the rows, making at most $P=1+Mr(r-1)/2$ pieces.

For $B=\max(2,\lceil P^{1/h}\rceil)$ split the ordered pieces into at most $B$ equal parts up to rounding, recursively to singletons. The depth is at most $h$. At each node use a balanced binary tree on its children. Store all prefixes and suffixes of each binary subtree, taking whole children. Include singletons. Each piece belongs to $O(B)$ such intervals at each level since the sizes of the binary ancestors sum to $O(B)$. A contiguous run of whole children can be expressed with at most two intervals by splitting at the lowest common binary ancestor of its endpoints. Thus any interval of pieces is a disjoint union of at most $2h+1$ stored intervals. After its boundaries have separated, each remaining boundary costs just one prefix or suffix per level.

In each row decompose its own sign intervals this way. For every resulting block store in that row the at most $r$ positive absolute endpoint values used by the positive expansion above. In each column store the coefficients for all choices of ends on every stored interval containing it, restoring the column factor. The bounds follow since the expansion is a sum of at most $r$ nonnegative terms and its largest term suffices. $\square$

## 4. A general bound by simplicial partitions

For integers $e\ge2,h\ge1$, matrices of rank at most $e+1$ admit row lists of length $1+(e+1)(h-1)$ and column lists of length $O_{e,h}(M^{1-1/e+1/(eh)})$, at factor $2(e+1)$. The row lists can be chosen before the columns are known.

Normalize the nonzero rows to $(1,p_i)$ in a generic chart, restoring row factors at the end. Pad coordinates if necessary. For row points in general position set $B=\lceil M^{1/h}\rceil$. Apply Matoušek's simplicial partition theorem, in the form of [Rubin, Theorem 2.8](https://arxiv.org/pdf/2104.12654#page=11), at nodes with more than $B$ points up to depth $h-1$. A node of size $n$ has at most $B$ children with at most $4n/B$ points each, each enclosed in a simplex. At most $c_e B^{1-1/e}$ simplices have both strict signs for any one affine functional. Resolve any multiple membership by retaining one child per point.

Give each row one and its positive barycentric coordinates in the child simplices on its path. For a query $f$, at any visited node list the nonzero absolute vertex values of the uncut children. The absolute affine evaluation is a nonnegative sum there, so its largest term suffices within factor $e+1$. Descend only into crossed children. At leaves list the actual nonzero magnitudes. At depth $j$ at most $(c_eB^{1-1/e})^j$ nodes are visited. Each costs $O_{e,h}(B)$ column entries since even a final leaf has at most $4^{h-1}B$ rows. Summing proves the bound.

For arbitrary rows and a finite set of columns perturb to general position while changing all original nonzero magnitudes by at most a factor two. To handle all columns with one choice of row lists, first do this for the finite cofactor queries of Section 1 in the original row span. Improve the accuracy factor to two by multiplying column entries by a fixed geometric mesh. Then transfer to every query by the same-sign decomposition in Section 1, costing at most a factor $e+1$ in length and accuracy on the column side. $\square$

## 5. Ordinary rank three and signs

**Nonnegative matrices.** For a nonnegative real matrix of ordinary rank at most three, row lists of length $O(h)$ and column lists of length $O(hM^{1/h})$ suffice within a constant factor, for every integer $h\ge1$. No assumption on nonnegative rank is made.

Work in the row span. Ranks at most two follow from Section 2. In rank three the cone of queries $K=\{x:a_i\cdot x\ge0\ \forall i\}$ contains no line. For the nontrivial cone take its compact section by $(\sum_i a_i)\cdot x=1$. At most two extreme points are immediate. Otherwise the vertices of the polygon in cyclic order have strictly same-signed increasing triple determinants, since no three vertices are collinear and the section misses the origin. Apply Section 3 to these columns. Every query in the cone is a nonnegative combination of at most three such vertices. List their scaled column values, retaining a largest summand at each row at cost at most three in accuracy. This works simultaneously for the whole cone. $\square$

**A small number of sign errors.** After fixed sign changes on rows and individual sign changes on columns, allow at most $s$ negative entries in each column. For every $\xi>0$ we obtain constant row length and column length $O_\xi((s+1)^{1/2}M^\xi)$ at a fixed accuracy factor.

For $s=0$ use the nonnegative case. Remove zero rows, normalize by positive scalars to first coordinate $1$ or $-1$ in a generic chart and treat the two groups separately. The negative set in each is an open halfplane trace. If there are at most $s$ rows apply Section 4 directly with $e=2$. Otherwise use Matoušek's planar shallow partition theorem as stated in [Mulzer and Werner, Theorem 2.1](https://arxiv.org/pdf/1201.2267#page=2) with parameter $s$. For each of the $O((1+M)^3)$ traces choose a strict separating nonvertical line, shifting off all zeros and tilting slightly. These choices persist under a simultaneous perturbation to general position for the partition only. Use separate partitions for upper and lower halfplanes. Parts have size $s$ except for a possible smaller last part. At most $O(\log(2M))$ parts meet any corresponding negative set. Indeed the boundary crosses the triangles of partially met parts, and at most one full-sized part can be contained. Call the parts met by the negative set bad.

Fix $0<\eta<\min(1/2,\xi/3)$. Independently color the parts with $\lceil M^\eta\rceil$ colors. For a fixed trace and good part, collision with a bad part has probability $O(M^{-\eta}\log(2M))$. With $\lceil12/\eta\rceil$ independent colorings a union bound over all $O((1+M)^4)$ requirements gives simultaneous success for large $M$, meaning each good part avoids all bad colors in at least one coloring. Small $M$ is absorbed by constants.

Apply the nonnegative case to each color class for each coloring with $1/h\le\eta$, using the original rows. For a given query include only the lists from classes without bad parts. Together these cover the good parts at cost $O_\eta(M^{2\eta})$. For the bad parts use Section 4 with $e=2$ on each part, at total cost $O_\eta(s^{1/2+\eta}\log(2M))$. Each row belongs to a bounded number of parts and color classes. This proves the bound. $\square$

## 6. Conditional application to convex sets

Fix $d\ge2$. Put $D=d+1$, $b=\lceil D/2\rceil$ and $R=1/\varepsilon\ge2$. A weak net must meet the hull of any $k=\lceil n/R\rceil$ labels in a list of $n$ points in $\mathbb R^d$. Write $f_d(R)$ for the supremum of the minimum size over all nonempty lists. We use [the preceding proof on weak nets in high dimensions](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md), denoted by I.

**Conditional theorem.** If $\mathcal C(D)$ holds, then for every $\xi>0$
$$
                            f_d(R)\le C_{d,\xi} R^{b+\xi}.
$$
In dimension five this would give a nearly cubic bound for arbitrary real inputs. Even this implication does not identify the sharp order asked for in [Problem 2 of the handbook](https://arxiv.org/pdf/1702.03676#page=21).

**Preparing the lists.** Fix $\zeta>0$ with $6\zeta<1$ and $8\zeta(b-1)<\xi$. Use $\gamma=\zeta/(2D)$ in the matrix hypothesis. Let $v_j=(1,x_j)$ be the homogeneous columns. Apply I, Lemma 3 to the space of linear forms $F$ in dimension $D$, with tests $F\mapsto F(v_j)$ and resolution $s=R/\rho$ for a small fixed $\rho>0$. The polynomial function spaces have growth exponent $D$. The union of the cone generators has size $O_D(s^D\log^{7D+7}(2s))$. Evaluate the generators on the columns, obtaining a matrix of rank at most $D$ with $O_{D,\rho}(R^{2D})$ rows. Pad with zero rows if needed.

For each $F$ choose a cone containing it and a nonnegative combination of its at most $B_D$ generators. Except on at most $\rho n/R$ labels the absolute value of $F$ is the sum of their absolute contributions, by I, equation (4). Thus each positive $F(v_j)$ there can be read within a fixed factor $C_0$ as
$$
                      \theta_F W_F(j),\qquad W_F(j)\in V_j,
$$
by retaining a largest contribution and using the matrix lists. There are at most $B_D K$ possible units $\theta_F$ for a given $F$, each equal to a generator coefficient times an entry of its row list. Neither this number nor $C_0$ depends on $\rho$. The column length is at most $T=O_{d,\rho,\zeta}(R^\zeta)$.

**Ordered groups.** Assume general position first. For every heavy list of $k$ labels use the full-space part of I, Lemma 4 with large fixed separation $H$ and a sufficiently large fixed number of groups. This gives invertible linear coordinates $F_0,\ldots,F_{D-1}$ positive on all groups. Each adjacent ratio $S_i=F_i/F_{i-1}$ grows by a factor at least $H$ from any group to any later one. Each group has size at least $c_0 k$.

First choose $H$ in terms of $C_0,D$, then enough groups for a finite selection among $(B_D K)^D$ vectors of units. Only after obtaining $c_0$ fix $\rho<c_0/(2D)$. Delete the exceptional labels for all $D$ forms, retain a most frequent vector of units in each group, and keep sufficiently many groups with a common vector. Every remaining group has size at least $ck$, with $c>0$ fixed. The indices within column lists remain free to vary by label.

**Scalar choices.** For each label record all ratios of two entries in its column list. Sort all records together and split into at most $v=\lceil R^{6\zeta}\rceil$ equal parts up to rounding. Retain the two extremes of each nonempty part. On the distinct original labels of each part take a recursive net at threshold $\lceil ck/2\rceil$, skipping undersized parts. If the target hull is missed, the valid ratios for any one neighboring pair in any one retained group cannot all belong to the same part. Hence a recorded extreme is between their smallest and largest values.

**A common simplex.** Pair consecutive rows, leaving the last as a singleton when needed. Each block has one variable mark in a designated group. In a pair take one fixed reference before the mark and one after, each in a different group. For a singleton use one fixed reference after the mark. Allocate the slots in block order. Reserve an extra group at each cut between blocks.

For neighboring marks $A,B$ of successive blocks with cut between rows $j-1,j$, use as possible coefficient ratios
$$
                  \frac{u}{w}\,z,\qquad u\in V_A,\quad w\in V_B,
$$
where $z$ ranges over the recorded extremes. There are at most $2vT^2$ choices. Choose $u=W_{F_{j-1}}(A)$ and $w=W_{F_j}(B)$, and choose $z$ bracketed by the valid ratios of readings for $F_j/F_{j-1}$ in the extra group. The units cancel. The result is within a factor $C_0^4$ of
$$
                       \frac{F_{j-1}(A)}{F_j(B)}\,s_j
$$
for some $s_j$ between the extreme true ratios in the extra group.

Take the first coefficient to be one and use the successive ratios just chosen. Write $X$ for the positive sum of the marks. In each row normalize by the contribution of its own mark. The ratio of successive normalizers is the true adjacent ratio at that mark within a pair and is within the indicated factor of $s_j$ at a cut. A mark has value one on its block, and moving away from that block costs a factor at least $H/C_0^4$ at each step. A reference has its maximum on its assigned row, with the same decay. Thus $X$ has all normalized coordinates between one and two for large $H$. Divide each row further by the corresponding coordinate of $X$ and scale the reference columns to diagonal one. The resulting matrix is $I+E$ with maximum absolute row sum of $E$ less than $1/4$. Its inverse sends the all-ones vector to a positive vector since the inverse differs from $I$ in this norm by at most $1/3$. After affine normalization every successful output lies in the fixed simplex of the references.

**Counting.** Evaluate all the ratio choices on all ordered $b$-tuples of labels, keeping multiplicity. At least $(ck)^b$ tuples supply an image in this same simplex. A strong net for simplices on the list of images costs
$$
         O_{d,\zeta}(R^b (2vT^2)^{b-1}\log(2R))
             = O_{d,\zeta}(R^{b+8\zeta(b-1)}\log(2R)).
$$
Use all labels for $n\le R^b$ and the classical weak-net theorem for bounded $R$. Otherwise $k$ is sufficiently large for the extraction when $R$ is large. Each child has at most $nT^2/v+1$ distinct labels and ratio at most $C' R^{1-4\zeta}$. The sum of the inductive costs as a fraction of the claimed bound is
$$
                      O_{d,\xi}(R^{6\zeta-4\zeta(b+\xi)})=o(1)
$$
since $b\ge2$. The local cost is also of smaller order. This proves the bound by induction on $n$. The finite empty-intersection argument of I, Section 12 transfers the bound to arbitrary lists. $\square$
