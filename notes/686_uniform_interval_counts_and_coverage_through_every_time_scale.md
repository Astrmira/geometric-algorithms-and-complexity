# 686　所有二进层共用的短区间界和覆盖率

2026-12-19 · [English proof](#english) · [递归编号](685_two_injective_height_indices_from_recursive_binary_positions.md#main) · [一段高位](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#cover) · [四指标的斜率修正](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) · [应用](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)

<a id="main"></a>

## 1　时刻表

用 685 的记录，参数 $n$，允许任意整数 $4n\le p\le6n$，令 $q=2^p$。给每条记录 $\nu$ 一个 $q$ 元时刻表 $D_\nu\subset[0,1)$。底层取 $2^{-p}[2^p]_0$。其余层先取子记录在参数 $d$、位数 $6d$ 的时刻表 $D_{\nu'}$，再令
$$
      D_\nu=D_{\nu'}+2^{-P-16n}[2^{p-6d}]_0 .                    \tag{1}
$$
这是两个集合的逐项和。子时刻用至多 $O(G+d)=o(n)$ 位小数，所以新的一段与子时刻数位分离。时刻仍为小于一的非负数，组合唯一。非底层最小间距至少 $2^{-2g(n)}$，因为 $P+16n\le g(n)+16n\le2g(n)$。底层用 $p\le6n$ 位，故小数位数的归纳界成立。

对整数 $j\ge0$ 定义
$$
    M_{n,p}(j)=2^{-p}\max_{\nu}\sup_{x\in\mathbb R}
           |D_\nu\cap[x-2^{-j},x+2^{-j}]|,
$$
其中 $\nu$ 遍历本层记录。

**引理 1。** 递归深度任意时，均有
$$
                      \sum_{j=0}^{64(g(n)+n)}M_{n,p}(j)=O(1).     \tag{2}
$$
**证明。** 底层由 $M_{n,p}(j)\le 2^{1-j}+2^{-p}$ 得到。固定 (1) 的末段，前 $64(G+d)+1$ 项分别不超过子层相应项。其后每个区间在固定末段时至多容纳一个子时刻，故比例至多 $2^{-6d}$。新费用至多 $O(n^2)2^{-6d}=O(n^{-4})$。沿严格递减的整数参数求和有绝对界。这里每个 $j$ 都允许重新选择最密的记录和最密的区间。$\square$

<a id="digits"></a>

## 2　为多种速度共同保留位置

置 $w=\lceil g(n)^{1/16}\rceil$。普通坐标的非零速度为 $2^e$，其中
$$
 e\in\{a,b,c,z,t,2a-t,2b-t,2c-t\}
              \cup\{t-j:0\le j\le32w,\ j\in\mathbb Z\}.          \tag{3}
$$
每个时刻是若干段的和，每段形如 $2^l[2^\sigma]_0$，$l$ 为整数，$\sigma$ 为正整数。对速度指数 $e$，给此段保留 $[l+e,l+e+2\sigma)$ 的整数位置。允许负位置。

**引理 2。** 可给每层一套至多 $Cn$ 个整数位置 $\mathcal I_n$，同时容纳该层所有记录、所有 $p$ 和 (3) 的全部保留段。位置绝对值至多 $C(g(n)+n)$。对一条记录的一个速度，各段两两分离。

**证明。** 底层取 $[-100n,100n)$ 即可。其余层的 (3) 可写成 $P+\theta+e'$，$e'$ 取子层前八个指数之一。对末一族用 $e'=t'$、$\theta=-j$。对前八个指数，$\theta$ 取零或 685 式 (2) 中相应偏移或其两倍。固定 $r$ 后本层所有 $\theta$ 至多 $1+7m+32w$ 种，绝对值至多 $4W+32w$。由于 $w\le 2n^{1/8}=o(m)$，足够大的 $n_0$ 保证种数至多 $16m$。

取 $[-2048n,2048n)$，再并上各 $P+\theta+\mathcal I_d$。新低段起于 $e-P-16n$，长度至多 $12n$，由 $W\le256n$ 和 $|e'|\le O(G)$ 落在首区间。高段全部在对应的子层平移内。由归纳，
$$
    |\mathcal I_n|\le4096n+16km\,Cd\le4096n+Cn/4 .
$$
取足够大的绝对常数 $C$。位置绝对值界也成立，因为 $P\le g(n)$，子层界 $C(G+d)=o(n)$。先固定 $C$ 再取 $n_0$ 即可。

对同一记录和速度，低段右端至多 $e-P-4n$，高段左端至少 $e-|e'|-C(G+d)=e-o(n)$。不同记录可以反复使用同一位置。$\square$

<a id="cover"></a>

## 3　覆盖率不随深度消失

在 $O(h)$ 个普通坐标中，每个方向只用 (3) 的速度运动至多 $J_0$ 个，其余静止。另给每条记录 $\nu$ 一个时钟坐标，取值 $D_\nu$，该记录的方向只在自己的时钟中速度为一。假设速度向量互异。取 $h=2^n$，普通坐标数补到 $\Theta(h)$。各普通坐标在 $\mathcal I_n$ 上独立取所有比特，所有时钟独立。得 $N$ 个标号，
$$
       \log_2 N=\Theta(hn)+p\,g(n)=\Theta(hn).
$$
必要时在底层和非底层都保留上述首区间。

给每个活动普通坐标的每个保留段加 [682 §3](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#cover) 的允许偏移。时钟恢复时刻，逐段相减恢复各偏移，同方向各列在不同直线上。每个活动坐标的各段可取比例乘积至少
$$
                    \prod_{\text{本列各段}}(1-2^{-\sigma}).
$$
在参数 $n_i$ 处，非底层 $\sigma\ge4n_i-6\lceil\log_2 n_i\rceil\ge2n_i$，底层也有 $\sigma\ge2n_i$。因此所有方向均有至少
$$
                \delta N,\qquad
                \delta=\left(\prod_{l=1}^{\infty}(1-2^{-2l})\right)^{J_0}>0
$$
个标号被完整列覆盖。时钟本身可直接作为线性形式的一项，系数随记录取，不增加活动的普通坐标数。

<a id="english"></a>

## English proof

Use the records of [685](685_two_injective_height_indices_from_recursive_binary_positions.md#english), parameter $n$, any integer $4n\le p\le6n$ and $q=2^p$. For the base record take $D_\nu=2^{-p}[2^p]_0$. Otherwise take the child's time set with $6d$ bits and put
$$
                    D_\nu=D_{\nu'}+2^{-P-16n}[2^{p-6d}]_0 .
$$
Child times have $O(G+d)=o(n)$ fractional bits. The new block is disjoint from them, giving $q$ times in $[0,1)$. At a nonbase level their spacing is at least $2^{-2g(n)}$ since $P+16n\le2g(n)$. At the base there are at most $6n$ fractional bits, completing the induction.

Write $M_{n,p}(j)$ for the maximum fraction of times in a closed interval of radius $2^{-j}$, over all records and centres. Uniformly in recursion depth,
$$
                       \sum_{j=0}^{64(g(n)+n)}M_{n,p}(j)=O(1).
$$
At the base use $2^{1-j}+2^{-p}$. At higher levels fix the new low block. Through $j=64(G+d)$ each fraction is bounded by the corresponding child maximum. Later an interval contains at most one child time for each fixed low block, giving fraction at most $2^{-6d}$. The additional cost is $O(n^2)2^{-6d}=O(n^{-4})$, summable over strictly decreasing integer parameters. The maximum may change records at each radius.

Put $w=\lceil g(n)^{1/16}\rceil$. Allow nonzero ordinary velocities $2^e$ with
$$
 e\in\{a,b,c,z,t,2a-t,2b-t,2c-t\}\cup\{t-j:0\le j\le32w,\ j\in\mathbb Z\}.
$$
For each time block $2^l[2^\sigma]_0$ reserve the integer positions $[l+e,l+e+2\sigma)$. All reservations fit in one set $\mathcal I_n$ of size at most $Cn$, with absolute positions at most $C(g(n)+n)$. For one record and one speed its blocks are disjoint.

Indeed, take $[-100n,100n)$ at the base. At higher levels write $e=P+\theta+e'$ with $e'$ one of the first eight child exponents. For the last family take $e'=t'$ and $\theta=-j$. For the first eight use the corresponding outer offsets or doubles. For each $r$ there are at most $1+7m+32w\le16m$ offsets of magnitude at most $4W+32w$, since $w\le2n^{1/8}=o(m)$. Take $[-2048n,2048n)$ together with all $P+\theta+\mathcal I_d$. The new low block starts at $e-P-16n$ and has length at most $12n$, so lies in the initial interval. The size bound follows from $4096n+16km\,Cd\le4096n+Cn/4$. The bound on positions follows from $P\le g(n)$ and $C(G+d)=o(n)$, fixing $C$ before the cutoff. The low block ends at or below $e-P-4n$ and the higher blocks start at or above $e-|e'|-C(G+d)=e-o(n)$.

Take $\Theta(h)$ ordinary coordinates for $h=2^n$, adding stationary coordinates as needed, with at most a fixed $J_0$ moving per direction. Use one clock with values $D_\nu$ per record, only its own clock moving at speed one. Assume distinct velocity vectors. The product of all ordinary bit sets and all clocks has $\log_2 N=\Theta(hn)+p\,g(n)=\Theta(hn)$. Use the offsets of [682 §3](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#cover) on every reserved block. The clock recovers the time, then subtraction recovers all offsets. Distinct rows in the same direction use different lines. Each active coordinate covers a fraction at least $\prod(1-2^{-\sigma})$ over its blocks. At parameter $n_i$ the block size is at least $4n_i-6\lceil\log_2 n_i\rceil\ge2n_i$ off the base, and also at least $2n_i$ at the base. Thus the coverage fraction is at least $(\prod_{l\ge1}(1-2^{-2l}))^{J_0}>0$, uniformly in depth. Clock coordinates can themselves carry record-dependent coefficients in linear forms.
