# 1120　整轮交对项只须检查同一实际交段在大量观察位置上的反复退出

2026-12-23 UTC · [整对截断](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#main) · [随机起步](1087_a_bernoulli_first_state_costs_only_the_sampling_rate_times_the_crossings.md#main) · [固定位置](1113_width_discount_for_a_fixed_roof_position_and_for_a_fixed_exterior_carrier.md#orders) · [凸父体](1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md#main) · [实际原端](1119_charging_an_actual_pair_endpoint_even_inside_overlapping_ancestral_caps.md#main) · [English proof](#english)

<a id="main"></a>

## 1　定义要留下的那张表

三维，按 1118 记号，$A=1+\alpha(\lceil r\rceil+2)$，$L_*=1+\log(2+A)$。给原红接触独立的 $[0,1]$ 上均匀优先数，取 $\lambda=1/A$。只计在 $\lambda$ 以后发生的操作。以前的体积按 1087 一次填完，费用 $O(N)$。后续实际交对总价记 $I_>(r)$，即 1118 的 $I_*$ 只取这些操作。对每个实际相交的非真对 $i,j$ 记 $d_{ij}$ 为 1075 的**整对**观察位置数，不在第三面处重新开始计。

在每次有计费的实际开交段上取一点。蓝并用整批根 $B$，红拆用含该点的孩子 $B$。从该点沿交段在 $Y_B=[V_B,U]$ 中向一端走，使交段高度减 $V_B$ 不降。遇到实际原端或上沿就停止。若在该连通分支的另一方向有实际原端或上沿，也可优先用它。其余都在一张红外侧退出。遇到一只操作的多处命中只用一处，全部平局可按预定规则取。设 $n_{ij,W}$ 是母操作实际宽度 $W\le w<2W$ 时，**选择红侧退出的次数**。特别地，计的是在实际扫过的开部相交、在较大 $Y_B$ 上找出口，不是见到一条红观察线就计一次。

固定 $0<\nu<1$，$W$ 遍历二进宽度。定义
$$
 \begin{split}
   R_{ij}&=\sum_{\substack{W\le A^2\\
                   d_{ij}> (2W)^4}}
                       n_{ij,W},\\
   \mathcal E_\nu(r)&=\mathbb E\sum_{\{i,j\}\subseteq[n]\setminus R}
        \mu_i\mu_j\,\left(R_{ij}-(1+d_{ij})^\nu\right)_+ .
 \end{split}                                                       \tag{1}
$$
四次幂可换为任意固定正幂。可按需要同时调整 $A^2$ 及起步率，以下只写一种选择。

**定理 1。** 有
$$
      \boxed{\displaystyle
        \mathcal E_\nu(r)\ \le\ \mathbb E I_>(r)
        \ \le\ \mathcal E_\nu(r)+
                   C_\nu\left[N+mp^3 L_*\right].}              \tag{2}
$$
这是一条带加性项的双向比较，既不预设 $\mathcal E_\nu$ 小，也没有把整对在同一位置的多次使用合并成一次。

<a id="triple"></a>

## 2　真面出口和实际原端

所选点在对应 $Y_B$ 里严格高于 $V_B$ 且严格低于 $U$。沿直线高度差凸，至少一向不降；蓝端没有厚度，所以总能用所列出口。物理原端的合计由 1119 付 $O(N)$。

遇到上沿，得到实际三重交，两个非真标签和一张真面。其期望权积总计 $O(mp^3)$，因为定义它的三个标号不同，给出真面的一位出现概率至多 $3p$，两张非真面各自无条件期望权至多 $4p$。只用入射该空间点的原单位。单面内点对应一个本端空隙；真三重条件下没有第四个支撑穿过该点。墙主若是两个非真标号之一，其竖平面在本张实际片上只给原边，不会通过这个内点。故原单位数有绝对上界。

给定位置所在单位，对 $w+1$ 个位置的相对次序和排序后的数值可独立抽取。1113 的红拆在第三名时发生，蓝并在第二名时发生。若发生在 $\lambda$ 后，必须有至多两份优先数不大于 $\lambda$。所以 (1) 档内的每个位置的期望使用次数至多
$$
    C\sup_{W\le w<2W}\Pr\{\operatorname{Bin}(w+1,\lambda)\le2\}
               \le C'(1+\lambda W)^2 e^{-c\lambda W}.           \tag{3}
$$
这里对红拆按母块读取，最多两个孩子，常数不变。二进求和为 $O(L_*)$，故这一项至多 $O(mp^3 L_*)$。不要求在实际原交段上有多少次真面停止。

<a id="side"></a>

## 3　每个红出口都在固定的观察表内

一个实际红侧退出点落在指定标记原边的竖平面上，且在与这条边有开接触的初始通道闭包内。见 1059 和 1084。若该边主人是所计对的一位，其交点必在主人的实际原边上，由 1066 的闭层回避排除。故这是 1075 的一处横穿。按同一标记边、同一对，只能有一个横穿点。由 1071 引理 2，它正上方的真面及原单位侧别有界重数，与给定操作的延长宽度无关。

给定几何，用 1113 的外侧估计及 1114 的新缝估计。对每个 $W$ 有
$$
                 \mathbb E_\pi n_{ij,W}\le C d_{ij}/W .        \tag{4}
$$
真实交线不能与红侧重合，固定交对从一个位置可达几种局部扇区只改变常数。对与定义线无关的其他原墙投影或真上沿接缝取一般位置。若所读上沿真面属于所计对，则先前已经用真面停止，但这只会降低 (4) 左端。

给 $d_{ij}\le(2W)^4$ 的对用 1075 式 (1) 截断，期望至多
$$
              C r^2 \mathcal A(2+(2W)^4)/W
$$
每档，合计 $O(r^2)$。给 $W>A^2$ 的全部对用 1074 的深树取法或 1075 式 (3) 使活跃对不再出现，得到
$$
               \mathbb E\sum_{i<j,\ i,j\notin R}
                               \mu_i\mu_j d_{ij}=O(r^2 A).
$$
具体地，在独立观察以后，条件于扩大表 $H$，取 $2^k>1+|H|^2$，原 884 的截断直接用 $\mathcal A(|H|)$。二项尾和固定幂比较同 1074。由 (4) 在这些宽度上合计 $O(r^2)$。

余下红出口均在 (1) 中。每对先扣的 $(1+d_{ij})^\nu$ 按 1075 式 (2) 合计期望 $O_\nu(r^2)$，得到 (2) 右侧。其左侧由定义。$\square$

<a id="scope"></a>

## 4　这个问题比计数所有穿墙点少了哪些项

若能对实际选择证明 $\mathbb E_\pi R_{ij}=O((1+d_{ij})^\nu)$，按 1075 直接对整个 $R_{ij}$ 求期望就够了。也可只给加权总和。每对至多一次的权乘幂不能分别用给许多小段；反复出现必须来自实际有交对进入的操作。仅有每档 (4) 还达不到这个目标。第 1118 篇的单次项也不能由 (2) 单独消去。

<a id="english"></a>

## English proof

Start after priority $1/A$ and pay for the previous volume in one step. For each genuine pair incidence in an operation, follow its actual segment within the whole merge root or within the relevant red child. Height minus the lower concave graph can be kept nondecreasing in one direction. Physical ends cost $O(N)$ by Note 1119. A true roof exit gives an actual triple. The required priority order is independent of the order statistics, so counting only second or third arrivals after $1/A$ gives a summable exponential tail above scale $A$. The triple term is $O(mp^3 L_*)$.

Each remaining red exit is one of the locations of Note 1075. For a fixed location the exterior side or newly inserted side rule costs $O(1/W)$ in expectation at scale $W$. Truncate the whole-pair count at $(2W)^4$ and sum. Above $A^2$ use the full quadratic times inverse Ackermann estimate. Subtract a fractional power once per whole pair using Note 1075. The remaining excess is exactly the one in (1), giving the two inequalities in (2).
