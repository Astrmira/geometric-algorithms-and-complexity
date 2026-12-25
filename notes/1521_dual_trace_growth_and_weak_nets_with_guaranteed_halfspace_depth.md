# 1521　只看超平面在输入上分出的符号数，得到带深度保证的凸集弱网

2026-12-25 UTC · 手册第 2 问 · [一般高维结果](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) · [取整超平面样本](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) · [English proof](#english)

<a id="main"></a>
## 1　主幂由输入上的符号数控制

给有限点表 $P$ 和 $t$ 个闭半空间，每个标号有 $t$ 个进出位。最大不同位串数记为 $\pi_P^*(t)$。可以只用某个给定半空间族 $\mathcal H$ 计数，此时下面的深度也只在这个族内要求。所有对数取自然底。

**定理 1。** 固定 $d\ge1,\ 1\le e\le d,\ A\ge1$。若 $P\subset\mathbb R^d$ 有 $n$ 个标号，且
$$
                   \pi_P^*(t)\le A t^e\qquad(t\ge1),                \tag{1}
$$
则每个 $R\ge2$ 和固定 $\eta>0$ 都有一个点集 $Z$，满足
$$
     |Z|\le R^e\exp\big(C(1+\log\log(3R))^2\big).                    \tag{2}
$$
每份逐标号在 $[0,1]$ 中、总量至少 $n/R$ 的权重都有一个 $z\in Z$，使每个包含 $z$ 的 $H\in\mathcal H$ 至少收到 $c n/R^{e+\eta}$ 的权重。常数只依赖固定参数。

取所有闭半空间，便得对全部凸集的弱网。允许 $P$ 的坐标任意，允许重复。不要求知道产生这种符号数的方程。若 $\mathcal H$ 受限，则结论可用来刺穿由它的补集所定义的交，前提是外点能被族内某个与目标不交的闭半空间分离。对一般输入直接取 $e=d$，不能从这一步推出所有点表的幂次改进。

## 2　配对的用法

把当前代表两两配对，每对保留一个。每次配对前，对已被横切较多的半空间提高权重，再找加权分歧小的一对。在 $t$ 个代表的一层，每个半空间只割开 $O(t^{1-1/e}\log^2(2t))$ 条边。

在很粗的一层，预选对任意权重都能提供中心点的一批候选。若中心点的真实深度不足，沿树向标号追踪权重，必有一层的某个被割开的子树含足够多真权重。对所有可能的这些子树递归。此处用到多层边的总贡献，没有假设任意数量的等大块都存在单层的低穿越分割。

<a id="english"></a>
# From dual trace growth to weak nets with a depth guarantee

**Abstract.** Suppose any $t$ halfspaces from a given family induce at most $A t^e$ different membership vectors on a finite list in $\mathbb R^d$. A set of $R^{e+o(1)}$ points then gives depth at least $c n/R^{e+\eta}$ for every subweight of mass at least $n/R$, for any fixed $\eta>0$. With all halfspaces this gives a weak net for convex sets. We use successive low-crossing matchings. Loss of mass between a coarse representative and the original labels is charged at the level where the path changes side.

## 1. Statement and two elementary tools

Let $P$ have $n$ labels with positions in $\mathbb R^d$, repetitions allowed. Fix a family $\mathcal H$ of closed halfspaces. Let $\pi_P^*(t)$ be the maximum number of different binary membership vectors on $P$ under $t$ members of $\mathcal H$. One may use at most $t$ tests. The number of traces of the individual members on any $m$ labels is $O_d((2m)^{d+1})$, by the halfspace VC bound. Independently, $t$ halfspaces give $O_d((2t)^d)$ vectors on the entire space, by the hyperplane arrangement bound, including lower-dimensional faces. On finite lists one can also move the boundaries to make all signs strict.

**Theorem 1.** Fix $1\le e\le d$, $A\ge1$ and $b>e$. Suppose $\pi_P^*(t)\le A t^e$ for $t\ge1$. For every $R\ge2$ there is a set $Z$ of size at most
$$
                  R^e\exp\big(C(1+\log\log(3R))^2\big)              \tag{1}
$$
such that for every $w:P\to[0,1]$ with $\sum w\ge n/R$ some $z\in Z$ satisfies
$$
                  z\in H\in\mathcal H
                      \quad\Longrightarrow\quad
                  \sum_{p\in H}w(p)\ge c n/R^b.                    \tag{2}
$$
Constants depend only on $d,e,A,b$. With all halfspaces such a point belongs to the hull of the positive support, by strict separation. In particular the theorem applies to indicators of the labels in a heavy convex set.

**Center candidates.** For $s\ge1$ given positions, one can list at most $C_d s^{a_d}$ points, for a fixed $a_d\ge1$, so that for any nonzero assignment of nonnegative masses one of the points has halfspace depth at least $1/(d+1)$ of the total mass. Indeed intersect the hulls of all subsets of mass strictly greater than $d/(d+1)$ of the total. Any $d+1$ of these subsets have a common positive-mass position, so Helly's theorem gives a nonempty intersection. Every point in it has the required depth. The intersection is a compact polytope. All subset hulls use a polynomial-size common list of possible constraints. Their affine hulls are spanned by at most $d+1$ positions, and their relative facets by at most $d$ positions in the chosen affine hull. For each such choice take fixed defining equations for the affine hull and a fixed extension of the facet equation, with both orientations available. Include the zero-dimensional hulls as well. Enumerate intersections of $d$ independent constraint boundaries. This includes a vertex of every nonempty intersection of subset hulls under consideration, also in lower dimension.

**Matchings.** On every even sublist of $t$ labels there is a perfect matching in which each member of $\mathcal H$ separates at most
$$
                      C_1 t^{1-1/e}\log^2(2t)                       \tag{3}
$$
pairs. To prove it, give weight one to each distinct trace on this sublist. While $q$ labels remain, normalize the current weights to a probability distribution for the purpose of choosing the next pair. Two labels have probability of separation at most $C_2 q^{-1/e}\log(2q)$. For large $q$ take $\ell=\lfloor(q/(2A))^{1/e}\rfloor$. If every separation probability exceeded $3\log(2q)/\ell$, then $\ell$ independent tests would distinguish all $q$ labels with positive probability, by a union bound, contradicting $A\ell^e<q$. Small $q$ is absorbed in the constant. Remove the chosen pair and double the weight of every trace separating it. The total weight increases by a factor at most $1+C_2 q^{-1/e}\log(2q)$. Its final logarithm is at most
$$
               O_d(\log(2t))+C_2\sum_{q=2}^t q^{-1/e}\log(2q)
                        =O_{d,A,e}(t^{1-1/e}\log^2(2t)).
$$
This bounds the number of doublings of every trace, proving (3).

## 2. A hierarchy and a loss of depth

It suffices to treat lists of power-of-two size $N$, with a real ratio $r\ge1$. Pad an arbitrary list with copies of one position, assigning the extra copies weight zero, and start at $r=2R$. This changes the constants only. Pair the labels using (3) and keep one endpoint of each pair. Repeat to a single representative. The level with $t$ representatives has $t$ disjoint subtrees of size $N/t$. Each edge upwards carries the total weight of its child subtree. For each $H\in\mathcal H$, the number of edges from level $t$ changing membership in $H$ satisfies (3), since in each pair only the edge from the discarded representative can change.

Take any level $s$. Give each representative the total mass of its subtree and choose among the center candidates a point $z$ with depth at least $N/((d+1)r)$ on the representatives. If some $H\in\mathcal H$ containing $z$ has original mass less than $N/(2(d+1)r)$, the upward edges changing membership between the leaves and level $s$ carry total mass at least $N/(2(d+1)r)$. This follows by telescoping indicator differences on each leaf path and then taking absolute values.

Choose $K\ge1$ so large that
$$
              (C_1/K)\sum_{t=2,4,8,\ldots}(\log(2t))^{-2}
                                         <1/(2(d+1)).
$$
There must then be a power of two $t>s$ and a subtree at that level of mass at least
$$
              \frac{N}{Kr\,t^{1-1/e}\log^4(2t)}
                  =\frac{N/t}{r_t},\qquad
              r_t=Kr\,t^{-1/e}\log^4(2t).                           \tag{4}
$$
Otherwise use (3) at every level to contradict the required total. A subtree with $r_t<1$ cannot reach this threshold.

## 3. The recursion

Choose a fixed $0<\gamma<1$ with $\gamma a_d<e$. For large $r$ let $s$ be the first power of two at least $r^\gamma$, capped by $N$. List the center candidates at $s$. For every level $t>s$ with $r_t\ge1$, apply the recursion to each of its $t$ subtrees at ratio $r_t$, rebuilding the matchings there if desired. For all sufficiently large $r$ and $t>s$ we have
$$
                 r_t\le r t^{-1/b}\le r^{1-\gamma/b},              \tag{5}
$$
since $b>e$. In particular all retained levels have $t\le r^b$. For bounded $r$ use a sufficiently large fixed power of two $s$ capped by $N$, so $r_t<1$ at all $t>s$, and list just the center candidates.

Taking $c_0\le1/(2(d+1))$, induction gives depth at least $c_0 N/r^b$. Indeed the center at $s$ suffices unless (4) is necessary, in which case the child depth is at least
$$
                         c_0(N/t)/r_t^b\ \ge\ c_0 N/r^b .
$$
This is a depth guarantee for the original weights because the child is a sublist.

The local cost is $O(r^e)$. The child ratios satisfy
$$
              \sum_{t>s,\ r_t\ge1} t r_t^e
                      \le C_3 r^e (\log(2r))^{4e+1}                 \tag{6}
$$
by (4) and $t\le r^b$, summing only over powers of two. Along each branch (5) gives $O(1+\log\log(3r))$ levels of recursion. Multiplying the bound on the growth of the sum of $e$-th powers per level from (6), and summing the local costs, proves (1). $\square$

The hypothesis concerns only the given list and is inherited on restriction. There is no requirement of a bounded number of connected components in the space of positions or a single partition satisfying a crossing bound on its final blocks.
