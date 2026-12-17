# 418　同块短弦可以向全行外推，只需抽亚幂个块

2026-12-17 · [English proof](#english) · [局部半径](398_stable_join_and_intersection_at_local_horizontal_radii.md#main) · [块内恢复](400_recovery_inside_cells_near_the_incidence_exponent.md#induction) · [中间行计数](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#use)

<a id="main"></a>

## 1　保留最后一次换半径之前的精度

用 400 的条件、分块和种子，记 $I=Jm$。行表各标号的横坐标均在 $[0,1]$。每个块内的计算可分别选择，以下只需付实际取用的块的种子费用。

**引理 1。** 可以指定一批行块对，覆盖 $I-o(I)$ 次出现，使每个指定对 $(i,D)$ 都可以只从 $D$ 的种子算出一条直线 $g_{iD}$，满足
$$
          |g_{iD}'-s_i|\le100 M H_i,\qquad
          |g_{iD}(x_u)-y_u|\le 500 M H_i\quad (u\in S_i).           \tag{1}
$$
其中 $M$ 是 400 的固定多项式误差因子。计算只增加一次连线。

**证明。** 沿用 400 第 3 节最后一次使用 398 引理 4 **之前**的点估计。在每个冻结的非空行块交 $S$ 中，$l=|S|\ge\log(2m)$，这些估计的长度参数是各自到 $S$ 中第 $k=\lceil\alpha_t l\rceil$ 近标号的横距，$\alpha_t\to0$。因而 $k=o(l)$ 一致成立。去掉缺少超过 $l/4$ 个估计的交，代价为 $o(I)$。

在剩余的交内取有估计的最左、最右项 $v,z$，真实横距为 $d>0$。两者的第 $k$ 近横距都不超过 $d$，因为其间连同两端至少有 $3l/4$ 个标号。设 $Y=y-s_i x$，两估计点的横距至少为 $d(1-2M/F)\ge d/2$，其 $Y$ 之差至多 $(10+2M)H_i d$。两估计点的连线因此满足第一项。对行内任一 $u$，从估计的 $v$ 外推，所走横距至多 $1+Md/F\le2$。故误差至多
$$
       10 H_i+ M H_i d+200 M H_i\le500 M H_i.
$$
这里不要求 $d$ 有固定下界。若先把局部半径放宽成整行半径，除以极小的 $d$ 就可能没有上述保证。$\square$

<a id="lists"></a>

## 2　一份清单有接近全部块数的选择

**定理 2。** 可预先标记 $I-o(I)$ 个出现。随后任给 $m^{O(1)}$ 份清单，每份是一标号 $u$ 和至少 $m^{1-o(1)}$ 条满足 $(i,u)$ 已标记的不同行。可只选 $m^{o(1)}$ 个块，使每份清单至少有一行可按引理 1 在所选的某个块内算出直线。同一份选择同时服务于全部清单。

**证明。** 对每个 $(i,u)$，考虑所有不同于 $u$ 的行内 $v$。只允许 $(i,D(v))$ 已指定，且在 $u$ 的相应侧有
$$
                   d_{\operatorname{sgn}(x_v-x_u)}(u,D(v))<2h,
$$
其中 $h=m^{o(1)}$ 由 417 第 3 节给出。前一条件至多排除 $m\cdot o(I)$ 份三元组，后一条件再排除 $o(Jm^2)$ 份。故可标记那些至少还有 $m/2$ 个 $v$ 的出现，只有 $o(I)$ 个未标记。

固定一份清单。可用 $(i,v)$ 至少有 $m^{2-o(1)}$ 份。固定 $D$ 和一侧，只要有一份用到该侧的 $D$，就只有少于 $2h$ 条行可在该侧使用它。每条行在该块内至多有 400 中的 $c=m^{o(1)}$ 个冻结项。两侧合计至多 $4hc$ 份，故清单有至少 $m^{2-o(1)}$ 个不同的可选块。

设块总数为 $B\le m^{2+o(1)}$，各非空清单的可选块数下界为 $b\ge m^{2-o(1)}$。清单共 $A\ge1$ 份时，均匀有放回抽取 $\lceil(B/b)\log(2A)\rceil=m^{o(1)}$ 次，漏掉任一指定清单的概率至多 $1/(2A)$，得证。$\square$

<a id="copies"></a>

## 3　可以要求许多份互不共用标号的输入

**推论 3。** 对相同的清单，可同时取 $m^{2-o(1)}$ 套两两不交的块集合，每套至多 $m^{o(1)}$ 个块，且每套分别满足定理 2。

**证明。** 对全部块作均匀随机排列，分为尽量多的等长段，每段长度取 $\lceil(B/b)\log(2AB)\rceil$，忽略余项。每个完整段都是无放回均匀样本，漏掉任一指定清单的概率至多 $1/(2AB)$。对段和清单取并。完整段数为 $m^{2-o(1)}$。每块只使用本块的标号，故不同套的种子标号也不交。这里假设至少有一份清单。$\square$

<a id="english"></a>

## English proof

Use the hypotheses, blocks and seeds of 400 with $I=Jm$, and assume the original abscissae are in $[0,1]$.

**Local extrapolation.** One can designate row-block pairs covering $I-o(I)$ entries such that from the seeds of a designated block $D$ alone one obtains a line for the designated pair $(i,D)$ with
$$
          |g_{iD}'-s_i|\le100 M H_i,\qquad
          |g_{iD}(x_u)-y_u|\le500 M H_i\quad (u\in S_i),
$$
where $M$ is the polynomial precision factor of 400. This takes one additional join.

Indeed, use the estimates of 400 §3 *before* the final comparison of local radii with whole-row radii. Each frozen intersection $S$ of size $l\ge\log(2m)$ uses distances to the $k$th nearest other entry of $S$, with $k=\lceil\alpha_t l\rceil=o(l)$ uniformly. Discard intersections missing more than $l/4$ estimates at a cost of $o(I)$ entries. Take the leftmost and rightmost estimated labels in true order, with true horizontal distance $d>0$. Both local radii are at most $d$, since the closed interval contains at least $3l/4$ labels. The estimated horizontal distance is at least $d(1-2M/F)\ge d/2$. The difference in $y-s_i x$ is at most $(10+2M)H_i d$, giving the slope estimate. Extrapolating from the first estimated point to any row entry travels at most $1+Md/F\le2$ horizontally. The error is at most $10H_i+MH_i d+200MH_i$. No lower bound on $d$ is needed.

**Lists.** Mark all but $o(I)$ entries in advance as follows. For $(i,u)$, count $v\ne u$ on its row with $(i,D(v))$ designated and $d_{\operatorname{sgn}(x_v-x_u)}(u,D(v))<2h$, using $h=m^{o(1)}$ of 417 §3. The failures of the two conditions cost $m\cdot o(I)$ and $o(Jm^2)$ triples, respectively. Mark entries with at least $m/2$ choices.

Now give any $A=m^{O(1)}$ lists, each specifying a label $u$ and at least $m^{1-o(1)}$ distinct rows marked at $u$. There are $m^{2-o(1)}$ usable pairs $(i,v)$ per list. For a fixed block and side used by at least one such pair, fewer than $2h$ rows use it on that side, each with at most $c=m^{o(1)}$ frozen entries by 400. Thus each block accounts for at most $4hc$ pairs, and each list has at least $b=m^{2-o(1)}$ available blocks. Among $B\le m^{2+o(1)}$ blocks, sampling $\lceil(B/b)\log(2A)\rceil=m^{o(1)}$ times uniformly with replacement hits all lists with positive probability when $A\ge1$. This supplies a line from at least one row per list.

**Disjoint copies.** In fact one can take $m^{2-o(1)}$ pairwise disjoint sets of blocks, each working simultaneously for all these lists. In a uniform random permutation of the blocks take consecutive complete groups of length $\lceil(B/b)\log(2AB)\rceil$. Each group is a uniform sample without replacement and misses a fixed list with probability at most $1/(2AB)$. Take a union bound over all groups and lists. Distinct groups use disjoint seed labels since each block uses only its own labels.
