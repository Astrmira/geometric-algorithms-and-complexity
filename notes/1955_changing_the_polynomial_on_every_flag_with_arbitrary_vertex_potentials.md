# 1955　两端各给任意势，连多项式本身也可以逐旗改变

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两个微分](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) · [固定多项式](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) · [可逆传递](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) · [有限核验](../experiments/handbook_20261223/reversible_marks_and_changing_polynomial_weights.py) · [English proof](#english)

<a id="main"></a>

## 1　同一张表上可以逐面旗换权

假设一般平面弱网主幂为 $3/2$。在 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图上给每点、每行任意实势 $u_p,v_i$。记
$$
       X=\partial_x,\qquad Y=\partial_s-x\partial_b,\qquad
       \mathcal D f=(X^2Yf,Y^2Xf).
$$
[1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 证明多项式 $f$ 的 $\mathcal D f$ 恒零，当且仅当 $f=h(x,sx+b)+g(s,b)$。为检验两端的势，先排除这种本来就会抵消的权。

**定理。** 固定非负整数 $b_0,d_0,j$。存在 $C,\sigma>0$，使对充分大的 $m$，
$$
   2\le D\le m^\sigma,\quad H\ge1,\quad M=H+\log(2m),\quad
                 B=D^C M\le L=\log(1/\tau)
$$
时，至多 $m^{4-\sigma}$ 面旗能满足
$$
                  |u_p-v_i-f_e(x_p,s_i,b_i)|\le e^{-B}.            \tag{1}
$$
这里的选择与限制如下。

* 公共表有至多 $m^\sigma$ 组，每组至多 $b_0$ 个任意实数。逐旗选择一组和一个单值公式，给出全空间上的实多项式函数 $f_e(x,s,b)$。公式至多 $d_0$ 个局部量词，所用整式总次数至多 $D$，系数绝对值和至多 $e^H$。
* 代参后 $f_e$ 次数至多 $D$，非常数项系数模至多 $\exp(MD^j)$，常数项不限。要求
$$
                         \|\mathcal D f_e\|_\infty\ge e^{-MD^j},   \tag{2}
$$
取两个微分多项式的最大系数模。只要有一个分量合格即可，方向也可逐旗改变。

例如每面旗可自行用 $a_e xb+c_e$，其中 $a_e$ 可取任意非零整数，$|a_e|\le m^A$，$A$ 固定，$c_e$ 为逐旗短读数。固定公式次数、系数绝对值和为 $m^{O(1)}$ 时误差门槛可取某个固定负幂。与 [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#main) 比较，这里放开了非常数项的选择，但只给出存在某个正的组数指数，并限制 $D\le m^\sigma$。

<a id="ball"></a>

## 2　从一面实际旗得到一个开球

**证明。** 否则取 $C\to\infty,\sigma\downarrow0$ 的反例子列，有 $m^{4-o(1)}$ 面成功旗。固定一个最常用组仍有完整主幂。$D=m^{o(1)}$ 且 $B$ 合格。令
$$
                     F_e=v+f_e,\qquad G_e=u-f_e .
$$
这两式处处互逆。在真实输入的单位邻域，一至三阶导数有统一温和上界，因为常数项不参与求导。由 [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) 取得完整主幂的余旗及顶点读数 $h_p,g_i$。这些最后的读数来自 [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md#main)。

取合格 $R$ 使传递、读取、关联误差均至多 $e^{-R}$。取合格 $R\gg_*T\gg_*S\gg_*S_0$。按 [1954 第 3 节](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#bounds)，以 $S_0$ 在根块控制 $h_p,g_i$ 的一、二阶导数，去掉有固定幂节省的一批旗。在真实三坐标处，替换 $y_p$ 后
$$
            |h_p(x,sx+b)-g_i(s,b)-f_e(x,s,b)|\le e^{-R/2}.          \tag{3}
$$
由 [1950 第 4 节](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#open)，再去掉有固定幂节省的旗，(3) 在每面余旗的三坐标半径 $e^{-S}$ 球内成立。此时只处理一个球，以该旗选定的三个函数为准。

<a id="difference"></a>

## 3　小步求一阶导数，大区间插值

由链式法则，(3) 绝对值内的函数在原球内二阶导数至多 $e^{10S_0}$。在半径 $e^{-S}/2$ 的球内，用步长 $e^{-T}/4$ 取坐标差分，得其一阶导数至多
$$
                   O(e^{-R/2+T}+e^{10S_0-T})\le e^{-T/2}.         \tag{4}
$$
因此在此球中
$$
    Y f_e=-g_{i,s}+xg_{i,b}+O(e^{-T/2}),\qquad
    X f_e=h_{p,x}+s h_{p,y}+O(e^{-T/2}).
$$
第一式固定 $(s,b)$，第二式固定 $(x,y)$。右边主项分别关于 $x$ 和 $s$ 仿射。必须先取导数。若在第一式的推导中改用固定步长 $c$ 的 $Y$ 差分，出现的 $g_i(s+c,b-xc)$ 关于 $x$ 未必仿射。

在半径 $e^{-S}/4$ 的球中逐点沿 $X$ 或 $Y$ 取长 $c_0 e^{-S}$ 的区间，取足够小的固定 $c_0>0$。次数至多 $D+1$ 的一元多项式与仿射函数相差至多 $O(e^{-T/2})$，在 $D+2$ 个等分点插值，二阶导数至多
$$
                    e^{-T/2}\exp(O(D(S+\log(2D)))).
$$
于是 $\mathcal D f_e$ 的两个分量在半径 $e^{-S}/4$ 的球上都至多 $e^{-T/3}$。在内接立方体中逐坐标插值，最大系数模至多
$$
                  e^{-T/3}\exp(O(D(S+\log(2D))))<e^{-MD^j}.
$$
这与 (2) 矛盾。$\square$

因此结论检验的是逐旗选择的权能否同时由两端势表示。它没有强迫一般临界表携带这样的权。

---

<a id="english"></a>

# Changing the polynomial itself on every flag in the presence of arbitrary vertex potentials

Assume exponent $3/2$ for general planar weak nets. Give arbitrary real potentials $u_p,v_i$ on the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Put $X=\partial_x,Y=\partial_s-x\partial_b$ and $\mathcal D f=(X^2Yf,Y^2Xf)$. By [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english) its polynomial kernel consists exactly of $h(x,sx+b)+g(s,b)$.

**Theorem.** Fix nonnegative integers $b_0,d_0,j$. There exist $C,\sigma>0$ such that for sufficiently large $m$ and
$$
  2\le D\le m^\sigma,\quad H\ge1,\quad M=H+\log(2m),\quad B=D^C M\le L=\log(1/\tau)
$$
at most $m^{4-\sigma}$ flags can satisfy
$$
                       |u_p-v_i-f_e(x_p,s_i,b_i)|\le e^{-B}.
$$
Each flag independently chooses one of at most $m^\sigma$ common groups of at most $b_0$ arbitrary reals and a single-valued formula with at most $d_0$ local quantifiers, integer degrees at most $D$ and coefficient sums at most $e^H$. After substitution it defines a real polynomial function $f_e$ on all of $\mathbb R^3$, of degree at most $D$. Its nonconstant coefficients have modulus at most $\exp(MD^j)$ and
$$
                         \|\mathcal D f_e\|_\infty\ge e^{-MD^j}
$$
in the joint largest coefficient norm. The constant term is unrestricted. The qualifying component may vary by flag.

For instance one can choose $a_e xb+c_e$ with any nonzero integer $|a_e|\le m^A$ for fixed $A$ and a separate short reading $c_e$. With fixed formula degrees and polynomial coefficient sums a fixed inverse power precision suffices. Compared with [1941](1941_short_flag_corrections_and_arbitrary_vertex_potentials.md#english) we allow varying nonconstant coefficients, imposing $D\le m^\sigma$ and giving only existence of a positive list exponent.

**Proof.** Otherwise take counterexamples with $C\to\infty,\sigma\downarrow0$. Fixing the most frequent group leaves $m^{4-o(1)}$ flags. Now $D=m^{o(1)}$ and $B$ is admissible. Put $F_e=v+f_e,G_e=u-f_e$. These are mutually inverse. On unit neighborhoods of true inputs derivatives of orders one through three have moderate bounds independently of the constant terms. By [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#english) retain full exponent and obtain vertex readings $h_p,g_i$ from [1953](1953_reading_the_opposite_mark_along_a_three_step_path.md#english).

Take admissible $R\gg_*T\gg_*S\gg_*S_0$ with reading, transfer and incidence errors at most $e^{-R}$. Use the derivative estimate of 1954 at $S_0$ in the root box. Off a power-saving exceptional family one can replace the ordinate to get
$$
                 |h_p(x,sx+b)-g_i(s,b)-f_e(x,s,b)|\le e^{-R/2}.
$$
By [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md#english) this still holds in the ball of radius $e^{-S}$ about each remaining triple after a further power-saving exception. Work in one such ball with its three chosen functions.

The residual has second derivatives at most $e^{10S_0}$ by the chain rule. Throughout the ball of half the radius use coordinate differences with step $e^{-T}/4$, giving first derivative bounds $O(e^{-R/2+T}+e^{10S_0-T})\le e^{-T/2}$. Hence
$$
      Y f_e=-g_{i,s}+xg_{i,b}+O(e^{-T/2}),\qquad
      X f_e=h_{p,x}+s h_{p,y}+O(e^{-T/2}).
$$
At fixed $(s,b)$ and fixed $(x,y)$ respectively the main terms are affine in $x$ and $s$. Taking a derivative first matters since a finite $Y$ difference produces $g_i(s+c,b-xc)$, which need not be affine in $x$.

At each point in the concentric quarter ball take an interval along $X$ or $Y$ of length $c_0e^{-S}$ for a sufficiently small fixed $c_0>0$. Interpolating the degree at most $D+1$ univariate difference from the affine function at $D+2$ equally spaced points bounds its second derivative by $e^{-T/2}\exp(O(D(S+\log(2D))))$. Both components of $\mathcal D f_e$ are thus at most $e^{-T/3}$ in the quarter ball. Coordinate interpolation in an inscribed cube gives largest coefficient at most $e^{-T/3}\exp(O(D(S+\log(2D))))<e^{-MD^j}$, a contradiction. $\square$

The result rules out simultaneous representations by potentials for the indicated weights. It does not force an arbitrary critical table to carry such weights.
