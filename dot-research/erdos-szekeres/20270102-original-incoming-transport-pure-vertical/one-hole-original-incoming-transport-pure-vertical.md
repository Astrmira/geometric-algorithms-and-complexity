# One missing incoming N type: restoring original higher rows changes only second heights, on a single vertical chain

This is an independent actual signed-sector rank theorem. It requires d2=1 but neither the high/low anchor nor an overage count. It is not the earlier ordinary outgoing-versus-incoming dual transport: both arrays here are actual incoming ideals of the same labels under two nested stocks.

Let P be the original strict GP stock with ordinary cup length at most two edges and C-only cup length at most one edge. Write c(v) for original incoming ordinary cap cardinality, b>=2, B=b-1, and N={v:c(v)<=b}. Assume |N|=binom(B+2,2)-1, as when positive hybrid deficiency d2=1. Thus both the actual ordinary N incoming ideals I_N and the full original P incoming ideals I_P restricted to N are injective in the same triangular lattice (i,j), 0<=j<=i<=B. The first coordinate is maximal actual incoming cap edge length; the second counts maximal such cap length with a final edge witnessing an incoming two-edge cup. Always I_N(p) is contained in I_P(p), since all N witnesses survive in P.

**Theorem.** Every label of N retains its first incoming height on restoring P. If any ideal changes, all changing I_N->I_P arrows form one saturated vertical chain (i,j)->(i,j+1) at a single fixed firstheight i. Both the original missing I_N type and the final missing I_P type lie on that row. In particular each changed label increases its secondheight by exactly one. If the two missing types agree, no label changes. 

## 1. Monotone transport and actual cover steps

Draw every strict arrow from the old type I_N(p) to the new type I_P(p). Injectivity of both families gives indegree and outdegree at most one. The arrows strictly increase inclusion, so there is no cycle. A strict arrow cannot land at a fixed old type (new injection). Therefore a nonempty chain ends at the unique missing old type, and there can be at most one strict chain. Its initial type is the missing new type.

Suppose one arrow P0->Q0 skips an intermediate lattice ideal Z. Since it lies below Q0, which lies on the increasing chain to the sole absent old type, Z is present in I_N. It cannot belong to another strict chain or to an intermediate chain node between consecutive P0,Q0. Thus its label z is fixed. The label p of P0->Q0 precedes z by strict incoming ideal inclusion I_N(p)<I_N(z). But the original I_P(z)=Z is strictly inside I_P(p)=Q0, forcing z to precede p. In both instances the order follows from the actual incoming-edge rank separation: the later endpoint must have a cell absent from the earlier endpoint's incoming ideal. Contradiction. Thus arrows are genuine one-cell covers, horizontal H (increase firstheight) or vertical V (increase secondheight).

## 2. A V followed by H is never possible

Suppose consecutive actual arrows are

    (i,j) -> (i,j+1) -> (i+1,j+1).

Denote by p,q the occupied labels of the first two types. In N, p precedes q, and the singleton incoming ideal difference of their actual edge p->q is the second-column cell (2,j+1). Thus its actual prescribed incoming cup length in N is two. This very witness remains in P: an ordinary cup entering p and continuing p->q is still present, and the global cup bound prevents any higher rank.

However the original ideals for these same labels are I_P(p)=(i,j+1) and I_P(q)=(i+1,j+1). Their actual edge's singleton difference is now the first-column cell (1,i+1), forcing prescribed incoming cup rank one in P. Contradiction.

For completeness an H followed by V,

    (i,j) -> (i+1,j) -> (i+1,j+1),

would likewise force the prescribed incoming cap rank of the actual edge p->q to drop from i+1 in N to j+1 in P, impossible if i>j. This second restriction alone is not needed for the theorem.

## 3. Earliest changing label cannot have horizontal arrow

All old types along the strict chain are strictly nested incoming ideals. Hence their actual labels occur in increasing x-order, and its first label w is the globally earliest changing N label.

Suppose its arrow were horizontal. Then its second incoming height is unchanged, but its firstheight increases. Take an actual maximum P cap ending w that is longer than any N cap ending w. It must contain at least one external label (not N). Let p be the last such external vertex, and u the next vertex in the cap; u lies in N, all remaining cap vertices are in N, and u<=w in x-order.

Because c(p)>b>=c(u), the actual edge p->u cannot be universally appending R: appending it to a maximal original cap ending p would contradict the original c(u). Hence this edge supports an actual incoming two-edge cup. In particular the prefix of the chosen cap ending u on that edge contributes to I_P(u).second.

If u=w, this entire longer cap has length at most I_P(w).second=I_N(w).second<=I_N(w).first, contradiction. Otherwise u<w, so no I_N->I_P change occurs at u. Replace the chosen prefix through u with an actual N cap ending u, of at least the same length, whose final edge supports an N incoming two-edge cup. Such a witness exists by the unchanged secondheight. Its final edge forces a cap turn into every later actual edge out of u: any cup turn would extend its two-edge incoming cup to a forbidden three-edge cup. Consequently it concatenates with the untouched original N suffix after u into an actual N cap ending w, of length at least the chosen larger P cap. This is again a contradiction. All prefix labels precede u and all untouched suffix labels follow u, so no repetition is introduced.

This proves the first arrow is vertical. Section 2 prohibits any later horizontal arrow (a first such arrow would follow a vertical one). All arrows therefore remain in one firstheight row and increase secondheight by exactly one, proving the theorem.

## 4. Application to an absent one-column outgoing type in N

Suppose also the sole missing ordinary outgoing N type is H=(a,0). The one-vacancy O_N-to-complement incoming D_N chain has all its types contained in H; thus it is entirely one-column. Every positive type O_N(v)=(i,j), j>0, is dual-fixed, so I_N(v)=(B-j,B-i). The missing D_N type is H'=(d,0) for some 0<=d<=a, including the possible empty-chain d=a. Therefore the missing actual I_N type is (B,B-d).

By the theorem, restoring P changes incoming ranks in at most the firstheight-B row. In particular **every positive outgoing N type retains its exact original incoming ideal**

    I_P(v)=I_N(v)=(B-j,B-i),  j>0.

Only actual one-column N labels can have increasing secondheight, and all such increases are by one along one consecutive interval of the actual original maximum-incoming row.

A useful further consequence: if an original R or high label p precedes a positive type v=(i,j), its original incoming secondheight is strictly less than B-i. Indeed I_P(p).first>=b>B>=I_P(v).first, hence the actual edge p->v must have incoming cup rank two and its rank cell in I_P(v) minus I_P(p) lies in the second column. This exact original-rank inequality needs no assumption about where higher rows occur in x-order.

The theorem does not say arbitrary ordinary incoming one-vacancy patterns are physically realizable, nor by itself settle the remaining early R placements for one-column outgoing holes. It is a geometric invariance of actual ranks, and entirely independent of lowering ordinary cap or true convex maxima after deletions.