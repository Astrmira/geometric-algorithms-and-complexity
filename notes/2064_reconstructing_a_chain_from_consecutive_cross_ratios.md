# 2064　从连续交比还原点列，误差的逐步放大只剩两端间距

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [局部重置](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) · [四点](2063_short_rank_windows_and_polynomial_tests_at_local_precision.md#ratio) · [高度](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) · [有限核验](../experiments/handbook_20261223/ordered_cross_ratios_hardy_and_gap_sensitivity.py) · [English proof](#english)

<a id="main"></a>

## 1　不累乘最坏的单步误差

取 $v_1<\dots<v_n$，$n\ge4$，记 $g_i=v_{i+1}-v_i$。令
$$
 q_i=\frac{g_i}{g_i+g_{i+1}},\quad
 h_i=\frac{g_i g_{i+1}}{g_i+g_{i+1}},\quad
 Z_i=\frac{g_i g_{i+2}}{(g_i+g_{i+1})(g_{i+1}+g_{i+2})}
     =q_i(1-q_{i+1}).
$$
令 $U\ge\max(4,n,\max_i g_i/\min_i g_i)$。给任意实数 $\alpha_i$ 满足 $|\alpha_i-Z_i|\le e\le U^{-16}$。

**引理。** 存在唯一严格递增的点列 $\widehat v$，前三项不变，连续交比恰为 $\alpha_i$。有
$$
        \max_j|\widehat v_j-v_j|
                      \le C U^5 e\,(v_n-v_1).                       \tag{1}
$$
用 $W_1=(1,0)^{\mathsf T}, W_2=(0,1)^{\mathsf T}, W_3=(-1,1)^{\mathsf T}$ 和
$$
                   W_{i+3}=W_{i+2}-\alpha_i W_{i+1}                 \tag{2}
$$
时，$[W_j]$ 到 $\widehat v_j$ 只差同一个射影变换。该变换只由原前三项决定。

**证明。** 取 $\widehat q_1=q_1$，逐次令 $\widehat q_{i+1}=1-\alpha_i/\widehat q_i$。写 $d_i=\widehat q_i-q_i$。精确的误差式为
$$
 d_{i+1}=\frac{1-q_{i+1}}{q_i}\frac{q_i}{\widehat q_i}d_i
               -\frac{\alpha_i-Z_i}{\widehat q_i},
 \qquad
             \frac{1-q_{i+1}}{q_i}=\frac{h_{i+1}}{h_i}.             \tag{3}
$$
最后一个等号使任一连续乘积只用两个端点。设至当前均有 $|d_i|\le U^{-4}$。因 $q_i,1-q_i\ge1/(2U)$，有 $1/\widehat q_i\le4U$，任意连续的 $q_i/\widehat q_i$ 之积至多 $(1+4U^{-3})^U<2$。另有 $\max h_i/\min h_i\le U$。展开 (3)，下一误差至多 $8U^3 e\le U^{-4}$。归纳成立，所有 $\widehat q_i$ 在 $(0,1)$ 内。

从 $\widehat g_1=g_1$ 起按 $\widehat g_{i+1}/\widehat g_i=(1-\widehat q_i)/\widehat q_i$ 恢复全部正间距。第二个间距不变。对数比值每步改变至多 $C U|d_i|$，故每个间距的相对误差至多 $C' U^5 e$。加总即 (1)，递推也给出唯一性。

将 $W_1,W_2,W_3$ 用同一个可逆矩阵送到前三项的射影点。写 $[i,j]=\det(W_i,W_j)$，有 $[i,i+2]=[i,i+1]$ 及 $[i+2,i+3]=\alpha_i[i+1,i+2]$。因此各连续四元组的交比 $[i,i+1][i+2,i+3]/([i,i+2][i+1,i+3])$ 正好为 $\alpha_i$。相邻行列式非零，且已经构造的有限实点列取该交比。固定前三点时交比唯一确定第四点，故 (2) 给出所需坐标。$\square$

<a id="runs"></a>

## 2　能在长段上逼近连续交比的数

沿用 [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) 的假设和方向。取整数 $2\le w\le m$。在选定的旗集 $F$ 上分段，合计至多 $m^4/w$ 段，每段至多 $w^2$ 项。每段单独对本段的连续四元组选 $\alpha_i$，按 (2) 从头递推。相邻是指本段所选序列内的相邻。

**定理。** 存在 $C,\sigma>0$。当 $m,w$ 足够大，$N+J\le m^3 w^\sigma$，且
$$
  D\ge2,\quad H\ge1,\quad
  (D+1)^C(H+\log(2w))\le E\le\log(1/(m^2\tau)),                     \tag{4}
$$
若每段都能使 $|\alpha_i-Z_i|\le e^{-E}$，并使每个 $[W_j]$ 为次数至多 $D$、绝对对数射影高度至多 $H$ 的实代数点，则
$$
                              |F|\le m^4 w^{-\sigma}.              \tag{5}
$$
用各处最大范数的高度。每个 $[W_j]$ 可以在不同的数域内。长度小于四时只取已有的初始项。

**证明。** 取 $C\to\infty,\sigma\downarrow0$ 的反例列。各中心的段跨度之和有常数界，故跨度超过 $w^4/m$ 的段至多 $O(m^4 w^{-4+o(1)})$ 个，合计旗数至多 $O(m^4 w^{-2+o(1)})$。不足四项的段合计至多 $3m^4/w$ 面旗。余段由间距下界可在 (1) 取 $U=w^4$。故还原误差至多 $O(w^{24} e^{-E}/m)$。

实代数点 $[a:b]$ 若 $b\ne0$，有限坐标 $a/b$ 的高度至多 $H$。次数 $s\le D$ 的本原最小多项式的系数和至多 $2^s e^{sH}$。确实无穷处将各因子 $X-\zeta$ 的系数和用 $2\max(1,|\zeta|)$ 界住。有限处的最大系数范数对乘法相乘，将两式分别归一后模剩余域相乘即可。本原性和首系数的乘积公式遂给出该界，见 [1324](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#places) 的高度约定。按 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 用导数符号选指定根，对数预算 $O(D(H+\log(2D)))$。无穷点直接取 $(1,0)$。

每段只给 (2) 后的共同射影变换的四个实数。用上述根和一次分式线性变换就能读出各 $\widehat v_j$，实际分母非零。对 [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) 取一组、固定量词数及尺度 $w$。当 $C$ 充分大时，(4) 覆盖该篇门槛和上述误差，违反其结论。$\square$

<a id="field"></a>

## 3　每个滑动窗口可另用一个数域

固定 $0\le\rho<\theta<1$。存在 $\nu>0$，对任意固定 $0<\lambda<1$ 有 $\sigma>0$，使在各中心完整列表中，以任一项为首项取 $\lceil m^\lambda\rceil$ 个相继位置，能满足下述条件的起点合计至多 $m^{4-\sigma}$ 个。

* 在整个窗口的连续交比上，分别选误差至多 $e^{-m^\theta}$、高度至多 $m^\rho$ 的实代数数。只要求**本窗口内**所选数共同生成的域次数至多 $m^\nu$。

**证明。** 取 $C$ 为第 2 节的常数，先取 $(C+4)\nu<(\theta-\rho)/2$，再选 $0<a<\min(\nu,\lambda)$，令 $w=\lfloor m^a\rfloor$。每个合格窗口保留前 $w$ 项。在各中心取截短窗口的不交极大族，每个保留窗至多负责 $2w-1$ 个原起点。保留窗数为 $O(m^{4+o(1)}/w)$，在第 2 节使用尺度 $w'=\lceil\sqrt w\rceil$，于是段数至多 $m^4/w'$，段长至多 $(w')^2$，图规模条件也满足。

(2) 每步在任一处把最近两列的联合最大范数放大至多 $\max(1,|\alpha_i|)$ 倍，无穷处另乘二。按各处求和，每个 $[W_j]$ 的高度至多 $w(m^\rho+\log 2)$，次数至多 $m^\nu$。故 (4) 可用 $E=m^\theta$。由 (5)，不交窗口的总长度有固定幂损失，原起点数至多是其两倍。$\square$

特别地，对每个固定 $\rho<1$，不能有 $m^{4-o(1)}$ 个起点各自接着一段固定正幂长度的有理连续交比，分子、分母均至多 $m^\rho$ 位。该结论限制长串的起点，并未证明孤立的容易交比只占幂次小比例。

---

<a id="english"></a>

# Reconstructing a chain from consecutive cross ratios with telescoping error amplification

## 1　Controlling products of local error factors

For $v_1<\dots<v_n$, $n\ge4$, put $g_i=v_{i+1}-v_i$ and
$$
 q_i=\frac{g_i}{g_i+g_{i+1}},\quad
 h_i=\frac{g_i g_{i+1}}{g_i+g_{i+1}},\quad
 Z_i=\frac{g_i g_{i+2}}{(g_i+g_{i+1})(g_{i+1}+g_{i+2})}
     =q_i(1-q_{i+1}).
$$
Take $U\ge\max(4,n,\max_i g_i/\min_i g_i)$ and arbitrary reals $\alpha_i$ with $|\alpha_i-Z_i|\le e\le U^{-16}$.

**Lemma.** There is a unique strictly increasing list $\widehat v$ with the same first three entries and consecutive cross ratios $\alpha_i$. It satisfies
$$
        \max_j|\widehat v_j-v_j|
                      \le C U^5 e\,(v_n-v_1).                       \tag{1}
$$
With $W_1=(1,0)^{\mathsf T}, W_2=(0,1)^{\mathsf T}, W_3=(-1,1)^{\mathsf T}$ and
$$
                      W_{i+3}=W_{i+2}-\alpha_i W_{i+1},             \tag{2}
$$
a single projective map determined by the first three original entries sends $[W_j]$ to $\widehat v_j$.

**Proof.** Put $\widehat q_1=q_1$ and $\widehat q_{i+1}=1-\alpha_i/\widehat q_i$. The errors $d_i=\widehat q_i-q_i$ satisfy exactly
$$
 d_{i+1}=\frac{1-q_{i+1}}{q_i}\frac{q_i}{\widehat q_i}d_i
               -\frac{\alpha_i-Z_i}{\widehat q_i},
 \qquad
             \frac{1-q_{i+1}}{q_i}=\frac{h_{i+1}}{h_i}.             \tag{3}
$$
The last equality leaves just two endpoints in any consecutive product. Suppose $|d_i|\le U^{-4}$ so far. Since $q_i,1-q_i\ge1/(2U)$, we have $1/\widehat q_i\le4U$. Every consecutive product of $q_i/\widehat q_i$ is at most $(1+4U^{-3})^U<2$. Also $\max h_i/\min h_i\le U$. Expanding (3) bounds the next error by $8U^3 e\le U^{-4}$. This closes induction and keeps every $\widehat q_i$ in $(0,1)$.

Starting with $\widehat g_1=g_1$, recover positive gaps by $\widehat g_{i+1}/\widehat g_i=(1-\widehat q_i)/\widehat q_i$. The second gap is unchanged. Each log ratio changes by at most $C U|d_i|$, giving relative errors at most $C' U^5 e$ on the gaps. Summing proves (1). The recurrence gives uniqueness.

Send $W_1,W_2,W_3$ by one invertible matrix to the projective points of the first three entries. Write $[i,j]=\det(W_i,W_j)$. We have $[i,i+2]=[i,i+1]$ and $[i+2,i+3]=\alpha_i[i+1,i+2]$, so the cross ratio $[i,i+1][i+2,i+3]/([i,i+2][i+1,i+3])$ equals $\alpha_i$. Consecutive determinants are nonzero, and the finite chain constructed above has those cross ratios. With the first three points fixed the fourth is unique, proving (2). $\square$

## 2　Approximants on long pieces

Use the assumptions and direction of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english) with integer $2\le w\le m$. Split the selected flags $F$ into at most $m^4/w$ ordered pieces in total, with at most $w^2$ entries each. Choose the $\alpha_i$ for consecutive quadruples within each piece and restart (2) there. Consecutivity refers to the selected list.

**Theorem.** There exist $C,\sigma>0$ such that for sufficiently large $m,w$ suppose $N+J\le m^3 w^\sigma$ and
$$
  D\ge2,\quad H\ge1,\quad
  (D+1)^C(H+\log(2w))\le E\le\log(1/(m^2\tau)).                     \tag{4}
$$
If each piece admits $|\alpha_i-Z_i|\le e^{-E}$ with every $[W_j]$ a real algebraic point of degree at most $D$ and absolute logarithmic projective height at most $H$, then
$$
                              |F|\le m^4 w^{-\sigma}.              \tag{5}
$$
Use the maximum norm at all places. The fields may differ for every $[W_j]$. For pieces shorter than four use only the initial entries present.

**Proof.** Take counterexamples with $C\to\infty,\sigma\downarrow0$. The spans at each center have bounded sum, so $O(m^4 w^{-4+o(1)})$ pieces have span exceeding $w^4/m$, contributing $O(m^4 w^{-2+o(1)})$ flags. Pieces shorter than four contribute at most $3m^4/w$ flags. In the rest the gap assumption allows $U=w^4$ in (1). The reconstruction error is $O(w^{24} e^{-E}/m)$.

For a real algebraic point $[a:b]$ with $b\ne0$, the finite coordinate $a/b$ has height at most $H$. Its primitive minimal polynomial of degree $s\le D$ has coefficient sum at most $2^s e^{sH}$. At the infinite places bound the coefficient sum of each factor $X-\zeta$ by $2\max(1,|\zeta|)$. At finite places the maximum coefficient norm is multiplicative, by scaling the factors to unit norm and multiplying over the residue field. Primitivity and the product formula for the leading coefficient give the asserted estimate, using [1324](1324_a_height_contraction_for_the_relative_scales_on_one_projective_line.md#english). Use derivative signs as in [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) to choose the root at log cost $O(D(H+\log(2D)))$. At infinity use $(1,0)$.

Give each piece just the four entries of the common projective map after (2). The chosen root followed by a fractional linear map reads each $\widehat v_j$ with nonzero denominator. Apply [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english) with one group, bounded quantifier count and scale $w$. For large $C$, (4) covers both its threshold and the reconstruction error, contradicting its conclusion. $\square$

## 3　A new number field in every sliding window

Fix $0\le\rho<\theta<1$. There exists $\nu>0$ such that for each fixed $0<\lambda<1$ there is $\sigma>0$ with the following property. In the full lists, at most $m^{4-\sigma}$ starting positions admit a window of $\lceil m^\lambda\rceil$ consecutive entries starting there for which the following holds.

* Each consecutive cross ratio in the window has a real algebraic approximant of error at most $e^{-m^\theta}$ and height at most $m^\rho$, with all the chosen numbers **in this window** generating a field of degree at most $m^\nu$.

**Proof.** With $C$ from Section 2, choose $(C+4)\nu<(\theta-\rho)/2$ and then $0<a<\min(\nu,\lambda)$. Set $w=\lfloor m^a\rfloor$. Truncate each successful window to its first $w$ entries. At each center take a maximal disjoint family of these shorter windows. Each retained window accounts for at most $2w-1$ original starts. There are $O(m^{4+o(1)}/w)$ retained windows. Use Section 2 with $w'=\lceil\sqrt w\rceil$. There are at most $m^4/w'$ pieces of length at most $(w')^2$, and the size condition holds.

At each place (2) increases the joint maximum norm of the most recent pair by a factor at most $\max(1,|\alpha_i|)$, with an extra two at infinite places. Summing over places, every $[W_j]$ has height at most $w(m^\rho+\log 2)$ and degree at most $m^\nu$. Thus (4) holds with $E=m^\theta$. By (5) the total length of the disjoint windows has a power saving. There are at most twice as many original starts. $\square$

In particular, for each fixed $\rho<1$ there cannot be $m^{4-o(1)}$ starting positions each followed by a fixed positive power of $m$ consecutive rational cross ratios with numerators and denominators of at most $m^\rho$ bits. This bounds starts of long runs. It leaves open the frequency of isolated easy consecutive cross ratios.
