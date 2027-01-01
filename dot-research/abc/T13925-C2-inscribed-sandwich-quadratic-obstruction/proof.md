# 272. Quadratic obstruction to linear inscribed contact-sandwich completion

There is no universal linear bound on the combined number of vertices and facets in an actual inscribed 4-polytope interpolating between a selected inscribed vertex stock and a small family of its own true facet halfspaces. We give a rational polynomial-bit neighborly family of N old vertices and only O(N log N) selected old supporting facets, for which every cospherical intermediate polytope has Omega(N²) facets. This disproves a blanket inscribed geometric sandwich version of the local-to-global conjecture discussed after 270. It does NOT disprove a conjecture restricted to dense partial incidence matrices, nor a completion that is allowed to change the geometry or use noncospherical vertices. Here the selected old facets are tetrahedra and their contact incidence density is bounded.

## 1. Exact old inscribed stock

For N>=5 take t_i=i/N, 1<=i<=N, x(t)=(t,t²,t³) and its inverse stereographic image

    q(t)=(2x(t), ||x(t)||²-1)/(1+||x(t)||²) ∈ S³ ⊂ R⁴.

These are distinct rational unit vertices, each coordinate with O(log N) bits. Write U={q(t_i)} and P=conv U. Two properties are required, with uniform quantitative gaps.

First, any five distinct q(t_i) are affinely independent. Multiplying each row of their homogeneous matrix (1,q1,q2,q3,q4) by 1+s(t), s(t)=t²+t⁴+t⁶, produces an invertible fixed linear change of the columns (1,t,t²,t³,s(t)). If those columns were dependent, a nonzero polynomial

    c0+c1 t+c2 t²+c3 t³+c4 s(t)

would have five distinct roots in [0,1]. With c4≠0 its fourth derivative is c4(24+360t²), which never vanishes there, contradicting repeated Rolle's theorem. With c4=0 it has degree at most three. Thus the determinants are all nonzero. Each row has common positive denominator

    D_i=N⁶+i²N⁴+i⁴N²+i⁶ <= 4N⁶.

The five-row determinants have nonzero integer numerators and absolute value >=1/(1024 N^30). In particular P is full-dimensional and every old facet is tetrahedral.

Second, every pair of old vertices is an exposed edge with polynomial slack. For two parameters a,b let sigma=a+b, pi=ab and define

    H(t)=(t-a)²(t-b)²
               [t²+2sigma t+1+3sigma²-2pi].

The bracket is >=1 for t∈[0,1], because sigma,pi>=0 and sigma²>=4pi. Thus H vanishes at a,b and is strictly positive everywhere else in our samples, by at least N^-4 at other old labels. Expanding gives

    H(t)=t⁶+t⁴ + h(t),     deg h <=3,

since the coefficient of t⁵ is 2sigma-2sigma=0 and that of t⁴ is (1+3sigma²-2pi)-4sigma²+(sigma²+2pi)=1. Equivalently H(t)=s(t)+c0+c1t+c2t²+c3t³. Dividing by 1+s(t) converts this into an affine functional of q(t). (The s term is (1+q4)/2, the constant term c0(1-q4)/2, and the linear coordinates c_j q_j/2.) Its negative has maximizers precisely the two old vertices, so their segment is an exposed edge in P. The gap to any other old vertex is at least g=1/(4N⁴), since 1+s(t)<=4. The normal u of this maximization functional has Euclidean norm <=1000, uniformly: the coefficient absolute sum of the squared root-factor is <=16, and that of the quadratic bracket <=18, so this crude constant follows from their product and the fixed affine conversion.

For distinct i,j the standard inverse-stereographic chord identity gives

    ||q(t_i)-q(t_j)||²
       =4||x(t_i)-x(t_j)||²/[(1+s(t_i))(1+s(t_j))]
       >=1/(4N²).

Thus we may take the universal cluster radius

    delta=2^-30 N^-40,                                         (1)

with huge slack in all determinant, separation and exposing-edge inequalities. We use the exact polynomials and rational denominators rather than assuming a numerically fitted neighborly sample.

## 2. A small family of real old facet inequalities traps the sphere

We will choose a subfamily A of only O(N log N) true facets of P, whose closed supporting halfspaces intersect in a bounded polytope R satisfying

    P⊂R,     R∩S³ ⊂ union_{u∈U} {x∈S³: ||x-u||<delta}.       (2)

Moreover every u∈U will be a vertex of R.

To see the sphere-cover claim, first use temporary spherical caps. Let d(x)=min_{u∈U}||x-u||. Divide the sphere portion with d(x)>=delta into dyadic distance bands

    r <= d(x) < 2r,    r=delta,2delta,4delta,...

up to the band containing distance 2 (include its endpoint if needed). There are O(log(1/delta))=O(log N) bands. In each band choose a maximal r/4-separated finite subset of centers x. Such a set exists by the usual greedy packing argument on a bounded Euclidean domain, including bands that are not closed. Every point of the band lies within r/4 of some center, so the open spherical chord caps

    {y∈S³: ||y-x||<r/2}

cover it. Each is strictly disjoint from U because d(x)>=r. The number of centers in a band is O(N): assign each center to one nearest u; all those assigned to u are within 2r, and their disjoint ambient four-dimensional r/8 balls fit in a ball of radius 17r/8. The elementary packing ratio is <=17^4 per u. This is uniform even in heavily concentrated stocks and uses no regularity of the curve.

A temporary cap corresponds to the halfspace violation x·y > 1-r²/8. All old vertices lie strictly below this threshold. Lower the threshold to h_P(x)=max_{u∈U}x·u, enlarging the open excluded cap without losing any old vertices. For each resulting old support inequality x·y<=h_P(x), choose a maximizing old vertex u. Its outward normal cone is the conical hull of normals of the old facets incident to u. This standard normal-cone fact also follows by separation: if x is outside that cone, some direction satisfying all active homogeneous inequalities has positive scalar product with x, and a sufficiently small step from u along it stays in P, a contradiction to maximality. By the conic Carathéodory theorem in R⁴ (or linear-dependence elimination), choose at most four such actual facet normals n_j with nonnegative coefficients alpha_j and sum alpha_j n_j=x. Denoting the corresponding support constants by b_j=n_j·u gives sum alpha_j b_j=h_P(x). The selected original facet inequalities n_j·y<=b_j imply the old support inequality.

Thus every empty temporary cap is excluded by the intersection of at most four real old facet halfspaces. Add all these selected facets to A. Their count is O(N log N) and their intersection with the sphere is already contained in the stated open delta neighborhood union.

Add a further bounded number of original facets to make the relaxed polytope bounded: for each of the eight directions ±e_j, j=1,...,4, apply the same cone argument at an old support vertex. At most 32 extra original facets imply finite coordinate upper/lower bounds. Also for every u∈U add four original incident facets with independent normals. Such four exist because otherwise a nonzero direction perpendicular to all incident facet normals would allow a small two-sided segment through u in P, violating its vertex property. Thus at most 4N further facets ensure every old vertex is still extreme in the final relaxation R: u lies in four independent equalities supporting R, whose joint solution is just u. All selected inequalities are actual facets of P, not hypothetical outer planes. The final family still has |A|=O(N log N), and R satisfies (2) and the vertex property. As the original vertices are rational short-bit coordinates, each chosen facet's support coefficients can be taken rational of O(log N) bits by solving its fixed-size homogeneous support system at four affinely independent old vertices.

## 3. Any actual cospherical intermediate polytope has all vertices in these clusters

Let Q be any full-dimensional convex polytope satisfying P⊂Q⊂R and having all its vertices on a Euclidean sphere. Every old u∈U is extreme in R and belongs to Q, therefore is a vertex of Q. These include at least five affinely independent unit vertices. The Euclidean sphere through five affinely independent points in R⁴ is unique (subtract the squared-distance equations to solve for its center), so Q's sphere must be the very same unit S³. The assumption is about Q's actual realization, not only combinatorial inscribability.

By (2), every vertex of Q lies within delta of an original u. The clusters are disjoint by the old separation bound and (1); each cluster is nonempty because it contains its old parent. There are no other vertices. This conclusion allows arbitrarily many new vertices per cluster, at arbitrary further scales and with arbitrary degeneracies.

No hyperplane can contain one vertex from each of five distinct clusters. The old five-by-five homogeneous determinant has magnitude >=1/(1024 N^30). Each coordinate changes by at most delta and the original/perturbed coordinates are bounded by 2. Expanding the determinant, containing a constant first column and four coordinate columns, the change is at most 120*4*2³ delta=3840 delta. By (1) this is strictly less than the old lower magnitude. Consequently every true facet of Q meets at most four old clusters.

## 4. Every old macro pair has an actual new cross-cluster edge

Fix any distinct old parents a,b, now denoting their actual positions q(a),q(b). Let u be the exposing normal from section 1 and d=b-a. Thus u·a=u·b exceeds u·w for every other old parent by >=g, with ||u||<=1000. Consider the normals

    u_lambda=u+lambda d,       -epsilon<=lambda<=epsilon,
    epsilon=1/(100N⁴).

For every other old parent and either a or b, the strict comparison loses at most 4epsilon because ||d||<=2 and any two unit points have distance <=2. For actual candidate vertices within delta of the respective parents the comparison loses another at most 2(1000+2epsilon)delta. This leaves a positive gap uniformly, since g=1/(4N⁴). Thus every maximizer of u_lambda over Q belongs to cluster a or b for the entire interval.

At lambda=+epsilon, the old score of b exceeds that of a by epsilon||a-b||²>=1/(400N⁶), and the same bound minus 2(1000+2epsilon)delta stays positive between any new vertices of the two clusters. Hence only cluster b can maximize there. At lambda=-epsilon only cluster a can maximize. The functions giving the maximum linear score over the finite vertices in each cluster are continuous in lambda. They cross by the intermediate value theorem. At some crossing, the actual support face of Q contains vertices from both clusters a,b and no other clusters. Its graph is connected, so an actual edge joins the two clusters (along any path between those two types, some consecutive vertices change cluster). Edges of a face are edges of the full polytope. This argument includes a never-simplicial cluster and does not suppose that a particular old representative remains exposed with its former neighbors.

Thus *every one* of the binomial(N,2) unordered pairs of old clusters is represented by at least one actual edge of Q. Assign each such pair one facet incident to such an edge. Every facet can receive at most binomial(4,2)=6 macro pairs by section 3. Therefore

    f3(Q) >= binomial(N,2)/6 = Omega(N²).                       (3)

The selected input has only N old vertices and |A|=O(N log N) actual old facets, whereas every actual cospherical intermediate completion has quadratic facet complexity, regardless of the number of new vertices allowed. In terms of N+|A| this gives Omega((N+|A|)²/log²(N+|A|)) as a lower bound up to constants.

## 5. What this does and does not refute

This disproves an unconditional geometric interpolation theorem of the form: for any inscribed P, selected old vertices U and selected old true facets A, there exists an actual inscribed Q containing U, inside all chosen halfspaces, with O(|U|+|A|) combined vertices and facets while retaining the selected contacts. We even forced the old points to remain vertices, and every selected old facet is a support facet of Q if Q exists, since it contains P and lies on the correct side and that tetrahedron affinely spans its hyperplane. The cospherical constraint could not be circumvented by shifting the sphere center.

It is not a counterexample to the much weaker conjecture that a *dense* partial vertex-facet incidence matrix implies the existence of some other fat 4-polytope. Indeed our selected facets are tetrahedra, each providing only four old incidences, so the partial incidence density is bounded. It also says nothing against abstract combinatorial completion where selected points may move, or arbitrary noncospherical intermediate Q. In particular it does not show that actual C2 rich contact banks cannot exist.

There is a separate useful positive reduction for any candidate dense partial incidence family (even without inscribability): starting with any convex 4-polytope P and selected vertices U, facets A, augment U by at most four old affinely independent vertices per selected facet and five total for full dimensionality. Augment A by four independent incident old facets per enlarged selected vertex, and up to 32 old bounding facets as in section 2. The augmented size is O(|U|+|A|). Then K=conv enlarged U and R=intersection enlarged A satisfy K⊂P⊂R. Every enlarged old selected vertex is extreme in R, and every original selected facet plane is a genuine support facet of K. Therefore every intermediate polytope K⊂Q⊂R retains those vertex-facet incidences. Promoting a dense partial incidence to a small globally complex convex polytope could be approached through such a dense restricted sandwich problem, but the present theorem shows why no uniform inscribed sandwich black box can be assumed.

For comparison, Arya and Mount, Optimal Volume-Sensitive Bounds for Polytope Approximation, SoCG 2023, https://doi.org/10.4230/LIPIcs.SoCG.2023.9, study low-complexity approximants between nested convex bodies under geometric relative-gap/covering conditions. The exact support-contact, zero-gap, actual cospherical condition here is different, and we make no contradiction to their approximation results.

Native controls independently evaluate the exact pair-support polynomials and five-way ranks on rational stocks, construct actual old facet normals and conic combinations of them to cover rational test caps, and check actual small clustered inscribed hulls and their macro edge/facet count. The analytical band packing is what establishes the cover of the entire sphere; finite sample cap controls do not replace it.
