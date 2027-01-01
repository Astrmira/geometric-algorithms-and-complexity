# Explicit tangent cos(3θ) two-pair compatibility probability and certified integral bracket

## Scope

For normalized tangent model with base G_B(θ)=2 cos(3θ)+B_1 cos(2θ)+B_2 sin(2θ), x(θ)=unit circle, all finite effective affine shapes B allowed, uniform angular demand density. This is the specific leading third-harmonic tangent germ (not arbitrary actual positive-e oval, not physical circle, not arbitrary higher harmonic). The global rare hierarchy from c4_uniform_global_rare_hierarchy_collapse_final contains scalar π equal probability that two independent unordered angular pairs' compatibility lines meet transversely at a common actual tangent shape supporting each as strict nondegenerate double contact. Here derive exact 3D integral for π and rigorous rational bracket
  14586476836 / 137438953472 ≤ π ≤ 15736167622 / 137438953472,
i.e. 0.1061305871990… ≤ π ≤ 0.1144956886274… .               (1)
Noncertified Gauss–Legendre numerical estimate ≈0.10990735 (separate illustrative calculation; bracket (1) only certified claim). No closed elementary value asserted. This is a coefficient in actual tangent model rare critical hierarchy, not a finite-Λ optimum.

## 1. Exact positive compatibility rays

Write angular points as unit complex z,p,q, and D_p(z)^2=|z−p|²=2−bar p z−p bar z. Set r=−overline(pq), E=p+q+r, so pqr=−1. Minimal pair supporting restriction
 S(z)=D_p(z)^2 D_q(z)^2 D_r(z)^2
is nonnegative. Fourier z³ coefficient =−overline(pqr)=1, so third harmonic 2cos3θ. z² coefficient =2(overline(pq+pr+qr))=−2E. Identifying complex B=B_1+iB_2, B_1 cos2+B_2 sin2=Re(bar B z²), hence its second-harmonic complex parameter B_s=−4 bar E. Lower harmonics constant and first are absorbable by affine terms on circle. Kernel K(z)=D_p²D_q² has degree2 harmonic shape contribution B_K=2pq. 
Every compatible pair double-zero restriction with same prescribed third harmonic differs from S by real trigonometric polynomial of degree≤2 with double zeros at p,q. Multiplying by z² gives complex polynomial degree≤4 divisible by (z−p)²(z−q)² (angular derivative corresponds root derivative with nonzero z), hence one-dimensional over reals; K spans it. Thus exactly S+tK, t∈R. For generic p,q, third point r distinct from both: t<0 yields negative at r, t=0 has third zero, and t>0 gives STRICT positive away p,q, nondegenerate double zeros there (K contributes positive quadratic locally). r coincidence exceptional angular macro curve measure0. Hence strong compatible shape ray exactly B_s+tB_K, t>0 at regular pairs. Other angular rank exceptions null from earlier; omit for probability. This validates exact ray, not just sufficient subset.

For unordered pair, choose midpoint m of its SHORTER circular arc, half inner angular gap h∈(0,π/2). Then p+q=2 cos h e^{im}, pq=e^{2im}. Ray
   B = −8 cos h e^{−im} + s e^{2im},  s>4                 (2)
since r=−e^{−2im}, B_s=−8 cosh e^{−im}+4e^{2im}, tB_K=2t e^{2im}. Under uniform independent angular pair unordered, shorter inner gap 2h uniform(0,π), midpoint m uniform circle independently (rotation invariance conditional gap; antipodal tie null). Thus h uniform(0,π/2), m uniform(0,2π). Formula invariant under alternative m+π, cos h signed corresponding longer arc, but short representation unique a.e.

## 2. Integrate out common rotation exactly

Two independent pairs (m1,h1),(m2,h2). Put d=m2−m1 mod 2π, δ=2d, a=2 cos h1, b=2 cos h2, α=3m1 mod2π. α uniform circle independent of d,h1,h2, since m1,m2 independent uniform and angle multiplication by3 preserves uniform. Let sδ=sin δ. Nontransverse sδ=0 has measure zero, ignore. 

In rotated coordinates e^{−2im_i}B = x_i+i y_i, ray (2) requires
 y_i=8 cos h_i sin(3m_i),    x_i>4−8 cos h_i cos(3m_i).
Intersection of infinite lines given by
 x_1=(y_1 cosδ−y_2)/sinδ, 
 x_2=(y_1−y_2 cosδ)/sinδ.
Both rays positive iff, after dividing by4 and rearranging with sign(sδ):
 sign(sδ) Im(e^{iα} e^{2id}(a−b e^{id})) > |sin2d|,
 sign(sδ) Im(e^{iα}        (a−b e^{id})) > |sin2d|. 
For first use sinα cos2d+cosα sin2d = sin(α+2d); second use sin(α+3d)cos2d−cos(α+3d)sin2d=sin(α+d). Both sinus functions same amplitude
 R=|a−b e^{id}|=sqrt(a²+b²−2ab cosd),
phase offset 2d. Overall phase of complex coefficient/sign immaterial for uniform α. If R≤|sin2d| probability0 (degenerate equalities null); otherwise each condition on α selects arc length ℓ=2 arccos(|sin2d|/R)∈[0,π]. Two equal arcs ≤π shifted by distance Δ=dist(2d,2πZ)∈[0,π] have overlap length max(0,ℓ−Δ). Hence conditional probability
 P(d,h1,h2) = [ arccos(min(1, |sin2d|/R))/π − dist(2d,2πZ)/(2π) ]_+. (3)
If R=0 set P=0 on null exceptional set. Symmetric d→2π−d, so take d uniform[0,π]. Then exact
 π = (4/π³) ∫_0^π ∫_0^{π/2} ∫_0^{π/2} P(d,h1,h2) dh1 dh2 dd. (4)
Equivalently integral over unit cube x=d/π, u=2h1/π,v=2h2/π, P with dist quotient min(x,1−x). 

Geometric positive-support check: for interior d≠π/2, (3)>0 iff |sin2d|/R < cos(min(d,π−d))=|cos d|, iff R>2 sin d. Squaring and using c_i=cos h_i gives
 (cosd−cos(h1−h2))(cosd−cos(h1+h2))>0.
Because d∈[0,π], this means d<|h1−h2| or d>h1+h2, i.e. shorter arcs nested or disjoint rather than alternating endpoints. Degenerate endpoints of inequality measure zero. This matches strict affine support no-crossing geometry, independent confirmation.

## 3. Certified rational interval integration (no floating assumption)

File check.py computes provable bounds for (4) over N³ equal cube cells, N divisible4 and divides 2Q with Q=4096. All comparisons and rounding exact rational/integer. Constants: scale M=10^12; use Machin π=16 arctan(1/5)−4 arctan(1/239) with exact alternating partial sum bounds (38 and12 terms) to enclose π, then rational outward rounding to denominator 10^22. Rational cos(π r) bounds: reduce rational r to [0,1] by periodic/even symmetries, exact endpoints, monotonic cos on [0,π] use π endpoint bounds and rational alternating Taylor through cosine term j=20; tail decreasing for x≤π and first omitted negative gives certified interval. Integer scaled bounds outward floor/ceil on all needed a,b,1−cos d, sin² 2d=(1−cos4d)/2, and cos²(π j/(2Q)) (j=0,…,Q). The latter nonincreasing exact interval tables used for bisection; assert rounded monotone tables. No evaluation of transcendental arccos or sqrt floating in certification.
 
For cell h intervals, a,b monotone cos h; compute interval r²=(a−b)^2+2ab(1−cos d) by exact integer endpoints. In units M² rL² lower computed squared difference min (0 if interval crosses zero) plus floor of product lower/M; upper square max plus ceil upper product/M. d grid divisibility4 puts all sin² 2d extrema and δ distance cusp at cell boundaries, so sine² interval from endpoints and dist(min(x,1−x)) exact rational cell range. Threshold ratio squared k²=sin²2d/R²: upper via tU*M/rL² (zero r lower ⇒ lower arccos0), lower tL*M/rU². Compare to bounded cos² θ arrays by integer cross multiplications. 
Find largest j whose LOWER cos²(π j/(2Q))≥ upper k² for lower arccos quotient j/(2Q); find smallest j whose UPPER cos²≤lower k² for upper quotient. Clamp ratio≥1 gives0, ratio lower0 gives upper1/2. Monotonic acos on [0,1], no unproved rounding. Subtract max/min dist fraction respectively and clip positive. Then each cell P lies between integer multiples of 1/(2Q); sum cells (h1/h2 symmetry with weight2 off-diagonal) and divide 2Q N³. Cells where R=0 at isolated zero measure do not matter; bounds still valid with lower0. 
Frozen independent replay:
 N=16: lower2343187, upper6144898, denominator33554432.
 N=32: lower23308468, upper39389778, denominator268435456.
 N=64: lower208249857, upper275509372, denominator2147483648.
 N=128: lower1766880114, upper2045772876, denominator17179869184.
 N=256: lower14586476836, upper15736167622, denominator137438953472.
These are true enclosed values, not statistical or approximation-error guesses. Finest gives (1).
Physical check.py companion physical_check.py uses rational unit-circle points and exact pzero fits, confirms S+tK factorization and actual positive-ray intersection sign; for 13 rational points,78 pairs,1872 true restriction equalities; 2988 transverse pair-of-pairs,82 positive,715 interleaving pairs all excluded, shared endpoint positives none. This sample is nonuniform, NOT π estimator; interval integral is uniform. Optional numerical quadrature separate noncertified ~0.109907 (do not report as certified exact).

Substitute (4) or bracket into uniform rare formula C_r=d_a² π R0^(r−2)/(2(r−2)!), first integer slope d_a² π R0/4, for this tangent germ. Does not transfer same π to positive-e physical oval without separate continuity/shape control, though one may investigate such limit.
