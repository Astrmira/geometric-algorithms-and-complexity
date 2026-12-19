# 687　用固定十六位的小修正处理主斜率接近抵消的情形

2026-12-19 · [English proof](#english) · [四幂与平方](683_separating_slopes_without_an_integer_direction_tag.md#main) · [两个编号](685_two_injective_height_indices_from_recursive_binary_positions.md#main) · [可用速度](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#digits) · [总费用](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#main)

<a id="main"></a>

## 1　不随递归深度增项的线性形式

取 $n$ 充分大，$h=2^n$，$g=g(n)$，$H=2^{4096g}$，沿用 685 的 $a,b,c,z,t,F,J$。方向由四个粗指标 $\ell,i,j,k\in[h]_0$ 和一条记录 $\nu$ 指定。以下 $k$ 用作粗指标。写
$$
 L_*=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\qquad e=i+hj+h^2k.
$$
将 $g$ 条记录按 $F$ 严格递增编号为 $0,\ldots,g-1$。用 $w=\lceil g^{1/16}\rceil$ 进制，写出编号从高位起的十六位 $d_0,\ldots,d_{15}$，允许前导零。置
$$
      \theta_\nu=\sum_{j=0}^{15}2^{-2jw-d_j},\qquad
                         2^{-32w}\le\theta_\nu\le 2 .
$$
定义
$$
\begin{aligned}
 A_v&=L_*2^a+H^{-1}2^{2t-a}\theta_\nu,\qquad &T_v&=2^t,\\
 B_v&=2^b H^{-16h(i+1)},&
 C_v&=2^c H^{-16h^2(j+1)},\qquad Z_v=2^z H^{-16h^3(k+1)} .
\end{aligned}                                                       \tag{1}
$$
修正对所有记录预先加入，只有在主斜率接近抵消时才用到。

**引理 1。** 可在 [686](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) 中取线性形式 $A,A',B,B',C,C',Z,T$，在各方向同时实现
$$
       A_v,\ A_v^2/T_v,\ B_v,\ B_v^2/T_v,\ C_v,\ C_v^2/T_v,\ Z_v,\ T_v.
$$
每个方向只动 $90$ 个普通坐标和它的时钟。

**证明。** 依 [683 引理 1](683_separating_slopes_without_an_integer_direction_tag.md#main)，对 $L_*$ 的四项各用一组坐标，速度 $2^a$。对 $L_*^2$ 的十六个有序项按指数和编号，速度 $2^{2a-t}$。现在
$$
  A_v^2/T_v=L_*^2 2^{2a-t}
       +2H^{-1}L_*2^t\theta_\nu
       +H^{-2}2^{3t-2a}\theta_\nu^2.                              \tag{2}
$$
中间项按四个粗位置和十六个修正位置分别开组。粗幂为 $H^\lambda$ 时，按 $\lambda$ 选取系数 $2H^{\lambda-1}$，第 $j$ 个修正位置取速度 $2^{t-2jw-d_j}$。这是 686 式 (3) 允许的速度。式 (1) 的第二项和 (2) 的末项均只依赖记录，直接放在本记录时钟的 $A$ 和 $A'$ 系数中。其余六项分别用 $b,2b-t,c,2c-t,z,t$ 为速度指数，以 (1) 的粗系数或其平方作系数。总计 $4+16+64+6=90$ 个活动普通坐标。一次性只用 $O(h)$ 个普通坐标，各方向互异且不平行。$\square$

<a id="heights"></a>

## 2　统一余量

取 683 的
$$
 S_0=A+B+C,\quad W_0=A'-B'-C',\qquad Q_1=-TZ,\quad Q_2=-(A-B-C)Z.
$$
用 681 的记号 $s_v,m_v,E_v$。置
$$
       \omega=16h(1+h+h^2+e)+4h+\ell,\qquad E_v^*=H^{-\omega}2^F .
$$
按 681 的顺序小扰动，可在全源凸包同时保持
$$
\begin{aligned}
 &s_v>0,\qquad E_v^*/2<E_v<4E_v^*,\\
 &\big|m_v-L_*2^J-H^{-1}2^{-J}\theta_\nu\big|<H^{-2}.              \tag{3}
\end{aligned}
$$
在线性初始阶段 $s_v E_v=2B_vC_vZ_v$，$s_v=A_v+B_v+C_v$，斜率与 $A_v/T_v$ 之差绝对值至多 $(B_v+C_v)/T_v$。由 685，五个指数的绝对值至多 $4g$，$-8g\le J\le0$。因此 $A_v=(1+o(1))H^{4h+\ell}2^a$，$E_v/E_v^*=2+o(1)$，斜率误差至多 $2^{8g+1}H^{-16h}$。余量一致。

**粗指标。** 所有斜率在 $(0,H^{5h})$ 内。$\ell$ 较大的斜率至少是较小者的四倍。固定 $\ell$ 而 $e$ 不同时，若 $J$ 不同，首幂 $H^{4h+\ell}$ 乘 $2^J$ 的差支配三个低幂的变化。若 $J$ 相同，两个 $L_*$ 至少相差一，$2^J\ge 2^{-8g}$，修正连误差至多 $2^{8g+2}/H$。因此两个参考只要 $e$ 不同，斜率差就超过 $H^{-1}$。

<a id="prefix"></a>

## 3　固定粗指标和 $J$

若三个记录的十六位编号有共同前缀且下一位严格递增，按此顺序记为 $1,2,3$。则
$$
       F_1<F_2<F_3,\qquad
       \frac{\max(|m_3-m_1|,|m_3-m_2|)}{|m_1-m_2|}\le 8 .          \tag{4}
$$
确实，第一条在该数位的项记为 $w_0$。第二、三条的相应项至多 $w_0/2$，各条余下尾和为 $O(2^{-w})w_0$。主斜率相同，(3) 的误差相对 $H^{-1}2^{-J}w_0$ 是 $o(1)$，因为 $w_0\ge2^{-32w}$。故分母至少是该量的 $1/4$，分子至多是两倍。这里分组永远只有十六层，与 685 的递归深度无关。

<a id="english"></a>

## English proof

Take $n$ sufficiently large, $h=2^n$, $g=g(n)$, $H=2^{4096g}$ and the indices $a,b,c,z,t,F,J$ of [685](685_two_injective_height_indices_from_recursive_binary_positions.md#english). A direction consists of $\ell,i,j,k\in[h]_0$ and a record $\nu$. Put $e=i+hj+h^2k$ and $L_*=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k}$. Sort the records by increasing $F$. Express the rank starting at zero by sixteen digits $d_0,\ldots,d_{15}$ in base $w=\lceil g^{1/16}\rceil$, most significant first, with leading zeroes. Put $\theta_\nu=\sum_{j=0}^{15}2^{-2jw-d_j}$, between $2^{-32w}$ and 2. Define
$$
\begin{aligned}
 A_v&=L_*2^a+H^{-1}2^{2t-a}\theta_\nu,&T_v&=2^t,\\
 B_v&=2^b H^{-16h(i+1)},&
 C_v&=2^c H^{-16h^2(j+1)},\qquad Z_v=2^z H^{-16h^3(k+1)} .
\end{aligned}
$$
The correction is fixed in advance for every record.

In [686](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#english) realize these values and $A_v^2/T_v,B_v^2/T_v,C_v^2/T_v$ by linear forms $A,B,C,Z,T,A',B',C'$. Use four arrays for $L_*2^a$ and sixteen ordered arrays indexed by sums of coarse exponents for $L_*^2 2^{2a-t}$, as in [683](683_separating_slopes_without_an_integer_direction_tag.md#english). In
$$
  A_v^2/T_v=L_*^2 2^{2a-t}
     +2H^{-1}L_*2^t\theta_\nu+H^{-2}2^{3t-2a}\theta_\nu^2
$$
the middle term uses four times sixteen arrays. For a coarse term $H^\lambda$ and correction position $j$, use coefficient $2H^{\lambda-1}$ at index $\lambda$ with speed $2^{t-2jw-d_j}$. The additive term in $A_v$ and the last term of the square depend only on the record, so use those values as coefficients on its clock. The other six exponents are $b,2b-t,c,2c-t,z,t$ with the indicated coarse coefficients or their squares. There are $4+16+64+6=90$ moving ordinary coordinates per direction and $O(h)$ ordinary coordinates altogether. Active positions and clocks distinguish all directions.

Set $S_0=A+B+C$, $W_0=A'-B'-C'$, $Q_1=-TZ$, $Q_2=-(A-B-C)Z$. Write $\omega=16h(1+h+h^2+e)+4h+\ell$ and $E_v^*=H^{-\omega}2^F$. With the notation and small perturbations of [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english) we preserve on the whole source hull
$$
 s_v>0,\quad E_v^*/2<E_v<4E_v^*,\qquad
                |m_v-L_*2^J-H^{-1}2^{-J}\theta_\nu|<H^{-2}.
$$
Initially $s_vE_v=2B_vC_vZ_v$, $s_v=A_v+B_v+C_v$ and the slope differs from $A_v/T_v$ by at most $(B_v+C_v)/T_v\le2^{8g+1}H^{-16h}$. The exponents have magnitude at most $4g$ and $-8g\le J\le0$, so $A_v=(1+o(1))H^{4h+\ell}2^a$ and $E_v/E_v^*=2+o(1)$ uniformly.

All slopes lie in $(0,H^{5h})$. A larger $\ell$ gives more than four times the slope. At fixed $\ell$ but different $e$, if $J$ differs, the difference in $H^{4h+\ell}2^J$ dominates changes of the lower three powers. With equal $J$, distinct $L_*$ differ by at least one. The main slope gap is at least $2^{-8g}$ and corrections including errors are bounded by $2^{8g+2}/H$. Thus any two distinct $e$ give slope separation exceeding $H^{-1}$.

Finally fix all coarse indices and $J$. For any three ranks with a common prefix and strictly increasing next digits, $F_1<F_2<F_3$ and
$$
               \max(|m_3-m_1|,|m_3-m_2|)\le8|m_1-m_2|.
$$
At the current position let the first term be $w_0$. The other two corresponding terms are at most $w_0/2$ and all tails are $O(2^{-w})w_0$. The common leading slope cancels and errors are $o(H^{-1}2^{-J}w_0)$ since $w_0\ge2^{-32w}$. The first gap is at least one quarter of this scale and all gaps are at most twice it. The rank grouping has fixed depth sixteen even for arbitrarily deep time sets.
