# 1215　单首段时刻表末层允许重叠后的紧阶

2026-12-24 UTC · [分离规则](1042_capacity_and_concentration_in_clocks_with_separated_marker_digits.md#main) · [原紧阶](1043_the_optimal_rate_in_the_separated_prefix_clock_model.md#main) · [越过原限制](1209_a_smaller_third_logarithm_exponent_for_general_planar_weak_nets.md#main) · [终点计数](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#main) · [English proof](#english)

<a id="main"></a>

## 1　怎样允许三条额外平移

用 1042 的前缀记号。每记录有三个私人整数 $\alpha,\beta,\gamma$、一个词 $(r_1,\ldots,r_k)$ 和 $z$。各层平移为 $x_{i,r_i}$，前缀和 $s_i$，$a,b,c$ 为三个私人整数分别加 $s_k$。令 $A_i=\prod_{j\le i}N_j,\ A=A_k$，$P$ 为三个私人整数各自值数的最大值，$S$ 为记录数。要求 $F=b+c+z-a$ 单射。位置表 $\mathcal W$ 的大小为 $W$。

沿用 1042 的单首段、每层段 $U=s_i+u$、含零辅助量、双宽预留、段间距、区间集中和整列覆盖，至少使用 $X$ 位，$T=\log_2 X$。对一个达到 $P$ 的槽要求至少 $cAP$ 个不同的词和私人整数对。保留其非末层的普通位置分离规则。**只改最后一层**，允许某个 $L\ge1$ 如下：

* 该槽最后一层按段号和私人整数计的预留重叠度至多 $C L$。非末层按层、后缀、段号、私人整数计的重叠度仍至多 $C$。若没有后续层，首段仍按普通规则。
* 在 $z$ 槽，所有实际末状态 $Z_k=\{z-s_k\}$ 满足 $|Z_k|\le C W/L^3$。例如有 $\gtrsim L^3$ 种末层辅助平移使这些状态的各份平移都在位置表中、合并时重叠度有界，就足够。该条件对 $L=1$ 自动成立。

不要求其他槽的库存也是直积。$C,c$ 与原规则中的常数都固定。

**定理。** 在这套规则内，允许选择 $L$，有
$$
 \boxed{\displaystyle
     \sup \frac{S}{W^4}\asymp
        \frac1{X^2\log T}
        \left(\frac{\log\log T}{T}\right)^\eta,\qquad
        \eta=\log_2 3-2/3 .}                                      \tag{1}
$$
上界常数可依赖于规则常数。下界使用某组固定的绝对常数，且另一高度码同时单射。

## 2　上界

令 $D=W/(AP)$。与 1042 §2 相同，覆盖和首段前的空隙给 $D\gtrsim b_0\gtrsim\log T$。在最后一层之前仍有累计位数 $p_i\lesssim D A_i$，故对所有 $i$，$N_i\lesssim D A_{i-1}$。只在总位数处变为
$$
                          X\lesssim D A L .                         \tag{2}
$$
事实上，末层至少出现 $cP$ 个私人整数，各段长度之和乘 $2cP$ 至多 $C L W$，加上此前各层即可。

固定私人三元组，剩余输出为 $z+s_k$ 加固定常量。各层取零辅助量可知 $z-s_i\in\mathcal W$。以 $K=W$，$B=\min(W,C W/L^3)$ 应用 1214 式 (2)，加总至多 $P^3$ 个三元组，
$$
 \frac{S}{W^4}\lesssim \frac1{D^3 A^2 L^2}
              \min\left(1,\left(\frac{\log(2+D)}{\log(2+A)}\right)^\eta\right).
                                                                    \tag{3}
$$
若 $A\ge\sqrt X$，用 (2) 和 $(\log(2+D))^\eta/D$ 对大 $D$ 递减得所需上界。若 $A<\sqrt X$，固定所有步号后每个三元组最多 $C W/L^3$ 条，故 $S/W^4\lesssim 1/(D^3 A^2 L^3)=O(A/X^3)$，已足够。

<a id="example"></a>

## 3　检查 1209 的真实位置

用 1207–1209 的表。每层词为三进制标记的位置，$s_i$ 为按真实权值累加的标记。三个私人整数包含各自所有普通私有位及最顶位，均有 $P=\lambda\prod_i s_i^{\rm rad}$ 种，此处 $s_i^{\rm rad}$ 表示 1207 的奇进制 $s$。每个词都能与每种私人整数配对。$D\asymp b_0$，其中 $b_0$ 为 1208 的首宽。取 $M_0=M$，所有正组使用的 $U\ge M$，各宽度至多 $M/4$。对于第 $i$ 层取其标记为 $3^{N_i-1}$ 的记录，从该层起各段平移均至少为此数。1208 §3 给区间和及覆盖。需要整数 $X$ 时取足位数后停下，表中仍计所有预留。

对 $a$ 槽，中心均为 $M$ 的倍数，双宽区间只在同中心时可能重叠。比较两个中心，除 $M$ 后按层从低到高解码。模本层 $3^{N_i}$ 为零表示已减标记，非零表示仍有后缀并恢复该位。非末层已减位中，减去低部后依次可读负的私人数字以及最后的 $-u_i$；这个数字组合模本层进制单射。逐层减去实际贡献再处理高位。于是非末层全部相应索引唯一。对于全长段，先固定第三节所用的 $a$ 轴平移指标 $h_a$，有至多 $L$ 个选择。最后一位在除去 $3^{N_k}$ 后，模奇进制先读 $-\alpha_k-2h_a$，恢复 $\alpha_k$ 后依次读 $-2h_b,-2h_c,-u_k$。最后读最高私人位。固定 $h_a$ 的重叠度至多一。反过来，若 $L$ 大，在固定 $h_b,h_c,u_k$ 时可使 $\alpha_k+2h_a$ 相同，有 $L$ 种实现，因 $2(L-1)<s_k^{\rm rad}$。这正是 1043 的常数重叠条件不再成立之处。

末状态 $z-s_k$ 只有自由底位和各层 $d_i+P_{0,i}\zeta_i$。在末层固定所有 $u_i=0$，只用三条私有轴的 $L^3$ 种平移。所得不同末状态与平移组合的中心各不相同。事实上，先读自由底位和较低各层，再模 $3^{N_k}$ 读 $d_k$，除去后按奇进制读三个负偶数，最后读 $\zeta_k$。故 $L^3|Z_k|\le W$。这验证所有条件。1209 最后一步直接给 (1) 的下界。$\square$

## 4　规则边界

1213 的两层表超过 (1)，它在最宽段到来之前已使用多组分开的短段。尤其，1211 中第一段有 $b=O(\log\log T)$ 位，下一组已经有平移 $O(b)$，而单首段规则下统一的 $M_0$ 至少为 $\Omega(T)$。这一步不再属于本篇模型。两个紧阶定理都没有给一般凸集的弱网作上界。

<a id="english"></a>

## English proof

Relax the final-level overlap of 1042 to $O(L)$, retaining a terminal $z$ inventory of at most $O(W/L^3)$. Before the last level all the old growth bounds hold. The only change in the bit count is $X=O(DAL)$. The weighted endpoint estimate of 1214 costs a factor $L^{-2}$, precisely cancelling the squared bit-count gain. This proves (3). For $A<\sqrt X$ count the terminal states directly for each fixed word to gain an extra $L^{-1}$.

For the lower bound use 1209. On the negative private slot, all nonfinal centers decode the active prefix length, suffix, private digits and auxiliary choices. A full center does so after fixing $h_a$, with $L$ possible values. On $z$, keeping the main shifts zero and varying the three even shifts gives disjoint translated terminal sets: decode the marker residue, then the three signed even shifts using the odd radix, and finally the upper digit. This proves the terminal capacity bound and (1). The short table of 1211 has early shifts well below the minimum common clearance for a single initial block. Thus 1213 is outside this model.
