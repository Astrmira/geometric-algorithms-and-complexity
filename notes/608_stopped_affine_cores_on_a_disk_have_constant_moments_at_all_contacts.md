# 608　盘上通道的局部接合，所有远处截停都可用常数矩定价

2026-12-18 · [English proof](#english) · [分块预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [起点与目标列](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#main) · [相反方向的弦](605_pricing_a_stopped_wall_at_the_earlier_affine_core.md#opposite)

<a id="main"></a>

## 1　第二批真面放入之前

取连通直边曲面 $G$，开内部同胚于开盘。给局部单层的平面投影 $\pi$，允许远处的投影重叠。给连续逐片仿射的上下高度 $l<u$，使
$$
     \Omega=\{(\pi x,z):x\in G^\circ,\ l(x)<z<u(x)\}
$$
在空间中无重叠，即带 $x$ 的参数化单射。故 $\Omega$ 为开集，同胚于 $G^\circ\times(0,1)$。给有限张真实三角形 $T_j$，要求 $\partial T_j\cap\Omega=\varnothing$。允许 $T_j$ 与 $\Omega$ 的交有许多分支。

给有限条开直弧 $I$，投影直且一一，弧在 $G^\circ$ 内只横截，不计边界相遇。每条弧上的整个开竖带 $D_I$ 是有界凸多边形的开部。不同弧在投影中的意外交点不一定在 $G$ 上相交。每条弧上给一个或多个**固定起点** $v\in D_I$，都不在 $T_j$ 上。用 $V$ 记起点表，每个起点带它的弧。以下用一般位置，包括竖带截线真正横截、无三线共点、固定端列无意外等高、起点列无意外入射。竖带端列可退化。只数 $D_I$ 内的真截段，不把开带外的偶然接触计入名单。

以概率 $\theta>0$ 独立把每张 $T_j$ 作为真障碍加入 $R$。在 $D_I$ 内取起点 $v$ 所在的开格 $D_v$。每条进入开带的截段在那里都是完整直弦，因为原边界不到 $\Omega$，故 $D_v$ 凸。取 $D_v$ 的左右端列与起点列的闭截面作凸包 $K_v$。对不同弧的两个起点 $v,w$，若在 $G^\circ$ 上的交点 $q$ 处，$D_v,D_w$ 各有非空开竖截面且为同一间隙，就说它们在 $q$ 会合。写 $A_v(q)$ 为 $K_v$ 在这里的闭截面。以
$$
       P_{v,w}=\operatorname{conv}\big(K_v\cup A_w(q)\big)
$$
表示从 $v$ 一侧把 $w$ 的原核接进来的局部多边形。可先按任意含起点和交点的横区间截短 $K_v$，费用只会降低。记 $w_S(P)$ 为在相应开带内接触 $P$ 的非 $R$ 三角形数。

**定理 1。** 可在抽样后给每个起点定一个价格 $b_v\ge1$，使
$$
       \boxed{\displaystyle
       \mathbb E e^{c b_v}\le C,\qquad
       \theta\,w_S(P_{v,w})\le C\max\{b_v,b_w\}.}                 \tag{1}
$$
后一式同时用于全部会合，两种朝向均可。常数不依赖原带边数、起点数、交点数或弧系的最大度。尤其按价格递增处理起点，每点保留至多两个向在先起点的会合，即使选择依赖全部样本和未选三角形，对任意固定 $a>0$ 也有
$$
       \mathbb E\sum_{\rm 保留}(1+\theta\,w_S(P_{v,w}))^a
                              =O_a(|V|).                         \tag{2}
$$

<a id="one"></a>

## 2　一个起点的核

先估计 $h_v=w_S(K_v)$。在原凸带 $D_I$ 内，各条测试截线可当整条直线使用。它们不在带内终止。起点列上包含起点的间隙向上、下各有几何尾。对起点两侧用 603 式 (1)，得到所有贯穿相反两界的未选弦的指数矩，跨过起点列的另由该列计。603 虽在固定框中陈述，第一次封口的证明只用两条连续真界。这里原凸带可以有任意多边，测试直弦的端点只在框上，不向开部另发竖线。

$D_v$ 的一端若收缩到一点，未选弦不能偶合该点。若有正长，横标必为 $D_I$ 自己的固定端标。所有未选段到达此端的部分，要么也遇到起点列，要么从途中真界进入，用 603 式 (2)。固定端列按内侧极限读。可先向内移动，所有排列及所需严格见证有限，再取极限。

最后同一侧进入又返回、避开三列的弦，按 604 第 3 节的弦比较避开凸包。因而
$$
                           \mathbb E e^{c\theta h_v}\le C.      \tag{3}
$$

<a id="parity"></a>

## 3　给盘上的每个起点一个读数

固定 $\Omega$ 内一个避开全部 $T_j$ 的参考点。沿任意一般折线路径到 $v$，按坐标登记与各 $T_j$ 的横穿数模二，得 $x_v$。与路径无关。确实，两条路拼出的闭路在 $\Omega$ 内可缩，取填充盘，充分细分后在空间中作分片线性逼近，保持边界，内部仍在 $\Omega$ 内。可扰动到横截。原三角形没有边进入 $\Omega$，故每张三角形在参数盘上的逆像由闭曲线和两端到边界的弧组成，边界遇到偶数次。也可逐个小三角形按模二消去公共边。

以原弧的相交关系作图，每个起点用整条所属弧，同弧各副本也相连。由 607 第 4 节，存在每条边以固定正概率同块的随机分块，各块在原图直径至多绝对常数 $\Delta$。使用盘内弧的相交，不取投影的多余交点。副本可用同一个连通子图。

每块选一个起点 $v_0$。对每个块内起点 $v$，其 $x_v\oplus x_{v_0}$ 可由至多 $\Delta+1$ 段直线的路读出。沿最短图路，在各相交竖列任取共同开高度，避开所有测试面。同弧也可直接相连。连续两站在同一原凸带，直段在 $\Omega$ 内。必要时对中间点作微扰，或在每段中间略折一次，链长仍为绝对常数。

这些读数的 VC 维有绝对上界。对任意 $t$ 张指定三角形，用有界个实坐标给出上述短折线。每一段是否横穿一张三角形可由有界个有界次多项式符号判定，例如用两端对支撑平面的侧别和三条边对所走直线的有向体积。总计 $O(t)$ 个符号。把所有出现次数以内的单项式当作坐标，得到固定维空间的 $O(t)$ 张超平面，全部符号型数至多 $(1+t)^{O(1)}$，含零号也一样。可先选独立的等号基，再在其交上计开室。逐位异或不增加型数，故不能打散任意大的 $t$。把全部行再异或同一个 $x_{v_0}$ 也不改变 VC 维。

<a id="both"></a>

## 4　用二元差异计两张核之间的竖段

若会合，取两个核在 $q$ 处各自一个高度，并在各自原带内从起点直连。可以选在 $D_v,D_w$ 内，避开全部真、假截段。确实，在开横区间内起点列的开高度与相应端列连出的高度仍在开格，且在核中给出正长区间。把这两点用竖段连接，整条路避开 $R$。因此
$$
                     (x_v\oplus x_w)|_R=0 .
$$
一张未选三角形若穿过两核截面之间，又没有碰到两核，它与这条路只交一次。因而由 $|x_v\oplus x_w|$ 支付。只要进入扩大的核却不遇原核，它的完整截线便必须遇到两列的凸包，见 605 式 (2) 的证明。故
$$
                w_S(P_{v,w})\le h_v+h_w+|x_v\oplus x_w|.         \tag{4}
$$
对边向量 $c_{vw}=x_v\oplus x_w$ 用 607，把各点价格再加 $1+\theta h_v$，用 (3) 即得 (1)、(2)。$\square$

盘条件在这里有两处用途，一是路径读数单值，二是弧的交图有 607 的分块。对一般曲面，若另证所有闭路的测试奇偶为零且有相同的分块，也可直接使用。这里未把所有实际间隙都当成盘，也没有在不同会合之间递归传播早墙改过的高度。

<a id="check"></a>

## 5　两张核都没碰到的交点确实出现

在单位方盒内以 $101z$ 为高度单位。四张在场面给上下界
$$
     u=\min(160x-4,156-159x),\qquad l=\max(160y-54,104-159y).
$$
凡在盒内的平面截面可用足够大的三角形给出。第一条带取 $y=1/2$，起点横标 $1/5$、高度 $27$。第二条带取 $x=1/2$，起点纵标 $79/100$、高度 $74$。前一格的两端在高度 $26$ 收缩，起点列顶为 $28$。后一格的两端在高度 $76$ 收缩，起点列底为 $72.4$。两格在中心列给同一开区间 $(26,76)$。高度 $50$ 的未选水平面漏过两核，但在其间横穿，且与四张真面有 605 第 3 节的符号关系。全部严格间隔允许小扰动。

[有理数与有限表核验](../experiments/verify_channel_cores_and_binary_prices.py)覆盖 6,144 份竖带样本、4,403 次起点恢复、15,150 份空包样本、31,872 项受限行预测和 1,152 次局部接合，含 4 次原核以外的横穿。没有用这些有限项推断盘以外的情形。

<a id="english"></a>

## English proof

Let the interior of a straight surface $G$ be an open disk with locally injective projection $\pi$ to the plane. Give it continuous piecewise affine heights $l<u$. Assume $(x,z)\mapsto(\pi x,z)$ is one-to-one on the open band $l(x)<z<u(x)$, with image $\Omega$. Thus $\Omega$ is open and contractible. Take finitely many triangles $T_j$ with $\partial T_j\cap\Omega=\varnothing$. Their traces in $\Omega$ need not be connected.

Fix straight arcs $I$ in $G^\circ$ with injective straight projections and only transverse intersections. Each entire vertical strip $D_I$ above its arc must be an open bounded convex polygon in a vertical plane. Put one or more fixed seeds $v$ in each strip, off the triangles, with $V$ the list of seeds including their carrier information. Assume generic sections, no triple line coincidences in the strips and no accidental incidences at fixed sections or seeds. Only contacts inside the original open strip are counted.

Select each triangle independently with probability $\theta>0$ for $R$. Take the open cell $D_v$ containing $v$ in its strip. Since the triangles have no boundary in $\Omega$, each trace entering the strip is a complete chord and $D_v$ is convex. Let $K_v$ be the hull of its closed left and right end sections and the closed section at the seed. Two seeds on distinct arcs meet at an arc crossing $q$ if both cells have the same nonempty open fiber there. Write $A_v(q)$ for the section of $K_v$ and $P_{v,w}=\operatorname{conv}(K_v\cup A_w(q))$. Count nonselected triangles meeting a set in the corresponding original open strip by $w_S$.

There exist prices $b_v\ge1$ satisfying
$$
       \mathbb E e^{c b_v}\le C,\qquad
       \theta\, w_S(P_{v,w})\le C\max(b_v,b_w)
$$
simultaneously for all meetings in both orientations. Constants are independent of the number of sides, seeds and meetings. Restricting the later core to a retained interval containing the seed and meeting can only lower this cost. In nondecreasing price order choose at most two meetings with earlier seeds per vertex, even after all observations. For any fixed $a>0$ the expected sum of $(1+\theta w_S(P_{v,w}))^a$ is $O_a(|V|)$.

First, $h_v=w_S(K_v)$ satisfies $\mathbb E e^{c\theta h_v}\le C$. The seed column has geometric tails in both directions. Use [603](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#english) on each side to handle chords traversing opposite true boundaries. The first-closure proof allows an arbitrary convex frame with continuous boundaries, using full lines clipped to its interior and no internal endpoint cuts. A collapsed end of $D_v$ has no accidental hit. A positive end must occur at a fixed end of the original strip. A trace arriving there either meets the seed column or enters through a true boundary along the way, so the fixed-target estimate of 603 applies by a one-sided limit. Only finitely many strict witnesses need to persist. A same-side chord missing all three columns avoids their hull by concavity or convexity as in 604.

Next, fix a reference point off the triangles in $\Omega$. For each seed $v$, record the parity vector $x_v$ of crossings along a generic polygonal path from the reference point. This is well defined. A loop bounds a continuous disk in $\Omega$. Subdivide finely and approximate the filling by a piecewise linear map relative to the boundary inside $\Omega$, in transverse position. Since no triangle boundary enters, the preimage of each triangle has an even number of boundary endpoints, also seen by cancelling the shared edges modulo two.

Use the intersection graph of the carrier arcs, with copies of the same arc joined. By [607, Section 4](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#string), it has random blocks of bounded original graph diameter $\Delta$ retaining each edge with constant probability. This uses actual intersections in the disk. Distinct copies can be the same connected subgraph. Choose $v_0$ in a block. Every $x_v\oplus x_{v_0}$ in it is realized by a path of boundedly many straight segments. Follow a shortest graph path, taking an interior height away from test triangles at each common fiber. Consecutive stations are in a common convex strip. For genericity one can bend each link once within the open volume.

These binary rows have bounded VC dimension. On any $t$ triangles, the bounded-link path has constantly many parameters. Each link crossing is determined by constantly many polynomial signs of bounded degree, for instance endpoint sides and oriented volumes against the three edges. Lift all monomials to their own coordinates in fixed dimension. The resulting $O(t)$ hyperplanes have only $(1+t)^{O(1)}$ sign patterns, including zero signs by first choosing a basis of equalities and counting chambers on their intersection. Taking parities cannot increase this number. Translating all rows by $x_{v_0}$ preserves VC dimension.

At a meeting, choose a height in each core on the common fiber, interior to the cell and off all triangles. These choices exist since the open seed column interpolated with the respective end section gives a positive interval at interior abscissae. Join the seeds to these points inside their cores and connect vertically. This path avoids $R$, so $(x_v\oplus x_w)|_R=0$. Each absent triangle meeting the interval between the two core sections but missing both cores crosses the path exactly once. A complete chord meeting the enlarged hull and missing its original core must meet the convex hull of the two sections, as in 605. Consequently
$$
                  w_S(P_{v,w})\le h_v+h_w+|x_v\oplus x_w|.
$$
Apply 607 with edge labels $x_v\oplus x_w$ and add $1+\theta h_v$ to the resulting prices. This proves both estimates.

The disk assumption supplies single-valued path parities and the required random blocks. These properties can be substituted directly when verified elsewhere. Arbitrary gaps and recursive changes of earlier wall heights have not been included.

For a strict example measure height by $101z$ in the unit cube. Take four planes giving $u=\min(160x-4,156-159x)$ and $l=\max(160y-54,104-159y)$. Use sufficiently large triangles to cover their sections in the cube. For the first strip take $y=1/2$, seed abscissa $1/5$ and height $27$. For the second take $x=1/2$, seed ordinate $79/100$ and height $74$. The first cell collapses at height $26$ on both ends and its seed column reaches $28$. The second collapses at height $76$ and its seed column starts at $72.4$. Both give the same interval $(26,76)$ at the center. An absent plane of height $50$ crosses between the cores but hits neither. The strict gaps allow perturbations. The [finite checks](../experiments/verify_channel_cores_and_binary_prices.py) include these signs.
