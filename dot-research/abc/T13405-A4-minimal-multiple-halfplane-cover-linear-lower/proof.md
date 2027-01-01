# Minimal multiple halfplane covers and a new obstruction to local hidden-label budgets

## Theorem

Let N(k,2) be the largest size of an inclusion-minimal k-fold cover of the entire plane by open halfplanes. For each odd k≥3 and each even k≥4, respectively,

    N(k,2) ≥ 4k−2  (odd);
    N(k,2) ≥ 4k−4  (even).

The covers can be taken in strict generic position and rational. In particular a minimal 3-fold cover can have ten halfplanes, exceeding the extrapolated 3k=9 bound.

Equivalently, there are actual spatial stocks with a marked hidden site p of minimum singleton downward cap cardinality k+1, such that every other label q can be covered jointly with p by a downward cap of at most k+1 labels. The number of these partners is 4k−2 or 4k−4 in the two constructions. Thus for all odd k≥3 and even k≥6 this *deepest singleton local degree* exceeds 3k. The global shallow-pair count question is not resolved: other vertices may compensate for this excess. In particular the existing exact T2380 three-label count remains correct.

The precise multiple-cover problem is not newly invented here: Nadler, "Minimal 2-Fold Coverings of E^d", Geometriae Dedicata 65 (1997), DOI 10.1023/A:1004985022580, proved finiteness and N(2,d)=floor(((d+3)/2)^2), hence N(2,2)=6. Kim–Lew, "Leray Numbers of Tolerance Complexes", Combinatorica 43 (2023), Theorem 1.27 and surrounding discussion, gives this attribution and general bounds via tolerant Helly numbers (https://doi.org/10.1007/s00493-023-00044-5). We provide the following explicit general lower construction and its A4 consequence; no priority claim is made against every multiple-cover construction in the literature.

## 1. An angular ratio lemma

Choose any odd integer r≥3. Put m=2r−1 or 2r, and let n_j=(cos(2πj/m),sin(2πj/m)) for 0≤j<m. For any nonzero vector s, at most r of the dot products n_j·s can be negative. Indeed r+1 equally spaced normals span at least r·2π/m≥π; they cannot all lie in the open semicircle on which the dot product is negative.

Whenever exactly r normals are negative, they form a consecutive block; viewed around direction −s, these are precisely the normals of positive scalar product with −s. Their extreme angular positions are separated by 2A, with A=(r−1)π/m<π/2. Because r is odd, the midpoint angle of the block is one of its actual normals. Let t be the angular displacement of direction −s from that midpoint, taken as the representative in (−π/2+A,π/2−A). Their extreme projections have minimum positive cosine cos(A+|t|), while their maximum cosine is at least cos t because the middle normal belongs to the block. Consequently, writing c=cos A,

    max_j |n_j·s| / min_j |n_j·s| ≥ cos t / cos(A+|t|) ≥ 1/c,

where max/min here are taken only among the r negative dot products. The last inequality follows from cos(A+u)=cos A cos u−sin A sin u≤cos A cos u for u=|t|≥0. Thus every block of r negative dot products has ratio at least 1/c.

At exact midpoint direction their magnitudes divided by ||s|| have largest value 1, second-largest c₂=cos(2π/m), and smallest c. We have 0<c≤c₂<1 for these r,m.

## 2. Minimal k-fold cover

Choose

    max(1,c₂/c) < b < 1/c.

This is a nonempty interval because c<1 and c₂<1. For every j form the two open halfplanes

    I_j = {s: n_j·s > −1},
    O_j = {s: n_j·s < −b}.

The two halfplanes of a given j are disjoint. Their union misses exactly the closed strip −b≤n_j·s≤−1. Hence the number of halfplanes containing s equals m minus the number of closed strips containing it.

No point belongs to r different strips: their dot products would be r negative numbers whose magnitudes all lie in [1,b], yielding ratio at most b<1/c, contrary to the lemma. Thus at most r−1 strips contain any point and these 2m halfplanes form a k-fold cover with

    k=m−r+1.

To prove minimality, choose direction exactly opposite to the midpoint normal of any consecutive block of r normals. All other m−r normals have nonnegative scalar product with this direction (otherwise the block would not exhaust all negative ones; this also follows directly from their next angular position beyond π/2). Choose its length R to satisfy

    1/c < R < b/c₂.

This interval is nonempty by the choice of b, and R>b since b<1/c. Thus the middle normal has negative projection magnitude R>b, and its O_j is strictly active. All other r−1 members of the block have magnitudes strictly between 1 and b, so none of their halfplanes is active. The remaining m−r normals have nonnegative projection, so their I_j are strictly active. This point belongs to exactly k halfplanes, with one outward and m−r inward halfplanes. There is strict slack relative to every boundary. Rotating by 2π/m permutes all inward labels transitively and all outward labels transitively. Since each type occurs in such a depth-k witness, every halfplane occurs in at least one depth-k witness. Removing any halfplane fails to cover its witness k times. The cover is inclusion-minimal.

For m=2r−1 we have k=r odd, 2m=4k−2. For m=2r we have k=r+1 even, 2m=4k−4. This proves the bounds.

## 3. Robustness and true physical downward-cap interpretation

Although displayed using exact antipodal halfplanes, the construction can be perturbed arbitrarily slightly in coefficients to have rational coefficients and generic lifted geometry while remaining a minimal k-fold cover.

All strict depth-k witnesses persist. On any fixed compact disk, the k-th largest signed halfplane margin is a continuous strictly positive function: coverage was proved for open halfplanes, not just closed. Its compact minimum is therefore positive. Thus the cover persists there under sufficiently small perturbations.

For large ||s||, choose a sufficiently small constant η>0 so that any unit direction is within |n_j·s/||s||||<2η of the perpendicular orientation of at most one of the m normals when m is odd, or at most two when m is even (only the antipodal pairs duplicate unoriented normal directions). For each other j, one of I_j,O_j contains s with margin growing at least 2η||s||−max(1,b). Small perturbations of the normal vectors leave that margin at least η||s||−O(1). Outside a sufficiently large disk, the perturbed cover therefore contains s in >=m−1 halfplanes for odd m or >=m−2 for even m. The former is at least k for r≥3, and the latter is at least k for r≥3 (equality may occur at r=3). This controls infinity uniformly. Combining both regions and all private witnesses gives an open neighborhood of coefficient data retaining minimal k-cover. Rational data avoiding any prescribed finite nonzero geometric degeneracy polynomials are dense therein.

Given any halfplanes H_i={s: a_i s_x+b_i s_y>c_i}, put the actual lifted labeled points q_i=(a_i,b_i,c_i), together with p=(0,0,0). At slope s, q_i lies strictly below the plane through p exactly when s∈H_i. A cap containing p has boundary at least as high as the plane through p, so it contains those k or more q_i. Conversely any private exact depth-k slope with all signs strict can increase its plane intercept by a sufficiently small positive amount to include p strictly while preserving exactly those k partner labels. Therefore p has singleton depth exactly k+1, and each other label occurs in a cap of that same cardinality simultaneously with p. The chosen perturbation ensures actual distinct projections, no projected collinear triples and no lifted coplanar quadruples.

This is a cardinality-hard obstruction for the hidden-point charging mechanism, not a lower bound improvement for A4 global δ. For example the physical 11-site stock with k=3 has one hidden p of minimum singleton cap cardinality 4 and ten partners already in F₄. A naive extension of the prior F₃ charge six to nine units per such deepest hidden site would fail; a correct global F₄ proof must exchange or deduct counts from other labels.

## 4. Independent exact controls

The companion integer data contain 12 generic physical stocks at k=3,4,5,6,7,8,9,10,13,16,21,24, built by rational approximations and small perturbations, with p added at zero. The native verifier independently checks no projected collinear triple or lifted coplanar quadruple; every actual halfplane-line vertex and all other halfplane signs; min cover multiplicity exactly k; and each label occurring among the strict interior memberships of some vertex with exactly k halfplanes covering it.

This vertex enumeration is exhaustive for the minimum cover multiplicity: a full-dimensional arrangement chamber has a pointed closed polyhedron because all arrangement normals span R²; it has a vertex. The open halfplanes containing this vertex are a subset of those containing that chamber. Conversely at a generic vertex the two tied halfplanes can both be excluded strictly in a nearby open chamber, preserving all other strict signs. Thus each depth-k vertex witnesses an actual strict depth-k chamber and vice versa for purposes of minimization. The replay confirms 12850 actual vertices, 867768 exact membership signs, 468 essential halfplanes, 1872 exact-depth vertices, 302106 projected triples, and 5699722 lifted quadruples.

## Bold separate conjecture

The asymptotic minimal-cover constant in the plane is naturally conjectured to satisfy

    lim_{k→∞} N(k,2)/k = 4.

This asserts a universal linear tolerant Helly mechanism specific to halfplanes (rather than arbitrary planar convex sets), with the alternating inward/outward angular strip packing asymptotically extremal. It is not proved here; a counterexample could exploit highly nonparallel, many-scale minimal covers with more than four essential constraints per unit of depth, rather than simply adjusting the equal-normal strip thresholds. Proving this conjecture would bound the degree of a deepest hidden site in the free downward pair-depth graph but would not by itself establish the sharp global count F_{k+1}.