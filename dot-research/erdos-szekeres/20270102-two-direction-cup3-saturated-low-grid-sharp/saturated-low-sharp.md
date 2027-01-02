# Full arbitrary-b sharp convex bound when the low cap-rank grid is saturated

This is a complete additional elementary theorem in actual planar a=2,b,d<=1 geometry. It strengthens both sharp-cap-census.md and saturated-low-top-exclusion.md. It proves the desired full convex bound when the low cap-rank substock attains its ordinary full-grid capacity, not merely when all outgoing boundary B types happen to be present.

## Statement

Keep the usual actual planar hypotheses (no ordinary four-point cup, rotated cup length <=b, C-only cup length <=1, distinct coordinate projections and general position). Put K>=b+2, and assume every convex-position subset has size <=K. Let c(p) be maximum ordinary cap cardinality ending p, S={p:c(p)<=b+1}, M=binomial(b+2,2).

If |S|=M, then

    |P| <= M + b(K-b-2).

In particular this includes K=b+2, where there can be no high labels at all.

## 1. Exact saturated low-stock structure

We use the rigorous structure from saturated-low-top-exclusion.md sections 1-2 and restate it here.

On S the ordinary outgoing and incoming rank ideals in [2]x[b] each occupy the entire lattice, and incoming equals complement(180-degree rotated outgoing). The pointwise inclusion follows by concatenating complementary exact cup/cap witnesses at their common vertex; equality follows from the two full ideal censuses.

The **full-stock incoming ordinary ideal** of every low label remains in [2]x[b] because c(p)<=b+1. It is injective on S and contains the corresponding incoming ideal computed in S. The two full censuses and cardinality sum give equality labelwise.

Write L_h for the S label of ordinary outgoing type (h,0), for h=0,...,b, and A_k for type (b,k), for k=1,...,b. Their incoming ideals in S are respectively (b,b-h) and (b-k,0). In particular c(L_h)=b+1.

Every edge L_h -> L_{h-1} is B: the type (h,1) precedes L_h and its prescribed ordinary outgoing edge into L_h has cap rank 1 (unique type-difference cell (2,1)), so the next turn into L_{h-1} must be cup; its final edge must be B because C-C cups and B-C cups are prohibited. Thus L_b,...,L_0 is a real B cap of length b.

Every L_h is **non-wide in the full stock**, i.e. no B cup of length 2 starts there. If it were wide then it could have no C incoming edge, so its full length-b incoming cap in S would be all B. For its last edge p->L_h, any subsequent B edge must turn cup (or else extend beyond B-cap budget b). Any wide Bcup2 starting L_h would then create a four-point cup, contradiction. Consequently on their B ladder the actual outgoing Bcap heights strictly decrease by at least 1 at each step (a non-wide B predecessor can prepend to every B cap of its successor). The ladder has b+1 points, so the exact full-stock B ideals of L_h are (h,0).

In particular U=L_b occupies the unique full-stock B ideal (b,0). Any high label x (c(x)>=b+2) is non-wide: otherwise it would be prefix y-record, making its incoming cap all B of at most b+1 points. All high labels therefore have B ideals (h,0) with 0<=h<=b-1.

Every high label lies after and above U. Otherwise if it is earlier, its edge into U cannot be C since c(U)<c(x); if B its non-wide property allows prepending to U's B cap of length b, impossible. Thus it lies later, and the full B-cap height b of U forbids C edges out of U. Also each high label of height h lies after and below L_h: their equal B ideals forbid B edges, and their c ranks force the C edge from low to high.

Each equal-c high row has at most one label per height h: the row is entirely B (C edges increase c) and equal B types cannot be B-related.

## 2. A low prescribed cap prefix avoiding U

For each h in {0,...,b-1}, we exhibit a genuine cap of length b entirely in S, ending at L_h, starting at A_k for k=max(h,1), and avoiding U.

If h>=1, take the nested type path

    (b,h), (b-1,h), ... , (h,h), (h,h-1), ... , (h,0).

Its labels are in this x-order by strict ideal containment. The first phase decreases the first column, so consecutive exact ordinary first-edge cup maxima are 1. The second phase decreases the second column, so consecutive cup maxima are 2. This is nondecreasing along the entire path: every turn is cap, because a cup turn would extend the actual cup with the subsequent prescribed first edge to exceed the preceding edge's exact cup maximum. The total number of edges is (b-h)+h=b. All intermediate types have second-column height >=1, hence avoid U=(b,0).

If h=0, use

    (b,1), (b-1,1), ... , (1,1), (0,0).

The first-column reductions again have exact cup rank 1. The final edge (1,1)->(0,0) has cup rank either 1 or 2, so all turns are still caps. There are b edges and U is absent.

Thus this is an actual prefix cap for each h, and the source A_k has k<=h+1 and k<=b-1 for b>=2. Its ordinary low-stock incoming ideal is (b-k,0), so it has an incoming ordinary cap of length b-k inside S.

## 3. A full-stock first-edge rank bound from source A_k to U

The label A_k strictly contains U's ordinary ideal, so precedes U in x. Suppose its y is below U, making A_k->U B.

Then A_k must be wide in the full stock; otherwise prepend it to U's B cap of length b, obtaining length b+1. Wide implies that A_k has no C incoming edges. Consequently its actual incoming ordinary S cap of length b-k is all B: its last edge is B, and a cap cannot make a C-to-B turn. The length b-k is positive for the chosen k.

Let a be the last predecessor on this incoming B cap, and let U->z be the first edge of U's actual B cap of length b. The triple A_k,U,z must be cup (otherwise prepending the B edge A_k->U extends U's cap to b+1). Therefore a,A_k,U must be cap, since two such successive cup turns would make the forbidden four-point cup a,A_k,U,z.

It follows that the actual maximum full-stock B-cap length with prescribed first edge A_k->U is at most k. Otherwise prepend that incoming B cap of length b-k to the longer outgoing prescribed-edge cap, using the strict cap turn at A_k, to get total length >b.

This bound is on the actual full-stock first edge, not merely its rank within S.

## 4. Every possible high height column has a vacancy

Consider a fixed h in {0,...,b-1}. Suppose, toward a contradiction, that a high label of actual height h exists in every row

    c=b+2,b+3,...,K.

There is at most one in each row. Since all have the same exact B ideal (h,0), every pair is C-related; increasing c forces their x-order to agree with the row order. Moreover L_h precedes and is above each of them by section 1. The entire chain L_h followed by these high labels is a genuine C cap, since no C-only two-edge cup is allowed.

Append this chain to the low cap prefix from A_k to L_h in section 2. The first remaining edge is C, so the transition is cap regardless of the last low cap edge's sign. The resulting cap has b+1 low vertices and K-b-1 high vertices, hence exactly K vertices. It avoids U. Let q be its final high label (height h, row K).

The label U lies strictly between A_k and q in x and below q in y. If A_k is above U, the actual triangle A_k,U,q has a C-B cup turn, so adding U below the cap chord produces a convex (K+1)-gon. This is impossible.

If A_k is below U, the prescribed first-edge B-cap maximum A_k->U is at most k by section 3. Since U is non-wide, we can prepend U->q (B) to q's actual B cap of length h, making a B cap of length h+1 starting at U (when h=0 this is simply the one B edge). If A_k,U,q were a cap, this would extend through its prescribed first edge to length h+2, which exceeds k<=h+1. Therefore the triangle A_k,U,q is again a cup. The same common-chord convex polygon argument adds U and gives K+1 points. Both alternatives contradict the convex bound.

Thus every one of the b possible high-height columns contains a vacancy.

## 5. Exact count

There are b height columns h=0,...,b-1, and K-b-1 possible high rows. Each occupied slot has at most one label, and every column misses at least one slot. Hence there are at most b(K-b-2) high labels. Add |S|=M to get the claimed bound.

No rank cap on arbitrary unsupplied labels, virtual geometric realization, or external ETV inequality is used: every path and cup is present in the actual stock.

## Scope

The complete low ordinary grid |S|=M is essential to the present proof. For |S|<M, one still has actual high non-wide types and the low row c=b+1 is B-cap with distinct outgoing heights, but the exact complementary incoming rank identities and the prescribed low cap prefix paths may be missing. An unrestricted proof would need to compensate each complete high column (and the possible one extra height-b high label) by distinct missing low-grid slots, or find a different mechanism. Nothing here claims that all those holes are compensated.
