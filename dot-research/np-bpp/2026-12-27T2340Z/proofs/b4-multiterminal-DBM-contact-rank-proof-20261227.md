# Multi-terminal convexification with integer difference cells: contact-face rank, independent-group error, and bounded exact exceptions

Independent abstract mathematics. This extends the scalar convex-envelope contact-rank theorem to genuinely multi-terminal region responses. The central additional hypothesis is that active affine cells of the supplied convex lower functions are integral difference-bound zones. We give exact verification of this hypothesis, a measured additive certificate using independent region groups, and finite exact branching on exceptional regions. A strict actual gradient region with only original quasiconvex unit-window costs shows why the cell hypothesis cannot simply be omitted. No general tractability, small error, or existence of such charts is claimed.

## 1. Actual region model and local response certificates

A finite public vertex set V carries integer potentials p_v. The full abstract instance is decomposed into regions indexed by i. Region i has a nonempty set B_i⊂V of distinct actual terminals, and internal variables/vertices not shared with any other region or with the public vertices outside B_i. Every original cost/constraint occurs in exactly one region or is an explicit public hard terminal-difference equality. Region interiors meet only their own terminals. Translation by a common integer constant of all region potentials preserves its own constraints and costs. Thus choose a distinguished terminal a_i∈B_i and use the coordinate vector

    z_i=(p_v−p_{a_i})_{v∈B_i\{a_i}} ∈ Z^{d_i},   d_i=|B_i|−1.

Use z_{i,a_i}=0 when writing all terminal differences. A singleton boundary has d_i=0 and no varying coordinate. Region i's actual response F_i(z_i) is its minimum feasible original cost at those actual terminal differences. The local hard feasible boundary domain is assumed to be exactly the integer points of a nonempty bounded integer difference-bound zone Q_i in the relative coordinates. In a region defined by finite integer difference intervals, such a projected domain follows from shortest-path closure and exact integer extension, as proved in the preceding boundary-zone theorem. For other supplied response charts this exact domain/backfill property is an assumption, not an inference. Costs in a global assignment are the sum of original region costs. Additional public hard equalities p_v−p_u=t have integer t, and are not paid costs.

For a certified good region we have:

1. A convex piecewise-affine rational function g_i≤F_i on every integer point of Q_i, given as a finite maximum of rational affine functions on the real polytope Q_i. Its active cells C_{i,j} (the domains where one listed affine function equals g_i) cover Q_i. Every nonempty such cell used here is an integer difference-bound zone in the SAME local terminal-relative coordinates: constraints are z_{i,v}−z_{i,u}≤b with integer b, including u or v equal to the local anchor with value 0. Cells may be lower-dimensional or singletons.
2. An actual feasible backfill procedure for every integer z_i∈Q_i, returning original cost c_i(z_i)≥F_i(z_i)≥g_i(z_i). Its output is invariant under translating all actual terminals and internal potentials together.
3. Rational 0≤α_i≤β_i such that the SAME procedure has gap c_i(z_i)−g_i(z_i)≤α_i at every vertex of every declared active cell, and ≤β_i at every integer z_i∈Q_i. We may use uniform region bounds; later choose cell-specific bounds if certified. These are measured or rigorously supplied guarantees about actual feasible witnesses, not unsupported envelope identities.

For an explicit exact convex hull g_i=co(F_i) of the finite integer point costs, every vertex of a true active affine cell is an actual exact contact point. Proof: a listed supporting affine h≤g_i≤F_i everywhere; on its contact cell C={g_i=h}, each point is a convex combination of actual integer cost points realizing the lower hull. Equality to h forces each positively weighted point to have F_i=h=g_i, because their individual excesses over h are nonnegative and their weighted sum is zero. Thus C is exactly the convex hull of such actual contact points, whose vertices are actual integer contacts. This argument is for the full active domain of a supporting affine function, not arbitrary further subdivisions. A subdivision may introduce noncontact vertices. Even when exact contacts exist, the actual oracle must return their exact witnesses to use α_i=0. Otherwise α_i is the bound for the actual backfill supplied, and may be positive.

All local response certificates are assumed available or mechanically verified. The theorem does not claim that arbitrary region responses admit small g representations, integer DBM active cells, or a good backfill oracle.

## 2. Complete verification of an integer difference cell

Here is a direct exact acquisition test for the geometric cell hypothesis when the rational lower function and hard domain are given explicitly. A nonempty active cell of affine form h_j is

    C = Q_i ∩ {h_j(z)≥h_l(z) for every listed l}.

This is a bounded rational polytope. Test emptiness by exact linear programming, discarding empty cells. For every pair of actual terminal positions u,v (including the anchor at 0), compute the minimum and maximum of z_v−z_u over C by rational LP. If any bound is noninteger, C cannot be an integer difference-bound zone: a bounded integer difference-constraint polytope is integral (see Section 4), hence every integer linear form has integer extremes.

If all extrema are integer, build Z from precisely these pairwise min/max bounds. Necessarily C⊂Z. Check Z⊂C by maximizing each original defining inequality of C over Z (ordinary exact LP or difference-bound optimization). Equality holds iff every defining inequality is respected. Hence this is a complete polynomial-time test for equality of this supplied bounded rational cell to some integer difference-bound zone in the actual terminal coordinates. Indeed any such zone is equal to its strongest attainable pairwise bounds. Empty, lower-dimensional and singleton cells are covered. No rescaling or rotation of physical terminal coordinates is used.

The backfill error at cell vertices can be explicitly checked for a fixed small boundary by enumerating all vertices of a bounded cell (choose independent tight inequalities, solve, and verify), as there are only O(|B_i|²) relevant pair constraints. This may be exponential in boundary size; the theorem permits separately certified α_i. A uniform β_i still needs an actual valid oracle bound on all integer points, not just vertex checks.

## 3. Actual coupling and its rank

Stack all local coordinate blocks into z=(z_i), of total dimension

    D = sum_i d_i.

The actual global coordinate relation is z=T p, where each row of T is the oriented difference p_v−p_{a_i}. Public pin equalities are Pp=t. Check pin consistency; if inconsistent the hard instance is infeasible. Using rational Gaussian elimination, choose p_0 satisfying the pins, and a basis of ker P. The feasible real local-coordinate affine space is exactly z_0+T ker P, z_0=T p_0. Choose independent rows A spanning its rational annihilator and set b=A z_0. Then

    A z=b

is precisely the actual coupling of region-relative coordinates with all public pins. Necessity and sufficiency are linear algebra, not relaxation: any z satisfying this equation lies in z_0+T ker P and so has an actual public real potential preimage respecting Pp=t. Denote r=rank A.

There is a graph count for this rank. On V put one oriented star edge a_i→v for every coordinate z_{i,v}, with distinct copies when different regions have the same pair. Add the public fixed-difference edges for pins. Let c be the number of connected components of this full star-plus-pin support graph, including isolated vertices. Let κ be the number of connected components of the pin-only graph on V. Homogeneous pin-preserving variation potentials are exactly constants on each pin-only component, so have dimension κ. The kernel of their map to all local star differences consists exactly of constants on each full component, dimension c. Thus

    dim(T ker P)=κ−c,     r=D−(κ−c).

This holds for redundant pins, parallel star edges, and isolated vertices; a contradictory pin constant is checked separately. The pin contraction here concerns homogeneous variations, not identifying their actual fixed potential offsets. Anchor one vertex per full component to zero. With pins and these anchors fixed, the real potential preimage of z is unique: two preimages differ by a variation with every star and pin difference zero, hence are equal after anchors. Thus z and anchored feasible p describe the same affine degrees of freedom. Every public relative constraint beyond the specified actual differences would need separate treatment; it is not hidden in this count.

## 4. Exact convex relaxation and integral active-cell vertex

Minimize the convex surrogate

    L = min_{public real potentials p} sum_i g_i(T_i p),

subject to all hard domains T_i p∈Q_i and all public pins. This is an exact rational LP with one epigraph variable per region and inequalities for its listed affine forms. It is a lower bound for the true integer optimum. All actual hard domains are integer difference-bound zones, so substitution into public coordinates gives actual public difference inequalities; together with pins they can be checked for feasibility. Anchoring one vertex per full support component bounds every public coordinate because all local relative domains are bounded and pin differences fixed. Thus an optimal real solution exists when feasible. Standard exact rational LP time is polynomial in the explicit input representation.

At an optimal p*, choose one active cell C_i containing its local value T_i p*. On the product of these cells, the objective is affine. Restrict to this actual product and the public pins; it remains feasible (p*) and its linear optimum is still exactly L. Select a vertex of this restricted optimal face by exact LP, for example sequential coordinate lexicographic minimization within the optimal face. It is a vertex of the whole restricted public polytope.

Crucially, each local cell constraint after substitution is an INTEGER public difference bound:

    z_{i,v}−z_{i,u}=(p_v−p_{a_i})−(p_u−p_{a_i})=p_v−p_u.

Hence the entire restricted polytope is a bounded integral difference-constraint polytope. A direct vertex-integrality proof: take the graph of all tight difference bounds at its vertex, including fixed pin edges. If some connected component of the full support is split by this tight graph, shift all potentials in an unanchored tight subcomponent by ±ε. Every crossing bound is strict, and the finitely many strict bounds permit a positive sufficiently small ε in both directions. No pin crosses. This contradicts the vertex property. Tight bounds plus pins therefore span every full component; all their differences are integers. Starting from anchor 0, tight paths imply every potential is integer. This also proves the integrality used in Section 2. It is not a rounding of an arbitrary fractional convex minimizer.

Let p and z be this selected integer vertex. They are globally hard feasible and have surrogate objective exactly L. Each region oracle can now backfill its actual local integer z_i; translate its actual anchor potential to p_{a_i}. All public terminals agree and all interiors are disjoint, so this yields one actual full feasible word, with every original cost charged once.

## 5. The multi-terminal contact-face rank theorem

For each region active cell C_i, take its unique minimal face F_i^cell containing z_i in relative interior. Write U_i=span(F_i^cell−z_i) for its direction vector space in local coordinates, and f_i=dim U_i. This dimension is zero exactly at a cell vertex. The tangent space can be computed exactly by taking the kernel of all cell inequalities tight at z_i (including affine equalities). In a difference cell one can equivalently use connected components of the graph of tight local terminal differences: a tangent potential difference must be constant on each local tight component, with the local anchor component fixed, giving f_i=(number of tight local components)−1.

The global coupling A is injective on the direct sum of these face direction spaces:

    ker A ∩ (⊕_i U_i) = {0}.

Otherwise take a nonzero vector u in the intersection. Every z_i lies in relative interior of its cell face, so for sufficiently small ε>0 both z_i±εu_i remain in C_i. The global affine coupling is preserved because Au=0. The corresponding distinct anchored public preimages exist by Section 3; both are feasible points around the chosen vertex (the preimage map on the affine space is affine). This contradicts that the chosen public point is a vertex. Consequently

    sum_i f_i ≤ r.

In particular at most r actual regions are at nonvertex local cell points. This is stronger than merely counting public variables: it concerns the sum of actual local unfinished face dimensions. It does not require each region to have one scalar coordinate.

Define w_i=β_i−α_i≥0. The cost C of the actual backfilled global word satisfies

    L ≤ OPT ≤ C ≤ L + sum_i α_i + sum_{i:f_i>0} w_i.

All zero-dimensional local faces are covered by the vertex bound α_i, and only positive-dimensional faces need β_i. A coarse deterministic certificate is therefore the sum of all α_i plus the r largest w_i. A sharper certificate uses actual coupling subspaces of the selected cells, below. A posteriori one may compute directly the positive-face groups and actual C−L; those are also rigorous bounds. No universal small r or small local errors is asserted.

## 6. Weighted independent-representative refinement

Write A_i for the column block of A corresponding to region i, and let

    V_i=span(C_i−C_i),   W_i=A_i(V_i) ⊂ Q^r

using exact rational bases. These spaces are computed from the active cells, before choosing a vertex if desired. Since U_i⊂V_i and the direct sum map in Section 5 is injective, for every region i with f_i>0 choose a nonzero u_i∈U_i. Their images A_i u_i are linearly independent, one per region: any nontrivial dependence would give a nonzero vector in ker A∩⊕U_i.

Thus the charged nonvertex region set admits independent representatives, one from each W_i. Let R_W be maximum total w-weight of a subset of actual regions admitting such representatives. This is a finite exact polynomial-time optimization using weighted linear/partition matroid intersection:

* take a rational linear basis of each W_i, as a list of ground elements tagged by region i;
* one matroid is the linear independence matroid of their actual vectors in Q^r, tested by Gaussian elimination; the other is the partition matroid of at most one element from each region;
* every element in group i has weight w_i.

These basis option lists preserve the independent-representative property EXACTLY, even when arbitrary members of W_i might have been used. Indeed, if one vector y_i∈W_i per chosen group is independently chosen, take a nonsingular square row minor of these columns. Expand each y_i in its group's basis and use determinant multilinearity: at least one term using one actual basis vector from every group is nonzero. Conversely an independent choice of basis elements is an independent-representative choice. Standard polynomial weighted matroid intersection on explicit finite ground elements and exact independence oracles therefore computes R_W. One can use the coarser rank bound without this primitive. All weights and bases have polynomial rational encodings.

For any optimal vertex chosen inside these selected active cells, the additive guarantee is

    C−OPT ≤ sum_i α_i + R_W.

This is a uniform bound from the selected actual cell spans, not a claim that R_W equals the exact nonlinear optimum. It can be much smaller than the sum of the largest r gaps if many groups have constrained or overlapping image directions.

A further measured refinement is possible AFTER selecting the vertex. Let I_0 denote groups with w_i=0, including exactly paid exceptions in Section 7. Their actual face images A_i U_i are direct-sum independent by Section 5. Form Q_0=span of all these actual images and quotient the rank space by Q_0. For every remaining true positive-face group, its chosen representatives remain independent in the quotient: a dependence modulo Q_0 would give a dependence among the entire direct sum of actual local tangent spaces. Replace W_i by its quotient image for positive-weight groups and run the same weighted matroid intersection. This bound is at least as informative for the selected vertex, and quotient rank is r−sum_{i∈I_0} f_i. Unlike the cell-span-only bound, it uses measured actual face information from that vertex. No need to assume zero-weight groups are at local vertices.

For the special case |B_i|=2 each V_i is zero or one-dimensional, and this reduces to the scalar contact-rank error bank on coupling columns (with the cographic spanning-forest form from the preceding scalar theorem). Multi-terminal cells generally need the group/subspace formulation rather than a single edge column.

## 7. Bounded actual nonlinear exceptions via exact zone offers

Suppose q marked exceptional regions have no certified DBM affine-envelope decomposition, or one wants to handle their nonconvex behavior exactly. They instead supply finite exact integer response offer lists

    (Z_{i,j}, c_{i,j}, actual backfill),

where each Z_{i,j} is an integer difference-bound zone on its boundary, c_{i,j} is a constant original cost, the actual backfill attains that cost for every integer point in the zone, and the minimum over covering offers equals the true response. Such lists may overlap, and are produced for example by the earlier exact boundary-zone DP when its measured piece cap succeeds. No existence of a small list is assumed on arbitrary regions.

Enumerate one offer for each of these q regions. In a fixed combination, enforce its actual zone in the public hard constraints and add its actual constant cost. Other regions use the certified convex surrogate. This is again a system of public integer difference domains; all exception cells are DBM, and have zero extra backfill error α_i=β_i=0 within the chosen zone relative to their selected constant value. Within each branch the preceding active-cell vertex/rank proof applies unchanged, treating the chosen exact offer as a fixed local cell. No need to simplify A; the zero-extra face quotient can exploit their actual tangent dimensions.

A branch objective is a lower bound for the best actual solution using THOSE selected exception witnesses, not necessarily a lower bound for the global optimum by itself. However every actual exact optimal global solution can choose, for each exception, a covering offer of its exact local optimum cost; thus at least one branch covers a global optimum. Let L_* be the minimum convex lower optimum among all feasible branches. Then L_* is a valid lower bound on the GLOBAL optimum. Conversely every hard-feasible branch yields an actual full backfill by the integral vertex selection and the local oracle assumptions.

Pick a branch attaining L_* (fixed tie if desired, or best error among ties), with computed error bound E_* from Sections 5–6. Its actual backfill has cost ≤L_*+E_*. Taking the best backfilled actual word across branches can only improve this. Therefore the finite exception scheme guarantees

    L_* ≤ OPT ≤ C_best ≤ L_*+E_*.

One can safely prune a branch when its own lower bound already meets/exceeds a known actual upper bound if only strictly better total cost is sought. If the final actual integer value C_best=ceil(L_*), the optimum is proved exact; in particular an additive bound <1 suffices. If the error bank is small relative to a chosen budget the result is a certified near optimum. There is no claim it must be small.

The enumeration count is the product of actual offer counts of the q marked exceptions. For constant q and polynomial-size supplied lists, all branch convex LPs, face-space rank optimizations, and backfills are polynomial in the explicit representation (assuming the supplied local oracle/validation complexities). If q=O(log input size) with polynomial lists, this is quasipolynomial. Unknown/failed offer acquisition is not interpreted as infeasibility. When every supplied list and good certificate is exact in the stated sense, all hard-feasible branches are genuine; if every branch is hard infeasible then the original instance is infeasible. This is a bounded-exception procedure, not an assertion of a generic small exception set.

## 8. Strict actual non-DBM convexification failure and exception recovery

Use three actual public terminals a,b,c, set the local reference a=0, x=p_b−p_a and y=p_c−p_a. Inside the region put hard edges a→b,a→c with differences in [0,1] and zero costs. Hence integer (x,y) are the four square corners. Put two independent paths from b to c with hard total difference in [−1,1]. Each path is of length two with a separate private intermediate vertex and a second edge constrained to difference 0 at cost 0. The first path's first edge has unit-window cost 0 at desired difference −1 and 1 elsewhere; the second such edge desires +1. These are ordinary quasiconvex original unit-window factors in a simple graph (no parallel actual edge required). The true regional cost table is

    F(0,0)=F(1,1)=2,   F(0,1)=F(1,0)=1.

Indeed equal terminal potentials produce difference 0, missing both desired windows; unequal values produce difference +1 or −1, attaining exactly one.

On the full real square [0,1]² the exact vector convex envelope is

    g(x,y)=1+|x+y−1| = max(2−x−y, x+y).

Proof: both affine forms are lower bounds at the four actual points. On x+y≤1, interpolate (1,0),(0,1),(0,0) with weights x,y,1−x−y, giving cost 2−x−y. On x+y≥1 interpolate (1,1),(1,0),(0,1) with weights x+y−1,1−y,1−x, giving cost x+y. This proves exact lower hull equality throughout. Both hull cells are triangles separated by x+y=1. They are NOT difference-bound zones in the actual relative coordinates. For the lower triangle, individual x,y have bounds [0,1] and the difference x−y has bounds [−1,1], so the strongest pairwise DBM hull is the entire square, strictly larger. The upper triangle is symmetric.

Now impose a genuine external public hard terminal-difference pin p_b−p_c=0, i.e. x=y. The exact vector-hull relaxation has optimal point x=y=1/2 and value 1. Every actual integer feasible assignment has x=y=0 or x=y=1 and original cost 2. Thus even an EXACT local multi-terminal convex envelope of a real region built solely from original quasiconvex unit-window factors can fail the integral active-cell vertex property. The hard domain itself is an integer DBM square, and the external equality is an actual difference. The failure is the non-DBM affine-cell boundary, not an unverified coordinate interpretation. No conclusion is drawn about all possible other optimizers or representations.

Marking this one region exceptional recovers exactness by Section 7: its four actual singleton-coordinate offer zones are integer DBM zones fixing x and y to their respective corner values, each with the explicit cost above and genuine path backfill. The two off-diagonal offers violate the external pin and are infeasible; each surviving offer has actual cost 2. The branch optimum is exactly 2, with no fractional contact ambiguity. This is a strict finite illustration of why bounded exact nonlinear exceptions can complement the DBM convex method instead of blindly relying on exact local vector envelopes.

## 9. Scope and bit bounds

All difference-box or active-cell extrema are rational LP computations on explicit inputs, and all final original coordinate values are integers by the exact vertex proof. Anchor paths bound their magnitude by sums of finite original relative interval extrema and fixed differences, with polynomial bit length. Matrix kernels, cell verification and weighted independent-representative construction use exact rational arithmetic of polynomial bit size. Local backfill and its response representation remain part of the verified input/algorithmic assumptions. Absolute or extra affine terminal relations outside actual potential differences are not covered. A fixed cell decomposition may be large, and a true local convex hull need not have DBM cells, as Section 8 shows. The theorem therefore establishes a precise conditional composition and measured rank/error guarantee; it does not assert that arbitrary regions can be mechanically reduced to a small good chart plus a bounded exception list.
