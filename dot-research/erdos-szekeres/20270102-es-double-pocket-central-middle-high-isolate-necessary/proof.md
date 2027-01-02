# Central-middle pin with extreme source/sink requires an isolated high label

This addendum continues es-double-pocket-central-middle-role-exclusions and es-double-pocket-central-middle-source-sink-impossible. It proves a true geometric role exclusion, not a mass inequality for a nonempty role class.

## Hypotheses

Same-side actual GP expanded internal one-defect pin with anchors a,b, strictly ordered interior p, nonempty left high pocket L, q, nonempty right high pocket R, r. All three p,q,r have fee1, low margins imply H_pq≤3,H_qr≤3,H_pr≤4; H_ab≤4, G_ab≤2. Let p be a pure M source, r a pure M sink, q a middle vertex (both incoming and outgoing M). All notions R,L,M, actual two-phase ranks and orientation are as in the preceding packets. High fees arbitrary integers≥2.

**Claim.** Neither pocket can consist entirely of middle high vertices. Moreover at least one high vertex in either pocket must be isolated in both M directions.

## 1. Strengthened pure-extrema exclusion allowing other role types

The previous four-word-shape proof for the all-left-source/all-right-sink pattern actually excludes the coexistence of **any** pure-source high s in L and **any** pure-sink high t in R, even if there are additional high middles or isolates. Here are the precise verifications of that extension.

With q middle, its exact words are W1_q=V,W2_q=H. Thus no pure sink occurs on the left and no pure source occurs on the right, as proved previously. The words of p,r (earliest source and latest sink) are among the same three possibilities as before; if p=(V,empty), no additional pure source can coexist by compatible prefix separation; if r=(empty,H), similarly no additional pure sink. Otherwise use pA,pB,rC,rD from the previous proof.

Cases B-D, A-D, B-C reason only with the low p,q,r and a single selected left pure source s, single selected right pure sink t. Their source/sink compatibility with p/r and mandatory heads hold regardless of the other labels. Every turn and prefix event in those proofs is evaluated in the full actual stock. Thus each of those three cases gives the identical five-point convex contradiction as already proved.

In A-C, p M q M r from prefix coincidence. Every pure source s in the left has p→s type L (p W2 empty); every pure sink t in the right has t→r type R (r W1 empty). Consequently s and t are above chord pr while q is below. An M cross pair s→t would make p,s,t,r a strict cap, and adding q gives a forbidden convex five with endpoints p,r. Thus **all** left pure-source/right pure-sink cross pairs are compatible.

In any finite strict M poset, every pure sink has a minimal M predecessor that is a pure source, and every pure source has a maximal M successor that is a pure sink; this follows by following finite edges and using transitivity. For any right pure sink t, its predecessor cannot be a high source: all high sources lie on the left, and all such cross pairs are compatible. q is middle. Thus the predecessor must be p, so p M t. Analogously each left pure source s satisfies s M r. By H_pr≤4, any selected s,t above chord pr must be nested relative anchors p,r, since otherwise they form upper convex4 and q below gives convex5. If s lies in triangle p,t,r, its x before t implies m_ps<m_pt; p→s L then m_pt>l_p, so p→t is L, contradiction. If t lies in triangle p,s,r, m_sr<m_tr and t→r R then m_sr<rho_r, so s→r is R, contradiction. Thus A-C also forbids coexistence of a left pure source and right pure sink even in the enlarged role family.

## 2. Neither high pocket can consist entirely of middle vertices

Suppose L is nonempty and all of its highs are middle. There are no high pure sources left, nor right (q-middle role lemma). Thus p is the unique pure source of the full M poset. Every nonisolated vertex with an incoming edge is reachable from some minimal pure source, hence from p. In particular p M r and p M h for any h in L. Since h,q both middle, compatible prefix separation forbids them being compatible; their original order is h<q, so h M q. Fix one h∈L.

The pair q→r is M or L, not R: q's second word is literal H so its Y-count is zero; an oriented R event with q earlier would require Y_q>Y_r≥0 in phase2, impossible. Consequently p,h,q,r is a strict original cup: p,h,q are an M chain, followed either by another M edge or by an L edge whose slope exceeds the preceding incident M slope. In particular p,h,q,r has its internal points below chord pr.

Suppose some right high t satisfies q M t. Then p,h,q,t is a strict M chain and hence cup. If t→r is M, append it to obtain a 5-element M-chain, strict cup; if type L, append it by strict incident slope increase. Both contradict H_pr≤4. If t→r is R instead, then m_tr<rho_r<m_pr because p M r. Thus t is strictly above chord pr. The upper triangle chain p,t,r combined with lower cup p,h,q,r gives a convex five with original extreme endpoints p,r, again contradiction. (All chains genuine GP, inner vertices on opposite chord sides.) Therefore q has no outgoing M to any right high. Since q is middle and later interior labels are exactly R plus r, we must have q M r.

Now take any right high t. It is compatible with q, so by the established q-middle oriented-word role lemma its pair q→t is L, and its W1 starts H. It cannot be a middle vertex (a middle shares both heads V,H with q, forcing M); it cannot be a pure source on the right (same lemma). Hence t is a pure sink or isolate, has no outgoing M, and its pair t→r is R or L. R again puts t above chord pr and yields a convex five with lower cup p,h,q,r. L gives consecutive L edges q→t→r, which imply q→r is L by coordinatewise nesting transitivity: each L edge strictly decreases both two-pole coordinates in original increasing x order. This contradicts q M r. Both alternatives impossible. Since the right pocket is nonempty, the entire assumed all-middle left pocket is impossible.

The reflected argument excludes an all-middle right pocket. Formally reverse x and swap anchors a,b (and p,r, L,R); this swaps the two positive two-pole coordinates and reverses M order, source/sink roles and R/L types. Strict convexity and H are unchanged, G is unchanged by reversal with cups/caps interchanged as appropriate, and the three low margins are symmetric. Thus the mirror argument has the same valid hypotheses.

## 3. Necessary existence of a high isolate

If no high isolate existed, each left high would be pure source or middle (no pure sink), each right high pure sink or middle (no pure source). Part 1 says one of the two pure extreme classes must be empty: no simultaneously left pure source and right pure sink. Since both pockets are nonempty, either L would be entirely middle or R would be entirely middle. Both alternatives contradict Part 2. Thus every actual stock satisfying the hypotheses has at least one isolated high label. This isolates the next genuine mixed-role obstruction.

No finite enumeration is used in this proof. This does not exclude stocks with high isolates or other low p/q/r role combinations, nor settle their combined high-mass bound.
