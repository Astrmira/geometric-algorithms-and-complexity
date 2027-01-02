# Sharp unrestricted common-small core theorem, one directional cup budget 2

Complete elementary geometric theorem for every integer b>=2 and K>=b+2. This extends the E/A core in the direct two-direction cup-3 theorem sharp-proof.md. It does not yet handle the exceptional rank types of the full a=2,b arbitrary sector.

## The theorem

Let P be a finite planar set in general position with distinct x and y projections. In x-order, write B for increasing-y edges, C for decreasing-y edges. Suppose there are no two-edge B-only cups and no two-edge C-only cups; the maximum B-only cap length is <=b-1; and every convex-position subset has cardinality <=K. Then

    |P| <= 1 + bK - b(b+1)/2
         = binomial(b+2,2) + b(K-b-2).

This is sharp. Here a cap/cup length is counted in edges; the K bound is in vertices. The hypotheses hold precisely for the common-small core substock of an a=2,b,d<=1 sector, as far as the pair of same-sign turn restrictions is concerned: every global outgoing B ideal on those labels is contained in the one-column ideal of height b-1. Conversely such a stock obeys the full x cup bound 2 and the full (-y,x) cup bound b.

## 1. Every K-vertex cap contains the global minimum y label

All B-B turns and all C-C turns are strict caps by hypothesis. A B-C turn is also necessarily a cap. A C-B turn is a cup. Thus all triangles are determined by their coordinate order.

Let L be the unique globally minimum y point. Consider any cap C0 of K vertices (if none exists, the conclusion below is vacuous).

If its first vertex u has a B-predecessor, prepend that predecessor. Since the first edge of C0 is either B or C, the first new turn is B-B or B-C, hence a cap. This creates a (K+1)-vertex cap, impossible. Therefore u has no B-predecessor: it is a strict left-to-right minimum of the y ranks. In particular u.x<=L.x, because every point to the right of L has L as a B-predecessor.

If the last vertex v were strictly to the left of L, append L. The final edge v -> L is C and the new turn is C-C or B-C, both caps. Again this yields a forbidden (K+1)-vertex cap. Thus v.x>=L.x.

If u.x<L.x<v.x and L is not already a vertex of C0, then u,L,v is a genuine two-edge cup, because L lies below both endpoints and its two edge signs are C,B. The upper cap C0 and lower cup u,L,v have the same extreme x-endpoints and disjoint internal vertices. Their union is a convex polygon with K+1 vertices: the strict upper cap lies above the chord uv and the lower cup's internal point lies below it. Contradiction. If u=L or v=L, the cap already contains L. In all cases every K-vertex cap contains L.

Consequently P minus {L} has maximum cap size <=K-1, not merely maximum convex subset <=K.

## 2. Two integer ranks give the exact count

Restrict to P minus {L}. For a point p let t(p) be the maximum number of vertices of an all-B chain ending at p. Such a chain is a cap because every B-B turn is a cap, so 1<=t(p)<=b. Let c(p) be the maximum number of vertices of an arbitrary cap ending at p. Then t(p)<=c(p)<=K-1.

For x-ordered distinct p,q, if p -> q is B, append q to an all-B chain ending p to obtain t(q)>t(p). If p -> q is C, append q to an arbitrary cap ending p (both possible last-edge signs give a cap turn) to obtain c(q)>c(p). Thus (t,c) is an injective label pair on the entire punctured stock.

There are exactly

    sum_{t=1}^b (K-t) = bK-b(b+1)/2

possible pairs because K>=b+2. Restore L to get the bound. No rank existence, tightness, path-decomposition or numerical evidence is needed.

## 3. Sharp actual realization

Take b consecutive x-blocks numbered j=0,...,b-1 and containing respectively

    m_0=K,       m_j=K-j-1 for 1<=j<=b-1.

Arrange y ranks so that each block is decreasing internally and each later block is entirely above all earlier blocks. The total number is

    K + sum_{j=1}^{b-1}(K-j-1)
    = bK - b(b-1)/2 - (b-1)
    = 1+bK-b(b+1)/2.

This relative-order pattern has an explicit rational Euclidean realization with every same-sign triangle a cap. More generally, any permutation sigma of n y-ranks can be realized this way: take

    p_i=(i,-epsilon^(sigma_i)),    epsilon=1/(4n), n>=2.

The powers are strictly ordered, coordinates are rational, and the intended y ranks are preserved. In a B-B triple with ranks a<c<d, the earlier positive slope is at least epsilon^a(1-epsilon)/(n-1), and the later slope at most epsilon^c <=epsilon^(a+1). Therefore the slopes strictly decrease. In a C-C triple with ranks a>c>d, the earlier negative slope has magnitude at most epsilon^c and the later one has magnitude at least epsilon^d(1-epsilon)/(n-1)>epsilon^c. Again the slopes strictly decrease. Every mixed-turn triangle is strict because its consecutive slopes have opposite signs. Hence the stock is in general position and all same-sign turns are caps.

For the specified b blocks, an all-B chain can take at most one point per block, giving length <=b-1. Every C chain stays within one block, so the hypotheses on turns hold. Any strictly convex-position subset lying in a single block has at most K points. Otherwise let its extreme x-points lie in blocks i<j. Its upper cap can take at most one vertex from each of blocks i,...,j-1: two vertices from such a block would give a C-edge followed eventually by a B-edge, which cannot occur in a cap. It can take at most m_j vertices from the final block. Its lower cup has at most one internal vertex (C-B is the only cup turn, and two consecutive cup turns would be impossible). Thus the size is at most (j-i)+m_j+1 <= j+(K-j-1)+1=K. The entire block 0 attains K.

Original-coordinate cups have at most one C-edge followed by at most one B-edge. In rotated coordinates (-y,x), B-edges reverse and have negative slopes, while C-edges keep their order and have positive slopes. B-only caps become rotated B-only cups of length <=b-1; C-only caps remain caps, so a rotated cup can have at most one C-edge and thus length <=b. Therefore the construction is in the actual a=2,b,d<=1 sector, and every outgoing B ideal is one column of height <=b-1 as required.

## 4. Exact relative-order model

In this common-small core, the only cup triple in x-order has C then B edge signs, i.e. the middle y rank is strictly below both endpoint y ranks. Every other triple is a cap. The exact orientation of all triples follows from the permutation alone. Conversely the rational power realization in section 3 realizes every permutation with these same-sign cap turns. The B-cap length bound is precisely the absence of an increasing y-rank subsequence of b+1 elements.

For each pair of actual x-extremes i<j, let U(i,j) be the largest number of entries in a subsequence starting i, ending j, whose y ranks first strictly increase (possibly zero steps) and then strictly decrease (possibly zero steps). Such a peak subsequence is exactly an upper cap. Let v(i,j)=1 if an intermediate y rank is below both endpoint ranks, and 0 otherwise. The largest convex subset with endpoints i,j has exactly U(i,j)+v(i,j) vertices: choose a maximal upper cap and, when possible, add the one internal vertex of a lower cup. Strict convexity and disjointness follow from the common-chord argument in section 1. This extends core-permutation-law.md to any b.

## Scope

The desired full-sector formula is established here when all outgoing B ideals are one-column of height <=b-1. No exceptional unique type is used in the upper bound or construction. In the full a=2,b,d<=1 sector the outgoing B ideals are contained in [2]x[b]. Types outside the common-small one-column family can occur once each, and introduce B-B cup turns; the global minimum need not then meet all maximal caps by the proof above. Handling those exceptional labels without increasing the bound remains open in this note. This is a genuine sharp physical subfamily theorem, not the entire arbitrary-b sector.
