# 789　成对读取时，允许一头在上链的任意内点

2026-12-19 · [English proof](#english) · [后表质量](788_mass_on_corners_after_inserting_the_missing_chords.md#weighted) · [记录排序](775_probe_prices_without_conditioning_on_the_random_reserves.md#sum) · [有限弦](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#main) · [普通端点](782_two_independent_reserves_and_direct_signals_at_corners.md#prices)

<a id="main"></a>

## 1　给定先验表

条件于先验资料。保留 788 第 3 节的独立状态和余量。先验表列若干全序轴，轴上有第一类位置 $\alpha$。另有若干 788 的多边形，列出上链 $V$ 及其标记。每个有标记的多边形内，每个 $t\in V$ 给一个第二类位置 $\beta(t)$，含轴名和坐标。同一顶点只报一个位置，有限个方向可以分开做。设
$$
      M=\#\{\alpha\}+\#\{\text{标记}\}.
$$
**所有上链顶点数不计入 $M$。** 随机状态在各多边形中给出观察到的整弦，增加观察只添弦。下文只取同轴的 $\alpha,\beta(t)$。

固定一对位置。允许在观察后指定若干份可用资料，每份给出下列对象。

* 包含 $t$ 的细格也含两处标记 $a<t<b$，给一个数 $h$，不小于该格在 $(a,b)$ 内的 $V$ 点数。
* 给出未观察标签的一份名单 $Y$。可以用 788 第 3 节的统一报告和余量改动，参数 $d,D,L$ 固定。放回名单的任意子集，$t$ 仍与某标记在一个细格内。

使用 788 时对同一对位置只取最大权的一份资料。没有可用资料取空。在余量需要改动时，要求最大者的选择在改动后可逆。可用 769 的分组方法。具体地，对只在一个目标以后出现的末点名字，在同一组中它至多许可一个目标，增大它的余量不会新许可别的目标，且不会使该目标失效。目标的权及几何限制只看状态、先验表和该目标本身，不能另读余量。可分固定种类求和。

另有一次辅助抽取。实际使用若干位置对，每次有一份上述资料。给定状态和余量后，对每一固定位置对，**全部使用的次数期望**至多 $B/h_*$，其中 $h_*$ 是该对所有可用资料的最小 $h$。无资料不得使用。每条轴上实际使用的闭区间 $[\alpha,\beta(t)]$ 的期望覆盖重数至多 $b_0$，允许两个端点颠倒。$B\ge1$。

**定理 1。** 设 $W$ 为实际所用名单的总权，存在只依赖报告参数的 $c>0$，使
$$
 \mathbb E\#\{\text{使用且 }W\ge z\}
         \le C M\left(b_0/k+B k e^{-c z}\right),
             \qquad k\in\mathbb N_{\ge1},\quad z>0 .             \tag{1}
$$
这里的期望仍给定先验资料。若每份名单可拆为常数批，分批满足同样假设，仍有 (1)，允许改变常数。

<a id="proof"></a>

## 2　只在一类位置上查距离

区间中含 $k$ 个以上第一类位置时，由期望重数，次数期望至多 $b_0 M/k$。对其余区间，**从第二类位置向第一类位置查**，每向至多 $k$ 个第一类位置，用坐标重数计。短查候选集完全由先验资料固定。无须给每个 $\alpha$ 数单独的上链顶点。

对每份短查候选，取最大权名单。系数取 $1/h_*$。例如若两种可用资料的标记对不同，含 $t$ 的原细格在 $I(t)$ 内的点数仍不超过其中较小的 $h$，因为 $I(t)$ 同时落在两段之内。故放回任一批后，只要仍共用一处标记，788 式 (3) 对此系数成立。这也处理了取最大名单的资料恰有较大 $h$ 的情形。若 $t$ 已有标记直接用质量一。

用 788 式 (4)。每个结果下，一个顶点的质量最多计 $2k$ 次，逐多边形的质量和用该篇式 (2)。故沿全部短查候选的加权指数和的期望至多 $C k M$。乘回 $B$ 并取尾得 (1)。同一位置对上各份**实际使用**的资料可能取决于辅助抽取。先用最大值取界，给定状态和余量时再用使用次数，这是应用 788 的次序。$\square$

<a id="sign"></a>

## 3　可以使用的符号

若每一份名单中的标号在这只多边形里不产生弦，或支撑在 $t$ 高于上链，则可按 788 分成两批。在应用 737 的差集或 765 的共同穿越时，分批以后仍然能报告放回者。对于一份给定的完整穿越名单，可以选取满足上述条件且权最大的一批再用报告；它的子集仍为原名单的子集。若对可用目标作比较，必须用符合条件的子名单本身比较，不能先选未分批总量最大的目标再删除不合条件者。

另一个可用情形是支撑虽在 $t$ 下方，却在某个共格标记处也在下方，并能在整批中固定这个标记。第 1 节不要求它恰是 $a,b$ 中的一处。若支撑在 $t$ 下方而在所有共格标记处都在上方，则该标签不在本定理的保持范围内。

<a id="english"></a>

## English proof

### Two types of positions

Condition on a prior table. Use the independent states and reserves of Section 3 of 788. The prior gives ordered axes with first positions $\alpha$, and polygons as in 788 with marks on the upper vertices $V$. Ignore polygons without marks. Each $t\in V$ supplies a second position $\beta(t)$ including an axis name and coordinate. Use one position per vertex, treating a bounded number of directions separately. Put
$$
       M=\#\{\alpha\}+\#\{\text{marks}\}.
$$
There is no charge for the number of unmarked vertices. The observed states give entire chords in each polygon, with insertions only adding chords. Use pairs of positions on the same axis.

For any fixed pair we allow choices after observation. Each gives marks $a<t<b$ in the cell of $t$ and a number $h$ at least the count of vertices of that cell in $(a,b)$. Each supplies a list $Y$ of unobserved labels with the uniform report and reserve change of Section 3 of 788 for fixed $d,D,L$. Upon inserting any subset, $t$ still shares its cell with some mark.

At a pair maximize the list weight over available choices. When a reserve change is used this selection must be reversible. For instance, in a class of 769 a terminal name can enable at most one target and occurs beyond that target. Raising its reserve cannot newly enable another or disable this one. The target weight and geometric restrictions in this application depend on the state, prior and target, without further reserve dependence. Boundedly many classes can be treated separately.

Allow auxiliary random choices of uses with any qualifying data. Conditional on the states and reserves the expected total number of uses of a given pair is at most $B/h_*$ for $B\ge1$, where $h_*$ is the smallest available $h$. There is no use without qualifying data. At each coordinate on each axis the expected depth of the closed intervals between paired positions is at most $b_0$.

**Theorem 1.** For the weights $W$ charged on actual uses, conditional on the prior,
$$
  \mathbb E\#\{\text{uses with }W\ge z\}
  \le C M(b_0/k+B k e^{-cz}),\qquad k\ge1,\quad z>0 ,
$$
with $c>0$ depending only on the report parameters. A bounded number of parts satisfying the same conditions can be combined by changing the constants.

### Looking only for first positions

Pairs with more than $k$ first positions in their closed interval use at most $b_0 M/k$ in expectation by depth. Enumerate all remaining prior candidates starting at each second position. At most $k$ first positions on each side qualify, counting multiplicities. This enumeration does not use the random outcomes.

For a candidate with qualifying data give its maximum list coefficient $1/h_*$. If $t$ is unmarked, the fixed block $I(t)$ of 788 lies in every available interval $(a,b)$. Thus the initial cell contains at most $h_*$ vertices there, even if the maximizing list uses a larger $h$. Every insertion in that list retains some mark with $t$. Equation (3) of 788 dominates the coefficient. For marked $t$ use unit mass.

Use (4) of 788. Each vertex mass appears at most $2k$ times on every output. The sum of masses in a polygon satisfies (2) there. Thus the total expected weighted exponential sum for these candidates is at most $C k M$. For actual uses first dominate by the maximum, then apply the conditional use bound. Multiply by $B$ and take the tail. $\square$

### Signs

A list producing no chord or a line above $t$ in this polygon can be split into two batches as in 788. The difference reports in 737 and the common crossing reports in 765 still work on their subsets. One can select the best qualifying part and maximize its own weight over targets. Maximizing the unrestricted weight before discarding ineligible labels need not give that bound.

A line below $t$ is also covered if a mark of the same initial cell lies above the line and the batch can keep that same mark. It need not be $a$ or $b$. Lines below $t$ but above all marks of the initial cell do not satisfy this retention condition.
