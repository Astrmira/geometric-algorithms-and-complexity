# 1526　从左标记在排序中向后跳，允许整张读数表依赖其余标记

2026-12-25 UTC · 手册第 2 问 · [原有的两种精度](1493_polynomial_logarithmic_error_at_a_five_dimensional_cut.md#main) · [共同单形](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) · [English proof](#english)

<a id="main"></a>
## 1　按位置挑一个过渡值

在长度 $N$ 的有序表中，每个指定组有至少 $s$ 个位置，前组的全部位置早于后组。取 $0<\theta<1/4$。已知 $N/s\le D$，只需留出 $O(1+\log D/\log(1/(2\theta)))$ 个组，就有一个组的至少半数位置，向后跳某个预选的步长后，落到后面相邻两组的中位数之间。每个起点可用不同的步长。步长表只要
$$
                    O(1+\theta^{-1}\log(2D))
$$
项，与 $N$ 无关，给定 $N,s,\theta$ 就可选。步长表从 $s$ 开始，按 $1+\theta$ 倍增加并向上取整。

证明只看中位数之差。若每次供落脚的名次间隔都太窄，每隔两步，间隔上界至少缩小到原来的 $2\theta$。但它既不超过 $N$，又至少为 $s$。

## 2　对五维的用途

五维弱网的三标记公式中，已读右行 $V$，缺左行 $U$，记 $t=\log_2(V/U)$。为选系数比，只须从左标记 $A$ 的 $t$ 值出发，使增量落在两组固定参考之间。以前在所有标号的粗读数上统一排序，再递归处理小段。现在固定其余两个标记后，可用**专属于这两个标记**的排序，跳到合适的中间位置。整个排序不产生递归子表。

要求每个待用标号的一张短表中，有一个数在加上某个共同平移后给出 $t$，允许多项式大小的加性误差。每个标号可有常数种共同平移可选。各对标记的平移、好标号和跳到的位置可以不同。最后只对有限个原组编号作选择，成功元组落在同一个固定单形中。

<a id="english"></a>
# Choosing a cut by jumps in sorted order

**Abstract.** At a cut of the three-mark construction of weak nets in dimension five, fix the two other marks. Even the full table of approximate readings can depend on them. A list of jumps in sorted order replaces the recursion on sorted parts for these readings. The number of jumps depends on the ratio of the list length to the guaranteed group size, and need not grow with the number of labels at fixed ratio.

## 1. A selection lemma

**Lemma 1.** Let $G_1,\ldots,G_m$ be $s$-element sets of positions in a list of length $N$, with $\max G_i<\min G_{i+1}$. Write $p_i$ for the position of the $\lceil s/2\rceil$-th member of $G_i$. Take $0<\theta<1/4$ and $D\ge N/s$. If
$$
          m\ge 6+2\left\lceil \frac{\log D}{\log(1/(2\theta))}
                                                  \right\rceil ,
$$
then for some $i\le m-3$, every position $a\in G_i$ with $a\ge p_i$ has
$$
              p_{i+2}\le a+j\le p_{i+3}
$$
for some $j$ in a common list of size $O(1+\theta^{-1}\log(2D))$ depending only on $D,s,\theta$.

*Proof.* Put $g_i=p_{i+1}-p_i$, so $s\le g_i\le N$. Some $i$ has
$$
                        g_{i+2}\ge\theta(g_i+g_{i+1}).
$$
Otherwise the maximum in each consecutive disjoint pair of gaps is at most $2\theta$ times that in the preceding pair, using the inequality twice and $2\theta<1$. With the displayed number of groups this would give a gap below $s$. For the specified $a$, put $x=p_{i+2}-a$. We have $s\le x\le g_i+g_{i+1}$. Use the list of ceilings of $s(1+\theta)^l$ for integers $l\ge0$ up to the first unrounded value reaching $Ds$. The first unrounded value reaching $x$ is at most $x+\theta x\le x+g_{i+2}$. The right endpoint is integral, so rounding up is safe. $\square$

## 2. Pair-dependent coarse readings

We state the application in the notation of Notes 1387 and 1493. There are six ordered positive linear coordinates $F_0,\ldots,F_5$. On the ordered groups every adjacent ratio increases by at least a factor $H$ from any group to any later one. Each group has at least $c k$ of the $n$ labels, where $c>0$ is fixed and $n/k\le r$. Coordinates are paired consecutively. At one cut write $U=F_u$, $V=F_{u+1}$ with $u=1$ or $3$, and
$$
                     t(x)=\log_2(V(x)/U(x)).
$$
The left mark at this cut is $A$, the right mark is $B$, and the mark of the remaining block is $C$. Reversing the two orders is allowed. The other cut has its usual choice already available. A known positive reading $W$ of $V$ satisfies
$$
                       W(x)\asymp c_V V(x)                           \tag{1}
$$
on the working groups, within a fixed factor $C_0$ with a common $c_V$. Outside those groups unused values can be ignored. Take $H$ sufficiently large in terms of $C_0$. We assume $k$ and $r$ sufficiently large.

**Proposition 2.** Fix $B_0\ge1$, $J\ge1$ and $0<\eta<1$. For each pair $(B,C)$ suppose every label $x$ is given a list of at most $C_1 r^\eta$ real numbers. The lists are available before the target is known. For a fixed target place the two marks in their designated groups, with a long run of working groups for the left block and cut. For every such choice of $(B,C)$ assume there are at most $J$ real shifts, allowed to depend on the target and the pair. In each working group at least half its labels have some entry $d(x)$ and some shift $b$ with
$$
                        |d(x)+b-t(x)|\le E=r^{B_0}.                 \tag{2}
$$
It suffices to require (2) only on the run between the fixed mark groups when $u=3$, and before both fixed mark groups when $u=1$. A sufficiently long constant run suffices, depending on $B_0,J,\eta$ and the fixed slot requirements, independently of $c$.

One can give each triple $(A,B,C)$ at most $O(r^{2\eta}\log(2r))$ candidate positive ratios for this cut. At least $\Omega(k^3)$ triples each have one choice within a factor $C_0^2$ of
$$
                      \frac{U(A)}{V(B)}\,2^{t_*},                  \tag{3}
$$
where $t_*$ lies between two fixed intermediate reference values of $t$, with spare groups on both sides. The other marks and references can be arranged in the block order of Note 1387, so these successful choices use a single simplex. The constants in counts may depend on $c$.

*Proof.* Choose the groups of $B,C$ and their block references in advance, reserving the run for $A$ and the cut, including the references of the left block. Leave spare slots at both ends. The other cut can be placed outside this run, before it for $u=3$ and after the block of $B$ for $u=1$. List candidate ratios in the form
$$
                         \frac{W(A)}{W(B)}\,2^z .                   \tag{4}
$$
It suffices that $t(A)+z$ lie in the required interval, by (1).

Fix representatives in the working groups, leaving several whole unused groups between successive representatives. Apply finite Ramsey to pairs of representatives according as their increment in $t$ is at most $32E$ or greater. Retain a sufficiently long constant subsequence of one color.

**Small increments.** This is the logarithmic mesh of Note 1493. For $m+2$ representatives let $w_1,\ldots,w_{m+1}$ be consecutive increments. They are in $[1,32E]$. Some $w_{i+1}\ge(32E)^{-1/m}w_i$ by multiplication. Put $A$ between the first two representatives of this triple, leaving its references on the two sides and spare slots. The increment $x$ from $A$ to the second representative lies in $[1,w_i]$. Use as $z$ the first term reaching $x$ in the geometric mesh from one to $32E$ with ratio $1+(32E)^{-1/m}$, including the first term beyond the endpoint if needed. It lies in $[x,x+w_{i+1}]$. For $m>B_0/\eta$, the mesh has size $O(r^\eta\log(2r))$.

**Large increments.** For each pair of marks sort all the entries of its lists together with multiplicity, recording labels and indices and breaking ties in a fixed way. The length is at most $C_1 n r^\eta$. For every list entry of $A$, with sorted position $a$, and each jump $j$ of Lemma 1 that stays in the list, use
$$
                      z=\text{entry at }a+j-\text{entry at }a.
$$
Here the first term means the value at position $a+j$. Use $s=\lfloor c k/(2J)\rfloor$, $D=C_2 r^{1+\eta}$ with $C_2$ sufficiently large, and $\theta=r^{-\eta}$. The lemma requires only a bounded number of groups for large $r$, independent of $c$ once $C_2$ is fixed and $r$ is sufficiently large. The cost per triple is as stated.

For the proof choose data groups from the homogeneous subsequence, leaving at least three unused representatives from it on either side of every data group before the next such group. Within a data group every $t$ is between the $t$ values of its preceding and following representatives. For each pair $(B,C)$ retain $s$ labels with a common shift in each data group, then enough data groups using the same shift. This costs only a constant factor in the group count. Chosen entries in successive retained groups are strictly ordered, by the separation and (2), so they give the sets in Lemma 1. The conclusion supplies at least $s/2$ labels for $A$ in one retained group and a jump to a value between the two later medians. By (2), $t(A)+z$ is between the true $t$ values of those median labels up to additive error $2E$. The extra representatives with gaps greater than $32E$ put this whole interval between two fixed representative values. There is room for the left block references around $A$, before that interval, and for the right block after it.

There are only a bounded number of original group indices for the group of $A$ and the two bracketing representatives. Select a common choice on a constant fraction of the $\Omega(k^2)$ pairs $(B,C)$. All references can now be fixed independently of the individual successful labels. In both cases the cut margin and the diagonal dominance calculation of Note 1387 apply to the single simplex spanned by the six fixed block references. This proves Proposition 2. $\square$

If $k$ is unknown to the formula one may replace it in the jump list by any known lower bound within a constant factor, taking the corresponding smaller $s$. The comparison in the proof uses sorted positions, independently of the numerical spread of the entries.
