# 1565　平移幂的近似秩给出任意有限表的矩形划分界

2026-12-25 UTC · 手册第 2 问 · [混合导数](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english) · [取整格子上的秩下界](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md#main) · [English proof](#english)

<a id="main"></a>
## 1　不需要事先给定连续参数

设 $F$ 为任意有限实矩阵，$|F_{ij}|\le T$，$T\ge2$。固定整数 $m\ge1,r\ge m+1$ 和常数 $C_0\ge0$。对每一行和每一列分别使用 $m+1$ 个等距平移量，取遍区间 $[-T,T]$ 的两端及中间的网格点。假设
$$
                         (F_{ij}+b+t)^m
$$
在行 $(i,b)$ 和列 $(j,t)$ 上与某个秩至多 $r$ 的实矩阵逐项相差至多 $C_0$。写
$$
                  s=\max\left\{j\ge0:\binom{j+m+1}{m}\le r\right\}.
$$

**定理。** 任给两侧的概率、$\xi>0$ 和 $0<\delta<1$，有 $O_{\xi,\delta}(T^{s+\xi})$ 个两两不交的矩形覆盖至少 $1-\delta$ 的乘积概率。在每个矩形内有一项行函数与一项列函数，它们之和与 $F$ 的误差逐项至多 $L=\max(1,C_m C_0/T^{m-1})$。这里 $C_m$ 只依赖 $m$。特别地，精确情形或 $m\ge2$ 且 $T$ 充分大时可以取一。其他常数也可依赖 $r,m,C_0$。若误差为零，原假设中可逐行逐列任取 $m+1$ 个不同平移量。

更强的形式给出完整划分的矩形质量幂和界。结论对任意实表成立，既不使用输入位数，也不要求行列的给法属于光滑函数族。

## 2　从局部到一致估计

用混合差的最大绝对值 $W$ 度量每个子表。减去一行一列的影响并除以 $W$，平移幂的允许误差降为 $O(W^{-m})$。因此当 $W$ 趋于无穷时，可用固定维数内两份点集的内积作极限。极限测度可能落在任意细的集合上。先各选一个带正质量的最低维解析子流形，其内任何非零解析函数的零点集都没有质量。平移幂的秩约束由此延伸到两张流形的积上。

在乘积中找混合秩局部恒定的区域，用 [局部定理](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english) 只划分其中一小块。其余部分本步原样保留。每一份极限测度有自己的可用倍率，不能默认一开始就有统一的邻域。为此选倍率时，把留在外面的两块所增加的熵也计入，使一次划分的熵严格小于混合差的平均对数降幅乘以 $s+\xi$。再用紧性取统一的正余量。最后用略小于一次的质量幂求和，允许各条分支在不同深度结束。

<a id="english"></a>
# A uniform partition bound from the rank of translated powers

**Abstract.** For arbitrary finite arrays, an entrywise approximation of a translated power by a bounded-rank matrix controls the number of rectangles needed to approximate the original array by separate row and column terms. We obtain a bound for every product measure with no assumptions on the lengths, coordinates or regularity of the lists. A compactness argument uses a positive portion of a limiting product at each step and charges the entropy of all remaining pieces as well.

## 1. The statement

Let $m\ge1$ and $r\ge m+1$ be integers, $C_0\ge0$, and put
$$
             s=\max\left\{j\ge0:{j+m+1\choose m}\le r\right\}.
$$
For $T\ge2$ let $F$ be a nonempty finite matrix with $|F_{ij}|\le T$. Write $D=\{-1+2l/m:0\le l\le m\}$. Suppose there is a matrix of rank at most $r$ differing by at most $C_0$ in each entry from
$$
                   \big[(F_{ij}+b+t)^m\big]_{(i,b),(j,t)},
                         \qquad b,t\in T D.                         \tag{1}
$$
As in [Note 1564](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english), let $\omega$ denote the maximum absolute mixed difference on a rectangle. In the exact case one can use arbitrary sets of $m+1$ distinct shifts on each fiber by interpolation.

**Theorem 1.** Put $L=\max(1,C_m' C_0/T^{m-1})$ for a sufficiently large constant $C_m'$ depending only on $m$. For every $\xi>0$ there are $0<a<1$ and $C<\infty$, depending only on $\xi,m,r,C_0$, with the following property. Give the row and column sets arbitrary probability measures and let $\mu$ be their product. There is a disjoint partition into rectangles $Q$ satisfying
$$
              \omega(F|_Q)\le L,\qquad
              \sum_Q\mu(Q)^{1-a}\le C T^{a(s+\xi)}.                  \tag{2}
$$
For $0<\delta<1$, at most $C'\delta^{-(1-a)/a}T^{s+\xi}$ of the rectangles suffice to cover mass $1-\delta$. On each such rectangle $F$ is within $L$ of a row function plus a column function. The functions may depend on the rectangle.

The mass assertion follows by sorting the masses. With $S=\sum_Q\mu(Q)^{1-a}$ the $l$-th mass is at most $(S/l)^{1/(1-a)}$. Sum this estimate beyond a cutoff and use (2). The assertion on separate functions follows by subtracting the mixed difference based at a corner. In particular $L=1$ in the exact case and also for all sufficiently large $T$ if $m\ge2$. When $m=1$, arbitrary bounded noise need not permit unit accuracy. Zero mass labels can always be put in singleton rectangles of mass zero.

## 2. Limits of submatrices at large oscillation

Take an arbitrary submatrix, keep the original names of its indices and choose a base row and column denoted by $0$. For $W=\omega(F)$ on that submatrix, $W>0$, put
$$
       A_{ij}=(F_{ij}-F_{i0}-F_{0j}+F_{00})/W,\qquad |A_{ij}|\le1 .
$$
For $b,t\in D$ the matrix $[(A_{ij}+b+t)^m]$ has a rank at most $r$ approximation with entrywise error at most $C_m C_0 W^{-m}$. Indeed, in (1) use the new shifts
$$
                -F_{i0}+Wb,\qquad -F_{0j}+F_{00}+Wt
$$
and divide by $W^m$. The shifts have absolute value at most $6T$ since $W\le4T$. Lagrange interpolation on $TD$ gives bounded coefficients depending only on $m$, and the two operations multiply the approximating matrix on the two sides without increasing its rank. This uses the original matrix every time, so errors from earlier normalizations do not accumulate.

Taking the coefficient of $b^{m-1}$ at $t=0$ by interpolation and dividing by $m$ gives a matrix $A'$ of rank at most $r$ within $O_m(C_0 W^{-m})$ of $A$. Along any sequence with $W\to\infty$ we may assume $|A'_{ij}|\le2$. Write $A'_{ij}=x_i\cdot y_j$ with both vectors in $[-2,2]^r$. In fact choose a largest absolute minor of order the actual rank. Each row is a combination of its rows with coefficients at most one in absolute value by row replacement. Use the coefficients and the entries of the basis rows and pad by zero. The zero matrix is immediate.

For arbitrary product probabilities on the submatrices, pass to weak limits of the two probability measures in these fixed cubes. Write $X,Y$ for their supports. Then
$$
                     \rho_m(x\cdot y \text{ on } X\times Y)\le r.    \tag{3}
$$
Each finite selection of support points can be approached simultaneously by labels since every open neighborhood has positive limiting mass. Repetitions are permitted. On those labels take limits of the approximations at shifts in $D$ and use vanishing of all minors of size $r+1$. Interpolation supplies the remaining translates.

## 3. A positive part of the limiting product

For each limiting probability choose a connected embedded real analytic coordinate patch of least dimension carrying positive mass. The ambient space is an initial choice. We use open connected coordinate domains, and include single points as zero-dimensional patches. Restrict the measure to this patch. A nonzero analytic function in its coordinates has a zero set of restricted measure zero. Indeed at each zero there is a derivative vanishing there with a nonzero first derivative, by taking a derivative of one order less than the first nonzero Taylor term. The analytic implicit function theorem and countably many charts cover the zero set by lower dimensional analytic patches. Minimality gives the assertion. On any finite product of the chosen domains with the corresponding restricted product measures the assertion remains true. Fix one variable at a value giving a nonzero slice on the other variables and apply induction and Fubini.

Let $f$ be the inner product in the coordinates of the two patches. Every finite determinant expressing (3) with $r+1$ row and column indices and fixed translates is analytic in the patch coordinates, and zero almost everywhere for the restricted product. It therefore vanishes everywhere. Thus $\rho_m(f)\le r$ on this entire product. By [Proposition 1 of Note 1564](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english), the maximum rank of $f_{xy}$ is at most $s$. It is attained almost everywhere on this product for the restricted measures, by using a nonzero minor of maximal order, or everywhere in the rank zero case.

Pick such a point in the support of each restricted measure in coordinates. The mixed rank is constant near this pair. By [Theorem 3 there](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english), with exponent allowance $\xi/4$, there are small patch neighborhoods in which the two measures have positive mass and all pairs of finite lists can be partitioned into at most $C_* H^{s+\xi/4}$ rectangles with $\omega(f)\le 1/(2H)$, for every $H\ge2$. The constant and the neighborhoods are fixed before $H$.

Take compact subsets of these neighborhoods of positive mass in the original cubes. For any fixed $H$ use open thickenings small enough that replacing a vector in each thickening by a vector in the respective compact subset changes the inner product by at most $1/(16H)$. For all sufficiently late finite tables, the sets of labels in the two thickenings have product probability at least a fixed $p_0>0$ independent of $H$. This follows from the open-set inequality for weak convergence. The required starting index may depend on $H$. Combining the replacement error and $|A-A'|\le1/(16H)$ for late tables with the four terms of a mixed difference gives a rectangle of mass at least $p_0$ partitioned into at most $C_* H^{s+\xi/4}$ parts with oscillation of $F$ at most $W/H$.

## 4. A uniform decrease

Write $p=s+\xi$. A step splits a product into a chosen rectangle and its complement, the latter written as at most two rectangles. Partition the chosen rectangle further as in Section 3. Assign a factor $d_l=H$ to its children and $d_l=1$ to the complementary children. For the resulting probabilities $q_l$, measured in the parent, we have $\omega_l\le W/d_l$.

We claim that there is an integer $K\ge2$ such that at any submatrix of oscillation $W\ge K$, under any product probability, such a step exists with at most $K$ children, $2\le H\le K$, and
$$
              -\sum_l q_l\log q_l-p\sum_l q_l\log d_l\le-1.          \tag{4}
$$
Here and below zero probability terms are zero. If no such $K$ exists, take failures for integers $K$ tending to infinity, so $W\to\infty$. Apply Sections 2 and 3. If the chosen rectangle has probability $u\ge p_0$, the left side of (4) is at most
$$
             \log 3+u\big(\log C_*-(3\xi/4)\log H\big).
$$
Indeed the entropy of the initial three parts is at most $\log 3$, and conditional entropy within the selected part is at most the log of its child count. Choose a fixed integer $H$ large enough to make the display less than $-1$ for every $u\ge p_0$. The number of children and this $H$ eventually fit the failing bounds, a contradiction.

For a small fixed $0<a<1/2$, uniformly in these steps,
$$
                    \sum_l q_l^{1-a}d_l^{-ap}\le 1-a/2.             \tag{5}
$$
At zero the value is one and its derivative in $a$ is the left side of (4). Second derivatives for $0\le a\le1/2$ are bounded in terms of $K,p$, since $q^{1/2}|\log q|^2$ is bounded.

## 5. Summing through the partition

Give a rectangle of probability $u$ and oscillation $W$ the weight
$$
                       u^{1-a}\max(1,W)^{ap}.
$$
Above or at $K$ the total weight of the children is at most that of the parent by (5), since $W/d_l\ge1$. Conditional on a positive mass rectangle the measure is still a product. Discard zero mass labels first. No child can then be the full parent: it would either have to decrease its oscillation or violate (4). The finite recursion terminates.

At $W<K$ we need only a bounded number of rectangles of oscillation at most $L$. On the original table (1), take the coefficient of $b^{m-1}$ at $t=0$ by interpolation and divide by $m$. This gives an approximation $B$ to $F$ of rank at most $r$ with entrywise error $O_m(C_0/T^{m-1})\le L/8$, using the choice of $C_m'$. On a terminal rectangle center $B$ by row and column subtraction. Its entries are bounded by $K+L$, and its rank is at most $r$ since centering is multiplication on the two sides. Factor the centered matrix as in Section 2 after division by $K+L$. Split the resulting bounded row vectors by a fixed mesh of diameter at most $1/(8r(K+1))$ in maximum norm. Two such row vectors in the same part paired with the difference of any two column vectors give an absolute value at most $1/(2(K+1))$. Restoring the factor $K+L$ gives mixed differences at most $L/2$ since $L\ge1$. Thus the mixed differences of $F$ are at most $L$ within the resulting rectangles.

Splitting into a bounded number of children changes the sum of masses to power $1-a$ by at most a bounded factor. The original weight is at most $(4T)^{ap}$. This proves (2). $\square$
