# General three-edge-gate threshold-feature trace reduction

For any K≥6 and 3≤D≤K−3, the two-three-edge gate construction uses monotone band paths from (0,D) to (D+1,K+1), remaining in 1≤Y−X≤K−1. Put U=D+1, V=K−D+1 and N=U+V=K+2. Define a threshold feature (s,r) whenever 1≤s≤N−1 and the indicator 1_{X(s)≥r} is nonconstant over all legal paths. The construction assigns distinct feature slopes in chronological order (first s then r), and any feature-priority permutation gives an actual large-base physical stock. We derive an exact feature count and an explicit trace-equivalence upper on the number of different full physical chirotopes in this architecture, generalizing the K=6 result.

## 1. Exact feature count

At step s, write t=D+s. The horizontal coordinate ranges over every integer in the interval

    max(0,s−V,ceil((t−K+1)/2)) ≤ X ≤ min(U,s,floor((t−1)/2)).

Indeed the rectangle and band inequalities are exactly these bounds. Every such vertex can be reached and completed by monotone in-band path interpolation from either endpoint, since both endpoints and the vertex lie in the band and are componentwise ordered. The number of threshold features at this time equals the upper bound minus the lower bound.

Without the band restrictions, the total of these widths is UV: equivalently each rectangle cell contributes exactly one threshold feature along its intermediate diagonal. The lower-gap boundary alone decreases the unrestricted upper bound by one precisely at s=U−1,U,U+1 and nowhere else. The upper-gap boundary alone increases the unrestricted lower bound by one precisely at s=V−1,V,V+1 and nowhere else. This is immediate by substitution in the floor/ceil formulas, using U=D+1 and V=K−D+1. Since U,V≥4, at these affected times the unrestricted width is at least three (all s,N−s,U,V are at least three), so even if both losses occur simultaneously the remaining width is at least one. At all other internal times the unrestricted width is already positive. Therefore the exact number of features is

    m = UV−6 = (D+1)(K−D+1)−6,

and every internal time has some feature.

## 2. Safe trace commutations

Two adjacent chronological features always have nested threshold indicators. At the same time this is ordinary threshold monotonicity. Between consecutive times s,s+1, if thresholds r≥u then X(s)≥r implies X(s+1)≥u; otherwise u≥r+1 and X(s+1)≥u implies X(s)≥r because a path increases X by at most one. Since all internal times have features, no longer gap between consecutive chronological features arises.

The actual gate type associated to a feature at t=D+s is

    a=clip(floor((t−K+1)/2),0,2),
    b=clip(floor((t+1)/2),D,D+2).

It is nondecreasing in both indices. Each coordinate changes at most twice, so the chronological feature sequence splits into at most five consecutive constant-gate groups, of lengths l1,…,lc summing to m. Consecutive features within each group have nested indicators, adjacent fixed slopes and identical pair/hull mask template.

The earlier K=6 trace-swap argument applies without change: if such features are adjacent in priority, swapping them preserves the full geometry's chirotope. Any affected pair differs in both nested indicators, so its projection order cannot flip. In a forward-ordered triple, if one consecutive pair's highest feature changes between the two, the other consecutive pair cannot have either of those highest features, because the pair that changes has crossed from both bits zero to both bits one in forward projection. Its highest feature has the same relative slope order with either adjacent slope. Thus all inner orientation signs are invariant. Pair/hull signs retain their identical gates, and one-inner/two-hull and all-outer signs are fixed. This is a rigorously safe commuting system. We do not assert that these are all possible commutations for general K,D.

## 3. Exact trace count and general asymptotic

The specified commuting pairs form disjoint paths on the feature-index groups of lengths l1,…,lc. Equivalence of priority permutations under adjacent swaps of these pairs is exactly equality of relative order on every noncommuting pair: the reverse direction follows by the standard adjacent-incomparable swaps connecting linear extensions of the induced partial order. Thus the number of equivalence classes is the number of acyclic orientations of the graph with every noncommuting pair as an edge. This provides an upper bound on the number of physical chirotopes; distinct classes may still coincide.

An independent color class of this graph has size at most two, and each two-class is a matching edge of the commuting path graph. The matching polynomial of the commuting graph is

    P(t)=prod_i [sum_{k=0..floor(li/2)} binom(li−k,k) t^k].

If a_k is the coefficient of t^k, the chromatic polynomial of the noncommuting graph is Σ_k a_k(q)_{m−k}: select the k disjoint two-classes, then assign distinct colors to all remaining singleton/two blocks. The acyclic orientation identity follows directly by deletion-contraction: an acyclic orientation of G−e extends over e in only one direction if its two endpoints are already connected by a directed path, and in both directions otherwise. The latter orientations correspond to acyclic orientations of G/e (incomparable endpoints force consistent orientations at common neighbors, and any cycle after contraction would give a path between them). Hence a(G)=a(G−e)+a(G/e), the same recurrence as (−1)^|V|χ_G(−1), with common edgeless base1. Therefore the exact trace class count is

    T = sum_k (−1)^k a_k (m−k)!.

For the growing K,D families, m→∞ and the number c of path components is at most five. Uniformly for fixed k, a_k=(m^k/k!)+O_k(m^{k−1}), since there are m−c commuting edges and the edge selections that fail to be matchings have an adjacent pair (only O(m) such pairs). Also 0≤a_k/(m)_k≤1/k! by the unrestricted choice of k commuting edges. Dominated convergence of the finite sums extended by zero gives T/m!→Σ_k(−1)^k/k!=e^(−1). Thus this particular universally safe reduction has asymptotic factor e, even as the actual order-type space may be smaller by further nonlocal equivalences.

The included standard-library control explicitly enumerates every band path for all K=6,...,14 and admissible D, checks the exact feature list and all adjacent nested indicators. It also checks the feature formula and group decomposition for K through100, and prints the exact trace counts of K=6,7,8. This is an explicit architecture symmetry theorem, not an upper bound on the number of selected inner points or a closure of the unrestricted geometric ES problem.
