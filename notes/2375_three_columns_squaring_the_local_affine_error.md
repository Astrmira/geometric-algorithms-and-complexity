# 2375　三列都能进一步压低残差，就可以把一次误差平方

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md) · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2374](2374_a_triangular_spectral_count_at_every_sublinear_power.md) · [有限核验](../experiments/handbook_20261223/three_column_cancellation_and_late_polynomial_pivots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　要求同时改好哪三列

用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的图、坐标与 $K$。记 $L_i(X)=s_iX+b_i$。取
$$
         2\le d\le m/K^{600},\qquad
              0\le\tau\le E_0\le e^{-dK^{600}},\quad
              0\le\eta\le E_0 .
$$
在同一批点上有三列 $U,V,W$，在最大模范数下满足
$$
       \|U-y\|,\quad \|V-x^{d-1}y\|,\quad
                      \|W-y^d\| \le E_0 .                         \tag{1}
$$
逐点幂与乘积。三列各自都允许逐行拟合次数至多 $d$，各自的最大误差至多 $\eta$。

**三列引理。** 有一列 $y'$，满足
$$
 \boxed{\quad
      \|y'-y\|\le e^{dK^{510}} E_0,\qquad
      \max_i\min_{\deg a\le1}\max_{p\sim i}|y'_p-a(x_p)|
                     \le e^{dK^{510}}(\eta+E_0^2) .
       \quad}                                                      \tag{2}
$$
没有假定三份拟合之间满足乘法。平方来自先把线性项消掉，再用两种不同的最高次单项式对照。

<a id="s2"></a>

## 2　把两份偏差读成二元多项式

在每行分别取三份拟合 $u_i,v_i,w_i$。以下用 $B=\exp(O_C(d\ln m))$，每次出现允许放大常数。用同行插值，得
$$
         \|e_i\|_{\rm coeff}\le B E_0,\qquad e_i=u_i-L_i .
$$
另两份多项式与 $X^{d-1}L_i,L_i^d$ 的系数差也在 $BE_0$ 内。记 $R=\eta+E_0^2$。给点侧差列
$$
                        V-x^{d-1} U,\qquad W-U^d.
$$
它们的大小至多 $BE_0$，在行上可用下列次数至多 $2d-1$ 的式子拟合到 $BR$，
$$
          a_i=v_i-X^{d-1}u_i,\qquad
          b_i=w_i-L_i^d-dL_i^{d-1} e_i .                          \tag{3}
$$
第二项只在样本处展开到一次，余项至多 $BE_0^2$。这里不能把 $U^d$ 当成一份次数仍为 $d$ 的行多项式。

用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2) 的线性误差版。对次数至多 $3d$ 的各次使用，记 $D=\exp(10dK^{500})$，足够吸收单次使用及任意固定次 $B$ 的乘积。得两个二元总次数至多 $2d-1$ 的多项式 $A,B_1$，系数至多 $BE_0$，在所有行上
$$
       \|A(X,L_i)-a_i\|_{\rm coeff},
              \quad\|B_1(X,L_i)-b_i\|_{\rm coeff}\le D R .         \tag{4}
$$
这一处输入的 $\tau$ 项乘的是两份差列的大小，因此也是平方级。

<a id="s3"></a>

## 3　用最高次项的整除性降次

考虑
$$
                   J=X^{d-1} B_1-dY^{d-1} A.
$$
由 (3)，有精确恒等式
$$
    X^{d-1} b_i-d L_i^{d-1}a_i
      =X^{d-1}w_i-d L_i^{d-1}v_i+(d-1)X^{d-1}L_i^d .                \tag{5}
$$
右端次数至多 $2d-1$。于是 $J$ 在各实际点上的求值可逐行拟合到 $BDR$，因为 (4) 及将纵坐标移到 $L_i$ 上的代价至多 $B\tau E_0$。对这列再用 [2368](2368_stable_linewise_interpolation_to_nearly_linear_degree.md#s2)，得到次数至多 $2d-1$ 的 $J_0$，在点上与 $J$ 的差至多 $D^3R$。再对 $J-J_0$ 用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的系数估计，因其次数至多 $3d-2$，有
$$
                \|[J]_{>2d-1}\|_{\rm coeff}\le D^4R .            \tag{6}
$$
方括号按总次数截断。

看 $A$ 中总次数大于 $d$ 且 $X$ 指数小于 $d-1$ 的单项式。它乘 $-dY^{d-1}$ 后落入 (6)，又不可能与 $X^{d-1} B_1$ 抵消。因此这部分各系数至多 $D^4R$。将其余总次数大于 $d$ 的项除以 $X^{d-1}$ 得 $Q$，总次数至多 $d$，系数至多 $BE_0$。记 $A_0=[A]_{\le d}$，即有
$$
                  \|A-A_0-X^{d-1}Q\|_{\rm coeff}\le D^4 R .
$$

<a id="s4"></a>

## 4　回到每条原行

由 (4)，在行 $i$ 上
$$
        X^{d-1}\big(u_i(X)+Q(X,L_i(X))\big)
                      =v_i(X)-A_0(X,L_i(X))+\text{误差多项式},
$$
误差系数至多 $D^5R$。右端前两项次数至多 $d$，所以括号中所有二次及更高次系数均至多 $D^5 R$。这一步在形式多项式中移位，无须除以实际 $x_p$。

取 $y'_p=U_p+Q(x_p,y_p)$，与 $y$ 的距离至多 $BE_0$。在行上把 $Q$ 移到 $L_i$ 的代价至多 $B\tau E_0$，用刚才括号内的常数与一次项，得到残差至多 $D^6R$，从而有 (2)。
