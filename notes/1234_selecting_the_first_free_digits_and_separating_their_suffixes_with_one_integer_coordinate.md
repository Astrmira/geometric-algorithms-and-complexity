# 1234　一条直线只用最早的自由位，一个整数坐标分开全部尾数

2026-12-24 UTC · 手册第 2 问 · [整段预留](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) · [实刺点的公共原像](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　按线选择时刻

在许多方向上同时找长列，既要覆盖固定比例的点，又要控制一个实点能经过多少条列。若要求每个方向预先给定全体列共用的时刻，进位会占用一段额外位置。下面允许同方向的不同直线选取不同的时刻。只需为每个候选数位留**一个**位置。

取若干个普通坐标，各在一个预定有限整数集 $\mathcal W$ 上取所有
$$
                           \sum_{w\in\mathcal W}\epsilon_w4^w,
                \qquad \epsilon_w\in\{0,1\}.
$$
另有若干时钟。时钟 $\nu$ 有正整数表 $U_{\nu,1}<\cdots<U_{\nu,m_\nu}\le B$，取值为 $\sum_i\epsilon_i4^{-U_{\nu,i}}$。所有坐标和时钟作直积，记为 $P_0$。

每个给定方向 $v$ 只在一个时钟 $\nu$ 上以速度一运动，在至多 $J$ 个普通坐标上分别以 $4^e$ 运动，其余分量为零。不同给定方向互不平行。每个活动分量要求
$$
                   e-U_{\nu,i}\in\mathcal W\qquad(1\le i\le m_\nu).
                                                                    \tag{1}
$$
给定整数 $p\ge1$，$q=2^p$，记 $\pi=2^{-J}$。给每张时钟表指定若干正前缀长度组成的集合 $\mathcal M_\nu$，包括 $m_\nu$，要求
$$
     \pi m_\nu\ge 2p,\qquad \sum_{m\in\mathcal M_\nu}\frac4{\pi m}
                               \le \frac14 .                        \tag{2}
$$

**定理。** 仅加一个所有方向公用的整数坐标
$$
             P=P_0\times\{0,1,\ldots,2\cdot4^B-1\}
$$
即可对每个给定方向 $v$ 选取一批直线，各列出 $q$ 个点
$$
                    a+t(v,4^{U_{\nu,j}}),\qquad
          t=\sum_{i\in I}\epsilon_i4^{-U_{\nu,i}},\qquad
                     |I|=p,\quad j=\max I ,                        \tag{3}
$$
使以下性质同时成立。

1. 每个给定方向的列合起来至少覆盖 $3|P|/8$ 个点。每列对每个指定的 $m$ 都有 $|I\cap[1,m]|\ge\min(p,\pi m/2)$。
2. **在整个实空间中，同一个给定方向的不同列所在直线两两不交。** 这个断言包括采用不同截止位 $j$ 的列。
3. 最小表内间距至少 $4^{-B}$。若 $u\ge2U_{\nu,m}$，任一半径 $2^{-u}$ 的闭区间占这列时刻的比例至多
$$
                         3\cdot2^{-\min(p,\pi m/2)}.               \tag{4}
$$
所有时刻在 $[0,1/3]$ 内。新增长度只花 $2B+1$ 位，新增速度只有 $O(B)$ 位。

<a id="fiber"></a>

## 2　整直线的自由位由直线本身决定

固定 $v$，略去 $\nu$。过 $P_0$ 的任一点看方向 $v$ 的整条实直线。第 $i$ 位把时钟的第 $i$ 位与每个活动坐标中位置 $e-U_i$ 上的比特列在一起。全零或全一时称其自由。沿这条直线，$P_0$ 上的点恰好由全体自由位同时独立取零或一得到，其他位不动。

理由是时钟差唯一确定移动量，也给出系数在 $\{-1,0,1\}$ 的四进表达。乘以 $4^e$ 只平移位置。有限有符号四进表达在这套系数上唯一，两式相减时最高非零位的绝对值超过全部较低项绝对值之和。因此普通坐标每一个位置的增量被强制指定。非自由位不能同增或同减，自由位可以整组翻转。这也证明所有自由位、非自由位的固定值以及未用位置都只依赖这条直线。

对均匀随机的 $P_0$ 点，各位是否自由相互独立，因为在每一坐标内使用不同位置。若实际有 $d\le J$ 个活动普通坐标，自由概率是 $2^{-d}\ge\pi$。长度 $m$ 的前缀中自由位数的方差至多其均值。由切比雪夫不等式和 (2)，至少 $3/4$ 的点所在的直线对所有指定前缀均有至少 $\pi m/2$ 个自由位。只选这些直线。每线取最早的 $p$ 个自由位作 $I$，其余自由位称为尾位。若前缀内超过 $p$ 个，前 $p$ 个当然都被选中。

<a id="lift"></a>

## 3　为什么不同尾数不能共用一条直线

每条入选的底层直线，每种尾位取值，固定选中位为零得到起点 $a_0$。对每个整数 $0\le c<4^B$，用 $a=(a_0,c)$ 作 (3)。末坐标的增量 $t4^{U_j}$ 为非负整数，小于 $4^B$，所以各项均在 $P$。每个入选的底层点用到了末坐标的恰好一半取值。

如果两条提升线有实交点，其投影是同方向的两条相交直线，故底层直线相同。于是 $I,j$ 相同，提升速度也相同。两起点的时钟差 $\Delta$ 只来自尾位，有
$$
                       |\Delta|\le\sum_{s>U_j}4^{-s}
                                      =4^{-U_j}/3 .
$$
相交要求两个整数起始高度之差等于 $4^{U_j}\Delta$，只能为零。由四进表达唯一，尾位取值完全相同，故本是一条线。这就给出了实空间中的不交性和所称覆盖率。只把自由位截成 $p$ 位而不提升，尾位不同的列仍在同一条实直线上，不能作这一步计数。

最后固定第 $m$ 位以后的选中比特。剩余时刻在一个步长 $4^{-U_m}$ 的网格平移中，所问区间至多含三项，给出 (4)。间距与总长直接由四进制得到。$\square$

<a id="english"></a>

## English proof

Consider a product of ordinary coordinates with independent binary digits at powers $4^w$ for $w\in\mathcal W$, and clocks with independent binary digits at powers $4^{-U_{\nu,i}}$, where $1\le U_{\nu,1}<\cdots<U_{\nu,m_\nu}\le B$. A prescribed direction $v$ moves clock $\nu$ at unit speed and at most $J$ ordinary coordinates at speeds $4^e$ satisfying (1). All other entries vanish. Prescribed directions are pairwise nonparallel. Let $q=2^p$ and $\pi=2^{-J}$. Assume that each designated set of prefix lengths contains the full length and satisfies (2).

**Claim.** In the product with one additional integer coordinate in $[0,2\cdot4^B)$, each prescribed direction admits lines of the form (3) covering at least $3/8$ of all points. For the same prescribed direction these lines are disjoint in real space, even across different final speeds. Every selected row uses at least $\min(p,\pi m/2)$ bits from each designated prefix of length $m$. The times lie in $[0,1/3]$, have spacing at least $4^{-B}$, and satisfy (4).

Fix $v$ and omit the clock index. At position $i$ group the clock bit with the bits at $e-U_i$ in every moving ordinary coordinate. Call the group free when all bits agree. The clock difference specifies any displacement along a line parallel to $v$. Its signed base-four expansion with coefficients in $\{-1,0,1\}$ is unique, since in a difference of two such expansions the leading term dominates the rest. Multiplication by $4^e$ translates digit positions. Hence the product points on the line are exactly the independent choices of the common bit in every free group, with all other bits fixed. In particular the free positions are intrinsic to the whole line.

At a uniform product point these events are independent with probability $2^{-d}\ge\pi$ for $d$ moving ordinary coordinates. A prefix count has variance at most its mean. Chebyshev's inequality and (2) show that lines carrying at least three quarters of the points satisfy all lower bounds $\pi m/2$ before truncation. Select the first $p$ free positions $I$ on each such line and write $j=\max I$.

For every assignment to the later free bits, start with all selected bits zero. Use each integer starting height $0\le c<4^B$ and lift the line with last speed $4^{U_j}$. The added displacement is an integer in $[0,4^B)$, so each eligible base point occurs at half the available heights. Two meeting lines for the same prescribed direction project to the same base line and must use the same $I,j$. The difference of their initial clock values is due only to later bits and has absolute value at most $4^{-U_j}/3$. Multiplied by $4^{U_j}$ it must be an integer. It vanishes, so both the later bits and the starting heights agree. This proves real disjointness. Finally, conditional on all selected bits beyond a designated prefix, times lie on a translate of the grid of step $4^{-U_m}$. At most three grid points occur in a closed interval of radius $2^{-u}$ for $u\ge2U_m$. This gives (4) and completes the proof.
