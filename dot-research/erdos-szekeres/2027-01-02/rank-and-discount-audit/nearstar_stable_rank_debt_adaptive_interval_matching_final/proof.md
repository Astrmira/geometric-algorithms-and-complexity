# Stable two-side rank-code debts and exact threshold matching in a one-interior near-star bank

Consider any strict pair-consistent three-order stock, with supplying role1-role2 compatible-pair body containing just one non-axis compatible cell. Write G0,G1 for the first two G outputs increasing in d, H0,H1 for first two H inputs decreasing in d. Put D=out(G1),E=in(H1), so D<=E, and there is no third G output at or below E and no third H input at or above D. The statements below are pure order combinatorics. They do not assert the whole near-star co-point inequality.

For each strict cut t in the overlap range [D,E+] (in ranks, t integer D..E+1), let L_t={d<t}, R_t={d>=t}. Then low ordinary1 height and high ordinary2 height are each <=2. Compute the raw pair diagrams P20(L_t),P01(R_t). Assign low roots their pair code
    low(x)=(ordinary2 longest chain ending at x,
            ordinary0 longest chain starting at x).
Assign high roots their pair code
    high(x)=(ordinary0 longest chain ending at x,
             ordinary1 longest chain starting at x).
Both coordinates in a low code use only roots of d<=d_x: ordinary2 chains ending at x run increasing d, while ordinary0 chains starting at x run decreasing d by pair consistency. Both high coordinates analogously use only roots of d>=d_x. Thus the low codes of existing low roots remain **exactly invariant** under moving the cut forward, and high codes of retained high roots remain invariant. No mixed critical arc labels are assumed invariant under these changes.

Every low code lies in the raw P20 pair diagram, from its two chain rank certificates at the shared a cut a_x; every high code similarly lies in P01 at c_x. Distinct roots sharing low code must be ordinary1-comparable: ordinary2 compares strictly increase the first rank, and ordinary0 compares strictly decrease the second along their directed edges. A group therefore consists of at most two roots since the low ordinary1 height is <=2. Dual high equal-code groups are ordinary2 pairs of size at most two. The missing third color is the only possible collision.

Make the low family once in L_{E+1}, using all prefix roots, and the high family once in R_D, using all suffix roots. Each double low code is an ordinary1 pair (x,y) oriented d_x<d_y. Every cut activates that low duplicate exactly when d_y<t; the selected excess root can be x (the earlier endpoint). Each double high code pair (z,w), d_z<d_w, is an ordinary2 pair, active exactly when d_z>=t; choose w as excess root. This follows because the rank codes of all currently retained vertices are the unchanged original family codes. In particular neither splitting a group nor deleting another group can create a new collision across original different codes.

If \ell(t),h(t) are the numbers of activated low/high pairs and U(t),W(t) the numbers of unused raw lattice cells in their diagrams (not counts of absent actual shapes), the exact accounting is
    |L_t|-P20(L_t) = \ell(t)-U(t),
    |R_t|-P01(R_t) = h(t)-W(t).
Thus raw deficits are duplicate counts minus genuine raw shape surplus, not the duplicate counts alone.

## Exact adaptive combinatorial reduction

For any nonempty allowed cut interval [l,h] in rank-cut coordinates, mark low duplicate thresholds y<l and high duplicate thresholds z>=h as forced active, and remove those. Every remaining low threshold y>=l and high threshold z<h is a vertex of one bipartite ordered graph, with edge iff y<=z. Then
  min_{t in [l,h]} [number active low + number active high]
    = number forced active + maximum matching size of this graph.       (1)

For any t, activated remaining vertices form a vertex cover: if y<=z, either y<t or z>=t. Conversely for an arbitrary vertex cover the unselected low/high vertices have no edge, so every unselected high z is strictly smaller than every unselected low y. Select t>all unselected high thresholds, t<=all unselected low thresholds, within [l,h]; this is possible from the retained threshold constraints, including if either side is empty. Every vertex activated at this t belongs to the original cover. The minimum threshold covers are therefore ordinary minimum vertex covers. Apply the usual bipartite matching-cover equality. Multiplicities of equal thresholds are kept as separate vertices. Equality y=z is correctly treated as an edge, since the two activations are complementary across that exact rank.

For all matching edges y<=z with distinct middle endpoints, the corresponding ordinary1 low pair x->y and ordinary2 high pair z->w satisfy a_z<a_y and c_z<c_y. Indeed d_y<d_z<=E, and c_z>c_y would give x->y->z an ordinary1 chain of length three through E. Also d_z>d_y>=D, and a_y<a_z would give y->z->w an ordinary2 chain of length three in the suffix from D. Strict ranks then give both reverse inequalities: z is ordinary0-before y. If y=z the shared endpoint is simply the same root, with no strict comparison asserted. This middle separation is useful but does not by itself make all chosen outer debt roots one ordinary0 chain.

The core-cut interval from the separate near-star core theorem is an instance of the allowed interval above. Formula (1) is an exact finite reduction of its duplicate-only adaptive pressure (without the unused-cell corrections). It is not a claim that this matching size is always at most the core ordinary0 height, or that the min raw pressure condition is already proved. The new stable-code and matching facts hold independently of numerical controls and no-coherent transfer.

Native final fixture confirmation: ten-root duplicate-only counter has U=1,W=0 at its sole cut, actual delta=2=beta, K=11. The six-root fixed-cut example has K=8. The exact final checker reports 354 near-star stocks, 968 cuts, 557 valid cuts, 7,792 stable-code comparisons, 354 matching equalities, 119 strict middle comparisons, 968 raw identities; no adaptive raw failure in this control, and two duplicate-only failures.
