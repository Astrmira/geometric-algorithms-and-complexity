# 2469　把每条检测行上少掉的次数加成一个三角数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2465](2465_continuation_of_several_columns_with_one_surviving_minor.md) · [2466](2466_reading_chord_height_powers_in_a_rotating_determinant.md) · [2468](2468_root_clusters_bound_the_number_of_surviving_derivatives.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先在所有斜率和截距上比较子式

继续 [2465](2465_continuation_of_several_columns_with_one_surviving_minor.md#s4) 的反设，写
$$
    l=T_d-T_k+1,\qquad
    H_j(t,X,U)=F_j(t,X,U+tX),\qquad G_j=\partial_X H_j .
$$
$G_j$ 关于 $(X,U)$ 总次数至多 $d-1$。把 $l$ 列 $G_j$ 的 $X^a$ 系数排成一个 $d\times l$ 矩阵 $M(t,U)$，从 $a=0$ 排到 $d-1$。第 $a$ 行关于 $U$ 的次数至多 $d-1-a$。

在每个检测参数 $(t,U)=(s_i,b_i)$ 上，$M$ 正是 [2468](2468_root_clusters_bound_the_number_of_surviving_derivatives.md#s1) 的导数矩阵，输入来自 [2466](2466_reading_chord_height_powers_in_a_rotating_determinant.md#s1)。所以对 $r=d-k$，每个 $r+1$ 阶子式的值都 $\doteq0$。所有选择的误差一致，否则选每张表上最坏的一行、一份子式作反例。各子式关于 $(t,U)$ 都只有 $m^{o(1)}$ 次，用 [2463 式 (2)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2) 得
$$
         \text{全部 }r+1\text{ 阶子式的系数都 }\doteq0 .             \tag{1}
$$

<a id="s2"></a>

## 2　在一个方向上锚点仍然分开

由 [2465 式 (4)](2465_continuation_of_several_columns_with_one_surviving_minor.md#s3) 和其后的一元插值，可取 $t_0\in[3,4]$，使 $|\omega(t_0)|\ge1/B$。把 $G_j(t_0,X,U)$ 的全部二元系数排成 $l$ 列，所得矩阵最小奇异值至少是 $1/B$。

事实上，对任意单位组合，记相应式为 $H,G$。将 $H$ 写成 $H(0,U)$ 与含 $X$ 的部分之和。后者系数至多 $\|G\|_{\rm coeff}$。在锚点组 $S$ 上 $H$ 的值至多 $B\epsilon$，而 $U_p(t_0)$ 相距至少固定负幂。插值得 $H(0,U)$ 各系数至多 $B(\epsilon+\|G\|_{\rm coeff})$。但在 $H$ 所对应的 [2465 第 3 节](2465_continuation_of_several_columns_with_one_surviving_minor.md#s3) 锚点子集上，这份单位组合的求值范数至少为 $1/B$。吸收 $\epsilon$ 项即得下界。这里每个锚点都代入自己的 $(x_p,U_p(t_0))$。

<a id="s3"></a>

## 3　挑一个相邻子式比很小的位置

固定 $t_0$，用 $D_j$ 表示 $M(t_0,U)$ 的 $j$ 阶子式中最大的系数范数，$D_0=1$。由 (1) 有某个 $0\le j\le r$ 使
$$
                         D_j>0,\qquad D_{j+1}/D_j\doteq0 .
$$
确实若中途为零就取第一次为零之前的一个，否则把连续比值相乘，$r+1=m^{o(1)}$。选出达到 $D_j$ 的行列，记该子式为 $\Delta(U)$。

所选 $j$ 行的全部 $U$ 系数合计至多有
$$
                 d+(d-1)+\cdots+(d-j+1)
                      \le T_d-T_k=l-1
$$
个位置。故能找一个实单位列组合 $a$，使这些行上的 $M(t_0,U)a$ 作为多项式恒零。另取任一行，记对应的组合为 $f(U)$。用该行和这个组合列扩充子式，沿最后一列展开，得到
$$
                     \|\Delta f\|_{\rm coeff}\le B D_{j+1} .
$$
按 [2468 第 2 节](2468_root_clusters_bound_the_number_of_surviving_derivatives.md#s2) 的乘积下界，$\|f\|_{\rm coeff}\le B D_{j+1}/D_j$。这对每行都成立，与第 2 节的最小奇异值矛盾。选相邻比值就够了，无需先证明 $\Delta$ 本身有可用的下界。

<a id="s4"></a>

## 4　方向数和量词

[2465 第 3 节](2465_continuation_of_several_columns_with_one_surviving_minor.md#s3) 所需的方向数由树的节点数、插值次数、种子数和锚点数给出，与 [2463 第 2 节](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2) 的弦高下限无关。由此对任意固定 $\gamma>0$，充分大时，[2463 式 (3)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2) 以 $B=e^{m^\gamma}$ 失效的位置无法取出超过该次数界的 $e^{-w}$ 分离集。用一个极大分离集覆盖，即得长 $2e^{-w}$ 的例外区间。

以上反证允许在每张表上选取 $d,k$，故可对所有 $d,k$ 同时成立，再合并至多 $D^2$ 份例外集。依次让 $\gamma$ 充分慢地减至零，得到 [2463 式 (3)](2463_rotating_the_abscissa_to_bound_each_positive_singular_value.md#s2)。区间数上界始终与 $w$ 和 $\gamma$ 无关。若只看真核，在一张表内可能有极接近的方向，下一篇另作一次精确消元。
