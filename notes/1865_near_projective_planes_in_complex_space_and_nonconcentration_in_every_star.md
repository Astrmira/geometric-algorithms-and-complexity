# 1865　复射影平面里，星上的尺度分散排除接近有限平面的关联数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [强分离情形](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) · [复数和积](1864_complex_short_segments_at_several_scales_and_small_projections.md#main) · [小球](1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md#main) · [有限核验](../experiments/handbook_20261223/complex_projection_and_frame_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　只分离到误差所处的尺度

在 $\mathbb{CP}^2$ 中用单位列表示点和线法向，距离取夹角正弦。令 $r\downarrow0$，固定 $0<s<1$，$n=r^{-s}$。有至多 $n^{2+o(1)}$ 个点和至多 $n^{2+o(1)}$ 条线，各侧 $r$ 分离。指定的不同旗满足 $|P^*L|\le r^{1-o(1)}$。假定在**每一个顶点**的指定邻居中，任一半径 $r\le t\le1$ 的球至多含
$$
                          r^{-o(1)} n t^s                           \tag{1}
$$
个邻居。全部次幂损失一致。

**定理。** 旗数不可能达到 $n^{3-o(1)}$。

[1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) 要求最小间距至少 $r^{o(1)}$。本篇允许小至 $r$，用 (1) 保证实际求交和连线的少数步骤有足够间距。写 $M\lessapprox N$ 表示 $M\le r^{-o(1)}N$。称模及模的倒数都 $\lessapprox1$ 的数为单位量，写 $a\simeq b$ 表示 $|a-b|\lessapprox r$。这些记号只用于固定次运算。

## 2　无穷远线上的三个中心

反设有 $\gtrapprox n^3$ 面旗。由 (1) 最大度 $\lessapprox n$。反复删低度后使两侧各非孤立顶点的度数都 $\gtrapprox n$，仍有 $\gtrapprox n^3$ 面旗，取阈值为初始旗数除以两倍总顶点数即可。下面每次要把 $\gtrapprox n$ 个邻居中的近距离部分删去时，可以取 $r^\epsilon,\ \epsilon\downarrow0$ 足够慢，使 $r^{\epsilon s}$ 小于之前有限多个次幂损失倒数的任意指定固定次幂。由 (1) 损失可忽略。不同次选择可以逐次放慢。

任取一条余线 $l$，其邻点作中心。对每一中心 $z$，保留离 $l$ 有单位量距离的邻线 $l'$。在 $l'$ 上取离 $z$ 有单位量距离的邻点 $w$。每个所得 $w$ 与 $l$ 的配对模是单位量。确实若 $|w^*l|$ 小，$z,w$ 的二列矩阵在张成空间上的最小奇异值至少为其射影距离的常数倍。两法向与该空间的投影给出
$$
               d(l,l')\le C\frac{|w^*l|+O(r^{1-o(1)})}{d(z,w)} .
$$
因为 $z,w$ 均近似关联于 $l'$，且 $z$ 近似关联于 $l$。同样的两列估计使连接 $z,w$ 的候选线只在半径 $\lessapprox r$ 的一个球中。每个这样的球只有 $\lessapprox1$ 个原标号，在定维的投影矩阵空间装球即可。因此每个中心到达 $\gtrapprox n^2$ 个不同终点。

对每个终点统计可达它的中心，总和 $\gtrapprox n^3$。去掉中心数小于充分小的 $r^{o(1)}n$ 的终点，还剩 $\gtrapprox n^2$ 个终点，各有 $\gtrapprox n$ 个中心。中心均为同一颗星的成员，用 (1) 逐次选三互相有单位量距离的中心，共有 $\gtrapprox n^5$ 个三中心与终点的组合。固定前两中心 $z_1,z_2$，可使 $\gtrapprox n$ 个第三中心各有 $\gtrapprox n^2$ 个共同终点。

以 $z_1,z_2$ 和任一共同终点为坐标列。前两列外积及第三列与 $l$ 的配对均有单位量的模，且前两列与 $l$ 的配对模 $\lessapprox r$。故矩阵及逆的范数 $\lessapprox1$，原线 $l$ 成为误差 $\lessapprox r$ 的无穷远线。共同终点都能写作 $(a,b,1)$，$|a|,|b|\lessapprox1$。星上的球计数 (1) 在这些坐标下仍成立，因双向畸变至多为次幂因子。

## 3　格点加法

写线为**线性方程**，系数是法向的复共轭。经第一中心并到达共同终点的各线给出 $b\simeq b_j$。确实第一系数 $\lessapprox r$，终点坐标有界到次幂，故第二系数为单位量，可除成一。经第二中心的线给出 $a\simeq a_i$。令 $A,B$ 分别为这些截距的极大 $r$ 分离子集。它们各自 $\lessapprox n$ 项，继承 [1864 式 (1)](1864_complex_short_segments_at_several_scales_and_small_projections.md#main)。例如所有截距落入半径 $t$ 的盘时，对应的线落在半径 $\lessapprox t$ 的法向球，取每个截距一个代表即可。

每个第三中心可写为 $(1,-u,e)$，$|e|\lessapprox r$，$u$ 为单位量。取这些 $u$ 的极大 $r$ 分离子集 $U$。原中心里任意半径 $t\ge r$ 的参数盘至多对应 $\lessapprox nt^s$ 项，特别每个 $r$ 盘只损失 $\lessapprox1$。所以 $|U|\gtrapprox n$，且有 (1) 的复盘版本。选各保留参数的一位中心。经它的线给出 $ua+b\simeq c$，由第一系数减 $u$ 倍第二系数 $\lessapprox r$、线经过有界终点可知第二系数仍为单位量。截距 $c$ 至多有 $\lessapprox n$ 种。

将各终点分配给 $A\times B$ 的候选对，误差 $\lessapprox r$。每对只接收 $\lessapprox1$ 个终点，由双向换图界和原 $r$ 分离即知。因此 $|A|,|B|\gtrapprox n$，而对每个 $u\in U$ 有
$$
       G_u\subseteq A\times B,\quad |G_u|\gtrapprox n^2,\qquad
                    N_r\{ua+b:(a,b)\in G_u\}\lessapprox n.          \tag{2}
$$

用 [1845 第 3 节](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) 的三步路及交集论证。此处有两项尺度变化。三步路 $a,b',a',b$ 的三个和各给一个半径 $r$ 的中心，固定首尾和三个中心后，中间 $b',a'$ 各只有 $\lessapprox1$ 种选择，由 $r$ 分离和 $u$ 为单位量得到。因此原证明中的 $\gtrapprox n^3$ 条路仍给出 $\gtrapprox n^3$ 个中心三元组。把半径扩大常数倍后，照原证明得到 $A_u,B_u$ 各 $\gtrapprox n$ 项且 $N_r(uA_u+B_u)\lessapprox n$。其次，经过乘除单位量或按共同网格舍入，任何所用交集都至多损失次幂因子。故原证明以 $A_u\times B_u$ 的交集选出某个 $u_0$ 和 $U'\subset U,\ |U'|\gtrapprox n$，使 $X=A_{u_0}$ 满足
$$
                  N_r(X-X),\quad N_r(X-(u/u_0)X)\lessapprox n
                                              \qquad (u\in U').
$$
这里第二式是先得到 $uX+B_{u_0}$、$u_0 X+B_{u_0}$ 都小，再消去公共的加项并除以 $u_0$。$X$ 与 $U'/u_0$ 各自继承 [1864 式 (1)](1864_complex_short_segments_at_several_scales_and_small_projections.md#main)，与该篇定理矛盾。$\square$

---

<a id="english"></a>

# Nonconcentration in each star of a complex projective table rules out the incidence count of a finite plane

## 1. Separation only at the error scale

In $\mathbb{CP}^2$ use unit columns for points and line normals and the sine distance. Let $r\downarrow0$, fix $0<s<1$, $n=r^{-s}$. There are at most $n^{2+o(1)}$ points and at most $n^{2+o(1)}$ lines, $r$-separated on each side. Distinct designated flags satisfy $|P^*L|\le r^{1-o(1)}$. Suppose among the designated neighbors of **every vertex**, each ball of radius $r\le t\le1$ contains at most
$$
                          r^{-o(1)} n t^s                            \tag{1}
$$
neighbors, with all subpower losses uniform.

**Theorem.** The number of flags cannot reach $n^{3-o(1)}$.

[Note 1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#english) requires minimum distance at least $r^{o(1)}$. Here distances can be as small as $r$. We use (1) to find adequate separation for the few joins and intersections actually needed. Write $M\lessapprox N$ for $M\le r^{-o(1)}N$. Call a number a unit if its modulus and reciprocal modulus are $\lessapprox1$, and write $a\simeq b$ for $|a-b|\lessapprox r$. These conventions cover a bounded number of operations.

## 2. Three centers on the line at infinity

Suppose there are $\gtrapprox n^3$ flags. Maximum degree is $\lessapprox n$ by (1). Prune low degrees to leave every active degree $\gtrapprox n$ and still $\gtrapprox n^3$ flags, taking the initial flag count divided by twice the total number of vertices as threshold. When dropping near neighbors from a set of $\gtrapprox n$ neighbors, take $r^\epsilon$ with $\epsilon\downarrow0$ slowly enough that $r^{\epsilon s}$ beats any prescribed fixed powers of the finitely many previous subpower losses. By (1) the loss is negligible. Slow down the choices successively if needed.

Take any remaining line $l$, with neighbors as centers. At each center $z$ retain neighboring lines $l'$ at unit distance from $l$. On $l'$ take neighbors $w$ at unit distance from $z$. Each resulting $w$ has pairing of unit modulus order with $l$. Indeed the two-column matrix of $z,w$ has least singular value on its span at least a constant times their projective distance. Projecting the two normals on this span gives
$$
                d(l,l')\le C\frac{|w^*l|+O(r^{1-o(1)})}{d(z,w)}
$$
since $z,w$ are approximately incident to $l'$ and $z$ to $l$. The same two-column bound confines all candidate joins to one ball of radius $\lessapprox r$. Such a ball contains only $\lessapprox1$ original labels by packing in the fixed-dimensional space of projectors. Thus each center reaches $\gtrapprox n^2$ distinct endpoints.

The counts of centers reaching each endpoint sum to $\gtrapprox n^3$. Dropping endpoints with fewer than a sufficiently small $r^{o(1)}n$ centers leaves $\gtrapprox n^2$ endpoints with $\gtrapprox n$ centers each. The centers belong to one star. Use (1) to choose three centers successively at pairwise unit distances. There are $\gtrapprox n^5$ combinations of triples with endpoints. Fix the first two centers $z_1,z_2$ so that $\gtrapprox n$ third centers each have $\gtrapprox n^2$ common endpoints.

Use $z_1,z_2$ and one common endpoint as coordinate columns. The wedge of the first two columns and the pairing of the third with $l$ have unit size. The first two pairings with $l$ have size $\lessapprox r$. Thus matrix and inverse have norms $\lessapprox1$ and $l$ is the line at infinity up to $\lessapprox r$. All common endpoints have form $(a,b,1)$ with $|a|,|b|\lessapprox1$. The star counts (1) survive these coordinates by subpower distortion in both directions.

## 3. Addition on the grid

Write lines as **linear equations**, with coefficients conjugate to the normals. Lines through the first center reaching common endpoints give $b\simeq b_j$. Their first coefficient is $\lessapprox r$, and the endpoint coordinates are bounded up to subpower factors, so the second coefficient is a unit and can be made one. The second center gives $a\simeq a_i$. Let $A,B$ be maximal $r$-separated subsets of the respective intercepts. Both have $\lessapprox n$ elements and inherit [Note 1864, (1)](1864_complex_short_segments_at_several_scales_and_small_projections.md#english). For instance intercepts in a disk of radius $t$ give lines in a normal ball of radius $\lessapprox t$, taking one representative per intercept.

Each third center may be written $(1,-u,e)$, $|e|\lessapprox r$, $u$ a unit. Take a maximal $r$-separated subset $U$ of the parameters $u$. In the original list, a parameter disk of radius $t\ge r$ accounts for at most $\lessapprox nt^s$ centers, so each $r$-disk costs only $\lessapprox1$. Thus $|U|\gtrapprox n$ with the complex disk version of (1). Select one center per retained parameter. Lines through it give $ua+b\simeq c$. Their first coefficient minus $u$ times the second is $\lessapprox r$, and incidence to a bounded endpoint makes the second coefficient a unit. There are $\lessapprox n$ possible intercepts $c$.

Assign endpoints to candidate pairs of $A\times B$ up to error $\lessapprox r$. Each pair receives only $\lessapprox1$ endpoints by the two-way coordinate bounds and original $r$-separation. Hence $|A|,|B|\gtrapprox n$ and for each $u\in U$,
$$
      G_u\subseteq A\times B,\quad |G_u|\gtrapprox n^2,\qquad
                      N_r\{ua+b:(a,b)\in G_u\}\lessapprox n.         \tag{2}
$$

Apply the three-step walk and intersection argument of [Note 1845, Section 3](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#english) with two scale adjustments. The three sums along $a,b',a',b$ each give a center of radius $r$. Fixing the endpoints and three centers leaves only $\lessapprox1$ choices of $b',a'$ by $r$-separation and the unit bound on $u$. Thus the $\gtrapprox n^3$ walks in that proof still yield $\gtrapprox n^3$ center triples. Enlarging the radius by a constant as there gives $A_u,B_u$ of size $\gtrapprox n$ each and $N_r(uA_u+B_u)\lessapprox n$. Second, multiplication or division by a unit and rounding to a common grid cost only subpower factors on the intersections used. The overlap argument on $A_u\times B_u$ selects $u_0$ and $U'\subset U,\ |U'|\gtrapprox n$, such that $X=A_{u_0}$ satisfies
$$
                  N_r(X-X),\quad N_r(X-(u/u_0)X)\lessapprox n
                                             \qquad (u\in U').
$$
For the second bound one first makes $uX+B_{u_0}$ and $u_0X+B_{u_0}$ small, eliminates the common summand and divides by $u_0$. Both $X$ and $U'/u_0$ inherit [Note 1864, (1)](1864_complex_short_segments_at_several_scales_and_small_projections.md#english), a contradiction. $\square$
