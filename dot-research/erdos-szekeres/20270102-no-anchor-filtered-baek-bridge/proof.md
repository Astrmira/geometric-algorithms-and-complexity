# No-anchor filtered tail transfer when the original top row reaches the largest low height

This is an additional scoped transfer to Baek's published two-interweaved-laced-cap theorem, not a Baek-free closure of the general sector.

Use the actual signed sector a=2,b>=2,d<=1,K>=b+2 and true convex maximum<=K. Assume no nonwide fullheight b exists anywhere, and the low R={c=b+1} has every ordinary height b-1,...,0. Also suppose the original top row {c=K} has some actual height-(b-1) label r (it need not belong to a complete high column). Then the sharp original sector count follows by the declared Baek theorem.

## 1. Filter and genuine outgoing-tail bound

Assume overage, so f>=delta+1 complete high columns of ordinary heights below b. Remove from the original low S each matched incomplete R_h, and call the remaining actual stock T. There are b-f such labels, so

    |T|=binom(b+2,2)-delta-(b-f)
       =binom(b+1,2)+1+f-delta >= binom(b+1,2)+2.

Its ordinary cap/cup bounds are b and 2. Every maximal b-edge cap terminal in T lies in original R and has a complete high column.

If some retained R_h had an ordinary outgoing cap of t>h edges in T, prepend the original same-c L chain of every higher ordinary height, restoring those earlier row labels if necessary (all are low). The resulting true cap has length (b-1-h)+t>=b, hence exactly b by original low caprank. Its terminal q0 is retained in T, in original R, and its high column completes. Its source is R_(b-1), whose original incoming rank is b. Append the actual high C column to obtain a genuinely mixed-laced Kcap with source R_(b-1) and final top q. Because the low cap has positive length and its source is the first ordinary R row label, its endpoint q0 is a distinct later R label of lower height; thus h(q)<b-1. The actual original top r of height b-1 precedes q.

Apply highest-top-laced-sources-fullheight-bank.md: any mixed-laced Kcap source to q after an earlier original top r of height b-1 has actual Bheight b. This contradicts the source's actual height b-1. Therefore every retained R_h has ordinary outgoing cap length within T <=h.

No assumption that these outcaps are pure B is used; the restored real row cap and the original highest-top source gate prove the needed bound.

## 2. External two-laced input

Jineon Baek, *On the Erdős–Tuza–Valtr Conjecture*, arXiv:2206.04260v2 (9 Oct 2022), Theorem 5.10 and Definitions 4.4–4.5, https://arxiv.org/html/2206.04260v2, after reflecting the ordinary cap/cup orientation and taking its n=b+2, asserts that a stock of size binom(b+1,2)+2 avoiding four-cups and (b+2)-caps has two interweaved (b+1)-vertex caps. Each has incoming/source plus outgoing/terminal ordinary edge lengths at least b-1 (Baek uses point cardinalities with sum n-1).

Apply it to an arbitrary subset of T of exactly that size. Restore T: the genuine cap witnesses, their interweaving and their lacing sums persist. Each terminal is R_h with completed high column, and its ordinary outgoing height in T is <=h by section 1. Each source thus has original incoming rank >=b-h-1. Both actual low caps extend by their actual high C columns to genuine mixed-laced Kcaps. Their source ordering is unchanged; their distinct terminal R labels have decreasing heights in x order, and their final top endpoints have exactly that same decreasing-height order. Every resulting source precedes every final top by the original maxcap source separation (touching is impossible since the true convex budget is K). Hence the original two actual caps are strictly interweaved, violating the original mixed-lacing theorem.

This proves the stated conditional-on-a-published-theorem result. It does not claim original proof of Baek's interweaved theorem; the new ingredient is its sound transfer via the restored-row tail certificate despite possible ordinary/B discrepancies. For b4 delta3 ordinary full-height row, overage requires all four ordinary high columns complete, hence the top row certainly has height3 and this bridge applies. For b4 delta2 if the highest height3 final slot is absent this proof makes no claim. Neither arbitrary missing ordinary R heights nor the independent two-interweaved-lacing proof is solved here.