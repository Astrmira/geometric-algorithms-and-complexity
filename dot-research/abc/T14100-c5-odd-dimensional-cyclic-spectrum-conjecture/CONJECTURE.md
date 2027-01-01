# Conjecture: asymptotic cyclic dominance of every fixed shallow ordinary-ball level in odd dimension

**Unproved ambitious conjecture (not an intermediate lemma or an announcement of closure).**

Fix odd ambient dimension d=2b-1, b>=1, and integer k>=b independently of n. For an arbitrary n-point stock P in R^d of distinct sites, let b_k(P) be the number of different exact k-point ordinary strict ball traces. Conjecture that

 lim_{n->infinity} [max_{|P|=n} b_k(P)] / C(n,b) = C(k-1,b-1).

Equivalently the literal moment curve supplies the asymptotically maximal leading coefficient at *every* fixed shallow level, simultaneously as a statement of the extremal profile. This is a higher-order analogue of neighborliness/upper-bound extremality, not a claim of finite pointwise dominance. For d=3 it says lim max b_k/C(n,2)=k-1; for k=b equality is already trivial neighborly existence, but k>b is the new claim. Even d and k growing with n are intentionally not included.

## Exact baseline and why the conjecture is natural

On the actual moment curve p(t)=(t,t^2,...,t^{2b-1}), a ball power restricted to curve equals H(t)-L(t), H(t)=sum_{j=1}^{2b-1}t^{2j}, L polynomial of degree<=2b-1. H^(2b)>0 on R, so the power has at most 2b real roots by repeated Rolle, and tends to +infinity in both directions. Hence every strict ball trace has at most b runs in increasing t-order. Conversely any prescribed nonempty trace of j<=b runs can choose 2j distinct root parameters in the gaps bracketing its runs (including real gaps outside the finite stock at the ends). Interpolate H at these 2j roots with L of degree 2j-1; the divided-difference remainder has sign product of the 2j factors because H^(2j)>0 throughout R. Negative exactly within the selected runs. This is a true ordinary sphere power since L degree<=d is affine on curve, and any strict negative label forces positive radius squared. Thus the exact finite cyclic spectrum is

 b_k^cyc(n)=sum_{j=1}^b C(k-1,j-1) C(n-k+1,j)  (k>=1),

where impossible binomial terms are zero. Its leading term for fixed k>=b is C(k-1,b-1) C(n,b), as conjectured. The cyclic stock is truly an ordinary 3D/odd-dimensional ball construction, not projective both-side cap count. The 2021 Morse theory paper uses a projectively combined order-k / order-(n-k) convention for its main tables; it should not be equated directly with ordinary b_k above.

The primary SoCG 2021 paper *Counting Cells of Order-k Voronoi Tessellations in R^3 with Morse Theory* (https://doi.org/10.4230/LIPIcs.SoCG.2021.16) explicitly emphasizes lack of good sharp individual-order bounds in higher dimensions. Standard cumulative shallow complexity is well understood; extracting sharp fixed individual levels is a much stronger target. This note makes no exhaustive priority claim for the exact conjecture prior to literature review.

## Why this is deep rather than a restatement of a known gap

1. The classical cyclic polytope neighborliness theorem controls a single base order (the small contact threshold b). The conjecture would lift that extremal phenomenon to the entire shallow nonlinear order-Voronoi hierarchy at fixed depth. The object being maximized is a count of strict ball traces, not cells of one ordinary triangulation.
2. In R3 the exact signed sampled-Delaunay transform proved in this campaign says, for generic stock, normalized whole shallow generating function equals the Bernoulli-thinned ordinary Delaunay edge density times an explicit rational factor, up to O(n). Therefore the conjecture amounts to individual coefficient domination by the complete-edge stock, not mere Laplace-transform domination; the latter does not imply coefficientwise domination. Deep positive-dependence restrictions on pair repair polynomials would be needed.
3. The conjecture is FALSE if strengthened to all finite n. For d3, the exact rational five-label protected bipyramid stock u=(0,0,-3), v=(0,0,3), R={(1,0,0),(0,1,0),(-1,-1,0)} has one missing ordinary pair with three single repairs; b3=10, while cyclic n=5 gives 9. Hence any proof must show disappearance of finite-order overshoots in the leading coefficient, not simply apply an upper-bound theorem to Delaunay faces.
4. Odd-dimensional anchor-split parity theorem independently proved in this campaign says adding o(n) arbitrary outlying/decorative labels can only branch o(n^b) shallow traces at fixed saturated levels (otherwise existing mass moves monotonically upward in cardinality). In d3 there is also the stronger forced-pair inequality: o(n) generic insertions cannot increase b3's leading coefficient, and destroying many old pair traces decreases b3 at least comparably. Thus trivial fixed-anchor gadgets cannot by themselves amplify the finite five-label counterexample to positive asymptotic b3 excess. This supports the need for a genuinely distributed geometry, but is not a proof of the conjecture for arbitrary stock sequences.
5. Sharp known-in-this-campaign R3 third-level upper b3<= (7/6)n^2+O(n) remains above the conjectured n^2+O(n). Fourth-level cumulative compensation and exact repair count identities provide independent constraints, not closure.

## Concrete potential falsification mechanism (as important as proof)

A plausible way to disprove d3,k3 would be a family of actual inscribed four-polytopes with quadratic many exposed 5-vertex triangular-bipyramid facets, whose ordinary projected Delaunay cells can be perturbed simultaneously to the two-tetra side while preserving all exterior circumsphere powers, combined with near-complete edge incidence elsewhere. Protected maximum-repair theorem shows each such true 5-cell could generate a missing pair with three repairs. If enough distributed such pairs exist and are not offset by missing pairs with 0/1 repairs, b3 may exceed n^2 by a positive fraction. This is not automatic: facet coplanarity constraints, realizable height perturbation signs, and loss of ordinary edges all matter. A naive two-polygon free sum produces quadratically many tetrahedra but not 5-vertex cells; adding an extra contact to an edge would make it a nonvertex or consume dimension. No such required quadratic physical construction is currently established by our C6 line. A different falsification mechanism could be a family with many overlapping lower-arity repair synergies that survive through genuinely distributed Delaunay stars. Fixed-mother-stock local optimization or abstract hypergraphs do not settle this.

Conversely proving distributed high-repair excess compensation o(n^2) in 3D,
 q_3 - q_1 - 2 q_0 <= o(n^2)
 where q_j counts missing pairs with exactly j ordinary singleton repairs, would settle the k3 leading coefficient via b3=2e-2n-h+4+sum r. Exact protected-cell packing, link constraints, convexity and triangulation topology might be ingredients but current proofs do not reach it. Higher fixed k need higher repair nerves and sampled-deficit transforms.

The conjecture is deliberately broad and refutable. Its depth lies in a shared extremal principle across all odd dimensions/fixed levels and the ordinary Voronoi hierarchy, not in the number of supporting experiments. It should be recorded separately from established theorems; no claim it has been proved, no implied closure of H(16,3) or its missing-number constants.
