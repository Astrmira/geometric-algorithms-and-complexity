# 1511　有序仿射提升只用一次方程，行长达到对数平方就能控制平均重数

2026-12-25 UTC · 手册第 2 问 · [秩的阈值](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) · [此前的定量界](440_sharp_leading_term_for_ordered_affine_lifts.md#main) · [方向平方](432_quadratic_directions_in_successive_affine_lifts.md#directions) · [English proof](#english)

<a id="main"></a>
## 1　量词和结论

在 $N$ 个标号上给出实坐标 $x,z_1,\ldots,z_L$。第 $i$ 层的每条行至少有 $q$ 项，横坐标 $x$ 互异，所有先前的 $z_j$ 在本行上各为 $x$ 的仿射函数。每行在自己的 $(x,z_i)$ 平面内与任何直线至多有 $B$ 个公共点。设 $I>0$ 是总关联数，$d_i(u)$ 为标号 $u$ 在第 $i$ 层的度，定义
$$
                    D_*=\sum_u\max_i d_i(u),\qquad Z=\log_2(2N).
$$
层内不交时 $D_*$ 是使用过的标号数。

**定理。** 有绝对常数 $C$，当 $q\ge C Z^2$ 且 $B\le q/4$ 时，
$$
                         I=O(Z^2 D_*).
$$
若 $q/Z^2\to\infty$ 且 $B=o(q)$，便有 $I=o(qD_*)$。例如每行恰有 $q$ 项、层内不交、每行在自己的层无三点共线，则行数是 $o(N)$。这里需要精确仿射条件。[1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md) 中一般的二次平面映射不提供这种逐层坐标。

与 [440 定理 2](440_sharp_leading_term_for_ordered_affine_lifts.md#main) 相比，本结论向下延长了允许的行长。更长的行应使用较细的估计。关键在于控制每个标号遇到的例外**次数**。所有有效步只用对新坐标一次的方程，后续行上的斜率便没有重根例外。

## 2　不分时间区间

记 $\mu(u)=\sum_i d_i(u)/I$，每个横坐标的总质量至多 $1/q$。设
$$
       h=\lceil\log_2(16N)\rceil,\quad d_j=j+1,\quad
       \lambda_j=2^{j-1},\qquad 0\le j\le h.
$$
用 $r_i^d(S)$ 表示 $Y_i=(x,z_1,\ldots,z_i)$ 上总次数至多 $d$ 的多项式在 $S$ 上的求值秩。取
$$
         p_i^j=\min_S\{r_i^{d_j}(S)-\lambda_j\mu(S)\},
$$
令 $T_i^j$ 为按包含最大的极小化集。秩次模，故极小化集对并封闭。随 $i$ 增大，$p_i^j$ 不减，$T_i^j$ 缩小。这是因为删去新增列不增加商空间维数，再用次模性即得
$$
 r_i^d(A)-r_i^d(A\cap B)\ \ge\
 r_{i-1}^d(A\cup B)-r_{i-1}^d(B).
$$
取 $A=T_i^j,B=T_{i-1}^j$，两边减去同一权重项，极小性迫使 $A\cup B$ 也是旧时刻的极小化集。

$T_i^0$ 为空。若 $\mu(u)\ge1/(8N)$，则 $u\in T_i^h$，因为添加它的秩成本至多一。先去掉其余标号，损失至多 $I/8$ 次关联。对保留的标号定义非递减的历史
$$
                      j_i(u)=\min\{j:u\in T_i^j\}.
$$
它最多严格上升 $h-1$ 次。不需要这些集合对 $j$ 嵌套。

固定 $i,j\ge1$。用 $Y=Y_{i-1}$。在 $T=T_i^j$ 上考虑所有关系
$$
         P(Y)+z_i Q(Y)=0,\qquad \deg P\le d_j,\quad \deg Q\le d_{j-1}.
$$
令 $F_i^j$ 是 $T\setminus T_{i-1}^{j-1}$ 中所有 $Q$ 均消失的标号。左端的求值向量可以线性读出 $Q|_{F_i^j}$，因为零向量的每个表示都给出关系。读数的核包含全部不使用 $z_i$ 的求值向量。因此
$$
\begin{aligned}
 p_i^j-p_{i-1}^j&\ge r_i^{d_j}(T)-r_{i-1}^{d_j}(T)\\
 &\ge r_{i-1}^{d_{j-1}}(F_i^j)\ge\lambda_{j-1}\mu(F_i^j).
\end{aligned}
$$
末步将 $F_i^j$ 添到 $T_{i-1}^{j-1}$。因 $-\lambda_j\le p_i^j\le0$，有
$$
                         \sum_{i,j}\mu(F_i^j)\le 2h.                \tag{1}
$$
丢掉被计入超过 $16h$ 次的标号，损失至多 $I/8$。每个剩余标号将历史跳变和非跳变时落入相应 $F_i^j$ 的步视为例外，共至多 $17h$ 步。

## 3　斜率和曲率

对每个 $i,j$ 选取一条关系，在所有有机会令 $Q\ne0$ 的标号上同时做到这一点，只须避开有限多个真子空间。有效处有局部函数 $g=-P/Q$。

在第 $\ell$ 层的一条行上，对每个 $j\ge1$，若 $i<\ell$ 且 $T_i^j$ 含超过 $d_j$ 个行标号，则它含整行。因为沿这条直线插值，添入其余标号不增秩。在首次含至多 $d_j$ 项的时刻删去这些关联，后面的交集只会更小。每行至多删 $h(h+1)$ 项，其余标号共享截至 $\ell-1$ 的历史，且它们在此之前所属的每个 $T_i^j$ 都含原整行。

因此在 $i<\ell$ 且本标号非例外时，关系沿第 $\ell$ 层行恒成立。这里用到 $q>h+1$。函数 $g$ 在该标号附近沿行给出 $z_i$ 的精确仿射函数。对自己的第 $\ell$ 步，所有非例外标号用相同的 $j=j_{\ell-1}$。把相应 $g$ 限制到本行的仿射前缀，得到关于 $x$ 的有理函数。其二阶导数的分子次数至多 $3(h+1)$。若恒为零，函数在有定义处等于同一仿射函数，故非例外项至多 $B$ 个。否则删去至多 $3(h+1)$ 个根。每行总损失不超过
$$
                       E=h(h+1)+3(h+1)+B.                            \tag{2}
$$

## 4　按标号求和

固定标号，在每个仍出现的层任选一条保留行。按层次向前走，跟踪未处理方向在当前前缀中的线性秩及其对称平方秩，方向的 $x$ 分量归一为一。两秩起初均至多一。

非例外步，后续方向 $v$ 的新坐标等于 $\nabla g\cdot v$，其 $v^\top\nabla^2 g\,v=0$，若有当前方向则二次型在其上非零。删除当前方向使平方秩至少降一，随后线性提升不增加两个秩。第 $k$ 次例外前，线性秩至多 $k$，新增一个坐标使平方秩至多增加 $k+1$，对应一个平方和至多 $k$ 个交叉项。因此一个标号最多出现在
$$
                K=17h+1+\sum_{k=1}^{17h}(k+1)
                     =17h+\binom{17h+2}2
$$
层。剩余关联数至多 $KD_*$。另一方面每行的损失之和至多 $IE/q$，故
$$
                        (3/4-E/q)I\le KD_*.
$$
在定理的假设下取充分大的绝对常数 $C$ 即得结论。

<a id="english"></a>
# Linear relations in ordered affine lifts at the squared logarithm scale

## 1. The result

Let $N$ labels carry real coordinates $x,z_1,\ldots,z_L$. Each row of layer $i$ has at least $q$ entries with distinct $x$. All preceding $z_j$ are affine in $x$ on that row. In its own $(x,z_i)$ plane the row has at most $B$ entries on any line. Let $I>0$ count incidences, $d_i(u)$ count the rows through $u$ at layer $i$, and put
$$
                  D_*=\sum_u\max_i d_i(u),\qquad Z=\log_2(2N).
$$
For rows disjoint within each layer, $D_*$ counts the labels used.

**Theorem.** For an absolute $C$, if $q\ge C Z^2$ and $B\le q/4$, then
$$
                              I=O(Z^2 D_*).
$$
In particular $I=o(qD_*)$ if $q/Z^2\to\infty$ and $B=o(q)$. For example, with $q$ entries per row, rows disjoint within layers and no three entries collinear in their own layer, the number of rows is $o(N)$ in that regime. Exact affinity is required. The general quadratic planar map of Note 1508 supplies no such ordering.

This extends the range of row lengths in Note 440, Theorem 2. Longer rows admit finer bounds. We count the number of failures at a label, keeping relations linear in the new coordinate so that there are no exceptional roots on later rows.

## 2. Counting failures without a time partition

Set $\mu(u)=\sum_i d_i(u)/I$ and
$$
       h=\lceil\log_2(16N)\rceil,\quad d_j=j+1,\quad
       \lambda_j=2^{j-1},\qquad 0\le j\le h.
$$
Use $r_i^d(S)$ for the rank of degree at most $d$ polynomial evaluation on $S$ in $Y_i=(x,z_1,\ldots,z_i)$. Write
$$
          p_i^j=\min_S\{r_i^{d_j}(S)-\lambda_j\mu(S)\}
$$
and $T_i^j$ for the largest minimizer. Rank is submodular, so minimizers are closed under union. As $i$ increases, $p_i^j$ increases weakly and $T_i^j$ shrinks. Indeed deleting columns cannot increase quotient dimension, so by submodularity
$$
 r_i^d(A)-r_i^d(A\cap B)\ \ge\
 r_{i-1}^d(A\cup B)-r_{i-1}^d(B).
$$
Taking $A=T_i^j,B=T_{i-1}^j$ and subtracting the same weight term shows by minimality that $A\cup B$ also minimizes the old objective.

We have $T_i^0=\varnothing$. Adding a label increases rank by at most one, so $\mu(u)\ge1/(8N)$ implies $u\in T_i^h$. Dropping the lighter labels costs at most $I/8$ incidences. At retained labels set
$$
                     j_i(u)=\min\{j:u\in T_i^j\}.
$$
This history is nondecreasing, with at most $h-1$ jumps. No nesting in $j$ is assumed.

For $i,j\ge1$ let $Y=Y_{i-1}$ and consider all relations on $T=T_i^j$ of the form
$$
         P(Y)+z_i Q(Y)=0,\qquad \deg P\le d_j,\quad \deg Q\le d_{j-1}.
$$
Let $F_i^j$ consist of those labels in $T\setminus T_{i-1}^{j-1}$ where every such $Q$ vanishes. From the evaluation vector of the left side on $T$ we can read off $Q|_{F_i^j}$ linearly, since all representations of zero are relations. The kernel includes all evaluations independent of $z_i$. Hence
$$
\begin{aligned}
 p_i^j-p_{i-1}^j&\ge r_i^{d_j}(T)-r_{i-1}^{d_j}(T)\\
 &\ge r_{i-1}^{d_{j-1}}(F_i^j)\ge\lambda_{j-1}\mu(F_i^j).
\end{aligned}
$$
The last step adds $F_i^j$ to $T_{i-1}^{j-1}$. Since $-\lambda_j\le p_i^j\le0$,
$$
                        \sum_{i,j}\mu(F_i^j)\le2h.                   \tag{1}
$$
Drop labels counted more than $16h$ times, losing at most $I/8$. Every remaining label has at most $17h$ exceptional steps, counting jumps and membership in the corresponding $F_i^j$ at nonjumps.

## 3. Recovering slopes and curvature

For each $i,j$ choose a relation with $Q$ nonzero simultaneously wherever this is possible, avoiding finitely many proper subspaces. The local function there is $g=-P/Q$.

On a row of layer $\ell$, if $i<\ell$ and $T_i^j$ contains more than $d_j$ entries, it contains the whole row. Interpolating on the prefix line shows that adding the rest has zero rank cost. For each $j\ge1$, at the first time with at most $d_j$ entries remove them from the row. All subsequent intersections are smaller by inclusion. This costs at most $h(h+1)$ incidences per row. The remaining labels share their history through $\ell-1$ and all sets to which they belong up to that time contain the whole original row.

At a nonexceptional step $i<\ell$ the relation now holds identically along this row, since $q>h+1$. Thus $g$ locally recovers the affine coordinate $z_i$ on the row. At its own step $\ell$ all nonexceptional entries use the same $j=j_{\ell-1}$. Restriction of $g$ to the affine prefix is a rational function of $x$ whose second derivative has numerator of degree at most $3(h+1)$. If identically zero, the function agrees with one affine function wherever defined, giving at most $B$ nonexceptional entries. Otherwise remove at most $3(h+1)$ roots. The total loss per row is at most
$$
                         E=h(h+1)+3(h+1)+B.                          \tag{2}
$$

## 4. Summing over labels

Fix a label and take one retained row per layer where present. Track the rank of the remaining directions and the rank of their symmetric squares in the current prefix, normalizing the $x$ component to one. Both ranks start at most one.

At a nonexceptional step every later direction $v$ lifts by $\nabla g\cdot v$ and satisfies $v^\top\nabla^2g\,v=0$. The current direction, if present, gives a nonzero value. Its deletion decreases the square rank by at least one and the linear lift increases neither rank. Before the $k$-th exception the linear rank is at most $k$, so adding one coordinate increases the square rank by at most $k+1$, accounting for a square and at most $k$ cross terms. Thus each label occurs in at most
$$
                 K=17h+1+\sum_{k=1}^{17h}(k+1)
                     =17h+\binom{17h+2}2
$$
layers. At most $KD_*$ incidences remain. Since there are at most $I/q$ rows, we obtain $(3/4-E/q)I\le KD_*$. Taking $C$ sufficiently large proves the theorem.
