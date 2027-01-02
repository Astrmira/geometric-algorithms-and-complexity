# A zero-slack single-chord stock with only B-B lower convex witnesses

This refutes another tempting strengthened existence assertion: an excess above F_b(K) need not furnish a convex (K+1)-gon with a C-B lower cup, even in the hard single-chord geometry and without a high non-wide fullheight anchor. In fact the stock below has no C-B cup anywhere and has just one top cap-rank endpoint. Thus it also refutes the proposed disjunction "interweaved B-laced pair or a C-B lower witness". It does not refute the desired true-convex upper theorem.

For every b>=2 take K=b+2 (zero slack), and M=F_b(K)=binomial(b+2,2).

## 1. Positive-slope Pascal stock

We recall the elementary physical B-only Pascal construction with cup edge bound a and cap edge bound d, denoted T(a,d), size binomial(a+d,a). If either parameter is zero take a singleton. Otherwise use a left copy of T(a,d-1) and a right copy of T(a-1,d), preserving all their internal positive slopes and placing the right copy strictly to the right and above the left so that every cross slope is positive and smaller than every internal edge slope of either copy. Such a rational placement exists by increasing horizontal separation with a fixed positive vertical gap. All mixed repeated-block triple signs are strict by these slope inequalities. Any cup crossing the join takes at most one point in the left before its right-cup suffix, and any cap takes a left-cap prefix plus at most one point in the right; thus the asserted budgets and Pascal count follow inductively. This is the usual actual low-slope Pascal construction, not an abstract edge table.

Take a left stock A=T(2,b-1) of size binomial(b+1,2), and let L be its first label. Take a right B-only strict cap of b+1 vertices with all internal slopes at least one; let U be its first label. Translate right to be above and sufficiently far right of A, with every cross slope below all internal slopes in A and right. This is exactly a full B-only Pascal stock of M labels, with ordinary cup length<=2 and Bcap max b.

Every old Bcap of b edges either is the entire right cap, or is a left Bcap of b-1 edges followed by one arbitrary right endpoint. No such cap can end in A, and any such cap ending U has its last predecessor in A other than L, because b>=2. All old fullheight cap sources are either in A or U itself; the remaining right labels have fewer than b outgoing Bcap edges.

## 2. An actual terminal point above all fullheight roots but below the next right label

Write
    
    rho = slope(L,U),
    rho_minus = max_{p in A, p != L} slope(p,U).

Every other left p is strictly above chord LU: its local slope from L is larger than every cross slope to U, so the triangle L,p,U is cap. Weighted chord averaging gives rho_minus<rho. Both are positive.

Choose rational m strictly between rho_minus and rho. Put a new rightmost label Z at an x coordinate just beyond the last right label, with y coordinate

    y(Z)=y(U)+m(x(Z)-x(U)).

By making the original horizontal separation of A and right sufficiently large, all cross slopes, and hence m, are as small as desired, so Z can lie strictly below the second right label while strictly above U. The same choice makes every slope from a left label to Z smaller than every internal slope in A.

All labels in A and U are below Z; all other right labels are above Z. All C edges in the entire new stock are precisely the edges from those later right labels to the terminal Z. Hence there is **no C-B cup anywhere**, and C-only cups of two edges are also impossible. Any ordinary lower cup vertex of any convex polygon in this stock necessarily belongs to a B-B lower cup.

The global minimum y label is L, first in x. It is wide: the low join to any two increasing right labels gives a Bcup2, or one may use its left cup witness. Indeed every label of A starts such a Bcup2, so there is more than one wide label.

The global lower hull is exactly the chord LZ. Every old left label other than L has first radial slope above rho, every later right label has radial slope above rho (their internal positive slopes from U exceed rho), and U itself has radial slope rho. But slope(L,Z) is a weighted average of rho and the strictly smaller slope(U,Z)=m, hence below all those old radial slopes. All other points are therefore strictly above the chord.

The construction is rational and has distinct projections. All old triples are GP by the strict low join. For triples including Z, the strict cup/cap comparisons used below determine their sign except in irrelevant unconstrained cases; choose the rational m in its open interval avoiding the finitely many exact collinearity and coordinate-equality values. No inequality used in the construction is endangered by that choice.

## 3. Exact sector and convex budgets

The pure Bcap maximum remains b. Any new longer Bcap would end at Z, so its penultimate p would lie in A or be U. No old b-edge Bcap ends in A. An old b-edge Bcap ending U has last predecessor in A other than L, with slope <=rho_minus<m. It therefore cannot append U->Z as a cap (the turn is cup). This excludes all pure Bcaps with b+1 edges.

Any actual fullheight source of a b-edge Bcap has no C outgoing. An old fullheight source belongs to A or U, all below Z. A newly created fullheight path ending Z also necessarily starts at a label below Z, and that label has no C successor (all old labels are increasing in y with x). Thus the rotated cup maximum stays <=b: a rotated cup combines a reversed original Bcap with at most one Ccup edge, and the full b-height starts cannot take the latter.

No new ordinary four-point cup can arise. It would have to end at Z. If its last edge is C, the preceding old B edge turns cap, impossible. If its last predecessor lies in A, the preceding edge of any old cup2 ending there is an internal left slope, greater than the edge to Z, making a cap turn. If its last predecessor is U, no old cup2 ends U: any two consecutive left labels followed by U form a strict cap by the low cross slopes. These cases exhaust all B edges into Z.

The ordinary cap max is exactly K=b+2: the entire right Bcap of b+1 vertices followed by the terminal C-edge to Z makes K vertices, and any new cap adds at most one label to an old cap of at most b+1 vertices.

The only caprank-K endpoint is Z itself, as all other labels precede Z and retain their old incoming cap rank <=b+1. Thus there is no pair of K-caps with different top endpoints, in particular no interweaved B-laced pair.

Finally an actual convex (K+1)-gon exists. Choose an actual left Bcap of b-1 edges whose source a differs from L. Such a left cap exists by the Pascal construction (its right recursive subblock is itself a pure Bcap of this length), or by full-grid rank saturation. Append the last right label v and then Z as a true cap (first joining slope low and then B-to-C cap), yielding b+2=K vertices from a to Z. U is not on that cap. Its strict triangle a,U,Z is a B-B cup because
    
    slope(a,U)<=rho_minus<m=slope(U,Z).

Adding U as the lower vertex gives K+1 convex vertices. Every convex (K+1)-gon here must have a B-B lower cup, since there are no C-B cups anywhere. No larger convex subset is possible from the ordinary cap and cup maxima.

The total size is M+1=F_b(K)+1. The unique non-wide fullheight b label is U: it is non-wide because the right block internally is cap and any edge from a later right label to Z is C; its edge to Z itself has no successor. It has caprank b+1 (old full Bcap ending U), hence is not high.

## Concrete b=2 control

For illustration, an explicit instance is

    left  (0,0), (1,1), (2,3);
    right (100,10), (101,12), (102,13);
    Z=(103,2057/200)=(103,10.285).

Here rho=1/10, rho_minus=1/11, slope(U,Z)=19/200=0.095. The K=4 upper cap (1,1),(2,3),(102,13),Z with lower vertex U=(100,10) is the actual convex 5-gon. Kcap endpoints all equal Z. No C-B cup exists because every decreasing-y edge terminates at Z.

## Scope

This is a negative result about two proposed witness refinements, not about the original true-convex upper bound. It shows that broadening the disproved B-laced-pair induction to the disjunction of such a pair or a C-B lower witness is still too narrow. A successful weak induction must also handle actual B-B lower convex witnesses.
