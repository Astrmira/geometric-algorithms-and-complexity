# Eleven-site sharp omission threshold on ordered quadrilateral boundaries

## Claim and scope

Let A_0,A_1,A_2,A_3 be four distinct corners, not necessarily coplanar, connected by the four straight segments A_i A_{i+1} (indices mod 4). The four corners are physical labels in the stock. Suppose at least seven additional distinct physical sites are in the strict interiors of these segments; if a site lies on more than one segment, assign it to one, and retain distinct labels. There need be no equal spacing, parallel lines, nonintersection of opposite edges, or general position. A tetrahedron's skew cyclic four-edge chain is included.

**Theorem.** Any such eleven-site boundary stock has a safe five-subset for ordinary Euclidean balls. The same statement holds for any fixed strictly convex height in the affine-minus-height score model. Extra sites anywhere do not destroy an omission proved on the eleven-site substock, by restriction. The threshold eleven is sharp: there is an explicit true ten-site nonplanar tetrahedral cycle stock with all five-subsets containing a strict ordinary-ball three-trace. Thus any candidate for the free H(16,3)=12 must avoid this eleven-label quadrilateral-boundary structure. This is a local substock theorem, not a resolution of the free H(16,3). The corners are required to be labels in this theorem; the variant with virtual, unlabeled corners is a separate question.

## Two planar/linear necessary properties within the skew chain

A strict ordinary ball score is f(p)=ell(p)-||p||^2 for affine ell, hence concave on every edge; more generally f=ell-h with one fixed convex height h has the same property. Its selected labels on the ordered list of each segment must be consecutive within that list (possibly empty). A triple violating that interval property cannot be a strict trace, no matter the rest of the stock.

For crossing incompatibility, consider one common corner O of two incident edges. On the first edge choose a near point A and a far point B; on the other choose a near point C and a far point D (all distinct from O). The segments AD and BC have a common relative interior point. Explicitly A=O+alpha(B-O), C=O+beta(D-O) with 0<alpha,beta<1. Put lambda=(1-beta)/(1-alpha*beta), mu=lambda*alpha. Then

    X=lambda A+(1-lambda)D=mu B+(1-mu)C,
    0<lambda,mu<1.

For a strict trace containing A,D and excluding B,C, evaluating ell on these two convex representations yields lambda h(A)+(1-lambda)h(D) < mu h(B)+(1-mu)h(C). A strict trace with opposite selected/excluded pairs forces the reverse strict inequality, impossible for a single fixed height. The two requested triples may share their third label; the two disjoint crossing pairs are all that matter. This also works if incident edge lines coincide, as the exact convex identity remains true.

## The eleven-site proof: 20 tiny distribution cases

Choose exactly seven interior labels if more are available. Let m_i be the number on the ith edge, so m_i>=0, sum m_i=7 and all four corners are selected as labels. Label the eleven sites cyclically 0 through 10, starting at corner A_0. If the corner labels are s_0=0, s_{i+1}=s_i+m_i+1, the ordered edge list is s_i,s_i+1,...,s_i+m_i+1 modulo 11. By cyclic relabeling and reversal of the cycle there are exactly twenty count patterns up to dihedral symmetry. The following is a direct complete certificate bank. In the first nineteen cases, the listed five-subset has **no interval-valid triple at all**, as can be checked by its ten 3-subsets against the four edge lists. The final balanced case uses one crossing incompatibility.

| m_0,m_1,m_2,m_3 | safe five certificate (cyclic labels) |
|---|---|
|0,0,0,7|0,1,3,5,7|
|0,0,1,6|0,1,4,6,8|
|0,0,2,5|0,1,5,7,9|
|0,0,3,4|0,2,4,6,7|
|0,1,0,6|0,1,3,4,6|
|0,1,1,5|0,1,3,5,7|
|0,1,2,4|0,1,3,6,8|
|0,1,3,3|0,1,3,7,9|
|0,1,4,2|0,3,5,7,8|
|0,1,5,1|0,3,5,7,9|
|0,2,0,5|0,1,3,5,7|
|0,2,1,4|0,1,3,6,8|
|0,2,2,3|0,1,3,7,9|
|0,2,3,2|0,4,6,8,9|
|0,3,0,4|0,1,3,5,6|
|0,3,1,3|0,1,3,5,7|
|1,1,1,4|0,2,4,6,8|
|1,1,2,3|0,2,4,7,9|
|1,2,1,3|0,2,4,7,9|
|1,2,2,2|one of {0,2,5,7,9} and {0,3,5,8,9}|

The final case has ordered edges (0,1,2), (2,3,4,5), (5,6,7,8), (8,9,10,0). In U={0,2,5,7,9} the sole interval-valid triple is T=(2,7,9). In V={0,3,5,8,9} the sole interval-valid triple is T'=(3,8,9). At corner 5, points 3 and 2 are respectively near and far on edge 5-2, and points 7 and 8 respectively near and far on edge 5-8. The segments [3,8] and [2,7] cross in their relative interiors by the identity above. If both T,T' were strict traces, each would select one crossing pair and exclude the other, contradiction. They share label 9, which is not part of either crossing pair. Thus at least one of the two five-subsets is safe.

For completeness, the table is a finite exact certificate not reliant on an optimization result. `certificates.json` gives exactly these rows. `verify.py` independently enumerates all 120 nonnegative four-tuples of sum seven, canonicalizes by the eight dihedral symmetries, and verifies the table covers precisely the twenty distinct classes. It checks all ten triples in each single-five certificate and all twenty in the final pair, 210 interval-triple checks in total. It independently finds and verifies the sole cross-pair witness. This completes a short exhaustive proof of the local theorem. If the stock has more than eleven boundary labels, choose any such eleven including the four corners; an omitted five remains safe even after adding all other sites because any claimed three-trace in the enlarged stock would restrict to the identical forbidden three-trace on the substock.

## Sharpness with a genuine ten-site nonplanar rational stock

Take the four tetrahedron corners in cyclic order

    (1,1,1), (1,-1,-1), (-1,1,-1), (-1,-1,1).

The four edges of this cycle are a skew quadrilateral boundary in R^3. On successive edges place respectively 1,2,1,2 interior points at equal parameter subdivisions of that edge. There are exactly ten distinct rational sites with all four corners included, cyclically labeled as in the theorem. The complete strict ordinary ball catalogue has 48 three-label traces, and every one of the binom(10,5)=252 five-subsets contains at least one such trace. Consequently this stock has no safe five, proving the threshold cannot be lowered to ten in the stated geometric class.

`verify.py` obtains the complete ordinary triple catalogue with two independent exact methods. The first enumerates compatible extreme rays of the homogeneous score polyhedron and constructs explicit ordinary rational ball centers and positive squared radii for every accepted true triple. It checks all ten physical squared distances for each of the 48 witnesses (480 strict literal comparisons). The second uses the Gordan strict-feasibility alternative with exact support-minimal signed row circuits (188 circuits on the ten labels plus coefficient-sign row), and independently matches the full 48-mask catalogue. The absence of any safe five is separately certified by listing one of these physically verified three-trace witnesses for each one of the 252 five-subsets. Exact noncoplanar corner coordinates, all physical sites, all 48 strict witnesses, and all five-set covers are in the output. No abstract trace table is substituted for physical realizability.

Run `python verify.py > replay.json` with the common standard-library `core.py` and `circuits.py` helpers from the earlier remote packet. The generated result includes all proof certificates and all physical controls; its SHA-256 is pinned. Broader boundary models with missing corner labels are explicitly not covered by this eleven-site theorem. The result complements, but does not depend on, the separate 4-by-4 doubly ruled grid theorem.
