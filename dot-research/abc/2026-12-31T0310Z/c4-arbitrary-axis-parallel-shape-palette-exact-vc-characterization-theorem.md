# Complete exact VC pair characterization for arbitrary prescribed axis-parallel ellipse shape palettes

Let S be ANY nonempty collection of pairs of positive semiaxes (a,b). A permitted query is any translation of one of these prescribed shapes, with no rotation and no independent resizing beyond the pairs in S. Write
    g(a,b)=(ln a+ln b)/2, s(a,b)=(ln a-ln b)/2.
Then the exact primal and dual VC dimensions satisfy

    (VC_primal, VC_dual) = (3,3)
        iff for every A,B in S, |g(A)-g(B)| >= 3|s(A)-s(B)|;
    (VC_primal, VC_dual) = (4,4) otherwise.

This is valid for finite or infinite palettes, any geometric distribution of their shapes, and either ordinary open or closed membership. All lower witnesses are strict. In particular full original affine-law classification follows immediately: for g=lambda s+c, the pair is (4,4) exactly when |lambda|<3 and the allowed parameter set has at least two distinct values. There is no continuous-scale-neighborhood assumption.

## Uniform upper four and baseline lower three

The preceding primal and dual VC proofs give upper four even for completely unrestricted axis-parallel shapes. In the primal orientation, the normalized coefficients (r,C,D,E) give four independent affine parameters after fixing the y² coefficient to one. In the dual orientation, for any five ellipses with residuals F_i=r_i x²+y²+C_i x+D_i y+E_i, the five vectors of four coefficients have a nonzero left dependence w, implying
    sum_i w_i F_i=(sum_i w_i)y².
One strict sign vector is impossible by the constant weak sign on the right. Boundary shattering can be strictified by a common tiny dilation/contraction and the unrestricted upper still applies. The same singleton fixed-size disk stock/dual-stock examples give lower three for every nonempty palette.

## Exact pairwise two-intersection criterion

Given any two prescribed shapes, independently of their eventual translations, diagonally normalize one of them to the unit circle. Swapping the two shapes and/or the two coordinate axes if necessary, their relative semiaxes reduce to one of:
    a>1>b>0  (opposing axes);
    a>=b>=1  (same-direction axes, including a fixed axis);
    a=b=1    (identical shapes).
The displayed log inequality is unaffected by these operations. For the opposing axes it necessarily fails. For same-direction axes it is equivalent to a<=b²:
    ln a+ln b >=3(ln a-ln b)
    iff ln a <= 2 ln b.
Identical shapes trivially satisfy the inequality.

Suppose a>=b>=1 and a<=b² with the two shapes distinct. Set r=b²/a²<=1, W=b². If the boundary of some translated ellipse of the second shape and some translated unit circle share three distinct points, they cannot be collinear. Apply the elementary circumradius identity to their triangle T. Its circumradius in the original plane is one. Horizontally stretching by sqrt(r), its circumradius is b=sqrt(W). If dx,dy refer to its three edge coordinate differences, the two squared circumradius formulae give
    product_edges [(r dx²+dy²)/(dx²+dy²)] = rW.
Each left factor is <=1. If r<1, one factor is strictly below one since the noncollinear triangle has a nonvertical edge, and the entire product is strictly below one. But rW=b^4/a²>=1, contradiction. If r=1 and the shapes are distinct, b=a>1, so the product is exactly 1 but rW>1, again contradiction. For identical shapes their translated boundaries reduce to congruent circles (coincident duplicates do not increase intersections or traces). This proves the at-most-two common boundary points property for every pair satisfying the log inequality, for ALL relative translations.

If each pair of shapes in S satisfies this inequality, the entire translated query family is a family of pseudodisks. For outer-style primal VC upper three, if four points were shattered they form a strict convex quadrilateral; the two conflicting alternating diagonal-pair traces would require at least four boundary intersections by the radial comparisons from the interior diagonal intersection. For dual upper three, the four curves have at most fourteen open regions. Ordinary boundary witnesses may be made strict by a common tiny scale dilation/contraction of their individual centers: this shifts every g by the same constant, preserving all pairwise inequalities. These are the same direct arguments in the earlier primal and dual VC proofs. Thus both upper bounds are three, attained by any single permitted shape.

## If one pair fails, that fixed pair alone attains four in both orientations

Normalize and arrange relative axes as above. If the two axes oppose, use the explicit primal cross stock and the four-crossing/two-translated-copies dual witness of the opposing fixed-pair theorem. Both use precisely those two relative shapes and arbitrary translations, and no independent rescaling.

If a>=b>=1 and the inequality fails, then a>b². Equivalently with normalized r=b²/a², W=b², one has W>=1, rW<1. These are precisely the hypotheses of the preceding fixed monotone inner-pair theorem; its analytic construction used only these two inequalities and not the affine origin of those shapes. It constructs four physical transverse intersections between the unit circle and one permitted second ellipse, all on its own strict left semicircle. The dual construction adds one translation of each base shape to get all four copy signs at the four crossings and then all sixteen strict dual labels. The primal construction first realizes eleven consecutive intervals on that short semicircle by fixed-shape translations, supplies the other five patterns with the two independently prescribed residual offset columns under one physical stock perturbation, and preserves the original eleven witnesses. Thus both VC dimensions are at least four. Their uniform upper four gives exactness.

This closes all cases of the classification. It also yields a complete strict combinatorial equivalence for these shape palettes: some two translates from the palette can have four boundary crossings iff a pair of shape logs violates the stated inequality iff the primal and dual dimensions both reach four. When no pair violates, there are at most two boundary intersections between distinct translates. The two explicit four-crossing constructions cover both the opposing and monotone violation cases, not just a contrapositive of the VC statement.

The condition is a criterion for this exact finite shattering property; it is not an if-and-only-if characterization of linear epsilon-net cost. An arbitrarily narrow inner-slope affine arc already violates the pair criterion and has maximum dimension four, while earlier local affine shape-law results still give linear local nets. Do not conflate the two questions.

## Reproducible supporting packets

This short theorem combines the fully proved general coefficient upper bounds with the two-shape lower packets:
- c4-vc-two-opposing-fixed-scales-and-fixed-volume-ellipsoids-{theorem.md,replay.py,replay.txt}: five actual prescribed opposing shape pairs verified with differences down to 2^-40, 320 strict signs in each orientation.
- c4-vc-two-fixed-monotone-inner-scales-sharp-{theorem.md,replay.py,replay.txt}: ten actual prescribed comparable shape pairs (including the fixed smaller-axis endpoint and near the critical a=b² relation), plus axis exchange, 1,280 strict signs in each orientation.
The normalized pair constructions apply to arbitrary actual axes, not only the rational power-law controls exercised in these replays. No additional numerical assumption is used by this classification.
