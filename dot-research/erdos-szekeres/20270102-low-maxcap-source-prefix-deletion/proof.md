# Low maximum-cap sources: rank-prefix deletion and a second role for the same row budget

This is a general actual-geometric refinement of the vacancy-cover arguments. It is useful for tight bad-lace edges arising from one missing first-high-row slot. It does not yet deduplicate every such slot in a general stock.

Use the actual original signed sector ordinary cup<=2, low S={c<=b+1}, with ordinary cap length at most b in S. For any actual subset T⊆S and any genuine b-edge cap in T from v to p, put r=c_P(v)-1. The original low rows are indexed by c=1,...,b+1. Their equal-c edges are universally prepending L in the original P.

## 1. A source is an original rank record

The source v necessarily precedes every other original point with c>=c(v), regardless of whether that point was retained in T. Indeed if a preceding original point w had c(w)>=c(v), its edge to v could not universally append, because it would append a maximal cap ending w to force c(v)>c(w). Hence the edge must L by the no-four-cup property. Prepend w to the witnessed b-edge cap, obtaining a b+1-edge actual cap ending original low, contradiction. In particular w could not be a high original point either.

Thus v is the original earliest point of incoming rank at least r+1, and every earlier point of P belongs to some original low row of c<=r. This is stronger than being the first remaining point of a reduced row. It also implies the source of an actual low maximum cap occupies the original same-c row minimum even when other old row labels were removed.

## 2. Rank loss from deleting lower-row prefixes

For some positive integer d, suppose T excludes the first d original labels in each row c=1,...,r (or all its labels when a row has fewer than d). Let r_T be the actual ordinary incoming cap edge length at v in T.

Then

    r-r_T >= min(d,r).

If r_T=0 the assertion is immediate. Otherwise choose an actual maximal incoming cap to v in T, with first label z<v. By §1 its original c lies in 1,...,r. Since z was retained, at least d deleted same-row labels strictly precede z. Their actual L chain, ending by an L edge into z, prepends to the true incoming cap of length r_T. The resulting original cap ending v has at least d+r_T edges; thus r>=d+r_T. Every prepended point occurs strictly before z, so no repetition of actual cap labels is possible. This proves the assertion.

In particular, deleting just the original row-first label in each c=1,...,r prohibits a maximum-cap source of rank r>=1 from retaining its entire incoming rank. If the selected row minima include the source's own original row c=r+1, the source is directly impossible, rather than merely losing incoming rank.

More generally, choose individualized deletion counts d_i of the earliest labels in original row i for i<=r, where a row fully deleted supplies no possible initial z. Write

    m_r = min( {r} union {d_i : 1<=i<=r and row i has a retained label} ).

Then r-r_T>=m_r by the same proof (if r_T=0 use the value r). Other deletions can only remove possible sources z further. This gives a precise way to reuse original row-first deletions for forcing a loss at a higher-rank source, rather than counting every processed source row separately.

## 3. Application to the first-row geometric vacancy cover

In highW-arbitrary-first-row-geometric-vacancy-cover.md, a complete-left bad laced edge with height u corresponds to original source rank r=b-1-u. Its actual rank-loss slack satisfies

    0 <= r-r_T <= b-1-ell(R_h)-u <= L_1(u)-1,

where ell is the original nonwide positive predecessor depth and L_1(u) is the number of absent ordinary first-high-row slots of heights at least u.

Thus any even partially selected lower-row deletion prefix forcing m_r greater than this slack automatically blocks that source rank for this bad edge, without deleting its own source-row minimum. In particular when L_1(u)=1 all such actual bad edges have r_T=r. Deleting the original row minima c=1,...,R0 then directly prohibits original source ranks 0,...,R0-1 and, at no extra deletion, all tight sources of rank R0 (provided R0>=1). The same applies to a tight incomplete-left edge whenever its actual depth slack b-1-ell-u is zero.

For R0=1, deleting just the original first point g prohibits both a rank-zero source and any tight rank-one actual maximum-low-cap source. More concretely that rank-one source would have to be the original earliest row-c=2 label (the second original point), so its ordinary incoming rank after deleting g is zero, in direct conflict with tight r_T=r=1.

This is a certified one-step saving in a vacancy-cover budget with a tight boundary source row, not a claim that all complete-left blockers are tight, or that deleting a row reduces the true convex maximum. It is independent of external interweaving results and depends on actual same-row L cap prepending, not on arbitrary rank assignments.