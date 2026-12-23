# 1077　真实面停止的幂次尾界，切割估计只剩一张登记表

2026-12-23 UTC · [读段](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#route) · [停止行](1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md#rank) · [整行](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md) · [两张表](1073_pricing_whole_batches_by_expected_registration_counts.md#main) · [观察](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [整行定位](1076_localizing_long_rows_before_cutting_the_passive_traces.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个三重交只须有一对长读段

固定 1073 的几何资料，不看红次序。在 $i,j\notin R$ 的实际交段上按第三张真面断开。取一条这样的开段 $\chi$，从它的一端 $y$ 向内读 940 第 3 节的红接触。要求 $y$ 是与真面 $T_h$ 的三重交，落在 1030 指派表的行 $\rho$ 的真实图上，支撑为 $T_h$。可取两头和上下两端，用相应的高度和入射。对正整数 $t$，要求同时满足

* 读到至少 $t$ 个内部位置。
* $d(\rho)\ge t$，即有一条被指派的原蓝接触至少通行 $t$ 列，或 $t=1$。

令 $Z_t$ 为这些记录的权积和，每份取 $\mu_i\mu_j$。行的扇区、来向及同一位置的入射都只有常数重数。没有对 $T_i\cap T_h$ 或 $T_j\cap T_h$ 上的横穿数作要求。

**定理 1。** 对 $t\ge1$，
$$
 \boxed{\displaystyle
                   \mathbb E Z_t\le C N/\sqrt t.}                 \tag{1}
$$
这里 $N=r^2+mp^3$。指数仅为便于求和而取。

<a id="proof"></a>

## 2　分别寻找两张非真面和一张真面

**证明。** $t$ 有界时由实际三重交期望或整行价格即可。对其余 $t$ 用 1075 的观察集 $H$，先数 $i,j\in H$ 的无权记录，再将期望乘四。由 1076 记 $B_k,Y_h,E_k$，取
$$
        k=\lceil (8+8/\eta)\log_2(2+t)\rceil .
$$
于是 $\mathcal A(c^k)=O(\mathcal A(2+t))$，且
$$
        \mathbb E(B_k+Y_1)=O(N/(2+t)^4).                         \tag{2}
$$
这里 $Y_1$ 计到原边或室外的通路，看的是所有 $H$ 活跃板和初始样本 $A$。

**第一步。** 从 $y$ 起在 $\chi$ 读出的横穿若都非近，由 1075 式 (3) 至多损失 $O(E_k/t)$ 份记录。一处实际横穿只有相邻的两个端点可将它列入，不会重复供整条交段上其他三重交使用。

余下每份选一个近横穿 $x$。两张非真标签都在 $x$ 的叶室活跃。从 $x$ 沿 $\chi$ 走到 $y$，若不能全留在该开室，就登记第一次离开的活跃对区间端。所有这样的端合计 $O(B_k)$，见 883 第 2 节。每一端按该对的真面分段只服务常数份记录，含第一次离开时恰在 $y$ 的情况。现在 $y$ 处已有两张标签活跃。

**第二步。** 对每条 $\rho$ 固定一条达到最大指派宽度的原蓝接触。其相邻的原极大行之一加长后含 $\rho$。若 $\rho$ 自己就是极大行，取它自身。若为删去的单格，取曾与该格红配对的那一行。选中的加长行有至少 $t-1$ 条原内部连线。每条加长行至多为自身及两端借出的单格负责。若已定位，$y$ 的叶室中第三张 $T_h$ 也活跃。此处只用 $y$ 本身确定开室，完全不必让交段和相邻蓝接触穿过同一批墙。

沿 $y$ 到 $x$ 未遇其他真面，再沿 1075 的通路去往观察原边，出室可停。这条路避开三张定义面以外的初始板，故上述记录至多 $O(Y_0)$。这里即使两个非真标签是观察时才加入的，881 的目标表也包含它们。

**第三步。** 处理未定位行。令 $a_\rho$ 为 $H\setminus R$ 中实际碰到整张行图的标签数。给定原资料，由 1075 的独立观察与 1058 的整行指数矩，存在绝对 $c>0$ 使
$$
  \mathbb E(e^{c a_\rho}\mid\text{原资料})
     \le \exp((e^c-1)z_\rho),\qquad
  \mathbb E\sum_\rho e^{c a_\rho}\le C N .
$$
$z_\rho$ 计 $p$ 权并对纯标记另加一，含删去的单格。每对在给定支撑上至多交一次。由 1076 式 (2)，需在此付费的行数 $D$ 的期望至多 $C N\mathcal A(2+t)/t$。无需假设 $D$ 与各行价格独立。在 $a_\rho\le C_1\log(2+t)$ 时每行付 $O(\log^2(2+t))$，其余用指数矩并取 $C_1$ 足够大。合计
$$
         O\left(N\frac{\mathcal A(2+t)\log^2(2+t)}t+
                    \frac{N}{(2+t)^2}\right).
$$
与前两步合并并用 (2)，得到 (1)。$\square$

<a id="cut"></a>

## 3　删去整条蓝接触的对数矩条件

1030 的每一次真面停止若从停止点读回起点时名次为 $j$，则 $j\le d(\rho)+C$。对 $2^i\le j<2^{i+1}$ 的一档，固定几何和停止记录，全部名次合计的条件期望重数为 $O(1)$，因为每个位置用 $O(1/j)$。除有界的前几档外，这些记录必在 $Z_{2^{i-1}}$ 中。按 (1) 求和，加上前几档的整行平方即得
$$
                  \mathbb E T_R=O(N).                             \tag{3}
$$
原端停止已由 1075 式 (4) 给出 $O(r^2)$。

**推论 2。** 取 1072 的登记数 $s_i=\mathbb E|\mathcal P_i|$，令 $\Phi_N(s)=s[3+\log(1+N/s)]^2$、$\Phi_N(0)=0$。三维一般位置的最小切割规模满足
$$
        \boxed{\displaystyle \tau\le C\left(N+
                              \sum_{i\ge0}\Phi_N(s_i)\right).}      \tag{4}
$$
证明为在 1073 中用 (3) 及 1075 替换第 4 节，其他步骤不变。退化输入仍要求逼近时的一致界。这个推论不再含 $t_i$，也不声称已经控制了所有登记的总数。特别是未证明每个真三重交邻接的长横穿都稀少，(1) 另外用了停止行的宽度。

<a id="english"></a>

## English proof

Count a triple at which a nonreal pair meets a real row support, weighted by the two nonreal weights. Require at least $t$ internal crossings before the next real stop or physical end and assigned row width at least $t$. No second heavily crossed pair is required. The expected total is $O(N/\sqrt t)$.

Use the independent enlargement of Note 1075 and count observed pairs without weights. Choose depth $k$ as in §2. An all-non-near reading costs $O(E_k/t)$ since a crossing is read only by the two ends of its interval. Otherwise return from a near crossing to the stop. Departures from the leaf cost $O(B_k)$ active-pair interval endpoints. The remaining stop has both nonreal labels active in its leaf.

The assignment of Note 1030 places the stop on a maximal row with at least $t-1$ connectors, or on a formerly matched adjacent deleted singleton. Use its extended row in Note 1076. When localized, the support is active in the very same leaf, since both tests include the stop. The reading interval followed by the path from the chosen crossing to its observer gives zero detour, so Note 881 counts the triple in $Y_0$. Only a bounded number of rows can use each exceptional extended row. The number of observed nonreal triangles meeting a row has a summed exponential moment $O(N)$ by conditional binomial sampling and Note 1058. Truncating at $C_1\log(2+t)$ pays the exceptional rows, even though they depend on the observations. This proves (1).

In each dyadic rank interval the conditional expected multiplicity per stop is bounded by the harmonic sum in that interval. The assigned width is at least the rank minus a constant. Summing (1) proves (3), so the entire second table of Note 1073 can be removed. The registration cost in (4) remains.
