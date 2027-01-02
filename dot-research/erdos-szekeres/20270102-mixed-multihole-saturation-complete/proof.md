# Complete mixed saturated boundary debt for excess at least three (a≥3)

Work in the original real GP d1 extra-Xcap sector: Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Let a≥3,b≥2 and U be an upset with h missing boundary types, and suppose an occupied small D0 has excess exactly h≥3. Small vacancies arbitrary.

**Theorem.** No other occupied type in U can repeat. Hence total duplicate excess equals h, and this saturated upset satisfies the exact cardinality/Hall inequality. This establishes arbitrary-h saturated mixed and pure-source closure in the stated dimensions. It does not claim that an arbitrary Hall-deficient upset has a saturated class. The a=2 boundary is excluded from this theorem; the remaining two-hole cases retain their earlier separate scope.

The previous mixed-saturation theorem proved that D0 must be nonempty and of maximal small width w=a−1≥2, with no missing outer and at most one sink vacancy. Pure-source saturation is already closed by the all-complementary theorem. Thus assume one nonouter sink V, and h_s=h−1≥2 source holes M_i at mandatory own indices i∈I on D0's initial width-w plateau of length c≥h_s. The actual D0 labels form an h-edge C track from p0 to q0. Its own source cap has length b−h_s, so q0 is a true C-sink via the full length b+1. Write d_r for its row widths and H for its height. All source/sink types in the argument contain an occupied endpoint and thus lie in U.

Previously, all other ordinary mandatory sink candidates for V were excluded (including smaller heights). We now classify and exclude every remaining potential repeated class D'≠D0.

## 1. Complete local-support classification

The local debt of any repeated D' requires the union of all its source occurrence cylinders plus the one sink cylinder of V to cover its simultaneous corner-choice cube. A source hole has a prefix cylinder, a sink hole a suffix cylinder. The mandatory fixed-hole classification and the source-hole profile are as established in the earlier packets.

### Lower width

A candidate with width ≤w−2 has no source support: any source index≥2 has outer row2 at most w−1, whereas every M_i with i≥2 has row2=a and M_1 has row2=w. Index1 would force its unchanged row2 to match M_1 as well, impossible. A candidate of width w−1 can have source support only from M_1 (whose row2=w), since the others have row2=a. All mandatory sink candidates have width w: in transposed coordinates D0's last positive column height is c≥2, so its ordinary height-variation family and its possible exceptional plateau candidate preserve all w positive columns. Thus a lower-width repeat cannot have V mandatory.

If M_1 and V are both nonmandatory and cover a lower-width candidate, they must be complementary half-cylinders on its first/last corner, hence D' is a rectangle of width v=w−1 and height r. Its source event M_1 must be after corner row r, and sink event V after corner column v, hence at sink index w (the maximal nonouter index). If M_1 is the keep event, matching its initial width-w run forces r+1=c. The opposite delete sink event then gives V's column w height r, below D0's height c in that column: impossible because V contains D0. If M_1 is delete, matching its run forces r=c and D0 has positive row c+1 of width w−1. The opposite keep sink event gives V's columns2,...,w height c+1, including column w. If V were mandatory for D0 at index less than w, its last column w would retain D0's height c, contradiction; if its index were w, D0's mandatory first height plateau would include all w columns, making D0 a rectangle, contrary to that positive narrower row c+1. Thus this complementary case is impossible.

The only remaining lower-width possibility is M_1 mandatory. Its unique lower-width exceptional candidate is

    D_* = ((w−1)^c, d_(c+1),...,d_b).

All other ordinary mandatory candidates have width at least w. This proves the lower-width classification.

### Equal width w with V nonmandatory

No distinct same-width type has a mandatory source hole: M_i with i≥2 has row2=a, so its only possible mandatory candidate at small width is the original exceptional D0; M_1 has ordinary width at least w, whose sole width-w member is D0. Let p be the first width-w plateau length of D'. As in the all-complementary source proof, its possible source support indices are only p,p+1. An index i<p would force the source occurrence at i and unchanged tail, hence D'=D0; an index>p+1 would require width a in outer row p+2, impossible after the first corner. If both source events occur they have the same source index j and identical fixed prefix bits except the opposite first-corner bit at row p (the two holes differ only in row p+1, strictly above D' there).

If only one source event and V cover the cube, their two half-cylinders would force D' to have just one corner. That corner's column would be w; a nonouter sink event of index at most w never fixes this last-column corner, so V would be mandatory, contrary to hypothesis.

If both source events occur but their union is not the entire cube, they each fix the same number k≥2 of prefix bits, with opposite first bit and all others identical. Their union has probability 2^(1−k)≤1/2. The nonmandatory sink event has probability≤1/2. Coverage forces k=2 and a single sink suffix bit opposite the common second source bit. That second corner is therefore the final corner, so D' has precisely two positive plateaus: width w for p rows and width v, 1≤v<w, from p+1 through a second corner row r; source index j>r. Since M_p,M_(p+1) are mandatory for D0, the latter has width w through row p+1. The common retained later rows of the two source holes then force D0's profile to have rows p+2 through r of width v+1, row r+1 of width v+1 if the common second source bit keeps the corner and v if it deletes it, and ones through row j; zero thereafter. Thus D0 has height j>r.

If the common second source bit keeps the corner, V is the opposite sink delete event at index greater than v. Its column v+1 has height r (deleted corner in column v), but D0's column v+1 has height r+1, so V does not contain D0. If the bit deletes, V is the opposite keep event, giving column v+1 height r+1 and column2 height r+1. A mandatory sink index ≥2 for D0 would instead give V column2=j+1≥r+2. At mandatory index1, V column v+1 must retain D0's height r, not r+1. Both impossible.

Consequently if V is nonmandatory, the two source cylinders must cover all choices by themselves. They are the complementary half-cylinders giving the already classified shape

    D'=(w^p,v^(j−p),d_(j+1),...,d_b),  1≤p<c≤j≤b−1.

If p<c−1 then j=c,v=w−1. If p=c−1,j=c then d_(c+1)≤v≤w−1. If j>c then p=c−1 and d_(c+1)=...=d_j=v+1>d_(j+1). Both M_p,M_(p+1) must belong to the missing-hole set.

### V mandatory

The ordinary candidates are already excluded by the preceding theorem. The only other possibility is the unique exceptional sink plateau candidate when D0 is ordinary for V (its mandatory sink index is1). In particular there is at most one such candidate. It is addressed in Section 4.

## 2. Lower-width exceptional source class excluded

Suppose D_* repeats. Use B0=S_(c−1)(D_*) and F=D0 with the last cell of row c deleted. The full-width row-removal detour W(F)→B0 has b−1 cap edges, possibly skipping just M_c if that hole is present. This is the exact lower-width connector from the max-width saturation theorem: before removing row c+1 its width is w>d_(c+1), after that removal the only possible missing state is M_c, and after reducing row c to w−1 it cannot be any M_i. All other interval turns are nondecreasing even when this one state is skipped.

If B0 preceded p0, its edge into p0 would be C or high B (cup rank a). The prefix of at least b−2 edges followed by this edge and all h≥3 C edges gives length at least b+2, directly impossible; no complete sink cup into D0 is needed. Hence p0→B0 is B of rank (w,c). Append the fully occupied lower source suffix B0→p_* of c−1 cap edges (row c=w−1, avoiding every hole) and the negative p_*→q_* to any second label of D_*. This gives a connector of c+1 edges from p0 to q_*.

Choose G=D_* ordinarily. We need its sink spine to D_* free of V. Because D_* has width w−1 and V width w, an occurrence would require sink index w. If V's mandatory index for D0 is <w, then V's column w retains D0's height c, whereas W(G) column w has height at least c+1 from D_*'s column w−1; impossible. If V mandatory index is w, D0's first height plateau includes all its w columns and hence D0 is a width-w, height-c rectangle. D_* is the width-(w−1), height-c rectangle. In this case delete its top-right corner from G, making W(G)'s column w height c instead of c+1. This avoids V (which has column w height c+1). G remains sink-interlaced with D_*.

Put A equal to the source slot of index c+1 with outer W(G) and endpoint D_*. The prefix W(G)→A has b−c−1 safe cap edges, and A contains D0 with difference only bottom col a and the low row c+1 interval. In the modified case row c+1 has width w−1≥1, above the zero D0 tail; in the ordinary case its width is w>d_(c+1). Therefore every prefix state avoids all M_i. The full b−1-edge detour W(D0)→A removing rows b,...,2 is likewise strict, safe, and avoids all holes (row c+1 stays above D0's old tail). In the modified case its row-c+1 interval extends from w to a and next row removes col a, still monotone. If A→p0 is C or high B, append the full detour and h C edges, directly exceeding b+1. Otherwise it is low B with rank at most w, compatible with the prefix and p0's connector. We obtain b+1 cap edges W(G)→q_*. Then q_* is a true sink and its complete sink cup from W(G) exists, avoiding V as proved. Convex K+1 contradiction.

## 3. Equal-width complementary source class with V nonmandatory excluded

Apply the strong source-saturation connector with the h_s source holes, D' complementary shape of Section 1, p'=first and q'=second D' label. Its forced lower slot B=S_(j−1)(D') and compensation index k=largest occupied index <p (or zero) are exactly as in sector-saturated-source-all-complementary. The former conflict branch, if B precedes M_k (or p0 for k=0), uses the row-removal prefix, the high edge, the lower source suffix, and h_s C edges, length at least b+1 by the count of blocked lower indices. Here D0 has h_s+1 C edges, so the conflict directly exceeds b+1, regardless of V. Therefore the same low B edge from M_k (or p0) to B is forced, with cup rank at least v+1 and at most d_j. The lower D' suffix and one C edge give the identical connector of j+1 cap edges to q'.

For the return define G by preserving the first k−1 width-w rows of D' when k>0 and lowering the remaining initial width-w rows through p by one (when k=0 lower all p). This is sink-interlaced with D'. In transpose these deletions change only the last positive column w height. Since any nonouter sink slot has index at most w, its earlier outer-prefix heights depend only on columns through w−1 of the inner, which are unchanged. Thus V occurs on this sink spine exactly if V occurs on D'’s own canonical sink spine.

If V is not canonical for D', no further modification is needed. If it is canonical, its occurrence index must be w: D'’s last column w has height p<c=D0's last column, whereas V's last column is at least c, so it cannot be an unchanged tail column. Let i0 be V's mandatory index for D0. Compare the outer column heights of D' through w with V:
* If p<c−1 then j=c,v=w−1 and D' differs from D0 only in column w. A match forces i0=w (otherwise at col i0+1 the outer height exceeds D0's unchanged height). Hence D0 is a rectangle of height H=c=j.
* If p=c−1,j=c, D' column heights equal D0's through v and diminish by one thereafter. The first differing outer column is v+2, while V ends its changed prefix at i0. Comparing those columns forces i0=v+1. Mandatory first height plateau then gives H=c=j, because D0 column v+1 has height c.
* If j>c, the diminished first column is again v+1 (its old height j and new height c−1), with later columns losing only row c. The same comparison forces i0=v+1. Mandatory first height plateau gives H=j, since D0 col v+1 has height j.

In all matching cases H=j and the low last plateau width v lies in row j. If v=0, D' is a rectangle of width w and height c−1; the sink event at index w avoids its sole last-column corner and is mandatory, excluded in this section. Thus v>0. Modify G further by deleting D'’s low corner (v,j). This is valid (D0 has zero tail beyond j here), still sink-interlaced with D' since each affected row loses at most one. It lowers the outer column v+1 height, breaking V at its only possible index w. We have now obtained W(G) with a complete sink spine to D' in all cases of this section.

Set A=W(G)[1..j+1]+D'[j+2..b]. If k>0 it contains M_k and differs only by a strictly positive low row-(j+1) strip of maximum at most v+1 (at most v after modification). These are source slots, hence both have full width; A→M_k is forced positive B with that low rank. The prefix W(G)→A has b−j−1 cap edges with ranks at most v+1 and avoids every source hole, since row j+1 stays strictly above d_(j+1). If k=0, A contains D0 and has only the additional high bottom strip; the full detour W(D0)→A remains strict and safe, avoiding all holes. The modified last strip is still positive, at least one. A high or negative edge A→p0 would append that full detour and h C edges, exceeding b+1, so only the low branch is possible. In either case use the prefix, the low edge and j+1-edge connector to get b+1 cap edges to q'. Its complete sink cup from this W(G) now exists and gives convex K+1. This excludes the entire V-nonmandatory equal-width branch.

## 4. The last mandatory exceptional sink candidate

If V has a distinct exceptional sink candidate E_* and D0 is ordinary, V is its mandatory index1. Write the transposed V profile as (b,t,...,t,tail), with high plateau through transposed row l≥2; D0^T has first height H≥t and rows2..l=t, and E_*^T has first l rows t−1, same tail.

If l<w, the last D0 column height c is strictly below t. E_* preserves D0's width-w initial plateau of length c (all first l column heights still at least c), but has smaller height t−1<H. As in the smaller-height ordinary argument, any source hole occurrence would need source index at least H>c; its retained outer row after any mandatory M_i would be strictly too wide. Thus E_* is source-clean. The ordinary/exceptional transposed one-hole comparison applies with its complete opposite original source cap plus its negative pair; D0's own shortened cap plus h C edges gives b+1. In the lower connector forcing the ordinary D0 last label to precede B, the required W(F) uses a simultaneous interlaced inner of D0: delete one or two distinct removable corners in transposed coordinates, which are distinct rows and columns. Its source holes remain exactly the h_s mandatory ones, so its actual opposite cap to q0 is b+1. Both high and low comparisons therefore contradict full cups just as in the previous sink-ordinary argument. This excludes l<w.

Finally let l=w. Then t=c, and

    D0=(w^c,1^(H−c),0,...),    E_*=(w^(c−1),0,...).

Its only possible source supports are M_(c−1),M_c. They are exactly the complementary half-cylinders, occupying source index H with opposite corner choices. If not both holes are missing, choose the E_* corner assignment avoiding the one that is missing (or either if neither). Its source cap is complete; adding its negative edge gives an actual b+1 cap from W(G) to its second label q_*. Additional negative edges would directly violate the cap bound. Here G is E_* or E_* with its last corner removed.

If both are missing, E_* is exactly the same complementary shape as in Section 3, with p=c−1,j=H,v=0 and V now mandatory. Apply that section's forced lower connector (its conflict exceeds b+1 by D0's extra C edge) and its unmodified return prefix using G_k lowering the specified first rows by one. That return constructs an actual b+1 cap from W(G_k) to the second E_* label q_*. Do **not** assert its own cup is complete, because V is mandatory. The cap nevertheless forces q_* a true C-sink and its excess exactly one. In either case we have an actual outer W(G) with b+1 cap to q_*, and in transpose

    Z=W(G)^T=(b,c,...,c,kappa),  1≤kappa≤c,

where rows2..w all equal c and only the final row a=w+1 can vary. This is because all deletes in G affect only original last column w.

Now replay the transposed exceptional/ordinary comparison using this **modified outer Z** at the return. The lower connector is the usual one from the original one-hole proof: B0^T=S_(w−1)(E_*^T). If B0 precedes q0, its high B edge appends to the full a−1 cup from the auxiliary W(F), giving full a-cup to q0. The inner F is D0 with last-column corner and, if H>c, first-column top corner deleted, simultaneously interlaced. Its actual original source cap to q0 has b−h_s+h=b+1 edges. Contradiction. Thus q0 precedes B0 with low B of exact transposed cup coordinate c (original cap coordinate c). Appending the complete sink/cup suffix from B0 to the true sink q_* gives an actual B-cup connector of w edges q0→q_*; no C edge is appended.

The modified Z contains D0 in transpose and differs only in bottom columns H+1,...,b and final-row low columns 1,...,kappa. Its edge to q0 is forced B by full original height and q0's sink role. If low (transposed cup coordinate ≤kappa≤c), append the w-edge connector to get **a** original cup edges from W(G) to q_*. Its already constructed actual b+1 cap from that very outer gives convex K+1. Thus the edge is high B, exact transposed cup coordinate H+1.

From W(D0)^T=(b,H+1,c+1,...,c+1) remove rows a,...,2 individually to Z. There are a−1 strict removals with nondecreasing transposed cup-coordinate intervals: final row a goes from c+1 to kappa, next rows remove c+1 to c, and row2 removes H+1 to c. Every state retains positive final row kappa, so cannot be V (which is transposed nonouter with final row zero). They are original full-height labels and form an actual B-cup. Append the high edge to q0 for a full a-cup from W(D0). Its actual original b+1 cap to q0 contradicts K once more. This eliminates the last exceptional sink candidate.

## 5. Scope and controls

Every potential repeated D'≠D0 in U fell into one of the excluded cases, by exact prefix/suffix cylinder coverage and actual rank-turn arguments. Therefore the saturated class alone accounts for h excess, establishing the claimed Hall inequality for all h≥3 in the stated a≥3 sector. Pure-source closure was previous; mixed here is new. We have not folded arbitrary outside erosion components into this theorem, nor claimed it for unsaturated defects, a=2, or all ES.

Independent native verify-class.py checks all local-cover classifications in 16 dimensions (2,429 possible candidates: 355 ordinary sink, 195 exceptional sink with 80 full source-cover cases, 421 lower exception, 1,458 complete same-width source-cover cases with 200 nonmandatory canonical sink occurrences). verify-return.py checks every modified lower or same-width return shape, source hole avoidance and rank intervals, sink avoidance and modified exceptional-sink outer detour; 421 lower returns (40 modified), 3,467 same-width returns (540 modified), 328 modified exceptional-sink returns and 115 source-clean exceptional classifications. All numerical controls are exact shape checks. The proof is analytic for arbitrary dimensions and h under its explicit hypotheses.

The theorem remains substantially short of the unrestricted sector bound or Erdős–Szekeres conjecture: a minimal overage may have no saturated class, with excess distributed across many small types, and the adjacent h=2 nonmaximal-width residual remains open outside the full-small maximal-ordinary branch. Current d1 sector results also retain their original extra-Xcap hypothesis. No closure of general ES is asserted here.
