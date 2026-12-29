# Refined angle-atlas exclusion for seven sites

**New geometry.** In the geometric transversals manuscript's seven-point, two-metric empty-ellipse model, define g as the relative singular value ratio of the endpoint coordinate transforms. We strengthen the prior direction-chart exclusions by (i) replacing the approximate phase-bound coefficient 199/200 by the sharp geometric coefficient 1, (ii) using true half-angle distortion on all comparable chord pairs in the three coordinate systems, not just particular pairs of equalizable arcs, and (iii) tightening the uniform angular displacements by exact arctangent enclosures. The original finite atlas has 31 oriented classes. This proof handles 27 direct classes, or 29 after reflection. Classes 21 and 30 are handled by the separate color-sensitive polynomial proof `c4-seven-color-split.md`, valid through g=53/25=2.12.

## 1. Exact improvement to the nonlinear phase inequality

At a crossing quadrilateral, the base manuscript shows that two arcs of lengths U,V in (0,π) become equal at an interpolating metric; hence U/V and V/U are at most G for any upper bound G on g. Its cotangent argument gives

    sin²(α−β) ≥ sin²((U−V)/2) + G/(G−1)² ⋅ sin²(U−V)/(sin U sin V).

The previous relaxation bounded the sinc correction below by an approximate constant. For G<3 it can be removed entirely. The function log(sinc x) for 0<x<π has second derivative 1/x²−csc²x<0, and sinc decreases on [0,π], with sinc(0)=1. Since max(U,V)≤G min(U,V)<3 min(U,V), their mean is at least Δ=|U−V|. Consequently

    sinc(U) sinc(V) ≤ sinc((U+V)/2)² ≤ sinc(Δ)².

It follows that sin²(U−V)/(sin U sin V)≥(U−V)²/(UV). Thus if U≥wV for w>1, the right side is at least G/(G−1)² (w−1)²/w. This is the exact coefficient 1, not an empirical approximation. Any 0<d<1/2 satisfying sin²(πd)<G/w ((w−1)/(G−1))² supplies the five-way branch: either U≤wV, or U≥wV with 2j+2d≤2(α−β)/π≤2j+2−2d for j=-2,-1,0,1. The supplied phases have |2(α−β)/π|≤3. Rational enclosures for the sine use y=(355/113)d<1.57 and the degree-17 alternating upper polynomial as before.

## 2. True half-angle hulls

The source chapter works in geometric-mean coordinates and both endpoint systems. If a positive directed angle has normalized length u in one system and v after a linear transform of singular value ratio at most L, then

    v≤F_L(u) := 2 arctan(L tan(πu/2))/π,

as does the reverse inequality u≤F_L(v), including on complementary arcs 1-u and 1-v. This is the existing half-angle geometry, but the old atlas used the nonlinear bound only for some equalizable pairs. For the pairwise coordinate changes where one chart is the midpoint and the other is an endpoint, use L=R>√G; for the two endpoints use L=G. Every comparably ordered pair in the transitive chord-order relation has well-defined positive complementary arcs in all three charts, so these are necessary inequalities simultaneously.

The concave graph of F_L has tangent at slope s∈(1/L,L) at tan²(πu/2)=(L−s)/(L(sL−1)); intercepts are bounded upward using rational square-root and arctangent enclosures. In addition to the original linear rows, for each comparable pair and its complementary directed arc we add both directions of these tangent inequalities with midpoint–endpoint slopes from {1.4,1.3,1.2,1.1,1,0.9,0.8,0.75,0.7} strictly between 1/R and R, and the endpoint–endpoint slopes from the original bank. This uses the general distortion geometry without assuming any new metric compatibility or auxiliary point realization.

## 3. Exact displacement constants and audit

The old R=711/500 was specific to the old G. For each manifest G choose R=(floor(10^4√G)+1)/10^4, verified R²>G by integers. With gamma=(R+1/R)/2, the source angular-displacement identities yield

    |D±| ≤ arctan((R−1)/(2√R))/π,
    |D+ + D−| ≤ arctan((gamma−1)/2)/π.

Use a rational lower bound on √R, a lower Machin-series bound on π and the degree-17 alternating *arctangent* upper sum on the positive arguments (<1). Round up to the next 10^-6. Monotone derivative/displacement bounds from the source remain valid with new R. No floating coefficient is trusted.

The standalone verifier `c4-seven-refined-check.py` pins the seven original source/data digests from main revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`. It regenerates 2268 orientation words, 31 classes, 62 switches, all 54 projection-case charts of the certified direct classes and 78 colorings. It checks each complete new five-way tree, not just the paths that happened to be explored. A leaf is valid iff the supplied positive integer combination of exact necessary rows is coordinatewise nonnegative and its shared strictly positive margin coefficient is at least the positive denominator. This implies infeasibility, exactly as in the 2.022 proof. The tree discovery used numerical LP and adaptive violated-phase splits; the portable replay has no numerical optimizer or external dependency. It rejects unvisited certificates, missing children, duplicate chart keys, nonpositive rational combinations and unjustified phase gaps. Mirror closure leaves precisely classes 21 and 30.

Run

    python3 c4-seven-refined-check.py /path/to/pinned/repository c4-seven-refined-2075-manifest.json

with four named .b64 files in the manifest directory. For G=83/40=2.075 the complete chart certificate has 54 cases, 78 colorings, 374 leaves, and 74 branches. Only one additional branch beyond the old tree structure is needed, using the tighter geometric rows. The companion independent exact color-split proof excludes the residual classes even at 2.12. Combining them therefore yields the global lower bound g*≥83/40=2.075. The previously published upper bound <2.36550083843853 remains unchanged; the exact value is not claimed.

The separate 2.12 manifest, if available and exactly replayed, supersedes the 2.075 chart exclusion and combines with the same polynomial residual proof on all 31 classes. Do not extrapolate the finite result above the parameter actually certified by both parts.
