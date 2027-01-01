# Robust signomial nets with a boundary-dimension exponent

This is a sharper continuation of 230's fixed-normal exact box cover and robust polynomial/signomial theorem. Instead of coding the entire normalized term-ratio domain at resolution gamma, refine only codes that contain both positive and nonpositive signomial points. The logarithmic preimages of ratio boxes are convex. Thus every mixed code meets the image of the **actual zero set**, whose definable dimension is one smaller. A uniform grid-cover lemma for bounded definable families, proved below by generic coordinate slices and connected-component counting, gives a boundary-dimensional rather than a volume-dimensional exponent.

For three-dimensional physical balls, the resulting gamma dependence is gamma^(-2), improving packets 229's gamma^(-6) and 230's gamma^(-3). The proof applies to arbitrary fixed real signomial exponents using o-minimality of the real exponential field, or to fixed polynomial/Laurent dictionaries using only the analogous semialgebraic dimension/finiteness facts. No bound on real coefficients, coordinate magnitudes or bit lengths is needed.

## 1. Result

Let d=2 or 3 (or d=1 with the logarithmic modification below) and fix a finite set A of monomial exponents for polynomials on R^d, or arbitrary fixed real signomial exponents on the positive orthant. Let

f_q(p)=sum_(alpha in A) c_alpha(q) p^alpha,
S_q(p)=sum_(alpha in A) |c_alpha(q) p^alpha|,

with arbitrary real query coefficients. A site is gamma-robust positive if f_q(p)>0 and f_q(p)>=gamma*S_q(p), 0<gamma<=1. For N distinct physical sites and integer threshold k, R=N/k, there is a common strong net of actual original labels hitting every query containing at least k such sites, of size

O_A( min{N, gamma^(-(d-1)) R [1+ln ln(4 gamma^(-(d-1)) R)]} )    (1)

for d=2,3. As usual if the required robust-hit count is alpha*k, replace R by R/alpha (0<alpha<=1). For d=1 the boundary argument gives a factor 1+ln(1/gamma) in place of gamma^(-(d-1)), and the interval net bound can replace the loglog multiplier. For fixed-degree ordinary univariate polynomials a stronger linear result is immediate from the bounded number of positive intervals; the d=1 boundary variant is not claimed optimal.

More generally, if every relevant zero-set ratio image considered below has dimension <=r with r<=d-1, then gamma^(-r) suffices in place of gamma^(-(d-1)) for r>=1, and 1+ln(1/gamma) for r=0. If those zero-image sets are all empty, a constant number of codes suffices. This conditional dimension refinement can be stated for a subfamily.

For ordinary 3D balls with a fixed origin, use the dictionary {0,e_1,e_2,e_3,2e_1,2e_2,2e_3} for inside-positive sphere power. Its absolute term sum is exactly the relative cancellation-margin denominator of 229–230. Therefore the spherical bound (1) has gamma^(-2). In particular if R->infinity and gamma=(ln R)^(-a) for any fixed a<1/2, a fixed alpha>0 fraction of such robust hits in each heavy ball can be hit by o(R ln R) labels. A full-log-hard actual family minus these hit ranges still has full-log-order hard residual but every residual heavy range has fewer than alpha*k robust hits. This strengthens the cancellation necessity of 230 (a<1/3). It says nothing yet about handling the severe-cancellation residual, so free C1 and free short-bit C2 remain open.

The fixed-normal exact covers and strong 3D axis-parallel box epsilon-net input are from packet 230 c1_c2_fixed_normal_box_cover_robust_signomial. They ensure all constructed code pieces are physical true-positive label subtraces, not approximate supersets.

## 2. Uniform bounded definable grid-cover lemma

We first give the needed dimension-sensitive covering estimate. Work in any fixed o-minimal expansion of the real ordered field, including the semialgebraic case. Let {X_t} be a fixed definable family of bounded subsets of [0,1]^m, all of dimension <=r. Then the number of closed grid cubes (ordinary coordinate cubes of side h on the h-grid) meeting X_t is

O_family(h^(-r)),   0<h<=1,                                    (2)

uniformly over t and h.

Standard facts of o-minimal cell decomposition used here:
- closures, coordinate slices and images of definable sets are definable;
- closure does not change dimension and mappings do not increase it;
- the number of connected components of any fiber in a fixed definable family is uniformly bounded;
- for a definable family of fibers, dimension of each fiber is definable as a function of the base, and the locus of fibers of dimension j has base dimension at most (total set dimension)-j.
These facts also hold in real algebraic geometry for semialgebraic sets, with uniformity following from a fixed formula via Tarski-Seidenberg and finite component bounds. General o-minimal versions are standard consequences of cell decomposition (e.g. Michel Coste, *An introduction to o-minimal geometry*, and the fiber-dimension/finite-component theorems in van den Dries, *Tame Topology and O-minimal Structures*). The covering estimate itself is proved next without any smooth parametrization or quantitative derivative theorem.

Replace X by its closure A_t in [0,1]^m, same dimension. It is compact and belongs to a fixed definable family. Fix t and h initially, and choose a generic shift of the grid. For every subset J of j coordinate indices, the bad values a of those coordinates at which the slice A_t intersect {x_J=a} has dimension greater than r-j form a definable set of dimension at most j-1: for a stratum of fiber dimension s>r-j its base dimension is <=r-s<j. If j>r, every nonempty fiber is bad, but the projection has dimension <=r<j. Such exceptional sets have Lebesgue measure zero. There are finitely many coordinate subsets and finitely many grid index tuples which meet the bounded unit cube. Varying the grid shift in [0,h)^m, the condition that any of the indicated coordinate grid values lies in its bad set has measure zero (project to the corresponding j shift coordinates). Thus there is a shift avoiding all of them simultaneously. Along this shifted grid **every** codimension-j coordinate-grid slice has dimension <=r-j, or is empty if negative.

We count closed cubes meeting A_t on this shifted grid. If r=0 the compact definable set is finite, uniformly bounded in size by its number of connected components, and each point belongs to at most 2^m cubes. Suppose r>=1. Some meeting cubes meet A_t only away from their boundary: these cubes have nonempty A_t intersection but no A_t point on their boundary. Each such cube contains a whole connected component of A_t in its interior, because a connected component meeting both that cube's interior and its exterior would intersect its boundary (the separation by the disjoint open interior/exterior is enough). Distinct such cubes contain different components; their number is uniformly bounded.

Every other meeting cube has some A_t point on a coordinate-grid facet. Charge it to one meeting facet cell of dimension m-1. Such facets lie on O_m(1/h) coordinate-grid hyperplanes intersecting [0,1]^m. On each hyperplane, the compact slice A_t has dimension <=r-1 and still satisfies the simultaneous generic slicing assertion for the remaining coordinate grid, since these are just further coordinate subsets of the original shift. These slices form another fixed definable family with uniformly bounded component counts, allowing induction on r and ambient dimension. Thus at most O(h^(-(r-1))) of its (m-1)-dimensional facet cells meet the slice, with constant uniform over t and hyperplane value. Each facet cell belongs to at most a fixed number of full grid cubes, and the O(1/h) hyperplanes yield O(h^(-r)) charged meeting cubes. Combined with the component contribution this proves the shifted-grid estimate.

Finally every closed cube of the shifted grid intersects at most 3^m closed cubes of the original unshifted grid of the same mesh. Every original meeting cube contains a point of A_t that belongs to at least one shifted meeting cube, so its number is at most 3^m times the shifted count. This proves (2) for the specified ordinary dyadic grids as well. The shift may depend on t,h; only the resulting uniform bound is used. Empty sets cause no problems. This proof also permits boundary-touching grid cubes and degeneracies.

## 3. The normalized zero-set image is a fixed definable family of codimension at least one

Use the same fixed sign/zero-coordinate strata, log chart u on the active physical coordinates, active monomials, and winner term w as in 230. For ordinary polynomials, distinct active monomials may be combined if they coincide after any specialization; on a fixed zero-coordinate stratum the surviving nonzero monomials are already distinct in the active coordinates. For real exponents use the positive domain. Drop all zero coefficient terms for the individual query and all terms identically zero on the current coordinate stratum. There are only finitely many resulting active dictionaries and sign patterns.

If there is no remaining term, no positive hit is possible. If the resulting polynomial is identically zero on the stratum, also discard the query for that stratum. Otherwise in positive active coordinates/log coordinates the zero set has empty interior: for ordinary polynomial this is the elementary nonzero polynomial identity principle. For signomials in log coordinates it follows from real analyticity and the fact that exponentials with distinct exponent vectors are linearly independent. To see the latter, pick a real direction v for which the dot products alpha dot v are distinct (avoid finitely many proper hyperplanes); restriction to the line t v gives univariate exponentials with distinct rates, whose first successive derivatives at zero form a nonsingular Vandermonde matrix. Hence a nontrivial sum cannot be identically zero on the connected log domain.

For a fixed nonzero winner term w, let D_(q,w) be the set of log coordinates where its absolute magnitude T is at least that of every remaining active term. This is a closed convex polyhedron in the log domain, with possible ties at the boundary. Define the normalized ratio vector r(u) by

r_l(u)=|c_l/c_w| exp((alpha_l-alpha_w) dot u),      l!=w.

It lies in (0,1]^(m-1) on D_(q,w), where m is the number of remaining nonzero terms. Winner ratio is exactly one. Terms with zero coefficients were omitted; all ratios logged here are positive. Define Z_(q,w) as the image under r of the actual zero set f_q=0 inside D_(q,w), and let A_(q,w) be its closure inside [0,1]^(m-1).

For ordinary polynomials the map and winner domain are semialgebraic in the original positive absolute coordinates, since ratios of monomials with nonzero denominator are rational functions and inequalities can be cleared by positive powers/denominators. Coefficients are arbitrary real parameters of a fixed formula. For real fixed signomial exponents, use the o-minimal real exponential field (R,+,multiply,ordering,exp); its o-minimality is the celebrated theorem of A. J. Wilkie, *Model completeness results for expansions of the ordered field of real numbers by restricted Pfaffian functions and the exponential function*, JAMS 9 (1996), 1051–1094, DOI 10.1090/S0894-0347-96-00216-0. The winner domain, map, image and closure are definable in this structure with fixed exponent-vector constants and variable query coefficients. This is the only extra deep input for arbitrary real exponents; integer-polynomial applications such as physical balls need only semialgebraic facts.

By the empty-interior zero-set argument and o-minimal dimension theory, the original zero set in active dimension d' has dimension <=d'-1, intersection with D cannot increase it, and its definable ratio image likewise cannot increase dimension. Closure retains dimension. Thus dim A_(q,w)<=d'-1, uniformly. The sets A_(q,w) range over a **fixed definable family** as coefficient parameters vary; there are only constantly many active dictionaries, sign patterns and winner indices. Section 2 therefore bounds the number of dyadic ratio cubes at mesh h intersecting A_(q,w) by O_A(h^(-(d'-1))), uniformly over coefficients, no matter how near to degenerate a ratio image is. When using the stated smaller actual dimension r, the same lemma applies to the corresponding definable subfamily or simply to the dimension-at-most-r parameter locus (fiber dimension definable).

The all-zero physical coordinate stratum contains at most one distinct point and can be included separately. Active dimension one and empty zero sets use the small-dimension variants of §2. No injectivity assumption on the ratio map is needed.

## 4. Adaptive safe-code refinement at the actual boundary

For the fixed query, group and winner, start with the entire closed ratio cube [0,1]^(m-1); the winner sign and unit ratio are fixed. For each closed dyadic subcube C let D_C be the set of active log coordinates u in the winner domain with r(u) in C. Each ratio interval is a fixed-normal linear slab in u (omit the lower bound if its endpoint is zero), so D_C is convex, possibly empty, unbounded or lower-dimensional. Constant ratio forms merely impose a tautological or impossible scalar condition. This convexity is the key extra feature: adjacent ratio coordinates do not need to be algebraically independent.

Classify each visited C using actual points of its full log preimage D_C (not merely the finite stock):

- If D_C is empty or contains no strictly positive f_q, discard C.
- If every point of D_C has strictly positive f_q, keep C as a terminal safe code.
- Otherwise C is mixed: there is both a strictly positive point and a nonpositive point in D_C. Subdivide C into all its closed dyadic children, unless the final depth below is reached.

The classifier is used as an existence proof; we do not claim a computationally efficient signomial decision algorithm. Any kept code consists entirely of true positives on the physical stock. Boundary ratio points may belong to several adjacent closed cubes; no unique code choice is needed.

Every mixed cube intersects the actual zero-set image Z_(q,w). Indeed the segment in log coordinates between a positive and nonpositive point lies entirely in the convex D_C, and the signomial is continuous along it. It has a zero on the segment (possibly at the nonpositive endpoint), and that zero's ratio belongs to C. Consequently at dyadic mesh h the number of mixed cubes is at most O_A(h^(-(d'-1))) by §3, **not** the ambient-volume number. Counting all closed cubes is important because the zero might lie on a grid face.

Stop at the first depth whose cube side h is <= gamma/(2 n_A), where n_A=max(1,|A|); discard any still mixed cubes at this last depth. Every gamma-robust positive point is nevertheless in some kept safe leaf. To prove this, choose any winner attaining T at the point. The normalized signed sum on its ratio domain is

f_q/T = sign(w) + sum_(l!=w) sign(l) r_l,

a fixed affine expression in the ratios. A robust positive has f_q/T>=gamma because S_q>=T. Within a ratio cube of side h the normalized sum varies by at most n_A h<=gamma/2, for any two actual log preimages. Hence a final-depth cube containing this robust label is all strictly positive; it cannot be discarded or mixed. Following a branch containing the label either yields an earlier safe cube or this final one. This is exact safety for all labels within each kept code, not an approximating outer cover.

A quadtree in ratio dimension m-1 has at most 2^(m-1) children per mixed node, a constant depending on A. Every visited safe leaf is the root or a child of a mixed cube at the preceding depth. With d'<=d and d>=2,

#kept leaves <= 1+C_A sum_(h dyadic >= const*gamma) h^(-(d-1))
              <= C'_A gamma^(-(d-1)).

The smaller actual boundary dimension r gives the same geometric sum with r, or O(1+ln(1/gamma)) if r=0. The count includes all cells from all depths, not just a uniform final-grid partition. A winner with m=1 has no ratio variables at all and is either safe or discarded at once. Constant sign strata and the finite winner choices only change constants. All code polyhedra still use the same fixed list of normal directions as 230; dyadic depth affects their offsets but not directions.

## 5. Apply the fixed-normal exact box cover and strong-net theorem

Every safe-code log preimage is a polyhedron described by fixed exponent-difference normals. Truncate each in log space by a fixed bounding box containing its finite active-coordinate stock group. This preserves its label trace and positivity. By 230's exact fixed-normal cover theorem, every such polyhedron is the union of at most C_A genuine boxes in a fixed finite set of linear coordinate charts independent of query, gamma, mesh depth and coefficient values. Lower-dimensional pieces are degenerate boxes in fixed completed charts. Thus the total number of box pieces per query across the finitely many sign/winner groups is at most C_A gamma^(-(d-1)) for d=2,3, or the smaller claimed dimension factor. Every piece contains only true positive physical labels on its stock group.

Use strong epsilon-nets for 3D axis-parallel boxes, Aronov–Ezra–Sharir (DOI 10.1137/090762968), in each fixed chart of each sign group at threshold ceil(k/(C_A gamma^(-(d-1)))). Pad dimensions when necessary. Every query with at least k robust labels has at least one qualifying code box piece, because the kept-code union covers every robust label. The disjoint stock-group sizes sum to N and the fixed chart count per group is a constant; summing the box-net bounds yields exactly (1). Take the original stock if smaller, and use ceil(alpha*k) for the stated robust-hit fraction variant. For d=1 use the standard linear interval net bound instead. All net marks are original physical labels via the injective fixed-chart maps.

The physical-ball and hard-residual consequences in §1 follow by substituting the seven monomial dictionary and the same union-of-nets argument as 229–230. In particular fixed-origin relative cancellation below gamma=(ln R)^(-a), a<1/2, is now necessary for almost all hit labels of every residual unhit heavy ball in a full-logarithm-hard family after removal of a sublog net. This remains a structural restriction, not a resolution of the severe-cancellation cases.

## 6. Control and scope

The independent controls implement exact adaptive mixed-cell refinement for actual linear polynomial/normalized-ratio sign systems in two and three dimensions. They independently count mixed cubes near the true zero line/plane at successive dyadic levels, verify that every robust grid label is covered by a safe leaf and none of the safe-leaf labels has a nonpositive sign, and check the elementary component/boundary-grid scaling on explicit curves and surfaces. These constitute finite mechanism tests; the uniform definable grid-cover lemma and fixed-chart net theorem are analytic/mathematical arguments, not empirical approximations.

This packet supersedes 230/T12595's gamma^(-d) robust-signomial code-count exponent for d=2,3. The fixed-normal exact box-cover theorem in 230 and all its scope remain unchanged. We make no claim for arbitrary full nonrobust positive sign systems, unbounded exponent dictionaries, or arbitrary variable term-normal directions beyond those explicitly stated.
