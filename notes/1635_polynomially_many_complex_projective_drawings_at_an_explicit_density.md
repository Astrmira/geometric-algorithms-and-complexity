# 1635　对数损失不超过 $\log m/\log\log m$ 时，复射影画法数至多为多项式

2026-12-25 UTC · 手册第 2 问的关联计数 · [平方根定理](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md#main) · [均值为零的估计](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) · [谱维数](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md#main) · [复比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md) · [English proof](#english)

<a id="main"></a>
## 1　图上的计数

保留 [第 1633 篇](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 的全部图条件，另要求两侧任意顶点比例 $a,b$ 之间的边比例至多 $(ab)^{11/20}$。令 $L=\log m$。给定这张带标号的图，按共同复射影变换识别画法，两侧各自单射，允许额外关联。

**定理。** 精确画法数和每一份画法在标架归一后的共同坐标域次数分别至多
$$
                   \exp\big(C L\exp(C(F/L)\log L)\big).
$$
当 $F=O(L/\log L)$ 时，这两个量都是 $m^{O(1)}$。对指定容差和行束分散条件下的近似画法，同一上界控制所需的比较代表数。代表可以来自给定的近似画法族，尚未保证精确满足全部关联。

## 2　平均关联给出定量投影

平衡后把点、线法向的 Hermite 投影分别记为 $X,Y$。令 $Z=(X-I/3,I/3-Y)$，平方范数为 $4/3$。在边上有
$$
           \langle X-I/3,I/3-Y\rangle=1/3-\operatorname{tr}(XY).
$$
直接用此式，保留小到 $O(F/L)$ 的 Rayleigh 商亏损。只需要使谱投影误差小于一个足够小的固定常数，就能把 [三次分离](1557_a_cubic_separation_test_for_complex_flags_by_cross_ratios_on_local_lines.md) 传给投影。选取的谱窗宽可取为 $C F/L$。下文另核对了放宽单边、单点质量后比较半径的适用性。

<a id="english"></a>
# Polynomially many complex projective drawings at an explicit incidence density

**Abstract.** A graph at the planar incidence scale with logarithmic loss $O(\log m/\log\log m)$ and a fixed expansion condition has polynomially many labelled complex projective drawings up to projectivity. The same bound holds for the joint degree of each normalized drawing and for the covering number at the comparison precision for approximate drawings. We estimate the Rayleigh quotient directly on edges and use a square root bound for centered cubic tests.

## 1. The graph and the comparison radius

Use all graph hypotheses of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md), in particular $L=\log m$ and $1+\log(2+L)\le F=o(L)$. Assume also that side fractions $a,b$ carry edge fraction at most $(ab)^{11/20}$. A drawing sends the two vertex sets injectively to points and lines of the complex projective plane, respectively, and requires incidence on edges. Additional incidences are allowed.

**Theorem 1.** The number of labelled drawings up to projectivity, and the degree over $\mathbb Q$ of the joint coordinate field of each normalized drawing, are at most
$$
                      \exp\big(C L\exp(C(F/L)\log L)\big).           \tag{1}
$$
For normalization send any four labelled points forming a frame to the standard frame and set a nonzero homogeneous entry at each point and each line to one. For field operations use line covectors.

For the approximate statement put $l=1+\log\log(4m)$. Use the [comparison hypotheses](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md) with complex affine coordinates $(x,z)$ and $(s',q)$ of moduli at most $B$, edge errors $|z-s'x-q|\le\tau$, and at most $g=m^{o(1)}$ neighboring abscissae or slopes per disk of radius $\omega\in(0,1]$ on each line or pencil. Take $g\ge1$, $B\ge2(N+J)/\omega$, $\tau\le B^{-l h_m}$ with $h_m\to\infty$. Every such family is covered by at most (1) members of the family up to projectivities, with error at most $B^{C l}\tau$ at every label in the sine of projective angle. The projectivity in each comparison has a matrix and inverse of norms at most $B^C$.

We use the comparison proof with the probability $\lambda_0$ of [Theorem 1](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md). Its bounded-test estimate is exactly the required limiting inequality. Here are the changes in the mass bounds in [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md).

* In Section 2 a strip has at most $g(N+J)$ incident edges counted with the restricted endpoint. Thus its mass is at most $m^{-9/10+o(1)}$. Balancing and the bounds for small balls hold with this new exponent.
* The limiting comparison in Section 3 only requires vanishing maximal vertex mass, the limiting test inequality and the balancing estimates. In Section 4 at most $m^{1/4}$ shrinking balls have total mass $o(1)$ with the new exponent, so diffuseness and the lower bound on the motion norm persist.
* In Section 5 discarding masses below $m^{-6}$ still loses $o(1)$. The retained sets each have at least $m^{29/10-o(1)}$ labels since the maximal vertex mass is $m^{-3+1/10}$. This suffices for propagation. Indeed a known side fraction $x\ge m^{-1/4}$ carries at least $p x$ of the edges by the minimum degree, $p=11/20$. Endpoints with at most $g$ known neighbors cost at most $m^{-1+o(1)}$ of the edges. The new fraction on the opposite side is at least $c x^{(1-p)/p}$ by expansion. This reaches a fixed fraction in $O(l)$ rounds. The remaining propagation is exactly the fixed-fraction and small-complement argument in [Section 4 of Note 1559](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md).

Consequently after balancing there is a fixed positive comparison radius in root mean square projective distance for $\lambda_0$. All subsequential marginal limits are diffuse. The balancing matrices and their inverses have norm at most $B^{O(1)}$.

## 2. Projecting at fixed accuracy

Write $X,Y$ for the rank-one Hermitian projections onto the balanced point and line-normal directions. They have $\mathbb E_{\mu_0} X=I/3$ and $\operatorname{tr}(XY)\le B^{O(1)}\tau^2$ on edges. We work in the real Hilbert sum of matrix fields on the **original** marginal spaces $\mu,\nu$ of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md). We may use the given balanced directions also at omitted labels. Put
$$
             Z=(X-I/3,I/3-Y),\qquad \|Z\|^2=4/3 .
$$
Let $Z_c$ be its componentwise centered version. With $P_\mu,P_\nu$ denoting projection off constants, set
$$
       D=P_\mu T_* P_\nu,\qquad
       \mathcal A=\begin{pmatrix}0&D\\D^*&0\end{pmatrix}.
$$
Use the same operator for each real matrix component. We have
$$
               \langle Z_c,\mathcal A Z_c\rangle
                          =2/3+O(e^{-70F}).                         \tag{2}
$$
Indeed the uncentered edge inner product is $1/3-\operatorname{tr}(XY)$. The first mean for $\mu$ has norm $O(e^{-80F})$ by the total variation estimate. Subtracting the bounded second mean changes the pairing by $O(e^{-80F})$ since the integral of the first component against the restricted measure is zero. The balanced edge errors are smaller than $e^{-80F}$ eventually.

Put $\eta=C_0 F/L$. By the [centered estimate](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md), $\|\mathcal A\|\le1/2+\eta+e^{-10F}$. Thus (2) gives both
$$
 \|Z-Z_c\|^2=O(\eta),\qquad
 (1/2+\eta+e^{-10F})\|Z_c\|^2-\langle Z_c,\mathcal A Z_c\rangle=O(\eta).
$$
For a large fixed $K$ let $E$ be the spectral space of $\mathcal A$ at eigenvalues at least $1/2-K\eta$. Its dimension $d$ satisfies
$$
                   d\le C L^2\exp(C_K(F/L)\log L)                   \tag{3}
$$
by [the singular value estimate](1634_a_logarithmic_quantile_correction_for_the_singular_value_count.md) and the min--max principle for compression. Orthogonal projection $Z'$ of $Z_c$ onto $E$ satisfies $\|Z-Z'\|^2\le C/K+O(\eta)$. The constants here are independent of $K$. Every unit vector in $E$ has uniformly bounded fourth norms on both sides. The proof by iteration in [Section 4](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md) works on the whole compressed singular subspaces by inverting singular values at least $1/3$. Consequently interpolation gives arbitrarily small third norm errors by fixing $K$ sufficiently large and then taking $m$ large.

## 3. Counting

Consider any finite family separated after balancing by the fixed comparison radius. By [the cubic separation theorem](1557_a_cubic_separation_test_for_complex_flags_by_cross_ratios_on_local_lines.md) and transfer of bounded tests to the original marginals, there are $c>0$ and a fixed integer $J_0$ such that every sublist of at least $J_0$ labels of drawings has
$$
       \mathbb E_{\mu}\det(\mathbb E_{\rm list}X)
                  +\mathbb E_{\nu}\det(\mathbb E_{\rm list}Y)\ge c .
$$
All constants may be taken uniform along the stated regime by the subsequence argument of that theorem. Here $\mathbb E_{\rm list}$ is uniform on the sublist. For the cubic form with diagonal
$$
           \mathcal T(U,V)=\mathbb E_\mu\operatorname{tr} U^3
                                 -\mathbb E_\nu\operatorname{tr} V^3
$$
the centered average on the original vectors is six times the displayed sum, by the rank-one identity of the same theorem. Fix $K$ so that it is at least $5c$ on the projections, using multilinearity and Hölder on the centered vectors. The restriction of this form to $E$ has bounded $W$ norm by [the product estimate](1631_an_entropy_variation_that_bounds_all_centered_cubic_moments.md) and the fixed number of real matrix entries.

By [the square root partition theorem](1632_sharp_square_root_entropy_for_partitions_controlling_cubic_moments.md) applied to $Z'/2$ at sufficiently small fixed accuracy, each of at most $\exp(C\sqrt d)$ classes has centered cubic average on the unscaled projections of absolute value below $5c$. Every class has fewer than $J_0$ drawings. This proves (1) by (3), with the case $d=0$ immediate. A maximal separated list covers the original family by the comparison theorem. Its existence follows by the finite bound and greedy insertion.

Apply this to any finite set of inequivalent exact drawings in generic affine charts with $\tau=0$ and a common finite $B$ and sufficiently small $\omega$ giving $g=1$. The covering has one representative per equivalence class. A frame exists by the minimum degree, choosing two lines and two neighbors on each off their intersection. As in [the field argument](1558_near_linear_logarithm_of_the_number_of_complex_point_line_drawings.md), every automorphism of $\mathbb C$ fixing $\mathbb Q$ yields a drawing. Distinct lists after the fixed normalization are inequivalent. A transcendental coordinate has infinitely many images, and every embedding of the resulting number field extends to an automorphism. This proves the field assertion. $\square$

In particular $F=O(L/\log L)$ gives polynomial counts. The covering for positive error uses possibly inexact representatives. A degree bound for exact drawings does not give a height bound for those representatives.
