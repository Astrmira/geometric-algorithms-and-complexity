# 554　接纳边给整棵合并树规定左右次序和间距

2026-12-18 · [English proof](#english) · [原始距离](544_private_contact_times_for_intervals_of_repeated_chords.md#spacing) · [合并过程](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#main) · [共同批次](551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#main)

<a id="main"></a>

## 1　直接从一次接入读出所有旧分支的位置

用 548 的合并森林。先不看插入点。顶点 $z$ 的孩子 $m_1,\ldots,m_b$ 是接入时各旧分支的最晚接触。第 $i$ 个分支以接纳边 $r_i\to z$ 接入，中心 $h_i$。按 $a_{h_i}$ 递增给孩子编号。记
$$
   D_i=A_z-a_{h_i},\qquad
   H_i=(a_{h_i}-D_i/100,\ a_{h_i}+D_i/100),\qquad l_z=z-A_z.
$$
$W_x$ 是以 $x$ 为根的子树，子树内一个删边来源指 $u_e\in W_x$，其起点为 $a_e$。不要求它的标记在这棵子树内。

**定理 1。** 每个 $H_i$ 同时包含 $W_{m_i}$ 的全部接触和其中全部删边来源的起点，有
$$
             D_i<l_z/99,\qquad D_i>127D_j\quad(i<j).               \tag{1}
$$
特别地，$H_i$ 全部在 $A_z$ 左侧，按孩子次序严格分离。$W_z$ 内的全部来源，包括 $u_e=z$ 的情形，起点都属于
$$
                   (A_z-l_z/90,\ A_z).                              \tag{2}
$$
因此每棵树在删去其他树的接触后，按实际接触次序排就是上述孩子次序的后序。不要求不同树的时间区间分离。

**证明。** 记 $d_i$ 为 $h_i$ 在 $z$ 处的进入距离。由 544，
$$
    127d_i/128\le D_i\le d_i,\qquad l_z>99d_i,\qquad d_i>128d_j
                    \quad(i<j).
$$
最后一个比值即使两个接纳中心来自不同串也成立。接纳边在 $z$ 到达以前没有被删去，故 $m_i$ 早于其最后一个指定白时刻，后者距 $z$ 在原列至少四步。再用 544 的四步间距，
$$
      0<m_i-a_{h_i}<d_i/129,\qquad l_{m_i}\le m_i-a_{h_i}.
$$
后一式用到 $h_i$ 在 $m_i$ 在场。由 [547 引理 2](547_when_the_prefix_graph_is_a_forest_and_the_first_possible_failure.md#prefix) 及 548 第 3 节，旧分支全部接触不早于 $m_i-1.02l_{m_i}$，全部来源起点大于 $m_i-2.1l_{m_i}$。因此它们和 $a_{h_i}$ 相差至多 $1.1d_i/129<D_i/100$。得到 (1) 及分离。对 $u_e=z$ 直接用 544 的 $0<A_z-a_e<l_z/99$，其余来源用 $1.01D_i<l_z/90$，得 (2)。$\square$

<a id="right"></a>

## 2　右边尚有一项等待，左边最多出一项

记 $X$ 是 $m_X\to s_X$ 上的标记点，$\mathcal B_X$ 为该点承载的删边。取任意 $z\in W_{m_X}$ 和它的孩子 $m_i$。

**定理 2。** 若某个较右孩子 $m_j$，$j>i$，有来源 $u_f\in W_{m_j}$ 满足 $b_f>G_X$，其中 $G_X$ 为这一批最早的白时刻，则 $\mathcal B_X$ 从 $W_{m_i}$ 至多取一个来源。事实上若从 $W_{m_i}$ 取了两个，则所有较右孩子中全部删边的中心在 $G_X$ 前已经结束。即使右边的记录根本没有在 $X$ 作标记也适用。

**证明。** 反设有 $e,e'$ 来自左边，$a_e<a_{e'}$。写 $G_X=\min_{c\in\mathcal B_X}g_c$，$R_X=A_{G_X}$。由 [552 式 (2)](552_a_laminar_time_window_for_each_mark_and_the_components_at_its_opening.md#proof) 和 551，
$$
 R_X-a_{e'}\le1.1d_{g_{e'}}<0.11(a_{e'}-a_e)<0.0022D_i .
$$
而 $a_f-a_{e'}>(0.99-1.01/127)D_i$，所以 $a_f>R_X$。又 $a_f<u_f\le z\le m_X<G_X$。若 $b_f>G_X$，则 $a_f\le A_{G_X}=R_X$，矛盾。端点与接触不重合。$\square$

**推论 3。** 若 $\mathcal B_X$ 从 $W_z$ 至少取两个来源，则其中没有一个等于 $z$。若这些来源不全出自一个孩子，按孩子从左到右看，只有最后一个用到的孩子能提供两个以上的来源。沿着这个孩子往下可反复应用，单个来源的位置允许任意深。

确实，对同一批的一对来源，按 $a_e<a_f$ 排，551 给
$$
     u_e-a_e<(a_f-a_e)/129,\qquad
     u_f-a_f<(a_f-a_e)/1290.
$$
由 (2) 有 $a_f-a_e<l_z/90$，而 $z-a_c>l_z$ 对这两条都成立。这排除 $z$ 本身，也排除两条取同一个来源。余下结论用定理 2，因为同批中心均活过 $G_X$。

这个次序还规定了同一棵树中两个分支的处理先后。在两个分支共同祖先以上，若一次标记从右分支取了哪怕一条，来自左分支的任意双项标记只能在它之后发生。这里比较的标记都位于同一条上行路上。前者若在后，右侧中心在先发生的左侧双项标记时必然还在场，矛盾。

<a id="english"></a>

## English proof

Use the merge forest of 548 without its inserted nodes for the moment. At $z$ order the old components $W_{m_i}$ by the starts of the centers $h_i$ of the accepted edges $r_i\to z$. Set $D_i=A_z-a_{h_i}$ and $H_i=(a_{h_i}-D_i/100,a_{h_i}+D_i/100)$. A source in a subtree means a discarded edge with source vertex there. Its marks may lie elsewhere.

**Separation.** Every contact and every source start in $W_{m_i}$ belongs to $H_i$. Indeed, writing $d_i$ for the entry distance at $z$, we have $127d_i/128\le D_i\le d_i$, $l_z>99d_i$ and $d_i>128d_j$ for $i<j$ by 544. The accepted edge survived until $z$, so $m_i$ precedes its last designated white contact, at least four original steps before $z$. Thus $0<m_i-a_{h_i}<d_i/129$ and $l_{m_i}\le m_i-a_{h_i}$ since $h_i$ is active at $m_i$. By 547 and 548 the old contacts are at least $m_i-1.02l_{m_i}$ and source starts exceed $m_i-2.1l_{m_i}$. Their distance to $a_{h_i}$ is at most $1.1d_i/129<D_i/100$. This proves (1) and puts the old components in disjoint intervals in order. For sources at $z$ itself use $0<A_z-a_e<l_z/99$, and for old ones $1.01D_i<l_z/90$. This gives (2). Within each tree the actual order is the resulting postorder.

**Pending sources on the right.** Let $X$ be inserted on $m_X\to s_X$ with batch $\mathcal B_X$, earliest white contact $G_X$ and $R_X=A_{G_X}$. Take $z\in W_{m_X}$. If the batch takes two sources $e,e'$ from $W_{m_i}$, with $a_e<a_{e'}$, all sources $f$ in later children satisfy $b_f<G_X$, even if absent at $X$. Indeed 552 and 551 give
$$
 R_X-a_{e'}\le1.1d_{g_{e'}}<0.11(a_{e'}-a_e)<0.0022D_i.
$$
But $a_f-a_{e'}>(0.99-1.01/127)D_i$. Hence $R_X<a_f<z<G_X$, impossible if $f$ is still active at $G_X$.

For two members $e,f$ of the batch from $W_z$, ordered by start, both source contacts differ from their starts by less than $(a_f-a_e)/129<l_z/(90\cdot129)$ by 551 and (2). Neither can be $z$, and the sources are distinct by the ordered bounds in 551. Only the last child used can supply more than one, recursively. On a common ancestor path, any batch taking even one source from a right child precedes any batch taking two from a left child. Otherwise that right source would still be active.
