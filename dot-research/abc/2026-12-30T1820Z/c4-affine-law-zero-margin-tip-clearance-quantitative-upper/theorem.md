# Quantitative zero-margin away-from-tip bound and a necessary geometry for any full-logarithmic lower

This sharpens the prior arbitrary-fixed-core bridge theorem by tracking its dependence on the clearance from the two horizontal tips. Retain 1<λ<3, the original affine axis law E_s, arbitrary scale/centers, an arbitrary finite point stock, and either ordinary boundary convention. For a true point p of a translated E_s define its distinguished normalized horizontal tip clearance
                       γ_E(p)=1−|x(p)−h|/a_s.
Fix 0<γ≤1 and η∈(0,1]. Consider all original queries containing ≥N/R points, at least an η fraction of whose trace satisfies γ_E(p)≥γ (including equal). Then there exists a strong net for **these original zero-margin queries** with size
  O_λ( (R/η)(1+ln(1/γ)) · f(R/η) ),                        (1)
where f(z)=2^{(alpha(z))^{O(1)}} is an absolute function from the fixed-order DS upper (for small z take a positive bounded extension). In particular f(z)=o((ln z)^c) for every c>0. The bound may be capped by the generic O(R log(2+R)) original ellipse bound. Unlike the fixed-χ theorem, γ and η may vary with R, and the displayed constant is independent of them.

This result does not solve dynamic γ→0 uniformly, but gives a concrete necessary extreme-concentration condition for any construction with full logarithmic primal hitting cost, and converts quantitative tip-clearance assumptions directly into zero-margin bounds.

## 1. Track the bridge gap logarithmically in the clearance

Use the exact bridge construction from c4-affine-law-zero-margin-arbitrary-fixed-core-subloglog-theorem.md. For the desired χ=1−γ choose a larger retained target χ0=max(31/32, 1−γ/2), or increase it by an arbitrarily small fixed amount if equality with the former strict normalization threshold is undesired. This obeys χ0>15/16 and χ0>χ, and for all γ≤1
                    1−χ0² ≳ γ
with an absolute constant (if χ0=31/32 then 1−χ0²=63/1024 and γ≥1/16, so ≥(63/1024)γ; otherwise it is γ−γ²/4≥3γ/4). Put tχ0=sqrt(χ0^{-2}−1). The relevant bound for the bridge seam uses W0'(tχ0)>0. In the previous notation k=M e^{−(λ+1)gap}, c_g=e^{2gap}, H(t)=k F(c_g t), with F'≤1. Thus
      W0'(tχ0) = tχ0/sqrt(1+tχ0²)−k c_g F'(c_g tχ0)
          ≥ sqrt(1−χ0²)−M e^{−(λ−1)gap}.
It is positive once gap≥C_λ(1+ln(1/γ)). All other bridge conditions (k c_g<1; t0/c_g<t_g; curvature ratio at join>1) are independent of γ and satisfied by enlarging C_λ once. Choose bin count L=ceil(C'_λ(1+ln(1/γ))) using the fixed bin spacing d0=ln2/(λ+1). Every actual replacement V_s then retains the entire desired χ0 slab exactly, and for any two distinct bins of the same residue modulo L it maintains the exact Minkowski comparison through the bridge P_j. This holds for arbitrary density and total span of the actual scales.

## 2. Keep the combinatorial constants independent of L by solving colors separately

Instead of the previous proof's one combined group sweep with J=L times a constant, partition the finite original query/replacement family into the L bin residue classes. For each residue separately, the very same primal upper proof applies with only J0=256⁴·8 colors (local bin residues and signed coordinate permutation); cross-bin comparability is now automatic inside that residue. All geometry/local constants are uniform:
* χ0≥31/32 guarantees the common lower-branch exclusion and the one-eighth mark choice in normalized local charts, independently of γ.
* Pairwise generic proper intersections of replacements are at most 128, independently of the scale gap/χ0 (the three return boundary pieces and five-exponent intersection polynomial proof); hence the VC constant is uniform.
* The same sampled-chord group-incidence estimate and fixed-order unique-full-winner DS bound apply inside each residue. The integer reweighting proof therefore costs O((R/η) f(R/η)) with absolute combinatorial constants, not growing with L. Use O_λ where accounting for λ-specific chart constants.

Every original χ-core-heavy query contains ≥ηN/R sites in the strictly larger retained slab, hence in its actual corresponding V_s even with open membership. Its hit transfers to the original. Taking the union of the L independently constructed nets gives (1) with no hidden γ-dependent color factor. The classical fixed-order DS bound for f used here is exactly the previous theorem's O(K(z)log(2+K(z))) where K is maximum ratio λ_128(m)/m at m=O(z); absorb constants into f.

## 3. Necessary near-tip concentration for a putative full-log worst case

Fix any constants θ,ζ>0 with θ+ζ<1, and put
        γ_R=exp(−(ln R)^θ),       η_R=(ln R)^{−ζ}
for R large. Since f(R/η_R)=o((ln R)^c) for every fixed c>0, (1) yields an original-point net of size o_lambda(R ln R) that hits **all** original heavy ellipses having at least η_R of their true trace at horizontal relative clearance ≥γ_R.

Thus any family of original affine heavy queries still requiring Ω(R ln R) selections must retain Ω(R ln R) hitting cost after the removal of all queries hit by that net (subtract its o(R ln R) size from the original minimum). Every remaining query then has at least a (1−η_R) fraction of its true trace at
                0≤γ_E(p)<exp(−(ln R)^θ).
Each of its two extreme geometric caps is correspondingly thin horizontally, and the actual vertical normalized coordinate is at most sqrt(2γ_R) by the ellipse inequality. This is a rigorous reduction of the full-log lower-bound problem to almost-entire-cardinality concentration in superpolynomially-narrow-in-log(R) relative tip caps. For example θ=1/2,ζ=1/8 works. It does not prove no such residual family exists; earlier tangent-foliation note describes possible geometric structure of precisely these caps.

## 4. A finite actual rational-coordinate consequence

If every site x-coordinate and every actual query center h and horizontal semiaxis a are rationals of numerator/denominator bit length≤B, then at any non-exact-tip true site,
   a−|x−h| ≥2^{-3B},      γ_E(p)≥2^{-4B}
(up to a harmless factor convention for signed bits). The first follows by using the product of the three integer denominators; the second by a≤2^B. This requires bounded bit length of the **actual horizontal axes as numbers**, not merely a finite encoding of s when its exponentiation is irrational. The queries must still satisfy the original exact affine law; we do not silently round that law.

For distinct point sites, a closed ellipse has at most two exact distinguished tips γ=0; open ellipses have none. If N/R≥4, every heavy closed query thus has at least half its trace at clearance ≥2^{-4B}; if N/R<4 just select all N≤4R. Apply (1) with η=1/2 and γ=2^{-4B}. This gives
         P ≤ O_λ(R · min(log(2+R), (1+B) f(R))).
The bound may be trivial in ordinary B≥Ω(log R) regimes needed for many distinct positions, so the more useful hypothesis is direct horizontal *relative clearance*, not global encoding bits. In a labeled multiset with repeated exact tip positions, one can first select one label from each position with multiplicity at least a fixed fraction of N/R (there are O(R) such positions), then apply the remainder with a constant η factor; no unacknowledged distinctness assumption is substituted into the weighted version.

This theorem is an upper-bound/reduction statement, not a proof of the unresolved sharp unrestricted original net cost. It is a precise quantified finite-clearance improvement and necessary geometry for any successful full-log example.
