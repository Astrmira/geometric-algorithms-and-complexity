# 1574　同一张删选子表上放宽带宽，图样和允许禁用量随尺度变化

2026-12-25 UTC · 手册第 2 问 · [横截换权](1571_changing_the_transverse_weight_in_short_lattice_averages_over_slopes.md#main) · [单位带宽图样](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#main) · [English proof](#english)

<a id="main"></a>
## 1　只按原始真关联计数

仍写 $D=b-y+a\cdot x/M$，$E$ 为任意保留行集与列集组成的子表中 $0\le D<1$ 的位置数。带宽 $H\ge1$ 可以随表增长，分辨率为 $R=M/H$。

**定理。** 给定任意固定有限图样 $d_{ij}=\lambda_i+\mu_j+\alpha_i\cdot X_j$ 和精度 $\eta>0$。存在常数 $\sigma,\gamma>0$。只要 $R$ 充分大且 $E\ge M^{2s+1}R^{-\sigma}$，子表内就有
$$
                  \left|D_{ij}/H-d_{ij}\right|<\eta
$$
的同时实现，且可以避开任意预先禁用的 $\gamma HE$ 个位置。两份实参数各自无重复时，行列可分别选成互异。

即使原来只统计厚度一内的位置，也能按 $H$ 倍计费。先把真关联放入一个固定光滑权中，再和具有相同积分的宽带权比较。在上述密度范围内，子表中 $0\le D<H$ 的位置数至少为 $cHE$。

## 2　和固定尺度的差别

两侧横向盒长的乘积现在与 $MH$ 同阶。横截换权的平方和损失由 $O(1/L)$ 改为 $O(H/L)$，只要两个盒长都比 $H$ 大足够多，仍有 $\Theta(\log R)$ 个可用尺度。应用见下一步对有加性误差的读数的限制。

<a id="english"></a>
# Varying the width of a rounded hyperplane table

**Abstract.** A rectangular restriction retaining many unit-width incidences contains every fixed finite real pattern at a larger prescribed width $H$. The number of arbitrary forbidden entries that can be avoided grows linearly in $H$. The density threshold depends on $M/H$.

## 1. The assertion

Retain the sets $A,B$ from [Note 1572, Section 1](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#english), writing the column as $(x,c)$ with $c=-y$. Put
$$
 D=b+c+a\cdot x/M,\qquad T=M^{2s+1},\qquad
 E=\#\{0\le D<1\},\qquad E_H=\#\{0\le D<H\}.
$$
Both counts refer to $A\times B$. For real $H\ge1$ write $R=M/H$.

**Theorem 1.** Fix finite nonempty lists $(\alpha_i,\lambda_i),(X_j,\mu_j)$ as in Note 1572, and $\eta>0$. There are constants $\sigma,\gamma>0$ such that whenever $R$ is sufficiently large and $E\ge T R^{-\sigma}$, the following holds. After forbidding any $\gamma H E$ entries, choose rows and columns in the subtable avoiding all forbidden pairs, with
$$
     |D_{ij}/H-(\lambda_i+\mu_j+\alpha_i\cdot X_j)|<\eta .
$$
Choices can be injective for lists without repetitions. We also have $E_H\ge c H E$ with $c>0$ independent of the width.

## 2. A uniform weight comparison

We use the notation of [Note 1571, (1)–(5)](1571_changing_the_transverse_weight_in_short_lattice_averages_over_slopes.md#english). Replace the kernel in that lemma by
$$
          K(v,t)=h_1^{-1}K_1(v,t/h_1)-h_2^{-1}K_2(v,t/h_2)
$$
with $1\le h_1,h_2\le H$. The two fixed-scale profiles have uniform smoothness and support bounds and the same integral at every $v$. In the proof of that lemma the Fourier and variation bound now holds with
$$
                     B(\omega)=\min(1,H|\omega|)(1+|\omega|)^{-4}.
$$
Indeed at low frequency the two constant terms cancel, and at high frequency both transforms are evaluated at arguments of modulus at least $|\omega|$. For the variation the same calculation applies after the first horizontal derivative. Since $\min(1,H|\omega|)^2/|\omega|\le H$, the squared norm bound in Note 1571 becomes $C H/\ell$ times the squared input norm. In its absolute sum version we obtain
$$
                 \sum_{x,z,y}|T_x F(z,y)|
                               \le C T (H/\ell)^{1/2}               \tag{1}
$$
for the same bounded inputs, since $H\le M$ and the support count is unchanged up to a constant.

Take a smooth probability density $\varphi$ bounded below on $[0,1]$ and a smooth probability density $\chi$ supported in $(0,1)$. Use $F=1_A$, $\ell=M$, and $K(t)=\varphi(t)-H^{-1}\chi(t/H)$. Sum (1) over centers $z$ and columns $(x,c)\in B$ at height $-c$. For each $a$ its normalized horizontal weights sum to one over $z$. Therefore
$$
             c_0 E\le\sum_{A\times B}\varphi(D)
                 \le \|\chi\|_\infty E_H/H+C T R^{-1/2}.            \tag{2}
$$
This implies $E_H\ge c H E$ for the stated density if $\sigma<1/2$.

## 3. The two-scale estimate

We give the changes to [the reciprocal-scale proof in Note 1572](1572_reciprocal_scales_and_finite_patterns_in_arbitrary_subtables_of_rounded_hyperplanes.md#english). Choose dyadic integers $L,N$ with
$$
       LN=2^{\lfloor\log_2(MH)\rfloor},\qquad
       L,N\ge H R^{1/3},\qquad \tau=LN/(MH).
$$
There are $\asymp\log R$ choices, $1/2<\tau\le1$, and the larger side is at most $M R^{-1/3}$. Hence every fixed multiple of either side is at most $M$ for large $R$.

Use the same horizontal cubes and vertical arguments $u,v$ as before, now with factors $H^{-1}\psi_i(u/H)$ and $H^{-1}\phi_j(v/H)$, including for the large boxes. Thus
$$
      D/H=u/H+v/H+\tau ((a-p)/L)\cdot((x-q)/N).
$$
The prescribed supports still ensure the approximation. For each pair with $0\le D<H$, the height interval in the large-box lower bound has length $H$ and the two weights contribute a factor $H^{-2}$. This gives $\int R_0 S_0\ge c_1 E_H/H$ in the notation of Note 1572.

On expanding the large column box, replace the row weights with $H^{-1}\chi(D/H)$. The bounded shift condition on the rescaled profiles holds since $|v|=O(H)$ and $LN/M\le H$. Equation (1) gives cost $O(T(H/L)^{1/2})$ per scale. For the other direction the cost is $O(T(H/N)^{1/2})$. After replacement the fixed-column function is
$$
            f_{x,c}(a)=\sum_{b:(a,b)\in A}H^{-1}\chi(D/H).
$$
It is bounded independently of $H$ since there are at most $H+1$ contributing integers. The masses sum to at most $C E_H/H$. The horizontal entropy estimate is unchanged.

Set $U=E_H/H$. Using (10) of Note 1572 with the costs just computed gives
$$
 \sum_l\int R_*S_*\ge c_2 U\log R
             -C_2\big(U\log(C_2 T/U)+T R^{-1/8}\big).
$$
Here $U\le C T$ by counting the possible $b$ for fixed $a,x,c$, and $U\ge cE$ by (2). With sufficiently small fixed $\sigma>0$ the lower bound is at least $c_3 E\log R$. A specified forbidden pair contributes at most $C/H$ per scale, since its two height densities cost $O(H^{-2})$ and the range of integration in $t$ has length $O(H)$. Therefore a small multiple of $HE$ forbidden pairs can be avoided, as required. $\square$
