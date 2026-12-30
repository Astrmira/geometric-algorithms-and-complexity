# 2192　在不知道内部坐标的情况下沿树反求交点

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) · [2191](2191_eight_starts_covering_opposite_continuations_of_three_step_walks.md) · [有限核验](../experiments/handbook_20261223/sampling_paths_and_bracketing_crossings_on_contact_sheets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只控制增量

在 [2191](2191_eight_starts_covering_opposite_continuations_of_three_step_walks.md#s1) 的图上给每个顶点一对实数 $(t_v,u_v)$，$|t_v|\le 2$。同一点的邻居按 $t$ 递增排列，相差至少 $1/m$。设 $m$ 足够大，记 $\delta=1/(100m)$。对每面旗的两个方向各给一份连续函数 $g_{v\leftarrow w}:\mathbb R^2\to\mathbb R$，简写为 $g_{vw}$。给每个 $w$ 一个 $|c_w-t_w|\le\delta$ 的有理数，分母不超过 $4000m$。要求对某个 $\epsilon>0$ 有
$$
 \begin{split}
 |g_{vw}(t_v,t_w)-u_v|&\le\epsilon,\\
 |g_{vw}(a,b)-g_{vw}(a',b')-c_w(a-a')|
                    &\le\delta(|a-a'|+|b-b'|).
 \end{split}                                                        \tag{1}
$$
同一面旗的两份函数在别处无须相容。特别是对第二个变量，既不要求单调，也没有变化率下界。

**结论。** 用至多八个第一侧起点的真实坐标，加上 $\epsilon,m$ 和各函数，就能读出 $m^{3+o(1)}$ 个第一侧顶点的两坐标，误差至多 $32m\epsilon$。若各函数是 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1) 中同一公共表上的短式，读数仍为短式。原子的对数系数和也可放宽到 $m^{\rho+o(1)}$，$\rho\ge0$ 固定。只作固定次合成和固定维消元。选式时和 [2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md) 一样可以看全部真值。

<a id="s2"></a>

## 2　向前走时只带一条曲线和一个区间

给不立即折返的路依次标 $0,1,2,3$，下标指路上的位置。先假定知道起点。记 $E=8m\epsilon$，$I^{+d}$ 表示闭区间向两头各延长 $d$。作
$$
 A_1(b)=g_{10}(b,t_0),\qquad
 I_1\text{ 为 }\{b\in[-4,4]: |g_{01}(t_0,b)-u_0|\le\epsilon\}
                    \text{ 中含 }t_1\text{ 的连通分量}.
$$
已到 $j=1,2$ 时，令 $w=j+1$。定义 $\psi(b)$ 为下式关于 $a$ 的唯一解，
$$
                      A_j(a)=g_{jw}(a,b).                           \tag{2}
$$
再作
$$
 \begin{split}
 A_w(b)&=g_{wj}(b,\psi(b)),\\
 I_w&\text{ 为 }\{b\in[-4,4]:\psi(b)\in I_j^{+E}\}
                      \text{ 中含 }t_w\text{ 的连通分量}.
 \end{split}                                                        \tag{3}
$$

各 $A_j$ 的全部割线斜率在 $c_{j-1}\pm2\delta$ 内。对第一步这由 (1) 给出。因父亲与孩子的 $t$ 相差至少 $1/m$，(2) 两边之差严格单调，变化至少为自变量改变量的 $1/(2m)$ 倍，在两端趋于异号无穷。故解存在唯一，且 $\operatorname{Lip}(\psi)\le 2m\delta$。代回 (1) 即得下一条曲线的割线界。

设 $e_j=|A_j(t_j)-u_j|$。则 $e_1\le\epsilon$，且
$$
         |\psi(t_w)-t_j|\le 2m(e_j+\epsilon),\qquad
         e_w\le\epsilon+2m\delta(e_j+\epsilon).
$$
所以 $e_j\le2\epsilon$，(3) 中所需分量始终存在。各 $I_j$ 是有界闭区间，且 $t_j\in I_j$。

**选分量不用传入其中的真值。** 给定起点和此前的选择，先把一元条件消元。任一分量的两个端点都是 $\pm4$ 或代入后非零的一元多项式的指定根，孤点也包括在内。逐个指定多项式及根的导数符号即可。见 [2137](2137_eliminating_private_variables_and_a_common_linear_block.md#s1)、[2184](2184_scales_of_short_formulas_at_two_fixed_endpoints.md#s1)。故选定的 $I_3$ 的左端点只用起点、公共表和短式。

<a id="s3"></a>

## 3　反向时不再使用这些曲线

按 [2191](2191_eight_starts_covering_opposite_continuations_of_three_step_walks.md) 取八个起点和许多根的树。每片叶子都可从某个固定起点的路读到 $\widehat t_3\in I_3$。下文的 $I_j,A_j,\psi$ 均指**待求根**出发的路上所作的对象。它们只用于证明，不作为反向公式的输入。

在深度 $j=2,1$ 的内部结点，给两个孩子 $w_-,w_+$ 的读数。两条曲线
$$
             a\longmapsto g_{jw_-}(a,\widehat t_{w_-}),\qquad
             a\longmapsto g_{jw_+}(a,\widehat t_{w_+})              \tag{4}
$$
有唯一交点，取横坐标为 $\widehat t_j$。若两份孩子读数到各自 $I_w$ 的距离至多 $d$，则两条曲线与 $A_j$ 的交点横坐标都在 $I_j^{+(E+2m\delta d)}$ 内，见 (2)、(3)。第一条减 $A_j$ 严格递减，第二条减 $A_j$ 严格递增。故 (4) 的交点夹在这两个交点之间，也在所述区间内。由 $d=0$ 开始，退到深度一时距离至多 $2E$。

根的两个孩子相异。按 (4) 再求交，这次保留两坐标。两条曲线在 $t_0$ 处离 $u_0$ 至多 $\epsilon+2\delta E\le2\epsilon$，交点横误差至多 $8m\epsilon$，纵误差至多 $2\epsilon+24m\epsilon$。这就给出第 1 节的界。

整个反向读数只反复使用 (4) 的唯一解。即便叶子的读数离真实末端很远，甚至 $I_3=[-4,4]$，论证也不需要改动。
