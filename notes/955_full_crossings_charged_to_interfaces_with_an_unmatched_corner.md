# 955　沿支撑内的一次线性扫描，把完整虚交点记到不匹配的角上

2026-12-23 · [有向截面](944_gluing_signed_planar_sections_at_arrangement_vertices.md#main) · [此前的虚十字计数](945_counting_high_dimensional_cuttings_by_planar_terminations_and_crossings.md#exact) · [English proof](#english)

<a id="main"></a>

## 1　只计两类相邻关系

固定 $d\ge2$。在外框单形 $W$ 内，用 $h$ 张内部支撑得到一个有限凸多胞体分割 $\mathcal C$。只要求各块的侧面取自这些支撑或框壁，内部分离，不要求面相合。内部支撑可以只用一部分。假设这些支撑和外壁合在一起处于简单位置。每张内部支撑 $H_i$ 可指定一张位于其上的闭 $(d-1)$ 维单形 $T_i$ 作标记，也可取 $T_i=\varnothing$。令 $M$ 为标记有公共点的 $d$ 元组数。**计数时不要求标记已被挡住。**

记 $V=\sum_{C\in\mathcal C}|\operatorname{vert} C|$。对 $W^\circ$ 中的排列顶点 $v$，$d$ 个支撑确定 $2^d$ 个开方向。一个开方向所在块在 $v$ 有角，指 $v$ 是该块的顶点。写

* $B$ 为内部顶点中，至少一个开方向有角、又至少一个开方向没有角的点数。每点只计一次。
* $I$ 为无序相邻块对 $C,D$ 的数目，要求两块沿同一张**完整的共同侧面** $F$ 相邻，且 $F\cap T_i=\varnothing$，其中 $H_i=\operatorname{aff}F$。每对只计一次，不按 $F$ 上的顶点数计。标记为空时后一条件自动成立。

**定理 1。** 在每个固定维数，
$$
              \boxed{V=O_d\big((1+h)^{d-1}+M+B+I\big).}            \tag{1}
$$
并且 $B+I=O_d(V)$。外框项只来自外框上的排列顶点。如果所有非空标记都必须避开块内部，且不能再把一对相邻块合成一个仍合格的凸块，则 $I=0$。因而对这样的精确分割，只须控制 $B$。在 $h=O_d(n)$ 时，若可使 $B=O_d(n^{d-1}+m)$，便给出任意固定维数零冲突端的上界。这里未证明总能如此选择。

局部判定 $B$ 极简单。在 $2^d$ 个方向组成的立方体中，按相邻方向是否在同一凸块内分组。每组为子立方体。有角等价于该方向单独成组。因此 $B$ 只在单点组与非单点组相邻时计数。两个方向都没有角的图册交叠不会单独收费。

<a id="mismatch"></a>

## 2　一对邻块的失配处有真角

每块由原支撑半空间截出，故是简单多胞体。在一个内部排列顶点附近，用过点的 $d$ 个仿射式作坐标。邻块只约束其中的若干坐标的符号，故有上一节的子立方体描述。若某个方向有角，它在每个坐标上都有闭壁。

**引理 2。** 设 $C,D$ 在 $H_i$ 上贴合，两侧的侧面分别为 $P,Q$。若在某内点 $v$ 处二者有相同的满维侧面角，即 $v$ 同时为两块顶点，且 $P,Q$ 在 $H_i$ 中的切锥相同，则下列至少一项成立。

1. $P=Q$。
2. 存在 $w\in P\cap Q$，它是其中一块的顶点，却不是另一块的顶点。

这里的内点指属于 $W^\circ$。第二项中的 $w$ 可在框上。每个 $w$ 最多见证 $O_d(1)$ 对这样的邻块。

**证明。** 从 $v$ 开始沿 $P$ 的棱图走。在一枚切锥匹配的共同顶点，$P,Q$ 的所有出棱方向相同。若某方向长度不同，较短一方的端点就是 $w$，它落在另一条棱的相对内部。若长度相同，两边到达同一个新顶点。新顶点处过点支撑恰有 $d$ 张，含 $H_i$。回来的棱已确定新紧约束所取的侧别。沿旧棱保持紧的各支撑所取侧别也相同，因为两边走过同一条棱、起点处的切锥相同。故新顶点处切锥仍匹配。这个推理包含遇到框壁的情形。

若从未发现第二项，由多胞体棱图连通，$P$ 的全部顶点及出棱都在 $Q$ 上匹配。由 $Q$ 的棱图连通也没有别的顶点，故 $P=Q$。一个排列顶点至多关联 $2^d$ 个满维块，得到重数界。$\square$

只看两个侧面叠图的所有顶点会多收。例如一面两侧各作互相横截的条带分割，叠图中可以有许多两边都没有角的点。引理从一枚匹配角出发，不用叠图的总规模。

<a id="scan"></a>

## 3　每张虚支撑只需常数个扫描方向

先计框上顶点。它们涉及至多 $d-1$ 张内部支撑，每点至多 $2^d$ 次角。内部有角但并非每个方向都有角的点由 $B$ 支付。余下是每个方向均有角的点，称完整交点。若 $v$ 在全部 $d$ 张相应标记上，按 $M$ 支付。

其余完整交点选择一张 $H_i$ 使 $v\notin T_i$。在 $H_i$ 内预先为 $T_i$ 的每道侧面选一个向外的仿射式 $\ell$，在 $T_i$ 上非正。选取被 $v$ 严格违反的一道。将各式作足够小的通用微扰，使得对违反该式的全部候选顶点仍有
$$
                          \ell(v)>\max_{x\in T_i}\ell(x).
$$
这是可能的，因为候选顶点有限。取 $\ell$ 在 $H_i$ 内所有原棱上非常数。空标记只需任选一个这样的式。

在 $H_i$ 内，其余 $d-1$ 张过点支撑给出 $d-1$ 对相反的出棱方向。每对选 $\ell$ 严格增加的一支。所得一个局部角的两岸各有一块 $C,D$。由于所有方向都有角，$P=C\cap H_i$ 与 $Q=D\cap H_i$ 都在 $v$ 取这个侧面角。特别地，$v$ 同时是 $\ell$ 在 $P,Q$ 上的唯一最小点，两侧面都避开 $T_i$。

固定邻块对后，支撑已知。每个扫描方向至多得到一个这样的 $v$，故一对邻块最多记 $d$ 次。如果 $P=Q$，记到 $I$。若不同，用引理 2，所得 $w$ 在框上或由 $B$ 支付。每个 $w$ 只支持常数对邻块。这证明 (1)。反向每个 $B$ 点有角，每个 $I$ 对占用一张完整侧面，每块的侧面数至多为 $d$ 倍顶点数，故 $B+I=O_d(V)$。$\square$

## 4　何时能够合并

两个块的完整侧面相等时，在它的每一道棱脊上，两块另一个紧支撑相同，且在同一侧。这用到整个支撑表的简单性。也可在该侧面任一点看局部锥。两个块都沿 $H_i$ 给出相同的侧面锥，过点约束独立，故去掉 $H_i$ 的两份相反约束后，其余紧约束完全相同。于是两块之并处处局部凸。它闭、连通、紧，故凸，可用最短路的局部直线性证明。合并后新增加的内部只在共同面上。其他支撑上的标记若进入新开块，必有相对开片进入某个原开块，因为这些标记在不同支撑上。本支撑标记则由 $F\cap T_i=\varnothing$ 排除。合并不引入新支撑。

因此在挡住全部标记的情形可反复合并到 $I=0$。**合并时 $B$ 未必单调下降**，(1) 需对最后的分割使用。此限制是实质性的。允许任意辅助面共点的情形仍应使用 947，不能把非简单交点当成这里的匹配角。

<a id="english"></a>

## English proof

Take a convex partition supported by a simple arrangement in a simplex. A marked support carries one simplex or the empty set. Count a mixed vertex if some incident block has it as a vertex and some other incident block does not. Also count each pair of blocks sharing a whole facet disjoint from its mark, once per pair.

At any remaining interior vertex with a corner, every orthant is a separate block locally. Unless the marks all meet there, choose one violated facet inequality on a supporting plane. Perturb it generically while keeping all strict separations. In that plane take the orthant whose rays all increase the functional. The two incident facets on its sides have the same tangent cone and the vertex as their unique minimum. Both miss the mark. A fixed pair admits at most $d$ such minima. If the facets differ, follow their edge graphs from the common corner. At the first discrepancy in edge length the shorter edge ends at a vertex of only one block. Equal edges preserve the matching of the tangent cones by simplicity. Connectivity proves that a discrepancy occurs unless the facets coincide. Each discrepancy point is mixed or on the frame and has bounded multiplicity. This proves (1). In the exact case a shared whole facet missing the mark can be removed by convex merging, so no such pairs remain in a merge-minimal partition.
