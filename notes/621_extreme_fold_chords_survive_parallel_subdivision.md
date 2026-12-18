# 621　平行细分后，一条位于整排边缘的真折线至少有一段仍在边缘

2026-12-18 · [English proof](#english) · [无内点的上下界](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [四角高度](328_linear_roof_filling_on_quadrangulated_disks.md#geometry)

<a id="main"></a>

## 1　先在一个多边形里看

凸多边形 $D$ 上给一个连续凹多面函数 $U$。在开部没有顶点，各真折线都是贯穿直弦，开弦两两不交。下界可翻转使用。标出边界上全部拐角、共用折线端点，并可另加分点。设标记数 $d\ge3$，每个标记只入射常数条折线。用边指相邻标记间的直段。未标分点的单个折线端点仍可落在开边上。

取 $U$ 的极大开仿射片，在闭包上讨论其边。一片为**常规片**，若它没有任何边界标记，且为一只四边形，两条相对边为真折线，另外两边在 $D$ 的边界上。其余片称特殊片。称邻接特殊片的真折线为外缘。特别地，经过标记的折线为外缘。

**引理 1。** 特殊片数、特殊片的总边数和外缘数均为 $O(d)$。所有常规片按共用折线接成长排。每排是一个凸四边形，两侧在 $D$ 的两条开边上，两端是不同的外缘。

**证明。** 用一片一个节点、一道开折线一条边。逐弦切开凸多边形，得树。一个叶片必有拐角。否则除唯一的弦以外，所有边界都在一条直边上，不能有面积。含标记的片的总数是 $O(d)$，按局部入射计。度数至少三的节点总度数是叶数的至多三倍，按树的度数和公式即得。没有标记且度为二的片是常规片，两弦不共端，另两段在原边界上。无弦时只有一个特殊片。每片沿边界的直段数至多是弦数加所含标记数再加一，得到全部计数。

常规片所在的每个极大路径从特殊片到另一特殊片。两片经一弦相接时，端点所用的两条开边不变。故并起来恰为两条终端弦之间的闭四边形。$\square$

<a id="parallel"></a>

## 2　允许升高其他仿射片

现在 $D$ 的开部为
$$
          a<x<b,\qquad d_-(x)<y<d_+(x),
$$
$d_\pm$ 都仿射，允许在一端合为一点。设各真折线沿 $x$ 严格单调。按任意多个内部横标切成小梯形。各小梯形均保留所含旧标记和自身拐角，允许加标记。各有一份上述类型的屋面，可以在旧屋面以上，也不要求相邻小梯形的新屋面整体拼合。

取一条旧外缘 $f$ 和它的一个旧特殊邻片 $P$。要求在每个小梯形内，若 $P$ 与其开部有正面积相交，则在相交部分原仿射式仍是一整片，截入开部的原折线边还是真折线。这里的整片是指这份交的闭包恰为一片的闭包。只对 $P$ 及其折线边提出要求。

**引理 2。** 在某只小梯形中，$f$ 至少有一段开子弦是新外缘。可要求这是一条完整的小梯形折线。

**证明。** 看 $f$ 实际横穿的连续各小梯形。在每一只里，邻接它的 $P$ 部分仍是一片。若全部常规，每片有一条与 $f$ 相对的新折线，其余两边分别在该段 $f$ 两端所在的小梯形边上。

在 $f$ 穿过的每道内部切口上，两边的 $P$ 部分有完全相同的截段。一端是 $f$ 上的点。另一端在切口的开部，否则本片含有小梯形拐角。因它是 $P$ 的边界点，在 $D$ 内部，只能是 $P$ 的另一条原折线上的一点。这条原折线在那里直通并在两边都是与 $f$ 相对的边。把所有这些四边形沿公共截段合回去，便得一只四边形。

在两只最外小梯形中，$f$ 的外端点落在 $D$ 的边界。若它恰也在某道内部切口上，则为新拐角，已经矛盾。否则该端的整段侧边在 $D$ 的边界上，既不含旧标记，也不可能再向旁边的小梯形通出。因此所得四边形已经用尽 $P$。严格说，它的每条边都是 $P$ 的支撑边，故 $P$ 不能越过其中任何一条。于是 $P$ 本来就是常规片，矛盾。单个小梯形的情形用最后一步即够。$\square$

<a id="hull"></a>

## 3　把外缘端点提高到真实高度

取三维凸多胞体 $Q$，投影为 $D$，上界为 $U$。用所有边界标记处的完整竖列、每条上外缘的两个真实上端点，及另外任意有限个在 $Q$ 中的点，作凸包 $K$，仍有 $\pi K=D$。则 $K$ 在特殊片上的上界正好是 $U$。确实该片的各顶点或者是标记，或者在某条外缘的端点上，逐顶点取凸包即可。

**引理 3。** 若生成点只取边界标记处的完整列和上、下各自外缘的本端点，则每排上方余部恰在四角上壳与 $U$ 之间，下方对称。

**证明。** 在所有特殊片上取 $U$，每排取四个真实上角的上凸壳，记拼成的函数为 $b$。逐片凹且不超过 $U$，沿每条终端弦两侧都等于 $U$。故跨弦仍凹。沿横过弦的一般直线看，左侧斜率在接点不小于 $U$ 的左斜率，右侧斜率不大于 $U$ 的右斜率。由极限得整体凹。各处 $b$ 都用真实上端生成，故不低于 $Q$ 的凸下界。所有额外下端点因而也在 $b$ 之下。全部上端生成点都已用到或落在 $b$ 上。由凸包的定义，$b$ 恰为所求上界。$\square$

允许把整个带格直接当作一排。它的两条零厚边上高度仿射，任一折线都不能在这两条边的开部结束，否则沿该边横过等值线会出现严格变坡。带格的一端要采用这项约定，还须排除在角点结束的折线。620 的带格角点来自直接墙与两真面收缩。若另一条真折线以此为端点就有三真面相交在直接墙上，除本边的关联外由一般位置排除。本边若在此为入射支撑，收缩时恰是本边与另一真面的横穿，额外真支撑仍不可能在场。这样所有弦只跨两条直接侧边，以两条零厚边代替终端弦即可。无折线时余部为空。

<a id="english"></a>

## English proof

Let $U$ be a concave polyhedral function on a convex polygon $D$, with no interior vertices. Its folds are straight chords with disjoint relative interiors. Mark the corners, all shared chord endpoints and any extra boundary points desired. Write $d$ for the number of marks and assume bounded incidence at each. Sides run between consecutive marks.

Call a maximal affine face regular if its closure contains no mark and is a quadrilateral with two opposite fold sides and the other two on the boundary. The other faces are special. An outer chord is a fold incident to a special face.

**Lemma 1.** The special faces, their total number of sides and the outer chords have size $O(d)$. Each maximal chain of regular faces forms a convex quadrilateral between two different outer chords with lateral sides on two open sides of $D$.

**Proof.** The dual graph with folds as edges is a tree, by adding one chord at a time. Each leaf contains a corner. The total degree at nodes of degree at least three is at most three times the number of leaves. Faces containing marks number $O(d)$ by local incidence. Every unmarked degree-two face has disjoint fold edges and two straight boundary parts, so is regular. Count boundary sides of each special face by its degree plus its marks plus one. This also covers the single-face case. A chain of regular faces uses the same two open sides throughout, giving the stated quadrilateral. $\square$

**Lemma 2.** Suppose the interior of $D$ is $a<x<b$, $d_-(x)<y<d_+(x)$ with affine $d_\pm$, possibly meeting at one end. All folds are strictly monotone in $x$. Subdivide by arbitrary constant-$x$ cuts. Each subtrapezoid keeps the old marks in it, marks its own corners and may add marks. It carries a new roof of the same type. For an outer chord $f$ fix an incident special face $P$. Assume that in each subtrapezoid meeting its interior, the clipped face $P$ remains exactly one whole face and its old fold edges crossing the interior are still folds. Then some complete fragment of $f$ is an outer chord of a subtrapezoid.

**Proof.** Consider the consecutive subtrapezoids crossed by $f$. If every clipped neighbor on the $P$ side were regular, each would have an opposite fold and two lateral sides through the ends of the fragment. Across any intermediate cut crossed by $f$, the two pieces of $P$ have the very same interval on the cut. Its other endpoint is internal to the cut, since a corner is marked. It is on another original fold edge of $P$ that runs straight through this point. Hence the opposite folds agree through the cut. Gluing gives a quadrilateral. At either end the original endpoint of $f$ cannot be on an internal cut since that would be a marked corner. The whole lateral side there lies on the old boundary with no old mark. The four sides so obtained support $P$, so the quadrilateral exhausts $P$. This contradicts specialness, also when there was just one fragment. $\square$

**Lemma 3.** For a convex three-dimensional cell over $D$, apply the definitions to each roof separately, reversing the lower one. Form the hull of all marked fibers together with the upper endpoints of upper outer chords and the lower endpoints of lower outer chords. Its upper height is $U$ on special faces and the upper hull of the four true corners on each chain. The reverse statement holds below.

**Proof.** The vertices of special faces are marks or outer endpoints. The function specified in the claim is concave on each piece, is at most $U$ and agrees with it across the separating chords. On a transverse line the left slope there is at least the old left slope and the right slope is at most the old right slope. This proves concavity by taking limits. Its values are generated by true upper points, so it lies above the convex lower height and therefore above all lower generators. It contains every upper generator on its graph and hence is exactly the upper height of the hull. $\square$

A band of 620 may be treated as one chain with its zero-thickness sides as ends. Height on such a side is affine, which excludes a transverse fold endpoint in its interior. At its corner a further fold would require a triple on a direct wall. Genericity excludes this, including the case of the supporting input edge meeting a second true face there, when a third true support is unavailable. All folds therefore join the two positive sides. The same four-corner conclusion holds, with empty remainder on an affine roof.
