# 529　一个串的起点限制整张先前的图

2026-12-18 · [English proof](#english) · [复用图与路径长度](528_the_graph_of_repeated_centres_has_unique_directed_paths.md#path) · [进入距离](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record)

<a id="main"></a>

## 1　一组间隔不只约束它自己的弦

用 528 的图 $D$。固定顶点 $v$，从它的串内任取 $m\ge1$ 个保留记录，依各自中心的左端点 $a_1<\cdots<a_m$ 排序。令
$$
 a_{m+1}=A_v,\qquad J_0=(-\infty,a_1),\qquad
                      J_i=[a_i,a_{i+1})\quad(1\le i\le m).
$$
最后一个间隔非空，因为最后一个记录还有一个从其右边开始的在场邻弦。只看由 $t_s<A_v$ 诱导的图，把每个顶点按 $t_s$ 分到 $J_0,\ldots,J_m$。即使来自别的串、没有用过上述 $m$ 个中心，也照样分配。

**定理 1。** 每条有向路的全部顶点位于一个或相邻两个间隔。每条原弦作为保留中心的全部这些接触也在一个或相邻两个间隔内，允许颜色不同。若第 $i$ 条记录有前驱，则前驱在 $J_i$，而前驱的所有祖先（包括自身）在 $J_{i-1}\cup J_i$。

**证明。** 令 $d_i$ 为所选记录的进入距离。由 517 和 528，
$$
  127d_i/128\le A_v-a_i\le d_i,\qquad d_{i+1}\le d_i/128
                       \quad(i<m),                                \tag{1}
$$
其中首个估计对 $i=m$ 也成立。若 $t_s\in J_i$，则第 $i$ 条中心弦在 $t_s$ 处在场，因为其右端大于 $t_v$。这给
$$
              A_s\ge a_i,\qquad l_s=t_s-A_s\le t_s-a_i\le d_i .
$$
对任意到达 $s$ 的顶点 $z$，由 528 式 (3)，
$$
               t_z\ge A_s-0.02 l_s\ge a_i-0.02d_i.
$$
对 $s$ 的任何保留中心 $h$，从 $t_s-a_h>100d(h)$ 和 $A_s-a_h\le d(h)$ 得
$$
                  a_h\ge A_s-l_s/99\ge a_i-d_i/99.
$$
若 $i\ge2$，两个下界都严格大于 $a_{i-1}$，因为 $a_i-a_{i-1}\ge126d_i$。对一条路取它的最后一点，对一条弦取这里最晚的接触，便得前两项结论。$J_0,J_1$ 无需向左再作估计。

第 $i$ 条记录在 $v$ 处的前驱 $p$ 满足 $0<t_p-a_i<d_i/129$，见 525 的四步比较。由 (1)，$a_{i+1}-a_i\ge126d_i/128$，末项也满足这个界。故 $t_p\in J_i$，再用第一项结论。$\square$

<a id="turns"></a>

## 2　连接两个前驱需要多少次转向

将上述图暂时忘掉方向。对一条无向路，按实际行进与原箭头同向或反向，分成极大的同向段。单点路的段数为零。对第 $i$ 和第 $j$ 条记录的两个前驱，若不使用 $t_s\ge A_v$ 的顶点，连接它们的路至少有 $|i-j|$ 段。每段正读或反读都是有向路，用定理 1 后把间隔号的变化相加即可。

若只选入边对应的记录，把这些前驱接触按增序写成 $p_1<\cdots<p_m$，还有一个无需知道弦坐标的限制。任意 $i<m$，都不存在从接触至多为 $p_i$ 的顶点到接触落在 $[p_{i+1},p_m]$ 的顶点的有向路。

事实上，终点在 $J_l$ 中，$l\ge i+1$。证明中的较强下界给
$$
          t_z\ge a_l-0.02d_l\ge a_{i+1}-0.02d_{i+1}>p_i.
$$
这证明了最后的限制。它比不许两条路到达同一个点多控制了整个时间段。

<a id="cover"></a>

## 3　一个只看局部连通性的充分条件

设每个这样的先前诱导图的每个无向连通分支中，任意两点均能用至多 $b$ 段相连。用 $c_v$ 数有前驱的分支，即与 $v$ 的直接前驱集有交的分支数。则
$$
                       |E(D)|\le (b+1)\sum_v c_v.                 \tag{2}
$$
因为一个分支所含的前驱序号直径至多 $b$。在两个方向上若 $b$ 有界且此分支数之和为 $O_M(n)$，就能由 528 和 517 得线性内区。式 (2) 未给一般输入的分支数上界。先前图随 $v$ 改变，不能把各分支只计一次。

<a id="english"></a>

## English proof

### 1. Restrictions on unrelated paths

In the graph $D$ of 528 fix a vertex $v$ and choose any $m\ge1$ of its retained records, ordered by their centres' starts $a_1<\cdots<a_m$. Put $a_{m+1}=A_v$, $J_0=(-\infty,a_1)$ and $J_i=[a_i,a_{i+1})$ for $1\le i\le m$. The final record has a later-starting active neighbour so $a_m<A_v$. Take the induced graph on all vertices $s$ of contact $t_s<A_v$, and place each in the interval containing its contact.

**Theorem 1.** Every directed path lies in one or two consecutive intervals. The same holds for all contacts here of any original chord as a retained centre, even across colours. If the $i$th record has a predecessor, that predecessor lies in $J_i$ and its ancestors, including itself, in $J_{i-1}\cup J_i$.

**Proof.** For entry distances $d_i$, 517 and 528 give
$$
 127d_i/128\le A_v-a_i\le d_i,\qquad d_{i+1}\le d_i/128\quad(i<m),
$$
with the first estimate also valid for $i=m$. At any $t_s\in J_i$ for $i\ge1$, chord $i$ remains active since its end exceeds $t_v$. Hence $A_s\ge a_i$ and $l_s\le t_s-a_i\le d_i$. For any ancestor $z$ of $s$, 528 (3) gives
$$
                        t_z\ge A_s-0.02l_s\ge a_i-0.02d_i.
$$
For any retained centre $h$ of $s$, the estimates $t_s-a_h>100d(h)$ and $A_s-a_h\le d(h)$ give
$$
                        a_h\ge A_s-l_s/99\ge a_i-d_i/99.
$$
Both bounds strictly exceed $a_{i-1}$ when $i\ge2$, since $a_i-a_{i-1}\ge126d_i$. Apply these estimates at the end of a path or at the latest contact of a chord. The two leftmost intervals require no further bound on the left.

The predecessor $p$ of record $i$ at $v$ has $0<t_p-a_i<d_i/129$ by the four-step estimate of 525. Since $a_{i+1}-a_i\ge126d_i/128$ even for the final gap, this puts $t_p$ in $J_i$. Apply the first assertion. $\square$

### 2. Direction changes

Temporarily forget edge directions. Break any path into maximal stretches traversing edges consistently with or consistently against their directions. A singleton has zero stretches. A path joining predecessors of records $i,j$ within this induced graph needs at least $|i-j|$ stretches. Each stretch in one of its two orders is a directed path, so sum the changes of interval index using Theorem 1.

Choosing just records with incoming edges, let their predecessor contacts in increasing order be $p_1<\cdots<p_m$. No directed path can go from contact at most $p_i$ to contact in $[p_{i+1},p_m]$. Indeed, the end lies in $J_l$ for $l\ge i+1$ and the stronger bound in the proof gives
$$
             t_z\ge a_l-0.02d_l\ge a_{i+1}-0.02d_{i+1}>p_i .
$$
This excludes an entire interval of possible destinations.

### 3. A sufficient connectivity condition

Suppose in every one of these induced graphs, any two vertices of the same undirected component can be joined in at most $b$ stretches. Let $c_v$ count the components meeting the set of direct predecessors of $v$. Then
$$
                       |E(D)|\le(b+1)\sum_v c_v .
$$
The predecessor indices within a component have diameter at most $b$. Bounded $b$ and a linear sum in both orientations would give a linear inner zone by 528 and 517. The induced graph depends on $v$, so this does not give the general bound on component counts.
