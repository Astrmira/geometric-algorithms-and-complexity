# Signed exact-one degree-two interior: exact integer boundary projection, balance/torsion, cycle-dimension criterion, and Boolean matching

Abstract signed ternary mathematics. This is a reference-free structural theorem on a specified region in which each INTERNAL variable occurs exactly twice in distinct rows. Boundary literals are fixed before considering the integer fiber. No assertion arbitrary cubic-overlap systems have this structure.

## 1. Signed row graph and affine RHS

Take a finite set of proper signed exact-one ternary rows; literals x or1−x on distinct variables per row. Fix values of boundary variables. An internal variable occurs in exactly TWO distinct rows. Write the resulting affine integer system D z=c on internal variables, where column e of D has entries σ_{u,e},σ_{v,e}∈{+1,−1} at its two distinct incident rows u,v (other entries zero). Here σ=+1 for literal z_e, −1 for 1−z_e. In row r,
c_r=1−(# true fixed boundary literals in r)−(# negative internal literals in r).
This affine RHS includes all sign-induced constants. Boundary values may be arbitrary integers for the lattice statement; for Boolean matching later they are Boolean and their literal truth counts actual.

Construct loopless signed row multigraph H: vertices actual rows, edge e each internal variable with endpoint signs σ. Distinct variables may give parallel edges, treated distinctly. Graph components independent for the internal equations given boundary RHS. Work in one connected component with m vertices, e edges; isolated vertex included as m=1,e=0. Choose spanning tree T. Choose row switches η_v∈{±1}, root η=1, recursively along each tree edge uv set η_v=−η_u σ_{u,e}σ_{v,e}. Multiply each row equation by η_v, so new RHS c'_v=η_v c_v (not forgotten). Every tree edge column then has one +1 and one −1. A non-tree chord is either similarly oriented or same-sign (+,+) or (−,−).

Call graph balanced in this sign convention iff all chords become oriented. Equivalent: product of (−σ_{u,e}σ_{v,e}) on every actual cycle is +1. Proof: switches propagate along edges; a chord consistency condition is exactly product around its fundamental tree cycle. If all cycles consistent, a global switch makes every edge opposite-signed, and conversely. This covers length2 parallel-edge cycles. Balanced definition independent of spanning tree and root.

## 2. Exact integer image and torsion by local graph balance

The tree columns generate the full zero-sum integer lattice
L0={b∈Z^m: Σ_v b_v=0}.
Necessity clear. Sufficiency: choose a leaf, assign its unique tree edge coefficient to meet this leaf coordinate, subtract its contribution from neighbor, remove leaf, repeat; final root residual zero by conservation. This yields an integral solution, unique on the tree, and rank m−1.

If graph balanced, every chord also zero-sum, hence whole switched D' image exactly L0. Integer extendibility iff Σ_v c'_v=0 (signed sum of original c); image saturated in its rank m−1 real span, no finite-index torsion there. Real rank m−1.

If graph unbalanced, some chord column has both endpoint signs same, total ±2. Every column total is0 or±2, so integral image contained in even-sum lattice. Conversely for any integer b with even sum, choose coefficient on one same-sign chord so its sum equals Σ b (integer quotient by ±2), subtract this column contribution; remainder zero-sum, represent by tree columns. Thus full image exactly
L_even={b∈Z^m: Σ_v b_v even}.
Integer extendibility iff Σ c'_v even; mod2 this is also Σ original c_v even. Real rank m, image index2 in Z^m, its finite cokernel Z/2. Smith invariants all1 except one2. This is precise torsion obstruction: real feasibility unrestricted but integer parity condition remains. For isolated vertex no edges, balanced zero-sum condition simply c'=0.

For multiple connected components apply independently (integer image direct product of component images) even if boundary variables had coupled original rows, since their actual values are fixed in this fiber. These give exact integer boundary-projection equations: one signed sum equality per balanced component, one parity condition per unbalanced component. They do not automatically characterize Boolean extendibility.

## 3. Exact primitive free-chord integer projection and bounded-dimension criterion

Let h=e−m+1 be graph cycle rank for connected component. If affine integer fiber nonempty, its integer difference lattice has rank h in balanced case, h−1 in unbalanced. More strongly choose actual free chord coordinates giving primitive integral parametrization:
- Balanced: arbitrarily set all h chord variables to any integers. Every chord oriented so subtracting their contribution leaves zero-sum RHS exactly when the signed component equation holds. Solve remaining tree edges uniquely by leaf elimination over integers. Thus each tree variable an integer affine function of the h actual chord values. Any integer solution projects to those actual chord values, with reconstruction inverse.
- Unbalanced: fix one same-sign chord e*. Arbitrarily set all other h−1 chords to integers. The total-sum equation uniquely determines e*:
z_{e*}=(Σ c'_v − Σ_{other chords f} (columnsum D'_f) z_f) / (columnsum D'_{e*}).
Denominator ±2; numerator even by integer projection condition and other column sums 0,±2. Hence z_{e*} integer affine function of free chord variables, with all coefficients integral (constant included). Subtract all chord contributions; solve remaining tree edges uniquely over integers. Again full integer solution fiber bijective to Z^{h−1} by actual free chord coordinates.

The affine maps have identity rows on chosen free coordinates, so their homogeneous embeddings primitive (integral coordinate projection left inverse). There is no hidden determinant divisor beyond the one explicit even-sum condition. Affine real dimension likewise h (balanced) or h−1 (unbalanced). Thus for any fixed feasible boundary, exact Boolean extension space has real affine hull dimension at most this number; all Boolean solutions can be enumerated from at most2^{that dimension} actual free chord bits, solving and checking all internal bits Boolean. For several components dimensions add, so a local combinatorial sufficient condition for bounded-dimension solution fibers is bounded total of these adjusted cycle ranks. No supplied feasible Boolean reference, no generic graph cycle-rank bound, no assertion boundary assignments themselves low-dimensional if not fixed.

## 4. Exact Boolean extension by ordinary matching, not just integer projection

Now boundary bits Boolean. Let k_r=1−(#true fixed boundary literals in row r), the required number of TRUE internal literals. If k_r<0, no Boolean extension. Otherwise k_r∈{0,1}. This is different from affine signed RHS c_r, which also subtracts constants of negative internal literals.

Create one required row vertex for each k_r=1; remove rows with k_r=0 from matching graph (no true internal literal allowed there).

For each internal variable e with endpoints u,v:
- Same-sign literals: both endpoints true together or both false together. Insert a direct edge between corresponding remaining row vertices if both exist. Choosing it means both literals true, not choosing means both false. If either row removed, cannot choose, so both forced false (correct). Actual variable value determined by its literal sign.
- Opposite-sign literals: exactly one endpoint true for either binary x_e. Introduce distinct REQUIRED auxiliary vertex a_e, join to each endpoint row vertex that exists. Exactly one incident match to a_e is required, identifying which actual literal true. Both endpoints removed leaves isolated required a_e and true infeasibility. If only one remaining row, unique allowed choice.

Every vertex of constructed graph required, so ordinary perfect matching feasibility. Parallel same-sign direct edges retain actual variable identifiers. A Boolean satisfying assignment yields a matching: each variable's true endpoints encoded by its edge/aux choice, and each retained row receives exactly one true internal literal. Conversely any perfect matching decodes all actual variable bits, each retained row has exactly one internal true contribution, removed rows zero, hence every original signed exact-one row true. Arbitrary additive signed variable costs c_e(0),c_e(1) handled by direct edge cost difference from fixed both-false baseline, or auxiliary edges carrying actual selected variable value cost. Thus this is an exact polynomial weighted Boolean extension backend on degree-two interiors, not an integer-lattice-only feasibility test.

## 5. Counterexample: integer boundary extendible, dimension0, but Boolean impossible

Five row vertices arranged as cycle C5. Each edge internal variable e_i joins vertex i and i+1 (indices modulo5), both literals POSITIVE. Each row has its two edge literals plus one private fixed boundary literal. Set boundary literal false at vertices1,3, true at2,4,5, so required internal true counts c=k=(1,0,1,0,0). This graph unbalanced (all same signs around odd cycle), h=1. Sum original c even, so integer extension exists and real fiber dimension h−1=0, unique. Explicit equations e5+e1=1,e1+e2=0,e2+e3=1,e3+e4=0,e4+e5=0 give integer solution (e1,e2,e3,e4,e5)=(0,0,1,−1,1). Verify all equations. Nonboolean because e4 negative. Boolean matching graph has only row vertices1,3 remaining, nonadjacent in C5, so no perfect matching. This shows the precise even-sum integer projection condition does NOT suffice for exact-one Boolean extension, even zero-dimensional fiber. The signed graph matching backend retains necessary Boolean bounds.

## 6. Scope

Exact formal lattice image and actual primitive projection for signed degree-two internal row graph, with direct graph-balance/odd-cycle criterion and Boolean matching. Graph agent's earlier row-tree quota projection is adjacent special case (tree balanced, unique integral fiber under root signed total, plus Boolean bounds); this theorem covers general cyclic multigraphs and exact index-two torsion. No generic degree-two decomposition, no general cubic signed-overlap dimension claim, and no external application.