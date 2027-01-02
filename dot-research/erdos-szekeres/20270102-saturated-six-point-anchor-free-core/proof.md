# Fully saturated six-point ordinary rank grid can be anchor-free

The canonical-anchor core cannot be excluded merely by full ordinary low-grid saturation. Below is an explicit real counterexample, followed by an exact description of all endpoint cup comparison patterns at this smallest saturated case.

## 1. Integer stock

Take x_i=i, i=0,...,5, and y_i=(0,110,202,420,450,500). All actual pair slopes are B. For convenient orientation calculations subtract the affine function 100x from y, obtaining heights

    (0,10,2,120,50,0).

This shear preserves every ordered-triple orientation. The first/last chord is now horizontal, with all four middle points strictly above it. In particular the global lower hull is a single chord.

For an interior pair i<j in {1,2,3,4}, call it A if (0,i,j) is cup and B if (i,j,5) is cup. Direct comparisons of y_i/i and -y_i/(5-i) in the sheared-for-calculation coordinates give

    A: 13,14,23,24,
    B: 12,34.

Every pair is exactly one of A,B; the other endpoint triple is cap. The four interior triples have signs

    123 cup, 124 cup, 134 cap, 234 cap.

There are no collinear triples: endpoint comparisons are all strict, all four interior orientations above are strict, and triples with both global extremes are strict caps. These data verify every four-point subset:

* With both endpoints, its two consecutive turns are opposite because the selected interior pair has exactly one A/B label.
* With the left endpoint and three interior points, the triples 123 and 124 begin at B pair 12, and their interior turn is cup; triples 134 and 234 begin at A pair 13,23, and their interior turn is cap.
* With the right endpoint and three interior points, triples 123 and 124 end at A pairs 23,24 and have interior cup turn; triples 134 and 234 end at B pair 34 and have interior cap turn.
* The all-interior four-point subset has turns 123 cup then 234 cap.

Thus no four-point cup and no four-point cap exist. A three-point cap and cup do exist, so the ordinary cap and cup maximum are both two edges. The original stock has all B edges, hence its rotated cup maximum is also two edges and its C-only cup restriction is vacuous. Any convex subset has upper cap and lower cup of at most three vertices each sharing their two endpoints, so its size is at most four. It therefore satisfies the sector b=2,K=4 with |P|=6=binomial(4,2), saturating the ordinary low ideal grid.

The endpoint witness A pair 13 gives a true starting cup at 0, and B pair 12 gives a true ending cup at 5. The single lower chord makes every interior point non-anchor. Accordingly the entire stock is its own canonical anchor-free core despite full low-grid saturation. This is a counterexample only to the proposed implication “full ordinary rank saturation forces a removable anchor”, not to any sharp cardinality bound.

## 2. Exact comparison patterns for the six-point case

Let any actual general-position planar stock have no four-point cup, no four-point cap, and a single lower chord between its extreme endpoints a,z. Normalize that chord horizontally by an affine shear and label the other points in increasing x. All interior heights are strictly positive.

For two interior points p<q, the two triples a,p,q and p,q,z cannot both be caps, since that would be a four-point cap a,p,q,z. Nor can both be cups, by the four-point cup restriction (also directly impossible for positive heights above the common chord). Thus each interior edge is exactly one of A (left cup) or B (right cup).

There is no three-interior-label A path p<q<r with both edges A. The first left cup a,p,q forces p,q,r cap to avoid four-point cup; the second A edge says q,r,z cap, giving forbidden four-point cap. Dually a two-edge B path is impossible: q,r,z cup forces p,q,r cap, and the preceding B edge says a,p,q cap. Consequently incoming longest A and B chain lengths are each at most two vertices, and they injectively label the interior points (every edge increases its own rank). This gives at most four interiors.

At equality, the A/B labels are determined by a permutation of their strictly ordered radial slopes from a: A precisely means increasing slope. Absence of two-edge monochromatic paths is exactly no increasing or decreasing subsequence of length three. The four permutations of length four with that property are

    2143, 2413, 3142, 3412.

For completeness, each corresponds to an actual admissible six-point stock: take x=0,...,5, endpoints of height zero and interior heights M^{pi_i}, with M>100. Between interiors, if pi increases then its radial slope from the left strictly increases while its radial slope to the right strictly decreases, giving A; if pi decreases, the opposite gives B. All interior triple determinants have the sign of their largest-height point's coefficient: at middle position it is cap, at either endpoint cup. This follows because each coefficient is an integer of magnitude 1 through 4 and one height exceeds the sum of at most two lower terms times four when M>100. In a three-interior subsequence no monotone permutation is possible; thus its middle is maximum (cap) or minimum (cup).

For a four-label subset with one global endpoint, the adjacent interior pair's A/B label and the interior triple sign are opposite, by the absence of monotone triples. Both-endpoint quadruples have opposite turns as above. The all-interior quadruple has two adjacent triple turns: both caps would require two adjacent local maxima, impossible; both cups would require a valley-shaped height sequence, whose four points contain an increasing or decreasing triple. Thus the stock has no four-point cup or cap. A sufficiently large positive linear shear in y makes all original slopes B and all y projections distinct, preserving the other orientations and the single lower chord. Each of the four patterns has both A and B edges, so it is anchor-free and realizes the signed b=2,K=4 sector at saturation.

This exhausts the possible combinatorial endpoint comparison patterns, not all metric realizations; the direct core obstruction remains open for much larger parameters. No numerical search is needed for any assertion here.
