# Real separating sweeps, higher-Bruhat edge clocks, and a projectively invariant winding obstruction

## 1. Main statements and scope

For a fixed finite real planar general-position stock P, call an ordering p_1,...,p_n a **separating sweep order** if every proper prefix has convex hull strictly line-separable from its complement. This is broader than ordinary affine projection orders and broader than orders from a single convexity-preserving projective chart.

We prove:

1. Separating sweep order is equivalent to the exact four-triple sign monotonicity condition used by the ES rank and turn-word methods. Its chains compute the true maximal convex-subset size K exactly. Such orders can all be enumerated as paths of a directed acyclic graph on precisely n²−n+2 strict halfplane ranges. Each path is realized by a continuous sweep of real moving lines, although not necessarily parallel lines.
2. The broadening is strict: six convex parabola points have a separating sweep order not realizable in **any** single projective affine chart preserving convexity of the full stock, including ordinary projections at infinity. We give a three-line positive dependence certifying this on the whole projective plane.
3. By the classical 3-signotope/admissible-event-order correspondence, these sweeps support every edge-scan argument that uses only relative orders of incident edges (not bounds on numerical slopes, lengths, directions of unrelated edges, or common parallel projection). In particular the periodic potential/code argument from the repository README applies. However its obstruction is **invariant even under all such separating sweeps**: the winding count of every oriented closed walk is the same as its actual angular winding count under every admissible packet clock. We prove this via a local half-turn lift and a triangle cocycle.
4. The terminal-rank shortcut u_j+v_j≤K for all vertices cannot be rescued even by this full family of sweeps. The existing real six-, sixteen-, and thirty-two-point stocks with K=4,5,6 respectively have no such sweep. For n≤5 every actual stock does have a suitable sweep, by exhaustive 1,1,2,8,62 signotope controls. Thus six is the minimum cardinality of a real obstruction to this particular shortcut. The obstructions are not counterexamples to the original Erdős–Szekeres conjecture.

The fourth assertion is a stronger scope for an obstruction, not a general ES upper bound. Multiple allocations with different selected endpoint subsets (slack mixtures) may still depend on the sweep. We do not infer their infeasibility from the all-point winding obstruction.

## 2. Exact characterization of separating sweep orders

For real distinct noncollinear triples write [i,j,k] for the sign of their oriented area. For increasing i<j<k<l, list the signs in the order

    [i,j,k], [i,j,l], [i,k,l], [j,k,l].

Call this four-point condition monotone if the list changes sign at most once.

For four real GP points, their lifted homogeneous coordinate vectors have a unique (up to overall factor) affine dependence with four nonzero coefficients. In the listed order of points its signs, up to overall reversal, are

    ([j,k,l], −[i,k,l], [i,j,l], −[i,j,k]).              (1)

This follows by the usual signed 3×3 cofactors. The dependence coefficients sum to zero, so they cannot all have the same sign. Consequently the alternating four-triple patterns (+,−,+,−) and its reverse are impossible for real GP points. The other six nonmonotone patterns are the three pairs (with their sign reversals)

    (+,−,+,+), (+,−,−,+), (+,+,−,+).

By (1), these are exactly the dependences whose positive and negative signs partition the four points into a consecutive prefix and suffix, with prefix sizes one, two, three, respectively. Such a sign partition is precisely a Radon intersection of convex hulls of the two sides, by normalizing positive and negative coefficients to sum one.

If a real whole-stock prefix and suffix have intersecting convex hulls, take a point of intersection represented by convex weights on both sides. A basic feasible solution to the two coordinate equations and two mass-one equations has at most four positive weights (or reduce any support >4 along a nonzero linear dependence in this system). General position excludes a witness of size at most three: no repeated point and no point on the segment between two others. Thus an intersecting prefix/suffix gives exactly four points witnessing one of the three consecutive Radon splits above. Conversely a nonmonotone four-tuple gives such an intersecting prefix/suffix of the whole order by cutting between the relevant two indices. Hence the four-point condition is equivalent to all prefix and suffix convex hulls being disjoint, which is equivalent to strict linear separation since these sets are compact.

## 3. Geometry of chains in an arbitrary separating sweep

A positive chain is a subsequence with every consecutive triple positive; a negative chain is defined similarly. The four-point condition implies all triples of any such chain have the same sign. Indeed induct on length; every triple except those using both endpoints belongs to one of the two length-one-shorter subchains. For a triple using both endpoints, choose any other interior chain vertex distinct from its middle when length≥4. In the resulting four-list the first and last triples are already of the common sign, so monotonicity forces both middle triples to that sign.

Two opposite chains with the same two sweep endpoints p<q have disjoint internal vertices (their triples with p,q have opposite signs). Their union is a true convex set. Here is a purely sign-based support proof, needed because the sweep need not be one geometric projection. Take the positive chain A and negative chain B, each in sweep order from p to q. For any consecutive edge a<b of A, all other A vertices lie to the left of its directed line, since any ordered triple on A is positive and cyclic permutation preserves its sign. Let x be an internal vertex of B; [p,x,q]=−. For interior a,b in A, the following four-point implications show [a,b,x]=+:

* If x<a<b, the four-tuples (p,x,a,q) and (p,x,b,q) give [p,x,a]=[p,x,b]=− and [x,a,q]=[x,b,q]=+. Then (p,x,a,b) has first two signs − and third +, hence [x,a,b]=+.
* If a<x<b, the four-tuples (p,a,x,q) and (p,x,b,q) give [a,x,q]=− and [x,b,q]=+. Then (a,x,b,q) has second −, third and fourth +, hence [a,x,b]=−, equivalent to [a,b,x]=+.
* If a<b<x, use (p,a,x,q) and (p,b,x,q) to get [a,x,q]=[b,x,q]=−; then (a,b,x,q), with second +, third/fourth −, gives first +.

If a=p or b=q, the same displayed four-tuples already give the desired sign without a repeated index; when a=p,b=q it follows directly from [p,x,q]=−. Thus every directed edge of A supports the entire union on the left. Reflect and reverse the roles to see each directed edge of B, traversed from q back to p, also supports it on the left. Hence their union is exactly a convex polygon with all vertices extreme (or the two common endpoints alone). No numerical slope comparison was used.

Conversely restrict a separating sweep order to any real convex subset. Every prefix within that subset is still strictly separable from its complement. A halfplane intersects a strictly convex polygon's vertex cycle in one contiguous block (unless empty or all); thus the prefixes add vertices on either side of the growing contiguous block. The first vertex p and last vertex q determine the two boundary arcs. On each arc from p to q, its vertices are necessarily added in their traversal order, since a farther vertex on that arc could not be added while skipping an intermediate one and still keep a contiguous prefix not containing q. These two ordered subsequences have all positive/negative triples, respectively. This proves

    K=χ(P)=max_{i<j}(U_ij+C_ij)

for n≥2 in **every** separating sweep order, where U_ij,C_ij are longest positive/negative chain edge counts from i to j. For n=1 set K=1. Endpoint ranks and turn-word methods using just four-point signs and this chain interpretation therefore extend to these orders. Arguments requiring actual slope values, lengths, crossing positions of unrelated edges, or directional metric bounds do not follow from this equivalence alone.

## 4. Exact state DAG and continuous sweep realization

Represent a strict halfplane range by an oriented affine form f(x,y)=a x+b y+c, with its negative side the selected stock. The sign vectors are the open cells of the arrangement on the coefficient unit sphere S² of n great circles f(p_i)=0. Distinct circles meet at two antipodal points, and no three meet since the stock has no collinear triples. Every cell is connected: fixed strict signs define an open convex cone in R³, whose spherical intersection is connected. For n≥2 the incremental count from the first circle (2 cells) is 2(i−1) new cells for the ith circle, as its 2(i−1) distinct intersection points split it into that many arcs. Thus there are exactly

    n²−n+2

strict halfplane ranges (including empty and full). For coefficient vectors with zero normal the sign is constant; the empty/full cells also possess real nonconstant separators, so permitting such coefficient vectors does not add any other range.

They can be enumerated exactly without a geometric LP. At a pair-line f through p_i,p_j record the signs of all other points. A sufficiently small change of the affine form assigns either sign independently to the two boundary points because their evaluation maps are linearly independent, while preserving all other strict signs. Include each of the four such assignments and both overall signs. Every open spherical cell has a vertex in its closure for n≥2 (a full-dimensional spherical polygon of at least two great circles; its boundary arcs end at arrangement vertices), so all its sign patterns occur in this enumeration. n=1 is trivial.

Make a DAG whose vertices are these ranges and arcs S→S∪{p} whenever both are ranges. The paths from empty to full bijectively give all separating sweep orders. The number of such orders can be computed by summing path counts in increasing cardinality; it is not polynomially bounded, although the state count is quadratic.

Each path is realized by a continuous directed line sweep: choose real affine forms f_i strictly separating its ith prefix with negative sign. Between f_i and f_(i+1) interpolate the coefficients linearly. All points except the next one have the same strict sign at both ends and retain it through interpolation; the next one crosses zero exactly once. For interior transitions there are common negative and common positive points, so the form never becomes a constant (normal vector never zero). At the very first and very last transitions, choose the empty/full forms by translating their adjacent forms parallel outside the stock. This yields a continuous sequence of ordinary affine lines crossing the points exactly once in the prescribed order. It need not rotate monotonically or retain one direction.

## 5. This family is strictly larger than single projective charts

Consider the six real convex parabola points p_i=(i,i²), i=0,...,5, and the order

    0,5,4,1,2,3.

Each prefix forms a contiguous cyclic interval and hence is strictly separable on this polygon; equivalently verify its 15 four-point sign tests directly. Suppose a single nonsingular projective transformation of the plane, finite on the full stock and preserving it inside one affine chart without crossing its convex hull, made the order a strictly increasing horizontal projection. Write the first and third homogeneous coordinate rows of that transformation as linear forms f and g, so horizontal coordinate f(p)/g(p). All g(p_i) have a common strict sign, so the sign of every pair difference equals the sign of

    f(p_j)g(p_i)−f(p_i)g(p_j)

for the proposed earlier i and later j. The pair pencil center is the projective point O at the intersection of f=0 and g=0, and the above numerator, up to one common nonzero factor, is the homogeneous oriented pair-line form evaluated at O. This follows from the cross-product determinant identity; changing the homogeneous sign of O allows either common convention. Thus there must exist O∈R³ making all oriented earlier-later pair-line forms strictly positive. This includes centers at infinity (gives ordinary affine projections).

The pair-line homogeneous form is L_ij=(y_i−y_j, x_j−x_i, x_i y_j−y_i x_j). Three of the required oriented pairs are (0,5), (4,1), (2,3), and here

    L_05=(-25,5,0), L_41=(15,-3,-12), L_23=(-5,1,6),
    L_05+5L_41+10L_23=0.

This positive dependence forbids strict simultaneous positivity or negativity at any O. Thus this real order is a separating sweep not obtainable from any one such projective chart. We do not claim that six is minimal for this particular strict-inclusion phenomenon.

## 6. Admissible pair clocks: the exact combinatorial substitute for slope sorting

A monotone four-point order-type sign table is a classical 3-signotope. The established correspondence with admissible orders of pairs gives a total order L of all unordered edge pairs such that for i<j<k

    ij < ik < jk  in L if [i,j,k]=+,
    jk < ik < ij  in L if [i,j,k]=−.                       (2)

This is the rank-three case of the higher-Bruhat consistency theorem, not a new result here. See G. M. Ziegler, *Higher Bruhat orders and cyclic hyperplane arrangements*, Topology 32 (1993), 259–279; S. Felsner and H. Weil, *A Theorem on Higher Bruhat Orders*, and *Sweeps, arrangements and signotopes*, Discrete Applied Mathematics 109 (2001), 67–94. The explicit admissible/consistent inversion formulation is reviewed in the authors' paper https://link.springer.com/content/pdf/10.1007/PL00009485.pdf (PDF p.2); Felsner's own text https://page.math.tu-berlin.de/~felsner/Buch/gga-book.pdf, Theorem 6.16, Proposition 6.19 and its p.118 proof, gives the monotone 3-signotope to allowable sequence construction. The sign convention can be reversed by reversing L.

Take distinct increasing clock positions in one half-period for the edges oriented from smaller to larger sweep index, then put the reverse-directed events exactly half a period later. The induced cyclic order of **all directed incident edge events at every fixed vertex** is the actual angular cyclic order of the real oriented edge vectors. To see this, the sweep supplies a line through that vertex strictly separating all earlier from all later points: interpolate its two consecutive separating forms at the crossing. Therefore the forward-oriented vectors of every edge incident to that vertex all lie in one open semicircle (earlier incoming vectors and later outgoing vectors point to the same side of the normal). Their angular order in that semicircle is determined by the sign of the cross product of any pair of such vectors. For any 3 ordered vertices this agrees exactly with (2), whether the common vertex is first, middle or last. The backward vectors are their antipodes. Consequently the abstract schedule has exactly the true cyclic order at each vertex. It need not realize real slope comparisons for edges with no common endpoint.

Positive chain paths use strictly increasing packet-event order, and reverse-direction negative-chain paths do likewise in the second half-period. This follows from (2) for successive incident edges. Therefore the periodic coordinate scan in the repository README, which only propagates along edges of a single such path and compares its two endpoint ranks, applies unchanged using this abstract clock and the actual convex-chain identity of §3. Distinct pair positions can replace parallel ties without consequence because disjoint events do not interact immediately.

## 7. New full-sweep winding invariance

For an oriented edge e=(p,q), write −e=(q,p). Let θ_e be its actual angular time on the unit circle R/Z, and τ_e its admissible clock time of §6. Both clocks have the antipodal property θ_(−e)=θ_e+1/2 and τ_(−e)=τ_e+1/2 modulo 1. If distinct edge vectors at unrelated vertices happen parallel, θ can have ties; no two distinct non-antipodal incident rays have a tie by GP.

For two unequal directed events incident at a vertex, let Δ_θ(e,f) and Δ_τ(e,f) be their respective positive forward circular time differences in (0,1), with antipodal value 1/2. For a closed walk W=e_1,...,e_l of directed stock edges, successive edges meet head-to-tail and cannot be the exact same directed edge, and we define q_θ(W)=Σ Δ_θ(e_j,e_(j+1)) and the analogous q_τ, cyclically. Each is a positive integer, since the underlying clocks close modulo one. They count the minimally increasing scans needed along this walk, not the signed small-angle rotation number; right turns can use more than half a circle.

At each vertex p, since its incident cyclic orders coincide and are antipodally symmetric, choose an increasing degree-one piecewise linear homeomorphism g_p of the real angular lift carrying the actual incident event phases to their τ phases, and respecting g_p(t+1/2)=g_p(t)+1/2. Such a map is obtained by matching the cyclically ordered antipodal lists and linearly interpolating between their entries over one half period, then extending by period and half-turn. Put

    h_p(e)=g_p(θ_e)-θ_e

using any real representative θ_e; by degree one this is independent of its integer lift. We have h_p(−e)=h_p(e). For any local directed event pair e,f the forward timing difference obeys exactly

    Δ_τ(e,f)−Δ_θ(e,f)=h_p(f)−h_p(e),                       (3)

because apply g_p to the forward lift of f relative to e; monotonicity preserves the chosen forward interval.

Define an edge function

    ω_pq=h_p(pq)−h_q(pq).

It is antisymmetric under orientation reversal, by the half-turn identity. The difference of its two local lifts is an integer because both g_p and g_q map the shared θ event to the same abstract τ phase. More importantly summing (3) at the successive vertices of any closed walk gives

    q_τ(W)−q_θ(W)=Σ_(p→q in W) ω_pq.                     (4)

For every noncollinear triangle traversed in counterclockwise order, each directed turn has positive cross product, hence each forward difference is strictly below 1/2 in both clocks: the actual half-turn order is preserved locally. Their three positive differences have integer sum less than 3/2, thus sum 1. Clockwise traversal instead has all three differences strictly between 1/2 and 1, hence integer sum 2. Therefore q_τ=q_θ on every oriented triangle. By (4), ω_pq+ω_qr+ω_rp=0 on every such triangle. On the complete graph this means ω is a coboundary: fix a base vertex o, and set b_p=ω_op (b_o=0); then ω_pq=b_q−b_p directly from the triangle involving o. This telescopes around **every** closed walk, including repetitions and backtracks. We obtain

    q_τ(W)=q_θ(W) for all directed closed walks.           (5)

This holds for **any** separating sweep and any admissible packet order, not merely genuinely projective or rotating projections.

To relate (5) to the periodic potential system, use the repository notation

    U_ij ≤ b_j−a_i ≤ K−C_ij  (i≤j).

These are difference constraints on cut-0 and cut-1/2 copies of the vertices. A forward half-period path from i to j has maximum length U_ij, a reverse half-period path from j to i maximum C_ij; the zero-length path is allowed at a stationary vertex. Thus feasible potentials bound the total number of traversals along every closed walk W by K q(W): place the walk at minimally increasing event times over q(W) periods, insert waits at the cuts, and telescope each half-period bound. Cyclically cut the times at the period boundary so the first and last states agree after q(W) turns.

Conversely a positive-weight difference-constraint cycle alternates such half-period arcs. Choose maximizing paths for each arc, including stationary waits. If it has q' full periods the concatenation is a closed directed walk with more than q'K traversals; its minimal winding q(W) is at most q', since one can omit idle full rotations between consecutive traversals. Hence it violates l(W)≤Kq(W). If there are no positive-weight cycles then the usual longest-path potential from a new common source is feasible. We conclude that period-K feasibility is exactly absence of such a violating walk, depending by (5) only on the stock's actual angular winding data, not any of the broad sweep orders.

Finally if u_j=max_i U_ij and v_j=max_i C_ij satisfy u_j+v_j≤K at every j, choosing a_i=0 and b_j=u_j directly satisfies this potential system. Thus a genuine angular winding obstruction rules out **every** separating sweep with the terminal short-rank property. This is a no-repair theorem for that particular sufficient shortcut; it does not rule out other ES arguments or substock slack mixtures with varying selected endpoints.

## 8. Exact minimal terminal-rank counterexample and full sweep counts

The existing repository six-point example

    (0,−3),(1,3),(2,1),(3,−2),(4,−2),(5,−3)

has K=4 and the directed closed walk (one-based indices)

    2,3,5,6,5,4,1,4,3,2

with nine traversals and actual winding two. These are checked by exact area signs, longest endpoint-chain DP or convex hull enumeration, and circular event-order descents. The inequality 9>2·4 and §7 prove no separating sweep has all terminal ranks short. Thus this real obstruction to the shortcut holds beyond a fixed projection.

The native check.py independently enumerates every strict halfplane range and all sweep orders by the DAG above, with exact incremental terminal-chain arithmetic. A prefix with a long terminal rank can be pruned: extending it does not alter the earlier vertex's terminal ranks, since they only involve previous points. It confirms:

| actual stock | K | ranges | all complete sweeps | short-rank complete sweeps |
|---:|---:|---:|---:|---:|
| 6 | 4 | 32 | 36 | 0 |
| 16 (repository verify_shortcuts.py) | 5 | 242 | 13,874 | 0 |
| 32 (repository binary.py) | 6 | 994 | 128,199,096 | 0 |

The path count is exact including pruned descendants; the search explores all prefixes that could still be eligible and rejects a prefix only by its actual rank violation. K and GP of these stocks are verified independently. The two larger stocks meet the known extremal sizes 2^(K−1), and are not ES counterexamples.

For n≤5, check.py directly enumerates all sign functions on ordered triples and tests the four-point condition. There are respectively 1,1,2,8,62 such tables. For each, try all permutations preserving the four-point condition (thus, on actual stock tables, precisely the separating sweep orders by §2), and evaluate actual chain ranks combinatorially. Each table has a permutation retaining its original fixed-end K and giving u_j+v_j≤K at all terminals. In particular every real GP stock of these sizes has such a sweep, since its ordinary projection table is among those enumerated and §3 identifies K. Hence n=6 is the exact least obstruction size for this shortcut.

The checker additionally constructs admissible edge orders by topologically sorting the packet constraints (2) on all six-point sweeps and representative larger-stock sweeps, verifies actual cyclic orders at all vertices and equality of winding under test walks, and checks the exact three-line dependence §5. The topological-sort theorem and winding invariance are analytic/combinatorial proofs above, not inferred from finite samples; the small-n extremal statement is the finite exhaustive part.

Replaying python check.py produces results.txt. The large-stock rank count deliberately does not re-enumerate 128 million full orders individually: its pruning is the rigorous prefix criterion above and the independent DAG path count proves the reported total number of full sweeps.
