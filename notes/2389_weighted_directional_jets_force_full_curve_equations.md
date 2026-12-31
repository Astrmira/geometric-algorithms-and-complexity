# 2389　在一个切向上消去四分之一平方个系数，得到整条曲线的方程

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2386](2386_half_square_bound_for_exact_polynomial_kernels.md) · [2388](2388_recovering_lifted_columns_from_one_surface.md) · [有限核验](../experiments/handbook_20261223/directional_jets_curve_recovery_and_plane_models.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把偏离切线的位移算两次

沿用 [2388](2388_recovering_lifted_columns_from_one_surface.md#s1) 的曲面与函数。用 $P=(X_0,U_0,Z_0)$ 表示 $S$ 上的动点，另取不定元 $V$，计算在域 $K=\mathbb C(S)(V)$ 上进行。结论是存在一份低次多项式
$$
                          L(P,V;X,U)
$$
在 $K[X,U]$ 中非零，且除至多 $m^{3+o(1)}$ 面早旗外，都有
$$
                  L(P_p,v_{pi};X,u_i(X))\equiv0.                   \tag{1}
$$
这里 $P_p$ 是原点的三维提升。方程可以依赖于指定点及其切向。

在 $P$ 附近用形式变量 $t,w$ 写
$$
         X=X_0+t,\qquad U=U_0+Vt+w,\qquad Z=Z(t,w).
$$
由 $H_Z(P)\ne0$，方程 $H(X,U,Z)=0$ 唯一给出常数项为 $Z_0$ 的形式解。在每个 $f_j(X,U,Z)$ 中保留
$$
                           [t^a w^b],\qquad a+2b\le d
$$
这些系数。每列有 $b_d$ 个系数，列数 $r>b_d$。取一组非全零的 $c_j\in K$，使
$$
                      \Phi(P,V;X,U,Z)=\sum_j c_j f_j(X,U,Z)
$$
在上述展开中这些项全为零。这里动点 $P$ 与右边的变量点 $(X,U,Z)$ 分开。作为第二个点的函数，$\Phi$ 不为零。事实上能在 $S$ 上取 $r$ 个分母非零的复点，使 $f_j$ 的取值矩阵可逆，否则就有一组常数给出线性关系。该矩阵在扩域以后仍可逆。

<a id="s2"></a>

## 2　逐次求导的次数只作多项式增长

记 $B$ 为 $H,D,N_j$ 的最大次数加二。在曲面上对 $X,U$ 求偏导使用
$$
       T_X=\partial_X-(H_X/H_Z)\partial_Z,\qquad
       T_U=\partial_U-(H_U/H_Z)\partial_Z.
$$
在代入 $P$ 以前，对 $t,w$ 求导可分别用 $T_X+VT_U,T_U$，$V$ 当作常数。对 $N_j/D$ 作 $k$ 次这样的操作，可共用分母
$$
                             D^{k+1}H_Z^{2k}.
$$
由商法则，每一步分子总次数增加至多 $O(B)$，把 $V$ 也计入。故全部待消系数可用同一低次分母，分子次数 $O((d+1)B)$。清分母，取一个最高秩非零子式，再加一列用余子式取核向量。于是所有 $c_j$ 都可选为 $P,V$ 的低次多项式。即便有零行也一样，秩零时直接取一个单位向量。

<a id="s3"></a>

## 3　消去三维中的最后一项

在 $H_Z(P_p)D(P_p)\ne0$ 的每面旗，把 $P,V$ 特化成 $P_p,v_{pi}$，再令
$$
                 w=u_i(x_p+t)-u_p-v_{pi}t=O(t^2).
$$
由形式解唯一性，$Z$ 变为 $z_i(x_p+t)$。以上系数消失的等式在特化后仍成立。因而
$$
               \sum_j c_j(P_p,v_{pi})w_{ij}(x_p+t)=O(t^{d+1}).
$$
左边是次数至多 $d$ 的多项式，必恒为零。

取
$$
                L=\operatorname{Res}_Z\left(H,\sum_j c_j N_j\right).
$$
$H$ 在 $K$ 上仍不可约，因为底域 $\mathbb C$ 代数闭，若扩域上有分解，固定各因子的次数和非零首项，分解的系数方程在 $\mathbb C$ 上已有解。分子在曲面上非零，故结式在 $K[X,U]$ 中非零，取行列式时次数仍为低次。由刚证的恒等式，代入每条合格曲线后两个式子有公共根 $z_i(X)$，得 (1)。一份在 $S\times\mathbb A^1$ 上非零的系数足以保证 $L$ 特化后仍是非零多项式，[2388](2388_recovering_lifted_columns_from_one_surface.md#s3) 式 (3) 至多再丢 $m^{3+o(1)}$ 面旗。
