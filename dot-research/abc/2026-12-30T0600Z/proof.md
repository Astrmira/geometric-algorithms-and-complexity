# C5 — improved universal leading lower constant for three-point omissions

This is a direct new consequence of the saturated signed-cap facet-matching theorem, relative to the constant currently in main notes/77_grid_corner_triples.md. It is not an exact leading-constant solution.

## Statement

For n≥7 put
    M(n)=n(n−3)+floor(n(n−3)/6).
For any n-point set in R³, ordinary full Euclidean balls have at most M(n) exact three-point traces. The same holds for full axis-aligned ellipses on n planar points. Consequently the worst strong-net omission at threshold 3 satisfies
    n−H(n,3) ≥ n ∫_0^1 (1−t²)^{3M(n)/n} dt.
This inequality also applies to any restricted subfamily of ordinary balls (such as common fixed radius or unit balls) and to restricted axis-aligned ellipse families, by using the full-family net. In particular
    liminf_{n→∞} (n−H(n,3))/√n ≥ √(π/14) ≈ 0.4737.
The prior main bound √(π/24)≈0.3618 follows from the same method using fewer than 2n² signed cap triples; the new constant improves it by a factor √(12/7)≈1.3093. The main constructive upper omission coefficient 2 from the rectangular-corner construction is unchanged, so the exact first coefficient remains open.

## 1. Exact triple count applies to degenerate physical stocks as well

A full three-dimensional ball trace is a strict signed cap on the paraboloid lift (p,||p||²) in R⁴. Every lifted site is an exposed vertex of the lifted convex hull: its tangent supporting functional is maximized uniquely at that site by strict convexity of squared norm. For planar axis-aligned elliptic ranges, use the lift (x,y,x²,y²), and note that 2x_i x+2y_i y−x²−y² is uniquely maximized at site (x_i,y_i), proving exposedness too. The equation of an axis-aligned ellipse is an affine functional of those four coordinates. Thus both actual families are subfamilies of affine signed-cap traces on distinct convex-position lifted points.

General position or full affine dimension of the original lifted stock is not required for the conclusion. For every exact three-point range of a finite stock, choose a strict separator: if a closed ball or ellipse contains a boundary site, slightly enlarging while excluding every originally excluded site (there is a positive finite margin) makes all signs strict. In the open-range convention, shrink gently if needed for outside strictness, again preserving the finite selected set. All finitely many selected sign patterns so witnessed, and all strict exposing functionals of the lifted vertices, persist under a sufficiently small arbitrary perturbation of the lifted sites. Perturb them to full affine general position in R⁴; finite determinant-zero loci have empty interior. The perturbed stock stays convex-position and contains at least all original exact three traces as strict signed caps (it may contain more). The perturbation need not be physically realizable as the same type of ball/ellipse lift: the geometric signed-cap upper bound is for every convex-position affine GP R⁴ stock, which is precisely what makes this argument valid.

Apply abc-c5-saturated-cap-facet-matching-proof.md: if r is the number of nonedges in its four-dimensional convex hull and p the number of saturated nonedges (exactly three three-cap unlockers), true signed triples consist of the f_2 triangular faces and W nonfacial wedge triples, each with one missing pair. The sharp unlocker theorem gives W≤2r+p; Euler gives f_2=n(n−3)−2r. Distinct saturated pair cores use disjoint pairs of actual tetrahedron facets, so 2p≤f_3=n(n−3)/2−r; also p≤r. Hence p≤floor(n(n−3)/6), total true signed cap triples
    s_3=f_2+W≤n(n−3)+p≤M(n).
It follows that the original ordinary ball or ellipse family has at most M(n) exact three-point traces, even in degenerate input geometry.

## 2. Independent-set omission

For a physical stock form the three-uniform hypergraph of all exact three-point full-family traces. A complement of an independent set hits all heavy ranges (ranges with at least 3 points): indeed for the full Euclidean ball family, slightly perturb the original center so finite inside/outside signs are preserved and all distances distinct (enlarge a closed range first if necessary); then shrink the radius to leave precisely the three nearest originally contained sites. With an axis-aligned ellipse use a sufficiently small center perturbation and a common scaling of the two positive semiaxes to make the three smallest weighted distances the exact retained trace. Thus every heavy full-family range contains an exact three-point full-family trace. This proves that the largest independent set is an omission of a valid strong net. It suffices to use full-family traces even when the requested range family is restricted, since every heavy restricted range is a heavy full-family range.

Assign independent uniform [0,1] marks to the n labels. Retain a vertex iff in no incident hyperedge its mark is the largest. With probability one marks are all distinct. This retained set is independent: every hyperedge's largest-mark vertex is deleted.

Condition a vertex of hypergraph degree d_v to have mark t. For each incident three-edge, at least one of the other two marks must exceed t; its probability is 1−t². The corresponding events on other independent marks are all coordinatewise increasing, hence positively correlated (Harris/FKG product inequality, or induction on independent coordinates using nonnegative covariance of two monotone functions). Therefore the probability this vertex is retained is at least
    I(d_v)=∫_0^1(1−t²)^{d_v}dt.
The expectation of retained cardinality is at least Σ I(d_v). Since a feasible independent set attains at least this expectation, this gives a deterministic existence bound. I(d) is decreasing and convex for d≥0, as the integral of exp(d log(1−t²)); the properties follow pointwise, including harmless measure-zero endpoints. Jensen and mean degree ≤3M(n)/n prove
    α ≥ n I((Σ d_v)/n) ≥ n I(3M(n)/n).
This is exactly the Caro–Tuza random-priority method already used in notes/77_grid_corner_triples.md, now with the strengthened geometric three-cap count, not a new probabilistic-independence theorem.

## 3. Constant evaluation

For real a≥0,
    I(a)= (sqrt(π)/2) Γ(a+1)/Γ(a+3/2),
by the substitution u=t² and the beta integral. As a→∞, Γ(a+1)/Γ(a+3/2)∼a^−1/2 (or dominated rescaling t=x/√a gives the same Gaussian integral). Here
    3M(n)/n = (7/2)n+O(1),
hence
    n I(3M(n)/n) ∼ (sqrt(π)/2) n/√((7/2)n)
                    = sqrt(π/14) √n.
The new inequality is uniform over all physical stocks; taking the worst strong-net optimum preserves it. The leading constant is a lower bound on the omission, not a claim that it is sharp or equality. For any n the stated integral is positive and one can round up for an integer omission; no particular finite numerical cutoff is claimed.

The key new input is the exact geometric saturation/facet matching bound, independently checked on actual lifted 16-stocks and formalized in its referenced proof. The remaining main upper coefficient of 2 is compatible with this improvement. Unrestricted H(16,3) also remains in {11,12}; the asymptotic result is separate.

## 4. Exact finite numerical comparison (conservative integer exponent)

For a nonnegative integer m, integration by parts gives I(m)=Π_{j=1}^m(2j/(2j+1)), an exact rational. Since I is decreasing, replace 3M(n)/n by its ceiling m and compute ceil(n I(m)) by BigInt numerator/denominator products. This is a conservative integer lower omission bound. The attached elementary replay gives:

|n|M(n)|ceiling new exponent|old main ceil using 6n|new conservative ceil|
|--:|--:|--:|--:|--:|
|16|242|46|2|3|
|100|11316|340|4|5|
|1000|1163166|3490|12|15|
|4096|19559082|14326|24|31|

These comparisons concern only the general Caro–Tuza formula. At n=16 its new integer value 3 is still weaker than the separately established four-omission theorem and does not improve the unresolved 11/12 extremal interval. No exact finite extremum is inferred from the table.
