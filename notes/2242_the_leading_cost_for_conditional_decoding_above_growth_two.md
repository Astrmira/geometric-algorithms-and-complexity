# 2242　增长倍率严格超过二时，逐层条件解码仍有完整的首项

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [2237](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md) · [2241](2241_opposite_chain_orders_inside_blocks_of_marker_layers.md) · [有限核验](../experiments/handbook_20261223/opposite_chain_orders_and_single_tail_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　尾部差集不再决定增长门槛

用 [2241](2241_opposite_chain_orders_inside_blocks_of_marker_layers.md#s1) 的模型和记号。存在常数 $\rho>2$，从固定某层开始
$$
                    \ln m_{i+1}\ge\rho\ln m_i,\qquad \ln m_i\ge1.
$$
允许有固定多个初始层，常数可依赖这些层的大小。对任何固定 $\eta>0$，
$$
 \boxed{ D+rE_*+\lambda H(\Sigma\mid Y)+(1+\eta)V+\eta\Delta_*
           \ge g\mathcal E-O_{r,\rho,\eta}(1+\log^* g).}             \tag{1}
$$
这里 $\log^* g$ 是不断取自然对数直到不超过一所需的次数，取 $g\ge1$。均匀记录时左边 $D$ 可换为支持数费用 $\mathcal D$。

例如各层标签在所取记录律下独立均匀，列序固定，给定高层后两列都可读，即有 $D\ge g\mathcal E-O(1+\log^*g)$。没有要求每列在缺少任何高层信息时能恢复全部分给另两列的标签。允许给定高层换列时，若 $H(\Sigma\mid Y)=o(g)$，仍得到同一首项。这与 [2104 第四节](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s4) 的区别是删掉了尾部差集条件，(1) 另外计入层间相关和列序费用。不能把这一条用于无限制的联合编码而省略这些项。

<a id="s2"></a>

## 2　分段

对充分大的 $i$ 有
$$
 \sum_{t<i}\ln m_t\le\frac{\ln m_i}{\rho-1}+O(1).
$$
在段 $[l,h]$ 内，若 $i\ge l+b$，还可把 $t<l$ 的和上界为
$\rho^{-b}\ln m_i/(\rho-1)+O(1)$。固定 $b$ 使 $1+\rho^{-b}<\rho-1$。故各段只需略去最靠低端的 $b$ 层，就可在 [2241 式 (1)](2241_opposite_chain_orders_inside_blocks_of_marker_layers.md#s1) 中取 $L_i=c_\rho\ln m_i$，另外丢掉固定多个小下标。

固定 $1<d<\rho$。从充分大的 $l$ 起开段，令
$$
            h=\min(g,\lfloor d^l\rfloor),\qquad l_{\rm next}=h+1.
$$
初始未处理的部分自成一段，不收费。取起点足够大时，若前两次没有截到 $g$，两步后新的低端至少为 $\exp(l)$，因为 $d^{d^l}\ge e^l$。所以段数为 $O(1+\log^*g)$。
又因 $(1+\ln x)/x$ 在 $x\ge1$ 递减，
$$
 \sum_{i\text{ 收费}}\frac{1+\ln L_i}{L_i}(1+h(i))
        \lesssim_\rho \sum_{i\ge l_{\rm start}} (1+i)(d/\rho)^i .
$$
可把这条尾和取到任意小。代入 [2241 式 (2)](2241_opposite_chain_orders_inside_blocks_of_marker_layers.md#s1) 即得 (1)。

<a id="s3"></a>

## 3　为什么现有轮换尺寸能用

[2097 第三节](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的普通前缀临界倍率为 $\tau\approx2.2821773460$。对 $\ln m_i\sim A\tau^i$、$A>0$ 的固定序列，取 $\rho=2.28$ 即可，$b=2$ 满足 $1+\rho^{-2}<\rho-1$。按所有低层差集的平凡上界计算则会出现系数 $2/(\tau-1)>1$。

给定这样的尺寸，逐层独立使用 [2237 第四节](2237_the_sharp_cost_of_one_shared_marker_by_crossing_two_records.md#s4) 的截层盒，按给定次序选择该层特殊列，在直和的各层坐标中实施。标记独立均匀，$E_*=H(\Sigma\mid Y)=V=\Delta_*=0$，外推码逐层单射。各层支持均匀，费用和为 $g\mathcal E+O(1)$。故 (1) 的首项系数在这个类中已最大。若以 $n\asymp\sum_i\ln m_i$ 表总量，首项为
$(\mathcal E/\ln\tau)\ln n$。

这是对共同标记费用的限制。它没有改变平面弱网目前的下界，也没有证明 $\log^*g$ 的损失必须出现。
