# A5/A4: exact projection equivalence for general spherical lenses, including negative-code and margin endpoints

## Statement and novelty

Let A,B be two unit anchor vectors in R^d, d≥3. Fix a∈(0,1) and b∈[−1,a]. Write α=arccos a. Suppose their separation is φ∈[α,2α). Consider the intersection of their two open spherical caps
    L={u∈S^{d−1}:u·A>a, u·B>a}.
An independent stock in L means u_i·u_j≤b for every distinct pair. Put
    c=cos(φ/2), s=sin(φ/2),   κ=(b−a²/c²)/(1−a²/c²).
The new exact equivalence is:

**Every independent stock of size m≥2 in L projects and renormalizes to m unit vectors in the (d−2)-dimensional orthogonal complement of the anchor plane with all mutual dots STRICTLY <κ. Conversely every such finite strict κ-code physically lifts to an independent stock in this very lens.** Thus the exact maximum cardinality in the actual lens, at the prescribed separation and both thresholds, is precisely the cardinality of the corresponding strict spherical code (with the singleton treated separately when necessary). If φ≥2α, the two open caps have empty intersection.

This extends and sharpens the preceding A5-multipartite-optimizer-parity's special lens equivalence, where a=b=1/2 and separation≥60° gave the sharp standard-lens code 1/4, with larger separations only bounded by that code. It now handles exact larger separation, arbitrary cap threshold (including actual fixed hyperbolic-radius cap threshold a>1/2) and a different, possibly negative independence threshold. It also gives closed-cap boundary controls and an explicit universal angular-margin ceiling for the odd-multipartite optimizer preservation problem. These are geometry and code statements, not general full-table solver or unrestricted complexity claims.

## 1. Geometric reduction

Since 0<φ<π and φ<2α, c>a>0 and s>0. Use orthogonal unit vectors w,e defined by the sum and difference of the two anchors:
    A=cw+se, B=cw−se.
A label u in the lens decomposes as u=z w+x e+y ξ, with y≥0 and ξ unit in the orthogonal complement if y>0. The two strict cap constraints are
    c z−s|x|>a .
Put X=|x| and z_min(X)=(a+sX)/c. Then z>z_min>0. From unit norm, c sqrt(1−X²)−sX>a. Writing X=sin θ, θ∈[0,π/2], the left side is cos(φ/2+θ). Consequently
    0≤X<A0:=sin(α−φ/2) ≤s,
with z_max(X)=sqrt(1−X²). The inequality A0≤s follows from φ≥α. Also
    c²≤(1+a)/2,
since cos φ≤a. At X=A0 the admissible boundary has residual zero and z_max=z_min=cos(α−φ/2)≥c.

A zero-residual point of the open lens is universal at threshold a within the lens. In fact for y=0 its z=sqrt(1−X²)>c because X<A0. For another point with absolute E-coordinate X', its dot is at least
    z z'−XX' > a z/c + X'(s z/c−X) ≥ a,
the last inequality strict already in a z/c, and s z/c−X≥s−X>0. Thus any independent stock of size m≥2 has no zero residual: b≤a and hence the universal point cannot belong. The same calculation with weak cap inequalities gives universal dot≥a on a closed lens if φ≥α, and strictly exceeds b when b<a.

For nonzero residuals, let the normalized projected dot of two sites be ρ=ξ·ξ'. We prove that ρ≥κ implies u·v>b in the open lens. If κ>1 or <-1 the code condition has the evident meaning, but here κ<1 follows b≤a<1 and c>a. The negative threshold cases, including κ≤−1, are meaningful.

## 2. Nonnegative κ

Suppose κ≥0. A lower bound for the full dot when ρ≥κ is
    -XX' + z z' + κ y y'.
At fixed X, express z=sqrt(1−X²) cos θ and y=sqrt(1−X²) sin θ with θ in [0,θ_max), θ_max corresponding to z_min. This bound is separately concave in θ and θ' on their closed first-quadrant intervals: its nonconstant part is a positive linear combination of cos and sin. Thus any value is at least the bilinear interpolation of the four endpoint corner values. All corners with θ or θ'=0 are ≥a≥b, and strictly >a for X,X'<A0 by the zero-residual argument in §1. It suffices to bound the corner with both z=z_min.

Define
    g(X)=sqrt(1−X²−(a+sX)²/c²) on [0,A0].
It is concave there, as sqrt of a nonnegative concave quadratic. Its right endpoint is zero and g(0)²=1−a²/c². Hence g(X)≥g(0)(1−X/A0). At the both-minimum corner, since κ≥0, the full dot lower bound is at least the bilinear function
    (a+sX)(a+sX')/c²−XX'
       + κ g(0)² (1−X/A0)(1−X'/A0).
Its corner (0,0) equals b exactly by the definition of κ. At (A0,0) and its reverse it equals z_max(A0)·a/c≥a≥b. At (A0,A0) it equals cos(2α−φ)≥cos α=a≥b. A bilinear function on a rectangle is the weighted interpolation of its corner values with nonnegative weights, so the whole expression is ≥b.

Returning to the θ interpolation, actual open-cap points exclude the θ_max angle. Some positive interpolation weight therefore lies at strict corners with θ=0 or θ'=0, which are >a≥b. This proves strict >b for the actual open lens, even when the residual normalized dot equals κ. For closed caps the same proof gives ≥b, with no strictness assertion absent additional slack.

## 3. Negative κ

Suppose κ<0. Because every y≤g(0), we instead use κ y y'≥κ g(0)². For open-cap sites z,z'>their respective positive z_min, so
    u·v > (a+sX)(a+sX')/c²−XX'+κ g(0)²
         = b+[a s(X+X')+(1−2c²)XX']/c².
The added numerator is nonnegative. If 1−2c²≥0 this is immediate. Otherwise use 2c²−1≤a (from φ≥α) and XX'≤(A0/2)(X+X')≤(s/2)(X+X'), making it at least (a s/2)(X+X'). Thus the strict >b is proved also for negative κ. The closed-cap variant yields ≥b by replacing the strict z inequalities with weak ones.

Combining both sign cases, every distinct pair of an independent stock must have projected dot strictly less than κ; in particular projected directions are distinct. Conversely for a given finite code ξ_i with pair dots <κ choose a single t>a/c sufficiently close to a/c. Set
    u_i=t w+sqrt(1−t²) ξ_i.
At t=a/c all pair dots are already strictly less than b by the code inequality. Continuity and finiteness allow t>a/c preserving every pair's strict <b, while each anchor dot becomes ct>a. Thus actual labels on this very lens realize the strict code's cardinality. This proves the exact equivalence, including the lifted strictness and all close-separation limits. It is not merely a relaxation by orthogonal projection.

For a CLOSED lens u·A≥a, u·B≥a, with b<a, all nonzero residual projections in an independent stock must have dots ≤κ: we have just proved the lower bound ≥b at projected dot κ, and if ρ>κ the positive term (ρ−κ)y y' gives additional strictness. Zero residual was already excluded when b<a. This weak-boundary distinction will be used next. It is genuinely necessary: a boundary lift exactly at t=a/c realizes equality in both the cap and projected comparisons.

## 4. Exact negative-code cardinalities and the angular endpoint

For κ≤0, a strict κ-code consists of pairwise strictly obtuse vectors. In ambient dimension p=d−2 there are at most p+1: if more, take an affine dependence, separate positive and negative coefficients to form equal convex combinations of disjoint subsets; their inner product is strictly negative although equal to a squared norm. Moreover for m≥2, summing all entries of the Gram matrix gives some pair dot ≥−1/(m−1). Since all pair dots must be strictly <κ, necessarily κ>−1/(m−1). Conversely when p≥m−1 and κ>−1/(m−1), the actual unit regular simplex of m vectors gives the desired strict code.

Thus at κ=0, the maximum lens independent size is exactly p+1=d−1. At κ<0, the maximum including the possible singleton is exactly
    min{p+1, ceil(−1/κ)}
when κ≥−1, and is one if κ<−1. In particular κ=−1 admits no pair. These are exact physical sizes by §3, not only packing bounds.

For the same-threshold model b=a, we have κ=a(c²−a)/(c²−a²). In the regime c²≤a (equivalently separation φ≥2 arccos sqrt(a)), the above gives an especially simple strict criterion: m≥2 is physically feasible iff
    m≤d−1   and   c² > m a²/[1+(m−1)a].
This comes from κ>−1/(m−1); equality is forbidden. The corresponding anchor dot bound is cos φ=2c²−1>2m a²/[1+(m−1)a]−1. For ordinary Euclidean angular progress threshold a=b=1/2, the regime is φ≥90°. Then the criterion is exactly
    m≤d−1  AND  cos φ>−1/(m+1).
For two independent targets, φ≥arccos(−1/3)≈109.47° already makes them impossible. More generally the largest separations with m independent points approach arccos(−1/(m+1)) from below, never attaining it. These claims do not impose m≤d−1 in the earlier positive-code regime φ<90°.

For a real fixed hyperbolic-radius sphere the equal-radius directional threshold is a=cosh(t)/(cosh(t)+1)>1/2, and the same code/angle results apply to its directional representation. Unlike the old 60° lens result, all values of a and the exact prescribed anchor separation are covered.

## 5. Odd-multipartite optimizer preservation: explicit margin ceiling

Use the odd r classification in A5-multipartite-optimizer-parity: any real shared optimizer-preserving table of m≥3 per group has one unpaired group U, whose members are all mutually nonadjacent, and two nonadjacent anchors outside that group, both mutually adjacent to every U label. Normalize to a unit-vector representation, and assume a common normalized angular margin 0<γ<1/2:
    service dots ≥a=1/2+γ,   nonservice dots ≤b=1/2−γ.
The anchor pair dot≤b implies c²≤(1+b)/2. A nonempty common cap requires c²≥a² with strict > in the case of m≥2 distinct labels at the extreme: if c²=a², their simultaneous closed inequalities force z=1 and x=y=0, allowing only one label; if c²<a², no labels. Therefore the closed-lens result applies to the whole unpaired group with nonzero projection, and it is a (weak) code at threshold
    κ=(b c²−a²)/(c²−a²)
      ≤ κ_γ := [b(1+b)/2−a²]/[(1+b)/2−a²].
The inequality follows since b<1 and this quotient is increasing in c². If the right denominator is nonpositive, even the lens cannot hold m≥2, so no margin realization.

The numerator is exactly
    b(1+b)/2−a² = 1/8−2γ−γ²/2.
Its positive root is γ0=√17/2−2≈0.06155. For any γ>γ0 we have κ_γ<0 (when its denominator positive), so the projected code is strictly obtuse even with weak dots ≤κ_γ<0. Thus m≤(d−2)+1=d−1. In particular for m>d−1, every common angular margin must satisfy γ≤γ0. At γ=γ0 the projected dots are nonpositive; a simple Gram-rank bound gives m≤2(d−2): if G is the m×m normalized Gram matrix with off-diagonal dots in [−1,0], then off-diagonal squares are bounded by their negatives, and the total sum of entries is nonnegative, so tr G²≤2m while tr G=m. Cauchy–Schwarz on nonzero eigenvalues gives rank G≥m/2. Therefore m>2(d−2) forces γ<γ0 strictly.

Independently of that dimension bound, summing the projected Gram entries gives κ_γ≥−1/(m−1) as a necessary condition whenever its denominator is positive, or equivalently
    [1+(m−1)b](1+b)/2 ≥ m a².
This is a concrete finite-m arithmetic margin restriction. These are upper bounds, not claims of sharp common margin for all the other paired components. In particular the preceding construction establishes some fixed positive margin with O(log m) dimensions; we do not assert it reaches γ0.

## 6. Independent exact controls

Run:
    node A5-general-spherical-lens-replay.js

The checker uses actual rational anchor coordinates A,B=(c,±s,0,...) and actual rational unit points from stereographic charts. It strictly evaluates their cap inequalities c z−s|x|>a, then all pair residual normalized comparison signs against the exact rational κ by sign-aware squaring. Thus all physical full dots and code comparisons are exact; no floating arccos or root is used. Independent sufficiency lifts construct actual rational points for strict codes and actual anchors; their cap and pair inequalities are checked directly. Exact boundary examples cover κ=0, a positive and a negative κ at projected equality, showing strict >b in the open lens, and one closed boundary with actual equality b and projected dot κ. A separate 186-identity bank verifies the simplex angular threshold for various a and m.

There are 24 actual lens banks (a from 1/5 to 9/10, b including −1/5, dimensions 3,4), with 548 real unit sites, 15,018 lens comparisons, 6,948 projection-threshold strict service implications, 1,286 universal zero-residual pairs and 1,659 independent pairs. Five explicit actual code lifts check 17 independent pairs. The data also records three strict projected equality controls, the exact closed equality control and five arithmetic margin identities. These do not substitute for the universal analytic proof.

Dependencies: A5-multipartite-optimizer-parity (special 60° lens, odd group classification), and A4 fixed hyperbolic circle/shell representation. The main new exact result is the sharp arbitrary threshold/separation physical equivalence, including opposite signs of κ and the open/closed distinction. The global A4 gap and general metric questions are separate.
