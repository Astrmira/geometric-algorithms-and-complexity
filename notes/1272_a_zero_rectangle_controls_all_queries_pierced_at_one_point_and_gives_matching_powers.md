# 1272　一处刺点命中的全部查询共用一个零差分矩形，各个固定秩的指数均匹配

2026-12-24 UTC · 手册第 2 问 · [秩与支撑](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#sharp) · [任意映射的上界](1271_a_sharp_weak_net_bound_for_translates_of_integer_rows_of_low_mixed_rank.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逆向计数

沿用 1271 的整数行平移模型，参数数目 $m$，行长 $N$，高度 $B$。设混合差分 $D$ 非负，实秩至多 $r$。对两段连续下标 $A,I$，若内部相邻差分全零，就称其为可加矩形。允许单行或单列。记
$$
                         Z=\max |A|\,|I|
$$
对所有可加矩形取最大。给定 $P$ 份不同的合法参数与平移的组合。这里按参数计数，即使不同参数取到相同的函数值也保留记账。

**定理 1。** 可以将 $NB$ 个标号单射到 $\mathbb R^{2r+2}$，使刺中这些表的全部半数子集凸包至少要
$$
                         \frac{P N}{2(2r+2) Z}                      \tag{1}
$$
个点。若减去全体参数共用的一个位置函数后，$F$ 可表示为
$$
                  F(a,x)=b_a+\sum_{j=1}^r v_{aj} f_j(x),            \tag{2}
$$
且 $\operatorname{span}\{1,f_1,\ldots,f_r\}$ 中有严格递增的位置函数，则可将维数和 (1) 中的 $2r+2$ 同时降为 $2r+1$。

<a id="proof"></a>

## 2　从一个刺点找到整块可加矩形

将 $D$ 秩分解后双向求前缀和，得到
$$
                  F(a,x)=g(x)+b_a+\sum_j v_{aj} f_j(x).
$$
其中 $g$ 是公用项。令 $Y=y-g(x)$，取严格递增的位置函数 $h$，一般情形可用 $h(x)=x$。记 $f=(f_1,\ldots,f_r)$。提升为
$$
                         (h,f,Y,hf,hY).                             \tag{3}
$$
$h$ 严格递增，故样本仍互异。固定一份平移行时，$Y$ 是 $f$ 的仿射函数，$hY$ 是 $h,hf$ 的线性组合。因此行的仿射维数至多 $2r+1$。如 $h$ 已在 $1,f_j$ 的张成中，则此维数至多 $2r$。

若提升空间一点 $z$ 刺中若干查询，对所有相应凸表示都能共同读出 $\mathbb Eh,\mathbb Ef,\mathbb EY,\mathbb E(h f),\mathbb E(hY)$。对每个参数，$\mathbb EY$ 与 $\mathbb Ef$ 确定唯一平移。设涉及的最小、最大参数为 $a_-,a_+$。令
$$
                           U(x)=F(a_+,x)-F(a_-,x).
$$
这是 $1,f_j$ 的线性组合，由 $D\ge0$ 知其非递减。分别在两个极端参数的表示中计算 $\operatorname{Cov}(h,Y)$，它们相等。相减得到 $\operatorname{Cov}(h,U)=0$，该等式仅依赖共同读数，故对**每份**表示都成立。

差积公式给出 $U$ 在各份支撑上为常数，且这个常数就是共用均值 $\mathbb EU$。由单调性，$U$ 在包含全部支撑的最小连续区间 $I$ 上恒定。取 $A=[a_-,a_+]$ 的全部参数，则 $A\times I$ 内部的每列差分之和为零。各项非负，故整个矩形可加。单行或单列也成立。

在每个实际命中参数的唯一平移中标出 $I$ 的全部项。总费用至多 $Z$，每份被命中的半数子集必有标记。每张表最终至少要 $N/2$ 个标记，奇偶数均适用。故提升空间横截数至少为 $PN/(2Z)$。由 [265 的同时投影](265_projecting_flat_queries_and_quadratic_moments.md#transfer)，投到高于行维数一维的空间，或在已经不超过所需维数时直接嵌入，得两种结论。$\square$

<a id="sharp"></a>

## 3　每个固定秩的紧阶

固定 $r\ge1$，偶数 $q\ge2$，置 $M=q^r$，以 $a,x\in[M]_0=\{0,\ldots,M-1\}$ 为指标。取
$$
       F(a,x)=\sum_{l=0}^{r-1}
               \left\lfloor\frac a{q^l}\right\rfloor
               \left\lfloor\frac x{q^{r-1-l}}\right\rfloor .         \tag{4}
$$
混合差分正是 [1270 式 (2)](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#sharp) 的矩阵，非负且秩至多 $r$。$Z\le4M$。位置函数中含 $x$，故用 $2r+1$ 维即可。每项小于 $q^{r+1}$，取 $B=2r q^{r+1}$ 和 $0\le b<B/2$，所有 $P=MB/2$ 份平移均合法。定理 1 给出横截数
$$
                     \Omega_r(BM)=\Omega_r(B^{1+r/(r+1)}).
$$
对任意更大高度，在 $2r q^{r+1}\le B$ 下取最大偶数 $q$ 并按同样的 $r q^{r+1}$ 种平移即可。配合 1271，在任意固定 $d\ge2r+1$ 维，这个模型的最坏最小刺点数为
$$
                         \Theta_{d,r}(B^{1+r/(r+1)}).
$$
特例 $r=2$ 给出五维 $5/3$ 次幂的另一种构造，无需在输入横坐标留空档。对 $r\ge2$，全部凸集问题另有[更强下界](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main)。本结论确定的是低秩同号差分模型的紧阶。

<a id="english"></a>

## English proof

In [1271](1271_a_sharp_weak_net_bound_for_translates_of_integer_rows_of_low_mixed_rank.md#main) suppose $D\ge0$ has rank at most $r$. There are $m$ ordered parameters and $N$ positions. Call a consecutive rectangle additive if its internal mixed differences vanish, allowing singleton sides. Let $Z$ be the largest such area in numbers of positions. For $P$ different parameter and translate choices we can map the labels injectively to $\mathbb R^{2r+2}$ so piercing all half-subset hulls requires at least (1). If a strictly increasing position function belongs to the span of $1,f_1,\ldots,f_r$ in (2) after removing a common position function, replace $2r+2$ by $2r+1$.

Factor $D$ and take double prefix sums to get $F(a,x)=g(x)+b_a+\sum_j v_{aj} f_j(x)$. Write $Y=y-g(x)$ and choose strictly increasing $h$, for instance $x$. Use the lift (3). On a fixed translated row, $Y$ is affine in $f$ and $hY$ linear in $h,h f$. The row dimension is at most $2r+1$, or $2r$ if $h$ already belongs to the indicated span.

At a piercing point all representations have the same means of $h,f,Y,h f,hY$. There is at most one translate per parameter. Let $a_-,a_+$ be the extreme pierced parameters. Their difference $U(x)=F(a_+,x)-F(a_-,x)$ is nondecreasing and in the span of $1,f_j$. Subtract the two evaluations of $\operatorname{Cov}(h,Y)$ at these parameters to get $\operatorname{Cov}(h,U)=0$. The identity holds in every representation because it depends only on common readings. By pairwise differences $U$ is constant on every support, with the same value $\mathbb EU$. It is therefore constant throughout the interval $I$ spanned by all supports together. Nonnegativity of $D$ then forces the whole rectangle $[a_-,a_+]\times I$ to be additive. Mark $I$ on each pierced row, at total cost at most $Z$. Each table eventually needs at least $N/2$ marks. This gives $PN/(2Z)$ before projection. Apply [265](265_projecting_flat_queries_and_quadratic_moments.md#transfer) in dimension one above the row dimension, or embed if already small enough.

For $M=q^r$ and even $q$ use (4) on $[M]_0^2$. Its mixed differences are exactly [1270 (2)](1270_covering_the_support_of_a_rank_r_matrix_by_rows_and_columns_with_optimal_product.md#sharp), so $Z\le4M$. One position function is $x$. Take height $B=2r q^{r+1}$ and all $B/2$ nonnegative translates below $B/2$. They are legal. The lower bound in dimension $2r+1$ is $\Omega_r(BM)=\Omega_r(B^{1+r/(r+1)})$. For arbitrary large $B$ use the largest even $q$ with $2r q^{r+1}\le B$ and the first $r q^{r+1}$ translates. With 1271 this gives order $\Theta_{d,r}(B^{1+r/(r+1)})$ for this model in fixed dimension $d\ge2r+1$. In particular rank two gives another five-dimensional example with exponent $5/3$. This does not give a general weak net upper bound. $\square$
