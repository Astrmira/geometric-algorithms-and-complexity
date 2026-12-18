# 552　每批标记自带一个层流时间窗，开窗时所有来源还在不同分支

2026-12-18 · [English proof](#english) · [共同标记](551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#main) · [前缀森林](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#main) · [窗口层流](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#nested)

<a id="main"></a>

## 1　从上一次各自分开到同一时刻仍然全部分开

对每个非空标记结点 $X$，仍写它所在的合并为 $m\to s$。在 $\mathcal B_X$ 中取 $a_f$ 最大的一条，记
$$
          G_X=g_f=\min_{e\in\mathcal B_X} g_e,\qquad
             R_X=A_{G_X},\qquad J_X=(R_X,G_X).
$$
对不同 $X$ 使用同一个白时刻没有问题，允许相同时间窗。把从某个实数时刻以前加入的顶点和接纳边构成的森林称为当时的森林。

**定理 1。** $J_X$ 两两分离或包含，且
$$
         w_e<p_e<R_X<m<G_X<s \quad(e\in\mathcal B_X).              \tag{1}
$$
在 $R_X$ 时所有 $u_e$ 都已加入，分属 $|\mathcal B_X|$ 个不同连通分支。到 $m$ 时它们已在同一分支。因此在 $J_X$ 内发生的接纳边合并中至少有 $|\mathcal B_X|-1$ 次实际减少了含这些来源的分支数。一次接入若干旧分支时，按接纳边逐条数。

令 $L_e$ 是 $R_X$ 时含 $u_e$ 分支的最晚接触。若另一条删边的源点在 $W_{L_e}$ 内，则它在合并树上从 $X$ 到 $e$ 的末标记之间的闭路段上没有任何标记。这里把 548 的前一子树扩大到开窗时的整个分支。

<a id="proof"></a>

## 2　证明

层流见 518。由 551，$G_X$ 确为最小，$p_e<a_f$ 对 $e\ne f$ 成立，$p_f<A_{G_X}$。由 548 得 (1)。再有
$$
                     R_X-a_e\le 1.1d_{g_e}.                        \tag{2}
$$
对 $f$ 本身直接成立。对其他 $e$，置 $D=a_f-a_e$。因 $f$ 在 $g_e$ 在场，$D\le A_{g_e}-a_e\le d_{g_e}$。又 $R_X-a_f\le d_{g_f}<D/10$，得 (2)。

假设 $a_e<a_h$ 的两个来源在开窗时已同属 $W_z$。由 (2) 和 551 式 (1) 得
$$
           0<z-a_h<R_X-a_h\le 1.1d_{g_h}<0.11(a_h-a_e).
$$
但 $l_z\le z-a_h$，且 548 的子树跨度估计给 $a_e>z-2.1l_z$，矛盾。所有来源到 $m$ 时已属于 $W_m$，给出合并计数。

最后，取一条源点在 $W_{L_e}$ 的删边 $c\ne e$。由 (2) 及同一跨度估计，
$$
 a_e-10d_{g_e}<L_e-2.1l_{L_e}<a_c<L_e<R_X.
$$
在 $X$ 本身出现已由分支分离排除。在严格上方直到 $e$ 的末标记处出现，则对应白时刻严格在 $s$ 和 $v_e$ 之间。同列边的开区间不交，异列则由 531 对 $g_e,v_e$ 排除。$\square$

<a id="arcs"></a>

## 3　由一批向下一批走

用标记结点作顶点，每条删边依次给它的 $k$ 个标记之间添 $k-1$ 条有向边。对标记结点写 $s_X$ 为其所在合并的上端。得到简单有向图。若 $X\to Y$，就有
$$
                         G_X<s_X<R_Y<G_Y .                         \tag{3}
$$
任意一个结点的所有直接前驱的 $J$ 两两分离，所有直接后继的 $J$ 也两两分离。事实上同一批中 $a_e<a_f$ 时，只要相应前驱存在，前者的前驱合并上端 $w_e<p_e<a_f$，又 $a_f$ 严格早于后者前驱的开窗。对后继，若 $Y_e,Y_f$ 都存在，551 给
$$
                        s_{Y_e}<v_e<b_e<q_f<p_f^+<R_{Y_f},
$$
其中 $p_f^+$ 在 $f$ 的下一标记处取。这也给出了简单性。整段 $[R_X,s_X]$ 对同一结点的所有直接邻居都两两分离，层流只对开窗 $J_X$ 主张。

当 $k\ge2$ 时，新图的边数恰是删边数的 $k-1$ 倍。它只有线性多个结点。固定一段互不相交的 $J_X$ 子族，由定理 1 可把该子族的 $|\mathcal B_X|$ 之和压到线性。对包含同一个点的子族，由相邻结点窗口分离，射入子族的每条边都来自不同的点，首标记要另计。为免首标记的代价，统一只对非首项计费，沿每条删边仍有 $k-1$ 项。

所以若可用固定数目的层流子族覆盖正比例非首项，且每个子族要么是反链、要么是链，就得到线性界。一般的层流族并不保证这种覆盖。尚需控制层流树不同分叉之间同时发生的重复计费。

<a id="english"></a>

## English proof

For each marked vertex $X$ on a merge $m\to s$ choose the member $f$ of $\mathcal B_X$ with largest start. Write
$$
           G_X=g_f=\min_{e\in\mathcal B_X}g_e,\qquad
           R_X=A_{G_X},\qquad J_X=(R_X,G_X).
$$
Equal windows are allowed. At a real threshold take just the accepted forest constructed strictly before that time.

**Theorem 1.** These windows are laminar and
$$
                  w_e<p_e<R_X<m<G_X<s\qquad(e\in\mathcal B_X).    \tag{1}
$$
At $R_X$ all sources $u_e$ are in distinct components. By $m$ they are together, so at least $|\mathcal B_X|-1$ accepted edges in $J_X$ reduce the number of components containing these sources, counting edges one at a time. If $L_e$ is the maximum of the component of $u_e$ at $R_X$, every other discarded edge with source in $W_{L_e}$ avoids the entire closed path of marks from $X$ to the last mark of $e$.

Laminarity follows from 518. The minimum is given by 551, which also gives $p_e<a_f$ for $e\ne f$. Now (1) follows from 548. We have
$$
                    R_X-a_e\le1.1d_{g_e}.                          \tag{2}
$$
This is immediate for $f$. Otherwise $D=a_f-a_e\le A_{g_e}-a_e\le d_{g_e}$ since $f$ is active at $g_e$, and $R_X-a_f\le d_{g_f}<D/10$.

If two sources with $a_e<a_h$ were in the same $W_z$ at opening, then (2) and 551 would give
$$
              0<z-a_h<R_X-a_h\le1.1d_{g_h}<0.11(a_h-a_e).
$$
But $l_z\le z-a_h$ and the subtree estimate of 548 gives $a_e>z-2.1l_z$, a contradiction. All sources lie in $W_m$, proving the count. For any other discarded edge $c$ with source in $W_{L_e}$ we get
$$
                a_e-10d_{g_e}<L_e-2.1l_{L_e}<a_c<L_e<R_X.
$$
A shared mark at $X$ was just excluded. At a strict ancestor through the last mark of $e$ the white time would be strictly between $s$ and $v_e$, impossible in the same column by disjoint interiors and otherwise by 531 at $g_e,v_e$.

Join the consecutive marks of each discarded edge. The graph is simple and
$$
                  X\to Y\quad\Longrightarrow\quad
                        G_X<s_X<R_Y<G_Y,                           \tag{3}
$$
where $s_X$ is the upper endpoint of the merge. For any vertex, even the extended intervals $[R_X,s_X]$ of all its neighbours are pairwise disjoint. Indeed for $a_e<a_f$ in a batch, if both predecessors exist, the first predecessor ends at $w_e<p_e<a_f$, earlier than the opening of the second predecessor. If both successors exist, then
$$
                     s_{Y_e}<v_e<b_e<q_f<p_f^+<R_{Y_f}
$$
by 551, using $p_f^+$ at the next mark. This proves simplicity too. We only claim laminarity for the original open windows.

For $k\ge2$ the graph has $k-1$ edges per discarded edge. In a disjoint subfamily of windows, Theorem 1 bounds the total batch size linearly. For a chain of windows with a common point each incoming edge has a distinct source vertex by neighbour separation. Count only noninitial marks throughout to avoid an extra term for first marks. A bounded number of such chains or antichains covering a positive fraction of noninitial marks would suffice. General laminar families need not have such covers.
