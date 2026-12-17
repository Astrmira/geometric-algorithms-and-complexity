# 324　一份两两不交的输入在所有切割尺度上同时达到紧阶

2026-12-17 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [位反转与近乎平的屋面](323_steep_floors_under_an_almost_flat_roof.md#keys) · [原来逐门槛的例子](228_sharp_first_term_for_two_projected_layers.md#result)

<a id="main"></a>

## 1　两个预算可以独立改变

考虑三维空间的两类有标号闭三角形。

- $u$ 张上片在同一个柱形屋面 $z=F(y)$ 上，其中 $F$ 是包含全部输入纵坐标的闭区间上的连续凹函数，不限制片数。
- $v$ 张下片各自位于某个平面 $x=c$ 中，且都满足 $z\le F(y)$。允许多个下片共面或相交。在适当坐标系中满足这些条件即可。

给非负整数 $A,B$。每个满维单形的开内部至多遇 $A$ 张上片和 $B$ 张下片。记全空间内点不交切割及允许内点重叠的覆盖的最少单元数为 $\tau$ 和 $\tau_{\rm cov}$。令
$$
        U=\frac{u}{A+1},\qquad V=\frac{v}{B+1},\qquad
        \Phi(U,V)=1+U+V\log(2+U).
$$

**定理 1。** 每份这样的输入都有 $\tau\le C\Phi(U,V)$。反过来，对每对 $u,v$ 可以显式给出**同一份**两两不交的输入，使**所有** $A,B$ 同时满足
$$
              \boxed{c\Phi(U,V)\le\tau_{\rm cov}\le\tau
                                     \le C\Phi(U,V).}              \tag{1}
$$
常数绝对。下界可用有理坐标，每个数位长 $O(\log^2(2+v)+\log(2+u))$。其中用来阻挡的下片可以全为同一三角形的平移。上片的作用甚至只用到各自的一条平行于 $x$ 轴的边。

**总冲突预算。** 只要求两类合计至多 $K$ 时，同样以 $A=B=K$ 计算紧阶。下界直接放宽，分割取 $A=B=\lfloor K/2\rfloor$。当 $u,v=\Theta(n)$，同一输入从 $K=0$ 到 $K=n$ 都有
$$
            \Theta\!\left(1+\frac{n}{K+1}
                                     \log\left(2+\frac{n}{K+1}\right)\right).
                                                                    \tag{2}
$$
对 $K=\lfloor n/r\rfloor$ 即 $\Theta(r\log(2+r))$，且 $m=0$。由剪切 $x'=x+\gamma z$，$\gamma$ 充分小且非零，下片在 $(x',y)$ 平面上的闭投影可取两两不交，上片仍在相同屋面上。这给 [228](228_sharp_first_term_for_two_projected_layers.md#result) 的下界换成一份对全部 $r$ 通用的例子，且无需先复制或取极限。此族的上界小于一般三维的二次预算。

<a id="upper"></a>

## 2　上界只用弦，两种方向的切分次数不同

在含全部三角形的大长方体内证明。纵坐标范围取 $F$ 的定义区间，垂直范围须含整个函数图像。必要时只取包含实际纵坐标的紧区间。框外无冲突，按 [151](151_handbook47_cuttings_and_exact_subdivisions.md#general) 处理。

**弦的性质。** 在一段 $y$ 区间 $[a,b]$ 上取 $F$ 的端点弦 $H$。若某张下片没有顶点的 $y$ 坐标严格在 $(a,b)$ 内，该片在此开区间内必低于或等于 $H$。因为裁到 $[a,b]$ 的多边形所有顶点都落在两端，而那里有 $z\le F=H$。同理，上片也不会进入 $z>H$。上片更不会进入 $z<H$，因为它在 $F$ 上。

**第一层。** 先按 $x$ 把框分成 $O(1+V/(1+U))$ 个条带，每带内部只有
$$
                  b_0\le \lceil1+U\rceil (B+1)
$$
张下片。按 $x=c$ 排序，每隔 $\lceil1+U\rceil(B+1)$ 项在当项处切一刀即可。整张在刀上的下片直接留在边界。所有上片在每带都可以使用同一份清单。

在每带中取 $y$ 分点，含外端点，使每个开隙内的上片顶点至多 $A$ 个、带内下片顶点至多 $B$ 个，均按出现计重。分别每隔 $A+1$ 和 $B+1$ 项取分点，再合并。每带有 $O(1+U+b_0/(B+1))$ 个开隙，所有带合计 $O(1+U+V)$。按这些分点插值得 $H$。在每个开隙中，$H$ 以上到框顶的部分是常数复杂度凸体，任意三角化。由弦的性质同时满足两个冲突预算。下面只处理 $H$ 以下的部分，其中没有上片进入开内部。

**递归。** 一带中现有 $b_*$ 张下片和一份分点表，每个开隙内至多 $B$ 个当带下片顶点。若 $b_*\le B$，按分点直接填到底。否则沿下片横坐标中位数切开，两子带各有至多 $b_*/2$ 张。给每个子带删掉尽可能多的旧分点，直到保留开隙内顶点数限制但不能再删单个内分点。若子带有 $b'$ 张下片，剩下
$$
                         O(1+b'/(B+1))                            \tag{3}
$$
个开隙。确实，每两个相邻开隙连同中间分点合起来至少有 $B+1$ 次顶点出现。每个顶点在这些合并测试中至多出现两次。

新插值 $H'$ 是在旧分点子集上取 $F$ 的弦，故 $H'\le H$。在每个旧开隙内，填满 $H'$ 和 $H$ 之间的部分只需常数只四面体。因为 $H'$ 上方只可能遇到新开隙内有顶点的下片，冲突不超标。再以 $H'$ 作上边界向下递归。递归每层每个尚须切开的带均有 $b_*\ge B+1$，所以 (3) 中的常数项和它的两个孩子都可按 $b_* /(B+1)$ 支付。除第一层已计的分点外，每层总计 $O(V)$，深度 $O(\log(2+U))$。整带每次只把旧表分给两个孩子。各部分开内部不交，低维遗漏由闭包覆盖，得上界。

<a id="input"></a>

## 3　同时固定所有输入坐标

先设 $v\ge4,\ u\ge1$。取 $s=2^k$ 为不超过 $v/2$ 的最大二次幂。因此 $2s\le v<4s$。使用 [323 §2–3](323_steep_floors_under_an_almost_flat_roof.md#keys) 的 $d_h,e_h,\rho,y_j,a_C,J_C,x_i=2i,t_i$，这次固定 $\delta=1/64$。给上片选 $u$ 个不同标记
$$
  j_l=1+\left\lfloor\frac{(l-1)s}{u}\right\rfloor,\quad
  \xi_l=y_{j_l}+\frac{l\,d_k}{8(u+1)},\qquad 1\le l\le u .
$$
取
$$
   F(y)=-\frac{\delta}{s}\sum_{j=1}^s |y-y_j|
         -\frac{\delta}{u}\sum_{l=1}^u |y-\xi_l|,\qquad
   g_j(y)=F(y_j)-\rho-|y-y_j| .                                   \tag{4}
$$
定义域取 $[-3,3]$。函数仍凹，Lipschitz 常数至多 $2\delta$。标记略在对应叶的右侧，仍在包含该叶的每个非根节点的 $J_C$ 内。深度 $h$ 的每个节点至少分到 $\lfloor u/2^h\rfloor$ 个标记，这是等距整数取整。

第 $l$ 张上片取边
$$
                 [0,2s+2]\times\{\xi_l\}\times\{F(\xi_l)\}.
$$
第三点取 $x=s+1$，$y$ 在 $\xi_l$ 和右邻折点的正中，$z=F(y)$。最末无右邻时用 $1$ 作右端。上片在各自不同的仿射带内，闭投影的纵坐标区间两两不交，支撑平面互异。

对每个 $i$，在 $x=x_i-1/2$ 和 $x=x_i+1/2$ 各放一张下片。横截面三顶点为
$$
 (y_{t_i},F(y_{t_i})-\rho),\qquad
 (y_{t_i}\pm 2,F(y_{t_i})-\rho-2).
$$
故其上缘为 $g_{t_i}$，全片严格低于 $F$。所有 $x$ 互异。不足 $v$ 的部分用已有下片的平移在不同 $x>2s+2$ 处补足。于是所有三角形两两不交，支撑平面也互异。坐标位数由 323 的公分母以及这里额外的 $8(u+1),u$ 两个因子给出。补足时取相邻整数即可。

对每个 323 的测试点，把高度改成 $F(a_C)-e_{h-1}$，其中 $h$ 是 $C$ 的深度。仍写作 $w(i,C)$。323 的线段阻挡引理逐字适用，只将 (5) 右边估算中的 $1+\delta$ 换成 $1+2\delta$，仍有 $2(1+2\delta)d_h+\rho<e_{h-1}/(8s)$。因而相同或嵌套节点的两个测试点的连线横穿一张**实际下片的相对内部**。

<a id="interval"></a>

## 4　单元允许越过屋面时，仍有常数条区间

固定 $A,B$，取
$$
 L=\max\{0,\lfloor\log_2\min(s,U)\rfloor\}.
$$
保留深度 $1$ 至 $L$ 的测试点，共 $sL$ 个。这里 $U>0$。对任意可行单形覆盖，裁到
$$
                 [0,2s+2]\times[0,1]\times[-1,1].
$$
只取满维闭块，它们仍覆盖全部测试点。每块 $Q$ 的面数至多十，顶点数至多十六。把所有测试点任意分配给包含它的块。

**引理 2。** 对每块 $Q$，所分到的测试点的不同节点中，两两不交的节点至多常数个，常数与 $A,B$ 无关。

**证明。** 投影 $Q$ 到 $(y,z)$ 平面。在投影的开纵坐标区间记上下界为 $P(y),N(y)$，分别为凹、凸分片仿射函数，总片数有常数界。考虑
$$
             Z=\{y:N(y)<F(y)<P(y)\}.                              \tag{5}
$$
$N<F$ 成一段。在 $P$ 的每个仿射段上，$F-P$ 凹，故严格负集至多两段。由此 $Z$ 只有常数个区间分支。凡 $\xi_l\in Z$，都有某个 $x$ 使 $(x,\xi_l,F(\xi_l))$ 在 $Q$ 的开内部。这里用了满维凸体开内部的线性投影正好是投影的开内部，可从任一内点向目标投影稍远处连线证明。这一点落在第 $l$ 张上片的指定边上。于是 $Z$ 合计至多含 $A$ 个标记。

每个获分的节点 $C$ 或在 $J_C$ 内有 $Q$ 的顶点纵坐标，或满足 $J_C\cap Z\ne\varnothing$。要看这一点，设 $J_C$ 中无顶点，令 $h$ 为 $C$ 的深度。由于 $Q$ 含有测试点，投影纵区间包含整个 $J_C$，且 $P$ 在其上仿射。取 $a_C\pm d_{h-1}/4$ 两列。仅 (4) 中以 $a_C$ 为中心的那一项，就使两列的 $F$ 平均值至多
$$
                         F(a_C)-2e_{h-1}.
$$
其余项也凹。两列的 $P$ 平均值至少 $F(a_C)-e_{h-1}$，故一列有点严格高于 $F$。测试点严格低于 $F$。将两点略移入 $Q$ 开内部，保持纵坐标在 $J_C$ 及两项严格比较。沿两点连线有屋面点在开内部，即 (5) 在此区间中非空。

两两不交节点给出两两不交的 $J_C$。每个保留节点的 $J_C$ 内至少有 $A+1$ 个标记，故 $Z$ 的同一个区间分支至多遇到两个这样的不交区间，否则中间一个会被全部包含。加上顶点所能负责的区间即得引理。$\square$

<a id="charge"></a>

## 5　嵌套和相同节点只向下片收费

令 $D_Q$ 为有下片进入 $Q$ 开内部的主带指标。于是 $|D_Q|\le B$。连线横截下片相对内部时，即使两个测试点只落在 $Q$ 边界上，略向同一内点移动后仍有横截。因此相应主带必在 $D_Q$ 中。

- 对 $j\in D_Q$，所有时刻为 $j$ 的测试点都来自通往 $t_j$ 的路径的兄弟节点，两两不交。由引理 2，全部这样的时刻合计只负责 $O(B)$ 点。
- 其余时刻所分到的不同节点不能严格嵌套。否则 [323 引理 2](323_steep_floors_under_an_almost_flat_roof.md#witnesses) 将较小节点的时刻放入 $D_Q$。故这些不同节点两两不交，只有常数个。
- 对最后这批中的固定节点 $C$，将出现时刻排序。每两个相邻时刻之间有一个 $j\in D_Q$ 且 $t_j\in C$。不同相邻间隔所用的 $j$ 不同，不交节点之间也不能共用这样的 $j$。所以全部额外重复至多 $B$ 次。

每块至多获分 $O(1+B)$ 点，覆盖数至少为 $\Omega(sL/(1+B))$。另有普遍的平面计数。每张未进入任何开单元的三角形，其支撑面必是某单元的边界平面，否则有限条直线不能覆盖整张三角形。原单形至多四面，支撑互异，故 $T$ 只单元满足
$$
                  u\le (A+4)T,\qquad v\le(B+4)T .
$$
这给 $\Omega(1+U+V)$，合起来已有 $\Omega(1+U+V\log(2+\min(s,U)))$。若 $U>s$，额外对数至多 $U/s$，乘 $V$ 后至多 $4U$。这就得到 (1)。

若 $u=0$ 或 $v<4$，平面计数已经足够。可取 $F(y)=-y^2$ 的分段线性插值，在 $[0,1]$ 用 $u+1$ 个等宽小段，上片分别放在不同小段内部。下片在不同的 $x$ 处放在一条低水平线下方。坐标位数同样满足要求。$\square$

[有理数核验](../experiments/verify_two_budget_roofs.py)在 39 份数据中检验了 1,288 个测试点、1,890 次同节点和 12,584 次嵌套横截。另检查 22,200 个开区间、7,724 个预算对以及小表的 1,816 份测试点分配。各检查分别覆盖 323 的逐片净空、这里的删点和阻挡以及 325 中的有限顶点比较。没有枚举所有凸覆盖或强网。

<a id="english"></a>

## English proof

**Theorem.** Consider $u$ labeled closed triangles on a common cylindrical roof $z=F(y)$, where $F$ is continuous and concave, and $v$ labeled closed triangles below or on the roof, each in a plane $x=c$. The two allowances $A,B$ bound the numbers of top and bottom triangles meeting each open simplex, respectively. With $U=u/(A+1)$ and $V=v/(B+1)$ there is a simplicial cutting of size $O(1+U+V\log(2+U))$. For every $u,v$ a single explicit pairwise disjoint input requires the matching order even for covers, simultaneously for all nonnegative integer $A,B$. Each rational coordinate has $O(\log^2(2+v)+\log(2+u))$ bits. The bottom triangles used for obstruction can be translates of one triangle. Only one edge of each top triangle is used in the lower bound.

For a combined allowance $K$ use $A=B=K$ for the lower bound and $A=B=\lfloor K/2\rfloor$ for the upper bound. This gives (2) when the two populations are comparable. Under the shear $x'=x+\gamma z$ for sufficiently small nonzero $\gamma$, the lower construction has disjoint closed bottom projections on the $(x',y)$ plane and the same roof. This gives a single input for every threshold in the lower bound of Note 228.

**Upper bound.** Work in a bounding box containing the input and the graph over the chosen coordinate ranges. Its exterior takes constant cost. On any interval $[a,b]$ let $H$ be the chord of $F$. A triangle with no vertex ordinate in $(a,b)$ lies below or on $H$ within this band. Indeed all vertices of its restriction to the band lie on the two end planes and satisfy the inequality there. No top triangle enters the open region below the chord.

Sort bottom triangles by $x$ and cut at every $\lceil1+U\rceil(B+1)$-st entry. Entries on cuts may be ignored. There are $O(1+V/(1+U))$ slabs, each with at most $\lceil1+U\rceil(B+1)$ interior bottom triangles. In each slab choose ordinates by marking every $(A+1)$-st top vertex in sorted order and every $(B+1)$-st vertex of the bottom triangles of the slab, counting multiplicities. Include the two outer endpoints. The number of gaps in a slab with $b_0$ bottom triangles is $O(1+U+b_0/(B+1))$, hence $O(1+U+V)$ in total. Interpolate $F$ at these knots to obtain $H$. Above $H$ each open gap now has both conflict bounds and takes constant cost. Below it there are no top conflicts.

If a slab has at most $B$ bottom triangles, fill the region below $H$ using the current gaps. Otherwise split it at the median bottom abscissa, leaving at most half the population in either open child. In each child remove old interior knots while keeping at most $B$ local bottom vertex occurrences in each open gap. Stop when no single removal is possible. Each pair of adjacent gaps including its common knot then contains at least $B+1$ occurrences. Each occurrence is charged at most twice. With $b'$ local plates this gives (3). The new interpolant $H'$ lies below or on $H$ by concavity. Fill between them at constant cost per old gap. By the chord observation this incurs at most $B$ bottom conflicts. Recurse below $H'$. Each nonterminal slab has at least $B+1$ plates, so all its children's new gap counts cost $O(1/(B+1))$ per plate of that parent. Old gaps are used in at most two children. Beyond the initial expense this costs $O(V)$ per depth for $O(\log(2+U))$ depths. The open parts are disjoint and closure supplies the boundaries.

**One fixed input.** Assume $v\ge4$ and $u\ge1$. Choose $s=2^k$ with $2s\le v<4s$. Use (3) of Note 323 with $\delta=1/64$. Keep the same tree coordinates, windows $J_C$, times $x_i=2i$ and bit reversal $t_i$. For $1\le l\le u$ set
$$
   j_l=1+\lfloor(l-1)s/u\rfloor,\qquad
   \xi_l=y_{j_l}+\frac{l d_k}{8(u+1)} .
$$
These increasing distinct marks are slightly to the right of their leaves and belong to all the corresponding nonroot windows. Each depth $h$ node has at least $\lfloor u/2^h\rfloor$ marks from its leaves. Use (4) on $[-3,3]$. This roof is concave and $2\delta$-Lipschitz.

The $l$-th top triangle contains the edge from $x=0$ to $x=2s+2$ with transverse coordinates $(\xi_l,F(\xi_l))$. Its third point on the roof has $x=s+1$ and ordinate halfway to the next breakpoint, using $1$ if there is none to its right. These closed triangles have disjoint ordinate intervals and distinct supports. At $x_i\pm1/2$ put the two bottom triangles with apex $(y_{t_i},F(y_{t_i})-\rho)$ and base endpoints $(y_{t_i}\pm2,F(y_{t_i})-\rho-2)$ in transverse coordinates. Their upper edges follow $g_{t_i}$ and lie strictly below the roof by its slope bound. Use translates at additional distinct integer abscissae outside the box to complete the population. All input triangles are disjoint with distinct supporting planes. The denominator calculation of Note 323 gains only factors $8(u+1)$ and $u$.

For the witnesses of Note 323 use height $F(a_C)-e_{h-1}$ at a node of depth $h$. Its segment obstruction continues to hold since $2(1+2\delta)d_h+\rho<e_{h-1}/(8s)$. Thus equal or nested nodes force a transverse crossing of the relative interior of an actual bottom triangle. For a strict inclusion the crossing is charged to the time of the smaller node. For equal nodes it is at an intermediate time whose key lies in the node.

**What a simplex can see.** For the given budgets keep witnesses at depths one through $L=\max(0,\lfloor\log_2\min(s,U)\rfloor)$. There are $sL$ of them. Clip any finite admissible cover to $[0,2s+2]\times[0,1]\times[-1,1]$. The full dimensional closed pieces still cover the witnesses and each has at most ten facets and sixteen vertices. Assign witnesses to pieces containing them.

Project a piece $Q$ to the $(y,z)$ plane. Denote its upper and lower functions by $P$ and $N$ over its open ordinate interval. There are constantly many affine pieces. The set $Z$ in (5) consists of constantly many intervals. Indeed $N<F$ is an interval and on each affine piece of $P$ the strict negative set of the concave function $F-P$ has at most two components. Each mark in $Z$ costs a top conflict, because the projection of the open interior equals the interior of the projection and the designated edge spans the entire box. Thus there are at most $A$ such marks.

For any assigned node $C$ of depth $h$, its window either contains a vertex ordinate of $Q$ or meets $Z$. In the absence of a vertex ordinate the full window belongs to the projection interval, and $P$ is affine there. At $a_C\pm d_{h-1}/4$ the mean of $F$ is at most $F(a_C)-2e_{h-1}$ by the single absolute value term centered at $a_C$ and concavity of all other terms. The mean of $P$ is at least $F(a_C)-e_{h-1}$. Some point in the window is strictly above the roof while the witness is strictly below. Move both slightly toward an interior point and join them inside the piece. This meets the roof inside the window.

For pairwise disjoint nodes the windows are disjoint. Each retained window contains at least $A+1$ marks. A component of $Z$ can meet at most two disjoint such windows since otherwise it contains the entire middle one. Together with the vertices this proves that the assigned nodes have bounded antichain size, independently of both allowances.

**Bottom charges.** Let $D_Q$ consist of the times at which a bottom triangle meets the open piece. There are at most $B$ such times. Even for two assigned points on the boundary, transverse intersection of their joining segment with the relative interior of a bottom triangle persists after shifting both slightly into the interior.

For each time in $D_Q$ the assigned nodes are siblings along a path, hence pairwise disjoint. These times contribute $O(B)$ witnesses. Among the remaining times no strict inclusion of assigned nodes is possible, as it would charge the time of the smaller node. There are therefore only constantly many distinct remaining nodes. At each such node, every consecutive pair of occurrences needs a different intermediate time in $D_Q$ with key in that node. These times cannot be shared across disjoint nodes. This bounds all extra occurrences by $B$. The total per piece is $O(1+B)$.

The cover thus has size $\Omega(sL/(1+B))$. Also, every triangle missing all open cells must lie in the supporting plane of a boundary facet, as finitely many lines cannot cover a triangle. Distinct supports give $u\le(A+4)T$ and $v\le(B+4)T$ for $T$ original simplices. This proves the bound with $\log(2+\min(s,U))$. When $U>s$, the omitted logarithmic difference is at most $U/s$ for natural logs and costs at most $4U$. For $u=0$ or $v<4$ just the plane count suffices. One may use linear interpolation of $-y^2$ on $u+1$ equal subintervals of $[0,1]$, distinct top supports and bottom triangles in distinct parallel planes at sufficiently low heights. $\square$
