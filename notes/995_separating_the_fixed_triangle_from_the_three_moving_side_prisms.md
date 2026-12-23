# 995　固定三角形只查一次，变高只在三个角对上付费

2026-12-23 · [单面检验](994_recovering_each_facet_separately_even_when_its_projection_collapses.md#main) · [内部点](993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md#proof) · [附加一般位置](631_the_middle_cutting_can_avoid_all_marked_triangles.md#touch) · [English proof](#english)

<a id="main"></a>

## 1　把两个查表问题分开

三维用 994 的面 $F$、竖列凸包 $W_F$ 和参数三角形 $\Lambda$，写 $U_\lambda=\lambda\cdot u$，$Z_\lambda=\lambda\cdot z$。允许投影退化。用 631 §5 及平面投影的一般位置。$Y_F$ 是实际面上横穿的标签权。定义三种名单。

* $I_0(F)$ 是 994 的固定名单。这里没有变高多面体，**三端名字只需一份名单**。
* 对参数三角形的每个角对 $J$，用这一对端点的相对开线段代替 $\operatorname{relint}\Lambda$，取满足 994 式 (1) 的动名单 $I_J$。另外对三个单角同样取动名单。
* $I_v(F)$ 是在 $W_F$ 的三维开部含有某个原顶点的标签。若 $W_F$ 没有三维开部，该表空。

**定理 1。** 以 $w(I)=\sum_{i\in I}\mu_i$，有
$$
      Y_F\le C+w(I_0(F))+\sum_{1\le |J|\le2} w(I_J)+w(I_v(F)).
                                                                  \tag{1}
$$
每一张所用名单均避开大样本真面。$I_J$ 只用相应的一个或两个上端、投影和本组实际底高。角对的变高极点数至多 $C(1+b_J)$，其中 $b_J$ 只计在两上端直弦下方可见的投影原边孤立交点和原顶点。若两个底高的仿射自由度至多一而且限制能读回，改为绝对常数。

<a id="proof"></a>

## 2　为什么只需两种投影边界

固定实际命中，若不在固定名单，则 $z\ne u$。在
$$
                        B_i=\{\lambda\in\Lambda:X\lambda\in D_i\}
$$
有一处严格内参数、严格在 $D_i$ 内，满足 $g_i=Z_\lambda<U_\lambda$，附近两侧有 $g_i-Z_\lambda$ 异号。这里 $g_i=H_i\circ X$。整个 $B_i$ 上有 $g_i\le U_\lambda$。否则从严格小于的内点连向严格大于处，在两端之间得到上盖的横穿，已进固定名单。

因此可取 $B_i$ 的一个顶点 $\lambda$ 使
$$
                        Z_\lambda<g_i(\lambda)\le U_\lambda .        \tag{2}
$$
按最小支撑 $J$ 讨论。

* 单角。若投影在 $D_i^\circ$ 且右不等式严格，已进单角名单。投影落在原边时，过一个指定投影点的原边分属有界个标签。等于上端时由支撑面通过该空间点的有界重数处理。
* 两角。两投影不同，且线段同投影原边孤立相交。若恰遇原顶点，按该投影直线上原顶点的有界重数处理。若与原边开段相交，则有一侧沿参数边进入 $D_i^\circ$。右不等式严格时沿该侧微移，进角对名单。等号时该原边遇到两个上端的空间直线，按 631 §5 只漏常数个标签。
* 三角。三投影仿射独立，$X\lambda$ 是投影原顶点，由 992 的支撑秩证明可知。右等号时顶点在固定上盖平面上，按一般位置只有常数个。严格时三维点严格夹在两个仿射高度之间，投影在开三角形内，故进 $I_v$。

上述例外每面只付常数。若投影降维，三角情形根本不出现。单角和角对名单仍有严格异号点并靠近输入相对内部，故与 994 一样避开真面。$W_F^\circ$ 中的点也在包含体的内部。最后在一维参数边上使用 994 的紧约束证明，非端点的活动记录只由可见原边与原顶点给出，参数多面体本身维数至多二。$\square$

<a id="height"></a>

## 3　抬起的面在一点叠了几次

记 $H$ 为任意一个原顶点处 $W_F^\circ$ 的最大覆盖重数，可按全部可能样本取确定上界。若重数为随机量，则下式可用 $(\mathbb E H^2)^{1/2}$ 替代 $H$。有
$$
              \mathbb E\sum_F w(I_v(F))^3
                      \le C H r (1+\log r)^2 .                       \tag{3}
$$
确实总权不超过 $3H(r+|L|)$。对所有具有至多六个顶点的凸包开部，在原顶点上按标签计「至少有一个点被包含」的迹。满维时只有常数个面，993 的半空间计数给出同一多项式迹界，先在至多 $3|L|$ 个点上数，再按标签取并。故没有 $A$ 标签的这类开部，其最大权的任一固定阶矩至多 $C_s(1+\log r)^s$。总权乘最大权平方，Hölder 用 $2,4,4$ 三个指数即可。

若每轮的 $W_F^\circ$ 在每点有常数重，轮数为多对数，(3) 为 $o(r^2)$。例如面来自同一层上一个投影三角剖分，则该轮各 $W_F^\circ$ 物理内点不交，前提是图册中各层的真实开区间不重叠，且所取提升确实留在本层。不同层可同时计。对任意填充未假设此事自动成立。

<a id="price"></a>

## 4　可分别给三张表选恢复方式

对固定三端表只须 988 的找回概率和重数、期望表长，不用保住任何额外真面。对单角和角对表，用 990 的最大值估计，分别需额外至多一张、两张真面。角对是唯一需要计 $b_J$ 对数矩的地方。若三类小表按各自 $D_0/\delta$ 加权后的表长、角对的三次对数矩和 (3) 都为 $O(N)$，则由 (1)、993、994 足以支付本批三维单形的冲突矩。不同表可以用不同的抽薄试验，不要求同时成功。

这里的表长按实际取用的重数核对。同一条角对被许多面使用，即使完全同名，也不能在有重数的加和中自动只付一份。多档稀疏使用仍可按 990 插值。若重数或 (3) 不合适，仍可使用 994 的单面版本。

<a id="english"></a>

## English proof

In three dimensions price the fixed upper triangle, the moving tests for its singletons and pairs, and original vertices inside the lifted hull separately. All these lists miss the large real sample. For a transverse hit not on the fixed list, at a positive barycentric point in the input interior we have $g_i=Z_\lambda<U_\lambda$ with both lower signs nearby. On $B_i$ we must have $g_i\le U_\lambda$, since otherwise a segment gives a transverse fixed hit. Maximize $g_i-Z_\lambda$ at a vertex of $B_i$ to get (2).

A singleton is a strict moving test unless an original projected edge passes through the fixed projection or a support contains the upper endpoint. A pair meets a projected input edge in isolation. At a projected input vertex use the bounded count on a line. In the open edge case move into the projected input on the pair segment when the upper inequality is strict. Equality puts an original edge on a line transversal through the two upper ends. The general position conditions in Note 631 bound all these exceptions. Full support forces affine independence and a projected input vertex. Equality puts the vertex in a fixed plane, otherwise it lies in the three-dimensional interior of the lifted hull. This proves (1), including vertical facets. The proof of Note 994 on a parameter edge gives only visible edge or vertex events and a parameter polygon with a linear vertex bound. A rank-one restriction has at most two extremes.

Total vertex weight is at most $3H(r+|L|)$. Open hulls with at most six vertices have bounded facet count. Count their traces on all original vertices of the sampled labels, then take the union by label. The proof of Note 993 bounds every fixed moment of the largest empty weight by the corresponding power of $1+\log r$. Multiply the total weight by the square of that maximum and use Hölder to obtain (3), including random multiplicities. Thus the fixed triangle only requires one recovered list, and only pairs need a visible-event moment. Each family may be priced by its own recovery experiment with its actual multiplicities.
