# 555　每批除末项以外的记录在开窗时各对应一次指定合并

2026-12-18 · [English proof](#english) · [开窗时的分支](552_a_laminar_time_window_for_each_mark_and_the_components_at_its_opening.md#main) · [接纳边确定的左右次序](554_the_accepted_edges_put_all_sources_in_ordered_separated_subtrees.md#main)

<a id="main"></a>

## 1　定位到一条具体的边

保留 554 中的孩子次序。$X$ 表示插在 $m_X\to s_X$ 上的一个非空标记点。把 $\mathcal B_X$ 按中心起点递增排，末项记为 $f$。开窗时刻 $R_X=A_{G_X}$，$G_X=g_f$。下文只在原顶点上取最低公共祖先。用 $P=(m_i\to z)$ 表示一次接入，若 $m_i$ 有较右的兄弟，就称 $P$ 为分叉处的左边。一次可以有多条这样的边。

**定理 1。** 对 $\mathcal B_X$ 内任意非末项 $e$，令 $z$ 为 $u_e,u_f$ 的最低公共祖先，取含 $u_e$ 的孩子 $m_i$。则 $f$ 在严格较右的孩子下，且
$$
 \begin{gathered}
         w_e\le m_i<a_f<R_X\le A_z<z\le m_X<G_X,\\
         0\le A_z-R_X< D_i/100,\qquad
                     D_i=A_z-a_{h_i}.                            \tag{1}
 \end{gathered}
$$
这里 $w_e$ 是前一次标记的合并上端，首标记用源点。故 $W_{m_i}$ **恰是**开窗时含 $u_e$ 的分支，开窗后第一次接入发生在 $z$。把 $e$ 对应到 $P=(m_i\to z)$。同批的这些边互异，它们的上端全在从 $u_f$ 走向 $m_X$ 的同一条路上，每条边从该路的左边接入。不同边可以有相同上端。

**证明。** 两个来源都在 $W_{m_X}$。由 554 推论 3，它们都不同于 $z$，而 554 的间距与顺序给出不同孩子 $i<j$ 及
$$
     m_i<a_f,\qquad 0<A_z-a_f<1.01D_j<D_i/100 .
$$
由 551 和 552 有 $w_e<p_e<a_f<R_X$。按 554 式 (2) 及 551 的共同标记估计，
$$
    R_X-a_f\le d_{g_f}<(a_f-a_e)/10< l_z/900.
$$
所以 $R_X<z$。给出 $R_X$ 的弦在 $z$ 也在场，故 $R_X\le A_z$。得到 (1) 的距离部分。$m_i<R_X<z$ 说明该孩子子树已经建成而尚未向上合并。$w_e$ 在从 $u_e$ 上行的路上且早于 $z$，因此 $w_e\le m_i$。同一孩子若给出两项，右边还有 $f$，违反 554 定理 2。$\square$

<a id="cost"></a>

## 2　费用恰等于左边的使用次数

称上述对应为在 $X$ 使用 $P$，记 $C_X$ 为这批用到的边集，$d(P)$ 为使用 $P$ 的批数。写 $F$ 为删边数，$b$ 为非空标记点数。则
$$
                 kF-b=\sum_X |C_X|=\sum_P d(P).                   \tag{2}
$$
这次只给每个非末项一次费用。原来接纳边的条数和 $b$ 都不超过原顶点数。固定一个 $k$，只要最后一项总和线性，[548 式 (1)](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#main) 即把原始内区计数压到线性。

特别地，原顶点至多一个孩子时整批都只有一项。一般地，若每条从下向上的路在每次上行时所跳过的左兄弟数之和至多 $D$，则 $kF\le(1+D)b$。沿一条路只计有较左兄弟的上行步也可给界，但须另控制每步跳过的兄弟数。

<a id="repeat"></a>

## 3　每条左边的两个次序

固定 $P=m_i\to z$。使用 $P$ 的标记都在 $z$ 以上同一条祖先链上。依次为 $X_1,\ldots,X_s$。由 (1)，所有窗口都包含 $z$，而 $G_{X_a}<s_{X_a}\le m_{X_{a+1}}<G_{X_{a+1}}$。由层流性，
$$
          J_{X_1}\subsetneq\cdots\subsetneq J_{X_s}.
$$
若 $e_a$ 是这次对应到 $P$ 的删边，则
$$
             s_{X_a}<v_{e_a}<b_{e_a}<G_{X_{a+1}} \quad(a<s).      \tag{3}
$$

证明末个不等式。若 $b_{e_a}>G_{X_{a+1}}$，考察后一批的末项 $f'$。它来自右孩子，$a_{f'}>a_{e_a}$ 且 $a_{f'}<z<g_{e_a}$，并在 $G_{X_{a+1}}$ 有见证。两中心会在 $g_{e_a}$ 和 $G_{X_{a+1}}$ 同时在场，却先读左边的 $e_a$ 再读右边的 $f'$，违反 [522 第 2 节](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word)。这也直接证明 (3)。

由此，固定 $P$ 时所有 $e_a$ 不同，同一删边上的后续标记都在下一次使用 $P$ 以前完成。即使先只知开窗时分支分离，也不能直接断言相邻两批之间有 (3) 的整个空隙。

<a id="english"></a>

## English proof

At a marked node $X$ on $m_X\to s_X$, order the batch by starts and let $f$ be its last member. Thus $G_X=g_f$ and $R_X=A_{G_X}$. Call an original merge edge $P=m_i\to z$ a left edge if $m_i$ has a sibling to its right in the order of 554.

**Exact assignment.** For each member $e\ne f$, take the lowest common ancestor $z$ of $u_e,u_f$ in the original merge tree. Both sources are in $W_{m_X}$ and neither equals $z$ by 554. They lie in children $i<j$ of $z$. With $D_i=A_z-a_{h_i}$ as in 554 we have $m_i<a_f$ and $0<A_z-a_f<1.01D_j<D_i/100$. Also $w_e<p_e<a_f<R_X$ by 551 and 552, and
$$
         R_X-a_f\le d_{g_f}<(a_f-a_e)/10<l_z/900 .
$$
Thus $R_X<z$. The chord giving $R_X$ is active at $z$, whence $R_X\le A_z$. In particular $m_i<R_X<z$, so $W_{m_i}$ is exactly the component containing $u_e$ at opening. The preceding merge endpoint $w_e$, or $u_e$ initially, is on its path and precedes $z$, hence $w_e\le m_i$. This proves (1).

Assign $e$ to $P=m_i\to z$. A second source from that child is excluded by the later child containing $f$, using 554. All assigned edges enter from the left along the single path from $u_f$ to $m_X$. Several may enter at one vertex. With $b$ nonempty marked nodes, $F$ discarded edges and $d(P)$ batches using $P$, summing gives $kF-b=\sum_P d(P)$. In particular, with at most $D$ left siblings passed in total on each upward path, $kF\le (1+D)b$. A unary forest has singleton batches.

**Successive uses.** All uses of $P$ lie on the ancestor chain above $z$. Their windows contain $z$ and have strictly increasing ends, so are strictly nested by 518. At two consecutive uses $X_a,X_{a+1}$, the latter batch ends in a member $f'$ from a later child. It starts to the right of the member $e_a$ assigned to $P$ at $X_a$ but before $z<g_{e_a}$. If $b_{e_a}>G_{X_{a+1}}$, both chords would be present at $g_{e_a}$ and $G_{X_{a+1}}$, with the one starting farther left read first. This contradicts 522. Thus
$$
                 s_{X_a}<v_{e_a}<b_{e_a}<G_{X_{a+1}} .
$$
All remaining marks of $e_a$ precede the next use of $P$.
