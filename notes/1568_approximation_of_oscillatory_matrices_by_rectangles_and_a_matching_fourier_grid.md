# 1568　相位矩阵的平均近似秩，矩形上界与达到主幂的傅里叶表

2026-12-25 UTC · 手册第 2 问 · [有限傅里叶法](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md) · [逐块近似](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) · [允许取整的条件](1567_stability_of_the_translation_bound_with_pair_weights_and_rounded_residuals.md#english) · [English proof](#english)

<a id="main"></a>
## 1　平移读数对行间正交的限制

在 [1565](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) 的**精确秩假设**下，写 $s=\max\{j:\binom{j+m+1}m\le r\}$。任给行概率 $\mu_i$ 和列概率 $\nu_j$，令
$$
           K_{ij}=\sqrt{\mu_i\nu_j}\,\exp(\mathrm i F_{ij}).
$$
对任意固定 $\xi>0$ 和 $0<\eta<1$，有秩 $O_{\xi,\eta}(T^{s+\xi})$ 的复矩阵与 $K$ 的 Frobenius 距离至多 $\eta$。因此稳定秩也至多 $O_\xi(T^{s+\xi})$。若允许固定的逐项绝对误差且 $m\ge2$，当 $T$ 充分大时也成立。[1567](1567_stability_of_the_translation_bound_with_pair_weights_and_rounded_residuals.md#english) 中取幂前的有界扰动则足以容纳任意正负号相位，因此不能直接用于这项推论。

取 $F_{ax}=2\pi a\cdot x/M$，其中 $a,x$ 各自走遍 $s$ 维整格 $\{0,\ldots,M-1\}^s$。此时 $T=O_s(M)$。全部平移的 $m$ 次幂秩至多 $\binom{s+m+1}m$，均匀权的相位表却有 $M^s$ 个相等的非零奇异值。因此这里的近似秩主幂以及前述矩形数主幂均不能普遍降低。

## 2　对一般弱网问题意味着什么

在取整超平面的傅里叶证明中，不同斜率对应正交的行。如果改用另一份生成表，在保持平移幂秩和幅度限制时，仍要产生更多近似正交的行，这一定会受到以上维数的限制。这个障碍只约束该方法。对平移表的弱网本身，[1566](1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#english) 已经给出了不要求相位正交的上界。

<a id="english"></a>
# Approximating oscillatory matrices and a matching Fourier grid

**Abstract.** Low rank of a translated power bounds the rank required to approximate the associated phase in mean square for arbitrary product measures. A finite Fourier transform gives the matching exponent for this rank and for the number of rectangles in the partition theorem.

## 1. Mean square approximation

Let $F$ and $s$ satisfy the exact case of [Note 1565, Theorem 1](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english). Fix arbitrary row and column probabilities $\mu,\nu$ and let
$$
                  K_{ij}=\sqrt{\mu_i\nu_j}\exp(\mathrm i F_{ij}).
$$
Thus $\|K\|_F=1$. For $0<\eta<1$ let $r_\eta(K)$ be the least rank of a complex matrix at Frobenius distance at most $\eta$ from $K$.

**Theorem 1.** For every fixed $\xi>0$, $0<\eta<1$,
$$
       r_\eta(K)=O_{\xi,\eta}(T^{s+\xi}),\qquad
       \frac{\|K\|_F^2}{\|K\|_{\rm op}^2}=O_\xi(T^{s+\xi}).           \tag{1}
$$
The fixed rank, degree and error bounds can enter the constants. The bounded absolute error version of Note 1565 also suffices for $m\ge2$ and $T$ sufficiently large in terms of $m$, the error bound and $\eta$.

*Proof.* Retain disjoint rectangles covering product mass at least $1-\eta^2/2$ and approximate by zero on the complement. On each rectangle write $F_{ij}=U_i+V_j+E_{ij}$ with $|E_{ij}|\le L$ for a fixed $L$. There is a fixed degree polynomial $P$ with
$$
              \sup_{|t|\le L}|P(t)-\exp(\mathrm i t)|\le\eta/2.
$$
We can take a sufficiently long Taylor polynomial.

In the exact case $F$ has rank at most $r$ by taking the $b^{m-1}$ coefficient at $t=0$ in the translated powers. Thus $E$ has rank at most $r+2$. The rank of $[P(E_{ij})]$ is at most $\binom{r+2+\deg P}{\deg P}$, by expanding monomials of the row factors. The row and column factors $\sqrt{\mu_i}\exp(\mathrm i U_i)$ and $\sqrt{\nu_j}\exp(\mathrm i V_j)$ preserve this bound. Extend by zero off each rectangle and sum. Squared error is at most $\eta^2/4$ on the retained rectangles and $\eta^2/2$ off them.

More generally, the same argument works if $F$ is within $\eta/4$ entrywise of some bounded-rank matrix. Subtract $U_i,V_j$ from that matrix, increase the polynomial interval by one and require polynomial error at most $\eta/4$. In particular the bounded absolute error assumption of Note 1565 suffices for all sufficiently large $T$ when $m\ge2$, by the coefficient extraction in its Section 5.

With $\eta=1/2$ and $P_0$ the orthogonal projection to the column space of the approximant, $\|P_0 K\|_F^2\ge3/4$. It is at most $\operatorname{rank}(P_0)\|K\|_{\rm op}^2$, proving the second assertion under the same conditions. $\square$

## 2. Why a perturbation before taking powers is different

A bounded perturbation inside the power can invalidate (1), even though [Note 1567](1567_stability_of_the_translation_bound_with_pair_weights_and_rounded_residuals.md#english) still gives the partition and piercing bounds. Let $H$ be a sign matrix of order $n=2^k$ with $H H^\top=n I$, for instance $H_{ij}=(-1)^{i\cdot j}$ on bit vectors. Take $F_{ij}=0$ on its positive entries and $\pi$ on the others, with $T\ge4$. Use $(b+t)^m$ as the rank-at-most-$(m+1)$ translated table. The perturbation of the argument is at most $\pi$. Under uniform probabilities the normalized phase is $H/n$, with stable rank $n$ and approximation rank at least $(1-\eta^2)n$. This also explains the restriction for $m=1$ with bounded absolute error. For $m\ge2$ and bounded $T$, even the absolute error in the powers on $[-T,T]$ is bounded by a constant depending on that upper bound on $T$.

## 3. Matching examples

For $s\ge1$ choose $a,x$ in $\{0,\ldots,M-1\}^s$ and $F_{ax}=2\pi a\cdot x/M$, so $|F|\le 2\pi sM$. The translated power has rank at most $\binom{s+m+1}{m}$ by expansion. With uniform weights $KK^*=M^{-s}I$ by the finite geometric sum. Every orthogonal projection of rank $l$ captures at most $l/M^s$ of the squared Frobenius norm. Therefore
$$
                    r_\eta(K)\ge(1-\eta^2)M^s.
$$
This also gives a lower bound of order $M^s$ on the number of exact-case rectangles of oscillation at most one covering, say, half the product mass. Indeed each such rectangle admits an approximation with entrywise phase error at most $1/4$ of bounded rank by the polynomial argument in Section 1. For disjoint rectangles sum these approximants, taking zero elsewhere. The squared error is at most $1/2+1/16$. Even without disjointness one rectangle has mass $O(M^{-s})$: use its bounded-rank approximation and project $K$ onto its column space, restricting to the columns of that rectangle. The captured squared norm is at least $15/16$ of the mass and at most $O(M^{-s})$ by $KK^*=M^{-s}I$.

The example uses exactly the distinct-frequency mechanism of [the Fourier lower bound on rounded rows](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md). For $s=0$ a single constant entry gives the lower exponent zero.
