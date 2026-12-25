# 1527　五维近三次上界的矩阵充分条件由秩六降至秩四

2026-12-25 UTC · 手册第 2 问 · [秩六的粗精度条件](1493_polynomial_logarithmic_error_at_a_five_dimensional_cut.md#main) · [名次跳步](1526_jumping_in_sorted_order_at_a_cut_with_lists_depending_on_the_other_marks.md#main) · [五维抽取和递归](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#main) · [English proof](#english)

<a id="main"></a>
## 1　足够的矩阵问题

考虑以下条件。给定 $\gamma>0$，存在 $K,B\ge1$，使任意 $M\ge2$ 行、任意有限列、**实秩至多四**的矩阵 $A$ 都有两端的实数表。每行至多 $K$ 项，每列至多 $K M^\gamma$ 项。对每个 $A_{ij}\ne0$，可以从第 $i$ 行的表和第 $j$ 列的表各取一项 $u,v$，满足
$$
                     |\log_2|A_{ij}|-u-v|\le M^B .                  \tag{1}
$$
使用的项可以逐位置变化。

**定理 1。** 若上述条件对每个固定 $\gamma>0$ 都成立，则对每个固定 $\xi>0$，五维任意有限点表的全部凸集都有大小 $O_\xi(R^{3+\xi})$ 的弱 $1/R$ 网。

这是充分条件。一般秩四上的 (1) 尚未证明。这里也没有从条件上界得出手册原问的紧阶。

## 2　拿已有的标记作消元支点

六行按相邻两行分块。一个切口的左侧行 $U$ 没有读数，右侧行 $V$ 有。左块标记 $A$ 之外还有两个标记 $B,C$。固定它们后，可以把 $U$ 换成一个在两标记上严格为零的线性函数。修正只用与两标记相应的两行，在 $A$ 和切口附近是相对小量。这使工作空间由六维变成四维。

固定一对标记就可以重做一次四维读数表。先前对读数排序后逐段递归的做法会给每对标记引入一套子问题。[按名次选门槛](1526_jumping_in_sorted_order_at_a_cut_with_lists_depending_on_the_other_marks.md#main)把这项代价去掉了。所有元组一起抽样，所用元组的长度仍是三。

<a id="english"></a>
# A rank-four matrix criterion for almost cubic weak nets in dimension five

**Abstract.** It suffices to approximate the logarithms of nonzero entries of rank-four matrices by sums drawn from a bounded row list and a column list of arbitrarily small positive power length. Polynomial additive error is allowed. This lowers the sufficient rank from six to four. Two marks already present in the piercing formula are used to annihilate two coordinates. The lists can depend on these marks because the cut is located by a jump in sorted order.

## 1. Hypothesis

Write $\mathcal L(p)$ for this property. For every $\gamma>0$ there are $K,B\ge1$ such that each real matrix of rank at most $p$ with $M\ge2$ rows and any finite number of columns has lists of real numbers on the rows and columns, of lengths at most $K$ and $K M^\gamma$ respectively. For every nonzero entry one can choose numbers $u,v$ from its row and column with
$$
                      |\log_2|A_{ij}|-u-v|\le M^B .                 \tag{1}
$$
The choices may depend on both indices. The property is weaker than the bounded multiplicative error condition of Note 1404.

**Theorem 1.** If $\mathcal L(4)$ holds then for every fixed $\xi>0$ all finite lists in $\mathbb R^5$ admit weak $1/R$-nets for convex sets of size $O_\xi(R^{3+\xi})$.

This is a reduction. We do not establish $\mathcal L(4)$ here.

## 2. Eliminating the other marks

Use the full-rank case of the five-dimensional construction of Notes 1391, 1395 and 1493. At a node let $n$ be the list size, $k$ the integer target size, and $r\ge n/k$ the ratio bound. If none of the original four recursive families reaches its threshold on the target, we have any required constant number of groups of size at least $c k$. The six homogeneous coordinates $F_0,\ldots,F_5$ are invertible linear forms on columns $v_p=(1,x_p)$. They are positive on the groups, and every adjacent ratio increases by at least $H$ from any group to any later one. Pair them as $(0,1),(2,3),(4,5)$. At most one cut needs attention. By reversing both orders if needed, its left row $U=F_u$ is unread, $u=1$ or $3$, and its right row $V=F_{u+1}$ has a positive reading $W\asymp c_V V$ from a bounded menu, within a fixed factor. All references and all three marks use distinct groups.

Denote by $A$ the mark of the pair ending at $u$, by $B$ the mark of the next pair and by $C$ the remaining mark. Reserve the run for $A$ and the cut as in Note 1526. For fixed $B,C$ we construct a nonzero linear form $G$ with
$$
        G(v_B)=G(v_C)=0,\qquad
        G(v_x)=U(v_x)(1+O(1/H))                                    \tag{2}
$$
throughout that run. Omit $v$ in the notation below. Take the following two forms $P,Q$ and order $D,E$ of the fixed marks:
$$
\begin{array}{c|c|c|c}
 u &(P,Q)&(D,E)&\text{positions of the working labels}\\ \hline
 1 &(F_2,F_4)&(B,C)&x<D<E\\
 3 &(F_0,F_4)&(C,B)&D<x<E .
\end{array}
$$
Use $G=U-\alpha P-\beta Q$ with the two zeros in (2). The denominator of the system is
$$
                      P(D)Q(E)-P(E)Q(D)
                          \ge (1-1/H)P(D)Q(E)>0.
$$
For every working $x$ the ratio $G(x)/U(x)$ is the quotient of two normalized determinants. In the numerator take the three rows $U,P,Q$ and columns $x,D,E$ in increasing order and divide by $U(x)P(D)Q(E)$. In the denominator take the two-row determinant above divided by $P(D)Q(E)$. This is expansion by the last two zero equations, with the same permutation on rows and columns. Every nondiagonal product is at most $1/H$ times the diagonal product, by removing inversions. Thus (2) follows, including the case with one fixed mark on each side. In particular $v_B,v_C$ are independent and $G$ is a form on the four-dimensional quotient by their span.

## 3. Readings computed before the target is known

Fix $0<\eta<1$ small. Perform the following preparation separately for every ordered pair of independent input columns $v_B,v_C$. Fix any coordinates on its quotient and denote by $w_p\in\mathbb R^4$ the images of all labels. They span. For sufficiently large $r$, take a sample of $O(r^3)$ of the labels that spans and hits every range
$$
                 \{p:L(w_p)L'(w_p)<0\}
$$
of size at least $n/r^2$, for linear forms $L,L'$. Such a sample exists by the bounded VC dimension of the ranges and the strong net theorem, adding four basis labels. This is an auxiliary sample for computing numbers only.

For every triple of independent sample vectors take its cofactor form. Evaluate the forms on all $w_p$ to give a matrix with $O(r^9)$ rows, of rank at most four. Apply (1) with $\gamma=\eta/10$, padding by repeated rows if necessary. Its column lists have length $O_\eta(r^\eta)$ and the error is at most $r^{B_0}/2$ for a fixed sufficiently large $B_0$.

To use these lists for any nonzero $G$ on the quotient, decompose it in the closed cone of its evaluation signs on the sample, imposing equality at zeros. The cone is pointed by spanning. Its section where the sum of the sign-adjusted evaluations is one is compact. Its vertices occur on at least three independent sample kernels. Thus $G$ is a sum of at most four positive multiples of signed cofactor forms. Outside fewer than $6n/r^2$ labels, no two summands disagree strictly in sign, by the sample property. At each remaining label with $G(w_p)\ne0$ a largest summand gives its magnitude within a factor four. Consequently $\log_2|G(w_p)|$ is read up to error $r^{B_0}/2+2$ by a column entry plus one of at most $4K$ common shifts, incorporating the coefficients of the summands. The same statement holds with one summand and no exceptions if appropriate. Empty or zero columns require no positive reading.

At every label with a positive $W$ subtract each column entry from $\log_2 W$. By (2) the resulting list gives
$$
                           t(x)=\log_2(V(x)/U(x))
$$
on the working groups up to one of at most $4K$ shifts and error at most $r^{B_0}$, increasing the lower cutoff on $r$ if needed. Fewer than $6n/r^2$ exceptions leave at least half of each group since $n/k\le r$ and $c$ is fixed. Exceptions may vary freely with $B,C$. The list construction itself used only the pair, the original node labels and the candidate $W$.

## 4. Counting and recursion

Use Proposition 2 of Note 1526. Each ordered triple has $O_\eta(r^{2\eta}\log(2r))$ ratios for this cut. Include the bounded menu for the other cut. For the reversed order invert the ratios when returning to the original order. On the successful $\Omega(k^3)$ triples the same fixed simplex of six references contains an output by Note 1387. In particular there is no recursive call indexed by a pair of labels. A strong net for simplices in the list of all outputs, with multiplicities, costs
$$
                        O_\eta(r^{3+2\eta}\log^2(2r)).
$$
We used the ratio of total records to successful ones and bounded VC dimension in fixed dimension. No assumption on $n$ in terms of $r$ is needed. Take $2\eta<\xi/2$.

For clarity, the induction is the original one with no extra sorted parts for the coarse tables. Set $p=3+\xi$. The four families of Note 1490, Section 3, have respectively the following upper bounds on their counts and factors multiplying the ratio:
$$
\begin{array}{c|c}
 (C b^5)^J & 2b^{-5J(1-\beta)}\\
 C a^e & C_1/a \quad (1\le e\le3)\\
 C a^D v^3\log^D(2v)&C_2/v\\
 C(av)^D w & C_3/w .
\end{array}
$$
Here $3/5<\beta<2/3$, and $a,v,w$ are partition parameters. The last family concerns the original accurate readings. Choose $b$ large, fix the separation and all required group counts and sample constants, and then take $J,a,v,w$ successively sufficiently large. The sum of the $p$-th powers of the ratio factors, with these counts, is less than $1/2$ since $5-5p(1-\beta)<0$ and $p>3$. The group count for the jump argument uses only $\eta,B_0,K$ and fixed slot counts. The constant $c$ subsequently obtained can be arbitrarily small, since the lower cutoff for active ratios is chosen last. Bounded ratios are covered by the classical weak-net bound and $n\le r^3$ by all labels. Concentration on a flat of dimension at most four costs $O(r^3\exp(C\sqrt{\log(2r)}))$ by the rank reduction in Note 1395. These bounds and the local cost above give the claimed induction. $\square$

In fact (1) was used only for cofactor rows from the projected sample against the labels in a quotient by two input columns. One may use that restricted version if the same preparation is available at each recursive node.
