# 2234　三个相邻细格的共线系数，允许每个点先换齐次代表

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2232](2232_a_common_coefficient_table_with_unknown_vertex_scalings.md) · [2233](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md) · [有限核验](../experiments/handbook_20261223/block_design_pruning_and_projective_rescalings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　按三格给表

取 [2233 第三节](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s3) 的细格。固定
$$
      0<a<1,\quad B=m^a,\quad 0\le\rho<1-a,\quad 0\le\theta<1,\quad
               r=h\exp(m^\theta),\quad T=m^{o(1)},\quad T\ge1 .
$$
在同一母行上取三个不同的点 $p,q,u$，横向跨度至多 $T/m$，按有序三元组计。记三面旗所在细格依次为 $C_1,C_2,C_3$，有相同的斜率格。

每个有序细格组 $G=(C_1,C_2,C_3)$ 都可以另给一张任意实数表，长度 $m^{o(1)}$。在这组内每个实际点 $p$ 给一个固定非零实数 $\lambda_{G,p}$，不必可读。写 $P_p=(x_p,y_p,1)$。若一次三元组 $e$ 可逐项选择三个非零读数 $c_{ep}$，都是本表的整数线性组合之比，分子、分母的系数绝对值和至多 $\exp(m^{\rho+o(1)})$，并有
$$
 \left\|\sum_{p\in e}c_{ep}\lambda_{G,p}P_p\right\|_\infty
                 \le r\max_{p\in e}|c_{ep}\lambda_{G,p}|,          \tag{1}
$$
就计为成功。读数也可用任意固定次数有理式，因为可先列出单项式。各次重选的式子无须彼此有关。

**定理。** 成功三元组数不能达到 $m^{4-o(1)}$。可取固定 $\sigma>0$ 同时将 $T$ 和表长的上界放到 $m^\sigma$，系数对数和至多 $m^\rho$ 时成功数至多 $m^{4-\sigma}$。两侧互换仍成立。

<a id="s2"></a>

## 2　把统计量分给各格

若成功达到满幂，一面旗至多参与 $O((1+T)^2)$ 个所计三元组，来自同行横距。按 [2233 式 (1)](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s1)，每格所含点数超过 $B K$ 的所有旗合计至多 $m^{4+o(1)}/K$。故可取 $K=m^{o(1)}$ 足够大，删去使用这些格的三元组，损失不超过一半。

细格共至多 $O(m^{4-2a})$ 个。对其中任一格，在同一斜率格内能和它一起出现的细格至多 $O((1+T)^2)$ 个。横坐标相差至多 $T/m$，$y-s_0x$ 相差至多 $BT/m^2+O(\tau)$。故有至多 $m^{4-2a+o(1)}$ 个 $G$。每组内至多 $m^{2a+o(1)}$ 个记录，因为两点至多共一行，另外一点至多有 $O(1+T)$ 种。

于是能留下 $m^{4-2a+o(1)}$ 个 $G$，每个都有 $m^{2a+o(1)}$ 条记录。各组内点数至多 $3B K$，反向由每对至多出现 $O(1+T)$ 次得到 $m^{a-o(1)}$。每组用 [2232](2232_a_common_coefficient_table_with_unknown_vertex_scalings.md#s1)，仍各有 $m^{2a+o(1)}$ 条记录，相关点两坐标都可由该组的一张新表按定次有理式读到 $h\exp(m^{\theta'})$，其中
$$
                    \max(\theta,a+\rho)<\theta'<1 .
$$
系数位数至多 $m^{a+\rho+o(1)}$，统一小于一的固定幂。

每个细格只须收入使用它的各组新表，张数至多 $m^{o(1)}$。这些记录合计仍涉及 $m^{4-o(1)}$ 面不同旗，违反 [2233 第三节](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s3)。最后用 $\sigma\downarrow0$ 的子列得统一幂次形式。$\square$

这个结论也可用于不同跨度。若只要求 $T=m^{o(1)}$，式 (1) 右边还可乘上任意多项式因子，因为 $\theta$ 可稍增。每行保留满幂多项后，可以选 $T=m^{o(1)}$ 充分大，使这种跨度内确有满幂多三元组。
