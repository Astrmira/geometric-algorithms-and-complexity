# General cup budget A: exact rank-restoration law on any rectangular ideal lattice

This is a genuine arbitrary ordinary cup-budget extension of the sharp fixed-b,d2 incoming rank theorem. It concerns rank restoration under removing labels above a low cap-rank cutoff. It is not an unconditional cardinality theorem for the original signed sector. The upper proof requires no signed restrictions and no geometric angle hypothesis beyond the ordinary cup budget.

## 1. Statement

Fix integers A>=2, B>=1. Let P be a nonempty actual plane GP stock of distinct x projections with ordinary cup edge length at most A. Define N={v:c_P(v)<=B+1} by actual original ordinary incoming cap cardinality. The incoming ordinary ideals on N (both its own and the full original P ideals) lie in the rectangular A-column, B-height Ferrers lattice, of size

    M_A = binom(A+B,A).

For a label w in N its gain is the difference of the firstheight of its full P incoming ideal and its N incoming ideal. Set d=M_A-|N| and Dmax_A=M_A-(B+2).

For each fixed A,B,d, 0<=d<M_A, the maximum possible gain is exactly

    0                                                        if d>Dmax_A,
    min(B-1, floor((sqrt(8d+9)-3)/2))                         if d<=Dmax_A.

Moreover the attaining stocks can be chosen rational, or integers after positive coordinate rescaling, with distinct x/y, negative-only cup edge length <=1, rotated (-y,x) cup budget <=b=B+1, and true convex-position cardinality <=K for every K>=b+A. Thus the stronger signed upper-budget version has the same exact gain law. These are given upper budgets on ordinary cup A and rotated cup b, not a requirement to attain ordinary cup A exactly.

If one additionally requires **actual rotated cup maximum exactly b and actual true convex maximum exactly K>=b+A**, the feasible d range is precisely 0<=d<=Dmax_A+1, and the same gain formula holds on this domain (zero at its final endpoint).

For A=2 this specializes to the earlier fixed-b,d2 law: Dmax_A=(B-1)(B+2)/2, the min with B-1 is then redundant on d<=Dmax_A. For A>2 it is essential. The deficiency here is in the A-column ordinary N incoming ideal lattice; it is not an undeclared extension of the original hybrid two-column census.

## 2. General upper bound, causality independent of A

The interval-volume ordered transport theorem applies to the actual incoming maps I_N subset I_P on N in this common lattice. Actual incoming rank separation gives injectivity and the same strict nested-type order for both maps.

Suppose w gains r>0. Choose a genuine newly longer maximum cap in P to w, find its last external-to-N reentry, and then the first N-tail vertex u at which the selected cap prefix length exceeds its old maximum N cap rank by at least r. Such a vertex exists because w has that excess.

If u is the reentry, its entering edge reverses original incoming c, hence cannot universally append: it supports an actual incoming two-edge cup. Otherwise let v be the preceding N vertex. If the actual edge v->u universally appended in N, the old maximum N cap length would increase by at least one across it, so the selected prefix excess could not increase from <r to >=r. Hence this actual edge also supports an incoming two-edge cup, now already in N. In either case the selected original prefix certifies an increase of at least r in BOTH the first and the second incoming heights at u. This uses only cup rank at least two and does not require a two-edge cup to be globally maximum, or no-four-cup.

Between the old and new ideals of that mixed arrow lie all ideals obtained by adding increments (x,y) to the first two heights with 0<=y<=x<=r, leaving heights 3,...,A unchanged. Every such ideal is valid because the original heights are weakly decreasing. There are (r+1)(r+2)/2 such ideals including the starting one. The abstract ordered interval-volume theorem limits the full inclusive old/new interval to d+1. Hence r(r+3)/2<=d, giving the square-root upper bound for every A>=2.

A positive gain requires at least one external label before w. The first external label in the whole stock has a genuine cap of at least B+1 edges ending it, hence at least B+1 prior N vertices. The later w is a further N vertex. Thus |N|>=B+2, forcing d<=Dmax_A. Also I_N(w).first>=1 (there is an earlier N label), while I_P(w).first<=B, so r<=B-1. This proves the full upper formula, including the extreme zero phase.

## 3. Full positive extremal stock in any ordinary cup/cap rectangle

For reference we give the classical elementary Pascal construction used in the extension. For integer budgets (p,q) of ordinary cup and cap edge lengths, respectively, there is a true GP all-positive stock of exactly binom(p+q,p) points satisfying those two budgets.

If p=0 or q=0 use a singleton. Otherwise use a left block with budgets (p-1,q) and a right block with (p,q-1). Horizontally separate them and vertically translate the right sufficiently far up so every cross slope is positive and exceeds every internal slope in either block. All left,left,right triples are strict cups, and all left,right,right triples strict caps. Hence a mixed cup uses at most one right point appended to an actual left cup of at most p-1 edges; a mixed cap uses at most one left point prepended to an actual right cap of at most q-1 edges. Internal chains already satisfy their bounds. The mixed triple signs are strict, and the recursive blocks are strictly increasing in x and y. This proves valid GP and the exact binomial cardinality by Pascal's identity.

The ordinary maximum cup p and cap q are attained for positive p,q: append one right point to an attained left maximum cup, or prepend one left point to an attained right maxcap, with the base singleton handling zero. Rational or integer placement of all blocks is possible because only finitely many cross slopes must exceed fixed finite internal slopes. In particular the attained cap is also entirely positive.

## 4. Exact extension A -> A+1 without changing any old incoming ideal

Let P be an existing stock with ordinary cup bound A and cap bound b=B+1, pure positive cap bound B, negative-only cup bound one. Take an arbitrary subset Q of the full positive extremal stock of §3 for budgets (A+1,B-1). Append Q after all old P labels in x. Translate it high enough in y that every P-Q cross slope is positive and exceeds every internal slope in either P or Q.

Then every P,P,Q triple is a strict cup; every P,Q,Q triple a strict cap. Any mixed cup uses at most one right Q vertex, so has at most A+1 edges. Any mixed cap uses at most one left P vertex, so has at most 1+(B-1)=B edges. Old chains are unchanged and internal Q caps have at most B-1 edges. Thus the overall cap bound b remains, and every actual Q label has original incoming cap length at most B and belongs to the new N. All old incoming ideals remain exactly the same (Q is entirely later), including in N because the added N labels are later. Old N membership is unchanged. Cross and Q edges are positive, so neither a new negative edge nor a negative-only cup is introduced; mixed positive caps have at most B edges. Consequently the signed rotated cup bound b follows as before by decomposition into a reversed B cap and at most one negative original edge.

The maximal size of the appended Q is

    binom(A+B,A+1)
       = binom(A+B+1,A+1)-binom(A+B,A)
       = M_(A+1)-M_A.

Choosing a full Q increases |N| by precisely this lattice capacity increment, preserving d. Choosing a smaller subset increases the new deficiency by the number of omitted Q points (including the possibility of an empty appended set). In either case every old actual gain is preserved, as are any attained old pure-positive and ordinary cap heights. The new true convex bound is at most b+(A+1) by combining its actual upper and lower chain maxima.

This is a genuinely rectangular-budget operation, not a modification or relaxation of the original rank constraints.

## 5. Exact sharpness for every A,B,d

Suppose d<=Dmax_A and let r be the positive predicted answer, capped at B-1 as in §1.

* When r<B-1, its defining square-root value gives theta(r)<=d<theta(r+1), where theta(t)=t(t+3)/2. In particular d<theta(B-1)=Dmax_2. The independent fixed-b-deficiency-exact-firstheight-gain-law.md gives an actual A=2 stock at this very B,d with gain r, ordinary cap bound b, pure-positive cap bound B, negative-only cup bound one, and attaining both cap maxima. Apply the full extension of §4 repeatedly up to the desired A. It preserves d and the gain r.
* When r=B-1>0, start from the sharp A=2 threshold stock at fixed B and d0=theta(B-1), with gain B-1. Its N size is B+2. We need to increase N size to M_A-d, which lies between B+2 and B+2+(M_A-M_2) because d0<=d<=Dmax_A. Across the successive §4 extensions choose Q subsets whose total number of actual added labels is exactly M_A-d-(B+2). This is possible because the sum of the full bank sizes telescopes to M_A-M_2, and every intermediate bank can supply any number of labels between zero and its capacity. Each old target gain is preserved. This covers the larger rectangular deficiency range in which the square-root upper bound is capped by B-1.
* If the predicted maximum is zero (including B=1 or d>Dmax_A), take the full positive stock for ordinary budgets (A,B) of §3 and any subset of exactly M_A-d>=1 points. Its actual maxcap stays <=B, so the whole stock is N, all gains are zero, and every signed bound is inherited. Its true convex maximum is at most B+A<=b+A.

Every positive-branch stock retains the exact positive cap length B and ordinary cap length b from its A=2 starting family; its true convex bound is at most b+A. Thus all attainability statements also hold under the additional signed upper bounds with K>=b+A.

## 6. Exact rotated b and exact true convex K

If d>Dmax_A+1, then |N|<B+1. The earliest-external cap argument implies there can be no external label at all, hence P=N has too few points to realize a rotated cup of b edges. This proves infeasibility under exact angle saturation.

For d<=Dmax_A+1, attain the exact gain as above. In a positive-gain case the stock has attained positive cap B and ordinary cap b. In a zero-gain case with this feasible range, its desired N size is at least B+1; choose the subset of the full positive (A,B) stock to retain an attained B-edge cap. Then it has both ordinary and positive cap maximum B.

Append one point Q after every old x and strictly below every old y and every extrapolated line of an old pair at x(Q). Every new triple ending Q is cap, so this preserves the ordinary cup bound A and negative-only cup bound one, the pure positive cap maximum B, and increases the ordinary maximum cap by exactly one. Its original incoming rank is now >B (the previous ordinary cap was already at least B), hence the new point is outside N and all old incoming ideals and membership stay unchanged. Reversing an old attained B-cap in rotated order and appending Q attains exactly b=B+1; there can be no larger rotated cup by the signed bound.

For any convex subset containing Q, the lower hull has no internal vertex: a lower cup with Q at the right extreme would contain a cup triple ending Q, all of which are strictly cap. Thus such a subset consists wholly of an upper ordinary cap and has at most the new ordinary maxcap cardinality. Append further terminal points with this same property until the ordinary maxcap cardinality is exactly the desired K>=b+A. The initial stock already has true convex maximum <=b+A<=K, and each successive terminal addition creates no larger set than its new cap maximum (at most K); the final maxcap itself attains K in convex position. Exact rotated b persists, all added points remain external, and the original fixed gain and deficiency never change.

This proves the exact-saturation feasibility and gain law in §1 for arbitrary A,B.

## 7. Independent native controls

The companion BigInt replay covers every d for A=2,3,4 and B=1,2,3, a total of 108 different actual stocks. It includes the extended rectangular range in which r=B-1 and d exceeds the two-column threshold limit. It checks all strict actual orientations, distinct x/y, full ordinary incoming firstheight gain via recomputed N, actual signed/rotated cup bounds, ordinary and pure-positive cap bounds, and the exact count of added N labels. All 97 A-extension slots retain every old original incoming pair exactly and place every new Q label in N. (An empty selected Q bank is a legitimate zero-addition extension.) It also checks the prior 9 prefix extensions when used.

For every feasible exact-saturation d in this control range it then adds sufficiently low terminals to actual ordinary cap cardinality K=b+A; every one of 243 terminal additions preserves all earlier incoming pairs, places the terminal outside N, and has strictly negative orientation with every old point pair. Final actual rotated b and firstheight gain are directly checked, and the actual true convex K follows by the upper-cap proof above. All controls pass. No finite enumeration substitutes for the arbitrary-parameter analytical construction.