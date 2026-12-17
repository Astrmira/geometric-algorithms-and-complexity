# 377　抽行之后，每个标号可以只保留方向分离的出现

2026-12-17 · [English proof](#english) · [平衡分解](359_a_balanced_decomposition_of_ordered_affine_bands.md#split) · [重数条件](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) · [几何应用](378_many_long_rows_with_separated_directions_on_arbitrary_inputs.md#main)

<a id="main"></a>

## 1　取整行的随机子族

令 $L=\log(2R)$。带标号的行表中，标号总数 $N$ 及行数 $J$ 均为 $R^{O(1)}$，各行最多 $m$ 项。假设 $H_i>0$ 非递减，且对任一仿射函数 $g$、$w\ge0$、整数 $t\ge1$，
$$
    \#\{u\in S_i: |y_u-g(x_u)|\le w,\ d_i(u,w)\ge t\}
                     \le C(Tm L^2/t+L),                           \tag{1}
$$
其中 $T\ge1$，$d_i(u,w)=\#\{j<i:u\in S_j,\ H_j\ge16w\}$。删行后用剩余先前行重算 $d_i$。

**引理 1。** 若 $J/T\to\infty$，存在保持原顺序的 $\Theta(J/T)$ 行，使 (1) 在这些行上以 $T=1$ 和另一常数成立。允许事先删去各行中任意项。

**证明。** 每行独立以概率 $1/T$ 入选。固定 $i,u$，先前行按 $H_j$ 非递减，$w$ 变化时至多有 $J+1$ 种后缀。每种对应的抽样计数 $d_i'$ 为二项分布。由尾界和并界，以概率趋于一对所有这些选择都有
$$
                         d_i'\le 2 d_i/T+C_1 L
$$
取 $C_1$ 充分大即可。若 $t\ge 2C_1L$，则 $d_i'\ge t$ 蕴含 $d_i\ge Tt/4$，代入 (1)，非整数门槛向上取整。更小的 $t$ 直接用行长上界。此处不需要对 $g$ 取并。总行数以概率趋于一为 $\Theta(J/T)$。$\square$

<a id="directions"></a>

## 2　从截尾的重数估计中选代表

在本节中设 (1) 已有 $T=1$，$m\ge L^{20}$，每行至少有 $\beta m$ 个标号，$\beta>0$ 固定。各标号 $0\le x_u\le1$，且 $|y_u-\ell_i(x_u)|\le H_i/100$ 对 $u\in S_i$ 成立，其中 $\ell_i(x)=s_i x+b_i$。取 $F\ge1$，记
$$
                       P=L^7(L+\log(2F)).
$$

**引理 2。** 可选择至少 $c Jm/P$ 次出现，使同一标号在任意两个入选行 $i,j$ 中都有
$$
                     |s_i-s_j|> F\max(H_i,H_j).                   \tag{2}
$$
$c>0$ 只依赖 $\beta,C$ 和多项式次数上界。若 $m/P\to\infty$，则可取 $\Omega(J/P)$ 行，每行各保留 $\Omega(m/P)$ 项，仍满足 (2)。

**证明。** 每标号按行序，从已选代表中找一个 $j$ 使 $|s_i-s_j|\le F H_i$。若无就选自己为新代表。代表出现满足 (2)。对于任何一次出现与其代表 $j$，在该标号处中心线差至多 $2H_i/100$，因此在单位区间上一致差至多 $(F+1)H_i$。

写 $W$ 为代表出现总数。用 [359 第 2–3 节](359_a_balanced_decomposition_of_ordered_affine_bands.md#split) 的平衡分解，在代表行上以参数 $F+1$ 分组。这里只用它的分组，不需要全部 $d_i$ 的和。精确地说，

* 每组用同一份记录 $(u,j)$，总组数至多 $O(W L(L+\log(2F)))$；
* 每次出现归属一组。对每个行 $i$，可给出至多 $O(L)$ 条仿射带，使每次出现 $(i,u)$ 落在其中一条带内，并且同组中此前出现的所有高度都至少为该带半宽的十六倍。

第二项中，高度较小的横跨行用原带。另一些横跨行在每个所经节点至多用一条公共带，叶节点用代表的带。每行按 359 只沿一条路径递归。这就是不按组数重复收取带数的原因。

各组最早的 $t_0=\lceil L^6\rceil$ 次出现合计至多 $O(WP)$。其余每一次均在某条带中有 $d_i\ge t_0$。按 (1)，每行这样的出现至多
$$
                     O(L)(m/L^4+L)=o(m).
$$
所以 $\beta Jm\le O(WP)+o(Jm)$，即得结论。把代表不足 $c m/(2P)$ 的行去掉，所余代表至少有 $c Jm/(2P)$ 个，每行至多 $m$ 个，给出最后一项。$\square$

这个步骤允许令 $F=\exp(L^A)$，$A$ 为任意固定正数，代价仍是对数的固定次幂。全表高度的最大最小比任意。

<a id="english"></a>

## English proof

Let $L=\log(2R)$ and take $J$ rows on $N$ labels, both polynomially bounded in $R$. Each row has at most $m$ distinct labels. Let $0<H_1\le\cdots\le H_J$, and assume (1) for all affine $g$, $w\ge0$ and integers $t\ge1$, with $T\ge1$ and $d_i(u,w)$ counting earlier rows using $u$ at height at least $16w$.

**Lemma 1.** If $J/T\to\infty$, an ordered subfamily of $\Theta(J/T)$ whole rows satisfies (1) with $T=1$ and another constant, counting earlier uses only in the retained rows. Entries may be deleted before sampling.

**Proof.** Sample rows independently with probability $1/T$. For fixed $i,u$ there are at most $J+1$ suffixes of earlier rows as $w$ varies. Each sampled count is binomial. A tail bound and union bound give $d_i'\le2d_i/T+C_1L$ simultaneously with probability tending to one for large fixed $C_1$. For $t\ge2C_1L$, the condition $d_i'\ge t$ implies $d_i\ge Tt/4$ and we use (1) with the threshold rounded up. For smaller $t$ use the row length. There is no union bound over affine functions. The sample size is $\Theta(J/T)$ with probability tending to one. $\square$

Now assume $T=1$, $m\ge L^{20}$, row lengths at least $\beta m$ for fixed $\beta>0$, $x_u\in[0,1]$ and $|y_u-\ell_i(x_u)|\le H_i/100$ in row $i$, where $\ell_i(x)=s_i x+b_i$. Put $P=L^7(L+\log(2F))$ for $F\ge1$.

**Lemma 2.** One can select at least $c Jm/P$ occurrences so that whenever a label has selected occurrences in distinct rows $i,j$, their slopes satisfy $|s_i-s_j|> F\max(H_i,H_j)$. Here $c>0$ depends only on $\beta,C$ and the polynomial bounds. If $m/P\to\infty$ one can retain $\Omega(J/P)$ rows of $\Omega(m/P)$ such entries each.

**Proof.** Process each label in row order. Whenever an existing representative $j$ has $|s_i-s_j|\le F H_i$, use it. Otherwise take the occurrence itself as a representative. The representatives have the stated separation. Each center line and its representative differ by at most $2H_i/100$ at the current label, hence at most $(F+1)H_i$ throughout the unit interval.

Let $W$ be the number of representative occurrences. Use the [balanced decomposition of 359, Sections 2–3](359_a_balanced_decomposition_of_ordered_affine_bands.md#split) with parameter $F+1$. Only its grouping is needed. There are $O(W L(L+\log(2F)))$ groups, each with one record $(u,j)$. Every occurrence belongs to one group. For each row at most $O(L)$ affine bands suffice so that each occurrence lies in one of them and all earlier occurrences in its group have heights at least sixteen times that band's half-width. Indeed the smaller crossing heights use the original row band. Other crossing heights use at most one band per visited node and the leaf uses the representative's band. Each row follows a single path.

The first $\lceil L^6\rceil$ occurrences of all groups together number $O(WP)$. Every remaining occurrence has previous count at least $\lceil L^6\rceil$ for one of the row's bands. By (1) there are at most $O(L)(m/L^4+L)=o(m)$ such occurrences per row. Thus $\beta Jm\le O(WP)+o(Jm)$. Discard rows with fewer than $cm/(2P)$ representatives. At least $cJm/(2P)$ representatives remain with at most $m$ per row. $\square$

In particular $F=\exp(L^A)$ for any fixed $A>0$ costs only powers of a logarithm. No height spread bound is used.
