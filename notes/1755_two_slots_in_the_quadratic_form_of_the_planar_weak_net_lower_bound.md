# 1755　把两列同时写进平面弱网下界的二次型

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [四个普通位置](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [七步构造](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main) · [十九个读数的严格例子](1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md#main) · [English proof](#english)

<a id="main"></a>

二次型可以把几对普通速度的乘积相加。把最后一个粗指标单独放进每一对，再让时钟承担一个商，就能用这些乘积抵消后出现的首项编码记录。

## 1　两个多项式空间的乘积

对非零有理 Laurent 多项式 $U$，令 $\nu U$ 为最小指数。固定两个在零处取值一的有理系数多项式 $D_0,D_1$。每个槽 $x=a,b,c,z$ 给两组有限整数 $E_x,L_x$。定义
$$
 \mathcal U_x=\{U:\operatorname{supp}(D_0 U)\subseteq E_x,\
                       \operatorname{supp}(D_1 U)\subseteq L_x\}.
$$
乘积空间 $\mathcal U_b\mathcal U_z$ 指所有两两乘积的有理线性张成。要求
$$
 R_0\in\mathcal U_a,\quad P_0\in\mathcal U_c,\quad
 \nu R_0=\nu P_0=0,\qquad
 G_0=\sum_{\lambda=1}^d B_\lambda Z_\lambda\in\mathcal U_b\mathcal U_z,\quad
 \nu G_0=m .                                                       \tag{1}
$$
这里 $B_\lambda\in\mathcal U_b,\ Z_\lambda\in\mathcal U_z$。可行的 $m$ 正好是将两组基的乘积按幂次递增列系数后，行消元得到的主元列。求每个空间时，非零 $U$ 的首尾幂都由 $D_0 U$ 的指数范围限制，故搜索有限。

**定理。** 在有限秩自由阿贝尔群中给出 $S_0$ 条记录 $(a,b,c,z,\delta)$，每条有 $M_0\ge2$ 个不同的平移 $v$。要求
$$
                         F=b+c+z-a+m\delta
$$
区分所有记录。对固定槽和固定 $j$，下列每个量单独至多有 $K_0$ 个值，
$$
          x+j\delta\quad(j\in E_x),\qquad
          x+j\delta-v\quad(j\in L_x).                              \tag{2}
$$
后者遍历所有记录及平移。若 $S_0 M_0^\beta>K_0^4,\ 0<\beta<2$，置 $\mathcal G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$，则一般平面凸集有
$$
 f_2(R)=\Omega(R\mathcal G),\qquad
 F_2(R,b_*)=\Omega(R\min\{b_*,\mathcal G\})\quad(b_*\ge C\log R).
$$
第二式的输入是 $[-2^{b_*},2^{b_*}]^2$ 中的整数点。两式都允许任意实刺点，样本可取无三点共线。

四列情形取所有因子为一。要得到 [1746](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main)，取 $D_0=1,\ D_1=1-t$，记 $J_i=(t^i-t^7)/(1-t)$。用 $R_0=J_0,\ P_0=1,\ G_0=J_2^2-J_0J_4=t^7(1+t)^2$，并将该篇的 $z$ 换到这里的 $c$ 槽，两个长正号槽放在 $b,z$。负号槽的后段只用 $0,7$，原来的 $2$ 可以删去。

## 2　时刻与速度

固定 (1) 的一个表示。可将 $D_0,D_1$ 同乘一个正整数，给 $R_0,P_0,G_0$ 分别选正首系数并清除分母。乘积的整数系数可并入第一因子。以下仍用原记号，普通速度的多项式为整数系数，$D_0,D_1$ 的常数项相同且为正。

用 [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) 的私有分量、直积及取模，私有分量只加在 $a,b,c,z$，保留 $F$ 差和同记录内的平移差。对模数 $P$，取 $\delta$ 的代表元在 $[-2P,-P)$，其余量在 $[0,P)$。各式 (2) 只有固定倍数的取值损失，整数 $F$ 单射。写 $t=4^\delta$，使 $B\asymp P\asymp S$ 的比例常数足够大，覆盖全部所用指数与下述时刻的位数。$S$ 为压缩后记录数。取 $L_0=\lceil4\log_2 B\rceil$，按该篇取 $p-L_0$ 个不同平移组成 $V$。用时刻
$$
  \tau=4^{-d_0}\left(D_0(t)\sum_{j=1}^{L_0}\epsilon_j4^{-j}
      +D_1(t)\sum_{v\in V}\epsilon'_v4^{-2L_0-v}\right),
                    \qquad\epsilon_j,\epsilon'_v\in\{0,1\},
$$
其中固定整数 $d_0$ 使 $0\le\tau\le1$。两个乘数均在正常数之间。前段不同则后段不能抵消其差，固定前段后后段也单射。时刻间隔至少 $4^{-B}$。固定后段按前缀计数，半径 $2^{-u}$ 的区间内时刻比例至多 $O(2^{-\min(L_0,\lfloor u/2\rfloor)})$，在 $0\le u\le C'B$ 上的和为 $O_{C'}(1)$。

普通轴允许速度 $4^x U(t)$，其中 $U$ 是所选的本槽因子，另允许乘至多 $S$ 的正整数。与时刻相乘后只需 (2) 的位置加上固定偏移与前缀位移。依 [1746 第 1 节](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main) 对每个位置向上预留 $\lceil\log_4(C_2p^2S)\rceil$ 位，使用有符号增量。每条活动轴有 $O(p)$ 项、每项系数 $O(S)$，活动轴数有固定上界，故取 $C_2$ 足够大仍覆盖至少一半起点。位置数仍为 $o(W)$。每条记录有自己的时钟轴。这里直积的是记录及平移，(1) 的多项式始终固定，在最终的同一个 $t$ 上求值，乘积项数不会随直积次数增长。

## 3　把粗指标分配给两个因子

用 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的 $h,H,\ell,i,j,k$，写
$$
 \begin{gathered}
 L=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\quad
 I=H^{-16h(i+1)},\quad J=H^{-16h^2(j+2)},\quad K=H^{-16h^3(k+1)},\\
 R'=4^a R_0(t),\qquad P'=4^c P_0(t),\qquad G'=4^{b+z}G_0(t).
 \end{gathered}
$$
按 $F$ 递增从一开始排秩 $r$，在方向上指定线性部分与二次部分的值分别为 $(S',rS'+W')$ 和 $(Q',rQ'+Q'')$，其中
$$
 S'=R'(L^2-I^2),\qquad W'=P'(L+J+I),\qquad
 Q'=G'(L-J-I)K,\qquad Q''=(P'G'/R')K.                              \tag{3}
$$
这些值由一套公共形式实现。$S'$ 展开成十七项，按 $H$ 的指数或指数和选轴，$W'$ 用六项。$Q'$ 的第 $\lambda$ 项是两个线性形式的积，分别读
$$
        4^b B_\lambda(t)(L-J-I),\qquad 4^z Z_\lambda(t)K .
$$
$Q''$ 另用一组普通轴读 $P'K$，再乘时钟线性形式，其在本记录轴上的系数为 $G'/R'$。这个系数不涉及任何粗指标。$rS',rQ'$ 复制所需普通轴并将一个因子的速度乘 $r$。每组至多 $O(h)$ 条轴，所有方向由时钟及 $L$ 的专用组区分。即使商有奇分母，单记录只需 $O(B)$ 位，全部时钟系数的公共分母至多 $O(SB)=o(q)$ 位，其中 $q=2^p\asymp h^4S$。

现在精确地有
$$
                   S' Q''-W' Q'=P'G'(2IJ+J^2)K.                   \tag{4}
$$
原斜率为 $r+(P'/R')(1/(L-I)+J/(L^2-I^2))$。取 $H=2^{C_3B}$，$C_3$ 充分大，则 $H^{-1/10}<P'/R'<H^{1/10}$。原斜率与 $r+(P'/R')/L$ 之差小于 $H^{-16h}/2$。由 $\nu G_0=m$，将 (4) 除以 $S'$ 得正的法向高度，大小为
$$
       \asymp 4^F H^{-\omega},\qquad
       \omega=16h(1+2h+h^2+i+hj+h^2k)+8h+2\ell .
$$
比较常数只依赖固定多项式。线性一般化和充分小的二次弯曲保持这些估计。

同记录的不同 $L$ 给至少 $H^{-10h}/2$ 的斜率间隔，异记录至少相差 $1/2$。在固定 $i,j,k$ 和记录内，斜率减 $r$ 随 $\ell$ 按 $H^{-\ell}$ 缩小，高度按 $H^{-2\ell}$ 缩小。因此 [1742 第 2 节](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的两行外推逐项适用。跨 $i+hj+h^2k$ 舍去的行各标一次，同记录跨 $\ell$ 的外推商为 $O(H^{\ell_2-\ell})$。固定四个粗指标时，按秩差得到时刻平方残差 $O((1+d')4^{-d'})$，$d'$ 为与第二小 $F$ 的正差。由第 2 节的区间和界，每个刺点共标 $O(q)$ 项。[1741 第 3 节](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) 的行计数、空交、去共线和拼接给出两式，所用系数、间隔与余量仍只需 $O(q)$ 位。$\square$

<a id="english"></a>

# 1755　Two slots in the quadratic form of the planar weak net lower bound

[Chinese proof](#main) · [Strict separation](1756_nineteen_readings_and_a_separation_from_the_seven_step_clock.md#english)

Let $D_0,D_1\in\mathbb Q[t]$ have constant term one. For each slot $x=a,b,c,z$ fix finite integer sets $E_x,L_x$ and form the space $\mathcal U_x$ of rational Laurent polynomials $U$ for which $D_0 U,D_1 U$ are supported in $E_x,L_x$, respectively. Write $\nu$ for least exponent. Suppose
$$
 R_0\in\mathcal U_a,\quad P_0\in\mathcal U_c,\quad \nu R_0=\nu P_0=0,\qquad
 G_0=\sum_\lambda B_\lambda Z_\lambda,\quad \nu G_0=m,
 \quad B_\lambda\in\mathcal U_b,\quad Z_\lambda\in\mathcal U_z.
$$
All possible $m$ are pivot columns of the coefficient matrix of the products of two bases, in increasing exponent order. The support range of $D_0 U$ bounds both ends of the exponent range of $U$.

**Theorem.** Take $S_0$ records $(a,b,c,z,\delta)$ in a free abelian group of finite rank, each with $M_0\ge2$ distinct allowed translations $v$. Suppose $F=b+c+z-a+m\delta$ is injective on the records. For each slot $x$ and each indicated $j$ require at most $K_0$ values of each of
$$
                 x+j\delta\ (j\in E_x),\qquad x+j\delta-v\ (j\in L_x).
$$
The latter count includes all translations. If $S_0M_0^\beta>K_0^4$ for $0<\beta<2$, then with $\mathcal G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$,
$$
 f_2(R)=\Omega(R\mathcal G),\qquad
 F_2(R,b_*)=\Omega(R\min(b_*,\mathcal G))\quad (b_*\ge C\log R).
$$
These are planar convex sets and arbitrary real piercing points. The second bound uses integer inputs in $[-2^{b_*},2^{b_*}]^2$. Both allow general position.

All factors equal to one give the ordinary four slots. In [1746](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#english), set $D_0=1,\ D_1=1-t$, $J_i=(t^i-t^7)/(1-t)$, $R_0=J_0,\ P_0=1,\ G_0=J_2^2-J_0J_4=t^7(1+t)^2$. Place the former short positive slot at $c$. This also drops the negative slot's second-part offset $2$.

**Proof.** Clear denominators in the two clock factors by the same positive multiplier and scale the ordinary factors so that they have integral coefficients and $R_0,P_0,G_0$ have positive leading coefficients. Integer multipliers of products can be included in their first factors. Use the private components, tensor powers and compression of [1740](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#english), with private components only in $a,b,c,z$. Preserve the differences of $F$ and the within-record translation differences. For modulus $P$ take the representative of $\delta$ in $[-2P,-P)$, all others in $[0,P)$. Each reading loses a bounded factor in its support bound. The integer $F$ remains injective.

With $S$ retained records and $t=4^\delta$, take $B\asymp P\asymp S$ large enough to cover all required exponents and time denominators. For $L_0=\lceil4\log_2 B\rceil$ choose $p-L_0$ translations $V$ as there. The binary choices give times
$$
  4^{-d_0}\left(D_0(t)\sum_{j=1}^{L_0}\epsilon_j4^{-j}
      +D_1(t)\sum_{v\in V}\epsilon'_v4^{-2L_0-v}\right).
$$
A fixed integer $d_0$ keeps times in $[0,1]$. Both multipliers stay between positive constants. A prefix difference dominates any tail difference and a fixed prefix gives distinct times. The minimum gap is at least $4^{-B}$. Fixing the tail and counting prefixes bounds the fraction in any radius $2^{-u}$ by $O(2^{-\min(L_0,\lfloor u/2\rfloor)})$, summable up to any fixed multiple of $B$.

Use velocities $4^x U(t)$ for the selected factors, optionally times a positive integer at most $S$. Products with times use precisely the allowed supports up to fixed offsets and prefix shifts. Reserve $\lceil\log_4(C_2p^2 S)\rceil$ places above each position as in [1746, Section 1](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#english). Signed increments have $O(p)$ terms of coefficients $O(S)$ per active axis. There are only constantly many active axes, so a sufficiently large $C_2$ leaves at least half of the starts with all times present, using $o(W)$ positions. Tensor powers act on the records and translations. The fixed polynomials are evaluated at a single final $t$ so the number of products stays fixed.

Use the coarse indices of [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english), with $L,I,J,K,R',P',G'$ as displayed just before (3). Assign the linear readings $(S',rS'+W')$ and quadratic readings $(Q',rQ'+Q'')$ of (3), with $r$ the one-based rank in increasing $F$. The seventeen terms of $S'$ use axes indexed by exponents or exponent sums and $W'$ uses six terms. Each summand of $Q'$ is the product of linear readings
$$
                  4^b B_\lambda(t)(L-J-I),\qquad 4^z Z_\lambda(t)K.
$$
For $Q''$ multiply an ordinary reading $P'K$ by the clock reading $G'/R'$, independent of all coarse indices. Copy axes and multiply velocities in one factor by $r$ for the shear. These are common forms with $O(h)$ axes per group. The clock and dedicated terms of $L$ distinguish directions. The common denominator of the clock coefficients takes $O(SB)=o(q)$ bits since each individual quotient takes $O(B)$ bits and $q=2^p\asymp h^4 S$.

Identity (4) follows by expansion. The initial slope is
$$
     r+(P'/R')\big(1/(L-I)+J/(L^2-I^2)\big).
$$
For $H=2^{C_3B}$ with $C_3$ large, $H^{-1/10}<P'/R'<H^{1/10}$ and the error from $r+(P'/R')/L$ is less than $H^{-16h}/2$. Dividing (4) by $S'$ gives positive height comparable to $4^F H^{-\omega}$ with $\omega$ as above, by $\nu G_0=m$. Both estimates persist after a generic linear perturbation and a sufficiently small quadratic bend.

The slope gaps are at least $H^{-10h}/2$ within one record and $1/2$ across records. Within fixed $i,j,k$ and one record the slope offset decays as $H^{-\ell}$ and the height as $H^{-2\ell}$. Thus the two-line extrapolation of 1742, Section 2 applies. Rows discarded across $i+hj+h^2 k$ cost one mark each and the slope quotient within one record across levels is $O(H^{\ell_2-\ell})$. For fixed coarse indices the squared time residual is $O((1+d')4^{-d'})$ for a positive gap $d'$ above the second smallest $F$. The interval estimate gives $O(q)$ marks per piercing point in total. The row count, preservation of empty intersections, general position and gluing of [1741, Section 3](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#english) now give both bounds. The precision needed for coefficients, gaps and margins remains $O(q)$ bits. $\square$
