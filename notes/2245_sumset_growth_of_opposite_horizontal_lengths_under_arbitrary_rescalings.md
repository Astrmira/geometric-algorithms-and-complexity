# 2245　逐组三点任选公因子，固定一点看对边横长，仍有许多点的和集扩大

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2229](2229_short_integer_sums_from_frequent_differences_with_error.md) · [2235](2235_cell_tables_after_separate_affine_changes_on_each_line.md) · [2244](2244_private_coefficients_in_short_balanced_rows.md) · [有限核验](../experiments/handbook_20261223/private_balance_tables_and_additive_energy_of_ratios.py)

<a id="main"></a>

<a id="s1"></a>

## 1　把尺度选择交给每一组三点

假设平面上极限主幂达到 $3/2$，用 [2244](2244_private_coefficients_in_short_balanced_rows.md#s1) 的早图。沿各母行选有序三元组 $e=(p,q,w)$，点各不相同，横跨度至多 $T/m$，$T=m^{o(1)}$。每个有序三元组只计一次。对每一组独立选任意非零实数 $d_e$。定义
$$
 c_{ep}=d_e(x_q-x_w),\qquad
 c_{eq}=d_e(x_w-x_p),\qquad
 c_{ew}=d_e(x_p-x_q).                                               \tag{1}
$$
对每个点 $p$，把所有含它的组给出的 $c_{ep}$ 收在 $A_p$ 中，忽略重数。也可一律取绝对值。

**定理。** 有固定 $\sigma>0$，使得在所取三元组中，三个点都满足
$$
                  |A_p+A_p|\le m^\sigma |A_p|                        \tag{2}
$$
的组至多 $m^{4-\sigma}$ 个。可同时允许 $T\le m^\sigma$。加号换成减号也可以。各点可各自选择和集或差集。

因此，若选有 $m^{4-o(1)}$ 组，$T=m^{o(1)}$，就至少有 $m^{3-o(1)}$ 个点不满足 (2)，因为每点至多参与 $m^{1+o(1)}$ 组。每个这样的点还有 $|A_p|>m^\sigma$。在早图上确实可以取满幂多组，按 [2235 第二节](2235_cell_tables_after_separate_affine_changes_on_each_line.md#s2) 切分即可。

可把 $A_p$ 换成各自任意大小至多 $m^D$ 的包含集，$D$ 固定，$\sigma$ 可依赖 $D$。也允许先把每个 $c_{ep}$ 改到相对误差 $h\exp(m^\theta)$ 以内再形成集合，$0\le\theta<1$ 固定。

<a id="s2"></a>

## 2　一个点的任意小和集都可以装进私表

设 $A$ 为有限非空实数集，$U=A+A$ 或 $A-A$，$K=|U|/|A|$。则整份 $A$ 可由至多
$$
                       1+3K\log_2(2|U|)
$$
个实数整数线性读出，整数行绝对值和至多 $1+|U|$。证明中可直接维持精确等式。

固定 $a_0\in A$。每个非零 $a-a_0$ 都是 $U$ 上至少 $|A|$ 对不同元素的差，分别把 $a,a_0$ 同时加上或减去 $A$ 的各项即可。对一个非零差，所有实现对组成的无向图最大度至多二，可取至少 $|A|/3$ 条边的匹配。

如 [2229 第三节](2229_short_integer_sums_from_frequent_differences_with_error.md#s3)，从空图出发。只要某个差还没有任何一对实现者落在现有的同一分量，就将该差记入表，加入这份匹配。每条边的小分量端点所在分量至少翻倍，并查所有新边时这些端点互异。因此所选差数至多 $3K\log_2(2|U|)$。结束后每个差都有一条简单路表示，路长小于 $|U|$，再加 $a_0$ 就给出全部元素。

<a id="s3"></a>

## 3　回到共线方程

若定理不成立，取 $\sigma\downarrow0$ 的反例子列，用 (2) 点的私表，表长 $m^{o(1)}$，整数行对数和 $O(\ln m)$。绝对值版本把各项所需的符号并入整数行。对每个合格三元组，(1) 给出
$$
 \sum_{u\in e}c_{eu}=0,\qquad
 \sum_{u\in e}c_{eu}x_u=0,\qquad
 \left|\sum_{u\in e}c_{eu}y_u\right|\le O(\tau)\max_{u\in e}|c_{eu}|.
$$
末式在三点处各减去同一母行的仿射值。若改过系数，右边再加 $O(h\exp(m^\theta))$ 乘最大模，同时对三个分量成立。每旗至多出现在 $O((1+T)^2)$ 条记录中。取 [2244](2244_private_coefficients_in_short_balanced_rows.md#s1) 的 $a=1/2$，稍增 $\theta$，与该定理矛盾。

也可按斜率格和起始细格分开制作各 $A_p$。此时每个点的每份表单独检验 (2)，结论仍是三个相应表都合格的组有固定幂损失。对全点数的推论则按未分开的版本理解。
