# 326　等分线段使每组的单面简单，与任意大子族的包络下界

2026-12-17 · [English proof](#english) · [同直线起点的实现](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction) · [支配段与单面](183_dominating_segments_and_single_face_complexity.md#proof) · [多尺度后果](327_long_runs_of_expensive_slices_in_a_quadratic_cutting.md#main)

<a id="main"></a>

## 1　组选好后仍允许对每组任选一张面

给平面上 $n$ 条一般位置闭线段。对非空子族 $S$，令 $c(S)$ 为其中一张最复杂面的边界复杂度，按游走计重。令 $x(S)$ 为下包络的真换线数，定义见 321。每次真换线都在外面边界上。设 $1\le g\le n$，
$$
 \begin{split}
 A_1(j)&=2j,\quad A_i(1)=2,\quad A_i(j+1)=A_{i-1}(A_i(j))\quad(i\ge2),\\
 h(n,g)&=\min\{i\ge1:A_i(g+2)\ge n\}.
 \end{split}                                                       \tag{1}
$$
这是本文采用的双参数反 Ackermann 量。$h(n,1)=\alpha(n)$。

**定理 1。** 有绝对常数 $C,c_0>0$。

1. 每份输入都可等分成 $g$ 组，组大小相差至多一，且每一组 $S$ 都有
$$
                           c(S)\le C h(n,g)|S|.                    \tag{2}
$$
2. 对每对 $n,g$，有一份输入，使**同时对全部** $|S|\ge n/g$ 的子族都有
$$
                        1+x(S)/|S|\ge c_0 h(n,g).                  \tag{3}
$$
左端点可以全在同一条水平线上，斜率可以全在预定的任意正开区间内。
3. 因而无论是要求等分、只要求分成至多 $g$ 组、还是只挑一份至少 $n/g$ 的子族，最小可能的最坏线性系数都为 $\Theta(h(n,g))$。线性系数在第一、二种情况下取各组 $1+c(S)/|S|$ 的最大值，在第三种情况下只取所挑子族。这三条将 $c$ 换成 $x$ 也都成立。

第三条的上界只须取等分中最大的一组，下界只须每份分组总有一大组。这里的两种选择次序很重要。下界允许先看全部几何，再任意挑一大组。上界的分组还要同时适用于组内的每张面。

<a id="lower"></a>

## 2　删去任意字母仍能保留严格胜者

使用 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count) 的表 $T(d,m)$，有 $s=s_d(m)$ 个端口、$N\le d^2s$ 个冻结行、$n_0=ms$ 个字母，$s_d(m)\le A_d(2m)$。每个字母在以后恰有 $d-1$ 次查询为严格胜者。在每个冻结行内字母各不相同。保留任意子族 $S$ 后，只删除不属于 $S$ 的查询。剩下的查询时刻仍在原段的内部，严格比较仍成立。于是每行内的相邻胜者改变至少为所留查询数减一。新相邻查询之间仍至多由一个端点代付一次改变，不同行的相邻间隔互不重叠。整份子族有
$$
                          x(S)\ge(d-3)|S|-N .                       \tag{4}
$$
这也适用于空子族，约定 $x(\varnothing)=0$。所有子族共用最初的一次一般扰动。

写 $h=h(n,g)$。$h$ 有界时用 (3) 的常数项。其余取 $d=h-3\ge12$ 及 $m=4d^2g$。一份表能放在 $n$ 以内，因为
$$
 n_0\le m A_d(2m)\le A_d(3m)\le A_{d+2}(g+2)<n .
$$
确实，$A_{d+2}(g+2)\ge A_{d+1}(g+3)=A_d(A_{d+1}(g+2))$，且 $A_{d+1}(g+2)\ge 2^{g-1}A_d(4)\ge g2^d\ge3m$。最后的严格不等式由 $h$ 的极小性给出。

作 $\lceil n/n_0\rceil$ 份横坐标范围互不相交的副本，再任意删到 $n$ 条。全部副本的原冻结行数至多 $2nd^2/m=n/(2g)$。因此在这一份输入中，对**每个子族**都有更具体的下界
$$
                  \boxed{x(S)\ge (h-6)|S|-\frac{n}{2g}.}            \tag{5}
$$
这里只在 $h\ge15$ 时使用 (5)。这证明了 (3)。

<a id="blocks"></a>

## 3　支配集估计中的常数可以跟踪到第几层

对至多 $u$ 个符号、$m$ 个连续块、块内无重、没有 $ababa$ 型五次交替的序列，以 $\lambda(u,m)$ 记最大长度。块间允许紧邻重复。用三阶 Davenport–Schinzel 序列的分组递推，参见 [Nivasch](https://arxiv.org/abs/0807.0484)、[Pettie](https://web.eecs.umich.edu/~pettie/papers/Davenport-Schinzel.pdf) 和 [183 §2](183_dominating_segments_and_single_face_complexity.md#blocks)。给出下文够用的常数。若 $m\le A_i(j)$，则
$$
                         \lambda(u,m)\le 4iu+4^i j m.              \tag{6}
$$

$i=1$ 时按块数平分为二递归。跨两组的符号在每侧没有四次交替，每个非局部符号只在分开的那层收费。得 $4u+2m\lceil\log_2 m\rceil$，足以覆盖 $m\le2j$。$j=1$ 直接。其余设 $b=A_i(j-1)$，若 $m\le b$ 用前一步。否则分成 $a=\lceil m/b\rceil$ 组连续块，各有 $m_l\le b$ 块。只在本组出现的符号数为 $u_l$，跨组符号数为 $w$。按各跨组符号的首组、末组、中间组分别计数，183 的递推给出
$$
         \lambda(u,m)\le\sum_l\lambda(u_l,m_l)+2w+3m+\lambda(w,a).
$$
这里 $\sum_l u_l+w\le u$，$a\le A_{i-1}(b)$，$ba\le2m$。用 $(i,j-1)$ 和 $(i-1,b)$ 两项归纳，因 $3m+4^{i-1}ba\le4^i m$，得到 (6)。

**推论 2。** 给 $N$ 条线段及其相交图的一个大小 $k$ 的支配集。若 $N\le A_i(j)$，则
$$
                    c(S)\le C_1\big(iN+4^i j k\big).               \tag{7}
$$
这里 $C_1$ 不随 $i,j$ 变化。具体地，按 183 §5 在每个连通分支内用至多三倍支配段数的整段连成骨架。余段截到首末两次碰骨架之间，连同骨架的这个核心只有骨架端点充当自由端点。183 §2 的转角和单面有向序列证明给出 $O(k')$ 块、$O(N')$ 个符号，另付 $O(N')$ 个直行次数。这里 $k',N'$ 只数当前分支。若块数超过 $N$，分为绝对常数份连续子列分别用 (6)，因块数至多 $O(k')\le O(N)$。骨架自身同理。由 183 §3 加回两向的单端尾段，再按 183 §4 作常数组单面叠加，最后对分支直接求和。各步除 (6) 外只用绝对常数。以上说明了为何不能直接把 183 的固定层常数当成与层数无关。

<a id="balanced"></a>

## 4　把支配星分给等大的组

令 $M=\lfloor n/g\rfloor$。下面用到[线段单面的 $O(N\alpha(N))$ 界及常数组叠加](https://arxiv.org/abs/2512.11445)。若 $g<2^{8(h+1)}$，则 $\alpha(n)=O(h)$。事实上取 $l=8(h+1)+2$，有
$$
     n\le A_h(g+2)\le A_l(A_l(4))=A_{l+2}(3)
$$
因 $A_l(4)\ge2^l$。此时任一等分即可。另当 $M<4$ 时结论显然。

余下取 $b=\min(\lfloor g/8\rfloor,\lfloor\sqrt M\rfloor)$。只要余图有度至少 $b-1$ 的顶点，取它和恰好 $b-1$ 个邻居，作为一组星形子图取出。星叶之间可以相交。余图最大度小于 $b$。

**均分余图。** 将余图等分成 $g$ 个独立集，允许空集。若顶点数 $z<g$，直接做。否则先在所有等分中使组内边数之和最小。若一条组内边有端点 $p$，记其组为 $I$。避开 $I$ 以及含 $p$ 邻点的所有组，最多排除 $(1+b)\lceil z/g\rceil$ 个点。再避开与 $I$ 内某点相邻的点，至多另排除 $b\lceil z/g\rceil$ 个点。因 $(1+2b)\lceil z/g\rceil<z$，仍有一点可与 $p$ 对换。对换后没有产生新的组内边且消去了一条，矛盾。

**补齐。** 各组目标容量取 $M$ 或 $M+1$，总数为 $n$。将较大的独立集配给较大的容量即可容下。把先前取出的星逐个排成一列，按每组剩余容量依次截取。每组有三个部分。

- 独立集的单面复杂度线性。
- 两端至多两颗星被截开。它们的余片合计至多 $2b$ 个点，整个排列也只有 $O(b^2)=O(M)$ 条边。
- 完整星的并有 $N'\le M+1$ 个点，支配集大小至多 $N'/b$。若 $b=\lfloor\sqrt M\rfloor$，在 (7) 取 $i=2$ 和 $j=\lceil\log_2(M+1)\rceil$，得到 $O(M)$。若 $b=\lfloor g/8\rfloor$，取 $i=h+1$ 和 $j=\lceil\log_2(g+2)\rceil+1$。此时 $A_i(j)\ge A_h(g+2)\ge n$，而 $4^i j=O(g)$，最后一步用 $g\ge2^{8(h+1)}$。于是这一项为 $O(h M)$。

按常数组单面叠加定理合并三部分，得到 (2)。这证明定理 1。$\square$

[有限核验](../experiments/verify_balanced_envelope_groups.py)对两份几何表枚举 65,792 个子族，按交点的遮挡名单独立求出 12 组抽样期望。另对 72 张图用较小阈值执行星形分组和均分，发生 340 次对换，检查 163,840 项块递推和 384 项逐层和。有限测试不决定反 Ackermann 阶。

<a id="english"></a>

## English proof

**Theorem.** For $n$ planar segments in general position and $1\le g\le n$ use the two-parameter inverse in (1). For any nonempty subfamily $S$ let $c(S)$ denote the complexity of a most complex face, counting boundary walks, and $x(S)$ the number of proper switches of its lower envelope. There is a partition into $g$ groups of sizes differing by at most one such that every group satisfies (2). Conversely, for each $n,g$ one example satisfies (3) simultaneously for every subfamily of size at least $n/g$, even with left endpoints on one horizontal line and slopes in a prescribed open positive interval.

Consequently the worst possible optimum coefficient $1+c(S)/|S|$ has order $h(n,g)$ in each of three problems. One can minimize the maximum coefficient of the parts of a balanced partition, minimize that maximum over all partitions into at most $g$ parts, or minimize the coefficient of a single subfamily of size at least $n/g$. The same holds for $x(S)$ since each proper switch is on the outer face. Use a largest part for the one-subfamily conclusion.

**Lower bound.** In the table of Note 321 there are $s=s_d(m)$ ports, at most $N=d^2s$ frozen rows and $ms$ letters. Each letter is the unique winner at $d-1$ queries. In each frozen row every letter is distinct. Delete an arbitrary set of letters together with the queries they won. The surviving queries remain strict. Adjacent surviving queries within each row force at least $(d-1)|S|-N$ changes. At most $2|S|$ can be accounted for by endpoints rather than proper crossings. This gives (4) for every subfamily of the same general position realization.

Let $h=h(n,g)$. For $h<15$ use the additive one in (3). Otherwise put $d=h-3$ and $m=4d^2g$. By Note 321 and the growth of (1),
$$
  n_0=m s_d(m)\le m A_d(2m)\le A_d(3m)\le A_{d+2}(g+2)<n.
$$
Indeed $A_{d+2}(g+2)\ge A_{d+1}(g+3)=A_d(A_{d+1}(g+2))$, and $A_{d+1}(g+2)\ge2^{g-1}A_d(4)\ge g2^d\ge3m$. The strict inequality uses minimality of $h$. Use $\lceil n/n_0\rceil$ copies in disjoint abscissa intervals, perturb generically preserving all strict comparisons and delete the excess arbitrarily. The original frozen row count summed over all copies is at most $2nd^2/m=n/(2g)$. This gives (5) for every subfamily, proving the lower bound.

**Tracking the constants in the upper bound.** Let $\lambda(u,m)$ count maximum length on at most $u$ symbols in $m$ distinct-symbol blocks with no subsequence $ababa$ for distinct letters. For the order-three blocking method see [Nivasch](https://arxiv.org/abs/0807.0484), [Pettie](https://web.eecs.umich.edu/~pettie/papers/Davenport-Schinzel.pdf) and Note 183 §2. We use (6) for $m\le A_i(j)$. For $i=1$ bisect the blocks recursively. Symbols used on both sides have no four-term alternation on either side. Each such symbol is charged at only one splitting level. This yields $4u+2m\lceil\log_2m\rceil$, sufficient for $m\le2j$. For $j=1$ the result is immediate. Otherwise put $b=A_i(j-1)$. We can assume $m>b$. Group into $a=\lceil m/b\rceil$ consecutive groups of $m_l\le b$ blocks each. With $u_l$ symbols local to group $l$ and $w$ shared symbols, the first, last and intermediate group recurrence of Note 183 gives
$$
  \lambda(u,m)\le\sum_l\lambda(u_l,m_l)+2w+3m+\lambda(w,a).
$$
Here $\sum_l u_l+w\le u$, $a\le A_{i-1}(b)$, and $ba\le2m$. Induct on $(i,j-1)$ and $(i-1,b)$ using $3m+4^{i-1}ba\le4^i m$. This proves (6).

For $N\le A_i(j)$ segments with a dominating set of size $k$ in their intersection graph, this yields (7) with an absolute constant. To see the dependence, apply Note 183 §5 in each connected component of sizes $N',k'$. The connected skeleton uses at most $3k'$ full segments. The core obtained by adding the middle portions from first to last contact has free endpoints only on the skeleton. The turning-angle and directed face sequence argument in §2 of that note uses $O(k')$ blocks and $O(N')$ symbols plus $O(N')$ straight steps. If there are more than $N$ blocks, use constantly many consecutive subwords with at most $N$ blocks each in (6). The same applies to the skeleton alone. Add the upward and downward tails by Note 183 §3, overlay the three arrangements by §4, and sum over components. Apart from (6) all constants are absolute.

**Balancing.** Put $M=\lfloor n/g\rfloor$. Use the [single-face bound and constant-family overlay bound](https://arxiv.org/abs/2512.11445). If $g<2^{8(h+1)}$, then $\alpha(n)=O(h)$ since for $l=8(h+1)+2$ we have $n\le A_h(g+2)\le A_l(A_l(4))=A_{l+2}(3)$. Any balanced partition works. The case $M<4$ is immediate as well.

Otherwise take $b=\min(\lfloor g/8\rfloor,\lfloor\sqrt M\rfloor)$. Repeatedly take out one vertex with at least $b-1$ remaining neighbors together with exactly $b-1$ of them. Edges between leaves are allowed. The remaining graph has maximum degree below $b$.

Partition its $z$ vertices equitably into $g$ independent sets, allowing empty parts. For $z<g$ use singletons. Otherwise minimize the number of internal edges among all balanced partitions. If $p$ in part $I$ is incident to an internal edge, exclude all vertices in $I$ or in parts containing a neighbor of $p$. Also exclude every neighbor of a vertex of $I$. At most $(1+2b)\lceil z/g\rceil<z$ vertices have been excluded. Swapping $p$ with a remaining vertex strictly reduces the internal edge count, a contradiction.

Assign the larger independent sets to the larger target sizes among $M$ and $M+1$. Arrange the removed stars consecutively and cut this list to fill each remaining capacity in turn. In any one part the independent set has linear complexity. At most two incomplete stars have at most $2b$ vertices together, with whole arrangement complexity $O(b^2)=O(M)$. The union of complete stars has $N'\le M+1$ vertices and domination number at most $N'/b$. When $b=\lfloor\sqrt M\rfloor$ apply (7) with $i=2$ and $j=\lceil\log_2(M+1)\rceil$ for an $O(M)$ bound. When $b=\lfloor g/8\rfloor$, take $i=h+1$ and $j=\lceil\log_2(g+2)\rceil+1$. Now $A_i(j)\ge A_h(g+2)\ge n$ and $4^i j=O(g)$ since $g\ge2^{8(h+1)}$. This gives $O(h M)$. The constant-family single-face overlay bound combines the three contributions and proves (2). $\square$
