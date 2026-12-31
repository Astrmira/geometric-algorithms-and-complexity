# 2275　输入指数趋零时，预测点数的指数与逐行读取只差指数小量

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2273](2273_the_two_fifths_cost_of_incomplete_binary_trees.md) · [2274](2274_typical_point_counts_for_power_sized_input_batches.md) · [有限核验](../experiments/handbook_20261223/whole_leaf_batches_runs_of_full_children_and_small_exponents.py)

<a id="main"></a>

<a id="s1"></a>

## 1　连续满孩子的长度可以单独优化

用 [2274](2274_typical_point_counts_for_power_sized_input_batches.md) 的设定。对 $0\le x\le1$ 置 $\ell=\min(x,(1+x)/3)$，$z_*=1-x+\ell$，定义
$$
 B(x)=\max\left(0,\
       \sup_{h\ge1}\frac{h\ell-2z_*/5}{2^h-1},\
       \sup_{h\ge1}\frac{h\ell-4z_*/15}{4(2^h-1)}\right),             \tag{1}
$$
其中 $h$ 只取正整数。则 [2274](2274_typical_point_counts_for_power_sized_input_batches.md#s1) 的总覆盖界和典型点行上界中，$r$ 都可以改成
$$
                   r_*(u)=\max\{x\in[0,1]:x-B(x)\le u\} .           \tag{2}
$$
两个上确界的尾部由 $h/(2^h-1)$ 一致控制，故 $B$ 连续，最大值存在。$B(0)=0$，$0\le B(x)\le 2x/5$。最后一条的第一个分式由 [2273 式 (3)](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s2) 得到，第二个分式至多 $x/4$。

**证明。** 在非满掩码的 [2273 式 (1)](2273_the_two_fifths_cost_of_incomplete_binary_trees.md#s1) 中将 $2x/5$ 换成 $B(x)$，$z$ 的系数仍为 $2/5$。满掩码仍保留缺额二。无满孩子时原证明不变。恰有一个满孩子的连续段若以空子树结束，就用 (1) 的第一个分式。若以非空子树结束，末端子树高度至少二，且余量 $z_0\le z_*/3$，所以可从末端以外的新余量中支付 $2(z_*-z_0)/5\ge4z_*/15$。其余代价由至少 $4(2^h-1)$ 个新叶位支付，正好用第二个分式。整个归纳成立。

在 [2274 第 2 节](2274_typical_point_counts_for_power_sized_input_batches.md#s2) 如有 $x\ge r_*(u)+\delta$，则 $x-B(x)-u$ 有一致正下界。这里先在该闭区间上选余量和树高，再做相邻覆盖的选择。把该文抽样概率中的 $2x/5$ 换成 $B(x)$，额外输入数指数变为 $1+u-x+B(x)+3\epsilon+o(1)$，取 $\epsilon$ 充分小即有矛盾。若 $r_*(u)=1$，仍直接用 [2263](2263_predicting_early_points_in_many_batches.md)。

<a id="s2"></a>

## 2　靠近逐行读出的下限

当 $0<u\le3/10$ 时，有
$$
       u\le r_*(u)\le u+\tfrac{10}3 u\,2^{-4/(25u)}.                 \tag{3}
$$
事实上 (2) 中可取的 $x$ 至多 $5u/3\le1/2$，所以 $\ell=x,\ z_*=1$。$x>0$ 时，令 $a=4/(15x)$，两分式的正部均至多
$$
           2x\,(h-a)_+\,2^{-h}\le2x\,2^{-a},
$$
最后用 $t\,2^{-t}\le1$ 对 $t\ge0$ 成立。代回 (2) 即得。还可先用 (3) 缩小 $x$ 的范围，再回代 (1)。

只要模型允许同行两点的插值公式，$1+u$ 这个点数指数不能降低。删去少一固定幂的点和行后，仍有 $m^{5-o(1)}$ 条行各含 $m^{1-o(1)}$ 个余点。选取 $\lfloor m^u/2\rfloor$ 条这样的行，每条只给两个真实纵坐标。任意两条行至多共一点，重复次数至多为行对数，即 $O(m^{2u})$，低于 $m^{1+u-o(1)}$。故能预测的不同点确有 $m^{1+u-o(1)}$ 个。这里先固定正的 $u$ 再让 $m$ 增长。
