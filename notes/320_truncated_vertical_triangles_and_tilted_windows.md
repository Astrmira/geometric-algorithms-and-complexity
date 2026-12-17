# 320　截短的竖直三角形与倾斜窗口，按实际三元组计数

2026-12-17 · [English proof](#english) · [投影计数的上界](319_lifting_cuttings_through_parallel_windows.md#main) · [普通竖直分解](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [不分方向的相交对上界](232_sharp_cost_estimation_from_intersections_and_switches.md#sandwich)

<a id="main"></a>

## 1　允许板片在各自的高度开始和结束

取三维空间中 $n$ 张有标号的闭三角形，指定一个方向作为竖直。分为两类。

- $V$ 的支撑平面平行于这个方向。板片可任意截短，每条竖线与之相交于闭区间、点或空集。
- $W$ 的每张三角形是其平面投影上的仿射高度图。不要求水平，也不要求平行。

记 $I$ 为 $W$ 内部相交的无序对数，**不包括** $V$ 内的对和跨类对。记 $m_{VVW}$ 为有真实公共点且由两张 $V$ 和一张 $W$ 组成的无序三元组数。均按闭集计。

**定理 1。** 对 $1\le r\le n$，写 $p=r/n$。有单形 $1/r$-切割，规模为
$$
              \boxed{\displaystyle
             O\left((r+p^2 I)^2+p^3m_{VVW}\right).}               \tag{1}
$$
在 $r=n$ 时可使每个开内部零冲突。因而只要
$$
                             p I=O(n) ,                           \tag{2}
$$
就有手册要求的 $O(r^2+p^3m)$。不限制 $V$ 内及两类之间的相交对数。特别地，**每个输入或为竖直三角形，或为水平三角形时，第 7 问在三维的这个子族上对所有 $r$ 成立**。水平三角形即使同高重叠也可先分到不同高度，见 §5。无需 [319](319_lifting_cuttings_through_parallel_windows.md#main) 的投影三元组条件。平行窗口的情形由仿射变换得到，只须窗口平面横截指定方向。

这里有一个区别。只看 $W$ 的每对真实交线并将其投影都列出，仍可能超过手册预算。对于 $V$ 却不用画一条内部交线的完整投影。固定底面点后，两个高度区间同时进入的空隙数由真实三元组控制。

<a id="gaps"></a>

## 2　由相邻两张图界出的开集

先取保持上述类型的一般位置，外框用大三角形乘有界高度区间。上下外壁作为永久图。给任意子样，设其中两类大小为 $v,w$，第二类的真交对数为 $i$，相应的真三元组数为 $t$。先证明能作内部零冲突的分割，复杂度为
$$
                 O\left((1+v+w+i)^2+t\right).                    \tag{3}
$$

对两张不同的图 $A,B$，用 $P_A,P_B$ 表示底多边形，$h_A,h_B$ 表示高度。取外框底内部中以下开集
$$
 D_{AB}=\{x\in\operatorname{int}P_A\cap\operatorname{int}P_B:
                     h_A(x)<h_B(x)\}
       \ \setminus\!
       \bigcup_{C\ne A,B}
          \{x\in P_C:h_A(x)\le h_C(x)\le h_B(x)\}.                 \tag{4}
$$
只用样本的 $W$ 和永久图。开集可有孔且不连通。在普通底点处，竖线上按高度排序后所有相邻对都恰好出现。考虑
$$
             x\in D_{AB},\qquad h_A(x)<z<h_B(x).                  \tag{5}
$$
这些空间开集互不相交，合在一起含外框的稠密子集。在其中已无任何入样的 $W$。

**边界总量。** 所有 $D_{AB}$ 的实际边界线段和顶点合计 $O((1+w+i)^2)$。确实，投影所有图的原边和每对图的真实交段，连同框边共 $O(1+w+i)$ 条。在它们的平面排列里，过一条普通开边，只会插入或删去一张图，或交换一对相邻的图。只有常数个相邻对在该位置开始、结束或被等高阻断。故每条排列小边只承载常数个实际边界。顶点处也只涉及常数次局部变化。一般位置允许同一张图的角点、真交段在原边的终点、三图共点等必然关联，局部次数仍为常数。若别的高度发生变化而 $A,B$ 的空隙不受影响，不在该空隙中画线或标点。这样的排列只用于计数。

## 3　先把板片裁进每个空隙，最后才三角化

在 $D_{AB}$ 中，对每张入样板片 $F$ 画线段迹
$$
        x\in D_{AB}\cap\pi F,\qquad
        F_x\cap(h_A(x),h_B(x))\ne\varnothing,                     \tag{6}
$$
其中 $F_x$ 为板片在 $x$ 上的高度区间。取闭包以便分割。未裁到 $D_{AB}$ 前这是凸集的线性投影，故在 $\pi F$ 上是一段，允许端点开闭。一般位置下忽略空迹，非空迹的内部点稠密。

**单张板片。** 沿 $\pi F$ 扫描。图的有序名单只有 $O(1+w+i)$ 处更新，每次只涉及常数个相邻对。同时 $F_x$ 的上下端各由常数段仿射函数给出，与各图高度比较只有 $O(1+w)$ 处改变。一个端点跨过一张图只改变至多两个相邻空隙与 $F_x$ 的相交状态。初始至多 $w+1$ 个空隙。因此这张板片在全部开集内的迹段数（含边界接触的分点）为 $O(1+w+i)$。这里不在名单更新时把所有未受影响的迹段一起截断。

**两张板片。** 两条投影至多一个交点 $x$。设两个高度区间为 $L,L'$。若它们分离，至多一个开空隙能同时遇到两者。若它们相交，每个同时遇两者的开空隙都遇到 $L\cap L'$，由直线上区间的两两相交性可见。故同时进入的开空隙数至多
$$
                     1+\#\{C:x\in P_C,\ h_C(x)\in L\cap L'\}.
                                                                    \tag{7}
$$
永久图在板片之外。每个加项都来自两板片与图的**真实公共点**。一般位置保证投影交点不在开集边界。于是不同迹的横穿数合计 $O(v^2+t)$，包括高度不交的板片。

在每个 $D_{AB}$ 内将 (6) 的迹在相遇处拆开。总平面图规模由以上三项相加给出，满足 (3)。取一个固定的一般平面方向，从实际边界和迹图的每个顶点沿正反方向在开集内延伸到首次遇边或迹为止。只取实际转角、端点、分支及横穿，不使用辅助计数排列中的直行分点。使用有孔平面域的通常梯形分解，新增边数按顶点线性计。每个开梯形或开三角形升到 (5) 给出常数复杂度的凸多面体，按固定顶点次序三角化。所有开内部避开样本，闭包覆盖外框。得到 (3)。

<a id="stable"></a>

## 4　为何删样不必保住整张上下次序表

**引理。** 对每只实际梯形的升起块，只须保留常数个入样标签，删去其余任意入样标签后，仍有同一梯形、同一上下图、同一升起块及其确定性剖分。

**证明。** 保留 $A,B$。此时 (4) 只会扩张。在旧开集内部，保留的板片迹不会变化，其未裁线段只由 $F,A,B$ 决定。删去图不会在旧开集内部生成边界。再保留以下标签。

1. 梯形的两条阻挡边各自的标签。若为板片迹，保留这张板片。若为开集边界，保留产生该边的排除项 $C$，或只需 $A,B$ 和外壁。
2. 产生左右截线的源顶点及其所需的局部支撑。由 (4)，边界源点来自 $A,B$ 的定义域和等高线，或常数个排除多边形的角点与交点。由 (6)，其余源点是迹端点、迹与实际边界的交点、两迹的交点。保留这些相应标签。若源点恰有多个必然关联，保留整个局部关联，仍只需常数个标签。

每个保留的边界段，一侧原来就在开集内，另一侧仍被保留的不等式阻挡。源点附近原来有的空扇区仍空，决定转角或端点的非空扇区和迹仍在。原截线不会提前停止，原终点的阻挡仍在。扩大开集后，外面可能出现新的源点，但一般横坐标在旧梯形两侧之间的新截线若从外面进入，必先遇保留的上下阻挡边。旧梯形开内部也不会出现新源点。因而梯形不变。使用同一确定性剖分规则即得结论。$\square$

各标签以概率 $p$ 独立入样。第二类交对数 $i$ 满足
$$
              \mathbb E i^2=O(p^2 I+p^3 n I+p^4 I^2).
$$
分别数同一条边、共一端的两条边、四端不同的两条边。另有 $\mathbb E t=p^3m_{VVW}$，$\mathbb E(1+v+w)^2=O(r^2)$。因 $r\ge1$，有 $p^3 n I=r p^2 I$。在入样率 $p$ 和 $p/2$，(3) 的期望都至多 (1) 的常数倍。

对大样本再独立减半。引理给每只四面体常数的存留概率。反向已知小样本，每个未入小样本的标签以至少 $p/2$ 的概率独立补回。一只小样本四面体若也在大样本中，则它开内部的原冲突标签一个都不能补回。以 $l_\sigma$ 表示冲突数，得
$$
 \mathbb E\#\{\sigma:p l_\sigma\ge u\}
       \le C e^{-u/2}\left((r+p^2 I)^2+p^3m_{VVW}\right).
$$
按三次矩积分，再将超标四面体用实际冲突的支撑平面补切，见 [151 §4](151_handbook47_cuttings_and_exact_subdivisions.md#sparse)，即得 (1)。在 $p=1$ 时直接用 (3)。

## 5　极限及限制

保持 $V$ 竖直、$W$ 非竖直作一般扰动。可以先固定投影框及高度范围，将竖直支撑线、各板片顶点在相应竖直面内的位置、各图的底三角形和仿射高度作独立小扰动。除由共享标签所强制的局部关系外，避免额外共线、共点和相同截线坐标。有限个原来空交的标签组在小扰动下仍为空交，故 $I,m_{VVW}$ 均不增。由 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 取极限并补框外。若 $W$ 水平，先分开同高窗口，再作足够小扰动保持两两不交，故可用 $I=0$。对同一族内的不同标签均保留原计数。证毕。$\square$

**适用边界。** 若根本没有竖直输入，$I$ 就会数全部真交对。此时 (1) 不会优于只用总对数的 [232](232_sharp_cost_estimation_from_intersections_and_switches.md#sandwich)。即使有很多竖直板片，本篇仍可能为两张斜图的投影交线与其他投影的穿越付费。这正是没有从此处推出一般结论的原因。

[有限核验](../experiments/verify_truncated_plate_gaps.py)对 26,136 个区间和高度表组合检查 (7)，另检查 13,345 个横截区间以及 157,904 只带孔平面域梯形的 1,383,182 次保留。只留阻挡边、不保留来源时有 111,886 只梯形未能保留。平面试验固定上下图，直接给出排除三角形及裁前板片迹，不替代一般位置和三维论证。

<a id="english"></a>

# Truncated vertical triangles and tilted windows

Fix a vertical direction. Let $V$ consist of triangles in vertical planes and let $W$ consist of all other triangles, viewed as graphs of affine functions over their projected triangles. Put $n=|V|+|W|$, let $I$ count intersecting pairs within $W$ only and let $m_{VVW}$ count actual intersecting triples with two members of $V$ and one of $W$. All counts use labels and closed sets.

**Theorem.** For $p=r/n$ there is a simplicial $1/r$-cutting of size (1), with zero open-interior conflicts possible at $r=n$. Thus $pI=O(n)$ suffices for the desired Handbook bound regardless of how many pairs meet within $V$ or across the classes. Horizontal windows admit the bound even with ties. No projected triple assumption is needed.

**Exact construction.** Work in generic position preserving the two types in a large triangular prism, with its bottom and top as permanent graphs. For any subsample write $v,w,i,t$ for its counts of vertical triangles, graphs, intersecting graph pairs and actual triples of type $VVW$. For two graphs $A,B$ form the open set (4) where both domains contain the base point in their interiors, $h_A<h_B$, and no other sampled graph is present in the closed height interval. These domains may have holes. The open regions (5) are disjoint and cover a dense subset.

The aggregate boundary size of the domains is $O((1+w+i)^2)$. Project the original graph edges and all genuine graph intersection segments. Across a regular edge of this auxiliary arrangement the ordered list changes by the insertion or deletion of one graph or by swapping two consecutive graphs. Only constantly many consecutive pairs can start, end or be blocked by equality there. The same bounded local count holds at vertices in generic position, including forced incidences at graph corners, ends of intersection segments and triple points. Do not mark extraneous straight-through vertices or edges on unaffected domains.

In each domain draw the traces (6) of the sampled vertical triangles. Before clipping to the domain a trace is an interval on a line by convexity. For one triangle, sweep along that line. The ordered list has $O(1+w+i)$ changes, each affecting only constantly many gaps. The top and bottom of the vertical fiber have a constant number of affine pieces and each crosses each graph at most constantly often. Crossing a graph affects at most two gaps. Starting with at most $w+1$ gaps, this gives $O(1+w+i)$ trace pieces and boundary incidences in all domains together.

For two triangles there is at most one projected crossing. At that location two disjoint height intervals can meet at most one common open gap. For intersecting intervals, each common open gap also meets their intersection by the interval Helly property. Hence the number of common gaps is at most (7). Every extra term is an actual triple with a graph. Thus all trace crossings cost $O(v^2+t)$. Split traces at crossings and trapezoidize the resulting planar domains using rays from actual vertices, in a fixed generic planar direction. The total size satisfies (3). Lift each open trapezoid between its two graphs and triangulate its constant-complexity convex closure deterministically. Open interiors avoid the subsample.

**Deletion.** Keep $A,B$. The domain (4) can only expand, and in the old domain any retained trace is unchanged. Keep the labels defining the two blocking edges of a trapezoid, either a vertical triangle, a domain or equality constraint of $A,B$, or the graph supplying an excluded polygon. Also keep the labels defining the two ray sources. These are corners or crossings of actual boundaries, trace ends, trace-boundary contacts or trace crossings. Keep all forced local incidences there, a bounded number. The old open sectors remain empty of obstructions, and the retained constraints still block the adjacent excluded sides. Thus the sources remain vertices and the original rays still stop at the same points. New vertices outside the old domain cannot send a ray into the trapezoid through the retained blocking edges. No new vertex can arise in its interior. This proves survival of the trapezoid, lift and deterministic triangulation given a constant number of retained labels.

**Sampling.** Take each label with probability $p$. The second moment of $i$ is $O(p^2 I+p^3nI+p^4 I^2)$ by separating identical pairs, pairs sharing one label and pairs with four labels. Also $\mathbb E t=p^3m_{VVW}$. Thus (3) has expectation bounded by the order in (1) at rates $p$ and $p/2$. Thin by half. Each actual tetrahedron survives with probability bounded below by a constant. Conversely, conditional on the smaller sample, restoration is independent with probability at least $p/2$. A tetrahedron common to both samples must avoid restoration of every one of its open-interior conflicts. This proves the displayed exponential tail in §4. Integrate for the third moment and refine heavy tetrahedra using ordinary hyperplane cuttings. At $p=1$ use the exact construction directly.

Perturb preserving verticality in $V$ and the graph property in $W$, avoiding accidental extra incidences and ties. All empty intersections persist by compactness. Pass to full-dimensional limits inside the common frame and complete the exterior as in 151 §3. For horizontal windows first separate all heights and then keep the windows pairwise disjoint in the perturbation. This allows $I=0$. The same holds for mutually parallel planes transverse to the chosen direction by an affine change of coordinates. $\square$
