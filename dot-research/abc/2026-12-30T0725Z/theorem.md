# Sharp singleton shape-order implication and unbounded fragmentation phase at |λ|=3

This strengthens the earlier fixed-law disconnected-trace and opposed-axis fragmentation notes. The critical outer/inner distinction is exact already for singleton trace *shape support*, irrespective of hitting-net size.

## Universal singleton implication is exactly Minkowski summand order

Let K,L be compact convex bodies with nonempty interior, used with arbitrary translations. Say L→K if for every finite stock and designated point, existence of an L translate containing that point strictly and excluding every other point strictly implies existence of a K translate with the same strict singleton trace. Then
    L→K iff L=K+M for some compact convex M.                               (1)

Sufficiency: an interior point of any translate of K+M belongs to a translate of K within that sum and is interior to that smaller translate. To see this, shift K so 0 is interior and M so 0 belongs to M (adjust the overall translation). Any w in the interior of K+M can be written w=θ(x+y) for x∈K,y∈M and 0≤θ<1, by extending its ray slightly inside K+M (w=0 is immediate). Then θx∈int K, θy∈M. Thus the smaller K translate is a subset of the successful L translate and contains the singleton strictly.

Necessity: consider the erosion D=L⊖K={t:K+t⊆L}. It is compact convex if nonempty. The union of all contained K translates is K+D, compact. If it differs from L, some interior point p of L lies outside it (closure of int L is L). This is also true if D is empty. Every K translate containing p, including on its boundary, must contain an interior point outside L: otherwise convexity and closure of the interior would make it contained in L. For each center t in the compact set p−K choose such an outside point x_t lying strictly inside K+t. The corresponding open neighborhoods of centers where x_t remains strictly inside form an open cover. A finite subcover gives a finite set of outsiders outside closed L. The original L strictly realizes {p}, but every K containing p contains some outsider strictly as well. This contradicts L→K. Hence K+D=L and (1) holds.

For centered axis-parallel ellipses with semiaxes (a,b), the support function h(θ)=sqrt(a²cos²θ+b²sin²θ) has curvature radius
    h+h'' = a²b²/h³.
A C² difference of support functions is itself a support function exactly when h_diff+h_diff''≥0. For sufficiency directly parameterize r(θ)=h_diff n(θ)+h_diff' t(θ); its derivative is (h_diff+h_diff'')t. Its projection along n(θ0) decreases from θ0 to θ0+π and increases back to θ0+2π, so sup projection is h_diff(θ0). Thus h_diff is the support of the convex hull of r. Necessity follows, for a convex support function twice differentiable, from the supporting-point inequalities (or h(θ+τ)+h(θ−τ)≥2h(θ)cosτ followed by τ→0). Consequently K is a Minkowski summand of L iff the latter curvature radius is pointwise ≥ the former. Since
    radius(θ)^(-2/3)=(a/b²)^(2/3)cos²θ+(b/a²)^(2/3)sin²θ,
this is equivalent to the *two directed inequalities*
    a_L/b_L² ≤ a_K/b_K²,   b_L/a_L² ≤ b_K/a_K².                         (2)
Thus these two scalar shape quantities exactly describe universal strict singleton-trace implication, with a finite-stock obstruction whenever either comparison fails. This interpretation is different from, although numerically aligned with, the previous undirected pseudodisk pair comparability criterion.

## Outer affine slopes: singleton feasibility is one monotone interval

For a=e^{c+(λ+1)s}, b=e^{c+(λ−1)s}, the two quantities in (2) are e^{−c+(3−λ)s}, e^{−c−(λ+3)s}. If λ≥3 they both do not increase with s. Therefore every smaller-s ellipse is a Minkowski summand of every larger-s ellipse, and singleton feasibility on any stock is downward closed in s. Since strict feasibility is open in s by continuity at a fixed successful center, the full-law feasible set is one open initial interval (possibly the whole line); λ≤−3 gives an open final interval by symmetry. Nonempty finite-stock singleton traces are always available for sufficiently small bodies, so there is no empty initial/final extreme difficulty. This remains an interval after restriction to any parameter interval.

## A general alternating shape-chain construction

Conversely consider an ordered list of k bad shapes and k+1 good shapes alternating, where along successive entries both
    a increases by a factor ≥L, and a/b² increases by a factor ≥L
for fixed L>16 (increase L if desired). These are conditions on the actual available shapes, not on nominal shape labels. Then on 4k+1 sites the singleton p0=0 has at least k+1 separated feasible parameter choices, separated by the k infeasible bad shapes, in any continuous parameter ordering realizing that sequence. A coordinate exchange is allowed.

At each bad shape (a_i,b_i), put four outsiders at (±a_i/4, ±b_i/4). They alone block any ellipse of that shape containing the singleton: in normalized unit-circle coordinates a center C has norm r≤1, and the closest of these four points has squared distance ≤r²+1/8−r/2≤5/8. Thus every possible center covering p0 also contains an outsider strictly, with robust gap.

At a good shape (a,b), each earlier bad pack has normalized positive coordinate magnitudes X=a_i/(4a), Y=b_i/(4b). The ratio
    Y²/X = (a/b²)/(4 a_i/b_i²) > 4.
Each later bad pack has X=a_i/(4a)>4. Choose a common normalized center C=(1−δ,0), with 0<δ<1/16 and additionally δ<min(Y²/16) over earlier packs, if any. For an earlier bad outsider its squared distance is ≥(1−δ−X)²+Y²≥1−2δ−2X+Y²>1+3Y²/8. (The sign with larger horizontal distance is no worse; X≤1/(4L).) For a later pack, X>4 and the center norm is less than one, so each outsider is also strictly outside. The target itself lies strictly inside because δ∈(0,1). This is an actual common successful center, not a different one per pack. Every normalized power gap is positive.

The finite stock can be rationally perturbed to strict general position, preserving the uniform bad covering and all strict good inequalities, even if its original construction had collinearities. All points are distinct when the a coordinates increase by the stated large ratio.

## All inner affine slopes

If −1<λ<3, then both log a=(λ+1)s+c and log(a/b²)=(3−λ)s−c have strictly positive slope. For any k choose k bad and k+1 good parameters alternating along an equally spaced positive-s progression, with spacing D large enough that both increases exceed log L. The alternating-chain construction applies. If −3<λ≤−1, exchange axes and reverse s; the resulting slope is −λ∈[1,3), covered above. This includes the special fixed-axis λ=±1 exactly, and the previously harder inner co-growing regime 1<|λ|<3. Thus for every |λ|<3 the unrestricted affine law permits arbitrarily many connected components of the same singleton trace support: on 4k+1 sites there are at least k+1. For |λ|≥3 all singleton supports are monotone intervals by (1)–(2). This is the full |λ|=3 phase transition for singleton trace-support fragmentation.

For integer slopes λ=0,1,2, use q=e^s on a geometric grid of base 32, so a=q^{λ+1},b=q^{λ−1} are rational. The portable exact Fraction replay for each k verifies all four-point bad covering stocks and computes one common rational good center with the strict actual exclusions. It reports at least k+1 components and positive clearance. The coordinates and witnessed centers in these examples have O(k) bits; interpreting this as exponential span of aspect ratios is essential. For other rational slopes replace 32 by its suitable fixed integer power. For fixed real slopes finite rational perturbation works by strict margins. The general summand theorem and fragmentation conclusion do not rely on numerical sweeps. They concern singleton and metric parameter support, not the unresolved primal strong-net order of the inner affine law.

