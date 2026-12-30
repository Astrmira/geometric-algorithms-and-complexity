# Convex-envelope contact rank for integer gradients, and a recursive two-terminal additive response certificate

Independent pure abstract mathematics. We connect exact integer gradient geometry with convex minorants and the rank of noncontact coordinates. This gives a deterministic additive certificate sharper than charging all individual envelope gaps, and a two-terminal composition algorithm whose compressed convex profiles remain polynomial even when the exact interval response has exponentially many runs. All hypotheses and error terms are explicit. There is no assertion that the measured additive error is universally small.

## 1. Model and the two-error convex response certificate

Let G have oriented cost edges e=(u,v), integer potentials φ, and actual separable cost f_e(d_e) at d_e=φ_v−φ_u in a finite integer hard interval I_e=[l_e,u_e]∩Z. Costs are nonnegative integers. Multiple physical edges may be kept distinct; orientation reversal reflects intervals and cost functions. Any desired terminal-difference equalities φ_j−φ_i=t_ij have integer constants and are hard constraints, not paid costs. We allow these to connect different original components; use the connected components of the support graph with these extra fixed-difference edges included. Anchor one potential to zero per such component. Translation leaves all costs/equalities unchanged. A loop cost has fixed difference 0 and can be tested/charged or left in the model.

For an explicitly given constant-cost interval piece list f on a finite integer interval I, its lower convex envelope g is the greatest real convex function on the real interval [l,u] lying below every input integer value. Its graph is the lower hull of points (d,f(d)); it is obtained using only the two integer endpoints of each constant-cost piece, since the other points of that piece lie on their connecting horizontal segment. All true hull knots (endpoints and strict slope changes) are integer positions and have actual f(d)=g(d); verify this directly from hull vertices. A singleton domain has one knot and no segments. The maximal error δ=max_{d∈I}(f(d)−g(d)) is computed exactly: intersect every original piece and each affine hull segment and take the larger value at the two integer endpoints of their nonempty overlap. All arithmetic is rational, including slopes/gaps. This is standard elementary convex hull construction.

A generalized response certificate for an actual two-terminal region (or a single edge) consists of:

* a finite attainable integer difference interval I and a convex piecewise-affine lower function g on its real interval, with integer-position knots;
* a deterministic backfill procedure which, for every integer d∈I, returns an actual feasible region word of cost c(d)≥F(d)≥g(d), where F(d) is the region optimum;
* rational 0≤α≤β such that c(d)−g(d)≤α at every knot of g, and c(d)−g(d)≤β at every integer d∈I.

The bounds are for this actual backfill procedure, not merely for the unknown true optimum. They can be certified by structural theorems; finite knot values can be measured by exact backfill queries. An explicit edge with its exact hull has α=0 and β=δ. The full true F need not have a small piece representation in a generalized certified region.

Such a certificate also proves a convex-envelope sandwich on the real domain:

    g ≤ co(F) ≤ g+α.

Indeed the first inequality follows from convex lower validity, and on each g segment, convex interpolation of the actual knot witnesses bounds co(F) from above by g+α. If α=0, g is the exact convex envelope of F, despite potentially complicated integer behavior between its knots. Even when α>0, the pointwise feasible oracle gives additive β relative to a rigorous lower bound. A measured α>0 for one oracle does not disprove that g may be the true envelope; the oracle might have missed exact contacts.

For a macro graph of regions, assume interiors of different regions are disjoint from each other and from all other public macro vertices, that a region meets the rest only through its two actual terminals, and that every original constraint/cost belongs to exactly one region or is an explicit macro constraint. Then region responses may be used independently on their macro edge differences and backfilled by integer translation to matching terminal potentials. This is a verified gluing hypothesis; it is not inferred from a scalar cost list alone.

## 2. Exact convex relaxation and integral active-segment vertex

Consider the convex surrogate

    L = min_{feasible real potentials} sum_e g_e(d_e),

subject to all actual edge hard difference intervals and fixed integer terminal differences. This is a lower bound for the true integer optimum. Check feasibility by the ordinary negative-cycle difference-constraint test; feasible integer potentials exist whenever feasible real potentials do. One proof is shortest paths from a super-source with integer arc bounds. If infeasible, the hard constraints alone settle the instance.

The convex minimization is an exact rational LP of polynomial size in the supplied hull piece counts and input bits. For each edge, write d_e=l_e+sum_j t_ej, 0≤t_ej≤length_j, using its ordered affine segment lengths and nondecreasing slopes s_ej. Minimize g_e(l_e)+sum_j s_ej t_ej. At fixed d_e the cheapest such fill uses slopes in nondecreasing order, so this LP represents exactly g_e(d_e) (equal slopes are immaterial). Add actual gradient equations and fixed hard equalities. All finite endpoints, lengths and slopes have polynomial bit encodings. Anchoring one vertex per connected support component (including pin edges) bounds all potentials, by finite path difference bounds. There is an optimal rational solution d*.

For each edge choose one closed affine segment interval [a_e,b_e] of g_e containing d*_e. If d*_e is a knot one may use the singleton [d*_e,d*_e]. Every a_e,b_e is an integer knot; g_e is affine on this entire interval. Restrict the potential polytope to these smaller ACTUAL difference intervals and the same fixed terminal equalities. Its linear objective sum_e g_e(d_e) is exactly the original convex objective on this box. The chosen d* is feasible and globally optimal, hence the restricted linear optimum is still L. Select a vertex of its optimal face (e.g. sequential lexicographic coordinate minimizations within the optimal face, until a unique potential point is obtained). This uses a polynomial number of exact rational LPs. A vertex of an optimal face is a vertex of the whole restricted polytope.

Every such vertex has INTEGER potentials. Here is a direct proof, without relying on integrality of arbitrary convex minimizers. Form the graph of tight cost-edge bounds d_e=a_e or b_e, and include all fixed terminal-difference edges. If it fails to connect some connected component of the full support graph, choose a tight subcomponent not containing that full component's anchor. Shift every potential of this subcomponent by ±ε. All crossing cost edges are strictly interior to their selected intervals, so sufficiently small ε in both directions preserves their constraints; no fixed pin crosses; anchor constraints hold. This contradicts being a vertex. Therefore the tight edges plus pin edges span every full connected component. Along a tight spanning tree each potential difference is an integer endpoint or integer pin constant, so the anchored potentials are integers. This also proves vertex integrality for arbitrary integral difference boxes of this form.

The output integral gradient d has convex surrogate value EXACTLY L. We do not round arbitrary real minimizers, and do not incorrectly assume every convex optimal point is integral.

## 3. Contact-rank and cographic additive bound

Construct a cycle matrix for the combined support graph of all cost edges and all fixed terminal-difference edges: choose a spanning forest, and for each nonforest edge include the signed fundamental cycle relation, enforcing the sum of differences around that cycle is zero. Substitute the fixed pin values into these equations, leaving

    A d = b

on the cost differences. The equations are exact: satisfying all fundamental cycles permits integrating edge differences along a spanning forest to obtain potentials, and all additional edges then agree. Redundant rows (including pin-only rows whose consistency is checked by feasibility) may be removed. Therefore ker A consists exactly of cost-difference variations from real gradients which preserve all pinned differences. Its rank is measured, not assumed small. Anchoring fixes the irrelevant component translations.

For the vertex d of Section 2, let J be the set of edges strictly interior to their selected hull segment intervals. All other edges are at actual g knots. The columns of A indexed by J are linearly independent. Otherwise some nonzero real z supported on J satisfies Az=0; the two sufficiently small perturbations d±εz stay within the selected box and the gradient affine constraints. Their anchored gradient potentials are distinct and feasible, contradicting vertex optimality geometry. The graph connectivity proof below gives the same conclusion without explicit matrix computation.

The actual backfill in each region costs at most g_e(d_e)+α_e when at a knot, and at most g_e(d_e)+β_e otherwise. Set w_e=β_e−α_e≥0. Then actual total cost C satisfies

    L ≤ OPT ≤ C ≤ L + sum_e α_e + sum_{e∈J} w_e.

In particular, if

    W_A = maximum total w-weight of an independent column set of A,

then the deterministic additive certificate is

    C−OPT ≤ sum_e α_e + W_A.

W_A is computable by the usual greedy algorithm for a weighted linear matroid; nonnegative weights and independence are sufficient. It is at most the sum of the rank(A) largest w_e. A posteriori actual C−L is an even sharper certified gap. For explicit exact leaf hulls, α_e=0 and β_e=δ_e, so the bound charges only a column-independent bank of possible noncontact errors rather than all edge gaps. One can tighten each w using the selected segment's own actual maximal error when that is known, with corresponding valid knot/interior bounds.

There is an exact graph formula for W_A. Let H consist of cost support edges together with fixed terminal-difference pin edges. For a cost-edge set S, the A columns S are independent iff deleting S from H does not disconnect any original full component. In one direction, if H−S remains connected in each full component, any gradient variation supported on S vanishes on all retained cost and pin edges; its potentials are constant on every full component, hence the variation is zero everywhere. Conversely if H−S splits a full component, assign distinct constant potential shifts to its retained subcomponents. All retained cost and pin variations vanish; some deleted cost edge crosses the split (because the full component was connected), so the nonzero resulting variation is supported on S and satisfies Az=0. This proves the equivalence over the reals.

Contract all pin edges for connectivity purposes only, regardless of their actual nonzero difference constants; those constants remain enforced in the optimization. Keep distinct cost edges and loops in the contracted multigraph H/P. Each independent deletion set S has complement containing a spanning forest of this contracted graph, and conversely the complement of any spanning forest is an independent deletion set. Since all w≥0, the maximum removable weight is exactly

    W_A = sum_e w_e − min_{spanning forest T of H/P} sum_{e∈T} w_e.

Take a spanning tree within each nontrivial full contracted component; isolated vertices need no edge. Loops are never in the forest and may be deleted, consistent with their zero connectivity contribution. Parallel edges are ordinary distinct choices in the forest. The minimum forest is computed by standard weighted spanning-tree algorithms. No claim is made that contracting pins identifies their actual potential values! It is only the connectivity of variations that is contracted.

Equivalently, the tight knot edges at the selected integer vertex plus pins contain a spanning forest, by Section 2. This directly yields the same additive bound: one need not charge interior error on at least that contact forest.

For a tree with no fixed nonlocal difference, W_A=0, as every cost edge is needed in its spanning forest; independent differences can all attain exact leaf minima. For a path whose two terminal potentials have a fixed difference, identify its endpoints in the connectivity contraction. The resulting cycle's maximum independent deletion weight is max_e w_e (the cheapest spanning tree omits a largest-weight edge). This recovers the rank-one series behavior, even for highly nonconvex edge costs. If all differences on a graph are fixed by pins, every remaining cost edge is a loop in the contracted graph and the full possible error may be charged; there is no artificial guarantee.

The result applies also to certified macro response regions from Section 1. Exact original leaf piece lists are not required for the final graph-level bound when verified region lower functions and actual knot/interior backfill guarantees are supplied. In particular, if a complex region can be replaced by one certified two-terminal edge, the rank is that of the macro interaction graph, not its many private internal cycles.

## 4. Exact convex-envelope series law

Take two or more independent two-terminal responses F_i (hard domains finite integer intervals), connected in series. Define for integer d the exact response

    F(d)=min_{sum_i d_i=d} sum_i F_i(d_i).

For real d on the attainable real interval, let g_i=co(F_i), and

    G(d)=min_{sum_i x_i=d, x_i real in I_i} sum_i g_i(x_i).

Then EXACTLY co(F)=G.

Proof of one inequality: G is convex by the definition of infimal convolution on convex compact intervals, and for any integer difference splitting it is no greater than the corresponding original cost, so G≤F on integers, implying G≤co(F). For the reverse, take a minimizing real split x_i. Each lower hull value g_i(x_i) is the convex interpolation of at most two actual integer contact points of F_i (or one point), with mean x_i. Choose independent finite random integer values X_i using these distributions. Their sum D is integer with mean d. Pointwise F(D)≤sum_i F_i(X_i). Jensen's inequality for the convex lower hull gives

    co(F)(d) ≤ E[co(F)(D)] ≤ E[F(D)] ≤ sum_i g_i(x_i)=G(d).

No assertion is made that the integer exact response F itself equals G.

The new convex profile G is computed directly by sorting/merging the child slope segments, starting at sum of child minimum-coordinate endpoints. Fill the cheapest available slope length first; since each child's slopes are nondecreasing, tie order by child and then by its segment index can be made consistent with filling earlier segments first. Accumulate equal slopes into one parent segment. This is the resource-allocation proof of exact infimal convolution. Its number of segments is at most the sum of child segment counts, and every parent knot is at an integer total (integer lengths). At a true parent knot, all slope groups up to that knot are fully consumed; thus every child is at its own knot. For any integer d, stopping the fill at total d requires at most ONE partially consumed child segment under the fixed order; all other child coordinates are knots, and every allocated coordinate is integer. Consequently the series response has a constructive feasible backfill with additive gap at most max_i δ_i if each child has exact envelope contacts and a uniform δ_i backfill bound. In general, the two-error version is below.

This gives a polynomial-size exact convex envelope even if the exact integer response has exponentially many wells.

## 5. Parallel hull criterion and measured knot gap

For responses F_1,F_2 on finite integer intervals with nonempty common interval I, the exact parallel response is F=F_1+F_2 on I. Let g_i=co(F_i) on its full domain, restrict to I, and define H=g_1+g_2. It is a convex lower minorant of F, so H≤co(F). Its strict knots are the union of child strict knots inside I plus both common interval endpoints (duplicate/singleton cases understood). Convex slopes cannot cancel strict upward changes. All these knots are integer.

Exact equality co(F)=H holds if and only if at EVERY true knot d of H (including the endpoints)

    F_1(d)=g_1(d) and F_2(d)=g_2(d).

Sufficiency: both terms contact there, so the convex hull of F is at most the affine interpolation through those actual knot costs, which is H on each segment; the opposite inequality already holds. Necessity: if H is the exact hull, each strict hull bend and each domain endpoint is an actual hull vertex of the finite integer point set, and hence contacts F. Since each original term has nonnegative gap from g_i, total contact requires both contacts. One may also prove necessity by a strict Jensen inequality for any nontrivial mixture crossing a strict bend.

More generally, let γ be the largest total true gap F_1(d)+F_2(d)−H(d) at these knots. Then

    0 ≤ co(F)(x)−H(x) ≤ γ

throughout the real common interval, by interpolating actual knot values. Feasible actual child witnesses at each knot give a possibly larger but certified upper bound on γ; true exact child-value queries are not assumed easy. If these witnesses all attain H, equality of hulls is certified. If some witness costs more, equality might still hold via an alternative better witness: do not infer noncontact from an unsuccessful oracle query.

A strict simple example, all original edges quasiconvex: take three parallel paths of length two, each second edge hard difference 0 cost 0, distinct internal vertices. The first edge of each path has hard [0,2] and unit cost except at its respective desired singleton 0,2,1. The first two paths in parallel give response (1,2,1) at d=0,1,2, exact hull (1,1,1). The third path gives (1,0,1), already convex. Their parallel hull sum is (2,1,2), while actual total response is (2,2,2), with constant true hull 2. At the middle knot contact fails and γ=1. Thus parallel composition genuinely need not commute with exact convexification, even from original unit-window factors. The example is a simple TTSP graph, not just abstract incompatible functions.

## 6. Deterministic recursive additive certificate for verified TTSP decomposition

A verified two-terminal series-parallel decomposition has disjoint child interiors and disjoint original edge cost sets, identifying one terminal at series joins and both terminals at parallel joins. Its hard attainable difference interval is recursively the sum or intersection (or empty/infeasible). For simple translation-invariant edge inputs with constant-size or arbitrary finite piece lists, build the two-error certificate from Section 1 at each node. All g functions are convex lower bounds, not necessarily exact hulls; their integer knots remain genuine positions because of the operations below.

Leaf: compute true g and exact δ; deterministic backfill sets its difference, α=0, β=δ.

Series node: combine child g_i by convex infimal convolution, as in Section 4; this is still a convex lower bound on the actual response even if some child g_i is only a lower bound. For any requested integer d, perform fixed slope-order optimal allocation, then call each child backfill once at its allocated integer difference, translating at the shared terminals. The surrogate objective equals the child g sum exactly. At any parent knot all children are at their knots; at an arbitrary integer difference at most one child is inside one affine segment. Thus

    α_parent ≤ sum_i α_i,
    β_parent = sum_i α_i + max_i (β_i−α_i)

is a valid pair of bounds. Compute α_parent more tightly as the MAX of actual backfill error at every parent knot, using this SAME deterministic backfill procedure. All errors are nonnegative and the measured α_parent is at most the displayed inherited bound, hence at most β_parent. A parent contact measurement may thus nullify a conservative inherited knot error. The stated β remains an upper bound at all other integer values even after measuring a smaller knot α.

Parallel node: add and restrict child g_i to the common hard interval, and backfill both actual children at the same requested integer difference. Always have lower validity and

    β_parent = sum_i β_i.

At every parent knot evaluate this actual backfill, and set α_parent to their maximum certified error. It is no larger than β_parent, and may be much smaller. If α_parent=0, the exact parent convex hull is certified by Section 1; otherwise the hull lies between g and g+α_parent. Unlike exact interval response, no multiplication of all child value pieces is necessary for this additive certificate.

At each node, g segment count is at most the sum of its child segment counts: series merges slope lengths, parallel uses the union of restricted breakpoints (restriction cannot increase segment count). Singleton domains have one knot and no segment. Therefore every profile has at most one plus the sum of the original hull segment counts in its subtree. The entire set of construction profiles is polynomial in input piece description. A backfill query follows the decomposition tree once, performing scalar slope allocation or same-difference recursion; every node uses a stored polynomial-size convex profile. Querying all knots when constructing every node is hence polynomially many exact arithmetic operations and actual feasible backfills. No query calls an exact nonconvex optimizer. Integer endpoint magnitudes are bounded by sums of original magnitudes through the decomposition. Rational slope values at parallel joins sum previous rational slopes and the number of slopes does not multiply; bit lengths of all intermediate arithmetic remain polynomial (more directly: every surrogate is the exact cost response of the same LP with original leaf hull pieces and integer difference bounds, so finite rational knot values evaluated by these fills are sums of original affine costs at integer increments with polynomial input denominator bit sum). All measured knot errors and β recurrences are exact rational arithmetic. This is bit-polynomial, not iteration over numeric difference widths.

The resulting oracle for any chosen hard terminal difference d returns an actual word and verifies cost ≤g(d)+β where g(d) is a lower bound on the true optimum. If the terminal difference is free, minimize g over its interval; a knot attains the minimum, and direct backfill there has error at most α. Any fixed integer terminal constraint can be checked for hard feasibility. The method is only an additive solver when the measured β (or actual returned gap) is suitably small for the desired tolerance. No universal favorable error rate is asserted.

The macro graph theorem of Sections 2–3 can then coordinate many such verified TTSP regions globally: use their g,α,β, independent actual terminal backfills, and charge the extra β−α only on a cographic independent bank, plus the sum of knot errors. This is an exact compositional guarantee, not a heuristic about typical regions.

## 7. Strict exponential-response but small-envelope-gap control

Take the same simple TTSP diamond chain used in the earlier interval-response obstruction. Stage i consists of two disjoint length-two parallel paths, each second edge hard [0,0] cost 0, first edge hard [0,a_i], with one unit-window desired {0}, the other {a_i}; a_i≥2. The stage exact cost is 1 at d=0,a_i and 2 at each interior integer. Its exact convex hull is constant 1, its contact error α=0, actual uniform envelope gap β=1. These values are explicit, so each stage can be used as a certified macro response. Alternatively the basic leaf recursion above verifies its knot error 0 and gives β≤2−2/a_i<2; since stage g is an integer constant and actual costs integers, the actual gap ≤1.

For n such macro stages in series, the exact convex envelope is constant n on [0,sum a_i], with exact contact endpoints. The series certificate has α=0, β≤1, independent of n. For every specified feasible integer total d, greedily fill a prefix of stages to their positive endpoints, one stage possibly to an interior value, and the rest to 0. The actual cost is at most n+1. It is exactly n iff d is a subset sum of the a_i; otherwise the optimum is n+1. We do not decide the subset-sum equality by the additive procedure.

When a_i=2·3^(i−1), the minimum-budget exact sublevel consists of 2^n isolated integer subset sums, so exponential exact interval piece counts coexist with a constant one-unit additive error and a one-segment convex response. This is a strict mathematical separation, not merely a measured small example. At the macro level the fixed terminal difference has rank-one allocation constraint, exactly explaining why only one stage's noncontact gap is paid. At the uncontracted physical graph level there are many cycles and the raw edge error rank bound may be weaker; the verified two-terminal macro response is what supplies the stronger representation.

Conversely the strict parallel example in Section 5 shows there is no general equality of leaf-wise convex relaxation with the exact hull. The cographic error bank may have large rank and weight, and repeated incompatible parallel joins may create large measured α or β. Our results establish precise, computable structural/additive certificates, not exact solvability of general interval responses or a generic approximation scheme.
