# 2372　一条代数分支的 Taylor 多项式可以同时还原一个点周围的全部好行

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2370](2370_weighted_partitioning_for_growing_line_degrees.md) · [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md) · [有限核验](../experiments/handbook_20261223/growing_degree_partition_roots_and_triangular_dimensions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个中心只选一次根

取 [2370](2370_weighted_partitioning_for_growing_line_degrees.md#s1) 的 $H,T,k,L$，称满足该处式 (1) 的行是好行。记 $H=\sum_j c_j(X,Y)Z^j$，固定一个 $\|c_\ell\|_{\rm coeff}=1$ 的系数。对
$$
                          c_\ell,\quad c_k,\quad
                           \operatorname{disc}_Z H
$$
同时用 [2369](2369_complex_polydiscs_from_separated_stars.md#s2)。它们都非零，总次数至多 $(2k+1)T\le dK^{70}$。常数多项式也按同一上界处理。除去 $o(|P|)$ 个点，在每个余点 $p$ 周围有一个半径 $m^{-O_C(1)}$ 的复二重圆盘，三个多项式均无零点，且
$$
                      |c_\ell(z)|\ge \exp(-O_C(dK^{70}\ln m)).
                                                                    \tag{1}
$$
再将半径按 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s1) 缩小，使根差有该处的倍率界。$kT$ 是多项式量，半径仍是 $m^{-O_C(1)}$。把半径统一取为 $r=m^{-B}$，$B$ 只依赖于 $C$。

称上述余点中至少有 $T+1$ 条好邻行的为好点。每个好点都有一个次数至多 $d$ 的实多项式 $F_p$，满足
$$
 \begin{split}
       \|F_p\|_{\rm coeff}&\le m^{O_C(d)},\\
       \|F_p(X,s_iX+b_i)-q_i(X)\|_{\rm coeff}
             &\le \exp(-dK^{360})\qquad (i\text{ 为任意好邻行}),     \tag{2}\\
       \|H(X,Y,F_p(X,Y))\|_{\rm coeff}
             &\le \exp(-dK^{350}).                                 \tag{3}
 \end{split}
$$
好点的定义只用于这一步。式 (3) 是关于全平面系数的估计，使得不同中心可以在另一个位置比较。

<a id="s2"></a>

## 2　先在短复线段上比较，再外推整条直线

取半径 $r_0=r/(2+2m^C)$，对任一好邻行 $i$ 写
$$
                   z(t)=(x_p+t,y_p+s_it),\qquad
                    v(t)=q_i(x_p+t),\qquad |t|\le r_0 .
$$
由 [2370](2370_weighted_partitioning_for_growing_line_degrees.md#s1) 式 (1)，有 $|H(z(t),v(t))|\le e^{-L/4}$。这里代入的横坐标模至多 $m^C+1$，且 $|v(t)|\le m^{O_C(d)}$。将原行平移至穿过中心，纵坐标改变量至多 $\tau$，代价至多 $\tau m^{O_C(T)}$，因为 $Z$ 的一次已经按 $d$ 收费。以上对整个复圆盘成立。

由 (1) 和 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3)，$v(t)$ 到最近根的距离至多 $\eta=\exp(-d K^{365})$。这是用 $k\le K^{31}$ 和 $L=dK^{400}$。因各 $v(0)$ 距同一点值 $w_p$ 至多 $e^{-L}$，可从第一条好行选一个在中心距其 $v(0)$ 不超过 $\eta$ 的根 $h$，它对所有好行的中心值均有 $2\eta$ 的距离界。由 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s4)，在上述每个 $t$ 盘内
$$
                         |v(t)-h(z(t))|\le 18k\eta .               \tag{4}
$$
所有方向用同一份全纯函数 $h$。

取 $h$ 在 $p$ 的总次数 $d$ 阶 Taylor 多项式，取各个系数的实部得到 $F_p$。因 $q_i$ 为实多项式，按 $t$ 求 Taylor 系数再取实部不增加误差。$v$ 原本的次数就至多 $d$，故 (4) 的 Cauchy 估计使
$$
           F_p(x_p+t,y_p+s_it)-q_i(x_p+t)
$$
的系数至多 $18 k\eta r_0^{-d}$。此处没有把一个局部 Taylor 余项直接送到远处。比较的是两个次数都至多 $d$ 的多项式的全部系数。

取 $d+1$ 个斜率按 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的平移插值，得 $\|F_p\|_{\rm coeff}\le m^{O_C(d)}$。再由斜率线上的读数移回原行，系数误差至多 $\tau m^{O_C(d)}$。合并平移的 $m^{O_C(d)}$ 倍即得 (2)。

<a id="s3"></a>

## 3　使方程在其他中心也可用

对上述每条过中心的平行线，(2) 与 [2370](2370_weighted_partitioning_for_growing_line_degrees.md#s1) 式 (1) 给出
$$
  \big\| H(x_p+t,y_p+s_it,F_p(x_p+t,y_p+s_it))\big\|_{\rm coeff}
                       \le e^{-dK^{360}}m^{O_C(T)} .
$$
多项式之积可用系数一范数估计，所有 $F_p$ 的乘积至多取 $k$ 次，故费用只为 $m^{O_C(T)}$。代入 $F_p$ 后二元总次数至多 $T$。取 $T+1$ 条好行，按 $t$ 的次数逐一插值斜率，再平移回去，得到 (3)。

<a id="s4"></a>

## 4　两个中心共用一条好行

若好点 $p,p'$ 共用好行 $i$，则
$$
                  \|F_p-F_{p'}\|_{\rm coeff}\le e^{-dK^{300}}.      \tag{5}
$$
先在 $p'$ 处用 (2) 和该点的行误差得两值之差至多 $m^{O_C(d)}e^{-dK^{360}}$。现在在 $p'$ 的整个复二重圆盘用 (3)，有 $|H(z,F_p(z))|$ 与 $|H(z,F_{p'}(z))|$ 至多 $m^{O_C(T)} e^{-dK^{350}}$。两函数的模均至多 $m^{O_C(d)}$。用 (1) 和 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3)，到最近根的距离均至多 $\exp(-dK^{310})$。中心值之差还更小。由 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s4) 最后一项，二重盘内两函数之差至多 $24k\exp(-dK^{310})$。二元 Cauchy 估计后平移，损失 $m^{O_C(d)}$ 倍，得 (5)。

因 (1) 只用一个大系数，判别式和首项的系数尺度在 (2) 至 (5) 中都没有进入误差预算。
