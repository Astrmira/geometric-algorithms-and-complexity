# Actual row-tree Boolean boundary response as laminar signed quotas

This is a precise nonlinear local response theorem, with a full-hull boundary for unpinned actual forests. It complements the exponential original-linear witness result. It does not assume arbitrary native cubic interiors have degree two or that all global boundary factors have favorable sharing.

## 1. Exact physical row-tree scope

Take a finite connected actual region of exact-one rows. For every private interior material, require it occurs in exactly two owned rows and no other retained row, so selecting it counts once in each of those two rows. Every boundary material occurs exactly once in the region, with its actual bit to be specified or shared outside. Collapse each private interior material into an edge between its two row vertices. Assume this actual row graph is a tree; all rows have three original occurrences, so interior degree plus number of boundary occurrences at a vertex equals three. No parallel or loop edge in a tree. The projection can also be applied to a verified residual region with fewer live variables, after accounting fixed physical counts and any omitted paid rows; do not silently erase a third retained incidence of an interior material.

In particular an arbitrary full cubic native region with private degree-three materials does NOT meet this hypothesis. Actual row-tree extraction is a conditional class, not a claim about all high-girth inputs.

For a fixed actual Boolean boundary tuple x, let b_v be the number of selected boundary materials at row vertex v and h_v=1-b_v. Let y_e be the selection bit of a private interior material/edge. Exact physical rows in the region are exactly

sum_{e incident to v} y_e = h_v.

Root the tree and choose physical bipartition signs sigma_v in {+1,-1}. Write S_v for the subtree of row vertices rooted at v, and

H_v= sum_{w in S_v} sigma_w h_w.

For each nonroot vertex v, the unique possible parent-edge value is

y_parent(v)=sigma_v H_v,

because all internal edges in the alternating row-sum of S_v cancel and the only remaining interior-edge incidence is the parent edge. The total signed balance H_root must be zero.

Conversely if H_root=0 and all the prescribed parent-edge values lie in {0,1}, they solve every actual row equation: H_v=sigma_v h_v+sum_child H_child, each child has opposite sign, and the parent-plus-child edge sum is exactly h_v (at root use H_root=0). This construction is explicit and linear in the number of row vertices. Nonnegative edge values also imply h_v>=0, and h_v<=1 because the boundary bits are nonnegative; thus no hidden row capacity violation is ignored. The all-boundary one-row tree is the same root balance with no edges.

Therefore the exact full Boolean boundary menu consists precisely of

H_root=0,
0 <= sigma_v H_v <= 1 for every nonroot v,

with all boundary x Boolean. The expressions are integer, so the adjacent interval tests give actual bits, not fractional assignments. This is an exact existential Boolean physical response and backfill.

## 2. Single gauge gives ordinary laminar interval quotas

For a boundary label occurring at row w, define a new Boolean readout q=x if sigma_w=+1, and q=1-x if sigma_w=-1. The same gauge is used for that label across all ancestor subtrees. For subtree S_v,

H_v = C_v - sum_{boundary labels at rows of S_v} q,

where C_v=sum_{w in S_v} sigma_w plus the number of boundary labels at negative-shore row vertices in S_v. All these boundary scope sets form a laminar family (subtrees are nested or disjoint; empty or repeated scope sets can be intersected/merged).

The root equality becomes sum q=C_root. If sigma_v=+1, its interval is C_v-1 <= sum q <= C_v. If sigma_v=-1, it is C_v <= sum q <= C_v+1. Thus the actual exact region response is a family of ordinary lower/upper integer quotas on laminar boundary sets, after one common signed-coordinate gauge, with adjacent bounds per interior edge. No arbitrary large truth table is needed.

This provides a mechanical acquisition lemma for the earlier B4/graph laminar quota circulation backends: if different actual row-tree regions have compatible shared-label gauges and a verified two-shore/suitable quota coupling, their exact boundary banks can be fed to those existing algorithms. A regional bipartition flip complements all its q labels and adjusts bounds, so signed pair compatibility of region flips can be checked where labels meet two regions. No universal sharing pattern, gauge or low crossing modulator is claimed here.

## 3. Unbounded integer extension is weaker

If interior y may be arbitrary integers, only H_root=0 is necessary and sufficient: the same unique subtree formulas are integral automatically, and no interval bounds are imposed. Thus the exact Boolean region response can add genuine nonlinear laminar interval constraints not present in the unbounded integer affine projection lattice.

For the actual four-row star tree (x,y,z), (x,a,p), (y,b,q), (z,c,r), the boundary consists of six leaf labels. Root balance reduces to their total sum two, while the three edge intervals require at most one selected boundary label in each outer row pair. Projecting to three ports a,b,c in the full Boolean response excludes 111, although unbounded integer extension permits it. This is a genuine extra nonaffine constraint on a tree, not extra original-linear torsion.

## 4. Robust physical L1 lower and exact local cost

For an arbitrary actual private Boolean assignment y and fixed boundary x, let r_w=sum_{e incident w}y_e-h_w be its signed physical row count-minus-one residual. Alternating sums over a subtree give

sum_{w in S_v} sigma_w r_w = sigma_v y_parent(v) - H_v.

Since the actual parent edge y is a bit, the distance of the predicted edge value sigma_v H_v to [0,1] is at most sum_{w in S_v} |r_w|. Similarly the absolute root imbalance |H_root| is at most the total actual regional L1 residual. These are physical robust lower charges for the specified boundary word. Disjoint subtree supports may be summed; more generally choose nonnegative witness weights with the total weight of subtree/root supports containing any owned row at most one, then the weighted quota-violation lower is still valid. This avoids charging a repeated physical row more than once. The maximum disjoint-subtree sum of measured violation distances is computable by a tree recurrence choosing either a node's witness or the sum of child choices. No assertion that this lower is always tight is made.

The exact minimum local L1 residual for fixed boundary x is independently polynomial: root the row tree; DP at each vertex for the two possible incoming parent-edge bits, enumerate all child-edge bits (at most two children, three at root), add |parent bit + sum child bits - h_v| and the child optimum costs, retain a best state. Backtrack to actual private material selections. Every row is charged exactly once at its own DP vertex. This computes a genuine local cost/response even when exact menu conditions fail; it does not optimize arbitrary global shared boundary assignments.

## 5. Stronger nonlinear affine/lattice boundary on any unpinned actual forest

This statement applies beyond degree-two interior row trees, to any actual unpinned row bank whose full incidence support is a forest, with every original owned row having all three physical occurrences. Its matrix A is TU by determinant leaf expansion. The full Boolean exact-one polytope

Q={x: Ax=1, 0<=x<=1}

is integral: append signed unit rows for bounds to the TU system, and every bounded polytope vertex has an integral solution of a unimodular active square system. Therefore Q is the convex hull of all its full Boolean exact solutions. Moreover the uniform real word x=(1/3,...,1/3) satisfies every actual row and is strictly inside every coordinate bound. An open neighborhood relative to the real affine space Ax=1 lies in Q, so aff Q is the entire real affine solution space. Projecting onto any actual coordinate subset I commutes with affine hull. Hence the affine hull of the FULL BOOLEAN extension menu is precisely the original real affine projection, regardless of additional nonaffine Boolean inequalities.

The affine lattice hull is saturated too. The projected polytope has full-lattice IDP: for an integral projected vector in k times the projected Q, fix these coordinates, scale all original box constraints to [0,k], lift integrally by TU, and split one Boolean exact solution at a time by imposing integer lower/upper bounds max(0,X_j-(k-1))<=y_j<=min(1,X_j) now on ALL coordinates. X/k is feasible, TU gives integer y, subtract and induct. The earlier relative-interior averaging argument then shows the integer difference lattice of the full Boolean projection menu equals all integer points in its affine direction space. Thus even exact full Boolean local response on an unpinned actual forest cannot yield new affine pins, aliases, real equations or lattice torsion beyond the original affine projection. It can of course yield new nonaffine inequalities/clauses, as the star example shows.

Consequently a closure which keeps only affine/lattice hulls of full Boolean menus cannot start acquiring new low-arity hull facts from unpinned forest-only raw banks; arbitrary nonlinear Boolean constraints can still be useful. Initial pins/aliases or capacity changes may remove the strictly interior uniform point or break TU, and the conclusion is not asserted then. Nor does it apply to an arbitrary nonforest global current domain restricted by outside constraints: those external consequences need their own provenance.

This note supplies a positive exact local nonlinear laminar quota class and a precise negative affine/lattice scope boundary, not a universal solver or arbitrary complexity lower.
