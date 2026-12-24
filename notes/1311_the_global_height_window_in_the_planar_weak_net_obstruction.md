# 1311　平面弱网反设中归一化弓高的上下尺度

2026-12-24 UTC · 手册第 2 问 · [五段高度](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [真实弓高](751_a_single_positive_singular_direction_carries_all_late_errors.md#late) · [无参数正则方基](981_no_ninth_negligible_motion_and_an_integer_system_without_parameters.md#main) · [根的间隔](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个涉及大表自身规模的限制

假设对任意固定 $\xi>0$ 都没有 $f_2(R)=O(R^{3/2-\xi})$。取 954、975、981 的早期临界表，保留 954 的归一化坐标。记原行长参数为 $m$，点线总数为 $n=m^{3+o(1)}$，早期短区间长为 $\omega$，早期误差为 $\tau$。记
$$
          H_-=\min_{i\in W}H_i,\qquad H_+=\max_{i\in W}H_i,\qquad
          A=(2n/\omega)^{1+\log\log(4n)} .
$$
$W$ 是两次高度增长之间的一段。取缩短前后相差固定倍数的 $\omega$ 均可，亦可把 $\omega$ 截到 $1/n$ 以下，即取 $\min(\omega,1/n)$。

**定理。** 这列阻碍表可取到
$$
       m^{1-o(1)}\ \le\ \log(1/H_+)\ \le\ \log(1/H_-)
                          \ \le\ \exp(m^{o(1)}),
       \qquad \log(1/\omega)\le\exp(m^{o(1)}).                      \tag{1}
$$
其中最后一项对按 954、953 **实际选出的**尺度断言，任意再把 $\omega$ 缩小则不作保证。对 $W$ 中按 751 选出的跨组三点，在四点标架归一化后的行列式绝对值 $D$ 满足
$$
          m^{1-o(1)}\le \log(1/D)\le\exp(m^{o(1)}) .                 \tag{2}
$$
在 981 的正则解上亦成立，固定其恢复复杂度时上端可用相应的 1306 界。此处的 $\exp(m^{o(1)})$ 表示对每个固定 $\delta>0$ 充分大时不超过 $\exp(m^\delta)$。

<a id="growth"></a>

## 2　第二段增长也要压过换图成本

按 954 第 5 节，先固定 $k\ge2$，用 $1/k$ 和 $1$ 两个指数，再使 $k$ 趋于无穷得对角序列。由 953 式 (1)，无论 $\omega$ 多小，两个过渡段都有同样类型的增长。其一给 $2^{m^{1-o(1)}}$，另一给 $Q_1^{m^{1/k-o(1)}}$，其中 $\log(2n/\omega)=O(\log^3(2m)\log Q_1)$。在第 $k$ 步让后一个增长的对数同时压过 $\log^k(2m)\log(2n/\omega)$。两下界取几何平均，得对每个固定 $b>0$，沿同一序列
$$
 \frac{H_-}{\tau},\quad \frac{\min_F H_i}{H_+}
       \ \ge\ 2^{m^{1-o(1)}}(2n/\omega)^{\log^b(2m)} .             \tag{3}
$$
前一分母若为零，相应不等式写成乘法形式。正纵向缩放各段相同。

在 975 限制点后，仍有 $m^{3+o(1)}$ 个点，每点在 $W,F$ 均有 $m^{1-o(1)}$ 次指定出现。按 751 第 2 节重选两段长行，各自三组。$F$ 的一次跨组三点给弓高至少 $\min_F H_i/32$，而归一化的 $|Y|=O(m^{3+o(1)})$，所以 $\min_F H_i\le m^{O(1)}$。对 $W$ 的每次跨组三点，横距至少 $\omega$，真弓高在 $[H_-/32,H_+/50]$。于是原仿射三阶行列式绝对值在
$$
                       [\,\omega H_-/32,\ H_+/50\,]
$$
内。乘上 759 标架矩阵的行列式与三个齐次归一因子，真值 $D$ 满足
$$
                      A^{-O(1)} H_-\le D\le A^{O(1)}H_+ .           \tag{4}
$$
由 (3)，$D\le2^{-m^{1-o(1)}}$ 且 $A^{O(1)}\tau=o(D)$。即使用 $A$ 的任意固定对数幂作放大因子也成立。

<a id="bound"></a>

## 3　代数值排除更小的尺度

固定任意 $\delta>0$。在同一表上使用 981，取至多 $m^{\delta/3}$ 个种子。其正则解中相应行列式绝对值 $D'$ 与 $D$ 之比趋于一。事实上坐标扰动为 $A^{O_\delta(1)}\tau$，而行列式在该盒内的一阶导数有幂界，故可用 (3)、(4)。$D'$ 非零，且是 $r\le2m^{\delta/3}$ 个正则根分量的固定复杂度有理式。由 1306，
$$
              \log(1/D)\le \exp(O_\delta(m^{\delta/3})).
$$
另一方面由 (3)、(4)，$\log(1/D)$ 至少是 $\log(1/H_+)$ 的一半，后者支配 $\log(2n/\omega)$ 的任意固定倍数。故 $\log(1/H_+),\log(1/\omega)\le\exp(m^\delta)$。这一步直接界住的是 $H_+$，因为所选 $W$ 行未必有最小高度。

为同时界住 $H_-$，把原 $W$ 段在选取时再分为一对连续段，先用一段给上述非零行列式，再用后一段作为定理中的 $W$。具体地，953 的多段选取先取
$$
                         E,\ B_1,\ W_0,\ W,\ B_2,\ F .
$$
在其原证明中用 $B_1,B_2$ 两段计费，分别到 $W_0$ 之前、从 $W$ 之后。754–759 所用的过渡增长以及 954 第 2 节的归一化均可把 $W_0,W$ 看成合并中段。两段分别有上述共同出现数，故可分开调用 751。于是 $\max_{W_0}H_i\le H_-$，对 $W_0$ 的上端所作估计正好给出 $H_-$ 的下界。再对 $W$ 用 (4) 即得全部结论。$\square$

(1) 不限制最早一行原始误差有多小。上端仍远大于任何固定次幂，不能用它把 $m^{1-o(1)}$ 个晚期高度档数压成矛盾。

<a id="english"></a>

## English proof

Assume there is no fixed power improvement over exponent $3/2$ for general planar weak nets. Use the early critical table of 954, 975 and 981, in the normalization of 954. Let $m$ be the original row length parameter, $n=m^{3+o(1)}$ the vertex count, $\tau$ the early error, $\omega$ the separation scale chosen there, $H_-,H_+$ the extreme heights in the intermediate interval $W$, and $A$ as in Section 1. Then the obstruction can be chosen to satisfy (1) and (2). The separation estimate concerns the chosen scale, not arbitrarily smaller replacements.

In the diagonal choice of Section 5 of 954 use exponents $1/k$ and $1$ for each fixed $k$ before letting $k$ increase. Both transitions in (1) of 953 grow by at least $2^{m^{1-o(1)}}$ and also by $Q_1^{m^{1/k-o(1)}}$. Since $\log(2n/\omega)=O(\log^3(2m)\log Q_1)$, make the latter logarithm dominate $\log^k(2m)\log(2n/\omega)$ at step $k$. Taking the geometric mean gives (3) for every fixed $b$ on the same sequence. All heights undergo the same positive vertical scaling.

After restricting labels in 975, each still has $m^{1-o(1)}$ uses in both $W$ and $F$. Reselect long rows and three groups in each by Section 2 of 751. One triple in $F$ gives $\min_F H_i\le m^{O(1)}$ by the bound on the ordinates. Every selected cross-group triple in $W$ has abscissa gap at least $\omega$ and interpolation error in $[H_-/32,H_+/50]$. The affine determinant is in magnitude between $\omega H_-/32$ and $H_+/50$. The frame determinant and the three normalization factors have power bounds in both directions. Thus (4) holds, and (3) gives $D\le2^{-m^{1-o(1)}}$ while even fixed polylogarithmic powers of $A$ times $\tau$ are negligible relative to $D$.

Fix $\delta>0$ and use 981 with at most $m^{\delta/3}$ seeds on the same early table. The regular root gives a nonzero corresponding determinant with magnitude $D'=(1+o(1))D$, since the perturbation is at most $A^{O_\delta(1)}\tau$. This is a bounded-complexity rational evaluation on at most $2m^{\delta/3}$ root components. By 1306 its negative logarithm is at most $\exp(O_\delta(m^{\delta/3}))$. From (3) and (4), $\log(1/D)$ is at least half $\log(1/H_+)$, which in turn dominates $\log(2n/\omega)$. This controls $H_+$ and $\omega$ for arbitrary $\delta$.

The selected row need not minimize the height. To control the lower endpoint choose six intervals $E,B_1,W_0,W,B_2,F$ at the outset in the multiple-interval argument of 953. Charge growth on $B_1,B_2$ as before, using the combined middle interval for normalization. Both $W_0$ and $W$ have the common occurrence property separately. Apply 751 separately and bound the upper endpoint of $W_0$ by the argument above. Since it is at most $H_-$, this proves (1) and hence (2). The earliest residual can still be much smaller. $\square$
