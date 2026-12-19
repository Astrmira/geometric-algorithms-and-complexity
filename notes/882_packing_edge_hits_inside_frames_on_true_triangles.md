# 882　用两岸之间的横段围住真面上的原边交点

2026-12-19 · [English proof](#english) · [横段](879_localizing_filled_direct_walls_after_two_colour_sampling.md#segments) · [叶室的平面边界](540_a_tree_of_constant_degree_edge_partitions_with_short_leaf_descriptions.md#format) · [原来的四边形计数](535_charging_only_the_obstacles_enclosed_by_two_seams_and_two_walls.md#island)

<a id="main"></a>

## 1　交点可以落在已经删去的区域

按 879 条件于 $L,R$。在真面 $T_i$ 上取一只闭凸四边形 $Q$。一对相对边分别位于两条真交段 $T_i\cap T_j$、$T_i\cap T_\ell$ 上，称为两岸。$Q$ 的内部含有一点 $z$，是另一标号的一条 $L$ 原边和 $T_i$ 的实际交点。该标号可以只是纯标记。称下列直段为一道门。

* 它是 879 的一条横段，两端分别在两岸上，开段在 $Q$ 内部。
* 端点是相应定义对的带内横穿。开段可经过别的截痕，无须在当前屋面上连续配对。

给 $Q$ 两批各至少 $t$ 道门，内部两两不交，避开 $z$，使每一批各选一道时，所选两道门和两岸的对应子段围成的四边形均严格包含 $z$。同一真面上的 $Q$ 允许内部重数至多 $b$。每一批中同一道门只计一次。$b,t$ 为正整数。

**定理 1。** 在任意事后选取的这类表中，四边形数 $D_t$ 满足
$$
             \boxed{\displaystyle
              \mathbb E[D_t\mid L,R]
                      \le C_{\theta_0}\,b u^2\,\mathcal A(t)/t .}   \tag{1}
$$
不限制两岸间有多少三重交或人工切口，也不要求几何上的小四边形都还在原长列曲面内。要求 $z$ 真的落在指定平面片上，不能只用投影。

<a id="proof"></a>

## 2　先付缺门，再付断岸

**证明。** 取 879 的树。每个 $(i,e)$ 上开门总重数至多 $b$。有一批门全非好段的 $Q$ 至多
$$
                            (4b E_k+3bu^2)/t                         \tag{2}
$$
只。在每个余项内两批各取一道好段，所得边框记为 $J$。

在一条岸上从第一道好段的端点走向第二道。起点在某室 $C$，定义对的两张面均在该室活跃。如果闭岸段不全在 $C$，记途中首次离开处。它是这对面在本室的一条交线区间端。按 540 第 4 节，全部室、全部活跃对合计只有
$$
                 O\left((1+k)\sum_C s_C^2\right)=O(B_k)          \tag{3}
$$
个这样的端，其中 $B_k=(1+k)^2 2^{-k}u^2$。离开不可能恰在第二道好段上，因叶室闭包分离，端点本身在开室内。故离开处在所用岸的相对内部。固定定义对、所在真面及其一侧时，过同一点的这些框在该面上有共同的内邻域，重数至多 $b$。定义对有两张面，每张有两侧。故只损失 $O(b B_k)$ 只框。

剩下的 $J$ 全在同一只开室 $C$ 内。因为第一道门的两端在同室，沿两岸连续保持，第二道门也在该室。

<a id="inside"></a>

## 3　框在室内时只需检查交点

若 $z\in C$，则被击中的面和穿过它的原边标号都在本室活跃。每个有序对至多给三个点，每点至多被 $b$ 只框严格包围，合计 $O(b\sum_C s_C^2)$。

若 $z\notin C$，在 $T_i$ 的整张支撑平面 $H_i$ 内取含 $z$ 的 $H_i\setminus C$ 的连通分支。它避开 $J$，故全在框的有界内部。每一分支至多付 $b$ 次。这样的分支每个 $(C,i)$ 至多 $O((1+k)^2)$ 个。可以直接在三角形内部用 540 第 4 节的边界分段数，因为所计分支连同闭包都在三角形内部，且室边界的两侧局部为光滑边或角。每个被困分支必占用一段边界。合计仍为 $O(b B_k)$。

加上 (2) 取期望。取 $k=\lceil 2\log_2(2+t)\rceil$，有 $B_k=O(u^2/t)$ 且 $\mathcal A(c^k)=O(\mathcal A(t))$，得 (1)。$\square$

<a id="moment"></a>

## 4　可按档次重选见证

若一批记录各有整数 $t_x\ge1$，对每档 $2^j\le t_x<2^{j+1}$ 只须能在该档单独安排上述四边形和每批 $2^j$ 道门，重数 $b$ 固定。对 $0\le\delta<1$ 有
$$
         \mathbb E\left[\sum_x(1+t_x)^\delta\ \middle|\ L,R\right]
                           =O_{\delta,\theta_0}(b u^2).             \tag{4}
$$
因为 $\sum_j 2^{-j(1-\delta)}\mathcal A(2^j)$ 收敛。取 618 的分布，$\mathbb E u^2=O(r^2)$，故任意固定次的对数矩都由二次项支付。这里不必在不同档次间排除同一个交点的多次使用。

<a id="english"></a>

## English proof

Condition on $L,R$ as in 879. In a real triangle $T_i$ take a convex quadrilateral $Q$ with two opposite sides on the true intersections with $T_j,T_\ell$. Call these the banks. Require a hit $z$ in the interior by an actual original edge of another label of $L$, possibly edge-only. A gate is a transverse segment of 879 joining the banks, with interior inside $Q$ and counted crossings of the corresponding pairs at the ends. The gate may pass other traces. Take two sets of at least $t$ gates each, all interior-disjoint and avoiding $z$, so any one from each set and the intervening banks enclose $z$ strictly. Assume interior multiplicity at most $b$ for the quadrilaterals on each face.

**Theorem.** Any such selection after sampling has conditional expected size $O_{\theta_0}(bu^2\mathcal A(t)/t)$. The hit can lie in a deleted part of the surface. A projected hit alone does not meet the hypothesis.

In each trace $(i,e)$ gate interiors have multiplicity at most $b$. Thus at most $(4bE_k+3bu^2)/t$ quadrilaterals lack a good gate in one set, by 879 (2). Choose one good gate from each set elsewhere. On each bank start at the first gate and follow the bank towards the second. The two labels are active in the initial leaf. Any first exit uses an endpoint of an interval on the true line in a leaf with both labels active. There are $O((1+k)\sum_C s_C^2)=O(B_k)$ such endpoints by 540, with $B_k=(1+k)^2 2^{-k}u^2$. The exit is strictly internal to the bank segment, since the second gate endpoint lies in an open leaf and distinct leaf closures are disjoint. For a fixed incident face and side the quadrilaterals share an interior neighborhood on that side, so the cost is $O(b B_k)$. All surviving frames lie in one open leaf each.

When $z$ lies in this leaf, both labels of the hit are active. There are at most three hits per ordered pair, each used at most $b$ times. Otherwise the component containing $z$ in the complement of the leaf in the supporting plane of $T_i$ is trapped inside the frame. It costs at most $b$ uses. Such a component lies strictly inside the triangle and uses a boundary arc of its leaf section by the transverse local description in 540 §4. Their number per active face per leaf is $O((1+k)^2)$. These two cases together cost $O(bB_k)$.

Use 879 (1) and $k=\lceil2\log_2(2+t)\rceil$ to conclude. If records of size $2^j\le t_x<2^{j+1}$ have such witnesses with $2^j$ gates per set at each scale separately, the conditional expected sum of $(1+t_x)^\delta$ is $O_{\delta,\theta_0}(bu^2)$ for every $0\le\delta<1$, by summing $2^{-j(1-\delta)}\mathcal A(2^j)$. Under 618, $\mathbb E u^2=O(r^2)$. No joint multiplicity bound across scales is required.
