# Sharp arbitrary-b convex bound with one internal ordinary low-grid vacancy

This is a genuine one-hole extension of saturated-low-sharp.md, using an explicit alternate cap path rather than assuming all missing types are independent. Scope: the low ordinary outgoing census has exactly one missing type (j,k) with 2<=k<=j<=b-1. It does not cover the other one-hole types yet.

## Statement and notation

Let P obey the usual actual a=2,b,d<=1 sector conditions, convex size bound K>=b+2, distinct projections, GP. Let c(p) be maximum ordinary cap cardinality ending p, S={p:c(p)<=b+1}, M=binomial(b+2,2).

Suppose |S|=M-1, and in the ordinary outgoing ideal census of S in [2]x[b] the unique absent type is

    D=(j,k), 2<=k<=j<=b-1.

Then

    |P| <= M+b(K-b-2).

No further assumptions on the full-stock wide labels or incoming rank occupancy are needed.

## 1. The present one-column ladder gives a genuine full-height anchor

As usual write L_d for ordinary low-stock type (d,0), 0<=d<=b; Q_d for ordinary type (d,1), d>=1; A_l for ordinary type (b,l), 0<=l<=b. All of these types are present, because the missing type has second height >=2 and first height <b.

For each d>=1, Q_d -> L_d -> L_{d-1} is a genuine cup: the first prescribed ordinary edge has exact cap rank 1 by its singleton difference (2,1), so a cap turn would extend it. Its last edge must be B because no C-only two-edge cup or B-C cup is possible. Thus L_b,...,L_0 is a true B cap of length b (each turn starting at L_d is cap in S by its one-column ordinary ideal). In particular every L_d has actual full-stock Bcap height at least d, and U=L_b has height exactly b.

The chain A_b,A_{b-1},...,A_0=U is an ordinary cap of length b inside S: nested types force this x-order, and every successive prescribed first-edge cup rank is 2 (only second-column cells removed), so every turn is forced cap. Hence c(U)=b+1.

Any full-stock point of ordinary incoming caprank b+1 is non-wide: if it had Bcup2, it would have no C incoming and its maximizing incoming cap would be all B of length b. The last edge would have to turn cup into every B successor to avoid Bcap >b, so extending with its Bcup2 produces a forbidden four-point cup.

Consequently U has full-stock B ideal (b,0). This type is unique (equal B ideals forbid B, and height b forbids C outgoing). Every high label is non-wide, since a wide label has prefix y-record property and therefore incoming cap cardinality <=b+1. It follows that all high labels have B ideals (h,0), 0<=h<=b-1, and every high c-row has at most one label per h.

Also U precedes and lies below every high label: if a high label preceded U, its edge into U could not be C because c(U) is lower, nor B because the non-wide high label could prepend to U's B cap of length b. Thus U is earlier, and its full Bcap height forbids C outgoing.

## 2. Alternative low cap prefix for every target except one

For d>=1, the usual low nested cap path

    (b,d), (b-1,d), ... , (d,d), (d,d-1), ... , (d,0)=L_d

has b edges whenever every type is present. The first phase has exact ordinary prescribed-first-edge cup rank 1; the second phase rank 2. Thus every turn is forced cap.

Only d=k or d=j could have D on this path.

For d=k<j we instead start at A_{d+1} and use the alternate nested cap path

    (b,d+1), (b-1,d+1), ... , (d+1,d+1),
    (d,d), (d,d-1), ... , (d,0).

It has b edges: the first-column shortening has b-d-1 edges; the double-column step from (d+1,d+1) to (d,d) has one edge; the final second-column shortening has d edges. The respective exact prescribed-first-edge cup maxima are 1, either 1 or 2, and 2. Hence the ranks stay nondecreasing and every turn is truly cap. Every label on this path is present: the only absent D has second height d and first height j>d, whereas the vertical phase has second height d+1 and the horizontal phase has first height d.

For d=0 use the path

    (b,1), (b-1,1), ... , (1,1), (0,0).

Its b edges have exact cup ranks 1 except the final edge whose max is 1 or 2. It avoids D because D has second height >=2.

Thus for every d in {0,...,b-1} except possibly j, we have a real low cap of length b ending L_d, starting from A_l with l<=d+1, and avoiding U. It follows c(L_d)=b+1. These b-1 labels together with U lie in the same low caprank row, hence their B ideals are actual non-wide one-column types with distinct heights. Since h(L_d)>=d and none of these heights is b (already uniquely occupied by U), the b-1 good targets cover b-1 distinct heights among 0,...,b-1.

## 3. Every good target's height excludes a complete high column

Let L_d be one of the b-1 good targets and h its actual full-stock Bcap height. Its chosen low cap prefix starts from A_l with l<=d+1<=h+1, avoids U and has b edges.

Suppose the high column of height h were complete, i.e. contained one label in every row c=b+2,...,K. Their equal outgoing B ideals (h,0) imply all their mutual edges are C, ordered by increasing c. The same holds for the edges from L_d to them, since equal B ideals forbid B and their higher c ranks force C direction out of L_d. Appending this C-chain to the low cap prefix creates a genuine K-cap avoiding U. Let q be its final high label.

A_l precedes U by nested type inclusion. If A_l is above U, then the actual triangle A_l,U,q is a C-B cup (U is below q). Adding U as lower vertex to the K-cap gives a convex (K+1)-gon.

If A_l is below U, then edge A_l->U is B. Because U starts a full-length b B cap, A_l must be wide (otherwise prepend it to U's cap and exceed b); it therefore has no C incoming. The entire chain A_b,...,A_l of source types is present (missing D has first height <b), and is an ordinary cap of length b-l by the constant prescribed cup rank 2 argument. Since it ends at wide A_l, its final edge is B and hence it is all B. If l=b this is the zero-edge path, and the simple global bound suffices; in the chosen paths actually l<=b-1.

The same prescribed-edge argument as in saturated-low-sharp.md now gives actual Bcap(A_l,U)<=l: choose the last edge a->A_l of this incoming B cap; the turn A_l,U,z (first successor on U's full B cap) must be cup, so a,A_l,U is cap to avoid four-point cup. Concatenate the incoming B cap of length b-l to any actual Bcap starting A_l->U, obtaining the bound.

Since q has height h and U is non-wide before and below q, prepend U to q's Bcap to obtain a cap of length h+1. If A_l,U,q were a cap, the prescribed first-edge cap length A_l->U would be >=h+2>l, impossible. Thus it too is a cup, again adding U as lower vertex to make K+1 convex vertices.

Therefore none of the b-1 distinct good heights can have a complete high column.

## 4. Count

There are b possible high heights (height b already uniquely occupied by U), and K-b-1 high rows. Every row/height slot holds at most one label. At least b-1 columns have a vacancy. Therefore high labels number at most

    b(K-b-1)-(b-1) = b(K-b-2)+1.

Together with |S|=M-1 this gives the claimed exact upper bound.

## Scope and method

The alternate source k+1 path is what prevents a single internal vacancy from simultaneously blocking both its naive row/column target witnesses. This is a concrete unit-deficiency compensation in the real geometry, not an abstract statement about an arbitrary missing graph.

It uses that all Q_d=(d,1) and all full-height source A_l are present, so that the B ladder and full anchor survive. A missing Q_d, a full-height source, or a one-column type requires a separate argument. Multiple missing types could block both a canonical path and its alternate or alter full-height anchor availability; no unrestricted Hall assertion is made here.
