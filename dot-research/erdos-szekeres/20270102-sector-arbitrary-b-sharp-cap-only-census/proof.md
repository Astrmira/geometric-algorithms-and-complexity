# Sharp cap-only census in the actual a=2,b,d<=1 geometry

Complete additional elementary theorem, independent of the minimum-y location and of any assumptions on exceptional rank types.

## Statement

Let P be an actual planar GP stock with distinct coordinate projections, ordinary cup length <=2, rotated cup length <=b, and C-only cup length <=1, where b>=2. Write m for maximum ordinary cap cardinality (vertices). If m>=b+1 then

    |P| <= M+b(m-b-1),       M=binomial(b+2,2).

For m<=b+1 the ordinary bound |P|<=M suffices (if m<b+1 the ordinary cup-cap binomial bound is smaller). In particular, for the full sector with convex maximum K>=b+2, if its maximum ordinary cap has at most K-1 vertices then

    |P| <= M+b(K-b-2),

the desired sharp sector bound. The theorem does not impose any condition on global-minimum labels. It is stronger by one than the previous general cap-census estimate in arbitrary-b-nonwide-min-sharp.md.

## 1. Recall the cap rank decomposition

Define c(p) as maximum number of vertices of any ordinary cap ending p. Any C-edge p->q increases c strictly (append this negative edge to an arbitrary cap). Thus equal-c rows consist of B-related labels.

Let S={p:c(p)<=b+1}. Its ordinary cap length is <=b edges and ordinary cup length <=2. The ordinary outgoing full rank ideals in [2]x[b] are injective by exact first-edge rank separation. There are M, so |S|<=M.

A label with an outgoing B-only cup of length 2 cannot have any C-incoming edge (otherwise prepend it and get a forbidden length-3 cup), i.e. it is a prefix y-record. Every cap ending such a record is all B: its last edge is B, and a cap cannot have a C-to-B turn. Therefore all such labels have c<=b+1, since any B cap has length <=b under the rotated cup hypothesis.

Hence each high row c>=b+2 contains only non-wide labels, and its B-increasing chain is a true B cap with <=b+1 vertices. If a high row has b+1 labels, its first label V starts a B cap of length b and no B cup of length 2; its actual outgoing B ideal in the entire stock is precisely the one-column height-b ideal (b,0). There can be at most one such label: if V,V' share this type they cannot be B-related by B-rank separation, and cannot be C-related because a point starting a B cap of length b has no C outgoing edge (otherwise reverse that entire B cap into a rotated cup and append its C edge). Thus at most one high row is larger than b.

The claimed census now reduces to excluding the simultaneous occurrence of |S|=M and an overfull high row: any missing low label or absence of an extra high label already suffices.

## 2. Ordinary incoming/outgoing rank duality at saturation

On S, use full ordinary outgoing ideal O_p (not just B-only) in [2]x[b]. Its cells are supported by exact prescribed-first-edge ordinary cup and cap lengths. Similarly use the incoming ideal I_p, defined by exact prescribed-last-edge cup/cap lengths. Both families are injective on an ordinary stock by the usual rank separation (for incoming use the reversed argument, extending a path ending at p by the edge p->q).

Suppose |S|=M. Then both families run through all ideals of the rectangle, exactly once.

For each p the incoming ideal I_p is disjoint from the 180-degree rotation of O_p in the rectangle. Indeed, if a cell (u,c) is in I_p and the complementary cell (3-u,b+1-c) is in O_p, take a common incoming last edge supporting both u and c, and a common outgoing first edge supporting both complementary lengths. The turn between these actual edges is strict. If it is a cup, concatenate the corresponding incoming and outgoing cups through p, obtaining a cup of length >=u+(3-u)=3. If cap, concatenate the corresponding caps obtaining length >=c+(b+1-c)=b+1. Both violate S's ordinary bounds. This holds for every cell, giving pointwise

    I_p subset of complement(rotation(O_p)).

Rotation-complement is a bijection of rectangle ideals: it sends each ideal to another ideal and replaces its cardinality r by 2b-r. Since both I and O are complete families, summing the pointwise inclusion sizes gives equality. Every inclusion is therefore equality:

    I_p = complement(rotation(O_p)).

This is an ordinary two-direction rank duality within S alone, based solely on exact geometric witnesses and full ideal occupancy.

## 3. The low one-column height-b label is an actual B-cap start

As shown in section 3 of arbitrary-b-nonwide-min-sharp.md, in the saturated ordinary ideal stock S label L_h of type (h,0), for h=0,...,b, and Q_h of type (h,1) for h>=1. Exact ideal inclusion forces

    Q_h.x < L_h.x < L_{h-1}.x.

The prescribed-first-edge cap rank of Q_h->L_h is 1 (the ideal difference consists exactly of the cell (2,1)). Thus the triple Q_h,L_h,L_{h-1} must be a cup. Every ordinary length-2 cup has final edge B (B-C cannot be cup; C-C is forbidden). Hence each L_h->L_{h-1} is B. Since L_h ordinary outgoing cup maximum is <=1 inside S, the full chain L_b,L_{b-1},...,L_0 is a genuine B cap of length b.

Let U=L_b. Its actual full-stock outgoing B-cap maximum is exactly b. Its ordinary low-stock outgoing ideal is (b,0). By the incoming duality, its ordinary low-stock incoming ideal is also (b,0) (rotate the full first column to the second and take the complement).

## 4. Excluding the extra high row

Assume there is an overfull high row with first label V, having full-stock actual outgoing B ideal (b,0) as in section 1. The low label U just found is distinct from V.

If U had no full-stock B-only cup of length 2, its actual B ideal would also be (b,0). Both U,V lack any C outgoing edge; hence they are B-related. B-rank separation would exclude an edge between equal types. Thus U must be wide in the full stock, having an outgoing B-only cup of length 2.

Consequently U has no C incoming edge (wide), and no C outgoing edge (B-cap length b). It is actually B-comparable to every other point of P. In particular every low-stock predecessor of U is B-related to it. Its incoming ordinary low-stock cap of length b, established by the incoming ideal above, is therefore a B-only cap: its final edge is B and no cap can contain a preceding C edge then transition back to B.

If V.x<U.x, then V->U is B, and since V is non-wide in the full stock, prepend V to U's B cap of length b to obtain length b+1. This is impossible. Thus U.x<V.x, and U->V is B.

Let V,Z,... be the actual B cap of length b through the overfull row. The turn U,V,Z must be a cup, for otherwise prepending U extends that cap to length b+1.

Every point p before U is joined to U by B, as U is B-comparable to every point. If p,U,V were a cup, then p,U,V,Z would have two successive cup turns and be a forbidden length-3 ordinary cup. Hence every p,U,V is a cap.

Take the actual low-stock incoming B cap of length b ending U. Its last predecessor p obeys the latter cap turn, so append V to it, producing once again a B cap of length b+1. Contradiction.

Therefore no saturated low stock coexists with an overfull high row. The count in section 1 gives the claimed improvement.

## Scope

This theorem closes the unrestricted arbitrary-b sector bound whenever the maximum ordinary cap size is <=K-1, even with an initial wide global minimum and arbitrary other exceptional labels. It is a cap-only bound and does not settle stocks having a genuine K-point cap. Combining it with arbitrary-b-nonwide-min-sharp.md, single-wide-min-sharp.md, and initial-bank-full-first-column-sharp.md leaves a narrower but still open actual full-sector case. No external cup-cap refinement or computational evidence is used.
