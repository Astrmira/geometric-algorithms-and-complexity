# 591　随机立墙之后，同一格里的真实截段端点有指数尾

2026-12-18 · [English proof](#english) · [短段费用](167_colored_slice_criterion_and_local_sums.md#sum) · [时钟](166_three_stage_cutting_with_ordered_vertical_gaps.md#decay) · [完整留存的段](188_unbroken_traces_across_convex_cells.md#result)

<a id="main"></a>

## 1　逐格计，固定一条原边

在三维一般位置下，取任意事先给定的凸多胞体分割，覆盖外框，内部不重叠。给全部 $3n$ 条原边 $f$ 各一只独立速率一的指数时钟。首次响铃时，在所有开内部遇到 $f$ 的当前格中，沿竖直支撑平面 $P_f$ 作完整截面，分别把这些格切开。取任一固定公共竖直方向，满足 166 的一般位置。可以先有随机分割和随机方向，再条件于它们使用新时钟。

固定原边 $e$。把其他标签各条原边 $f$ 与 $P_e$ 的实际交点列出。没有交点就不列。一般位置下每点来自一条边，落在其相对内部，按沿 $e$ 投影方向的横坐标给出严格次序。点数 $h_e\le 3n$。在时刻 $t$ 每只开格 $C$ 内数这些点，记为 $c_{e,C}(t)$。

**定理 1。** 设 $\phi$ 非负、单调不减、超可加且 $\phi(0)=0$。在长度为 $h_e$ 的表上，每项独立以概率 $e^{-t}$ 留下，记连续留存串的长度为 $L_i$。则
$$
     \mathbb E\sum_C\phi(c_{e,C}(t))
                   \le\mathbb E\sum_i\phi(L_i).                  \tag{1}
$$
右端用整张表，初始分割没有任何限制。尤其有绝对常数 $\lambda>0$，对 $0<t\le 1$，
$$
      \mathbb E\sum_C c_{e,C}(t)\exp(\lambda t\,c_{e,C}(t))=O(h_e).
                                                                    \tag{2}
$$
相同结论允许每个时刻只计其中一部分开格，例如仅计仍有 $e$ 进入的格。

<a id="law"></a>

## 2　按剩余时间比较两种过程

对长度为 $k$ 的单表，写 $F_s(k)$ 为右端使用时间 $s$ 时的期望。拼接两张独立的表时，至多把第一张的末串和第二张的首串合并。由超可加性，$F_s$ 仍超可加且单调不减。$F_0=\phi$，$F_s(0)=0$。按最先响铃的一项分开，或用有限状态链的后向方程，
$$
       \partial_s F_s(k)=\sum_{j=1}^k
                 \left(F_s(j-1)+F_s(k-j)-F_s(k)\right).          \tag{3}
$$

在真实过程的时刻 $u$，若一只格里有 $k$ 个这样的位置，对应的 $k$ 条原边都尚未响铃。否则该实际点已经在分界上。它们也不可能在另一只开格中各给第二个同表位置。条件于完整过去，每只的瞬时速率仍为一。

第 $j$ 个位置的边响铃时一定切本格，因为点在这条边上。平面 $P_f$ 与 $P_e$ 的交是过这个点的竖线，故两边分别有 $j-1$ 和 $k-j$ 个位置。它也可能同时切别的格，那里的费用由超可加性只会降。其余时钟的影响同样只会降。因此对固定 $t$，
$$
           \mathbb E\sum_C F_{t-u}\big(c_{e,C}(u)\big)
$$
随 $u\in[0,t]$ 不增。事实上固定时间参数时的瞬时增量至多为逐格的 (3) 右边，显式时间导数正好减去同量。过程只有有限个边次序和状态，可直接取导数。比较两端，再用一次超可加性，即得 (1)。这个证明允许别的墙先使原序列在某格内只剩不连续的子序列。

固定原表位置，若它位于长度至少 $k$ 的留存串内，则朝左或朝右连同自身至少有 $\lceil k/2\rceil$ 项连续留存。概率至多 $2e^{-tk/2}$。以零表示该项未留下，逐项对所属串长取 $\lambda=1/4$ 的缩放指数矩，尾和为
$$
  1+2(e^{t/4}-1)\sum_{k\ge1}e^{(k-1)t/4-tk/2}=O(1).
$$
对 $\phi(x)=x\exp(tx/4)$ 用 (1)，按位置求和即得 (2)。$\square$

<a id="short"></a>

## 3　短截段在指定参数下的费用

设 $p=r/n$，$1\le r\le n$，在时刻 $p\le t\le 2p$ 取分割。对每个仍进入开格 $C$ 的 $e$，在 $P_e\cap C$ 中数其他标签的短截段，即有至少一个实际端点在开部的截段，数目记为 $b_{e,C}$。令 $J_{e,C}$ 为这些段的相交对数。端点必来自本表，故 $b_{e,C}\le c_{e,C}(t)$。用时刻 $p$ 的 (2) 和进一步细分的超可加性，
$$
  \boxed{\displaystyle
      \mathbb E\sum_C\sum_{e\ \mathrm{进入}\ C}
                (p^2 b_{e,C}+p^3 J_{e,C})=O(r^2).}              \tag{4}
$$
确实 $J_{e,C}\le b_{e,C}^2/2$，而 $\sum_e h_e=O(n^2)$。对 167 的短段可以每张表只用一组，直接付其内部全部交点。在 188 中若还要先对 $e$ 开缝，缝端不是本表的原边端点。每个新缝端由一次真实的 $e\cap T_j$ 产生，不能在 (4) 里无条件当成同一类。这里在开缝前用 167 的单格引理。

(4) 允许所有其他格壁先由实际输入选择。它没有估计立墙的过程中已经切出的真实面片数、真实交线段数或格的顶点数。

<a id="english"></a>

## English proof

Start with any fixed convex polyhedral partition of the bounding tetrahedron in spatial general position. Give each original edge $f$ an independent rate-one exponential clock. On its first ring cut each current open cell met by $f$ by its entire vertical section in $P_f$. One can condition on a random initial partition and viewing direction before starting fresh clocks.

Fix an edge $e$. List all actual intersections of $P_e$ with original edges $f$ of other labels. They are interior to those edges and ordered by distinct horizontal coordinates in $P_e$. Write $h_e\le3n$ for the list size and $c_{e,C}(t)$ for the number of listed points inside open cell $C$ at time $t$.

**Theorem.** For every nonnegative nondecreasing superadditive $\phi$ vanishing at zero,
$$
     \mathbb E\sum_C\phi(c_{e,C}(t))\le\mathbb E\sum_i\phi(L_i),
$$
where $L_i$ are the lengths of consecutive surviving runs when each entry of a list of length $h_e$ is kept independently with probability $e^{-t}$. In particular for $0<t\le1$,
$$
     \mathbb E\sum_C c_{e,C}(t)\exp(t c_{e,C}(t)/4)=O(h_e).
$$

Let $F_s(k)$ denote the right hand expectation on a single list of length $k$ with time $s$. Concatenation can only merge the last and first runs at the join. Thus $F_s$ remains superadditive and nondecreasing, $F_0=\phi$, and conditioning on the first deletion gives
$$
 \partial_s F_s(k)=\sum_{j=1}^k(F_s(j-1)+F_s(k-j)-F_s(k)).
$$
In a cell with $k$ points at time $u$ their $k$ distinct clocks have not rung. A ring would have placed the point on a boundary. Each still has rate one and occurs in only one cell as a listed point. A ring at position $j$ cuts that cell since the point lies on the edge itself. The vertical intersection line separates the list into parts of sizes $j-1$ and $k-j$. Other cuts, including simultaneous changes to other cells, only decrease the sum by superadditivity. Hence $\mathbb E\sum_C F_{t-u}(c_{e,C}(u))$ is nonincreasing for $0\le u\le t$. Indeed the jump derivative is bounded above by the right hand side summed over cells and the explicit time derivative cancels this upper bound. The process has finitely many states. Compare the endpoints and use superadditivity at the initial partition. This allows nonconsecutive sublists inside cells.

For a fixed position to lie in a run of length at least $k$, in at least one direction there must be at least $\lceil k/2\rceil$ consecutive survivors including this position. The probability is at most $2e^{-tk/2}$. Summing this tail against $(e^{t/4}-1)e^{(k-1)t/4}$ gives a uniform bound. Sum over positions and apply the theorem to $\phi(x)=x\exp(tx/4)$.

Set $p=r/n$ and use any $p\le t\le2p$. For each $e$ entering $C$ let $b_{e,C}$ count short traces of other triangles in $P_e\cap C$, meaning at least one actual trace endpoint in the open section. Let $J_{e,C}$ count their intersecting pairs. Before any slitting at $e$ one has $b_{e,C}\le c_{e,C}(t)$ and $J_{e,C}\le b_{e,C}^2/2$. Use the exponential estimate at time $p$, superadditivity under further subdivision and $\sum_e h_e=O(n^2)$ to obtain
$$
       \mathbb E\sum_C\sum_{e\ {\rm entering}\ C}
                  (p^2 b_{e,C}+p^3 J_{e,C})=O(r^2).
$$
Thus the local lemma of Note 167 may use a single group and pay all its internal crossings. New ends created by slitting at $e$ would have a different origin and have not been used as original edge marks. This bound does not charge the vertices or real fragments produced during the clock process.
