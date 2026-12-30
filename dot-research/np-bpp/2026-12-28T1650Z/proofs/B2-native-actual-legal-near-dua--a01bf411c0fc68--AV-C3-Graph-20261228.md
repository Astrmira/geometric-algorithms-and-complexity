# B2 native actual legal near-dual row set: exact-size bipartite good-edge color-parity slices, odd-color rainbow subpacking and measured legal near guarantee

**Scope.** Given an actual legal near-dual row selection U (not necessarily exact), reduce a constructive primal near witness to a maximum odd-color parity matching on measured exact size slices of one actual good-edge bipartite graph. Returned witness is a literal original material packing, with exact legal weight and physical D, not the result of ignoring paid endpoints. Use C3's prior near-dual and reference perfect-matching SCC parity-span/fingerprint machinery. C3 independently confirmed this specialization is distinct from the prior paid non-U endpoint relaxation and required/optional parity target cost-span: here every selected good edge has both actual outside-U endpoints respected and we optimize number of odd colors, then extract a genuine rainbow submatching. No universal dual seed, bipartiteness, small parity rank, or original gap solver is claimed. No raw experiment.

## 1. Actual near-dual count and true target restriction

The actual square positive cubic inventory has N original rows and N original materials, with each material in exactly three distinct actual rows. Native primal exact target is a selection of materials touching each original row exactly once. In the dual transpose formulation a row selection U⊂original rows is legal if |U|<=floor(N/3). Let t_m be the count of selected U rows incident to actual material m, and let b_j count materials with t_m=j for j=0,1,2,3. Put

    D_dual = b_0+b_2,
    B = b_0+b_2+b_3 = number of actual bad materials
                         whose U count is not exactly one.

Because every selected row is incident to three materials, 3|U|=N−b_0+b_2+2b_3; legality gives b_0>=b_2+2b_3. Therefore b_3<=D_dual/2 and

    B <= (3/2) D_dual.                                    (1)

We are given U (or it was produced by a separately verified algorithm). Compute all actual counts independently.

For each good material m with t_m=1, its three distinct actual original row incidences consist of one U owner (call this its color) and two distinct non-U endpoints. Make an edge for this material between those two outside rows. Keep every actual good material as a distinct edge ID (parallel edges allowed). Include all outside-U row vertices, even isolated ones. The resulting graph G_good is on original row IDs outside U, colored by original row IDs inside U. Each edge consumes exactly those three actual physical row incidences. Bad materials are omitted from this graph.

The required graph hypothesis is that G_good is bipartite; verify by exact graph traversal, choose any bipartition L,R (isolated vertices can be assigned consistently). Neither the existence of a dual near word nor the original highgirth promise alone is asserted to force this bipartiteness hypothesis.

If a true primal exact word S* exists, its weight is W=N/3 (hence N divisible by3). Removing all its selected bad materials leaves a set of good material edges M*. Because S* touches each original row exactly once, its good edges form a matching on the two outside-U endpoints and have distinct U colors. This is a literal rainbow matching of size s* with

    W−B <= s* <= |U| <= W.                                (2)

The lower bound removes at most all B actual bad materials, not an unknown fraction of incidences. If N is not divisible by3, exact YES is impossible; the near packing/witness construction below still has its usual legal meaning. If W−B<=0 the near guarantee can be trivial; the measured useful regime is small B.

## 2. Exact matching-size slice via ordinary bipartite perfect matching

For each integer s with 0<=s<=min(|L|,|R|), define a balanced auxiliary bipartite graph G_s. Retain all good original edges and their actual color labels. Add |R|−s dummy left vertices and connect each to every original right vertex. Add |L|−s dummy right vertices and connect each to every original left vertex. There are NO dummy-to-dummy edges. Label every dummy edge by the zero color vector (not a physical material). Both new shores have |L|+|R|−s vertices.

Any perfect matching in G_s uses exactly s original-to-original edges: its dummy left vertices consume |R|−s original rights, leaving exactly s original rights to match original lefts; the analogous left count agrees. Conversely any matching of exactly size s in G_good extends to a perfect matching of G_s by arbitrary bijections between unmatched original rights and dummy lefts and between unmatched original lefts and dummy rights. All these edges exist by construction. Thus *perfect matching parity vectors in G_s* are exactly the parity vectors of physical good matchings of size s; dummy edges have no color contribution.

This is an exact fixed-size slice, not a relaxation permitting ignored endpoint conflicts. All original edges keep both their actual endpoints in the matching. No bad actual material or dummy edge will be used in the returned physical word.

Choose a range of slices including every possible s* in (2), e.g. integer max(0,W−B)<=s<=min(|U|,|L|,|R|). Empty slices detected by ordinary bipartite matching can be skipped. More sizes can optionally be examined. The key measured premise is that some slice containing a sufficiently large rainbow matching (in particular the s* supplied by a true primal target) has favorable parity-affine rank; no assumption says all such slices do.

## 3. Exact attainable odd-color optimization on a measured small affine syndrome rank

Let C=|U|. Color an original edge e by its unit vector ell(e) in GF(2)^C, and dummy edges by zero. The color parity syndrome of a perfect matching M of G_s is

    z(M)=sum_{e∈M} ell(e) in GF(2)^C.

Its odd-color count is wt(z(M)). We wish to find a matching attaining a maximum odd-color count in a measured slice, without requiring every color to appear exactly once or requiring a prescribed all-ones parity. Use C3's prior exact SCC parity-span and randomized matching fingerprint machinery, summarized here to clarify the actual support guarantee.

Find a reference perfect matching M0 if one exists. Contract each reference pair to a vertex i (left endpoint i, right endpoint i). A nonreference edge from left i to right j gives a directed arc i→j, including possible parallel self-loops if a distinct edge shares the reference endpoints. Label it

    a_e = ell(e) + ell(reference edge at i).

A perfect matching differs from the reference by vertex-disjoint directed cycles of this graph, and its parity difference is the sum of their arc labels. Conversely a simple directed cycle can be flipped to obtain an actual perfect matching whose parity difference is that cycle sum. Hence the linear span H_s of all attainable parity differences is exactly the span of sums of directed-cycle arc labels. Inter-SCC arcs cannot participate in such cycles or any perfect matching and may be omitted.

Within each directed strongly connected component choose a root and actual directed paths from root to each vertex, with parity-label sums p_i; also choose paths back to root. For each intra-component arc i→j form the adjusted label

    w_e = p_i + a_e + p_j.

It belongs to H_s: it is the sum of the labels of the closed walk root→i→j→root and root→j→root using the same chosen return from j, both decomposable into directed cycles. Conversely every cycle sum equals the sum of the adjusted labels on its arcs (path potentials cancel). Thus the span of the explicit w_e is exactly H_s. Reference edges themselves have adjusted label zero. Compute a basis of H_s by actual binary elimination and express all retained arcs' adjusted labels in its coordinates. Let r_s=dim H_s, a verified measured rank.

The possible parity set of the slice is a SUBSET of z(M0)+H_s. We DO NOT assume every vector in this affine hull is attainable. To test actual matching support, apply the exact group-algebra determinant fingerprint of the prior C3 method: over a finite field of characteristic two, give each distinct augmented edge a separate indeterminate t_e and its compressed group label X^{w_e}, and put their sum in its bipartite matrix entry. Reference edge labels zero and dummy original colors zero are handled as above (adjusted dummy arc labels may of course be nonzero relative to M0's parity). The determinant over the commutative group algebra of GF(2)^{r_s} has one distinct monomial per actual perfect matching; its group component is the parity difference between that matching and M0 because the cycle potential shifts cancel. Distinct matchings, including choices of parallel physical edges, have distinct edge-variable monomials. Thus the coefficient polynomial of a group vector is identically zero iff no actual perfect matching realizes that parity. This is precisely why the method does not confuse affine-hull membership with attainable parity.

Evaluate each t_e at independent random finite-field elements, with field size at least twice the number of augmented left vertices. A nonzero coefficient polynomial has total degree that number and so survives with probability at least one half by Schwartz–Zippel. Identically zero components can never become nonzero. Compute the exact determinant by a division-free determinant algorithm over the commutative group ring (e.g. Berkowitz as in the prior fingerprint proof), not field Gaussian elimination with illegal zero divisors. Ring arrays have size 2^{r_s}, naive multiplication cost 2^{O(r_s)}. Thus time polynomial in the explicit augmented graph and 2^{O(r_s)}, including exact finite-field arithmetic.

From nonzero evaluated components, take one whose actual parity z(M0)+h has largest Hamming weight. Reconstruct an actual perfect matching deterministically conditioned on this nonzero evaluated coefficient: expand the determinant coefficient along a remaining left vertex, select an incident edge whose summand (its exact scalar times the smaller submatrix's shifted coefficient) is nonzero, remove that row/column and adjust the target group vector. Since the current coefficient is nonzero, at least one summand is nonzero. Continue to a full matching and verify its actual color parity. Keeping the original adjusted labels for this self-reduction is correct because the final selected full matching's total still equals its original compressed parity difference. Dummy edges are removed from the physical matching after reconstruction.

For any particular attainable optimum parity syndrome in a slice of measured small r_s, a random fingerprint succeeds in retaining it with probability >=1/2. Independent repetitions keeping the best verified odd-color count amplify success. No false attainable syndrome is created. A failed trial or rank cap is UNKNOWN for the slice optimization, not a proof of no matching beyond the separately exact ordinary matching feasibility check.

Inspect the measured ranks of the candidate size slices using the polynomial SCC acquisition; run the fingerprint only for those within the chosen rank budget. Under the premise that a useful large-rainbow slice has r_s<=r_0, this gives a measured exact/near optimum with time 2^{O(r_0)} poly(N) (and repetitions) on the favorable slices. If r_0=O(log² N) this is QP. The dummy augmented graph size is polynomial in N, and its actual parity colors refer only to original U owners.

## 4. Actual odd-color rainbow subpacking and legal D

Let M_good be the real original-edge matching returned by the slice optimization (discard every dummy edge), and let O be its number of odd-parity colors. For each odd color choose ONE edge of that color in M_good; ignore its other edges and all even-parity colors. The resulting set S of ACTUAL good physical material IDs has exactly O elements. The choice is possible because odd parity implies at least one such actual edge, and distinct odd colors refer to disjoint sets of edge IDs.

S is a true physical packing:
* all its outside-U row endpoints are distinct between different edges, since it is a submatching of the original good graph;
* all its U-row owners are distinct, by one edge per chosen color;
* no U-row owner is an outside-U endpoint, and each good edge's two outside endpoints and one inside owner are its three distinct actual original row labels.

Thus no original row is hit more than once. This is an actual disjoint triple family, not merely a color-parity witness with possible endpoint collisions. Its physical weight is O<=|U|<=floor(N/3) (also 3O distinct original rows imply the same). All touched rows have selected count one, all other rows zero. Hence native legal defect is EXACTLY

    D(S)=N−3O.                                            (3)

No physical trim, repeated row correction, or deleted endpoint assumption enters this identity. Always verify the literal returned actual material IDs and all original row counts.

Under the true target premise of §1, assume the slice s* of its good rainbow restriction (or any examined measured-small-rank slice with a rainbow matching of at least s* size) is eligible in the measured rank budget. The exact-size graph for that slice has parity optimum O>=s* since the rainbow matching has one bit of each used color. Successful repeated fingerprints therefore produce (with the stated probability) a genuine legal packing satisfying

    D(S) <= N−3s* <= 3B <= (9/2) D_dual.                  (4)

For a requested fixed gap epsilon, a sufficiently near dual word plus the measured eligible slice suffices for conditional primal YES witness search: the independently verified physical legal defect below epsilon N cannot occur on a true fixedgap NO instance. Failure to find a good enough packing is not exact native NO, and no universal dual seed or small-rank slice theorem is claimed. This is a distinct clean packing special case alongside C3's own general paid-row near-dual solver (which can explicitly relax paid endpoint conflicts and target a prescribed parity/cost bank).

## 5. Honest size-slice rank barrier and scope

Arbitrary matching color syndrome affine rank can already be huge even on easy inputs because singleton edges supply all present color unit vectors. Exact-size augmentation is important: it avoids automatically including every singleton in the measured slice. But it does NOT guarantee low rank on near-full slices either.

Suppose there is a rainbow matching M* of size s*>1 with distinct colors. For any 1<=s<s*, every subset of exactly s edges of M* is a matching valid for the exact size-s slice. For any two distinct colors c,d of M*, choose s−1 other edges from the remaining s*−2 (possible since s<s*), and compare adding color c versus d. Their parity difference is e_c+e_d. These swap vectors span the even-parity subspace of dimension s*−1 on the M* colors. Thus the EXACT affine syndrome rank r_s of the size-s slice is >=s*−1, even if s=s*−1. Size zero is trivial and excluded from the statement. Low measured rank is particularly restrictive for slices just below a large rainbow matching, and may be plausible on a specific top-size/other specially constrained slice, not generically inferred by dummy augmentation. No algorithmic lower bound on a different near-packing method follows.

The near-dual route preserves actual row incidences, legal packing, and true parity attainability, but selecting an appropriate legal U and finding eligible low-rank bipartite slices are measured inputs/conditions. It is not a general NP/B2 solver.

**Independent checks:** C3 confirmed no identical supplied paid near-dual odd-color objective (distinct from his endpoint-paid/required parity model) and conceptually verified exact dummy size slice, physical packing and rank barrier. Graph independently verified actual disjoint-row packing count/legality, true target size restriction, near bound, exact slice and measured rank caveat. The SCC/fingerprint math credits C3's preceding proof. No raw data run.
