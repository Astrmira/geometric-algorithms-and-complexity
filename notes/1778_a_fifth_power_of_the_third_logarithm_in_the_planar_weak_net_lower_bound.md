# 1778　平面一般凸集弱网下界的附加损失降至三重对数五次方

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [九次方界](1775_a_ninth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) · [混合选位](1776_lifting_free_time_digits_with_extra_axes_that_allow_carries.md#main) · [区间合并](1777_a_long_first_interval_for_all_tagged_carries.md#main) · [核验](../experiments/handbook_20261223/mixed_free_time_digits.py) · [English proof](#english)

<a id="main"></a>

令 $X=\log_2\log_2 R$，$\beta_G$ 取 [1766](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) 的高斯临界值，置
$$
 \xi_0=1+3\log_3 2+\frac{13\beta_G}{12}\in(4.9944,4.9946),\qquad
 G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}(\ln X)^{\xi_0}(\ln\ln X)^8}.
$$
**定理。** 对一般平面凸集及充分大的 $R$ 有
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})
                         \quad (b_*\ge C\log_2 R).}                   \tag{1}
$$
可取无三点共线的样本，第二式限制样本在 $[-2^{b_*},2^{b_*}]^2$ 内的整数点，刺点均可任取。特别地，因 $\xi_0<5$，
$$
                  f_2(R)=\Omega\!\left(
              \frac{R(\log_2 R)^4}{X^{\beta_G}(\ln X)^5}\right).
$$

**证明。** 取 1775 的 $n$，将其中 $C_3$ 取到足以使 $M\ge24X/\pi$，$\pi=2^{-24}$。其余假设由 $1.05<D_0<1.06$ 满足。用 1777 改动后的表。保留 $S'$ 条记录后，由 1771 式 (1) 得
$$
                  J^4/S'\lesssim X^{\beta_G}(\ln X)^{\xi_0}.
$$
取充分大的固定常数 $C_6$ 并令
$$
 W=\left\lceil C_6
       \left(S' X^{\beta_G}(\ln X)^{\xi_0}(\ln\ln X)^8\right)^{1/4}
         \right\rceil .
$$
因 $n\asymp\ln X$，上式足以容纳 1777 中 $O(J(\ln n)^2)$ 个位置，且 $W=o(B_*)$。这里仅对 $\ln n$ 付费，省去了 1775 式 (3) 中 $\log_2(2p)$ 产生的四次幂。

具体地，按 [1774](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) 的 (2) 分配速度。四个 $L$ 项、三个正号项、十六个乘积及一个减去的平方，共至多 $24$ 个活动单项普通坐标。另有至多四个活动坐标用速度 $r4^a$。两类分别用 $C_7 h,C_8 h$ 条轴，补至每轴 $W$ 个位置。第一类各位用零或一，第二类各位用零至三。记录时钟用 1777 的全部 $m$ 位，$\ln S=o(X)$ 保证每个标记的项数至多 $\log_2D_{s+1}\le p$。时钟和四个 $L$ 项已使底层方向两两不平行。

加上 1776 的公用整数坐标后，
$$
      \log_2 N=(C_7+2C_8)hW+mS'+2B_*+1 .
$$
每个给定方向有至少 $3N/(16q)$ 条行。最后坐标在线性及二次型的初始系数中均置零。提升速度随行变化，其位数为 $O(B_*)$，因而 1774 (3) 的严格余量仍允许一般小扰动。若同一给定方向的两条提升线不平行，它们在源空间仍不交，线性投影可能使它们相交。此处只在一个刺点落入至少三个整行凸包时才用源线共点。由一般投影和保空交，任意三条所涉源线段共点，故 1776 的整线不交性保证每个给定方向至多出现一条。于是所涉行数仍至多 $h^4S'\le q$。

按 1774 (4) 及 1773 的参照行计数，所需时刻条件恰为 1777 第 3 项，各行的时刻允许不同。每个刺点至多标记 $O(q)$ 个行内时刻。若 $q/2<h^4S'\le q$，总行数至少 $3N/32$，各需超过 $q/2$ 个标记，故任取每行一半点的凸包得到横截数 $\Omega(N)$，分数费用至多 $2N/q$。

令 $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$，取 $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$。因 $m\asymp X$，$\ln S',\ln W=o(X)$，一致有
$$
             \log_2(2N/q)\sim (C_7+2C_8)hW,\qquad \log_2N=o(q).
$$
由 1775 第 2 节的相邻规模夹逼，$q\asymp(\log_2R)^4 S'/W^4\asymp G(R)$。全部额外速度和坐标仅用 $O(B_*)$ 位，仍有 $h^4B_*=O(q)$。故保空交、去共线、分离平移及缩小位预算的论证全部适用。$\square$

<a id="english"></a>

# A fifth power of the third logarithm in the planar weak net lower bound

Let $X=\log_2\log_2 R$ and take $\beta_G$ from 1766. Put
$$
 \xi_0=1+3\log_3 2+\frac{13\beta_G}{12}\in(4.9944,4.9946),\qquad
 G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}(\ln X)^{\xi_0}(\ln\ln X)^8}.
$$
**Theorem.** For arbitrary planar convex sets and sufficiently large $R$,
$$
 \boxed{\displaystyle
 f_2(R)=\Omega(RG(R)),\qquad F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\})
                         \quad (b_*\ge C\log_2 R).}                   \tag{1}
$$
Both samples can be in general position. The second bound restricts the sample to integer points of $[-2^{b_*},2^{b_*}]^2$. Piercing points are unrestricted. In particular, since $\xi_0<5$,
$$
                  f_2(R)=\Omega\!\left(
              \frac{R(\log_2 R)^4}{X^{\beta_G}(\ln X)^5}\right).
$$

**Proof.** Take $n$ from 1775 with $C_3$ sufficiently large to ensure $M\ge24X/\pi$ for $\pi=2^{-24}$. The other growth conditions follow from $1.05<D_0<1.06$. Apply the modified table of 1777. After retaining $S'$ records, 1771 (1) gives
$$
                   J^4/S'\lesssim X^{\beta_G}(\ln X)^{\xi_0}.
$$
For a sufficiently large fixed $C_6$ set
$$
 W=\left\lceil C_6
       \left(S' X^{\beta_G}(\ln X)^{\xi_0}(\ln\ln X)^8\right)^{1/4}
         \right\rceil .
$$
Since $n\asymp\ln X$, this accommodates $O(J(\ln n)^2)$ places from 1777, with $W=o(B_*)$. This removes the fourth power due to $\log_2(2p)$ in 1775 (3).

Use the speeds of 1774 (2). The four terms of $L$, three positive terms, sixteen products and one subtracted square require at most $24$ active monomial axes. At most four active axes have speed $r4^a$. Use $C_7h,C_8h$ axes respectively, padding each to $W$ places. Each place of the first kind takes zero or one, and each of the second takes zero through three. Record clocks use all $m$ places of 1777. Since $\ln S=o(X)$ each tag has at most $\log_2D_{s+1}\le p$ terms. The clocks and four terms of $L$ already give pairwise nonparallel base directions.

Add the common integer coordinate of 1776, giving
$$
       \log_2 N=(C_7+2C_8)hW+mS'+2B_*+1.
$$
There are at least $3N/(16q)$ rows per prescribed direction. Set the initial coefficients of the last coordinate to zero in the linear forms and quadratics. Its speed varies by row but has $O(B_*)$ bits, so the strict margins in 1774 (3) allow generic perturbation. Nonparallel lifted lines from the same prescribed direction may intersect after linear projection despite being disjoint in the source. We use source concurrence only for piercing points in at least three whole row hulls. Generic projection and preservation of empty intersections then force every triple of the corresponding source segments to share a point. By 1776 at most one line per prescribed direction occurs. There are at most $h^4S'\le q$ rows involved.

The reference arguments of 1774 (4) and 1773 use exactly the time spacing and interval bounds in part 3 of 1777, allowing different times on different rows. Each piercing point costs $O(q)$ marks. If $q/2<h^4S'\le q$, at least $3N/32$ rows require more than $q/2$ marks each. Taking the hulls of all halves of all rows gives transversal number $\Omega(N)$ and fractional cost at most $2N/q$.

Take $h=2^j,\ p=4j+\lceil\log_2 S'\rceil$ with $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$. Since $m\asymp X$ and $\ln S',\ln W=o(X)$, uniformly
$$
              \log_2(2N/q)\sim(C_7+2C_8)hW,\qquad \log_2N=o(q).
$$
Interpolation as in 1775, Section 2, gives $q\asymp(\log_2R)^4 S'/W^4\asymp G(R)$. All additional speeds and coordinates require $O(B_*)$ bits and $h^4B_*=O(q)$. The same empty intersection, general position, separated copy and bit budget arguments apply. $\square$
