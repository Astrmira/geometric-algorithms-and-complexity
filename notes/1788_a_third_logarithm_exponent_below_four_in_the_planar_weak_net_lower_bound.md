# 1788　平面一般凸集弱网下界的三重对数幂次低于四

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [前缀表](1787_rotating_the_translation_law_at_a_growth_factor_of_57_over_25.md#main) · [分层压缩](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [二进标记](1773_a_binary_slope_tag_with_at_most_two_records_per_adjusted_height.md#main) · [逐线选位](1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md#main) · [平面计数](1778_a_fifth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [核验](../experiments/handbook_20261223/triangular_hashes_and_rotating_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

设 $X=\log_2\log_2 R$。用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的 $\beta_G$ 和 1787 的 $r,\tau,\Delta$，记
$$
 \begin{aligned}
 \mathcal E &= -r\ln r-(1-r)\ln(1-r),\\
 \xi_2 &=1+13\beta_G/12+\mathcal E/\ln\tau
                              &&\in(3.8897728376,3.8897728377),\\
 \xi_3 &=3+\Delta\mathcal E   &&\in(3.8137668390,3.8137668391),\\
 \Psi(X)&=X^{\beta_G}(\ln X)^{\xi_2}
             (\ln\ln X)^{\xi_3}(\ln\ln\ln X)^{\xi_3-3},\qquad
 G(R)=\frac{(\log_2 R)^4}{\Psi(X)} .
 \end{aligned}
$$
**定理。** 对充分大的 $R$ 和一般平面凸集，
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})
                             \quad (b_*\ge C\log_2 R).}              \tag{1}
$$
可用无三点共线的样本，第二式还要求样本是 $[-2^{b_*},2^{b_*}]^2$ 中的整数点。两式均允许任意实刺点。一个较简的推论是
$$
                  f_2(R)=\Omega\!\left(
           \frac{R(\log_2 R)^4}{X^{\beta_G}(\ln X)^{3.89}}\right).
$$

## 1　选层数

用 1787 式 (1)，令 $g_*(n)=\ln n/\ln\tau+\Delta\ln(\ln n\,\ln\ln n)$，取充分大范围内首个满足
$$
                    n^{-13/12}e^{nD_0+g_*(n)\chi/3}\ge C_0 X
$$
的整数 $n$。左端相邻比趋于 $e^{D_0}>1$，且 $g=g_*+O(1)$。对充分大的常数 $C_0$，有 $n\asymp\ln X,\ M\asymp X,\ M\ge24X/\pi$，其中 $\pi=2^{-24}$。代回费用，由 $\alpha_*-\beta_G\chi/3=\mathcal E$ 得
$$
 \frac{J^4}S\lesssim X^{\beta_G}
                  n^{1+13\beta_G/12}e^{g\mathcal E}(\ln n)^3
                 \asymp\Psi(X).                                    \tag{2}
$$

## 2　只用全长单射作整数压缩

第 $i$ 层除区间外的坐标统称核心。取
$$
 H_i=\lceil n^2 e^{C_1 m_i}\rceil\ (1\le i\le g),\qquad H_s=C_2 S,
       \qquad D_1=1,\quad D_{i+1}=2^{\lceil\log_2(64H_i)\rceil}.
$$
常数 $C_1,C_2$ 取充分大的固定整数。由 $m_{i+1}\gtrsim m_i^{3/2}$、$\ln S\asymp m_+$ 和 $x_g<0.15n,\ \ln m_+>0.24n$ 得
$$
                   H_{i+1}\ge100H_i,\qquad D_iR_i\le H_i/100.         \tag{3}
$$
每层区间乘 $D_i$。前层核心独立地用整数线性型，系数独立均匀取自 $[-\lfloor H_i/m_i^2\rfloor,\lfloor H_i/m_i^2\rfloor]$ 的整数。每槽和每个平移的本层核心向量的 $\ell_1$ 范数为 $O(m_i)$，因高斯坐标只在 $i\ge i_0$ 出现，此时 $m_i\ge n^{\ln\ln n}$，而这部分至多有 $n$ 项，单项为 $O(n^{3/2})$。故像绝对值至多 $H_i$。任一非零向量差映到指定整数的概率为 $O(m_i^2/H_i)$，只需最后揭示一个非零系数对应的随机量。

末层核心用模素数 $p_*\in[H_s,2H_s]$ 的独立均匀线性型，每个槽和平移单独用 $[0,p_*)$ 中的代表。每个非零核心码差在模 $p_*$ 后仍非零，因为各坐标为 $O(1),O(n^{3/2})$ 或 $O(J)$，且 $J^4/S\le e^{O(n)},\ \ln S\asymp m_+$。故映到指定剩余类的概率为 $1/p_*$。各层像相加，两码及各槽的绝对值均小于 $16H_s$。

**进位。** 用末层核心的五个整数代表元计算两个码，分别除以 $p_*$ 向下取整，称为进位对。进位对只有常数种。先删去与相同进位对的另一条记录有任一码冲突的记录。对于每个码，两记录若末层向量码相同且进位对相同，则该层核心的整数码也相同。这一步允许末层向量码相同而组成它的五个向量不同。

固定记录和所比较的码。以核心向量码不同的最高层 $i$ 分类。若 $i=s$，对全部至多 $S$ 个候选用模概率，冲突概率为 $O(1/C_2)$。若 $i<s$，更高核心的整数码相同，前 $i$ 层码差的绝对值小于 $32H_i$，而更高区间给出 $D_{i+1}$ 的倍数。故更高区间贡献相等。各区间的码为 $D_j$ 乘 $j$ 层数字或其两倍，由 (3) 逐位确定所有更高区间。若根本没有相异的核心码，同理全部区间相同，违反全向量码单射。

于是对 $i<s$，候选数至多是前 $i$ 层所有可能的向量码数，至多
$$
                         n^2 e^{C_3 m_i}
$$
其中 $C_3$ 与 $C_1,C_2$ 无关。确实 $\prod_{j\le i}R_j\le n^2 e^{O(m_i)}$，所有盒共有 $O(m_i)$ 个常数范围的坐标，高斯部分在出现时至多贡献 $e^{O(n\ln n)}\le e^{O(m_i)}$。这里用的是固定高层码后，完整向量码区分记录。无需局部恢复记录。对这些候选只要求前 $i$ 层整数码相等，固定其它层后用第 $i$ 层的单点概率。两码合计的删除概率至多
$$
                 O(1/C_2)+O\!\left(\sum_{i<s}
                    m_i^2 e^{-(C_1-C_3)m_i}\right)<1/4 .
$$
概率估计不以进位相同为条件。

逐条记录，另删去同一前缀内两个平移变成同一个整数的情形。若高斯向量不同，则取它们相异的最高块，按该层的单点概率估计。该层至少为 $i_0$，$H_{i_0}\ge\exp(n^{\ln\ln n})$，足以对 $e^{O(n)}$ 对平移求和。若高斯部分相同，所有盒平移已定，当前区间的不同选择必给不同整数。故额外删除概率为 $o(1)$。固定一组选择保留至少半数记录，再取其中最大的进位对类，得 $S'\asymp S$ 条记录，两码各自单射。

每个前缀平移加 $5H_i$，由 (3) 得到 $[2H_i,8H_i]$ 内一组 $M_i$ 个正整数，末组有 $M$ 个。取 $B_*=256H_s\asymp S'$。每个移前或移后位置的向量值在压缩后至多给出常数个整数值，因为只有末层取过代表元，组合的系数绝对值和有界。对固定前缀，平移附加的常数相同。故 1787 的位置计数都保留。

## 3　时刻和标记共用位置

取 $X\le p\le12X$。时钟位先放 $1,\ldots,L$，$L=\lceil C_4\log_2 n\rceil$，再放各前缀组。依 1773 取 $N_j=\log_2(D_{j+1}/D_j)\ge7$ 和 $b_j^*=\max_k b_{jk}$。因 $N_1=O(\ln n),\ N_j=O(m_j)$（$2\le j\le g$），$N_s=O(m_+)$，有
$$
             \sum_{j=1}^s\frac{b_j^*}{R_j}
                   \lesssim\sum_{j=1}^s\frac{N_j\ln N_j}{R_j}=O(1).
$$
两码的界保证 $F$ 模 $D_{s+1}$ 互异。令 $b'=\lceil\log_4(1000p^2)\rceil=O(n)$。

单项普通速度 $4^e$ 给每个时刻位 $u$ 预留 $e-u$，带标记速度 $r(F)4^a$ 预留所有 $a-u-D_j b_{jk}+[0,b']$ 的整数位置，$r(F)$ 用 1773 式 (1)。三个正号组各需 $O((L+s)J/\ln n)=O(J)$ 个位置。对于负号组，固定一个前缀，同时将所有负号区间下端各延长 $b_j^*$ 个步长，首区间上端再延长 $b'$。最初 $L$ 个时刻位共用原位，只在首区间下端再延长 $L$。这是因为 $D_1=1$，对 $2a-t$ 还可把首区间的偶数位置补成整个整数区间，只多常数倍。带平移的前缀中仅当前区间动，扩展至多再加 $2T^{(i)}$ 个步长，$T^{(i)}=O(R_i)$。故各个上界只增常数倍，原位和各前缀合计由 1787 得 $O(J)$。所有位置绝对值均为 $O(B_*)$。

时钟位总数 $m=L+\sum_{i\le g}M_i+M=M+o(X)$，因 $M_i\lesssim e^{0.34n}$。在 1776 中取所有从充分大的固定值起至 $L$ 的二次幂、$L$ 和各组结束处为指定前缀。故 $\sum_k4/(\pi k)\le1/4$，用 $g=O(\ln n)$ 并取 $C_4$ 充分大。又 $\pi m\ge 2p$。令 $\mu(v)$ 为半径 $2^{-v}$ 区间的最大行内时刻比例，对每个固定 $C'>0$ 有
$$
             \sum_{v=0}^{\lfloor C'B_*\rfloor}\mu(v)=O_{C'}(1).
$$
在 $v\le2L$ 用二次幂前缀即得可和上界。余下依序用截至前一组的选位数，末组之前这些前缀长度均为 $o(X)$。令 $M_0=0$，余下之和至多
$$
                O_{C'}\!\left(\sum_{i=1}^s H_i
                       2^{-\pi(L+M_{i-1})/2}\right).
$$
$L$ 吸收 $n^2$，$m_1$ 有固定上界，$2\le i\le g$ 用 $M_{i-1}\gtrsim m_i e^{0.001 x_{i-1}}$ 和 $x_i$ 的几何增长。最后 $M_g>e^{0.33n}$ 而 $\ln H_s=O(e^{0.25n})$。

## 4　转入平面

取 $W=\lceil C_5(S'\Psi(X))^{1/4}\rceil$，由 (2) 可放下以上各轴所需的 $O(J)$ 个位置。又 $W=o(B_*)$，$\ln S'=o(X)$。沿用 [1774](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) 的方向，每个方向至多 24 个活动单项普通坐标和四个活动标记坐标，每个标记至多有 $\log_2 D_{s+1}\le p$ 项。由 1776，在 $q=2^p$ 时每方向有至少 $3N/(16q)$ 条行，同给定方向的实线不交，其中
$$
          \log_2 N=(C_7+2C_8)hW+mS'+2B_*+1.
$$
取 $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$，$\lfloor X/2\rfloor\le j\le\lceil2X\rceil$。有 $q/2<h^4 S'\le q$。两码单射、上述时刻比例和位置界正好给出 1773 的参照行计数条件。故由 1778 的投影和刺点计数，每刺点最多标记 $O(q)$ 个行内时刻，取每行一半点的凸包得到横截数 $\Omega(N)$、分数费用至多 $2N/q$。

由 $\log_2(2N/q)\sim(C_7+2C_8)hW$，在相邻规模间夹住 $R$ 得 $q\asymp(\log_2 R)^4 S'/W^4\asymp G(R)$。仍有 $h^4 B_*=O(q),\ \log_2 N=o(q)$，故整数扰动、保空交投影、分离副本及有限位预算的缩小都适用 [1775 第 2 节](1775_a_ninth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main)。这证明 (1)。$\square$

---

<a id="english"></a>

# 1788　A third logarithm exponent below four for planar weak nets

Let $X=\log_2\log_2 R$, with $\beta_G$ from 1766 and $r,\tau,\Delta$ from 1787. Put
$$
 \mathcal E=-r\ln r-(1-r)\ln(1-r),\quad
 \xi_2=1+13\beta_G/12+\mathcal E/\ln\tau,\quad
 \xi_3=3+\Delta\mathcal E,
$$
$$
 \Psi(X)=X^{\beta_G}(\ln X)^{\xi_2}(\ln\ln X)^{\xi_3}
                   (\ln\ln\ln X)^{\xi_3-3},\qquad G(R)=(\log_2 R)^4/\Psi(X).
$$
**Theorem.** For sufficiently large $R$ and arbitrary planar convex sets,
$$
 f_2(R)=\Omega(RG(R)),\qquad
 F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})\quad(b_*\ge C\log_2 R).
$$
Samples can have no three collinear points and in the second bound have integer coordinates of magnitude at most $2^{b_*}$. Piercing points are unrestricted. Since $\xi_2<3.8897728377$, the loss $\Psi(X)$ can be relaxed to $X^{\beta_G}(\ln X)^{3.89}$.

**Choice of size.** Let $g_*(n)=\ln n/\ln\tau+\Delta\ln(\ln n\,\ln\ln n)$. Choose the first sufficiently large integer $n$ with $n^{-13/12}e^{nD_0+g_*(n)\chi/3}\ge C_0 X$. The ratio of successive terms tends to $e^{D_0}>1$. Thus $n\asymp\ln X$ and by 1787, $M\asymp X,\ M\ge24X/\pi$ for $\pi=2^{-24}$ and large $C_0$. Since $g=g_*+O(1)$ and $\alpha_*-\beta_G\chi/3=\mathcal E$, we obtain
$$
           J^4/S\lesssim X^{\beta_G}n^{1+13\beta_G/12}e^{g\mathcal E}
                           (\ln n)^3\asymp\Psi(X).
$$

**Integer compression using only full injectivity.** Call all coordinates except the interval in a layer its core. Set $H_i=\lceil n^2 e^{C_1m_i}\rceil$ for $i\le g$, $H_s=C_2S$, $D_1=1$ and $D_{i+1}=2^{\lceil\log_2(64H_i)\rceil}$. For large fixed integral constants, $H_{i+1}\ge100H_i$ and $D_iR_i\le H_i/100$ by $m_{i+1}\gtrsim m_i^{3/2}$ and $\ln S\asymp m_+$, with $x_g<0.15n$ and $\ln m_+>0.24n$.

Multiply intervals by $D_i$. Use a common linear form in each early core with all coefficients independently uniform integers of magnitude at most $\lfloor H_i/m_i^2\rfloor$. The core vectors for each slot and each translation have $\ell_1$ norm $O(m_i)$, since Gaussian entries of size $O(n^{3/2})$ occur only when $m_i\ge n^{\ln\ln n}$. The images are bounded by $H_i$. The probability that a fixed nonzero difference maps to a specified integer is $O(m_i^2/H_i)$ by exposing one coefficient last.

For the final core use an independent uniform linear form modulo a prime $p_*\in[H_s,2H_s]$. Take representatives in $[0,p_*)$ separately for slots and translations. Each nonzero code difference stays nonzero as a vector modulo $p_*$, since entries are $O(1), O(n^{3/2})$ or $O(J)$ and $J^4/S\le e^{O(n)}$, $\ln S\asymp m_+$. Its probability of hitting a prescribed residue is $1/p_*$. Summing layers gives integers for the slots and both codes of magnitude less than $16H_s$.

Evaluate both codes on the five final core representatives, divide by $p_*$ and take floors. There are only constantly many such carry pairs. Delete records colliding in either code with another record with the same carry pair. For a given code, equality of final vector codes and of carries implies equality of final integer core codes even when their component slots differ.

Fix the first record and the code. Classify candidates by the highest layer $i$ of distinct core vector codes. For $i=s$ use all $S$ candidates at cost $O(1/C_2)$. For $i<s$ all higher integer core codes agree. The difference through layer $i$ has magnitude less than $32H_i$, and higher intervals give a multiple of $D_{i+1}$. Thus the higher intervals agree in total and then individually since each reads its digit or twice its digit times $D_j$, with $D_jR_j\le H_j/100$. If all core codes agree, equality forces all intervals to agree, contradicting injectivity of the full vector code.

For $i<s$, injectivity now bounds the candidates by the number of possible vector code prefixes, at most $n^2 e^{C_3m_i}$ independently of $C_1,C_2$. Indeed the intervals cost at most this much, the cubes have $O(m_i)$ bounded entries and when present the Gaussian coordinates contribute at most $e^{O(n\ln n)}\le e^{O(m_i)}$. For these candidates only require equality of the partial integer codes through $i$. Condition on other layers and use the atom bound without conditioning on carries. Both codes together cost
$$
              O(1/C_2)+O\left(\sum_{i<s}m_i^2 e^{-(C_1-C_3)m_i}\right)<1/4.
$$
Also discard records where two shifts at the same cut coincide. For distinct Gaussian translations use their highest differing layer. Its index is at least $i_0$ and $H_{i_0}\ge\exp(n^{\ln\ln n})$, sufficient to sum the atom bounds over $e^{O(n)}$ pairs. Otherwise only the current interval differs and its images are distinct. The extra loss is $o(1)$. Keep at least half the records for suitable choices, then keep the largest carry class. This gives $S'\asymp S$ and both integer codes injective.

Add $5H_i$ to each prefix translation, giving $M_i$ positions in $[2H_i,8H_i]$ (size $M$ at the last group). Take $B_*=256H_s\asymp S'$. Each vector position before or after translation gives only constantly many integer positions since only the final layer uses representatives, the coefficients are bounded and the added shift is fixed per group. The counts of 1787 persist.

**Clocks and tags.** For $X\le p\le12X$ use initial positions $1,\ldots,L$, $L=\lceil C_4\log_2 n\rceil$, followed by the groups above. In 1773 set $N_j=\log_2(D_{j+1}/D_j)\ge7$ and $b_j^*=\max_k b_{jk}$. We have $\sum_j b_j^*/R_j\lesssim\sum_j N_j\ln N_j/R_j=O(1)$ since $N_1=O(\ln n)$, $N_j=O(m_j)$ for $2\le j\le g$, and $N_s=O(m_+)$. The $F$ values are distinct modulo $D_{s+1}$.

For ordinary speed $4^e$ reserve $e-u$ at clock positions $u$. For tagged speed $r(F)4^a$ reserve all integers in $a-u-D_j b_{jk}+[0,b']$ with $b'=\lceil\log_4(1000p^2)\rceil=O(n)$. Each positive group costs $O((L+s)J/\ln n)=O(J)$. For each prefix enlarge the negative intervals downwards by $b_j^*$ steps simultaneously and the first upwards by $b'$. Cover the first $L$ positions together by extending the original first interval another $L$ downwards, using $D_1=1$ and filling both parities for $2a-t$. Only the current interval needs up to $2T^{(i)}=O(R_i)$ further steps. The enlarged bounds thus cost a constant factor each and sum to $O(J)$ by 1787. All positions have magnitude $O(B_*)$.

There are $m=L+\sum_{i\le g}M_i+M=M+o(X)$ clock positions since $M_i\lesssim e^{0.34n}$. Use powers of two from a large constant up to $L$, then $L$ and all group endpoints as prescribed prefixes in 1776. We have $\pi m\ge2p$ and $\sum_k4/(\pi k)\le1/4$ for large $C_4$ since $g=O(\ln n)$. The maximum row fraction $\mu(v)$ in an interval of radius $2^{-v}$ sums to $O_{C'}(1)$ up to $C'B_*$ for fixed $C'$. Use dyadic prefixes through $2L$. For the remainder use preceding groups, whose cumulative sizes before the last group are $o(X)$. With $M_0=0$ the bound is
$$
             O_{C'}\left(\sum_{i=1}^s H_i 2^{-\pi(L+M_{i-1})/2}\right).
$$
Here $L$ pays for $n^2$, $m_1$ is bounded and $M_{i-1}\gtrsim m_i e^{0.001 x_{i-1}}$ for $2\le i\le g$ with geometrically growing $x_i$. Finally $M_g>e^{0.33n}$ while $\ln H_s=O(e^{0.25n})$.

**Plane.** Take $W=\lceil C_5(S'\Psi(X))^{1/4}\rceil$, large enough for the $O(J)$ positions per axis, with $W=o(B_*)$ and $\ln S'=o(X)$. As in 1774 use at most 24 active ordinary monomials and four active tagged coordinates with at most $\log_2 D_{s+1}\le p$ terms each. By 1776 there are at least $3N/(16q)$ rows per prescribed direction with disjoint real lines for that direction, where $q=2^p$ and $\log_2 N=(C_7+2C_8)hW+mS'+2B_*+1$.

Use $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$, $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$, giving $q/2<h^4 S'\le q$. Injectivity, positions and time fractions give the reference row count of 1773. The projection and counting argument of 1778 then marks $O(q)$ times per piercing point, giving transversal number $\Omega(N)$ and fractional cost at most $2N/q$ for the hulls of half rows. Since $\log_2(2N/q)\sim(C_7+2C_8)hW$, bracketing $R$ by consecutive sizes gives $q\asymp(\log_2 R)^4 S'/W^4\asymp G(R)$. The conditions $h^4 B_*=O(q)$ and $\log_2 N=o(q)$ allow the integer perturbation, empty intersection projection, separated copies and bit budget reduction of 1775, Section 2. $\square$
