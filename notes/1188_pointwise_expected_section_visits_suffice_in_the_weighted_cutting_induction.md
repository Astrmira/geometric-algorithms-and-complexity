# 1188　手册切割归纳只要求逐截面期望，最后仍是一份确定的切割

2026-12-24 UTC · [选择权重](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#weights) · [只计未切截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#good) · [大室总量](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#proof) · [有限分布](1187_a_weighted_core_for_plane_sections_and_a_finite_distribution_of_fillings_in_dimension_five.md#finite) · [English proof](#english)

<a id="main"></a>

## 1　期望形式的充分条件

在 1173 的充分条件中保留对每份划分的总数要求。在同一只简单室中，允许选择一个有限支撑的划分分布，支撑大小有只依赖维数与面数的上界。对每一个所需 $k$ 维截面 $L$ 分别要求
$$
       \mathbb E\#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
               \le C(2+g)^A h_C^{k-\delta}
                           \qquad(1\le k\le d-2).                \tag{1}
$$
可如 1173 改用 $C s^{k-\xi}$，其中 $\xi>0$ 固定。单一分布须同时给出所有逐截面期望。允许小室 $v_C\le s^{1/2}$ 直接用线性规模的旗标划分。

**定理 1。** 这些条件足以推出同一维数手册第 7 问的界。

<a id="compact"></a>

## 2　先把各个候选的极限都取好

固定旧划分、当前输入和两次样本。按 1157 第 4 节取一列严格内框，使其趋于相应的 $Q$。每一次在所有内框的室中用上述分布，取乘积分布即可。这里先固定一轮的 $s,n$ 及旧划分，内框和室的数量有统一有限上界，面数也有界。因此全部候选输出的份数和每份输出的单形数均有与逼近指标无关的上界。

取子列，使候选份数、每份中各 $Q$ 的单形数固定，使每个候选的权重和所有单形顶点收敛。零权重的候选可略去，去掉低维单形。得到完整的有限分布，仍逐份满足配额和总数估计。为保留总数的分项上界，可先使各内框的有限标号、室的紧约束表固定，按 1157 和 1173 的同一上界计，丢掉单形只会减少数目。

固定仿射平面 $L$。若 $L$ 进入 $Q^\circ$，且其中第二批支撑全都避开 $L\cap Q^\circ$，则 $L$ 在每只严格内框中至多进入一只开室，并且其闭限制不碰新面。即使某新支撑在 $Q$ 的边界才遇 $L$，严格内框也避开它。因此该 $Q$ 的所有开单形到访期望均满足 $C s^{k-\xi}$。在极限中，每份正权候选的每次开命中在充分靠后的子列中都保持。有限求和和权重收敛给出相同的期望上界。取子列的过程不依赖 $L$。

<a id="test"></a>

## 3　同一次测试输入面对全部候选

两批样本也只有有限种可能，故对每种都先作第 2 节的选择。这时才取一份共同的充分靠近当前输入的下一轮测试输入 $T^+$，在此前所有候选的几何数据上取相对一般位置。1159 式 (2) 以及 1155 的混合接触条件均可同时满足。每只候选单形从半配额改到全配额也可对全部候选同时实现，见 1145 和 1158 第 4 节。这里不需要一次扰动适用于某个连续分布中的所有可能划分。

使用 1159 的完整仿射截面 $\bar G^+$。给定两批样本，被第二批切到的到访只用总数粗界，所以仍由 1159 第 4 节的 $B_s\bar X_{j+1}$ 支付。未切到访按第 2 节先对填充取条件期望。因为 $T^+$ 对所有候选相同，可以逐截面相加。再按 1159 式 (3) 对前两批样本求期望，得到
$$
  \mathbb E\bar X_j^+
        \le C s^{j+k-\xi}\bar X_j
           +B_s\left(\sum_{t=j+1}^{d-2}\bar X_t+r^{d-1}\right),
         \qquad k=d-1-j.                                        \tag{2}
$$
尤其第一项只乘 $C s^{d-1-\xi}$。后项使用的指示量由当前输入决定，即使 $T^+$ 是在列出全部可能结果后才固定的，1158 式 (3) 的概率估计也不变。

总数项仍按 1173 计。依次选择 1158 第 4 节的权重，对全部候选的加权费用取均值，至少有一份确定结果不超过均值。保留它和共同的 $T^+$，即可进行下一轮。有限轮后再对目标输入取极限，得到所需的确定切割。$\square$

<a id="english"></a>

## English proof

Pointwise expected visits suffice if each chamber distribution has finite support bounded in terms of its facet count and dimension. Fix both samples. For strict inner frames take the product of the chamber distributions. Both the number of outcomes and the number of simplices per outcome are uniformly bounded as the frames expand. Pass to a subsequence on which every weight and every vertex converges. Open hits of each limiting positive-weight outcome persist. An uncut flat meets at most one open chamber in each strict frame and its closed restriction avoids new facets. Its expected visit bound survives the limit.

Do this for every possible pair of samples before choosing a single next test input generic relative to all candidate outputs. The half quota works simultaneously. For uncut visits take conditional expectations over the fillings and sum over the now fixed test flats. Cut visits use only the deterministic total size and the extra-label estimate of Note 1159. This gives (2). Apply the weights of Note 1158 and select one actual outcome costing at most the mean. The final cutting is deterministic.
