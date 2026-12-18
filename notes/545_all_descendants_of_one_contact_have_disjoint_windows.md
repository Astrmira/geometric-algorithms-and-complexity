# 545　一个接触的全部后代有两两分离的窗口

2026-12-18 · [English proof](#english) · [私有时刻](544_private_contact_times_for_intervals_of_repeated_chords.md#main) · [唯一有向路](528_the_graph_of_repeated_centres_has_unique_directed_paths.md#path) · [空矩形](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)

<a id="main"></a>

## 1　从直接后继推进到任意多次换列

取 544 的图 $D'$，记 $P_u$ 为能到达 $u$ 的所有顶点，$Q_x$ 为从 $x$ 可到达的所有顶点，都含自身。沿路可在每个中间行任意换列。顶点就是接触横坐标。

**定理 1。** 对任意边 $u\to v$，用该边的私有时刻 $g$。则
$$
                  \left(\bigcup_{x\in P_u} Q_x\right)
                             \cap [g,v)=\varnothing .               \tag{1}
$$
固定 $x$，若 $y< v$ 是 $Q_x$ 中的两个时刻，便有
$$
  0\le y-x< (A_v-x)/40,\qquad A_v-x<l_v/80 .                        \tag{2}
$$
从而 $I_z=(A_z,z)$ 在整个 $Q_x$ 中两两分离。将 $Q_x\setminus\{x\}$ 排成 $v_1<\cdots<v_a$，则
$$
                     v_{i+1}-x>3200(v_i-x).                        \tag{3}
$$
先前 528 的分离只涉及从同一个点出发的单步出边。这里两个后代所走的路既可以分叉，也可以一条是另一条的前缀。

<a id="proof"></a>

## 2　一条从较早时刻绕行的边

同一接触各串合并不影响 528 的路径估计。事实上 544 给任意边 $r\to s$
$$
             100l_r<A_s-r< l_s/90 .
$$
沿有向路归纳，对 $z\in P_s$ 都有
$$
                           0\le s-z<1.02 l_s.                       \tag{4}
$$
非空路的最后一段从 $r$ 到 $s$，因而
$$
        s-z\le l_s+(A_s-r)+1.02 l_r
                < l_s+(1+1.02/100)l_s/90 .
$$
不同入边的祖先仍由与 $A_s$ 间的距离区分。距离属于 $[A_s-r,1.011(A_s-r))$，不同区间由 544 的百倍分离而不交，故任意两点之间的有向路至多一条。

反设存在 $x\in P_u$ 到 $[g,v)$ 的路。在这条路上取第一次越过 $g$ 的边 $r\to s$。端点不能是 $g$，故
$$
                      x\le r<g<s<v .
$$
若 $r\ge u$，边区间真包含在 $[u,v]$ 里，违反 544。仅余 $x\le r<u$。此时 $u-x<1.02 l_u$。若 $r=x$，由 $x<u$ 和沿路的长度增长有 $l_r<l_u$。若 $r>x$，由最后一条入边知 $l_r<r-x<1.02l_u$。所以 $r$ 处这条边的中心 $h$ 满足
$$
        u-2.1l_u<a_h<r<g ,
$$
用到 544 式 (2)。

设边 $u\to v$ 的中心为 $j$。$h\ne j$，因为 $u$ 是同一列夹在 $r,s$ 中间的保留接触。且 $g$ 处 $j$ 的进入距离 $d_g>129l_u$。于是
$$
                         a_j-10d_g<a_h<g .
$$
现在应用 [531 定理 1](531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)，取 $j$ 在 $g$ 和 $v$ 的两次**原始**记录。另一弦 $h$ 在 $s\in(g,v)$ 的见证不可能存在。得到 (1)。

对 $v\in Q_x\setminus\{x\}$，取路的最后一边 $u\to v$。所有更早的 $y\in Q_x$ 都小于 $g$。由 544 与 (4)，置 $\delta=A_v-u$，得
$$
   y-x<g-u+u-x<\delta/100+1.02l_u<0.021\delta,\qquad
   \delta\le A_v-x<1.011\delta<l_v/80 .
$$
给出 (2)，且 $v-x=l_v+A_v-x>80(A_v-x)$。于是 $y<A_v$，并有 (3)。$\square$

<a id="weights"></a>

## 3　每个位置能承担多少上游重量

若 $\mathcal F$ 为有共同内点的一批窗口，则
$$
                         \sum_{v\in\mathcal F}|P_v|\le |V(D')| .    \tag{5}
$$
事实上 $P_v$ 两两不交。更一般地，任取非负权 $w_x$ 及有限非负测度 $\mu$，由逐个 $x$ 数 $Q_x$ 得
$$
        \sum_v\mu(I_v)\sum_{x\in P_v} w_x
                    \le \mu(\mathbb R)\sum_x w_x .                 \tag{6}
$$
对一对固定源 $x<y$，若有若干目标 $v$ 分别通过不同的末边接收 $x,y$，这样的目标至多**一个**。确实不同末边给出的祖先距离比至少为 $90$，故
$$
               0<A_v-y<(y-x)/80,\qquad l_v>80(y-x).
$$
所有这些 $I_v$ 两两相交，而它们同时属于 $Q_x$。故 528 式 (5) 中原来须限制窗口互不相交的一项可以在这里对**全部顶点**求和，
$$
         \sum_v\sum_{\{a,b\}\subset N^-(v)}
                       |P_a|\,|P_b|\le \binom{|V(D')|}{2}.         \tag{7}
$$
每对源在一个目标处也只计一次，因为入边的祖先集不交。

下游窗口分离并不控制它们之间的空隙跨度。(5)–(7) 尚未给出任意输入上的线性边数。若能对这类图证明 $|E(D')|=O_M(n)$，544 的固定比例、每列末项及两个方向的固定种颜色会给出 $\Psi(n)=O(1)$。

<a id="english"></a>

## English proof

Use the retained graph $D'$ of 544. Write $P_u$ for all ancestors of $u$ and $Q_x$ for all descendants of $x$, including the vertex itself. Paths can switch columns arbitrarily at intermediate contacts. Vertices are contact times.

**Theorem.** For any edge $u\to v$ with designated contact $g$,
$$
                \left(\bigcup_{x\in P_u}Q_x\right)\cap[g,v)
                         =\varnothing .                            \tag{1}
$$
For any $y<v$ in $Q_x$ we have
$$
         0\le y-x<(A_v-x)/40,\qquad A_v-x<l_v/80 .                  \tag{2}
$$
In particular all windows $I_z=(A_z,z)$ in $Q_x$ are disjoint. In increasing order the distances from $x$ to its proper descendants grow by factors greater than $3200$. This includes different branches and paths of arbitrary length.

**Proof.** Even after combining all runs at each contact we have $100l_r<A_s-r<l_s/90$ for an edge $r\to s$. Inducting along a path gives $0\le s-z<1.02l_s$ for $z\in P_s$, since the last step gives
$$
         s-z\le l_s+(A_s-r)+1.02l_r
                      <l_s+(1+1.02/100)l_s/90 .
$$
The ancestor distances $A_s-z$ through that last edge lie in $[A_s-r,1.011(A_s-r))$. These ranges are disjoint by the factor of $100$ in 544, giving uniqueness of directed paths by stepping backwards.

Suppose $x\in P_u$ reaches some point in $[g,v)$. On such a path take its first edge $r\to s$ across $g$. No endpoint is $g$, so $x\le r<g<s<v$. If $r\ge u$, this contradicts the private contact property. Otherwise $x\le r<u$ with $u-x<1.02l_u$. For $r=x$ the length increase along the path to $u$ gives $l_r<l_u$. For $r>x$ its incoming edge gives $l_r<r-x<1.02l_u$. Thus the center $h$ of $r\to s$ satisfies
$$
                         u-2.1l_u<a_h<r<g
$$
by (2) of 544. Write $j$ for the center of $u\to v$. These centers are distinct because $u$ would be an intervening retained contact in the column of $r\to s$. At $g$ we have $d_g>129l_u$, whence $a_j-10d_g<a_h<g$. Theorem 1 of 531 applied to the original records of $j$ at $g$ and $v$ excludes the witness of $h$ at $s$. This proves (1).

For $v\in Q_x$ different from $x$, use the last edge $u\to v$. Every earlier $y\in Q_x$ is before $g$. With $\delta=A_v-u$ we obtain
$$
 y-x<g-u+u-x<\delta/100+1.02l_u<0.021\delta,\qquad
                 \delta\le A_v-x<1.011\delta<l_v/80 .
$$
This proves (2), window disjointness and the growth claim. $\square$

**Packing.** A family of windows sharing a point has pairwise disjoint ancestor sets. More generally, for nonnegative weights and any finite positive measure,
$$
        \sum_v\mu(I_v)\sum_{x\in P_v}w_x\le\mu(\mathbb R)\sum_x w_x
$$
by disjointness in each $Q_x$. Two sources $x<y$ can arrive by different last edges at at most one common target $v$. Their ancestor distances differ by a factor greater than $90$, so $0<A_v-y<(y-x)/80$ and $l_v>80(y-x)$. All possible windows overlap but belong to $Q_x$. Since different last edges have disjoint ancestor sets, the second estimate of (5) in 528 extends here to all vertices.
$$
          \sum_v\sum_{\{a,b\}\subset N^-(v)}|P_a|\,|P_b|
                           \le \binom{|V(D')|}{2}.
$$
These estimates do not bound the spread of the intervening gaps. A linear edge bound for these graphs in terms of the number of chords would give a linear inner zone by 544 and the preceding fixed-color reductions.
