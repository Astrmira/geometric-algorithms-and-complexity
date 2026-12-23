# 994　每个面单独读回，竖直面也不必恢复对顶点

2026-12-23 · [重心与边界](993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md#boundary) · [重心参数](992_a_single_barycentric_polytope_for_all_vertical_lifts_of_a_simplex.md#support) · [多项式矩](990_paying_only_a_logarithmic_moment_of_the_visible_constraints.md#lift) · [English proof](#english)

<a id="main"></a>

## 1　每次只给 $d$ 个上端

设固定 $d\ge3$，真实输入 $T_i$ 是一般位置非竖直 $(d-1)$ 维单形。$D_i,H_i$ 是其投影和高度。用 988、993 的标记和权重。给一批内点不交的满维单形 $\sigma$，开部避开 $R$。允许每个面独立选朝上的方向，下面在选定的坐标中写公式。给定 $\sigma$ 的一个余维一面 $F$，实际顶点为 $(x_j,z_j)$，$1\le j\le d$。指定 $u_j\ge z_j$，要求
$$
    W_F=\operatorname{conv}\{(x_j,z_j),(x_j,u_j):1\le j\le d\}
$$
包含在一只开部避开 $R$ 的满维凸体的闭包中，这只凸体可以是 $\sigma$ 自己。条件只用于大表。对 992 中的单层取 $\sigma$ 全部顶点的竖列凸包即满足。名字只给 $q=((x_j,u_j))_{j\le d}$，可另给 991 的仿射限制，包含真实 $z$。小表不必认出 $\sigma$、另一面、对顶点或 $W_F$。

**引理 1。** 用 $q$ 和真面集 $R$ 可以列出一个固定名单及一个至多 $d$ 维的有界参数多面体 $K_R(q)$。每个极点对应一份名单。对于实际取用的面 $F$，

* 第 993 篇第 3 类在 $F$ 上的标签，由固定名单和至多 $d+1$ 份极点名单覆盖。
* 固定名单和这些极点名单都不含 $R$。极点只须额外保留至多 $d$ 张真面，在小表上仍是同一极点、同一名单。
* 允许 $F$ 的投影降维。名单数至多 $C_d(1+b)^d$，$b$ 由第 3 节给出。若底高只给一个自由量，连固定名单合计至多三份。

<a id="proof"></a>

## 2　在参数单形上检查严格两侧

用 $\Lambda$ 表示 $d$ 个指标的重心坐标单形，$X\lambda=\sum_j\lambda_j x_j$。令
$$
                  g_i(\lambda)=H_i(X\lambda).
$$
**固定名单**列出在某个 $\lambda\in\operatorname{relint}\Lambda$ 满足
$$
  X\lambda\in D_i^\circ,\qquad g_i(\lambda)=\lambda\cdot u ,
      \qquad g_i-\lambda\cdot u\ \text{在 }\Lambda\text{ 上不恒为零}
$$
的标签。**动名单** $J(z)$ 列出在某个相对内部参数满足
$$
   X\lambda\in D_i^\circ,\qquad
               \lambda\cdot z<g_i(\lambda)<\lambda\cdot u             \tag{1}
$$
的标签。两种命中都在 $W_F$ 内给出输入相对内点及任意近的严格异号点。若该凸体本身降维，向包含它的满维凸体内部略移异号点，连线后仍在输入的相对内部相遇。这说明两名单均避开 $R$。

若真实面 $F$ 有第 993 篇的横穿，则在某相对内部参数上 $X\lambda\in D_i^\circ$，$g_i=\lambda\cdot z$，且 $g_i-\lambda\cdot z$ 不恒零。若 $z=u$，已列在固定名单。否则此处 $\lambda\cdot z<\lambda\cdot u$。向 $g_i>\lambda\cdot z$ 的一侧略移，保持另外两个严格条件，即进动名单。

定义 $K_R(q)$ 为给定高度盒及附加限制内使 $J(z)\cap R=\varnothing$ 的参数集。盒的下限预先给定，包含实际高度。对每个 $i\in R$，取相对开集
$$
   \{\lambda\in\operatorname{relint}\Lambda:X\lambda\in D_i^\circ,
                                    \ g_i(\lambda)<\lambda\cdot u\}
$$
的闭包。非空时在其各顶点加 $\lambda\cdot z\ge g_i(\lambda)$。这是等价条件，严格违反可从开集逼近。由 992 的独立紧行和凸组合论证，每个极点用至多 $d$ 张额外真面，每份 $J(z)$ 被所用极点名单之并覆盖。实际上只要一个参数点验证 (1)，其组合至少有一项也在那里严格违反。使用顶点名单不要求相应的高度再产生一只实际可填的单形。

<a id="side"></a>

## 3　可见记录

照 992 按支撑 $J$ 消去上角等式、单点约束和低秩行。其余顶点的 $x=X\lambda$ 是位置仿射独立的原指标子单形与 $D_i$ 最小面的孤立交点。该最小面的余维至少为 $|J|-1$。只数
$$
                     H_i(x)<\lambda\cdot u
$$
且这两个高度之间没有真面相对内点的相交记录，合计为 $b$。若有真面相对内点挡住，则在本约束取等时对那张面有 (1) 的严格高度关系。即使此处 $\lambda$ 在边界，向 $\operatorname{relint}\Lambda$ 略移后仍有严格命中，矛盾。这样无需 $X$ 满秩。每个支撑集合在每个输入面上有常数个候选，选独立紧行给引理中的多项式界。在三维因欧拉公式可把该界换成 $C(1+b)$。此时只数投影三角形内部的可见原顶点，以及在三个原角对的弦下可见的原边交点和原顶点。$\square$

<a id="price"></a>

## 4　从面表到单形切割

令 $N_d=r^{d-1}+m p^d$，$m$ 数有公共点的无序 $d$ 元组。设各实际面出现次数按名字计，某份小表对每份大面和指定至多 $d$ 张额外 $B$ 面，以概率至少 $\delta$ 同时找回名字及保留这几张真面，每个小名的成功重数至多 $D_0$。记 $w(\sigma)$ 为所有开冲突的 $\mu$ 权。则
$$
 \boxed{\displaystyle
 \mathbb E\sum_{\sigma}(1+w(\sigma))^d
 \le C_d\left[
  r(1+\log r)^{d-1}+
    \frac{D_0}{\delta}\mathbb E\sum_{q\ {\rm 小}}
                            (1+\log(2+b(q)))^d\right].}             \tag{2}
$$
在仅一个自由量时，对应的 $b(q)$ 可直接置零。给定的限制数若不统一有界，须另计其行数。小表的 $b$ 用 $R'$。空多面体可只计常数。固定名单的可行性只要求在实际取用时成立。

**证明。** 令 $Y_F$ 计第 993 篇第 3 类在该面的权。由引理 1 选一份权至少为 $Y_F/(d+2)$ 的名单。恢复后用 988 的条件指数不等式及 990 的逐名最大值估计，得 (2) 的小表项，计入每次实际出现的常数。再用 993 及每格至多 $d+1$ 个面，把各次 $d$ 次矩相加。分档版本同 990 式 (4)，表价允许随档多项式增长，前提是大面次数几何下降并且小表付某个正次幂矩。$\square$

若覆盖的其他部分已按 $O_d(N_d)$ 支付且 (2) 的小表项为 $O_d(N_d)$，则可达原题的目标。对单格用通常的全超平面单形切割，局部参数取 $1+p|\mathcal I(\sigma)|$。要同时避开纯标记，可对本格开部遇到的纯标记另加硬约束，例如将每个标记支撑重复 $\lceil1/p\rceil+1$ 次并按 $1/p$ 的冲突阈值切割。局部格数仍为 $O_d((1+w(\sigma))^d)$。在三维空间中可与 985 的中间体配合。

**还缺的条件。** 四端同时恢复已经降为逐个三端恢复。仍需足够便宜的面表或另一种能支付面冲突的办法。任意选取全部三元组仍过大。证明本身没有从三维构造推出高维填充。

<a id="english"></a>

## English proof

For a facet of a full simplex recover only its $d$ projections and chosen upper ends. Its vertical hull must lie in the closure of a full convex body with sample-empty interior. Note 992 provides this in a layer. The small table need not recover the opposite vertex. Use the barycentric simplex even for a vertical facet.

The fixed list consists of transverse relative interior hits on the upper affine map as specified in Section 2. The moving list uses strict inequalities (1). Both tests yield opposite signs arbitrarily near a relative interior point of the input in the vertical hull. Moving those signs slightly into the containing body proves sample avoidance for the actual lists. At an actual transverse hit on the lower facet, either all upper heights equal the actual heights or there is strict slack at the positive barycentric coordinates. In the latter case move just to the positive side of the lower inequality. This gives (1).

For each real input clip the barycentric simplex by the strict projected interior and the strict upper inequality. Skip empty open sets. Impose the lower bounds at the vertices of the closures. This is equivalent to avoidance of all moving-list hits. The usual convex representation and independent tight rows give at most $d+1$ covering lists and at most $d$ extra real labels per vertex. Only affine-independent supports with an isolated intersection can be active away from upper equality and the corners. At a tight row an intervening sample relative interior would give a strict violation nearby in parameter space. This needs no rank assumption on the entire projection. Eliminate rank-one supports as in Note 991. Selecting independent rows gives a polynomial vertex count, linear in three dimensions by Euler's formula.

For each used facet select the heaviest of the covering lists including the fixed one. Retain its real witnesses along with the facet name. Apply the conditional estimate in Note 988 followed by the maximum over the lists of a single name in Note 990. Note 993 pays for centroids and the bounded number of planes through vertices. Summing the fixed powers over the facets gives (2). Standard hyperplane cuttings inside the cells then give the desired size if the small table term and the rest of the partition have the target size. Heavy copies of marked planes can enforce their avoidance as well. Producing a sufficiently small family of recoverable facets remains an additional geometric task.
