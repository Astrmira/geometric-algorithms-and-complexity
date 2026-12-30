# Conditioned two-parameter sphere envelopes: isolated parameter hits concentrate into at most two clusters

This is an alternative geometric mechanism for the C1/C2 line/strip transfer and thin-query regimes. It uses smooth sphere-parameter envelopes rather than smoothness or polynomial structure of the *point stock*. The quantitative square-root cluster scale is sharp under this hypothesis. It does not assume the unrestricted subfamilies in the open C2 question admit the necessary conditioned query parameterization.

## 1. Setup

Let P⊂R³ be any finite distinct stock in the radius-B Euclidean ball. Use the standard homogeneous paraboloid lift

    L(p)=(||p||²,p_1,p_2,p_3,1)∈R⁵,   T(p)=(||p||²,p)∈R⁴.
    Λ=(B⁴+B²+1)^(1/2).

A differentiable two-parameter family of ordinary spheres has signed scores

    f(theta,p)=w(theta)·L(p),   theta∈U⊂R²,

with positive leading coefficient of ||p||² (the scores may be normalized by any smooth positive scale), so f<0 denotes an actual open-ball hit and f≥0 an actual miss. We require only a local C² bound ||d²w||≤K on pertinent parameter segments, and at the fixed query theta the three-by-five row matrix

    A = [ w(theta); ∂_1 w(theta); ∂_2 w(theta) ]

has smallest singular value at least σ>0. For example, for a unit-normalized score coefficient on the sphere of coefficient directions, w is orthogonal to its derivatives; the numerical condition is just uniform rank two of the parameter tangent map.

An isolated-in-parameter hit p of the central query means that for two possibly p-dependent parameter directions v_1,v_2 of norm≤1, each of the four neighboring queries theta±h v_j is defined and actually misses p. The two-by-two matrix with these directions as rows has smallest singular value≥λ>0. All corresponding parameter segments lie in U and satisfy the Hessian bound K. This is a precise four-neighbor condition, not an assertion that any one missed neighbor or any near-boundary point suffices. We do not impose a lower bound on the miss margin or the hit margin.

Put

    e = KΛ (h²/2+h/λ),   δ = 2Λ e/σ.

**Theorem.** If e≤σ/2 and δ≤1, then all isolated-in-parameter hits of the central sphere in P lie in at most two Euclidean balls of radius

    δ + sqrt((B+1)δ).

The balls of this conclusion may depend on the central query and its derivatives, but not on which actual hit or which admissible pair of directions is being considered. In particular, for B fixed, h≤1 and λ bounded away from zero, the radius is O_B(sqrt(Kh/σ)) as Kh/σ→0. If the relevant affine line crosses the lifted paraboloid with a uniform transverse gap (specified below), the radius improves to O_B(δ). With general tangency the square-root exponent cannot be improved.

## 2. Exact differential inequality from four true misses

Fix one actual hit p and one direction v. Taylor's theorem along the two segments gives

    f(theta±hv,p) ≤ f(theta,p) ± h df(theta,p)[v] + KΛ h²/2.

Both left-hand values are nonnegative, while f(theta,p)<0. Taking the sign opposing the directional derivative yields

    −f(theta,p)+h|df(theta,p)[v]| ≤ KΛ h²/2.

This proves simultaneously 0<−f(theta,p)≤KΛ h²/2 and |df[v]|≤KΛ h/2, without needing the unknown depth of the hit in advance. From the two independent directions and their lower singular value λ it follows that the full parameter gradient has norm at most KΛ h/(sqrt(2)λ). Hence, for every isolated-in-parameter hit,

    ||A L(p)|| ≤ e.

A sphere whose nearby parameter changes all miss a point cannot have a deeply interior such point, and cannot have a large derivative at it. These are quantitative envelope conditions. The same argument works if some of the neighboring misses are exact boundary points of those spheres.

## 3. The derivative constraints give one common affine line

Write A=[M | b] with M the first four columns and b the final column. If there are no isolated hits the conclusion is immediate. Otherwise choose any one such p0. For every unit vector z∈R³, the bound at p0 and ||(T(p0),1)||≤Λ yield

    ||Aᵀz||
      = ||(Mᵀz,bᵀz)||
      ≤ ||(Mᵀz,−T(p0)·Mᵀz)|| + |z·A L(p0)|
      ≤ Λ||Mᵀz|| + e.

Since ||Aᵀz||≥σ, M has rank three and smallest singular value at least (σ−e)/Λ≥σ/(2Λ). Thus its affine zero set

    ℓ = { y∈R⁴ : My+b=0 }

is a genuine affine line in R⁴. Orthogonal projection onto that line, or the least-norm linear inverse, gives

    dist(T(p),ℓ) ≤ (2Λ/σ) ||A L(p)|| ≤ δ

for every isolated-in-parameter hit, all using the very same line. This proof uses the full homogeneous rank condition, but does not require an a priori rank bound on the three nonconstant derivative coordinate rows; that bound was derived using one actual hit. It remains valid for sphere families approaching extremely large centers/radii provided their chosen normalized coefficient ranks and C² bounds stay conditioned.

## 4. A tube around a line on a paraboloid has at most two small projected clusters

Here is a separate intrinsic geometric fact. Let ℓ be any affine line in the coordinates (t,x) of R×R³. Suppose p is in the radius-B ball and actual T(p) is within δ≤1 of ℓ. Let (t',x') be its nearest point on ℓ. Then ||x'−p||≤δ, |t'−||p||²|≤δ, and consequently

    |t'−||x'||²| ≤ (2B+2)δ = ε.

If ℓ projects to a single point of R³, all such p lie within δ of that point. Otherwise parameterize its projected line by Euclidean arclength s, x'=x0+s u with ||u||=1. The lifted line height t' is an affine function of s (with possibly arbitrarily large slope). The displayed inequality is exactly of the form

    |s²+a s+b| ≤ ε.

Completing the square, its solution in s is the union of at most two intervals each of length at most sqrt(2ε): if the center gap lies below ε, split the central interval at its midpoint; if above, each interval has length sqrt(D+ε)−sqrt(D−ε)≤sqrt(2ε). Thus their projected line points sit in two balls of radius sqrt(2ε)/2, and adding the projection error δ proves the claimed cluster radius. The centers and intervals are determined solely from ℓ, B, δ. If after completing the square the parameter D is bounded below by a positive d0² and ε≤D/2, then both interval lengths are ≤C ε/d0, yielding the asserted transverse O_B(δ) improvement with constant also depending on d0. No generic position or nondegenerate projected direction is needed.

This is the quantitative analogue of the classical envelope observation: a genuinely two-dimensional smooth family of spheres in R³ generically has at most two contact points of its envelope per sphere. In the exact-contact version, three independent equations f=∂_1 f=∂_2 f=0 put the homogeneous lifts on an actual affine line, which intersects the strictly convex paraboloid in at most two points. Our theorem treats actual negative hits and actual misses, not merely envelope tangency or exact support facets.

## 5. Application and limitations

For example, a line/strip incidence table with query parameters (slope,intercept) and fixed strip halfwidth W has the four-neighbor property if its hit labels are strictly excluded at four suitable slope/intercept guard queries at distance h=O(W), with independent guard directions uniformly conditioned. For the nonnegative horizontal indices of a grid, directions along intercept and a positive combination of slope/intercept work (after a fixed parameter normalization respecting the strip widths). If one tries to realize even a sampled portion of that table by a smooth uniformly rank-two ordinary sphere map with bounded C² coefficients, its designated central hits must lie in the above two very small geometric clusters. This can contradict a separated grid stock, or any central marker distribution placing <1/2 of its marks in every ball of that small radius. The theorem is stronger in assumptions than the sign-rank obstruction for a full arbitrary table, but is local and needs only actual nearby guard misses for each hit, not the whole table. It may therefore constrain structured smooth query families in a sparse thinning where the full-table finite sign-rank obstruction is unavailable.

The central quantitative parameter is K h/σ with λ fixed; a degenerating derivative rank, a rapidly oscillating parameter map, or no four-neighbor guards can escape the argument. In particular it is not a universal rich-ball C2 bound, and does not prove that all low-codegree rich arbitrary balls derive from such a family. Treating arbitrary row lists as if they had a conditioned C² parameterization would be unjustified.

## 6. Sharp true ordinary sphere controls

The tangent and transverse scales can be demonstrated in literal three-dimensional balls, not only in a lifted sign model. For a=0 or 1, use the two-parameter powers

    f((u,v),p)=||p||²−1 + u(p_x−a)+v p_y+u²+v².

These are genuine spheres for sufficiently small u,v: center (−u/2,−v/2,0), radius squared 1+a u−3(u²+v²)/4. At (u,v)=(0,0), the three coefficient rows have smallest singular value one for a=0 and a=1, and Hessian bound K=2. The common derivative line is (lift height 1, x=a, y=0), with free z.

For a=1 it is tangent to the lifted paraboloid. Put h=t² and take five distinct points with z∈{−t/2,−t/4,0,t/4,t/2}, y=0, x=1−z²/2−t⁴/16. For sufficiently small rational t>0 each point is strictly hit at (0,0) and strictly missed at the four guards ±h(1,0), ±h(0,1); the replay also checks the redundant two guards ±h(1/2,1/2). Indeed its central power is in (−t⁴/8,0), its slope-direction derivative has magnitude at most t²/8+t⁴/16, and the guard's positive h² term dominates. The points have pairwise separation at least t/4=sqrt(h)/4. Two balls of radius smaller than t/8 cannot cover all five. Thus the sqrt(h) order cannot generally be improved even for fixed well-conditioned C² genuine sphere families.

For a=0 the derivative line meets the lifted paraboloid transversely at the two z-poles. Points with x,y∈{−h/8,0,h/8} and z=±(1−h²/16) give two O(h) clusters and satisfy exactly the same true hit/miss tests. Finally the real sphere family f=||p||²−1+u²+v² has derivative rank zero at the center; six points close to its opposite coordinate-axis poles are all central hits and all six guard misses, while staying pairwise separated by more than one. Hence some rank assumption is genuinely essential.

The standalone rational replay uses five distinct h scales, computes every actual center/radius and compares literal Euclidean powers to the formula, tests exact central hits and neighboring misses, actual lifted-line tube bounds, and the lower separations. This gives 145 real physical points across 15 banks, 870 true guard misses and power identities, 115 exact lifted-line tube checks, and 125 exact sharpness or degeneracy separation checks. The analytic theorem above, not the finite controls, covers arbitrary conditioned families.