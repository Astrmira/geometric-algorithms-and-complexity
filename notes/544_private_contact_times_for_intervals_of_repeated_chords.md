# 544　同弦复用区间中有一个时刻，所有真子区间都越不过去

2026-12-18 · [English proof](#english) · [共同在场时的次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word) · [删减及分色](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork) · [有向路](528_the_graph_of_repeated_centres_has_unique_directed_paths.md#main)

<a id="main"></a>

## 1　把同面所有串收成一行

沿用 517 的左半段方向、$2\le f''\le 2M$、$K=256M^2$。不同贴弧面各取一个接触。每条内部记录有进入、中心、退出三条弦 $k,j,i$，横穿位置 $y<x$ 及 $d=y-a_j$。经过 525 第 2 节删减后，按各中心在**原始内部记录表**中的序号进一步分成模八的颜色。固定一种颜色，允许任取子表。同一接触 $t$ 的所有串只给一个顶点。写
$$
 A_t=\max_{h\in S(t)}a_h,\qquad I_t=(A_t,t),\qquad l_t=t-A_t .
$$
一行按中心起点递增排，实际从左向右读上链时顺序相反。中心相同的记录按接触递增连成有向路，只连相继两次。得图 $D$。若子表有 $R$ 条记录、$q$ 个出现的中心，则有 $R-q$ 条边。下文把顶点与其接触时刻等同。

**定理 1。** 可留下至少 $(R-q)/8$ 条边，得到子图 $D'$。每条留下的边 $u\to v$ 可指定同一中心的另一原始接触 $g$，使得

1. $g$ 不在子图的任何边端点上。令 $\delta=A_v-u$，则
$$
                 100l_u<g-u<\delta/100,\qquad 90\delta<l_v .       \tag{1}
$$
2. 凡在 $D'$ 中满足 $[y,z]\subsetneq [u,v]$ 的边 $y\to z$，都有 $z<g$ 或 $y>g$。

特别地，忘掉方向，在闭区间 $[u,v]$ 的诱导图内删掉此边后，没有从 $u$ 到 $v$ 的路。更强地，在这段时间内其余所有边都留在 $g$ 的同一侧或另一侧。各边的 $g$ 允许重合。下文证明只用到同列相继保留项相隔至少八步及指定接触到两头各至少四步。因此也适用于满足这些间隔的其他分色，以及同一条边上的多个白色指定接触。

<a id="spacing"></a>

## 2　同一行的距离，跨串仍然分开

每个保留记录有
$$
   127d/128\le A_t-a_j\le d,\quad t-a_j>100d,\quad
                    0< t-a_j <1.02l_t.                            \tag{2}
$$
前两项见 517–518。若同一行有 $a_h<a_j$，则 $h$ 沿上链在 $j$ 之后，故 $a_h\le a_i$ 且 $b_h\le b_i$。由 [510 式 (6)](510_linear_lower_envelopes_of_parabola_chords.md#repeat) 的证明，
$$
        d<x-a_j\le(2M/K)(x-a_i)\le(x-a_i)/128 .
$$
$h$ 的进入不早于 $x$，故其进入距离大于 $128d$。这里不要求这两个中心在同一条连续串里。

若同一中心在原表中往后至少四次，新进入距离大于原来的 $129(t-a_j)$，且新接触大于 $b_i$，见 [525 引理 2 的证明](525_two_kinds_of_repetition_on_the_laminar_contact_forest.md#fork)。还可用稍强的
$$
         d_{\rm new}>129(b_i-a_j).                                \tag{3}
$$
这里还可把 $d_{\rm new}$ 换成新接触减去 $a_j$。记第 $h$ 个原始后继的接触和进入距离为 $t_h,d_h$。由 518，$a_j+d_2>b_i$，而 $t_3$ 已过第二条后继的退出弦右端，故 $t_3>a_j+129d_2$。第四个进入在 $t_3$ 右侧且 $t_4>t_3$，再往后两种量各自递增。这个推导也适用于未通过 525 删减的原始后继，那里不要求进入点在本次接触左侧。

对 $u\to v$，取 $u$ 的第四个原始后继 $g$，还有至少四次才到 $v$。由 (2)、(3)，
$$
  129 l_u\le129(u-a_j)<g-a_j<d_v/129,\qquad
               0.98d_v<\delta\le d_v,\qquad l_v>99d_v.
$$
这给出 (1)，并说明 $g$ 的确位于 $(u,A_v)$。特别地所有入边按 $u$ 递增排时，$\delta$ 逐次缩小超过百倍。任意两条同源出边，在源点处起点较小的中心，其目标时刻小于另一条的 $g$。因为较小中心的右端不超过较大中心的退出弦右端，而 $g$ 已过这个右端。故同一行的出边按中心起点递增排列时，其终点也严格递增。图简单。

<a id="cut"></a>

## 3　一次五项交替就足够

考察 $D$ 中严格夹在两端点间的另一条边 $y\to z$，设 $u<y<g<z<v$。它不能使用原中心 $j$，因为 $u,v$ 在子表的这一列里相继。设它用 $h$。在 [522 上链字](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word) 中便有
$$
             \underbrace{j}_{u}\quad
             \underbrace{h}_{y}\quad
             \underbrace{j}_{g}\quad
             \underbrace{h}_{z}\quad
             \underbrace{j}_{v}.
$$
五项的接触严格递增，压缩同号后仍有这五次交替，矛盾。

若起点相同而终点较早，第 2 节已给出 $z<g$。若终点相同而起点较晚，入边的距离次序给 $A_v-y<(A_v-u)/100$，故 $y>g$。还需排除某别边直接以 $g$ 为端点。给每个**接触时刻**独立着黑或白色，概率各半。仅保留两端黑、各自指定的 $g$ 白的边。每条边保留概率恰为 $1/8$。取至少达到期望的着色即可，保留原端点，不补跨过已删边的新边。$\square$

<a id="limit"></a>

## 4　只看私有时刻仍可有对数损失

取 $2^r$ 个等距依次排列的点。在每个有至少两点的二进块内，把左半的第 $i$ 点连到右半的第 $i$ 点，对每个 $i$ 都做。每层有 $2^{r-1}$ 条边。给每条边指定本块正中两个点间的同一个时刻。更小的块不会跨过此时刻，同一块的边互不真包含，更大块的边更长。故第 2 条完全成立，边数却是 $r2^{r-1}$。

这个例子没有满足 (1) 及弦的次序条件。它的用途是区分诱导图里的桥和一般森林。下一篇将 (1) 及 531 加回来，给出整张下游可达集的限制。

<a id="english"></a>

## English proof

Fix the left-half direction of 517 with $2\le f''\le 2M$, $K=256M^2$. A record is $k\to j\to i$ with switches at $y<x$ and $d=y-a_j$. Start with the trimmed table of 525, refine its colors to indices modulo eight in each center's **original** list of internal records and take an arbitrary subtable of one color. All runs at the same contact $t$ form one vertex. Write $A_t$ for the largest active start, $I_t=(A_t,t)$ and $l_t=t-A_t$. Order centers by increasing start within a row, reversing their upper-chain order. Join consecutive retained contacts in each column in time order. With $R$ records on $q$ centers this gives $R-q$ directed edges.

**Theorem.** At least $(R-q)/8$ edges can be retained in a graph $D'$ so that every retained edge $u\to v$ has another original contact $g$ of its center, unused as an endpoint anywhere in $D'$, with
$$
      \delta=A_v-u,\qquad 100l_u<g-u<\delta/100,\qquad 90\delta<l_v .
$$
No proper subinterval $[y,z]\subsetneq[u,v]$ given by another retained edge contains $g$. In the undirected graph induced by $[u,v]$ the edge is a bridge. The same $g$ may serve several edges. The proof uses only gaps of at least eight original steps with four steps on either side of the designated contact. It also works with other residue classes having these gaps and with multiple designated white contacts.

**Spacing.** By 517–518 every retained record satisfies
$$
 127d/128\le A_t-a_j\le d,\qquad t-a_j>100d,\qquad 0<t-a_j<1.02l_t .
$$
If another center $h$ in that row starts earlier than $j$, it occurs after $j$ along the chain. Consequently $a_h\le a_i$ and $b_h\le b_i$. The calculation in 510 gives
$$
            d<x-a_j\le (2M/K)(x-a_i)\le(x-a_i)/128 .
$$
The entry of $h$ occurs at or after $x$, giving entry distance greater than $128d$. This works across different runs of a row.

At least four original records later in the same column, the new entry distance exceeds $129(b_i-a_j)$ and hence $129(t-a_j)$. The same lower bound holds for the new contact minus $a_j$. Indeed by 518 the second subsequent entry is past $b_i$. The third subsequent contact is past the second subsequent exit chord's right endpoint, hence exceeds $a_j+129d_2$ where $d_2$ is the second subsequent entry distance. Both the fourth entry and the fourth contact are farther right, and each sequence increases thereafter. No comparison between entry and contact at an untrimmed intermediate record is needed. For each edge take the fourth contact after $u$ in the original column as $g$. At least four more steps remain before $v$. Thus
$$
        129l_u\le129(u-a_j)<g-a_j<d_v/129,\qquad
                 0.98d_v<\delta\le d_v,\qquad l_v>99d_v .
$$
These imply the asserted bounds. For incoming edges in increasing source order, $\delta$ decreases by a factor exceeding $100$ each time. At a common source the target for the earlier start is before $g$ for the later start, since the former center ends by the right endpoint of the latter's exit neighbor. In particular the outgoing targets are strictly increasing with start and the graph is simple.

**Exclusion.** An edge with $u<y<g<z<v$ uses a different center $h$ as the original pair is consecutive in its retained column. The upper-chain word of 522 would contain $j,h,j,h,j$ at these five times, impossible even after compression. For a common source and earlier target we have $z<g$ by the outgoing order. For a common target and later source, $A_v-y<(A_v-u)/100$, so $y>g$. To avoid ties at $g$, color all contact times independently black or white with equal probability. Keep an edge if both endpoints are black and its designated contact is white. Each survives with probability $1/8$. Take a coloring attaining at least the expectation and add no new edges. $\square$

**Limitation.** On $2^r$ equally spaced points, in each nonsingleton dyadic block join the $i$-th point of its left half to the $i$-th of the right half, for all $i$. Each edge has the block midpoint as a witness missed by every properly contained edge. Smaller blocks stay to one side, edges of a block are mutually incomparable, and larger blocks give longer edges. There are $r2^{r-1}$ edges. This example tests the private-point property alone. It does not satisfy the metric bounds.
