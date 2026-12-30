# Harmonic COLOR-image compression at arbitrary genus: exact tree-cotree decomposition, orthogonal cochain energy, and a true native spectral limit

2026-12-27. Cross-domain topology/Hodge-style projection plus actual labeled matching and physical near-cover accounting. Genus may be linear; the new label parameter is only the rank of the harmonic TRUE COLOR image, with a measured residual cochain energy. Includes a rigorous limitation of this uniform spectral/Gram certificate on actual logarithmic-girth native cubic row-colored inputs, and a strict high-AB-girth SOURCE class showing the parameter distinct from genus and full color variation rank. No general solver lower or NP inclusion.

## 1. Actual tree-cotree decomposition in color space

Let the actual tripartite source have AB projection of separate true edge IDs, |A|=|B|=m, actual color count map F (matrix F_{ce}=1 iff edge's true color is c), oriented endpoint incidence B (edges A→B). For any perfect matching M its count is F1_M. Differences z=1_N−1_M are integral circulations, Bz=0. Actual color degree at most D_c (use a common bound Bdeg≥1), so any simple signed cycle's net coordinate magnitude is at most Bdeg. All labels actual.

Take any verified connected orientable cellular rotation embedding (possibly huge genus). Choose primal spanning tree T and dual spanning tree T* using only primal edges not in T. Existence and integral face potentials proved in the previous homology note: removing primal-tree edges leaves the dual connected because a separating face subset with boundary supported in T would be a nonzero tree circulation. Let K be the remaining primal edges, |K|=2g_surface. Fix a root face f0. For any actual integer or real edge vector z, choose linear face potentials h(z), h_f0=0, to match z on dual-tree edges via the signed face boundary ∂_2h. This is uniquely solved along T* by integer path differences. Define L(z) as restriction of z−∂_2h to K. For a circulation z, the residual circulation z−∂_2h is supported only in T∪K, and has a unique expansion

z−∂_2h(z) = sum_{e∈K} L_e(z)·Z_e,

where Z_e is the oriented simple fundamental cycle of the primal tree T plus actual edge e, normalized to coefficient+1 on e. To verify: subtract the displayed cycles to clear every K coordinate, remaining circulation supported in T is zero. This holds over integers or reals; no denominators needed.

Let lambda_f=F ∂_2 1_f be the actual color curl of oriented face f (signed boundary with real edge IDs). Let R have columns rho_e=F Z_e for e∈K, the actual color gains of those fundamental cycles. Define linear face transport cochain J by

J z = sum_f lambda_f h_f(z).

Then for EVERY real circulation z,

F z = J z + R L(z).                                                    (1)

This is the exact color image decomposition of the tree-cotree cycle splitting, not a bound. J supported only on true primal edges of T*: each h_f is a signed path sum on the dual tree. More explicitly the column J at a dual-tree primal edge is, up to its fixed sign, the sum of lambda_f on one dual subtree separated by that edge from root f0. All J coefficients exact integer sums. Each rho_e coordinate is bounded by Bdeg in magnitude because Z_e is a simple ACTUAL cycle (including a possible parallel digon), traversing each edge at most once and only Bdeg edges of the color exist in the entire true graph. For disconnected AB, perform this in each component with its own rotation/tree/root, concatenate the columns and edge supports, using the same actual global color vector space. Identity (1) holds per component and for global circulations.

Define the actual HARMONIC COLOR IMAGE W=span_Q{rho_e:e∈K} within color coordinate space, with rank h. W may be much smaller than actual surface homology dimension 2g. Compute a basis w_1,...,w_h consisting of actual independent rho_e columns by rational Gaussian elimination (each is a real cycle color count difference bounded coordinatewise Bdeg). Let Q_W be the rational orthogonal projection onto W^perp, given by I−U(U^T U)^−1U^T for basis matrix U (zero basis yields identity). Define the residual color cochain A_res=Q_W J. All these are actual polynomial-size matrices with polynomial rational bit lengths: integer face/subtree sums bounded polynomial in graph size, integer basis entries bounded Bdeg, Gram inverse denominator bounded by determinant of polynomial-size integer matrix. No irrational numerical projection oracle is required.

## 2. Exact harmonic-image labels, no genus enumeration

Given desired integral color count b (all1 for balanced 3DM), require a perfect matching M to have only the following h actual scalar label sums:

w_i^T n(M) = w_i^T b   for i=1,...,h.

This is a true necessary condition for any target exact b matching. The linear label of an actual edge e in coordinate i is precisely w_i,c(e)∈[-Bdeg,Bdeg], because it contributes one true color. This coefficient bound comes from the actual fundamental simple cycles, not a long arbitrary integral homology basis inverse. If the class is nonempty, find any actual matching in it by the previous actual labeled determinant oracle: shift each label power by+Bdeg per selected edge, degrees≤2 Bdeg m, distinct actual edge tau variables, interpolate the coefficient for the fixed prescribed targets+b shifts, recover an actual witness by force/delete coefficient self-reduction. Use finite-field evaluation with Schwartz-Zippel amplification; every returned actual edge set and all true label sums checked. For h=O(log input) and Bdeg fixed or polynomially bounded actual degree, this is randomized QP input^{O(h+1)}, independent of the actual surface genus. There is no enumeration of the 2g ordinary homology coordinates, nor fixing a specific full homology class. If true exact target exists the class is nonempty; false negatives only as in the known labeled matching oracle. Class infeasibility does not imply a fixed-gap residual lower bound beyond its exact necessary-condition conclusion.

For any two actual class matchings, their count difference g=Fz lies in W^perp because the h actual labels agree. Applying Q_W to identity (1) cancels all harmonic contributions regardless of their topological periods:

g = Q_W F z = Q_W J z = A_res z.                                      (2)

This is an exact orthogonal elimination of color-visible homology, not an oblique coordinate projection with potentially large inverse amplification. Crucially M,N need NOT have the same integral homology class; only these color-image inner products are retained. One may preserve the labels while switching combinations of actual disjoint cycles, but the uniform near criterion below does not even need that: a whole matching difference lies in the class.

## 3. Uniform actual Gram/PSD certificate and direct near word

For the columns A_e of A_res define exact nonnegative rational Gram energy

E_abs = sum_{e,f actual edges} |<A_e,A_f>|,

and optionally a verified rational operator upper lambda≥||A_res||_op² (e.g. exact rational PSD check lambda I−A_res^T A_res⪰0), with bound E_op=2m lambda. These are mechanically checked quantities, not inferred from the unknown target.

For any actual two class PMs, z=1_N−1_M has coefficients 0,±1 and at most 2m nonzero entries. By (2),

||n(N)−n(M)||² = ||A_res z||²
  <= E_abs,   and   <= E_op.

Take E=min of any available valid bounds. More generally for a set of physically edge-disjoint cycle GROUPS each preserving these labels (so (2) applies to its circulation gain), their total squared color gain also obeys E_abs and E_op if their union uses≤2m edges: even cross terms in Gram sum can occur at most once across disjoint supports, and summed vector squared lengths≤2m for operator bound. This applies to actual groups, not arbitrary gain decompositions with shared edges.

If true target b is in the convex hull of count vectors of this exact label class (in particular if an actual target exists), then ANY actual class PM M found above obeys ||n(M)−b||²≤E: express b as a convex combination of true class count vectors, apply Jensen to their difference vectors and the uniform bound. No need find that decomposition or know a hidden witness. If the class has no such convex target the guarantee is only not applicable; always directly evaluate the returned actual color counts. For balanced |C|=m,b=1, we get L1≤sqrt(m E). Delete all duplicate actual matching edges per color except one; proper actual 3DM packing size m−d with d=L1/2. On genuine verified dual-row-colored native inventory (each material exactly one A/B/C physical row, each part m=N/3), that is legal true selected weight W=m−d and exactly 3d uncovered actual rows, D=3d. Thus

D/N ≤ (1/2) sqrt(E/m).

E=o(m) is a meaningful sufficient small-gap criterion even at large genus, if h remains small enough for labeled matching. A returned actual D below the specified NO gap certifies the YES side of that promise; a larger output or oracle failure is not universal NO. The actual source/compiler-specific physical packing backfill can also be used when applicable. A measured swap-energy bank may be sharper than this uniform class bound, and is not asserted equivalent. No generic property of h or E.

## 4. Rigorous true native highgirth limitation of THIS uniform Gram/PSD certificate

In fact the uniform E_abs and E_op just defined cannot be o(m) on a genuine highgirth cubic native inventory with verified dual row partition if h=o(m). This is an important honest obstruction to this particular uniform spectral route, NOT to actual disjoint-cycle swap energy or arbitrary solvers.

Let the actual native N=3m rows/materials incidence matrix be A_full. Each true row and column has three ones. After arranging A/B endpoint rows first and C rows last, and multiplying all rows from one bipartite endpoint side by −1, A_full equals [B;F] where B is oriented endpoint incidence (choose sign convention A→B) and F actual color incidence. These row sign flips preserve singular values. The established highgirth real-nullity theorem for the true native inventory gives nullity_R A_full=O(N/g_inc)=o(m) for growing incidence girth (from the earlier cubic incidence adjacency Christoffel bound). We use only this proved rank conclusion. Since each row/column absolute sum is three, ||A_full||_op≤sqrt(||A_full||_1||A_full||_infty)=3.

For any integer matrix of real rank r, the product of its r nonzero squared singular values equals the sum of squares of its r-by-r minors, by the coefficient of the Gram characteristic polynomial and Cauchy-Binet. At least one such integer minor is nonzero, so the product of the nonzero singular values is at least one. Let delta=3^(−8). If k nonzero singular values of A_full are ≤delta, then

1 ≤ product_nonzero σ ≤ delta^k 3^(r−k),

which implies k≤r/9≤N/9=m/3. Including its o(m) genuine zero singular values, at most m/3+o(m) right singular directions have value≤delta. The subspace on the other singular values has ||A_full u||≥delta ||u||.

Let V=ker_R B be the actual AB cycle space. Its dimension is at least m (rank B≤2m, more precisely dim=m+#components). Intersect V with the high-singular subspace of A_full: dimension at least dim V−(m/3+o(m))≥2m/3−o(m). On this intersection ||F u||=||A_full u||≥delta||u|| because B u=0. Impose additionally that F u⊥W: this adds at most h independent linear equations. Hence there is a subspace of dimension at least 2m/3−o(m)−h on which

||Q_W F u||=||F u||≥delta||u||.

By (1), A_res u=Q_W F u on every circulation. Choose an orthonormal basis of that subspace and extend it to the full actual edge space. The Frobenius norm is the sum of squared image norms over any orthonormal basis, so

||A_res||_F² ≥ delta² [2m/3−o(m)−h].

If h=o(m), this is a strict Omega(m) bound (constant tiny but positive fixed). Gram entrywise absolute sum E_abs includes its nonnegative diagonal term sum=||A_res||_F², so E_abs=Omega(m). Also ||A_res||_op≥delta on a nonempty such subspace, so E_op=2m lambda≥2m delta²=Omega(m). Neither displayed certificate can become o(m) on this true highgirth native class with sublinear harmonic label rank, regardless of embedding, dual tree, or its measured J. This rules out an overly optimistic UNIFORM Gram/opnorm bound at vanishing desired gap. It does NOT lower-bound actual signed color gains of disjoint physically realizable matching cycles; those may have far more cancellation than the absolute Gram norm or worst spectral vector, and the measured swap theorem remains logically separate. It also says nothing about reduced symbolic sources without the actual native highgirth rank property.

## 5. Strict high-AB-girth, large-genus SOURCE control with small harmonic image and sublinear Gram energy

This construction shows the compression parameters genuinely differ from genus and whole color variation rank even with a growing-girth AB projection. It is NOT a highgirth native incidence source (most owned color pairs repeat), and its easy known exact witness is only a structural control.

### Actual cubic growing-girth AB graphs with many designated facial cycles

Take q disjoint even cycles of length 2l, with alternating A/B vertices on each, l=ceil(log2 q) for large q. Thus each AB side has m=q l vertices. Add an independent uniform perfect matching M0 between the two sides, giving cubic bipartite multigraph (parallel initial matching/factor edges allowed). The disjoint designated 2-factor cycles are fixed and have lengths Theta(log m).

Choose g=floor(log2 m/100), so 2g is eventually below the designated factor cycle lengths. Every actual simple cycle shorter than 2g contains an M0 matching edge. The standard direct exposure count gives expected number at most O(2^(2g)): rotate any such simple cycle so its last traversed edge is an M0 edge; choose starting vertex and nonbacktracking port choices (O(m 2^ell) at length ell). Expose the random matching only when traversed. For a closed simple candidate with last edge random, its terminal and starting required matching ports are unexposed before that edge (otherwise a previously visited matching neighbor would violate simplicity). Conditional probability of its demanded closure is at most 1/(m−ell). Factor edges are fixed. Union count over lengths gives the bound (overcount harmless). Markov gives at most m^(1/8) short cycles with probability 1−o(1).

While a short cycle exists, choose an actual M0 edge e on it and a donor actual M0 edge f both of whose endpoints are at distance>2g from every current short-cycle vertex. There are m matching edges; degree3 ball counting excludes O(m^(1/8) g 2^(2g))=o(m) of them, so one exists throughout. Swap their bipartite endpoints, preserving the fixed 2-factor and M0 matching. No new short cycle: one new edge requires an old untouched short path between far endpoint groups, impossible; for both new edges, either an old path crosses far groups, or the old paths join the endpoints of e and f separately, in which case the alternate path of f has length at least 2g−1 because it belonged to no short original cycle. Thus the short-cycle set only decreases; at most the initial number of repairs. After repair actual AB graph has girth≥2g and no parallel edges. If disconnected, join components by swapping any M0 edge from one with an edge from another. Removing one such edge leaves each component connected because each original factor cycle can split alternately into two PMs and together with M0 gives three PMs, so every edge on a cycle. The two new cross edges join; any new cycle must use both and an old alternate path in each old component of length≥2g−1. Hence no short cycle created. Continue to connectedness, preserving the designated factor cycles and actual M0. This is a straightforward highgirth graph construction, not a source hardness reduction.

At each primal vertex choose its cyclic rotation so the consistently oriented designated factor cycle passes from its incoming cycle edge directly to its outgoing cycle edge along one face walk (third matching edge on the other side). Since factor cycles are vertex-disjoint, these choices are compatible and create an actual distinct face per factor cycle. The resulting orientable cellular rotation embedding may have other faces; it has linear genus by the earlier cubic high-AB-girth Euler bound F≤3m/g. In particular there are many actual designated faces, q=m/l.

Choose primal T by removing one edge from each factor cycle (one actual omitted edge per designated face), leaving disjoint spanning paths, then select q−1 M0 edges to connect those paths as a tree (contract them, connectedness ensures possible). Each designated face now has exactly ONE boundary edge outside T, its omitted edge. That edge is incident in the complement dual to the designated face as its unique edge, with other face distinct (the oriented designated face boundary uses only its own cyclic darts; the opposite dart is not part of that face). Therefore it belongs to every dual spanning tree T*. This uses actual oriented faces, not an assumed straight-line drawing. So there are q distinct actual omitted factor edges in T*, whose A owners are distinct across cycles.

### Owned-color swaps and measured parameters

Start with one true color c_a per A vertex a; every edge incident to a has that color. This defines actual proper triples, every A/B/color degree3, though repeated A/C pairs are allowed. Every PM has exactly one of each color initially, and the color cochain F_owned vanishes on all circulations (sum coefficients at each A zero).

Fix any constant 0<beta<1. Choose s=floor(m^beta) pairs of distinct omitted factor edges, all 2s in T* and with different A owners (q=m/l≫2s). Swap the two owned color labels within each pair, leaving all other edge IDs alone. For pair j the perturbation cochain P has two columns +d_j,−d_j, with d_j a signed difference of the two associated true colors; supports of d_j for different pairs are disjoint. P supported on dual-tree edges T*. Because none of these edges belongs to a fundamental primal T cycle of an edge in K, they contribute zero to the harmonic image R. Their face transport matrix J is exactly P: for ANY edge vector z the dual-tree potential satisfies (∂_2 h)_e=z_e on T*, so P∂_2 h=Pz. Thus the actual computed J contribution from this perturbation equals that two-column sparse cochain, not just equivalent modulo cycles. F_owned gives no face curls or harmonic contributions.

Add one more swap between two distinct M0 edges e0,f0 NOT in T, with e0∈K, whose A owners are distinct from the chosen 2s residual colors (choose/exclude owners in either order). These exist for large m: M0 outside T has m−q+1 edges; at most F−1≤3m/g of these belong to the dual tree, leaving many in K, and excluding O(s) owners leaves many still. Distinct M0 edges have distinct A owners. Both are non-tree primal edges. The new perturbation has two ±d0 columns in a true color pair disjoint from all residual color pairs. On the fundamental cycle of e0 it contributes exactly ±d0 since f0 also non-tree and not e0. Thus the harmonic image is exactly W=span d0, h=1; every other possible harmonic column is a multiple of d0 (P vanishes on K fundamental cycles). The computed face transport of these new columns has image in span d0, so orthogonal projection Q_W kills it, while preserving P (disjoint color supports). Consequently A_res=P exactly. Its entrywise Gram energy is EXACTLY E_abs=8s: each two-column pair ±d_j has four absolute inner products of value2 and distinct pairs orthogonal. Hence E_abs=o(m), while genus grows linearly. (Operator norm alone would not give this improvement: each nonzero pair has squared singular value4.)

The actual full color variation rank is s+1, not small. For each chosen omitted primal non-tree edge e_j, its fundamental T cycle contains no other non-tree swapped edges and has gain ±d_j; the e0 fundamental cycle gives d0. These vectors independent by their disjoint colors, and all variation contained in their span. To see this is ALSO the span of actual PM count differences over the reals, use the strictly positive fractional assignment x=1/3. For any real circulation z a sufficiently small perturb x±epsilon z remains nonnegative with unchanged endpoint sums, hence is a convex combination of actual perfect matching indicators. Therefore the linear image Fz lies in the span of true color count differences, not just virtual cycle data. The exact target matching M0 remains exact: it uses neither residual omitted factor edge in each pair, and uses both e0,f0 whose owned colors were exchanged. The target is for control only, not used in the harmonic-label near algorithm.

The final actual triples are proper/distinct (AB edges simple), connected, each A/B/color degree3. Their AB projection has logarithmic girth and every embedding large genus, and the actual full color variation rank grows as m^beta, while h=1 and E_abs=8s=o(m). Thus the cochain parameters are strictly distinct from small genus or small whole-color rank. This is deliberately an easy perturbative SOURCE family: source's full tripartite incidence contains repeated A/C pairs and short cycles (owned colors), so it is NOT a logarithmic-girth native inventory and does not contradict section 4. It supports the scope of the compressed-cochain sufficient certificate, not a hard source benchmark or new universal reduction.

## 6. Scope

Integer homology splitting, actual bounded label coefficients, orthogonal color-image removal and actual Gram energy give a conditional near-cover certificate at arbitrarily large genus. The uniform norm obstruction rigorously excludes one optimistic generic native strategy; measured matching-cycle energy and target-specific algebra remain open. No general NP inclusion. The growing source family is a paper construction, no new finite randomized stock sampled.
