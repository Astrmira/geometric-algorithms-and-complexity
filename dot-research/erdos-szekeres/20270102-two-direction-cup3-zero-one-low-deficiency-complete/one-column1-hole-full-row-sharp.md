# Final unique low hole: internal (t,1) vacancy with a full low row

This closes the last remaining unique ordinary low-grid hole branch in the a=2,b,d<=1 sector.

## Statement

Use the actual sector conditions and notation as in the companion notes: b>=2, K>=b+2, ordinary low S={c<=b+1}, M=binomial(b+2,2). Suppose |S|=M-1, its ordinary outgoing ideal census misses exactly Q_t=(t,1), with 1<=t<b, and its low maximum-caprank row R={c=b+1} contains b+1 labels.

Then |P|<=M+b(K-b-2).

The separate case |R|=b has already been proved in one-column1-hole-deficient-row-sharp.md.

## 1. Actual anchor and all good ordinary targets

Every ordinary one-column type L_d=(d,0), 0<=d<=b, is present. Full incoming caprank b+1 in S's ambient stock forces the low ordinary outgoing ideal to be one-column by complementary rank separation (the ordinary outgoing cap ends within S). Because |R|=b+1, all L_d lie in R. R is a B chain of non-wide labels, so in descending d x-order their actual B-cap heights strictly decrease and must be exactly d. In particular U=L_b is the unique non-wide actual Bheight b label. It precedes and lies below every high label by the usual caprank and Bcap extension argument. No high extra height b is possible.

For every target L_d, d>=2 and d!=t, the canonical low b-edge cap from A_d=(b,d) is intact: the vertical phase has second height d>=2 and the horizontal row has first height d!=t. For d=1!=t, the alternate path from A2 to (2,2), double-step to (1,1), then (1,0) is intact. These ordinary caps have nondecreasing exact first-edge cup ranks, avoid U, and start at A_k with k<=d+1.

The full source chain A_b,...,A_k is intact and an ordinary cap of length b-k. Hence the actual fullheight-anchor argument of saturated-low-sharp.md section 3 (or one-internal-low-hole-sharp.md) excludes the complete high column corresponding to each such good d: if it were complete, append its equal-type C chain to the stated cap, making a K-cap from A_k to top q of height d; the avoided U gives a lower cup either directly by C-B, or by the prescribed actual Bcap(A_k,U)<=k and U's ability to prepend to q's Bcap of length d. The cap alternative would force length d+2>k<=d+1.

Thus only heights 0 and t can potentially have complete columns. We show that at least one of these two also has a positive-index low prefix satisfying the anchor argument.

## 2. Either a low cap to L_t or a low cap to L_0 exists with the required source budget

For notational brevity Q_j=(j,1) for every present j, so all Q_j except Q_t are present.

### Case I: some Q_j with 1<=j<t precedes L_t in actual x order

The ordinary type difference Q_j minus L_t consists of the single second-column cell (2,1), because j<t. Thus the exact ordinary cup maximum of the edge Q_j->L_t is 2 (cap maximum 1). Every preceding edge turns cap into this edge: a cup turn would prepend to its actual two-edge cup and create a forbidden four-point cup.

We have a real cap of b-1 edges to Q_j, from a positive source A_k:
- If j>=2, use (b,j),...,(j,j),...,(j,1)=Q_j, with exact cup maxima 1 then2. All labels are present since the missing Q_t has secondheight1 and firstheight t>j.
- If j=1, then t>1. Use (b,2),...,(2,2),(1,1)=Q_1, with exact ranks 1 then 1-or-2. This has b-1 edges, avoids the missing Q_t, and starts at A2.

Append Q_j->L_t using the forced cap turn. The resulting b-edge cap to L_t avoids U, and its source index is j or2, at most t+1. Thus height t cannot have a complete high column by the actual U lower-cup argument in section 1.

### Case II: all Q_j with 1<=j<t are after L_t

This includes t=1 vacuously. Let X=Q_{t+1}=(t+1,1), present because t<b. It strictly contains L_t's type, so precedes L_t in actual x order.

The exact ordinary cup rank of X->L_t is either1 or2 (their type difference is one cell in each column).

If it is2, take the canonical cap of b-1 edges from A_{t+1} to X:

    (b,t+1),...,(t+1,t+1),...,(t+1,1).

Its exact cup ranks go from1 to2, and all labels are present. Append X->L_t; its cup maximum 2 forces the cap turn (otherwise extend its actual two-edge cup). We have a b-edge low cap from A_{t+1} to L_t avoiding U, with source index t+1. The fullheight-anchor argument excludes complete height t.

If instead the cup rank of X->L_t is1, construct a different cap all the way to L_0. Start at A1=Q_b, descend its first column to X=Q_{t+1} (so all edges so far have exact cup rank1), then take X->L_t, also rank1.

For t>=2, continue with

    Q_{t-1},Q_{t-2},...,Q_1,L_0.

The first of these steps L_t->Q_{t-1} has the required actual x order by the hypothesis of Case II. Its type difference consists of the single first-column cell (1,t), so its exact cup rank is1. The remaining first-column reductions have cup rank1, and the final Q_1->L_0 also has cup rank1 since L_0 is last in S. Thus **every successive exact cup maximum along this whole path is1**, forcing every turn to be cap. If t=1, simply continue from L_1 directly to L_0; this final edge has cup rank1 for the same reason.

The total number of edges is b in either case: b-t-1 from Q_b to Q_{t+1}, one into L_t, then t more down to L_0. Every label is present. No U=L_b occurs, since the initial column has second height1 and the inserted one-column label L_t has t<b. This low cap starts at A1 and ends at L_0, so its source budget is 1=0+1. The U anchor argument therefore excludes complete height0.

This completes the dichotomy: at least one of heights t or 0 has a complete low b-edge prefix from a positive source within its budget, excluding its complete high column.

## 3. Count

All high labels are non-wide and no high label can have fullheight b because U uniquely occupies that type. Thus there are b possible ordinary high-height columns and K-b-1 high c-rows, at most one label per slot.

Section 1 excludes every complete column except possibly 0 and t. Section 2 excludes at least one of those. Hence at least b-1 high slots are vacant, giving high count <=b(K-b-2)+1. Add |S|=M-1 to get the target.

This bypass is actual, not a hypothetical rank path: the needed incomparable-type edge L_t->Q_{t-1} is used only in the case where its actual x-order has been explicitly established. All turns are justified by exact ordinary prescribed-first-edge cup maxima, valid regardless of B/C edge signs. It resolves the earlier missing column-1 path without assuming a favorable two-double-step A2 prefix to L0.
