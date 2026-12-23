# 1121　任意时刻截停，后半轮有自身的对数界，前半轮的入边平方和随时刻衰减

2026-12-23 UTC · [登记档](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#names) · [只付整批](1073_pricing_whole_batches_by_expected_registration_counts.md#main) · [两种停止](1077_a_power_tail_for_true_stops_of_actual_through_pairs.md#cut) · [直接起步](1087_a_bernoulli_first_state_costs_only_the_sampling_rate_times_the_crossings.md#main) · [凸父体](1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一状态的两侧可以分开估计

取三维 1066 的资料，原红优先数为独立 $[0,1]$ 上均匀数。按实际操作的插入时刻记时间。$t\in(0,1]$，$A=1+\alpha(\lceil r\rceil+2)$，$N=r^2+mp^3$。

**定理 1。** 取 1118 的凸父体，$t_C$ 为对应操作的时刻。有
$$
 \boxed{\displaystyle
          \mathbb E\sum_{t_C\le t} x_C^b\le C_b N t^{1/4}}
                                    \qquad(b\ge1\text{ 固定}).    \tag{1}
$$
从时刻 $t$ 的四角图到插入完的四角图，按原配额且开部避开 $L$ 的四面体切割有期望上界
$$
           \boxed{\displaystyle
               C N[1+\log(1/t)] .}                               \tag{2}
$$
可以再加中间体及最终复原。前段若改用 1087 直接支付，则是 $O(N+r^2At)$。(1) 计算沿所有中间操作经过的原边量，(2) 计算**另外一段**实际体积的切割数。

<a id="early"></a>

## 2　前段的每个位置要等到两墙都出现

固定实际宽度 $w$。沿一行两外墙必须最早，红拆还要求新缝是第三名。给定这样的相对次序，操作在 $t$ 以前要求前 $w+1$ 个所看位置中的至少两份优先数不超过 $t$。由相对次序和顺序统计量独立，1113 及 1114 第 2 节新缝的固定位置概率都可再乘
$$
                          \min(1,\tbinom{w+1}{2}t^2).
$$
只用必要条件，不要求给定实际块以后排序值仍独立。于是每档 1114 式 (2) 对蓝批根和红拆孩子的上界都可取
$$
                    C N W^{-3/4}\min(1,(Wt)^2).
$$
由 1072 每档的总指数矩，按 Cauchy 与 $x^{2b-1}\le C_b e^{cx}$ 得本档 $b$ 次矩至多 $C_b N W^{-3/8}\min(1,Wt)$。几何求和不超过 $C_b N t^{3/8}$。1118 红拆只有常数只孩子父体，蓝批根所用的上部有 1118 式 (2)，内层至多两体。于是各根所有 $x_C^b$ 合计至多常数倍根的 $x_K^b$，红拆用两个孩子代替。得到 (1)，还可把指数换为 $3/8$。

<a id="late"></a>

## 3　后段要检查延长宽度

只留操作时刻大于 $t$ 的 1072 登记。此处的 $D_0=2^i$ 指**登记档**，可能大于操作的实际宽度。$s_i(t)$ 是留下的登记项数的期望，整批的入边量仍按各分界重复。则
$$
       s_i(t)\le C N(1+tD_0)^2 e^{-c tD_0}.                      \tag{3}
$$
具体地，对红拆看给定的三个位置及其间所有原红位置。对蓝根看两道外墙和中间位置。对撤线看从撤线原端到远墙的 $D+\delta_z$ 道横穿。后者要求远墙第一，新缝第二。每种都有至少 $D_0$ 个相异位置，新缝是前两名或第三名。位置相异取自**同一行或同一接触**，不是把不同高度上的两份表相加。故在 1072 第 2 节每个必要相对次序的概率上，可再乘 $\Pr\{\operatorname{Bin}(D_0,t)\le2\}$。其上界是 (3) 中的常数倍衰减因子。给各真实端见证按原来的位置元组数求和即得 (3)。

1077 推论 2 的证明也适用于上述后段，并给出
$$
       C\left[N+\sum_i
                  s_i(t)[3+\log(1+N/s_i(t))]^2\right].           \tag{4}
$$
说明限制的次序。先在完整排列上作全部登记、选树和判别。对后段逐操作整批选取。局部短名单、整端取并及上行法都在各自的整批完成，不需要在前段找上一个母批。留下的登记的指数矩仍小于原分档总矩。1073 第 3 节的带格第四类，小项用留下的次数，截断门槛改用 $3+\log(1+N/s_i(t))$；大项在每档对所有可能的实际交点用原来的有界期望重数即可，不条件于后段事件。两类真实停止保留全部仍为 $O(N)$，见 1077。全局切片费用对一批互不重叠的开父体可用 1034。故没有对被略去的普通登记另付一遍费用。

把 (3) 代入 (4)。$tD_0\le1$ 有至多 $1+\log_2(1/t)$ 档。余下的指数尾乘任意固定多项式仍可在二进档上求和。由此得 (2)。$\square$

<a id="english"></a>

## English proof

For the early portion, a necessary priority order at actual width $w$ requires at least two of the $w+1$ relevant values below the clock. Multiply the first moment at exponent three quarters by this binomial factor, interpolate with the full exponential budget, and sum. Each edge visits boundedly many of the upper parents of a merge and there are only two inner parents. Use the red children for a split.

For the late portion use the registered width, including the full distance to the old contact end at a divider. In every case the insertion is among the first three of at least the registered dyadic number of positions. The probability of arriving late therefore has an extra binomial lower tail, independent of the required relative order. The proof of Note 1077 applies to whole selected batches, leaving the stopping terms global and truncating the remaining band prices with the retained counts. Summation gives (2).
