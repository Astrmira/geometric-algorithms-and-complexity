# 840　同一端线见证在不同红缝和归并层中一共用几次

2026-12-19 · [English proof](#english) · [次序](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [相同距离](839_extending_merge_intervals_by_a_variable_distance.md#order) · [起步表](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#main) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main)

<a id="main"></a>

## 1　按原宽度和最小项数分档

取 838 的整个插入次序。每次操作 $o$ 定义一份宽度 $w_o$ 和整数 $m_o$，并列出所用的端线记录。上、下端或不同扇区都按实际入射计。

* 红拆时用被拆旧块的原列数和 $m_o=1$。取该块的两端见证。
* 蓝并时用 839 的 $w_o=D+d$ 和最小项数 $m_o=m$。取两孩子与母节点的延长矩形上的端线见证。

一份记录 $q$ 用于同一步至多常数次。置 $i=\lfloor\log_2 w_o\rfloor$、$j=\lfloor\log_2 m_o\rfloor$。

**引理 1。** 对固定 $q,i,j$，所用次数为 $O(2^{2i})$。特别地，此界不含原列高度、环数和已经插入的红接触数。

**证明。** 在任何一次使用中，$q$ 沿所用区间的一道蓝端到插入红缝 $e$，至多走 $2^{i+1}$ 个单位。红拆用旧矩形，蓝并用 839 的延长矩形。即使外部见证也只需从其所在的墙进入紧邻第一行。固定端、侧和扇区后，沿这条**第一行**的对应蓝边直走，逐步只有一条延续。若在一份记录处有几种入射，将它们全取，只有常数种。这个计数在 $q$ 位于所用蓝端中间时也允许向两边走。因而 $e$ 和在其上到达的角合计至多 $O(2^i)$ 种。经过原来选中的某条端线时仍走同一第一行，不沿另一岸另起分支。

给定这次到达，红拆的旧块至多两只。蓝并分清左右和角的入射后，至多两批有这个角。在一批中 $d$ 只有 $1,\ldots,2^{i+1}$ 这些可能。固定 $d,j$ 后，839 引理 2 的开区间互不相交。端线要么在这一开区间中作本次中位，要么是其外端，故一处角只参加有界次。相乘即得。$\square$

<a id="sum"></a>

## 2　把实际重复变成对数

给每个 $q$ 非负价 $H_q$，设存在常数 $\lambda>0$ 满足
$$
                          \mathbb E\sum_q e^{\lambda H_q}=O(N).
$$
定义插入次序的费用
$$
             T_\pi=\sum_e\sum_{B\in\mathcal D_e}
                                (1+\log\operatorname{width} B)^3. \tag{1}
$$
允许 $\pi$ 依赖整次抽样和价格。

**定理 2。** 有
$$
       \mathbb E\sum_o\left(1+\log w_o+
                    \sum_{q\text{ 用于 }o} H_q\right)^3
                                     =O(N+\mathbb E T_\pi).      \tag{2}
$$

**证明。** 每个蓝并对应一道撤去的分界。由 838 式 (1)，其相邻旧块的宽度至少为 $w_o$，同一旧块在本次红拆中至多邻接两个这样的分界。故所有 $(1+\log w_o)^3$ 的总和至多 $3T_\pi$。全部 $(1+\log m_o)^3$ 之和由 839 式 (1) 也是 $O(T_\pi)$。

每次使用先付 $A(1+i+j)$，其三次方已由上段控制。剩下对同一 $q$ 求和，利用引理 1 及 $u_+^3\le C_\lambda e^{\lambda u}$，得
$$
 \sum_{i,j\ge0}C2^{2i}\big(H_q-A(1+i+j)\big)_+^3
       \le C'_\lambda e^{\lambda H_q}
                \sum_{i,j\ge0} 2^{2i} e^{-\lambda A(1+i+j)} .
$$
取 $\lambda A>2\log2$，级数收敛。每步记录数有界，取期望得 (2)。$\square$

特别地，可以同时取 710 的两端价和 800 的宽度起步余项，先把指数减半。没有条件于实际使用次数再假设价格的尾界。

<a id="english"></a>

## English proof

For a red split take $w_o$ equal to the old width, $m_o=1$, and the two old witnesses. For a blue merge use $w_o=D+d$ and $m_o=m$ from 839, together with the witnesses on the three extended rectangles. Let $i,j$ be the integer parts of the base-two logarithms of $w_o,m_o$.

**Multiplicity.** For fixed record $q$ and fixed $i,j$ there are $O(2^{2i})$ uses. Indeed each use goes from the record to the inserted seam $e$ on a blue side of the relevant original or extended rectangle in at most $2^{i+1}$ units. At an adjacent witness start on the incident wall. For each of the bounded number of incidences, follow the first row of the interval along this side, in either direction if needed. Continuation in that row is unique even along a line containing terminals on the opposite bank. Thus there are $O(2^i)$ choices of seam and corner reached on it.

At that corner at most two old split blocks are incident. On a specified bank at most two merge batches use the corner. The minimum distance $d$ has at most $2^{i+1}$ possible values. For fixed $d,j$ the open node intervals in a batch are disjoint by 839. The corner can occur at an endpoint or as the median, giving bounded multiplicity for each value. This proves the count.

**Summation.** Let $\mathbb E\sum_q e^{\lambda H_q}=O(N)$ for nonnegative charges. Define $T_\pi$ by (1), the sum over split blocks of the cube of one plus their log width. For any insertion order, including one chosen after sampling, (2) holds.

Each release has an incident old split block of width at least $D+d$ by 838 and each such block is incident to at most two releases in this insertion. Thus the sum of $(1+\log w_o)^3$ is at most $3T_\pi$. The sum for $m_o$ is $O(T_\pi)$ by (1) of 839. Deduct $A(1+i+j)$ from each occurrence of a record. Its cube is covered by these two estimates. For each record the sum of the remaining positive cubes is at most
$$
     C_\lambda e^{\lambda H_q}
        \sum_{i,j\ge0}2^{2i}e^{-\lambda A(1+i+j)}
$$
by the multiplicity bound. Take $\lambda A>2\log 2$. The number of terms per operation is bounded, so taking expectations gives (2). In particular, the prices of 710 and the remainders of 800 can be combined by reducing the exponent. No tail estimate conditional on how often a record is chosen is used. $\square$
