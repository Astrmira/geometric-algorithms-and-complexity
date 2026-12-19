# 717　任意路径上每组的公共带可以按目标阶整批取出

2026-12-19 · [English proof](#english) · [分组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [两棵树](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule) · [原边批次](694_one_nested_list_for_each_new_row_of_a_moving_base.md#main) · [整墙](709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#main) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [截深](716_a_square_root_bound_for_intermediate_depth_by_subtracting_scans.md#main)

<a id="main"></a>

## 1　整只根只留下一个全高图

任取 673 的路径分支，允许 653 的初次有界截短。取该篇的随机组 $X$，最小高度 $H$。令
$$
        s=\max_{i\in X} a_i,\qquad t=\min_{i\in X} b_i,\qquad
        V=V_X(s,t),\qquad Y=[V,U].
$$
$Y$ 是组内所有列共同拥有的那些行，从真实上沿到全组全高的四角图。只在该行区间内取体。$N=r^2+mp^3$。

**定理 1。** 对全部这样的 $Y$，有期望规模 $O(N)$ 的四面体切割，开内部两两不交、避开 $L$，各遇原输入至多 $1/p$ 张。且
$$
            \mathbb E\sum_X\exp\!\big(c(x_Y+\omega(V))\big)=O(N),   \tag{1}
$$
其中 $x_Y$ 为 $p$ 倍实际原边名单大小。没有对两向退回量或见证重复作限制。

先证 (1)。对每组用 $t$ 轴查两条外墙，沿用 673 凭据。小表中每份凭据、所报列 $E$、每道可作 $t$ 的横线给质量 $w/h_E$，$w$ 为凭据权。总质量期望 $O(N)$。两处凭据不同，指定使用的概率至多常数乘两项质量之积。区间在同一轴上有界重叠，因为各自用的是整组最后一行，实际行单位与局部扇区有界重。

两墙及 $t$ 给定后，另一头 $s$ 用 712 第 1 节的嵌套名单。对阈值 $z$ 只检验第一份达到该值的候选，其无标记概率至多 $e^{-z/4}$。照 674 的质量计数，查找内质量大于 $k$ 的次数期望至多 $C\mathbb E M/k$，其余读法的质量积之和至多 $Ck M$，$M$ 为小表总质量。取 $k=\lceil e^{z/16}\rceil$ 即得原边指数矩。两端各用组内一个实际极值块的端线，重数有界，代入 710 得 (1)。这里没有给 (1) 再乘组高。

<a id="halves"></a>

## 2　两张半带图只须小于二阶的矩

在每组公共严格内部折线中均匀取 $f$，令 $V_-=V_X(s,f)$，$V_+=V_X(f,t)$。对任意固定 $1\le a<2$，
$$
            \mathbb E\sum_X\big(\omega(V_-)^a+\omega(V_+)^a\big)
                         =O_a(N).                                \tag{2}
$$

先看纯标记和上半。遇到 $f$ 蓝边的，按第 $f$ 行在本组的真行图支付，706 式 (4) 给平方和。遇 $t$ 蓝边或以 $t$ 为负端的，由实现 $t$ 的块在 710 中的价格支付。其余标记在 $f$ 负、在 $t$ 正，沿上半图横贯，特别是与组左外侧从 $f$ 到 $t$ 的侧弦相遇。由 654 第 2 节，往正端走到第一次真高度等高，仍是实际接触。设 $D$ 为此处未截短的左极端原列，高 $h$。差函数沿墙凸，在 $t$ 已经严格为正，向原列上端继续仍严格为正，故该标签在 716 的 $K_i^+$ 中，$i$ 为 $f$ 在原列的序号。下半反向。

逐份分组 $\sum_X h=O(P)$，因为 $h\le 5H/4+O(1)$ 且 $\sum_X H=O(P)$。每个原列只用常数次。对 $a<2$，有
$$
       \left(\sqrt{h(\log(2+h)+Z)}+\log(2+h)+Z\right)^a
                    \le C_{a,c}\big(h+e^{cZ}\big).
$$
这是 $h^{a/2}\log^{a/2}(2+h)=O_a(h)$ 及杨氏不等式。用 716 得纯标记的 (2)。

对全部非真面，只借用原次序的估计。675 中上树到达顶边 $t$ 后的整组图正是 $V_+$。若要红拆，就在第一次拆分中；若不拆，整组只有一个止块，这张图在归并中。下半同理。这些操作的超额 $(pw-8g)_+$ 可求和，但取子集时超额未必单调。故使用 675 第 4 节的同一读法，**把要读的名单直接换成所读母图的名单**；无红拆时用归并的读法直接读相应半图。查找质量、重数、分档与列出概率都不变。674 给半图自己的超额估计，故 (2) 成立。

<a id="pairs"></a>

## 3　先合计再切开

先对每个 $Y$ 计在开投影、严格高度内真正相交的非真面无序对的权积和 $I_Y$。有
$$
                         \mathbb E\sum_X I_Y=O(N).               \tag{3}
$$
如 695，用 632 的 $\Omega_R$ 中每段，取其在严格层内的各次开到访。每个 $Y$ 至多两次。端点在原段端部或底图的，用原段数或 (1) 平方支付。真上沿及蓝端不在余域内。在路径外侧，正对已删单格，按 713 第 3 节被对岸中间体封住。在组间墙，若端点仍在 $\Omega_R$ 内，则属于该墙两岸的公共行，且严格在两岸的整列弦与真高度之间。确实本岸 $V$ 的侧弦不低于本岸整列弦，对岸原排覆盖本岸整侧，若此处对岸没有长列或点不高于对岸整列弦，便在对岸中间体内。故交对由 709 定理 1 支付。同一交线过同一面墙至多一次，沿墙则无开到访。由此得 (3)。

现在取三部分，
$$
             [V_-,U],\qquad [V_+,U],\qquad [V,V_-\cup V_+].
$$
最后一个上界是在共同边拼合的凹图。各按下图两片分为至多两只凸父体。开部均在前述严格层内，故真实交对用 (3) 至多六次。无需按两张半带图的权平方支付其间的跨越。

<a id="cut"></a>

## 4　最后一层只用半带图的 $3/2$ 阶矩

前两部分沿用 694：每组每半就是原树的根，原边项有新行数乘子，真行平方和由 706 支付。具体地，截面通过下图原角走到真屋面或遇原边，父体除真行外只有常数个面。原边乘各行权逐项用平方和。

第三部分为常面数父体，但不在这里套立方局部平面切割。设 $W_X=\omega(V_-)+\omega(V_+)$。按 629，实际接触若无原边遇到 $Y$，可从下图原片向角点走到上图。故各父体开部实际标签权至多 $W_X+x_Y$，原边费用至多 $x_Y$。用 631 的副本和 592 式 (3)，除已计的全局项、截面及实际交对外，每组只须
$$
                      O(1+x_Y^3+(1+x_Y)W_X).
$$
截面顶点权和也在此界内。由 $x_Y W_X\le x_Y^3/3+2W_X^{3/2}/3$，用 (1)、(2) 即得定理。$\square$

这样取完根以后，才把 $V$ 按 $f$ 分给 711 的两树继续用。无需在两边分别从真高度重新开始，也无需给某个无见证的中间蓝端重复定价。

<a id="english"></a>

## English proof

Take the random groups $X$ of Note 673 on arbitrary path components, allowing the single bounded preliminary trim. Set $s=\max_X a_i$, $t=\min_X b_i$, $V=V_X(s,t)$ and $Y=[V,U]$ on this common band. All these layers have a cutting of expected size $O(N)$, with disjoint open interiors avoiding $L$ and meeting at most $1/p$ original triangles each.

First,
$$
                 \mathbb E\sum_X e^{c(x_Y+\omega(V))}=O(N).
$$
On the $t$ axis use the two group boundary tickets. Give each possible line at reported column $E$ mass $w/h_E$ for ticket weight $w$. The expected total mass is $O(N)$ and the use probability is bounded by a constant times the product, by Note 673. The last rows of the groups give bounded interval depth. With both walls and $t$ fixed use the nested test of Note 712 for the unknown $s$. The first scaled list of size at least $z$ must be mark-free, of probability at most $e^{-z/4}$. For table mass $M$ the long readings of mass above $k$ have expected count at most $C\mathbb E M/k$, and the shorter readings have total product mass at most $CkM$. Take $k=\lceil e^{z/16}\rceil$ and use Note 674. Witness each end by a block attaining that extremum, with bounded reuse, and apply Note 710. No group height factor is claimed here.

Choose $f$ uniformly from the common strictly internal folds and put $V_-=V_X(s,f)$, $V_+=V_X(f,t)$. For every fixed $1\le a<2$,
$$
            \mathbb E\sum_X(\omega(V_-)^a+\omega(V_+)^a)=O_a(N).
$$
For ghosts on the upper graph pay contacts at $f$ by the group row graph in Note 706, and contacts at $t$ or with negative end $t$ by its witness as in Note 710. Otherwise the ghost is negative at $f$ and positive at $t$ and meets the left exterior side chord. Its first roof equality towards $t$ is actual by Note 654. The difference stays positive from $t$ to the original column end by convexity. This is a member of $K_i^+$ in Note 716 on the original leftmost column. Reflect for the other graph. The original heights $h$ used sum to $O(P)$ since $h\le 5H/4+O(1)$ and $\sum H=O(P)$. Each column has bounded use. Apply
$$
 (\sqrt{h(\log(2+h)+Z)}+\log(2+h)+Z)^a\le C_{a,c}(h+e^{cZ}).
$$
For the actual population use the readings of Note 675. Each graph is the mother of a first red split or one of the graphs in the final join for a single block. Read that graph's own list with the same records, probabilities, depths and classes, using Note 674. Taking a subset need not decrease the excess, so the test is applied directly to the graph.

The sum of weighted actual pair counts in the strict full layers $Y$ has expectation $O(N)$. Follow segments of Note 632 in $\Omega_R$ as in Note 695. Each layer has at most two visits per segment. Segment ends and the bottom graphs are paid by Note 632 and the first estimate above. The roof and blue ends are excluded. At path boundaries opposing singletons block the red side. At a group boundary an endpoint still in $\Omega_R$ must lie in the common rows above both whole column chords and below the roof. The opposite strip covers the side and otherwise its middle body would contain the point. Pay such crossings by Note 709, once per line per wall up to bounded incidence.

Split the layer into $[V_-,U]$, $[V_+,U]$ and $[V,V_-\cup V_+]$, with a concave concatenation in the last part. Each gives at most two convex parents, so a pair is counted at most six times within the full layer. No squared weight of the half graphs is needed. For the first two parts use the original roots of Note 694 with the length-weighted edge bound and the row squares of Note 706. For the last part let $W_X=\omega(V_-)+\omega(V_+)$. Following an original corner as in Note 629 bounds entering label weight by $W_X+x_Y$. There are constantly many facets. With Note 631 and equation (3) of Note 592 the remaining costs including section vertices are $O(1+x_Y^3+(1+x_Y)W_X)$ besides the global terms and actual pairs. Use $x_Y W_X\le x_Y^3/3+2W_X^{3/2}/3$ and the two moment estimates. The resulting full graph $V$ can now be clipped for both trees of Note 711.
