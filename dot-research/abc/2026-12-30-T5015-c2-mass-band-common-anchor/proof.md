# Global common-anchor coding by stock-mass bands and true-center horizon reduction

This removes the common-anchor restriction of the earlier precision-free deep-angular incidence count for genuine row-dependent radially lacunary chains. The decisive grouping is by **stock mass**, not by the number of metric scales or their spread. In the unresolved remainder, a long extracted subsequence is close to the great circle perpendicular to the row's *actual sphere-center direction*, a stronger statement than containment in some arbitrary directional latitude slab. It is not yet a near-linear count for all remaining shallow-angular rows.

## 1. Statement

Let P consist of N distinct actual points in R³. Let a finite family of ordinary open-ball queries have **point-pair codegree** at most λ: each unordered pair of distinct physical stock labels is hit by at most λ of the actual queries. Fix independent parameters T≥2, F≥2, and integer K≥2. Use a sufficiently large absolute constant A. Define

    J = 1+ceil(log_T N).

There is an exception family of at most
\[
 O\!\left(\lambda N T J[1+F^2/(K-1)]\right)
 \tag{1}
\]
actual queries with the following properties for every remaining row.

Take **any** row-specific actual hit anchor p and any chain of distinct other actual hits \(q_1,\ldots,q_\ell\) of strictly increasing radii \(\rho_i=\|q_i-p\|\) with consecutive ratio at least \(Q\ge A F\). For some one of 27 fixed adjacent grids and one stock-mass band, there is a nested-cell subsequence of \(m\ge\ell/(27J)\) of these marks. If this subsequence has m≥4, a group-specific **actual stock label** o can be chosen within distance \(O(\rho_{\min})\) of p, where \(\rho_{\min}\) is its smallest original radius. The row misses o. Its retained marks excluding the first two and the last lie in the actual central radius window of this row's group stock about o. Among those internal marks fewer than K can have genuinely deep angular sign
\[
 {o-c\over \|o-c\|}\cdot {q-o\over\|q-o\|}<-4/F .
\]
Every other internal mark is within \(O(1/F)\) of the true horizon both about o and about the original p:
\[
 \left|{p-c\over\|p-c\|}\cdot {q-p\over\|q-p\|}\right|\le C/F .
 \tag{2}
\]
Here c is the **actual** center of that row's ball. The denominator is nonzero in these contexts, as proved below. The result holds simultaneously over every possible chosen actual anchor and lacunary chain, not just those chosen before seeing the row family.

For N sufficiently large, T=F=N^δ (or harmless integer roundings) and fixed K,λ give exception count \(O_\delta(\lambda N^{1+3\delta})\). If a row has Ω(log N) lacunary marks then m=Ω_δ(log N), and all but O(K) marks of this long subsequence are true-center shallow. There is no spread, numerical precision, radius, or angular general-position assumption. If the available chain is only bounded length, the displayed subsequence length still holds but may be too small to give internal marks. Equation (1) does not count the remaining genuinely shallow-angular rows.

## 2. The fixed adjacent grids and compressed stock trees

Use the same 27 adjacent dyadic grids as the earlier global cone-budget and angular-slab packets. For each coordinate and side 2^e the three one-dimensional factors have half-open cells
\[
 2^e[m+(-1)^e a/3,\ m+1+(-1)^e a/3),\qquad a\in\{0,1,2\},\ m\in\mathbb Z.
\]
These are nested as e varies within one choice a: the shift difference from the next scale is an integer multiple of the smaller side. At each fixed scale their boundary sets are one-third spaced. Consequently for any finite set of positive maximum-coordinate diameter D, a side with 3D<2^e≤6D and one grid contain it (in each coordinate the interval meets at most one of the three boundary sets; select another). For a pair p,q of Euclidean distance ρ, a grid exists in which their smallest common cell has side L≤6ρ. Necessarily L≥ρ/√3, since both physical points lie in it.

For a fixed grid compress away all repeated stock memberships, retaining its singleton and smallest branching-cell memberships. These form a finite laminar forest on the N stock labels, regardless of the number of physical scales. A grid may have several roots if no common finite ancestor contains all stock points; this causes no problem. The least common cell of two stock labels that share a finite cell is a branching node: at the next smaller scale the points separate. Its side is the true side of that least common cell; no physical length is assigned to artificial singleton leaves.

## 3. Mass bands: at most T anchors per group root, independent of metric depth

For a node U of the compressed tree write \(n_U=|P_U|\) for its nonzero original stock size. Its band index is the unique nonnegative integer j with
\[
 N/T^{j+1}<n_U\le N/T^j .
 \tag{3}
\]
There are at most J possible indices. For each j split the nodes with this index into their connected tree components. Since stock masses decrease along descendant paths, any path segment joining two nodes of the same band stays in that band. Each component has one root U. Its terminal nodes V are those with no child inside this same component. These terminals are pairwise incomparable, hence their stock subsets are disjoint. Each has mass \(>N/T^{j+1}\), while the root has mass \(\le N/T^j\). Thus the number of terminal nodes is at most T. This includes the last scale band, where singleton labels may appear; no rounding or extra metric scale is needed.

For each terminal V fix **one actual label** \(o_V\in P_V\), chosen deterministically independently of any row. Create a common-anchor group (grid, band component U, terminal V) with actual stock \(P_U\) and actual anchor o_V. Components of any single mass band have disjoint root stocks (otherwise one root would be an ancestor of another with all intervening nodes in the same band, contrary to their being different components). Therefore the total size of the group stocks, counting a root stock once per terminal V, satisfies
\[
 \sum_{(U,V)} |P_U|\le 27\, T J N .
 \tag{4}
\]
This controls all groups and all scales globally, not by an arbitrary depth bound. In particular, many small light children along a long chain do not create additional anchors: the row may choose any same-band terminal descendant of its innermost selected node, even if its original anchor exits through a different small child. This is the key advantage of using mass bands rather than metric-depth or anchor-path length bands.

## 4. Count all deep and anchor-hitting group rows before choosing chains

Fix one group with stock P_U of size n_U and actual anchor o=o_V. Count first all rows actually containing o and at least one other label of this group stock. Each such row can be charged to at least one pair {o,q}; the codegree bound gives at most λ(n_U−1) such rows. This is why the common anchor is chosen to be a real stock label, not merely a geometric center.

Now consider every row missing o that hits labels of P_U. Write its outside-positive ordinary sphere power at \(x=o+\rho d\) as
\[
 f(x)=D+\rho B\cdot d+\rho^2,\qquad
 D=\|o-c\|^2-r_B^2\ge0,\qquad B=2(o-c).
\]
Here \(r_B>0\) is the actual sphere radius and \(B\ne0\) since o is missed. Put \(g=B/\|B\|\). If \(\rho_-,\rho_+\) are the minimum and maximum actual hit radii within this group stock, each hit has \(D/(\|B\|\rho)<1\) and \(\rho/\|B\|<1\). For any stock label, hit or miss, in the central radius window
\[
 F\rho_-\le \rho\le\rho_+/F
 \tag{5}
\]
these two nonnegative terms are each strictly less than 1/F. Thus \(g\cdot d<-2/F\) there forces a real hit. Round g to a direction \(\widehat g\) of a fixed 1/F-net on S² with O(F²) choices. In the stock's actual radial order about o, the fixed filter of labels with \(\widehat g\cdot d<-3/F\) has the following property: the portion in (5) is entirely actually hit, and contains all central hits with \(g\cdot d<-4/F\). Ties at radii can be ordered once; the radius window includes whole ties.

If a row has at least K such genuinely deep central hits, its included filter interval has at least K−1 consecutive distinct **label pairs** in that filter order. Each such pair is hit by at most λ actual rows, regardless of the other labels. Summing per fixed filter and then over the O(F²) directions counts at most \(O(\lambda n_U F^2/(K-1))\) of these rows. This is precisely the earlier fixed-anchor deep angular argument, recalled here to make the present packet self-contained. It does not assume any lower bound on the angular margin of the remaining shallow labels.

Take the union over *all* groups of both counted exceptional classes, even groups not subsequently selected by any row's particular chain. Equation (4) gives (1). This step is simultaneous for arbitrary future row-specific choices. Outside this exception family, any group with at least two hits of a given row has a missed actual anchor, and fewer than K deep central hits in that group's stock.

## 5. Every actual row-specific lacunary chain supplies a long grouped subsequence

Take an arbitrary chain as in Section 1 of a row outside the exception family. For each pair (p,q_i) select a grid for which its least common cell U_i has side between \(\rho_i/\sqrt3\) and \(6\rho_i\). This is possible by Section 2. Among the 27 grid codes and J band indices of U_i some choice contains at least \(m\ge\ell/(27J)\) marks. Retain those marks, indexed \(q'_1,\ldots,q'_m\) in increasing original radius around p, and call the corresponding cells \(U'_1,\ldots,U'_m\).

All these cells belong to the same grid and contain p. Their least-common-cell side lengths are strictly increasing because the physical gap ratio Q>6√3 is large enough and we kept their original order. Hence their memberships are nested ancestor nodes on p's path. They are in the same band, so by monotonicity they lie in one connected band component. Let U be its root and choose any of its terminal descendants V of the smallest node \(U'_1\); at least one exists in this finite component. The fixed anchor \(o=o_V\) is an actual stock label in \(U'_1\). In particular
\[
 \|o-p\|\le \sqrt3 L(U'_1)\le 6\sqrt3\,\|q'_1-p\|.
 \tag{6}
\]
Both p and all the retained q'_i belong to the group stock P_U. There are at least two actual hits in that stock, so Section 4 ensures o is missed by the row, irrespective of whether the representative equals the original p or some other stock point (if it actually were hit, the row would already be exceptional).

For every i≥2, the radius \(\rho'_i=\|q'_i-o\|\) differs from \(\|q'_i-p\|\) by at most (6), hence by relative error at most \(6\sqrt3/Q\). Consecutive ratios among indices i≥2 are therefore at least Q/2 once Q is sufficiently large. For any index \(3\le i\le m-1\), both its predecessor and successor in that subsequence have well-defined actual radii and are real group hits. Thus it lies in the central radius window (5) calculated from **all actual hit labels of this group stock**, since its previous and next subsequence radii alone differ by at least F in the required directions. No query-dependent rescaling of the hit labels or assumption of the subsequence containing global radius extrema is used. If m<4 there are no internal marks claimed.

By Section 4 fewer than K of these internal marks can be genuinely deep. All others have \(-4/F\le g\cdot d<0\) about o, because they are real hits and both radial residuals are nonnegative. This gives the first horizon conclusion.

## 6. Transfer to the actual original anchor and additional radius/depth information

The ball contains both p and the farthest subsequence mark \(q'_m\). Its actual radius r_B is at least \(\|q'_m-p\|/2\). Since the genuine common anchor o is missed, \(\|o-c\|\ge r_B\). In view of (6) and at least one large gap, the shift \(\|o-p\|\) is a small fraction of \(\|o-c\|\), so p≠c in the contexts with m≥4. For nonzero vectors u,v the elementary inequality
\[
 \left\|{u\over\|u\|}-{v\over\|v\|}\right\|
 \le {2\|u-v\|\over\|u\|}
\]
follows from the triangle inequality after adding and subtracting \(v/\|u\|\). Consequently the unit center normals from p and from o differ by O(1/Q). For each internal mark, the unit directions from p and o similarly differ by \(O(\|o-p\|/\|q'_i-p\|)=O(1/Q)\). The angular dot product changes by O(1/Q). Our choice Q≥A F proves (2), with an absolute constant. The slab is now around the great circle perpendicular to the **actual** center direction, not an arbitrary fitted latitude plane.

There is some further true radial information for every shallow central mark relative to the missed anchor o. Its strict actual power and \(-4/F\le g\cdot d<0\) imply
\[
 0\le D/(2\|o-c\|\rho)+\rho/(2\|o-c\|)<4/F .
\]
In particular \(\rho<8\|o-c\|/F\) and \(D<8\|o-c\|\rho/F\); the two nonnegative terms cannot cancel. For large F this implies \(r_B=\|o-c\|\sqrt{1-O(F^{-2})}\) (use \(D=\|o-c\|^2-r_B^2\)), so these retained internal radii are genuinely small relative to the actual ball radius. Also the Euclidean inward clearance of the original hit p is at most \(\|o-p\|\) because o is a true miss. These facts specify a tangent/horizon regime with a missed common actual anchor. They do not imply the residual radial terms are negligible relative to the arbitrarily tiny angular sign margins of the remaining marks.

## 7. Scope and exact controls

Unlike the earlier common-anchor deep-angular count, this applies to arbitrary row-dependent actual hit anchors. It creates a low-total-stock-mass set of fixed actual-anchor groups; both membership and the true sphere power are unchanged. It works also with extremely skewed compressed trees and with several separate grid roots. The assumptions are fixed point-pair codegree (or the pairwise row-overlap-at-most-one subclass) and a supplied lacunary chain. The separate earlier dispersed-local-cube theorem covers rows not in that kind of geometric degeneration under its own marker hypotheses. There is no claim that the currently remaining true-center horizon, sometimes also one-sided angular, chains are few.

The standalone exact replay constructs three genuine physical stocks with two opposite tangent balls missing the origin, each with its own *different* true hit anchor and a far chain of fourteen to sixteen actual marks. Their radial ratios reach \(2^{12}\); actual unit direction heights range from a definite positive value to order \(2^{-50}\), while extraneous planar stock labels are true misses. It explicitly builds all 27 nested rational shifted dyadic grids over the needed physical scales, compresses identical memberships, checks band components and disjoint terminals, fixes one real representative per terminal, and verifies the total stock-mass cost in every grid. It independently checks every actual ball sign and every point-pair codegree. For each selected actual same-grid mass-band subsequence of length at least four and every compatible terminal descendant it verifies the representative shift, actual radius gaps, actual common-anchor hit/miss, central window inclusions and the squared exact angular/residual tests. The controls exhibit both actual common-anchor-containing exceptional rows and actual missed-anchor rows of deep or arbitrarily shallow type. Results are in the accompanying JSON. The proof of the count and all-scale grouping does not use a maximum bit depth of these finite examples.
