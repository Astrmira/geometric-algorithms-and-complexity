# 636　任意大小的完整矩形分支可以全部填完

2026-12-18 · [English proof](#english) · [余域中的真实段](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [保留九列以内的并](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [两端读数](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [沿红线拆回](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main)

<a id="main"></a>

## 1　矩形本身不限制高和宽

用 633 的取点版。称 629 长列曲面的一个连通分支为矩形分支，若它是 $w$ 个整列并排的 $h$ 行完整矩形，内部小边全部相配。边界小边全都外露，$h\ge2,\ w\ge1$。这里说的是整副小格的实际配对。平面投影中无关的重叠不算配对。

**定理 1。** 可以同时切完全部中间凸包和所有矩形分支上的余层，使用的闭四面体总数期望为
$$
                            O(r^2+mp^3).
$$
开内部两两不交，避开所有 $L$ 三角形，且每只开内部遇到原输入至多 $1/p=n/r$ 张。若在这套抽样下几乎必然只产生矩形分支，便得到该输入的手册第七问三维上界。没有假设整排内部所有换面次数之和在这个量级。

证明中最重要的是
$$
                \mathbb E\sum_{K} h_K \exp(c p u_K)=O(N),
                \qquad N=r^2+mp^3,                             \tag{1}
$$
其中 $K$ 遍历矩形分支，$u_K$ 只数有原边遇到从整个 $V_K$ 到 $U$ 的闭体的标签。这里必须有行数乘子 $h_K$。只按矩形计一次会在原边切入高面数的父体时丢失费用。

<a id="height"></a>

## 2　用每道内部横线的两端各读一次

对给定 $K$，记
$$
       Z_K=\{(x,z):x\in K,\ V_K(x)\le z\le U(x)\}.
$$
其中 $K$ 也表示其投影，由直通性投影无重叠。629 的式 (2) 使整个 $Z_K$ 落在各长列闭层的并内，故其原边名单里没有 $G$ 或 $R$。给每一道内部水平格线 $f$ 一份这个名单，横线按真实上高取空间直段。每个 $K$ 共 $h_K-1$ 份。

现在使用 634，以真面交段为轴，区间就取 $f$ 本身。不同记录在任一实际位置的覆盖次数有常数界，按局部入射计，跨红边时同一根真折线只延长，不分成许多记录。给小样本表增加以下记录。

* 在 633 表中，每个端线与红侧的交点 $v$ 给出一个位置，记它的真交线。在所有入射格中，另找原排的红侧经过 $v$ 且沿该侧在 $v$ 处有同一真折线的记录。
* 对每种这样的局部选择，列该排内每一份红侧包含 $v$ 的至多九个相邻列的并，并标明所用的一侧。位置仍在 $v$。每个 $v$ 只有常数个局部扇区，且一个次序位置只落入常数个长度至多九的区间。故新表的期望长度仍为 $O(N)$。

在 $f$ 每一端，矩形外侧的红小边外露。由 633 定理 2，保留常数张标记，可使端外被删单格列的这条端线仍被选，同时内侧原长列仍是小表允许的并。在两端同时做。这样在 $f$ 的左右端有两项小记录，给出整只矩形的四角。试两端哪一方向相对应，只有常数种选择。

说明为何四角和真实资料足够。$V_K$ 已由四角确定。由两项中的交线位置可知 $f$，在开线段附近所用上沿是真两面之低者。沿开矩形内部延续，真实上沿唯一。事实上它在每点都取在一张实际真面上，不遇真面原边；在普通两面交处是两者的较低者。没有内部三面点，因为每列内部无分支，列间接头若为三面点必有分点。两个满足条件的延续若在某点相等，在其邻域内也相等，因接点的入射支撑有限、非入射面与接点有正距离，且共同使用相同的局部规则。等值集又闭，故由连通性得到唯一性。闭端按连续取极限。也可在有限个候选真实面片中逐次延拓检查。读回时不需知道其余列的身份。

故给定大样本，每份记录都有常数概率能这样读出整个 $Z_K$ 和原边名单。所有内部横线数之和由矩形分支的边界小边数控制，期望为 $O(N)$。按 634 式 (1) 的零纯标记情形，及 $h_K\le2(h_K-1)$，得到 (1)。

<a id="whole"></a>

## 3　一张相交对的真实直段不能逃往另一个矩形

令
$$
    O_K=\{(x,z):x\in K^\circ,\ b(x)<z<U(x)\},
$$
其中 $b$ 是逐整列的终态高度。在矩形中它连续。确实相邻两列的整条红侧有相同的真实端高，沿这条边两侧都线性。两条蓝外边高度相等，即 $b=U$。在开矩形内 $b<U$。在每列的红侧开部，由真上沿严格换过一次斜率可知真高度严格高于端点弦。在列投影开部，两张可能的上壳三角片各用一条完整红侧和另一个角。上沿与该仿射片之差在三角片上凹且非负，在红侧内部为正，故在三角片开部为正。沿对角线，由真实折线横跨整列且斜率有严格变化，真上沿在此横截方向也严格高于两端连线。于是 $O_K$ 连通。

$O_K$ 是 632 的 $\Omega_R$ 的一整个连通分支。先看包含。各开列中显然。跨公共红侧时，严格在 $b,U$ 之间的点在两侧格的相对开侧面上，因为下界不超过 $b$。这两片共同占据邻域的两半，均无中间凸体进入该高度。真面也不能在内穿过。再看边界。上界在 $R$ 上，下界在中间凸体上。蓝端无额外高度。对外露红侧，一小段一小段使用配对的被删单格列。沿本整条侧面在紧靠上沿下方读到同一只对岸格 $Q'$，见 633 第 2 节。其 $P_{Q'}$ 的上界在所配单格列上达到真高度。它的下界沿整条红侧凸，两端不高于共用的真上角，故不高于本侧 $b$。于是从 $b$ 到 $U$ 的整个闭红侧都在对岸中间体内。由此 $\partial O_K$ 与 $\Omega_R$ 不交，证明了分支断言。

沿 $V_K$ 的仿射片将 $Z_K$ 切为至多两只凸父体 $C$，只取满维者。若四角共面，可用一只。每只的面数、顶点数均为 $O(h_K)$。开体都在 $O_K$，故对同一条实际交段，632 的每个连通段至多供应两只父体。不同 $K$ 使用不同分支，因为它们各自在一般竖线上不重叠。用 $I_C^\mu$ 记父体内真实对的权积和，得到
$$
                     \mathbb E\sum_C I_C^\mu=O(N).              \tag{2}
$$

<a id="cost"></a>

## 4　高面数凸父体的全部费用

对 $K$ 的各行用 $w_j=\omega(U|_{\text{第 }j\text{ 行}})$ 表示非真面与纯标记的 630 权重，令 $a_C$ 为进入开父体的标签权重。矩形分支的行本身就是 630 的极大行。每张进入的输入，或有原边遇到 $Z_K$，或接触其中的真实屋面。证明同 629，从开体中的点沿 $V_K$ 的仿射三角片向一个角走，保持不低于 $V_K$，不晚于角点达到 $U$。若 $V_K$ 仿射也可先取平面剖分。原边在 $Z_K$ 中出现的标签每个权重为 $p$。因此
$$
 \begin{aligned}
             a_C &\le p u_K+\sum_{j=1}^{h_K}w_j,\\
    \sum_{i:T_i\cap C^\circ\ne\varnothing}\mu_i v(T_i\cap C)
                  &\le C_0\Big(a_C+\sum_{j=1}^{h_K}w_j\Big).      \tag{3}
 \end{aligned}
$$
第二行按实际接触的父体面数及三角形自己的三条边计。高面数只来自上方各行。若要按接触的**支撑平面**计，须只数遇到本体对应闭面的截面，这是 (3) 中实际相遇的用意。

照 631 的不交副本和内框极限应用 592 的局部式 (3)。所有近似后真实截面边数也可由接触面数控制。对原边的每次到访，所在平面的截面有 $O(h_K)$ 条边，所有其他截段带抽样率计至多 $O(a_C)$，短段至多 $3u_K$。因此除全局的 $O(1+W^2+M)$、父体顶点、(2)、(3) 之外，逐矩形至多再付
$$
             O\left(pu_K\big(h_K+p u_K+\sum_j w_j\big)
                                 +(pu_K)^2+(pu_K)^3\right).       \tag{4}
$$
由 $2p u_K w_j\le(pu_K)^2+w_j^2$，将 (1)、630 的行指数矩与 (2)–(4) 合计，即得上层费用期望 $O(N)$。下层 $V_K$ 到整列用 635，中间用 631。各部分只截取自己所占的竖直区间，所得四面体开部不交。$\square$

对上下两条外边不齐的阶梯形、局部断缝或带孔的分支，本证明不能原样应用。特别地，某个内部横线的两端不再保证都有可用的外露记录，而且切取子矩形时，第 3 节的完整分支断言也须重新核对。

<a id="english"></a>

## English proof

Use 633. A rectangular component of the surviving surface of 629 is an entire $w$-column, $h$-row rectangle, $w\ge1$, $h\ge2$, with every internal adjacency present and its boundary exposed. Only actual pairings matter.

**Theorem.** The middle bodies and all layers of all rectangular components admit a simultaneous cutting into an expected $O(N)$ closed tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ input labels each. Neither dimension nor the aspect ratio of a component is bounded.

**Height charge.** For each such component $K$ write $Z_K$ for the closed volume from its four-corner hull $V_K$ to $U$. It is in the union of the closed column layers. Let $u_K$ count labels with an original edge meeting $Z_K$. We claim
$$
                            \mathbb E\sum_K h_K e^{cpu_K}=O(N).
$$
Use one object for every internal horizontal line of $K$, giving each the entire list for $u_K$. Its interval on the axis of the real pair is the lifted horizontal line itself. Depth is bounded by local spatial incidence, counting a line through several cells only once. There are $h_K-1\ge h_K/2$ such records, with expectation of their sum $O(N)$ by the boundary count.

After thinning the ghosts add the following records to the table of 633. For every terminal bar meeting a red side at $v$, use $v$ as position on its true pair. In incident cells look at chain sides through $v$ with the same true fold there. For each such occurrence list all unions of at most nine consecutive columns in this chain whose red side contains $v$, specifying the side. This is bounded per occurrence and costs expected $O(N)$.

At either end of the horizontal line the external red edge was exposed. The last clause of the retention theorem of 633 preserves the end bar on the deleted singleton across the wall and reads the inner long column as a permitted union. With constant probability both ends are read simultaneously. These two records give all four corners of $K$, up to a bounded choice of correspondence.

They determine $V_K$ and, with the fixed real sample, the full true height. Start at the known internal fold where the lower of the two incident supports is used. The true continuation is unique. It avoids all real original edges, follows actual real supports and at every ordinary switch takes the lower of the two. There is no internal triple, by 620 and the absence of marks on the red joins. Any two continuations agreeing at a point use the same local rule on its incident supports, and all other supports are locally absent or separated. The agreement set is both open and closed in the connected interior. Use continuity on the boundary. Thus the entire edge list is determined. It has no ghosts by 629. Apply 634 to obtain the claimed estimate.

**Whole components in space.** Let $O_K$ be the open region on the interior of $K$ between the final column height $b$ and $U$. The final height is continuous since neighboring full columns interpolate the same two heights on a common red side. It is strictly below $U$ throughout the interior. On the open red sides of columns this follows from a genuine change of slope. Within each upper-hull triangle use concavity and strict inequality along its red side. On an internal diagonal the genuine folds cross the diagonal transversely, so the chord lies strictly below the original roof. Thus $O_K$ is connected.

It is a whole component of $\Omega_R$ in 632. Inside columns this inclusion holds directly. Across a common red side the strict gap is in both open side faces, since both lower limits are at most $b$. These incident cells occupy both half-neighborhoods without middle bodies at the chosen height, and no real triangle crosses there. For the boundary, the top is real, the bottom belongs to middle bodies and the terminal blue sides have zero thickness. Along an exposed red side the same opposite cell is read under the upper contour throughout, by 633. Its middle hull attains the truth on every matched deleted singleton. Its lower limit is convex and is at most the shared upper heights at the two full-side ends, hence at most the affine $b$ throughout the side. The exposed side is therefore covered by the opposite middle body. This proves the component assertion.

Split $Z_K$ over the at most two affine pieces of $V_K$ into convex parents $C$, ignoring zero volume. Each has $O(h_K)$ facets and vertices. Their interiors are inside $O_K$, and distinct rectangular components use distinct open components by disjointness on generic verticals. Each actual pair component of 632 can consequently supply at most two parents. The expected sum of pair products $I_C^\mu$ is $O(N)$.

**Local cutting.** Write $w_j$ for the weight of nonreal contacts on the true graph of row $j$, and $a_C$ for the entering weight. These are maximal rows of 630. An entering triangle either has an edge meeting $Z_K$ or reaches $U$. From an interior point follow a segment toward a corner of the lower affine triangle where its plane is at least as high as $V_K$. The true roof is reached no later than this corner. Therefore
$$
   a_C\le p u_K+\sum_j w_j,\qquad
   \sum_{i:T_i\cap C^\circ\ne\varnothing}\mu_i v(T_i\cap C)
                         =O(a_C+\sum_j w_j).
$$
The latter uses actual closed facet contacts and the three input edges. Only the top has unboundedly many faces.

Apply the local bound of 592 with the disjoint copies and inner limits of 631. At an entering edge the section has $O(h_K)$ sides, other traces with sampling weight cost $O(a_C)$, and short traces number at most $3u_K$. Besides the global $O(1+W^2+M)$, vertices, sections and pairs, this adds per component
$$
         O\left(pu_K\big(h_K+pu_K+\sum_j w_j\big)+(pu_K)^2+(pu_K)^3\right).
$$
Use $2pu_Kw_j\le (pu_K)^2+w_j^2$ with the height charge and 630. This pays the upper parts. Apply 635 below the root graphs and 631 to the middle bodies. The used vertical intervals are disjoint in their interiors. $\square$

A staircase, a slit or a hole can invalidate the two exposed endpoint records and the whole-component assertion for a subrectangle. The general case is not assumed here.
