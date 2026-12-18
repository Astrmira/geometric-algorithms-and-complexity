# 638　横线只给出两端，仍能对所有阶梯形分支完成切割

2026-12-18 · [English proof](#english) · [原边与真交段的总账](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [有序表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#proof) · [矩形](636_the_whole_true_roof_over_every_rectangular_component.md#height) · [止列](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#main)

<a id="main"></a>

## 1　把同一组新行一次合起来

沿用 637 的阶梯形分支与树。$p=r/n$，$N=r^2+mp^3$。

**定理 1。** 对全部中间凸包和所有阶梯形分支上的余层，有一份期望大小 $O(N)$ 的闭四面体分割。各开内部两两不交，避开 $L$ 的全部三角形，遇到原输入至多 $n/r$ 张。各列长次序、相邻列长之比和树高均无限制。

这只要求整列齐一端。若两侧错落、内部有裂口或孔，不在定理范围内。

一个节点 $A$ 有 $t,d,\ell_A=t-d$ 和矩形 $K_A$。初始图 $H_A$ 在新行 $d+1,\ldots,t$ 上取真实高度 $U$，若 $d>0$，在底至 $d$ 取上层二分树交来的单项四角图 $V^-_A$。在公共蓝线取同一真高度。由 629，拼成的图凹。一次取出
$$
                    Z_A=\{(x,z):x\in K_A,\
                               V_{K_A}(x)\le z\le H_A(x)\}.
$$
从下图的至多两片竖直切开得至多两只满维凸父体，零体积部分不用切。四角图 $V_{K_A}$ 的角点在 $H_A$ 上，两图之间的区间在各自整列的闭层内。然后执行 637 的红线拆分，止列已到终态，继续项交下一层。故得到逐竖线的完整分割。每只 $Z_A$ 只需 $O(1+\ell_A)$ 个面。所有新行恰是分支的各条极大行，各用一次。

<a id="nested"></a>

## 2　未知的结束行只给出嵌套名单

令 $u_A$ 计有实际原边碰到 $Z_A$ 的标签。证明
$$
                    \mathbb E\sum_A\ell_A e^{cpu_A}=O(N).         \tag{1}
$$
扩大到从 $V_{K_A}$ 一直到 $U$ 的闭体 $Y_A$。仍没有标记原边。对 $A$ 的每一条新行，用它在行末的蓝边 $f$ 作为一次区间，轴为相应真面交段。全部区间的重数有绝对界，因为每行只用一次，每个空间点只有常数个局部扇区。每端对应本行外露红边。按 637 第 3 节的小表，这两项以统一正概率给出本行两端、两侧直线和原底两角。**未必给出 $t$。**

固定这两项，左右角色与向内方向只有常数选择。枚举所有可能的结束横线。只收那些如下的候选。

1. 从所给原底沿两侧直线到结束横线围成凸四边形，包含整条 $f$ 作为其中一条横线，允许它就是结束线。原底和结束线都在普通真折线上，含端点没有三面点。
2. 四边形有一个连续凹的真上沿，原底取给定真实高度，原底附近从对应真面之低者继续。上沿处处在实际真面上，没有真原边或真实三面点，遇到两真面时取两者的低者。结束线也必须在这个上沿上。

实际 $K_A$ 符合两项。长列闭层避开真原边。列内无三面点，接缝处也没有，因为该处若有真实三面点便留下本端分点。所列条件可用固定真面与给定两项检查，候选只有有限个，结束线是两张实际真面交段在侧线之间的部分。

任意两个候选在公共区域使用同一屋面。由原底附近开始，在公共开部用 636 的局部唯一性和连通性，闭边取极限。两条不同的结束线不可能相交。否则在交点有同一高度的两个真面定义对，至少有三张真面经过；若定义对相同，横线在两侧间必相同。因此这些四边形按包含关系排成一条链。具体地，较远端在两侧线上的先后若相反，两条横线必在两侧之间相交。

较长前缀的四角图在较短前缀上不高于后者。将较短的图在余段用真实屋面补满，接缝取真高度，拼成一个凹函数，在较长前缀四角取真高度即可。故所有候选的 $Y$ 嵌套，实际原边接触名单也嵌套。

现在使用 634 第 2 节的证明。给定小样本，对每一种端点读法检验 $p$ 倍名单大小至少为 $s$ 的事件。若有这样的候选，只需检验**最小的一个**。更大的某个候选没有纯标记，则这个也没有。给定小表时该事件概率至多 $\exp(-s/4)$，因为恢复率至少为 $p/4$。若小样本已有纯标记在名单中，概率为零。与 634 一样，区间内超过 $k$ 张小记录的至多 $C|\mathcal B'|/k$ 个，其余只需 $C|\mathcal B'| k^2$ 种端点读法。取 $k=\lceil\exp(s/32)\rceil$，得到总指数尾。每个 $A$ 有 $\ell_A$ 份名单，即得 (1)。

<a id="pair"></a>

## 3　竖侧已封住，不必把余域一刀刀切断

$Z_A^\circ\subseteq\Omega_R$，这里若有两只凸父体先合回。确实各开列上严格在 $b,U$ 之间，沿内缝两侧都有同一真高度和紧邻的两只格。也可由一般竖线上没有重合推出没有任何满维中间体能进入，真面若进入则非竖直，必在一只开列上进入。

**引理 2。** $Z_A$ 的两片外竖侧都已在对岸中间凸体内。

在一侧取本侧极端整列 $D$。沿其整条红侧，在紧靠真高度下方有同一只对岸格 $Q'$，见 633。对岸中间体下沿凸，在原底与 $t$ 两点不高于真高度，故全段不高于 $V_{K_A}$ 的侧弦。

若该侧从来没有相邻的长列，整段所配的都是被删单格列，对岸上沿等于 $U$。若原有相邻长列，设其高度为 $e$，则 $e\le d$。从原底到 $e$，对岸上沿是这两端的真高度弦。本侧的 $H_A$ 在从原底到 $d$ 这一段也是端点真高度弦，因 $U$ 凹，在公共的前段不高于对岸弦。在 $e$ 以上，每条红小边外露，对岸的单格列使其上沿等于 $U$。这证明引理。$\square$

两条蓝外边上没有厚度，上侧真面部分也不属于 $\Omega_R$。于是
$$
          \partial Z_A\cap\Omega_R
              \subseteq \operatorname{graph} V_{K_A}
                       \ \cup\ \operatorname{graph} V^-_A,       \tag{2}
$$
根无第二项。以 $I_C^\mu$ 计父体开部内实际相交对的权积和，权重见 631。对每对 $i,j\notin R$，取 632 在 $\Omega_R$ 中的每段。对它进入的 $Z_A^\circ$，或整段包含在其中，或有相对边界点落在 (2) 的一张图上。第一种每段至多一次，不同节点的开体不交。第二种按该图的非真面接触总权的平方付费。每个 $A$ 有至多两只父体，每张所用二分树记录至多递交一次。由 632 与 637，
$$
                             \mathbb E\sum_C I_C^\mu=O(N).        \tag{3}
$$
这里按真实相交段计，若把每个旧行面上出现的标签数两两相乘，会产生不需要的跨行费用。

<a id="cut"></a>

## 4　父体逐项费用

写 $w_j$ 为 630 的新行图权重，$w_A^-$ 为交来图的权重，根取零，$B_A=w_A^-+\sum_{j=d+1}^t w_j$。父体开部的实际标签权 $a_C$ 及截面复杂度满足
$$
  a_C\le p u_A+B_A,\qquad
  \sum_{i:T_i\cap C^\circ\ne\varnothing}\mu_i v(T_i\cap C)
                              =O(a_C+B_A).
$$
由 636 的角点方向论证，实际截面若没有原边在闭体中，就能走到旧图 $H_A$。截面顶点按相遇的实际闭面计，非恒定数的面只有各新行。原边相遇者都无标记。用 631 的副本和 592 的父体切割，除全局项、顶点、上述两项及 (3)，每个节点还需
$$
             O\big(pu_A(1+\ell_A+B_A)+(pu_A)^2+(pu_A)^3\big).
$$
将 $pu_A B_A$ 按每个加项用平方和控制。(1) 支付 $\ell_A(pu_A)^k$ 的任何固定阶，630 支付新行的平方和，637 支付交来图的平方和。加上 631 的中间体和 637 的红线拆分即证定理。$\square$

<a id="check"></a>

## 5　精确复算

[程序](../experiments/verify_histogram_cuttings.py)枚举一至六列、列长二至六的 19,530 份阶梯形。逐行重新读取 152,340 条极大行，核对止列计数、拆线的端点来源和同档重数。在 21 份折线方向不同的有理数屋面上，以公共仿射片的 9,413 个顶点比较各次降面，独立按逐列余层核算体积和。另核对 3,334 次止列见证、784 次竖侧端点次序及 378 条测试线段的前缀名单，其中 256 条从不接触转成接触。测试面的横贯检查用完整仿射面，有限三角形的延续依赖 629 的闭层避边。有限复算没有代替指数矩证明。

<a id="english"></a>

## English proof

**Theorem.** The middle bodies and the remaining layers on all histogram components of 637 admit a cutting of expected size $O(N)$, $N=r^2+mp^3$. The closed tetrahedra have disjoint interiors, each avoiding $L$ and meeting at most $1/p=n/r$ original triangles. Heights, their order and tree depth are arbitrary. The common base and absence of breaks in the matches are used.

**One operation for all new rows.** At a run $A$ of 637, let $H_A$ equal the true roof on rows $d+1,\ldots,t$ and, when $d>0$, the inherited single-item graph $V^-_A$ from the base through row $d$. This is concave by gluing at true height. Remove
$$
                 Z_A=\{(x,z): x\in K_A,\ V_{K_A}(x)\le z\le H_A(x)\}.
$$
Split vertically by the at most two pieces of the lower graph to get at most two full-dimensional convex parents with $O(1+\ell_A)$ faces, $\ell_A=t-d$. The four corners are on $H_A$ and the whole body belongs to the union of the closed column layers by 629. Perform the red splits of 637. Ending columns are finished and each continuing group receives the initial graph for the next step. This partitions the layers on generic vertical lines. The new rows are precisely the maximal rows, each used once.

**Nested lists despite an unknown stopping row.** Let $u_A$ count labels with original edges meeting $Z_A$. We show
$$
                  \mathbb E\sum_A\ell_A e^{cpu_A}=O(N).
$$
Enlarge to $Y_A$ between $V_{K_A}$ and $U$. This still avoids all marked edges. Use the top blue side $f$ of each new row as one interval on its real pair axis. Interval depth is bounded by local incidence and nonrepetition of rows. Both red ends are exposed. With constant probability the two records of 637 §3 recover the ends of $f$, the two lateral lines and the two base corners. They need not determine $t$.

For each of constantly many orientations enumerate possible last chords. Require a convex quadrilateral extending along those lines from the base and containing $f$ as a crossbar, possibly the last one. Require base and last chord to be ordinary real folds without triple points, endpoints included. Require a continuous concave roof on actual real triangles, starting with the prescribed base and the local minimum at the base fold, avoiding real edges and triple points and taking the lower branch at every two-face contact. These are finite choices from the real data. The actual rectangle qualifies by 629, 633 and absence of interior roof vertices, including at the seams.

On the common region two such roofs agree, by local uniqueness as in 636 starting at the base, connectedness of the common interior and continuity. Two distinct last chords cannot meet. They would give distinct defining pairs at the same point and height, hence a real triple point. The same defining pair yields the same chord. Thus the order of the last chords on both sides agrees, and the quadrilaterals are nested. The longer prefix has a weakly lower four-corner graph on the shorter prefix. Extend the shorter graph by the true roof to the longer prefix to get a concave function with the longer prefix's prescribed corners. Consequently the candidate volumes $Y$ and their original edge lists are nested.

In the proof of 634, for each pair of records and threshold $s$ test only the smallest candidate with list size at least $s/p$, if any. If a larger qualifying candidate avoids ghosts then so does this one. Conditional on the small sample this has probability at most $e^{-s/4}$, by the independent restoration probability of at least $p/4$, or zero if a small ghost is present. There are at most $C|\mathcal B'|/k$ intervals containing more than $k$ small records and $C|\mathcal B'|k^2$ readings otherwise, each of bounded multiplicity. Take $k=\lceil e^{s/32}\rceil$. This gives a summed exponential tail, with $\ell_A$ copies for each run as claimed.

**No open lateral exit.** The interior of $Z_A$ is in $\Omega_R$ of 632. This holds over open columns by the height bounds. A full-dimensional middle body or a nonvertical real triangle entering the interior would also enter over an open column. On either lateral side the opposite cell $Q'$ just below true height is fixed along the full extreme column by 633. Its middle body's convex lower boundary is at most true height at the base and at $t$, hence at most the lower side chord. When there was no neighboring column, the opposite side consists of deleted singletons with upper height $U$. Otherwise the former neighbor ended at $e\le d$. Up to $e$ its upper chord from the base to $e$ dominates the inherited chord from the base to $d$ by concavity. Past $e$ all opposite units are again deleted singletons. Hence the entire lateral panel lies in that middle body.

Blue sides have zero thickness. Therefore the boundary of $Z_A$ in $\Omega_R$ lies on $V_{K_A}$ or $V^-_A$, the latter absent at the root. For every actual nonreal pair segment in $\Omega_R$, each visited open body either contains the entire segment or has a relative boundary point on one of these graphs. The former case occurs at most once per segment by disjointness. Charge the latter to the square of the total nonreal contact weight of the graph. Each record of 637 is handed down at most once and each body has at most two parents. Thus 632 and 637 give $\mathbb E\sum_C I_C^\mu=O(N)$.

**Remaining charges.** Put $B_A=\omega(V^-_A)+\sum_{j=d+1}^t w_j$, with zero inherited weight at the root and new row weights from 630. The open contact weight $a_C$ is at most $pu_A+B_A$. As in 636, a trace without an original edge in the closed volume reaches the old graph by moving toward a lower facet corner. Weighted section complexity is $O(a_C+B_A)$ by counting actual closed facets met. Only the new rows can give an unbounded number of facets. All labels with original edges meeting the volume are unmarked. By 631 and the local cutting of 592 the additional cost per run beyond global terms, vertices, sections and actual pairs is
$$
            O\big(pu_A(1+\ell_A+B_A)+(pu_A)^2+(pu_A)^3\big).
$$
Bound each product with a summand of $B_A$ by squares. The height estimate pays every fixed moment with multiplier $\ell_A$. The new and inherited squares are paid by 630 and 637. Add the middle cutting of 631 and the red splits of 637. $\square$

The [exact checks](../experiments/verify_histogram_cuttings.py) enumerate 19,530 histograms and independently recover 152,340 maximal rows. On 21 rational roofs with varying fold directions they compare volumes, test 9,413 overlay vertices, 3,334 ending-column witnesses, 784 lateral positions and 378 segment lists, including 256 transitions from no contact to contact. The transverse probes are full planes. Their extension to actual triangles uses 629.
