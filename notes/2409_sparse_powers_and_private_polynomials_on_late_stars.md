# 2409　在每个点的邻行中检验二元式，只按出现的幂和系数次数收费

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md) · [2379](2379_sorting_late_rows_by_actual_chord_deviation.md) · [有限核验](../experiments/handbook_20261223/sparse_power_envelopes_and_tensor_elimination_on_three_roots.py)

<a id="main"></a>

<a id="s1"></a>

## 1　后段的实际弦

取 [2379](2379_sorting_late_rows_by_actual_chord_deviation.md#s1) 的后段，保留 $m^{3+o(1)}$ 条行，每行有 $m^{1+o(1)}$ 个位置。各行首尾两点的弦为 $L_i(X)=s_iX+b_i$，弦高最大值为 $R_i$。在任一内点有
$$
        r_{pi}=y_p-s_i x_p-b_i,\qquad
                    R_i/m\le r_{pi}\le R_i .                       \tag{1}
$$
确实沿严格凹链从最高点分别连到两端，横跨度至多一，内点到同侧端点的横距至少 $1/m$。同时 $h/16<R_i\le H_i/50$。

可在每行去掉两端与 $o(1)$ 比例的其他旗，使每个点上 $r_{pi}$ 的任意二进档至多有 $m^{o(1)}$ 次出现。先按 $R_i$ 分二进档。对 $R_i\in[a,2a)$，全部指定点都在相应弦的半宽 $2a$ 带内，以前同档的高度均至少 $50a$。由 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 式 (2)，只要原来的整行计数中某点已经遇到 $b=m^{o(1)}$ 次本档行，就去掉这次出现。取 $b$ 充分大，每行损失 $o(1)$ 比例，余下每点每档至多 $b$ 次。由 (1) 只需再乘 $O(\log m)$。这一步在给出任何受检式以前完成。以后固定这些余旗。

<a id="s2"></a>

## 2　逐点的估计

在每个点 $p$ 各给若干非零复多项式 $f_j(S)$，记 $d_j=\deg f_j$。给各项不同的整数指数 $q_j$，允许为负，也允许指数很大。给任意复数 $\omega_{ij}$，每个模为一。记
$$
     U_i=\sum_j\omega_{ij} f_j(s_i)r_{pi}^{q_j},\qquad
     M_i=\max_j\{\|f_j\|_{\rm coeff}r_{pi}^{q_j}\},\qquad
     D=\max_j d_j .
$$
$\|\cdot\|_{\rm coeff}$ 指最大系数模。只在本点计数。对固定的充分大 $C$，有
$$
 \boxed{\quad
       \#\{i:|U_i|\le m^{-C(D+1)} M_i\}
                    \le m^{o(1)}\sum_j(1+d_j).
       \quad}                                                     \tag{2}
$$
系数可在观察完整张表后选。相位甚至可以随每次出现改变。项数大于本点度数时直接成立。

**证明。** 对 $f_j$，除至多 $d_j$ 个邻行以外，
$$
         m^{-c(d_j+1)}\|f_j\|_{\rm coeff}
               \le |f_j(s_i)|\le (d_j+1)\|f_j\|_{\rm coeff}.
$$
下界由同点斜率间距和一元插值给出，上界用 $|s_i|\le1$。只需考虑各次数与项数至多 $m^{1+o(1)}$ 的情形。

在实轴上作上包络
$$
                  u\longmapsto\max_j(\ln\|f_j\|_{\rm coeff}+q_j u).
$$
每项占一个区间，可能为空或单点。对于第 $j$ 项占优的区间，从每个有限端点向内去掉 $(c+10)(1+d_j)\ln m$ 的长度，不够则全去。剩余处，第 $j$ 项与任何其他项的对数差至少是这个长度，因为斜率相差至少一。在 $u=\ln r_{pi}$ 代入。其他项的总模至多 $m^{3-(c+10)(1+d_j)}M_i$，不足以抵消主项的一半。所去区间按第 1 节的逐点二进档计，合计至多 $m^{o(1)}\sum_j(1+d_j)$ 次出现，加入插值例外即得 (2)。

<a id="s3"></a>

## 3　每点各选自己的曲线

对每个点取自己的非零复多项式 $F_p(S,B)$，总次数至多 $d$，取 $d\le m$。作代换
$$
                  F_p(S,y_p-x_p S-T)=\sum_j f_j(S)T^j .
$$
系数范数至多相差 $e^{O(d)}$ 倍，因为代换有同样大小的线性逆，$d_j\le d-j$。由 (2)，在每个点上
$$
   \boxed{\quad |F_p(s_i,b_i)|\ge m^{-C'(d+1)} R_i^d\,
                               \|F_p\|_{\rm coeff}\quad}           \tag{3}
$$
只除至多 $m^{o(1)}\binom{d+2}{2}$ 面余旗。把 (1) 从 $r_{pi}$ 换回 $R_i$ 的代价已计入。在 $d=m^{o(1)}$ 时，即使各点的方程毫无关系，精确命中合计仍只有 $m^{3+o(1)}$ 面余旗。

若每点只需拟合少于 $\binom{d+2}{2}$ 个给定邻行，总能在该点选到一个非零多项式精确通过它们，由齐次线性方程数目即得。因此允许任意逐点多项式时，次数平方的量级不能再降。另有高度信息时，(2) 同时允许只使用不连续的一小批幂。
