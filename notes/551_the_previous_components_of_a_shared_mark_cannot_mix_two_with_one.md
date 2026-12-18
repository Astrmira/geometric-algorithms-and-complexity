# 551　一个共同标记使两棵旧子树在以后无法按二比一混用

2026-12-18 · [English proof](#english) · [合并树](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#main) · [抽象反例](550_nested_queues_defeat_the_subtree_exclusion_test.md#build) · [空矩形](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)

<a id="main"></a>

## 1　同一合并的两个白时刻

回到 548 的真实弦图。标记结点 $X$ 对应合并 $m\to s$，用 $\mathcal B_X$ 表示在此有标记的删边集合。对其中一条边 $e$，把原列的左右端简记成 $a_e,b_e$。它在此标记的白时刻、前四步时刻和后四步时刻分别记成 $g_e,p_e,q_e$，前一次标记的合并上端记成 $w_e$，首标记用源点。保留 $u_e,v_e$ 作原边两端。548 给
$$
 w_e<p_e<A_{g_e}<m<g_e<s<q_e\le v_e,\qquad
              p_e-a_e>129(w_e-a_e).
$$

**引理 1。** 取 $\mathcal B_X$ 中两条不同的边，按 $a_e<a_f$ 排。置 $D=a_f-a_e$。有
$$
\begin{gathered}
     p_e<a_f,\qquad g_f\le g_e,\qquad b_e<q_f,\qquad
                  D>10d_{g_f},\\
     w_e-a_e<D/129,\qquad w_f-a_f<D/1290.                    \tag{1}
\end{gathered}
$$
若再有 $a_h>a_f$ 的同批边，则
$$
                      a_f-a_e>10(a_h-a_f).                      \tag{2}
$$

确实，同列的不同边不可能都跨过这次合并，因为源点都不晚于 $m$，目标都晚于 $s$。所有删边的中心在整个 $[m,s]$ 共同在场。由 522，在其中先读 $f$ 后读 $e$，允许同行。若 $p_e>a_f$，两弦又会在 $p_e,g_f$ 共同在场且先读 $e$，矛盾。同理，若 $b_e>q_f$ 就用 $g_e,q_f$。在 $f$ 的 $g_f,v_f$ 两见证之间读到了 $e$，故 531 给 $a_e<a_f-10d_{g_f}$，包括 $g_e=g_f$ 的同行情形。由 $p_f<A_{g_f}\le a_f+d_{g_f}$ 得 (1) 的后两式。最后 $a_h\le A_{g_f}$，得 (2)。

<a id="mix"></a>

## 2　两个小区间内包含前一子树的全部来源

**定理 2。** 在引理 1 的情形下，不存在任何标记结点 $Z$，其 $\mathcal B_Z$ 同时有两条源点在 $W_{w_e}$ 中的边和一条源点在 $W_{w_f}$ 中的边。结论对 $Z$ 与 $X$ 的先后不作要求。哪一个子树只能贡献一条，取决于 (1) 中的左右次序。

事实上，对 $u_c\in W_{w_e}$ 的任意删边 $c$，由 548 定理 2 证明中的跨度估计有
$$
       w_e-2.1l_{w_e}<a_c<w_e,\qquad l_{w_e}\le w_e-a_e .
$$
所以 $|a_c-a_e|<D/60$。同理 $u_c\in W_{w_f}$ 则 $|a_c-a_f|<D/60$。前一区间内两起点最多相差 $D/30$，后一区间距它们至少 $29D/30$，与 (2) 矛盾。$\square$

这个检验甚至能只用树上的关系。在两个标记结点 $X_1,X_2$ 各有一条记录通往同一个下一标记 $X$ 时，若某标记结点至少收到了两个源自 $X_1$ 下方的记录和两个源自 $X_2$ 下方的记录，则不论几何左右如何选择，都不可能来自 548。这里的下方用插入结点自身的子树即可，它包含在相应的 $W_{w}$ 内。

<a id="queue"></a>

## 3　复制构造在哪里第一次撞上这个检验

取 550 中 $D_{\rm rounds}\ge2,\ k\ge2,\ B\ge2$ 的构造。第二轮每棵输入树至少有两个叶子，因此每份原清单至少两项。先看清单第一项的首标记。它在 $B$ 个原副本上合成一个结点 $x$。处理这批后续任务时，较小 $h$ 的递归又将至少两个这样的 $x$ 副本中各一条记录放到共同的下一标记。记两个副本为 $X_1,X_2$。接着处理原清单第二项的首标记，它把已合成的树里**每一个**原副本的第二项同时放到同一点。故这一点至少从 $X_1,X_2$ 各收到 $B$ 条记录。上段检验立即排除。

因此，任意长的路径排斥和抽象共同在场次序允许无界密度，而一次真实的起点比较已排除这整族构造。没有证明所有满足 (1)、(2) 与子树条件的表都只有线性大小。

[有限展开](../experiments/verify_merge_tree_queues.py)在四棵树上生成 711 条记录和 1,063 个标记，核对 7,308 次整段排斥与 39,043 对共同在场次序，并检出 100 次双侧混用。

<a id="english"></a>

## English proof

Return to 548. At a subdivision vertex $X$ of the merge $m\to s$ let $\mathcal B_X$ consist of the discarded edges marked there. For $e$ write $a_e,b_e$ for its centre's endpoints, $g_e$ for this white time, $p_e,q_e$ for the original occurrences four steps before and after it, and $w_e$ for the preceding merge's upper endpoint, using the source at the first mark. The edge itself runs from $u_e$ to $v_e$. By 548,
$$
 w_e<p_e<A_{g_e}<m<g_e<s<q_e\le v_e,\qquad
              p_e-a_e>129(w_e-a_e).
$$

**Lemma 1.** For distinct members ordered by $a_e<a_f$, put $D=a_f-a_e$. Then
$$
\begin{gathered}
     p_e<a_f,\qquad g_f\le g_e,\qquad b_e<q_f,\qquad D>10d_{g_f},\\
     w_e-a_e<D/129,\qquad w_f-a_f<D/1290.                       \tag{1}
\end{gathered}
$$
For a third member with $a_h>a_f$ this gives
$$
                      a_f-a_e>10(a_h-a_f).                       \tag{2}
$$

Indeed distinct edges of a single column cannot both straddle this merge. All centres are active throughout $[m,s]$. By 522 one reads $f$ before $e$, possibly in the same row. If $p_e>a_f$, both chords are active at $p_e,g_f$ with $e$ first, which is impossible. Similarly $b_e>q_f$ is ruled out at $g_e,q_f$. Apply 531 between $g_f,v_f$ to the intervening witness of $e$, including the same-row case, to get $D>10d_{g_f}$. Now $p_f<A_{g_f}\le a_f+d_{g_f}$ gives the last estimates in (1), and $a_h\le A_{g_f}$ gives (2).

**Theorem 2.** At no marked vertex $Z$, earlier or later, can $\mathcal B_Z$ contain two edges with sources in $W_{w_e}$ and one with source in $W_{w_f}$.

For any discarded edge $c$ with source in $W_{w_e}$ the proof of Theorem 2 of 548 gives
$$
               w_e-2.1l_{w_e}<a_c<w_e,\qquad l_{w_e}\le w_e-a_e.
$$
Thus $|a_c-a_e|<D/60$. The other subtree likewise gives $|a_c-a_f|<D/60$. Two starts in the first interval differ by at most $D/30$, and one in the second interval is at distance at least $29D/30$ from them. This contradicts (2).

In particular if two marks $X_1,X_2$ each send a record to the same next mark, no mark can draw two records from each of their subtrees, irrespective of the geometric order. The subdivision subtrees themselves are contained in the corresponding $W_w$.

This excludes the entire family in 550 for at least two rounds, $k\ge2$ and $B\ge2$. In round two each input tree has at least two leaves. The first request in each original list begins at a node $x$ combining $B$ input copies. The recursive treatment of tails puts a record of each of at least two copies $X_1,X_2$ of $x$ at the same next mark. When the second request of the original lists begins, **every** original copy in this combined tree contributes to one mark, hence at least $B$ sources under each of $X_1,X_2$. This is forbidden. A linear bound for all tables satisfying the geometric tests remains open.

[Finite expansions](../experiments/verify_merge_tree_queues.py) on four trees produced 711 records and 1,063 marks, checked 7,308 path exclusions and 39,043 coactive pairs, and detected 100 instances of the two-sided obstruction.
