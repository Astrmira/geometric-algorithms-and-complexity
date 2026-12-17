# 351　单面交点中可同时保留哪些稀疏而反复出现的关系

2026-12-17 · [English proof](#english) · [支配段](289_localizing_the_cost_of_a_dominating_family.md#main) · [单侧](345_counting_old_sides_after_new_segments_are_added.md#main) · [全体子族的标记](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main)

<a id="main"></a>

## 1　直接选真交点

给 $N\ge1$ 条平面闭线段 $S$，位置同 345。固定一张开面 $F$ 和其中的参考点。取 $F$ 闭包中的任意一批不同真交点，把它们看成段之间的边，记所得简单图为 $G$。允许只要求计数满足另外几何限制的交点。所有段的相交图记为 $J$，其边数记为 $j$，闭邻域为 $\Gamma[s]$。邻域、度数若在 $J$ 中计算，包含那些完全看不到 $F$ 的交点。令
$$
                B=L_i(2+j/N),\qquad i\ge1\ \text{固定},
$$
其中 $L_i$ 取 [183 §1](183_dominating_segments_and_single_face_complexity.md#result) 的定义。

**定理 1。** 对任意正整数 $b,k$，可以从 $G$ 删掉至多
$$
                        C_i N\big(k+\mathcal A(b)\big)            \tag{1}
$$
条边，余图度数记为 $d_s$，活动集 $V=\{s:d_s>0\}$，同时满足

1. 每条 $s\in V$ 有 $k\le d_s\le\deg_J(s)< B$。
2. 对**所有** $s\in S$ 有
$$
                   \sum_{v\in\Gamma[s]}d_v\le C_i B.             \tag{2}
$$
3. 对任意 $A\subseteq V$ 和 $A\subseteq H\subseteq S$，$H$ 单独排列中，位于 $A$ 段上的参考面有向边侧数至少为
$$
                 \frac12\sum_{s\in A}d_s-5|A|-\frac{8N}{b}.      \tag{3}
$$
这些边侧可以取为全排列中贴着所留交点的有向边侧的像。[350](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main) 的像会在删段后扩展，原来的端点不一定还是交点。

于是 $V$ 在整个相交图中每个闭邻域只占 $O_i(B/k)$ 条段。当 $k\ge40$，$|A|\ge64N/(bk)$ 时，**不论再加回哪些原段**，这些 $A$ 段在所给参考面上的费用均至少 $k|A|/4$。允许 $V$ 为空。若原有交点数远大于 (1)，必有相应多的实际交点留下。

<a id="remove"></a>

## 2　先删去整段及其邻域

对 $D\subseteq S$ 写 $H=\Gamma[D]=\bigcup_{s\in D}\Gamma[s]$。$D$ 支配 $H$，所以 [289 式 (1)](289_localizing_the_cost_of_a_dominating_family.md#main) 取 $T=2+j/N$ 给出
$$
                  c(H)\le C_i(N+B|D|).
$$
由 [345 式 (4)](345_counting_old_sides_after_new_segments_are_added.md#mixed)，在全部原段的排列里，接触 $H$ 的 $G$ 边数满足
$$
                         e_G(H,S)\le C(N+B|D|).                 \tag{4}
$$
这里 $C$ 只依赖 $i$，每条边即使两端都在 $H$ 也只计一次。

**大度数。** 各段独立以 $1/B$ 的概率入 $D$。任一 $\deg_J(s)\ge B$ 的段以至少 $1-e^{-1}$ 的概率在 $H$ 中。因此 (4) 的期望给出所有接触这些高次段的 $G$ 边只有 $O_i(N)$ 条。删掉它们。可以直接删，无需确定随机样本。

**邻域。** 在余图内，只要某个 $\Gamma[s]$ 仍接触超过 $2CB$ 条边，就删掉所有这些边。所选中心合成 $D$。删去的边各不相同，都在原图的 $e_G(\Gamma[D],S)$ 内。故 $2CB|D|\le C(N+B|D|)$，从而 $B|D|\le N$，合计只删 $O_i(N)$ 条。每条边在度数和中至多计两次，得到 (2)。这个过程一直用最初的闭邻域，故被删段也仍可作中心。

<a id="recur"></a>

## 3　再选跨长间隔的边侧

对留下的每个交点选一个接触 $F$ 的角域，用其两条有向边侧分别作为交点在两条段上的记录。每个有向边侧至多记录两个交点。若一条记录不在 [350](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main) 的 $M_b$ 中，就删去这个交点。按该文式 (1)，共删 $O(N\mathcal A(b))$ 条边。最后反复删去当前度数小于 $k$ 的点及其入射边。每个点至多承担一次，合计不到 $kN$ 条边。这样得到 (1) 和第 1 条，后两步不破坏 (2)。

给 $A,H$，在各 $s\in A$ 上读余图交点记录。去重后至少有 $\frac12\sum_{s\in A}d_s$ 份有向边侧，代入 350 式 (2) 即得 (3)。$\square$

<a id="sample"></a>

## 4　若先抽样，大度数可对原表定义

每标签给至多两条互不相交的段，按标签以概率 $0<t\le1$ 独立抽样。记 $d^0_s$ 为原表中相交的不同标签数。令
$$
                       B_t=L_i(2+t j/N).
$$
对每份样本任取一张开面，数接触至少一条 $t d_s^0\ge B_t$ 段的不同真交点。这个数的期望为 $O_i(tN)$。因此还能在样本上应用定理 1 时，先排除这些段而不改变期望中的线性项。这里定理 1 中的 $B$ 仍按该次样本实际取值。

**证明。** 入样标签再独立以 $1/B_t$ 概率标记。取标记段及其在样本内的闭邻域，用 289 式 (1) 取 $T=2+t j/N$，再用 345。接触该闭邻域的参考面真交点数期望至多
$$
             C_i\big(tN+B_t(tN/B_t)+t^2j/T\big)=O_i(tN).
$$
所计开面可在样本出来后选定，必须早于额外标记。若一条入样段在样本内碰到至少 $B_t/2$ 个标签，给定该样本，碰到标记的概率至少 $1-e^{-1/2}$。故接触这些段的交点已得所需上界。

对其余 $x=t d_s^0\ge B_t$ 的段，条件于它入样，邻标签数为均值 $x$ 的二项变量。落到 $B_t/2$ 以下的概率至多 $e^{-x/8}$。落入时它所参与交点数小于 $B_t$，因每标签至多两段。按 $s$ 相加，至多 $t\sum_s B_t e^{-B_t/8}=O(tN)$。$\square$

<a id="english"></a>

## English proof

Let $G$ be any selection of distinct crossings on the closure of a face of $N$ segments, viewed as edges on the segments. Write $J$ for the full intersection graph with $j$ edges, $\Gamma$ for its closed neighborhoods, and $B=L_i(2+j/N)$ for a fixed level of [183](183_dominating_segments_and_single_face_complexity.md#result). For positive integers $b,k$, delete $O_i(N(k+\mathcal A(b)))$ edges. The remaining degrees $d_s$ and support $V$ can simultaneously satisfy
$$
   k\le d_s\le\deg_J(s)<B\quad(s\in V),\qquad
   \sum_{v\in\Gamma[s]}d_v=O_i(B)\quad(s\in S).
$$
For every $A\subseteq V$ and $A\subseteq H\subseteq S$, the reference face of $H$ has at least $\frac12\sum_{s\in A}d_s-5|A|-8N/b$ directed sides on $A$, extending sides at the selected crossings.

For any center set $D$, its closed neighborhood is dominated by $D$. Apply [289, equation (1)](289_localizing_the_cost_of_a_dominating_family.md#main) with $T=2+j/N$, followed by [345, equation (4)](345_counting_old_sides_after_new_segments_are_added.md#mixed). At most $C(N+B|D|)$ edges of $G$ touch this neighborhood. Selecting centers independently at rate $1/B$ reaches any segment of degree at least $B$ with probability at least $1-e^{-1}$. Thus removing all edges touching high-degree segments costs $O_i(N)$. Next whenever a closed neighborhood touches more than $2CB$ surviving edges, delete them and record the center. For the resulting center set $D$, deleted edges are distinct and number at most $C(N+B|D|)$, giving $B|D|\le N$. This costs $O_i(N)$ and gives the neighborhood bound even for inactive centers. Use the original neighborhoods throughout.

At each remaining crossing choose a sector incident with the reference face. Record the two directed sides on its bounding segments. Discard a crossing if either record is outside the marks of [350](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main). Each directed side records at most two crossings, so the loss is $O(N\mathcal A(b))$. Repeatedly remove vertices of current degree below $k$ at cost at most $kN$. For $A,H$ there are at least half the sum of the indicated degrees many distinct recorded sides. Apply the simultaneous image bound of 350.

If labels contribute at most two disjoint segments and are sampled independently at rate $t$, put $B_t=L_i(2+tj/N)$. Let $d_s^0$ count distinct neighboring labels in the original table. Crossings incident with a segment satisfying $t d_s^0\ge B_t$ on any one face chosen after sampling have expectation $O_i(tN)$. Mark sampled labels independently at rate $1/B_t$. The same two estimates with $T=2+tj/N$ charge expected cost $O_i(tN+B_t(tN/B_t)+t^2j/T)=O_i(tN)$ to their sampled closed neighborhood. Conditional on the sample, any segment meeting at least $B_t/2$ sampled labels is reached with probability at least $1-e^{-1/2}$. For each remaining original segment with $x=t d_s^0\ge B_t$, conditional on retention its sampled neighbor count is binomial of mean $x$. Falling below $B_t/2$ has probability at most $e^{-x/8}$ and then fewer than $B_t$ crossings involve the segment. Summation costs $O(tN)$. The face is chosen before the extra marking.
