# C1: bounded-plane-union full traces with robust convex interior

A genuine extension of the fixed-maximum-variance owner argument: full 3D ball traces coverable by at most s affine two-planes admit O(s² N/(eta k)) strong nets if at least eta k labels have the deletion-robust convex-interior property specified below. The planes, scales, orientations and geometry of different queries may all vary; s is a parameter, and for fixed s,eta this is linear at all thresholds. Arbitrary full planar/sparse-plane traces without this interior property are not covered.

## 1. Finite plane banks and robust labels

Let P be N distinct sites in R^d, d>=2. If a trace can be covered by <=s two-planes, it can be covered by a bank from a finite candidate inventory: a carrier containing three noncollinear hits is determined by them; if its hits are collinear on a stock line, replace that carrier by one preassigned two-plane containing the line; a singleton may use one preassigned two-plane containing its label. Discard empty or repeated carriers. Thus include all planes determined by noncollinear stock triples, a fixed plane per stock line, and a fixed plane per stock singleton. We can restrict to a smaller finite inventory when the actual allowed banks are given, provided it covers the traces of interest. We use separate inventories of actual witness query-banks for inside balls, exterior balls, or affine halfspaces. Each actual bank has <=s planes and covers the full trace.

Fix a stock label p and one candidate plane H containing p. Consider all valid actual query-banks A' whose trace contains p but whose bank omits H. For each such bank J, let

  D(H,J) = (P∩H) ∩ (union of the planes of J).

This contains p, and is a deletion pattern on P∩H. Since H is omitted, each intersection with a distinct two-plane of J is a proper affine subspace of H, hence a line, a point, or empty (parallel planes allowed). Thus D is covered by at most s affine lines in H. There are only finitely many patterns, regardless of how many continuous query balls witness each bank.

For an actual query Q with full trace A covered by bank J0 containing H, a hit p∈A∩H is **bank-robust along H** if, for every such opposing pattern D(H,J),

  p ∈ conv( (A∩H) \ D(H,J) ).

When there are no opposing banks, this condition is vacuous and H is in every valid bank hitting p. The condition depends only on the finite inventory of actually valid banks. Every p in an opposing pattern has been removed, so no witness uses p itself.

A stronger, simpler sufficient condition independent of what other banks can occur is:

  p ∈ conv( (A∩H) \ ({p} ∪ union of any at most s affine lines in H)).

Call this all-line-deletion robustness. It includes deletion lines not through p, because other planes of an opposing bank need not themselves contain p. The stronger condition implies bank robustness by covering every line/point intersection in a deletion pattern with one line of H.

## 2. Maximum of minimum convex-witness variances

For a finite allowed stock T excluding p with p∈conv(T), define its minimum variance

  v(p;T)=min {Σ λ_q ||q-p||² : λ_q>=0, Σλ_q=1, Σλ_q q=p}.

A minimizer exists by compactness of the finite convex-combination polytope. Since T⊆H in our application, one can choose an extreme minimizer with support at most three by the standard linear-dependence argument for (1,q) in the affine plane. For every deletion pattern D define this min on T=(P∩H)\D. If there exists at least one actual query where p is bank-robust along H, all these global minimizations are feasible (the actual hit witness is a feasible stock witness). Define

  V_p(H)=max_{D(H,J)} v(p;(P∩H)\D(H,J)),

with V_p(H)=0 when the pattern family is empty. This is a finite maximum. Call H eligible for p when some actual query-bank witnesses bank robustness of p along H.

The power identity for a convex combination representing p is

  Σ λ_q f_B(q)=f_B(p)-Σ λ_q||q-p||²,    f_B(x)=R²-||x-c||².

It holds because the centered linear displacement averages to zero. For an open inside ball B with p bank-robust along H, choose a maximizing pattern D and an actual hit witness for p avoiding D. Its variance is at least V_p(H) and all its powers are positive, so f_B(p)>V_p(H). If the pattern family is empty, f_B(p)>0=V_p(H) directly. For a closed inside query use >=.

Conversely, if a query B' hits p but its bank J' omits the eligible H, then its deletion pattern D(H,J') is one of the patterns above. Its fixed global minimizing convex witness is supported entirely outside the union of J', so all those stock labels are misses of B' (the entire trace lies in J'). Their powers are nonpositive, hence

  f_B'(p) <= v(p;(P∩H)\D(H,J')) <= V_p(H).

For a closed query the first inequality is strict.

If an eligible H' has a witnessing query B' whose bank omits another eligible H, the two conclusions give V_p(H')<V_p(H), in either convention. Choose an eligible H* of maximum V_p, and any actual witness bank for it. That bank cannot omit any other eligible H, so it contains them all. Since it has <=s planes, every stock label is eligible for at most s planes.

This argument is genuinely independent of coplanarity, scales, and how many different query banks exist. It crucially requires convex witnesses avoiding the **entire opposing bank intersection**, not merely a single line through p, and requires each query's actual full trace to be covered by its bank.

## 3. Strong net consequences and convex-missed-region variants

For each eligible plane H let G_H contain all stock labels eligible for H. Then Σ_H |G_H|<=sN. Assume an actual full trace in a bank of <=s planes has at least eta k labels each bank-robust along at least one of that query's planes (0<eta<=1 fixed). Choose one such plane for each robust label. Some plane in the bank has >=eta k/s of these eligible hits. Put an ordinary planar disk strong net on each G_H of absolute threshold ceil(eta k/s), using O(|G_H|/threshold) labels, none if too few. Its restriction to H is exactly a disk, and the union hits every relevant query. Total O(s² N/(eta k)) labels. Weighted version: if robust-label mass >=eta r for absolute weight threshold r, use weighted planar disk nets at threshold eta r/s; total O(s² W/(eta r)). Dyadic nested nets are obtained by summing each coarser-threshold net; the geometric series preserves the bound. This uses only the standard planar disk / 3D halfspace linear-net theorem.

For exterior-of-ball or affine halfspace queries, the same eligible-plane bound has a simpler proof. Any actual witness for bank robustness along H avoids the entire opposing bank. If that bank omits H and its query hits p, all witness labels are missed, hence lie in the other query's convex missed region (an open or closed ball or affine halfspace). Since their convex hull contains p, p must also be missed, contradiction. Thus every actual bank hitting p contains all eligible H; no variance optimization is needed. The trace restricted to a plane is an exterior disk or halfplane, each with linear strong nets via the planar lifting to halfspaces in R^3. The same unweighted/weighted/nested bounds follow. Under fixed-point inversion, this gives the corresponding result for full traces covered by <=s two-spheres through one common geometric point, with robust conditions tested on the resulting planes and that point selected separately if stock.

## 4. Simple sufficient depth criterion

For S=(A∩H)\{p}, assume every affine line in H contains at most b labels of S, and every closed halfplane in H whose boundary passes through p contains at least sb+1 labels of S (a Tukey-depth condition excluding p itself). Deleting at most s arbitrary lines removes at most sb labels. Thus after deletion every such halfplane still contains at least one label. A finite nonempty planar set whose convex hull does not contain p is strictly separable from p by a line (and hence by a line through p with all remaining sites strictly on one side). Its opposite closed halfplane through p would be empty, contradiction. Consequently p satisfies all-line-deletion robustness. In general position with no three collinear labels in S, b<=2 and depth 2s+1 suffices. The criterion may be checked with sharper actual counts, and is not necessary.

For a simple exact positive model, put p at the center of a circle in H with 2s+1 distinct antipodal pairs of stock sites. Every affine line meets the circle in at most two sites, so deleting <=s lines destroys at most 2s antipodal pairs; one opposite pair survives and supplies a convex witness. All such witnesses have variance equal to the radius squared. Several planes through p with circles of different radii and no circle points on their pairwise intersections produce actual nested full trace banks under balls centered at p; the maximum-variance plane ordering can be tested exactly. There is no claim that most labels of such a circle are robust: its boundary labels are convex-extreme.

## 5. Independent controls

The companion exact replay constructs actual nested, exterior and affine queries on three intersecting planar stocks with rational antipodal circle labels, enumerates candidate query-bank deletions (including extra planes and traces hitting only the common center), enumerates exact convex variance supports of size at most three, checks all fixed max/min inequalities and eligible-plane counts, and independently verifies deletion resilience and a depth-sufficient grid. It includes negative robustness controls. These support the precise conditional theorem; unrestricted full planar and fixed-plane-union queries may have no robust labels at all.
