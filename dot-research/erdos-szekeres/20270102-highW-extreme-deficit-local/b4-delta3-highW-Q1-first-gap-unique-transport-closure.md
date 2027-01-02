# b4 delta3 high W, N missing Q1: sole highest-column gap in the first high row is excluded

This resolves the hardest remaining first-high-row-gap case using the exact backward rank transport and actual maxcap pivot. Keep the signed a=2,b=4,d<=1,K>=6 stock with true convex maximum<=K, |S|=12, R of size three, nine N labels, and sole absent ordinary N outgoing type Q1=(1,1). Suppose W is high and there is overage. By the high-gap localization theorem there is exactly one missing ordinary high cell, of height3, in a row r>=c(W). Here assume this gap is the first high row r=6. Then W c=6 (and K>=7, as high W cannot be top). All lower heights0,1,2 are complete, and height3 is present in every row 7,...,K.

Use the N labels A3,A2,A1,U=(3,0), Z=(2,2),Q2=(2,1),L2=(2,0),L1=(1,0),L0=(0,0). The source-row A3,A2,A1,U is a true cap, giving c(U)-1>=3, c(A2)-1>=1. The actual U,L2,L1,L0 and A2,Z,Q2,L2 each have three edges (all nested one-column cup ranks 1 for the former, ranks1,2,2 for the latter). Therefore U,L2,L0 each has actual **N** incoming cap rank three. The true A1,U,L2 cup and Q2,L2,L1/L0 cups give actual incoming cup2 on U->L2 and L2->L1/L0 respectively.

## 1. The subcase with no matched R0 is already impossible

If R0 absent, R ordinary heights3,2,1. L2 precedes R2: otherwise R3,R2,L2,L1,L0 would be a genuine four-edge cap ending in N (same-R L, then reverse-caprank positive L from nonwide R2, then the true L ladder), impossible. Also I_P(L0)=(3,t0), t0>=2 by the real U ladder and the two-edge cap U,L2,L0 sharing the final edge with Q2,L2,L0 cup.

If L0 precedes R2, its edge is R since t0>=I(R2).second<=2; append the U cap to L0, source rank3 qualifies at completed height2. Otherwise R2 precedes L0. If L2->R2 is R, append the genuine A2 cap to L2, source rank>=1 qualifies height2. If non-R, I(R2).second>I(L2).second>=1 (A1,U,L2 cup), so I(R2).second=2. Reverse R2->L0 then forces t0=3. R1 is later in the same R row, so I(R1).second=3. Equality of the second heights and smaller first forces L0 before R1 with R edge. Append U's cap to L0 and qualify at completed height1. All choices avoid W. Thus we may assume R0 matches (and completes).

## 2. Every maxcap to the first height3 high must start W, and has a short positive prefix

Let y be the unique height3 node at c=7. Choose any actual six-edge ordinary cap ending y and append the remaining complete height3 C column to get a genuine Kcap. W precedes y: a reverse y->W cannot C by caprank (7>6), nor B because nonwide y would prepend W's full Bcap. W therefore precedes and lies below the final height3 top. The ordinary fullheight lowercup threshold there is zero. Hence **every** actual maximal cap to y must start W; any other source or internal occurrence of W is contradicted by that threshold (an internal lower-cup triangle contradicts the cap itself). In particular such a W-origin actual cap exists.

Its first successor z cannot be low, by the proved high-fullheight first-successor rank gate applied to the extended Kcap. It must be an actual c=6 high of height at most2. Indeed if a distinct high before y had c>=7, its edge into y would have to be B (C appending violates rank7). A nonwide point of height<=2 cannot positively prepend height3, and no other height3 high precedes the first such node y (equal-height column order by increasing c). W is the only height4 exception and is the initial source. Thus z lies in row6 ordinary lower heights.

The positive prefix of the maxcap from W to y has length ell at least2 (since the first successor z is high and the pivot is low) and at most3 (the true remaining positive prefix from z has length<=h(z)<=2). The low positive-to-negative pivot t of the actual long cap has exact original c(t)=ell+1, and its C suffix increases c by exactly one at each step (maxcap-low-positive-pivot-and-exact-negative-rank-tail.md). In particular along that negative suffix is an actual low R label p of c=5, followed by a row6 high, then y.

The label p follows z. This reverse high-to-low edge z->p must be positive L, so h(p)<=h(z)-1<=1. The cap from W through p and on to y has the stated actual positive/negative path; every low negative-tail label from t through p must lose its original maximal incoming caprank upon deleting all high labels: otherwise replace the genuine original maximal prefix at that label by a low cap of the same length and keep the actual C suffix to y and the top, giving a W-avoiding Kcap at height3, forbidden by threshold zero.

Consequently p is a lost original R label after deleting all highs, with h(p)=0 or1. For every N label t' on the same low negative tail, its original maximal incoming cardinality also strictly decreases after deleting highs, and hence after restricting further to N.

## 3. Exact single-hole backward-transport structure

The low hybrid deficiency has d1=5-|R|=2 missing one-column height slots, hence d2=delta-d1=1 positive hole. Delete all highs and all R labels, leaving N. All strict positive-type enlargements from full D_P(n) to the complement of I_N(n) computed in [2]x[4] belong to a **single** increasing transport chain: a positive-type chain cannot end at the freed one-column R slots, and only one original positive hole exists. Moreover every arrow through occupied original types travels strictly backward in actual x-order by backward-geometric-order-of-deficiency-transport.md. This count is independent of the R point p being deleted in this particular transport; we need only the N labels' loss chain.

In the smaller [2]x[3] rectangle, ordinary N outgoing types O_N enlarge monotonically to the complement-rotated I_N. Every strict path ends at the single missing Q1=(1,1). Thus every type not contained in Q1 is fixed under this smaller duality. In particular

    I_N(Z)=(1,1), I_N(Q2)=(2,1),

and all four full first-height source types A3,A2,A1,U are dual-fixed. If the N label L1 loses its actual capmax down to <=2 edges in N relative to an original firstheight3, then its smaller dual enlargement has positive secondheight and must be exactly Q1 (the unique missing target above L1), so

    I_N(L1)=(2,2).

Also every original N source type A_i or U (ordinary firstheight3) precedes z in real order. Otherwise the high nonwide z, by a reverse-caprank positive L edge, would prepend that label's true three-edge N cap and yield a forbidden four-edge cap ending in N. All such source labels therefore precede the positive-prefix low labels following z.

## 4. ell=2: the only surviving low-tail possibility is n=L1

In this case the actual positive prefix is W,z,t with t low c=3. The edge z->t is reverse caprank and necessarily incomingcup2; its actual incoming cap length2 and the full firstheight2 imply I_P(t)=(2,2). Since t loses rank in N, I_N(t).first<2. It follows that t=Z: the fixed N incoming types of the other nonsource candidates Q2,L2,L0 have firstheight at least2; L1 has firstheight at least2 (its smaller dual can only be L1 or Q1); the full source types all precede z. Thus the first two low negative-tail labels are Z and some n of c=4.

The latter n also loses rank in N, so it is Q2 or L1 (L2,L0 retain firstheight3 via the displayed true N caps; sources precede z). If n=Q2, their original x-order is Z<Q2 with no intermediate N label: every source earlier than z, and each L follows Q2 by nesting. Both Z and Q2 strictly change type upon deletion of high/R; they must be consecutive in the single backward transport chain. This forces

    complement_[2]x[4](I_N(Q2)) = D_P(Z).

But the left side is (3,2) from I_N(Q2)=(2,1); the right is (2,2) from I_P(Z)=(2,2). Contradiction. Thus n=L1. The next negative successor is p at rank5, so L1->p is C.

## 5. ell=3: the low pivot must be L1

Now the actual positive prefix is W,z,u,t, with t low c=4 losing maximal incoming rank in N. If u were high, the reverse edge u->t would support incomingcup2 on an actual incoming cap of length three, giving I_P(t)=(3,3). This makes t the final N label L0 (no later N can have an incoming rank outside that ideal). But U,L2,L1,L0 is an actual maximal N cap, contradiction to rank loss. Therefore u is low; z->u supports incomingcup2 by reverse high-to-low c, and occurs as the last edge on the displayed actual two-edge prefix into u. Hence I_P(u).second>=2.

The pivot t must be Z,Q2,or L1: all N firstheight-three outgoing source types precede z, L2 and L0 retain maximal N incoming caps, and these are the remaining labels. It cannot be Z, because any nonsource N label other than Z follows Z by nested rank types, so u before Z after z is impossible. If t=Q2, necessarily u=Z, the only possible earlier nonsource N label after z. Both undergo strict type change: Q2 loses its first incoming height3 in N and Z loses at least its secondheight>=2 down to 1. Their adjacency among N labels after z forces D_P(Z)=complement_[2]x[4](I_N(Q2))=(3,2) by the unique backward chain. But I_P(Z).second>=2 forces D_P(Z).first<=2, contradiction.

Therefore t=L1. Its next negative-tail label is again p, so L1->p is C.

## 6. Final genuine low prefix, contradiction

In either ell case, L1 is a true low label with original c=4, and L1->p is C. Also L0 original c=4 by its retained maximal N incoming cap, and L1 precedes L0 by nesting. Therefore L1->L0 is B (a negative edge would append the original c=4 cap into L0 and contradict c(L0)=4). Thus y(L0)>y(L1)>y(p).

If L0 precedes p, its edge to p would be C. Append that edge to the true U,L2,L1,L0 N cap of length three; this gives an actual low maximal cap into p, contradicting its loss after deleting highs (and directly permits substituting the remaining C-tail to y). So p precedes L0. Its actual h<=1 cannot be zero, since an original R0 has no later low labels (positive successor violates h=0, negative violates c<=5). Hence p=R1.

L2 precedes L1 and therefore p. If its edge L2->p were R, the genuine A2,Z,Q2,L2 maximal N cap would append to p and contradict the same rank loss. Thus this edge supports actual incoming cup2. The reverse edge p->L0 also supports incomingcup2, as original caprank falls from5 to4. Now form the actual low chain

    U,L2,p,L0,R0.

Its consecutive three turns are cap because each preceding edge supports incoming cup2: U->L2 by A1 witness; L2->p by just-proved non-R; p->L0 by reverse ranks. Its real source U has incoming rank>=3, enough at completed height0. Append the actual high height0 column. The prefix avoids W, whose true fullheight lowercup argument gives the final convex contradiction.

This resolves the remaining Q1 missing case when the sole highest-column gap is the first high row. The proof relies on the exact pivot ranks, actual loss transport with one positive hole, and explicit order/witness constraints. It does not identify N full incoming ranks with original ones; their strict changes are essential. It does not claim other b or a different gap position here.