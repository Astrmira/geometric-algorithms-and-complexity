# Near-saturated pure-source mandatory holes: exact surviving adjacent-pair frontier

This is an additional distributed-excess theorem, one step beyond a single fully saturated class. Work in the original GP d1 extra-Xcap sector with Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Let U have h≥4 missing boundary types, all nonouter source holes, and suppose a small D0 has excess e=h−1. Assume all h source holes are mandatory for D0 (not inferred merely from e=h−1). Other small vacancies unrestricted.

**Theorem.** If the two final indices of D0's initial width plateau are not both missing, then U satisfies the exact cardinality/Hall inequality. More precisely all other repeated classes are excluded except possibly one single double class. If those final adjacent indices are both missing, the theorem reduces the remaining competitors to a single ordinary row-width family at that last pair, plus at most one further explicitly identified complementary shape. This final-adjacency branch remains open.

## 1. Maximal width and possible competitors

Since e≥3, the row-rise zero-support theorem applied to bottom-width raises implies D0 has maximal small width w=a−1. Indeed every missing boundary hole is mandatory, hence none is zero-support; if width slack were positive, a raised-bottom outer would require at least one zero-support blocker, impossible. Let c be the initial width-w plateau length, and I the h mandatory source indices within {1,...,c}.

The lower-width exceptional candidate D_*=(w−1)^c,tail, which can arise only at M_1, is excluded by the same lower-width connector as in the saturated proof: its first conflicting cap would have at least b−2 prefix edges, one high/C edge and e≥3 negative edges, exceeding b+1. The return cap to its second label has b+1 edges and its complete sink cup (there are only source holes) gives K+1. Every lower-width ordinary is impossible by the fixed-hole profiles; no other lower-width type can support even two nonmandatory source events because its only possible source hole is M_1.

Every distinct repeat of width w thus has no mandatory source hole, and by the exact same-width support classification its complete source cylinder cover consists of the two complementary half-events M_p,M_(p+1). Its excess is one. The exact shape is

    D'=(w^p, v^(j−p), d_(j+1),...,d_b),    p<c≤j,

with p,p+1 in I. If p<c−1 then j=c,v=w−1 (one unique shape). If p=c−1,j=c then d_(c+1)≤v≤w−1. If j>c then p=c−1 and v+1 is the next plateau of D0 through its end j (one possible exceptional extension when that plateau exists). These are the earlier proved classification formulas; no new geometric assumption is introduced.

## 2. Exact compensation threshold with one fewer negative edge

Use the lower-slot compensation proof of sector-saturated-source-all-complementary. Let k be the greatest occupied index <p, or zero if none. Let h_low count the missing indices below k (zero if k=0). Its initial forced lower-connector cap prefix loses

    loss = p−1 if p=c−1 and j=c, else p,
    skip = 1 if j=c and (c∈I or v<w−1), else 0.

These losses are precisely the identity high rows and the optional M_c bypass of that proof. If the lower comparison direction B→M_k (or B→p0) is the conflicting high direction, the actual cap obtained from W(F) to q0 now has length

    L=b−loss−skip+k+(h−1)−h_low.

This is the same actual path as before, but one fewer C edge because D0's excess is h−1 rather than h. Whenever L≥b+1, the former contradiction still holds: length>b+1 is directly forbidden; at exactly b+1 the endpoint is a true sink and the complete interlaced sink cup gives K+1. Thus the lower low-rank connector is forced under that threshold. The modified return W(G_k)→A_k→M_k (or p0) then yields the same b+1 cap to q', complete sink cup, and contradiction. It does not need D0's missing extra negative edge after the lower comparison is forced: in the k=0 high return branch the full b−1 detour, one high edge and e≥3 edges already exceed b+1.

Consequently only cases with L≤b can survive this proof. Their exact profiles are:

* If p=c−1 (both final indices c−1,c missing), the count can fail for the whole row-width family and its optional long-tail candidate.
* If p<c−1, then j=c,v=w−1 and loss=p. When c is not missing, skip=0; the threshold can fail only if p+1 is the largest missing index. When c is missing, skip=1; the threshold can fail only if p+1 is the second-largest missing index.

To see the last two assertions, the interval from k+1 through p+1 is wholly missing by maximality of k. Thus k+h−1−h_low≥p. Every additional missing index above p+1 adds one. With skip=0 we need at least p+1 (one such further index); with skip=1 we need at least p+2 (two further indices). When c∈I there is always already the additional index c>p+1, giving precisely the second-largest alternative.

## 3. Cardinality consequence and remaining boundary

If c is not missing, or c is missing but c−1 is not, the p=c−1 candidate is impossible. The surviving p<c−1 index is unique from the preceding largest/second-largest classification, and its shape j=c,v=w−1 is unique. Its excess is at most one. Thus total duplicate excess is at most (h−1)+1=h. Small vacancies only reduce the actual count. This proves the stated Hall inequality.

If c−1,c are both missing, the single surviving ordinary row-width family D'=(w^(c−1),v,tail), with possible long-tail exceptional alternative, remains. In addition the p<c−1 case can survive only at p=c−2 if that index is missing (since c−1 is second-largest). The theorem provides this exact residual census, not an arbitrary numeric bound on how many members of the final family can actually repeat. In particular it is not a proof that every near-saturated defect is harmless.

Native replay independently reconstructs all complementary shapes, verifies the exact path-length threshold classification and confirms at most one surviving candidate whenever the final adjacent pair is absent. It covers 30 dimensions, 1,621 evaluated candidate patterns, 1,181 survivors of that threshold (not actual geometries), 120 fully closed patterns and 257 patterns with the final adjacent pair. The actual geometry in the exclusion cases is the previously verified compensation-detour proof with the explicitly changed track length.
