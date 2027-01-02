# The one-vacancy ordinary dual transport is a saturated rank-lattice chain with a restricted turn word

This is an independent combinatorial/geometric structural theorem for real ordinary cup-two stocks near their full ideal census. It uses true same-edge concatenation rather than an abstract arbitrary enlargement of ideals. The four-cell detour theorem later gives a shorter source-recovery route in the interior; this normal form remains of separate interest.

Let N be an actual GP planar stock of ordinary cap length<=B, cup length<=2, with |N|=binom(B+2,2)-1. Its ordinary outgoing ideals O and incoming complementary dual D (rotation-complement in [2]x[B]) are injective, with O(p)⊆D(p). The triangular type lattice is (i,j), 0<=j<=i<=B. Let H=(a,k) be the unique absent O type. Let H'=(alpha,beta) be the unique absent D type.

## 1. The unique strict transport chain and cover-step property

For each p with O(p) strictly contained in D(p), draw the arrow from the original occupied O type to the output D type. Strict arrows increase the finite inclusion poset, with indegree/outdegree at most one by injectivity. If a strict arrow lands at an occupied fixed type, the fixed label and the strict arrow would have the same D image, impossible. Consequently any nonempty strict chain ends at the unique absent old H. There can be only one such chain, and its initial old type is precisely the absent new H'. Thus H'⊆H. If H'=H there is no strict chain at all; this empty-chain case must be distinguished.

Assume an actual strict arrow P->Q. Suppose there were a triangular type Z strictly between P and Q. Since H is at the very end of the increasing chain and Q<=H, the strict intermediate Z is not the absent H, so its original label z exists. The unique chain cannot have Z as another strict-arrow source: it lies between two consecutive types P,Q of that increasing chain. Hence D(z)=O(z)=Z.

Let p be the source label of P->Q. The nested outgoing relation O(z)=Z strictly contains O(p)=P, which forces z before p in actual x-order (otherwise prescribed-first-edge rank separation from p into z would require an impossible cell of O(p) minus O(z)). However D(z)=Z strictly lies inside D(p)=Q. Rotation-complement reverses inclusion, so I_N(p) strictly lies inside I_N(z). The actual edge z->p would require a cell of I_N(p) minus I_N(z) by prescribed-last-edge rank separation, impossible.

Therefore every nonempty transport arrow is a cover of its ideal lattice: it adds exactly one cell. If two nested two-column ideals differ by two or more cells, adding an inclusion-minimal one of the extra cells would already produce an intermediate ideal, so there is no larger cover step. Thus the unique real transport chain is a saturated sequence of firstheight increments H and secondheight increments V.

## 2. The forbidden horizontal-to-vertical turn away from the diagonal

Suppose three consecutive types of this chain are

    P=(i,j) -> Q=(i+1,j) -> U=(i+1,j+1).

The first step adds one first-column cell, the second adds one second-column cell. Both P and Q are actual original occupied types, even if U is the final absent old H. Denote their labels by p,q. Their outgoing types force actual q before p. The single-cell outgoing difference O(q) minus O(p) is (1,i+1). Consequently the actual first-edge outgoing cap rank on q->p is i+1 (cup rank one).

Their D types are Q and U respectively. Thus

    I_N(p)=(B-j, B-i-1),
    I_N(q)=(B-j-1, B-i-1).

The single-cell incoming difference I_N(p) minus I_N(q) is (1,B-j). Consequently the prescribed incoming cap rank on the very same actual edge q->p is B-j (cup rank one).

Concatenate the actual incoming cap whose last edge is q->p and the actual outgoing cap whose first edge is q->p. They share exactly this edge, its labels in the same order, with all other prefix/suffix labels respectively strictly before q and after p. Their strict decreasing cap slopes therefore concatenate into a true ordinary cap of

    (B-j)+(i+1)-1 = B+i-j

edges. This violates the true N bound B unless i=j. Thus a horizontal-then-vertical chain turn is possible only when the horizontal step starts on the diagonal i=j.

## 3. Normal form

Every nonempty transport chain consequently has the following shape: it may first move vertically at its initial firstheight until it reaches the diagonal or stops choosing vertical steps. Along the diagonal it may take successive horizontal-vertical pairs, each pair returning to the diagonal. Once it takes a horizontal step starting off the diagonal (including an additional horizontal step after leaving the diagonal by H), no subsequent vertical step is possible. It may then finish by horizontal steps. This statement is a necessary normal form, not a claim all such words are realizable.

Indeed if a vertical step ever follows one or more horizontal steps, the immediately preceding horizontal step must have started on the diagonal by §2. A horizontal run starting off-diagonal never returns to the diagonal without a vertical step, and a second consecutive horizontal from an initial diagonal excursion starts off-diagonal. This proves the stated restriction.

As a check, when the missing H=(a,k) is positive non-diagonal and T_a has no maximal incoming rank, the transport of any shifted lower one-column labels would have to travel horizontally along secondheight zero, through T_a, and eventually take a vertical step to reach H. That horizontal-to-vertical change would start off-diagonal (unless a=1,k=0, outside this positive non-diagonal case). Thus the normal form is consistent with the independent same-edge no-shift theorem one-hole-positive-nondiagonal-no-onecolumn-shift.md.

## 4. Application to the earlier two canonical incoming gates (nonempty chain)

In the interior hole case 0<k<a<B, if all T labels attain maximal incoming rank then the absent D type H' is positive. If H' is different from H and its firstheight alpha equals k, the chain must first reach secondheight k at firstheight k (a horizontal before that would be off-diagonal and forbid the necessary subsequent vertical step). Thereafter it travels horizontally along secondheight k. If beta=k, the chain is directly horizontal because its final secondheight is k. In either case there is a final horizontal arrow from V=(a-1,k) to H.

In the range a-k>=2, this yields the earlier proposed real detour: Y=(a,k-1) and Z=(a,k+1) are fixed types (not on the stated chain), while D_N(V)=H. The incoming ideals give I_N(V)=(B-k,B-a) strictly inside I_N(Y)=(B-k+1,B-a); hence V actually precedes Y. Also Z actually precedes V by its strictly bigger outgoing ideal. The Z->V prescribed incoming cap rank is B-k (singleton first-column difference); its outgoing difference is (1,a),(2,k+1). If its prescribed outgoing cap length were a (cup rank one), the same-edge concatenation would give B+a-k-1>B. Hence its outgoing rank is two. V->Y has outgoing rank two as well (singleton second-column cell (2,k)). Thus the path from A_a horizontally to (a,a), vertically to Z, then V,Y and vertically to T_a is a true maximal N cap of B edges with fully ranked source A_a.

This specific transport-based detour requires a **nonempty** chain. The case H'=H is not treated as if it had a final horizontal arrow. It is resolved, for the interior positive non-diagonal missing-type source-recovery objective, by the separate four-cell actual detour theorem one-hole-four-cell-actual-detour-and-delta3-interior-closure.md, which uses only actual x comparisons and genuine diagonal edge ranks. The present normal form is independent and does not assume or assert further general closure from the empty-chain case.