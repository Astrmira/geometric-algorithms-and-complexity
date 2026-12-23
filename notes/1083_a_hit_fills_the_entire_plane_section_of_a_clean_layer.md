# 1083　无标记矩形里，实际命中一次就给出整个平面截面

2026-12-23 UTC · [矩形](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main) · [小格表](1082_one_sparse_set_of_cells_tests_all_complete_rectangles_at_once.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一条上弦与两条上弦

仍用 1082 的完整矩形、观察集 $H$ 和标记表 $\mathcal D_H$。可以另将所有 $H$ 实际三重交点在当时真空隙中正上方、正下方的屋面所在闭小格标记。只多 $O(m_H)$ 项。若恰在真面上，取该点的入射即可。以下只考虑没有标记的矩形 $K$。写 $Y=Y_K=[V,U]$，$V=V_K$，有正体积。把两条蓝端称为首端、末端，横向从一条红侧到另一条。两个蓝端间的直线段若各在其上取一端点，称为纵线，包括红侧。方向反转时所有次序相应反转。

**定理 1。** 若 $i\in H\setminus R$、$T_i\cap Y\ne\varnothing$，令 $\Pi_i$ 为其支撑平面，$h_i$ 为平面高度。则
$$
                 \boxed{T_i\cap Y=\Pi_i\cap Y.}                  \tag{1}
$$
交集只可能有以下两种形状。

1. 真上界上有两条横贯的弦。四角均严格低于 $\Pi_i$，整个 $V<h_i$。截面凸，沿每条纵线从一条上弦到另一条，完全不到下图。
2. 真上界上有一条横贯的弦。两蓝端中一端严格高于 $\Pi_i$，另一端严格低于。每条纵线从上弦走到下图的一处等高点；下图上的这些点组成从一红侧到另一红侧的折线，至多两段。

不遇 $Y$ 的标号不能任意延长。结论也没有把整只 $Y$ 说成凸体。

<a id="proof"></a>

## 2　先检查两条红侧，再读全部纵线

**证明。** 正体积要求至少两行。任一纵线在内部经过至少一道真实换面，$U$ 的斜率严格下降，因而沿两条红侧及一条下图对角线的内部都有 $U>V$。在每只下图三角片上 $U-V$ 非负且凹，若在片的相对内部取零，就在全片取零，矛盾。故离开两蓝端确有正厚度。

1082 说明至少有一条实际上弦，至多两条。每条上弦在蓝端之间严格横贯，在每条纵线上都贡献一次横截。沿纵线，$U-h_i$ 凹，$V-h_i$ 也凹，且在纵线两头相等。无观察原边进入 $Y$。因此在一条纵线上，属于 $\Pi_i\cap Y$ 并与实际片相遇的任一闭连通区间都属于实际片，否则沿它会遇到实际原边。

若有两条上弦，$U-h_i$ 在两根之间为正，在两根以外为负。取两条红侧作纵线，四个角上皆严格负。由下图是四角上凸壳，$V-h_i<0$ 处处成立。故平面截面投影就是 $\{U-h_i\ge0\}$，为凸集。两红侧和所有中间纵线都给出实际区间。

若只有一条上弦，把它刚过后 $U-h_i>0$ 的方向叫末端方向。这个方向在整条弦上相同，因弦在同一真仿射片上，且在蓝端所夹的同一条带中。任一红侧在首端必为负。若在末端也非正，过上弦后从该根到下一根（可为末端），$U-h_i\ge0$。红侧上的 $V$ 是两角弦，所以在此区间 $V-h_i\le0$。于是该段平面接触都是实际接触。到下一根时就有第二条实际上弦，或碰到蓝端。二者都不允许。因此两条红侧的末端角都严格正。沿蓝边仿射，故首、末两蓝端分别整段严格负、严格正。

对任意纵线，两凹函数各从严格负走到严格正。非负集合是含末端的闭区间，左端为唯一的根，之后由与严格正端点插值可知严格正。$U-h_i$ 的根在前，$V-h_i$ 的根在后，夹着的整段由原边回避属于实际片。纵线覆盖整个四边形，例如让两端沿对应蓝边同比例移动。下图只有至多两片，一片上等高线为直段。由于两侧蓝端取严格异号，不可能有一整片取等；沿公共对角线的交点也唯一。故下图的交线为一段或两段。$\square$

<a id="pairs"></a>

## 3　不用测深就能判定的一批实际交对

若两张命中面中至少一张有两条上弦，在所有上弦的纵向次序中看这张面的两个位置。**两面在开层实际相交，当且仅当另一张面恰有一条上弦落在这两个位置之间。** 相交时实际交线从一条红侧直达另一条红侧。每张有两弦的面都不能碰下图。

固定一条纵线。第一张面在其竖直截面中是上界两根之间的直弦。另一平面高度减第一平面高度沿这根弦仿射，它在弦端的符号由另一张上弦的位置决定。端点等号已由 1082 排除。符号相反恰当且仅当中间有奇数条另一面的上弦，这里只能是一条。相异支撑的等高线是一条直线，沿每条纵线皆有且只有一处相交。令两蓝端的取点同比例移动，这些交点连续地从一侧连到另一侧。重合、贴边及偶然平行按一般位置处理。

两张单弦面若在开层相交而交段没有从一条红侧直达另一条红侧，则至少有一个端点在下图。更精确地，每个不贯穿的开层交段分支都要用一个下图交点。因为没有上界相交、没有实际原边、蓝端零厚，且直线不能两次由同一红侧横进横出。若只看一条候选交线，至多有两个与下图的普通相交点。此处未假设两张单弦面在下图的横向次序不变。

<a id="english"></a>

## English proof

Let an observed triangle meet the closed layer between the four-corner graph and the true roof in a rectangle of Note 1082 free of marks. On every transversal between the two blue ends subtract the supporting plane height from both graphs. Both differences are concave, and the lower one is affine on the two red sides. The roof is strictly above the lower graph away from the blue ends, by a strict fold on each red side and the chosen diagonal, and concavity on each lower facet. Any connected interval of the plane section starting at an actual contact remains actual by rim avoidance.

Two actual roof chords force all four corners to be strictly below the plane. The lower graph stays strictly below it. The full section is convex and actual. With just one chord orient toward the positive side immediately after the root. On either red side the far corner must be strictly positive. Otherwise the affine lower chord stays nonpositive up to a second roof root, giving a second actual chord or a forbidden hit at a blue end. Thus the two blue ends have opposite strict signs throughout. On every transversal the two functions have unique roots bounding a connected actual interval. These transversals cover the quadrilateral. The lower graph contributes a polygonal line of at most two segments.

For a two-chord label test the other plane at its two roof roots. The signs differ precisely when one root of the other label lies strictly between them. This is independent of the transversal and gives a complete red-to-red intersection. For two one-chord labels any non-through component instead requires a contact on the lower graph.
