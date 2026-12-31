# 2244　在每段近直线上任取若干点，不能各自从私表给出本点的平衡系数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2233](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md) · [2234](2234_local_tables_for_rescaled_collinearity_coefficients.md) · [2243](2243_local_vector_balances_with_a_different_table_at_each_vertex.md) · [有限核验](../experiments/handbook_20261223/private_balance_tables_and_additive_energy_of_ratios.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许条数和一条内的项数不同

假设平面上极限主幂达到 $3/2$。用 [2233 第三节](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s3) 的细格。写
$$
  B=m^a,\qquad 0<a<1,\qquad 0\le\rho<1-a,\quad
  0\le\theta<1,\quad r=h\exp(m^\theta).
$$
对每个斜率格 $[s_0,s_0+B/m)$，按横长 $1/m$、纵向 $y-s_0x$ 长 $B/m^2$ 分格。给 $T=m^{o(1)}$，$T\ge1$。一条记录取自同一母行，指定至少两个不同点，横跨度至多 $T/m$。把最左点所在细格记为 $C$。

对每个 $C$ 及每个可能参与的点 $p$ 给一份私表 $U_{C,p}$，含 $m^{o(1)}$ 个任意实数。每条记录 $e$ 中的每项可独立决定一个非零系数
$$
                  c_{ep}=n_{ep}\cdot U_{C,p}
$$
其中整数行的绝对值和至多 $\exp(m^{\rho+o(1)})$。要求
$$
       \bigg\|\sum_{p\in e} c_{ep} P_p\bigg\|_\infty
                       \le r \max_{p\in e}|c_{ep}|,\qquad
                       P_p=(x_p,y_p,1).                             \tag{1}
$$
每面旗限在 $m^{o(1)}$ 条所计记录中出现。也可只要求每对点至多共现 $m^{o(1)}$ 次，因为两点至多共一行，而一旗只有 $O(T)$ 个可能的同伴。

**定理。** 满足上述条件的记录数不可能达到 $m^{4-o(1)}$。对固定 $a,\rho,\theta$，存在 $\sigma>0$，把 $T$、表长、每旗所计次数的上界同时增到 $m^\sigma$，整数行的对数预算取 $m^\rho$，最多仍有 $m^{4-\sigma}$ 条。点线互换后也成立。

没有给 (1) 的系数加相对大小下界。表按点和所在局部区域分别指定，不要求相邻两点的表共享参数。私表还可以取原表上所有定次单项式，或先把少数私表合并到同一点。若有长度为 $m^{o(1)}$ 的共同实表，系数用共同表上的定次有理式乘私表读数，也可先清分母，前提是每条记录所用的公共分母总次数有固定上界。

<a id="s2"></a>

## 2　把局部平衡合并回早图

假设有满幂多记录。由 [2233 式 (1)](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s1)，可用充分大的 $K=m^{o(1)}$ 丢掉碰到人数多于 $BK$ 的细格的记录，仍保留一半。人数按该格发生的不同点数计。每个 $C$ 可能涉及的其他细格至多 $O((1+T)^2)$ 个，因为
$$
 |\Delta(y-s_0x)|\le (B/m)|\Delta x|+O(\tau)
$$
在同一母行上成立。故对每个 $C$ 最多涉及 $m^{a+o(1)}$ 点，每条记录长度 $O(1+T)$。

细格有 $O(m^{4-2a})$ 个。每个 $C$ 只能收 $m^{2a+o(1)}$ 条记录，按点对计即可。因此保留 $m^{4-2a+o(1)}$ 个 $C$，每个都收到 $m^{2a+o(1)}$ 条记录，涉及 $m^{a+o(1)}$ 点。将每点的私表各项乘本点 $P_p$，用 [2243](2243_local_vector_balances_with_a_different_table_at_each_vertex.md#s1)。因为 $P_p$ 有界且末分量为一，(1) 给出该篇的平衡条件。

每个 $C$ 得到一份共同表，能在 $m^{2a+o(1)}$ 条记录上读出模最大的一项所给的点方向。其末坐标在单位代表上有常数下界，故相除后读回两坐标，允许把误差中的 $\theta$ 换成任一大于 $\max(a+\rho,\theta)$ 而小于一的数。每个点实际所在的细格只须合并 $m^{o(1)}$ 个相邻起始格的表。每旗所计的次数上界表明成功旗仍有 $m^{4-o(1)}$ 面，违反 [2233 第三节](2233_thin_boxes_down_to_arbitrary_positive_powers_and_a_single_horizontal_interval.md#s3)。统一版本用 $\sigma\downarrow0$ 的反例子列。

<a id="s3"></a>

## 3　可以先给每个点分配多种本地编号

例如三元组时，可按有序三格组给每个点各一张表。因为固定 $C$ 后其余两格只有 $m^{o(1)}$ 种选择，直接并表。对长度也可以增长的记录，本篇只允许每点一共 $m^{o(1)}$ 个编号，不能自动把记录中全部格的有序名单当作一个免费编号。

更一般地，在 (1) 中把 $P_p$ 换成随该次出现变化的有界仿射代表 $\widetilde P_{ep}$，若
$\|\widetilde P_{ep}-P_p\|_\infty\le r$，仍有相同结论。直接用三角不等式，放大因子只为 $1+O(T)$。
