# 1781　轮换与二元熵给出的平面弱网下界

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [轮换表](1780_rotating_the_large_slot_at_the_root_of_a_cubic.md#main) · [整数压缩](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [区间合并](1777_a_long_first_interval_for_all_tagged_carries.md#main) · [平面构造](1778_a_fifth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [有理区间核验](../experiments/handbook_20261223/rotating_truncated_cube.py) · [English proof](#english)

<a id="main"></a>

令 $X=\log_2\log_2R$，$\beta_G$ 为 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的临界值，沿用 1780 的符号。置
$$
 \begin{aligned}
      \xi_1&=1+\frac{13\beta_G}{12}+\frac{-r\ln r-(1-r)\ln(1-r)}{\ln\tau},
                       &4.64951577&<\xi_1<4.64951578,\\
      G(R)&=\frac{(\log_2R)^4}{X^{\beta_G}(\ln X)^{\xi_1}(\ln\ln X)^4}.
 \end{aligned}
$$
**定理。** 对充分大的 $R$ 及一般平面凸集，
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})
                            \quad (b_*\ge C\log_2 R).}               \tag{1}
$$
两式都允许实刺点并可取无三点共线的样本，第二式限制样本为 $[-2^{b_*},2^{b_*}]^2$ 内的整数点。特别地，可以把 $G$ 分母中除 $X^{\beta_G}$ 之外的因子合并成较弱的 $(\ln X)^{4.65}$。

## 1　只有一个截断盒时的压缩

取
$$
                  n=\left\lceil
           \frac{\ln X+\delta\ln\ln X+C_9}{D_0}\right\rceil,
           \qquad \pi=2^{-24},\quad X\le p\le12X .
$$
用 1780 的表。由 (1) 及 $0.6031<\delta<0.6032$，取足够大的常数 $C_9$ 有 $M\asymp X,\ M\ge24X/\pi$，且
$$
                       J^4/S\lesssim X^{\beta_G}(\ln X)^{\xi_1} .   \tag{2}
$$
这里 $\xi_1=1+\alpha/\ln\tau+\beta_G\delta$，代入 1779 的二元熵式即得。区间端点由 $\tau\in(1.52137970680456,1.52137970680457)$ 以及 1766 的有理对数界给出。

采用 1772 的 $P_i,d_i,H_i,D_i$。前层每个核心只有 $m_i$ 个坐标。其码差仍在 $[-5,5]$，且 $S_i/R_i=D_{m_i}\ge2^{m_i}$ 对充分大的起始常数成立。对给定核心，距离不足 $m_i/10$ 的其它码数至多
$$
    \sum_{h\le m_i/10}\binom{m_i}{h}5^h
       \le (m_i+1)(50 e_{\rm nat})^{m_i/10}=o(2^{m_i})
$$
且比值指数小。因此该篇式 (5) 的平均单点概率仍为 $O(C_0d_i/H_i)$，方差界也保持。各层 $S_i/R_i$ 的下界足以使 $D_iR_i\le H_i/100$。末层的核心和私有量仍小于末层记录数，且 $M^2=o(H_s)$。由该篇第 2 节的最高差层计数，可保留 $S'\ge S/2$ 条记录，两码各自单射，并得到 (3) 的全部时刻组，$B_*=256H_s\asymp S'$。

## 2　把所有标记段一起放入负号区间

取 1773 的二进标记。注意一般不再有 $b_{jk}\le T_j$。这里只需
$$
          b_j^*=\max_k b_{jk}=O(N_j\ln N_j),\quad
             N_j=\log_2(D_{j+1}/D_j),\qquad
                           \sum_j b_j^*/R_j=O(1).                   \tag{3}
$$
首段 $N_1=O(\ln n)$ 且 $R_1=n^2$。中段 $N_j=O(m_j)$ 且 $R_j=(j+1)^2 m_j^2$。末段 $N_s=O(e^{0.185n})$ 且 $R_s\ge e^n$。这证明 (3)，各段长度至少七。

取 $L=\lceil C_{10}\log_2 n\rceil$，时钟位为 $1,\ldots,L$ 及全部前缀组。每个单项速度仍只需 $O(J(L+s))$ 个位置。带标记速度固定一个前缀长度时，同时把所有负号区间下端各延长 $b_j^*$，可包含全部标记段。第一层还将上端延长 $\lceil\log_4(1000p^2)\rceil=O(n)$。对最前面 $L$ 个时刻位，把原位的首层区间下端再延长 $L$ 即可。由 $D_1=1$，上述延长按整数精确覆盖所需位置。每个前缀中相对于 $\prod R_j$ 的区间因子至多
$$
 \left(1+\frac{O(n)+L}{R_1}\right)
        \prod_j\left(1+\frac{2T_j+b_j^*}{R_j}\right)=O(1)
$$
由 (3) 及 $\sum T_j/R_j=O(1)$ 即得。故合计只需 $O(J\ln n)$ 个位置。

每条记录的候选时刻位数为 $M+o(X)$，因最后一组以前共 $O(L+s e^{0.25n})=o(X)$。1777 的前缀选择和区间比例证明仍有效。具体地，$2\le i\le g$ 时以 1780 式 (2) 得
$$
 H_i\le n^2 e^{O(m_i)},\qquad
      |\mathcal T_{i-1}|\gtrsim m_i e^{2i/3}.
$$
前段位数 $L$ 吸收 $n^2$，其余可按 $i$ 求和。最后 $|\mathcal T_g|\gtrsim e^{0.23n}$ 而 $\ln H_s=O(e^{0.185n})$。故每个固定 $C'$ 下仍有 $\sum_{v=0}^{\lfloor C' B_*\rfloor}\mu(v)=O_{C'}(1)$。

## 3　转入平面

取
$$
 W=\left\lceil C_{11}
         (S' X^{\beta_G}(\ln X)^{\xi_1}(\ln\ln X)^4)^{1/4}\right\rceil .
$$
由 (2)，$C_{11}$ 足够大时可放下 $O(J\ln n)$ 个位置。又 $\ln S=o(X)$ 且 $W=o(B_*)$。由 1776 逐线选位，给 24 个单项速度和四个带标记速度选行。时钟数、末坐标、同给定方向实线不交性及两码计数完全满足 1778 的证明。于是同取 $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$，在相邻规模间夹住 $R$，得 $q\asymp(\log_2R)^4 S'/W^4\asymp G(R)$。以 $O(q)$ 位投影并作分离副本即得 (1)，有限位预算按 1775 第 2 节缩小。$\square$

<a id="english"></a>

# Rotation and a binary entropy cost in the planar weak net lower bound

Let $X=\log_2\log_2 R$, take the critical value $\beta_G$ of 1766, and use the notation of 1780. Put
$$
 \begin{aligned}
      \xi_1&=1+\frac{13\beta_G}{12}+\frac{-r\ln r-(1-r)\ln(1-r)}{\ln\tau},
                       &4.64951577&<\xi_1<4.64951578,\\
      G(R)&=\frac{(\log_2R)^4}{X^{\beta_G}(\ln X)^{\xi_1}(\ln\ln X)^4}.
 \end{aligned}
$$
**Theorem.** For sufficiently large $R$ and arbitrary planar convex sets,
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})
                            \quad (b_*\ge C\log_2 R).}               \tag{1}
$$
Real piercing points and general position samples are allowed. The second bound restricts the sample to integer points in $[-2^{b_*},2^{b_*}]^2$. In particular one can weaken the factors in the denominator beyond $X^{\beta_G}$ to $(\ln X)^{4.65}$.

## 1. Compression with just one truncated cube

Choose
$$
                  n=\left\lceil
           \frac{\ln X+\delta\ln\ln X+C_9}{D_0}\right\rceil,
           \qquad \pi=2^{-24},\quad X\le p\le12X .
$$
Apply 1780. By its (1) and $0.6031<\delta<0.6032$, a sufficiently large constant $C_9$ gives $M\asymp X,\ M\ge24X/\pi$ and
$$
                       J^4/S\lesssim X^{\beta_G}(\ln X)^{\xi_1} .   \tag{2}
$$
Indeed $\xi_1=1+\alpha/\ln\tau+\beta_G\delta$, yielding the stated entropy formula by 1779. The numerical interval follows from $\tau\in(1.52137970680456,1.52137970680457)$ and the rational log bounds of 1766.

Take $P_i,d_i,H_i,D_i$ of 1772. Each earlier core has only $m_i$ coordinates. Its code differences lie in $[-5,5]$ and $S_i/R_i=D_{m_i}\ge2^{m_i}$ for a sufficiently large initial constant. For a fixed core the number of other codes at distance below $m_i/10$ is at most
$$
    \sum_{h\le m_i/10}\binom{m_i}{h}5^h
       \le (m_i+1)(50 e_{\rm nat})^{m_i/10}=o(2^{m_i})
$$
with exponentially small ratio. Thus the average atom bound in 1772 (5) remains $O(C_0d_i/H_i)$ and the variance estimate still holds. The lower bounds on $S_i/R_i$ ensure $D_iR_i\le H_i/100$. At the last level all core and private entries remain below the level record count in absolute value, and $M^2=o(H_s)$. The highest differing level argument in 1772, Section 2, retains $S'\ge S/2$ records with both codes injective and all the time groups in its (3), with $B_*=256H_s\asymp S'$.

## 2. Accommodating all tag blocks together

Use the binary tag of 1773. In general $b_{jk}\le T_j$ need no longer hold. It suffices that
$$
          b_j^*=\max_k b_{jk}=O(N_j\ln N_j),\quad
             N_j=\log_2(D_{j+1}/D_j),\qquad
                           \sum_j b_j^*/R_j=O(1).                   \tag{3}
$$
The first block has $N_1=O(\ln n)$ and $R_1=n^2$. Intermediate blocks have $N_j=O(m_j)$ and $R_j=(j+1)^2m_j^2$. The last one has $N_s=O(e^{0.185n})$ and $R_s\ge e^n$. This proves (3) and all widths are at least seven.

Take $L=\lceil C_{10}\log_2 n\rceil$ and clock places $1,\ldots,L$ followed by all prefix groups. Each monomial speed uses $O(J(L+s))$ places. For the tagged speed at a fixed prefix length, extend the lower ends of all negative intervals by their respective $b_j^*$ simultaneously. At the first level extend the upper end by $\lceil\log_4(1000p^2)\rceil=O(n)$ as well. For the first $L$ clock places extend the unshifted first interval downwards by another $L$. Since $D_1=1$ this covers all required integers. For each prefix the interval factor relative to $\prod R_j$ is at most
$$
 \left(1+\frac{O(n)+L}{R_1}\right)
        \prod_j\left(1+\frac{2T_j+b_j^*}{R_j}\right)=O(1)
$$
by (3) and $\sum T_j/R_j=O(1)$. Thus $O(J\ln n)$ places suffice altogether.

Each clock has $M+o(X)$ candidate places since the groups before the last use $O(L+s e^{0.25n})=o(X)$. The choice of prefixes and interval mass proof of 1777 still apply. In detail, for $2\le i\le g$, 1780 (2) gives
$$
 H_i\le n^2 e^{O(m_i)},\qquad
      |\mathcal T_{i-1}|\gtrsim m_i e^{2i/3}.
$$
The first $L$ bits absorb $n^2$, leaving a summable bound over $i$. Finally $|\mathcal T_g|\gtrsim e^{0.23n}$ while $\ln H_s=O(e^{0.185n})$. Thus $\sum_{v=0}^{\lfloor C' B_*\rfloor}\mu(v)=O_{C'}(1)$ for every fixed $C'$.

## 3. Transfer to the plane

Take
$$
 W=\left\lceil C_{11}
         (S' X^{\beta_G}(\ln X)^{\xi_1}(\ln\ln X)^4)^{1/4}\right\rceil .
$$
By (2) a sufficiently large $C_{11}$ accommodates $O(J\ln n)$ places. We have $\ln S=o(X)$ and $W=o(B_*)$. Use 1776 to select rows for the 24 monomial and four tagged speeds. The clock count, last coordinate, disjointness of real lines per prescribed direction and the two code counts meet all requirements of the proof of 1778. Taking $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$ and bracketing $R$ between consecutive sizes gives $q\asymp(\log_2R)^4 S'/W^4\asymp G(R)$. Project with $O(q)$ bits and take separated copies for (1), reducing the bit budget by 1775, Section 2. $\square$
