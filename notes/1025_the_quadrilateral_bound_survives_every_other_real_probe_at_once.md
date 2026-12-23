# 1025　把其他探测面全部画入，链数仍由同一总预算控制

2026-12-23 UTC · [外角公式](1024_exterior_angles_and_maximal_quadrilaterals_on_a_probe_plate.md#turn) · [实际交段](986_traces_and_probe_intersections_after_synchronous_interpolation.md#count) · [原始名单](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一张面上允许有多条横穿的交段

取 1024 的两个开层。固定原图册后，任取非真标签集 $B$。先对其作足够小的同时一般扰动，固定图册和 $R$ 不动。记
$$
 \begin{split}
     b_T&=\#\{i\in B:T_i\text{ 遇 }1024\text{ 定义的三列凸包}\},\\
     D(B)&=\sum_{i\in B}d_i+|B|^2+
          \#\{\text{有真实公共点的三元组，来自 }B\cup R,\text{ 至少一个来自 }B\}
                       +\sum_T b_T^2 .
 \end{split}                                                        \tag{1}
$$
式右端可全在扰动前计算。这里的三列凸包是红三角形三根 $[a,U]$ 列的凸包。

**定理 1。** 在每张 $T_i,\ i\in B$ 上保留 1024 的全部红分片，并把其余 $T_j,\ j\in B$ 在其中的真实交段全部画入。允许增加总数 $O(D(B))$ 的片内分隔。下述结论对这些图同时成立。

1. 总边数 $O(D(B))$ 的例外凸多边形以外，只剩总数 $O(D(B))$ 的四边形链。链内每片在一个红三角形上，相邻片的两岸都保持原交线，整条链合并为一只平面凸四边形。
2. 每条蓝岸从头至尾在一条真实的 $T_i\cap T_j$ 上，$j$ 可以是原真标签，也可以是另一张探测面。链内同一岸没有原端点、三重交或额外分隔的接点。不同探测面上的红线始终用原网。
3. 给定图册资料，若 $B$ 是各位条件独立、选择概率至多 $C\mu_i$ 的非真标签集，则
$$
                     \mathbb E D(B)=O_C(N),\qquad N=r^2+mp^3.       \tag{2}
$$

可直接取全部纯标记，也可再加一次或固定多次独立探测。若选取依赖于观察，前两条仍为确定性结论，只需另估 (1)。

<a id="extend"></a>

## 2　只延长实际截段在开部的端点

在每个旧凸多边形 $P_T$ 内，先把实际截段的端点、彼此交点以及它们在边界上的端点画出。若端点位于多边形开部，必来自 $T_i$ 与另一张三角形原边的交点。每一有序对全图只有常数个这种点，处在开部的点只落到一只 $P_T$ 中。向截段的外向延长方向接到第一道已有障碍，含其他截段、已画延长段或边界。按顺序补全，以原轮廓为止，每端只加一段。一般位置时接点不落在已有顶点。选取顺序不要求依赖失效次数。

由此所得每片都是凸多边形。一个直接证明是看每个截段两头补完后的直行线。沿任一旧开面附近，所有边界转角都不超过 $\pi$，原端点已变成直行点，新接点至少有一条线直通。也可取每个面的局部扇区完备化，赋予内蕴路径长度。最短路在每个扇区内都是直段，因为扇区凸；故整路投影直行，这排除同面有两个不同副本投到同一点，也给出平面凸性。此处完备化是有限个闭多边形的粘合，可先作相合三角化后沿障碍分开，因而紧且最短路存在。额外线不拿真实延长线以外的命中作实际交段收费。

<a id="special"></a>

## 3　新添哪些特殊角

边界上的每个接点都保留为顶点。若一道补线打到配对红边，在对岸也加同一分点，允许内角 $\pi$。共线分点计边，外角为零。将所有补线段及其端点、被打到的边的接点涉及的各角标为特殊。每次操作只产生常数个新出现的角，遇到此前的补线也一样。补线内部以后可能再有接点，按以后的各次操作支付。总数为 $O(|B|^2)$。

1024 的原特殊角不因加线而复制许多次。原红顶点和原面角避开新线。若需要区分新交段，取相对于**全部固定网格及输入支持**的一般扰动。其余新增特殊角只有以下几类。

* 两条探测交段在 $T_i$ 内真交，或探测交段遇到 $P_T$ 的真上界蓝边。这些是实际三重交。开部不交和一般位置使每份只支付常数个角。
* 探测交段到达 $T_i$ 的原边。一个有序对全图只有常数个这样的端点。
* 探测交段到达旧底边。两张探测面都碰到这只 $T$ 的三列凸包，由 $b_T^2$ 支付。

探测交段穿过开层内部的配对红边时，**不列入特殊角**。这里一共有四个角。按交段任一侧配对，两个外角之和恰为 $\pi$。同一三角形两边均为旧红边的角已在原表内。于是所有未标角都是红蓝交替角，而且外角总和为未标出现次数乘 $\pi/2$。应用 1024 式 (1)，有特殊角或不是四边形的多边形的总边数为 $O(D(B))$。此处只删有特殊角的**新片**和非四边形，不把一只旧例外片的每个子片都删掉。所有补线都只能出现在这些新例外片上。

沿红边合并其余四边形，1024 第 3 节的直线论证逐张探测面不变。交段每侧单独接回，每条链均有两个例外端。蓝岸直行，内部没有三重交。另一个探测面上的划分可能要求在岸上加更多点；下篇处理同时配对时的计数。$\square$

<a id="budget"></a>

## 4　取期望

给定原资料，$\mathbb E_B\sum_{i\in B}d_i\le C\sum_{i\notin R}\mu_i d_i$，由 1024 支付。$|B|$ 的二次矩受 $C'(1+(\sum_i\mu_i)^2)$ 控制。三重交按权积估计，真位的 $\mu_i$ 至少为一，取全期望后至多 $O_C(mp^3)$。对每个 $T$，
$$
                      \mathbb E_B b_T^2\le C'(c_T+c_T^2)
$$
由 997 的指数矩可求和。极小扰动不增加任何预先不存在的闭接触。故得 (2)。$\square$

<a id="english"></a>

## English proof

On each probe plate draw every actual intersection with the other probes inside the old red sections. A segment ending in an open section ends on another input rim. There are only $O(|B|^2)$ such ends over the whole layout. Extend each one straight up to the first existing barrier, counting earlier extensions as barriers. Insert matching subdivision points across red edges. Each extension creates boundedly many new corner occurrences, including any straight subdivision points. Mark all occurrences on the artificial portions as special. Any later subdivision of an extension is charged to the later operation.

The resulting open faces have convex closures. To see this, complete a face by separating the incident sectors along its edges and vertices, for instance using a common triangulation first. Every sector is convex, since each new junction has a through line. Intrinsic shortest paths in this compact completion must be straight in every such local chart. Their images are straight throughout. This gives both injectivity and convexity.

Old exceptional corners persist with bounded multiplicity. Additional special corners arise only at actual triples, probe rim contacts, floor hits by two probes in the same three-fibre hull, or the extensions already charged. Their total number is $O(D(B))$. At an ordinary crossing of a red seam by another probe's trace, there are four angles. Pair on each side of the trace. Each pair has exterior angles summing to $\pi$. Thus Note 1024 applies with the same angle identity even with straight subdivision points. Only the new polygons with special corners or size other than four, not all descendants of old exceptions, must be discarded. The rest glue through red sides into quadrilaterals with two straight actual banks and terminal exceptional neighbours.

For independent probes at conditional rates bounded by $C\mu_i$, use Note 1024 for the single-probe term, the global weight and triple budgets for the next two terms, and the second moment of a Bernoulli sum of mean at most $C c_T$ for the last term. This proves (2).
