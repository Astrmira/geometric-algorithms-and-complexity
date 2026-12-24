# 1138　从截面内的任意指定点倒查红侧出口，只需一次竖降和一次直行

2026-12-24 UTC · [零绕行](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [截段上的固定位置](1128_localizing_every_short_walk_on_observed_slice_segments_by_independent_initial_colours.md#seeds) · [观察后的实际退出](1130_both_observed_input_faces_reach_the_real_roof_in_the_same_active_leaf.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不沿折线倒走

用 1075 的扩大表 $H$，条件于 $H$，记 $h=|H|$。初始样本 $A_{\rm in}$ 各标号独立，概率 $\theta\ge1/4$。在每张 $P_e$ 上略去观察原边 $e$ 的主人，仍用实际截段。指定端向后，竖直坐标记为 $z$。每点带着观察边身份。

给一个点 $y$，允许如下逆行。

1. 从 $y$ 竖直向下到一张 $H$ 截段上的点 $z_0$，竖直开段避开初始截段。
2. 沿这张截段向任一侧走到一个普通横穿 $x$，开段避开初始样本的其他截段。

两段都允许零长，首末点不要求避开，$x$ 不必预先选定。只把几何上不同的 $x$ 算一次也可按不同的中途选择计。不同 $y$ 到同一 $x$ 要分开计。

**引理 1。** 把初始样本写为三份独立样本 $A_0,A_1,A_2$ 的并，每份概率 $\rho=1-(1-\theta)^{1/3}\ge1/12$。若候选点的多重表 $Y$ 只依赖 $H,A_0$，则
$$
 \boxed{\displaystyle
    \mathbb E\left[\sum_{y\in Y}
         \#\{\text{从 } y \text{ 逆行到普通横穿的读法}\}
                         \ \middle|\ H,A_0\right]\le C |Y| .}       \tag{1}
$$

**证明。** 给定 $y$，先只用 $A_1$ 查竖降。每张截段在这条竖线上至多一次。相同高度至多两张，允许从 $y$ 所在高度起步。第 $j$ 个严格较低的不同高度要前 $j-1$ 个高度的标号全未出现，期望可选数至多 $2+2/\rho$。给定这些选择再只用 $A_2$ 查直行，在每个方向，所遇普通横穿的另一个标号不重复。允许 $z_0$ 本身为交点，期望至多 $1+2/\rho$ 种。两次均已扩大了原许可，逐项相加即可。$\square$

<a id="sector"></a>

## 2　一个点为什么一定能倒查到出口

在 $P_e$ 内取下沿为仿射弦 $b$、上沿为凹折线 $U$ 的凸区 $D$。两沿在两端相合，内部有正厚度。允许看完资料以后选取。上沿支撑都是真面，整个 $D$ 在上沿以下的部分避开初始截段。取内点 $x$，由两张非真截段普通横穿而成。各取离开 $x$ 使 $z-b$ 严格增加的方向，假定相应两段一直走到上沿，中间仍是实际截段。令
$$
      P(x)=D\cap(x+\operatorname{pos}\{v_i,v_j\}),
$$
其中 $v_i,v_j$ 为这两个方向，$\operatorname{pos}$ 取非负线性组合。

**引理 2。** $P(x)$ 是凸多边形，$x$ 为唯一使 $z-b$ 取最小值的点。边界由两条所取直段和真上沿的一段连续折线构成。对 $P(x)$ 内的每个闭点 $y$，均有引理 1 所列的逆行到 $x$。

**证明。** 在除了顶点外的整个锥内，$z-b$ 严格高于在 $x$ 的正值。故底弦和两端都不到，余下边界只能由上沿给出。在每条非空竖截线上，区间下端必在一条所取直段上。确实若下端不在锥边界，它在锥内部，往下仍可在 $D$ 中走一小段，矛盾。下端也可以就是 $x$。从 $y$ 降到该下端，再沿该段到 $x$，所用两开段都在真上沿以下。$\square$

这里两条射线可以指向同一水平侧，完全不需要上沿点介于两端的**高度**之间。

<a id="sum"></a>

## 3　可对全部内部事件同时使用

给定 879 的树深 $k$，取 1128 的实际端和每头第一个零点以及 884 的表内非近点。前两类固定位置共 $O(h^2)$，末类用 $A_0$ 的零绕行表。若在原始初始样本下零绕行，删至 $A_0$ 时仍可达。由 1128 式 (2)，(1) 及引理 2，能在某只 $P(x)$ 内看到上述任一事件的不同 $x$ 总数的条件期望至多
$$
           C h^2\mathcal A(\min\{h,c^k\}) .                       \tag{2}
$$
其中非近点只检验零绕行可达的点。同一 $x$ 可有任意多套凸区，估计无须列出它们。若把末类改为**全部**零绕行横穿，取 1120 第 3 节的深树，(1) 仍按每份 $(y,x)$ 计费，右端改成 $C h^2\mathcal A(h)$。这也控制许多不同 $x$ 共用同一长段上沿时的总关联数。

<a id="english"></a>

## English proof

Condition on the observed list. Use a first independent part of the initial sample to choose test points. From each point descend in its observation plane until the first obstruction from the second part, listing all observed traces reached, including ties. Each label occurs at most once on the vertical. On every listed trace search in both directions until the first obstruction from the third part. Here the other labels are again distinct. Successive geometric sums prove (1).

Intersect the cap with the sector spanned by the two rays of strictly increasing height relative to the bottom chord. The entire sector above the apex stays strictly above the chord. The lower end of every nonempty vertical section lies on a ray. Descending there and returning along the ray to the apex is admissible, even when both rays point to the same horizontal side. Apply (1) to the fixed endpoint and first-zero tests and to the nonnear crossings accessible after thinning. This gives (2) independently of the number of roof changes.
