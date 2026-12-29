# Universal 11/7 coefficient: physical single-M triangle centers and the two-zero special component

## Statement

For the original actual-plane signed low-contact old clique without direct old-old wires,

    c_2(t) <= floor((11t+6)/7),   t>=1.

This improves the previous analytic 8/5 and 5/3 coefficients. The key additional step is a physical classification of the face orbit containing precisely two short gaps, both matching reversals at isolated poles whose mates are centers of single-M clean triangles. We do not assume the upper is realizable.

## 1. Setup and previous protected-center count

Use a smallest paid-count counterexample to f(t)=floor((11t+6)/7). The t=1,2 bounds two and four are base cases. Since every one-unit increment is at least one and every two-unit increment at least three, the prior singleton (at least one pair / at most one old) and protected-double-center-plus-mate-singleton (at least two pairs / at most three old) conditional deletions preserve a violation. If all paid coordinates disappear, the original counterexample t>=3 has n>=6 and either deletion leaves more than one old, directly impossible. Thus the prior normalization applies with all old words individually irredundant of size exactly two, every sign feasible, and every counted protected center's actual matching mate isolated in the S support. Distinct actual protected centers consume distinct isolated mates. Write m for the old count, g=2t−m, L the number of isolated hidden poles, and c the number of genuine matching/S-skeleton connected components (not the number of components of the entire comparison graph). We have

    F=t−g+2c
    R_short=2g−L,

where F counts original component facial rotation orbits and R_short counts all matching-to-matching S-gap occurrences of length zero or one. Every other gap has exactly two S sides, by the actual local Jordan obstruction.

Classify face orbits as in the eight-fifths proof: a good orbit has only double gaps (clean), or has exactly one length-one gap and all others double. There is no orbit with exactly one short gap of length zero. All other orbits are bad and have at least two short gaps. In a clean orbit of k matching darts every double gap supplies a distinct semantic double-fibre protected center (the two S words exhaust its negative fibre). In a one-short orbit of k>=2 matching darts every double gap supplies a distinct protected center by the single-short irredundance proof. Its negative fibre need not be exhausted, but conditioning on its opposite retains every old other than that gap's two S words, sufficient for the reduction. All such protected centers have original S-degree two, so their chosen ordinary turn is unique and they are counted at most once throughout the full orbit collection.

Call a clean orbit with exactly one M dart a **T triangle**. In the suppressed Q its cycle is a genuine simple triangle q--S--a--M--b--S--q (hidden vertex labels q,a,b distinct), where a,b are physical mates. This is a *physical* double fibre at q: the two S words {q,a},{q,b} exhaust its negative fibre. Hence q has exactly these two S contacts, and its own actual mate is isolated, as above. No other clean triangle has the same actual center q, since only one ordinary turn of its two S darts exists at q. We will associate this T triangle with the particular zero-gap matching reversal at its actual isolated mate. This association is a bijection between the T triangles and their chosen subset of distinct zero-gap occurrences; not all zero gaps need arise this way.

Let T be the number of those triangles, U the number of one-short good orbits, and G the number of all good orbits. The triangles supply one protected center each; every other clean orbit supplies at least two; every one-short orbit at least one. Thus

    2G−T−U <= L,    T<=L.

Let D be the bad-orbit count and E=sum over bad orbits of (their short-gap count minus two). Then E>=0, and since exactly one short per one-short good orbit,

    U+2D+E=2g−L.

Consequently

    F=G+D <= g+(T−E)/2.             (1)

To improve the leading coefficient we bound the excess number T−E of physical double-fibre triangles.

## 2. Where T-triangle zero gaps lie

The isolated mate of each T center q gives a zero-gap occurrence: its actual matching edge M(q,bar q) is a leaf edge, traversed both ways in one facial orbit with immediate reversal at bar q. This is a bad orbit (zero gaps cannot occur in a good orbit). Say that zero gap is a T-zero. These T distinct gap occurrences are all counted exactly once across the bad orbits.

For a bad orbit with s short gaps, let tau be its T-zero count, so tau<=s. If s>=3 then tau<=s<=1+2(s−2). If s=2 the same bound is tau<=1, unless both gaps are zeros mapped from two different T triangle centers. Call that remaining exception a **special bad orbit**. We will prove every special orbit is contained in its own connected Q component of a specific small form, with at most one special orbit per component. This is the new geometric classification.

## 3. Special bad orbit: two T-zero reversals

Let a special bad orbit have its two short gaps at the isolated mates of the two distinct T centers q,r. No length-one gap occurs, and all other gaps consist of two S sides. The original actual physical M matching has distinct pairs (q,bar q) and (r,bar r), with bar q,bar r isolated leaves. In the facial rotation word their zero gaps are

    q -- M -- bar q -- M -- q,
    r -- M -- bar r -- M -- r,

each consisting of opposite directions of one actual edge. The two actual S words incident to q are S(q,a), S(q,b), with a,b actual matching mates by q's T triangle. Likewise at r they are S(r,c), S(r,d) with c,d actual matching mates. The q and r centers have exactly these two S contacts (their physical double fibres exhaust their respective negative fibres). Both a,b have S contacts and hence are nonisolated; likewise c,d. Consequently neither source neighbor pair includes q or r: those two vertices have isolated mates while each member of an actual neighbor pair has its other nonisolated member as mate. The two source pairs {a,b} and {c,d} are physical matching pairs, so they are either identical or disjoint. In particular the q and r double-fibre old words are distinct.

The two S-contact darts at q on either side of the zero-reversal block are exactly those going through S(q,a), S(q,b), in either orientation/order; similarly for r. These are their occurrences on the side away from their respective clean triangular faces. The neighboring gaps in the special orbit cannot be zero (q and r have two actual S contacts, so a matching reversal cannot immediately follow the return through q or precede departure). They cannot be another short gap (the two designated zeros already exhaust the orbit's short count). Thus each is a double gap, and a and b occur as its middle hidden occurrences adjacent to the q reversal, while c and d occur as middle hidden occurrences adjacent to the r reversal. If two such neighboring gaps coincide, their middle actual pole identity coincides too; the following argument handles that explicitly rather than assuming four distinct occurrences.

Choose a full feasible witness of the actual old word S(q,a). This imposes q-negative and a-negative, with b-positive because a,b actual mates. Since the two r old words exhaust r-negative, disjointness with both forces r-positive. Along the special orbit, each of the double gaps gives the usual forward implication from its preceding q_i-label negative to the next q_(i+1)-label negative: the q indicator cannot descend from one to zero across a double gap. At the q zero reversal the two successive q-labels are bar q then q, whose indicators in this witness are respectively zero and one (an ascent). At the r reversal they are bar r then r, respectively one and zero (a descent). Thus those two zero gaps exactly offset each other in the cyclic indicator sequence. All remaining transitions are nondecreasing along double gaps; their total change must be zero, so **none ascends either**. Every double gap in the special orbit has its two outer negative indicators complementary in this witness. At any middle hidden pole which is negative, exactly one of that gap's two actual S old words is therefore satisfied.

### 3a. The two actual matching neighbor pairs coincide

The actual pair c,d has exactly one negative pole in the chosen witness. It occurs as a middle of a double gap adjacent to r's zero block and hence, by the preceding sign argument, satisfies an actual S old word incident to that very pole. If {c,d} differs from {a,b}, they are disjoint matching pairs, and this newly satisfied old label is not S(q,a): neither of its possible negative c/d middle poles equals either q or a (q has isolated mate, while c,d are nonisolated; a belongs to the other matching pair). Even if some other actual physical S word occurs on two sides of this face or at a different center elsewhere, it cannot be identical to S(q,a), whose actual endpoint set is exactly {q,a}. That would overlap the chosen feasible old trace, contrary to the clique. Thus

    {c,d} = {a,b}.

We now have four distinct actual S supports q--a, q--b, r--a, r--b, a simple S four-cycle on q,a,r,b. The matching edge a--b is physically retained; q and r are separately matched to their distinct isolated leaves bar q,bar r.

### 3b. No extra S leaf or any additional S edge can be attached to a or b

Both q and r have S-degree two by their exhaustive physical double fibres. The vertices a,b thus each have two S neighbors of S-degree>=2, namely q,r. By the established S path/cycle-spine rotation lemma, an S edge between two nonleaf vertices must be one of the two immediate S neighbors of the actual matching dart at both endpoints: if it were not M-adjacent in either rotation direction at one endpoint, both its old-corner occurrences would have to obtain an M-adjacency at its other endpoint, making the latter S-degree one. Hence at a its two actual contact darts toward q and r are exactly the two extremes adjacent to M(a,b); every possible additional actual S contact dart at a lies in the complementary rotation sector **between** q and r opposite the retained M. This sector is the non-triangular side for both q--a and r--a. The same holds at b.

As already observed, in the designated special bad orbit both q--a and r--a have their occurrences next to the respective q/r zero reversal, in double gaps with actual middle pole a. If a has any extra actual S contact, the two corresponding ordinary turns at a on these sides cannot be the same q--a--r turn: the extra darts sit between those two in the complementary rotation interval. The two actual double-gap occurrences are then distinct, and the one containing r--a has its other S side a--w to some actual hidden w different from q (indeed the q and r darts are not consecutive in that interval). Its outer poles are r,w. Use again the actual witness of S(q,a), where q,a negative and r positive. Every double gap of this face has complementary outer signs in that witness, as shown above; therefore the outer partner w of r in this second occurrence is negative, satisfying the actual word S(a,w). That is a distinct old label from the chosen S(q,a) because w differs from q. Contradiction. Thus a has no extra S contact. Using the witness of S(q,b) gives exactly the same argument at b (it still forces r-positive, hence the same cancellation of zero flips). No assumption of a simple global face, unrepeated extra branches, or a particular non-T old word is used.

Consequently the actual connected component of the matching/S skeleton Q containing q,r consists exactly of the six hidden poles

    a,b,q,r,bar q,bar r,

the three matching edges a--b, q--bar q, r--bar r, and the four indicated S edges of the cycle. There are no remaining S contacts at a,b,q,r, and bar q,bar r are isolated with respect to S. All physical mates are in this set. Hidden comparison edges outside Q may of course connect this component to other physical stock components; they are not relevant to its Q rotation orbit count.

This little core is the ordinary S square split by its actual a--b M diagonal into two clean T triangles, with the two remaining M leaf excursions in the one exterior face on the opposite side. Its connected Euler orbit count is 7−6+2=3. The two distinct clean T triangles occupy two orbits; the designated special bad orbit is the remaining one. Thus there is **exactly one** special bad orbit in such a Q component, and different special orbits require different components.

A concrete physical rotation example, just to fix the local geometry, is the following rational six-pole drawing. Put q=(0,3), a=(-2,0), r=(0,-3), b=(2,0), with S square q--a--r--b--q and actual internal matching a--b along the horizontal segment. Put isolated mates bar q=(0,5) and bar r=(0,-5), retaining their vertical matching leaves. The interior of the upper triangle has the single M dart a--b and the two S words of q; the lower triangle analogous at r. The exterior face contains both zero M reversals and two double-S gaps, with actual middle poles a,b in the two gaps. One can realize these four S old words by the additional exterior comparator bar q--bar r routed in the exterior disk (bar q and bar r both publicly accessible on its contour), forbidding q-negative and r-negative together; the actual a,b physical matching handles their two-way split. All individual signs are feasible, the four low-degree old words disjoint/nonempty, and their direct contacts essential. Hence this is a genuine local positive configuration of the special type, not an assertion of maximal global n=2t at these three pairs. Additional S leaf branches along either outside sector of a or b would create the distinct middle turns excluded by the actual witness argument above; they cannot be hidden inside a “simple schematic” of that component.

Writing J for the number of special bad orbits, we have rigorously J<=c.

## 4. Finish the improved face count

For every bad orbit with short count s>=2 and T-zero count tau, Sections2–3 show

    tau <= 1+2(s−2)+ indicator(special).

If s=2 this is at most one except the classified special orbit (two); if s>=3 it is at least s and tau<=s trivially. Every T triangle has its own distinct T-zero in a bad orbit, so summing yields

    T <= D+2E+J.

From the exact short-count relation of Section1,

    D = g−L/2−U/2−E/2.

Substitute and use T<=L, U>=0:

    T <= g−L/2−U/2+(3/2)E+J
      <= g−T/2+(3/2)E+J.

Therefore

    T−E <= (2/3)(g+J).

Equations (1) and the disjoint-component classification now yield

    F <= g+(T−E)/2 <= (4/3)g+J/3 <= (4/3)g+c/3.

Euler's exact component orbit count F=t−g+2c implies

    t+(5/3)c <= (7/3)g,
    7g >= 3t+5c,
    m=2t−g <= (11t−5c)/7.

This contradicts the chosen smallest violation of floor((11t+6)/7). The slightly looser additive constant in the theorem covers t=1,2 and monotone deletion bases. No extra assumption about simple facial walks, connected original graph, absence of isolated hidden vertices, or purity of hidden comparator signs is used.

The result is a universal upper only; the explicit lower remains t+2 at arbitrary t. Further improvements would require stronger control of bad orbits with at least three short gaps or a quantitative count of the remaining protected-center capacity.

## 5. Exact physical rotation and sign controls for the special component

The standalone b5-degree2-special-two-T-physical-control-replay.js uses the rational square/diagonal/two leaf matching drawing of Section3, with the exterior comparator bar q--bar r explicitly routed via (5,5),(5,-5). It checks all 45 unordered physical segment pairs for noncrossing and no intermediate drawn vertex, and enumerates all eight possible hidden assignments, finding six feasible states. The four old words have four distinct singleton traces, both individual requirements essential and every hidden sign feasible. Its genuine suppressed matching/S rotations have exactly the three dart orbits:

    MSS          gaps [2], upper T triangle;
    MSS          gaps [2], lower T triangle;
    MMSSMMSS     gaps [0,2,0,2], exterior special orbit.

The exact counts t=3,m=4,L=2,B=0,g=2,c=1,T=2,J=1,U=0,E=0,D=1 attain 7m=11t−5c, validating the special term and its component subtraction locally without asserting a scalable tight lower family. The separate one-short exact control also checks 45 two-zero patterns with four distinct neighboring matched-pair middle occurrences and 180 complementary assignments of their two actual matching pairs: in a witness choosing one T negative, the two zero flips cancel and every double-gap outer pair is complementary, causing two distinct active middle poles if the neighbor pairs differ. The main analytic argument above additionally checks actual old-label identity and rules out extra S contacts when the pairs coincide; the finite local sign test is not used in place of that physical reasoning.
