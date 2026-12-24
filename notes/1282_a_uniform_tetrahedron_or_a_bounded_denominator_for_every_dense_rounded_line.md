# 1282　稠密取整直线要么给出定量四面体，要么斜率接近小分母有理数

2026-12-24 UTC · 手册第 2 问 · [缺失的方差](1281_a_logarithmic_gain_from_the_one_missing_variance_in_rounded_hyperplanes.md#res) · [English proof](#english)

<a id="main"></a>

## 1　对任取的一定比例位置一致成立

固定 $0<\delta\le1$，写 $[M]_0=\{0,\ldots,M-1\}$。取实数 $0\le c\le M,\ \lambda\in\mathbb R$。对 $j\in[M]_0$ 用
$$
                  t=j/M,\quad y=\lfloor ct+\lambda\rfloor,\quad
                  e=y-ct-\lambda .
$$

**引理 1。** 存在只依赖 $\delta$ 的正整数 $B$ 和常数 $\rho>0$。满足下列条件之一。

1. 有整数 $1\le q\le B,\,0\le p\le q$ 使 $|qc-pM|\le B$。
2. $c>0$，对每个 $J\subseteq[M]_0,\ |J|\ge\delta M$，下列点的凸包都包含半径 $\rho$ 的三维实心球。
$$
                           (t,e,t^2+t e/c),\qquad j\in J .          \tag{1}
$$

第二种情形的中心可以依赖 $J,c,\lambda$。由三维 Carathéodory 或直接由以下证明，甚至可只用所选点中的四点形成这样的四面体。下文给出的常数是存在性的。

<a id="limit"></a>

## 2　斜率没有小分母逼近时的联合分布

反设对每个 $B=l\to\infty,\rho=1/l$ 都有反例。由 $q=1$ 的条件，$M,c,M-c$ 均趋于无穷。对任意固定正整数 $h$，
$$
                      \operatorname{dist}(hc,M\mathbb Z)\longrightarrow\infty.
$$
对于任意由连续位置组成的整数区间 $I$，有限等比和给出
$$
 \left|\frac1M\sum_{j\in I}\exp(2\pi\mathrm i h(cj/M+\lambda))\right|
       \le \frac1{2\,\operatorname{dist}(hc,M\mathbb Z)} .
$$
分母最终非零。确实，$|\sin\pi u|\ge2\operatorname{dist}(u,\mathbb Z)$。负频率同样成立。对每个固定 $t$ 子区间，零频率的归一化和收敛到其长度。先对圆周上的三角多项式，再用连续函数的一致逼近及分段常数逼近，知 $(t,\{ct+\lambda\})$ 的整表经验分布趋于单位正方形的均匀分布。将圆周在零处切开无碍，因为极限不给该处质量。这里 $\{\cdot\}$ 表小数部分。

所取的 $J$ 上单点仍给质量 $1/M$，总质量至少 $\delta$。在紧矩形 $[0,1]\times[-1,0]$ 上取弱收敛子列，极限 $\mu$ 被面积支配且质量至少 $\delta$。由 $c\to\infty$，(1) 的极限是 $\mu$ 在 $(t,e)\mapsto(t,e,t^2)$ 下的像。

<a id="hull"></a>

## 3　极限支撑不共面

若极限支撑在一平面内，则有不恒为零的 $a+bt+de+ft^2$ 在正面积集上消失。这不可能。若 $d\ne0$，每个 $t$ 至多一个 $e$。若 $d=0$，则只有有限个 $t$。所以极限支撑有四个仿射独立的点。给它们各取一个小开邻域，使任取各一点所得四面体都包含同一固定正半径的球。这由重心坐标的连续性成立。各邻域都有正极限质量，故沿子列最终各有所选点。与 $1/l$ 的反例矛盾。$\square$

<a id="exception"></a>

## 4　有小分母逼近时的有限清单

若引理 1 第一种情形成立，令 $\gamma=c-pM/q$。每个位置均满足
$$
                y=\lfloor pj/q\rfloor+k_j,\qquad
                k_j=\lfloor\{pj/q\}+\gamma t+\lambda\rfloor .
$$
因为 $|\gamma|\le B/q$，整条记录上 $k_j$ 只有至多 $2B+3$ 种可能。若 $0\le y\le C M$，每个 $k_j$ 都在 $[-M,CM]$。给定任意至少 $\delta M$ 个选中位置，至少 $\delta M/(2B+3)$ 个来自同一条预定记录
$$
                         y=\lfloor pj/q\rfloor+k .
$$
总共只要 $O_{\delta,C}(M)$ 条这样的记录，允许 $c,\lambda$ 任取实数。每条仅保留给定高度范围内的项即可。

<a id="english"></a>

## English proof

Fix a density $\delta>0$. For real $0\le c\le M$ and any real $\lambda$ put $t=j/M$, $y=\lfloor ct+\lambda\rfloor$ and $e=y-ct-\lambda$ at $j=0,\ldots,M-1$. There are $B\ge1$ and $\rho>0$ depending only on the density such that either $|qc-pM|\le B$ for integers $1\le q\le B$, $0\le p\le q$, or $c>0$ and every choice of at least $\delta M$ entries contains four points of (1) whose tetrahedron contains a ball of radius $\rho$.

Otherwise take counterexamples with $B=l,\rho=1/l$ and $l\to\infty$. The first alternative fails, so $c,M-c$ tend to infinity and for each fixed positive integer $h$, $\operatorname{dist}(hc,M\mathbb Z)\to\infty$. On every integer interval of indices the sum of $\exp(2\pi\mathrm i h(cj/M+\lambda))$ divided by $M$ is at most $1/(2\operatorname{dist}(hc,M\mathbb Z))$ in magnitude by the geometric progression formula. Approximate continuous periodic functions by trigonometric polynomials, keeping $t$ in fixed intervals. The full empirical measure of $(t,e)$ converges to uniform area on $[0,1]\times[-1,0]$. Cutting the circle at zero is legitimate since the limit gives zero mass there.

On the selected sublist keep mass $1/M$ at each entry and pass to a weak limit. It has mass at least $\delta$ and is dominated by area. The limiting map for (1) is $(t,e)\mapsto(t,e,t^2)$. Its image measure cannot be supported on a plane because a nonzero polynomial $a+bt+de+ft^2$ has zero set of area zero. Choose four affinely independent support points and small open neighborhoods of each. All tetrahedra using one point from each neighborhood contain a common ball of positive radius by continuity of barycentric coordinates. Each neighborhood eventually contains a selected point, a contradiction.

In the first alternative $y-\lfloor pj/q\rfloor=\lfloor\{pj/q\}+(c-pM/q)t+\lambda\rfloor$ takes at most $2B+3$ integer values. For $0\le y\le CM$ one value in $[-M,CM]$ covers at least $\delta M/(2B+3)$ of the selected positions. Over the exceptional slopes we need only $O_{\delta,C}(M)$ possible lists of the form $y=\lfloor pj/q\rfloor+k$, restricted to legal heights.
