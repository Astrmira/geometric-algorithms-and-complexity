# 654　沿真折线传送负号端，中途可以换掉正号端

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [整段](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#run) · [两侧横贯](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [向一侧补弦](648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#negative)

<a id="main"></a>

## 1　端点在几列之外也可用

使用 633 的长列曲面，也可先作 652 的固定截短。把蓝小边沿一行的一侧连续接起来，称沿这条折线直通。经过每列时，它在该列中是一段完整的真折线；在列缝处可以在蓝线任一侧用相邻单位继续。以下只用这样的路，经过的每道列缝两侧都有一条参与的长列，且有普通的真实蓝线在同一高度直通。允许某一端就在相邻的被删单格列处停止。旧端点指 648 的端线记录，包括长列对岸的记录。

给定固定整数 $k\ge0$。在一条长列红侧上，设 $a$ 为一道真折线到达此侧的位置。若沿它走过至多 $k$ 条长列能到达一个旧端点，称 $a$ 有距离至多 $k$ 的见证。起步可以向任一侧，距离零允许任一岸。沿途通过的折线段应连接在同一普通真交段上。对每个给定旧端点，至多 $O_k(1)$ 个位置可由它这样见证，因为每个接头只有常数种局部延续。这里没有把中途的每个位置都加入中间凸包。

取一批在原长列闭红侧内的非零区间 $[a,b]$，每端均有距离至多 $k$ 的见证。按一条原长列的一侧计，区间的深度至多固定 $D$。写 $s_{ab}$ 为两端真实高度的直弦。

**定理 1。** 对某个 $c_{D,k}>0$，
$$
                    \mathbb E\sum_{[a,b]}
                  e^{c_{D,k}|G(s_{ab})|}=O_{D,k}(N).           \tag{1}
$$
$G$ 只计实际相遇的纯标记。若只看 $h(a)<U(a)$ 而 $h(b)>U(b)$ 的接触，传送时只须从 $a$ 出发。另一端 $b$ 的见证只用于支付真交段上的接触。

<a id="step"></a>

## 2　跨一列以前，先把区间缩到两岸都在的部分

先付两端在 $\widehat f$ 上的真实交段接触。由 633、648 及见证的有界重数，费用满足 (1)。$s_{ab}$ 在本列闭层内，因为它不低于整侧端点弦。若一张纯标记沿弦重合，按闭层避边可走到端点。故余下实际接触在开弦上严格换号。取负号端为 $a$。

记 $x$ 为实际交点。沿侧线从 $x$ 向 $b$ 走，必遇到一个 $h=U$ 的位置 $z$，在此以前 $s_{ab}\le h\le U$。因此这是实际三角形上的接触，不能被原边截停。$h-U$ 凸且在 $a$ 为负、在 $b$ 为正，故 $z$ 唯一，且 $a\le x\le z<b$。

若 $a$ 在任一岸已有旧端点，用 648 第 3、4 节的补弦。也可从 $z$ 沿墙向 $a$ 走，直到遇到从 $a$ 朝 $b$ 方向补齐的弦。开路段夹在补弦与真上沿之间，因此除了常数个定义标签外有实际接触。此时停止。

否则沿见证方向取要穿过的长列 $D'$。若方向向本岸，$D'$ 覆盖整个区间。若向对岸，$D'$ 在 $a$ 处也覆盖朝 $b$ 一侧的第一小段。否则 $a$ 就是一个旧端点。用 $c$ 表示从 $a$ 向 $b$ 在这条列中能走到的最远位置，不超过 $b$。若 $c<b$，则 $c$ 是对岸长列的原端点，其排在本侧仍覆盖整个 $[a,b]$，见 641 第 3 节。

* 若 $h(c)<U(c)$，则 $a<c<z$。从 $z$ 向 $c$ 作上面的补弦检验，改用 $c$ 作负号端。补弦从 $c$ 朝 $b$ 延到本排第一个不早于 $b$ 的选中端点，弦在 $z$ 处不高于 $U$。由 648 的侧面论证，得到实际补弦接触或常数个定义标签。
* 若 $h(c)=U(c)$，则 $c=z$，交给该处真实蓝线。
* 若 $h(c)>U(c)$，则 $z<c$。新弦 $s_{ac}$ 在 $[a,c]$ 上不低于 $s_{ab}$。在 $x$ 处 $h\le s_{ac}$，在 $z$ 处 $h\ge s_{ac}$。故在真实路段 $[x,z]$ 上遇到 $s_{ac}$，两端仍严格异号。此时继续。

$c=b$ 时直接用最后一种情形。以上也说明，若见证选择了另一蓝侧的相邻行来直通，在没有旧端点的接头，朝 $b$ 的一侧必能同样进入下一列。

<a id="cross"></a>

## 3　将这个接触送到另一道墙

取 $D'$ 上从 $a$ 到 $c$ 的小带，另一侧有相应的两个端点 $\bar a,\bar c$。画这条小带的四角图。已有接触在它的一条红弦上。若三角形实际遇到两条蓝边之一，用相应真交段。否则由 637 的两片论证，接触必横贯到另一条红弦，负号端仍是 $\bar a$。因为小带没有超出一条原长列，629 的闭层避边可以使用。

于是在下一道墙得到新的真区间 $[\bar a,\bar c]$。负号端继续沿同一条最初的真实折线前进。正号端若换过，此后采用新列端的真折线。至多越过 $k$ 条长列就抵达旧端点，或更早付费。若正号端对应的真实蓝边在中途被实际遇到，它要么来自原来的 $b$，要么来自一次 $c<b$ 的列端，均可用 633、648。

<a id="sum"></a>

## 4　为何沿途的弦和蓝线不会反复收费

对每份原区间和两种方向，预先只列会继续的那条路线。每次的 $c$ 只由几何决定。另列沿途所有能提前停下时用到的弦与蓝线，不根据三角形另开分支。每份原区间只列 $O(k+1)$ 处。

固定步数和任一开红单位。能到达这里的区间只会在路上缩短。其这一个单位沿相反方向逐行直通，回到原来该单位的先前位置，至多有常数种本岸或对岸的起步选择。故同一步同一墙侧的到达区间深度为 $O(D)$，合计为 $O_k(D)$。端点按相邻开单位和局部入射计，所有区间至少有一个单位长。所用的 $[c,b]$ 也是到达区间的一部分。按 648 第 4 节补齐到下一选中端点只将深度放大常数倍。所以 640 给出全部补弦的指数矩。用同样的深度，每个中途引入的列端只供应 $O_k(D)$ 次。每次最多跟随余下的 $k$ 步。初末蓝边的原始见证也只按固定 $D,k$ 重复。由 633、648 得真实交段的总矩。

每次在墙上向补弦走时，每道墙的常数个定义标签也只须逐区间付常数。起始区间总数期望为 $O_{D,k}(N)$，因可按负号端的旧见证计。对预列的各份名单用凸性，得 (1)。$\square$

整个传送保持真折线上的**负号端**。若强求两端都在每个相邻长列中一直延续，就无法通过中途列长发生变化的位置。

<a id="english"></a>

## English proof

Work on the surface of long columns of 633, possibly after the fixed trimming of 652. An old record is a selected end as in 648, on either bank. Follow a true blue fold through consecutive long columns. Each step crosses one whole column along an ordinary fold, using a row on either side at a junction. We require continuation on the same real intersection run without a third real face. The last record may belong to an adjacent, discarded one-cell column. Call a position on a red side witnessed within $k$ if one can get from it to an old record in at most $k$ such steps. One record witnesses $O_k(1)$ positions by bounded local incidence. None of the intermediate points need be added to the middle hull.

**Theorem.** Fix $k,D$. Take nontrivial red intervals $[a,b]$ within individual closed sides of long columns, between true folds witnessed within $k$. Require depth at most $D$ on each such side. Write $s_{ab}$ for the chord between the true heights. For some $c_{D,k}>0$,
$$
              \mathbb E\sum_{[a,b]}\exp(c_{D,k}|G(s_{ab})|)
                       =O_{D,k}(r^2+mp^3).
$$
Only actual contacts by pure marks are counted. For an actual contact with $h(a)<U(a)$ and $h(b)>U(b)$ we only need a path from $a$. The other witness pays for contacts on the true run through $b$.

**Shortening at a wall.** Pay contacts on the two true runs by 633 and 648 with bounded repetitions. The chord is in the closed layer since it dominates the full side chord. Coincidence along it can be followed to an end by 629. The remaining contacts are strict sign changes. Orient the interval with negative end $a$ and write $x$ for the contact. Going towards $b$ one reaches $h=U$ at $z$ with $x\le z<b$. Indeed $h-U$ is convex with negative and positive end values, so its zero is unique. Until that zero, $s_{ab}\le h\le U$ and the contact stays on the actual triangle by absence of original edges.

If there is an old record at $a$ on either bank, apply Sections 3 and 4 of 648. Equivalently, walk from $z$ towards $a$ to the chord from $a$ extended to the first selected position at or beyond $b$. The open walk stays between this chord and the true roof. The wall argument of 648 gives actual contact or one of constantly many defining labels. Stop.

Otherwise take the next long column $D'$ on the witness path. If it is on the current bank it covers all of $[a,b]$. On the opposite bank it covers at least the first unit towards $b$, since a change of column there would supply an old record at $a$. Thus even if the path uses the row on the other side of the fold, the row towards $b$ can be used too. Let $c$ be the last position it covers towards $b$, stopping at $b$. If $c<b$, the point $c$ is an old end of the opposite column, whose original chain still covers $[a,b]$ by Section 3 of 641.

* If $h(c)<U(c)$, then $a<c<z$. Walk from $z$ towards $c$ using the chord from $c$ extended towards $b$ to the first selected point at or beyond $b$ on that chain. At $z$ this chord is at most $U$. Again 648 gives actual chord contact or a defining label.
* If $h(c)=U(c)$ then $c=z$ and we have actual contact with its true run.
* If $h(c)>U(c)$ then $z<c$. On $[a,c]$ the new chord $s_{ac}$ dominates $s_{ab}$. At $x$ we have $h\le s_{ac}$ and at $z$ we have $h\ge s_{ac}$. This gives actual contact on the known segment $[x,z]$, with strict opposite end signs for the new chord. Continue.

The last case applies directly when $c=b$.

**Crossing.** Use the four-corner graph of the strip from $a$ to $c$ in $D'$. Its red chord has the contact just found. Either there is actual contact on a blue edge, paid by its real run, or the two-triangle argument of 637 crosses to the other red chord, still negative on the continuation of $a$. The strip is inside a single original long column, so the closed-layer argument of 629 applies. Continue on the next wall. The negative end follows the original witness path. The positive end may have been replaced by a column end. Its run therefore comes from the original $b$ or a replacement $c<b$. In at most $k$ crossings one reaches an old end or pays earlier.

**Summation.** For each orientation prelist the unique continuing route and all possible early payments. The choice of $c$ depends only on geometry. This costs $O(k+1)$ entries per interval, independently of the triangle. At a fixed step, a given open red unit can be traced straight back along its row, since the transported intervals only shrink. There are constantly many initial bank and direction choices. Thus arriving depth is $O(D)$ per step and $O_k(D)$ overall. Count endpoints by incident open units, using nonzero interval length and bounded local incidence. The suffixes $[c,b]$ also lie in the arriving intervals. Extension to the next selected point increases depth by only a constant factor by Section 4 of 648. Hence 640 pays all extended chords. Each replacement end is used $O_k(D)$ times and followed for at most $k$ more steps. Initial witnesses have bounded multiplicity as well. Apply 633 and 648 to the runs. The expected initial count is $O_{D,k}(r^2+mp^3)$ by the old witnesses, and the exceptional defining labels cost only a constant per listed wall. Convexity applied to these bounded lists proves the estimate. $\square$
