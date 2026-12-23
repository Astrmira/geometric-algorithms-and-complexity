# 1110　完整上层的切割费用不再把真折线数乘上原边负担

2026-12-23 UTC · [全局切片费用](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#main) · [一次性费用](1086_cutting_arbitrary_disjoint_wide_roof_layers_at_the_target_cost.md#account) · [原边指数矩](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#main) · [出口选行](1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md#floor) · [English proof](#english)

<a id="main"></a>

## 1　互不重叠的任意选择

在 1106 的条件下，任取完整层 $Y_K=[V_K,U]$，仍要求至少两行，开部在实际空间两两不交。用

* $h_K$ 记真行数；
* $a_K$ 记进入开层的非真面权和；
* $I_K$ 记在开层中实际相交的非真标号对权积和；
* $d_K=\omega(V_K)$ 记实际接触原四角图的非真面权和。

$N=r^2+mp^3$，所有期望包括原资料和允许的选择。原一般位置和标记规则不变。称分割满足配额，若开内部至多遇到 $1/p$ 张原输入并避开 $L$，且各开内部互不相交。

**定理 1。** 全部这些层的正体积有满足配额的四面体分割，期望总数为
$$
      \boxed{\displaystyle O\left(
       N+\mathbb E\sum_K(h_K+a_K+I_K+d_K^2)\right).}             \tag{1}
$$
主项按真行、实际片和实际交对的次数线性计费。原底图仍有一项平方费用。此式不把 $a_K$ 或 $h_K$ 乘 $x_K$，也没有就 $I_K$ 对同一对在不同 $K$ 内的重复作假设。

<a id="incidence"></a>

## 2　从子层回到原层

作 1109 的选行，记拼接图为 $F_K$。分为上部各 $Y_J=[V_J,U]$ 和内层 $Z_K=[V_K,F_K]$。$Y_J$ 的单格情形没有体积，略去。每只所用区域再沿自己下图的对角线竖切成至多两个凸父体。这是因上图凹，下图在一半上仿射。区域的开部不能在接缝上彼此重叠。每个下图的内部对角线只用于自己的一层。

**引理 2。** 对所有上部子层，定义 $a_J,I_J$ 同第 1 节。令 $C_K$ 计非真片在原真折线上的实际命中权和，计入原蓝端。则
$$
                \sum_J a_J\le C(a_K+C_K+x_K),\qquad
                \sum_J I_J\le2I_K,\qquad
                \mathbb E\sum_K C_K=O(N).                       \tag{2}
$$

**证明。** 第一式也可以用下面的直线论证的平面版本。这里直接沿真实上沿计。所有有原边入子层的标号按 1109 式 (2) 合计至多 $C x_K$。扣除这些，进入 $Y_J^\circ$ 的实际片在本段上方必到达 $U$。从一次命中看其支撑高度 $H$，$V_J$ 在该处有一个取等的仿射上支撑 $l$。因 $H>l$，四角中至少一个满足 $H>l$。走向该角，全程 $H>l\ge V_J$，到角以前要么遇实际原边，要么遇到 $U$。该角在上沿，不可能以严格较高的值仍留在层内。

同一实际片与整只 $K$ 的上沿相交，在每个真行内是单个直段或空。整份截迹是若干条链。每个连接或终止在蓝线上的位置按 $C_K$ 计。还须检查没有碰蓝线而孤立在某一行的截段。若有一端是实际原边，按 $x_K$ 计，每边与凹上沿至多两交。否则是两条红侧间的弦，同一标号至多两条，因为在固定的红侧线上上沿减 $H$ 为凹函数，一般位置排除取等区间。这个标号由 $a_K$ 计。边界孤立接触由一般位置排除，或已在所述端点项中。每一只原行只属于一个 $J$。得到第一式。

对一对固定标号，在其实际交线段上取参数。投影在原开四边形内、点严格低于 $U$ 的部分是区间。再要求高度严格高于 $F_K$，即从这段中扣去一个区间，因为 $F_K$ 凹。故上部至多有两个开分支。在任何新增分界上 $F_K=U$，开分支不能在这里从一只子层走进另一只。这就得到第二式，且只计开部相交的对。无需用真实片以外的延长线来收费。

最后，非真片与实际真折线相交给出真实三重交。不同 $K$ 的原单位在同一端不重复，某个实际点和固定真面侧别只能使用有界个这样的行扇区。给真标签乘上至少一的权，由全局三重交加权期望得第三式。$\square$

<a id="proof"></a>

## 3　各付一次的局部费用

在全部父体上一并应用 1034 定理 1，使用 1073 第 2 节对三批标记率的说明。$Y_K$ 避开全部标记原边。不同原层、层内分出的体和对角线两侧的体都符合全局不重叠要求。全局的原边切片、总权平方和真实三重交的期望为 $O(N)$。

上部子层 $Y_J$ 只须支付
$$
                      O(|J|+a_J+C_J+I_J)
$$
的局部费用。因为 $x_J\le4$，每只凸父体面数 $O(|J|)$，实际截面顶点数按 1086 式 (5) 为 $O(a_J+C_J)$。该式用到的支撑变化只能在上图真折线上出现；下图对角线、投影侧边和实际三角形自己的边只给常数处附加变化。作内缩极限时按同一真折线和实际标号逐个取极限，原闭真折线上的横交最多常数重，故仍成立。$C_J$ 合计至多 $2C_K$。于是 (2) 和 1106 支付全部上部项。

仅当 $B_K$ 非空时才须处理内层。每个内层凸父体面数 $O(1+x_K)$，进入的原边量至多 $x_K$，故 1034 的面数项合计期望为 $O(N)$，用的是 1106 的固定次矩以及 $x_K$ 在这些层上有绝对正常数下界。截面顶点总权直接按 $O((1+x_K)a_K^0)$ 计，$a_K^0$ 用 1109 式 (4)。实际相交对最多 $2I_K$，因为只有两只凸父体。代入 1034 得 (1)。$\square$

<a id="sharper"></a>

## 4　原底图的一项

若要保留更细的估计，可以把 (1) 中的 $d_K^2$ 换成
$$
             {\bf1}_{B_K\ne\varnothing}(1+x_K)
                  \min\{a_K,d_K\}.
$$
因为内层开部在原开层内，1109 式 (3) 可先同 $a_K$ 取小。特别若不产生新增分界，证明本身没有收取原底图费用。这里仍保留 $I_K$。

<a id="english"></a>

## English proof

Use the exits of Note 1109 to form a concave joined graph $F_K$ above the original bottom. Subdivide into upper intervals and the inner region below this graph, cutting each along its own lower diagonal. Apply Note 1034 once to the whole list of convex parents.

Upper intervals have rim load at most four. Their entering labels can be counted on the true roof, apart from actual rim hits. An isolated trace within one row either has an actual rim endpoint or spans the red sides. There are at most two spanning traces per label by concavity on a red side. Other traces use actual fold contacts. Each pair intersects the upper part in at most two intervals, since along its actual line one removes a superlevel interval of the concave joined graph. No such interval crosses a new divider. This gives (2). Actual fold contacts are weighted true triples.

Only layers with a full group of exits have an inner region. Its facet count is $O(1+x_K)$, so the facet term is summable by Note 1106. The section-vertex and label terms cost $O((1+x_K)a_K^0)$, paid by Note 1109. Pair costs have multiplicity at most two here. This proves (1) without multiplying the number of roof folds or entering triangles by the rim load.
