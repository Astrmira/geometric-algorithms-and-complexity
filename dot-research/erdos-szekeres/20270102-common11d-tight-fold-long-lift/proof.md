# Tight fold graph for the long-window lift in the common-(1,1,d) angular table

**Result.** After checking angular windows with at most two gaps, the full long-window lift test is equivalent to reachability in a directed graph on two copies of the real point stock. A shortest violation uses at most 3n+3 gaps, and its internal pieces are tight middle cups and opposite upper caps. Two nine-point general-position stocks show that the two-gap checks alone are insufficient. This concerns the stronger lift condition, not a proof of the original Erdős–Szekeres inequality or even the exact original half-window common-(1,1,d) cardinality.

## 1. Scope and notation

Work in the real plane with general position and distinct x-coordinates. Two finite slope boundaries l<h contain no connecting edge. A forward edge is in L (slope <l), M (between l and h), or H (slope >h). A cup has strictly increasing slopes, a cap strictly decreasing slopes. The six consecutive directed angular sectors are
$$
 B_0=L^+,\quad G_0=M^+,\quad B_1=H^+,\quad
 G_1=L^-,\quad B_2=M^-,\quad G_2=H^-.
$$
The plus orientation is increasing x, the minus orientation decreasing x. Within each sector process edges in increasing numerical slope, which is the correct increasing-angle order within both oriented halfplanes. Paths may wait and revisit a point in later angular sectors. Parallel edges are nonincident by general position, so breaking parallel ties cannot create consecutive equal-angle edges in a directed path.

Assume A>=2, d>=1, a,b>=d+1. The original table gives:
- L and H forward cups have at most 1 edge, M caps at most d.
- The three adjacent bounded-to-bounded windows B0 G0 B1, B1 G1 B2, B2 G2 B0 have path lengths at most A,a,b, respectively.
- In the original geometric table the maximum convex-subset size is at most K=A+a+b-d-2.

The second bullet is exactly the three directional chain ranks. For example the a window consists of at most one H-forward edge followed by a reversed L/M cap. Its rank is max_p(alpha(p)+[p has incoming H]), where alpha is the longest L/M cap ending at p. The b window is max_p(beta(p)+[p has outgoing L]), where beta is the longest H/M cap starting at p. The proof below needs only the bounded-sector and adjacent-window assumptions, not the convex-size hypothesis separately.

Define the consecutive nominal capacities
$$
\ell=(1,A-2,1,a-d-1,d,b-d-1).
$$
They are nonnegative, sum to K, and yield adjacent bounded-to-bounded sums A,a,b. Unfold the angular sequence to allow full-turn repetitions. A B-to-B window with r gaps contains r+1 bounded sectors. Its nominal capacity sums the corresponding entries of ell, including both endpoint B sectors. Its actual capacity is the maximum length of an increasing-angle directed path confined to that window. Violation means actual > nominal.

This is the nonempty three-center extension of the main-repository long-window condition (experiments/erdos_szekeres_20261231/lift.md) for this canonical table. The individual overlap bounds are 1,1,d, adjacent values are A,a,b, and the longer bounds are sums of adjacent values with shared B capacities subtracted (the upper-end minus lower-start expression in the lift inequality is additive in this sense). The full-turn increment is K. Our theorem can also be read independently as a geometric classification of the explicit six-sector capacity test. Under all extended inequalities the existing lift theorem gives the exact Hamming-word intersection count; the original half-window assumptions alone are weaker.

## 2. All shortest violations have tight folds

Suppose a violation exists; choose a window with the fewest gaps r and any violating physical path in it. Number its bounded sectors from 0 to r. For i from 0 to r let delta_i be nominal B capacity minus actual steps there (nonnegative); for i from 0 to r-1 let gamma_i be actual gap steps minus nominal gap capacity. The total excess is
$$
 E=\sum_{i<r}\gamma_i-\sum_{i\le r}\delta_i>0.
$$
The subsegment of this path in every proper nonempty B-to-B subwindow is a legal actual path (zero steps allowed). By minimality its excess is nonpositive.

For any internal bounded index i, let P_i and S_i be the prefix and suffix excesses through and from i, both counting B(i). The shared contribution minus delta_i is counted twice, so
$$
 P_i+S_i=E-\delta_i,\qquad
 E\le\delta_i,\qquad E-\delta_i\le P_i\le0.
$$
In particular every internal B sector has positive deficiency.

If r>=3, there are at least two consecutive internal B sectors, and at least one has capacity one. Thus E=1. Every internal B0 or B1 then has delta=1, zero actual steps and P_i=S_i=0. Call these skipped sectors folds: the path stays at a single actual point throughout. At an internal B2 let delta=d-(actual M-minus steps) and p=P_i. Then 1<=delta<=d and 1-delta<=p<=0.

For consecutive bounded indices,
$$
 \gamma_i=\delta_{i+1}+P_{i+1}-P_i.
$$
From one internal B0 fold to the next B1 fold, the only gap is M-forward. Its number of edges is A-2+1=A-1, so this is a genuine middle cup.

From an internal B1 fold to the next B0 fold, the intervening B2 has deficiency delta and prefix excess p. The consecutive reverse step counts are
$$
 \begin{array}{c|c}
 L^-&a-d-1+\delta+p\\
 M^-&d-\delta\\
 H^-&b-d-p
 \end{array}
$$
with the bounds on delta,p above. Their total is a+b-d-1. Both outer counts are positive because delta+p>=1 and -p>=0. In ordinary forward x-order this is an actual H/M/L upper cap. One middle-cup block plus one reverse-upper-cap block have combined length exactly K, without any claim that the endpoints coincide.

The prefix up to the first internal fold and suffix from the last internal fold each have excess zero, and each has one or two gaps with no other internal B0/B1. The only possible intervening B sector in a two-gap tail is B2.

## 3. Exact two-copy fold graph

First check windows with r=0,1,2 for every one of the three start types. If any violates, the lift condition fails immediately. Otherwise form a directed graph on 2n states (0,p),(1,p), meaning a skipped B0 or B1 sector at actual point p.

- Edge (0,u) to (1,v): an actual M-forward cup u to v of length exactly A-1.
- Edge (1,v) to (0,u): an actual reverse H/M/L cap v to u of length exactly a+b-d-1, in the L-minus, M-minus, H-minus scan.

Both target lengths are positive. For these two arc tests, length at least the target is equivalent to exactly the target: deleting interior vertices of a monotone-slope path preserves the strict angle order and its endpoints. Indeed each chord replacing a sequence of path edges has slope their positive-horizontal-length weighted average, and consecutive blocks have strictly ordered slope sets. Its slope stays in the same contiguous allowed range. We make no corresponding shortening assumption for the tails.

A state (t,p) is a source if it admits a B-to-B tail of one or two gaps ending at B_t, with no other internal B0/B1, zero steps in its final B sector, ending at p, and total length exactly its nominal capacity. It is a sink under the opposite tail condition in scan order: the tail starts at p with no edge in the initial B_t, contains one or two gaps with no internal B0/B1, and has length exactly its nominal capacity. Thus each mark is witnessed by a real path, not by combining ranks of different endpoints.

**The full lift fails iff some source reaches a sink in the graph (including a zero-edge witness), given the short checks.**

Necessity: a globally shortest violation then has r>=3. Section 2 gives exactly these marks and a graph path through the intervening folds.

Sufficiency: concatenate a realizing source tail, the realizing arc paths, and a realizing sink tail. Shared fold sectors are skipped by both adjacent pieces, at the same actual point. Pieces can be translated by integer full turns to align their sector types; the direction ordering and physical edge vectors do not change. Waiting at the shared point introduces no edge. Both tails have excess 0. Every graph arc subwindow has excess -1, because it includes the two skipped endpoint sectors: the nominal arc capacities are A and a+b-d, respectively, and actual lengths are one less. With q graph edges, summing the component excesses counts q+1 shared skipped sectors twice, each contributing -1. The actual total excess is therefore 0-q+0+(q+1)=1. This realizes a longer-window violation. It need not be shortest; no refined internal count from Section 2 is assumed for every graph arc.

A shortest graph witness needs no repeated state. Equivalently a shortest geometric violation cannot repeat an internal fold type and actual point: the intervening complete turns have physical length and nominal nonoverlapped capacity both equal to the number of turns times K, by the alternating tight-block lengths. Delete those full turns, reconnect at the same point, and preserve strict angular ordering and total excess. That would contradict shortestness. There are at most 2n internal folds, alternating types. There is one gap from B0 to B1 and two from B1 to B0, so the middle uses at most 3n-1 gaps, and both tails use at most four. Thus r<=3n+3 suffices. All tests can be performed by actual finite angular path scans and finite reachability. No connection to unrelated algorithmic complexity is claimed.

One particularly transparent obstruction: assuming the r<=2 checks, the three-gap window starting at B2 and ending at its next periodic copy violates iff some u,v have beta(u)=b, alpha(v)=a and admit an actual M cup of length A-1 from u to v. For necessity, its two internal folds have both prefix/suffix excess 0; the first tail is the reversed H/M cap of length b and the last the reversed L/M cap of length a. Conversely concat those caps and the middle cup with the two unit sectors skipped. Actual length is b+(A-1)+a=K+d+1, whereas nominal is K+d. Their other endpoints need not coincide. This characterization does not cover the other two start types, which the general graph does.

## 4. Actual three-gap counterexamples

Example 1 has l=-1,h=1 and the x-ordered points

    (0,0) (33,87) (72,92) (80,82) (100,-54)
    (123,107) (134,124) (185,171) (200,0)

All points are in general position, their directional ranks are exactly (A,a,b; L cup,H cup,M cap)=(3,3,3;1,1,2), and their maximum convex-subset size is 5. Here K=5, ell=(1,1,1,0,2,0).
The exact (nominal,actual) windows in start order B0,B1,B2 are

| r | B0 | B1 | B2 |
|---:|:---:|:---:|:---:|
| 0 | 1,1 | 1,1 | 2,2 |
| 1 | 3,3 | 3,3 | 3,3 |
| 2 | 5,5 | 4,4 | 5,5 |
| 3 | 6,6 | 6,6 | 7,8 |

The violating actual path, using zero-based labels, is

    8 -> 3 -> 1 -> 0 ; 0 -> 4 -> 8 ; 8 -> 7 -> 6 -> 0

Its sector counts from M-minus are (2,1,0,2,0,1,2). The first and last reverse caps have the same endpoint pair but different upper chains. This is why the common-endpoint polygon bound 5 is compatible with multi-turn excess. The graph has a source at (0,point 0), a sink at (1,point 8), and a middle-cup arc connecting them.

Example 2 has x-order

    (1521,8509) (2006,9379) (3792,5320) (4554,303) (5105,2842)
    (6094,284) (7006,1066) (8223,9638) (9931,944)

Its exact slope-direction vectors are l=(14602336,-32836862), h=(8082144,7403058). Its directional ranks are (4,3,3;1,1,2), maximum convex size 6, K=6. The r<=2 windows all pass, while the first violation has r=3 starting B0, with sector counts (1,3,0,1,1,1,1) and excess one. Its actual path is

    1 -> 2 -> 4 -> 6 -> 8 ; 8 -> 7 -> 1 -> 0 -> 3

There is just one internal unit fold at point 8, both source and sink in the graph. Therefore the single B2-to-B2 triple-window obstruction alone would also be insufficient.

Neither witness exceeds the original canonical word count. They refute only the proposed local-to-global collapse of the stronger lift inequalities, not the original half-window cardinality inequality.

## 5. Independent exact replay

The replay uses integer cross products, exact slope comparisons and direct scans of oriented edges in every sector. It compares anchored forward scans with reverse dynamic programs for all displayed windows. For every sampled real table it independently runs the three extended angular scans through 3n+3 gaps and compares the result with the two-copy graph construction if the initial short checks pass. Actual general position, six directional ranks and same-endpoint cup+cap convex size are checked before constructing the graph. Canonical word stocks use distinct integer angular scales; random controls cover varying d and noncanonical tables. The finite controls are not the proof of the all-size theorem, which is in Sections 2–3.

Run node replay.js small or node replay.js default. Outputs are stable JSON with a final newline.
