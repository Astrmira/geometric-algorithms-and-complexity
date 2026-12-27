# 1777　把带标记轴的全部进位放进首层长区间

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [分层表](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) · [压缩](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [标记](1773_a_binary_slope_tag_with_at_most_two_records_per_adjusted_height.md#main) · [逐线选位](1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md#main) · [English proof](#english)

<a id="main"></a>

在 1771 的表中只把 $R_1$ 改为 $n^2$，其它层的 $R_i$ 及所有 $T_i$ 不动。第一层的区间读数因此有一段长为 $n^2$、步长为一的负号位置。各组重新按 1771 第 3 节补齐。记 $X\le p\le12X$，假设 $n\asymp\ln X$，$e^{0.22n}=o(X/\ln n)$，$M\asymp X$ 且 $M\ge24X/\pi$，其中 $\pi=2^{-24}$。稍后给出满足这些要求的 $n$。

**命题。** 保留 1771 式 (1) 及 1772 的 $S'\ge S/2,\ B_*=256H_s\asymp S'$，能给每条记录取 $m\asymp X$ 个候选时刻位，满足下列性质。

1. 对 1774 的普通单项速度 $4^e$，全部 $e-u$ 合计用 $O(J\ln n)$ 个位置。
2. 对带标记的 $r(F)4^a$，对所有候选时刻位 $u$，为速度每项所需的 $a-u-D_jb_{jk}$ **连同上方 $b=\lceil\log_4(1000p^2)\rceil$ 位**，合计只用 $O(J(\ln n)^2)$ 个位置。
3. 取适当的前缀长度集合，使 1776 的条件成立。所选每行有 $q=2^p$ 个时刻，间距至少 $4^{-B_*}$。令 $\mu(v)$ 为所有行的半径 $2^{-v}$ 区间内最大比例，则对每个固定的 $C$，
$$
                         \sum_{v=0}^{\lfloor C B_*\rfloor}\mu(v)=O_C(1).
$$

## 1　首层的改动

$T_1$ 为有界整数，故最终 $R_1\ge4T_1$。在 1771 第 3、4 节中 $\sum T_i/R_i$ 仍然有界，$R_*=\prod R_i$ 在费用中完全消去。重算私有坐标后该篇式 (1) 不变。现在 $\ln S_1=2\ln n+O(1)$，$\ln S_i\asymp m_i$ 对 $i\ge2$ 不变，$\ln S=O(e^{0.167n})$。这里 $m_i$ 沿用该篇的块大小。

用 1772 的 $H_i,D_i$。其式 (2) 仍成立，因为每层 $S_i/R_i$ 仍至少为三个核心块大小的乘积。所有核心差值计数都只用核心大小。对最高差层 $i$ 的求和仍是 $O(P_i d_i/H_i)$，其中 $P_i=\prod_{j\le i}S_j$。末层模素数仍远大于 $M^2$。所以保持两码单射和时刻位组 $\mathcal T_i$ 的全部结论。现在 $N_1=\log_2 D_2=O(\ln n)$，对 $i\ge2$ 仍有 $N_i\asymp m_i$。由 1773 的公式，首段标记在
$$
         1\le b_{1k}=O(\ln n\,\ln\ln n)\le R_1
$$
内，余下各段仍有 $b_{jk}\le T_j$。各段长度至少七，1773 的重数证明原样成立。

## 2　将相邻的进位位置合并计数

取 $L=\lceil C_5\log_2 n\rceil$，其中 $C_5$ 足够大。时钟位置为 $1,\ldots,L$ 及所有 $\mathcal T_i$，顺序不交，因为 $H_1\asymp n^2$。有
$$
                   m=L+\sum_i|\mathcal T_i|\sim M.
$$
对普通单项速度，前 $L$ 个位置各花 $O(J)$，其余每层花 $O(J)$，共 $O((L+s)J)$。

对带标记的速度，固定时刻位所在的一组及标记段 $j$。前 $L$ 个位置可逐个算作一组。先按 1772 式 (4) 计数，允许在第 $j$ 个负号区间中再减去 $D_j$ 乘上 $[0,R_j]$ 中任一整数。其值数至多增一个常数因子。该步对 $j=1$ 也成立，平移后原有的区间长度上界为 $R_1+2T_1$。现在要再加上 $[0,b]$ 中任一整数，因 $D_1=1$，只需继续延长首层区间。由于 $b=O(n)\le R_1$，该步仍只花常数倍。这个上界取自压缩前各区间的完整选择，不要求删去冲突后留下的记录覆盖连续区间。合计
$$
                 O(Js(L+s))=O(J(\ln n)^2)
$$
个位置，全部有绝对值 $O(B_*)$。

## 3　前缀与区间比例

在 $[1,L]$ 中从充分大的固定二幂 $k_0$ 起取所有二幂作指定前缀长度，另取 $L$ 以及每个 $\mathcal T_i$ 末尾的总长度。前一组在 1776 式 (1) 中的倒数和可以任意小，其余至多 $4(s+1)/(\pi L)$。固定足够大的 $C_5$ 可使总和至多 $1/4$。另有 $\pi m\ge2p$ 及 $4p^24^{-b}<1/2$，可用该引理。

对 $v\le2L$，当 $v\ge2k_0$ 时用 $v/4< k\le v/2$ 的二幂前缀，得 $\mu(v)\le3\cdot2^{-\pi v/8}$。对 $2L\le v<16H_1$ 用 $L$，总贡献至多 $48H_1 2^{-\pi L/2}=O(1)$。其后在 $16H_{i-1}\le v<16H_i$ 用上一层末尾，末层的右端可改为任意固定倍 $H_s$。末层以前的前缀长度为 $o(X)$，故此时
$$
                 \mu(v)\le 3\cdot 2^{-\pi(L+|\mathcal T_{i-1}|)/2}.
$$
对 $2\le i<s$，$H_i\le n^2\exp(O(m_i))$，而 1772 第 3 节给出 $|\mathcal T_{i-1}|\gtrsim m_i e^{2i}$，常数与 $n$ 无关。先由 $2^{-\pi L/2}$ 吸收 $n^2$，余下按 $i$ 可求和。最后 $|\mathcal T_{s-1}|\ge e^{0.22n}$ 而 $\ln H_s=O(e^{0.167n})$，故末层贡献也有界。$\square$

<a id="english"></a>

# A long first interval for all tagged carries

In 1771 change only $R_1$ to $n^2$, preserving the other interval lengths and all $T_i$. The first level now has a unit-step negative interval of length $n^2$. Rebalance by 1771, Section 3. Suppose $X\le p\le12X$, $n\asymp\ln X$, $e^{0.22n}=o(X/\ln n)$, $M\asymp X$ and $M\ge24X/\pi$ for $\pi=2^{-24}$. The next note gives such a choice of $n$.

**Proposition.** Keep 1771 (1) and the bounds $S'\ge S/2,\ B_*=256H_s\asymp S'$ from 1772. Each record admits $m\asymp X$ candidate time places with the following properties.

1. All $e-u$ for ordinary monomial speeds $4^e$ of 1774 together use $O(J\ln n)$ places.
2. For the tagged speed $r(F)4^a$, all $a-u-D_jb_{jk}$ over all time candidates and tag terms, **including $b=\lceil\log_4(1000p^2)\rceil$ places above each**, use only $O(J(\ln n)^2)$ places.
3. There is a prefix family satisfying 1776. Each selected row has $q=2^p$ times of spacing at least $4^{-B_*}$. If $\mu(v)$ is the maximum fraction in an interval of radius $2^{-v}$ over all rows, then for fixed $C$,
$$
                    \sum_{v=0}^{\lfloor C B_*\rfloor}\mu(v)=O_C(1).
$$

## 1. Changing the first level

Since $T_1$ is bounded, eventually $R_1\ge4T_1$. In 1771, Sections 3–4, $\sum T_i/R_i$ remains bounded and $R_*=\prod R_i$ cancels in the cost. Recomputing the private coordinates gives the same (1) there. Now $\ln S_1=2\ln n+O(1)$, with $\ln S_i\asymp m_i$ for $i\ge2$ and $\ln S=O(e^{0.167n})$. Here $m_i$ are the block sizes of 1771.

Use $H_i,D_i$ of 1772. Its (2) still holds since $S_i/R_i$ has not decreased at the early levels and the core bound still holds at the last one. The core difference counts use only the core sizes. The sum for highest differing level $i$ remains $O(P_i d_i/H_i)$ where $P_i=\prod_{j\le i}S_j$. The last prime is still much larger than $M^2$. This preserves both injective codes and the time groups $\mathcal T_i$. Now $N_1=\log_2 D_2=O(\ln n)$ while $N_i\asymp m_i$ for $i\ge2$. By the formula in 1773 the first tag block has
$$
                  1\le b_{1k}=O(\ln n\,\ln\ln n)\le R_1.
$$
All other blocks still have $b_{jk}\le T_j$. The widths are at least seven, so the multiplicity proof in 1773 applies.

## 2. Counting adjacent reserves together

Let $L=\lceil C_5\log_2 n\rceil$ for a large constant $C_5$. Use $1,\ldots,L$ and all $\mathcal T_i$, disjoint and ordered since $H_1\asymp n^2$. Then
$$
                      m=L+\sum_i|\mathcal T_i|\sim M.
$$
For ordinary monomials each of the first $L$ places costs $O(J)$, and each further group costs $O(J)$, totaling $O((L+s)J)$.

For tagged speeds fix the time group and the tag block $j$, treating each of the first $L$ places as a group. In the count in 1772 (4) allow the negative interval at $j$ to be extended by subtracting any integer in $[0,R_j]$ times $D_j$. This costs a constant factor, including for $j=1$ where the translated interval originally has length at most $R_1+2T_1$. Adding any integer in $[0,b]$ only extends the first interval since $D_1=1$. This also costs a constant factor because $b=O(n)\le R_1$. The count uses all interval choices before deletion, so retained records need not fill any interval. The total is
$$
                    O(Js(L+s))=O(J(\ln n)^2)
$$
places, all of magnitude $O(B_*)$.

## 3. Prefixes and interval masses

Among lengths up to $L$ use all powers of two starting from a large fixed power $k_0$. Also use $L$ and the cumulative length at the end of every $\mathcal T_i$. The powers contribute arbitrarily little to the reciprocal sum in 1776 (1) and the rest contribute at most $4(s+1)/(\pi L)$. A large fixed $C_5$ makes the total at most $1/4$. We have $\pi m\ge2p$ and $4p^24^{-b}<1/2$ as well.

For $2k_0\le v\le2L$ use a dyadic length $v/4<k\le v/2$, giving $\mu(v)\le3\cdot2^{-\pi v/8}$. For $2L\le v<16H_1$ use $L$, with total contribution at most $48H_1 2^{-\pi L/2}=O(1)$. On $16H_{i-1}\le v<16H_i$ use the previous group endpoint, extending the last range to any fixed multiple of $H_s$. All prefixes before the final group have length $o(X)$, so
$$
                  \mu(v)\le3\cdot 2^{-\pi(L+|\mathcal T_{i-1}|)/2}.
$$
For $2\le i<s$, $H_i\le n^2\exp(O(m_i))$ while 1772, Section 3, gives $|\mathcal T_{i-1}|\gtrsim m_i e^{2i}$ with constants independent of $n$. The factor $2^{-\pi L/2}$ absorbs $n^2$ and the rest is summable over $i$. Finally $|\mathcal T_{s-1}|\ge e^{0.22n}$ while $\ln H_s=O(e^{0.167n})$, so the final contribution is bounded. $\square$
