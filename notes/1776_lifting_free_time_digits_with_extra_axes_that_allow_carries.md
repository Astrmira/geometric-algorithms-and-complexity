# 1776　先逐线选自由位，再加允许进位的坐标

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [逐线选位](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main) · [标记速度](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) · [有限核验](../experiments/handbook_20261223/mixed_free_time_digits.py) · [English proof](#english)

<a id="main"></a>

**引理。** 取 1234 中的普通坐标和记录时钟。普通坐标的每个预留位置放独立的零或一，基数为四。每张时钟表有 $m$ 个位置 $1\le u_1<\cdots<u_m\le B_*$，时钟取所有 $\sum \epsilon_i4^{-u_i}$。给定底层方向，只有一个活动时钟，速度一，至多 $d$ 个活动普通坐标，速度各为 $4^e$，其中 $e-u_i$ 全部预留。底层给定方向两两不平行。

另加若干坐标，每个预留位置放四种数字之一。每个方向至多 $a_0$ 个这样的活动坐标，速度各为非负的
$$
                 \sum_{j=1}^{l}4^{f_j},\qquad l\le p .
$$
对所有可能的 $f_j-u_i$ 各预留该位置和其上连续的 $b$ 个位置，允许重叠。令 $q=2^p,\ \pi=2^{-d}$，假设
$$
 \pi m\ge 2p,\qquad \sum_{k\in\mathcal K}\frac4{\pi k}\le\frac14,
                  \qquad a_0p^2 4^{-b}\le\frac12,                  \tag{1}
$$
其中 $\mathcal K\subseteq[1,m]\cap\mathbb Z$ 是包含 $m$ 的一组前缀长度。

最后加一个公用整数坐标，范围 $[0,2\cdot4^{B_*})$。记整个直积大小为 $N$。每个给定方向有至少 $3N/(16q)$ 条含 $q$ 个直积点的行，每行的速度由指定速度及最后坐标上某个 $4^{u_j}$ 组成。同行时刻为
$$
      \sum_{i\in I}\epsilon_i4^{-u_i},\qquad
      |I|=p,\quad j=\max I,\qquad
      |I\cap[1,k]|\ge\min(p,\pi k/2)\quad(k\in\mathcal K).
$$
同一给定方向的不同整条实直线两两不交，即使其最后坐标的速度不同也成立。时刻间距至少 $4^{-B_*}$。当 $v\ge2u_k,\ k\in\mathcal K$ 时，半径 $2^{-v}$ 的区间内时刻比例至多 $3\cdot2^{-\min(p,\pi k/2)}$。

**证明。** 先忽略四种数字的坐标。由 1234 第 2、3 节，活动普通位与对应时钟位全相同时可同时翻转。各组独立，每组自由的概率至少 $\pi$。带符号四进制展开唯一，故自由位由整条底线决定。由 (1) 和方差界，所有前缀的自由位数达标的底线覆盖至少四分之三的底点。

每线取最早的 $p$ 个自由位，固定其余位，以所选位全零为起点。最后坐标取整数初值 $[0,4^{B_*})$，速度 $4^{u_j}$。增量为小于 $4^{B_*}$ 的非负整数。两条提升实线相交时必来自同一底层实线，故截止位相同。两起点的时钟差仅来自尾数，乘最后速度后绝对值至多 $1/3$，又是整数。因此尾数和最后初值都相同。这样得到的互不相交的行覆盖至少八分之三的点。间距及区间比例由固定第 $k$ 位以后的数字得到。

现对每条已选行独立计数，恢复四种数字的坐标，起点在各自数字直积内均匀取值。对一个活动坐标，将所有预留位置并成极大连续段。令 $m_I$ 为某段 $I$ 中全部 $p$ 个已选时刻位都取一时的增量项数，按重数计。则
$$
                     \sum_I m_I\le pl\le p^2.
$$
一段内的最大增量除以该段容量至多 $m_I4^{-b}$，故由均匀性及 (1)，至少一半起点在所有段中都不会越界。增量非负，每个所选时刻也都可用。若两条扩充线相交，投影到已选行即知是同一提升线。再由活动时钟唯一确定交点的参数，新增坐标依照相同速度运动，故起点也相同。总行数至少为 $(3/8)(1/2)N/q$。$\square$

要点在于，允许进位的坐标在选完自由位后才参与计数。它们不会影响自由位的概率，所需上方余量也只取决于选中的 $p$ 个位置。

<a id="english"></a>

# Lifting free time digits with extra axes that allow carries

**Lemma.** Use the ordinary axes and record clocks of 1234. Ordinary places take independent digits zero or one in base four. Each clock has $m$ places $1\le u_1<\cdots<u_m\le B_*$ and takes all values $\sum\epsilon_i4^{-u_i}$. A prescribed base direction has one active clock of speed one and at most $d$ active ordinary axes of speeds $4^e$, with all $e-u_i$ reserved. The prescribed base directions are pairwise nonparallel.

Add axes taking all four digits on their reserved places. At most $a_0$ of these are active per direction, with nonnegative speeds
$$
                 \sum_{j=1}^{l}4^{f_j},\qquad l\le p .
$$
For every possible $f_j-u_i$ reserve that place and the $b$ places immediately above it, allowing overlap. Write $q=2^p,\ \pi=2^{-d}$ and suppose
$$
 \pi m\ge 2p,\qquad \sum_{k\in\mathcal K}\frac4{\pi k}\le\frac14,
                  \qquad a_0p^2 4^{-b}\le\frac12,                  \tag{1}
$$
where $\mathcal K\subseteq[1,m]\cap\mathbb Z$ includes $m$.

Finally add one common integer coordinate in $[0,2\cdot4^{B_*})$. Let $N$ be the full product size. Each prescribed direction admits at least $3N/(16q)$ rows of $q$ product points. The row velocity has the prescribed components and last component $4^{u_j}$ for some $j$. Times on a row are
$$
      \sum_{i\in I}\epsilon_i4^{-u_i},\qquad
      |I|=p,\quad j=\max I,\qquad
      |I\cap[1,k]|\ge\min(p,\pi k/2)\quad(k\in\mathcal K).
$$
Distinct real lines of the same prescribed direction are disjoint even when their last speeds differ. Time spacing is at least $4^{-B_*}$. For $v\ge2u_k,\ k\in\mathcal K$, any interval of radius $2^{-v}$ contains at most a fraction $3\cdot2^{-\min(p,\pi k/2)}$ of the times.

**Proof.** Ignore the four-digit axes first. By 1234, Sections 2–3, the active ordinary bits and their clock bit can flip together if they agree. These groups are independent and each is free with probability at least $\pi$. Uniqueness of signed base-four expansions makes the free positions intrinsic to a whole base line. By (1) and the variance bound, lines meeting all prefix requirements cover at least three quarters of the base points.

Use the first $p$ free positions, fixing the others and starting at zero on the selected positions. The last coordinate starts at an integer in $[0,4^{B_*})$ with speed $4^{u_j}$. Its increments are nonnegative integers below $4^{B_*}$. Intersecting lifted lines have the same base line and cutoff. The difference of starting clocks comes only from the suffix. Multiplied by the last speed it has absolute value at most $1/3$ and is integral. Thus the suffixes and last starting values agree. These disjoint rows cover at least three eighths of the product so far. Fixing the bits beyond position $k$ gives the spacing and interval assertions.

For each selected row now restore the four-digit axes with independent uniform starting values. On an active axis merge reserved places into maximal consecutive intervals. Let $m_I$ count with multiplicity the increment terms in interval $I$ when all selected bits are one. Then
$$
                     \sum_I m_I\le pl\le p^2.
$$
The maximum increment divided by interval capacity is at most $m_I4^{-b}$. By uniformity and (1), at least half the starts avoid overflow on all intervals. All selected times work since increments are nonnegative. Intersecting extended lines must project to the same lifted line. The active clock then forces the same time parameter and the added velocities agree, forcing equal starts. The row count is at least $(3/8)(1/2)N/q$. $\square$

The four-digit axes enter only after the free positions have been selected. They leave the probability of freedom unchanged, and the carry reserve depends only on the selected $p$ positions.
