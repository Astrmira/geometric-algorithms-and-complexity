# 1168　任意固定维数的凸多胞体，允许多项式规模时直线穿越数可降到任意小正幂

2026-12-24 UTC · [首尾判别](1166_routing_a_convex_hull_query_through_two_separator_sections.md#main) · [外层次序](1167_a_single_order_of_removing_inequalities_changes_every_line_interval_only_logarithmically_often.md#main) · [抽样检验](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) · [早期问题记录](https://www-dev.ics.uci.edu/~eppstein/junkyard/bd-deg-tri.html) · [English proof](#english)

<a id="main"></a>

## 1　同时处理内外

**定理 1。** 固定 $d$ 和 $\eta>0$。给一只紧凸 $d$ 维多胞体 $P$，有 $n$ 张面。存在一份闭 $d$ 单形划分，允许增加点，共同边界不必共形，大小为 $n^{O_{d,\eta}(1)}$，对每条直线均有
$$
              \boxed{\#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
                                        \le C_{d,\eta} n^\eta.}  \tag{1}
$$
可以在任意给定的大单形里同步给出 $P$ 外部的划分，按同样的总数及穿越界计。这里计开内部。没有声称对数或近线性规模，也未要求各单形只用原顶点。

使用更强的归纳命题。设 $P$ 为固定至多 $m$ 只紧凸多胞体的共同凸包。每一只称为一个分量，维数可不同，在自己的仿射包内由至多 $N$ 道不等式给出。$m,d$ 为固定常数，$N\ge2$。可在任意紧大单形 $W$ 内判别 $P$，即分成内部两两不交的闭满维单形，各自开内部或全在 $P$ 内或全在其外。总数多项式，所有直线同时满足 $C_{d,m,\eta}N^\eta$ 的开穿越界，多项式次数也允许依赖这些固定参数。拿一只分量即得定理。

<a id="induction"></a>

## 2　两类归纳对象

给每个正维分量权 $3^{\dim A}$，单点权零，记总权为 $w$。对 $w$ 归纳，命题同时适用于所有固定的 $m$ 和所有正指数。小权命题可用于较多但仍为常数个分量。$w=0$ 时只取常数只点的凸包，直接判别。低于环境维数的凸包只须沿包含它的超平面切开，便可作外部判别。

在本权重，先证**内部**命题，对 $P\cap W$ 的满维部分作划分，用任意给定小指数 $\epsilon>0$。然后利用已证的同权内部命题和低权内外命题，证明本权重的内外判别。因此内部算法在递归到同权时只输出内部单形，不须在这一步解决外部。

选一只正维分量 $A$，其他全部分量的凸包为 $B$，可以为空。写 $J(A,B)=P$。不将 $B$ 改列为一只高维分量。在本次内部递归中只切 $A$，$B$ 保持不动。

<a id="subdivide"></a>

## 3　常数分支的分割

固定一个稍后选取的充分大整数 $t$。当前 $A$ 在仿射包中由 $n$ 道不等式给出。可用**常数** $C(d,t)$ 张超平面把它分为常数只开符号格的闭包 $A_\nu$，每只在同一仿射包内至多需
$$
                           n/t+C(d,t)                            \tag{2}
$$
道不等式。

确实从原支撑中取一份 $O_d(t\log(2+t))$ 的样本，击中每只被多于 $n/t$ 道原支撑穿过的开单形。存在性由 1157 第 2 节的双抽样，用本地维数及阈值 $n/t$，小 $n$ 可取全部。用样本半空间与一只固定包框单形截出外体，任意单形化。取所有这些单形的墙所在完整超平面作分界表。开符号格包含在某只外体单形中，至多有 $n/t$ 道原支撑穿过其开部。旧约束若只在分界上取等，对相应满维格已由分界保证。由此得到 (2)。

大于等于 $2t C(d,t)$ 时可将 (2) 放宽为 $2n/t$。否则当前 $A$ 有常数只顶点，直接换成这些单点分量再用低权命题。每条递归路径深度至多
$$
                         D\le 1+\log_{t/2} N.                    \tag{3}
$$

<a id="inside"></a>

## 4　内部划分只递归到首尾两个孩子

在当前结点，做 1166 式 (1) 的全部测试。它们都是低权的凸包问题。两道分界各给一个维数低于 $\dim A$ 的截面，合计权至多 $2\cdot3^{\dim A-1}<3^{\dim A}$。其余分量不变。每个截面在自身仿射包内用旧不等式限制即可。空截面删去，空集判别直接给出。

在 $W$ 中用低权命题，给每份测试一份内外单形划分，直线费用至多 $C N^{\epsilon/4}$。取常数份划分的共同细分，保留开交格。只要有一份为内，直接输出此交格。若全部为外，按 1166 第 2 节检查这只凸格是否碰到 $J(A,B)$。不碰的略去，需要继续的只有唯一一个格号 $\nu$。

对每个 $\nu$ 只在全部 $W$ 中递归做**一份** $J(A_\nu,B)$ 的内部划分，再把相应输出限于分给它的所有开交格。即使分给它的开交格很多，也不逐格重建子树。直到根调用结束以前，仅保留经过路径上各次限制的开凸块，不在中途三角化。每次内外判别的共同细分覆盖除有限低维墙以外的所有点。交格上的任务由 1166 式 (2) 给出，故所得开凸块内部不交，各自闭包之并为完整的 $P\cap W$，只考虑其满维时。若交为空或纯低维，内部调用返回空表。

对任一直线，在某个结点中用于共同细分的开区间数至多 $C N^{\epsilon/4}$，因为一维端点数相加。该线若真能在某个孩子的最终受限开块中产生到访，就必须在本结点凸包内有一个未定点使用这个孩子。由 1166 第 3 节，全部这样的孩子至多两个。对固定直线只看最终产生开部到访的路径，连同祖先，故结点总数至多 $2^{D+1}$。沿这些路径的全部共同细分的区间端点相加，最终开块数至多
$$
                      C\,2^{D+1}N^{\epsilon/4}.                 \tag{4}
$$
若直线在某次的墙上，所计开交格会减少。端点论证应用于实际相交的各个开区间，不用向后延长任何墙。

每只最终开凸块由至多 $C(d,t)(1+D)$ 道单形面限制。取闭包并用普通固定维单形划分，每块至多花 $(1+D)^{O_d(1)}$ 的常数倍，所有新增的开单形仍在该开块中。取 $t$ 使 $\log_{t/2}2<\epsilon/4$，再吸收对数次幂，(4) 给出内部的 $O(N^\epsilon)$ 直线界。

总规模并不按各层交格数相乘。递归树分支有固定上界，故结点数由 (3) 至多多项式。所有低权调用的支撑面合起来仍只有多项式张。每个最终开块至少含一次整个支撑排列的满维室，不同开块可以取不同室，故最终块数也是多项式。这个排列只用于计数，不用它作最终划分。

<a id="outside"></a>

## 5　外部按放松的次序逐层加入

在 $A$ 的仿射包中加一个严格包住它的常复杂度单形。在这个包框内按 1167 选择放松其原有约束的次序。每条直线上至多 $O_{d,m}(\log N)$ 次改变凸包交段。因为 $B$ 的顶点总数受分量顶点总数控制，至多为 $N^{O_d(1)}$ 的常数倍。

对一步新增侧 $D_+$ 和分界 $F_0$，由 1167 式 (2)，只需填
$$
                          J(D_+,B)\setminus J(F_0,B).
$$
先对 $J(D_+,B)$ 用**已经证明**的本权内部命题，再用低权命题判别 $J(F_0,B)$，保留外侧的开交格。若该步没有新增体积就略去。$D_+$ 至多有 $N+O_d(1)$ 道不等式，在本权重的允许范围，$F_0$ 维数严格更低。两份划分的交块只需常数只单形。初始内部用本权内部命题，放松全部约束后的凸包外面用低权命题，因为包框只要常数只单点分量。各层差、初始内部和最外部的开单形互不相交，并由有限闭包覆盖 $W$。

对每个步骤的两项分别用 $\epsilon=\eta/2$ 的界。一条线若进入这一步的开单形，就在该层有交段变化。因而总费用
$$
                      O(N^{\eta/2}(1+\log N))=O(N^\eta).
$$
层数和每层开块数均至多多项式，完成归纳。$\square$

<a id="limits"></a>

## 6　范围

这个结论不限制顶点与剖分的来源，给的是存在性。它把早期关于直线穿过凸多胞体剖分的提问中的增长率压到每个固定正幂以下，但未达到所问的对数次幂，也没有给出线性存储。对手册第 7 问，仍须同时处理维数 $2,\ldots,d-2$ 的截面，并支付各个排列室的填充规模。

<a id="english"></a>

## English proof

Induct on the sum of $3^{\dim A}$ over positive-dimensional components of a convex hull. Points cost zero. Prove the interior assertion first at each weight. Split one component by a constant list of separators so that each sign cell uses at most $2n/t$ constraints. This follows by sampling supporting planes and triangulating the outer approximation. At bounded size replace that component by its vertices.

Test all joins obtained by replacing the component with one or two separator sections. These have smaller weight. Inside each negative open intersection cell exactly one child is relevant if any. Reuse a single interior subdivision per child throughout the frame. On the entire line at most two children can contribute, by Note 1166. Keep path intersections untriangulated until the end. Their interval endpoints add over at most $2^{D+1}$ nodes on that line. With $t$ a sufficiently large constant this yields any prescribed positive exponent. All walls of all calls are a polynomial list, bounding the number of final full-dimensional intersections.

For the exterior release inequalities in the order of Note 1167. Each layer difference is a same-weight interior problem minus a smaller-weight join, so there is no circular exterior call. Every line sees only logarithmically many changes. The resulting interior and exterior partitions have polynomial size with constants depending on the prescribed exponent.
