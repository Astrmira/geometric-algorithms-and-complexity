# Anchor overage can only be paid by actual low ordinary/B-outcap discrepancies

Use the original a=2,b,d<=1 signed sector, K>=b+2 and true convex maximum<=K. Define S, M, delta, R and complete ordinary high columns as in distinct-terminal-lacing-theorem-full-R-anchor.md. Assume a nonwide fullheight anchor W exists, low (in R or N) or high. Every nonwide fullheight point is unique, all R labels are nonwide, and any high column h<b with complete occupancy is an actual C chain. Let f count those complete columns and let e=1 if W is high, else e=0.

For each original R label p different from W, let h(p) be its full-stock Bheight, and define t(p) as its actual ordinary outgoing cap length within the low stock T, where T=S minus W for a low anchor and T=S for a high anchor. Thus t(p) can genuinely exceed h(p), as shown by the explicit integer control in distinct-terminal-lacing-theorem-full-R-anchor.md §4. Define

    B_complete = {p in R minus W: its height h(p)<b high column is complete, t(p)>h(p)}.

Then

    |P| <= M+b(K-b-2)+|B_complete|.

In particular the sharp upper holds for arbitrary nonfull R whenever every completed matched row endpoint has t(p)<=h(p); a sufficient purely rank condition is I_P(p).second=b-h(p) on every such endpoint. Conversely any positive integer overage in the presence of W forces at least that many distinct genuine ordinary/B-outcap discrepancies in matched complete low endpoints.

## Proof

For a low W, if delta>=b then f<=b<=delta and the ordinary high-column count already proves sharpness. Otherwise T has size M-delta-1=binom(b+1,2)+k with k=b-delta>=1. For a high W, if delta>=b+1 then f+1<=b+1<=delta and the same conclusion; otherwise T has size M-delta=binom(b+1,2)+k with k=b+1-delta>=1.

Apply the independent distinct-terminal lacing theorem to T, whose actual ordinary cap/cup bounds are b and 2. The k distinct actual maxcap terminals are original R labels different from W, since every such terminal has original incoming cap cardinality at least b+1. They have different actual h<b. Any of these laced witnesses ending at a matched completed height with t(p)<=h(p) has original source incoming cap length >=b-h(p)-1. Extend its actual low cap by the true complete negative column. For low W, every high label follows W, because an earlier nonwide high cannot positively prepend W's full Bcap nor negatively append into W's low caprank. W has no C successor, so lies below the final top. For high W, its own row includes the node of this complete column at height h<b, after and above W; the later column nodes follow it and remain above W (no C successor). In either case the true fullheight lowercup argument applies to this W-avoiding Kcap, a contradiction.

Therefore every one of the k actual terminals is either from an incomplete height (at most b-f possibilities) or in B_complete. It follows k<=b-f+|B_complete|. Substituting k=b+e-delta yields f+e<=delta+|B_complete|. Apply the original high-column occupancy inequality

    |P|-|S| <= b(K-b-2)+f+e,

to obtain the claimed bound.

Finally, the ordinary incoming/low outgoing complementary inclusion O_T(p) contained in the full complement-rotated I_P(p), proved by the actual prescribed-rank concatenation argument in the full-R theorem, gives t(p)<=b-I_P(p).second. It certifies t(p)<=h(p) whenever I_P(p).second=b-h(p). This applies whether or not the whole R row is saturated, but the equality for all row labels is not automatic when heights are missing.

This is an exact global bound with a physical discrepancy term, not the complete arbitrary-R anchor proof. It uses no false assertion that a row endpoint's ordinary outgoing cap must be pure B, and no reduction of an ordinary chain budget to a convex bound.