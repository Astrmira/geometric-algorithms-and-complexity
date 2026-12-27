# 1787　随特殊槽轮换平移律，前段的增长倍率可取 $57/25$

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [上三角投影](1786_upper_triangular_projections_for_all_prefixes_of_the_translation_table.md#main) · [截断盒](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) · [旧轮换](1780_rotating_the_large_slot_at_the_root_of_a_cubic.md#main) · [压缩与应用](1788_a_third_logarithm_exponent_below_four_in_the_planar_weak_net_lower_bound.md#main) · [有理核验](../experiments/handbook_20261223/triangular_hashes_and_rotating_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

用 1766 的 $\beta_G,H_0,P_0,D_0,y$，置
$$
 \tau=57/25,\quad \tau_0=3/2,\quad
 r=1-\beta_G/3,\quad \chi=\ln((1-r)/r),\quad \alpha_*=-\ln r,
 \qquad \Delta=\frac1{\ln\tau_0}-\frac1{\ln\tau}.
$$
沿用 [1771](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) 的五槽 $a,b,c,z,t$、两码 $F=b+c+z-a,\ I_*=F-a+t$ 及四组普通位置 $\{a,2a-t\},\{b\},\{c,2c-t\},\{z\}$。每个前缀可另选平移，其支撑必须在已走过的层内。

**定理。** 对所有充分大的 $n$ 可取 $g$ 层各一个截断盒，另加末层，两个主码分别单射。记录数 $S$、每条记录的全长平移数 $M$ 和位置预算 $J$ 满足
$$
 \begin{aligned}
 g&=\frac{\ln n}{\ln\tau}+\Delta\ln(\ln n\,\ln\ln n)+O(1),\\
 M&\asymp e^{nD_0} n^{-13/12} e^{g\chi/3},\\
 J^4/S&\lesssim e^{n\beta_G D_0} n\, e^{g\alpha_*}(\ln n)^3.         \tag{1}
 \end{aligned}
$$
负号组对所有前缀的值数上界可以相加至 $O(J)$，每个正号组每一前缀的值数为 $O(J/\ln n)$。下文的位置上界都在转成整数以前给出。

## 1　分配各层坐标

取 $x_g=0.16(1-\tau^{-3})n$。从右向左按 $\tau$ 等比递减，在第一次落入 $[B_n,\tau B_n)$ 时记该项为 $x_{i_0}$，其中 $B_n=\ln n\,\ln\ln n$。再按 $\tau_0$ 递减至第一项落入 $[A,\tau_0 A)$，$A$ 是充分大的固定常数。这样得到 (1) 的层数。记
$$
           m_i=\lceil e^{x_i}\rceil,\quad
           R_1=n^2,\quad R_i=(i+1)^2 m_i^2\ (2\le i\le g),\quad
           s=g+1,\quad R_s=\lceil e^n\rceil .
$$
第 $i\le g$ 层用 1779 的一个 $m_i$ 维截断盒，特殊槽在 $b,z,c$ 间依次轮换。每层另有一个区间，$a=-j$，其余槽为零，$0\le j<R_i$。用 $h_i=\lfloor4.7 x_i\rfloor$（$i_0\le i\le g$）和 $n$ 作 1786 的正切点，逐段把高斯坐标放入相应层，$h_g/n\to 0.68855\ldots<0.70$。这些坐标上
$$
              a=t=0,\qquad b=2B,\quad z=2C,\quad c=2Z+D,
                           \qquad D\in\{0,1\}^n.
$$
两个主码读到 $2(B+C+Z)+D$，由 1786 唯一恢复整条高斯记录。这里只要求全长的码唯一。

## 2　前缀如何越过下一层

取到第 $i\le g$ 层的前缀。对已取的每个截断盒均用其指定平移。区间只动第 $i$ 层，取 $2k,\ 0\le k<T^{(i)}$。令 $X_i=\sum_{j\le i}x_j$，按最近一次为特殊槽的先后将三个正号槽排为 $1,2,3$，最新者排第一。记 $U_{ij}$ 为槽 $j$ 至此作特殊槽时的 $x$ 累计值。相对未移前预算，负号组因这些盒缩小至少 $e^{X_i}$ 倍，正号组各缩小至少 $e^{X_i-U_{ij}}$ 倍，特殊块自身移后的缩小可先忽略。

若 $i<i_0$，取 $T^{(i)}=\lfloor e^{1.53x_i}\rfloor$，高斯部分不动。三个槽都满足
$$
 X_i-U_{ij}\ge \left(\frac{\tau_0}{\tau_0-1}-\frac1{1-\tau_0^{-3}}\right)x_i-O_A(1)
                      >1.53x_i-O_A(1).
$$
若 $i\ge i_0$，令
$$
 T^{(i)}=\lfloor e^{1.466 x_i}\rfloor,\qquad h=h_i .
$$
高斯部分用 $2U_h$，截取 $\lceil \exp((H_h-3\gamma)h)\rceil$ 个平移，$\gamma=10^{-6}$。每个切点给最新、次新、最早三槽的回归系数依次为 $0.356,0.123,0.002$，与列名一起排列。令
$$
              A_0=\frac{\tau}{\tau-1},\qquad
              A_j=A_0-\frac{\tau^{1-j}}{1-\tau^{-3}}\quad (j=1,2,3).
$$
逐项和以 $\tau$ 倒推的数列比较，因较早的倍率较小，
$$
             X_i\ge A_0 x_i-O_A(1),\qquad
             X_i-U_{ij}\ge A_j x_i-O_A(1).
$$
用 1785、1786 的记号，按本次槽序写 $\mu_{hj},y_{hj}$。直接计算有
$$
 \begin{aligned}
 3u_h-4\max_j\mu_{hj}&>0.001,\qquad
 A_0-4.7(P_h+3\gamma)>0.001,\\
 A_j-1.466-4.7(\tfrac12\ln y_{hj}+3\gamma)&>0.001\quad(j=1,2,3),\\
 2.281&<1.466+4.7(H_h-3\gamma)<2.282.                                \tag{2}
 \end{aligned}
$$
见[有理区间核验](../experiments/handbook_20261223/triangular_hashes_and_rotating_gaussian_prefixes.py)。第一个间隔保证 $2c-t$ 的值数可按第三列计，即使它恰是最新的特殊槽。负号及三个正号的容量间隔与 1786 式 (2) 保证负号组的值数相对于原预算至多为 $O(e^{-0.001x_i})$，每个正号组至多为原预算的常数倍。这里正号组计入 $T^{(i)}$，负号区间至多扩大 $1+2T^{(i)}/R_i$ 倍。由于第 $i$ 个前缀的平移数 $M_i$ 满足
$$
 \ln M_i=
 \begin{cases}
       1.53 x_i+O(1) & i<i_0,\\
       (1.466+4.7(H_h-3\gamma))x_i+O(1)& i_0\le i\le g ,
 \end{cases}
$$
两段均有 $M_i\gtrsim e^{0.001x_i}m_{i+1}$（$i<g$），而 $e^{0.33n}<M_g<e^{0.34n}$。

## 3　末层和总费用

令 $P=nP_0+\tfrac14\ln n$。末层在每个正号槽各用一个特殊盒，大小为
$$
             m_{s,j}=\lceil\exp(P/3-U_{gj})\rceil .
$$
三个 $U_{gj}$ 依序是 $0.16n,\ 0.16n/\tau,\ 0.16n/\tau^2$ 加 $O(B_n)$。故 $\ln m_{s,j}>0.10n$，最大者 $m_+$ 有 $0.24n<\ln m_+<0.25n$。全长平移使用全部盒的平移、$2U_n$，区间仍只动末层，取
$$
           T^{(s)}=\left\lceil e^{2P/3-(n/2)\ln y+g\chi/3}\right\rceil
$$
个偶数选择。由 1766 有 $T^{(s)}=e^{(V_0+o(1))n}=o(R_s)$。乘 1786 的 $M_*$ 得 (1) 的 $M$。

对所有盒的大小取乘积记为 $m$，对槽 $j$ 的特殊盒取乘积记为 $m(j)$，相应原词数的积记为 $A(j)$。又记 $R_*=\prod R_i$，$E_b=E_1,\ E_z=E_2,\ E_c=2^n E_3$。四组原位上界取常数倍
$$
          J_- = m R_*,\qquad J_j=A(j) E_j m/m(j)\quad(j=b,z,c).
$$
有 $m\asymp e^P,\ m(j)\asymp e^{P/3}$。每个正号槽的特殊盒个数为 $g/3+O(1)$，由 1779 式 (1)，移后与移前的词数比之积为 $\exp(-g\chi/3+O(1))$。故全长平移后的负号高斯值数由 $m$ 补足，正号各组利用
$$
                   T^{(s)} y^{n/2} e^{-g\chi/3}\asymp m/m(j)
$$
也未超出常数倍预算。负号各个前缀的上界可相加，因为前段缩小因子至多 $O(e^{-X_i})$，后段至多 $O(e^{-0.001x_i})$，原位和末层各计一次。

令 $J$ 为 $J_-,(\ln n)J_j$ 四数最大值向上取整。在末层按 1771 第 3 节加私有整数坐标，长度分别取 $\lfloor J/J_-\rfloor,\lfloor J/((\ln n)J_j)\rfloor$。补齐之前的记录数由 1779 得
$$
                  \asymp 2^n S_* R_* m \prod_j A(j) e^{-\alpha_* g}.
$$
因此
$$
 \frac{J^4}S\lesssim
 (\ln n)^3 e^{\alpha_*g}m^2\frac{E_b E_z E_c}{2^n S_*}
       \lesssim (\ln n)^3 e^{\alpha_*g}n e^{n\beta_G D_0},
$$
末步用 1766 式 (6)。全部取整损失有界，因为 $\sum_{i\le g}m_i^{-1}=O(1)$。又 $\ln S\asymp m_+$，这从最大盒的词数下界和 $\ln J=O(m_++n\ln n)$ 得到。$\square$

---

<a id="english"></a>

# Rotating the translation law at a growth factor of $57/25$

Use the constants of 1766 and write
$$
 \tau=57/25,\quad \tau_0=3/2,\quad r=1-\beta_G/3,\quad
 \chi=\ln((1-r)/r),\quad\alpha_*=-\ln r,\quad
 \Delta=1/\ln\tau_0-1/\ln\tau .
$$
As in [1771](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#english), take slots $a,b,c,z,t$, codes $F=b+c+z-a,\ I_*=F-a+t$ and groups of positions $\{a,2a-t\},\{b\},\{c,2c-t\},\{z\}$. Translations may be chosen separately at each prefix, supported on its layers.

**Theorem.** There are $g$ layers with one truncated cube each and a final layer. Both codes are injective. The record count $S$, full translation multiplicity $M$ and position budget $J$ satisfy
$$
 \begin{aligned}
 g&=\frac{\ln n}{\ln\tau}+\Delta\ln(\ln n\,\ln\ln n)+O(1),\\
 M&\asymp e^{nD_0} n^{-13/12}e^{g\chi/3},\\
 J^4/S&\lesssim e^{n\beta_G D_0} n e^{g\alpha_*}(\ln n)^3 .
 \end{aligned}
$$
The negative group admits bounds summing to $O(J)$ over prefixes. Each positive group costs $O(J/\ln n)$ per prefix before integer compression.

**Prefix construction.** Set $x_g=0.16(1-\tau^{-3})n$. Work backwards with ratio $\tau$ to the first term $x_{i_0}$ in $[B_n,\tau B_n)$ where $B_n=\ln n\,\ln\ln n$. Continue backwards with ratio $\tau_0$ until $x_1\in[A,\tau_0 A)$ with $A$ a sufficiently large constant. This gives the stated layer count. Set
$$
 m_i=\lceil e^{x_i}\rceil,\quad R_1=n^2,\quad
 R_i=(i+1)^2m_i^2\ (2\le i\le g),\quad s=g+1,\quad R_s=\lceil e^n\rceil .
$$
Use a cube of [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md#english) at each $i\le g$ and rotate its special slot among $b,z,c$. Each layer also has an interval with $a=-j$ for $0\le j<R_i$ and other slots zero. Use cuts $h_i=\lfloor4.7x_i\rfloor$ for $i_0\le i\le g$, followed by $n$, in [1786](1786_upper_triangular_projections_for_all_prefixes_of_the_translation_table.md#english). Indeed $h_g/n\to0.68855\ldots$. Place successive coordinate blocks in the indicated layers. There set $a=t=0,\ b=2B,\ z=2C,\ c=2Z+D$ with arbitrary $D\in\{0,1\}^n$. Each code reads $2(B+C+Z)+D$, determining the full Gaussian record.

Through layer $i$ translate each cube already present by its own adjustment. Translate only interval $i$ by $2k$ with $0\le k<T^{(i)}$. Write $X_i=\sum_{j\le i}x_j$. Order the positive slots by decreasing recency as special slot and write $U_{ij}$ for the cumulative sum of $x$ on layers special for slot $j$ in that order. The cube factors shrink by at least $e^{X_i}$ in the negative group and by at least $e^{X_i-U_{ij}}$ in positive group $j$.

For $i<i_0$, take $T^{(i)}=\lfloor e^{1.53 x_i}\rfloor$ with no Gaussian translation. The least positive saving in logarithms is at least
$$
 \left(\frac{\tau_0}{\tau_0-1}-\frac1{1-\tau_0^{-3}}\right)x_i-O_A(1)
                         >1.53 x_i-O_A(1).
$$
For $i\ge i_0$ take $T^{(i)}=\lfloor e^{1.466x_i}\rfloor$, $h=h_i$, and use $2U_h$ with $\lceil\exp((H_h-3\gamma)h)\rceil$ choices, $\gamma=10^{-6}$. Assign regression coefficients $0.356,0.123,0.002$ in order of recency. With
$$
              A_0=\frac{\tau}{\tau-1},\qquad
              A_j=A_0-\frac{\tau^{1-j}}{1-\tau^{-3}}\quad (j=1,2,3)
$$
we have $X_i\ge A_0x_i-O_A(1),\ X_i-U_{ij}\ge A_jx_i-O_A(1)$ by comparison with the backward geometric sequence of ratio $\tau$. In the current order, direct interval arithmetic gives
$$
 \begin{aligned}
 3u_h-4\max_j\mu_{hj}&>0.001,\quad A_0-4.7(P_h+3\gamma)>0.001,\\
 A_j-1.466-4.7(\tfrac12\ln y_{hj}+3\gamma)&>0.001\quad(j=1,2,3),\\
 2.281&<1.466+4.7(H_h-3\gamma)<2.282 .
 \end{aligned}
$$
Thus the squared position is covered whichever slot is special. The negative group uses $O(e^{-0.001x_i})$ of its original budget and each positive group at most a constant times its budget. The positive groups pay $T^{(i)}$ and the negative interval expands by at most $1+2T^{(i)}/R_i$. The prefix counts $M_i$ have logarithms $1.53x_i+O(1)$ before $i_0$ and $(1.466+4.7(H_h-3\gamma))x_i+O(1)$ thereafter. Thus $M_i\gtrsim e^{0.001x_i}m_{i+1}$ for $i<g$ and $e^{0.33n}<M_g<e^{0.34n}$.

**Final layer.** Put $P=nP_0+\tfrac14\ln n$. Add one special cube for each positive slot, of size $m_{s,j}=\lceil\exp(P/3-U_{gj})\rceil$. In order the three sums $U_{gj}$ equal $0.16n,\ 0.16n/\tau,\ 0.16n/\tau^2$ up to $O(B_n)$. All final log sizes exceed $0.10n$, with the largest $m_+$ satisfying $0.24n<\ln m_+<0.25n$. Translate all cubes, use $2U_n$, and allow $T^{(s)}=\lceil e^{2P/3-(n/2)\ln y+g\chi/3}\rceil$ even shifts on the last interval only. This is $e^{(V_0+o(1))n}=o(R_s)$, giving $M=M_*T^{(s)}$ as stated.

Let $m$ be the product of all cube sizes, $m(j)$ the product where $j$ is special and $A(j)$ the corresponding product of original word counts. Write $R_*=\prod R_i$ and $E_b=E_1,\ E_z=E_2,\ E_c=2^n E_3$. The original budgets up to constants are
$$
       J_-=mR_*,\qquad J_j=A(j) E_j m/m(j)\quad(j=b,z,c).
$$
We have $m\asymp e^P,\ m(j)\asymp e^{P/3}$. By 1779 the product of the translated word counts divided by the original counts at special cubes is $\exp(-g\chi/3+O(1))$ for each slot. At full translation $m$ covers the negative Gaussian cost, and $T^{(s)}y^{n/2}e^{-g\chi/3}\asymp m/m(j)$ covers the positives. The negative bounds sum since the earlier relative factors are $O(e^{-X_i})$ and then $O(e^{-0.001x_i})$.

Round the maximum of $J_-,(\ln n)J_j$ up to $J$. Add private coordinates as in 1771, Section 3, of lengths $\lfloor J/J_-\rfloor,\lfloor J/((\ln n)J_j)\rfloor$. Before padding the count is $\asymp 2^n S_* R_* m\prod_j A(j)e^{-g\alpha_*}$. Consequently
$$
 \frac{J^4}S\lesssim
 (\ln n)^3 e^{g\alpha_*}m^2\frac{E_b E_z E_c}{2^n S_*}
 \lesssim (\ln n)^3 e^{g\alpha_*} n e^{n\beta_GD_0}
$$
by 1766, (6). All rounding losses are bounded since $\sum m_i^{-1}=O(1)$. Finally $\ln S\asymp m_+$ from the largest cube and $\ln J=O(m_++n\ln n)$. $\square$
