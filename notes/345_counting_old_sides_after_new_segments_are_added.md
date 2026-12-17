# 345　加入任意线段后，原来一侧的面复杂度只加端点费和连通费

2026-12-17 · [English proof](#english) · [单面骨架](183_dominating_segments_and_single_face_complexity.md#tails) · [按权叠加](291_weighting_the_layers_of_a_single_face.md#overlay)

<a id="main"></a>

## 1　保留原有边数的系数一

设 $H,L$ 为两批平面闭线段，联合处于一般位置。允许同一支撑上有分开的段。给不在任何段上的点 $q$。$D$ 是只放 $H$ 时含 $q$ 的开面，$F$ 是加入 $L$ 后含 $q$ 的开面。$c(H)$ 数 $D$ 的全部有向边侧，桥边可计两次。$c_F(H)$ 只数 $F$ 位于 $H$ 上的有向边侧，已经按新交点分段。用 $\kappa(H)$ 记 $H$ 并集的连通分支数，空集取零。

在 $H$ 的这些分支上作图。沿每条 $L$ 段，若相邻两次遇到 $H$ 分属两个不同分支，就在这两个分支间连一条边。允许重边。取极大森林，边数为 $b$。令 $u$ 为碰到 $H$ 的 $L$ 段数。

**定理 1。** 有
$$
 \boxed{\displaystyle c_F(H)\le c(H)+4b+2u.}                     \tag{1}
$$
特别地，$b\le\max(0,\kappa(H)-1)$。新段可以把 $D$ 分得很碎，也不限制只放 $L$ 时的面复杂度。系数一允许逐次插入。

<a id="sides"></a>

## 2　向一侧射出的半段

令 $K$ 为 $H$ 加上森林中每条边对应的实际连接段。连接段内部不遇 $H$，彼此之间可以相交。把它们的端点标到 $H$ 的两侧，至多多出 $4b$ 处。沿每条新段，在碰到 $H$ 的第一个及最后一个交点，再分别标记朝向该段外端点的一侧。合计至多 $2u$ 处。只有一次相交时两侧各标一次。标记只对所标的一侧起分段作用。原来没有贴着 $D$ 的有向边侧不可能开始贴着 $F$，因为 $F\subseteq D$。

在原来贴着 $D$ 的一条有向边侧上，取两标记之间的一段 $J$，两头也允许是原顶点。证明它在 $F$ 中至多贡献一条有向边。假如有两条，在它们之间必有一条 $L$ 段横过 $J$，交点记为 $p$。从 $p$ 沿新段进入指定侧。由于没有该侧的末次标记，此方向还会遇到 $H$。下一次遇到的 $H$ 与 $p$ 在 $K$ 的同一连通分支 $K_0$ 中，由森林的选法可知。

取射出后第一次遇到 $K_0$ 的点 $w$。这可以是某条已选连接段上的点。开段 $pw$ 避开 $K_0$，$w$ 不会在 $J$ 上，因为连接段在 $H$ 上的端点均已标出，新段也不能第二次穿过同一条旧直线。在 $K_0$ 内由 $w$ 取简单路回到 $p$。$J$ 内部没有 $K_0$ 的分岔，故回路的末段沿旧直线进入 $p$。加上 $pw$ 得到一条简单闭曲线，完全在全部障碍内。

现在在那两条候选边的相对内部各取一点，向指定侧极微平移。两点都应属于 $F$。连接它们的平行小偏移线段与上述闭曲线恰有一次横穿，就在 $p$ 附近。确实，所用的旧边内闭子段没有 $K_0$ 的分岔，其他部分离它有正距。因此两点在闭曲线异侧，矛盾。这里允许新段上还有别的交点，只考察这条闭曲线。逐段求和得到 (1)。$\square$

<a id="mixed"></a>

## 3　两条直接后果

**按标签数合并。** 若 $h=|H|,\ l=|L|$，交换两色后相加即得
$$
                   c(H\cup L)\le c(H)+c(L)+6(h+l).               \tag{2}
$$
对任意二叉合并树，叶子给出分组 $S_j$，叶深为 $d_j$。反复使用 (2) 得
$$
          c\Big(\bigcup_j S_j\Big)
             \le\sum_j c(S_j)+6\sum_j d_j |S_j| .               \tag{3}
$$
这里各次取同一参考点。合并树很深时不将任何常数逐层相乘。

**只删一批交点。** $F$ 闭包中至少一条支撑来自 $H$ 的真交点数至多 $2c_F(H)$。任一这样的交点都有一段 $H$ 上的开边贴着 $F$，数边端即可。故至多
$$
                    2c(H)+8b+4u.                                \tag{4}
$$
若 $H$ 在自己排列中的单面费用线性，全部接触 $H$ 的交点也只有线性多个，即使余下线段单独已有超线性单面。直接对两组用总面复杂度的叠加界会把余下线段的这笔费用也收进来。

[有理核验](../experiments/verify_single_face_deletions.py)从 60 个连通全排列出发，用面对偶图收缩遍历 11,904 种删段结果，共核对 139,488 个子族参考面。包括 3,488 份有多个分支的子图、4,430 条补连通段、10,223 次旧侧贡献严格增加。另比较 463,760 组 [350](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main) 的长间隔及像的计数，核对 230 组 [349](349_sharp_loss_of_single_face_complexity_under_thinning.md#sharp) 的交叉对期望。

<a id="english"></a>

## English proof

For an arrangement of segments let $c(H)$ count the directed edge sides of the face containing a fixed point $q$, including all boundary walks. Assume general position, allowing disjoint collinear pieces. Add a disjoint family of labels $L$ to $H$, and write $F$ for the new face at $q$. Let $c_F(H)$ count only its sides on $H$, subdivided at the new crossings. Form a graph on the connected components of the union of $H$. Put in an edge whenever consecutive hits of some new segment on $H$ belong to different components. Let $b$ be the size of a maximal forest and let $u$ count new segments hitting $H$.

**Theorem.** $c_F(H)\le c(H)+4b+2u$.

Add the physical joining segments of the forest to $H$, forming $K$. Their interiors miss $H$ but they may cross one another. Mark their endpoints on both sides of $H$. On each new segment mark its first and last hit on $H$, each time on the side facing the corresponding free endpoint. A unique hit gets both marks. Only old sides incident with the former face at $q$ can still contribute.

Between consecutive marks or original endpoints on one such side take an open subinterval $J$. If two distinct new edges contribute there, choose a crossing $p$ of a new segment strictly between them. Follow it into the chosen side. The missing terminal mark guarantees a next hit on $H$. By the forest this next hit belongs to the component $K_0$ of $K$ containing $p$. Stop at the first return $w$ to $K_0$, possibly on a joining segment. The open arc from $p$ to $w$ misses $K_0$. It cannot return to $J$ by straightness and the marks on all joining endpoints. A simple path in $K_0$ from $w$ to $p$ must end along the old edge since $J$ has no branch of $K_0$. Together they form a Jordan curve in the obstacles. Offset a compact segment in $J$ between interior points of the two contributing edges slightly into the chosen side. It crosses this curve just once, near $p$. Its endpoints would belong to the same open face on opposite sides of the curve, a contradiction. Each interval contributes at most once, proving the bound.

Adding the two inequalities with colors exchanged gives $c(H\cup L)\le c(H)+c(L)+6(|H|+|L|)$. A binary merge tree therefore costs at most the sum of leaf face sizes plus six times the sum of leaf label counts weighted by depth. Finally at most $2c(H)+8b+4u$ distinct crossings in the closure of $F$ involve $H$, by counting endpoints of its contributing edges.
