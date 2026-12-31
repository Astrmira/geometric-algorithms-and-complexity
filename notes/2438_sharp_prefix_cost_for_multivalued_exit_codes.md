# 2438　一次可改任意固定多个位置的多值词，按越界名单识别时仍有相同的最优前缀费用

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2213](2213_conditional_bit_readings_in_adaptive_marker_layers.md) · [2214](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md) · [2437](2437_nonuniform_prices_for_locally_identifiable_markers.md) · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　放宽每层的词

沿用 [2213 第 1 节](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s1) 的分支、槽和记录，允许跨层联合编码。三列原位和移后数分别为 $A_j,C_j$，记录数为 $S$，标记串数为 $N$，每条记录由整串标记和三列移后读数确定。给定整串标记后各列两端互相确定。取
$$
 \beta=\beta_G,\quad \ell=\beta/3,\quad r=1-\ell,\quad a=1-2r,\quad
 \mathcal E=-r\ln r-\ell\ln\ell,\qquad
 \mathcal D=\ln\frac{N^a\prod_j A_j^r C_j^\ell}{S}.
$$
仍按从高到低的顺序读标记，$P_i$ 是当前已读的高层串。在每个收费分支选一个特殊槽，另外两槽读不出本层标记时仍按 [2213](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s1) 的条件熵和 $L$ 扣减，即在均匀记录律下，对每层及每份高层前缀，计另外两槽各自给定原位后本层标记的剩余熵，再取期望和。未收费分支也指定一个槽，另两槽照此计入。

把原来的二进差条件换为 [2437](2437_nonuniform_prices_for_locally_identifiable_markers.md#s1) 的条件。在本分支特殊槽的原位与移后读数各自能得到一份整数词，字母表可任意大。两词之差在至多 $k$ 个位置为一，其余为零，活动位置由本层标记确定。**原词再向前移一步，越出各位字母表的位置集合能认出本层标记。** $k$ 为任意固定整数。每层的字母表、映射和特殊槽均可随已给前缀改变。

对标记串均匀抽样的律记为 $\mu$，记录均匀律为 $\nu$。给定分支，令 $x_i$ 是 $\mu$ 下该层最大条件概率的负对数，$b$ 为一加 $\nu$ 下两端词的条件熵中较小者。另沿记录从低到高走一遍 [2214](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s1) 的预算。当前三列非负状态按降序排为 $s$，给任意一列加 $0\le x\le x_i$ 后重排，未收费分支用 $x=0$。仅要求
$$
                            \ln b\le f s+C_0,                         \tag{1}
$$
其中 $f,p,\tau$ 为 [2097 第 3 节](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的临界行向量和增长率。$C_0$ 固定。用足够大的固定 $M$，令 $H=M+ps,\ F=M+fs$。

**结论。** 存在 $\gamma>0$ 只依赖固定参数，使得
$$
       \boxed{\quad \frac{\ln\tau}{\mathcal E}(\mathcal D+rL)
           \ \ge\ \mathbb E_\nu\!\left[
               \ln(H_{\rm end}/H_{\rm start})+
                      \gamma\sum_{\rm 步}{\bf1}_{\{x>F\}}\right].\quad}    \tag{2}
$$
特别地，初值有界而末值逐条至少为 $n$，$L=O(1)$ 时，最小费用的主项仍为 $(\mathcal E/\ln\tau)\ln n$。允许多位冗余标记后，[2434](2434_a_uniform_layer_and_seven_exit_positions.md#s4) 的单次节省不足以让增长率胜过原轮换。

<a id="s2"></a>

## 2　比较一次越过几个门槛时的费用

对 [2436](2436_an_entropy_threshold_for_exit_lists.md#s1) 的 $A_{k,h}$ 有
$$
  A_{k,1}\le e^{-\mathcal E},\qquad
  -\ln A_{k,h}\ \ge\
      \frac{\mathcal E}{\ln\tau}\ln\big(\tau+1.5(h-1)\big)+0.01
                                            \quad(2\le h\le k).          \tag{3}
$$
第一项用 [2433](2433_several_exits_in_a_multivalued_word.md#s2) 的三类乘积分布。把有至少一个第一类位置的原词，按所有第一类位置组成的非空集合分组。移后词没有第一类，按第二类位置组成的同一个集合分组。两端用同一分布，两个事件不交。Hölder 给出上界 $u^r(1-u)^\ell\le e^{-\mathcal E}$。

为证其余各项，置 $u=r^r\ell^\ell<0.523,\ v=1-\ell^\ell<0.246$。用 [2433 式 (5)](2433_several_exits_in_a_multivalued_word.md#s3) 的顶点界。$h=2,3,4$ 时，逐项用上述有理上界，对 $h\le t<8$ 求和，$t\ge8$ 时用 $(0.523+0.246)^8$。所得 $-\ln A_{k,h}$ 依次大于 $1.06,\ 1.50,\ 1.90$。而 (3) 右边的对数项含系数依次小于 $1.048,\ 1.311,\ 1.507$。对 $h\ge5$ 用 [2433 式 (4)](2433_several_exits_in_a_multivalued_word.md#s3)，左边至少为 $-hr\ln r>0.367h$，在五处已经足够，右边的导数小于 $0.15$。这些常数均可用有理区间核验。

<a id="s3"></a>

## 3　对每一步结算

给定分支，取 [2437](2437_nonuniform_prices_for_locally_identifiable_markers.md#s1) 中的 $Q$，目标标记是本层标记，两种律均用该前缀的条件律，$a=1-2r$。原始值 $x_i$ 换成任何更小的 $x$，[2437 式 (1)](2437_nonuniform_prices_for_locally_identifiable_markers.md#s1) 的三行仍成立。记 $H'$ 为走完一步的值。由 [2214 式 (3)](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s2)，
$$
       H\le F\le1.5H,\quad
       H'\le H+1.217x,\quad
       H'\le\tau H+(x-F)-(\tau-2)M .                                \tag{4}
$$
证明 $(\ln\tau/\mathcal E)Q\ge\ln(H'/H)$，并在 $x>F$ 时留固定正余量。

* 当 $x\le\delta F$，用 $Q\ge c\min(1,x)$。先取 $\delta$ 充分小，再取 $M$ 充分大，(4) 第二式给出所需估计。
* 当 $\delta F<x\le F$，用 $h=1$ 得 $Q\ge\mathcal E-C e^{-c\delta H}$。(4) 末式在 $\ln\tau$ 处给出至少 $(\tau-2)M/(\tau H)$ 的余量，足够吸收误差。
* 当 $F<x\le kF$，取 $h=\lceil x/F\rceil$，则 $x-(h-1)\ln b\ge M-C_0$，并有 $H'/H\le\tau+1.5(h-1)$。由 (3) 及 [2437](2437_nonuniform_prices_for_locally_identifiable_markers.md#s1) 第二行，增大 $M$ 后有固定正余量。
* 当 $x>kF$，有 $Q\ge c(x-kF)+ck(M-C_0)-C$。而 $\ln(H'/H)\le\ln(1+1.217kF/H)+1.217(x-kF)/H$，同样可留固定正余量。

未收费分支置 $Q=0$。按 [2213 式 (1)](2213_conditional_bit_readings_in_adaptive_marker_layers.md#s2) 的链式法则，有 $\mathcal D+rL\ge\sum_i\mathbb E_\nu Q$。该步骤只用了各端的词分别从自己的槽读出。具体地，先用给定整串后三列各端互相确定及条件熵次可加，得到
$$
 \mathcal D\ge a(\ln N-H_\nu(J))-2rH_\nu(J)
                 +\sum_j\big[rI_\nu(J;X_j)+\ell I_\nu(J;Y_j)\big] .
$$
第一项按高层到低层展开，直接给各层相对熵费用。按同一顺序展开最后的各项，两个非特殊槽的原位互信息用来抵消第二项，尚差 $rL$。在未收费处分支也要计两槽的剩余熵，或已知该处的标记恒定。对特殊槽用数据处理即可。逐步相加得 (2)。$\square$

<a id="s4"></a>

## 4　达到主系数

[2214 第 4 节](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s4) 的构造仍适用。特殊槽用 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 的截断盒，将四进数字取高位。一个高位由一变零，向反方向外推后唯一的二标出此次活动位置，故 $k=1$ 已在本模型内。各层独立时，单层费用为 $\mathcal E+O(1/m_i)$，误差可和，另两槽能认出标签。以右特征向量给初值，按临界倍率取整，得 $\ln(H_{\rm end}/H_{\rm start})=g\ln\tau+O(1)$。故主系数可达。

这里的最优性限于 (1) 及第 1 节的越界识别。若外推仍在字母表内、需要观察长词中许多未变位置才能认出标记，本篇未给出同样的结论。
