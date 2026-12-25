# 1538　有界次空间曲线的带权分解，每行只去一个低次曲面点块

2026-12-25 UTC · 手册第 2 问 · [带权秩](1534_weighted_rank_with_unequal_incidence_degrees_and_row_costs.md#main) · [直线分解](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#main) · [曲线上的方程空间](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#main) · [English proof](#english)

<a id="main"></a>
## 1　对指定关联作分解

在三维实空间取带权点，最大原子质量 $w$，总质量 $M\le1$。每行只列一条次数至多 $D$ 的不可约复代数曲线上的一些相异实光滑点。任意两个点至多共同出现在 $L$ 行，同一点至多在同一条曲线上被列入 $L$ 次。曲线可相切。$0<\delta\le1$，$0\le\alpha\le1$，$w\le c_D\delta$。

**定理。** 能把部分点分入互不相交的块，每块在某个次数至多 $16D^2$ 的非零实多项式的零集上。每行 $i$ 分给至多一个块 $B(i)$，另有只在本行登记的点列 $E_i$，满足
$$
 \begin{aligned}
          &\mu(S_i\setminus(B(i)\cup E_i))<\delta,\\
          &\sum_i(\mu(E_i)/\delta)^{1+\alpha}
                \le C_{D,L} M\left(\delta^{-1-\alpha}
                                       +w^2/\delta^4\right).
 \end{aligned}
$$
若行被分给某块，该块的方程包含整条曲线。还可以要求这份方程在块中每点被用到的至少 $16D^3+2$ 条不同曲线上都恒零。这里的块在本次分解内不重复计点，行自己的点列可以重叠。质量前的 $M$ 用来支持分块后再做一次分解。

证明把[低次方程的传递](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#main)替换到[直线的带权删点](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#main)中。局部多项式的限制不必在任意少数位置上恰好满秩。只需任意 $DT+1$ 个位置能确定限制，再把局部空间扩充到所需的维数。

<a id="english"></a>
# A weighted decomposition for rich space curves with bounded pair multiplicity

**Abstract.** We assign each rich algebraic space curve to at most one block of a disjoint collection of points on bounded-degree surfaces. Each curve may also use a private sublist. A power-sum estimate charges these sublists to the total input mass. Only the designated points on a curve need to be used.

## 1. Statement

The labels are distinct points of $\mathbb R^3$ with positive masses of sum $M\le1$, each at most $w$. Each row $S_i$ is a subset of the labels on an irreducible complex algebraic curve $C_i$ of degree at most $D$, smooth on this subset. Each pair of distinct labels occurs together in at most $L$ rows. At a given label the same curve can occur in at most $L$ incident rows. Use positive integers $D,L$, and let $0<\delta\le1$, $0\le\alpha\le1$.

**Theorem 1.** Put $B=16D^2$. If $w\le c_D\delta$ for a sufficiently small positive $c_D$, one may choose disjoint blocks of labels, each on the zero set of a nonzero real polynomial of degree at most $B$. Each row is assigned to at most one block $B(i)$, using the empty set for no assignment, and is given a private sublist $E_i\subseteq S_i$. Then
$$
                 \mu(S_i\setminus(B(i)\cup E_i))<\delta,               \tag{1}
$$
$$
     \sum_i(\mu(E_i)/\delta)^{1+\alpha}
       \le C_{D,L} M\big(\delta^{-1-\alpha}+w^2/\delta^4\big).          \tag{2}
$$
The equation of a block vanishes identically on every curve assigned to it. At each point of the block it vanishes identically on at least $DB+2$ distinct incident curves.

The assertions about entire curves are additional to (1), which concerns just the designated incidences. The sets $E_i$ may overlap one another and other blocks.

## 2. Interpolation with repeated pairs

By [Bézout's inequality](https://arxiv.org/pdf/1307.1633#page=3), the evaluations of all degree at most $T$ polynomials on any given row of length at least $b=DT+1$ are determined by any $b$ positions. Indeed a polynomial vanishing there must vanish identically on the curve. The restriction space of dimension $a\le b$ can be enlarged to a space of dimension $b$ having full rank on every $b$ positions. Take a basis matrix and append $b-a$ generic columns. On each $b$-set the initial columns were independent. Thus the nonvanishing of the extended determinant avoids a proper polynomial condition and all the conditions can be met at once.

Use the [weighted rank lemma](1534_weighted_rank_with_unequal_incidence_degrees_and_row_costs.md#english) with these spaces. With pair multiplicity $L$ its bound becomes
$$
                        {4 L b\over\delta}\sum_v{\mu_v\over d_v}.     \tag{3}
$$
Indeed in its last step the square of each off-diagonal sum is at most $L$ times the sum of the squares, by Cauchy–Schwarz. The balancing and diagonal bounds are unchanged.

## 3. Removing points and rows

Use the constant of [Lemma 1 of Note 1537](1537_constant_spaces_of_taylor_coefficients_along_rich_algebraic_curves.md#english) and choose $C_0$ larger than both $4C_D$ from that lemma and $16(D+1)$. Take
$$
   T=\left\lfloor{\delta\over C_0w}\right\rfloor,\qquad
   K=L(DB+3)\delta^{-\alpha}
                   +{100 L(D+1)\over\delta T^2}.
$$
Choose $c_D$ so $T\ge2$. Remove rows below mass $\delta$ with no block assignment. On each remaining row let $m_i$ be its current mass, and put
$$
               \lambda_i=(m_i/\delta)^\alpha,\qquad
               d_v=\sum_{i:v\in S_i}\lambda_i .
$$
When $d_v<K$, add the point to each of its current private sublists and remove it. Repeat, recomputing the costs after removals.

Whenever points remain but neither step applies, every point has at least $DB+2$ distinct incident curves, since $\lambda_i\le\delta^{-\alpha}$. Each current row has at least $\delta/w\ge C_0 T$ distinct points. Also $bw\le\delta/2$. By (3) the evaluation rank is at most
$$
                      {4 L(DT+1)\over\delta K}<\binom{T+3}{3}.
$$
Take a nonzero real polynomial $F$ of least degree vanishing on the remaining labels. Its degree is at most $T$ and some remaining label is regular by minimality. Every remaining curve is contained in $F=0$ by the row length and Bézout.

At this step group all regular points by the spaces $W(p)$ of Note 1537. Give each new block any nonzero equation from its annihilator. For every row with a regular label, all but at most $C_D T$ of its entries belong to one such block by the lemma. Assign the row to this block, and remove every row with a regular label and all regular labels. The new blocks use pairwise disjoint points and no point will be used again in another block. The equation vanishes on each assigned curve, since the row has an entry in that block. The assertion at every block point follows from the same lemma. Repeat until no points remain.

## 4. Accounting

During a regular step, each removed row loses at most $C_D T w<\delta$ of its current mass outside the assigned block. Rows removed below mass $\delta$ also satisfy (1), since at earlier stages points were either recorded on them or not removed. In particular a row still present after a regular step lost no point at that step.

Summing the charges $\mu_v\lambda_i$ when removing points of degree below $K$ gives at most $MK$. For each row the current mass at every such removal dominates the tail sum of masses charged on that row. Integration of $x^\alpha$ as in [the line decomposition](1535_splitting_weighted_rich_lines_into_disjoint_plane_blocks_and_individual_lines.md#english) gives a charge at least
$$
                         {\mu(E_i)^{1+\alpha}\over
                                      (1+\alpha)\delta^\alpha}.
$$
Thus the power sum is at most $(1+\alpha)MK/\delta$. The lower bound $T\ge\delta/(2C_0 w)$ proves (2). $\square$
