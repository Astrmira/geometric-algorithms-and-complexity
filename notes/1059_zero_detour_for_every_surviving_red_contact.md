# 1059　全部红接触均为零绕行，真实交段路径图不再留有横侧例外

2026-12-23 UTC · [新曲面](1058_both_end_states_and_all_middle_bodies_without_transverse_walls.md#main) · [切片绕行](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md) · [真实障碍](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#flat) · [截断删圈](887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md) · [行图](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md) · [English proof](#english)

<a id="main"></a>

## 1　零绕行的横穿

在 1057 的一端曲面上用 888 的约定。每道成对红接触逐行给出一条直连线，去掉两岸重复，外露小边不取。两端都是普通真换面。把真三角形之间的实际交段在第三张真面的交点处断开，所得间隔为图点，称为真间隔。每只真间隔在两张定义面上各有一岸，取实际较低侧，下端反向。连线按 885 的真实障碍分组。同组的两条线连接同两岸，中间在真面上围出的四边形没有其他真交段或 $L$ 原边接点。

**引理 1。** 每一条连线的两端都满足 884 的 $b=0$ 可达。没有横侧连线需要另行处理。

**证明。** 一个端点 $x$ 由两张真面在 $P_e$ 中的实际截段相对内部横穿给出。闭层避开实际原边，所以这两张面均不是 $e$ 的主人。紧邻 $x$ 的旧红墙片来自 1047 的直接部分或延长部分。在合并带格的外侧，外露的旧内墙也一样。可能有多片时取任一闭包包含 $x$ 的原始片。它属于初始 $A$ 通道 $D$ 的闭包，且 $D^\circ$ 含 $e$ 的一段开子段。

在这段中取一点 $y$，避开其他截段并避开两条定义直线。除起点外，$[x,y]$ 在 $D^\circ$ 内，避开全部 $A$ 截痕，也不再碰两条定义直线。对 $x$ 的局部开扇区从此线段取即可。只要求存在这样一条路径，并未让它绕过后来加入的每一张真面。即使 $x$ 的投影在实际原边投影之外，论证仍成立。$\square$

<a id="paths"></a>

## 2　每一条非平凡蓝接触都可分类

令 $z_g$ 为组 $g$ 的连线数，$\mathcal A(s)=1+\alpha(\lceil s\rceil+2)$，$\alpha$ 为 879 的逆 Ackermann 函数。每岸选一个最大组，只有两岸都选到的组保留。再在每个剩余圈删一只最小组。并记两步删去的组为 $F$。有
$$
   \boxed{\displaystyle
      \mathbb E\sum_{g\in F}\min(z_g,t)
                   \le C\big(N+r^2\mathcal A(2+t)\big)
                              \qquad(t\ge1).}                    \tag{1}
$$
留图为路径之并。这里 $N=r^2+mp^3$。选择不依赖 $t$。

**证明。** 给定 $L,R$，标签的初始身份条件独立，$R$ 内的初始概率为
$$
       \theta=\frac p{\,p+(1-p)p+(1-p)^2p/2\,}\ge 2/5.
$$
没有给定时钟顺序或原始墙。884 的候选界可以对看完全部资料后的选择使用，因其先同时控制几何候选。在真面上每个连线开部无真交段也无实际标记边命中，否则在某岸进入开格或触犯闭层回避。连线开部不交，同岸接点互异。两端在不同的真间隔，因为一条真交线与一只 $P_e$ 至多有一次普通横穿。沿一道完整红接触直通，在每个内部横穿处，连线沿同一条投影直线转到另一面。未配对端至多每道接触两个。完整红接触数为周长的一次量，每一段都从至少一个列端开始。因此 887 的 $M_0$ 的期望为 $O(N)$。

由引理 1 可对**全部**连线使用 886–887，取 $b=0$。再用 $\mathbb E|L|^2=O(r^2)$ 和 $\mathbb E m_R=O(mp^3)$ 即得 (1)。$\square$

把蓝接触 $a$ 的内部红横穿数记为 $w_a$，只谈 $w_a>0$ 的接触。每条极大行的内部连线均在同一组，因为中间的闭条片在同一行内，开部没有 885 中的障碍。凡邻接删组的接触，任指一只这样的组 $g_a$，构成集合 $\mathcal D$。其余接触构成 $\mathcal P$。逐样本有
$$
                  \sum_{a\in\mathcal D:g_a=g}w_a\le2z_g .        \tag{2}
$$
每次横穿在所选组中消耗一个连线端，不能重复。$\mathcal P$ 的行图映到留图各条路径的线图，两道不同蓝边给出相反方向。这是 888 第 2 节的完整分类，现已无未分类的横穿。

例如每只删组所指的接触至多 $k$ 段时，任意固定 $0<\delta<1$ 都有
$$
             \mathbb E\sum_{a\in\mathcal D} w_a^\delta
                           = O_\delta(k^{1-\delta}N) .
$$
由 (1) 在 $t=2^j$ 处求和得 $\mathbb E\sum_{g\in F}z_g^\delta=O_\delta(N)$，再用 (2) 和凹性。一般情形仍须控制组内的分段。路径上的不同极大行也可能对应同一组，图映射不保证行图自身无圈。

本篇只用 884–888 的几何和抽样结论。1058 给出了中间体和两端高度图的预算。旧构造涉及额外随机余量的内部步骤若要移到这里，仍须检查相应假设。

<a id="english"></a>

## English proof

Every matched red unit of the surface of Note 1057 yields a connector. At an ordinary switch $x$ its supporting wall belongs to the closure of an initial channel $D$ meeting the generating edge in an open interval. Join $x$ to a generic point in that interval. Except for the start this straight segment lies in the open channel and avoids both defining lines. Closed avoidance excludes the owner's own triangle as a defining face. This is zero detour in Note 884 even for lateral extensions.

Conditional on the marked and real sets, the initial indicators on the real set are independent with probability at least $2/5$. The visible candidates are estimated simultaneously before inspecting the firing order. The connector interiors are disjoint on each true triangle, avoid all actual obstacles, and continue straight in projection at matched switches. Unmatched ends cost at most twice the number of full red contacts. Apply Notes 886–887 to all connectors with $b=0$ and average to get (1).

Each maximal row uses only one group, since the intervening quadrilateral is free of actual obstacles. Every positive-width blue contact therefore either has a deleted incident group or maps to a step on a retained path. Charging an endpoint only once gives (2). Dyadic summation and concavity give the stated fractional moment with a fragment bound. There are no transverse exceptions. An arbitrary number of fragments and repeated preimages of a path edge remain possible. This is a structural statement and does not import the reserve-dependent interior sweep of the old construction.
