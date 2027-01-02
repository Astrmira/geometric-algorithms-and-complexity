# Sharpness of both local certificate constants for the canonical core

The earlier core theorem gave a nonempty anchor-free substock of at most six labels whenever a core exists, and an anchor-free membership witness of at most seven labels for any specified core point. Both constants are optimal for real signed-sector stocks.

First take the six-point stock already used in canonical-anchor-core-local-certificates.md. Before the common linear shear it is

    L: (0,0), (1,3), (2,7)
    R: (10,8), (11,3), (12,1).

Local slopes in L are in [3,4] and those in R in [-5,-2]. Cross-group slopes are in [-0.6,0.8]. Every mixed triple is therefore strict cap, and the only cup triples are exactly the two local group triples. The common lower chord runs from (0,0) to (12,1) and every interior label is strictly above it. The stock is anchor-free. Every nonempty anchor-free substock must have a cup starting at its own leftmost label and a cup ending at its own rightmost: since the only cup triples are the two group triples, the starts/ends must be those of the left/right group respectively. More explicitly the same single cup triple cannot serve both endpoints of an anchor-free substock, since then its intermediate label is an internal lower-hull vertex (it lies below that cup's endpoint chord). The two disjoint cup triples are thus both required. It follows that all six labels are necessary. This proves the minimum six-point certificate constant is sharp.

Now insert one additional point t=(6,9) between the groups. It lies strictly above the same global lower chord. The slopes from a left point to t lie in [1/2,3/2], whereas the slopes from t to a right point lie in [-4/3,-1/4]. Thus every triple using a left label, t and a right label is strict cap. Triples with two labels from a single local group and t are strict cap by the same local versus joining slope inequalities. Mixed triples without t remain strict cap. Consequently the only cup triples in the entire seven-point stock remain the original two disjoint group triples.

As before the stock is anchor-free, and any anchor-free substock must contain all six original labels. A membership witness for t must therefore contain all seven labels. This proves the seven-point constant is sharp.

For actual signed-sector realizations in both examples perform the positive linear shear y->y+6x. All y projections then strictly increase with x, hence every edge is B, and all turns and the lower-chord condition remain strict and unchanged. In the six-point example an ordinary cap can use at most two labels from either group; the cap maximum is four vertices (attained), so the rotated cup bound is b=3. Its convex maximum is at most five because the ordinary cup bound is two edges. In the seven-point example a cap adds at most one more label t, giving attained ordinary cap maximum five vertices, rotated cup bound b=4, and convex maximum at most K=6. They meet the applicable sector assumptions. No claim is made that either saturates its cardinality bound; they are exact sharp examples for the certificate size constants, not extremal sector counts.

Thus the anchor-free membership reduction to at most seven real points cannot in general be lowered to six, and the existence of a nonempty anchor-free certificate cannot be guaranteed below six.
