# 1024　一张探测面穿过任意多红格，按外角计分叉

2026-12-23 UTC · [连续中间面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [余域中的真实截痕](986_traces_and_probe_intersections_after_synchronous_interpolation.md#trace) · [单格名单](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [真面上的连线](534_removing_the_boundary_multiplier_from_the_two_partition_cutting_bound.md#red) · [English proof](#english)

<a id="main"></a>

## 1　保留真实屋面，把红切口画到样本外的片上

在 985 的上图册上工作。下图册翻转后独立使用，实际正体积不交。给一只初始红三角形 $T$，写
$$
              C_T=\{(x,z):x\in T^\circ,\ a(x)<z<U(x)\}.
$$
这是开凸体或空集，因为 $U$ 在 $T$ 上凹。闭层用弱不等式和闭 $T$ 定义，记为 $\widehat C_T$。上界的褶线仍保留，**不要求** $\widehat C_T$ 的顶点数有常数界。

取非真输入 $T_i$ 作探测面，先在相对于这个已建好的图册的一般位置下计数。写 $P_T$ 为 $\operatorname{relint}T_i\cap C_T$ 的闭包，空时略去。称落在红三角形侧墙上的边为红边，落在真上界的边为蓝边。底面和探测面原边上的边另计。定义
$$
 \begin{aligned}
 d_i&=\#\{T:T_i\text{ 遇 } \operatorname{conv}
             \bigcup_{v\in\operatorname{vert}T}[a(v),U(v)]_v
             \ \text{或}\ \partial_{\rm rel}T_i\cap\widehat C_T\ne\varnothing\},\\
 t_i&=\#\{\{j,k\}\subseteq R:T_i\cap T_j\cap T_k\ne\varnothing\}.
 \end{aligned}
$$
$[a(v),U(v)]_v$ 指 $v$ 上的闭竖列。输入在外框内部，框面不产生相交。若两端合计，$d_i$ 分端相加。

**定理 1。** 在 $T_i$ 上，保留全部 $P_T$ 后，可指定总边数 $O(d_i+t_i)$ 的例外多边形。其余多边形全是红蓝交替的四边形，按红边接回后恰为 $O(d_i+t_i)$ 条链。每条链满足以下性质。

* 两岸分别在两条固定的真实交段 $T_i\cap T_j,T_i\cap T_k$ 上。内部不再更换标签，$j\ne k$。
* 整条链的并为一只凸四边形。旧红边是从一岸到另一岸、开部互不相交的直弦。链的两端红边都接在例外多边形上。

尤其 $d_i=t_i=0$ 时，$T_i$ 不进入这个开层。在这里，$d_i$ 只要求角列凸包和真实原边名单，**没有**按每只 $P_T$ 预收一项。

<a id="turn"></a>

## 2　为什么长链以外只有这么多个角

在整张图册上看每只 $P_T$ 的外角，均在探测面自己的平面中测量。相邻红三角形的上下界沿公共边相同，故正长红边总有邻居，长度也相同。原曲面边界层厚为零，不给红边。若一段红边的端点在上界的一张仿射片内部，又没有底面或探测面原边接触，称为普通端点。它是两只多边形的红蓝角，蓝线在红边两侧直行。按这两只多边形计，这个点的两个内角之和为 $\pi$，两外角之和也为 $\pi$。

其余角按所在多边形计为特殊角，总数 $S_i=O(d_i+t_i)$。

1. 出现底边时 $T_i$ 遇 $a|_T$，整张底面就在三列凸包内。出现原边时按第二项条件计入 $d_i$。每只多边形底边至多一条，原边至多三条。受影响的角和对岸红边端点均只需常数次。
2. 两条红边相遇时，探测面经过一个旧角的闭列，按每个角出现的次数由 $d_i$ 支付。
3. 两条相邻蓝边不共线时，两真面与探测面在同一点相交，按 $t_i$ 支付。取探测面一般位置，避开固定图册的顶点，横截所有所遇的棱。屋面折线同红边重合时，横截它的点也按真三重交处理。每个所遇的实际三重交在固定图册上只涉及常数个扇区。沿真原边终止处为图册边界，已有零层厚，归入底面接触。相邻同向共线蓝边先合并。

上述一般位置允许固定图册本身的退化。例如在一整条红边上厚度为零，两侧多边形可能各以这里的一点为角。这些角归入底面接触。若没有底边而仅有底面接点，仍由三列凸包支付，因为线性底约束在一个凸多边形上的等号集为一张面。原边约束同理。红边只计在相邻开层间真正配对的正长段，沿厚度为零的边没有这种段。

记 $q$ 为非空多边形数，$A$ 为普通角的总出现次数，两只多边形的普通端点计两次。按外角求和，
$$
             2\pi q=\tfrac{\pi}{2}A+
                             \sum_{\text{特殊角}}\operatorname{ext}(v).
$$
因而
$$
       \sum_P(|\partial P|_{\rm 边}-4)
        =S_i-\tfrac2\pi\sum_{\text{特殊角}}\operatorname{ext}(v),
             \qquad\left|\sum_P(|\partial P|_{\rm 边}-4)\right|\le S_i . \tag{1}
$$
没有特殊角的多边形严格交替，必有至少四边。所有三角形的个数至多 $S_i$，故五边以上的总超额至多 $2S_i$，总边数至多 $10S_i$。将有特殊角、边数不等于四或计入 $d_i$ 的多边形一概列作例外，其总边数为 $O(S_i+d_i)$。

<a id="chain"></a>

## 3　为什么没有不收费的环

其余四边形各有两道红侧，沿一个固定蓝岸跨红侧时继续在同一条真实直线上向前走。有限条正长子段不能按此方式绕回，故不成环。每个链端必遇一条例外红边，链数有界。链的两岸在两条不同直线上，若两边共线，单只凸四边形就已退化。

沿一只链按次序拼合。相继两只凸四边形在共用红边的相反两侧，蓝岸均直行。已拼出的多边形若为凸四边形，其末端红边仍是支撑边，下一只只在对面。接回后只剩首末红边和两段蓝岸，四角都是原来的凸角，仍为凸四边形。归纳即得整链结论。$\square$

<a id="mass"></a>

## 4　用于 985 的加权界

对 $i\notin R$ 以 $\mu_i=p+{\bf1}_{i\in L}$ 计权，$N=r^2+mp^3$。有
$$
   \boxed{\displaystyle
    \mathbb E\sum_{i\notin R}\mu_i(d_i+t_i)=O(N).}                \tag{2}
$$
三列凸包由 997 支付。相对边界遇到 $\widehat C_T$ 时，若有原边进入对应的 $Q^\circ$ 或与投影边共线，同样由 997 支付。否则在投影角、原边端点、同真面交点等记录处，由 983 的分点和 984 的相合剖分支付。具体说，表外原边相对固定布局可取一般位置，遇闭格必进入开部。纯标记原边遇闭格只在投影边界。孤立接触若不在角上且原边沿支撑不共线，在正厚边上只能是原端点或真面接触，否则会横穿入开格。零厚边要求同两张无关真面相交。所需原端点或真接触必在同步分点中，所以包含该点的每只 $T$ 都在一根旧角列支付。最后 $\mu_i t_i$ 按真实三重交权积计。

即使纯标记位置参与了作图，也可**固定原布局**，仅对待测的 $T_i$ 取任意小的一般扰动。所有原开访问继续存在，不会制造与原先分离的闭列凸包、闭层原边或真实三重交的接触，由有限性和紧性即可。故 (2) 支付每个充分小一般扰动上的整链结论。取极限时可将各链的凸四边形和例外多边形按序列分别取极限，丢掉退化平面片。它们仍给出原平面上开访问的内部不交覆盖，按闭包处理接缝。这里关于逐边直行及标签的组合描述用在一般扰动上，未要求退化的零长边继续配对。

**尚未消去的量。** (2) 支付链的数目，不支付一条链内部有多少道红边。即使两条岸确定，若实际切割仍逐格重复使用同一探测面，也会重复收费。

<a id="english"></a>

## English proof

On the probe triangle intersect each open red column between the affine floor and the concave roof. Each nonempty section closes to a convex polygon. Pair the red sides on the continuous atlas. At an ordinary endpoint of a paired side the two blue edges continue on a straight line of actual contact with a real triangle. The two exterior angles sum to $\pi$. All other corner occurrences cost $O(d_i+t_i)$. Indeed floor contacts lie in the hull of the three corner fibres, probe rims are charged directly, and red-red corners lie on corner fibres. Each of these conditions accounts for boundedly many corners per triangle because the marked constraints are linear. Changes of blue support are actual triples. A fold coincident with a red side also costs an actual triple. Zero thickness and point-only floor contacts are included.

Summing exterior angles gives (1). Each triangle needs a special corner. Thus the total excess above four is at most twice the number of special corners. Remove polygons of size other than four, those with special corners and those counted in $d_i$. Their total degrees are $O(d_i+t_i)$. The others alternate. Following either blue bank through the paired red ends always advances along the same line, excluding cycles. Each maximal chain ends at exceptions. Gluing successively across supporting end sides gives one convex quadrilateral, since both banks continue straight and all four surviving corners stay convex.

For the actual atlas the three-fibre hull and open-cell or collinear rim events are paid by Note 997. An isolated closed-cell contact of a marked rim is a synchronized corner, an original endpoint or a meeting with a real face, hence paid at an old fibre. True triples are paid by their weight products. This proves (2). For probes that participated in the construction, perturb only the probe after fixing the atlas. Sufficiently small generic perturbations preserve every open visit and create none of the previously absent closed events. Taking limits of the compressed polygons gives an interior-disjoint covering of the original open visits, with degenerate pieces discarded. This controls the number of chains, not their uncompressed lengths.
