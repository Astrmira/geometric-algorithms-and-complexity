# Shared reciprocal trace interval coupled to all three physical coordinate frames

The source reciprocal middle-frame geometry gives determinant-one forms
Q=[[a,b],[b,c]], Q^{-1}=[[c,-b],[-b,a]], ac-b^2=1. After orienting the common vertical cut, the endpoint maps have matrices

    L_+ = [[1/sqrt(c),0],[b/sqrt(c),sqrt(c)]],
    L_- = [[1/sqrt(a),0],[-b/sqrt(a),sqrt(a)]].

Rescaling each frame uniformly so its horizontal coordinates match the middle frame leaves all actual angles unchanged. Thus the normalized gap vectors satisfy, for every consecutive label gap h including the zero-horizontal vertical gap,

    X_+=X_-=X_0=X,
    Y_+=b X+c Y_0, Y_-=-b X+a Y_0,
    Y_+ + Y_- = T Y_0,   T=a+c=r+1/r.

This is stronger than common horizontal spacing alone and uses one common trace T for the entire stock. Suppose the actual trace lies in a certified interval [A,B], A>=2. Here A may be 2 without any prior contrast bound; in the current G in (10,21/2] refinement, prior global G10 and outward rational r brackets give a narrow [A,B] via the monotone r+1/r.

## Additional nonnegative homogeneous coordinate rows

For any nonvertical adjacent gap whose middle vertical sign is stipulated to be s in {+1,-1}, true physical coordinates with that sign necessarily obey

    s Y0 >= 0,
    s (Y+ + Y- - A Y0) >= 0,
    s (B Y0 - Y+ - Y-) >= 0.

For the actual vertical gap the sign is known from its fixed angle 0 or 1, and no angle sign stipulation is needed. With nonvertical gaps, the stipulated sign is an explicit additional assumption to be included in the branch cover. If s=+1, its complement is middle angle <=1/2; if s=-1, its complement is >=1/2. In any domain avoiding those nonstrict complements the sign actually holds. The rows hold even at zero sign and at either trace endpoint.

Combine an arbitrary nonempty selection of these auxiliary rows and strict slope bound rows from the preceding joint cone, with positive rational weights. Require at least one positive-weight strict slope row, all three frame Y-block coefficients zero, and every common X coefficient <=0. Such a certificate is impossible in actual geometry satisfying all its stipulated signs and strict slope bounds, because the weighted sum is strictly positive (the aux rows are nonnegative, at least one strict slope row is positive) and also nonpositive by its combined coefficients. Record only the auxiliary sign complements actually used by its positive weights, once per selected sign, and the ordinary slope complements for its positive-weight strict rows. The same nonstrict prefix partition gives a valid covering disjunction. No new chart variable or numerical assumption is introduced.

## Cover a whole continuum of possible T values by finite bins

We need not use one certificate valid throughout the original [A,B]. Partition it into finitely many adjacent CLOSED rational intervals [A_i,B_i], exactly covering [A,B] without gaps. For each interval, independently certify a coordinate contradiction as above using that bin's interval rows. The union of all angular complements of these certificates (deduplicate identical affine rows) is a valid covering disjunction: if all were violated in an actual chart, its own T belongs to some closed bin, whose strict slope bounds, sign assumptions and valid nonnegative coordinate rows would give a contradiction. Even when T is a shared endpoint at least one bin applies. A partition certificate is checked by exact rational endpoint equality and every independent positive weighted row sum. No unproved continuous parameter sampling is implicit.

This enables direct rejection of physically separate chart frames which share horizontal gaps and individually have all slope-sum ratios within the allowed trace interval, yet require incompatible values of the common T. It can be used even if full physical endpoint reciprocity is later tested by other geometric conditions. It is a necessary-cell cover, not a new complete global contrast theorem. The provided LP is only a heuristic sparse support selector, with exact rational weight reconstruction and independent literal verification. If any bin fails, the whole proposed partition gives no cut.

## Controls and limits

The independent replay below includes direct six-sided slope/trace contradictions; physically separate but common-X stocks whose two adjacent slope ratios require different T values, each still within the same trace interval, are excluded by a two-bin certificate; and true reciprocal rational SPD pairs satisfying the actual formulas cannot be rejected. The source trace interval must be certified from the actual metric bound before production integration. The branch count may exceed the simple joint-slope branch; the heuristic can prefer whichever exact covering gives the best candidate separation. This does not claim a universally smaller proof tree.
