# C1 addendum: unique minimum-variance owner for arbitrary s-line unions

This improves the membership counting in the earlier full sparse-line-union variance theorem. Retain its precise finite-bank model, h=s+1 deep definition, and exact inside-ball fixed-neighbor variance V_p(l) for all eligible deep lines at label p.

For each eligible label p in the inside-ball family, choose just one eligible deep line l_p minimizing V_p(l), breaking ties arbitrarily. Let B be any actual query witnessed by a valid bank of <=s lines and p deep along some bank line l. If the bank omitted l_p, the preceding off-bank-neighbor proof would imply the strict inequality V_p(l)<V_p(l_p), contradicting its minimality. Thus **every such deep occurrence of p is on a line of the current query bank that is p's unique owner**. The query need not be deep on l_p itself: p is actually hit and lies on it, which is sufficient. Closed conventions again interchange the strict inequalities and yield the same strict order.

For exterior or halfspace families choose any one eligible deep owner per p, since the previous convex missed-region argument ensures every bank hitting p contains every eligible deep line at p. The owner sets G_l now are pairwise disjoint, with Σ_l |G_l|<=N, unlike the earlier bound of sN.

Any full actual inside-ball or halfspace trace of >=k hits covered by <=s bank lines has >=k-2s(s+1) deep labels, all assigned to owner lines in the current bank. For k>2s(s+1), some owner's line contains at least

  T=ceil((k-2s(s+1))/s)

actual eligible hits. Since the inside-ball or halfspace intersection on the line is an interval, selecting every T-th eligible label on each owner line hits the trace. The cardinality is at most N/T. For k>=4s(s+1) this is <=2sN/k, improving the previous arbitrary-dimensional O(s² N/k) large-threshold bound to O(sN/k). For exteriors an intersection has up to two interval components; use T'=ceil((k-2s(s+1))/(2s)), with large-threshold cost <=4sN/k. Use all P at k<=2s(s+1), or at the larger cutoff when stating a simple order bound; retain the earlier O(s² N/k) guarantee uniformly over all thresholds. Nesting: replace T or T' by the largest preceding power of two for the corresponding family, taking P below the cutoff.

Weighted version of this improved owner membership charges the interval marks only O(sW/r) (resp. exterior factor two) after the previous global heavy-label cutoff r/[4s(s+1)] ensures enough deep mass. The initial globally heavy labels still cost O(s²W/r); this addendum therefore leaves the previous general arbitrary-weight O(s²W/r) result intact, and does not assert its improvement without additional weight conditions.

Combined with the earlier inversion, the improved large-threshold unweighted bound also works for full traces covered by <=s circles all through one fixed geometric point, summing three families; the planar s-line bound remains O(sN/k) at all thresholds without the large-threshold cutoff. The new unique assignment does not assert that p is interior/deep on its owner line in every query, only that the bank contains that line and the label is a real hit.

The companion replay reuses the actual intersecting-plane and skew-line stocks of the original sparse-union proof, but recomputes a unique minimum owner per label and verifies each actual deep occurrence's bank membership, the improved interval spacing, and large-threshold budget. It also retains weighted-cutoff checks.
