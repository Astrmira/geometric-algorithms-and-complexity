# 1177　相交元组的次数不能普遍降低，低直线穿越也不自动控制三角截面

2026-12-24 UTC · [公共开点的上界](1175_overlay_size_from_line_stabbing_by_paying_for_one_face_per_two_dimensions.md#main) · [开直线穿越](1169_remembering_ancestor_sections_gives_polylogarithmic_line_stabbing_in_every_fixed_dimension.md#main) · [未切截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　每两维一份规模的下界

对每个固定 $d\ge2$，设 $b=\lfloor d/2\rfloor$。任意充分大的 $N$ 都有 $b$ 份同一立方体上的单形划分，每份大小 $O_d(N)$，任一直线只穿过其中 $O_d(\log N)$ 个开单形，而公共开点元组至少有 $c_d N^b$ 个。所以上一篇式 (1) 中 $N$ 的次数不能减去一个固定正数，即使允许另乘固定对数次幂。

先在正方形内部严格放入一只 $N$ 边凸多边形 $A$。可用 $O(N)$ 个闭三角形同时剖分正方形内的 $A$ 和它的外部，每条直线至多遇 $O(\log N)$ 个开三角形。为完整起见，以下给出这一简单情形的构造。

<a id="polygon"></a>

## 2　平面内的两侧

将凸多边形每隔一个顶点删除一个，相邻顶点不同时删除，直到只剩常数个。一步的差集是各被删顶点和左右邻点组成的三角形，开部两两不交。任一直线在新旧凸体的差中至多有两个连通段。各角除去新体后互不相交，只会在新体上有公共点。因此直线至多进两个开三角形。内侧共 $N-2$ 个三角形。

为处理外侧，将原点放在 $A$ 的内部，对极多边形也这样删除。预留至多十二个点使它们的凸包仍含原点为内点，例如取内包原点的小三角形，再对其顶点作 Carathéodory 展开。每次从未保护点中取一个常比例的不相邻集，余下常数个点就停。取极后每步是同时放宽若干不相邻的边。去除一个不等式只在对应边外增加一只三角形，另外两条边来自原来的相邻边。若旧体外一点同时违反两道删除的不等式，极多边形上相应的严格上侧顶点形成连通链，与不相邻性矛盾。新增三角形去掉旧体后互不相交，故仍每层至多两次开穿越。最外面只需常数只三角形。将各块限制到正方形后单形化只乘常数，内侧不必再切。这里的极体一直有界，故没有平行外边造成的无界增量。

<a id="product"></a>

## 3　独立坐标对

将立方体 $[0,1]^d$ 按互不相交的 $b$ 对坐标分开，奇数维剩下一个区间。在第 $i$ 份划分中，只对第 $i$ 对坐标的正方形作上一节的剖分。与余下整个立方体取积。每块是一个面数有维数常数界的体，切成常数只单形。直线投影到该坐标对是直线或点。只有进入平面三角形开部的投影才可能给一次高维开命中。因此每份划分都有所说的规模和开穿越界。

每对坐标独立挑一只内侧开三角形，它们的积（必要时再乘一个开区间）是非空开集。去掉所有单形墙后仍有一点。它确定一个元组，且不同选择的元组不可能相同，因为每只满维单形只能属于本族的一只三角形积。故下界至少为 $(N-2)^b$。$\square$

<a id="inside"></a>

## 4　低直线穿越和很小的截面边数仍不够

对任意固定 $d\ge3$，用一个三角形代替正方形作第 2 节的外框，把各三角形与 $[0,1]^{d-2}$ 取积后切成单形。只指定三角形的三张侧面为旧面。取余下 $d-2$ 个坐标为固定内点的二维仿射平面，原体在其上恰截出一个三角形，完全避开其他面。对一般的固定内点，截面不包含在任何单形墙中，必进入每只内侧三角形积中至少一个开单形。因此
$$
       v(P\cap\Pi)=3,\qquad
       \sup_{\text{直线 }L}\#\{\Delta^\circ\cap L\ne\varnothing\}
                         =O_d(\log N),\qquad
       \#\{\Delta:\Delta^\circ\cap\Pi\ne\varnothing\}\ge N-2 .
$$

这个例子针对的是由两项数量直接推出第三项的做法。整个输入凸体只有常数张面，当然可以另找一份常数规模的划分。它没有否定 1173 的存在性条件。

<a id="english"></a>

## English proof

Inside a square put an $N$-gon. Remove independent vertices in layers to triangulate its interior. Apply the dual operation to triangulate the exterior within the frame. Each layer contributes at most two open hits per line, and there are logarithmically many layers.

Use one independent square coordinate pair for each family. Extend its triangles by the remaining cube and triangulate each product at constant cost. Each family has linear size and logarithmic line cost. Every choice of one interior triangle per pair has a product with nonempty interior, giving at least $(N-2)^{\lfloor d/2\rfloor}$ different tuples. Using a triangular frame instead gives a plane with triangular section avoiding all nondesignated facets but meeting linearly many open simplices. The example concerns the information provided by line bounds on a given partition, not the existence of a better partition.
