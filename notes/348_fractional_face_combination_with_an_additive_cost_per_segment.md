# 348　单面叠加的加法界，允许用重叠子族作分数覆盖

2026-12-17 · [English proof](#english) · [端位与限制序列](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main) · [组规模](346_sharp_weighted_combination_for_a_single_segment_face.md#main) · [单面的一致性](https://arxiv.org/pdf/2512.11445#page=9)

<a id="main"></a>

## 1　原有面长只加一次

设 $S$ 为 $n\ge1$ 条一般位置的平面闭线段，允许同支撑上的段有正间隔。固定一个参考点，子族 $H$ 单独排列的参考面有向边侧数记为 $c(H)$，沿用 [345](345_counting_old_sides_after_new_segments_are_added.md#main)。记 $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$。

**定理 1。** 令 $H_j\subseteq S$，允许相互重叠。

1. 若每条段都指派给一个含有它的 $H_j$，第 $j$ 组有 $a_j$ 条实际指派给它，则对任意编号有
$$
      c(S)\le \sum_j c(H_j)+
         O\left(\sum_j a_j\mathcal A(j)\right).       \tag{1}
$$
各组只按原线段数付新增费用。任意正权之和不超过一时，也可把 $j$ 换成相应权重的倒数。
2. 若 $\lambda_j\ge0$ 且 $\sum_{j:s\in H_j}\lambda_j\ge1$ 对每段 $s$ 成立，写 $W=\sum_j\lambda_j$，则
$$
     \boxed{\displaystyle c(S)\le \sum_j\lambda_j c(H_j)+
        O\left(n\mathcal A(W)\right).}        \tag{2}
$$
余项只按覆盖权之和计，允许同一段在大量子族中重复出现。

<a id="fractional"></a>

## 2　先证三阶序列的分数版本

在 [347](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main) 的序列 $Z$ 中，用非负权 $\lambda_j$ 的字母子集 $T_j$ 分数覆盖全部 $a$ 个字母。记 $C_j$ 为压缩限制的长度。有
$$
       |Z|-a\ \le\ \sum_j\lambda_j(C_j-|T_j|)+O(a\mathcal A(W)).   \tag{3}
$$

对字母 $x$ 的每个间隔 $I$，若 $x\in T_j$ 且其开内部有 $T_j$ 中的字母，就从第 $j$ 组收 $\lambda_j$。每组支付的正是 $\lambda_j(C_j-|T_j|)$，因为保留 $x$ 后，压缩只把中间不余任何本组字母的间隔消去。令 $m_I$ 为一减去所收总额的正部，$0\le m_I\le1$。它不超过含 $x$ 且在 $I$ 内没有本组字母的各组权重之和。

每组的后一种间隔开部互不相交。因此在任一个端位 $t$ 处有 $\sum_{I\ni t}m_I\le W$。按各 $m_I$ 的概率选取间隔，在 347 式 (1) 第一式取 $b=\lceil W\rceil$，端位负载期望至多 $2aW$。故总缺额是 $O(a\mathcal A(W))$，得到 (3)。对只用部分字母的序列，把所有 $T_j$ 先限制到实际字母表即可。

<a id="order"></a>

## 3　回到有多圈边界的面

下面给出系数一所需的细节。记合并后参考面的各边界游走为 $\zeta$。在每一圈中按前进方向给线段赋两个标号，选一处切开，按[有向弧一致性及线性化步骤](https://arxiv.org/pdf/2512.11445#page=9)将每个有向标号至多拆成两个标号。得到三阶序列 $Z_\zeta$。每条原段属于整个平面图的一个连通分支。一个连通平面图对指定面只有一个边界游走，故同一原段不能分属两圈。这样
$$
       \sum_\zeta |Z_\zeta|=c(S),\qquad
       \sum_\zeta |\operatorname{alph}(Z_\zeta)|\le 4n .           \tag{4}
$$

给任意 $A\subseteq H\subseteq S$，只读来自 $A$ 的标号并压缩相邻重复，所得长度记为 $r_\zeta(A)$。有
$$
                \sum_\zeta r_\zeta(A)\le c(H)+O(|A|).              \tag{5}
$$
这是[单面叠加证明第 1、2 步](https://arxiv.org/pdf/2512.11445#page=9)在有向边侧计数下的形式。以下说明其中出现的误差。

- 先不拆有向标号。在 $\zeta$ 中只读来自 $H$ 并集的一个连通分支 $J$ 内的 $A$ 段。所读的边侧按循环次序是 $J$ 单独排列的参考面边界的子序列，暂时保留所有被新段加上的分点。确实，可以在 $\zeta$ 所属的整个图分支内删到 $J$，先保留一棵接回 $J$ 的森林，删去其余非桥边，再逐个删无关叶子。每步保持连通，删非桥边拼接两面，删叶子消去来回两步，保留的边侧循环次序不变。所有保留的所读边侧仍接触参考面。去掉额外分点时，同一旧边侧在循环中相邻的部分全部压成一个，线性切开至多多一次。$J$ 的这些旧边侧也都在 $H$ 的参考面上，因为在全图中已接触该面，其他 $H$ 分支不碰此边。在每个有向标号下合并来自不同旧边的同号部分只会缩短。
- 再把同一圈内 $H$ 各分支的所读部分合起来。设有 $u$ 个贡献了 $A$ 段的分支。只读分支名并压缩后，不能有两个不同分支交替四次。可把整图的这个面按边界游走展开为圆周，向图侧看两条分别在各分支内连接同名位置的路。形式上，在球面上取整图这一连通分支的细正则邻域，沿所看边界圈把读到的位置短接到边侧内部。两条路在圈的同一闭圆盘内，各自除端点外可避开圈，分支相离使两路不交。若四点交错即矛盾。故至多 $2u-1$ 个连续段（$u>0$ 时）。将分支单独压缩改成按段压缩，至多多付这些段的切口数。
- 最后补回标号拆分。每个有向标号按其出现次序至多切为两段，故每个至多多一次。跨所有圈实际读到的分支数和有向标号数合为 $O(|A|)$，得 (5)。

<a id="apply"></a>

## 4　合计

在每个 $Z_\zeta$ 中给来源为某段的所有符号采用该段的指派。记实际指派的子族为 $A_j\subseteq H_j$，该组的压缩限制长度正是 $r_\zeta(A_j)$。由 347 定理 3、(4) 和 (5) 得 (1)。对分数情形，把权 $\lambda_j$ 看成一段相应长度的区间。对每条 $s$，在各个含 $s$ 的组的区间中选出总长恰为一的前缀，允许不同段的前缀重叠。把各区间按全部前缀端点分段。在每个小区间上给原 $H_j$ 指定一份 $A\subseteq H_j$，包含前缀覆盖这小区间的那些段。这样小区间长度总和仍为 $W$，每段在所指定子族上的覆盖总权恰为一，故按长度加权的 $|A|$ 合计为 $n$。在每个圈上用这些 $A$ 的在场标号作 $T_j$ 应用 (3)，指标现在遍历小区间。由 (4)、(5) 求和，原面 $c(H_j)$ 的总系数至多 $\lambda_j$。得到 (2)。$\square$

对同一支撑上的分开段，先略作一般扰动，保持所有子族交点次序、参考面和嵌套。各式均按原有向边侧计数。

<a id="english"></a>

## English proof

Use directed side counts at a common reference point. For $n$ segments $S$, let possibly overlapping subfamilies $H_j$ cover $S$. If $a_j$ segments are assigned to $H_j$, each to one containing family, then for any numbering
$$
      c(S)\le\sum_j c(H_j)+O\left(
                                      \sum_j a_j\mathcal A(j)\right).
$$
Here $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$. For nonnegative weights covering each segment to total weight at least one and $W=\sum_j\lambda_j$, we have
$$
      c(S)\le\sum_j\lambda_j c(H_j)+
           O\left(n\mathcal A(W)\right).
$$

First consider an order-three word $Z$ on $a$ used letters fractionally covered by alphabets $T_j$. For each consecutive gap of $x$ collect $\lambda_j$ whenever $T_j$ contains $x$ and at least one interior letter. Each group pays exactly $\lambda_j(C_j-|T_j|)$ with $C_j$ its compressed restricted length. The remaining deficit to one, truncated below at zero, is at most the total weight of the sets containing $x$ with no interior letter. Within any such group the latter gaps have disjoint interiors. Hence the sum of deficits at each global first or last position is at most $W$. Select each gap with probability its deficit and apply the first bound in [347](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main) with $b=\lceil W\rceil$. Expected total load is at most $2aW$. This gives
$$
      |Z|-a\le \sum_j\lambda_j(C_j-|T_j|)+O(a\mathcal A(W)).
$$

Use the [consistency and linearization steps of the single-face combination proof](https://arxiv.org/pdf/2512.11445#page=9). On each boundary walk $\zeta$ distinguish the directions and split each directed symbol at most once in its occurrence order to get an order-three word $Z_\zeta$. Each segment contributes to at most one walk since it belongs to one connected graph component. The sum of word lengths is $c(S)$, with at most $4n$ letters in all. For every $A\subseteq H$ the sum of compressed restrictions to symbols from $A$ is at most $c(H)+O(|A|)$.

For the last statement, first ignore symbol splits. Read on a walk just the segments of $A$ in a connected component $J$ of the union of $H$. Its sides keep their cyclic order on the face of $J$ at the reference point. Indeed, keep a forest attaching the remaining vertices to $J$, delete the other non-bridge edges, then delete unrelated leaves. Merging faces and erasing leaf excursions preserve the cyclic order of surviving sides. Suppress subdivisions by new segments. Portions of each old directed side become one run in cyclic order, with at most one extra cut per component upon linearization. The old sides actually used are incident to the reference face of $H$, since they were accessible in the full arrangement and other components of $H$ do not touch them. The compressed names of components contributing a segment of $A$ along one walk cannot alternate four times. On a thin regular neighborhood boundary of the full connected component, such alternation would give two disjoint paths between interlacing endpoints on the same disk side, by joining through the two disjoint components of $H$. Thus $u$ participating components give at most $2u-1$ runs for $u>0$. Compressing separately on those runs costs at most that many additional cuts. Splitting directed symbols at most once adds at most one per directed symbol, and both the number of participating components and the number of symbols before splitting are $O(|A|)$.

Apply [347, Theorem 3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add) to the assigned symbols on each walk. Use the restriction estimate with the assigned subfamily as $A$. For fractional weights view each weight as an interval. For each original segment choose prefixes of the intervals containing it of total length one. Partition the intervals at all prefix ends, and take as $A$ on each piece the segments whose prefixes contain it. The weighted sum of the assigned sizes is $n$, and the weights of pieces of each $H_j$ add to $\lambda_j$. Apply the word inequality to these assignments and sum using the restriction estimate. Separated collinear pieces can be perturbed preserving all the finite arrangements and face nesting.
