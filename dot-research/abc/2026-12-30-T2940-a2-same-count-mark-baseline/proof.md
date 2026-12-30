# A2 same-count perturbation preserves the old mandatory-edge price as an exact marked-row baseline

## 1. Result and scope

Main chapter 19-hardness.tex / 19-distinct.tex separates the original lattice stock's mandatory nearest-neighbor edge price M from its residual wire and gadget prices. An arbitrarily small generic perturbation usually destroys most of those nearest-distance ties, so one can no longer call every old mandatory edge mandatory. Nevertheless the following exact statement holds for the original same-count geometric drawing made from the five templates T,A,B,C,H:

There is an explicit small displacement of a few sites near each center, followed by an arbitrarily smaller generic perturbation, such that the LP optimum and the integral optimum of the subsystem of all **old nearest-neighbor marked rows** are both exactly M. No new sites or ports are introduced. In fact a common explicit fractional dual certificate survives the final arbitrary tiny tie-breaking perturbation. Thus the old mandatory-edge price can be used as a genuine lower baseline in the new same-count stock; it need not be lost just because individual forced edges stop being forced.

This does NOT prove that the residual price above M is unchanged, that every optimum buys the old mandatory edges, or that the complete original integer/LP formula transfers. The new marked-row dual can consume some capacities of old residual columns, which must be handled in any further complete price proof.

## 2. Nearest-mark geometry in any finite planar stock

For each old target t let N(t) be all its old nearest other sites. Write y_{s,t}>=0 for the dual weight assigned to the old marked directed row s->t when s in N(t), and zero for other directed rows. Each old mandatory unordered edge su receives the direct weight y_{s,u}+y_{u,s}. Under small perturbations all old strict comparisons are preserved, so an edge su can pay a marked row only as:
* its direct row s->u or u->s, if marked; or
* at a target t distinct from s,u with s,u both in N(t), by the endpoint closer to t after perturbation serving the farther endpoint's marked row.

Indeed all nonnearest helpers were strictly farther from the old target and remain so. For such a tied common nearest target t, at most one of the marked rows s->t,u->t can be paid by su because the comparison is strict.

A planar pair s,u has at most two common nearest targets. They lie on its perpendicular bisector. If two lie on the same closed half-line from the midpoint, take the farther one. Its distance to the nearer target is strictly smaller than its distance to s (the distance to s is sqrt((|su|/2)^2+h^2) at height h), contradicting s in its nearest set. A target at the midpoint would exclude targets on either half-line. Thus at most one target per open half-line, or the midpoint alone.

Consequently a fixed marked-row dual is feasible after **every** sufficiently small generic perturbation exactly when for each unordered pair su
 y_{s,u}+y_{u,s}+sum_{t: s,u in N(t)} max(y_{s,t},y_{u,t}) <= 1.          (1)
The upper direction follows from the row characterization. For necessity, fix a violating pair su; for each of its distinct common targets independently move that target an arbitrarily small distance along su so that the endpoint with the larger selected row weight is the farther one. This realizes every maximum in (1) simultaneously for this single edge, with s,u fixed. A yet smaller generic perturbation preserves all those strict choices. Its column then violates dual capacity. Necessity refers to a single fixed dual that must work for every small perturbation, not to an assertion that no adaptive dual can exist.

For a chosen infinitesimal displacement p_i'=p_i+epsilon v_i, one can weaken (1): at each common target replace the maximum by the selected farther endpoint's weight whenever the displacement strictly resolves that comparison, and use the maximum only for still-unresolved ties. The resulting certificate works for this displacement followed by arbitrary sufficiently smaller perturbations preserving resolved signs.

If the direct weights on every old mandatory edge sum to one and all the column capacities hold, then the dual has total weight exactly M. Buying all old mandatory edges directly pays all old marked rows with M edges, independently of the tie resolutions. Both marked-row optima are therefore exactly M.

## 3. The ordinary lattice and the straight tooth template T

A useful general sufficient condition is that nearest relations are mutual and their graph has no triangle. Assign weight 1/2 to every mark. An old forced edge gets direct weight one and no common nearest target (which would make a triangle). A nonforced edge has at most two common nearest targets, each contributing at most 1/2. Thus (1) holds. In particular a rectangular square lattice stock with at least two points has this property. If its axial unit graph pays every old navigation row, as it does on the full rectangular lattice, retaining it also pays every row after any sufficiently small perturbation. Thus its complete LP and integer navigation prices, not merely the marked price, are unchanged.

For the infinite straight template T from the main proof, take the horizontal modified line y=0, teeth at (100j+50,65), and all other lattice rows. Its nearest sets have the following elementary description:
* teeth and the lattice row y=100 are mutually nearest across sloping distance sqrt(3725), with horizontal offsets +/-50;
* ordinary lattice sites away from y=100 use their available axial lattice neighbors at distance 100;
* the only nonmutual nearest marks are from row y=100 to target row y=200 at the same x.
Give mutual marks weight 1/2 and a nonmutual mark weight one. Direct weights sum to one. There is no mandatory nearest triangle. A pair with a nonmutual co-target on row y=200 cannot have a second common nearest target: its other endpoint is a different axial neighbor of that row-200 target, and either the pair is axial across it (only one possible equal-distance target), or it is diagonal and the second unit common neighbor is on row y=100, whose nearest sites are teeth, not these two lattice endpoints. Equivalently, inspect the sole pair geometry for a nonmutual mark. The general two-co-target bound therefore proves (1) for every straight-template column. These local weights remain valid on finite drawings wherever the original nearest neighborhoods agree with T.

## 4. Core templates: explicit adaptive displacements preserving the entire old marked price

The unperturbed core templates A,B,C,H do have robust-all-perturbation mark obstructions. Their local exact defect pairs are as follows; each listed pair consists of two diagonal opposite sites of a square (the H special pair also has one modified co-target). Pairs are unordered.
 A: {(0,-100),(-100,-200)}, {(100,100),(200,200)}.
 B: {(-100,-200),(-200,-300)}, {(100,-200),(200,-300)}.
 C: {(-300,200),(-400,300)}, {(-200,300),(-300,400)},
    {(0,-100),(-100,-200)}, {(100,-100),(200,-200)}, {(100,0),(200,100)}.
 H: {(-100,-100),(-200,0)}, {(-100,100),(-200,0)},
    {(100,-200),(200,-100)}.
They have respectively 2,2,5,3 violated columns under the robust capacity test (1) with mutual-half/nonmutual-one marks. For each A,B,C pair, and for the first two H pairs, both common targets have a one-way mark from the first-listed endpoint and a mutual mark from the second. The one-way weights must be one in any full direct-price certificate, so (1) fails no matter how mutual weights are distributed. The third H pair has common targets (90,-90), (200,-200); the former has two nonmutual marks and the latter two mutual ones. These are genuine obstructions to a fixed full-price mark-only dual robust against *every* perturbation. They are not obstructions against choosing a favorable same-count perturbation.

For T use the weights in Section 3 and zero displacement. For each core, use the same weights and the following explicit integer displacement vectors v_i at the listed sites (unlisted sites get displacement zero):
 A: (0,-100) -> (-1,-1), (100,100) -> (1,1).
 B: (-100,-200) -> (-1,-1), (100,-200) -> (1,-1).
 C: (-300,200) -> (-1,1), (-200,300) -> (-1,1),
    (0,-100) -> (-1,-1), (100,-100) -> (1,-1), (100,0) -> (1,1).
 H: (-100,-100) -> (-1,1), (-100,100) -> (-1,-1),
    (100,-200) -> (-1,0), (200,-300) -> (-2,1).

In the H template only, alter two mutual mark-pair weight distributions, preserving their direct sums:
 row (200,-200)->(100,-200): 1; reverse: 0;
 row (200,-200)->(200,-300): 0; reverse: 1.
All other marks keep the original half/one weights.

For A,B,C and the first two H defects, the named move shifts the one-way source towards the opposite diagonal point, making it strictly closer to each common target. Thus its weight-one row cannot be helped by that diagonal; only the other endpoint's half-weight mark can be newly paid. The H special pair is paid at its double-one-way co-target with weight one; at its other co-target the selected row has been assigned weight zero. The second H reweighting and the move (-2,1) at (200,-300) ensure the resulting two neighboring square constraints also hold. No other dangerous comparisons need to be forced. The companion replay verifies every affected column symbolically: for any old tie between s,u towards t, the exact squared-distance difference after the displacement is epsilon L+epsilon^2 Q, with explicit integer L,Q. Its sign for sufficiently small epsilon>0 is sign(L) or, when L=0, sign(Q); if both vanish the certificate takes the worst weight of either later resolution. Every column stays within capacity, after these moves and after any smaller generic tie breaking. This avoids relying on randomly lucky signs.

## 5. Transfer to the full original same-count geometric drawing

The main assembly separates distinct template centers and nonincident pieces by at least 20000 in maximum norm; all actual core edits occur within 350 of their centers. Apply the prescribed local moves and H weight adjustments in the corresponding translated, rotated or reflected template coordinates; all other sites are unmoved at this first stage. The supports (maximum norm at most 300) are disjoint. All old nearest distances are at most sqrt(12200)<111, as in the main template verification. For a marked-column capacity, each common target lies within 111 of both endpoints, and the nearest status and mutual weights need only its local radius-111 neighborhoods. All potentially affected columns are therefore strictly local. More explicitly, for a pair with at least one endpoint within maximum norm 1000 of a core center, every co-target is within 1111 and the other endpoint within 1222 of that center. The replay computes their nearest sets from a template patch of radius 1600, with target cutoff 1200 and nearest cutoff 1300, all safely containing those neighborhoods. If neither endpoint is within such a core neighborhood, its local radius at most 333 region cannot encounter any core modification or two perpendicular incident arms (the main spacing and the common straight-template prescription ensure this); it agrees with ordinary lattice or the single T template. At the exterior grid boundary the pure lattice certificate applies to available neighbors only.

Consequently the global marked-row dual has direct weight one per old mandatory edge and each column satisfies its capacity. Choose epsilon>0 sufficiently small to preserve all old strict distance orders (the original integer squared-distance gaps are at least one), and then a sufficiently smaller generic perturbation to remove all pair-distance equalities, collinear triples and cocircular quadruples while retaining all strictly resolved comparisons. Such perturbations exist by density of the complement of the finitely many equality hypersurfaces. The displacement signs and integer coefficient bounds also allow rational sufficiently small parameters, though no new bit bound is needed for this geometric assertion. No sites have been added. Buying every old mandatory edge pays the marked subsystem, and the exhibited dual costs M, proving the exact marked price on the new strictly general-position stock.

Again a full price proof above this baseline must jointly pay the remaining rows with the residual capacities left by this dual; the present proof does not separate overlapping old residual columns for free.

## 6. Independent exact replay and scope

The replay directly reconstructs the five original integer templates, rather than reading old incidence matrices, and four full rectangular grid controls. It uses exact integer squared distances for nearest choices, integer linear/quadratic sign coefficients for the prescribed displacements, and doubled integer weights. It verifies all direct old-edge dual weights, the complete local co-target lists, all twelve original robust defects and the six special H sensitive columns after its edits, and takes maximum weights at every unresolved comparison.

Across the nine banks it checks 5,588 sites, 3,788 exact nearest-target calculations, 14,304 old marked rows, 4,633 forced-edge direct sums, 9,206 complete co-target pair/column capacities, 4,308 double co-target pairs, 12 robust defects (11 of the double-one-way form), and all 26 necessary resolved dangerous signs. No mandatory nearest triangle appears in these template patches. Every post-move capacity passes even with unresolved ties treated adversarially. The data contain the exact defect coordinates and each dangerous post-edit row sign and weight. These are genuine nearest-geometry controls of the same-count baseline; no full integer/LP navigation price above M is claimed.
