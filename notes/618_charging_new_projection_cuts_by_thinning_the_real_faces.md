# 618　用真面减半给所有新切口定价

2026-12-18 · [English proof](#english) · [合并与切开](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [保留起点与端点](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#tip) · [原侧面](614_exponential_prices_across_an_entire_vertical_facet.md#main)

<a id="main"></a>

## 1　只数纯标记

用 612 的分布。每个标签独立以概率 $p=r/n$ 入 $A$，其余独立以概率 $p$ 入 $S$。在 $S$ 中再独立以固定概率 $q$ 入 $B$。允许 $1/4\le q\le1/2$。真面为 $R=A\cup B$，纯标记为 $G=S\setminus B$。记 $N=r^2+mp^3$。用 616 的输出格 $Q$，在其至多四个投影角上取完整闭竖列作凸包 $K_Q$。对闭集 $Y$ 记
$$
               g(Y)=\#\{j\in G:T_j\cap Y\ne\varnothing\}.
$$
而 $g_Q$ 只计进入 $K_Q$ 三维开内部的纯标记。

**定理 1。** 存在绝对 $c>0$ 使
$$
 \boxed{\displaystyle
  \mathbb E\sum_{Q\in\mathcal Q} e^{c g_Q}=O(N).}                \tag{1}
$$
对每只 $Q$ 的每一条投影边，以该边两端整列的凸包 $Y$ 作一片，亦有
$$
                 \mathbb E\sum_{Q,Y} e^{c g(Y)}=O(N).          \tag{2}
$$
关键在于长带只在两极端用内墙，且射线不需要跨过任意个尚未启用的直接间隙。

<a id="lists"></a>

## 2　两张可以从小样本读出的表

先固定 $A,S$。本节用
$$
               M_*=1+|L|^2+H+m_L,\qquad L=A\cup S .
$$
这里 $H$ 只用 $A,S$。它的期望为 $O(r^2)$，见 [612 式 (3)](612_exponential_wall_costs_for_the_entire_unsampled_population.md#launch)，所以 $\mathbb E M_*=O(N)$。给定任意 $B$ 先列两张表。

* 在 $\mathcal M$ 的每只非条格中，逐一经过投影角取 $x=$ 常数的完整截面，两端整列作凸包。把恰与一条边重合的截面也列入，退成一列时可以略去。
* 对每个外露内墙所在的直接间隙取两收缩端的连线。对已启用的直接格，若两端也都在直接带内部收缩，则同样取连线。

两表共 $O(M_*)$ 项。第一张及第二张的外露部分用 616，已启用部分用 [611 的计数](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#count)。每项是只用常数张支撑所定的线段或凸多边形。在第一张表里，给出角点的支撑决定 $x$，另一端由一张竖墙或两张真面给出，两端的高度都可从当地的真实支撑读出。

只对以下大样本对象估计。第一类为非条格上真正新切出的内部截面的端列凸包。第二类为外露内墙两收缩端的连线。把 $B$ 独立减半为 $B'$。按 [617 第 3 节](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#tip)，每项以至少 $2^{-b}$ 的概率在小样本的相应表中仍有**完全相同的几何集合**，$b$ 是绝对常数。尤其第二类可以在小样本的已启用部分出现。这里不要求两端之间的曲折边界保持原样。对固定的一对大小样本，同一几何项的重数有常数界。内部切口的两个极端投影位置是固定的。正厚截面在同一高度层两岸至多常数个开扇区，零端处也只有常数个局部入射支撑。内墙的整条连线在其直接支撑上已给出两个收缩位置。不同直接边的投影不共线。

<a id="restore"></a>

## 3　为什么补回时必须避开这些集合

对一个固定的表项 $Y$，在 $S$ 上作名单 $J(Y)$。只列满足以下两条的标签。

1. 真三角形的相对内部遇 $Y$ 的相对内部。
2. 支撑平面严格分隔 $Y$ 中的两点。

则在大样本项上
$$
                   J(Y)\subseteq G,\qquad
                   g(Y)\le |J(Y)|+O(1).                        \tag{3}
$$
确实，$Y$ 在某个闭格里，该格开部避开全部真面。在相对内交点旁可在 $Y$ 上取任意近的异侧点，再把两点向格内略推。其连线仍横穿三角形相对内部。故名单中不能有真面。上式的常数只为表项的定义标签留出。定坐标时对所有可能的有界支撑组同时取一般位置，其余三角形若接触线段或平面多边形，就有上述相对内横穿。额外的端点相接、共面、边边相交或单点相切都是有限多个可排除的偶合。内墙连线可以在原格内部，也可以在补出的墙上，两种情况的证明相同。

给定 $A,S,B'$，余下每个标记独立以概率 $q/(2-q)\ge1/7$ 恢复为真面。对小表一项要被大表使用，至少要让 $J(Y)$ 全部不在大真面中。若其中一张已在 $B'$ 则概率为零。否则概率至多 $e^{-|J(Y)|/7}$。因此给定 $A,S$，按大小两个方向取期望得
$$
       2^{-b}\,\mathbb E\sum_{\text{大样本对象}} e^{c g(Y)}
             \le O(1)\,\mathbb E\sum_{\text{小表项}}
                          e^{(c-1/7)|J(Y)|}=O(M_*)              \tag{4}
$$
其中 $c>0$ 充分小。小表可以列出没有任何恢复机会的项。只要求所有受检的大样本对象各有正概率进入小表。

<a id="split"></a>

## 4　一张长侧面可被许多切口碰到

先在 616 的每只非条格与每只带格上考虑未画梯形时的侧面。

* 旧正厚边的两端整列凸包用 [614](614_exponential_prices_across_an_entire_vertical_facet.md#main)。该篇的纯标记证明把 $1/2$ 换成 $q$ 即可，610 只需抽中率有绝对正下界。补的内墙不分割旧正厚边。
* 新用的正厚边都是外露内墙，按 (4)。
* 零厚边是原真交段的子段。按 [615 式 (3)](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) 在各真交段上取真面分出的区间。每个位置的使用重数有绝对上界，原区间被分成许多份时，常数项按实际份数付，其余用 $e^{a+b}-1\ge(e^a-1)+(e^b-1)$。真面概率至少 $p$，纯标记概率至多 $p$，几何尾的常数仍统一。此项也可放到画完梯形后一起算。

现有一张正厚侧面 $F$，用 $Y_F$ 记整张侧面的两端列凸包。若在内部增加若干列，得到逐小段两列凸包 $Y_i$。一列 $J$ 的费用是 $g(J)$。对于一条给 $g(Y_i)$ 贡献的截痕，先看它是否遇到本小段的任一端列。若否，又不是所在原边自身，它在 $F$ 内是一条完整弦。实际原边不能落在 $F$ 相对内部并横穿该面，否则会有被标记的边进入相邻开格。强制共线的本边另付一。该弦的直线在两端列上有严格异号，故也遇 $Y_F$，且在其他小段不能再作这种不遇端列的贡献。相交处均在截痕的实际范围内，因为 $F$ 是凸的，截痕在面内无自由端。

因而除两端和常数外，各小段的其余名单互不相交，并包含在整片名单中。每列最多为两段付费。内部所加竖列都来自新切口的端列，已由 (4) 支付。把三项的指数用凸性分开，再用上面的超可加不等式，得 (2)。这里每只 $Q$ 的边片只在本格计，不要求邻格也在同样的位置分段。

最后若 $T_j$ 为纯标记且进入 $K_Q^\circ$，则它在原开格中是完整截面。沿竖列及相邻列凸包组成的连通集必遇该面，见 615 第 3 节。因此 $g_Q\le\sum_{Y\text{ 属于 }Q} g(Y)$。每格最多四片，由 (2) 得 (1)。$\square$

<a id="english"></a>

## English proof

Use [612](612_exponential_wall_costs_for_the_entire_unsampled_population.md#english) with $p=r/n$ for $A$, then $p$ for $S$ among the others, and a fixed $q\in[1/4,1/2]$ for $B$ within $S$. All choices are independent at each step. Set $R=A\cup B$, $G=S\setminus B$, $N=r^2+mp^3$. For the output cells $Q$ of [616](616_compressing_parallel_chords_between_zero_thickness_sides.md#english), let $K_Q$ be the hull of their at most four complete corner fibers. Write $g(Y)$ for the number of triangles of $G$ meeting the closed set $Y$, and $g_Q$ for the number entering $K_Q^\circ$.

**Claim.** For an absolute $c>0$,
$$
       \mathbb E\sum_Q e^{c g_Q}=O(N),\qquad
       \mathbb E\sum_{Q,Y}e^{c g(Y)}=O(N).
$$
Here $Y$ is the hull of the two complete end fibers of each projected side of $Q$.

**Small lists.** Fix $A,S$. Put $M_*=1+|L|^2+H+m_L$, with $L=A\cup S$ and $H$ as in 611. By the station estimate in 612, $\mathbb E M_*=O(N)$. For any $B$ list the following.

* At each projected corner of each ordinary cell of $\mathcal M$ take the entire section of constant $x$ and the hull of its two end fibers. Include sections along sides and omit single fibers.
* For each exposed internal wall take the segment joining its tips. Do the same for activated direct cells collapsing at both ends strictly inside their direct strips.

There are $O(M_*)$ entries by 616 and [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#english). Each is a segment or a polygon determined by constantly many supports. In the first list the corner determines $x$, the opposite end uses a vertical wall or two real faces, and the heights use local supports.

In the large sample test the end hulls of the actual interior shots through ordinary corners, and the segments joining the tips of exposed internal walls. Thin $B$ independently by half to $B'$. By [617](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#english), each tested set occurs unchanged in the small lists with probability at least $2^{-b}$ for an absolute $b$. A formerly exposed wall can now be activated. The intervening upper and lower chains need not persist. For a given pair of samples the geometric multiplicities are bounded. For a new shot the two extreme positions and its height layer are fixed, with only constantly many incident sectors even at a collapsed end. A segment between tips fixes their positions on the direct carrier, and distinct projected edges are noncollinear in general position.

**Restoration.** For fixed $Y$ let $J(Y)$ consist of labels in $S$ whose relative interiors meet the relative interior of $Y$ and whose planes strictly separate two points of $Y$. On a tested large entry,
$$
                   J(Y)\subseteq G,\qquad g(Y)\le |J(Y)|+O(1).
$$
Indeed $Y$ lies in a closed cell avoiding real faces in its interior. Points of $Y$ on opposite sides arbitrarily near a relative-interior crossing can be pushed slightly into the open cell, still giving a crossing of the actual triangle. The additive constant accounts for defining labels. For all finitely many choices of the bounded support sets take generic position simultaneously. Any contact by an unrelated triangle with the segment or polygon has a relative-interior crossing, since further endpoint, coplanar, edge-edge and tangency coincidences can be excluded.

Given $A,S,B'$, each remaining mark independently becomes real with probability $q/(2-q)\ge1/7$. An entry in the small lists can be used only if all of $J(Y)$ avoid the large real sample. This has probability at most $\exp(-|J(Y)|/7)$, including probability zero if a listed label already belongs to $B'$. Taking the two conditional expectations for $c$ small gives
$$
    2^{-b}\mathbb E\sum_{\text{tested}} e^{c g(Y)}
          \le O(1)\mathbb E\sum_{\text{small lists}}
                       e^{(c-1/7)|J(Y)|}=O(M_*).
$$

**Subdividing a long side.** Before the parallel cuts, each original positive side has the estimate of [614](614_exponential_prices_across_an_entire_vertical_facet.md#english). Its pure-mark argument works with $q$ in place of $1/2$ since 610 only needs a uniform positive probability. Added internal walls do not subdivide original positive sides. The remaining positive sides of ordinary cells and bands are exposed internal walls, covered above. Zero sides, including their final subdivisions, use the geometric runs on each real intersection line from [615](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#english). The real probability is at least $p$ and the pure-mark probability at most $p$. Use bounded multiplicity at each position, pay constant terms by the number of actual pieces and use $e^{a+b}-1\ge(e^a-1)+(e^b-1)$ for the remainder.

For a positive facet $F$ let $Y_F$ be its original end hull and $Y_i$ the end hulls after adding columns along it. A marked trace meeting $Y_i$ without meeting its end columns is a complete chord in $F$, apart from the carrier's own label. Indeed a marked edge transverse to the relative interior of $F$ would enter an adjacent open cell. The chord line has strictly opposite signs on the two columns. Thus it meets $Y_F$ and cannot have the same kind of contribution on any other subinterval. These are contacts of actual traces since there are no interior free ends. Hence after the end columns and a constant charge the remaining lists are disjoint sublists of the original one. Each column is used at most twice, and added columns are ends of the new shots. Apply convexity to separate the charges and the preceding superadditivity for the disjoint ones. This proves the second estimate. Sides here are those of each individual output cell.

Finally a pure mark entering $K_Q^\circ$ gives a complete plane section of the original cell. The connected union of its corner columns and successive panels must meet that triangle, as in 615. Thus $g_Q$ is bounded by the sum of at most four panel charges, proving the first estimate.
