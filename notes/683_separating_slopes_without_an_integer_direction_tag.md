# 683　用四个幂的和分开斜率

2026-12-19 · [English proof](#english) · [行列式消去](293_four_direction_indices_in_planar_weak_nets.md#map) · [两参考估计](681_marking_unequally_spaced_rows_by_two_slope_references.md#two) · [数位和时钟](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#main) · [总计](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main)

<a id="main"></a>

## 1　八个指标和块号

沿用 682 的全部记号，令
$$
 H=2^{4096KL},\quad e=i+hj+h^2 k,\quad
 J=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\quad
 \beta_\nu=2^{-r}\gamma_\nu .
$$
对方向 $v$ 指定五个速度
$$
\begin{aligned}
 a&=2^{P_r}J\gamma_\nu,              & t_*&=2^{P_r+r},\\
 b&=2^{P_r+xM^2}H^{-16h(i+1)},      &
 c&=2^{P_r+yM}H^{-16h^2(j+1)},\\
 \zeta&=2^{P_r+z}H^{-16h^3(k+1)} .
\end{aligned}
$$
$t_*$ 是一个普通坐标的速度，列的取点时刻另记为 $t$。

**引理 1。** 在 682 的点集上可取线性形式 $A,A',B,B',C,C',Z,T$，在所有方向上同时取值
$$
           (a,a^2/t_*,b,b^2/t_*,c,c^2/t_*,\zeta,t_*).
$$
每个方向至多 $278$ 个普通坐标运动。

**证明。** 设 $\lambda_s$ 依次为 $4h+\ell,i,h+j,2h+k$。对 $A$ 的每个有序位置 $(s,b_0)\in[4]_0^2$，开一组按 $0\le n<5h$ 编号的普通坐标，线性系数 $H^n$。本方向仅动 $n=\lambda_s$，速度为 $2^{P_r+\alpha_{b_0}}$。对 $A'$ 的每对有序位置 $(s,b_0),(s',b_1)$，开一组按 $0\le n<10h$ 编号的坐标，系数仍为 $H^n$，仅动
$$
      n=\lambda_s+\lambda_{s'},\qquad
      \text{速度为 } 2^{P_r+\alpha_{b_0}+\alpha_{b_1}-r}.
$$
这给出平方展开的全部有序项，虽有 $h^2$ 种指标配对，每组只用 $10h$ 个坐标。

$B,B'$ 各用一组以 $i$ 编号的坐标，系数 $H^{-16h(i+1)}$ 及其平方，速度的偏移分别为 $xM^2,2xM^2-r$。$C,C'$ 对 $j$ 同理，系数 $H^{-16h^2(j+1)}$ 及其平方，偏移 $yM,2yM-r$。$Z$ 对 $k$ 取系数 $H^{-16h^3(k+1)}$，偏移 $z$。$T$ 用单个系数为一的坐标，偏移 $r$。合计 $16+256+6=278$ 项，均在 682 式 (1) 中。时钟识别 $\nu$，$A$ 的各组活动位置识别四个粗指标，故速度向量互异。$\square$

<a id="scales"></a>

## 2　横向速度、斜率和弯曲高度

取
$$
 S_0=A+B+C,\quad W_0=A'-B'-C',\qquad
 Q_1=-TZ,\quad Q_2=-(A-B-C)Z .
$$
在 681 的映射中，先取 $(S,W)=(S_0,W_0)$ 及 $\rho=0$。则
$$
 s_v=a+b+c,\quad
 m_v=\frac{a-b-c+2bc/(a+b+c)}{t_*},\quad
 s_v E_v=2bc\zeta .                                               \tag{1}
$$
最后一式来自 $a^2-b^2-c^2-(a+b+c)(a-b-c)=2bc$。写
$$
 \omega=16h(1+h+h^2+e)+4h+\ell,\qquad
                     E_v^*=H^{-\omega}2^{2P_r+f}.
$$
作充分小的一般线性扰动，再取充分小的正 $\rho$，可在整个实凸包同时保证
$$
 s_v>0,\qquad |m_v-J\beta_\nu|<H^{-2},\qquad
                        E_v^*/2<E_v<4E_v^*.                     \tag{2}
$$
确实，初始斜率误差至多 $(b+c)/t_*\le2^{L+1}H^{-16h}$。在 $J$ 和 $\gamma_\nu$ 中，首项均占全和的 $1-o(1)$，而 $(b+c)/a=o(1)$，均一致成立。因此初始 $E_v/E_v^*=2+o(1)$。有严格余量后只用紧性和方向的有限性。

<a id="coarse"></a>

## 3　粗指标的分离

以下只假设 (2)。所有斜率均为正且小于 $H^{5h}$。固定 $\ell$ 时，$e$ 不同的任意两斜率相差至少 $H^{-1}$。$\ell$ 不同时，较高 $\ell$ 的斜率超过较低者的四倍。

为验证这些结论，先看 $\beta_\nu$。其首项为 $2^{-r-uM^3}$，其余三项之和相对于首项为 $O(2^{-L})$。因 $1\le r\le K\le M^3$，首项相等就确定 $r,u$。若首项不同，差的绝对值至少 $2^{-L-K-1}$（充分大的 $M$）。首项相同而 $\nu$ 不同时，后三项中第一处差异的较大项至少 $2^{-7L-K}$，同一位置较小项至多是其 $2^{-M^3}$ 倍，其余位置的总影响至多是其 $O(2^{-L})$ 倍。因此
$$
    2^{-L-K}\le\beta_\nu\le2,\qquad
      |\beta_\nu-\beta_{\nu'}|\ge 2^{-9L}\quad(\nu\ne\nu').       \tag{3}
$$
若 $\ell$ 相同而 $\nu$ 不同，首个粗幂 $H^{4h+\ell}$ 乘这个差，支配余下至多 $12H^{3h}$ 的改变量。若 $\ell,\nu$ 均相同而 $e$ 不同，$J$ 为不同整数，三个低幂的指数区间互不相交。若 $\ell$ 不同，首个粗幂之比至少 $H$。这逐项给出所需分离，(2) 的误差不影响它们。

<a id="fine"></a>

## 4　固定四个粗指标

按 681 式 (5) 写 $B_v$。在不同块号 $r_1,r_2$ 各取一个参考，则对任意本组方向
$$
                               B_v\le 2^{3L}.                    \tag{4}
$$
确实，两个首项不同，用 $2^{-L-K-1}$ 的分离和 $\beta_\nu\le 2$ 即可。

在同一块号内，按 $u,x,y,z$ 依次分组。任取共同前缀，若下一个数位在三条列上严格递增，则 $f_1<f_2<f_3$。用前两条作参考，有
$$
             B_{v_3}\le8,\qquad
            \max(E_{v_1},E_{v_2})\le 8\cdot 2^{f_2-f_3}E_{v_3}.   \tag{5}
$$
后式由 (2) 得到。前式在当前数位看第一条对应的 $w=2^{\alpha_b}$。第二、三条在此位均至多为 $2^{-M^3}w$。更早的位置相同，后一切位置合计至多 $O(2^{-L})w$。于是第一、二条斜率差至少 $J2^{-r}w/2$，任意两条之差至多 $2J2^{-r}w$，已给 (2) 的误差留出余量。

**分组的必要性。** 仅有 $f_1<f_2<f_3$ 不足以保证 (5) 的第一式。前两条若只在末位不同，第三条却改变首位，外推系数可能极大。下一篇在每个共同前缀下单独选出两个不同的子组，并递归处理两组内部。

<a id="english"></a>

## English proof

With [682](682_four_fine_indices_on_a_shared_set_of_binary_positions.md#english) in force, put $H=2^{4096KL}$, $e=i+hj+h^2k$, $J=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k}$ and $\beta_\nu=2^{-r}\gamma_\nu$. The prescribed values are
$$
\begin{aligned}
 a&=2^{P_r}J\gamma_\nu,              & t_*&=2^{P_r+r},\\
 b&=2^{P_r+xM^2}H^{-16h(i+1)},      &
 c&=2^{P_r+yM}H^{-16h^2(j+1)},\\
 \zeta&=2^{P_r+z}H^{-16h^3(k+1)} .
\end{aligned}
$$
We realize $(a,a^2/t_*,b,b^2/t_*,c,c^2/t_*,\zeta,t_*)$ as simultaneous values of linear forms $A,A',B,B',C,C',Z,T$. Let $\lambda_s$ run through $4h+\ell,i,h+j,2h+k$. For each of the 16 positions $(s,b_0)$ in $A$ allocate coordinates $0\le n<5h$ with coefficients $H^n$, using only $n=\lambda_s$ with velocity $2^{P_r+\alpha_{b_0}}$. For each ordered pair of positions allocate coordinates $0\le n<10h$ with coefficients $H^n$ for $A'$, using only $n=\lambda_s+\lambda_{s'}$ with velocity $2^{P_r+\alpha_{b_0}+\alpha_{b_1}-r}$. This realizes all 256 terms of the square divided by $t_*$. Each ordered pair of positions needs only $10h$ coordinates.

Take two arrays indexed by $i$ with coefficients $H^{-16h(i+1)}$ and its square, using speed offsets $xM^2,2xM^2-r$. For $j$ take $H^{-16h^2(j+1)}$ and its square with offsets $yM,2yM-r$. For $k$ take $H^{-16h^3(k+1)}$ with offset $z$. Finally take a single coefficient one with offset $r$ for $T$. All 278 moving ordinary coordinates satisfy (1) of 682. The clock identifies $\nu$ and the active positions in $A$ identify all coarse indices.

Set $S_0=A+B+C$, $W_0=A'-B'-C'$, $Q_1=-TZ$, $Q_2=-(A-B-C)Z$. At the initial linear stage of [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english),
$$
 s_v=a+b+c,\qquad m_v=(a-b-c+2bc/(a+b+c))/t_*,
                  \qquad s_vE_v=2bc\zeta .
$$
Indeed $a^2-b^2-c^2-(a+b+c)(a-b-c)=2bc$. Write $\omega=16h(1+h+h^2+e)+4h+\ell$ and $E_v^*=H^{-\omega}2^{2P_r+f}$. Uniformly on the convex hull after a generic small linear perturbation and sufficiently small positive $\rho$ we have
$$
          s_v>0,\qquad |m_v-J\beta_\nu|<H^{-2},\qquad
                                 E_v^*/2<E_v<4E_v^* .
$$
Initially the slope error is at most $2^{L+1}H^{-16h}$. The first terms of $J$ and $\gamma_\nu$ account for $1-o(1)$ of each sum and $(b+c)/a=o(1)$, so $E_v/E_v^*=2+o(1)$. Apply compactness with the resulting strict margins.

The leading term of $\beta_\nu$ is $2^{-r-uM^3}$ with relative tail $O(2^{-L})$. Since $1\le r\le K\le M^3$, equal leading terms determine $r,u$. Unequal leading terms give separation at least $2^{-L-K-1}$ for the full values. With the same leading term, at the first differing position the larger term is at least $2^{-7L-K}$, the smaller one is at most $2^{-M^3}$ times as large and all later terms have relative size $O(2^{-L})$. Hence $2^{-L-K}\le\beta_\nu\le2$ and distinct $\nu$ give separation at least $2^{-9L}$.

All slopes lie in $(0,H^{5h})$. With the same $\ell$ but different $e$ they differ by at least $H^{-1}$. Indeed, at different $\nu$ the difference multiplied by $H^{4h+\ell}$ dominates any change of at most $12H^{3h}$ from the lower powers. At equal $\nu$ the distinct $J$ are integers, since the three smaller exponents range over disjoint intervals. At different $\ell$, the larger $\ell$ gives more than four times the slope.

Fix all four coarse indices. Two references at different $r$ yield $B_v\le2^{3L}$ in (5) of 681 by the separation of the leading terms. Within a fixed $r$, take three rows with a common prefix in $u,x,y,z$ and strictly increasing values of the next digit. Then $f_1<f_2<f_3$ and
$$
 B_{v_3}\le8,\qquad
             \max(E_{v_1},E_{v_2})\le 8\cdot 2^{f_2-f_3}E_{v_3}.
$$
For the first inequality let $w$ be the first row's $2^{\alpha_b}$ at the current digit. The next two rows contribute at most $2^{-M^3}w$ each there. Earlier terms agree and later terms total $O(2^{-L})w$. The first slope gap is at least $J2^{-r}w/2$, and all gaps are at most $2J2^{-r}w$, allowing for the perturbation. The second inequality follows directly from the height bounds. The prefix condition matters. Two rows differing only in the last digit can yield unbounded extrapolation to a third differing already in the first.
