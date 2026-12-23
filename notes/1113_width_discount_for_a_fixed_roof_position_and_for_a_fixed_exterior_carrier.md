# 1113　跨过固定位置的整批，与把给定墙用作外侧的整批

2026-12-23 UTC · [插入规则](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [必要次序](1072_a_full_batch_rim_price_registered_once_at_every_removed_divider.md#names) · [撤线计数](1078_the_exact_width_law_for_released_dividers_and_the_registration_cost.md#law) · [固定状态](1087_a_bernoulli_first_state_costs_only_the_sampling_rate_times_the_crossings.md#credit) · [English proof](#english)

<a id="main"></a>

## 1　只数一次真正施工

给定 1066 的原始图册，此后每道红接触有独立连续同分布的优先数，按从小到大插入。计两类操作，各有一只完整矩形 $K$。

* 红拆。用即将被插入线拆开的旧块，略去单行。
* 蓝并。用同一插入线一侧确有蓝并的**整个新块**，不按撤掉几道分界重复。左右分开计。

宽度 $w_K$ 分别为拆以前的旧宽和新块的实际宽 $D$，不使用分界的延长宽度。每只块至少两行。沿块中的任一行，两道外墙和所有内墙是连续的 $w_K+1$ 个不同红位置。确实块有一条正被配对的内部蓝线，故两外墙都是在该蓝接触中已经插入的内部横穿，而非原图外缘。完整矩形的红直线横贯全高。用 $\mathbb E_\pi$ 只对次序取均值。

**定理 1。** 每个整数 $w\ge1$，给定任意原单位 $v$，或给定一只单位的一条红侧 $e$ 及其入内方向，则
$$
\begin{aligned}
 \mathbb E_\pi\#\{K:w_K=w,\ v\subset K\}
                      &\le {4\over w+1},\\
 \mathbb E_\pi\#\{K:w_K=w,\ e\subset\partial K
                \text{ 且为指定一侧外墙}\}
                      &\le {4\over w(w+1)}.                    \tag{1}
\end{aligned}
$$
第二式只数在该单位处沿给定方向使用该侧的块。若只指定墙的主人而没有局部位置，这个结论不直接成立。

<a id="orders"></a>

## 2　固定一行和两道外墙以后

固定这 $w+1$ 个位置，不要求说明块沿另外方向伸多远。

对红拆，两个外位置必须为最先的两名，内部第三名即本次新缝。$w\ge2$ 时这个事件的概率为 $2/[w(w+1)]$。两种外侧先后都算在内。第三名插入前，给定行及位置只在一个旧块内，故只可能有一次这样的红拆。$w=1$ 不会有红拆。

对蓝并，两外位置也必须是最先的两名。后到者是新缝，先到者是该方向的第一道旧线。插入后该行按给出的两界确定一块，至多一次。即使同一时刻别的行还有许多撤线，给定的这一行也只落在一批之内。

给出 $v$ 时，选取连续 $w$ 个单位的起点至多 $w$ 种。给出一条外红小边和一侧时只有一种。对两类各计上述概率，得 (1)。这一步甚至没有用各不同起点的事件是否相交。$\square$

<a id="sum"></a>

## 3　移到实际空间

可以先给每只原单位任意非负质量 $a_v$，给每条定向红小边另给质量 $b_e$。均允许依赖全部几何抽样，不依赖红次序。对 $W\ge1$ 有
$$
 \begin{aligned}
 \mathbb E_\pi\sum_{W\le w_K<2W}\sum_{v\subset K}a_v
                  &\le C\sum_{v:\,m_v\ge W}a_v,\\
 \mathbb E_\pi\sum_{W\le w_K<2W}
                      \sum_{e\ {\rm 外侧}} b_e
                  &\le {C\over W}\sum_e b_e ,
 \end{aligned}                                                   \tag{2}
$$
$m_v$ 为所在极大行的宽度。实数 $W$ 时把下限上取整即可。第二式还可对 $w_K\ge W$ 全部一起求和。

例如，把一条非标记原边与另一标号标记原边的竖平面横交所得的**空间点**用作记录，要求点在 $K$ 的红侧两图之间。对给定的高度方向，1071 引理 2 保证点正上方遇到的第一张真面就是用到的上沿，开隙内没有另一张真面。与记录无关的其他墙和折线不经过它的投影。故可把它从该点向上读到固定的一条红小边，分入内方向，至多常数份。沿整个投影竖线累加所有层会丢掉这个性质。

<a id="english"></a>

## English proof

Count a red split by its old block of height at least two. Count a blue merge once by the whole new block on one side of the new separator. Use actual widths, without extension. On any row of a block of width $w$ there are $w+1$ distinct consecutive separators, both exterior positions being internal to an original blue contact.

In either operation the exterior positions must be the first two in priority, with probability $2/[w(w+1)]$. In a split the third position determines the insertion and the old block is unique on the given row. In a merge the later exterior position determines the insertion and the new block is unique on that row. There are at most $w$ possible runs through a given unit, but only one with a prescribed exterior unit side and inward direction. This proves (1) and its dyadic version. A transverse physical point on a red side below the true roof selects a bounded number of such unit sides by the actual vertical gap. No assertion is made for an entire carrier without a prescribed position.
