# Max-width saturated source holes: exact complementary classification and initial-run closure

Work in the previous real GP d1 extra-Xcap sector, with Xcup at most a, rotated cup at most b, Xcap at most b+1, and convex size at most K=a+b. Fix an upset U where all missing boundary types are h≥2 full-width nonouter source slots. A saturated occupied small type D0 of excess h forces its h vacancies to be the mandatory slots M_i=S_i(D0) for i in H, where |H|=h. All other boundary slots in U are occupied. Assume D0 has maximal small width w=a−1, which is mandatory for h≥3 by the preceding width-rigidity theorem. Let c be the initial width-w plateau length of D0 (so c≥h). Use ordinary row notation D0=(d1,...,db=0), W(E)=(a,e1+1,...,e_(b−1)+1), S_i(E)=W(E)[1..i]+E[i+1..b].

**Theorem.** Any additional repeatedly occupied type D' must have excess exactly one, width w, and precisely two supporting source holes, both nonmandatory, at adjacent indices p,p+1 in H. Here p is D'’s initial plateau length. Its exact form is

    D'=(w^p, v^(j−p), d_(j+1),...,db),    1≤p<c≤j≤b−1.

If p<c−1 then j=c and v=w−1. If p=c−1 and j=c, then d_(c+1)≤v≤w−1. If j>c then p=c−1, d_(c+1)=...=d_j=v+1, d_(j+1)≤v. In particular the latter j is the end of that plateau of D0.

Set loss = p−1 if j=c and p=c−1, and loss = p otherwise. Set skip=1 if j=c and either c∈H or v<w−1, and skip=0 otherwise. Such an additional repeat is impossible whenever

    h ≥ loss+skip+1.                                             (1)

Consequently, for H={1,...,h}, no other repeated class exists. Hence every maximal-width saturated initial contiguous source run is exactly harmless, including saturation of the entire mandatory plateau. For h≥3 maximal width follows automatically. This is not a claim concerning the two-hole lower-width adjacent case.

## 1. Exact two-cylinder support

The preceding max-width theorem already excludes all lower-width repeat candidates and all mandatory support for D'≠D0. Any source-slot occurrence S_l(E) along an allowed corner-deletion assignment E of D' has strictly increased rows 1,...,l relative to D', followed by unchanged rows. Thus l is uniquely determined by the hole and D' whenever they are compatible. And its cylinder fixes exactly the corner bits with row index <l.

Let p be the initial width-w plateau length of D'. For M_i to occur, we must have l≥i, as row i of M_i has width a. If i<p then row i+1 of M_i equals w=D'_(i+1), so l=i. The unchanged tail and the first i widths w then imply D'=D0. If i>p+1, required row p+2 of M_i has width a, but the changed row can have width at most D'_(p+1)+1≤w. Therefore the only possible support indices are p,p+1. Both must occur and belong to H, since neither alone is mandatory and at least one must occur for every simultaneous corner assignment by local debt.

For both occurrences l≥p+1 (otherwise the tail of M_p would imply D'=D0). Their differing row p+1 has width w versus a, both strictly above D'_(p+1). They therefore have the same prefix length l=j, and their cylinders select the two values of the first corner bit at row p. Each must contain the entire half of all assignments with that bit value, because there are no other supporting holes. Consequently no other corner bits can be in their fixed prefix. Every assignment meets exactly one missing source slot, giving D' excess ≤1. Since repeated, it has excess one. The unchanged tail equals D0 and the rows p+1,...,j are constant v<w. Since D' after its plateau has width <w while D0 retains width w through c, we have j≥c. If p<c−1, then M_p row p+2 has width w and its outer value is v+1; thus v=w−1, and j>c would require width w in M_p row c+1, impossible. Hence j=c. If p=c−1 then j=c gives the stated v range by validity; j>c gives the exact plateau values from the changed rows c+1,...,j. This proves the classification.

## 2. First connector: high-prefix losses and optional bypass

Let p0 be the first of D0's h+1 equal-type labels, followed by its C-track ending q0. Let p',q' be the two actual D' labels in x order. Put B=S_(j−1)(D'), i.e. the unmodified canonical source slot immediately below the two possibly missing slots (the two holes are both index j for the two respective corner assignments). It is full width, occupied, and the differences with D0 are precisely:

* B minus D0 consists solely of column a, in rows 1 through min(p+1,j−1);
* D0 minus B is the row-j interval of columns v+1 through d_j.

Define F to be D0 with the last cell of row j deleted. This is valid, as j=c is its plateau end or j>c is the next plateau end. F is sink-interlaced with D0 (indeed each row loses at most one cell).

Starting at W(F), remove coordinates in rows b,b−1,...,2 to reach B, omitting identity steps. Exactly loss steps are identities: they are the unchanged high rows 2 through min(p+1,j−1). Before reaching the possible intermediate M_c, all states retain a row beyond c strictly above that of D0; after passing it, row j is strictly below that of D0. Thus the only possible missing source slot in this path is M_c, occurring exactly if j=c. For j>c, row j is reduced before the row c+1 high discrepancy disappears, so no M_i occurs. The outer and all intermediate states before B are full width.

For j>c the consecutive nonempty removal intervals have nondecreasing cup-coordinate ranges: the tail uses the usual canonical column ranges; the row j+1 removal reaches at most v+1, row j removal starts at v+1, rows j−1 through c+1 have unchanged lower tail or singleton v+2, and the remaining nonidentity high removals use column a. For j=c and v=w−1 the same property holds; the row c+1 interval ends at w, and the row c interval begins at w. For j=c and v<w−1 the latter turn can fail. In this case skip the intermediate M_c (physically missing or not), merging the row c+1 and c removals. The merged difference has all coordinates at least v+1, while the preceding tail interval ends at most d_(c+1)+1≤v+1, and every following nonidentity interval is the singleton a or empty. If M_c is missing in the shallow-drop case, skip it too; the merged monotone intervals remain safe. These observations give a real Bcap path W(F)→B of b−1−loss−skip edges.

If B precedes p0, its next edge is C or B with exact cup rank a, by the first displayed difference. Append this edge and all h C edges of D0. Under (1) we obtain a cap of length at least b+1. A longer cap already violates the extra Xcap bound; at length b+1 the endpoint q0 cannot start a further C edge, and the complete a-edge sink cup W(F)→q0 is present by sink interlacing and the absence of missing sink slots. It gives convex K+1, contradiction.

Thus p0 precedes B, and p0→B is B (no negative incoming edge at full width), with cup rank between v+1 and d_j by the other displayed difference. The ordinary source suffix B=S_(j−1)(D')→...→S_0(D')=p' is fully present: all these suffix states have row j=v below every missing M_i. Its first rank is at least d_j (or is the final negative edge), so the edge p0→B turns cap into it. This is immediate for j=c, p=c−1 from the subsequent col-a removals; in the other cases the first changed row is from the constant plateau v and thus has column v+1=d_j. Appending the final C p'→q' gives a connector of j+1 cap edges from p0 to q', starting with a B rank at least v+1.

## 3. Return connector using a different inner parameter

The return branch is the key improvement. Define G by lowering EACH of the first p rows of D' from w to w−1 and leaving all others unchanged. It is a valid small ideal and sink-interlaced with D'. Let

    A=W(G)[1..j+1]+D'[j+2..b].

Then A contains D0 strictly, and A minus D0 consists exactly of column a in the bottom row and the row-(j+1) interval from d_(j+1)+1 through v+1. In particular the latter interval is nonempty. The ordinary prefix W(G)→A has b−j−1 cap edges removing the higher rows individually, every rank at most v+1, and all states avoid the missing M_i as row j+1≥v+1>d_(j+1).

There is also a full b−1 edge row-removal detour W(D0)→A. Each row 2,...,b strictly decreases. Tail removals follow canonical interlaced order. When j>c, the rows from j down to c+2 remove singleton v+2; the row c+1 removal ranges from v+2 to a; when j=c the row c+1 removal also ranges from v+2 to a. The remaining rows through row 2 remove singleton a. These intervals are nondecreasing; all states retain row j+1>d_(j+1), so all avoid the missing slots. No identity or bypass is needed in this detour.

A precedes p0 by full width and inclusion. If A→p0 is C or high B with cup rank a, append it to the full detour W(D0)→A and then append the h C edges of D0. This gives at least b+2 cap edges, impossible. Otherwise A→p0 is low B with rank at most v+1. Prepend the ordinary prefix W(G)→A and then append the connector from Section 2. The resulting cap W(G)→q' has

    (b−j−1)+1+(j+1)=b+1

edges. Thus q' has no outgoing C edge; the complete sink cup W(G)→q' exists by the sink interlacing with D', and gives convex K+1. This proves (1).

## 4. Initial-run closure

When H={1,...,h}, p+1≤h. If loss=p and skip=0, (1) follows. If loss=p and skip=1, then c∈H, hence h=c; in this case p≤c−2 (otherwise loss=p−1), so h≥p+2. The deep-drop reason for skip=1 cannot occur with loss=p since that drop forces p=c−1. Finally loss=p−1 and skip≤1 imply (1) directly. All possible additional repeated types have been excluded. Therefore the saturated class alone has h excess, matched by the h holes, and arbitrary missing small types only reduce total occupancy.

All paths above are available inside U: B and its suffix contain D', W(F) and its prefix contain B; A and its two prefixes contain D0; W(G)'s sink path contains D'; W(F)'s sink path contains D0. The theorem is stated with all source holes inside U coming from this saturated class; no new component-localization claim is made here. The native checker independently enumerates actual corner cylinders and shape alternatives, all interval turns, optional skips, and initial-run inequalities. It is not evidence for the remaining late-adjacency cases, whose threshold (1) need not hold.
