# 1174　精确凸分割中单侧可检验的删面准则

2026-12-24 UTC · [合并后保持其他待删面](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#induct) · [各维的合并](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#construction) · [递归完整排列](182_single_logarithm_cuttings_in_all_dimensions.md#scope) · [English proof](#english)

<a id="main"></a>

## 1　先删面，再计剩余的顶点

在紧单形 $W\subset\mathbb R^d$ 内有 $n$ 张带标号的闭 $(d-1)$ 维单形 $T_i$，全在框内开部，支撑为 $H_i$。假设输入和框一般，特别是支撑与框壁的排列简单，$H_i$ 不包含另一张单形的任何相对边界面。设 $\mathcal C$ 是一份满维闭凸多胞体分割，开部不交、开部全避开输入，所有面均来自 $H_i$ 和外壁。不同侧的分面不必吻合。

记 $B$ 为一只室 $C$ 在 $H_i$ 上的整张面，一份记录写成 $(C,B)$，所以两侧分别算。用 $v(B)$ 计它自己的顶点数。把位于 $T_i$ 外的 $B$ 的顶点称为该记录的虚顶点。把支撑 $H_j$ 上位于 $T_j$ 内的点称为在那里真实，外壁处一律按真实处理。

只对有虚顶点的记录分两种情形收费。

* **第一类**，$B\cap T_i\ne\varnothing$。
* **第二类**，$B\cap T_i=\varnothing$，但有一张棱面 $G$（即 $B$ 本身的余维一面），在它的另一个紧支撑 $H_j$ 上有一个不真实的顶点。

记两类记录的 $v(B)$ 总和为 $D$。没有落在两类中的虚面记录称为可检验记录。它整张避开 $T_i$，而每张棱面在另一支撑上全部真实，因为各顶点真实且 $T_j$ 凸。

**定理 1。** 只用删面即有一个精确凸分割，顶点总数按室计重至多
$$
       \boxed{\displaystyle
              2^d\left(m+O_d((1+n)^{d-1})\right)+2D,}            \tag{1}
$$
其中 $m$ 为有实际公共点的无序 $d$ 元组数。各室仍简单，故按面旗标单形化后同阶。特别地，不必为每个只有一道虚支撑的顶点都付费。

<a id="contain"></a>

## 2　整面的单向包含

**引理 2。** 设 $(C,B)$ 可检验，另一侧的一只室 $C'$ 在 $H_i$ 上有面 $B'$，两面的相对内部相交。则 $B'\subseteq B$。

假如 $B'$ 伸到 $B$ 外，在相对开交中取一点，在 $B'$ 相对内部且在 $B$ 外再取一点。在 $H_i$ 中可稍改两点，使它们的连线首次离开 $B$ 时穿过某张棱面的相对内部。若该棱面在外壁上则不能继续。否则沿此棱面，另一道紧支撑为 $H_j$。棱面全在 $T_j$ 内且不落在其相对边界的任何一道支撑上。故其相对内点在 $T_j$ 的相对内部。这里用一般位置排除了 $H_i$ 包含原边界面的情形。

在穿出处，一方面是 $B'$ 的相对内点，故其附近 $C'$ 的开部包含 $H_i$ 相应一侧的整个小半球。另一方面 $H_j$ 横截 $H_i$，所以 $T_j$ 进入这个开半球，违反精确分割条件。$\square$

<a id="merge"></a>

## 3　双方都可检验就合并

若对侧记录也可检验，引理 2 双向使用给出 $B'=B$。该面每张棱面处两侧的另一紧支撑相同，因为在 $H_i$ 中不能有两张不同支撑诱导同一张棱面。取向也相同。故可按 1156 第 2 节合并，具体理由如下。

任意跨越两只室的线段，其与 $H_i$ 的交点满足所有这些共同半空间，因而在 $B$ 内。故并集凸。公共面的相对内部没有真实输入，$T_i$ 被整个避开，其他单形若碰到公共面相对内部，由一般位置及相对内点稠密，必进入至少一侧开部。公共面的相对边界仍有共同支撑。因此合并后的开部仍全避开真实输入。

一只室上的两张可检验面不能相交。若相交，由简单性它们共享一张棱面，在那里各自要求对方真实，与对方整张虚假矛盾。于是其余待删整面离本次拼接处有正距离。它们及紧邻支撑在合并后仍是原来的整面，可按 1142 的局部支撑论证继续。待删邻接无圈，故所有这样的面都能删去。拼接面的每个顶点都消失，因为原来的 $d$ 道紧约束失去一道，其余同向。没有产生新顶点。简单性也可由剩余支撑仍来自简单排列直接看出。

<a id="charge"></a>

## 4　只有一侧可检验时的费用

固定一张没有合并的可检验面 $B$。在它的相对开部上，另一侧由与它有相对开交的各个 $B'$ 盖到稠密。这可在避开其他支撑的点沿法向稍向对侧移动来验证。取有限闭包便盖住整个 $B$。由引理 2 各 $B'$ 都在 $B$ 内。因此它们全避开 $T_i$，而且都只能是第二类记录，否则已经合并。

每个 $B$ 的顶点必为至少一只覆盖它的 $B'$ 的顶点，因为它是 $B$ 的极点。反过来，一只 $B'$ 不会被两个这样的 $B$ 使用，它的相对内部不可能同时包含在同侧两张不同整面的相对内部中。故未合并的可检验面上全部顶点数之和至多是第二类的费用。

最后，从剩余顶点看回合并前的室。在外壁上的顶点至多用 $d-1$ 张输入支撑确定。内点若所有紧支撑都真实，就给一个实际公共 $d$ 元组。每一位置最多 $2^d$ 份室记录。其他顶点至少有一道虚支撑，给一份收费记录或一份未合并的可检验记录。合计至多 $2D$，得 (1)。$\square$

<a id="scope"></a>

## 5　适用范围

式 (1) 对任何这种分割成立，故也能在递归完整超平面法结束后使用。删面后不必还是一棵递归分割树。第二类需要计**一张出现过双虚顶点的面的全部顶点**。若只给双虚顶点本身计一份，则第 4 节没有提供这样的估计。第一类也需要控制与真实部分接触的整张面。这里先给精确端的结构引理，不从一次入样的分割自动推断删面后各单形的冲突预算。

<a id="english"></a>

## English proof

On a cell facet supported by $H_i$, charge the full vertex count if the facet has a false vertex and meets $T_i$, or if it avoids $T_i$ but a ridge has a vertex false on the other defining support. Write $D$ for the total. All other facets with a false vertex avoid $T_i$ entirely and have genuine ridges.

Any opposite facet with a relatively open overlap is contained in such a facet. Otherwise a segment in the opposite facet exits through a genuine ridge. The corresponding input crosses the common hyperplane and enters the opposite open cell. Thus two uncharged overlapping facets coincide. Their ridge halfspaces agree, and they can be erased. Two such facets of one cell cannot meet, so all matched erasures are compatible.

For an unmatched uncharged facet, the opposite facets cover it, are contained in it, and are all charged. Every extreme point is an extreme point of one of those covering facets. Each opposite facet is used at most once. All surviving vertices with some false defining support are therefore paid for at most twice against the charged sum. The remaining vertices come from the bounding frame or genuine intersections. This proves (1).
