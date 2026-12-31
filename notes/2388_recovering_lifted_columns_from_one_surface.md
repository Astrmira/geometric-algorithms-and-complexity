# 2388　一个三元方程加上系数方向的导数，足够读回所有提升坐标

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [2387](2387_tangent_slopes_as_a_third_free_coordinate.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　让全部基共用一个曲面

用 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s1) 的基 $w_1,\ldots,w_r$ 和 $x,u$，以及该文的低次约定。记各行给出的多项式为 $w_{ij}(X)$，即 $w_j(p)=w_{ij}(x_p)$ 于 $p\sim i$。约定基中有 $1,x,\ldots,x^d,u$，这些项沿行给出的式子正是 $1,X,\ldots,X^d,u_i(X)$。

**结论。** 可取一个基列的复线性组合 $z$ 及不可约多项式 $H(X,U,Z)$，满足

1. $H$ 总次数至多 $10(d+1)^2$，依赖 $Z$。对全部点 $P_p=(x_p,u_p,z_p)$ 都有 $H(P_p)=0$。各行 $C_i(T)=(T,u_i(T),z_i(T))$ 也整条落在曲面 $S=Z(H)$ 上。
2. 有一份公共的低次分母 $D$ 和各个低次分子 $N_j$，在 $S$ 上 $D$ 非恒零。除至多 $m^{2+o(1)}$ 个点外，有
$$
            H_Z(P_p)D(P_p)\ne0,\qquad
                      w_j(p)=f_j(P_p),\qquad f_j=N_j/D .
$$
对任何有上述点的行，都有 $f_j(C_i(T))=w_{ij}(T)$，按有理式恒等理解。
3. 全部 $f_j$ 在 $\mathbb C(S)$ 中线性无关。对应 $1,x,\ldots,x^d,u$ 的函数分别等于 $1,X,\ldots,X^d,U$。

<a id="s2"></a>

## 2　把投影方向先留作参数

令 $\lambda=(\lambda_1,\ldots,\lambda_r)$ 是独立不定元，$z(\lambda)=\sum_j\lambda_j w_j$。在 $\mathbb C(\lambda)$ 上取 $X,U,Z$ 的总次数至多 $T=10(d+1)^2$ 的单项式，代入 $x,u,z(\lambda)$。所得列全部落在 $W_{dT}$ 的标量扩张中，因为逐行相乘只将次数相加。由 [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md#s2)，
$$
                  \binom{T+3}3>\binom{dT+2}2\ge\dim W_{dT}.
$$
所以有非零多项式 $H_0(\lambda;X,U,Z)$，系数是 $\lambda$ 的有理函数，在所有标号上为零。先使其 $Z$ 次数尽可能低。由 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s3)，$Z$ 次数必为正，否则取参数的普通复特化就得到不可能的二元关系。$H_{0,Z}$ 不能也在所有标号上为零，否则次数更低。清分母，保留 $H_0$ 记号。下文只看随 $X,U,Z$ 的次数，不需控制系数关于 $\lambda$ 的次数。

对参数求导，在每个标号上有恒等式
$$
             H_{0,\lambda_j}+H_{0,Z}\,w_j=0.                       \tag{1}
$$
选一个使 $H_0$ 不成为零式、$H_{0,Z}$ 仍在某点非零的复特化，记对应的列为 $z$。由 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s4)，$D=H_{0,Z}$ 非零的点占全部点，只除至多 $m^{2+o(1)}$ 个。取 $N_j=-H_{0,\lambda_j}$，则 (1) 已给出所需读法。式 (1) 逐行代入后也恒成立，因为次数为 $m^{o(1)}$，而同行的 $x_p$ 各异且有 $m^{1+o(1)}$ 个。

<a id="s3"></a>

## 3　不可约因子与全部低次例外

在特化后的 $H_0$ 中取一个在至少 $|P|/T$ 个点上为零的不可约因子 $H$。由 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s4) 在全部点与整条行上为零，由同篇第 3 节知它依赖 $Z$。只要 $D(P_p)\ne0$，由乘积法则即有 $H_Z(P_p)\ne0$。

若低次多项式 $R$ 在 $S$ 上非恒零，则 $H,R$ 关于 $Z$ 的结式是非零的二元低次式。这里用不可约性和 Gauss 引理，若 $R$ 不含 $Z$ 就取其适当幂。结式次数由 Sylvester 行列式大小和条目次数的乘积控制。故
$$
                     \#\{p:R(P_p)=0\}\le m^{2+o(1)}                 \tag{2}
$$
由 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s3) 得出。因而 $f_j$ 中各指定项的身份由这些点上的等式保证。若有非零线性组合在 $S$ 上为零，则对应的真核列在 $D\ne0$ 的所有点为零，违背 [2387](2387_tangent_slopes_as_a_third_free_coordinate.md#s4) 与基的线性无关性。

同理，低次式 $R(P,V)$ 在 $S\times\mathbb A^1$ 上非恒零，则
$$
                      \#\{(p,i):R(P_p,v_{pi})=0\}
                                             \le m^{3+o(1)}.        \tag{3}
$$
先对 $P$ 取一个在 $S$ 非零的系数，用 (2)，再用普通点的切向彼此不同。后面允许同时避开 $m^{o(1)}$ 个这样的例外。
