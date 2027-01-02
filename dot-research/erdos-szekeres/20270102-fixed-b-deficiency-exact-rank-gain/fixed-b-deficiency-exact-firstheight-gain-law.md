# Exact fixed-budget law for maximum original incoming firstheight gain at every positive deficiency

This completes the sharp square-root rank-change bound at every fixed parameter, not merely along the threshold examples. It is an ordinary signed geometric **rank restoration** theorem; it does not prove the original sector/Erdős–Szekeres cardinality conjecture.

## 1. Exact statement and parameter meaning

Fix an integer b>=2 as a GIVEN UPPER BUDGET on ordinary cups of the rotated (-y,x) observation, and put B=b-1. The original ordinary x cup budget is at most two edges, negative-only x cup budget at most one edge, and the true convex cardinality bound is K>=b+2. The constructed stocks obey these upper bounds; no additional requirement that the actual largest rotated cup attains b is asserted. In particular our sharp stocks may have actual rotated maximum b-1.

For any nonempty such actual GP stock P define c_P(v) as original incoming cap cardinality and N={v:c_P(v)<=b}. Its positive low deficiency is

    d = binom(B+2,2) - |N|.

This is exactly the earlier d2. The set N is nonempty (the first label always belongs to it), so its possible d range is 0,...,binom(B+2,2)-1. Let the gain of v in N be I_P(v).first-I_N(v).first, the difference of two true actual incoming cap edge ranks, not positive-only ranks.

Define

    Dmax = binom(B+2,2)-(B+2) = (B-1)(B+2)/2,
    theta(r) = r(r+3)/2.

Then the maximum possible gain over all actual P with this fixed b,d (and all v in N), for every given K>=b+2, is exactly

    g_b(d) = floor((sqrt(8d+9)-3)/2)    if 0<=d<=Dmax,
           = 0                         if Dmax<d<binom(B+2,2).

In particular this is not a monotone gain function throughout all deficiencies: sufficiently extreme low deficiency leaves too few N labels to realize any positive gain. For B=1, Dmax=0 and every gain is zero.

The prior interval-volume and causal mixed-gain proof gives the square-root upper bound at every d. We prove the extreme zero phase and exact attainability at each specified pair (b,d).

## 2. Why the extreme region necessarily has zero gain

If any v in N gains positive actual incoming cap rank, a true longer original cap ending v contains at least one external label (outside N). Let p be the first external label anywhere in the whole actual x-order of P. Since c_P(p)>b, a genuine cap ending p has at least b edges. Every predecessor vertex of that cap precedes the first external label, hence lies in N. There are at least b distinct such predecessor N labels.

Also v must occur after an external label (since its longer witnessed cap contains one), and hence after p. It is a different N label. Thus |N|>=b+1=B+2, which forces d<=Dmax.

More precisely if |N|<b, P cannot have an external label at all. If |N|=b, it may have external labels (e.g. b low cap vertices followed by a further genuine cap vertex), but every N label precedes the first such label and none can gain incoming rank. This distinguishes the zero-gain extreme from a vacuous assertion about an empty N.

## 3. Exact high-slope prefix extension

Let P be any finite actual rational stock obeying the signed upper bounds at parameter b=B+1, with ordinary cap bound <=b and pure positive ordinary cap bound <=B. Suppose we want the next parameter b'=b+1 (B'=B+1). Take a new prefix block A of m points, with 2<=m<=B+2. Give it increasing x and y and a strict ordinary cap order. Place every prefix point before every old point in x, with every prefix y below every old y. Make all cross slopes from A to P larger than every internal slope in both blocks.

This always has a rational placement: initially set a_i.x=x_min(P)-m-1+i, a_i.y=i(2m-i), i=0,...,m-1, and translate the prefix down by a sufficiently large rational T. Its internal slopes do not change; as T increases every cross slope increases without bound, and all such finitely many slopes meet the required strict inequalities simultaneously. All coordinates can remain distinct in both axes. If the old stock is integer, an integer T satisfying the strict inequalities also exists.

Every A,A,P triple is a strict cup; every A,P,P triple is a strict cap. This proves new GP, and no four-point cup: in a mixed four-sequence one of the two successive triples is a cap (internal A or A,P,P), unless the entire sequence belongs to an old block, which already satisfies the budget.

Any ordinary cap using both blocks has at most one A vertex, by the A,A,P cup property. Conversely an arbitrary one A vertex can prepend to any actual old cap, by A,P,P cap (or with no turn for a singleton). Hence for every old label v the first incoming rank increases **exactly one**.

The second incoming rank also increases exactly one. An incomingcup2 witness for an old internal edge in the enlarged stock cannot first appear using an earlier prefix label, since A,P,P is cap. Therefore old internal edges retain their old prescribed incoming cup ranks. Any old cap with a last edge supporting incomingcup2 prepends a prefix vertex, increasing its length by one; any longer new such cap ending on an old internal edge must lose at most one prefix vertex on deleting the prefix. If the old secondheight is zero, no old internal last edge can serve; a cross edge from the second (or any later) prefix vertex to v has an incomingcup2 witness A1,A2,v and length one. It cannot have a cap prefix with two A vertices. This gives the same exact +1 secondheight also in the zero case.

Every prefix label has ordinary incoming cap rank equal to the number of preceding prefix vertices, at most m-1<=B+1, hence lies in the new N gauge c<=b'=B+2. Every old label increases its cap cardinality by exactly one, so belongs to the new N if and only if it belonged to the old N. In particular

    N_new = A union N_old.

The identical strict cross-slope proof on this retained substock gives the same exact +1 in both actual incoming coordinates of every old N label within N. Thus every old actual gain is preserved. The new N size increases by m while its complete triangular lattice increases by B+2 slots, so the new positive deficiency is

    d_new = d_old + (B+2-m).

Finally all cross edges are positive, so the negative-only cup bound is inherited. Any positive cap mixing the blocks also uses at most one prefix vertex, so its height is at most B+1=B'; a positive cap wholly in the prefix also has at most m-1<=B+1 edges. The ordinary cap bound becomes at most b+1=b'. The rotated cup bound follows: in rotated increasing -y order a true cup has a reversed original positive cap as its initial (negative-rotated-slope) segment, followed by at most one original negative edge (the positive-rotated-slope segment corresponds to a negative-only ordinary cup). Thus total rotated cup length <=B'+1=b'. The true convex maximum is <=b'+2 by combining its upper cap and lower cup with common x extremes. All actual sector upper bounds are preserved at the new parameter.

For the sharp stocks below the actual rotated cup maximum is at most B' as well: the new prefix has no negative successor, and old labels retain their signed outgoing geometry, while every new positive cap has length <=B'. This stronger observation is not needed for the original upper-budget version of the law.

## 4. Attaining every nonzero branch value at fixed b,d

Suppose d<=Dmax and r=floor((sqrt(8d+9)-3)/2)>=1. Then

    theta(r)<=d<theta(r+1),
    e=d-theta(r) is an integer with 0<=e<=r+1.

The sharp physical family in sharp-square-root-original-firstheight-gain.md supplies a genuine integer stock at starting B0=r+1 (b0=r+2), with positive deficiency theta(r) and a retained label gaining r in both incoming heights. Its actual positive cap bound is B0, and ordinary cap bound b0, so it satisfies all prerequisites of §3.

Because d<=Dmax=theta(B-1), we have r<=B-1. If B=B0, then r=B-1 and necessarily d=theta(r), i.e. e=0. The original sharp family already has exactly the specified fixed b,d.

If B>B0, first perform the high-slope prefix extension with

    m=B0+2-e=r+3-e>=2.

This raises B by one and raises d by exactly e, preserving the gain r. At each remaining step up to the target B use the full prefix size m=B_current+2. These steps preserve d (already equal to the target) and preserve the same actual label's gain r. At the end all sector conditions hold for the fixed target b=B+1 and every K>=b+2. The previously proved upper bound prevents any label from gaining more.

Thus every individual positive branch value of the fixed-parameter law is genuinely attained, not just an infinite sequence of near-extremal b,d.

## 5. Attaining all zero branch values

For all pairs where the predicted maximum is zero, construct a full ordinary triangular stock of size binom(B+2,2) by a singleton at B=0 followed by successive full high-slope prefix extensions of size B_current+2. Without any external labels, this inductive construction has actual ordinary cap length <=B at the target, all edges positive, cup length <=2, and P=N. (The two-lattice rank shift is exactly that established in §3; for B=0 start is the trivial singleton and the induction's geometric construction is still defined.)

Now retain any subset of exactly binom(B+2,2)-d>=1 labels. Deletion cannot increase any true ordinary, signed, or rotated chain maximum or true convex maximum. All retained original incoming cap lengths remain <=B, so P=N for this substock, its deficiency is exactly d and every gain is zero.

This supplies all d in the nonempty range, including d=0 or 1 and all d>Dmax. The latter examples need not have outside points to attain the maximum zero; §2 specifies separately when any outside points could exist.

## 6. Exact independent small controls

The companion BigInt replay generates every admissible d at each B=1,...,6 (83 different actual stocks). It independently reconstructs original N by the actual incoming firstheight, computes the global maximum gain across all N labels, checks exact x/y distinctness and all triple determinants, the ordinary cup/cap, positive cap, negative cup, and actual rotated cup budgets. On the positive branch it also checks both incoming-coordinate gain values at the grown original terminal. Additionally each of 228 prefix extensions separately checks the exact +1 in both coordinates for **every old label** in the full stock and in the actual recomputed N substock, and the precise new N membership count. All controls pass. The theorem is the analytic arbitrary-parameter construction above, independent of this finite replay.

This result optimizes original firstheight gain under genuine fixed upper budgets, not under an extra requirement of exact saturation of the rotated bound or of K, and not under a point-count overage hypothesis.