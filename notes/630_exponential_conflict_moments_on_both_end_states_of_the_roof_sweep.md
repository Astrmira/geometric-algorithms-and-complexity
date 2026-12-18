# 630　拆并的起态和终态对原输入都有指数矩

2026-12-18 · [English proof](#english) · [自选空多边形](594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#main) · [一端计费](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#main) · [列端名单](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#bridge) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#main)

<a id="main"></a>

## 1　两组矩形的整张图

使用 629 长列接成的四边形曲面，红为侧边，蓝为真横线。过红边接成极大行，过蓝边接成极大列。单行高度是 $U$；单列高度是 628 的 $b$。写 $\mathcal K_0$ 为全部极大行，$\mathcal K_1$ 为全部极大列。按 629 使用整个闭图 $V_K$。记
$$
     \omega(X)=p\#\{i\notin R:T_i\cap X\ne\varnothing\}+
                       \#\{i\in G:T_i\cap X\ne\varnothing\}.
$$
$G$ 的标签同时计两项。上下两端分别朝上看并合计。

**定理 1。** 对绝对常数 $c>0$，
$$
        \boxed{\displaystyle
      \mathbb E\sum_{K\in\mathcal K_0\sqcup\mathcal K_1}
                    \exp(c\omega(V_K))=O(r^2+mp^3).}           \tag{1}
$$
这里是接触整张图的**实际三角形**，允许三条边都没标记的三角形在图的内部留下一个短截段。结果也包括在删掉无体积的单格列以前，所有这些单格列各自的 $V_K$。

用于选择样本的 $p$ 与 620 相同。记 $N=r^2+mp^3$。以下将 $\omega$ 同样用于标签集，按上述权重求和。对任意有限个 $x_i\ge0$，
$$
               \sum_i(e^{c x_i}-1)\le e^{c\sum_i x_i}-1.        \tag{2}
$$
不断减小绝对常数 $c$。有界项相加按凸性，标签按有界重数分给许多小项时用 (2)。常数项另按表长计。

<a id="ends"></a>

## 2　每根选定横线的名单

每根新增横线 $f$ 取 628 指定的端点。令 $Z_f$ 含 626 的 $t_f$ 名单和 628 第 4 节的截短列名单。则
$$
          \mathbb E \left(\sum_Q e^{c\omega(I_Q)}
                    +\sum_{Q,f} e^{c\omega(Z_f)}\right)=O(N).   \tag{3}
$$

第一和是 623。$t_f$ 用 615 式 (3) 的真实交线间隔，见 623 第 2 节。对其余项，627 在纯标记数上先给指数矩，再给 $p$ 倍原数以指数矩，合并即可。需借对岸的端点用 628 式 (3)。那是逐标签的归类，故把计数换成 $\omega$ 仍成立。每个出发列和对岸特殊片只被使用常数次。对每只 $Q$，例外名单的总权至多 $C\omega(I_Q)$，用 (2) 即得 (3)。

<a id="columns"></a>

## 3　终态及删掉的单格列

对同一只 $Q$ 的一端，先看 $I_Q$ 以外、进入 $Q^\circ$ 的标签。若接触一列的本端图 $b$，它必在这一排的本端，且至少在该列一条选定端线上有 $h\le U$。确实它高于原角列凸包和本端全部外缘，低端余项则不可能接触。若四角均严格在它下方，它也高于整张四角图。由 626、628，所用端线 $f$ 的 $Z_f$ 含它。每根这样的线只供应相邻两列。

现在看 $i\in I_Q$，包括原边进入者。沿原来一整排的一条侧边，$b-h_i$ 凹。每列的 $b$ 由至多两张三角片组成。平面若遇这张图，即便真正遇到的位置都远离图的周界，其仿射高度与四角真实高度的差也不可能四角严格同号。故或者在一条蓝端线上有等高，或者在一条红侧的相邻两角之间变号。这里先用支撑平面的等高，不要求沿这条线走到的位置仍在实际三角形上。

* 若无原边进入 $Q^\circ$，蓝端线的平面等高必为真实接触，因为整个闭平面截面在三角形上。原排终端只需计常数次，新增的端线用 $t_f$。
* 若有原边进入 $Q^\circ$，则它在该列中的截面可能不完整。直接将本格所有这类标签记给每一列。需要 $\mathbb E\sum_Q(1+|F_Q|)e^{c p u_Q}=O(N)$。原格本身用 623，每个 627 选择用其式 (1)，每个其余选择按 628 中 $J$ 的出发记录付费。纯标记没有这种标签。
* 侧边上严格变号的相邻对每条侧边至多两次，逐标签仅常数次。故这部分给各列的总权至多 $C\omega(I_Q)$，再次用 (2)。

还有接触闭图却不进入 $Q^\circ$ 的三角形。图在开投影中除了可能贴着真面外，落在正厚格的闭列内。更直接地，若支撑平面和三角形在图上的某个接点附近有相对开片，而平面不支撑 $Q$，则在该点附近它已进入 $Q^\circ$。若它支撑 $Q$，接触落在一个面、棱或顶点上。对本列，可作如下有界支撑检验。每张图上只有四角及至多两张三角片。四角均由常数个输入标签决定。对其余标签，一般位置排除三角形仅沿自身边界接触某图而相对内部没有接触，也排除平面只在图边或顶点处相切而不横穿图。若图的相对开片在一张格面上，横穿它就进入格内。若该片不在格面上，取图内点即进格。更明确地，一个相对开三角片在闭凸格中，或其相对内部全部在开格，或整个片在一张格面上。一般位置下，另一张三角形横穿其相对开部时，沿输入面向格内略移即可。与该图的定义标签有关的例外逐列只有常数个。于是这一部分按列数付费。这证明所有列的估计。

<a id="rows"></a>

## 4　从真面上的行边走到行内

长列中的每一条未配对红小边都与删去的一只单格列的一条真实边相同。确实，628 中本来就未配对的红边两端都已抬起，所在小格必自成单格列。故各极大行的两条红端边都可按第 3 节支付，重数有常数界。

一只极大行的两条蓝边各为一条直的真交段。相邻小格沿红边配对时，真交线在该端直通。不同的真交线不会偶然同线。长列不碰带格原来的零终端。蓝边的开部不能有第三张真三角形相对内部横穿。各小边内这由真上沿给出，其接头处若有真三面点，应已成为角或 620 的分点，长列不碰这些位置。属于框的情形无输入接触。对固定真交段的任一点，按真实间隙、行侧和局部扇区计，所用重数有绝对上界。故蓝边按 615 式 (3) 和 (2) 收费。行数和列数均为总边界长度的至多常数倍，每行在直通方向严格前进并有两端。

最后处理只在行内相遇的三角形。固定上端的真实三角形 $T_j$，条件于 $j\in R$。在其支撑面内，所有用 $T_j$ 的行都是内点不交的凸四边形。因为每点紧贴真面下方至多属于一只格，且行内只用实际面片。对另外每个输入标签 $i$ 记下它的原边与 $T_j$ 的实际交点，至多三点。若 $T_i$ 遇行内但不遇四边，则在行内有这样的点。确实两平面的交线横过四边形，实际交段须被自己的边截停。

这些开四边形避开全部 $L$ 的原边交点，由 629 的闭层性质即得。各个其他标签入 $L$ 独立，概率 $p+(1-p)p\ge p$。条件于 $j$ 后仍然独立。用 594 定理 1 的同标签版本，即使四边形是事后所选，按交点数 $c_D$ 仍有
$$
                  \mathbb E\sum_D (e^{c p c_D}-1)=O(np).
$$
只需用 $e^x-1\le xe^x$。这样的短截段无纯标记项。下端另算，乘 $\Pr(j\in R)=O(p)$ 再对 $j$ 求和为 $O(n^2p^2)$。合计得 (1)。$\square$

本结论只给两组**极大**矩形的估计。若同一行被切成许多小块，不能不经计数地将该行的指数矩复制到每一块。

<a id="english"></a>

## English proof

Use the long columns of 629. Let $\mathcal K_0$ consist of all maximal rows, connected across red sides, and $\mathcal K_1$ of all maximal columns, connected across blue sides. The graph $V_K$ is the true affine height on a row and the four-corner hull on a column. For a geometric set $X$ define
$$
 \omega(X)=p\#\{i\notin R:T_i\cap X\ne\varnothing\}
                     +\#\{i\in G:T_i\cap X\ne\varnothing\}.
$$
Use the same weights for label lists.

**Theorem.** For absolute $c>0$,
$$
       \mathbb E\sum_{K\in\mathcal K_0\sqcup\mathcal K_1}
                            e^{c\omega(V_K)}=O(N),\qquad N=r^2+mp^3.
$$
This counts actual closed contacts, including short sections ending on unmarked edges inside the graph. One may include all discarded single-cell columns as well.

**Proof.** Use convexity for sums of boundedly many terms, decreasing $c$ by constant factors. When distributing a list with bounded repetition among many pieces use $\sum_i(e^{cx_i}-1)\le e^{c\sum_i x_i}-1$ for $x_i\ge0$ and pay the number of pieces separately.

At each selected crossbar let $Z_f$ consist of the actual-contact list of 626 and the restricted endpoint list of 628. Then
$$
             \mathbb E\left(\sum_Q e^{c\omega(I_Q)}
                        +\sum_{Q,f} e^{c\omega(Z_f)}\right)=O(N).
$$
For the first sum use 623. For actual contacts use the real pair intervals of 615. The argument of 627 gives exponential moments both for the ghost count and for the original count times $p$. In (3) of 628 the classification is per label, so it holds with these weights. Each starting record and opposite special side has bounded repetition. The exceptions have total weight at most $C\omega(I_Q)$ per cell and hence the asserted bound by the distribution inequality.

First take all columns including singletons. Among triangles entering the open cell, one outside $I_Q$ touching the upper four-corner graph must be an upper residual in that chain. At one of the two terminal crossbars of the column it lies at or below the true height somewhere, by comparison at the corners. This must be a selected crossbar, and $Z_f$ includes the label there. It serves at most two columns.

For labels in $I_Q$, contact implies the plane differences at the four corners do not all have the same strict sign. Hence there is equality somewhere on a blue end or a strict sign change between successive corners on a red side. For complete sections plane equality on a blue end is actual contact. Original chain ends have bounded repetition per cell and added ends use $Z_f$. On each original chain side the difference of the hull height and the plane is concave and has at most two strict sign changes, so these lists have total weight at most $C\omega(I_Q)$ per cell. For labels with an edge entering the cell charge $p u_Q$ on every column. The expectation of $\sum_Q(1+|F_Q|)e^{c p u_Q}$ is $O(N)$ by 623, 627 and bounded charges to starting records in 628. None of these edge labels are ghosts.

A triangle touching a graph without entering the open cell costs at most a constant number of exceptions per column. Indeed the at most two affine triangles of a graph are specified by boundedly many labels defining its four corners. For any other label general position excludes tangencies confined to triangle boundaries. A relative-interior crossing of a graph triangle enters the cell. The relative interior of the graph triangle either lies in the open cell or lies on a facet, where moving along the crossing input plane enters the cell. This proves the column estimate.

Every exposed red side of a surviving cell was paired to a deleted singleton. An originally unmatched side had both ends pinned in 628 and would itself have been deleted. Thus the two red ends of every maximal row are covered by the preceding column estimates with bounded repetition. Each of its blue sides follows one actual pair intersection straight through the red pairings, with no third real crossing in its relative interior. A triple at a join would give a corner or a mark of 620, impossible on a retained column. No original zero terminal of a band survives. Local multiplicity along a true segment is bounded. Use (3) of 615 and the distribution inequality. The row and column counts are bounded by the boundary count since each has two ends.

For remaining contacts inside a row, condition on its true supporting triangle $T_j$ being real. On that support the open rows for the upper end are disjoint convex quadrilaterals, by uniqueness of the gap immediately below. For every other label register its at most three actual edge intersections with $T_j$. A triangle hitting the row but missing all sides has such a point inside. All rows are empty of registered points of $L$ by 629, and the other labels are independently in $L$ with probability $p+(1-p)p\ge p$. Apply 594 with grouped labels to these adaptive quadrilaterals. For their counts $c_D$,
$$
              \mathbb E\sum_D(e^{c p c_D}-1)=O(np)
$$
by $e^x-1\le xe^x$. These short contacts have no ghost term. Repeat for the lower end, multiply by $\Pr(j\in R)=O(p)$ and sum over $j$, obtaining $O(n^2p^2)$. This proves the claim. $\square$

The estimate is for the two sets of maximal rectangles. Using a row's moment anew for every subrectangle in it requires a separate repetition bound.
