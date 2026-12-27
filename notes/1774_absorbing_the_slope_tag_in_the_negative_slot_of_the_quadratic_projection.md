# 1774　把记录标记加到负号槽的主项中

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [压缩和时刻](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [二进标记](1773_a_binary_slope_tag_with_at_most_two_records_per_adjusted_height.md#main) · [两码构造](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) · [平方核验](../experiments/handbook_20261223/multilevel_slope_and_gram_cost.py) · [English proof](#english)

<a id="main"></a>

使用 1772 保留的 $S'\in[S/2,S]$ 条记录。令 $B_*=256H_s\asymp S'$，故 $D_{s+1}\le B_*$，各位置绝对值为 $O(B_*)$。每条记录取 $p$ 个时刻位，包括末层前的全部组和末层的一部分。每个时刻是
$$
                         \sigma=\sum_u \epsilon_u4^{-u},
           \qquad\epsilon_u\in\{0,1\},\qquad q=2^p .
$$
设 $p\ge\log_2 D_{s+1}$，取 $h\ge2$，使 $q/2<h^4 S'\le q$。只要普通轴的位数预算满足
$$
                       W\ge C_1 s^2 J\log_2(2p),                    \tag{1}
$$
且 $W\le B_*$，就能用 $C_0 h$ 条普通轴和每条记录一条时钟轴构造 $N$ 个源点，满足
$$
              \log_2 N=2 C_0 h W+pS'.
$$
相应平面样本有分数横截费用至多 $2N/q$ 的测试族，普通横截数为 $\Omega(N)$，每个测试含至少 $q/2$ 个样本。若 $\log_2 N=o(q)$，可取 $O(q)$ 位整点且无三点共线。

## 1　只需一个带标记的普通速度

取 1773 的 $r=r(F)$，其中 $\theta=a-t,\ I_*=F-\theta$。因 $|F|<16H_s$，各主码模 $D_{s+1}$ 互异。令 $H=2^{C_2 B_*}$，其中 $C_2$ 为足够大固定整数，令 $\ell,i,j,k$ 独立取 $0,\ldots,h-1$。写
$$
 \begin{gathered}
 L=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\qquad T=4^t,\\
 A=4^aL+rT,\quad C=4^c H^{-16h(i+1)},\\
 B=4^b H^{-16h^2(j+2)},\qquad Z=4^z H^{-16h^3(k+1)} .
 \end{gathered}
$$
对方向指定两线性形式和两二次型的值
$$
 S_0=A+B+C,\quad W_0=(A^2-C^2)/T,\qquad Q_1=-TZ,\quad Q_2=-(A-B-C)Z .
$$
关键的两条恒等式为
$$
 \begin{aligned}
 W_0&=4^{2a-t}L^2+2r4^aL+r^2T-4^{2c-t}H^{-32h(i+1)},\\
 S_0Q_2-W_0Q_1&=(2BC+B^2)Z .                                      \tag{2}
 \end{aligned}
$$
$T,rT,r^2T$ 用记录时钟上的系数实现，时钟速度一。其余按普通位置和粗幂选轴，$L^2$ 的十六个有序乘积各一组，幂次在长 $O(h)$ 的区间里。交叉项 $2r4^aL$ 用四组速度 $r4^a$，二放在线性形式的系数上。普通活动轴至多 $4+3+16+4+1=28$，记录与四个指标可由活动时钟及 $L$ 的四组轴读出，故方向两两不平行。此处 $r$ 只进入一种普通速度，且以四进制数字展开。

对普通轴预留所有 $e-u$，以及 (2) 中交叉项所需的 $a-u-D_j b_{jk}$。由 1772 式 (4) 和 1773 的 $b_{jk}\le T_j$，这些位置总共只有 $O(s^2 J)$ 种。每个增量的每个数字位置上，合并前的总系数至多 $p$，因为对固定时刻位，标记的不同位给不同位置。向上预留 $b_0=\lceil\log_4(1000p^2)\rceil$ 位，补至 $W$ 位，普通轴在这些位置各取独立的四进制数字。

**进位估计。** 这里一条活动轴可能涉及超过 $p$ 个连续段。先将所有所需位置按从低到高写为极大连续段，包含刚预留的上方数字。令 $m_I$ 为段 $I$ 内所有时刻位同时取一时合并前的系数和。普通速度用一个位置，带标记的速度在这个方向上至多用 $\log_2D_{s+1}\le p$ 个位置，故 $\sum_I m_I\le p^2$。每段最大增量与该段容量的比至多 $m_I4^{-b_0}$，因为每个原位置上方都有 $b_0$ 位。

取活动时钟为零，所有普通坐标及其余时钟在各自取值集中均匀独立。每段起点均匀分布，最大增量溢出的概率至多上述比值。对段及活动轴求和得到 $28p^24^{-b_0}<1/2$。不溢出时全体 $q$ 个时刻都留在源直积内。每个方向至少有 $N/(2q)$ 条这样的行，各实直线互异，因为它与活动时钟为零的超平面只有一个交点。

## 2　按粗指标和细码分别标记

将线性部分一般小扰动为 $(S_1,W_1)$，用 $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$ 作投影，其中 $\rho>0$ 充分小。设 $\lambda$ 是方向 $v$ 上的导数斜率，记
$$
       e=i+hj+h^2k,\quad \omega=16h(1+2h+h^2+e)+4h+\ell,\qquad
       E_v=Q_2(v)-\lambda Q_1(v).
$$
在源直积凸包上一致有横向导数正，且
$$
 \left|\lambda-L4^\theta-r\right|\le H^{-14h},\qquad
           \tfrac12 H^{-\omega}4^F<E_v<4 H^{-\omega}4^F .            \tag{3}
$$
事实上 $A/T-W_0/S_0=(A(B+C)+C^2)/(TS_0)$，由粗幂可使其小于 $H^{-15h}$。所有细幂及这里用到的固定个数的乘积可以限制在 $H^{\pm1/10}$ 之间，$B/C=o(1)$，而 $S_0\sim4^a H^{4h+\ell}$。用 (2) 除以 $S_0$ 得高度的严格余量，再选扰动。

每行取任意 $q/2$ 个像点的凸包作测试。样本点上各放 $2/q$ 即够分数费用。用 [1508 第 3、4 节](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) 的一般投影保留各线间的非共点性及空交。一个刺点若只在一两条整行凸包内，就标记这几行的全部时刻。否则相应源线段共同经过一点 $P$，所涉行数不超过 $h^4 S'\le q$。在 $P$ 处计算 (3)，把刺点写为 $\Phi(P)+\rho(U,V)$。按二次展开，
$$
             R_v=(V-\lambda U)/E_v\in[0,1]
$$
是任一行内凸表示中时刻至 $P$ 对应时刻的平方距离均值。标记距离至多 $\sqrt{R_v}$ 的时刻即可碰到每种表示。对任意两条斜率不同的参照行，由仿射外推
$$
    R_v\le 2\,\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                       {|\lambda_1-\lambda_2|}\frac{\max(E_1,E_2)}{E_v}. \tag{4}
$$

* 取出现的最大两个不同 $e$ 值，各选一行参照。不同 $e$ 的斜率差大于一。若 $\ell$ 不同则最高项的粗幂分开，若 $\ell$ 相同而 $\theta$ 不同则最高项至少相差一个四进档。两者都相同时，$L$ 之差至少为 $H-1$，且 $r\in[0,1/3]$。所有斜率小于 $H^{6h}$。对其余 $e$，(4) 中高度比小于 $H^{-14h}$，从而 $R_v<4^{-2B_*}/4$。时刻间距至少 $4^{-B_*}$，每行标记至多一个时刻。
* 在每个保留的 $e$ 内，取最高两个不同 $\ell$，各选一行。由 (3) 最高层斜率支配其余各层，故对更低的行，(4) 中斜率商至多二，高度比至多 $H^{-1/2}$，仍只标记一个时刻。两步遇到不足两个不同值时全部保留。
* 最多余下四个 $(e,\ell)$。每组的 $L$ 固定，$F,I_*$ 分别单射，(3) 的误差小于 $4^{-D_{s+1}}/100$，时刻满足 1772 第 3 节。由 1773 第 2 节，每组至多标记 $O(q)$ 个时刻。

故每个刺点合计仅标记 $O(q)$ 个行内时刻。至少 $h^4 S' N/(2q)>N/4$ 条行各需超过 $q/2$ 个标记才会截住任意一半，得到 $\Omega(N)$ 的横截下界。

## 3　位数

若 $\log_2 N=o(q)$，则 $h^4B_*=O(q)$。所有普通数字位置都在 $O(B_*)$ 范围内，补位也可如此选取。记录标记和时刻的二进分母用 $O(B_*)$ 位。粗幂指数至多 $O(h^4)$，故系数和速度可取 $O(q)$ 位及共同二进分母，(3) 的余量至少 $2^{-O(q)}$。由 1508 第 6 节，可用 $O(q)$ 位的扰动避开 $(Nq)^{O(1)}$ 个常次投影禁式并保留所需空交。最后在保留测试空交的余量内作竖向抛物线扰动，去掉三点共线，再统一放大。原先的下界保留。$\square$

<a id="english"></a>

# Absorbing the slope tag in the negative slot of the quadratic projection

Use the $S'\in[S/2,S]$ records retained in 1772. Put $B_*=256H_s\asymp S'$, so $D_{s+1}\le B_*$ and all positions have magnitude $O(B_*)$. For each record choose $p$ time positions, including all groups before the last and part of the last group. Times are
$$
                 \sigma=\sum_u\epsilon_u4^{-u},\qquad
                 \epsilon_u\in\{0,1\},\quad q=2^p.
$$
Suppose $p\ge\log_2D_{s+1}$ and $q/2<h^4 S'\le q$ for an integer $h\ge2$. Whenever
$$
                     C_1s^2 J\log_2(2p)\le W\le B_*,                \tag{1}
$$
we construct a product of $N$ points with $C_0h$ ordinary axes and one clock per record, where
$$
                        \log_2 N=2C_0hW+pS'.
$$
The planar sample supports tests with at least $q/2$ sample points each, fractional cost at most $2N/q$ and transversal number $\Omega(N)$. If $\log_2 N=o(q)$ the sample can be in general position with $O(q)$-bit integer coordinates.

## 1. Only one type of tagged ordinary speed

Use $r=r(F)$ from 1773, with $\theta=a-t,\ I_*=F-\theta$. The main codes are distinct modulo $D_{s+1}$ since $|F|<16H_s$. Take $H=2^{C_2B_*}$ for a sufficiently large fixed integer $C_2$, and let $\ell,i,j,k$ independently range from $0$ to $h-1$. Write
$$
 \begin{gathered}
 L=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\qquad T=4^t,\\
 A=4^a L+rT,\quad C=4^cH^{-16h(i+1)},\\
 B=4^bH^{-16h^2(j+2)},\qquad Z=4^zH^{-16h^3(k+1)}.
 \end{gathered}
$$
Prescribe values of linear forms and quadratics on each direction by
$$
 S_0=A+B+C,\quad W_0=(A^2-C^2)/T,\qquad Q_1=-TZ,\quad Q_2=-(A-B-C)Z.
$$
Indeed,
$$
 \begin{aligned}
 W_0&=4^{2a-t}L^2+2r4^a L+r^2T-4^{2c-t}H^{-32h(i+1)},\\
 S_0Q_2-W_0Q_1&=(2BC+B^2)Z .                                      \tag{2}
 \end{aligned}
$$
Implement $T,rT,r^2T$ by coefficients on the active clock of speed one. Use groups of ordinary axes for the other terms indexed by the corresponding coarse powers. The sixteen ordered products in $L^2$ each use a group with an exponent range of length $O(h)$. The cross term uses four groups of speed $r4^a$, with the factor two in the linear form. At most $4+3+16+4+1=28$ ordinary axes are active. The clock and the four groups for $L$ recover the record and the four indices, hence directions are pairwise nonparallel.

On each ordinary axis reserve all positions $e-u$ and, for the cross term in (2), $a-u-D_j b_{jk}$. By 1772 (4) and $b_{jk}\le T_j$ in 1773 there are $O(s^2 J)$ positions. Reserve another $b_0=\lceil\log_4(1000p^2)\rceil$ places above each and pad to $W$ places. Each place takes an independent base-four digit.

**Carries.** An active axis can involve more than $p$ maximal intervals of consecutive places. For each such interval $I$ after adding the reserves, let $m_I$ count contributions with multiplicity when all time bits equal one. Each time bit contributes at most $\log_2D_{s+1}\le p$ places, so $\sum_I m_I\le p^2$. The ratio of the maximum increment to the capacity of interval $I$ is at most $m_I4^{-b_0}$. Start with clock zero on the active record and all other coordinates independent and uniform. The probability of any overflow is bounded by $28p^24^{-b_0}<1/2$. Otherwise all $q$ times stay inside the source product. There are at least $N/(2q)$ rows per direction on distinct real lines, as each line meets the active clock hyperplane at zero just once.

## 2. Marking by coarse indices and fine codes

Perturb the linear part generically to $(S_1,W_1)$, then take $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$ with $\rho>0$ sufficiently small. Write $\lambda$ for the derivative slope in direction $v$ and put
$$
       e=i+hj+h^2k,\quad \omega=16h(1+2h+h^2+e)+4h+\ell,\qquad
       E_v=Q_2(v)-\lambda Q_1(v).
$$
Uniformly on the convex hull of the source, the horizontal derivative is positive and
$$
 \left|\lambda-L4^\theta-r\right|\le H^{-14h},\qquad
           \tfrac12 H^{-\omega}4^F<E_v<4 H^{-\omega}4^F .            \tag{3}
$$
In fact $A/T-W_0/S_0=(A(B+C)+C^2)/(TS_0)<H^{-15h}$ before perturbation. The fine powers and all their bounded products used here lie between $H^{-1/10}$ and $H^{1/10}$. We have $B/C=o(1)$ and $S_0\sim4^aH^{4h+\ell}$. Divide (2) by $S_0$ for the strict height margins and then choose the perturbations.

Use the hull of any $q/2$ images on any row as a test. Mass $2/q$ per point gives the fractional bound. By the generic projection and empty intersection argument in 1508, Sections 3–4, a piercing point in at most two whole row hulls can be handled by marking both rows in full. Otherwise all corresponding source segments share a point $P$ and there are at most $h^4 S'\le q$ rows. Evaluate (3) at $P$ and write the piercing point as $\Phi(P)+\rho(U,V)$. By quadratic expansion,
$$
                      R_v=(V-\lambda U)/E_v\in[0,1]
$$
equals the mean squared time displacement from $P$ under every convex representation on the row. Marking all times at distance at most $\sqrt{R_v}$ hits every representation. Affine extrapolation from any two rows of different slopes gives
$$
    R_v\le 2\,\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                       {|\lambda_1-\lambda_2|}\frac{\max(E_1,E_2)}{E_v}. \tag{4}
$$

* Use one reference row at each of the two largest distinct $e$ present. Different $e$ have slopes separated by more than one. Different $\ell$ separate the leading powers. For equal $\ell$ and different $\theta$ the leading terms differ by a factor of at least four. When both agree the difference in $L$ is at least $H-1$ and $r\in[0,1/3]$. All slopes are below $H^{6h}$. For lower $e$ the height ratio in (4) is below $H^{-14h}$, giving $R_v<4^{-2B_*}/4$. The time spacing is at least $4^{-B_*}$, so one mark suffices per such row.
* Within each remaining $e$ take a row at each of the two largest distinct $\ell$ present. The highest slope dominates all lower levels by (3), hence the slope ratio for lower rows is at most two and the height ratio is at most $H^{-1/2}$. Again one mark suffices. Keep all levels if fewer than two are present at either step.
* At most four pairs $(e,\ell)$ remain. In each group $L$ is fixed, $F,I_*$ are separately injective, the error in (3) is below $4^{-D_{s+1}}/100$, and the times satisfy 1772, Section 3. Apply 1773, Section 2, for $O(q)$ marks per group.

Thus each piercing point costs only $O(q)$ row entries. There are at least $h^4S'N/(2q)>N/4$ rows each requiring more than $q/2$ marked entries to hit every half. This proves the transversal bound.

## 3. Coordinate size

Suppose $\log_2N=o(q)$. We have $h^4B_*=O(q)$. All ordinary places including padding may be kept within $O(B_*)$ of zero. The tags and times have dyadic denominators of $O(B_*)$ bits. The largest coarse exponent is $O(h^4)$, so coefficients and velocities have $O(q)$ bits with a common dyadic denominator. The strict margins in (3) can be taken at least $2^{-O(q)}$. Apply 1508, Section 6, to avoid $(Nq)^{O(1)}$ bounded degree projection conditions and preserve the required empty intersections using $O(q)$ bits. A final vertical parabolic perturbation preserving empty test intersections removes collinear triples. Clear the common denominator to finish. $\square$
