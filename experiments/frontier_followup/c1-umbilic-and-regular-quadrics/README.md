# C1: through isolated umbilics, including the whole triaxial ellipsoid

Let K be a fixed compact part of a regular real-analytic surface in R³. Assume that except at finitely many points K admits local analytic orthogonal conjugate coordinates (in particular, unequal principal curvatures suffice). At each exceptional point use Euclidean tangent coordinates with height z=f(x,y), f(0)=0, ∇f(0)=0, Hess f(0)=κ I. Write r²=x²+y². Suppose

    h=f−(κ/2)(r²+f²) = H_m(x,y)+O(r^(m+1)),   m≥3,

with first nonzero homogeneous part H_m satisfying

* H_m restricted to the unit circle has only simple zeros, or none;
* the traceless part of Hess H_m is nowhere zero on that circle.

Then every N-label sample on K with ambient rational coordinates of at most N^C bits has, for **all** 3D balls,

    Σ_{k=1}^N τ_k = O(N L²/J^(1/64)),    L=ceil(log₂(2N)), J=log₂(2L).

Here τ_k is the least number of sample labels hitting all balls containing ≥k labels. Constants depend on the fixed surface, compact patch and C. As in [the principal chart theorem](../c1-principal-curvature-missing-scale/README.md) either sign of any lifted linear test is allowed, including strict separators for finite closed-ball traces. This gives a missing scale on every fixed polynomial band, not a bound excluding a single hard scale. It includes **every fixed whole triaxial ellipsoid** (§4) and in fact **every fixed compact subset of any regular quadric** (§5). It does not settle free C1, arbitrary isolated umbilics, or a family degenerating with N.

The obstruction in simply citing the principal chart theorem is that no finite cover by regular principal charts need exist at the singularity. Nor can we charge the hits of a ball equally across all occupied scales. We pay only boundedly many exceptional annuli per query; the other annuli are treated **together**, with no loss in threshold.

## 1. The global angular part

It suffices to treat one small disk around an exceptional point. The rest outside smaller open disks is compact and covered by a fixed finite principal atlas. Split labels among patches; at r=0 all coinciding labels form one easy group. In tangent coordinates the lifted span is unchanged by the rigid motion. With ω=(cos θ,sin θ), write each query as F<0 with

    F = a + r b·ω + c (r²+f²) + d h,         b∈R².

Indeed the original height f is recovered by adding (κ/2)(r²+f²) to h. For positive r the four blocks have respective sizes

    |a|,      r ||b||,      r² |c|,       r^m |d|.

Discard zero blocks, treating the empty test separately. After division by these sizes the unsigned templates (absorbing signs in coefficients) are 1, a unit-direction cosine, 1+O(r²), H_m(ω)+O(r), with errors also controlled in the first angular derivative, by analyticity.

Choose ε>0 small. One block dominates at a radius if every other size is ≤ε times its size. The radii without dominance lie in a union of at most six intervals where two nonzero sizes have ratio in [ε,1/ε]. Each interval has bounded dyadic length, since the degrees 0,1,2,m are distinct. Hence the whole nondominant set lies in at most a fixed number D of the **preassigned** annuli δ 2^(−j−1)<r≤δ 2^(−j), j≥0. Their indices can depend on the query.

At dominant radii F divided by the largest size is uniformly C¹-close in θ to one member of the fixed compact family ±1, all unit-direction cosines and ±H_m(ω), taking ε and then the disk radius δ sufficiently small. For each template T, |T|+|T'| has a common strictly positive lower bound λ, by the first hypothesis. Partition the circle into a fixed number of sectors so short that the oscillations of T and T' on each are <λ/8. With C¹ error <λ/8, if the perturbed function has a zero in the sector, then |T'| there at the zero is ≥7λ/8 and the perturbed function is strictly monotone throughout that sector. Thus the negative set in each sector at each dominant radius is empty, full, an initial interval or a terminal interval. Use a fixed convention assigning sector endpoints, and assign full slices to the initial family.

**Join all dominant radii.** For each fixed sector and orientation take the trace using just the appropriate slices at all dominant radii (including any dominant radii in exceptional annuli). This is a subtrace of the query. At each r in the disk the slices of two such traces are nested. The set of radii where one strictly contains the other has uniformly boundedly many interval or point components: the tests, dominance inequalities, slice type and inclusion are definable with the query parameters in the o-minimal structure of restricted analytic functions, using the fixed bounded θ and r domains. Apply uniform finiteness as in [principal §4](../c1-principal-curvature-missing-scale/README.md). Equivalently one may express strict containment by universal inclusion on that sector and one strict witness. Hence ordering the labels by radius gives bounded exclusive alternation, including arbitrary radius ties. By [120 §4](../../../notes/120_all_balls_on_digit_samples.md), heavy subtraces of this type cost O(NJ/k) labels for threshold k. This is one global charge, not a sum of charges requiring an annulus with a large fraction of the dominant hits.

## 2. Uniform blown-up charts on exceptional annuli

Write f₀ for the analytic solution near zero of f₀=(κ/2)(r²+f₀²) vanishing at zero, a plane if κ=0 and otherwise a sphere patch. Since

    h=(f−f₀)(1−(κ/2)(f+f₀)),

the leading term of f−f₀ is H_m. In the graph basis the upward shape operator is

    S_f=(I+∇f ∇fᵀ)^(-1) Hess f / √(1+||∇f||²).

Here S_f₀=κI. The differences of the metric and normalization factors from those for f₀ are O(r^m), since both slopes are O(r) and their difference is O(r^(m−1)). Thus S_f−κI=Hess H_m + O(r^(m−1)). In particular on the fixed planar annulus 1/2≤||w||≤1,

    A(ρ,w) = ρ^(2−m) (S_f(ρ w)−κI)

extends jointly analytically through ρ=0 with value Hess H_m(w). This follows by substituting into the convergent power series, not just a pointwise bound. The second hypothesis gives simple eigenvalues everywhere there. After shrinking δ, simple eigenvalues persist on a neighborhood of [0,δ] times the annulus. The eigenlines for ρ>0 are exactly the principal directions in the scaled planar parameters, since scaling both coordinates by ρ acts by a scalar on their differentials.

Locally in (ρ,w), analytic eigenprojectors give nonzero independent analytic vector fields in w depending on ρ. Straighten each by its analytic flow in w with ρ a fixed parameter, and take a first integral of each. Their coordinate pair has invertible w-Jacobian. The analytic inverse function theorem with parameter gives w=W(ρ,s,t). Take finitely many compact product boxes with interiors covering the compact family in these local coordinates, enlarged slightly within their domains of validity. For each fixed ρ, their relevant slices cover the annulus. The maps

    P(ρ,s,t) = (ρ W, f(ρ W)) = ρ Q(ρ,s,t)

are jointly analytic, and Q extends to (W(0,s,t),0) at zero and stays regular. We work on whole coordinate boxes; they may extend beyond the precise annulus. At ρ>0 the two coordinate vectors are orthogonal and conjugate. Write Q_st=α Q_s+β Q_t. Solving by the nonsingular Gram matrix of Q gives analytic bounded α,β and first derivatives uniformly up to zero. Tangentiality persists by continuity. Thus P has the identical mixed equation, despite its vanishing scale. So does every lifted linear test of P, by orthogonality.

Here are the remaining uniformity details for [principal §§2–5](../c1-principal-curvature-missing-scale/README.md).

* Use germs in **three** variables (ρ,s,t) for the lifted coordinate vector of P. The ascending derivative modules along s or t stabilize locally as before, and compactness gives common order and constants even at the degenerate fiber ρ=0. The integrations and interpolation then apply uniformly. The bounded complexity and crossing estimates use ρ as an additional parameter of the same fixed restricted analytic families.
* Use the original ambient rational labels for the margin LP before changing to any tangent frame. The unrotated lifted coordinates are obtained by a fixed linear transformation, and the parametrizations back in ambient coordinates are uniformly Lipschitz. As in principal §5 a dyadic mesh of depth O(N^C+1) in each normalized chart rectangle preserves every original trace on the assigned labels. This rounding is only for the proof of the exceptional group nets; the angular nets of §1 use the original labels. No common perturbation between the two proofs is needed.

## 3. Charging without multiplying by the number of annuli

With ρ=δ 2^(−j), assign each annulus's labels to the fixed number of its available chart boxes, once for all queries. Ignore empty groups. Affinely normalize each of the finitely many chart types to the unit square before dyadic rounding. Enumerate the occupied groups g=1,…,G≤N, and translate the labels and their included pieces by (3g,3g) in their parameter planes. Now apply **one** instance of the [127](../../../notes/127_axis_ellipse_scales.md)–[128](../../../notes/128_separated_polynomial_scales.md) transfer used in principal §4, to all translated piece tests together.

Indeed the combined list has ≤N labels and log spread O(N^C+log N) in each axis, by the dyadic mesh within boxes and gaps ≥2 between boxes. It may be padded to N with dummy labels outside all boxes, e.g. at (0,0). Each translated piece sees only labels of its own group. Translation preserves the central rectangle, pivot increment estimates and uniform finite power menu. Individual pieces are drawn from a fixed definable family with translation and ρ as additional parameters, so bounded order changes, including under axis interchange, and polynomial trace counts still hold. The horizontal suffix property for groups wholly left of a piece's right endpoint includes its left clipping as part of the suffix. No common analytic chart on the gaps between boxes is needed: only the actual graph on a piece's own horizontal span is used. Thus the integrated cost for all such pieces is O(N L²/J^(1/64)), not multiplied by G, and dummy labels can be discarded.

A query's hits are covered by a bounded number of global angular traces and by full-query hits on at most D exceptional annuli, each using boundedly many chart boxes and pieces. All retained subtraces are actual hits. Constant threshold rescaling thus suffices for all the nets above. Summing their integrated costs proves the theorem.

## 4. The four triaxial umbilics

For a triaxial ellipsoid in principal coordinates let pᵀ M p=1 where M is diagonal with positive distinct eigenvalues λ₁<λ₂<λ₃. An umbilic has the restriction of M to its tangent plane scalar, necessarily λ₂ by interlacing. The tangent plane then contains the middle eigenvector: its projection onto the other two coordinates is totally isotropic for a binary form of signature (1,1), hence at most one-dimensional. Its second direction is one of the two isotropic lines in that coordinate plane. Both components of such a direction are nonzero. Each resulting normal line gives exactly two points of the ellipsoid, with Mp parallel to that line. There are no other umbilics.

At such a point use the outward unit normal n and tangent vector X, and write p+X+z n. The equation becomes

    2||Mp|| z + λ₂ ||X||² + 2z ℓ(X) + z² nᵀ M n = 0,
    ℓ(X)=nᵀ M X.

The linear form ℓ is nonzero, since n is not an eigenvector. The quadratic height is −λ₂||X||²/(2||Mp||); its cubic term is λ₂ ||X||² ℓ(X)/(2||Mp||²). Subtracting the osculating-sphere functional does not change that cubic term. Up to rotation and a nonzero factor H₃=x(x²+y²). On the circle this is a cosine; the traceless Hessian is [[2x,2y],[2y,−2x]], with eigenvalues ±2 on the circle. Both hypotheses hold. Ambient axis rotations and translations of the fixed ellipsoid cause no difficulty since the bit condition is on the given Cartesian labels.

## 5. In fact every regular quadric, on fixed compact sets

Take any nontrivial quadratic equation Xᵀ M X+2dᵀ X+e=0, M real symmetric. Work on a compact subset of its regular locus. At any umbilic p the tangent restriction of M is scalar λ, the middle eigenvalue. Write g=||Mp+d||>0, n=(Mp+d)/g and μ=nᵀ M n. The same local equation reads

    2g z + λ ||X||² + 2z ℓ(X) + μ z² = 0

for tangent displacement X. If λ=0 the local surface is a plane. For λ≠0 and ℓ≠0 the cubic argument in §4 applies with λ₂→λ and ||Mp||→g. If ℓ=0 then κ=−λ/g and

    h = −(μ−λ) f²/(2g).

For μ=λ it is a sphere. Otherwise H₄=−(μ−λ)λ² r⁴/(8g³), nowhere zero on the unit circle, and the traceless Hessian of r⁴ has eigenvalues ±4 there. This covers in particular the poles of nonspherical spheroids.

Every point meeting the two jet conditions is isolated among umbilics by §2, since the blown-up shape matrix has simple spectrum. The remaining umbilics have a planar or spherical neighborhood, hence cannot be limits of isolated ones. The umbilic locus is closed relative to the regular surface, so compactness gives just finitely many isolated exceptions. Consequently the theorem applies to every such fixed compact regular quadric patch.
