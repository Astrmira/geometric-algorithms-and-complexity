# All ordinary high columns complete: arbitrary-b lacing redirection

This is a stronger and shorter common result covering the earlier b4 delta3 low-fullheight-in-R proof, and now also low-fullheight-in-N. It gives a scoped no-anchor transfer to Baek's known two-interweaved-laced theorem. No false identification of ordinary outgoing caps with Bcaps is used.

## 1. Original setup

Use the actual signed sector a=2,b>=2,d<=1,K>=b+2, strict GP/distinct projections, true convex maximum<=K. Let S={c<=b+1}, R={c=b+1}, M=binom(b+2,2), delta=M-|S|. Assume **all b ordinary height columns 0,...,b-1 occur in every high caprank row b+2,...,K**. Denote by z_j their first actual high nodes, all in row c=b+2. Thus z_(b-1),...,z_0 is a true positive L cap chain in that order (same c, nonwide).

We disallow high fullheight W in this note; indeed such a W would already exclude a complete height-(b-1) column by the earlier actual high-anchor lemma. Thus either a low nonwide fullheight W exists, or no nonwide fullheight exists at all. Overfill would imply b>delta.

If W exists low, set T=S minus W; otherwise set T=S. Any actual maximal b-edge cap in T ends at a retained original R label p of ordinary height h<b, and all those heights have complete true high columns.

## 2. One abstract ordinary-laced cap redirects to a qualified actual column

Take any actual laced b-edge cap in T from s to p. Write r for its incoming ordinary cap length in T at s, and t for its ordinary outgoing cap length at p in T; then r+t>=b-1. Let u=b-1-r. If h>=u, append p's own complete high C column. Its actual original source rank >=r qualifies the mixed-lacing threshold.

Suppose h<u, so 1<=u<=b-1 and t>=u. If p precedes z_u, its edge to z_u must be C (a positive edge from this nonwide p would prepend the later height-u Bcap and exceed its actual smaller Bheight h). Universally append this actual negative edge and the remaining complete height-u high column. It is thus a genuine Kcap from s to that final top, with original incoming rank plus height >=r+u=b-1, exactly the desired mixed lacing. It avoids W if W was low.

The only other order is z_u before p. But then z_(b-1),...,z_u also precede p, and their true same-row consecutive edges universally prepend. The reverse-caprank edge z_u->p cannot be C (it would append a c>=b+2 incoming cap into low p), therefore is positive and L from the nonwide high point. Choose the actual t-edge outgoing cap from p within T and prepend the full segment z_(b-1),...,z_u. The resulting real ordinary cap has

    (b-u)+t >= b

edges, ending in T. Its original low endpoint rank bounds its length by b; thus equality holds, and its terminal p' belongs to retained original R. The actual terminal height h' is strictly smaller than h, because u>h>=0 forces t>=1, so p' strictly follows p in the same R row. In particular h'<b-1, and h' has a complete high column. Append that column, obtaining a genuine Kcap whose source is z_(b-1), actual height b-1, and whose terminal q' has height h'<b-1.

If W low, W precedes all high labels and no C successor of W exists, hence its positive L edge into this actual source z_(b-1) prepends the Kcap, forbidden. If no W exists, the original incoming length at z_(b-1) is b+1 (c=b+2), so the new Kcap is mixed-laced. The original top row contains height b-1 earlier than q'. The previously proved highest-top laced-source bank lemma forces this source to have actual Bheight b, contradicting h(z_(b-1))=b-1. Thus the reverse order z_u<p is impossible in an original convex-valid stock.

We have proved a genuine redirection: any actual ordinary-laced bcap in T gives an original mixed-laced Kcap with the same source and final height

    H = max(h,b-1-r).

If its ordinary endpoint already qualifies, use its original matching high column. Otherwise use the higher completed column u; the foregoing argument proves its first-node order and C append. No actual source from a different cap is substituted.

## 3. Low fullheight W: unconditional original count whenever all high columns complete

In this case |T|=M-delta-1=binom(b+1,2)+(b-delta) > binom(b+1,2). The ordinary cup/cap bounds are two and b. The independent single-laced-cap theorem yields one actual laced bcap. The redirection supplies an actual W-avoiding original Kcap with mixed lacing. Since W precedes and lies below all high nodes, the true fullheight anchor lowercup test gives K+1 convex points, contradiction.

Thus the original sharp upper holds with arbitrary low W and arbitrary missing R/N occupancy whenever all ordinary high columns complete. In particular every b=4,delta=3 low-fullheight case is closed (overage forces all four columns complete), regardless whether the anchor lies within R or N. It also covers arbitrary b,delta=b-1 under overage, and any other delta where the actual complete-column premise is met. This is a self-contained proof via the single-laced theorem, not a use of general ETV or Baek's two-interweaving statement.

## 4. No nonwide fullheight: preservation of ordered pairs, conditional on Baek's proved theorem

In the no-W case |T|=M-delta>=binom(b+1,2)+2 under the strict overage assumption. Invoke Jineon Baek, arXiv:2206.04260v2 (9 Oct 2022), Theorem 5.10, Definitions 4.4–4.5, https://arxiv.org/html/2206.04260v2, with its n=b+2 after reflecting ordinary caps/cups. It gives two interweaved ordinary laced b-edge caps in a subset of T of exactly binom(b+1,2)+2 labels. Restore T: all actual witness caps and lacing persist.

Write their sources s1<s2 and ordinary terminals p1<p2. Both sources have outgoing cap maximum b in T, hence ordinary outgoing type (b,l). Their l values strictly decrease in this source order by prescribed-first-edge rank separation. Every actual edge between two such source types has exact outgoing cup rank two, so their ordinary source row is a true cap. More directly neither such edge can universally prepend the later maximum cap (else length b+1); it is R. Consequently the actual ordinary incoming cap lengths in T strictly increase, r1<r2.

Both terminals are original R points, so h1>h2. Redirection assigns final heights

    H1=max(h1,b-1-r1), H2=max(h2,b-1-r2).

Since both arguments strictly decrease from the first pair to the second, H1>H2. The final original top order is therefore still earlier-to-later, and the sources are unchanged and precede all tops by original maximum-cap source separation (touching impossible under true convex budget K). Thus the two redirected actual Kcaps are strictly interweaved and mixed-laced, giving the original geometric contradiction.

This is a transfer using a published external theorem, not a new proof of its interweaving assertion. It covers no-W arbitrary b whenever all ordinary high columns complete, notably every no-W b4 delta3 configuration, without any assumption of low R row saturation. A subset is chosen only for satisfying the external theorem's exact size; the edge-rank and redirection analysis use the original low T and full P.

## Limitations

If some ordinary high height is incomplete, a required virtual target u may lack a complete column or the high prepend chain may be missing labels; the argument no longer automatically transfers all ordinary laced caps. If W is high rather than low, its omission leaves the ordinary highest column incomplete; this note claims no such extension. The complete-column hypothesis and the separate external dependency in §4 are explicit.