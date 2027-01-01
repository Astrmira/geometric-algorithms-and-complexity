# 276. Constant shallow-sphere lists for rank-k nearest sites and the trimmed hull

The Delaunay seed compression of 274 has a natural higher-order extension. For each fixed k, one can store O_d(1) genuine shallow circumspheres per site, containing at most k-1 original sites in their open interiors and touching that site plus d independent boundary sites, together with a constant number of shallow halfspaces. If the query lies in the convex hull and the supplied site has strict nearest rank at most k, its list contains a strict geometric seed of one of these two types. On the k-trimmed hull the halfspace seeds are unnecessary. This retains true physical spherical predicates and uses k-violation linear programs, rather than enumeration of every possible order-k Voronoi cell in advance.

This is not an exact nearest or top-k ordering algorithm: stars of shallow spheres can cover extra query points, and a rank-k shallow sphere may enclose up to k-1 old sites, so it is not in general an ordinary empty Delaunay conflict cell. The k=1 case recovers the exact geometric meaning in 274.

## 1. Rank, hull and robust affine span

Let P⊂R^d be a finite stock of N distinct sites. Fix 1<=k<N. Assume deleting any at most k-1 old sites leaves a full-dimensional stock. For example this holds if every d+1 distinct sites are affinely independent and N>=d+k. (The rank condition matters for the claimed full-dimensional shallow circumspheres.)

For a query x define strict rank of site p by

    rank_p(x)=1 + #{q∈P without p: ||x-q|| < ||x-p||}.

This tie convention treats every tied candidate at the same distance as having the same strict rank. In particular no arbitrary tie order is needed.

Define the closed k-trimmed hull

    T_k(P)= intersection_{S⊂P, |S|<=k-1} conv(P without S).

For k=1 this is the ordinary closed convex hull. It may be empty at larger k, and no nonemptiness claim is made without additional hypotheses. This definition is the deletion/halfspace-depth formulation of the relevant robust hull condition.

In p-relative coordinates let

    H_p(q):  2(q-p)·c <= ||q-p||².

A query y=x-p has rank_p(x)<=k precisely when it violates at most k-1 of these inequalities strictly. The set of such c is the finite union of reduced Voronoi cells C_{p,S} defined by all H_p(q) except q∈S, with |S|<=k-1 and p∉S. It is closed, though generally not convex.

## 2. Per-cone shallow empty-ish ball

Use the same constant polyhedral angular fan as 274: unit directions w_i covering angular radius alpha=pi/12, K_i={c:w_i·c>=w_j·c for all j}. Let L be the maximum coordinate span of P across axes. Every x∈conv(P) has relative y in [-L,L]^d for every p∈P.

For each p and cone i choose a maximizer c of

    w_i·c over K_i∩[-L,L]^d,
    subject to at most k-1 violated H_p(q).

The cone and box are hard constraints, never violable. This is a compact nonempty feasible set; zero is feasible, and the finite union description ensures closedness. Let S_c be the set of ACTUAL strictly violated optional constraints at its optimum, so |S_c|<=k-1. Then c lies in the ordinary closed Voronoi cell of p in the reduced set P without S_c.

Take any x∈conv(P) distinct from p with strict rank<=k and y=x-p in K_i. Its relative y is feasible for this program. Therefore

    ||c|| >= w_i·c >= w_i·y >= cos(alpha)||y||.

Both c and y are in the same cone and are nonzero (the above lower bound excludes c=0), so their mutual angle is <=2alpha. Exactly as in 274,

    2c·y >= 2 cos(alpha) cos(2alpha) ||y||² > ||y||².

Thus the real open ball B(p+c,||c||) contains x strictly and contains at most k-1 old sites: an old q is in that open ball precisely when H_p(q) is strictly violated at c. No membership of x in a particular chosen reduced cell is assumed; its rank condition sufficed for the optimization comparison.

The same proof works for all queries in any prescribed relative bounding box if we replace L accordingly. Convex hull membership here supplies a common simple box and the further finite-sphere statement below.

## 3. Upgrade to actual shallow circumspheres and one recession halfspace

The reduced stock P without S_c affinely spans R^d by assumption and still contains p. Its ordinary Voronoi cell at p is therefore a full-dimensional pointed polyhedron, with recession cone

    Rec_{p,S_c}={r: (q-p)·r<=0 for all q∈P without S_c}.

Using the active-rank decomposition of 274 in this reduced cell, express

    c=sum_j lambda_j b_j + r,   lambda_j>=0, sum_j lambda_j=1,

where the b_j are at most 2^d actual vertices of the reduced cell and r is a recession member. For each b_j select the real open ball B(p+b_j,||b_j||). It contains no reduced-stock sites inside, so contains at most k-1 original sites inside (all must lie in S_c). Each actual Voronoi vertex b_j has d independent active normals from the retained sites, and so this sphere really has p plus d affinely independent original sites on its boundary. It is a full-dimensional actual shallow circumsphere, defined from original labels, independent of degeneracies. It may be an empty Delaunay sphere of the reduced stock but not of the original stock.

Also if r≠0 select the open halfspace

    {x: r·(x-p)>0}.

It contains no reduced-stock sites and hence at most k-1 original sites. It has p on its boundary.

For any query covered by the original ball of section 2, 2c·y>||y||². If r·y<=0, some b_j obeys 2b_j·y>||y||², so its actual shallow circumball contains the query strictly. Otherwise the selected halfspace contains it strictly. Consequently with a constant number of cones and at most 2^d actual spheres plus one halfspace per cone, we have the promised constant per-site list for every convex-hull query of rank<=k at p.

For x∈T_k(P), the particular deletion S_c made by the optimizer has at most k-1 members, so x belongs to conv(P without S_c), by the definition of T_k. Hence r·(x-p)<=0 for every recession member. In that domain the list of finite spheres alone suffices. This is the genuine higher-order replacement of the convex-hull recession argument in 274. The entire ordinary hull is NOT automatically such a domain at higher k, and dropping the halfspace there would be unjustified.

If x equals the supplied p, strict coverage by a sphere touching p is impossible, and the theorem excludes that case. The supplied site may have distance ties with other candidates; strict rank handles them and the program needs no sorting among equal distances. Other query/stock coincidences when x≠p cause no problem for the rank-p condition and shallow sphere proof.

## 4. An explicit violation-LP construction

For a fixed d and k, we can use ordinary expected-linear-time fixed-dimensional LP as a subroutine without solving or constructing any full order-k subdivision. We describe a simple bounded-depth branching algorithm; it is not intended as a best possible violation-LP algorithm.

A search node stores a set of removed optional constraints, size at most k-1; the hard cone/box remain. Solve the ordinary LP with all nonremoved optional constraints. The feasible set is bounded, nonempty (zero belongs to every old Voronoi halfspace and cone/box), and an optimum exists. An optimal value certificate consists of at most d active normals whose conical combination is the objective direction (the usual LP normal-cone certificate and conic Carathéodory). A fixed-dimensional LP solver may return such a basis/support certificate along with the optimum; choose an optimum vertex to handle ties. In particular all points satisfying just these certificate inequalities already obey the indicated objective upper bound.

If an optimum after additional optional removals has STRICTLY GREATER objective than this value, it must violate at least one of the certificate's optional inequalities (it cannot violate hard ones). Branch on deleting each such optional certificate constraint, if depth budget remains. Keep the best optimum value found at every visited node. If the best global value equals a visited node's value there is already a feasible witness attaining it, so no branch is needed for equal-value alternatives. Otherwise the branch whose certificate inequality is violated by a global maximizer is available and continues until its value is attained or budget exhausted. A maximizer that strictly violates at most k-1 optionals can follow this rule for at most k-1 steps: each chosen removed inequality is actually violated by that maximizer, and never removed twice. Thus the algorithm is exact for this objective. At any visited node, the computed point violates at most the actual budget of removed inequalities, since all remaining ones are satisfied.

There are at most d branches at each level and depth k-1, giving O(max(2,d)^k) ordinary LP calls per cone per site (for d>=2 use O(d^k)). With the standard fixed-dimensional LP basis algorithm supplying a certificate in expected linear time in its explicit constraints, and constant additional reduced-cell decomposition scans, this yields expected O_d(max(2,d)^k N²) real-arithmetic construction for all lists, and O_d(N) stored sphere/halfspace records, with k treated as fixed in this build bound. Storage of optional-removal labels and working constraints can be managed sequentially; these are geometric output lists, not an explicit full order-k triangulation. There is no claimed near-linear build in arbitrary varying k.

As a separate elementary polynomial-time fallback for fixed dimension and unrestricted k, enumerate the vertices of the arrangement of all optional planes and hard cone/box planes, test each candidate's hard constraints and violation count, and take the maximum objective. Each feasible component of the union is a bounded polytope with an optimal vertex given by d independent active constraints from this arrangement, so this enumerates an optimum. Feasible component full dimensionality here follows because zero strictly satisfies original optional constraints and box bounds (L>0), and every nondegenerate angular fan cone has interior directions; choose a sufficiently small point along any interior direction. Exact vertex enumeration with O(N^d) candidates and O(N) tests per cone per site gives O_d(N^{d+2}) work in total. In rational fixed dimension with O(B) input-coordinate bits and a fixed rational fan, both methods can keep O_d(B) bits for each candidate center, independent of the number of removed constraints, as every optimum vertex solves a fixed-size system; decomposition depth is also bounded by d.

Better low-dimensional exact/approximate violation-LP algorithms exist. See Timothy M. Chan, Low-Dimensional Linear Programming with Violations, SIAM Journal on Computing 34(4), https://doi.org/10.1137/S0097539703439404. We have not imported any faster bound from that work since the explicit branching is sufficient to prove the finite-dimensional fixed-k claim.

## 5. Interpretation and relation to actual nearest search

At k=1 there is no removed site, Rec inequalities hold for every query in conv(P), and the true shallow spheres are empty full-dimensional Delaunay circumspheres. This recovers 274's constant-list strict Delaunay conflict seed. For k>1 a list may include spheres containing some original stock labels; their correctness means exactly the stated shallow-ball incidence and rank-conditional coverage, not preservation of an old Delaunay cavity.

One supplied candidate with strict rank<=k is sufficient to find a certified shallow containing range by testing its constant list. However such a hit does NOT certify that the candidate had rank<=k (the lists can also cover other queries), and finding the candidate is not included in the cost. These are geometric range-index properties complementary to a top-k nearest search, not an ANN throughput claim. There is also no simultaneous maintenance bound for all k or arbitrary dynamic insertions here.

On order-k geometry, see Edelsbrunner and Nikitenko, Poisson–Delaunay Mosaics of Order k, https://doi.org/10.1007/s00454-018-0049-2, for order-k Voronoi/Delaunay terminology and complexes. We deliberately use the literal definition of shallow spheres (<=k-1 interior old sites and d+1 independent boundary sites) since the precise order-k simplicial cell convention in a degenerate diagram may differ. Targeted searches did not establish an identical constant-list trimmed-hull cover theorem; no comprehensive literature-priority claim is made.

Native controls solve small low-dimensional violation LPs by exact independent vertex enumeration, replay the active-rank original-cell decomposition, and verify actual shallow sphere/halfspace predicates on all rank-qualified test pairs. They separately test trimmed-hull points ensuring the selected recession halfspace is unnecessary. These are correctness controls, not an evaluation of the faster branching LP complexity.
