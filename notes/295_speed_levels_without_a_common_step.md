# 295　按速度选取锚点，去掉等差列的共同步幅

2026-12-17 · [English proof](#english) · [任意支撑与方向熵](275_progressions_sparse_supports_and_entropy.md#main) · [共同步幅下的紧阶](294_optimal_grid_growth_and_bits_for_four_indices.md#models) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　结论

令 $P\subset\mathbb R^m$ 有 $N$ 个点。每条记录是 $P$ 中一条 $q$ 项等差列，$q\ge4$ 为偶数，$R=2N/q$。映射 $F=(X,Y)$ 为 $C^2$，在 $P$ 上单射。沿每条记录的实线段，两像坐标为无极点的有理函数，分子、分母的次数均至多 $d\ge1$。查询为每条记录的任意 $q/2$ 项的像凸包。刺点可在平面任取。

沿用 [275](275_progressions_sparse_supports_and_entropy.md#main) 的方向频率条件。每个出现的步向量 $v$ 都有一批互不相交的同向同步长记录覆盖至少 $\delta N$ 个点，$\delta>0$ 固定。**不要求存在线性形式 $l$ 使 $l(v)=1$。** 设
$$
 A_p(v)=dX(p)v,\qquad D_p(v)=\det\big(dF(p)v,d^2F(p)[v,v]\big).
$$
若每个点处通过该点的记录的非零 $|A_p(v)|$ 之比至多 $q^C$，对固定的 $C$ 取 $\beta=0$。不作限制时取 $\beta=1$。

**定理 1。** 上述查询有横截集，规模为
$$
 \boxed{\displaystyle
 O_{\delta,C}\!\left(Rd\,
       \frac{(\log R)^{3+\beta}}{(\log\log R)^{1+\beta}}\right)}
 \qquad (R\to\infty).
 \tag{1}
$$
一般速度时分母为 $(\log\log R)^2$。两种情形都只比共同步幅下的上界多一个 $\log\log R$。固定 $d\ge2$ 时，即使允许没有共同步幅的输入，也不能低于相应的共同步幅下界，见 [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) 和 [293](293_four_direction_indices_in_planar_weak_nets.md)。有速度限制时下界取足够大的固定 $C$。这些都是等差列查询的上界，尚不能覆盖任意重凸集。

思路是只对一个速度档位选择锚点。每一档用一组等距竖线，在与该档速度相当的距离内选点。然后只对实际选中的点和档位计算纵向偏移。

<a id="local"></a>

## 2　局部计数式

令 $K=2^{16}d$（取 $d$ 为正整数），$\ell=q/K$，$m_0=\lfloor\ell/2^{40}\rfloor$。设 $\ell\ge2^{48}$。对每个 $p\in P$，令 $I_p$ 是所有满足下列条件的二进数 $\lambda=2^j$ 的集合。存在经过 $p$ 的记录，其步向量 $v$ 满足
$$
                     \lambda/4\le|A_p(v)|\le8\lambda .
 \tag{2}
$$
记 $J_p$ 为把 $X$ 换成 $Y$ 所得的集合。对 $\lambda\in I_p$，用 $b_p(\lambda)$ 表示满足 (2) 的记录的非零 $D_p(v)/A_p(v)$ 占用的带符号二进档数，每一档为 $\sigma[2^i,2^{i+1})$，$\sigma=\pm1$。

**引理 2。** 即使没有方向频率条件，也有
$$
 \tau\le \frac{128}{m_0}
 \sum_{p\in P}\left(|J_p|+
                   \sum_{\lambda\in I_p}(1+b_p(\lambda))\right).
 \tag{3}
$$
右边还可按如下方式缩小。$J_p$ 只统计沿整条记录 $X$ 恒定的情形。

**证明。** 对每个出现的 $\lambda$，用间距 $m_0\lambda/8$ 的等距竖线，平移相位在一个周期中均匀选取。只在 $\lambda\in I_p$ 且 $X(p)$ 距某条竖线不超过 $8\lambda$ 时选中 $(p,\lambda)$。每对被选中的概率至多 $128/m_0$。加入 $F(p)$ 以及每个计入 $b_p(\lambda)$ 的档所对应的点
$$
                      F(p)+(0,\sigma 2^{i-23}\ell^2).
 \tag{4}
$$
对 $J_p$ 用水平线作同样选择，只加入 $F(p)$。总量的期望至多为 (3) 右边。下面证明每一种相位选择都成功。

取任一查询。[273 引理 3 及第 4 节](273_rational_grid_curves_and_cubic_direction_counts.md#blocks) 给出一个长度在 $[\ell/2,\ell]$ 的参数段，其中有依次三个所选标签 $a,b,c$，相邻差至少 $\ell/10$。横坐标若不恒定，段内横向速度不为零、不变号且绝对值至多变化四倍。若 $D$ 不恒零，它也有相同的两条性质。沿记录横坐标恒定时改用纵向速度，此时由单射性纵坐标不恒定。

先取横坐标不恒定的情形。用 $p_b$ 表示标签 $b$ 处的源点，取 $\lambda\le|A_{p_b}(v)|<2\lambda$。从 $b$ 至 $b+m_0$ 都在好段中，所有这些标签满足 (2)。相邻横坐标差的绝对值介于 $\lambda/4$ 与 $8\lambda$ 之间，且横坐标单调。因此总横距至少 $m_0\lambda/4$，必跨过一条竖线，某个标签到该线的横距不超过 $8\lambda$。它对应的 $(p,\lambda)$ 已选中。

若 $D$ 恒零，$F(p)$ 在 $a,c$ 的像的连线上。否则以 $X(p)$ 截取 $a,c$ 和 $b,c$ 两条弦。由 [273 式 (5)](273_rational_grid_curves_and_cubic_direction_counts.md#blocks)，以 $\ell^2 |D_p(v)/A_p(v)|$ 为单位，前一纵距至少 $2^{-21}$，后一纵距至多 $2^{-29}$，非零纵距的符号都等于 $D_p(v)/A_p(v)$ 的符号。故 (4) 中对应的一点夹在两截点之间。横坐标恒定的情形用纵向速度找到锚点，单调性保证其像在两端的连线上。取一个规模不超过期望的相位选择即得结论。$\square$

<a id="count"></a>

## 3　熵估计

**定理 1 的证明。** 当 $q\ge R$ 时，[275 第 5 节](275_progressions_sparse_supports_and_entropy.md#long) 已给出 $O(Rd)$。当 $q\le 2^{64}d(\log R)^2$ 时，$N=Rq/2$ 已足够。其余情形 $q<R$，$\ell\ge2^{48}$，且 $\log q=\Omega(\log\log R)$。

由 [275 式 (3)](275_progressions_sparse_supports_and_entropy.md#main)，存在 $t=O_\delta(\log R/\log q)$ 个向量，使每个 $v$ 均是它们的整系数组合除以正整数，各系数绝对值与分母均小于 $q$。空表时无须证明。取 $B=1+tq$，则 $\log B=O_\delta(\log q)$。

在固定点 $p$，对一次式 $dX(p)v,dY(p)v$ 和三次式 $D_p(v)$ 分别用 [273 引理 2](273_rational_grid_curves_and_cubic_direction_counts.md)。一次式的非零绝对值各用 $O(t)$ 个端点比至多 $B^2$ 的区间覆盖，三次式用 $O(t^3)$ 个端点比至多 $B^4$ 的区间覆盖。于是
$$
 |I_p|=O_C(t^\beta\log B),\qquad |J_p|=O(t\log B).
$$
对每个固定的 $\lambda\in I_p$，分母的变化比至多 $32$，故
$$
                     b_p(\lambda)=O(t^3\log B).
$$
代入 (3) 得 $O_C(Rd\,t^{3+\beta}\log^2 B)$。利用 $t$ 与 $\log B$ 的上界即得 (1)。$\square$

在共同步幅下，锚点可一次选好，对每一对宽区间只需把比值分成二进档。这里先把分母分档，再分比值，多出的对数来自这一步。对步向量数受限的情形，[297](297_modular_anchors_for_polynomially_many_steps.md#main) 用模素数选点省去了这个对数。

<a id="english"></a>

## Speed levels in the absence of a common step

Let $P\subset\mathbb R^m$ have $N$ elements. A record consists of $q$ consecutive terms of a nonconstant arithmetic progression in $P$, with $q\ge4$ even. Put $R=2N/q$. Let $F=(X,Y)$ be $C^2$ and injective on $P$. On each full real segment of a record both coordinates are pole-free rational functions with numerators and denominators of degree at most $d\ge1$. For each record take all hulls of the images of half its labels as queries.

Assume that for every step vector $v$ occurring in the family, disjoint records with that step vector cover at least $\delta N$ labels, where $\delta>0$ is fixed. There need be no common linear functional taking value one on all step vectors. Write $A_p(v)=dX(p)v$ and $D_p(v)=\det(dF(p)v,d^2F(p)[v,v])$. Set $\beta=1$ in general and $\beta=0$ if at each label the nonzero absolute horizontal speeds of incident records have ratio at most $q^C$ for a fixed $C$.

**Theorem.** As $R\to\infty$ the transversal number of these queries is
$$
           O_{\delta,C}\!\left(Rd\,\frac{\log^{3+\beta}R}
                                      {(\log\log R)^{1+\beta}}\right).
$$
This leaves a factor of $\log\log R$ above the common-step bounds. For fixed $d\ge2$ the respective lower bounds already hold on grids with a common step, by [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) and [293](293_four_direction_indices_in_planar_weak_nets.md#english), taking a sufficiently large fixed $C$ in the bounded-speed case. The theorem concerns the specified queries only.

**Local bound.** Put $K=2^{16}d$ for integer $d$, $\ell=q/K$, $m_0=\lfloor\ell/2^{40}\rfloor$ and assume $\ell\ge2^{48}$. Let $I_p$ consist of the powers of two $\lambda$ for which some incident record satisfies $\lambda/4\le |A_p(v)|\le8\lambda$. Define $J_p$ using vertical speeds, restricted to records on which $X$ is constant. For each $\lambda\in I_p$ count the occupied signed bins $\sigma[2^i,2^{i+1})$ of $D_p(v)/A_p(v)$ among those incident records satisfying the displayed speed test. Denote that count by $b_p(\lambda)$. Even without a frequency assumption,
$$
              \tau\le\frac{128}{m_0}
              \sum_{p\in P}\left(|J_p|+
                         \sum_{\lambda\in I_p}(1+b_p(\lambda))\right).
$$
Indeed, for each speed level $\lambda$ select a uniformly translated family of vertical lines of spacing $m_0\lambda/8$. For $\lambda\in I_p$ select the pair $(p,\lambda)$ if $X(p)$ is within $8\lambda$ of one of these lines. Its probability is at most $128/m_0$. Add $F(p)$ and one point $F(p)+(0,\sigma 2^{i-23}\ell^2)$ for each counted bin. For $J_p$ use horizontal lines and add only $F(p)$. This gives the claimed bound in expectation.

Every choice of phases succeeds. By [273, Lemma 3 and Section 4](273_rational_grid_curves_and_cubic_direction_counts.md#blocks), each query has three selected labels $a<b<c$ at least $\ell/10$ apart in a good parameter interval of length between $\ell/2$ and $\ell$. If $X$ is nonconstant on the record, on this interval its derivative has fixed nonzero sign and varies in magnitude by a factor at most four. The same holds for $D$ unless it vanishes identically. Choose the power of two $\lambda$ just below or equal to the absolute horizontal speed at $b$. All labels from $b$ to $b+m_0$ satisfy the test for this $\lambda$. Their image abscissae are monotone, advancing by between $\lambda/4$ and $8\lambda$ in absolute value. Their span is at least twice the line spacing. A label $p$ next to a crossing is selected.

If $D$ vanishes identically the image of the anchor lies on the chord from $a$ to $c$. Otherwise intersect the chords from $a$ to $c$ and from $b$ to $c$ with the vertical line through $F(p)$. By [273, equation (5)](273_rational_grid_curves_and_cubic_direction_counts.md#blocks), in units of $\ell^2|D_p(v)/A_p(v)|$ the first vertical displacement has magnitude at least $2^{-21}$, the second at most $2^{-29}$. Nonzero displacements have the sign of $D_p(v)/A_p(v)$. The corresponding added point lies between them. If $X$ is constant the same selection using vertical speed gives an anchor on the chord by monotonicity. A choice costing at most the expectation proves the local bound.

**Counting levels.** For $q\ge R$ use [275, Section 5](275_progressions_sparse_supports_and_entropy.md#long), which gives $O(Rd)$. For $q\le 2^{64}d\log^2 R$ use all $N$ labels. Otherwise $\log q=\Omega(\log\log R)$ and $\ell\ge2^{48}$. By [275, equation (3)](275_progressions_sparse_supports_and_entropy.md#main) every step is an integral combination of $t=O_\delta(\log R/\log q)$ fixed vectors divided by a positive integer, with coefficients and denominator smaller than $q$ in absolute value. Take $t\ge1$ and $B=1+tq$, so $\log B=O_\delta(\log q)$. At each $p$ the two first derivatives are linear in the step and $D_p$ is cubic. By [273, Lemma 2](273_rational_grid_curves_and_cubic_direction_counts.md), after restoring denominators the nonzero absolute values of each linear form lie in $O(t)$ intervals of ratio at most $B^2$ and those of the cubic in $O(t^3)$ intervals of ratio at most $B^4$. Hence $|I_p|=O_C(t^\beta\log B)$ and $|J_p|=O(t\log B)$. For a fixed $\lambda$ the denominator varies by at most a factor of $32$ in magnitude, giving $b_p(\lambda)=O(t^3\log B)$. The local bound gives $O_C(Rd\,t^{3+\beta}\log^2 B)$ and substitution proves the theorem. See [297](297_modular_anchors_for_polynomially_many_steps.md#english) for a sharper bound when the number of step vectors is polynomial in the record length. $\square$
