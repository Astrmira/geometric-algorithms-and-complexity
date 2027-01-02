# Low fullheight W in R, extreme delta=b-1 and d2=1: full original overage exclusion via actual N reentry

This is a complete arbitrary-b and arbitrary-K low-R-anchor subfamily closure. It covers the one-positive-hole extreme deficiency, including all non-top onecolumn and small diagonal residuals. Its key is replacing the entire W-source prefix at an actual subsequent diagonal N type, not a virtual type path or a reduction in the true convex bound.

Use the original a=2,b,d<=1 signed sector with true convex maximum<=K, K>=b+2, B=b-1, S={c<=b+1}, R={c=b+1}, N=S minus R. Assume W is a nonwide fullheight b label in original R. Assume original low deficiency delta=b-1 and positive hybrid deficiency d2=1. Suppose an original count overage.

Then the missing ordinary R height count is s0=delta-d2=b-2=B-1 (W's height b is occupied in R), so exactly two ordinary R labels exist. The high occupancy count gives at most b-delta-1=0 missing ordinary high slots. Thus **all** ordinary high columns are complete. The maximal-height matched-column exclusion for low W in R proves height B is absent in ordinary R, despite its complete high column.

All positive N outgoing hole classes other than the small diagonal, and the top onecolumn case, are already independently excluded by lowR-fullheight-excludes-highest-matched-column.md and one-positive-hole-aggregate-anchor-extensions.md. The small-diagonal/one-column positive-tail cases were excluded by small-diagonal-one-hole-positive-last-successor-closure.md and one-column-hole-positive-final-successor-complete-closure.md. It suffices below to treat non-top onecolumn or shifted small diagonal with zero final N Bheight. In both, the actual full ordinary maximum cap from T_B to the last N label L, of original source rank B, exists (for onecolumn by one-column-hole-ordinary-maxcap-final-rank-repair.md). Hence R0 cannot be matched-complete: it follows L, and the actual negative L->R0 append supplies an eligible b-edge low cap. Since all columns are complete, **R0 must be absent**. If there are too few distinct heights 1,...,B-1 for the two ordinary R labels (in particular B<=2), there is an immediate contradiction.

Write the two remaining ordinary R labels as p_j, p_h, with true heights j>h>=1, j<B, in their actual increasing x-order.

## 1. Shape of a genuine W-source maximum cap to the highest first high label

Let z_B be the actual highest ordinary height-B label in the first high row c=b+2. Its complete negative column leads to a top label of height B. Every genuine maximum incoming cap to z_B (b+1 edges) must start W: otherwise append its actual complete high C-column to make a real Kcap and the established anchor lowercup threshold zero at height B contradicts the true convex bound. This also excludes W occurring as an internal vertex (the forced lowercup would be a strict cup subsequence of the cap).

No actual high label precedes z_B. An earlier high of c>=b+2 has an edge to z_B that cannot be negative by reversed/equal incoming c. It would therefore be positive L from a nonwide high, and prepend z_B's true height-B Bcap to create a second nonwide height-b point, different from W. This is impossible.

Choose a real maximum cap to z_B. Its first successor after W cannot be N by the already proved W-source first-successor gate (append the complete highest column to obtain the Kcap needed for that gate). Hence its first successor is an ordinary R label. Its penultimate label before z_B cannot be N either: the cap prefix to that point already has b edges, too many for any original N label. Every intermediate point is low since no high point precedes z_B; only the two ordinary R labels p_j,p_h are available. Since the cap has b+2 vertices, and B>=3 in the nontrivial case, it is necessarily of the exact form

    W, p_j, u_1, u_2, ..., u_(B-1), p_h, z_B,

where every u_i is N and they occur in the displayed actual increasing order. The two ordinary R labels are forced into their correct order, and their remaining number of intervening vertices is b-2=B-1. Every turn displayed is an actual cap turn.

## 2. Original incoming reentry gate

The actual edge p_j->u_1 reverses original incoming c. It supports an actual incoming two-edge cup in P (it cannot append the original maximum cap into p_j). Thus the actual two-edge prefix W,p_j,u_1 certifies I_P(u_1).second>=2.

If I_N(u_1).second>=2, replace that two-edge prefix by a true N cap of at least two edges ending u_1 with an actual N incomingcup2 final edge. That last edge forces a cap turn into every successor (otherwise four-point cup), so it concatenates with the untouched chosen tail from u_1 through u_2,...,p_h,z_B. A strictly longer cap contradicts c(z_B)=b+2; an equal-length cap is a genuine W-avoiding maximal cap to z_B, also impossible by §1. Therefore I_N(u_1).second<2.

The exact one-hole original incoming transport theorem gives unchanged firstheight and each secondheight gain at most one. Hence necessarily

    I_N(u_1).second=1,     I_P(u_1).second=2.

In the onecolumn hole case every positive ordinary outgoing N type has original incoming ideal unchanged, by one-hole-original-incoming-transport-pure-vertical.md §4. In the shifted small-diagonal residual, the same is true: all positive types are dual-fixed, and its missing incoming N type lies in firstheight B, so the only possible original vertical changes are on that firstheight-B row. A positive outgoing type instead has incoming firstheight <B. Thus u_1 must be an actual one-column T_e in either residual.

For onecolumn holes its smaller dual firstheight e_e lies in {e,e+1}; for the small diagonal all good T_d,d>=2 are dual-fixed, while T1 and T0 have secondheight at least B-1>=2 in the nontrivial B>=3 residual. Therefore I_N(u_1).second=1 implies e=B-1 or B-2 in the onecolumn case, and e=B-1 in the small diagonal case.

Now the actual p_j->u_1 edge is universally prepending L in P (reverse incoming c, so not R). Append its genuine N maxcap of e edges to the actual prefix W,p_j,u_1: the turn at p_j was a genuine cap turn in the displayed W-source cap, and the turn at u_1 remains cap by this L edge. We obtain a real ordinary low cap of 2+e edges ending N. Thus 2+e<=B, or e<=B-2.

This immediately excludes the small diagonal. In the onecolumn residual it forces e=B-2 and e_e=B-1 (shift). The first real replayed N reentry is the label T_(B-2).

## 3. The last N label and the diagonal repair contradiction

Let v=u_(B-1) be the final displayed N label before p_h. Its actual prefix from W has B edges, so original c(v)=b. Every positive ordinary outgoing N type is original-prefix rank-fixed at c<=b-1 in the onecolumn hole case, by the pure-vertical transport result and ordinary complementary duality. Hence v is an actual T_d.

The actual edge v->p_h is the final edge of the displayed b-edge low cap from W to p_h. Its prescribed incoming cap rank is exactly b, by original c(p_h)=b+1. It cannot have incomingcup2, because that would require I_P(p_h).second>=b, whereas the true ordinary-incoming/B-outgoing complement inclusion gives I_P(p_h).second+h<=b and h>=1. Thus this actual edge universally appends original caps ending v.

If d>=1, the canonical maximum N cap ending T_d has source original rank B-d (the missing onecolumn is elsewhere, and the non-top source row is intact). If d=0, the repaired maximum N cap to T0 has source T_B of original rank B. Therefore if d<=h, append that actual maximum N cap to p_h using the universal append edge, then its complete high column. This is a genuine W-avoiding Kcap with source rank >=B-h, contradicting the anchor. Necessarily d>h>=1, so d>0.

The true N subchain from u_1=T_(B-2) to v=T_d has B-2 edges (there are B-1 N labels). It is a **maximum** ordinary N cap from its first point, since that point's exact outgoing firstheight is B-2. At its final point the remaining subchain length is zero, strictly less than the positive outgoing firstheight d. There is thus a first label w along this actual N subchain whose remaining subchain length is strictly less than its own outgoing firstheight. Its predecessor u in the same chain still has maximum suffix length i=O_N(u).first>=1.

The actual edge u->w cannot universally prepend within N: otherwise prepend it to a true maximum N cap from w, whose length strictly exceeds the selected remaining suffix length there, contradicting maximality at u. Hence u->w supports an actual outgoing two-edge cup within N. It also supports the actual selected i-edge cap. Consequently O_N(u).second>=i=O_N(u).first; u has the genuine positive diagonal type (i,i).

In the onecolumn missing case every such positive type is dual-fixed, so

    I_N(u)=(B-i,B-i).

The prefix of the original displayed W-source maxcap ending u has length

    2 + (B-2-i) = B-i,

since its N subchain starts at T_(B-2) and ends at the fixed last N label with the chosen suffix lengths. This is exactly the actual incomingcup2 cap length supplied by I_N(u). Take a real N cap of this length ending u with an incomingcup2 final edge; it exists by the actual definition of that rank (and B-i>=2 since i<=B-2). Concatenate it with the untouched remaining actual W-source cap tail through w,...,v,p_h,z_B. The last replacement edge forces the next turn cap by no-four-cup. All prefix labels are before u and all suffix labels after u, so the resulting cap is genuine, with the same maximal b+1 edges into z_B, but its source is N and W is absent. This contradicts §1.

Thus the entire onecolumn residual is also excluded. The argument uses only actual ranks, genuine cap witnesses, and a true prefix replacement at a physical diagonal point; no claim is made that an abstract rank path can be realized.

## Scope

With the prior covered ordinary outgoing missing-type cases, every low W in R, delta=b-1,d2=1 actual sector at arbitrary b,K satisfies the original sharp upper bound. This is only one positive-hole extreme deficiency branch; d2>=2, low W in N, and other low-R-W deficiencies are not covered by this proof.