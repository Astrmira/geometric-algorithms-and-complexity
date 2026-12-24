# 1208　把三路增益留在末层的变宽时刻表

2026-12-24 UTC · [库存引理](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md#shifts) · [首段与低位](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先停在中间尺度

以下对数以二为底。给定充分大的 $X$，置 $T=\log X$，
$$
 \ell=\lceil\log(32T)\rceil,\quad M=2^\ell,\quad b_0=4096\ell,\quad
 b_i=\min(2^i b_0,M/4)\quad (i\ge1).
$$
取 $M\ge4b_0$。令 $Y=\lceil \sqrt X\, T^3\rceil$。从 $A_0=1$ 起取
$$
 N_i=\min\left(\left\lfloor\frac{b_0 A_{i-1}}{256(i+1)^2}\right\rfloor,
                    \left\lceil Y/A_{i-1}\right\rceil\right),
 \qquad A_i=A_{i-1}N_i .
$$
在第一次 $A_i\ge Y$ 时记 $i=k-1$。单独指定
$$
 L=\lfloor 2^{k/3}\rfloor,\qquad
 N_k=\left\lceil\frac{16X}{b_0 A_{k-1} L}\right\rceil,\qquad A=A_k.
$$
于是
$$
\begin{gathered}
 Y\le A_{k-1}<2Y,\quad 2^k=O(T/\log b_0),\quad
 N_k\gg L^2,\qquad 16X\le b_0 A L<32X,\\
 2\le N_i\le b_0 A_{i-1}/(256(i+1)^2) \quad(1\le i\le k),\\
 \sum_i1/N_i=O(1),\qquad \sum_i N_i=O(A)=o(X).                    \tag{1}
\end{gathered}
$$
这里第三项甚至有 $N_k/L^2\to\infty$。事实上，前部只要各层至少翻倍，未截短选择数便至少为常数乘 $b_0$。归纳得各层均翻倍。截短前 $\log A_i\ge 2\log A_{i-1}+\log b_0-\log(512(i+1)^2)$，展开至 $k-2$ 得 $2^k=O(T/\log b_0)$。代入末层公式，$N_k$ 至少是 $\sqrt X$ 除以 $T$ 的固定次幂，而 $N_k/(b_0 A_{k-1})=O(T^{-6})$，故 (1) 成立。两个可能截短的层对倒数和只贡献常数，其余用 $k=O(b_0)$。最后用 $N_i\le A_i$ 求和。特意先停在 $Y$ 使最后一次取整不会抹掉 $L$。

## 2　时刻段

每层用 [1207](1207_one_third_markers_and_even_shifts_on_the_three_private_axes.md) 的参数，独立选一条记录。设 $Q_{[j]}=\prod_{i\le j}Q_i$，空积为一。取
$$
 l_i=\lceil N_i b_{i-1}/b_i\rceil,\quad P_j=\prod_{i\le j}l_i,\quad
 m_j=\begin{cases}
 \lceil l_j/(j+1)^2\rceil&j<k,\\
 \lceil l_k/L^2\rceil&j=k .
 \end{cases}
$$
平移前先放 $b_0$ 位，取 $U=0$。第 $j$ 组各段取
$$
 U=M\sum_{i\le j}Q_{[i-1]} U_i .
$$
其中 $U_i$ 取 1207 式 (2)，$i<j$ 取 $m=l_i$，$i=j$ 取 $m=m_j$。只有 $i=j=k$ 时用三个偶数平移的完整 $L$ 选择，其他一律用一。由 (1) 可取 $2(L-1)<s_k$。第 $j$ 组段数 $a_j=P_{j-1}m_j$（$j<k$），$a_k=P_{k-1}m_kL^3$。有
$$
\begin{gathered}
 b_0 A_j\le b_jP_j\le C b_0 A_j,\qquad
 \sum_{j<k}m_j/l_j=O(1),\qquad m_k L^2\le2l_k,\\
 b_k a_k\ge16X,\qquad
 256\sum_{i\le j}N_i\le b_0+\sum_{i<j} b_i a_i .                 \tag{2}
\end{gathered}
$$
确实，$N_i/2\le l_i\le N_i$，向上取整的总倍率至多 $\prod_i(1+2/N_i)=O(1)$。对 $i\ge2$，$b_{i-1}a_{i-1}\ge b_0 A_{i-1}/i^2$，再用 (1)。

每段占 $[-U-b_j,-U)$ 中的二进位置，时刻取所有独立零一和。按组序只取前 $p$ 位，$X\le p\le12X$，尾段可只用低端。每记录有 $q=2^p$ 个时刻。所有 $U$ 是不同的 $M$ 的倍数，第 $j$ 组落在 $[M Q_{[j-1]},M Q_{[j]})$。故各段连同等宽高位预留两两分离。取奇数 $\lambda=2\lceil M/(2b_0)\rceil+1$，$B=M Q_{[k]}\lambda^3$，有 $\log B=o(X)$。

<a id="clock"></a>

## 3　任意尺度的区间计数与列覆盖

每表间距至少 $2^{-B}$。记 $\mu(u)$ 为所有记录、所有中心中，半径 $2^{-u}$ 闭区间包含的最大表内比例。对任一固定 $c>0$，
$$
               \sum_{0\le u\le cB,\ u\in\mathbb Z}\mu(u)=O_c(1).
                                                                    \tag{3}
$$
在 $u<M$ 时，固定首段以外的位，得上界 $2^{1-u}+2^{-b_0}$。在第 $j$ 个尺度区间 $[M Q_{[j-1]},M Q_{[j]})$ 中，固定第 $j$ 组及以后，之前各段有 $p_j=\min(p,b_0+\sum_{i<j} b_i a_i)$ 位，在步长 $2^{-M Q_{[j-1]}}$ 的网格上，故至多 $3\cdot 2^{-p_j}$。若 $p_j<p$，由 (2) 得 $\log(M Q_{[j]})\le\ell+8\sum_{i\le j}N_i\le p_j/16$，总和至多 $3k2^{-15 b_0/16}$。位用完后的合计 $O_c(B2^{-p})$。这证明 (3)。

完整段宽的双倍预留给出的坏偏移比例至多
$$
                  2^{-b_0}+\sum_{i\le k} a_i 2^{-b_i}=o(1).       \tag{4}
$$
对 $i<k$，$a_i\le A_i$，而 $\log A_i\le(2^i-1)\log b_0$。对 $i=k$，$a_k\le2A_k L$，$\log(2L)\le 1+k/3$。未封顶时两者都远小于 $b_i$ 的一半，封顶时用 $b_i=M/4\ge8T$ 和 $a_i=O(X)$。截短末段仍按完整段预留。故 [686 §3](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) 的偏移选择保留正比例整列。

<a id="english"></a>

## English proof

Stop the recurrence first at $Y=\lceil\sqrt X\,T^3\rceil$. Before truncation each step doubles and the logarithms satisfy a doubling recurrence with additive term $\log b_0-O(\log(i+1))$. Hence $2^k=O(T/\log b_0)$. The separately chosen last branching factor is much larger than $L^2$ and still at most $b_0 A_{k-1}/(256(k+1)^2)$. This gives (1).

At full depth replace the last ordinary menu of $l_k$ shifts by $\lceil l_k/L^2\rceil$ choices times the three length-$L$ even shifts. The last group gains a factor at least $L$. Rounding the other menus costs at most $\prod_i(1+2/N_i)=O(1)$. Before every group the previous bits already pay $256\sum_{i\le j}N_i$, by the branching rule. This is (2).

All shifts are distinct multiples of $M$ and a block has width at most $M/4$. Condition on the later bits at each scale. The earlier bits lie on a grid coarser than or equal to the test radius, so the interval contains a fraction at most $3\cdot2^{-p_j}$. The scale interval has length at most $2^{p_j/16}$ until the bits run out. The first dense block and the final tail contribute bounded sums. Finally $\log a_i\le(2^i-1)\log b_0+1+i/3$ and $a_i=O(X)$ prove (4) before and after the width cap.
