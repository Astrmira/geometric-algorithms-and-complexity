# C1: cones and surfaces of revolution, including infinity and singular tips

Fix finitely many surfaces of the following kinds, in arbitrary **fixed** Euclidean frames.

1. A cone p=r ω(t), 0<r<∞, with unit directions given by finitely many fixed analytic arcs extending to neighborhoods of their compact parameter intervals. No regularity of the direction map is needed. The vertex may be included.
2. A surface of revolution p=(R(u)cos t,R(u)sin t,Z(u)) whose meridian is a fixed semialgebraic set of dimension at most one in the half-plane R≥0. More generally finitely many meridian arcs meromorphic at their ends and analytic inside suffice. These can have poles, axis contacts, cusps and self-intersections. Axis subsets are allowed separately.

For N labelled sites in their union, with Cartesian rational numerators and denominators of at most N^C bits, the strong net numbers for **all** 3D balls obey

    Σ_{k=1}^N τ_k = O(N L²/J^(1/64)),  L=ceil(log₂(2N)), J=log₂(2L).

The constant here can depend on the fixed arcs and C, but **not** on radial extent, distance to the vertex or axis, or number of occupied dyadic annuli. There is a missing scale on each fixed polynomial band by harmonic averaging. This applies beyond fixed compact regular patches; no general free-space bound follows. An arbitrary analytic function on an open interval with an essential endpoint singularity is not covered by the meromorphic hypothesis.

## 1. The meridian and the lift

To see the semialgebraic assertion, partition the plane curve into finitely many isolated points and analytic algebraic graphs over intervals in one of its coordinates. This follows by factoring a defining family and cutting at vertical factors, discriminants, leading coefficients and pairwise resultants; the signs are constant between successive graphs, and dimension excludes open cells. Vertical fibers at cuts are intervals and points. At a finite graph endpoint translate the base variable to zero (at infinity first take a reciprocal), and orient it positively. A square-free polynomial for the graph has nonvanishing leading coefficient and discriminant on a sufficiently small **complex punctured disk**, after clearing denominators. Its roots there form a finite unramified cover by the implicit function theorem. Substitution x=u^q, for q a multiple of the permutation order around zero, gives single-valued holomorphic roots on the punctured disk. The usual polynomial root bound gives at most a finite-order pole since the coefficient ratios have that property. This supplies real meromorphic arcs for the selected real branches. Subdivide into endpoint charts 0<u≤δ and ordinary compact analytic charts, cutting also where R vanishes; identically axial arcs lie on a line. Single circles and lines use interval nets in angle or line order for ball traces, with at most two angular intervals per circle.

Write b=(1,p₁,p₂,p₃,||p||²) and take **all** linear tests F=v·b<0. Changing the Euclidean frame only changes the constant coefficients. On a cone divide F by r, obtaining

    G(r)+H(t)=a/r+d r + b'·ω(t).

For the surface of revolution at R>0 divide by R, obtaining

    G(u)+H(t)=(a+c Z+d(R²+Z²))/R + b₁ cos t+b₂ sin t.

In either case H belongs to a fixed finite-dimensional analytic family on a compact interval, G to a fixed finite-dimensional meromorphic span with no singularity except possibly at zero on an endpoint chart. For an infinite cone use u=1/r at its far end. All divisions preserve sign.

We first round parameters, **not** the ambient sample. On a meromorphic chart with pole order h≥1 equal to the largest order of any Cartesian coordinate at zero, use the projective lift B=u^(2h)b. B extends analytically; its last entry at zero is a positive sum of squares of leading coefficients (R and Z for meridians, unit direction for a cone). Thus ||B||∞ is bounded above and away from zero on the compact chart. With no pole use B=b, with first entry 1. These statements hold in the original ambient frame as well. The cone's analytic direction variable or the rotation angle remains on a compact interval.

For ambient bit budget D≥1, [principal §5](../c1-principal-curvature-missing-scale/README.md) gives every strict sample trace a separator ||v||∞≤1 with signed b-margin at least γ=1/(2^(6D)6!(3·2^(6D))⁶). Since ||b||∞≤3·2^(2D), the multiplier from b to B at an actual label is ≥c 2^(−2D) for a chart constant c>0. Thus all these separators have B-margin ≥cγ2^(−2D). The uniform Lipschitz bound of B lets us round **once** to mesh depth O(D+1) on each affinely normalized interval, preserving all traces. Use positive interior mesh values for u on endpoint arcs, never the pole or an excluded axis contact. We may use interior values everywhere, moving at most one mesh width. Labels on the actual axis are handled separately. After rounding, both u and 1/u separately have log spread O(D+1): for reciprocals use |1/u−1/u'|=|u−u'|/(uu'). The same is true for the angular axis. A chosen label lifts back to its original sample site. No precision bound on the test coefficients is required after this step.

## 2. A finite radial menu, independent of the query

On an ordinary compact chart the uniform one-variable Taylor estimate [principal §2](../c1-principal-curvature-missing-scale/README.md) applies to increments G(u)−G(o) and H(t)−H(z) in both orientations. Include the constant function in the span. Subdivide into finitely many short intervals so that estimated sup norms are comparable to the maximum of the finitely many positive-order Taylor terms in absolute value. On monotone intervals the sup is exactly the endpoint increment in absolute value. We next show how to keep this conclusion on a meromorphic end, allowing also the **preassigned second coordinate** 1/u in place of u.

Take a common nonnegative pole bound p and write

    T(u)=u^(p+1) G'(u).

This belongs to a fixed analytic linear span through zero. Its Taylor coefficient at index p is **identically zero** because the Laurent derivative has no residue. Choose a fixed d so the coefficients a₀,…,a_d determine T injectively on its span: nested kernels of the finite Taylor maps eventually have zero intersection and hence stabilize at zero by finite dimensionality. If T≡0 the test is angular only. Otherwise on 0<u≤δ≤1, for sufficiently small fixed δ,

    |T(u)−Σ_{j=0}^d a_j u^j| ≤ C u max_j |a_j|u^j.

Indeed Taylor remainder is ≤C u^(d+1) max |a_j| by finite-dimensional norm equivalence. Take Cδ≤1/8. At radii where the largest term exceeds each other by a factor ≥8(d+1), the sign is fixed by this term and |G'(u)|≍|a_j|u^(j−p−1). The complementary set is contained in a bounded number of dyadic annuli: comparable pairs have ratios with distinct integer powers, and each pair covers bounded log length. One can cut at all pair-ratio endpoints and use the actual complementary intervals, splitting them at dyadic boundaries if desired.

On a dominance interval let e=j−p≠0. Use X=u if e>0, X=1/u otherwise. Then |dG/dX|≍|a_j| X^(|e|−1), with fixed sign. On every oriented subinterval starting at X=o>0 of length h,

    |ΔG| ≍ |a_j| h (o+h)^(|e|−1).

For increasing X integrate on the last half; for decreasing X use h≤o and integrate on the first half. Thus this is comparable to a maximum of positive powers of h with coefficients fixed at the start, even on a very long radial span.

On a complementary piece u=ρx with 1/2≤x≤1 and 0<ρ≤δ, use the original coordinate X=u. If G=Σ v_i g_i, then each ρ^p g_i(ρx) is jointly analytic in (ρ,x) up to ρ=0 on the indicated compact set, by the Laurent series. Apply principal §2 in x with ρ as an additional germ variable, including constants as before, to ρ^p G(ρx) and its increments. The resulting order and constants are uniform even for a zero fiber at ρ=0. Split into a fixed number of short scaled intervals. The factor ρ^p and conversion from Δx to Δu change only the coefficients of the powers, not the comparison constants. There are boundedly many such intervals **per query**. Their endpoints can be arbitrary parameters; the discrete dyadic scale index does not appear in the trace class.

## 3. From increment control to the integrated bound

Split further at monotonicity changes of the two terms. The number of pieces per query is uniformly bounded by restricted-analytic cell decomposition, since ratios of restricted analytic functions on their nonzero denominator domains are definable; see [principal §4](../c1-principal-curvature-missing-scale/README.md). Constant terms produce rectangles. On each resulting product of intervals reflect coordinates so G decreases and H increases. Clip to the sampled coordinate hulls as necessary, retaining endpoints as intervals separately. After removing rectangles (full vertical slices and the bottom rectangle) the remaining part has a single increasing graph H(f(X))=−G(X) and one constant horizontal side, as in [128](../../../notes/128_separated_polynomial_scales.md). For clarity, the partial slices form an interval in X by monotonicity. The graph extends to its endpoints by continuity; a sampled hull can be used inside open parameter intervals. Reflection or inversion for the other arm of the transfer uses the same estimates on reversed subarcs.

For a subarc from (o,z) to (o+h,z+w), the absolute increments coincide. The two maximum-of-powers estimates therefore imply w≍const·h^(i/j) on boundedly many intervals for each fixed start, with positive i,j in one finite menu. The constants inside each power may be query- and start-dependent; the comparison factors are uniform. The graph at half width retains a fixed fraction of the height, since the horizontal maximum decreases by at most 2^d' for a fixed order bound d', whereas shrinking the vertical increment by θ≤1 decreases its maximum at least proportionally. This gives the central included rectangle. Horizontal suffix thresholds and upper graphs change order boundedly often under all interval clips, including shared branches, by uniform definability. The same holds for polynomial trace counts by the parameter induction of principal §4. In particular singular endpoints have not introduced infinitely many angular components.

Now apply the [127](../../../notes/127_axis_ellipse_scales.md)–128 transfer as detailed in principal §4 to each of the two **fixed sample lists** (u,t) and (1/u,t), with the finite orientations and finite chart types. There is no list per annulus. Smaller lists can be padded outside all their pieces in an unused coordinate interval, or packed by the translation argument of [umbilic §3](../c1-umbilic-and-regular-quadrics/README.md). Each original heavy trace contains a piece with a fixed fraction of its labels; nets for the pieces return original labels by §1. This proves the assertion.

## 4. Uniform compact moduli

The proof also works uniformly for meromorphic families with the following precise hypotheses. The number and normalized domains of charts are fixed. Chart parameters vary in compact boxes; all angular basis functions and the pole-cleared radial basis functions u^p g_i are jointly real analytic on neighborhoods of those boxes and their compact variable intervals. The analytic projective lift B is jointly analytic, positive-proportional to b on the used interior, and ||B||∞ is uniformly bounded away from zero on the closures. Require the separated formula above with coefficients allowed to depend arbitrarily on the chart parameters. These hypotheses permit sample-dependent charts from the family, one parameter choice per chart, not one per label.

In §2 replace the finite-span injection argument by the uniform axial estimate (2) of principal §2 on T, using the chart parameters as extra germ variables. The Gronwall remainder there at start zero gives exactly the displayed error C u max_j |a_j|u^j, with the zero-jet case implying the zero fiber. Joint analyticity on complementary scaled pieces follows by writing ρ^p g_i(ρx)=x^(−p) [(ρx)^p g_i(ρx)]. Uniform definability follows with the extra parameters. This proves uniformity, for example for circular cones of arbitrary direction and aperture in a compact regular family, or the polynomial graphs Z=Σ_{j=0}^d c_j R^j, d≥1 fixed, |c_j|≤M, |c_d|≥1/M, including their infinite ends. At infinity choose u=1/R and B=u^(2d)b; at the origin choose u=R and B=b. One may also uniformly allow arbitrary unit-direction polynomially parametrized links after normalization of a vector polynomial with norm bounded below and coefficients bounded above on a fixed interval. These hypotheses alone do not imply uniformity at a vanishing leading pole coefficient or an essential singularity.
