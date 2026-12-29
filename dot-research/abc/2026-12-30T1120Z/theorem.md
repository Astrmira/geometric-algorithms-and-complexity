# Elementary robust linear strong nets for ordinary containment chains in any dimension

Ordinary containment, not Minkowski-summand order, is enough for robust linear nets. The following proof needs no VC, pseudodisc, smoothness, semialgebraic description or bounded aspect ratio, and applies equally to rotating ellipsoids and arbitrary centrally symmetric convex shapes.

Let K_i be centered (symmetric about zero), full-dimensional compact convex bodies in R^d, totally ordered by ordinary set inclusion. Permit arbitrary translates. Fix δ∈(0,1), r=1−δ, and require primal nets to hit original ranges with at least n/R stock points in their centered r-shrinks; dually select original input ranges covering points deeply inside at least m/R of them. These are the robust hitting tasks already defined in the fixed-margin monograph extension.

**Theorem.** Both orientations have O(C_d(δ) R) size, C_d(δ)=(1+8/δ)^d suffices up to an absolute factor. Disjoint translates show the order Θ_{d,δ}(R). More generally suppose the shapes can be split into w ordinary-containment chains. Then
    P_δ = O(C_d(δ) R log(2+w)),
    D_δ = O(C_d(δ) R w).
For ellipsoids, finite-VC ordinary net bounds give the additional saturation at log R. These bounds are independent of the range of sizes and eccentricities. In fact exact nestedness can be relaxed to an ordered list with K_i⊆q K_j for every earlier i and later j, for any fixed q≥1, replacing C_d by (1+8q/δ)^d. No transitivity of that approximate comparison is needed because all earlier/later pair conditions are explicit.

## Small cell covers relative to each shape

Let η=δ/(4q), with q=1 for a true chain. Cover rK by at most C=(1+2r/η)^d ≤(1+8q/δ)^d translates of ηK, intersected with rK. A simple volume proof: take a maximal set of centers in rK whose pairwise K-gauge distances exceed η. The interiors of their ηK/2 translates are disjoint and lie in (r+η/2)K, so there are at most (1+2r/η)^d. Maximality gives the cover. The same finite argument ensures such a maximal cover exists. Intersecting with rK is important: each resulting cell lies in the robust interior, and any two points of it differ by a vector in 2ηK. The cells need neither be ellipses nor themselves form chains.

## Primal greedy representative cells

For every robust-heavy query E=c+K on a finite point stock, choose one of its translated cells that contains at least n/(CR) data points; this follows by the cover and pigeonhole principle even if cells overlap. Order these chosen cells according to their shape index K. One may keep one finite witness per realized robust trace, since the stock is finite; the retained finite list inherits the shape order.

Greedily choose the earliest remaining cell as a representative, and discard all later chosen cells having any stock point in common with it. Representative stock subsets are pairwise disjoint and each has at least n/(CR) points, so there are at most CR of them. More strongly, selecting *any* one point x from a representative cell hits every original ellipse/query whose corresponding chosen cell was discarded with it. Indeed if y is a common stock point, then x−y∈2ηK_i⊆2ηqK_j for the representative's shape K_i and the discarded later shape K_j. The common point y lies in c_j+rK_j by the latter cell's construction, so
    x∈c_j+(r+2ηq)K_j⊂c_j+K_j.
This holds for every selected point from the representative, without geometric alignment of the centers. Thus selecting one point per representative is a robust strong net.

If w chains occur, run this analysis within each chain, obtaining at most w CR representative stock subsets, each of size at least n/(CR), with the stated covering property. Sample O(CR log(2+w)) independent uniform stock points and add one point from each missed representative. By the exponential miss bound the expected number of repairs is O(CR), so there exists a net of the claimed size. This recovers logarithmic dependence on width without requiring VC dimension of the union family.

## Dual greedy with labeled cells

Replace each of the m actual input ranges by its C or fewer labeled cells in its robust interior; a label records its parent range. The entire cell ground stock has at most Cm labels. Every point p with at least m/R robust parent incidences lies in at least m/R cell labels (at least one per robust parent). Let L(p) denote its finite set of incident labels.

Take any still-uncovered robust point p. Among the parent shapes of the labels in L(p), choose a largest by the given order, and select that actual original parent range E_j. It contains p in its robust interior. For any other point x sharing any cell label with p, their displacement lies in 2ηK_i for the shared cell's parent K_i. That index occurs in L(p), so K_i⊆q K_j. Consequently x lies in E_j by the same geometric inequality as in the primal proof. Thus a single selected original range covers every point whose cell-incidence set meets L(p).

Greedily repeat on still-uncovered robust points. The selected witness sets L(p) are pairwise disjoint, each of size ≥m/R, in a ground stock of ≤Cm labels. Therefore at most CR steps ever occur; this also proves termination for an uncountable set of robust-deep points. It suffices to choose one point per finite incidence type if a finite algorithm is desired. No repeated rectangle/ellipse labels are silently lost: selected objects are the original parent ranges, possibly less numerous than the chosen witnesses.

For width w, partition the original input shapes into w chains by ordinary inclusion. Any point globally robust-deep at relative 1/R is relatively robust-deep in at least one chain by averaging, so unite the w chain nets. This yields O(CRw).

## Consequences and limitations

For a centered ellipsoid with support sqrt(nᵀS n), ordinary containment is exactly the Loewner matrix comparison S_i≼S_j, since these quadratic-form inequalities hold for every direction. Thus any arbitrarily rotated Loewner chain of ellipsoids, even in higher fixed dimension, has linear robust nets at every fixed positive δ. This includes all co-axial laws with coordinatewise nondecreasing semiaxes, even where their genuine Minkowski-chain width is infinite. It also includes shape sequences with bounded approximate containment factor q after ordering. A family with bounded aspect ratios and arbitrary orientation is in that case by ordering by maximal semiaxis; q can be taken as the common major/minor ratio bound. The proof works more broadly for arbitrary centrally symmetric convex bodies regardless of combinatorial complexity.

The primal and dual width upper bounds here are separate from ordinary zero-margin net behavior, and the volume constant grows when δ tends to zero. No matching dependence on δ or width is claimed for arbitrary non-coaxial families. The earlier robust co-axis coarse-width theorem provides sharp per-family orders in its own setting; here the goal is the elementary wider geometric transfer and its higher-dimensional applicability.

## Exact independent control

The Fraction replay constructs seven actual nested rotated ellipse shapes from rank-one positive semidefinite covariance increments, checking each Loewner comparison (several off-diagonal entries differ; no common axis assumption). For 63 translated parent ellipses and 1,089 rational stock points it calculates exact inside-r cell sets using their own ellipse norm. It verifies 19,782 actual pair distances within 2η in the small cells. The primal greedy representatives cover all 36 real robust-heavy queries using 18 selected stock points and verify every transfer sign directly. The dual greedy selects nine actual original parent ellipses covering all 457 real robust witness points, with each transfer checked against the original physical quadratic inequality. Both runs use only rational geometry, not estimated incidence counts.
