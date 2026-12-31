# A4: Boundary-label refinement of shallow downward pair inventories

2026-12-31. Consequence of the prior T2380 downward three-label cap count, retaining its refined projected-hull boundary term under trace-preserving perturbation. It gives a concrete obstruction for finite macro construction recipes; not a new unrestricted value of δ_down.

## 1. Statement

For a finite labeled spatial stock of n≥5 labels, write F_k for the unordered pairs contained in some closed downward cap with at most k labels. Let B be the number of labels whose horizontal projection belongs to the boundary of the convex hull of the projected stock in R². This counts labels at nonvertex points of boundary segments, and repeated projected positions with their label multiplicities. When the projected hull has dimension less than two, its ambient planar boundary contains the whole projected stock, so B=n.

Then
[
 |F_2|\le3n-B-3.
]
In addition, when B≥5,
[
                        |F_3|\le6n-2B-9.                    (1)
]
For all B the prior uniform |F_3|≤6n−18 remains valid. These are bounds for actual finite unweighted label counts (labels can be geometrically degenerate); weighted macro applications below specify a uniform mass and strict trace architecture.

In particular a nine-label stock with every pair in a downward cap of at most three labels must have B≤4. An eight-label stock with that property must have B≤5. Thus on three parallel projected lines with at least three labels on each outer line, neither the 3+2+3 eight-label nor 3+3+3 nine-label stock can have a complete F_3 graph, regardless of their heights or coincident projected positions. The latter case specifically obstructs trying to attain the new three-line 2/9 restricted lower by a nine-uniform-macro, strict single-end isolation recipe (§4).

## 2. Trace-preserving promotion of boundary labels

Fix one downward cap witness for each actual pair in F_2 and F_3. This is a finite list. For each cap, increase its intercept slightly, strictly including every label originally on its boundary while keeping every excluded label strictly outside (finite positive score gap to the excluded labels). Thus all the saved traces are strict and persist under sufficiently small arbitrary perturbations of the labeled spatial coordinates. No new pair needs to be preserved beyond this finite list.

We may choose such a small perturbation to make all B original projected-boundary labels distinct genuine projected hull vertices, and then additionally achieve generic projection (no three collinear) and lift (no four coplanar) while retaining their strict extremality and all saved traces. Here is a general justification, not restricted to parallel lines.

For a full-dimensional projected convex polygon P, take its facet halfplanes a_i·x≤b_i, i=1,...,m. For beta>0 let
[
P_\beta=\{x:\sum_{i=1}^m \exp(\beta(a_i\cdot x-b_i))\le m\}.
]
This contains P and is contained in the polytope with all facet bounds enlarged by log(m)/beta. Because P is bounded, those enlarged polytopes approach P as beta increases (otherwise a convergent sequence outside a fixed neighborhood would contradict the limiting original inequalities; boundedness is uniform for sufficiently small enlargement by the spanning facet normals). The Hessian of the displayed sum is positive definite, since the facet normals of a bounded two-dimensional polygon span the plane. The sublevel is a compact strictly convex body with nonempty interior and smooth boundary. For each original boundary point p, moving along an exterior supporting direction reaches a point of the boundary of P_beta arbitrarily near p as beta grows. There are arbitrarily many distinct such nearby boundary points, so repeated labels can be assigned different ones even if they originally shared a projected coordinate. Choose all B labels at distinct arbitrarily near points on this strictly convex boundary and leave original interior labels within the body. Every chosen boundary label is then a strict supporting vertex of the finite projected stock: a supporting line of the strictly convex body touches only that chosen point. (Other original interior labels cannot lie on that same supporting line.)

For an originally collinear projection hull one may use a thin strictly convex ellipse containing the whole segment with arbitrarily small transverse radius and endpoint extension; every original projected position is close to its boundary. For a single projected point use a tiny disk. This again produces distinct nearby projected boundary points for all labels. These constructions are only existence of arbitrarily close points; no transcendental arithmetic is needed in the finite parallel-line controls below.

Finally strict exposure is an open condition for any finite set of distinct points strictly exposed by given support directions. Small generic perturbations of all horizontal and vertical coordinates preserve it and the finitely many strict cap signs, while avoiding the finite union of nonzero collinearity/coplanarity polynomials. Thus the perturbed stock has H≥B actual distinct projected hull vertices, and its F_2,F_3 cardinalities are each at least the original ones. This justifies counting original boundary LABELS, not merely original polygon corners.

## 3. Recover the stronger boundary term from the previous exact F3 counting proof

Apply the existing generic-position downward-cap inventory argument in
`dot-research/abc/2026-12-30-T2380-a4-downward-three-label-cap-pair-inventory-bound/proof.md`, explicitly retaining its projected hull term instead of replacing it by the uniform bound.

In that proof let h be the number of lower-exposed sites, H the number of ordinary projected hull vertices, E=3h−H−3 the lower triangulation edge count. A hidden site can be exposed by deleting at most three individual labels (each such deletion must hit all of its nonexposure lower triangles). The prior exact two-label graph formula gives
[
|F_2|=E+\sum_{p\text{ hidden}} a_p\le3h-H-3+3(n-h)=3n-H-3.
]

For the three-label graph, T2380 §3 gives the boundary component of the counting multiset as
[
\mathcal B=3E-3h+\sum_i(H-H_i).
]
Deleting a projected interior site does not change the projected hull and deleting an actual hull vertex decreases its size by at most one. Thus Σ(H−H_i)≤H, yielding
[
\mathcal B\le6h-2H-9.
]
For H≥5 this is the stronger branch already present in T2380's derivation. Its §4 charging of missing shallow pairs and duplicate deletion-triangulation entries bounds every hidden label's total remaining contribution by six, independently of this boundary arithmetic. Keeping that charge unchanged gives
[
|F_3|\le6h-2H-9+6(n-h)=6n-2H-9.
]
This is a consequence of that prior proof, not an independent new proof of its hidden-label charging theorem. Transfer to the original stock by §2 with H≥B; (1) follows for B≥5. This also preserves the prior general uniform F3 upper when B is smaller.

If n=9 then complete F_3 has 36 pairs, while B≥5 would give at most35. If n=8 then complete F_3 has 28 pairs, while B≥6 would give at most27. In the parallel-line case every outer line label is a projected boundary label (the line itself is supporting, even before any perturbation), so B is at least their combined label count.

## 4. Concrete macro recipe obstruction, not a global depth bound

Consider nine uniform macro stations of mass 1/9 on three parallel projected lines, three stations per line. One common attempt to realize normalized depth approaching 2/9 by many infinitesimal clones is to demand, for every pair of distinct macro stations, either a full/full cap containing both with at most two full paid macro stations, or a strict single-end tangent-isolation cap at one station with at most two paid other macro stations including its partner. The tangent station is on the macro cap boundary, its selected microclone would eventually contribute negligible mass, and all nonpaid other macro stations are strictly separated (the usual strict paid-mask architecture). This assumption implies that every macro pair lies together in an original closed downward cap of at most three macro labels: its one boundary tangent station plus at most two others, or a full/full cap of at most two labels. Thus the macro F_3 graph must be complete. But the six projected outer-line labels imply B≥6, so (1) bounds it by 33<36. No such macro stock exists.

This only forbids the specified uniform-nine, one-isolated-end/full-mask recipe, even if individual tangent directions are chosen adaptively. It does not forbid double-isolated-end caps (which could put four macro labels on/in a cap with two paid others), unequal macro masses, larger supports, or other actual three-line constructions. The separate mathematical three-line lower bound remains 2/9 with strict finite correction; whether its restricted infimum is sharp is unresolved.

## 5. Actual exact perturbation control

Run `node replay.js` and compare `data.json`. The proof uses existence of arbitrarily close strictly convex approximations in general. The replay instead specializes to ten true spatial stocks on three parallel lines (including repeated projected coordinates), and constructs explicit rational outward quadratic perturbations.

For projected outer lines x=−1,+1, take a small epsilon>0 and distinct nearby y positions. Put left labels on x=−1−epsilon C+epsilon y² and right labels on x=1+epsilon C−epsilon y² with bounded C large enough. Their tangent supports are strict for every other label on their own line (squared y-difference), and the other projected lines remain strictly across their supporting tangent for sufficiently small epsilon. This promotes all outer labels to strict projected hull vertices. Add still smaller rational generic perturbations preserving each saved actual cap sign and each chosen support direction. The checker verifies every projection triple and spatial quadruple nondegeneracy exactly, every promoted outer support comparison, and all saved cap comparisons. No actual scene geometry is inferred from an abstract rank matrix.

It independently enumerates all finite slope-plane open-cell samples as in the multiline depth control, taking strict prefix-2 or prefix-3 cap traces, both before and after perturbation. Every original pair witness is strictly replayed and its pair appears in the perturbed shallow graph. Exact hull vertex counts and both boundary-refined bounds are tested. Archived: 10 spatial banks, 73,366 original +186,003 perturbed slope-cell samples, original F2/F3 pair totals132/238 and perturbed141/245;370 saved pair cap witnesses with3,329 strict individual signs,474 outer supporting comparisons,836 projected triple and1,288 lifted quadruple controls. Sum of promoted original outer labels60 versus actual perturbed hull vertices71. Four eight-label and three nine-label banks all have incomplete F3 as required. Total top-level assertions47 (the separately enumerated exact comparisons above are also checked). These finite controls support the perturbation/trace bookkeeping, not the main hidden-label inventory proof or a numerical upper construction.
