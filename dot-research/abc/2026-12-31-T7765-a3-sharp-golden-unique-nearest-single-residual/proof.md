# A3: the golden-ratio constant is sharp with unique nearest neighbors

## Theorem and exact scope

For strict convex planar stocks in which every site has a unique nearest other site (in particular when all pair distances are distinct), if a feasible all-ordered-demand graph is F+ab, where F is the union of forced nearest-neighbor edges, then there is a plane solution of residual cost at most

    gamma |ab|,     gamma=sqrt((5−sqrt(5))/2)=2 sin(π/5).

Consequently the supremum of (C−W₀)/(U−W₀) for unique-nearest single-residual optima is exactly gamma. Sharpness is the true six-site all-distances-distinct family in the accompanying golden lower-bound packet. The arbitrary nearest-tie case is not asserted here; its upper bound remains sqrt(6sqrt(3)−9) until a separate proof. In particular the two-sided-witness subclass still has its separate exact 2/√3 constant.

## 1. Force-tree and one-sided witness geometry

If F+ab is already plane, the bound is immediate. Otherwise choose a forced crossing chord vt such that v is nearest to t. Rotate, translate, scale, and if necessary reflect so that a=(−1,0), b=(1,0), v=(p,h), t=(q,−k), p≥0, h,k>0. Put Q=|q|, E=1−p²−h². Squaring the witness comparisons gives

    2hk+2(|q|−pq)≤E.

Thus E>0 and v lies inside the diameter disk. The main chapter 19-length witness exchange implies that v serves every original ab-paid row at either endpoint. Such initial one- or two-source spokes can be shortened to admissible spokes by the visible-transfer argument from the earlier packets, with no branching at a fixed source and no increase in residual cost. Keep only truly needed endpoint bundles.

Write B=gamma²=(5−sqrt(5))/2 and p0=2−B=(sqrt(5)−1)/2. If |av|+|bv|≤2gamma, use v at both ends. Henceforth assume the contrary. The ellipse with foci ±1 gives h²>H_B=(B−1)(1−p²/B), E<E_B=2−B−p²/B. By the convex roof of the upper hull, the alternate t serves every original row at both endpoints whenever 2hk/(1−p)+q²+k²≤1 (the proof of this condition is in the prior convex-roof packet). More importantly for the argument below, if t fails a row at a or b we must have

    M_actual = 2hk/(1−p)+q²+k²−1 >0.

If it does not fail either endpoint, the previous one-sided geometric lemma supplies |at|+|bt|≤4/√3<2gamma, and we are done.

We will use **coarse** uniform inequalities in this remaining failure region:

    .26<p<.64, h²<.37, k<.48, Q<.02,
    M_b<.035, b=69/50, M_b=E_b/(1−p)+E_b²/(4H_b)−1.

They follow by an elementary rational continuum certificate supplied in verify.mjs, not a sample of stocks. Because B>b, h²>H_b and E<E_b. On each 1/10000 rational cell [l,u] of p∈[0,1], use E_b(l) and H_b(u) as upper/lower bounds; cells with E_b(l)≤0 are impossible. With H>0 and E>0, M decreases when h² increases. The integer audit proves M_b<.035 on all surviving cells, M_b≤0 for p outside [.26,.64], E_b/(2sqrt(H_b))<.48 on the possible cells, and that replacing h² by .37 makes the M expression negative throughout them. The witness inequality gives M_actual≤M_b−2Q+Q², and Q≤1/2 directly from the witness triangle. Thus Q<.02. Endpoints .26,.64 are excluded by the outside-cell inequality.

Define D=E−2hk−2(|q|−pq)≥0 and L=|vt|. We have

    L²=(1−Q)²+k²−D,
    D<(1−p)(M_b+Q²−2Q)<.035,
    L²>.9254+k².

The strict D bound follows from M_actual>0 and |q|−pq≥(1−p)Q. In particular

    |av|>|at|,   |bv|<L,   |at|+|bv|<2.10<2gamma.

For example |av|²>1.26², |at|²<1.02²+.48²=1.2708 and |bv|²<.74²+.37=.9176. If t serves every original a-row, choose at and bv (noncrossing spokes), whose combined cost is small enough. Thus only the case of an actual geometric failure at a remains.

## 2. The genuine nearest-neighbor condition forces an extra old edge

In the failure case above we claim **at∈F**. This is the key global step that cannot be replaced by a local four-point bound.

The forced set is a forest under unique nearest neighbors: orient each site to its chosen nearest site; a directed cycle of length ≥3 would force cyclic strictly decreasing lengths. Every undirected edge is one of these arrows. Moreover each edge is in every Euclidean MST by its originating singleton cut. If F is disconnected then F+ab being greedy navigating implies it connects exactly two components; ab is a bridge and the greedy bridge-cut theorem of the earlier packet makes ab the unique shortest complete-graph edge across this cut. F+ab is then contained in an MST, hence already plane. We are in the crossing case, so F is a connected tree.

Consider the ordered demand t→a. It is already served by F because t is not an endpoint of ab. Since |av|>|at|, some F-neighbor z≠v must improve it. If z=a, the claim holds. If z is above ab, then z chooses t as its unique nearest neighbor (t already chooses v). Their chord crosses ab if z's x is on the opposite arc; every upper vertex is on that arc. Hence t itself is an admissibility witness for ab and serves *all* original endpoint rows, contrary to the assumed failure. If z=b then |ba|=2>|ta|, impossible.

Only a lower vertex z=(X,−Y), Y>0, remains. Unique nearest neighbors again imply z chooses t, so

    |tz|≤|az|<|at|,      |tz|≥L.

These inequalities in fact cannot hold. Put A=1+q, R²=A²+k². If X≥q, the condition |az|<R yields Y<k, X−q<R−A<.118, so |tz|²<.014+k²<L². If X<q, write s=q−X. Convexity of the lower arc gives Y≤k(1−X)/(1−q)=k(1+s/(1−q)). (A line x=q crosses the lower arc just at t.) From |tz|≤|az|,

    2 A s ≤ A²−k²+2kY ≤ R²+2k² s/(1−q),
    s ≤ R²/[2(A−k²/(1−q))] < .86.

The last follows using A>.98, R²<1.2708, k²<.2304 and 1−q>.98. Therefore |Y−k|≤k and |tz|²<.86²+k²<L², contradiction. This proves at∈F.

If q>0, the b endpoint actually needs no residual edge. Remove vt from the F tree. The component of v contains b because |bv|<|vt| and F is an MST. The component of t contains a: otherwise ab stays inside the v component and every strictly progressing t→a path would have to traverse vt starting from t, which cannot improve. Thus vt lies on the unique F path from a to b. Since both p>0 and q>0, edge ba cannot improve b's demands to v or t. Each must start along the same first F-neighbor z of b on that unique path; the other F branches dead-end back at b and cannot give a strict greedy path. Consequently z improves both v and t. The strict bisector-improvement vertices of z at b form one interval in cyclic order after b. The arc between t and v going through a contains all vertices with x<0, by convexity and p,q>0. So F already serves all b-rows that ab could serve. A single av spoke (shorter than 2 by the diameter disk) suffices and can be shortened to a plane admissible edge. If q≤0, at∈F instead directly serves every a-row at a lower target with X>0: t is inside the unit disk and the halfplane-improvement expression (1+q)X−kY is positive for Y≤0. Lower rows therefore require no new a-spoke.

## 3. An actual failed upper target is a cheap replacement

There is an upper vertex w=(r,H), r>0, where t fails the originally ab-paid a-row. By |vt|≤|at|<|av| and |bt|<2, t improves the rows to v and b. Its improvement interval along the upper arc excludes w only before v. The upper convexity lines a-v and v-b imply 0<r≤p and H≤W(1−r), W=h/(1−p). Squared comparison |tw|≥|aw| gives

    2(1+q+kW)r≤M_actual<.035,

so r<.018. The point w itself improves **all** upper a-rows with X>0 when |bw|<2. For 0<X≤r, the convex hull contains the triangle a,w,b, hence the upper target satisfies Y≥H(1+X)/(1+r). Then the comparison linear form (1+r)X+HY exceeds (r²+H²−1)/2, since r<1. For r≤X≤1, use Y≥H(1−X)/(1−r); a linear function of X suffices to check the endpoints r and 1, the former direct and the latter equivalent to |bw|<2. For X>1, Y≥0 implies the same. The q≤0 case can thus use aw for all not-already-paid a-rows and bv for the b-rows. These initial two spokes do not cross: w is before v on the upper arc.

It remains to certify their total cost at **exactly gamma**, rather than the older roof constant.

First M_actual>0 implies M_B>0. The prior factorization of the nonnegative roof condition has numerator (p−B)² G(p), where

    G(p)=p³+(3−2B)p²+B(B−2)p+B(3B−4).
    G'(p)=3(p−B/3)(p−(B−2)).

The algebraic identity B²−5B+5=0 gives G(p0)=0, and G increases for p≥p0. Therefore p<p0.

Set J(p)=(1−p)²[4B/(2−p)²−1]. We claim h²<J(p). Write u=2−p∈(B,2], and evaluate M(p,x) with x=h² at x=J. Put W_J²=4B/u²−1 and U_J=2−4B(u−1)/u². The sign of M(p,J)=U_J+U_J²/(4W_J²)−1 is the sign of

    4(4B−u²)(u²−4Bu+4B)+(2u²−4Bu+4B)²
      =16B[(1+B)u²−6Bu+5B].

The roots are u=B and u=5/(1+B)>2. Hence M(p,J)≤0, while M(p,x) strictly decreases for E≥0. This proves the claim (if J≥1−p² it is immediate). In particular W²<4B/(2−p)²−1<3, so |bw|≤sqrt(1+W²)<2 as required. At the extreme r=0 the total mixed-spoke cost is

    sqrt(1+W²)+sqrt((1−p)²+h²)=(2−p)sqrt(1+W²)<2gamma.

If p≥.45, monotonicity of H_b/(1−p)² gives W²>1.05, so r<.018 implies (1+r)²+W²(1−r)²≤1+W². Thus the same strict cost bound applies to the real w.

For .26<p<.45, use h²<.37 and the triangle inequality to add at most r sqrt(1+W²)<.027 to that r=0 cost. Here W≤sqrt(.37)/.55<1.11. The square of the r=0 cost equals (1+c)²+h²(1+1/c)² for c=1−p∈[.55,.74]; bounding h² by .37, this convex function has its maximum at an endpoint and gives unperturbed cost <2.312. So the total is <2.339<2gamma. The two spokes aw,bv are cheap enough in all cases; shorten them to admissibility as previously justified. This finishes the upper proof.

## Independent verification and remaining ties

The verifier checks the entire coarse scalar region in 10,000 exact rational interval cells, and independently verifies the algebraic factorization and root identities in Q(sqrt(5)). A physical integer hull control checks the mixed geometry on 141,246 local convex stocks, 59,318 high witnesses, and 137 genuine a-failed targets; 411 upper rows and lower-descendant tests are exact. The actual generic all-demand stock stress control verifies 5,412 crossing single-edge feasible instances and their candidate repair rows; none of its randomly generated instances happened to exceed gamma before repair, so the analytic proof (not a claimed high-branch empirical frequency) carries that step. The companion golden six-site lower family makes the bound sharp by full continuum algebra.

Unique nearest neighbors were essential twice: the forced graph is a tree, and the extra neighbor z≠v of t must choose t, rather than tie as an outgoing t-nearest choice. It is not valid to assume ties can be perturbed away while retaining the old forced set and the one-residual property. A separate treatment may close the very small remaining arbitrary-tie interval.
