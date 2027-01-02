# Sharp square-root law for original incoming firstheight gain under d2 missing positive types

This is a self-contained strong extension of the actual multiple-vacancy transport theory. It is a genuine sharp bound uniformly over the ordinary signed sector size, with explicit all-gain physical coordinates. It concerns restoring original outside-N labels and the original incoming ordinary cap rank of retained N labels. It is not a counting closure of the whole sector.

## Theorem

Let P be the actual planar signed sector with ordinary cup length <=2 edges and negative-only cup length <=1 edge. For b>=2, B=b-1, define N={v:c_P(v)<=b} using actual original ordinary incoming cap cardinality. Assume its two incoming ideal maps I_N and I_P|N occupy the triangular lattice 0<=j<=i<=B except d2 types, as holds with the original positive low deficiency d2.

For every retained label w let

    R(w) = I_P(w).first - I_N(w).first.

Then

    R(w)(R(w)+3)/2 <= d2,

or equivalently

    R(w) <= floor((sqrt(8*d2+9)-3)/2).

This optimal uniform bound is attained at every positive integer gain r with exactly the threshold number d2=r(r+3)/2, on actual strict general-position rational (indeed rescaled integer) stocks meeting the sector bounds for b=r+2, K=b+2.

## 1. Strong causal mixed-gain lemma

Suppose R(w)=r>0. Choose a real original maximum ordinary cap C ending w. It contains at least one outside-N vertex, since it is longer than any N cap ending w. Take its final outside-N vertex p and the next vertex v, which is in N. Every later vertex of C is in N.

For a vertex u of this final N tail, let ell(u) be the number of edges in the chosen actual cap prefix ending u. Its excess is

    E(u)=ell(u)-I_N(u).first.

At w this excess equals r. Choose the first vertex u along the final N tail with E(u)>=r.

If u=v is the first reentry, the actual entering edge p->u reverses original incoming c (p is outside N, u lies in N). It cannot universally append to original maxcaps ending p; hence it supports an actual incoming two-edge cup in P.

Otherwise let z be the actual predecessor of u on the final N tail (both z,u in N). If z->u universally appended within N, append it to a maximum N cap ending z, proving I_N(u).first>=I_N(z).first+1. Since the selected cap prefix also gains exactly one edge, this would give E(u)<=E(z)<r, contradiction. Thus this actual edge is not universally appending in N. It supports an actual incoming two-edge cup already within N, and that witness persists in P.

In either case the selected original cap prefix of length ell(u) ends with an actual incomingcup2 edge. Therefore both I_P(u).first and I_P(u).second are at least ell(u)>=I_N(u).first+r. Since I_N(u).second<=I_N(u).first, we obtain the much stronger causal conclusion

    I_P(u).first-I_N(u).first >= r,
    I_P(u).second-I_N(u).second >= r,

for a concrete actual u<=w. In particular every firstheight gain necessarily has a preceding-or-self **mixed** first-and-second gain, and one with at least as much gain in both coordinates. This argument uses an unchanged actual cap suffix, not hypothetical rank paths.

## 2. Interval-volume bound gives the square-root law

Apply the independent interval-volume theorem of multiple-vacancy-transport-interval-volume-and-rank-causality.md to the actual incoming arrow I_N(u)->I_P(u). If both coordinates gain at least r, that interval contains at least the (r+1)(r+2)/2 different triangular ideals obtained by adding increments (x,y) with 0<=y<=x<=r. Every such increment is valid even on the starting diagonal, and lies below the actual two-gain target. The theorem limits the inclusive interval size to d2+1. Hence

    d2 >= (r+1)(r+2)/2 -1 = r(r+3)/2.

This also gives a shorter independent proof that firstheight cannot increase at d2=1, and can increase by at most one at d2=2, even without the latter detailed chain classification. The two-vacancy V2 tail rigidity remains an independent stronger structural fact about actual arrow order.

## 3. Sharp physical family for every gain r>=1

Put B=r+1>=2 and b=B+1. Use the real points in this exact x-order:

    A_i=(i, i(2B+1-i)),                        i=0,...,B,
    H_j=(B+1+j/(100 B^4), 1+j(2B-j)/(4 B^2)), j=0,...,B-1,
    Z=(B+2,10 B^2+10).

There are 2B+2 points. All are rational and become integers upon separate positive coordinate scalings x by 100 B^4 and y by 4 B^2. This preserves true orientation, edge sign, and ordinary/signed sector orders.

The A-block is strictly positive and strictly concave, with consecutive slopes 2B,2B-2,...,2. The H-block is also strictly positive and strictly concave, with all its pair slopes at least 75 B^2 and 1<=H_j.y<1.25. Each A_i for i>=1 has y>=2B, strictly above every H label; A0 lies strictly below every H label.

The complete strict triple classification is as follows (ordered by the block sequence A,H,Z):

* AAA is cap by its strict concavity.
* AAH is cap: the earlier A-pair slope is positive and the subsequent A-H slope is negative.
* AAZ is cup: the extrapolation at x=B+2 of any A-pair line is at most B(B+1)+2B(B+2)=3B^2+5B<10B^2+10.
* AHH and AHZ are cup: any A-H slope is at most 1.25, whereas all H-H slopes are at least 75 B^2 and all H-Z slopes are greater than 10 B^2.
* HHH and HHZ are cap: H-block strict concavity, and every H-Z slope is less than 20 B^2, smaller than any H-H slope.

The lower H-Z bound follows from H.y<1.25 and x-gap<=1; its upper bound uses the x-gap >=1-(B-1)/(100B^4). Consequently every orientation is nonzero; the coordinates are strict distinct in both axes.

No four-point cup exists: a four-point sequence with two or more A labels and at least one H has an initial cap turn on AAH or AAA; a sequence of at least two H labels after a single A has its latter HHH or HHZ cap turn. Four A, H blocks, and the variants ending Z likewise follow the displayed triple table. Two-edge cups do occur, for example A0,A1,Z.

All negative edges are precisely A_i->H_j with i>=1. Each H has only positive later edges. Thus the negative-only cup length is one. The longest all-positive cap has B edges: the entire A block and the H block followed by Z each attain B, while any cap with an A label followed by two H-or-Z labels has a cup turn, and any cap combining at least two A and an H contains a negative edge. A mixed ordinary cap can use at most the full A block and one final H, attaining B+1=b edges. All other cap classes are shorter by the triple table. Therefore the rotated cup budget is at most B+1=b (indeed B, since A0 has no negative successor and the A_i with one have positive cap height at most B-1). The true convex cardinality is at most (b+1)+3-2=b+2=K, by the upper/lower chain decomposition of any convex subset with distinct x. The actual pure signed sector assumptions are satisfied.

Each H_j has original c=b+1=B+2, witnessed by the whole A cap followed by H_j. No A label has c>b. The terminal Z has original incoming firstheight B: the whole H block followed by Z has B edges, any cap using both blocks followed by Z is ruled out by AHZ or AHH cup turns, and a cap from the A block directly to Z has only one edge. The actual final edge of the H-Z cap supports an incomingcup2 by A0,H_(B-1),Z. Thus I_P(Z)=(B,B), and c_P(Z)=B+1=b, so Z belongs to N.

It follows that N consists exactly of the B+1 A labels and Z (B+2 labels). Since every AAZ triple is a cup, an actual N cap ending Z has at most one edge, and A0,A1,Z witnesses incomingcup2 on its final edge. Hence I_N(Z)=(1,1).

The firstheight gain is r=B-1 and

    d2=binom(B+2,2)-(B+2)
      =(B-1)(B+2)/2
      =r(r+3)/2.

This attains the exact bound, including its leading constant, for every positive gain on genuine ordinary signed geometry. No abstract rank word or perturbation is needed.

## 4. Small independent native controls

The companion exact replay uses only BigInt orientation and chain DP, verifying B=2,...,12. It reconstructs N by the original actual incoming firstheight (not its designated labels), checks both actual incoming coordinates at Z before/after, both ordinary chain bounds, signed negative and positive caps, and rotated cups directly in (-y,x) order. Every check passes. The analytic proof establishes all B, not only this control range. No claim is made that every greater d2 at fixed b attains the upper integer value, nor that the coordinate family is a sector cardinality counterexample.