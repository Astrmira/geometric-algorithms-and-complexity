# 1594　超平面零位、行内维数和删点后的总重行质量

2026-12-25 UTC · 手册第 2 问 · [按行降维](1593_generic_projection_preserves_transversal_numbers_of_sets_in_flats_up_to_a_sharp_factor.md#main) · [非负仿射损失](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#main) · [English proof](#english)

<a id="main"></a>
## 1　给整张关联表定价

给有限标号集 $X$、概率权 $w$ 和若干行 $E_i\subset X$。在每一行中任选质量至少 $1/R$ 的子集，其物理像的凸包都要刺中。删掉标号集 $A$ 后，第 $i$ 行的剩余质量乘以 $R$ 记作 $t_i(A)$。定义
$$
          H(R)=\min_A\left(|A|+\sum_{i:t_i(A)\ge1}t_i(A)\right).
$$
给定物理点表 $p_x$，若各行恰是某个非负仿射函数的零集，且两行至多共用 $B$ 个标号，那么 $H(R)$ 至多为凸包刺穿数的常数倍。常数只看 $B$。更精确地，若所有行内仿射维数小于 $d$，一般投影到 $d$ 维以后仍有
$$
                      H(R)\le \max(B,3)\,d\,\tau_R.
$$
这些点在投影前要求互异。这里每行的质量可以相差很大，不要求点的度数均匀。

## 2　为什么需要删点

在两行或更多行同时使用的刺点，只须删去至多 $B$ 个原标号，就可以删掉它刺中的每个测试中的至少一项。剩下的单行刺点互不复用。把剩余行按一个方向依次切成质量约 $1/R$ 的互不相交的段，逐段收费即可。于是任何下界例子的成本都可以直接在关联表上核算。

若一张实秩 $r$ 的矩阵的零位正好给出这张表，把列向量升到秩一二次矩阵上，行内只需 $\binom r2$ 个线性坐标。再利用一个共同的仿射归一化和第 1593 篇，得到 $\binom r2$ 维的弱网下界。还可以按每一行上实际独立的二次函数个数进一步降低维数。

<a id="english"></a>
# Exposed rows after projection and the cost of removing heavy labels

**Abstract.** We price a weighted incidence table by removing labels at unit cost and charging each remaining heavy row proportionally to its mass. If distinct rows have bounded intersections and are exposed on a realization of the table, this price lower bounds a convex-hull transversal number up to a constant. The dimension needed for this conclusion is controlled by the rank within each row. A separate rectangle estimate works even with large intersections.

## 1. A cost on an incidence table

Let $X$ be finite with nonnegative weights of sum one. Take a finite indexed family of rows $E_i\subset X$. Given a map $p$ from the labels to a real vector space and $R\ge1$, let $\tau_R(p)$ denote the minimum number of points meeting
$$
       \operatorname{conv}\{p_x:x\in S\},\qquad
                 S\subseteq E_i,\quad w(S)\ge 1/R,                 \tag{1}
$$
for all $i,S$. The label weights in this definition are never normalized separately on the rows. Define
$$
         t_i(A)=R\, w(E_i\setminus A),\qquad
         H(R)=\min_{A\subseteq X}
                    \left(|A|+\sum_{i:t_i(A)\ge1} t_i(A)\right).      \tag{2}
$$
Empty rows are harmless. The quantities depend on the table and weights.

Say a map $\phi$ exposes the rows if for each $i$ there is an affine function $L_i$ nonnegative on every $\phi_x$ with equality precisely on the labels of $E_i$.

**Theorem 1.** Suppose $\phi$ is injective, exposes the rows, and $|E_i\cap E_j|\le B$ for $i\ne j$. If all nonempty rows have affine dimension at most $k$ in this realization, then for a generic projection $P$ to dimension $d>k$,
$$
            H(R)\le \max(B,3)\tau_R(\phi)
                  \le \max(B,3)\left\lfloor\frac d{d-k}\right\rfloor
                                           \tau_R(P\phi).          \tag{3}
$$
The same projection works for all weights and all thresholds on the fixed table.

**Proof.** Take any minimum transversal before projection. For each piercing point $z$ let $I_z$ consist of the rows in which it hits some test (1). Discard unused points. If $z$ hits a test in a row $i$, then $L_i(z)=0$. Consequently *every* convex representation of $z$ on the labels uses positive coefficients only on
$$
                             \bigcap_{i\in I_z} E_i .                 \tag{4}
$$
This follows by evaluating each nonnegative affine function on the representation.

Write $m$ for the number of points used on at least two rows and $s$ for the number used on one row. For each of the former points remove all labels of (4), at most $B$ of them. Every test on the remaining labels must now be hit by some point used on just its own row, by (4).

For each remaining row order its labels by a linear function taking distinct values on their images. End each successive block as soon as its mass reaches $1/R$, leaving an incomplete tail. Let $b_i$ count the completed blocks. Their hulls are separated by the chosen linear function and every block is a test. Hence $\sum_i b_i\le s$.

Remove just the last label of each complete block, adding them to the removal set $A$. This costs at most $s$ more. What remains in each block has mass less than $1/R$ by minimality, even if the last label was a heavy atom. Thus $t_i(A)<b_i+1$, and any residual heavy row has $b_i\ge1$ and $t_i(A)\le2b_i$. The price in (2) is at most $Bm+3s$. This gives the first inequality of (3). The second follows from [Note 1593](1593_generic_projection_preserves_transversal_numbers_of_sets_in_flats_up_to_a_sharp_factor.md#english), applied to the affine spans of the rows. $\square$

## 2. An estimate without a bound on row intersections

For $n$ equally weighted labels and $m$ rows let $E=\sum_i|E_i|$. Suppose $\phi$ exposes the rows. Injectivity is unnecessary here. Let $B_0$ be the largest area $|I||J|$ of an all-incidence rectangle $I\times J$ in the table.

**Proposition 2.** Under the same dimension assumption as in Theorem 1,
$$
                     E\le mn/R+
                 B_0\left\lfloor\frac d{d-k}\right\rfloor\tau_R(P\phi).
                                                                    \tag{5}
$$
Before projection, for each piercing point mark the rectangle with rows $I_z$ and columns (4). Every test hit by that point contains a marked label on its row. Fewer than $n/R$ labels remain unmarked on every row, proving (5) by projection. This is the exact zero case of the argument in [Note 1520](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#english), with the projection depending only on the individual row spans.

## 3. Real matrices

Suppose row membership is given by zeros of a real matrix
$$
                   M_{ix}=a_i^\top v_x,\qquad a_i,v_x\in\mathbb R^r,
$$
where the vectors are nonzero and $r\ge2$. Use
$$
                         \phi_x=\frac{v_x v_x^\top}{v_x^\top v_x}.
$$
Evaluation against $a_i a_i^\top$ exposes the row. On row $i$ the symmetric matrices are supported on $a_i^\perp$ and have trace one, so their affine dimension is at most $\binom r2-1$. If the $v_x$ are pairwise nonproportional, the realization is injective. Therefore (5) always holds at $d=\binom r2$ and (3) holds with the additional hypotheses of Theorem 1. For example, in (5) at $R=2mn/E$ with $E>0$ this yields
$$
                            f_d(R)\ge E/(2d B_0).
$$
One uses the actual map $P\phi$ for this lower bound. A real matrix of the stated size with an all-zero row or column can instead be handled by first deleting such rows or columns, and accounting for their contributions separately.

If $v_x$ includes a constant coordinate one, one may simply use $v_xv_x^\top$ with no division, since a fixed entry is already one. More generally the useful dimension is the rank of the functions $v_a v_b$ restricted to any one row, maximized over the rows. Dividing columns by a positive common normalization function does not change this rank. An affine normalization putting the points on a hyperplane away from the origin makes the affine dimension one less than the rank.
