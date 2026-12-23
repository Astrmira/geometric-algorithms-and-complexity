# 964　晚期真弓高的对数在任意多项式精度下具有次多项式加法秩

2026-12-23 · [子集乘积的二次计数](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main) · [旧的三次门槛](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#rank) · [早期表上的共同恢复](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#real) · [晚期选择](963_the_planar_matching_reduction_for_every_positive_parameter_exponent.md#rows) · [English proof](#english)

<a id="rank"></a>

## 1　精度作为一个参数

记 $d_\eta(U)$ 为有限实数集 $U$ 中一个最大子集的大小，要求这个子集的所有不同下标子集之和两两距离至少 $\eta$，包括空集。以下用二进对数。

**引理 1。** 在同一个 $z\in\mathbb R^s$ 上对任意多个非零有理式取绝对值和对数。设整数分子、分母的次数和系数绝对值之和都不超过固定的 $D$，且分母非零。所得集合 $V$ 满足
$$
         d_\eta(V)\le C_D(s+1)\log(2/\eta),\qquad 0<\eta\le1.       \tag{1}
$$
若 $U$ 每项都有一项这样的对数与之相差至多 $\eta/(4|U|)$，对 $U$ 也有相同量级的界。

**证明。** 取 $l\ge1$ 个合格项。令 $q=\lceil1/\eta\rceil$，将每个有理式取 $q$ 次幂。沿用 404 定理 1 的子集乘积，同一公共分母下 $2^l$ 个绝对值依次至少差两倍。因此调正符号后的 $2^{2^l}$ 个子集和均不同。每个相应整系数多项式次数至多 $Dql$，系数绝对值至多 $(2D)^{ql}$，故
$$
          2^l\le O_D(ql)\binom{s+Dql}{s}.
$$
把 $s$ 增至至少一，取对数后除以 $s$，令 $t=l/s$。因 $\log(2s)/s=O(1)$，
$$
                    t\le O_D(1+\log q+\log(1+t)).
$$
这给出 (1)。对子集和作扰动后每个差值改变至多 $\eta/2$，用 $\eta/2$ 替代 $\eta$ 即可。$\square$

<a id="real"></a>

## 2　一个固定的真实数集，各种精度一起成立

对任一有限平面输入 $P$，设 $\mathcal L(P)$ 为其全部横坐标互异的非共线三点的绝对竖直内插误差的二进对数集合。允许在研究某类输入时先逐个输入指定一套可逆仿射坐标，在本篇中始终使用这套坐标。

**定理 2。** 若一类平面输入没有任何固定的 $O(R^{3/2-\xi})$ 弱网改进，$\xi>0$，则沿一列 $R\to\infty$ 能取到本类真实输入及 $U\subseteq\mathcal L(P)$，其中
$$
  |U|\ge m^{1-o(1)},\qquad \log m=\Theta(\log R),\qquad
  |u-v|\ge1\quad (u\ne v\in U).
$$
同一个 $U$ 对每个固定 $0\le b<1$ 均满足
$$
              d_{\,2^{-m^b}}(U)\le m^{b+o(1)} .                    \tag{2}
$$
特别地，只要 $\log(2/\eta)=m^{o(1)}$ 且 $0<\eta\le1$，就有 $d_\eta(U)=m^{o(1)}$。实参无理、彼此代数相关都允许。

**证明。** 在本类的困难输入上用 [405 §2](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale)、954 和 963 第 2 节。无需抽窗口。每个非空区间取一个真实三点组。总行数为 $m^{3+o(1)}$，每区间每标号至多出现 $m^{o(1)}$ 次，每行有 $m^{1+o(1)}$ 次出现，故非空区间数至少 $m^{1-o(1)}$。这些三点都来自实际输入，行内横坐标互异。横向平移缩放与纵向剪切平移不变更绝对弓高，纵向反射也不改变它。共同的纵向正缩放会给全部对数加同一常数。把弓高除回原尺度得到 $U$，区间分离保留。

对任意固定 $\epsilon>0$ 足够小，962 在这**同一张**早期表上给所有标号恢复两坐标。用所恢复坐标求三点内插误差，另把除回原尺度的乘数作为一个公共实参数。由 963 式 (2) 及其下的扰动界，所得每个对数都与目标相差至多 $2^{-m^{1-o(1)}}$。所有这些有理式共有至多 $2m^\epsilon+1$ 个实参数，复杂度只依赖 $\epsilon$。因 $|U|\le m^{3+o(1)}$，引理 1 对 $\eta=2^{-m^b}$ 给
$$
                   d_\eta(U)\le O_\epsilon(m^{\epsilon+b}).
$$
先固定 $\epsilon$ 再令 $m$ 增大，最后让 $\epsilon$ 任意小。这里的真值集合从原行直接选定，未随恢复方案改变。最后一项也可直接在引理 1 中使用给定的 $\eta$。$\square$

<a id="use"></a>

## 3　对几何输入类的推论

**推论 3。** 假设存在任意固定的有限 $p\ge0$ 和 $0<\eta_R\le1$，其中 $\log(2/\eta_R)=R^{o(1)}$。若对本类所有输入和每个两两相距至少一的 $U\subseteq\mathcal L(P)$ 一致有
$$
                     |U|\le R^{o(1)}(1+d_{\eta_R}(U))^p ,          \tag{3}
$$
则本类存在固定的 $O(R^{3/2-\xi})$ 弱网改进，$\xi>0$。

否则定理 2 的左边至少为 $R^c$，某个固定 $c>0$，而 (3) 右边为 $R^{o(1)}$。旧的 $p<3$ 限制和固定精度限制都可去掉。若只要求 420 原来的 $d_2$，用 $d_2\le d_1$ 即可。

还有一个直接读法。在 (2) 的每个精度下，一组极大的合格项能用系数 $-1,0,1$ 的和在误差小于 $\eta$ 的意义下生成全体 $U$。这是因为再加入新值时破坏分离的两份和必有且只有一份含新值。此叙述不限制整数等差数列的长度。例如 $U=\{1,\ldots,L\}$ 在 $\eta\le1$ 时，所有子集和都是整数，至多有 $1+L(L+1)/2$ 个，因而 $d_\eta(U)=O(\log(2L))$。尚不能从 (2) 排除一般实点集。

<a id="english"></a>

## English proof

Let $d_\eta$ denote the largest number of entries whose distinct subset sums differ by at least $\eta$. Raise the rational functions to $q=\lceil1/\eta\rceil$ before applying Note 404. The cleared products have degree at most $Dql$ and their signed sums have coefficients bounded by $(2D)^{ql}$. Counting these sums gives (1), also under termwise errors of at most $\eta/(4|U|)$.

Choose a true late triple per nonempty interval in Note 963 before window sampling. This gives the same separated set of logarithms for every recovery exponent in Note 962. Return to the input heights by one additional real scale parameter. For any fixed $\epsilon>0$ the logarithms are approximated to $2^{-m^{1-o(1)}}$ by bounded-complexity expressions in at most $2m^\epsilon+1$ parameters. Equation (1) gives (2) upon letting $\epsilon$ decrease. Consequently any fixed polynomial relation (3) forces a power saving for that input class. Long arithmetic progressions of logarithms show why the numerical rank condition alone is insufficient.
