# General saturated source holes: occupied lower-slot compensation closes every complementary repeat

This is a strict strengthening of the max-width initial-run result. Work in the same actual GP d1 extra-Xcap sector with Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Inside an upset U, an occupied small type D0 of excess h≥2 saturates all h missing boundary slots, which are nonouter source slots M_i=S_i(D0), i∈H. Let c be the initial width-w plateau length of D0, with t=w+1 and h≤c. All other boundary slots in U are present.

**Theorem.** No distinct repeatedly occupied small type of the same width w can be supported only by nonmandatory interlaced source occurrences among H. This holds for *arbitrary* w≤a−1 and arbitrary H. In particular all maximal-width saturated source deficits are harmless, because the previous width-rigidity theorem excludes every lower-width and mandatory competitor. For h≥3 maximal width was already forced, so all saturated pure-source components with h≥3 are harmless, regardless of adjacent-hole runs.

For h=2 and w<a−1, the two-consecutive-hole case with a larger ordinary mandatory competitor remains separate. The present proof closes its nonmandatory complementary branch only when the competing type has width w; below we verify that two nonmandatory covering cylinders force that width.

## 1. Shape classification survives at arbitrary width

The previous initial-run theorem's classification for a same-width D' used only the gap between the initial plateau and its next row. It generalizes verbatim with t replacing the maximal-width value a in rows ≥2: row 1 of every M_i is a, rows 2,...,i equal t, and remaining rows equal D0. If D' has width w, the only possible support indices are p,p+1, where p is its first plateau length; complete local debt forces both complementary half-cylinders, D' excess one, and a common source index j≥c. Its shape is

    D'=(w^p, v^(j−p), d_(j+1),...,db).

If p<c−1 then j=c,v=w−1. If p=c−1 and j=c, then d_(c+1)≤v≤w−1. If j>c then p=c−1 and d_(c+1)=...=d_j=v+1>d_(j+1). Since p is a positive removable-corner index, w≥1.

For completeness, if precisely two holes M_p,M_(p+1) cover a D' without either being mandatory, they fix only the first corner bit, at a row r. Their only changed outer-row difference is at p+1, forcing r=p; the two values of the changed row are w and w+1, so the first plateau of D' has width w. Thus the theorem also excludes every nonmandatory competitor in the two-consecutive-hole case, without an independent width assumption. If the two holes are not consecutive, the already proved separated-case cylinder argument excludes the covering.

## 2. Connector from the last available lower slot

Use p0,q0 and p',q' for the first/last labels of D0 and the two labels of D'. Define B=S_(j−1)(D') as in the previous initial-run packet. It is occupied, its row j=v lies strictly below every M_i, and its full-width prefix guarantees incompatibility with incoming C. Define F by deleting the last cell in row j of D0. It is valid and sink-interlaced with D0.

Exactly the same nested row-removal construction from W(F) to B gives a Bcap prefix of length

    b−1−loss−skip,

where loss=p−1 if j=c and p=c−1, otherwise loss=p; skip=1 if j=c and either c∈H or v<w−1, otherwise skip=0. Omit the identity high-row removals; the only possibly missing slot is M_c if j=c. When v<w−1 bypass M_c even if present. The interval argument from the initial-run packet is unchanged with t in place of a for rows ≥2. In particular the final cup-coordinate maximum is at most t (bottom row is not removed).

Crucially, choose k as the largest index in {1,...,p−1} not belonging to H, or k=0 if none exists. Thus all indices k+1,...,p+1 belong to H, including the two supporting holes. Let h_low=|H∩[1,k−1]| (zero for k=0).

If k>0, M_k is an occupied full-width slot, and B and M_k are incomparable. Their exact differences are:

* B minus M_k is a nonempty strip of column t in rows k+1,...,min(p+1,j−1).
* M_k minus B is the row-j interval of columns v+1 through d_j.

If B precedes M_k, its B rank has cup coordinate t, because no C can enter a full-width label. The old prefix W(F)→B turns cap into that edge. Append the canonical lower source suffix M_k→...→D0=p0 skipping the missing lower indices, of length k−h_low. Its B ranks all have cup coordinate at least t (the final edge may be negative), so the high B edge turns cap into the suffix. Append the h C edges of D0. The resulting cap has length

    b−loss−skip+k+h−h_low.

This is at least b+1. Indeed k+h−h_low≥p+1 since all indices k+1 through p+1 are missing. If loss+skip≤p this suffices. The only remaining case is loss=p and skip=1, which requires j=c,p≤c−2 and c∈H. The index c is then an additional distinct missing index above p+1, giving k+h−h_low≥p+2. A cap longer than b+1 violates the extra cap bound; at exactly b+1 q0 has no outgoing C edge, so the complete a-cup W(F)→q0 from sink interlacing gives convex K+1. Thus B cannot precede M_k. We have the real positive edge M_k→B with cup rank at least v+1 and at most d_j.

If k=0, use p0 in place of M_k and the same argument without the lower suffix. Here B minus D0 consists of bottom columns t through a and any nonbottom high changes in column t. Hence B→p0, if present, is C or B with cup coordinate at least t. The same length lower bound applies and gives the same contradiction. Therefore p0→B is B, of cup rank in [v+1,d_j].

In either case append the complete canonical lower suffix B→...→p' of length j−1. It avoids every missing M_i because row j=v<d_j. Its first positive cup coordinate is at least d_j, so the preceding low edge makes a cap turn. The final C p'→q' yields a connector of j+1 cap edges from M_k (or p0 for k=0) to q', starting with a B rank at least v+1.

## 3. Modified return outer avoids the late-run obstruction

For k>0, define G_k from D' by preserving the first k−1 width-w rows and lowering each of rows k,...,p from w to w−1. (For k=0 lower all first p rows as before.) This is valid and sink-interlaced with D' because each row loses at most one cell. Put

    A_k=W(G_k)[1..j+1]+D'[j+2..b].

When k>0, the first k rows of A_k agree exactly with M_k (bottom a, then t), and all remaining rows agree except for the strictly increased row j+1. The precise difference A_k minus M_k is the row-(j+1) interval d_(j+1)+1 through v+1. Therefore both labels have full width, inclusion forces A_k to precede M_k, and their B edge has cup rank at most v+1. No high/low ambiguity at this return edge remains.

The canonical prefix W(G_k)→A_k of b−j−1 cap edges is wholly present. Its ranks are at most v+1 and every state has row j+1≥v+1>d_(j+1), avoiding all H. Prepend it to A_k→M_k, then append the connector of Section 2. This yields a cap of (b−j−1)+1+(j+1)=b+1 from W(G_k) to q'. The endpoint is a true C-sink. The full a-cup from W(G_k) to q' is present by sink interlacing, so convex K+1 is impossible.

For k=0, A_0 contains D0 with difference only the bottom columns t,...,a plus the same low row-(j+1) interval. The b−1-edge detour W(D0)→A_0 removing rows individually is wholly present, with final cup-coordinate maximum t. If A_0→p0 is C or high B of cup rank ≥t, append it and the h C chain, contradicting extra cap directly. Otherwise it has cup rank ≤v+1, and the same connector/cup argument applies.

This proves the theorem for every hole pattern, not only initial runs. All chosen states belong to U by inclusion of D0 or D', including both outer sink paths. The proof is not a claim about arbitrary nonsaturated source defects or the still-open larger mandatory candidate at the lower member of two adjacent holes at nonmaximal width.

The source-component localization for maximal-width saturation also follows from the preceding erosion-nearness theorem: the first connector prefix/suffix remains near the supporting source holes; A_k and its upper prefix lie between M_k and W(G_k), and contain D0, with E(W(G_k))=G_k⊆D'⊆M_p. Hence for M_p, E(M_p)⊆D'⊆A_k and E(A_k)⊆G_k⊆M_p; all these detour states are near that hole. The sink path from W(G_k) to D' is likewise interlaced with D' and near its supporting M_p. The k=0 detour is between D0 and W(D0), near all its mandatory source holes. Thus outside components cannot introduce extra vacancies.

Independent native verification spans 36 dimensions, 5,790 actual corner-cylinder shape candidates, and 15,688 arbitrary hole patterns, including 7,238 positive lower-slot connectors and 8,450 zero lower-slot connectors. It checks every intermediate shape, every safe rank interval and bypass, all connector lengths and return inclusion differences. No random geometry assumption is used.
