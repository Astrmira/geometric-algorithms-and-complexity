# A5: single normal-difference packing gives sharper full-table margin, exact order for groups of size two

## Result

Use the full complete r-partite angular table with m≥2 labels per group, fixed threshold a∈(0,1), and common unit-direction margin γ>0: within-group distinct dots ≤a−γ, across-group dots ≥a+γ. For fixed m,d,a and d≥m+ceil(m/2), the maximal common margin now satisfies
    γ_max(r) ≤ C_{m,d,a} r^(−2/(d−m)).
This improves the previous upper estimates using m(d−m) normal coordinate dimensions. The argument compresses each group to a SINGLE normal pair difference in dimension d−m, using physical cross inequalities. It works uniformly for 2m−1 above or below d; we do not need the previous separate gamma^(1/4) bound.

For m=2, d≥3, this upper bound matches the actual shared-simplex tensor construction:
    γ_max(r)=Θ_{d,a}(r^(−2/(d−2))).
Thus the complete multipartite table with groups of size two (complement of a perfect matching) has sharp common angular margin order in every fixed dimension that allows unbounded groups. It applies to actual equal-radius hyperbolic sphere thresholds a>1/2 as well as ordinary Euclidean a=1/2. For m≥3 the universal upper is new but not generally matched; previous polynomial lower at exact dimension and tensor higher-dimension lower retain scope.

## 1. Difference pairing and local projection

For any two ordered groups B=(b_i) and C=(c_i), define D_i=b_i−c_i. Offdiagonal margin implies for i≠j
    D_i·D_j=b_i·b_j+c_i·c_j−b_i·c_j−c_i·b_j ≤−4γ .
In particular the difference of two of these per-label differences has squared norm at least ||D_i||²+||D_j||²+8γ.

Partition all ordered m-group lists into finitely many clusters of sufficiently small fixed product-coordinate Euclidean diameter ε>0, depending only on m,d,a. If a cluster has at least two groups, choose one reference group A. Since the other group is within ε in every corresponding position, each offdiagonal A_i·A_j lies between a−ε and a: the upper is its within nonedge, and the lower follows from the cross service of A_i with the nearby second group's j-th label and unit Cauchy–Schwarz. Thus its Gram differs entrywise from G0=(1−a)I+aJ by at most ε offdiagonal, diagonal exactly one. Choose ε≤(1−a)/(100m), ensuring its span rank exactly m and ||G_A^−1||≤2/(1−a).

For any two groups B,C in the same cluster, the strict signs also give b_j·D_i<0<c_j·D_i for i≠j. Hence |b_j·D_i|≤||D_j||||D_i||≤ε||D_i||. The diagonal identity b_i·D_i=||D_i||²/2 supplies the same bound. Since each b_j is within ε of reference a_j,
    |a_j·D_i|≤2ε||D_i|| .
Let Π be orthogonal projection to span A. The Gram formula gives
    ||Π D_i||²≤[8m ε²/(1−a)]||D_i||².
With our fixed ε this implies ||Π D_i||≤1/2||D_i||. The same Π is used for all groups within this cluster.

## 2. One (rather than m) normal coordinate differences suffice

Fix the two distinct label indices i=1,j=2 in every group. For each group B within the cluster define its single normal pair difference
    z_B=(I−Π)(b_1−b_2)∈R^{d−m}.
It has norm at most two. For distinct B,C in the cluster,
    z_B−z_C=(I−Π)(D_1−D_2).

The projection estimate and the strict cross-margin difference yield
    ||z_B−z_C||²
       = ||D_1−D_2||²−||Π(D_1−D_2)||²
       ≥ ||D_1||²+||D_2||²+8γ−2(||ΠD_1||²+||ΠD_2||²)
       ≥ (1/2)(||D_1||²+||D_2||²)+8γ
       ≥8γ.
Thus clustered groups map injectively to a fixed ball of radius 2 in a space of dimension p=d−m with mutual Euclidean separation at least sqrt(8γ). Disjoint radius-sqrt(2γ) balls fit in radius 2+sqrt(2γ); volume comparison gives O_{d,m,a}(γ^(−p/2)) groups per cluster. There are only finitely many clusters (since the ordered m unit vectors lie in the bounded product ball), with count bounded in terms of m,d,a independently of r,γ. Singleton clusters are harmless. Hence r≤C γ^(−p/2), proving the stated upper after rearrangement. The previous normal-list packing did not exploit the uniform negative pairing between distinct label differences; that is the new dimension reduction.

If d<m+ceil(m/2), the earlier finite-group cutoff and/or spherical lens obstruction already rules out unbounded r; this result is stated in the meaningful uniform dimension range. No assumption of a continuous family of groups, genericity, or equal group angle orientation is made.

## 3. Matching construction for m=2

Use the tensor model previously constructed: common unit axis w, regular simplex u_1,...,u_m in R^{m−1}, and r distinct parameter vectors z_g on S^{s−1} in a fixed small rational stereographic chart. Let δ be their minimum dot deficiency; then δ≥c_s r^(−2/(s−1)). Set
    t0=[1+(m−1)a]/m,
    ε_t=(m−1)(1−a) δ/(2m²),   t=t0−ε_t.
Actual unit labels a_{g,i}=sqrt(t)w+sqrt(1−t)(z_g⊗u_i) lie in dimension 1+s(m−1). Their within-group offdiag dots equal a−(1−a)δ/(2m). At t=t0 the distinct-label cross dots exceed a by at least (1−a)δ/m; changing t reduces this by at most mε_t/(m−1)=(1−a)δ/(2m). The same-label cross dots exceed a+the same margin because z_g·z_h>0 and t−a≥(1−a)δ/(2m) for δ≤1. Thus γ≥(1−a)δ/(2m).

For m=2, take s=d−1, so ambient dimension exactly d and lower margin ≥c_{d,a} r^(−2/(d−2)), which matches the upper with p=d−2. For m≥3 this remains a constructive lower in its tensor dimensions 1+s(m−1) and is not claimed to match the new upper.

## 4. Exact independent replay

Run:
    node A5-full-multipartite-pair-margin-replay.js
The code builds actual tensor unit vectors using explicit regular simplex coordinates and rational stereographic parameters, with rational Gram evaluations and strict angular margins. It verifies the new normal-difference separation directly on these physical stocks: relative to group zero, the normal projection removes the parameter axis z_0 in the tensor residual space. For group pairs g,h, the exact squared norm of the single normal pair difference is
    (1−t)·2m/(m−1) · [||z_g−z_h||² − ((z_g−z_h)·z_0)²].
This follows from actual tensor orthogonality and is evaluated exactly for all tested pairs; each meets the 8γ inequality. There are 81 actual banks including m=2 in dimensions 3..8 and some larger m, with thresholds a=1/2,3/4,99/100; 5,400 actual direction sites, 41,148 parameter pairs, 338,328 actual across-group margin comparisons and 41,148 exact normal separation inequalities. The analytic cluster proof is the universal upper and does not assume the actual stock is a tensor.

Previous A5-full-multipartite-polynomial-margin upper estimates in m(d−m) normal list dimensions can be replaced for the full table by the sharper single-pair projection above. Their minimal-dimension polynomial constructive lower remains unchanged. Here we close the common-margin exponent for fixed d only for m=2.
