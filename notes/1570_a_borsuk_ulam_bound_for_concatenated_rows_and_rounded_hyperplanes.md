# 1570　独立组合整行的符号秩与取整超平面

2026-12-25 UTC · 手册第 2 问 · [九列证书](1569_nine_columns_for_rounded_planes_using_only_the_two_adjacent_levels.md#main) · [取整引理](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#main) · [English proof](#english)

<a id="main"></a>
## 1　同时给各组确定方向

将列分为 $k$ 组，每组给出若干可选的符号行。组内每一种正负分配都能实现它本身或其逐位反号。各组各选一行后拼接，取所有这样的组合。

**定理 1。** 共有 $N$ 列时，所得符号矩阵的符号秩至少为 $N-k+1$。在上述假设下这是最佳保证。

各组的反号未必能同时选取。如果存在 $k$ 维的列相关空间，就在其单位球面上，对每组测量相关系数离可选闭正交象限及其反面的距离差。由 Borsuk–Ulam 定理，有一个相关式的所有距离差相等。必要时整体反号，便能让每组都落入可选象限。这时拼出的一行与相关式矛盾。

## 2　应用于取整超平面

**定理 2。** 横坐标维数 $s\ge2$ 时，写 $s+1=3k+h$，$0\le h<3$。即使只指定取整真值和上下相邻一层的符号，也至少需要秩
$$
                    8k+2h+1=2s+3+2\lfloor(s+1)/3\rfloor .
$$
秩再小的矩阵至少在 $c_s M^{2s+1}$ 个指定位置上出错。

每组三个自由参数用一次九列证书。第一组用公共截距，后续组各用一个斜率调整自己的截距。余下每个参数各给两个完全自由的符号。这里的下界高于[逐个添加独立方向](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#main)得到的 $2s+4$。它只限制指定关联图的符号实现。

<a id="english"></a>
# Sign rank under independent concatenation of rows

**Abstract.** Suppose each of several families of sign vectors realizes every pattern up to reversal. Concatenating one independent choice from each family gives sign rank at least the number of columns minus the number of families plus one. This is best possible. For rounded hyperplanes the bound increases the linear coefficient of the known lower bound for this construction from two to $8/3$, even if only three consecutive levels are prescribed.

## 1. A product of row families

Let $S_i\subseteq\{-1,1\}^{n_i}$ be nonempty, $1\le i\le k$, and suppose
$$
                   S_i\cup(-S_i)=\{-1,1\}^{n_i}.
$$
With $N=\sum_i n_i$ form the sign matrix whose rows are all concatenations $(s_1,\ldots,s_k)$ with $s_i\in S_i$. Its sign rank is the least rank of a real matrix with these strict signs.

**Theorem 1.** The sign rank is at least $N-k+1$, and equality is possible for every list of positive block sizes.

**Proof.** Let $C_i$ be the union, over $s\in S_i$, of the closed orthants $\{z:s_jz_j\ge0\text{ for all }j\}$. These sets satisfy $C_i\cup(-C_i)=\mathbb R^{n_i}$. For a vector $w$ written in blocks $w_i$, put
$$
             g_i(w)=\operatorname{dist}(w_i,-C_i)
                         -\operatorname{dist}(w_i,C_i).
$$
Each $g_i$ is continuous and odd. Moreover, $g_i(w)\ge0$ implies $w_i\in C_i$, including the case of equality.

Suppose a realizing matrix has a $k$-dimensional subspace in its kernel. On the unit sphere of this subspace apply the [Borsuk–Ulam theorem](https://arxiv.org/pdf/2604.01510#page=4) to
$$
                     w\longmapsto (g_i(w)-g_k(w))_{i<k}.
$$
The map is odd into $\mathbb R^{k-1}$, so it has a zero. For $k=1$ any unit vector suffices. Replace $w$ by $-w$ if needed to make the common value nonnegative. Choose one allowed pattern in each block whose closed orthant contains $w_i$. The corresponding row of the realizing matrix has strictly positive scalar product with $w$ since $w\ne0$. This contradicts the kernel condition.

For equality let $S_i$ consist of all patterns with first entry positive. In the sign matrix itself the $k$ first columns of the blocks are identical, giving rank at most $N-k+1$. $\square$

The proof uses only the ordinary sphere theorem. For the general formulation of sign-rank obstructions via antipodal complexes see [Frick, Hosseini and Vasileuski, Section 1.1](https://arxiv.org/pdf/2604.01510#page=5).

## 2. Independent strips

Take $s\ge2$ and write $s+1=3k+h$ with $0\le h<3$. In the integer table of [Note 1519](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#english) use
$$
       a,x\in[M]_0^s,\qquad b\in[M]_0,\qquad y\in[(s+1)M]_0,
       \qquad e=y-b-\lfloor a\cdot x/M\rfloor .
$$
The entry for $e=0$ is positive, and the entries with $|e|=1$ are negative. All other signs may be chosen freely.

**Theorem 2.** Any real matrix of rank at most $8k+2h$ fails on at least $c_s M^{2s+1}$ of the prescribed strict signs for all sufficiently large $M$, with $c_s>0$.

**Proof.** In the real model the evaluation is $Y-\alpha\cdot X-\beta$. Allocate two slope coordinates to each of $k$ blocks. Each block uses the nine points of [Note 1569](1569_nine_columns_for_rounded_planes_using_only_the_two_adjacent_levels.md#english) on its own two coordinates with the same heights as there. Use the global intercept $\beta$ for block one. For each later block put a one in a private extra coordinate of all its points and give the corresponding slope the value $\beta_i-\beta$, where $\beta_i$ is the desired intercept for that block. Unspecified coordinates are zero. This uses $2k+k-1$ slope coordinates. The slope pairs and all the block intercepts can be chosen independently.

For each remaining slope coordinate $j$, use two columns with $X=e_j$ the coordinate vector and $Y=0,1/2$. Choose $\alpha_j+\beta$ from
$$
                         -5/4,\quad -3/4,\quad -1/4,\quad 1/4 .
$$
These choices give the four patterns $--,+-,++,-+$ independently. Attach the resulting $2h$ freely signed columns to the first block. Its family still realizes every pattern up to reversal.

All the real evaluations avoid $-1,0,1,2$ and lie strictly between $-1$ and $2$. Theorem 1 gives sign rank at least $(9k+2h)-k+1$. Apply [the rounding lemma of Note 1519, Section 3](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#english) with precision smaller than the minimum distance from the four boundaries. Every placement contributes an error, and every prescribed entry is used at most a constant number of times. $\square$

For $s=2,3,4,5,6$ the lower bounds are respectively $9,11,13,17,19$. The quadratic upper bound on the full sign rank remains $\binom{s+3}2$. Neither estimate is an upper bound on the weak-net function for general convex sets.
