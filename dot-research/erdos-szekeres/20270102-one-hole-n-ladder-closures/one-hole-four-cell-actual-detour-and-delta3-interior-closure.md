# Four actual cells around an interior hole: recovery of one of the two canonical sources

This is a local real cap construction and a complete arbitrary-b high-W delta=3 subfamily result. It supersedes the earlier two incoming-segment recovery gates for this interior missing-type range. It does not assume a nontrivial rank transport chain: the fully fixed O_N=D_N case is covered too.

Let B=b-1, and let the actual smaller N stock have exactly one absent ordinary outgoing type H=(a,k) in its triangular lattice. Assume

    0 < k < a < B.

Write existing N labels by their actual outgoing types, A_d=(B,d) and T_d=(d,0). An actual edge from a type P to Q with O(P) strictly containing O(Q) has the corresponding increasing x-order. Its prescribed outgoing cup and cap rank is an actual cell of O(P) minus O(Q). Along any candidate path, nondecreasing prescribed outgoing cup ranks ensure every actual consecutive turn is cap, because a cup would increase the preceding edge's witnessed outgoing cup rank by at least one over that of the next edge.

The ordinary canonical path A_d→T_d has B edges: first shrink firstheight at fixed secondheight d, then shrink secondheight down to zero. The two canonical paths damaged by H are precisely d=k (its horizontal segment) and d=a (its vertical segment).

## 1. Four-cell detour theorem

The four distinct actual existing cells around H are

    X=(a+1,k), Z=(a,k+1), V=(a-1,k), Y=(a,k-1).

All exist for the stated interior positive non-diagonal hole, also when a=k+1. Nested type orders imply both X and Z precede both V and Y; only the within-pair x-orders are unspecified. We prove at least one of the two actual maximum paths A_k→T_k and A_a→T_a can be recovered with its own original canonical source (not the one-short alternate).

**Case 1: X precedes Z.** The edge X->Z loses just first-column cell (1,a+1), so its prescribed outgoing cup rank is one. Use the actual path

    A_k,...,X,Z,(a-1,k+1),...,(k+1,k+1),(k,k),...,(k,0)=T_k.

All horizontal edges, including X->Z, have rank one. The single diagonal edge (k+1,k+1)->(k,k) has rank one or two, and the final vertical edges rank two. All are real increasing x edges. This gives B-a-1+1+(a-k-1)+1+k=B edges, with empty ranges interpreted in the natural way. Thus all actual turns are cap.

**Case 2: V precedes Y.** The edge V->Y loses just second-column cell (2,k), so its prescribed cup rank is two. Use

    A_a,...,(a,a),(a-1,a-1),...,(a-1,k)=V,Y,(a,k-2),...,(a,0)=T_a.

The horizontal prefix has rank one, the diagonal (a,a)->(a-1,a-1) rank one or two, and the remaining actual vertical edges together with V->Y rank two. Hence every turn is cap. The length is B-a+1+(a-1-k)+1+(k-1)=B. This case also covers a=k+1 when the first vertical segment is empty.

Otherwise the actual order is Z<X<Y<V (the upper pair and lower pair in the opposite orders to Cases 1 and 2). The nested edge X->Y loses cells (1,a+1) and (2,k), so its prescribed cup rank is either one or two.

**Case 3: that actual rank is one.** The edge Y->V in this actual order loses just first-column cell (1,a), so it is also rank one. Take

    A_k,...,X,Y,V,(a-2,k),...,(k,k),...,(k,0)=T_k.

Before the final vertical segment all edge ranks are one; after it they are two. The length is B-a-1+2+(a-1-k)+k=B. Thus this is a genuine maximal cap with source A_k.

**Case 4: that actual rank is two.** The actual edge Z->X loses just second-column cell (2,k+1), and hence has rank two. Take

    A_a,...,(a,a),...,(a,k+1)=Z,X,Y,(a,k-2),...,(a,0)=T_a.

Its horizontal rank-one prefix is followed by all rank-two vertical and detour edges. The length is B-a+(a-k-1)+2+(k-1)=B. Thus all turns are genuine cap.

Every path strictly follows actual increasing x, contains only existing types, avoids H and uses no label twice. This completes all possible comparisons and the one two-valued actual edge rank. Since a<B, no source-row A type is missing. The complete actual source-row chain gives incoming N rank at least B-k at A_k and B-a at A_a. Therefore the recovered path has exactly the sufficient original source rank for the corresponding matched R_k or R_a target, if its true append turn is feasible. Unlike the earlier diagonal gate, this guarantees one of the two fully ranked canonical sources rather than a one-short recovery of T_a or unspecified terminal.

## 2. Complete high-W delta=3 interior k>=2 subfamily

Use the original true signed high-W overage at delta=3, arbitrary b,K, and positive hybrid low deficiency d2=1, with missing N type satisfying

    2 <= k < a < B.

No assumptions are made about the completeness of the first high row or where the high gaps occur. In this range the previous non-diagonal no-onecolumn-shift theorem fixes D_N(T_d)=(d,0) for every good d!=a. Thus their original incoming c equals b, original incoming secondheight >=B-d, and actual positive height <=d+1. Since k>=2 all one-column T and Q_i=(i,1) labels exist, and the full N ladder T_B,...,T0 is a real Bcap, even if T_a itself is not maximal incoming.

For a matched complete R_h, apart from the exceptional h=k,a,a+1, we recall the two actual ordinary append cases, using these stronger fixed rank bounds:

* If h=0, the canonical horizontal A0→...→T0 exists and its source rank is >=B; the last T1->T0 edge supports incomingcup2 (both are good since a>k>=2), so any following turn into R0 is cap. R0 must follow T0 by reverse-rank and zero-height constraints.
* For h>=1, if T_(h-1) precedes R_h and is good, choose its maximal N cap of source rank >=B-h from the earlier localization. Its append succeeds if the edge C. If B, the actual h_P(T_(h-1))<=h implies it cannot turn cap into the true h-edge positive cap from R_h (else height >=h+1). Thus its outgoing cup rank is two and every preceding turn must cap. Hence it appends the genuine N witness.
* Otherwise T_h precedes R_h, which precedes T_(h-1). The entire actual B ladder from R_h through T_(h-1),...,T0 has length h. If T_h is good, I_P(T_h).second>=B-h. Any failure to append a maximal N cap to T_h into R_h would certify its final edge supports incomingcup2 of prescribed incoming cap length >=B-h+1 (actual incoming-rank separation). Append the h-edge ladder to that witnessing incoming cap (incomingcup2 guarantees the join); this gives length >=B+1=b ending original N T0, impossible. Thus every actual maximal N cap to T_h appends. Its canonical source has rank >=B-h unless h=k's horizontal hole, or h=a's exceptional label.

The listed actual prefixes yield a qualifying source whenever stated; appending the actual high column gives the genuine high-W anchor contradiction. There is no appeal to an ordinary outgoing rank as an actual positive rank.

The previous adjacent-height insertion argument (one-hole-full-ladder-insertion-and-adjacent-height-pair.md) works throughout this range, including near-diagonal a-k=1: it uses only the fixed good-index height bound at T_(a-1), and good T_(a+1)'s actual canonical source, plus the two-real-R-label insertion replacing T_a in the actual B ladder. It shows the potential problematic matched heights a and a+1 cannot both occur. It does not require a rank statement for T_a.

Now apply §1. If A_k→T_k is recovered, the saturated second-append case above works at h=k with its fully ranked source; the first-append case was already available. Thus k is excluded, leaving at most one of a, a+1.

If A_a→T_a is recovered, T_a attains maximal N incoming rank B and all one-column dual types consequently are fixed, including its own. Its actual full-stock positive height is at most a+1, and its true source rank is at least B-a. Therefore the same two append cases exclude h=a and h=a+1, leaving only k as at most one possible matched complete height.

In either branch there is at most one matched complete ordinary R height.

For delta=3 and high W, the earlier full-ordinary-R and d2=0 theorems already exclude the cases with zero or two missing ordinary R heights. The remaining case here has exactly one missing ordinary R height and d2=1. Overfill requires at least three complete ordinary high columns (f+1>delta), and at most one of these lacks an actual low R match. Thus at least two matched complete heights must exist, contrary to the result just proved.

This **fully excludes the arbitrary-b, arbitrary-K original high-W delta=3 subfamily with the single ordinary N hole 2<=k<a<B**, whether W lies in the first or a later high row, and independently of the arrangement and multiplicity of high gaps. It includes the previous zero-chain and near-diagonal positive interior cases. No external interweaving theorem is used. It does not close other N missing-type classes, other anchor configurations, or the full original signed sector.

## 3. Boundary remarks

The four-cell detour theorem itself applies also k=1. The above counting composition still applies when k=1 if its actual one-column ladder is all positive (for example when T_a attains maximal incoming rank, which makes the sole doubtful T_a->T_(a-1) edge a same-incoming-row positive edge). When Q_a is absent and T_a nonmaximal, that edge may require a separate argument, so no unconditional k=1 closure is asserted. Top-source-row a=B lacks X and has different source-rank behavior. Diagonal k=a or missing one-column k=0 also require distinct treatment.