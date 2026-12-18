# 548　只删失效边，每条删边沿合并树留下任意给定个数的分离标记

2026-12-18 · [English proof](#english) · [首次失效](547_when_the_prefix_graph_is_a_forest_and_the_first_possible_failure.md#failure) · [多时刻取色](546_separated_predecessors_for_prefix_walks_with_any_fixed_number_of_turns.md#build) · [空矩形](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)

<a id="main"></a>

## 1　不在首次失效时停止

给整数 $k\ge1$。沿用 525 删减后的一个方向，余下 $R$ 条记录，原有 $n$ 条弦。按原序号模 $12k+4$ 取最大一类，同列连相继接触。对边 $e=(u,v)$，中心记为 $j$，用 $t_e(i)$ 表示 $u$ 后第 $i$ 次**原始**中心记录。指定
$$
              g_i=t_e(12i),\qquad p_i=t_e(12i-4),\qquad 1\le i\le k.
$$
让各接触独立等概率取黑白色，仅要求 $u,v$ 为黑，全部 $g_i$ 为白。由期望可保留至少
$$
             2^{-k-2}\left(\frac{R}{12k+4}-n\right)              \tag{1}
$$
条边。只取作为端点的时刻作顶点。对固定 $k$ 这是常数损失。若要节省颜色，亦可从 $2k$ 个候选中选 $k$ 个白时刻，见 546。下文只用指定版本。

按接触次序逐个加入顶点 $s$ 及尚未被删除的全部入边。每次合并完立刻检查所有已经加入起点、尚未加入终点的边。若起点所在分支的最晚时刻已越过该边的 $g_k$，**删掉这条尚未到达终点的边**。已经接好的边永不拆除。把接好的边称为接纳边。

**定理 1。** 接纳边组成森林。每次加入 $s$ 时，每个接入的旧分支只用一条接纳边。若其原最晚时刻为 $m$，就记一次合并 $m\to s$。这些合并另成一片以最晚时刻为根的森林。对每条删边 $e$，在从 $u$ 通往根的路上，分别有唯一的合并 $m_i\to s_i$ 越过 $g_i$。置 $s_0=u$，则
$$
 s_{i-1}<p_i<A_{g_i}<m_i<g_i<s_i<v,\qquad
                     d_{p_i}>129(s_{i-1}-a_j).                    \tag{2}
$$
这里 $d$ 永远用 $j$ 的进入距离。设第 $i$ 次合并实际使用的接纳边为 $(r_i,s_i)$，列为 $h_i$，则
$$
       a_{h_i}<r_i<a_j,\qquad
       10d_{g_i}<a_j-a_{h_i}<(m_i-a_j)/20,\qquad
               s_i<b_{h_i}<t_e(12i+4)\le v .                     \tag{3}
$$
每条删边都满足这 $k$ 组条件，不须在每一阶段重新选图。

<a id="proof"></a>

## 2　把首次失效的估计逐一用在更早的时刻

对尚未删除的边用最后一个时刻 $g_k$ 维护 547 第 2 节的前缀条件。归纳时只在接边以前用条件，接边后违反条件的未来边都删去，故 547 引理 2 在每一步都适用。旧分支之间无重叠，合并森林中每个非根的父亲是它首次失去分支最大值时的新点。在 $w$ 加入完毕时包含 $w$ 的整个分支 $W_w$ 正是最终合并森林里以 $w$ 为根的子树。它的跨度小于 $1.02l_w$。

删边的起点分支最晚时刻从 $u$ 越过 $g_k$，又始终严格小于 $v$ 直至删除为止，故每个白时刻都有唯一跨越。暂不要求它们对应不同合并。固定一个 $g=g_i$，相应合并为 $m\to s$，接纳边为 $(r,s)$，列为 $h$。有 $r,u\in W_m$，$u\le m<g<s<v$。544 对任一指定白时刻的性质给 $r<u$，从而 $h\ne j$。

此时 [547 式 (4)、(5)](547_when_the_prefix_graph_is_a_forest_and_the_first_possible_failure.md#failure) 所用的全部条件都在 $W_m$ 上成立。得
$$
       a_h>a_j-(m-a_j)/20.
$$
531 对 $g,v$ 排除 $a_h\ge a_j-10d_g$，因为 $h$ 在 $s$ 有见证且 $a_h<g$。所以 $m-a_j>200d_g$，特别是 $A_g<m$。又若 $r>a_j$，则 $h$ 在 $r$ 有见证而 $j$ 在 $u$ 有见证，两弦在这两个接触均在场且 $a_h<a_j$。这违反 [522 的共同在场次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word)。端点与接触不重合，故 $r<a_j$。

令 $q=t_e(12i+4)$。若 $q<v$，则 $d_q>129(g-a_j)>a_j-a_h$。因此 $s$ 不可能落在 $(q,v)$，由 531 对 $q,v$ 即知。若 $s=q$，在 $q$ 的上链上先读 $j$ 再读 $h$，仍由 531 定理 1 的同行版本排除。当 $q=v$ 时本来就有 $s<q$。若 $b_h>q$，则在 $s,q$ 共同在场时先读 $h$ 后读 $j$，再次矛盾。这就给出 (3)。

当 $i>1$ 时，刚证出 $s_{i-1}<t_e(12i-8)$。再过四次到 $p_i$，由 544 式 (3) 及其接触版本得 $\min\{d_{p_i},p_i-a_j\}>129(s_{i-1}-a_j)$。$i=1$ 直接从 $u$ 算。又 $A_{g_i}\ge a_j+127d_{g_i}/128>p_i$。合并必然各不相同，(2) 成立。$\square$

<a id="lock"></a>

## 3　禁止整个旧分支再次进入一段路径

在合并森林的每条边上插一个结点，代表这次合并。用 $X_i(e)$ 记 $m_i\to s_i$ 的插入结点。下文树路都包括两端。

**定理 2。** 对不同的删边 $e,f$，若 $f$ 的起点属于 $W_{s_{i-1}(e)}$，则 $f$ 的任何标记都不能落在从 $X_i(e)$ 到 $X_k(e)$ 的路上。特别地，若几条删边在同一个插入结点各有一个标记，则它们各自上一个 $s$ 的整棵子树两两不交，首标记用 $s_0$。

**证明。** 写 $w=s_{i-1}(e)$，$f$ 的起点为 $u'$，中心为 $j'$。若 $u'=w$ 则 $l_{u'}=l_w$。若 $u'<w$ 且在 $W_w$ 内有入边，则 $l_{u'}$ 小于它至该入边起点的距离，故小于 $1.02l_w$。若没有入边，则有出边，且 $100l_{u'}<w-u'$。因此
$$
 w-2.1l_w<a_{j'}<w,\qquad l_w\le w-a_j ,
$$
其中首项用 $u'>w-1.02l_w$ 和 $u'-a_{j'}<1.02l_{u'}$。由 (2) 有
$$
                  a_j-10d_{p_i}<a_{j'}<p_i.
$$
若 $f$ 在所说路上有标记，对应的白时刻必在 $(p_i,v)$ 内。首个允许的合并下端为 $m_i>p_i$，末个合并上端为 $s_k<v$。同列的不同边在该列连接相继两项，开区间不交，故 $j'\ne j$。现在 531 用在 $p_i,v$ 上排除了 $j'$ 的这个见证。

若两个标记相同而前一子树相交，树的嵌套性使其中一个起点落在另一个前一子树内，矛盾。$\square$

这把一项几何计数变成一个充分的树上条件。对某个固定 $k$，若能把满足定理 2 的这类标记序列数压到森林结点数的一次量，则 (1) 和接纳边数给出线性内区。还没有从定理 2 单独推出该界。

<a id="english"></a>

## English proof

Fix $k\ge1$. Start with the $R$ records in one direction after the deletions of 525, from $n$ chords. Take a largest residue class of original ranks modulo $12k+4$, then join consecutive occurrences of each centre. For $e=(u,v)$ in column $j$ let $t_e(d)$ be its $d$-th original occurrence after $u$. Put
$$
           g_i=t_e(12i),\qquad p_i=t_e(12i-4)\qquad(1\le i\le k).
$$
Colour contacts independently black or white with equal probabilities. Keep edges with both endpoints black and all $g_i$ white. There is a choice retaining at least
$$
                2^{-k-2}\left(R/(12k+4)-n\right)                  \tag{1}
$$
edges. Use only their endpoints as vertices. Every selected white time has the property of 544.

Process vertices in order. At $s$ add all its incoming edges still present. Immediately discard each pending edge whose source component now has maximum beyond its own $g_k$. A pending edge has its source processed and its target still to come. Never remove an edge already added. The prefix condition of 547 for the last white time holds before each addition. Its Lemma 2 gives a forest of accepted edges, with just one new edge from each component attached at $s$. If the old maximum was $m$, record a merge $m\to s$. These merges form a second forest directed towards larger times. The component $W_w$ just built at $w$ is the entire subtree rooted at $w$ in this forest. Its span is less than $1.02l_w$.

**Theorem 1.** For every discarded $e$, the root path from $u$ crosses each $g_i$ in a unique merge $m_i\to s_i$. With $s_0=u$, one has
$$
 s_{i-1}<p_i<A_{g_i}<m_i<g_i<s_i<v,\qquad
                       d_{p_i}>129(s_{i-1}-a_j).                  \tag{2}
$$
Entry distances here refer to $j$. The actual accepted edge $(r_i,s_i)$ for this merge, of centre $h_i$, satisfies
$$
       a_{h_i}<r_i<a_j,\qquad
       10d_{g_i}<a_j-a_{h_i}<(m_i-a_j)/20,\qquad
              s_i<b_{h_i}<t_e(12i+4)\le v .                      \tag{3}
$$

At discard time the successive maxima for $u$ have crossed $g_k$ and are still below $v$. Fix one crossing of $g=g_i$, writing $m,s,r,h$ without subscripts. We have $r,u\in W_m$ and $u\le m<g<s<v$. By 544, $r<u$, hence $h\ne j$. The estimates (4) and (5) of 547 only require the component bound on $W_m$, the presence of $j$ at $m$, and the edge estimates of 544. They give $a_h>a_j-(m-a_j)/20$. By 531 at $g,v$, the witness at $s$ requires $a_h<a_j-10d_g$. Thus $m-a_j>200d_g$ and $A_g<m$. If $r>a_j$, both chords are active at $r,u$ with the earlier start $h$ witnessed first, contradicting 522. Equality with a contact is excluded, so $r<a_j$.

Set $q=t_e(12i+4)$. If $q<v$, then $d_q>129(g-a_j)>a_j-a_h$. Theorem 1 of 531 at $q,v$ excludes $q<s<v$. It also excludes $s=q$ since in that row $j$ would precede $h$. For $q=v$ we already have $s<q$. If $b_h>q$, the order of witnesses at $s,q$ contradicts 522 once more. This proves (3). For $i>1$ we now have $s_{i-1}<t_e(12i-8)$. The next four steps give the estimate at $p_i$ for both $d_{p_i}$ and $p_i-a_j$ by 544, and for $i=1$ the estimate follows from $u$. Another four steps give $A_{g_i}\ge a_j+127d_{g_i}/128>p_i$. In particular the merges are distinct. This proves (2).

**Theorem 2.** Subdivide every merge edge once and mark the subdivision vertex $X_i(e)$ on $m_i\to s_i$. For another discarded edge $f$ with source in $W_{s_{i-1}(e)}$, no mark of $f$ lies on the closed tree path from $X_i(e)$ to $X_k(e)$. Thus at a common mark the subtrees rooted at the respective preceding $s$'s are pairwise disjoint, using $s_0$ at a first mark.

Indeed put $w=s_{i-1}(e)$ and let $u',j'$ be the source and centre of $f$. For $u'=w$ we have $l_{u'}=l_w$. Otherwise, if $u'$ has an incoming accepted edge in $W_w$, then $l_{u'}$ is less than the length of that edge, hence below $1.02l_w$. With no incoming edge it has an outgoing one, giving $100l_{u'}<w-u'$. By 544 and the span bound,
$$
 w-2.1l_w<a_{j'}<w,\qquad l_w\le w-a_j,\qquad
                         a_j-10d_{p_i}<a_{j'}<p_i,
$$
using (2) in the last comparison. A mark on the indicated path has its white time strictly between $p_i$ and $v$, since $m_i>p_i$ and $s_k<v$. Distinct edges of one column have disjoint interiors, so $j'\ne j$. Now 531 at $p_i,v$ excludes this witness. At a shared mark, intersecting previous subtrees would be nested and yield exactly this contradiction.

A linear bound on such marked sequences for some fixed $k$ would suffice by (1) and the forest of accepted edges. The subtree restriction alone has not been shown to give that bound.
