# 1780　按三次方程的正根轮换大块，每层只用一个特殊正号槽

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [高斯参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [薄层表](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [补齐](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) · [截断盒](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) · [前缀核验](../experiments/handbook_20261223/rotating_truncated_cube.py) · [English proof](#english)

<a id="main"></a>

设 $\tau>1$ 是 $\tau^3=\tau+2$ 的根，取
$$
 r=1-\beta_G/3,\qquad \chi=\ln((1-r)/r),\quad
 \alpha=-\ln r,\quad \delta=\frac{13}{12}-\frac{\chi}{3\ln\tau}.
$$
沿用 1771 的槽、两码、前缀及 $S,M,J$，不改变 1770 的薄层表。对每个充分大的 $n$ 可构造两码分别单射的表，满足
$$
 \begin{aligned}
 s&=\log_\tau n+O(1),\quad
 M\asymp e^{nD_0}n^{-\delta},\\
 J^4/S&\lesssim e^{n\beta_G D_0}n^{1+\alpha/\ln\tau}.               \tag{1}
 \end{aligned}
$$
其中 $J$ 同时控制每一普通位置减去任意固定长度前缀后的值数。末层前每层只用 1779 的一个块，依次在 $b,c,z$ 之间轮换。

## 1　每一前缀能提供多少平移

取 $c_0=0.22$ 和大常数 $A$。选整数 $g$ 及 $A'\in[A,\tau A)$ 使
$$
       A'\tau^{g-1}=c_0(1-\tau^{-3})n,\qquad s=g+1 .
$$
对 $1\le i\le g$ 置
$$
 x_i=A'\tau^{i-1}+1,\quad m_i=\lceil e^{x_i}\rceil,\qquad
 u_i=x_i+x_{i-3}+\cdots
$$
其中只取正下标，$u_i=0$ 对 $i\le0$。各 $u_i$ 严格递增。对前 $i$ 个块，一个正号槽从非特殊块得到的对数预算是相应 $x_k$ 的和。取三个槽中最小的预算即
$$
                L_i=u_{i-1}+u_{i-2},\qquad L_0=0 .
$$
本层区间平移数取 $T_i=\lfloor e^{L_i-L_{i-1}}\rfloor$，区间大小 $R_i=(i+1)^2m_i^2$，惟 $R_1=n^2$。有 $T_1=1$，对 $i\ge2$ 有
$$
       L_i-L_{i-1}=u_{i-1}-u_{i-3}\le x_{i-1}
$$
且至少为 $x_{i-1}$ 的常数倍。因此 $\prod_{k\le i}T_k\asymp e^{L_i}$，所有取整损失之和有界。

通过下一层尺度需要 $L_{i-1}$ 大于 $\ln m_i$ 并有增长余量。直接按等比级数求和，
$$
     L_{i-1}=x_i+\tfrac23 i+O_A(1)\quad(2\le i\le g),                \tag{2}
$$
因为 $(\tau^{-2}+\tau^{-3})/(1-\tau^{-3})=1$。这解释了增长根的选择。最后三个累计值满足
$$
 u_g=c_0n+O(\ln n),\quad u_{g-1}=c_0n/\tau+O(\ln n),\quad
 u_{g-2}=c_0n/\tau^2+O(\ln n).
$$
特别地，$0.23n<L_g<0.25n$ 且 $0.15n<x_g<0.16n$。

## 2　末层及四个位置组

设 $P=nP_0+\tfrac14\ln n$。每个正号槽 $j$ 在前 $g$ 个块中作为特殊槽的 $x_i$ 之和记为 $U_j$，即上面三个累计值之一。末层给每个正号槽各加一个特殊块，大小
$$
   m_{s,j}=\lceil e^{P/3-U_j}\rceil,\qquad
   T_s=\left\lceil\exp\left(2P/3-(n/2)\ln y+g\chi/3-L_g\right)\right\rceil ,
   \qquad R_s=\lceil e^n\rceil .
$$
由 $0.81<P_0<0.83$，各 $P/3-U_j>0.04n$，其最大值在 $0.17n$ 与 $0.185n$ 之间。由 $0.39<V_0<0.41$，$T_s$ 指数增长且 $T_s/R_s$ 指数小。每层区间仍取 $a=-j'$、其它槽为零、平移 $2k$，$0\le j'<R_i,\ 0\le k<T_i$。末层仍加 1771 第 2 节的 $2^n S_*$ 条记录，记其正号原位预算为 $E_j$。两码的单射由各坐标直接得到。

遍历全部 $g+3$ 个截断盒，记块尺寸之积为 $m$，对特殊槽为 $j$ 的块单取乘积 $m(j)$。同样记特殊槽原位上界 $A_{m_i}$ 在这一组的乘积为 $A(j)$，末层的三个块也各归自己的组。则
$$
 \begin{aligned}
    \ln m&=P+O(1),\qquad \ln m(j)=P/3+O(1),\\
    \ln T&=2P/3-(n/2)\ln y+g\chi/3+O(1),\qquad T=\prod_i T_i .
 \end{aligned}                                                       \tag{3}
$$
在每一组内，移后上界与原位上界之比的乘积为 $\exp(-g\chi/3+O(1))$，因为各组块数都为 $g/3+O(1)$，1779 式 (1) 中的误差可求和。

四组原位预算取常数倍
$$
       m R_*,\qquad A(j) E_j m/m(j)\quad(j=b,c,z),\qquad
                             R_*=\prod_i R_i .                       \tag{4}
$$
任意未到末层的前缀，负号区间只增加因子 $\prod(1+2T_i/R_i)=O(1)$。正号各组的平移区间扩大至多 $e^{L_i}$ 倍，由非特殊块的缩小完全补回，特殊块还会缩小。全部平移后负号组再用 $n^{1/4}e^{nP_0}=e^P\asymp m$。对正号组，用 (3) 得
$$
                     T y^{n/2}e^{-g\chi/3}\asymp m/m(j).
$$
故 (4) 确实同时控制所有前缀，包括平方位置。

## 3　总费用和层大小

如 1771 第 3 节，在末层加四个私有坐标，将 (4) 补至同一 $J$。补齐之前的记录数为
$$
                     \asymp 2^n S_* R_* m\prod_j A(j)\,e^{-\alpha g}.
$$
由于四组预算的乘积中含 $mR_*\prod_j A(j)$，相除并用 1770 式 (1)、(2)，
$$
       J^4/S\lesssim e^{\alpha g}m^2\frac{E_b E_c E_z}{2^n S_*}
           \lesssim e^{\alpha g}n e^{n\beta_G D_0}.
$$
这里用到 1766 式 (6)。又 $M=M_*T$，代入 (3) 和 $M_*\asymp n^{-5/4}e^{nH_0}$ 即得 (1)。

对于 $i<s$，$S_i=R_iD_{m_i}$。第一层有 $\ln S_1=2\ln n+O(1)$，其后至第 $g$ 层有 $\ln S_i\asymp m_i$。末层记 $m_+=\max_j m_{s,j}$，则 $\ln S_s\asymp m_+$，因 $\ln J=O(m_++n\ln n)$ 且 $m_+\ge e^{0.17n}$ 支配前面全部块。故
$$
             e^{0.17n}\lesssim\ln S\lesssim e^{0.185n},\qquad
                   e^{0.23n}\lesssim\prod_{i<s} T_i\lesssim e^{0.25n}.
$$
所有隐含常数均与 $n$ 无关。$\square$

<a id="english"></a>

# Rotating the large slot at the root of a cubic

Let $\tau>1$ be the root of $\tau^3=\tau+2$. Set
$$
 r=1-\beta_G/3,\qquad \chi=\ln((1-r)/r),\quad
 \alpha=-\ln r,\quad \delta=\frac{13}{12}-\frac{\chi}{3\ln\tau}.
$$
Use the slots, codes, prefixes and $S,M,J$ of 1771, with the thin table of 1770 unchanged. For every large $n$ there are tables with both codes separately injective and
$$
 \begin{aligned}
 s&=\log_\tau n+O(1),\quad
 M\asymp e^{nD_0}n^{-\delta},\\
 J^4/S&\lesssim e^{n\beta_G D_0}n^{1+\alpha/\ln\tau}.               \tag{1}
 \end{aligned}
$$
Here $J$ simultaneously bounds the number of values of each ordinary position after subtracting a prefix of any fixed length. Each level before the last uses just one block of 1779, rotating among $b,c,z$.

## 1. Translation capacity at every prefix

Take $c_0=0.22$ and a large constant $A$. Choose an integer $g$ and $A'\in[A,\tau A)$ with
$$
            A'\tau^{g-1}=c_0(1-\tau^{-3})n,\qquad s=g+1 .
$$
For $1\le i\le g$ put
$$
 x_i=A'\tau^{i-1}+1,\quad m_i=\lceil e^{x_i}\rceil,\qquad
 u_i=x_i+x_{i-3}+\cdots
$$
using positive indices only and $u_i=0$ for $i\le0$. The positive-index $u_i$ are strictly increasing. In the first $i$ blocks the log budget of a positive slot from nonspecial blocks is the sum of the corresponding $x_k$. The minimum of the three budgets is
$$
                    L_i=u_{i-1}+u_{i-2},\qquad L_0=0 .
$$
Take $T_i=\lfloor e^{L_i-L_{i-1}}\rfloor$ interval translations and $R_i=(i+1)^2m_i^2$, except $R_1=n^2$. Then $T_1=1$. For $i\ge2$,
$$
            L_i-L_{i-1}=u_{i-1}-u_{i-3}\le x_{i-1}
$$
and the left hand side is at least a constant multiple of $x_{i-1}$. Thus $\prod_{k\le i}T_k\asymp e^{L_i}$ with bounded total rounding errors.

To reach the next scale we need $L_{i-1}$ to exceed $\ln m_i$ with a growing margin. Summing geometric progressions gives
$$
             L_{i-1}=x_i+\tfrac23 i+O_A(1)\quad(2\le i\le g),       \tag{2}
$$
because $(\tau^{-2}+\tau^{-3})/(1-\tau^{-3})=1$. This explains the growth root. The final three cumulative values satisfy
$$
 u_g=c_0n+O(\ln n),\quad u_{g-1}=c_0n/\tau+O(\ln n),\quad
 u_{g-2}=c_0n/\tau^2+O(\ln n).
$$
In particular $0.23n<L_g<0.25n$ and $0.15n<x_g<0.16n$.

## 2. The last level and four groups of positions

Put $P=nP_0+\tfrac14\ln n$. For each positive slot $j$ write $U_j$ for the sum of $x_i$ over the first $g$ blocks where it was special, one of the last three cumulative values above. At the last level add a special block for each positive slot with
$$
   m_{s,j}=\lceil e^{P/3-U_j}\rceil,\qquad
   T_s=\left\lceil\exp\left(2P/3-(n/2)\ln y+g\chi/3-L_g\right)\right\rceil ,
   \qquad R_s=\lceil e^n\rceil .
$$
Since $0.81<P_0<0.83$, every $P/3-U_j>0.04n$ and their maximum lies between $0.17n$ and $0.185n$. Since $0.39<V_0<0.41$, $T_s$ grows exponentially with $T_s/R_s$ exponentially small. At each interval coordinate use $a=-j'$, all other slots zero, and translations $2k$ for $0\le j'<R_i,\ 0\le k<T_i$. Include at the last level the $2^n S_*$ records of 1771, Section 2, with positive unshifted budgets $E_j$. Each code is injective coordinate by coordinate.

Over the $g+3$ truncated cubes let $m$ be the product of the block sizes and $m(j)$ the corresponding product for blocks with special slot $j$. In the latter group write $A(j)$ for the product of the unshifted bounds $A_{m_i}$, including its final block. Then
$$
 \begin{aligned}
    \ln m&=P+O(1),\qquad \ln m(j)=P/3+O(1),\\
    \ln T&=2P/3-(n/2)\ln y+g\chi/3+O(1),\qquad T=\prod_i T_i .
 \end{aligned}                                                       \tag{3}
$$
In each group the product of translated to unshifted bounds is $\exp(-g\chi/3+O(1))$, since there are $g/3+O(1)$ blocks and errors in 1779 (1) are summable.

Take as unshifted budgets constant multiples of
$$
       m R_*,\qquad A(j) E_j m/m(j)\quad(j=b,c,z),\qquad
                             R_*=\prod_i R_i .                       \tag{4}
$$
Before the last level any prefix enlarges the negative intervals by at most $\prod(1+2T_i/R_i)=O(1)$. The positive groups increase by at most $e^{L_i}$ from interval translations, offset by the nonspecial blocks, with an additional saving from special blocks. With all levels translated, the negative group uses $n^{1/4}e^{nP_0}=e^P\asymp m$. For positive slots (3) gives
$$
                         T y^{n/2}e^{-g\chi/3}\asymp m/m(j).
$$
Thus (4) bounds all prefixes including the square positions.

## 3. Total cost and level sizes

As in 1771, Section 3, add four private coordinates at the final level to balance (4) to a common value $J$. Before balancing the number of records is of order
$$
                       2^n S_* R_* m\prod_j A(j)\,e^{-\alpha g}.
$$
The product of budgets contains $mR_*\prod_j A(j)$. Dividing and using 1770 (1), (2) gives
$$
       J^4/S\lesssim e^{\alpha g}m^2\frac{E_b E_c E_z}{2^n S_*}
           \lesssim e^{\alpha g}n e^{n\beta_G D_0},
$$
where we used 1766 (6). Finally $M=M_*T$. Substitute (3) and $M_*\asymp n^{-5/4}e^{nH_0}$ for (1).

For $i<s$, $S_i=R_iD_{m_i}$. At the first level $\ln S_1=2\ln n+O(1)$ and at levels two through $g$ we have $\ln S_i\asymp m_i$. At the last level put $m_+=\max_j m_{s,j}$. Then $\ln S_s\asymp m_+$ since $\ln J=O(m_++n\ln n)$ and $m_+\ge e^{0.17n}$ dominates all earlier blocks. Thus
$$
             e^{0.17n}\lesssim\ln S\lesssim e^{0.185n},\qquad
                   e^{0.23n}\lesssim\prod_{i<s} T_i\lesssim e^{0.25n}.
$$
All implicit constants are independent of $n$. $\square$
