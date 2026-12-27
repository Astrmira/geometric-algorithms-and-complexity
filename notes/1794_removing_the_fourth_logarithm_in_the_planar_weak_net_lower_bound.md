# 1794　固定首层，平面一般凸集弱网下界不再损失四重对数

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [五项标记](1791_five_monomials_from_a_private_interval_for_the_slope_tag.md#main) · [前缀表](1793_small_prime_rank_losses_in_triangular_projections_with_a_fixed_first_cut.md#main) · [轮换](1787_rotating_the_translation_law_at_a_growth_factor_of_57_over_25.md#main) · [整数压缩](1788_a_third_logarithm_exponent_below_four_in_the_planar_weak_net_lower_bound.md#main) · [核验](../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py) · [English proof](#english)

<a id="main"></a>

设 $R=1/\varepsilon,\ X=\log_2\log_2 R$，用 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的高斯临界值 $\beta_G\approx1.94007526274943$。令
$$
 \begin{aligned}
  r&=1-\beta_G/3,\quad \chi=\ln((1-r)/r),\quad \alpha_*=-\ln r,\quad
           \mathcal E=-r\ln r-(1-r)\ln(1-r),\qquad \tau=2.28214,\\
  \xi&=1+13\beta_G/12+\mathcal E/\ln\tau,\qquad
                    3.8888768516<\xi<3.8888768517,\\
  G(R)&=\frac{(\log_2R)^4}{X^{\beta_G}(\ln X)^\xi}.
 \end{aligned}
$$

**定理。** 充分大的 $R$ 下，对平面一般凸集，
$$
 \boxed{\displaystyle
       f_2(R)=\Omega(RG(R)),\qquad
       F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})\quad(b_*\ge C\log_2R).}    \tag{1}
$$
均可用无三点共线的样本，第二式还要求样本是 $[-2^{b_*},2^{b_*}]^2$ 中的整数点。刺点可任取。特别地，两式都可把 $\xi$ 换成 $3.889$。与 1788 的精确式相比，这里从第一层就采用同一倍率，且各组位置上界都可直接相加。

## 1　所有前缀都用一套参数

取 1792、1793 的固定 $A$，允许再增大。设
$$
    x_g=0.16(1-\tau^{-3})n,\quad x_{i-1}=x_i/\tau,\qquad
    A\le x_1<\tau A,\quad g=\ln n/\ln\tau+O(1),\quad s=g+1 .
$$
按 1787 轮换特殊槽，前 $g$ 层各用 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) 的一个截断盒。用
$$
  m_i=\lceil e^{x_i}\rceil,\quad R_i=(i+1)^2m_i^2,\quad
  h_i=\lfloor\kappa x_i\rfloor,\quad \kappa=4.74702,\qquad
  T^{(i)}=\lfloor e^{t_0 x_i}\rfloor,\quad t_0=1.469595 .
$$
区间仍取 $a=-j,\ 0\le j<R_i$，其余槽为零。末层 $h_s=n,\ R_s=\lceil e^n\rceil$。此处 $0.69<\kappa x_g/n<0.70$，故切点满足 1792。前缀高斯坐标分段放在相应各层，采用 1793 的表，在这些坐标上用
$$
      a=t=0,\quad b=2B,\quad z=2C,\quad c=2Z+D,\quad D\in\{0,1\}^n .
$$
两码 $F=b+c+z-a,\ I_*=F-a+t$ 在高斯坐标上给出 $2(B+C+Z)+D$，因而恢复该部分的全部记录。

每个前缀平移取已走过各盒的唯一平移、高斯部分的 $2U_{h_i}$、以及当前区间的 $2j,\ 0\le j<T^{(i)}$，其余取零。正号槽按最近一次为特殊槽的次序从新到旧编号，1792 中回归系数也按此顺序取。记
$$
        A_0=\frac{\tau}{\tau-1},\qquad
        A_j=A_0-\frac{\tau^{1-j}}{1-\tau^{-3}}\quad(1\le j\le3).
$$
到第 $i$ 层的盒对负号组给出至少 $A_0x_i-O_A(1)$ 的对数节省，对正号组 $j$ 给出至少 $A_jx_i-O_A(1)$ 的对数节省。这是对 $x_i,x_i/\tau,\ldots$ 求和，正号槽跳过自己特殊的各项。取 $\delta=3\cdot10^{-6},\ \gamma=10^{-8}$，由[有理区间计算](../experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py)，在 $h=h_i<n$ 时
$$
 \begin{aligned}
    3u_h-4\mu_{hj}&>\delta,\qquad A_0-\kappa(P_h+3\gamma)>\delta,\\
    A_j-t_0-\kappa(\tfrac12\ln y_{hj}+3\gamma)&>\delta,\qquad
                      t_0+\kappa(H_h-3\gamma)>\tau+\delta.            \tag{2}
 \end{aligned}
$$
因此用 1793 式 (2) 后，负号组及每个正号组移后的值数上界都至多为原预算的 $O_A(e^{-\delta x_i})$ 倍。区间只在当前层动，负号组因子为 $O(1+2T^{(i)}/R_i)$，各正号组已计 $t_0x_i$。包括 $2a-t,2c-t$ 在内的上界可直接对前缀求和。逐前缀截齐平移数，记为 $M_i$，则
$$
 \ln M_i=(t_0+\kappa(H_h-3\gamma))x_i+O(1),\qquad
 M_i\gtrsim m_{i+1}e^{\delta x_i}\ (i<g),\qquad
                   e^{0.33n}<M_g<e^{0.34n}.                        \tag{3}
$$

## 2　末层与费用

按 1787 第 3 节令 $P=nP_0+\tfrac14\ln n$，$U_j$ 记槽 $j$ 在前 $g$ 个盒为特殊槽时的 $x_i$ 之和，此处与高斯平移用下标区分。末层各正号槽再用一个特殊盒，其尺寸及区间平移数取
$$
  m_{s,j}=\lceil e^{P/3-U_j}\rceil,\qquad
      T^{(s)}=\left\lceil e^{2P/3-(n/2)\ln y+g\chi/3}\right\rceil .
$$
从新到旧有 $U_j=0.16n/\tau^{j-1}+O_A(1)$。故 $\ln m_{s,j}>0.10n$，最大尺寸 $m_+$ 满足 $0.24n<\ln m_+<0.25n$，且 $T^{(s)}=o(R_s)$。全长平移取所有盒的平移、$2U_n$ 及末区间的 $T^{(s)}$ 个偶数选择。由 1793 得
$$
              M=M_* T^{(s)}\asymp n^{-13/12}e^{nD_0+g\chi/3}.       \tag{4}
$$

令 $m$ 为盒尺寸乘积，$m(j)$ 为槽 $j$ 特殊时的尺寸乘积，$A(j)$ 为这些盒的原词数乘积，$R_*=\prod_i R_i$。记 $E_b=E_1,\ E_z=E_2,\ E_c=2^n E_3$。原位预算取
$$
            J_-=mR_*,\quad J_j=A(j)E_j m/m(j),\qquad
                          J=\lceil\max(J_-,J_b,J_c,J_z)\rceil .
$$
有 $m\asymp e^P,\ m(j)\asymp e^{P/3}$。全长平移后，各正号槽特殊盒的词数因子为 $e^{-g\chi/3+O(1)}$，而 $T^{(s)} y^{n/2} e^{-g\chi/3}\asymp m/m(j)$。负号槽用 $m$ 抵消末点平移图像的费用。故原位和全长移后的值数均在各自预算的常数倍内。结合第 1 节，末层每个槽只须给出 $\lfloor J/J_i\rfloor$ 个私有整数，$i=-,b,c,z$，其余槽、$t$ 和平移在该坐标为零。两码分别单射，所有前缀位置合计为 $O(J)$。

由 1779，补私有量前的记录数为常数倍 $2^n S_*R_*m\prod_j A(j)e^{-g\alpha_*}$。补齐后的记录数 $S$ 因而满足
$$
 \frac{J^4}{S}\lesssim e^{g\alpha_*}m^2\frac{E_b E_z E_c}{2^n S_*}
                 \lesssim n e^{n\beta_G D_0+g\alpha_*}.              \tag{5}
$$
此处 $K_n$ 的各坐标精度全部约去，用了 1766 式 (6)。所有盒取整误差有界，因 $\sum_i 1/m_i$ 有界。最大盒给出 $\ln J\asymp m_+$，而 $\ln J_-=O_A(n)$。特别地
$$
      \ln S=4\ln J+O_A(n),\qquad
             \ln\lfloor J/J_-\rfloor=\ln J+O_A(n).                  \tag{6}
$$

## 3　压成整数并分离所有早期平移

用 1788 第 2 节的线性压缩，改成
$$
 H_i=\lceil e^{C_1m_i}\rceil\ (i<s),\quad H_s=C_2S,\qquad
 D_1=1,\quad D_{i+1}=2^{\lceil\log_2(64H_i)\rceil}.
$$
这里 $H_i$ 是整数尺度，1793 的高斯速率只用于前两节。仍有 $H_{i+1}\ge100H_i,\ D_iR_i\le H_i/100$。首个 $H_1$ 有与 $n$ 无关的上界。区间乘 $D_i$，各前层核心系数仍独立均匀取绝对值至多 $\lfloor H_i/m_i^2\rfloor$ 的整数。高斯部分在第 $i$ 层以前至多有 $h_i$ 个坐标，每项为 $O(h_i^{9/2})$，故前层每个核心槽及平移的 $\ell_1$ 范数均为 $O(m_i)$。末层核心仍用模素数 $p_*\in[H_s,2H_s]$ 的均匀线性型。

按 1788 的两码进位对删去同类碰撞。对于最高相异核心码在 $i<s$ 的情形，高层区间仍须相等。前 $i$ 层所有可能的向量码数至多 $e^{C_3m_i}$，因区间的对数费用为 $O_A(x_i+\ln^2(i+1))$，盒有 $O(m_i)$ 个有界坐标，高斯部分的对数费用为 $O(h_i\ln h_i)$。由全长向量码单射，每条记录需比较的候选至多此数。两码的总删除概率为
$$
             O(1/C_2)+O\left(\sum_{i<s}m_i^2 e^{-(C_1-C_3)m_i}\right).
$$

**平移必须另查。** 第一块的整数尺度固定，不能把所有末点平移对都按首块的单点概率相加。置 $H_0'=0,\ H_{i-1}'=H_{i-1}$（$i>1$）。在每层 $i$ 排除以下事件。某个非零的本层高斯平移差投影后，距零至多
$$
                          8H'_{i-1}+2D_iR_i .                       \tag{7}
$$
末层用模 $p_*$ 的圆周距离。每层全部可能的高斯平移差只有 $\exp(O(h_i\ln h_i))$ 种，包含两倍系数。前层每种坏事件概率至多
$$
             O\left((1+H'_{i-1}+D_iR_i)m_i^2/H_i\right).
$$
故对 $i<s$ 的并集概率可任意小，因 $m_{i-1}=O(m_i^{1/\tau})$，$h_i=O(\ln m_i)$，取 $C_1$ 充分大。末层的总概率至多
$$
              \exp(O(n\ln n))(1+H_g+D_sR_s)/p_*=o(1)
$$
由 (6) 和 $x_g<0.15n$ 得到。另排除末层负号私有系数 $\alpha$ 为零的情形，概率 $1/p_*$。

避开这些事件时，同一记录两次指定前缀平移若高斯部分不同，取其最后相异高斯层 $i$。更低层像差合计小于 $8H'_{i-1}$，各盒平移固定。若当前区间就在 $i$，(7) 足以防止抵消。若当前区间在更高层，其非零差至少为 $D_{i+1}$，超过前 $i$ 层的全部差，零差仍用 (7)。高斯部分相同时只须区分区间。故所有记录的所有组内平移各自单射。

取常数使上述全局坏事件总概率小于 $1/4$，两码同类冲突的期望删除比例小于 $1/8$。于是可保留至少半数记录，再选最大进位对类。各组时刻位为平移加 $5H_i$，在 $[2H_i,8H_i]$ 内，置 $B_*=256H_s$。两码及各槽绝对值小于 $16H_s$，移后值数仍为 $O(J)$，因为仅末层的取模会为同向量读数增加常数种代表。

取 $N_0=\lceil p_*^{1/5}\rceil$ 作 1791 的数字底数。由 (6) 有 $\lfloor J/J_-\rfloor\ge N_0$，因此能用负号私有量实现五个单项标记。按该篇取主码的整商类和余数半区间，最后有 $S'\asymp S$ 条记录。标记所需的全部移后位置仍为 $O(J)$，绝对值仍为 $O(B_*)$。

## 4　只取前缀组中的位

令 $\pi=2^{-44}$，在充分大范围内取首个满足
$$
              n^{-13/12} e^{nD_0} n^{\chi/(3\ln\tau)}\ge C_4 X
$$
的整数 $n$。由相邻比和 (4)，固定 $C_4$ 足够大时有 $M\asymp X,\ M\ge24X/\pi,\ n\asymp\ln X$。代入 (5)，用 $\alpha_*-\beta_G\chi/3=\mathcal E$ 得
$$
                    J^4/S'\lesssim X^{\beta_G}(\ln X)^\xi.           \tag{8}
$$
时钟直接取全部前缀组，位数 $m'=M+\sum_{i\le g} M_i=M+o(X)$。对 [1776](1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md#main) 取所有组终点为指定前缀，取 $X\le p\le12X,\ q=2^p$。由 (3) 和 $A$ 足够大，有 $\sum_k 4/(\pi k)\le1/4,\ \pi m'\ge2p$。没有允许进位的轴。

逐线选位后，记 $\mu(v)$ 为半径 $2^{-v}$ 区间的最大行内时刻比例。至下一组的 $16H_i$ 以前用上一终点保证的自由位，首组直接取一作比例上界。对每个固定 $C'>0$，
$$
       \sum_{v=0}^{\lfloor C' B_*\rfloor}\mu(v)
            \lesssim_{C'} H_1+\sum_{i=2}^s H_i 2^{-\pi M_{i-1}/2}
            =O_{C'}(1).
$$
确实末组之前的总位数为 $o(X)$，中段用 (3) 的额外因子 $e^{\delta x_{i-1}}$，末段用 $M_g>e^{0.33n}$ 和 $\ln H_s=O(e^{0.25n})$。

## 5　平面计数

取 $W=\lceil C_5(S'X^{\beta_G}(\ln X)^\xi)^{1/4}\rceil$。由 (8)，可以容纳每轴所需位置，$W=o(B_*)$ 且 $\ln S'=o(X)$。按 1791 使用 1774 的投影，至多 44 个活动普通轴，全部轴用二选一数字。取 $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$，$\lfloor X/2\rfloor\le j\le\lceil2X\rceil$。补齐轴数及位数后源直积大小 $\mathcal N$ 满足
$$
             \log_2\mathcal N=C_6hW+m'S'+2B_*+1,\qquad
                         q/2<h^4 S'\le q .
$$
每给定方向有至少 $3\mathcal N/(16q)$ 条行，同给定方向的整条实线不交。由 [1778](1778_a_fifth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) 的保空交、共点及扰动论证，粗指标舍去后用 1791 的参照行计数，每个刺点总共只标记 $O(q)$ 个时刻。取每行一半点的凸包，得横截数 $\Omega(\mathcal N)$ 和分数费用至多 $2\mathcal N/q$。

相邻规模夹逼仍有 $\log_2(2\mathcal N/q)\sim C_6 hW$，故 $q\asymp(\log_2 R)^4 S'/W^4\asymp G(R)$。所有新增项的位数为 $O(B_*)$，且 $h^4 B_*=O(q),\ \log_2\mathcal N=o(q)$。按 [1775 第 2 节](1775_a_ninth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) 做整数化、去共线、分离副本及位预算缩小，得到 (1)。$\square$

---

<a id="english"></a>

# 1794　Removing the fourth logarithm in the planar weak net lower bound

Let $R=1/\varepsilon$, $X=\log_2\log_2R$, and take $\beta_G$ from 1766. Set
$$
 r=1-\beta_G/3,\quad\chi=\ln((1-r)/r),\quad\alpha_*=-\ln r,\quad
 \mathcal E=-r\ln r-(1-r)\ln(1-r),\quad \tau=2.28214,
$$
$$
 \xi=1+13\beta_G/12+\mathcal E/\ln\tau\in(3.8888768516,3.8888768517),
               \qquad G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}(\ln X)^\xi}.
$$

**Theorem.** For sufficiently large $R$ and arbitrary planar convex sets,
$$
     f_2(R)=\Omega(RG(R)),\qquad
     F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})\quad(b_*\ge C\log_2 R).
$$
The samples can have no three collinear points and in the second bound have integer coordinates of magnitude at most $2^{b_*}$. Piercing points are unrestricted. One can relax $\xi$ to $3.889$.

**Uniform prefixes.** With the large fixed $A$ of 1792 and 1793 take $x_g=0.16(1-\tau^{-3})n,\ x_{i-1}=x_i/\tau$, stopping at $A\le x_1<\tau A$. Thus $g=\ln n/\ln\tau+O(1)$, $s=g+1$. Rotate the special positive slot as in 1787, with one truncated cube from 1779 at each of the first $g$ layers. Set
$$
 m_i=\lceil e^{x_i}\rceil,\quad R_i=(i+1)^2m_i^2,\quad
 h_i=\lfloor\kappa x_i\rfloor,\quad \kappa=4.74702,\qquad
 T^{(i)}=\lfloor e^{t_0 x_i}\rfloor,\quad t_0=1.469595.
$$
Each interval has $a=-j$ for $0\le j<R_i$ and zeros elsewhere. Take $h_s=n,\ R_s=\lceil e^n\rceil$. Since $0.69<\kappa x_g/n<0.70$, the cuts meet 1792. Insert the successive Gaussian blocks from 1793 with $a=t=0,\ b=2B,\ z=2C,\ c=2Z+D$, $D\in\{0,1\}^n$. Both $F=b+c+z-a$ and $I_*=F-a+t$ read $2(B+C+Z)+D$ in these coordinates, recovering that part of the record.

Use the prescribed translations on the cubes through the current layer, Gaussian shift $2U_{h_i}$ and even choices $2j$ for $0\le j<T^{(i)}$ on the current interval only. Order the three positive slots by recency of being special and assign the regression coefficients of 1792 in that order. Put $A_0=\tau/(\tau-1)$ and $A_j=A_0-\tau^{1-j}/(1-\tau^{-3})$ for $j=1,2,3$. Summing the geometric sequence and omitting the terms where a given positive slot is special shows that the cubes save at least $A_j x_i-O_A(1)$ log units in that slot, and $A_0 x_i-O_A(1)$ in the negative group.

With $\delta=3\cdot10^{-6}$ and $\gamma=10^{-8}$ the rational checks give at each proper cut $h=h_i$
$$
 \begin{aligned}
  3u_h-4\mu_{hj}&>\delta,\qquad A_0-\kappa(P_h+3\gamma)>\delta,\\
  A_j-t_0-\kappa(\tfrac12\ln y_{hj}+3\gamma)&>\delta,\qquad
                     t_0+\kappa(H_h-3\gamma)>\tau+\delta .
 \end{aligned}
$$
Applying 1793, (2) gives a translated count at most $O_A(e^{-\delta x_i})$ times the original budget in every group. The current interval costs $O(1+2T^{(i)}/R_i)$ in the negative group and $t_0 x_i$ log units already charged in each positive group. Thus all counts including the square positions sum over prefixes. Trim each group to $M_i$ translations per record with
$$
 \ln M_i=(t_0+\kappa(H_h-3\gamma))x_i+O(1),\quad
 M_i\gtrsim m_{i+1}e^{\delta x_i}\ (i<g),\qquad
                  e^{0.33n}<M_g<e^{0.34n}.
$$

**Last layer and cost.** Put $P=nP_0+\tfrac14\ln n$ and let $U_j$ here denote the sum of the preceding $x_i$ with special slot $j$. Add one cube for each positive slot with $m_{s,j}=\lceil e^{P/3-U_j}\rceil$ and take $T^{(s)}=\lceil e^{2P/3-(n/2)\ln y+g\chi/3}\rceil$. In recency order $U_j=0.16n/\tau^{j-1}+O_A(1)$, so all last log sizes exceed $0.10n$ and the largest $m_+$ satisfies $0.24n<\ln m_+<0.25n$. Also $T^{(s)}=o(R_s)$. Full translations use all cube shifts, $2U_n$ and the last interval choices, giving
$$
              M=M_* T^{(s)}\asymp n^{-13/12} e^{nD_0+g\chi/3}.
$$

Write $m$ for the product of cube sizes, $m(j)$ for that product over cubes special at $j$, $A(j)$ for the corresponding original word count product and $R_*=\prod R_i$. Use $E_b=E_1,E_z=E_2,E_c=2^n E_3$ and budgets $J_-=mR_*$, $J_j=A(j)E_jm/m(j)$, $J=\lceil\max(J_-,J_b,J_c,J_z)\rceil$. Then $m\asymp e^P$, $m(j)\asymp e^{P/3}$. At full translation each positive special word count changes by $e^{-g\chi/3+O(1)}$ and $T^{(s)} y^{n/2}e^{-g\chi/3}\asymp m/m(j)$. The negative budget pays for the Gaussian translations with $m$. Add private integers of lengths $\lfloor J/J_i\rfloor$ in the last layer, one per slot, zero elsewhere including $t$ and translations. Both vector codes are injective and all position counts summed over prefixes are $O(J)$.

By 1779 the unpadded record count is comparable to $2^n S_* R_*m\prod_j A(j)e^{-g\alpha_*}$. The padded count $S$ therefore satisfies
$$
         J^4/S\lesssim e^{g\alpha_*}m^2 E_bE_zE_c/(2^n S_*)
                   \lesssim n e^{n\beta_G D_0+g\alpha_*}
$$
by 1766, (6), with all coordinate scales in $K_n$ cancelling. Rounding losses are bounded by summability of reciprocal cube sizes. We have $\ln J\asymp m_+$ and $\ln J_-=O_A(n)$, hence $\ln S=4\ln J+O_A(n)$ and $\ln\lfloor J/J_-\rfloor=\ln J+O_A(n)$.

**Integer compression.** Use 1788, Section 2 with scales $H_i=\lceil e^{C_1 m_i}\rceil$ for $i<s$, $H_s=C_2S$, $D_1=1$, $D_{i+1}=2^{\lceil\log_2(64H_i)\rceil}$. Here $H_i$ denotes the integer scale. We still have $H_{i+1}\ge100H_i,\ D_i R_i\le H_i/100$, with $H_1$ bounded independently of $n$. Multiply intervals by $D_i$ and choose independent uniform integer coefficients of magnitude at most $\lfloor H_i/m_i^2\rfloor$ in each early core. The Gaussian part has at most $h_i$ entries through layer $i$, each $O(h_i^{9/2})$, so the core slot and translation norms in $\ell_1$ are $O(m_i)$. Use a uniform linear form modulo a prime $p_*\in[H_s,2H_s]$ for the final core.

Delete code collisions within common carry pairs as in 1788. At highest differing core code $i<s$, higher intervals must agree. The possible vector code prefixes number at most $e^{C_3m_i}$, since the interval log count is $O_A(x_i+\ln^2(i+1))$, cubes have $O(m_i)$ bounded entries and the Gaussian log count is $O(h_i\ln h_i)$. By full vector injectivity this bounds the candidates. The per-record loss for both codes is $O(1/C_2)+O(\sum_{i<s}m_i^2 e^{-(C_1-C_3)m_i})$.

Since the first scale is fixed we check translations simultaneously at each layer. Put $H'_0=0,\ H'_{i-1}=H_{i-1}$ for $i>1$. Exclude any nonzero Gaussian translation difference in layer $i$ mapping within $8H'_{i-1}+2D_iR_i$ of zero, using circular distance modulo $p_*$ at the last layer. There are only $\exp(O(h_i\ln h_i))$ possible differences per layer, including the doubling. At early layers the probability per difference is $O((1+H'_{i-1}+D_iR_i)m_i^2/H_i)$. Their union probability can be made arbitrarily small since $m_{i-1}=O(m_i^{1/\tau})$ and $h_i=O(\ln m_i)$. The last layer costs at most $\exp(O(n\ln n))(1+H_g+D_sR_s)/p_*=o(1)$ by $x_g<0.15n$ and the size of $S$. Also exclude a zero coefficient $\alpha$ for the private negative coordinate, at cost $1/p_*$.

For two shifts in a group take the highest differing Gaussian layer. Lower differences sum to less than $8H'_{i-1}$ and the cubes are fixed. If the current interval is at this layer, the excluded event prevents cancellation. At a higher layer a nonzero interval difference is at least $D_{i+1}$ and dominates, while a zero difference is covered as before. Identical Gaussian translations can differ only on the interval.

Make the global failure probability less than $1/4$ and expected code deletion proportion less than $1/8$. Keep at least half the records and pass to a largest carry pair class. Add $5H_i$ to each group of shifts to place it in $[2H_i,8H_i]$. Take $B_*=256H_s$. Slots and codes have magnitude below $16H_s$, and the summed counts are $O(J)$ since only the last core uses representatives. Set $N_0=\lceil p_*^{1/5}\rceil$. We have $\lfloor J/J_-\rfloor\ge N_0$ by the log sizes above. Thus 1791 gives the five monomial tags, with $S'\asymp S$ records after quotient and half-interval selection. All tagged positions still cost $O(J)$ in total and have magnitude $O(B_*)$.

**Clocks.** Put $\pi=2^{-44}$ and take the least sufficiently large $n$ with $n^{-13/12} e^{nD_0} n^{\chi/(3\ln\tau)}\ge C_4 X$. For large fixed $C_4$, successive ratios give $M\asymp X,\ M\ge24X/\pi,\ n\asymp\ln X$. Using $\alpha_*-\beta_G\chi/3=\mathcal E$ yields $J^4/S'\lesssim X^{\beta_G}(\ln X)^\xi$. Use just the prefix groups with $m'=M+\sum_{i\le g} M_i=M+o(X)$ clock positions. For $X\le p\le12X,\ q=2^p$, prescribe all group endpoints in 1776. For large $A$, $\sum_k4/(\pi k)\le1/4,\ \pi m'\ge2p$. No extra axes for carries are needed.

For the selected rows the maximum time fraction in intervals of radius $2^{-v}$ satisfies, for each fixed $C'>0$,
$$
          \sum_{v=0}^{\lfloor C' B_*\rfloor}\mu(v)
              \lesssim_{C'} H_1+\sum_{i=2}^s H_i 2^{-\pi M_{i-1}/2}
              =O_{C'}(1).
$$
Indeed use the trivial bound through $16H_1$, then the preceding endpoint through each $16H_i$ and the remaining range for the final summand. The positions before the final group number $o(X)$. Use the extra factor $e^{\delta x_{i-1}}$ in the intermediate groups and $M_g>e^{0.33n}$ versus $\ln H_s=O(e^{0.25n})$ for the last group.

**Plane.** Set $W=\lceil C_5(S'X^{\beta_G}(\ln X)^\xi)^{1/4}\rceil$, enough for the positions per axis, with $W=o(B_*)$ and $\ln S'=o(X)$. Use 1774 as modified by 1791 with at most 44 active ordinary axes, all using binary choices. Take $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$, $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$. Padding axes and positions gives
$$
          \log_2\mathcal N=C_6 hW+m'S'+2B_*+1,\qquad
                         q/2<h^4S'\le q.
$$
There are at least $3\mathcal N/(16q)$ rows per prescribed direction, with disjoint full lines for that direction. As in 1778 use generic perturbation, preservation of empty intersections and concurrency, then the reference row count of 1791 after the coarse reductions. Each piercing point marks $O(q)$ times. Half row hulls give transversal number $\Omega(\mathcal N)$ and fractional cost at most $2\mathcal N/q$.

Since $\log_2(2\mathcal N/q)\sim C_6hW$, bracketing by consecutive sizes gives $q\asymp(\log_2 R)^4S'/W^4\asymp G(R)$. Added terms cost $O(B_*)$ bits and $h^4 B_*=O(q)$, $\log_2\mathcal N=o(q)$. The integer realization, removal of collinear triples, separated copies and bit reduction of 1775, Section 2 now apply. $\square$
