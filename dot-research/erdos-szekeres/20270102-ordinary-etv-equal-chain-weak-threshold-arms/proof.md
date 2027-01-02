# Weak-threshold mixed-block arms extend all-attachment equal-chain selector

## Exact generalization

Retain every actual physical hypothesis and notation of the all-attachment equal-link chain theorem: ordinary full-column ETV stock, actual globally distinct-cut degree-two-hole tree, equal central chain [a,b] of actual D_i with H_j=L_(j-1)+1, actual endpoints L,H, two outward arms at arbitrary actual chain vertices D_z,D_w (including endpoints), no other component edges, actual mixed nonhole labels and explicitly present mixed inner/outer grid-end preimages. The former upper/lower arm intervals [u,n] (u=b+1), [m,l] (l=a-1) were pure strict-threshold paths.

**New arm hypothesis.** On each arm allow the **weak** width inequality

    l_j<h_j,     h_j<=l_(j-1)+1

at internal adjacent cuts. Partition its interval into maximal equal blocks by links h_j=l_(j-1)+1; other links are strict separators h_j<=l_(j-1). Require that every threshold vertex at a block boundary is an actual double of the connected arm: high on rows r..end, low earlier, for r ranging over its beginning, one past its end, and every strict separator r. Between consecutive such threshold vertices the actual arm path uses its own equal block edges; the precise internal order is not used except validity and distinct coordinate cuts. In particular constructing low-to-high by processing blocks in decreasing numeric order and raising within each block in increasing numeric order supplies these actual threshold vertices and valid middle shapes. Equal-block internal threshold vertices need not exist. The ends (all-high and all-low) remain actual and connect through every arm cut, hence with globally distinct cuts this arm indeed is an actual path. Upper attaches at all-high, lower at all-low as before. All outside coordinates fixed on each arm; h_u<=L_b and l_l>=H_a still follow from validity of **central chain endpoints**, so remain strict region separators without any new assumptions.

**Theorem.** The all-attachment equal-chain ordinary-selector theorem holds under this weaker arm hypothesis, same exact (n-m+2)-edge cap window and genuine endpoint rank bounds. This includes arms consisting of arbitrary alternating strict/equal links; a whole equal block of any length has no assumed threshold vertex at any internal cut. It does not cover an arm with missing strict-boundary threshold vertex, a branched arm without full extrema, or extra in-cluster edges beyond one central chain and two arms. No general distinct-cut noqualifying theorem yet.

Proof is a strengthening of the previous all-attachment argument, not a new enumeration proof. We list all changes necessary in that construction.

## 1. Real rank rows no longer use nonexistent thresholds

At either original main connector replacement or secondary arm connector of the prior theorem, the arm's interior difference row r has strip

    U in [h_r+1, l_(r-1)+1].

Under weak inequality this strip is nonempty **iff** h_r<=l_(r-1), precisely a strict separator r. At an equal link h_r=l_(r-1)+1 the row widths of both connector endpoints agree and there is no rank cell in that row. Consequently a true connector can select only an actual threshold at a strict separator or the appropriate outer endpoint. No internal threshold at an equal link is either chosen or invoked. For the upper arm, legitimate selected r>=u+1 includes n+1; for lower arm r<=l includes m. End strips use the actual exterior fixed-row bounds and remain nonempty. The special central-chain high/low or secondary core row strips are unchanged and remain nonempty. Thus the full old rank-row case split (HIGH/LOW, main upper/lower arm, secondary arm/core) is exhaustive with just these nonexistent rows removed.

## 2. The old strip turns survive with equality

In any descending one-coordinate bank lowerings at fixed upper cut, strip for j is [l_j+2,h_j+1]; next j-1 has min l_(j-1)+2, at least h_j+1 under weak condition. In the fixed lower bank strip [l_j+1,h_j] fits next min l_(j-1)+1. Equality of maxima/minima is allowed: if a realized triple were cup with descending-or-equal U instead of the required strict cap, the true first-edge cup recurrence would force STRICT decline of U on a cup, contradiction. Thus nondecreasing U still means strict actual cap even when intervals just touch. All boundary transitions between selected TRUE connector row r and pure bank remain exactly the old endpoint comparisons: upper last h_r+1 <= connector min, connector max l_(r-1)+1 <= lower first min. Equal internal links have no selected connector strip, but bank strips still fit.

The only extra adjacent comparisons in the shifted-arm repair are: upper arm last pure lower row u+1 has max h_(u+1)<=l_u+1 (previous proof used the stronger <=l_u), which suffices for following shift min l_u+1; lower arm first pure upper row l-1 has min l_(l-1)+2>=h_l+1. These are precisely weak inequalities, so unchanged. The upper/lower central equal chain and special core row ties already used exact equality, and region comparisons h_u<=L_b, l_l>=H_a unchanged. All endpoint-shift and direct-main-bank rank joins therefore remain valid.

To justify all bank intermediate shapes even though internal threshold vertices missing: every lower-width move is in descending numeric order on the fixed bank, so its lower-neighbor row already decreased or unchanged valid; upper-neighbor width still high or greater. At weak neighbors actual low and high endpoints are both Ferrers. This is enough to keep every mixed bank middle valid between its coordinate endpoints. A bank middle is not claimed to be an actual double; only its resulting A_j rank label is used, and previous hole exclusion certifies it. Real selected threshold doubles are exactly those of Section 1.

## 3. Availability and adapt main replacement convention

In weak arms, the edge at first upper cut u or last lower cut l need not be incident to the arm's all-high/all-low attachment: internal equal-block traversal may reach that edge later. Thus the old statement that R=A_u(L) is blocked *exactly* when upper attaches at L (or Q=A_l(H) when lower attaches H) becomes the weaker sufficient replacement rule:

* if upper arm exists at core L, always replace R by exterior M=A_(n+1)(Z), whether R absent or actual;
* if lower arm exists at core H, always replace Q by exterior N=A_(m-1)(J), whether Q absent or actual.
* otherwise R/Q actual by differing core attachment context (or inactive cut).

This convention preserves every calculated connector difference, count and chosen path in the all-attachment proof. A real removed label is harmless; we deliberately use the alternative certified route in that case. All fixed exterior banks actual under the same boundary hypotheses. Every shifted active-cut bank used in secondary HIGH has changed central-chain row z relative to the fixed core of ALL upper-arm edge holes (not only the first edge); all later active core labels have upper-arm row u low versus their original context all-high. Secondary LOW mirror has changed core w+1 relative to ALL lower-arm edge holes, and modified core labels have row l high versus actual original all-low. Main upper/lower arm branches stay on exterior fixed bank, or on opposite active boundary with opposite core different during first group and a changed arm coordinate during the later chain group. Availability therefore independent of which exact arm internal vertex realizes its cut hole. Different-cut/exterior exclusion and all mixed inner/outer preimage requirements unchanged. Thus all rank paths avoid every true row hole.

## 4. Slot count and scope

Every path in the all-attachment theorem uses one move per indicated modified coordinate, one shift where applicable, and the same true connector edges. Empty equal-link rank rows simply remove branches, not pure bank steps; the edge count formulas depend only on index spans n,u,z,b,a,w,l,m, unaffected by link width. The selected arm threshold has all its component incidences in that arm, all covered. The selected endpoint H/L has precisely the already repaired core/attached arm incidences (both replaced endpoint cases handled by their exterior banks). Hence the previous padding argument gives the exact ordinary selector. The full cap/cup conclusion for entire tree or macro-selector use in larger tree retains its original conditions. This proves arbitrary mixed weak-threshold arm paths on both sides, while not turning an arbitrary nonpath tree into an arm.

## 5. Exact replay

Updated deterministic verifier chooses random integer weak links, forms actual arm paths from equal blocks (complete threshold vertices at block boundaries), marks row holes at the actual path edges (not at fictitious threshold intermediates), and repeats all possible true-rank-row symbolic routes of the all-attachment proof. It verifies actual full-window length, nesting, U strip extrema with weak ties, canonical padding, nonhole labels and complementary column cup. 26,099 width families, 2,732 containing weak links, 3969 weak links in total, 3,592 long arms, 668 both arms /468 different centers. 56 both main endpoints replaced in symbolic tests. 39 true physical integer full Pascal stocks, 3900 marked tests of which 123 weak-link families /141 weak links, 25,200 actual determinant turns. Both main endpoint replacement in weak controls only symbolic (the earlier strict controls did include actual replacements); all eight true rank branches represented physically overall. Marked full bank evidence tests actual geometry of routes, not post-deletion rank invariance or no-convex physical witnesses. The weak-arm proof is analytic independent of this finite control.
