# 2410　后段四个真实坐标的定量独立性，读到单个弦高而不必取幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md) · [有限核验](../experiments/handbook_20261223/sparse_power_envelopes_and_tensor_elimination_on_three_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　四元式在每条行上至多有多少小值

取 [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md#s1) 的后段，以下第 1、2 节也可用逐点删旗之前的全部内点。写
$$
                     \chi_{pi}=(s_i,b_i,x_p,y_p).
$$
设 $P(S,B,X,Y)$ 是非零复多项式。将它写成
$$
         P(S,B,X,SX+B+T)=\sum_{j\in J} P_j(S,B,X)T^j,               \tag{1}
$$
只列非零项。令 $d_j=\deg P_j$，$D=\max_j d_j$，$e=\max J$。在每条行上记
$$
                   A_i=\max_{j\in J}\|P_j\|_{\rm coeff} R_i^j .
$$
以下先取 $e,D\le m$。有两种方便的计数。

* 用 $r_{pi}$ 代替 $A_i$ 定义中的 $R_i$ 得 $A_{pi}$。除至多 $m^{3+o(1)}\sum_{j\in J}(1+d_j)$ 面**余旗**外，
$$
                      |P(\chi_{pi})|\ge m^{-C(D+1)} A_{pi}.          \tag{2}
$$
* 在所有内点上，除至多 $m^{2+o(1)}\sum_{j\in J}(1+d_j+e)$ 条行以外，每行至多 $D$ 个例外内点，其他各点有
$$
                      |P(\chi_{pi})|\ge m^{-C(D+e+1)} A_i .         \tag{3}
$$

证明 (2)。直接在旗上检验 (1) 中的各个 $P_j$，不展开 $T$ 中的项。将每个 $P_j$ 按 $X$ 展开，取含有最大系数的一项。对这个二元系数用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 在对偶平面作星上插值。该估计只用度数、横距和斜率差。除 $m^{2+o(1)}(1+d_j)$ 条行以外，$P_j(s_i,b_i,X)$ 的系数范数至少为 $m^{-c(1+d_j)}\|P_j\|_{\rm coeff}$。再按横距在每行去掉至多 $d_j$ 项，即得相同形式的值下界。上界直接由坐标有界给出。若后段在选行时没有保留全部点的最小度，仍可使用 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s2) 剥离到两侧度数 $m^{1+o(1)}$ 的图。此处及下文固定该图，逐点删旗以前使用其星形结构。

令 $u=\ln r_{pi}$，对 $\ln\|P_j\|_{\rm coeff}+ju$ 作 [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md#s2) 的上包络，在主项区间各有限端点去掉 $C_0(1+d_j)\ln m$，按每点的二进档计数即可。对 (3)，把 $u$ 改成 $\ln R_i$，每一段去掉的长度改为 $C_0(1+d_j+e)\ln m$，以吸收 $R_i/r_{pi}\le m$ 的代价。用 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的每档行数上界。此时在一条未去的行上只有一个确定的主项，仅对它用横距插值，例外内点数至多 $D$。这就证明两式。次数过大使行数上界超过总行数时，直接用总数。

<a id="s2"></a>

## 2　方程可以使用该行自己的方向、截距和所问点的横坐标

设 $P$ 的总次数至多 $d$。则 $D\le2d$，$e\le d$，且 $\max_j\|P_j\|_{\rm coeff}\ge \exp(-O(d))\|P\|_{\rm coeff}$。由 (3) 得 $|P(\chi_{pi})|\ge m^{-O(d+1)}R_i^d\|P\|_{\rm coeff}$，只除 $m^{2+o(1)}(d+1)^2$ 条行以及每条其余行上的至多 $2d$ 个内点。

对曲线上根的距离可避免 $d$ 次幂。事实上若
$$
                P(s_i,b_i,x_p,z)=0,\qquad |z-y_p|\le R_i ,
$$
则沿这段复线段，展开 (1) 可得
$$
                  |\partial_Y P|\le m^{O(d+1)} A_i/R_i .
$$
因此在同一批非例外处，每个根都满足
$$
                \boxed{\quad |z-y_p|\ge m^{-C'(d+1)}R_i .\quad}     \tag{4}
$$
若代入该三元组后恒为零，该位置已经是例外。也可把 $S,B,X$ 三个输入和 $Y$ 一同移动。四个坐标移动半径至多 $R_i$ 时，$|Y-SX-B|\le O(R_i)$，同样的导数估计对四项都适用。故该四元组到整个复零集也有 (4) 的下界。

这里的系数可任取，甚至逐表使用完全不同的超越实数。$d=m^{o(1)}$ 时，能用同一方程读到 $R_i\exp(-m^\xi)$ 精度的位置至多 $m^{3+o(1)}$，其中 $\xi>0$ 固定。若容许一张表中任意选 $m^{o(1)}$ 个方程之一，对零集取并仍有此界。

<a id="s3"></a>

## 3　什么时候可以让每个点各有一份方程

只移动 $(s_i,b_i)$ 两个坐标，点 $p$ 可各选非零总次数至多 $d$ 的 $F_p(S,B)$。在 [2409](2409_sparse_powers_and_private_polynomials_on_late_stars.md#s3) 的代换后把各系数模最大值乘 $r_{pi}^j$ 取最大，沿半径 $r_{pi}$ 的邻域，两个导数至多为该最大值乘 $m^{O(d+1)}/r_{pi}$。直接用该篇式 (2) 的相对下界和积分，每个点除 $m^{o(1)}(d+1)^2$ 个邻行外，$(s_i,b_i)$ 到自己所选复曲线的距离至少 $m^{-O(d+1)}R_i$。检验位置仍限于该篇余旗。
