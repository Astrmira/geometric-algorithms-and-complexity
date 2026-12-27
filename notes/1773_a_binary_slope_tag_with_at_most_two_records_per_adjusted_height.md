# 1773　每个调整高度至多出现两次的二进斜率标记

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [分层步长](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [配对核验](../experiments/handbook_20261223/multilevel_slope_and_gram_cost.py) · [English proof](#english)

<a id="main"></a>

设 $D_1=1$，$D_{i+1}=D_i 2^{N_i}$。将一个整数 $F$ 模 $D_{s+1}$ 的二进展开从低到高截成 $s$ 段，第 $i$ 段长 $N_i$。同段内部从 $k=0$ 起编号，数字为 $\epsilon_{ik}(F)$。写
$$
 d=\lceil\log_2(N_i+1)\rceil,\quad P=2^d,\qquad
 b_{ik}=
 \begin{cases}
 (k+1)P &0\le k<d,\\
 dP+k-d+1 & d\le k<N_i.
 \end{cases}
$$
$d,P$ 依赖于 $i$。假设 $N_i\ge7$，则 $b_{ik}$ 严格递增且最大值小于 $2^{N_i}$。确实它至多 $2(N_i+1)\lceil\log_2(N_i+1)\rceil+N_i$，检查 $7,8$ 后对 $N_i\ge9$ 直接用平方上界即可。定义
$$
            r(F)=\sum_{i,k}\epsilon_{ik}(F)4^{-D_i b_{ik}}.            \tag{1}
$$
在 1772 中取 $N_i=\log_2(D_{i+1}/D_i)$，有 $N_i\asymp\ln S_i\asymp m_i$，故 $b_{ik}=O(m_i\ln m_i)\le T_i$，末层用 $m_s\le 2e^{0.167n}$ 与 $T_s\ge e^{0.17n}$。所以所有位置都在 1772 式 (4) 的区间里。

## 1　第一处相异位

在一组模 $D_{s+1}$ 互异的整数中固定一个 $F_0$。对其它每个 $F$，令 $\ell(F)$ 是首个相异位所用的 $D_i b_{ik}$。这些数字位置全局严格递增。由四进制尾和，
$$
   \tfrac23\,4^{-\ell(F)}\le |r(F)-r(F_0)|\le\tfrac43\,4^{-\ell(F)} .
$$

**引理。** 每个整数在 $F+\ell(F)$ 中至多出现两次。

**证明。** 设 $\nu_2$ 为非零整数中二的幂次。首个相异位为 $(i,k)$ 恰给出 $\nu_2(F-F_0)=\log_2 D_i+k$。若 $k<d$，则 $\nu_2(b_{ik})>k$。若 $k\ge d$，则 $\nu_2(b_{ik})<d\le k$。因此
$$
    \log_2 D_i\le\nu_2(F+\ell(F)-F_0)<\log_2 D_i+d .
$$
各段的区间不交，调整后的值便确定 $i$。第一种情况还确定 $k$，从而恢复 $F$。第二种情况用
$$
               (F+\ell(F)-F_0)/D_i\equiv k-d+1\pmod P
$$
也恢复 $k,F$。每种各至多一次。$\square$

## 2　一个斜率参照行即可做最后的计数

对一批行假定 $F$ 和 $I_*=F-\theta$ 各自是互异整数，且 $F$ 模 $D_{s+1}$ 互异。有公共常数 $L_0\ge1,\ E_0'>0$，斜率和高度满足
$$
 \lambda_F=L_0 4^\theta+r(F)+\epsilon_F,\qquad
 E_F\asymp E_0'4^F .
$$
假设 $L_0 4^\theta\ge10$，$|\epsilon_F|\le4^{-D_{s+1}}/100$。给定实数 $U,V$，令
$$
                   R_F=(V-\lambda_F U)/E_F\in[0,1].
$$
每行有 $q$ 个时刻。假定每行在半径 $2^{-v}$ 的区间中所占最大比例至多 $\mu(v)$，且 $\sum_{v=0}^{C B}\mu(v)=O_C(1)$ 对每个固定 $C$ 成立。还假定 $D_{s+1}, |F|,|\theta|=O(B)$。则以每行任意指定时刻为中心，半径 $\sqrt{R_F}$ 内的时刻数在所有行上合计仅 $O(q)$。

**证明。** 取 $F_0$ 最小的一行为参照，该行全计。对其余行写
$$
         Z_F=E_F/|\lambda_F-\lambda_{F_0}|,\qquad Z_*=\min Z_F .
$$
若没有余行即结束。因 $E_{F_0}\lesssim E_F$，两行相减给 $|U|\lesssim Z_F$，所以
$$
                        R_F\lesssim 4^{F_0-F}+Z_*/Z_F .             \tag{2}
$$
分两组给 $Z_F$ 定位。

* 若 $\theta\ne\theta_0$，则 $Z_F\asymp(E_0'/L_0)4^{\min(F-\theta_0,I_*)}$。指数取两套单射整数之较小者，每档至多两行。
* 若 $\theta=\theta_0$，则 $Z_F\asymp E_0'4^{F+\ell(F)}$。由引理每档仍至多两行。

每组用本组最小值放大 $Z_*$。组内的整数指数跨度为 $O(B)$，无须控制两组间的比。故 (2) 每一项均被常数倍 $4^{-j}$ 控制，$j\ge0$ 取到 $O(B)$，每个 $j$ 只有常数重数。对两项分别按稍放大的半径计数，用 $\mu$ 的求和条件即得结论。$\square$

<a id="english"></a>

## A binary slope tag with at most two records per adjusted height

[中文证明](#main) · [Integer compression](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#english)

Let $D_1=1,D_{i+1}=D_i2^{N_i}$ with $N_i\ge7$. Read the bits of $F$ modulo $D_{s+1}$ in blocks of $N_i$ starting at the least significant end, numbered from zero within each block. In block $i$ set $d=\lceil\log_2(N_i+1)\rceil,P=2^d$. For bit $k$ put $b_{ik}=(k+1)P$ if $k<d$ and $b_{ik}=dP+k-d+1$ otherwise. The offsets $D_i b_{ik}$ increase strictly since $\max_k b_{ik}<2^{N_i}$. In 1772 the widths satisfy $N_i\asymp m_i$, and $b_{ik}=O(m_i\ln m_i)\le T_i$ even on the final level. Use the base-four tag (1).

Fix $F_0$ in a set of integers distinct modulo $D_{s+1}$. For each other $F$ let $\ell(F)$ be the offset of the first differing bit. The base-four tail gives a tag difference in absolute value between $2/3$ and $4/3$ times $4^{-\ell(F)}$. **Each integer occurs at most twice among $F+\ell(F)$.** Indeed $\nu_2(F-F_0)=\log_2 D_i+k$. For $k<d$ we have $\nu_2(b_{ik})>k$, and for $k\ge d$ we have $\nu_2(b_{ik})<d$. Thus $\nu_2(F+\ell(F)-F_0)$ belongs to $[\log_2 D_i,\log_2 D_i+d)$, which identifies the block. In the first case this valuation identifies $k$. In the second, $(F+\ell(F)-F_0)/D_i$ modulo $P$ is $k-d+1$. Each case recovers at most one $F$.

For the application, assume $F$ and $I_*=F-\theta$ are separately injective integer codes and $F$ is injective modulo $D_{s+1}$. Take slopes $L_0 4^\theta+r(F)+\epsilon_F$ and positive heights $E_F\asymp E_0'4^F$, where $L_0 4^\theta\ge10$ and $|\epsilon_F|\le4^{-D_{s+1}}/100$. Suppose $D_{s+1},|F|,|\theta|=O(B)$. Given $U,V$ let $R_F=(V-\lambda_F U)/E_F\in[0,1]$. Each row has $q$ times with a common upper bound $\mu(v)$ on maximum interval masses at radius $2^{-v}$, summable up to $C B$ uniformly for every fixed $C$. Then arbitrary intervals of radii $\sqrt{R_F}$, one per row, contain $O(q)$ times in total.

Take the smallest $F_0$ as reference, counting that entire row. On the remaining rows set $Z_F=E_F/|\lambda_F-\lambda_{F_0}|$ and $Z_*=\min Z_F$. Subtraction gives $|U|\lesssim Z_*$, proving (2). When $\theta\ne\theta_0$, $Z_F$ is comparable to $(E_0'/L_0)4^{\min(F-\theta_0,I_*)}$, each exponent occurring at most twice. For $\theta=\theta_0$ it is comparable to $E_0'4^{F+\ell(F)}$, again with multiplicity at most two. Increase $Z_*$ separately to each group's minimum. Each exponent range within a group has length $O(B)$ regardless of the ratio between groups. Sum (2) using the interval mass bound, enlarging the radii by a fixed factor. $\square$
