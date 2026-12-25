# 1614　两个富空间的交叠，余维一部分用对偶富直线计数

2026-12-25 UTC · 手册第 2 问 · [临界矩](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md#main) · [逐个仿射空间的弱网](1604_sharp_power_for_arbitrary_semialgebraic_images_on_individually_prescribed_affine_flats.md#main) · [English proof](#english)

<a id="main"></a>
## 1　允许各空间独立分配质量

在任意实仿射空间的有限点集上给总量至多一的权重 $\mu$。取 $N$ 个互异 $k$ 维仿射空间 $A$，各自在其内部取 $\nu_A\le\mu$，质量恰为 $t$，任意真子空间上至多 $t/2$。不同空间允许在同一标号上使用不同权重。用
$$
                  w_{AB}=\sum_{\mu(x)>0}\frac{\nu_A(x)\nu_B(x)}{\mu(x)}
$$
计两空间的重叠。不同空间总重叠至少 $N^2 t^2-Nt$。

对 $k\ge3$，只看 $w_{AB}\ge t^2/4$ 且没有任何 $(k-2)$ 维空间装下超过一半重叠的有序异对。若单点在每份 $\nu_A$ 上质量至多 $\omega$，这部分的重叠总量至多
$$
           C_k\big(N+N^{3/2} t^{(5-k)/2}
                          \big(L_k(t)+\sqrt{\omega/t^3}\big)\big),
$$
其中 $L_3(t)=\log(2/t)$，$k\ge4$ 时 $L_k(t)=1$。若 $\omega\le t^3$ 且这样的对提供主要重叠，便有 $N=O_k(t^{1-k}L_k(t)^2)$。要覆盖全部对，还需处理重叠质量集中在更低维上的情况。

<a id="english"></a>
# Overlap in codimension one and dual rich lines

**Abstract.** A family of rich affine flats can carry different submeasures of one ambient measure. We estimate the part of their pairwise overlap that does not concentrate in codimension two. The proof combines a weighted count inside each flat with a point-line estimate on the space of flats. Neither a general position assumption nor a common choice of retained labels is necessary.

## 1. Two counting facts

Let $X$ be a finite set in a real affine space with nonnegative measure $\mu$ of total mass at most one. Let $\mathcal A$ be a family of $N$ distinct affine $k$-flats, $k\ge3$. On each $A\in\mathcal A$ choose a measure $\nu_A\le\mu$ supported on $X\cap A$, of mass $0<t\le1$. Suppose every proper subflat has $\nu_A$-mass at most $t/2$. Write $\omega$ for a common upper bound on the individual atoms of these measures.

For every fixed affine $e$-flat $E$, $0\le e<k$, we have
$$
                  |\{A\in\mathcal A:E\subset A\}|
                              \le (2/t)^{k-e}.                        \tag{1}
$$
Indeed, starting with $E$, successively extend the span inside $A$ with $k-e$ labels. Each step has available $\mu$-mass at least $t/2$, by the corresponding $\nu_A$. The resulting tuples for different $A$ are disjoint since the final span recovers $A$. The same argument starting from the empty set implies $N\le (2/t)^{k+1}$. In particular for $e=k-1$ the multiplicity is at most $2/t$.

For $s\ge2$, count the $(k-1)$-flats $D$ contained in at least $s$ members of $\mathcal A$. Then
$$
                  \#D \ll N^2/s^3+N/s.                               \tag{2}
$$
To see this, take a generic affine projection to dimension $k+1$ if necessary. The finitely many relevant $D$ are intersections of pairs. The members stay distinct hyperplanes, the $D$ stay distinct of dimension $k-1$, and containments persist. These conditions follow from preserving the minimum of $k+1$ and the dimension of each individual span and each span of a pair. If the ambient dimension is $k$ there is at most one member. In projective duality the hyperplanes are points and each such $D$ gives a distinct line containing their corresponding points. Use a generic affine chart and then a generic projection to the plane preserving the listed points and lines as distinct objects of their respective dimensions. The [Szemerédi–Trotter rich-line bound, Theorem 1 in Lund](https://arxiv.org/pdf/1708.00039#page=1) gives (2).

## 2. The overlap estimate

Write
$$
       \nu_{AB}(x)=\frac{\nu_A(x)\nu_B(x)}{\mu(x)},\qquad
       w_{AB}=\sum_{x\in X}\nu_{AB}(x)
$$
with zero terms at zero-mass labels. Then $\nu_{AB}$ is bounded by both measures. Cauchy–Schwarz gives
$$
              \sum_{A\ne B}w_{AB}\ \ge\ N^2t^2-Nt.                  \tag{3}
$$
Indeed summing over all ordered pairs amounts to integrating the square of the sum of their densities with respect to $\mu$, and each diagonal costs at most $t$.

Call an ordered pair eligible if $A\ne B$, $w_{AB}\ge t^2/4$ and every $(k-2)$-flat has $\nu_{AB}$-mass at most $w_{AB}/2$. Define $L_3(t)=\log(2/t)$ and $L_k(t)=1$ for $k\ge4$.

**Theorem 1.** The eligible pairs satisfy
$$
          \sum_{\rm eligible} w_{AB}
          \ll_k N+N^{3/2}t^{(5-k)/2}
                         \left(L_k(t)+\sqrt{\omega/t^3}\right).      \tag{4}
$$

**Proof.** For an eligible pair, $D=A\cap B$ has dimension exactly $k-1$. Removing any proper subflat of $D$ leaves at least $w_{AB}/2$ of $\nu_{AB}$ and hence at least that much of $\nu_A$. Fix $A$. For $w_{AB}\ge u$, [Note 1602, Theorem 1](1602_a_strong_weighted_moment_bound_for_rich_flats_after_one_lower_flat_is_removed.md) on $\nu_A/t$ gives at most
$$
                C_k J(u),\qquad
 J(u)=(t/u)^{k-1}\big(1+\omega t/u^2\big)                           \tag{5}
$$
possible $D$.

Split according to the number of members containing $D$. For any $s\ge2$ the low multiplicities cost at most $C_k N J(u)s$ ordered pairs. At multiplicity at least $s$, (2) on dyadic levels up to $2/t$ gives at most $C(N^2/s+N/t)$ ordered pairs. Choosing $s=\sqrt{N/J(u)}$ when it is at least two, the total is at most
$$
                     C_k\big(N^{3/2}\sqrt{J(u)}+N/t\big).
$$
When the proposed $s$ is smaller use $N^2$ directly. The high multiplicity bound is also valid for an empty range of levels.

Sum this estimate times $2u$ for $u=2^j t^2/4\le t$, $j\ge0$. The $N/t$ term contributes $O(N)$. The first sum from the square root is
$$
                  \sum_u u(t/u)^{(k-1)/2}
                       \ll_k t^{(5-k)/2}L_k(t).
$$
The other sum is bounded by
$$
                  \sqrt{\omega t}\sum_u (t/u)^{(k-1)/2}
                      \ll_k t^{(5-k)/2}\sqrt{\omega/t^3}.
$$
This proves (4). $\square$

The count inside a member is applied to the residual mass, not to its entire intersection with another member. Other points of that intersection can be concentrated on a proper subflat. This is why the hypotheses only control the two chosen submeasures.
