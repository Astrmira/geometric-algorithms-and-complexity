# 2301　留下整张系数表的有效方向，直接得到有理秩比较

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2300](2300_short_relations_and_the_height_of_the_restricted_kernel.md) · [2299](2299_power_precision_and_rank_defect_after_short_lifts.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先定抽样，不定读法

取 [2299 第 1 节](2299_power_precision_and_rank_defect_after_short_lifts.md#s1) 的一次成功抽样。将全部抽中的纵坐标或每行两个预定锚点的纵坐标依次记为 $z_1,\ldots,z_a$，预给的额外实数记为 $w$。公共表为 $\theta\in\mathbb R^b$，含常数一。以下用 $B=m^\rho$，$J=100(b+1)B$，与该篇一致。读法共用任意实数列 $Y$，长度至多为多项式。每条读法 $e$ 满足
$$
 \left|A_e Y-\sum_{i=1}^a(c_{ei}\cdot\theta) z_i
                       -\sum_j(f_{ej}\cdot\theta)w_j\right|
                          \le\tau e^M,\qquad M=m^{o(1)} .          \tag{1}
$$
$A_e,c_{ei},f_{ej}$ 全是整数行，每条读法用到的一范数合计至多 $e^M$。读法条数为多项式量。这里允许一份读法同时用多个目标，也允许它只是零关系。

对 $0<h\le B$ 定义
$$
 L_h=\operatorname{span}_{\mathbb Q}
        \{u\in\mathbb Z^b:\|u\|_1\le e^h,\ |u\cdot\theta|\le e^{-J}\},
 \qquad Q_h=\mathbb Q^b/L_h .
$$
用 $P_h$ 的第 $e$ 行表示 $([c_{ei}]_{Q_h})_{i=1}^a$，把 $A_e$ 堆起来记为 $A$。取 $Q_h$ 的任意一组有理坐标即可。**若 $M+\ln m=o(h)$，则**
$$
 \|v\|_2\le e^{h/2},\quad v\in\mathbb Z^{\#\text{读法}},\quad
                  v^\top A=0\quad\Longrightarrow\quad v^\top P_h=0. \tag{2}
$$
确实，把 (1) 乘 $v_e$ 相加。每个位置合并后的系数行一范数至多 $e^h$，总误差至多 $\tau e^h$。由抽样成功，每个目标系数的实际绝对值小于 $e^{-J}$，故其行落在 $L_h$。这证明了 (2)。$w$ 的合并系数无须进入商空间。

<a id="s2"></a>

## 2　哪些方向没有被商掉

$\theta$ 可以只改动 $\exp(-J/2)$ 以内就变成一个消去 $L_B$ 的实向量 $\theta'$。如 [2294 第 2 节](2294_any_two_positions_recover_two_independent_letters.md#s2)，取定义 $L_B$ 的整数行的一组基，在非零主元小式上解方程。逆矩阵分母绝对值至少为一，分子至多 $\exp(2bB)$，得到所需上界。因此 $Q_B$ 保留了取值一的坐标，还能用 $\theta'$ 对其作实线性求值。

例如 [2294](2294_any_two_positions_recover_two_independent_letters.md#s1) 中每条抽中行任取两处本点读法，投到该行的两个目标块上后依旧独立。因为在 $\theta'$ 上求值，原二阶行列式绝对值至少 $e^{-M}$，改动只在 $\exp(-J/3)$ 以内。这里不必在诸多可行的模素数取值中选一个。

<a id="s3"></a>

## 3　提升和行变换可后选

用 [2262](2262_rank_after_short_combinations_and_edge_directions.md#s2) 的逐行张量记号。取整向量 $v_e$ 与整数矩阵 $R$，维数、行列数都为多项式量，各项所需位数至多 $m^{\alpha+o(1)}$，$0\le\alpha<\rho$。记
$$
                    D=RA^v,\qquad F=RP_B^v .
$$
在任意有理组合子空间 $T$ 内，以 $\operatorname{rank}_T D$ 表示映射 $u\mapsto u^\top D$ 在 $T$ 上的秩，令 $d=\operatorname{rank}_T D$。则
$$
       \operatorname{rank}_T[D,F]-d
                  \le \frac{H(T)+d\,m^{\alpha+o(1)}}{B/4}.          \tag{3}
$$
若 $T$ 为整个空间，可得到
$$
           \operatorname{rank}_{\mathbb Q}[D,F]
                       \le (1+m^{\alpha-\rho+o(1)})
                                   \operatorname{rank}_{\mathbb Q}D. \tag{4}
$$
给定 $u^\top D=0$，$\|u\|_2\le e^{B/3}$，$u$ 为整数列。逐个辅助坐标看，相应组合的系数是 $u^\top R$ 各项乘该坐标的 $v_e$，欧氏长度至多 $e^{B/2}$。由 (2) 在 $h=B$ 时的结论，得到 $u^\top F=0$。应用 [2300 式 (2)](2300_short_relations_and_the_height_of_the_restricted_kernel.md#s1)，取 $L=B/3$。对数维数相对 $B$ 可忽略，且 $\ln\max(1,\|D\|_{\rm op})\le m^{\alpha+o(1)}$。这就证明 (3)。

所有判定都在有理数域上，并且是对一次成功抽样后的所有允许读法、辅助向量、行变换和 $T$ 同时成立。取值法只会减少 $F$ 额外提供的秩。在 (4) 中若 $d\le m^{\rho-\alpha-\epsilon}$，$\epsilon>0$ 固定，则有精确的列包含关系 $\operatorname{col} F\subseteq\operatorname{col} D$。
