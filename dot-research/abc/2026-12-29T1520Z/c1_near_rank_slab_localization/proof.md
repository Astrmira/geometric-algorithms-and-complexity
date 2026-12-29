# C1/C3: robust ordered packing and fixed-rank localization of genuinely near-rich traces

## Result and scope

This note develops the preceding score-overlap necessity into a geometric near-boundary grouping and a fixed-stock localization theorem. It is not a global upper for all near traces. It separates an inexpensive **diffuse** class from a residual class concentrated in a fixed small axial or angular rank slab, without assuming any multiplicative separation or precision of either coordinate for the diffuse estimate.

Use the bounded-degree polynomial/rational separable-sum tests
\[
                          f(X)+g(Y)<0
\]
in the established setting. Fix \(q_0\ge2\), an integer rank-grid size, and let each depth band be \([r,2r)\) with \(R=N/r\). There are constants \(\epsilon_b>0\) depending only on the bounded format, and \(\delta_{b,q_0}>0\) (one may take a sufficiently small multiple of \(q_0^{-4}\)), with the following conclusion for the near-rich family of traces having *no* equivalent separable witness with \(\delta_{b,q_0}\) or larger fraction elementary/far marks in the earlier actual-magnitude decomposition.

For each of the four coordinate reflections, form fixed blocks of nearly equal size in the reflected axial and angular label rank orders; there are \(q_0\) blocks in each order. Each of these at most \(8q_0\) slabs has at most \(\lceil N/q_0\rceil\) labels. These slabs are fixed by the stock before choosing traces. At every band:

* the genuinely near-rich queries with a diffuse heavy monotone component (defined precisely below) admit a net of size
\[
                  \boxed{\displaystyle
                  O_b\!\left(R[1+\ln\ln(3N)
                                 +q_0\ln(2q_0)]\right);}
                  \tag{1}
\]
* apart from a separate cheap rectangle case, every query not in this diffuse class has at least \(\epsilon_b r\) genuine hits in one of the fixed slabs.

In particular the near-rich class in this band admits the local recurrence
\[
  \boxed{\displaystyle
    \tau_{\rm near,band}(P)
       \ \le\ C_b R[1+\ln\ln(3N)+q_0\ln(2q_0)]
          +\sum_{S\in\mathcal S_{q_0}}
                                  \tau_{\lceil\epsilon_b r\rceil}(P|S).}
        \tag{2}
\]
The local costs are for the complete original range family restricted to each slab, not just the marks. Empty or impossible local thresholds cost zero. Constants in (1) and the chosen \(\epsilon_b\) need not depend on \(q_0\), except for the chosen small near-rich fraction \(\delta_{b,q_0}\). The constants from the earlier far-integral estimate for that choice of \(\delta\) can depend on \(q_0\).

Unlike rectangle nets for arbitrary clipped halfplanes, the proof of (1) uses the actual low score-overlap necessity of a genuinely near-rich trace, and a robust version of ordered packing. It works even for arbitrarily large origin positions or angular bit lengths. In particular it does not rely on the withdrawn arbitrary-aspect triangle bound or on the still-unsolved upper-axis-endpoint grouping of the unrestricted near-boundary proof.

When combined with the previous far-integral result, (2) yields a new fixed-rank localization necessary condition for C1 with one-coordinate controlled logarithmic gap spread. In a hypothetical single stock attaining full-log order throughout a fixed polynomial window, for **each fixed arbitrary \(q_0\)** some slab of at most \(\lceil N/q_0\rceil\) labels itself has full-log local price on a positive harmonic fraction of the window, at a constant-rescaled threshold. This is detailed at the end. It does not rule out such nested localization, and no general C1/C3 closure follows.

## 1. Prerequisite: robust ordered packing

Use the ordered-packing lemma from main `paper/geometric-transversals/chapters/11-precision.tex`, section Ordered packing. We record the needed robust extension explicitly. The ordinary lemma bounds a family of marked traces on \(m\) ordered weighted positions, total weight \(W\), full pair intersections below \(l\), and mark weights at least \(4^s l\), provided no pair has a length-\(s\) alternation of private marks (*a private mark lies outside the other's original trace*).

For a nonnegative allowance \(e\), define a robust alternation of length \(s\) for a pair of queries to be \(s\) ordered disjoint intervals of positions, each containing private marks of the designated alternating query of total weight strictly greater than \(e\). If it exists, deleting any at most \(e\) marked weight per side leaves an ordinary length-\(s\) private alternation. In particular a hypothesis that for every pair one can discard at most \(e\) marked weight from each member, in a pair-dependent way, after which no length-\(s\) private alternation remains, forbids such robust alternations.

Set \(l'=l+e\). If marked weight is at least \(4^s l'\) and full pair intersections are below \(l\), the same ordered-packing estimate holds with \(l'\) in place of \(l\):
\[
               O\bigl(2^s(1+\ln(2m))^s W/l'\bigr).
               \tag{3}
\]
Here only the absence of robust alternations of length \(s\) is required. To see this directly, run the proof of the original ordered-packing lemma with the outside-interval threshold changed from \(l\) to \(l'\). In the left-outside or right-outside group each member supplies at least \(l'\) marked weight in that exterior interval. Since its full overlap with the other trace is less than \(l\), the private weight there is strictly greater than \(e\). It therefore supplies a whole additional robust alternation block, of either needed type as appropriate, when prepended or appended to a robust alternating sequence inside the recursive interval. Thus the same inductive decrease of \(s\) is valid. For the other members the discarded exterior marked weight is below \(2l'\), so the original halving and additive weight recurrence applies verbatim. At \(s=1\) distinct traces with the required mark mass necessarily have a private block of weight greater than \(e\). At a single position the original intersection condition gives the same base case. Throughout the comparator is the full original trace, just as in that lemma; deleting marks never changes whether another point is private. This proves (3), and does not require a common pair-independent set of discarded labels.

For the application below we take \(l=c_1 r\), \(e=c_2 r\), with small fixed constants such that \(4^s(l+e)\) is at most the guaranteed retained marked mass of each query. The exponent \(s\) depends only on the bounded polynomial/rational format. Consequently representatives with pair-dependent deletion allowance of this fixed small depth share still have count \(O((W/r)(\ln(2N))^{O_b(1)})\), exactly the count needed in global grouping/repair.

## 2. Fixed rank grids, with coordinate ties handled correctly

For one of the four reflections of the \(X,Y\) axes, order labels first by reflected \(X\), then reflected \(Y\), then a fixed distinct label identifier. Order them also by reflected \(Y\), then reflected \(X\), then the same identifier. These are the same tie conventions as the near-rich score-overlap lemma: an inversion between the complete label orders is exactly a strict coordinate inversion. Ties in one coordinate are never counted as artificial inversions.

Divide each complete order into \(q_0\) consecutive nearly equal rank blocks (or at most \(N\) nonempty ones when \(q_0>N\)). Denote their cross-product cells by row and column indices. Each row or column slab has at most \(\lceil N/q_0\rceil\) labels, even when a large tied coordinate block is split across several rank blocks. The geometry of a tie-split row need not be a literal open rectangle; the cells are fixed groups of labels, which is sufficient for grouping. Membership in an actual coordinate interval is a contiguous rank interval in the corresponding complete order, because it includes or excludes all labels at an exact coordinate value according to its boundary convention. Thus any coordinate interval has at most two partly intersecting rank blocks, even for tied coordinates of high multiplicity.

Weakly increasing sequences of occupied cells in this product-grid order will be called cell chains. Their row and column indices both never decrease, and a chain of distinct cells has length at most \(2q_0-1\). There are at most
\[
             \sum_{j\le2q_0-1}{q_0^2\choose j}
                             \le \exp(O(q_0\ln(2q_0)))
                             \tag{4}
\]
possible chains. Put a group of labels at the union of the cells of each such chain, in the global \(X\)-rank order. Over all chains and the four reflections the total occurrence weight is at most \(N\exp(O(q_0\ln(2q_0)))\).

## 3. Near-rich traces give a diffuse cell chain or local mass

For a near-rich trace \(H\) of depth \(n\in[r,2r)\), choose any specific valid separable witness. Split each coordinate into the bounded number of intervals of strict monotonicity (constant parts and completely accepted sections give rectangles). Split off the full/empty sections of the monotone product so on each retained nontrivial component one continuous algebraic boundary gives a single one-sided comparison. Reflect coordinates as needed so the chosen component has \(f\) decreasing and \(g\) increasing. Rectangles of significant depth are covered by the usual planar rectangle net, costing \(O(R[1+\ln\ln(3N)])\). Otherwise some bounded-format monotonicity product contains a subset \(M\) of at least \(\gamma_b r\) true hits with the continuous boundary graph \(Y=F(X)\) inside its domain. Take such a component, with \(m=|M|\). Here \(\gamma_b>0\) depends only on the format. Constant-function domains are elementary rectangles and not used as these components.

The preceding near-rich score-overlap lemma gives a uniform inversion bound for these \(m\) labels:
\[
                      {\rm inv}(M)\le \delta n m
                                        \le4\delta r^2.    \tag{5}
\]
If any of this reflection's row or column slabs contains at least \(\epsilon_b r\) members of \(M\), the query qualifies as localized. Otherwise assume every row and every column contains fewer than \(\epsilon_b r\) marked component labels. This is the diffuse condition, with \(\epsilon_b\) chosen sufficiently small below.

Call a cell dense if it contains at least \(\theta r\) members of \(M\), where choose \(\theta=\gamma_b/(100q_0^2)\). Discard all marks in other cells; fewer than \(q_0^2\theta r=\gamma_b r/100\) are lost. If two dense cells were incomparable in the cell product order, all pairs of their marked labels would be strict coordinate inversions. This follows from the tie-resolved total orders: a pair in strictly reversed row/column indices is strictly reversed in the actual coordinates, not just tied. Consequently such a pair of cells forces at least \(\theta^2r^2\) inversions. Choose \(0<\delta<\theta^2/8\); by (5) this is impossible. The dense cells therefore form one weak cell chain.

Next omit the at most two partial coordinate rank blocks at each of the actual component-domain endpoints for \(X\) and \(Y\): equivalently omit the at most two rank rows and two rank columns which are partly inside its coordinate interval. Every remaining mark lies in a cell entirely within the component domain. The diffuse assumption bounds this additional loss by \(4\epsilon_b r\). Take \(\epsilon_b\le\gamma_b/100\). Thus the original query has a retained marked set of at least \(\gamma_b r/2\) labels in one fixed chain group (4), all marks in fully contained cells of its monotone product. There is no assertion that all data labels in this chain are hits; only these marks are known true members.

## 4. Pairwise ambiguous-cell rows have small marked weight

Consider two diffuse marked queries associated with the same chain group and the same reflection. A monotonicity component's set of *fully contained chain cells* is contiguous in the chain index. Indeed its completely-contained rank row indices form an interval and so do its completely-contained column indices; in a chain both row and column indices are nondecreasing. Intersecting these two intervals along the chain is again an interval (possibly empty). The actual marked set may leave gaps, but stays inside that chain interval.

For two queries, the intervals of possible marked cells therefore have a contiguous common interval if they overlap, and the cells before and after it can contribute marks from at most one query in each segment. If their intervals are disjoint, their marks are in two successively ordered cell intervals.

The order of positions used for this chain group is the single global \(X\)-rank order. Within a rank row, its different chain cells may interleave in \(X\), so the cell-index segments just described need not be perfectly separated in this position order. Remove the ambiguous rows at the transitions between the prefix, common, and suffix cell segments. There are at most a bounded number (indeed at most two common-interval endpoint rows, or the single shared boundary row in the disjoint case; use four as a safe constant). Every remaining rank row lies entirely in only one of these segments, and their order in \(X\) is now the correct order of the segments. For each query this pair-dependent removal loses at most \(4\epsilon_b r\) marks, by diffuseness on the entire chosen monotone component, not just on its retained dense cells.

In the common segment every marked cell lies wholly inside both queries' original monotonicity products. Both have the same reflected acceptance orientation \(Y<F_i(X)\). If a retained mark of the first is outside the second's full original trace, it is certainly outside the second's membership comparison within this common domain; hence
\[
                               F_1(X)>F_2(X).
\]
A private mark of the other query requires the reverse strict ordering. The two continuous bounded-degree algebraic branches exchange their order at most a constant number of times on the overlap of their axial domains. This is the monograph's standard bounded algebraic crossing estimate, including common factors: factor their defining polynomials over \(\mathbb R(X)\), separate the finitely many real roots of the nonzero leading coefficients, discriminants and pair resultants; distinct continuous root branches off these exceptional values cannot exchange order except at a crossing, and coincident branches do not give opposite private signs. The bound depends only on the degree/format. At repeated \(X\) values, the ordering of the boundaries is the same for all labels in that row, so opposite private marks at that exact comparison cannot alternate artificially. Our tie-resolved orders also preserve every true strict inequality.

Outside the common segment only one query's marks are present in each of the prefix/suffix segments, after the ambiguous rows have been removed. Therefore the number of private alternations for the remaining marks in the single fixed group order is bounded by a format-dependent constant \(s_b\). The disjoint-domain case satisfies the same bound by its separated segments. This comparison uses true *original* traces for defining private marks, including actual membership outside an explicitly retained component. A mark merely not marked by the other query is not counted as private.

We have proved precisely the pair-dependent deletion hypothesis of robust ordered packing with allowance \(e=4\epsilon_b r\). There is no need to assume that discarding rows is the same for every pair. It is important that one cannot simply apply ordinary bounded alternations before this deletion; the exact replay below exhibits a pair with thirteen switches before this deletion and only one after it.

## 5. Packing and repair; proof of the fixed-rank recurrence

For every fixed group take maximal representative original traces with pairwise full intersections less than \(l=c_b r\), choosing this fixed constant small. Choose \(\epsilon_b\) even smaller if necessary, so \(4^{s_b}(c_b+4\epsilon_b)r\le\gamma_b r/2\) (increase the integer \(s_b\) by a constant to express the forbidden length if needed). Equation (3) and the retained marked weight therefore bound their number in a group of \(W\) occurrences by
\[
                     O_b((W/r)(\ln(2N))^{O_b(1)}).
\]
Distinct queries with the same full original trace are treated as a single representative trace. Every remaining query in this group intersects some representative in at least \(l\) original labels, by maximality. Summing over (4), the total representative count is
\[
                     O_b(R\,e^{O(q_0\ln(2q_0))}
                                      (\ln(2N))^{O_b(1)}).
\]
The usual global sampling and local repair argument in the monograph now hits them all: draw \(O_b(R[q_0\ln(2q_0)+1+\ln\ln(3N)])\) uniform labels. For a representative (whose depth is between \(r\) and \(2r\)), its conditional sample is uniform on that representative, and all associated intersections are of at least a fixed relative depth. The fixed-VC constant-depth net bound gives failure probability exponentially small in the number of global \(O(R)\) rounds. A sufficiently large constant gives only \(O_b(R)\) expected failed representatives after summing the displayed count. Add a constant-size VC net on each failed representative for its associated intersections. This prescribed repair hits the original diffuse queries, not just their marks. The output is (1).

For the localized case one of the fixed slabs has original query depth at least \(\epsilon_b r\), and a complete-range net for that slab at this depth is sufficient. Summing such local nets over the fixed slab stock list and adding (1), and the already cheap rectangle cases, gives (2). The theorem is formulated for a band; use successive doubling bands for all heavy traces at a threshold if needed. In summing over depths the band increases the usual geometric factor only; alternatively every trace can be assigned to its own band.

The theorem is independent of angular and axial precision except for whatever one needs to know that a residual trace is genuinely near-rich (the preceding far decomposition provides that). It uses neither a coordinate spacing lower bound, nor a root position fixed in advance, nor an assertion that all near-rich marks share one global fixed order.

## 6. Consequence for the C1 all-window problem with axial logarithmic gap-spread bound

Assume the stock also satisfies the single-axis polynomial logarithmic gap-spread condition of the prior far-integral theorem. Let \(L=\ln N\), \(J=1+\ln L\), and \(I=[N^\alpha,N^\beta]\) for fixed \(0<\alpha<\beta<1\). Suppose \(\tau_r(P)\ge c R\ln R\) throughout \(I\). The theorem `c3_far_integral_no_lacunarity` shows that the trace family with an elementary/far-rich witness of fixed fraction \(\delta_{b,q_0}\) can be covered at that integrated cost; hence the thresholds where it consumes a fixed positive fraction of \(R\ln R\) have harmonic mass \(O_{b,C,\delta,c}(L/J^{1/64})\). For fixed \(q_0\), (1) costs \(o(R\ln R)\) uniformly on a polynomial band. Therefore the remaining localized genuinely near-rich traces by themselves require \(\Omega_c(R\ln R)\) on all but \(o(L)\) of the window's harmonic mass. In particular (2) forces
\[
          \sum_{S\in\mathcal S_{q_0}}
                       \tau_{\lceil\epsilon_b r\rceil}(P|S)
                        \gtrsim_c R\ln R
          \tag{6}
\]
on those thresholds; the ordinary doubling bands needed to cover all heavy traces retain the same slab family and absolute threshold lower bound \(\epsilon_b r\).

For \(N\) large with fixed \(q_0\), every nonempty slab has size \(n_S=\lfloor N/q_0\rfloor\) or \(\lceil N/q_0\rceil\). At local threshold \(r_S=\lceil\epsilon_b r\rceil\), its inverse fraction is \(R_S\asymp R/(q_0\epsilon_b)\), and \(\ln R_S\asymp\ln R\) in this polynomial window. The general VC net upper from the monograph gives each term of (6) at most \(O(R\ln R/(q_0\epsilon_b))\). Since there are at most \(8q_0\) terms, at every retained threshold at least \(\Omega_c(q_0\epsilon_b)\) slabs must have price \(\Omega_c(R\ln R/q_0)=\Omega_{c,\epsilon_b}(R_S\ln R_S)\): otherwise their total below a small such constant plus the universal cap for the few expensive slabs cannot reach (6). Summing harmonic weights and pigeonholing the fixed slab list, one *same* slab attains this full local order on a subset of thresholds of harmonic mass \(\Omega_{c,b}(L)\) (constants may also depend on the chosen polynomial window). Passing from \(r\) to \(\lceil\epsilon_b r\rceil\) changes that harmonic mass only by a constant factor, because the multiplicity of any local threshold is \(O(1/\epsilon_b)\) and \(1/r\asymp\epsilon_b/r_S\). The local thresholds are in the analogous polynomial window up to constant factors.

Consequently, for any fixed arbitrarily large \(q_0\), a C1 full-window construction with one controlled logarithmic coordinate spread has a substock of at most \(\lceil N/q_0\rceil\) labels in a single **fixed** rank slab, chosen from only \(8q_0\) candidates, which itself has full-log local price on a positive harmonic fraction of the corresponding window. This is a strict localization beyond the earlier per-trace approximate rank-diagonal condition. It does not show that the *same* slab works at every threshold, and the constants deteriorate with the needed near-rich fraction. Recursing (2) without new shared packing may lose depth fraction and double the stock-occurrence mass at each rank split, so this argument does not give a global near-integral upper bound. That remaining simultaneous localization problem is a precise obstacle rather than a reason to assert that the endpoint is solved.

## Independent exact rank/private-alternation controls

The companion `replay.js` first constructs a tied coordinate stock and checks every pair that its two tie-resolved rank orders have an inversion if and only if the original coordinates have a **strict** inversion. There are 2,926 pair checks including 1,268 strict inversions. Then it constructs a stock of 364 labeled positions, a 26 by 26 rank grid of blocks of size 14, and a weak chain of 51 cells with adjacent columns sharing a rank row (to make boundary-row interleavings possible). It uses 76 clipped *actual affine inequality traces* and marks their fully contained cell portions. All coordinate arithmetic for these controls is exact integer arithmetic. The full original clipped trace is used for every private-mark test. Every pair of queries is compared on this fixed chain, deleting only ambiguous cell-domain boundary rows as in Section 4. There are 2,850 query pair controls, 609 disjoint cell-domain pairs, 31,090 strict private common-cell comparison/domain checks, and 13,423 marks in the pair-dependent boundary row deletions. Private switches can be as large as thirteen before deletion and at most three after it in these affine fixtures; one explicit random-pair fixture has thirteen switches before and one after deleting its two ambiguous rows. Robust long alternating blocks above the corresponding per-side deletion budget are checked to survive. The tests exercise the domain mechanism even if arbitrary original query rectangles create interleaving labels within one coarse row.

The affine fixture is a finite control of the common-domain/private-order and pair-dependent deletion argument, not an assertion that these particular 76 traces are genuinely near-rich or meet the small asymptotic diffuse fractions. The low-inversion and true near-rich implications are supplied by the preceding score-overlap theorem and the analytic counting in Section 3. The robust ordered-packing bound and the global repair step are the analytic proof of the size estimate. We do not infer an asymptotic localization from a finite optimized example.

