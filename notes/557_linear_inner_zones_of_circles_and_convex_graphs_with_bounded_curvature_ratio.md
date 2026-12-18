# 557　圆与二阶导数比有界凸图的整个内区都是线性

2026-12-18 · [English proof](#english) · [Nivasch §§1.2–1.3](https://arxiv.org/pdf/1503.03462#page=3) · [贴弧面的定义](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#main) · [移位后的森林](556_a_forest_from_left_edges_to_the_next_mark.md#forest)

<a id="main"></a>

## 1　结论与计数对象

**定理 1。** 在包含全部弦端点的开区间上，设 $f$ 二次可导且 $0<c\le f''\le Mc$。取 $n\ge1$ 条两端在图上的弦，端点互异，支撑无三线共点。所有贴图面的内侧边界总复杂度为 $O_M(n)$。弦只在端点间使用。每个面只计一次，按面计边侧。

**推论 2。** 圆的 $n$ 条弦的内区复杂度最坏为 $\Theta(n)$。同样适用于椭圆。结合已知的外区线性界，直线排列中圆的整个区带也是线性。这里的内区是 [Nivasch 所问的内区](https://arxiv.org/pdf/1503.03462#page=1)，包括沿一个固定方向看不到的贴圆面边侧。

具体地，对不是端点的横坐标 $t$ 取 $S(t)=\{j:a_j<t<b_j\}$。上方由在场弦的支撑取最小，下方由图及其余支撑取最大。只在上方严格高于下方处计算。每份不同的名单决定一个开凸面，任选一次接触，无须把该面截在接触所属的端点间隔内。以下给出完整依赖和计数。后附英文证明重新推导关键几何步骤。

<a id="proof"></a>

## 2　从内区到两次标记

纵向归一化为 $2\le f''\le 2M$。取 $K=256M^2$。

1. [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#lower) 按完整直线的增量上包络计下链，按公共竖线计长度可比的换线。只须分别数正反两个方向上连续两次长度下降超过 $K$ 倍的内部记录。保持每份名单仅选一次的约定，于是[共同在场的次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word)也适用于分属不同串的两条中心。
2. 对 $k\to j\to i$ 记进入距离 $d=y-a_j$。[518](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main) 和 [525 第 2 节](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) 合计删去 $O(n)$ 项后，$t-a_j>100d$。每向后走至少四个原始记录，新的进入点和新的接触到 $a_j$ 的距离**各自**超过 $129(b_i-a_j)$，见 [544 式 (3)](544_private_contact_times_for_intervals_of_repeated_chords.md#spacing)。这一步不要求中间的原始记录也经过删减。
3. 设当前方向余下 $R$ 项。在 [548](548_every_discarded_edge_leaves_a_sequence_of_separated_merges.md#main) 取标记数 $2$。按原列序号模 $28$ 取最大类，每列连相继记录。给两端点用黑色，原列第 $12,24$ 个后继用白色。独立二染有一种选法使接纳边数 $a$ 和删边数 $F$ 满足
$$
                        (R/28-n)/16\le a+F.                         \tag{1}
$$
所选图只有接触顶点。由 [544 的分隔](544_private_contact_times_for_intervals_of_repeated_chords.md#cut)、[547 的前缀估计](547_when_the_prefix_graph_is_a_forest_and_the_first_possible_failure.md#prefix)、[531 的空矩形](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)，接纳边无圈，每条删边在合并树上留下两个分开的标记。至多 $2n+1$ 个接触，故 $a\le2n$。
4. 在同批删边中，[551](551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#main) 给起点间距，[552](552_a_laminar_time_window_for_each_mark_and_the_components_at_its_opening.md#proof) 给共同开窗。关键是由[接纳边给旧分支排序](554_the_accepted_edges_put_all_sources_in_ordered_separated_subtrees.md#right)。在分叉右边还有一条等待时，左边不能同时出两条。[555](555_the_exact_split_at_the_window_opening_and_the_last_source_path.md#main) 给每批非末项确定一条左边。把首标记处的左边连到同一删边的第二标记，[556 的森林归纳](556_a_forest_from_left_edges_to_the_next_mark.md#forest)给 $F\le3a$。

综上
$$
                        R\le 28(n+64a)\le 3612n.
$$
这是每个方向删减后的记录数界。加回两方向的其余费用即证定理 1。

<a id="circle"></a>

## 3　从圆到抛物线

在单位圆上选不是端点的极点，旋至 $(0,1)$。在圆盘内部使用
$$
                   u=\frac{x}{1-y},\qquad w=\frac{1+y}{1-y}.
$$
该射影变换把开圆盘双射到 $w>u^2$，把每条弦送到两个有限端点之间的抛物线弦。贴圆面及面内侧边界逐一对应。极点切开的弧仍属于原来的面。定理 1 取 $M=1$ 即给上界，互不相交的弦给下界。椭圆先仿射化为圆。对全带用 [Nivasch 引言所列外区界](https://arxiv.org/pdf/1503.03462#page=1)。一般位置为通常的区带约定。若按开弧接触计面，有限个边侧内部严格见证和面内到接触的路径在充分小的一般位置扰动下仍保留，故重合端点和多线共点不会增大最坏阶。

这里没有证明任意凸曲线都满足相同结论，也没有使用 Hart–Sharir 序列的普遍必现性猜想。

<a id="english"></a>

## English proof

**Theorem.** Let $n\ge1$ chords have distinct endpoints on a graph with $0<c\le f''\le Mc$ on an open interval containing the endpoints. Assume no three supporting lines concur. The total complexity of all faces incident to the graph, counted on the inner side, is $O_M(n)$. In particular the inner zone of a circle has worst-case complexity $\Theta(n)$.

The issue in [Nivasch, Sections 1.2 and 1.3](https://arxiv.org/pdf/1503.03462#page=3) is that an edge of an incident face need not be visible in a prescribed direction. The proof uses the whole face. We give the details together so the two separate uses of forests can be checked without reconstructing the intervening reductions.

### A. Faces, switches and order

Normalize to $2\le f''\le 2M$. Write $[a_j,b_j]$ for the domain, $s_j=b_j-a_j$, $\ell_j$ for the line and $H_j=\ell_j-f$. On the domain,
$$
            (x-a_j)(b_j-x)\le H_j(x)\le M(x-a_j)(b_j-x)
$$
by convexity of $f-x^2$ and $Mx^2-f$. Outside the domain $H_j<0$. For $t$ away from endpoints let $S(t)=\{j:a_j<t<b_j\}$. Each distinct list gives one convex open face above the graph, below all lines of $S(t)$ and above every remaining line. Pick one such $t$ per list. There are at most $2n+1$. At every strict ceiling witness the abscissa belongs to all the active domains. The witness can lie outside the gap supplying $t$.

A floor switch of two lines at $x<t$ is on the upper envelope of the full lines with $b_j<t$. Indeed both lines lie above $f$ there and are inactive. This envelope only receives insertions, each creating at most two adjacencies. The upper angle of a crossing belongs to a single face. Reflect for $x>t$. There are only $2n$ chord endpoints and at most two extremes per face.

A ceiling switch $k\to j$ has $a_j<a_k<x<b_j<b_k$ by strict convexity. The chord midpoints along a ceiling from left to right decrease, so at most one transition per face separates the left-half and right-half portions. We count left halves and reflect. Put $K=256M^2$. Switches with length ratio at most $K$ cost $O_M(n)$. For shorter length in $[2^q,2^{q+1})$ both chords cross a common vertical grid line of spacing $2^{q-2}$ and have lengths in $[2^q,2K\,2^q]$. Each chord belongs to $O_M(1)$ such groups over all $q$. In one group all chords cross a common vertical line. For contacts to its left the active subfamily grows by insertions, and similarly from the right in reverse order. A switch of two group members is on the lower envelope of their active group lines. Each insertion creates at most two adjacencies, and the lower angle at a crossing can be counted only once. This proves the bound. On the left halves the newly entered chord cannot be more than twice as long as its predecessor. It remains to count interior records
$$
         k\xrightarrow{\,y\,}j\xrightarrow{\,x\,}i,\qquad
         s_k>Ks_j,\quad s_j>Ks_i,\quad y<x
$$
within the resulting runs. End costs are linear.

Read ceilings in increasing contact order, each from left to right. For $a_j<a_h<b_j<b_h$, throughout the contacts where both are active we can only read $h$ and then $j$, allowing repetitions of each. To see this, suppose at $t<t'$ the witnesses are $j$ at $x$ and $h$ at $x'$ respectively. Then $x'<x$ by the crossing order. A newly active line has start in $(t,t')$ to the left of $x'$. It is below $h$ at its start, above $h$ at $x'$ and below $j$ and hence $h$ at $x$, impossible. An expiring line is below $h$ and hence $j$ at $x'$, above $j$ at $x$ and below $j$ at its end to the right of $x$, likewise impossible. The two lists would coincide. For nested domains the outer chord cannot win while the inner one is present. These facts also exclude any five alternating witnesses on two symbols.

### B. Spacing and trimming

Write $d=y-a_j$, $A_t=\max_{h\in S(t)} a_h$ and $l_t=t-A_t$ at a record. The height bounds give
$$
  y-a_k\le d/128,\qquad 127d/128\le A_t-a_j<d,\qquad
  d<x-a_j\le (2M/K)(x-a_i)\le (M/K)s_i\le (M/K^2)s_j .            \tag{2}
$$
Indeed both switches are on the left halves. In particular $s_i>256d$, $b_i>y+128d$ and $t<b_i<a_j+s_j/K$. If $h$ is any other center with smaller start at this contact, then $a_h\le a_i$, $b_h\le b_i$ and its entry is at or beyond $x$. Hence $d_h>128d$, even across different runs.

List all original records of center $j$ by contact. At a later record $t'$ of $j$ with primed notation, $k$ remains active and $i'$ was already active at $t$. Thus $y'>y$, $x'>x$, since equality would use the same lower angle twice. Then $k'$ was inactive at $t$ and $i$ inactive at $t'$, so $a_{k'}>t$, $b_i<t'$. The second subsequent entry is past $b_i$. The third subsequent contact is past the second subsequent exit chord's end, so exceeds $a_j+129d_2$, with $d_2>b_i-a_j$ the second subsequent entry distance. Both the fourth entry and the fourth contact are farther right. Therefore for a record at least four steps later,
$$
                \min(d_{\rm new},t_{\rm new}-a_j)>129(b_i-a_j).   \tag{3}
$$
This also holds for intermediate records before trimming.

We may delete $O(n)$ records and assume $t-a_j>100d$ for the remaining ones. Here are details. Delete the last two per center. Group the pairs $(a_j,a_k)$ into $O(n)$ classes of relative diameter $1/100$ in both coordinates, refining by original rank modulo four. For the grouping take the nested grids with boundaries $2^q\mathbb Z$ and $2^q(\mathbb Z+(-1)^q/3)$. For pair distance $D$, at scale $4D\le2^q<8D$ one grid contains both in one cell. Use the smallest common cell in that grid, recording the two subcells ten levels down. There are at most $n-1$ branching cells per grid.

For two records in one class the starts of the centers differ by at most $d/100$, their entry distances agree within a factor $1.1$ by (2) applied to $a_k-a_j$ in place of $A_t-a_j$ (both lie in $[127d/128,d]$), and their entry abscissas differ by less than $d/4$. By (3) the two records cannot have the same center. Suppose both are active at both contacts. Order the entries as $y<\bar y$. Equality would give the same lower angle. Then $\ell_j\le\ell_{\bar j}$ at $y$ and $\ell_{\bar j}\le\ell_j$ at $\bar y$, hence $\ell_{\bar j}<\ell_j$ farther right. At $y$ the heights give $s_j\le 3M s_{\bar j}$. The second original successor of $j$ has entry past $b_i>y+128d$ but contact below $a_j+s_j/K<b_{\bar j}$. Thus $\bar j$ is still present there, a contradiction. Both starts precede both contacts by (2). Consequently at a later contact of the class the earlier center has expired. Since $s_j\ge K^2d/M$, deleting the first record of each class gives the required trimming, including exclusion of ties within a class.

One more observation will be used repeatedly. Between an original record of $j$ at $t$ and a later one at $T$, no different ceiling label $h$ with
$$
                            a_j-10d\le a_h<t                        \tag{4}
$$
can be read, including between the two witnesses within their endpoint rows. Otherwise $h$ is active at $t$ and at $y$ we have $d s_j/2\le H_j(y)\le H_h(y)\le 11Md s_h$. Thus $b_h\ge a_j-10d+s_j/(22M)>a_j+s_j/K>T$. Both labels remain active throughout, contradicting the order in A.

### C. A graph on the contacts

Fix one direction. With $R$ records after trimming, take a largest class of original ranks modulo $28$ and join consecutive selected records of each center by a directed edge $e=(u,v)$. Always use the original table for offsets. On the center $j$ of this edge let $g_i,p_i,q_i$ have offsets $12i,12i-4,12i+4$ after $u$, for $i=1,2$. There are at least $R/28-n$ edges. At the selected records,
$$
               l_t>99d,\qquad t-a_j<1.02l_t .
$$
For either $g=g_i$, put $\delta=A_v-u$. Applying (3) on both sides gives
$$
  129(u-a_j)<g-a_j<d_v/129,\qquad .98d_v<\delta\le d_v,\qquad
                  100l_u<g-u<\delta/100,\quad 90\delta<l_v.        \tag{5}
$$
At a fixed target, the distances $\delta$ decrease by factors greater than $100$ in order of increasing sources, by the same-row inequality in B. For two edges at a common source, the one with smaller center start ends before either $g$ of the other. Indeed the end of the smaller-start chord is at most the end of the exit chord of the other record there. In particular the graph is simple.

Color contacts independently black or white. Retain edges with black ends and both $g_i$ white. Some choice retains at least $(R/28-n)/16$ edges. Take only their endpoints as vertices and do not rejoin broken paths. No other retained edge properly contained in $[u,v]$ crosses either $g$. For a shared source or target this follows from the preceding comparisons and (5). For strictly interior endpoints, the center would be different since we joined consecutive records. We would read five alternating witnesses at $u$, the inner source, $g$, the inner target and $v$, contradicting A.

### D. Two marks on a path

Process vertices $s$ in increasing order. Accept all surviving incoming edges. Immediately after each step discard each pending edge with source already processed and target still ahead for which the maximum vertex in the current component of the source has passed its $g_2$. Accepted edges stay forever.

Just before accepting $r\to s$ the old component maximum $m$ satisfies $r\le m<g_2$. Two edges entering $s$ cannot come from the same component, since the later source is already beyond the earlier source's $g_2$ by the common-target separation. Thus the accepted graph is a forest. Independently keep a merge forest $T$, attaching each such $m$ to $s$. Write $W_z$ for the subtree rooted at $z$, which is the component at the instant $z$ is processed. Write $a$ for the number of accepted edges and $F$ for the number discarded.

For an accepted edge with center $h$ and entry distance $d_s$ at $s$ we have
$$
               l_m\le m-a_h<d_s/129<\delta/100 ,
$$
since $h$ is active at $m$ and (3) applies from $g_2$ to $s$. Inductively every $W_s$ has span less than $1.02l_s$. Indeed
$s-\min W_m\le l_s+\delta+1.02l_m<1.02l_s$.
For a discarded edge with source $u\in W_m$ and center $j$ this gives
$$
                         m-2.1l_m<a_j<u.                           \tag{6}
$$
For $u=m$ use the trimmed bound. Otherwise $l_u<1.02l_m$ since either an accepted edge enters $u$ within $W_m$, or one leaves it within $W_m$ and its length exceeds $100l_u$.

For each discarded $e=(u,v)$ of center $j$ the path from $u$ in $T$ crossed both $g_i$ by the time of discard. Fix one $g=g_i$. At the unique crossing $m\to s$ we have $u\le m<g<s<v$. The actual accepted edge $r\to s$ with center $h$ has $r\in W_m$ and $r<u$ by C, hence $h\ne j$. Put $p=\min W_m$. Since $j$ is active at $m$,
$$
            m-p<1.02(m-a_j),\qquad a_h>p-.02(m-p).
$$
For the latter inequality, if $r$ has an accepted incoming edge then $l_r<r-p$ and $a_h>r-1.02l_r$. Otherwise $r<m$ has an accepted outgoing edge within $W_m$, so $100l_r<m-r$ and the same conclusion holds. Consequently $a_h>a_j-(m-a_j)/20$. By (4) at $g,v$ applied to the witness $h$ at $s$,
$$
                     10d_g<a_j-a_h<(m-a_j)/20.
$$
In particular $A_g<m$. Also $s<q_i$. If $q_i<v$, (3) gives $d_{q_i}>129(g-a_j)>a_j-a_h$, so (4) at $q_i,v$ excludes $s>q_i$. At equality $j$ would be read before $h$ in that row, again excluded. If $q_i=v$ the claim is immediate.

Insert one node on each merge edge. Mark the node $X_i$ on the crossing $m_i\to s_i$. With $w=s_{i-1}$ and $s_0=u$ we have
$$
 w<p_i<A_{g_i}<m_i<g_i<s_i<q_i\le v,\qquad
            \min(p_i-a_j,d_{p_i})>129(w-a_j).                      \tag{7}
$$
Indeed the first upper endpoint $s_1$ precedes $q_1$, four steps before $p_2$. Use (3) again from $p_i$ to $g_i$. This proves in particular that the marks are distinct.

### E. Which subtrees can supply a mark?

Let a batch consist of all discarded edges marking one node $X$ on $m\to s$. Subscripts $e$ now refer to the data at this mark, and $[a_e,b_e]$ is the center domain. The centers are all active throughout $[m,s]$ and distinct, since consecutive intervals of a single center have disjoint interiors.

First, the preceding subtrees $W_{w_e}$ for this batch are disjoint. Otherwise by nesting $u_f\in W_{w_e}$ for different members $e,f$. By (6), (7) and $l_{w_e}\le w_e-a_e$,
$a_e-10d_{p_e}<a_f<w_e<p_e$.
But $p_e<g_f<v_e$, contrary to (4). In particular when several edges have their second mark here, their first marks are incomparable in $T$.

Order the batch by increasing start. For $a_e<a_f$ put $\Delta=a_f-a_e$. By A, $g_f\le g_e$ and $p_e<a_f$, since otherwise both centers would be active at $p_e,g_f$ in the wrong order. By (4) for $g_f,v_f$ applied to $e$ at $g_e$, including a tie,
$$
       \Delta>10d_{g_f},\qquad
       u_e-a_e<\Delta/129,\qquad u_f-a_f<\Delta/1290 .             \tag{8}
$$
The last two bounds use (7) and $p_f<A_{g_f}\le a_f+d_{g_f}$. Let $f$ now be the last member and set $G_X=g_f=\min g_e$, $R_X=A_{G_X}$. For every member $e$,
$$
                         0<R_X-a_e\le1.1d_{g_e}.                   \tag{9}
$$
For $e=f$ use (2). Otherwise $f$ remains active at $g_e$, so $a_f-a_e\le d_{g_e}$ and $R_X-a_f\le d_{g_f}< (a_f-a_e)/10$.

Order the original children $m_i$ of any vertex $z$ by increasing starts of the accepted centers $h_i$ entering $z$. Put $D_i=A_z-a_{h_i}$. By B and D,
$$
    D_i<l_z/99,\qquad D_i>127D_j\quad(i<j),\qquad
            l_{m_i}\le m_i-a_{h_i}<d_{z,h_i}/129.
$$
Every contact of $W_{m_i}$ and every start of a discarded edge sourced there is within $D_i/100$ of $a_{h_i}$ by the span estimate and (6), since $1.1d_{z,h_i}/129<D_i/100$. All such starts in $W_z$, even for sources at $z$, are in $(A_z-l_z/90,A_z)$.

Suppose $z\in W_m$ and two members $e,e'$ of the batch at $X$ come from $W_{m_i}$, with $a_e<a_{e'}$. Then
$$
 R_X-a_{e'}\le1.1d_{g_{e'}}<.11(a_{e'}-a_e)<.0022D_i .
$$
Every discarded edge sourced in a later sibling has start greater than $a_{e'}+.98D_i$ and less than $G_X$. Its center must have expired before $G_X$ or it would contribute to $A_{G_X}$. This applies even to edges absent from the batch.

For every nonlast $e$ let $z$ be the lowest common ancestor of $u_e,u_f$ for the last member $f$. Neither can equal $z$ by (8), since $\Delta<l_z/90$ and $z-a_e,z-a_f>l_z$. The two lie under different children, the first strictly to the left. Assign $e$ to the original child edge $P=(m_i,z)$ on its side. The assignments within a batch are distinct by the preceding paragraph, since $f$ is still present. Write $z_P=z$. If $P$ is used again at a higher mark $X'$, then $b_e<G_{X'}$. Otherwise the last member at $X'$ starts strictly to the right of $a_e$ but before $z$, and both centers are present at $g_e$ and $G_{X'}$ in the wrong order.

### F. A second forest

Write $<$ on $T$ for strict descent, with ancestors greater. Make a bipartite graph on the original child edges $P$ and the nonempty marked nodes $Z$. For each discarded edge nonlast at its first mark $X$, join its assigned $P$ to its **second** mark $Z$. Keep multiplicities. For an edge $(P,X,Z)$ we have $z_P<X<Z$. At a fixed $Z$ the corresponding $X$ are incomparable. At a fixed $P$ the intervals $[X,Z]$ are strictly separated, since $s_Z<v_e<b_e<G_{X'}$ at any later use.

For incomparable $z_P,z_Q$ with lowest common ancestor $w$, suppose the first lies to the left. For edges $(P,X,Z),(Q,U,V)$,
$$
                       w<X,\ w<V\quad\Longrightarrow\quad V<X .     \tag{10}
$$
Indeed $X$ uses two sources under the left child at $w$, and $V$ uses at least one under the right. If $X\le V$, the latter is still active at $G_X$, contrary to E. Here $G_X<G_V$ for strictly ordered nodes, by (7).

Process right vertices in postorder. In each current component $C$ containing left vertices keep a position $H_C$ with all its $z_P$ pairwise incomparable and at or below $H_C$, and all first marks of its unprocessed edges strictly above $H_C$. Initially use $z_P$ for a singleton. At $Z$, no component sends two edges since their first marks would be comparable. Thus there is no cycle or parallel pair. Set the head of the new component to $Z$. First marks of the joining edges are incomparable, so the old left positions in different components are still incomparable.

For the remaining invariant take one joining edge $(P,X,Z)$ and any still pending $(Q,U,V)$ from its old component. If $P=Q$ separation gives $Z<U$. Otherwise $w\le H_C$ and $X,Z,U,V$ lie on the same ancestor chain above $H_C$. Hence $Z<V$ by postorder. If $P$ is to the left, (10) gives $V<X<Z$, impossible. Thus $Q$ is to the left and (10) gives $Z<U$, as required. This proves the forest assertion.

There are at most $a$ left and $a$ right vertices. At most $a$ discarded edges are last at their first mark. Thus $F-a\le2a$. As $a\le2n$, we obtain
$$
               (R/28-n)/16\le a+F\le4a,\qquad R\le3612n.
$$
Restoring the linear costs of A and B and reflecting proves the theorem.

### G. Circle

Rotate an unused pole to $(0,1)$ on the unit circle. The projective coordinates
$u=x/(1-y)$, $w=(1+y)/(1-y)$
send the open disk bijectively to $w>u^2$ and the chords to finite parabola chords. The face at the pole is still counted only once. Apply the theorem with $M=1$. Disjoint chords give the lower bound. An affine map covers ellipses. For the entire zone of the circle add the known linear outer zone bound recalled by [Nivasch](https://arxiv.org/pdf/1503.03462#page=1). We make no assertion here for arbitrary convex curves.
