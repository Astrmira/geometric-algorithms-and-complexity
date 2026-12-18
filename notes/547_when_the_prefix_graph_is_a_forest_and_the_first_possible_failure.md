# 547　哪些复用边已经组成森林，第一次失效需要什么样的交错

2026-12-18 · [English proof](#english) · [带中间接触的边](544_private_contact_times_for_intervals_of_repeated_chords.md#main) · [空矩形](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main) · [多个中间接触](546_separated_predecessors_for_prefix_walks_with_any_fixed_number_of_turns.md#main)

<a id="main"></a>

## 1　沿接触顺序维护无向连通分支

取 544 的 $D'$ 或其任意子图。每条边可用任意一个白色同列接触作 $g$，只要它在两端之间，且原序号到两端的距离都至少为四。对 $e=(u,v)$ 记其列为 $j$，在 $g=g_e$ 的原始记录上用 $x_g$ 表示从中心 $j$ **退出**的位置。写
$$
                   D=g-a_j,\qquad B=v-a_j,\qquad X=x_g-a_j .
$$
$2\le f''\le 2M$。给出两种能直接保留的情形。

**定理 1。** 每条边若满足以下至少一项，则整张无向图是森林。

* $s_j X\ge M D B/5$。
* 在此子图中不存在另一条边 $(r,s)$，其列 $h$ 满足下面的全部限制，
$$
 \begin{gathered}
           r<u<g\le g_{(r,s)}<s<v,\qquad s<b_h<v,\\
             \frac{s_j X}{3M B}< a_j-a_h< D/20 .
 \end{gathered}                                                   \tag{1}
$$

可按边单独选这两个条件。在发生首次失效时，还要有一个更早的接触 $m$，使
$$
           A_g<m<g,\qquad I_m\subsetneq I_g,\qquad
                   20(a_j-a_h)< m-a_j ,                          \tag{2}
$$
并且 $r,u$ 在时刻 $s$ 严格以前的同一分支上，$m$ 是该分支的最晚时刻。这里不预设分支中两点之间的路径只转向有界次。

<a id="prefix"></a>

## 2　若没有失效，连通分支的跨度也有界

从左到右依次加入顶点和以它为终点的全部边。对尚未到达终点的边 $u\to v$，一旦 $u$ 加入，要求在时刻严格早于 $v$ 的每个已处理前缀中，含 $u$ 分支的最晚时刻严格小于 $g_e$。把这称为前缀条件。

**引理 2。** 在首次违反前缀条件之前，图是森林，并且每个分支的最晚时刻 $m$ 与最早时刻 $p$ 满足
$$
                              m-p<1.02 l_m .                       \tag{3}
$$

证明用归纳。加入顶点 $v$ 时，两个前驱 $u<u'$ 不在同一个旧分支里。否则该分支的最晚时刻至少是 $u'$，但 544 给 $u'>g_{(u,v)}$，矛盾。故每个接过来的分支只用一条边，仍然无圈。

若前驱 $u$ 的旧分支最晚时刻为 $w$，则 $u\le w<g_{(u,v)}$。$u$ 对应的中心 $j$ 到 $v$ 还在场，所以 $A_w\ge a_j$。以 $\delta=A_v-u$ 记此入边的距离，544 给
$$
              l_w\le w-a_j<g_{(u,v)}-a_j<\delta/100 .
$$
旧分支最早时刻大于 $w-1.02l_w$，故与新点的距离小于
$$
                l_v+\delta+1.02\delta/100 <1.02l_v .
$$
孤点显然满足，归纳完成。

<a id="failure"></a>

## 3　找出使分支第一次越过指定时刻的边

若首次在加入 $s$ 后对尚未到达终点的 $e=(u,v)$ 违反前缀条件，必有 $u<g<s<v$，并且一条新边 $(r,s)$ 接在 $u$ 所属的旧分支上。该分支的最早、最晚时刻为 $p,m$，$r,u\in[p,m]$，$m<g$。私有时刻性质给 $r<u$。令新边的列为 $h$，因 $r<u<s<v$ 有 $h\ne j$。

由 $A_m\ge a_j$ 及 (3)，
$$
            p>a_j-0.02(m-a_j),\qquad m-p<1.02(m-a_j).             \tag{4}
$$
还需反推 $r$ 的列起点。若 $r$ 在旧分支有入边，$l_r<r-p$。若没有入边，则因 $r<u$，它在旧分支有出边，从而 $100l_r<m-r$。用 544 式 (2)，两种情况下都有
$$
     a_h>r-1.02l_r\ \ge\ p-0.02(m-p)>a_j-(m-a_j)/20 .             \tag{5}
$$
但 531 用于 $g,v$ 排除了 $a_j-10d_g\le a_h<g$。故 $a_j-a_h>10d_g$。由 (5) 得 $m-a_j>200d_g$，特别有 $A_g<m$。窗口层流，$m<g$，于是 (2) 成立。

新边在 $s$ 以前也满足前缀条件，故 $g_{(r,s)}>m\ge u$。弦 $h$ 起点更早，在 $s$ 有见证。若它在 $v$ 还在场，两弦共同在场时先读到 $h$ 后读到 $j$，违反 522 第 2 节。故 $b_h<v$。同理若 $g_{(r,s)}<g$，两弦在这两个接触共同在场，同样矛盾。因此 $g_{(r,s)}\ge g$。允许同一行内先读 $j$ 后读 $h$。

写 $D'=a_j-a_h>0$。在 $g$ 两弦均在场，故在退出位置 $x_g$，
$$
 \frac12s_j X\le H_j(x_g)\le H_h(x_g)
       \le M(x_g-a_h)(b_h-x_g)<M(X+D')B .
$$
其中 $H_i=\ell_i-f$，用到 $x_g$ 在 $j$ 的左半段。因 $B<s_j/K$ 且 $K=256M^2$，得到
$$
                       D'>\frac{s_j X}{3M B}.
$$
由 (5) 又有 $D'<D/20$。这给出了 (1) 的全部限制，且迫使 $s_j X<3 M D B/20$。因此若满足定理的条件，永远不可能有首次失效。引理 2 遂给森林。$\square$

<a id="scope"></a>

## 4　可以线性拿掉的部分

对每个颜色的原始复用边，若存在一个距两头至少四步的中间接触满足第一项，就固定一个。按 544 独立着色取八分之一，只看这些边，得到森林。故每个颜色这类边合计 $O(n)$。还可直接看 (1) 允许的边对，把这样的边对数记为 $J$。各删一条至无冲突，即得 $|E(D')|\le |V(D')|+J$。

没有证明 $J=O(n)$。一批长串中的较长中心常会有另一条较短弦紧挨着它，不能只查是否存在短弦。式 (1) 还要求中间接触的次序反过来，并且 (2) 要求另外一次已经发生的连通合并。

<a id="english"></a>

## English proof

Use any subgraph of $D'$ of 544. For each edge one may choose any white intermediate contact in that column at least four original steps from both ends. For $e=(u,v)$ on center $j$, write $g=g_e$, let $x_g$ be the **exit** position at $g$ and put
$$
                  D=g-a_j,\qquad B=v-a_j,\qquad X=x_g-a_j .
$$

**Theorem.** The underlying graph is a forest if for each edge either $s_jX\ge MDB/5$ or there is no other edge $(r,s)$ on a column $h$ satisfying all of
$$
 \begin{gathered}
        r<u<g\le g_{(r,s)}<s<v,\qquad s<b_h<v,\\
        s_jX/(3MB)<a_j-a_h<D/20.                                \tag{1}
 \end{gathered}
$$
At first failure there must also be a contact $m$ with
$$
         A_g<m<g,\qquad I_m\subsetneq I_g,\qquad 20(a_j-a_h)<m-a_j .\tag{2}
$$
It is the last vertex of a component containing both $r,u$ just before $s$.

**Prefix invariant.** Process vertices in increasing order with all their incoming edges. After adding $u$ but strictly before $v$, require the latest vertex in the component of $u$ to precede $g_e$. Until first failure the graph is a forest and every component with earliest and latest vertices $p,m$ satisfies
$$
                              m-p<1.02l_m .                         \tag{3}
$$
Indeed, two predecessors $u<u'$ of a new vertex $v$ cannot belong to the same old component since $u'>g_{(u,v)}$ by 544. Thus no cycle forms. If $w$ is the latest vertex of the old component of $u$, we have $u\le w<g_{(u,v)}$. Its center $j$ remains active through $v$, so $A_w\ge a_j$. With $\delta=A_v-u$,
$$
                 l_w\le w-a_j<g_{(u,v)}-a_j<\delta/100 .
$$
By induction the new span is less than $l_v+\delta+1.02\delta/100<1.02l_v$. Isolated vertices cause no issue.

**First failure.** At the first violation for $e=(u,v)$ upon adding $s$, we have $u<g<s<v$ and an edge $(r,s)$ from the old component of $u$. Let its earlier component have endpoints $p,m$, so $r,u\in[p,m]$ with $m<g$. The private-point property gives $r<u$ and the entering edge uses a distinct column $h$ because $r<u<s<v$. Since $A_m\ge a_j$, (3) yields
$$
                  p>a_j-0.02(m-a_j),\qquad m-p<1.02(m-a_j).\tag{4}
$$
If $r$ has an incoming edge in that component, $l_r<r-p$. Otherwise it has an outgoing edge there, giving $100l_r<m-r$. In either case,
$$
     a_h>r-1.02l_r\ge p-0.02(m-p)>a_j-(m-a_j)/20 .               \tag{5}
$$
By 531 at $g,v$ we have $a_j-a_h>10d_g$ since $a_h<g$. Thus $m-a_j>200d_g$ and $A_g<m$. Laminarity gives $I_m\subsetneq I_g$.

The prefix condition for $(r,s)$ before adding $s$ gives $g_{(r,s)}>m\ge u$. The earlier start $h$ wins at $s$. If active at $v$ it would precede $j$ while coactive, contradicting 522. Hence $b_h<v$. Likewise $g_{(r,s)}<g$ would give that forbidden order on two common contacts. Equality of these intermediate times remains possible.

Put $D'=a_j-a_h$. At $g$ both chords are active, and the exit on $j$ is in its left half. Thus
$$
     s_jX/2\le H_j(x_g)\le H_h(x_g)\le M(x_g-a_h)(b_h-x_g)
                     <M(X+D')B
$$
where $H_i=\ell_i-f$. Since $B<s_j/K$ and $K=256M^2$, we obtain $D'>s_jX/(3MB)$. Together with (5) this gives (1) and forces $s_jX<3MDB/20$. The stated conditions therefore prevent first failure. $\square$

Fixing a qualifying intermediate contact per edge for the product test and applying the one-eighth extraction shows there are $O(n)$ such edges per color even before extraction. With $J$ pairs satisfying (1) in the retained graph, deleting one edge per pair gives $|E(D')|\le |V(D')|+J$. A linear bound on $J$ remains unproved.
