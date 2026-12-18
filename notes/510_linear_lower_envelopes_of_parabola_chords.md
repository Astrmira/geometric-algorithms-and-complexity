# 510　抛物线弦的下包络只有线性复杂度

2026-12-18 · [English proof](#english) · [Nivasch §1.3](https://arxiv.org/pdf/1503.03462#page=6) · [带内的弦](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#chords) · [原边分割](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main)

<a id="main"></a>

## 1　结论和计数单位

给定同一条抛物线 $y=x^2$ 上的 $n$ 条弦。每条只在两端点之间参与比较，取各处在场者的最小纵坐标。计包络上的仿射段、空隙和分点。分点处的相等不按可任意选择的标签重复计数。

**定理 1。** 下包络的最坏复杂度为 $\Theta(n)$。更一般地，若所有弦的端点在同一张函数图上，且在它们的横坐标凸包上
$$
             0<m\le f''\le M m,\qquad M\ge1,                       \tag{1}
$$
则复杂度为 $O_M(n)$。对固定的 $M$，常数与横坐标的跨度、最小间距和弦长比无关。

[Nivasch §1.3](https://arxiv.org/pdf/1503.03462#page=6) 区分沿一个方向看到的下包络和沿所有贴弧面的边界读出的内区序列。本篇只需第一个对象。证明中每次比较两个标号，都在两个标号实际同时在场的地方比较。

<a id="packing"></a>

## 2　实轴点对的线性分组

**引理 2。** 对实轴上的 $N$ 个互异数，全部 $a<b$ 的对可分成 $O(N)$ 组。若 $(a,b),(a',b')$ 同组，则
$$
            |a-a'|,\ |b-b'| \le (b-a)/100.                        \tag{2}
$$

**证明。** 用两套半开二进网格。第 $s\in\mathbb Z$ 层的分界分别在 $2^s\mathbb Z$ 和 $2^s(\mathbb Z+(-1)^s/3)$。各套内部逐层嵌套。取 $4(b-a)\le 2^s<8(b-a)$。两套不同的分界至少相隔 $2^s/3$，故至少一套有一个格含两点。选定一套，取其中最小的共同祖格，两个儿子都非空。记录这只祖格及两点各在它往下十层的哪只格中。每套中有两个非空儿子的格至多 $N-1$ 个，因为抹去单儿子链后是至多 $N$ 叶的二叉森林。每格的附加记录数为绝对常数，且十层后格宽小于 $(b-a)/100$。证毕。

<a id="reduction"></a>

## 3　只须数连续两次从长弦换到短弦

纵坐标乘 $2/m$，使 $2\le f''\le 2M$。弦 $j$ 的横区间为 $[a_j,b_j]$，记 $s_j=b_j-a_j$，直线为 $\ell_j$。在该闭区间上有
$$
 (x-a_j)(b_j-x)\ \le\ H_j(x):=\ell_j(x)-f(x)\
                 \le\ M(x-a_j)(b_j-x).                            \tag{3}
$$
分别对 $f-x^2$ 和 $Mx^2-f$ 用凸性即可。下文先设端点各异，支撑无三线共点。只计两条开弦之间的真换线。若随 $x$ 增加从 $k$ 换到 $j$，必有
$$
                     a_j<a_k<x<b_j<b_k.                            \tag{4}
$$
严格凸性排除包含。交叠部分左端新开始的弦更低，右端先结束的弦更低，给出次序。

取 $K=256 M^2$。长度比至多 $K$ 的换线共 $O_M(n)$ 次。确实，按较短者的长度 $2^q\le s<2^{q+1}$ 分类，在该类只看长度在 $[2^q,2K\,2^q]$ 内的弦。原真换线仍在这份子表的包络上。用宽 $2^q$ 的区间分列，每弦只遇 $O(K)$ 列。在一列内，每弦至少达到一端。达到左端者的包络压缩后不含 $abab$，否则在前三次出现时两者都在场，需要翻转两次。这样的序列长度至多 $2h-1$，其中 $h$ 为出现的标号数，按首字母各次出现分隔后归纳即可。右端同理。合并两包络只需沿双方分点扫描，每片内最多一次换线。列界的换线可计给相邻的非空列。每弦进入 $O(1+\log K)$ 份子表，求和即得。

把横轴按所有端点和中点分开。分界处至多 $O(n)$ 次换线。在每个开区间内，包络次序中弦的两个端点均严格递减，故中点也递减。按换线时是否在相应弦的左半段看，只能从左半段转到右半段一次。把这些过渡、长度可比的换线以及前述分界全部断开，只剩 $O_M(n)$ 串连续换线。每串全在左半段或全在右半段，两者互为横轴反射。

只说左半段。由 $b_k>b_j$ 及 $b_j-x\ge s_j/2$，每次剩余换线都有 $s_k>K s_j$。每串只要数内部标号，另付一次即可。一条内部记录写成
$$
                    k\xrightarrow{\ y\ } j\xrightarrow{\ x\ } i,
              \qquad y<x,\quad s_k>K s_j,\quad s_j>K s_i.         \tag{5}
$$
$y$ 到 $x$ 之间始终由 $j$ 获胜。

<a id="repeat"></a>

## 4　每组只容纳一条内部记录

给记录 (5) 置 $d=y-a_j$。由左半段的 (3)，
$$
\begin{split}
       y-a_k &\le (2M/K)d\le d/128,\\
       d<x-a_j &\le (2M/K)(x-a_i)\le (M/K)s_i
                                      \le (M/K^2)s_j .
\end{split}                                                       \tag{6}
$$
因而 $a_k-a_j$ 在 $[127d/128,d]$ 内。只需把两个**输入左端点** $(a_j,a_k)$ 交给引理 2，不必把未知总数的换线点加入点集。

**引理 3。** 对每组点对，至多有一条 (5) 的记录。

**证明。** 假设有两条，进入时刻 $y<y'$，后一条中心标号为 $j'$，相应量加撇。由 (2)、(6)，
$$
  |a_j-a_{j'}|\le d/100,\qquad
                 0.9d<d'<1.1d,\qquad 0<y'-y<d/4.                 \tag{7}
$$
两条中心弦在 $y$ 和 $y'$ 都在场，且都在左半段。这由 (7) 和 $s_j\ge (K^2/M)d,\ s_{j'}\ge(K^2/M)d'$ 得到。在 $y$ 处比较，
$$
        d s_j/2\le H_j(y)\le H_{j'}(y)
                        \le M(1.01d)s_{j'},\qquad s_j\le 3M s_{j'}.
                                                                    \tag{8}
$$
由 (6)，$s_i>256d$。同时 (8) 给出 $s_i<s_j/K\le 3M s_{j'}/K$，故 $i\ne j'$。因为 $a_i<a_j$，有
$$
       b_i\ge x+s_i/2>y+128d>y',
         \qquad b_i<a_j+s_i<a_{j'}+d/100+s_i<b_{j'}.              \tag{9}
$$
若 $y'<x$，则 $y'$ 是 $j$ 连续获胜的开区间内的真换线，不可能。因此 $y'\ge x$。弦 $j'$ 在 $x$ 已经开始，且一直延续到 $b_i$ 以后。在 $x$ 处 $i$ 获胜，故 $\ell_i(x)\le\ell_{j'}(x)$。在 $b_i$ 处严格凸性给 $\ell_i(b_i)=f(b_i)<\ell_{j'}(b_i)$。仿射插值说明 $i$ 在 $(x,b_i]$ 一直严格低于 $j'$，与 $j'$ 在 $y'$ 后紧接的开区间获胜矛盾。这个论证也允许 $j=j'$。证毕。

由引理 2、3 合计 $O(n)$。反射后同理。加回第 3 节的费用，即得一般位置上界。

<a id="limits"></a>

## 5　退化情形和下界

重复弦先合并，点弦和所有端点的单独影响至多线性。去掉端点横坐标后，在每一段正长包络片上各取一个避开其余支撑的严格见证。相邻片若同号，只可能是被端点分开，至多另计 $2n$。向区间内部任意小地扰动端点并保持所有见证和相邻异号次序。可逐条避开其余支撑交点，因为固定一个端点后，过该点与指定交点的直线至多给出一个不同的另一端。选第一个端点时先避开已有端点和指定交点。严格凸性也使两不同弦不可能有同一支撑。扰动后包络至少要逐一经过这些严格见证，遂得原界。有限个孤立相等若发生在开区间内部，因仿射式换序，必是换线。两两分开的横区间已经给出线性下界。$\square$

[有理数复核](../experiments/verify_chord_envelopes.py)遍历一组十端点的全部 945 种配对，另查随机表、同一中心反复出现的表和预定连续换线的长串。1,149 份表中独立恢复了 3,931 次真换线，检出 123 条左半段内部记录，含 22 次中心复用。有限复算只检验公式、分组和具体表。

<a id="english"></a>

## English proof

### Linear lower envelopes of parabola chords

**Theorem.** The lower envelope of $n$ chords of $y=x^2$, with each chord used only on its own interval, has worst-case complexity $\Theta(n)$. More generally, for a graph with $0<m\le f''\le M m$ on the convex hull of the abscissas, the bound is $O_M(n)$. There is no restriction on the spread of the endpoints. We count pieces, gaps and breakpoints, ignoring multiplicity of ties.

[Nivasch, Section 1.3](https://arxiv.org/pdf/1503.03462#page=6) distinguishes this envelope from the sequence obtained by tracing the whole inner zone. The comparisons below use membership in the active family at a given abscissa.

**Pair grouping.** The ordered pairs $a<b$ of $N$ real numbers admit $O(N)$ groups in which two pairs satisfy
$$
             |a-a'|,\ |b-b'|\le (b-a)/100 .
$$
Use two nested dyadic grids, with level $s$ boundaries $2^s\mathbb Z$ and $2^s(\mathbb Z+(-1)^s/3)$ respectively. For $4(b-a)\le2^s<8(b-a)$ at least one grid contains both numbers in a single half-open cell, since the two sets of boundaries are separated by $2^s/3$. In a chosen such grid record the smallest common cell and the two descendants ten levels down containing the points. Each grid has at most $N-1$ branching cells after suppressing unary chains. The extra choices per cell are bounded and the descendant widths are less than $(b-a)/100$.

**Reduction to runs.** Scale heights to make $2\le f''\le 2M$. Chord $j$ on $[a_j,b_j]$ has width $s_j=b_j-a_j$ and supporting function $\ell_j$. By convexity of $f-x^2$ and $Mx^2-f$ its height excess satisfies
$$
 (x-a_j)(b_j-x)\le H_j(x)=\ell_j(x)-f(x)
                      \le M(x-a_j)(b_j-x).
$$
Assume distinct endpoints and no triple concurrence. At an interior switch from $k$ to $j$ one has $a_j<a_k<x<b_j<b_k$. Strict convexity rules out containment. The later start wins at the left end of the overlap and the earlier finish at its right end.

Set $K=256M^2$. Switches of widths within a factor $K$ cost $O_M(n)$ in total. Classify by the shorter width in $[2^q,2^{q+1})$. Both chords are in the subfamily of widths in $[2^q,2K\,2^q]$, and the switch survives there. Partition the axis into columns of width $2^q$. Each chord meets $O(K)$ columns and reaches at least one side in each. The compressed envelope of chords reaching the left side avoids $abab$, as both would be present at the first three visits. Such a sequence on $h$ symbols has length at most $2h-1$ by induction on the disjoint alphabets between and after visits to the first symbol. Reverse the order for the right side. Merging the two envelopes costs linear complexity by scanning their breakpoints, including possible switches at column boundaries. Each chord participates in $O(1+\log K)$ subfamilies.

Split at every endpoint and midpoint. On each resulting open interval the endpoints of successive winners decrease, so their midpoints decrease as well. There is at most one change from a chord used on its left half to one used on its right half. Break at these changes and at comparable-width switches. This leaves $O_M(n)$ runs, each wholly on one side of the midpoints. Reflect for the right case. On the left, $s_k>b_j-x\ge s_j/2$ forces $s_k>K s_j$ at every remaining switch. Up to one extra switch per run it suffices to count interior records
$$
        k\xrightarrow{\ y\ }j\xrightarrow{\ x\ }i,\qquad
        y<x,\qquad s_k>K s_j,\quad s_j>K s_i .
$$
Here $j$ wins throughout the intervening open interval.

**One record per group.** Put $d=y-a_j$. Comparing excesses on the left halves gives
$$
 y-a_k\le(2M/K)d\le d/128,\qquad
 d<x-a_j\le(2M/K)(x-a_i)\le (M/K)s_i\le(M/K^2)s_j .
$$
Group the pair of input endpoints $(a_j,a_k)$.

Suppose two records in a common group enter at $y<y'$. Use primes for the second record. The pair bounds give
$$
      |a_j-a_{j'}|\le d/100,\qquad 0.9d<d'<1.1d,\qquad y'-y<d/4
$$
since $127d/128\le a_k-a_j<d$ and likewise for the other pair. Both center chords are active on their left halves at both entries by the upper bounds on $d/s_j,d'/s_{j'}$. At the first entry
$$
             d s_j/2\le H_j(y)\le H_{j'}(y)\le 1.01M d s_{j'},
                    \qquad s_j\le3M s_{j'} .
$$
Now $s_i>256d$ while $s_i<s_j/K\le 3M s_{j'}/K$, so $i\ne j'$. As $a_i<a_j$,
$$
 b_i\ge x+s_i/2>y+128d>y',\qquad
 b_i<a_j+s_i<a_{j'}+d/100+s_i<b_{j'} .
$$
The switch at $y'$ cannot occur strictly between $y$ and $x$. Thus $y'\ge x$. Chord $j'$ is present at $x$ and extends beyond $b_i$. At $x$ we have $\ell_i(x)\le\ell_{j'}(x)$ by minimality. At $b_i$ strict convexity gives $\ell_i(b_i)=f(b_i)<\ell_{j'}(b_i)$. By affine interpolation $i$ remains strictly lower on $(x,b_i]$, contradicting the win of $j'$ just after $y'$. This includes $j=j'$. The number of groups is linear, proving the claim.

**Limits.** Merge duplicates, charge isolated point chords and endpoint events separately, and take a strict witness on each open piece away from all other supports. Successive pieces with the same label split only by endpoints cost at most $2n$ extra. Arbitrarily small perturbations of endpoints within the original interval preserve the witnesses and can avoid triple concurrence. With one endpoint fixed away from the forbidden points, strict convexity allows at most one other endpoint on a line through any one of them. Distinct chords cannot coincide on an open interval. An isolated tie in the interior away from endpoints must be a switch. These observations transfer the linear bound, and disjoint intervals give the lower bound. $\square$

The [rational check](../experiments/verify_chord_envelopes.py) reconstructs 3,931 switches and 123 left interior records in 1,149 finite instances, including 22 reuses of center chords.
