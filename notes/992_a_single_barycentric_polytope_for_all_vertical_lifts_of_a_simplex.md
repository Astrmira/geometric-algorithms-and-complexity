# 992　一次凸包处理所有单形提升，不引入投影交叠线

2026-12-23 · [逐面偶的版本](989_pricing_all_four_spatial_heights_by_four_upper_endpoints.md#overlay) · [侧面秩](991_eliminating_whole_sides_with_dependent_bottom_heights.md#main) · [名单的价格](990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md#lift) · [English proof](#english)

<a id="main"></a>

## 1　给出上端，不要求知道哪几面朝上

在固定维数 $d\ge2$ 取 $s\ge d$ 个位置 $x_j\in\mathbb R^{d-1}$，允许重复，凸包 $D$ 满维。给上端高度 $u_j$，用 $\ell\le z_j\le u_j$ 表示可动下端，其中 $\ell$ 是固定下限。记
$$
 X\lambda=\sum_j\lambda_j x_j,\quad
 \Lambda=\{\lambda\ge0:\sum_j\lambda_j=1\},\qquad
 P(z)=\operatorname{conv}\{(x_j,z_j),(x_j,u_j):1\le j\le s\}.
$$
给非竖直闭 $(d-1)$ 维单形 $T_i$，定义域 $D_i$，仿射高度 $H_i$。对样本 $R$，要求 $P(z)^\circ$ 避开每一 $T_i,\ i\in R$。允许像 991 一样在高度盒内另限制 $z=z^0+M t$，$M$ 列独立，维数 $k$，另有有界个固定半空间。

**定理 1。** 可行参数集 $K_R$ 是有界凸多面体，可能为空。每个极点只须保住至多 $k$ 张真面，在任何中间子样本上仍为极点。每个可行体及其开冲突名单由同一批至多 $k+1$ 个极点的体及开名单覆盖。

取 $s=d+1$。若某只单形 $\sigma=[(x_j,z_j)]$ 在单层 $a\le y\le U$ 中，$U$ 在 $D$ 上凹，$u_j=U(x_j)$，则
$$
                     \sigma\subseteq P(z)\subseteq
                   \{(x,y):x\in D,\ a(x)\le y\le U(x)\}.            \tag{1}
$$
只要求整只 $\sigma$ 都在层内，未要求 $a$ 凸。同样适用于任意 $s$ 个下端的整个凸包已在层内的情形。

<a id="proof"></a>

## 2　只剪重心坐标单形

对 $x\in D$ 的列定义
$$
      b_z(x)=\min_{\lambda\in\Lambda,\ X\lambda=x}\lambda\cdot z,
 \qquad h(x)=\max_{\lambda\in\Lambda,\ X\lambda=x}\lambda\cdot u.
$$
竖截面就是 $[b_z,h]$。两函数连续分片仿射，前凸后凹。在 $D^\circ$ 上严格夹在二者之间的点恰为开内部。下端只用真实的下端凸包，上端由 $U$ 的凹性控制，故有 (1)。若 $D$ 在直边图册的一张连续单层上，内侧局部凹及闭域连续已给出所需的凹性。

令 $C_i$ 为 $\Lambda$ 中以下相对开集的闭包
$$
    \{\lambda\in\operatorname{relint}\Lambda:
           X\lambda\in D_i^\circ,\quad H_i(X\lambda)<h(X\lambda)\}.
$$
空集不列。非空时，$C_i$ 是凸多面体，由相应闭条件给出。确实 $h$ 是凹的多面体函数，含有一个严格点时可从该点沿线段逼近任何闭条件解。除了盒和给定的限制，只须加
$$
                   \lambda\cdot z\ge H_i(X\lambda)
             \qquad(i\in R,\ \lambda\in V(C_i)).                  \tag{2}
$$
若开体命中 $T_i$，可在片的相对内点取严格命中。在该投影上取给出最小下端的坐标，再稍向重心移动，保住全部严格条件，故 (2) 有违反。反向从任一严格违反的顶点逼近也给出开体命中。这涵盖 $P(z)$ 降维、竖边和重复的投影。

在可行极点选 $k$ 条独立紧约束，盒和额外限制不需样本标签。若参数是至多 $k+1$ 个极点的凸组合，固定 $x$，取实现 $b_z(x)$ 的一份 $\lambda$。至少一个所用极点在同一 $\lambda$ 下的高度不高于 $b_z(x)$，其真正下端只会更低。各体上端都为 $h$，故整列以及严格夹在其中的点分别被覆盖。$\square$

<a id="support"></a>

## 3　约束只看原来的生成点子集

**定理 2。** 当 $K_R\ne\varnothing$ 时，除盒、给定限制和每角常数项外，只需保留下述可见事件。令 $J=\operatorname{supp}\lambda$，$j=|J|$。

1. $2\le j\le d$，所用 $x_v,\ v\in J$ 仿射独立。
2. 点 $x=X\lambda$ 是该子单形与 $D_i$ 的一个面之间的孤立交点。可取这个面的余维至少 $j-1$，交点在子单形的相对内部。
3. $H_i(x)<h(x)$，从 $H_i(x)$ 到 $h(x)$ 的开竖段不遇任何 $R$ 面的相对内部。并且 $H_i(x)\le\lambda\cdot u$。

若对应 $M$ 的行只张成至多一个方向，给定 $J$ 的全部约束可改用至多两条，其中零方向不需要。令 $b$ 计未被这条规则消去的事件。固定 $s$ 和额外限制数，有
$$
                        |V(K_R)|=O_s((1+b)^k).                    \tag{3}
$$

**证明。** 若顶点处 $H_i(X\lambda)=h(X\lambda)$，则
$\lambda\cdot z\le\lambda\cdot u\le h(X\lambda)$，故 (2) 或不可能，或等价于支撑内全部坐标取上限。此类只要记一次固定坐标集合。下述只看顶点处严格低于盖的情形，邻域内不再有盖约束。

当支撑上的位置仿射相关时，沿保持 $X\lambda$ 不变的非零方向正负微移，仍在 $C_i$ 中，不是顶点。支撑位置独立时，支撑面上有 $j-1$ 个自由度。投影点所在 $D_i$ 最小面的紧约束限制到这些自由度上必须满秩，否则仍可双向微移。这给孤立交点和余维断言。$j=1$ 每个原角只留最高下约束。

只留能在某可行解取等的约束。若有真面相对内点严格挡住，取等时 $b_z(x)\le H_i(x)$，故该挡点严格高于下端、低于上端。即使 $x$ 在投影边界，也可向 $D^\circ$ 略移而得到真面开冲突。矛盾。紧性还给 $H_i(x)=\lambda\cdot z\le\lambda\cdot u$。低秩约束按 991 消去。余下每个极点可由 $k$ 个独立紧行确定，得 (3)。$\square$

在三维，$j=3$ 只用实际原顶点，$j=2$ 只用原来两个位置之间的线段与原边的相交。没有在新对角线与新截边相交处再造位置。特别是孤立边交点的可见性可以从这两个上端的**直弦**向下判断，等高点单列。上端凸包的外表面由谁给出不必随选高猜测。

<a id="english"></a>

## English proof

Form the hull of vertical fibers at the given positions. Its lower end is the minimum of $\lambda\cdot z$ and its fixed upper end is the maximum of $\lambda\cdot u$ over all barycentric representations of the query position. This proves (1) by concavity of the true roof and containment of the entire lower hull. The two ends are continuous polyhedral functions on the base, including its boundary.

Clip the barycentric simplex by the interior of the projected input and the strict condition that the input be below the upper end. Take the closure of the resulting relatively open set, skipping empty sets. Convexity and a strictly feasible point identify this closure with the weak inequalities. An interior hit can be taken in the relative interior of the input. A minimizing representation moved slightly towards the barycenter then violates (2), hence so does a vertex. Conversely a strict violation at a vertex persists at a nearby strict point. Thus (2) describes a polytope, even for repeated projections or flat hulls. At a vertex retain the labels of $k$ independent tight rows. Represent any feasible parameter by at most $k+1$ vertices. At each projection use the representation attaining the original minimum and a summand no higher there. This covers both the closed hull and open conflicts.

At equality with the upper end a constraint is infeasible or pins every height in its support to its upper limit. Else the lid is locally inactive in barycentric space. Affine dependence of the supported projections would allow motion in both directions keeping the projection fixed. The tight input inequalities must have rank $j-1$ on the supported face, or again both directions are possible. This gives the isolated intersection and codimension in Theorem 2. Singletons give just one lower bound per corner. A row tight for a feasible solution has no intervening sample relative interior, since moving slightly into the base would give an interior conflict. Its input height cannot exceed the chord on that support. Rows supported on a rank-one or rank-zero set of parameter rows reduce to at most two bounds. The remaining vertex count follows by choosing $k$ independent rows. In three dimensions only original edge intersections with the original pair segments and projected input vertices are needed. There are no auxiliary overlay edges.
