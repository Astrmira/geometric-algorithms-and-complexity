# 1184　放松内体的同一个次序，控制外层的顶点总数和每条直线

2026-12-24 UTC · [同时控制全部直线](1167_a_single_order_of_removing_inequalities_changes_every_line_interval_only_logarithmically_often.md#main) · [只按一半余维计数](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#clip) · [English proof](#english)

<a id="main"></a>

## 1　固定外体，逐个删去额外约束

取 1183 的 $P,v,h,a$。给定 $T$ 道额外不等式 $f_i\le0$，设它们在 $P^\circ$ 有公共严格点。假设新平面相对 $P$ 及彼此一般，使下列所有满维交的每个顶点恰有 $d$ 道紧约束，且每道新平面避开原顶点。写
$$
 R(S)=P\cap\bigcap_{i\in S}\{f_i\le0\},\quad
 B=v+\sum_{i=1}^a{T\choose i} c_{a-i}(P),\quad \ell=\log(2+T).
$$
从 $S=[T]$ 开始，每次从 $S$ 删除一位 $i$。保留新增侧
$$
                  D_i=R(S\setminus\{i\})\cap\{f_i\ge0\}
$$
的满维部分的闭包，空的或没有内部的跳过。各 $D_i$ 开部不交，与 $R([T])$ 一起盖住 $P$。

**定理 1。** 可用同一删除次序使
$$
    \boxed{\sum_i v(D_i)\le C_d B\ell,\qquad
       \sup_{L\ \text{直线}}\#\{i:L\cap D_i^\circ\ne\varnothing\}
                                    \le C_d\ell.}               \tag{1}
$$
另外每块都满足 1183 式 (2)，其中 $m_f$ 可按它自己的 $f_i$ 取值。各块面数至多 $h+T$。这里直线界的对数内部没有 $h$。

<a id="proof"></a>

## 2　哪一次出现的顶点可以重复计算

随机均匀删除。按 1183 式 (2) 用 $f=1$，有 $v(R(S))\le C_d B$，同时适用于全部子表。令 $b_i(S)$ 为 $R(S)$ 在 $f_i=0$ 上的顶点数。给定当前剩余表，
$$
         \mathbb E[b_i(S)\mid S]
            \le \frac{d\,v(R(S))}{|S|}\le \frac{C_d B}{|S|}.
$$
新块在分界上的顶点都是这里数的顶点。另一方面，$D_i$ 在 $f_i>0$ 上的顶点恰为放松后新出现的顶点。理由是两边在严格正侧的邻域完全相同，严格负侧上的原顶点也全部保留。一般位置排除了放松后的顶点恰在分界上。于是
$$
       v(D_i)=v(R(S\setminus\{i\}))-v(R(S))+2b_i(S).              \tag{2}
$$
冗余约束时两边均为零。求和望远镜消去中间项，得到
$$
                     \sum_i v(D_i)\le v+2\sum_i b_i(S).
$$
所以总数的期望至多 $C_d B\ell$。以至少 $3/4$ 的概率不超过四倍此界。

<a id="line"></a>

## 3　直线计数不需要看外体的面数

在严格包住 $P$ 的固定大单形中只使用这 $T$ 道约束，按 1167 取另一岸为空。以至少 $3/4$ 的概率，每条直线上的交段至多变化 $C_d\ell$ 次。遇到 $D_i^\circ$ 时必有一点严格违反被删的约束而满足其余约束，所以在这个大单形中的交段确有一次变化。与上节的事件有正概率同时成立。取其中一次序。$\square$

<a id="limit"></a>

## 4　用在指定内体上

给任意有内部的 $K\subseteq P$，有 $T$ 张面。可先将其支撑平面稍向外移，再作更小的旋转和平移，保持 $K$ 严格位于全部新半空间内并满足相对一般位置。所得 $R([T])$ 趋于 $K$。

若每一轮已对所有 $D_i$ 的内部作单形划分，总数有一致上界，可以取单形顶点的收敛子列。正体积极限单形仍在 $P$ 中，开部不遇 $K$。任意 $x\in P\setminus K$ 最终在外层中，闭极限覆盖它。去掉低维极限后仍由稠密性覆盖这一部分。把 $K$ 自己单独划分并补回即可。这样从未按 $R([T])$ 的顶点数为中心部分付款。对于固定直线或任一固定截面的开命中，极限的每次命中在子列上最终保持。

<a id="english"></a>

## English proof

Restrict a simple outer polytope $P$ by $T$ extra halfspaces in relative general position. Remove them in random order. The full-dimensional gains are convex. Note 1183 bounds the vertex count of every intermediate polytope by $O_d(B)$. A random remaining constraint contains in expectation at most $O_d(B/|S|)$ current vertices. The new piece consists, in vertex accounting, of the interface vertices and the new vertices after relaxation. Identity (2) telescopes, giving expected total $O_d(B\ell)$.

In a distant simplex ignore the outer polytope and apply Note 1167 only to the $T$ extra constraints. A line meeting the interior of a gain changes its interval in this larger domain. With positive probability both estimates in (1) hold. For a prescribed inner polytope perturb its halfspaces strictly outwards. Fill the gains, take limits, then fill the original core independently. No triangulation of the perturbed core is required.
