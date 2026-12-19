# 677　按每条行看两端的突起，先把小幅反复移动合在一起

2026-12-19 · [English proof](#english) · [逐端截短](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#choice) · [跳幅平方和](672_boundary_records_and_reading_all_monotone_strips_without_a_step_bound.md#square) · [一般路径](673_weighted_records_for_boundaries_with_contained_columns.md#main)

<a id="main"></a>

## 1　一个局部条件

在 673 的路径上对齐行号，暂不要求合并重复列。给定整数 $k\ge0$。只对从 $i$ 到 $l$ 有至少一条公共行的区间施加条件。对 $i\le j\le l$ 要求
$$
         b_j\le \max(b_i,b_l)+k,\qquad
         a_j\ge \min(a_i,a_l)-k.                              \tag{1}
$$
即在一条实际极大行的通行范围内，上端相对两侧较高者向外突起至多 $k$，下端反向也如此。不同通行段即使有相同行号也各算各的。$k=0$ 时，在每条行上上端先不增后不减，下端先不减后不增，两处转折可以不同。全路径不必有一条共同行。

**引理 1。** 固定行 $\rho$。在 (1) 下，从其任一段 $[l,r]$ 向某一头延长，能使所经上端始终不低于 $\min_{l\le j\le r} b_j-k$。下端亦可向某一头保持不高于 $\max_{l\le j\le r}a_j+k$。均指延至该行尽头，两种方向可以不同。

事实上若两头都失败，取左右各一处使上端严格更低的列，中间段任一列就违反 (1)。下端反向。反之只检查从单列出发的这种性质就能推出 (1)，取一条穿过三个位置之间全部列的行，从中间列出发即可。

<a id="compression"></a>

## 2　只需一次逐端截短

从左到右每次取最长非空连续段，使这一段内 $a$ 值的极差和 $b$ 值的极差**各自**至多 $k$。把段内所有列从两头截为它们的公共区间
$$
                    [\max a,\ \min b).
$$
若交为空，由 $b_i-a_i\le(\max a-a_i)+(b_i-\min b)$，可从两头各截至多 $k$ 后整列删去。只剩一个单位时也删作单格。保留的列之间只在原来相邻且尚有公共行时相接，因而得到若干路径。将其中重复的相邻区间合成块。

这些截短都在 653 推论 2 内。每个新分支满足 (1) 而把 $k$ 换成 $2k$。事实上新行一直位于原来的一条行内，取新块的任一代表原列，原端与新端间的差至多 $k$，且只往内移。按 (1) 代入即可。下面对新路径重新用 $i$ 编块，端点、$h_i,L_i$ 也用新值。所有带首重置 $L_0=h_1$。

<a id="density"></a>

## 3　同一行的组数仍有平方和

令 $P'$ 为新路径的总边界小边数，由逐端截短有 $P'=O_k(P)$。记
$$
     d_i=\min(h_i,L_{i-1}),\qquad
     A_\rho=\sum_{i:\rho\ \mathrm{经过}\ i}d_i/h_i .
$$

**定理 2。** 所有新分支合计有
$$
                 \boxed{\displaystyle\sum_\rho A_\rho^2
                      \le C_k\sum_i d_i=O_k(P).}                \tag{2}
$$
用 673 将新块分组，每条实际极大行 $\rho$ 所遇组数的期望至多 $1+C A_\rho$。

**证明。** 固定新块 $i$，向右取最远的仍和它分享至少一条实际行的块。存在一条行经过两者间的全部新块。取各块包含的全部原列，在这段原路上也有同一行，设它的整数行号为 $y$。向左可另取这样的段。只需对每段证明
$$
                     \sum_{j:\ h_j\le h_i}d_j\le C_k h_i .     \tag{3}
$$

在这一段**原列**序列上定义
$$
 \alpha_v=\min(\max_{u\le v}a_u,\max_{u\ge v}a_u),\qquad
 \beta_v=\max(\min_{u\le v}b_u,\min_{u\ge v}b_u).
$$
此处端点和极值范围只用段内原列。(1) 给
$$
           a_v\le\alpha_v\le a_v+k,\qquad
           b_v-k\le\beta_v\le b_v .
$$
两条整数序列各只换一次单调方向。取每个新块的一条代表原列 $v_j$，则其 $\alpha,\beta$ 与新块端点逐项相差至多 $k$。

看 $h_j\le h_i$ 的代表，其两数均在 $[y-T,y+T]$ 中，$T=h_i+k+1$。这样的代表共 $O(h_i+k+1)$ 个。的确分成至多三段使两序列都单调，每段中两数同时在范围内的部分连续，两者合计只变化 $O(T)$ 次。在一段两数都不变的连续原列中，原端点各自的极差至多 $k$。这段至多碰到两个贪心段，因第一个贪心段结束以后，在这段内开始的下一个贪心段必能走到该段末端。一个贪心段至多形成一个新块。

还要支付这些代表以前的一步长跳。将整段 $\alpha,\beta$ 分别截到 $[y-T-h_i,y+T+h_i]$ 中，截后的总变差为 $O(h_i+k+1)$。每个上述 $j$ 除段首外，$d_j$ 至多为相邻代表间两条截后序列变化绝对值之和加 $1+4k$。若前一代表在窗口外，至少一项截后变化已达 $h_i$，而 $d_j\le h_i$。若在窗口内，直接用原、新端点比较。段首另付 $h_i$。结合代表数即得 (3)。

展开平方，每对按高度较大者 $i$ 计，公共实际行数至多 $h_j$。每个 $i$ 合计至多 $2(d_i/h_i)\sum_j d_j$，内和限于较矮且与它有公共行的块，按左右两份 (3) 即得 (2)。最后，沿行每多遇一组就要跨过一处入选间隙。按右邻块计，673 给出边界概率至多 $C d_i/h_i$，故组数期望如所述。$\square$

若不先压缩，交替取 $[0,H)$ 和 $[1,H+1)$ 共 $m$ 块，(1) 对 $k=1$ 成立，直接算原来的平方和却有 $\Omega(m^2/H)$。当 $m/H$ 无界时不能用原边界长度支付。这里一次截短就得到同高的公共区间。

<a id="english"></a>

## English proof

Align the integer intervals $[a_i,b_i)$ of a path as in Note 673, allowing consecutive equal columns. Fix $k\ge0$. For every interval from $i$ to $l$ admitting an actual common row, require
$$
             b_j\le\max(b_i,b_l)+k,\qquad
             a_j\ge\min(a_i,a_l)-k\quad(i\le j\le l).          \tag{1}
$$
A repeated index after a gap represents a different row. From any subinterval of an actual row one can then extend to one of its ends while keeping all tops at least the initial minimum top minus $k$. Failure on both sides would violate (1). Independently one can keep all bottoms at most the initial maximum bottom plus $k$. Conversely this property for singleton starting intervals implies (1) by starting at the middle column.

**Compression.** Greedily take longest successive groups with each of the two endpoint ranges at most $k$. Trim each group to its common intersection $[\max a,\min b)$. If empty, the two allowed trims cover each column since $b_i-a_i\le(\max a-a_i)+(b_i-\min b)$. Delete remaining singletons too. These are allowed choices in Note 653. Keep surviving contacts and contract adjacent identical intervals into blocks. Each new path satisfies (1) with $2k$ since each new row is part of an old row and each end moves only inwards by at most $k$.

**Packing.** Index the new blocks on each path anew. Take $h_i,L_i$ as in Note 673 and $d_i=\min(h_i,L_{i-1})$ with $L_0=h_1$. For actual rows put $A_\rho=\sum_{i:\rho\ {\rm visits}\ i}d_i/h_i$. Then
$$
                       \sum_\rho A_\rho^2\le C_k\sum_i d_i=O_k(P).
$$
The new perimeter is $O_k(P)$ by the bounded trims. The expected number of groups of Note 673 meeting $\rho$ is at most $1+C A_\rho$, counting selected gaps by their right blocks.

To prove the square bound, fix $i$ and take the farthest block to its right sharing an actual row with it. Some row of index $y$ spans this entire interval, including all underlying original columns. Do the same to the left. On either interval we show $\sum_{j:h_j\le h_i}d_j=O_k(h_i)$.

Use **original** endpoints on the interval and write
$$
  \alpha_v=\min(\max_{u\le v}a_u,\max_{u\ge v}a_u),\qquad
  \beta_v=\max(\min_{u\le v}b_u,\min_{u\ge v}b_u).
$$
By (1) these are in $[a_v,a_v+k]$ and $[b_v-k,b_v]$ respectively. Each changes monotone direction at most once. At an original representative of each new block their deviations from its new ends are at most $k$. For $h_j\le h_i$ both values lie in $[y-T,y+T]$, $T=h_i+k+1$. There are $O(T)$ such representatives. Split into at most three simultaneous monotonicity intervals. On each, the portion with both values in range is consecutive and the two integer values change $O(T)$ times in total. A run of constant pair has both original endpoint ranges at most $k$, hence meets at most two greedy groups. The first greedy group starting inside such a run must extend at least to its end.

Clip $\alpha,\beta$ to $[y-T-h_i,y+T+h_i]$. Their total variation after clipping is $O(T+h_i)$. At each counted representative except the first block in the interval, $d_j$ is at most the sum of the two clipped absolute changes from the preceding representative plus $1+4k$. Indeed if the preceding one lies outside the larger window one change is already at least $h_i\ge d_j$. Otherwise use the endpoint comparisons directly. Allow $h_i$ for the first block. This proves the asserted local sum.

In the square expansion order the pair by $h_i\ge h_j$ and bound the number of shared rows by $h_j$. The contribution per $i$ is at most $2(d_i/h_i)$ times the sum just bounded on the two intervals. This proves the result. Compression is necessary for this argument. Alternating $[0,H)$ and $[1,H+1)$ for $m$ blocks satisfies (1) with $k=1$ but gives an uncompressed square sum $\Omega(m^2/H)$.
