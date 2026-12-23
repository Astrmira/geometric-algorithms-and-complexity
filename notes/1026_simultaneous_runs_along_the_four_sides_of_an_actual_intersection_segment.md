# 1026　沿一条真实交段同时固定四侧的邻居

2026-12-23 UTC · [同时画探测面](1025_the_quadrilateral_bound_survives_every_other_real_probe_at_once.md#main) · [双侧贯穿](940_counting_only_segments_crossing_a_whole_merge_from_side_to_side.md#budget) · [按实际交段加权](943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只在邻居发生变化时断开

仍用 1025 的固定图册及一般位置探测集 $B$，取其中不同的 $i,j$。将 $T_i\cap T_j$ 留在两端开层内的部分按开连通段列出。每段上有四个侧，在各自的探测面上对这条交段各取两侧。沿交段记录它依次穿过的红侧墙，按曲面副本区分。

**定理 1。** 有合计 $O(D(B))$ 个断点和分段，按全部探测面对合计。每段或者没有内部红侧横穿，或者满足以下全部条件。

1. 在 $i,j$ 的四个侧上分别有一条固定的 1025 四边形链，交段的本段是其一岸的一部分。每侧的另一岸标签固定，真实交段也固定。
2. 在本段的每道红侧墙上，从 $T_i\cap T_j$ 的交点沿这两个截线的四条射线走到下一个障碍，四个终点都按上述固定岸给出。障碍可为另一探测面或真上界。在到达前不遇旧底面、原边、补线或其他探测面。
3. 若两次横穿相继发生，其间只用**同一只红三角形**。四侧的四只小四边形均从前一道红墙连到后一道。四个终点之间的对应由所在的实际交直线给出，不依赖红墙的条数。

此处只在**当前交段**上分段，不将某一侧收到的分点强迫传至另一岸。故四边形本身仍可作整片处理。

<a id="proof"></a>

## 2　把四张区间表放在同一条直线上

按 1025 把每张探测面上的链合成凸四边形，保留全部例外片。在真实交段上，每个侧的区间内部互斥。把所有这些片的边端、真实交段端、实际三重交、人工补线的接点取并，按直线排序。每个边端只在常数条真实交线上，沿探测面原边和补线产生的接点也已按出现次数支付。段在开层内的端点可从这些边端读到。也可直接数，开层在交线上的截断发生在实际上界、探测面原端或一张底面处，底面处由 $\sum b_T^2$ 支付。故合计为 $O(D(B))$。

在这些断点间，四个侧各有固定一片。若有一侧是例外多边形，因其不跨红边，开段不会跨墙。若开段跨红墙，四侧都在链内。每侧的红边都从这一交点直连到它的另一岸。红竖带在上层是底弦与凹上沿之间的凸集，开层内同一交点只有一只这样的带。四边形内的红边开段没有其他截线打断，否则在 1025 的剖分中那里仍有一个顶点。终点是真实蓝岸，在链内不可能是补线。因而确实给出四个最近的障碍。

相继两个交点之间，空间交线的开段留在同一 $C_T$ 内。若漏过另一道墙，则该位置也是开层内真横穿，矛盾。交段在每侧都是该链蓝岸的一段，同一开 $C_T$ 内截得凸多边形。两个相继交点之间的那一小片在四侧都只能用这个 $T$，得第三条。$\square$

<a id="alignment"></a>

## 3　对齐一次不导致连锁分裂

一条被分段的交直线只承载两个探测面，每侧任意点最多落在一条开岸上。故可将分点同时传给四侧的**边界**，新边的总数仍为 $O(D(B))$。对每个凸多边形，从一只内点连到分过的侧边，所得三角片数也为 $O(D(B))$。这样能使交线上的三角网一致。此做法不要求把新分点用贯穿整个四边形的红弦接至对岸。

若改为把每个分点继续传至对岸，再沿下一交段向外传，还没有总次数的界。本篇在 985 的两张连续图册上证明。943 所用长列曲面若要直接采用本结论，还须在其分片的边界上另计断点，并核对未配对的红侧。

<a id="english"></a>

## English proof

Consider the portion of the intersection of two probe triangles inside the open layers. There are two sides in each plane. Independently merge the chains of Note 1025 and retain the exceptional polygons. Along each true intersection line take the union of their boundary endpoints, actual triple points, extension junctions and interval ends. The sides have disjoint relative interiors on each of the four lists. The total number of cuts is $O(D(B))$. Floor events, if counted separately, cost at most a constant times $\sum b_T^2$.

Between cuts all four incident polygons are fixed. An exceptional polygon lies in a single old triangle, so an interval crossing a red side has four incident chains. Each connects the line to a fixed other actual bank. At every red crossing the four corresponding red segments in the two probe planes are uninterrupted until those banks. Hence the four next obstacles are fixed by their labels along the entire interval. Between consecutive crossings the actual open segment lies in one old column, so all four quadrilaterals must continue through that same column.

Taking the union of boundary subdivision points on each line increases the total size by only a constant factor. Coning each resulting convex polygon from an interior point makes the triangulations agree along these intersections. This does not recursively send the subdivision points across the opposite banks.
