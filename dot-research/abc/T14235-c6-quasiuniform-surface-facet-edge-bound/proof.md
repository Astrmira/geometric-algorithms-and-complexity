# Quasiuniform diagonal and Clifford-torus facet-density obstruction

## Theorem

Let D⊂R² be a fixed rectangle of positive side lengths, and take a finite planar parameter stock P⊂D which is a δ-net of D in Euclidean distance and cδ-separated, for a fixed c>0 and δ→0. Consider the actual diagonal quadratic surface stock F(P), F(x,y)=(x,y,x²,y²). Alternatively take a δ-net and cδ-separated parameter stock on the flat angular torus (R/2πZ)², and its actual image on the Clifford torus T⊂S³ via
(θ,φ)↦((cosθ,sinθ),(cosφ,sinφ))/sqrt(2).
Writing N=|P|, the convex hull has
f_1 = O(N^{3/2}), f_3 = O(N^{3/2}), and alpha = Ω(N^{5/6}).
Here the constants depend on the fixed domain and separation constant, and alpha is independence of the entire facet hypergraph. For sufficiently small δ the hull is full-dimensional. Simpliciality is not needed for this independence lower bound; for nonsimplicial facets retaining all their vertices is even less likely in the random alteration argument.

This theorem is specifically for quasiuniform parameter stocks of the fixed diagonal or Clifford surfaces. It is not a bound for arbitrary nonuniform finite stocks, all points on arbitrary 2D surfaces, or the unrestricted C6 problem. It obstructs attaining the universal extremal exponent 2/3 via approximately area-uniform samples on these models.

More generally one only needs a δ-net and an upper occupancy bound B for all parameter-coordinate strips of width a fixed multiple of δ, including boundary strips when applicable. Then f_1,f_3=O(NB), alpha=Ω(N/B^{1/3}). In particular independent random samples from a fixed density bounded above and below on these parameter domains satisfy, with probability tending to one,
f_1,f_3=O(N^{3/2} sqrt(log N)), alpha=Ω(N^{5/6}/(log N)^{1/6}).
This is a probabilistic mathematical bound under stated sampling assumptions, not a claim of an empirical benchmark.

## 1. The elementary support-gradient estimate

Let f be any C² scalar support function on a two-dimensional parameter domain, and suppose its second derivative operator norm is uniformly bounded by H in local Euclidean parameter coordinates. Let P be a δ-net and let p∈P maximize f over P. Suppose p has distance at least 2δ from the domain boundary (or is in a periodic domain with local parameter balls). If its gradient is zero there is nothing to prove. Otherwise let e be its unit gradient direction. The target z=p+2δ e lies in the domain; the net supplies a label q with ||q−z||≤δ. Then
∇f(p)·(q−p) ≥ δ||∇f(p)||,
and ||q−p||≤3δ.
Taylor's theorem gives
f(q)−f(p) ≥ δ||∇f(p)|| − (9H/2)δ².
The left side cannot be positive by maximality of p. Therefore
||∇f(p)|| ≤ (9H/2)δ.
For rectangles the whole segment is contained in the domain. The periodic torus can be unwrapped in a local chart for small δ, so the same argument is valid there. The estimate is linear in mesh size, not merely its square root; it uses net coverage along the local gradient rather than separately bounding global objective error.

## 2. Diagonal quadratic surface

Every finite parameter point becomes an actual exposed vertex of F(P), because the affine feature functional corresponding to (x−x_i)²+(y−y_i)² is zero precisely at its own label and positive elsewhere. Its signed unit outward support normal n=(n_1,n_2,n_3,n_4) gives a maximized planar parameter polynomial
f_n(x,y)=n_1x+n_2y+n_3x²+n_4y².
The Hessian has operator norm at most 2, so at every support-maximizing interior label (distance≥2δ from the rectangle boundary)
||(n_1+2n_3x,n_2+2n_4y)||≤9δ.

The two endpoints p=(x,y), p'=(x',y') of any actual polytope edge share at least one unit outward supporting normal (every proper face of a polytope is exposed). If both are interior, subtract gradient rows to obtain
|n_3| |x−x'|≤9δ, and |n_4| |y−y'|≤9δ.
On the fixed bounded rectangle let |x|,|y|≤L. If a=max(|n_3|,|n_4|), the same interior gradient bound gives |n_1|,|n_2|≤9δ+2La. Unit length implies 1≤||n||_1≤18δ+(4L+2)a, so for δ≤1/36 at least one of n_3,n_4 has magnitude ≥1/(8L+4). Consequently every interior-to-interior edge has its parameter endpoints in a common vertical or horizontal strip of width at most C_L δ. For each fixed first label its possible interior edge neighbors therefore lie in the union of a vertical coordinate strip centered at its x coordinate and a horizontal strip centered at its y coordinate, each width O_L(δ). The normal itself may vary arbitrarily from edge to edge; the same strips work after choosing the coordinate whose quadratic coefficient is large.

The boundary labels lie in the four boundary strips of width 2δ. Under cδ-separation, any bounded-domain coordinate strip of width Cδ contains O_c,L,C(δ^{-1}) labels: disjoint disks of radii cδ/2 about these labels lie in an enlarged strip of area O(δ) inside an expanded fixed bounding box. The same applies to the boundary band. Thus each interior label has O(δ^{-1}) interior edge neighbors, and at most O(δ^{-1}) boundary labels can create at most O(N δ^{-1}) additional edges. Summing gives f_1=O(N δ^{-1}). A δ-net of a fixed positive-area rectangle implies N≥area(D)/(πδ²), and a cδ-separated stock implies N≤Cδ^{-2} by the usual disjoint-disk packing bound. Hence δ^{-1}=Theta(sqrt N) and f_1=O(N^{3/2}).

The same proof with an occupancy bound B for the stated strips gives f_1=O(NB) even without separation. In that version B must upper bound every strip of width C_L δ (and the actual fixed number of boundary strips), not merely an average strip occupancy.

## 3. Clifford torus

Write c(θ)=(cosθ,sinθ)/sqrt(2) and an actual torus point as (c(θ),c(φ)). Distinct points lie on the unit sphere and are individually exposed. A unit ambient support normal splits into A,B∈R² with ||A||²+||B||²=1, and its parameter support function is
f(θ,φ)=A·c(θ)+B·c(φ).
Its Hessian norm is bounded by one. The general gradient argument gives tangential derivative magnitudes O(δ). If ||A||≥1/sqrt(2), then |sin(θ−arg A)|≤Cδ at every maximizing label, giving θ within O(δ) of one of the two directions arg A and arg A+π modulo 2π; for two endpoints of an edge this alone restricts their first-angle difference to O(δ) near zero or π. Similarly if B is large. This already yields a fixed number of narrow angular bands and the required edge bound.

On the full angular torus, a sharper observation removes the possible antipodal alternative. The continuous support maximum is (||A||+||B||)/sqrt(2), attained at the phases (arg A,arg B), with arbitrary phase in a zero factor. The gradient vanishes at this maximum. A δ-net supplies a point within δ of it, of deficit ≤δ²/2 by the Hessian bound. Every support-maximizing sample label has at most this deficit. Each factor deficit is nonnegative:
||A||/sqrt(2) (1−cos(θ−arg A)), and similarly for B.
When ||A||≥1/sqrt(2), the first deficit alone implies 1−cos(θ−arg A)≤δ². Using the elementary inequality 1−cos t ≥2 dist(t,2πZ)^2/π², every first angle is within O(δ) of the same phase arg A. Thus two endpoints of an edge differ by O(δ) in their first angular coordinate (or second if B larger). This handles the modular geometry explicitly.

A bounded-width Cδ angular strip in the flat torus contains O(δ^{-1}) cδ-separated labels by the same area packing in the torus metric (wrap strips can be represented by at most two intervals in a standard angular chart). There is no boundary. With the covering and packing N=Theta(δ^{-2}), f_1=O(N^{3/2}). Again the more general occupancy version yields O(NB).

## 4. Facet count and independence

Both surfaces have affine span R⁴. For the diagonal model this follows from independence of polynomials 1,x,y,x²,y² on an open rectangle; for the Clifford torus from independence of 1,cosθ,sinθ,cosφ,sinφ over the full parameter torus. In either case choose five affinely independent surface points; a sufficiently fine δ-net supplies nearby distinct labels, whose affine determinant stays nonzero. Thus the actual hull is full-dimensional for sufficiently small δ.

For a full-dimensional 4-polytope Euler gives f_0−f_1+f_2−f_3=0. Every 3D facet has at least four 2-faces, and every 2-face belongs to exactly two facets, so f_2≥2f_3. Consequently f_3≤f_1−f_0≤f_1. For simplicial polytopes this is equality, but the inequality suffices in all cases. Hence at most O(NB) actual facets. Every facet has at least four vertices. Retain each label with probability p=min(1,c_0 B^{-1/3}), with c_0 sufficiently small relative to the proved constant in f_3≤C N B. The probability that any facet is wholly retained is p^{|facet|}≤p^4. Delete at most one retained vertex per wholly retained facet. Expected remaining size is at least
pN−C N B p⁴ ≥ pN/2
for an appropriate fixed c_0 (in the bounded-B case choose a smaller fixed p if needed). Thus alpha=Ω(N/B^{1/3}). For quasiuniform stocks B=O(δ^{-1})=O(sqrt N), this is Ω(N^{5/6}).

This reasoning is for the entire facet hypergraph, not just strict tetrahedra, since every nonsimplicial facet still has at least four labels.

## 5. IID bounded-density consequence

Let the points be independent samples from a density on a fixed rectangle or flat angular torus that is bounded below by a positive constant and above by a finite constant (with respect to parameter area). Put δ=K sqrt(log N/N), where K is a sufficiently large fixed constant. Partition the compact parameter domain into cells of side comparable to δ and diameter at most δ; for a rectangle choose equal subinterval partitions of each side so cell areas are bounded below by c_D δ² and above by C_D δ², and do the periodic counterpart for the torus. There are O(δ^{-2}) cells. Each cell has sampling probability at least c δ², so its chance of being empty is ≤exp(−c N δ²). A union bound makes the probability of any empty cell tend to zero. On the complementary event the sample is a δ-net.

For coordinate strip occupancy partition each parameter coordinate into bins of width comparable to δ. Any strip of width Cδ (including wrapped ones) is covered by at most a fixed number of adjacent bins. Every bin has sample count with mean ≤C' Nδ by the upper density bound. The standard binomial Chernoff inequality (or exponential-moment bound) implies that exceeding K' Nδ for sufficiently large fixed K' has probability ≤exp(−c' Nδ). Union bounding over O(δ^{-1}) bins gives all strip occupancies O(Nδ) with probability tending to one. Since Nδ grows much faster than log N, this bound is uniform over all strips. Boundary strips in the rectangle are included as coordinate bins. Thus B=O(Nδ)=O(sqrt(N log N)), and the deterministic occupancy theorem yields f_3=O(N^{3/2}sqrt(log N)) and alpha=Ω(N^{5/6}/(log N)^{1/6}) with probability tending to one. Points need not be separated for this version.

## 6. Exact rational physical controls

The checker builds three diagonal grid stocks on [0,1]² with m=4,5,6 rows and columns, one label in each cell jittered by at most 1/(20m) in each coordinate from its center. The square-root-of-two corner distance bound gives a 1/m net, and distinct cells give ≥0.9/m separation in at least one coordinate. All 5-point determinants and all exact facet predicates are evaluated. The checker also computes actual facet normals by cofactors and verifies the exact gradient bound ||ell||²≤81δ²||n||² at every facet incidence satisfying the interior margin 2δ in the m=5,6 banks. All 18 and 94 such gradient checks respectively pass; at m=4 there are no labels with this conservative interior margin.

Observed N, edges, facets are respectively (16,79,63), (25,153,128), (36,246,210). All banks simplicial, so f3=f1−N verified. This is an exact small physical control of the mechanism, not an extrapolation of asymptotic counts.

Two genuine rational Clifford torus product-grid stocks use n=4 and n=6 approximate equally spaced positions in each circle, then tiny bounded rational-angle jitters of each label. The n=4 base circle has exact quarter rotations. For n=6 the tangent half-angle parameters 577/1000 and 1732/1000 approximate 1/sqrt(3) and sqrt(3) with error<0.001 certified by integer squared inequalities; rotation angle errors at most 0.002, and individual rational jitters add at most 0.001 rad. The parameter mesh is therefore a 2π/n-net with ≥0.9(2π/n) separation for these n. Exact homogeneous unit-sphere identities and every affine five-point determinant/support predicate are verified. Observed (N,edges,facets) are (16,77,61) and (36,248,212), with f3=f1−N in both.

Run node check.js and compare control.json. All geometric side and gradient checks are exact BigInt rational arithmetic. The theorem does not assert sharpness of exponent 3/2 for facet count or 5/6 for independence, nor extend the sampling assumptions to arbitrary stock distributions.
