# C6: the exact cofacial count at cap 23, in all orders from k = 743

Let W be the number of unordered cofacial vertex pairs of a convex
**three**-polytope on k vertices with face sizes at most 23. The
maximum gives the minimum missing-pair count by subtraction from
binom(k,2). This is the local term in the [facet budget](../c6-ridge-defect-facet-budget/),
not a simultaneous construction on a four-polytope.

**Theorem.** Write R = k−12 = 17m+b, 0 ≤ b < 17. For every m ≥ 43,

    max W = floor((84 + 32R − m − T(b))/2),

    b      0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
    T(b)   0 15 26 37 46 55 60 65 68 69 66 63 58 51 40 29 16.

This closes both the m = 3 mod 6 gap at b=0 and all off-lattice
orders left by the [odd strips](../c6-odd-cap-strips/). For instance
k=777 (m=45, b=0) gives 12,259; k=744 (m=43, b=1) gives 11,725.
We do not optimize the starting index.

Two points matter for the upper bound. The curvature argument must
survive **nontriangular** regions in the hub graph; losing just one
unit of the planar budget can otherwise erase the correction. And
a hub with only seven or eight neighbors forces losses **at its
neighbors**, not accounted for by optimizing that hub separately.

## 1. Polar bookkeeping and corner charges

Use the simple 3-connected plane polar graph H with k faces. Put
U = {vertices of degree ≥7}, K = H[U], h = |U| and call the other
vertices low. Write l for their number and c for the number of
induced low components. Put

    D₁ = 3h−6−e(K),   D₂ = 2h−4−c,   D₃ = e(low)−l+c,   D = D₁+D₂+D₃.

At h≤4, 2W = Σ d(d−2), Σ(d−2) = 2(k−2) imply
W ≤ 6(k−2)+2·23·21, strictly below the theorem for m≥43. Hence
assume h≥5. We use the [polar identities and contractions](../c6-all-ridge-cap-coefficients/)
and [middle-cap argument](../c6-middle-cap-exact/) §§1–2.
All three defects are nonnegative by planarity, bipartite planarity
after low contraction, and cycle rank. Every low component touches
at least three hubs. With s=d−6 at hubs, E the total excess of face
length over three, and N the number of vertices of degree four or five,

    R = Σ_U s + D,
    L := 108 + 32R − 2W = Σ_U s(17−s) + 20D + 2(E+N).           (1)

Our target is L ≥ 24+m+T(b). We also use the earlier parity estimate

    L ≥ Σ_U f(s) + 15D + 2[D=1],   f(s)=s(17−s)+[s odd].        (2)

A triangular region is a complementary disk of K bounded by three
edges. In each such region, let n at each corner be the number of
its low neighbors inside. Assign the corner charge

    g(n)=n−3+2[n≤2]   if n≥1;       g(0)=1.

At positive n this agrees with the previous strip charge; here zero
is used specifically for an **empty** triangle. In all cases g≥0,
g≥n−3 and g has the parity of n−1. A nonempty region contains just
one low component: two would give three stars on the same triple
after adding an exterior star. For a low tree we have

    Σ g ≤ 2(E_region+N_region)                                   (3)

by [§2 of the odd strips](../c6-odd-cap-strips/). An empty triangle
costs three extra. The number of empty triangles is at most D₂
(insert dummy stars when proving the bipartite bound).

## 2. Low components, including cycles

Here are details for reusing the leaf estimate on only part of H.
Select all the low components in the nontriangular regions together.
Let τ be the number of triangular regions, t=2h−4−τ, c'=t−e the
number of selected components, a their total cycle rank, S their
total number of incidences with hubs, and l' their total size.
Thus e=D₂ minus the number of empty triangles, so e≥0. Use subscripts
* for E,N on these remaining regions. At selected low vertices let
w,u count hub and low neighbors respectively and set

    X=Σ(w−2)₊,   Y=Σ(u−2)₊,   B=Σ(d−4)(d−2)/2.

The two planar contractions of the cited polar argument, §3, give

    X≤t,    Y≤t−L₀−p+2a,
    B≤2X+3Y/2−c'+a−3L₀/2 ≤ 5t/2+e+4a,                         (4)

where Lᵢ counts low vertices with u=i and p counts isolated pairs.
Indeed in the X bound and in the contracted nonleaf-core bound for
Y, add a three-neighbor vertex opposite U inside **each** unused
triangular region, reducing the original 2h−4 allowance by τ.
Explicitly, the latter bipartite graph has U and the c'−L₀−p
nonleaf cores on one side, L₁+L₀−p leaves, singletons and contracted
pairs plus the τ dummy vertices on the other, all of degree at least
three on that other side. Use Y=L₁+2L₀−2c'+2a. The B inequality
sums (d−4)(d−2) ≤ 4[(u−2)₊+(w−2)₊]−[u=1]−5[u=0] for 3≤d≤6.

Euler counting, or subtracting the individual triangular disks
from the global identity for E, gives
E_* = 2l'+c'−a+D₁−S. As 2B=3S−4l'−6c'+6a−2N_*,

    2(E_*+N_*) = S−4c'+4a+2D₁−2B ≥ S−9t+2e−4a+2D₁.             (5)

For **one nonempty triangular disk alone**, (4) and (5) hold with
t=c'=1, e=D₁=0, using just three boundary hubs and an exterior
dummy star. Within that disk let C count corners with n≤2. The
slack in (3) is exactly

    2(E_region+N_region) − Σg = 5−2B+4a−2C.                   (6)

We claim this is ≥−5a for a≥1. If C=3 then Σg≤3, immediate.
For C≤2, (4) suffices if C=0 or X=0 (the latter saves two in B).
Otherwise a root touches all three hubs. There are at most two
low leaves. Indeed no two nonroot leaves touch the same hub pair:
contract the rest of the component to one vertex, adjacent to the
third hub through the root. The third hub together with an exterior
star then gives a third neighbor of the contracted vertex and of
both paired hubs, a forbidden K₃,₃ minor. If the root is itself a
leaf the remaining vertices lie in one sector of its three spokes,
hence at most one other leaf. Otherwise three leaves would use all
three pairs and C would be zero. Consequently Y=L₁−2+2a≤2a.
This improves B by 3/2 in (4), proving the claim by (6).
Thus cyclic and empty triangular disks together need at most
5(D₃−a)+3(D₂−e) extra in (3), where a again denotes the cycle
rank **outside** triangular disks.

## 3. Keeping curvature with a defective hub graph

For 1≤s≤17 define

    α(s)=min_{j≥3 integer} {max(6+s−4j,[s odd])−2(6−j)},
    A(s)=s(17−s)+α(s),
    p(s)=max(0,24+2α(s)−(6+s)−3)/2.

The minimum need only check j=3 through 7. In order A is
11,24,37,46,55,60,65,68,69,66,63,58,51,40,29,16,1.
Only p(1)=2, p(2)=1/2, p(3)=1 are positive.

At each hub let j be its actual K-degree and G its total charge
from triangular sectors. Put β=2(6−j)+α(s); then
Σβ=24+4D₁+Σα(s). A hub with only triangular sectors and j>0 has
j≥3 and G≥max(d−4j,[d odd]), hence G≥β. For all other hubs
(including isolated ones) let v count the remaining sectors and
n count low neighbors in them. We have G≥0 and
G≥d−4j−(n−3v). **Average these two inequalities** to obtain

    β−G ≤ (n−3v+24+2α(s)−d)/2 ≤ (n−3v+3)/2+p(s).              (7)

Write i for the number of isolated hubs; i≤2D₁/3 by completing K
to a planar triangulation. Since each affected nonisolated hub has
v≥1, the sum of (7) is at most S/2+3i/2+Σp(s). Also t≤2D₁:
each triangle in a completion not already a triangular region uses
at least one added edge. From (5),

    S/2 ≤ E_*+N_* + 8D₁−e+2a.

Combine with (3), (6), (7) and the sum of β. After subtracting
4D₁, the additional cost outside the triangular disks is at most
4D₁+3i/2−e+2a−(E_*+N_*)+Σp(s). Therefore

    L ≥ 24+Σ A(s)+15D−Σp(s).                                   (8)

When D₁=0 no p terms are needed, since all sectors are triangular.

For D=D₁=1 we can replace 15D in (8) by **17**. Indeed K has a
single quadrilateral and otherwise triangles, i=0, a=e=0.
The quadrilateral contains two low trees and E_*≥1
(also E_*≥D₁−e−a by S≤2l'+X). Each tree touches three hubs by
saturation of the bipartite bound; they use different triples,
else an exterior star gives K₃,₃. Thus n≥1 at every affected hub.
For s=1 and j≥3, β≤1 so β−G≤n/2+1/2. This allows p(1)=1/2
instead of 2 there. At most one quadrilateral corner has j=2:
two consecutive such corners require crossing exterior diagonals,
and two opposite ones force the outside to be just two triangles,
contrary to h≥5.

## 4. Integer concentration and the two small hubs

For z=9,11 use the periodic-with-drift extension

    H_z(17u+r)=u+min(zr,A(r)), 0≤r<17,  A(0)=0.

Both functions are subadditive (check the 17² pairs of residues);
H₉(s)≤A(s)−p(s), H₁₁(s)≤A(s). The small arithmetic checks below
are in [check.py](check.py), function bounds().

* For D≥2, 15D+H₉(b−D)≥T(b); testing D=2,...,18 suffices as
  increasing D by 17 adds 254. For D=1 and D₁=0,
  15+H₁₁(b−1)≥T(b). Thus (8) suffices.
* For D=D₁=1, even 15+H₉(b−1) suffices except b=2,3,4,5.
  In those cases if fewer than m full parts s=17 occur, the parts
  are majorized by m−1 full parts, 16 and b. Concavity of f and
  (2) give L≥m+15+f(b)+17, sufficient. Otherwise the remaining
  parts sum to b−1. Using 17 in (8), the only possible shortfalls
  are two, three or four ones. For r such ones the improved penalty
  in §3 gives at least 17+11r−2−(r−1)/2 beyond 24+m; rounding up
  gives at least T(r+1).
* At D=0, H₁₁ suffices except b=1,2,3,4. With fewer than m full
  parts the same majorization, now ending in 16 and b+1, gives
  L≥m+15+f(b+1), sufficient. With m full parts the partitions still
  short by using A alone are

      1;    2 or 1+1;    2+1 or 1+1+1;    1+1+1+1.

Here K is triangulated and all its triangles contain low trees.
There are two nonnegative slacks available: G−β at each hub, and
the left side of (6) at each triangle. They add exactly to the
improvement over 24+ΣA(s). Call a corner deficient if n≤2.
At a full hub with P deficient corners,

    G−β = 2(P+5−j) ≥ P−1,

because 23≥4j−2P. This slack is even. At any triangle with n=1
at one specified corner we have B≤−1/2; with n=2 we have B≤1/2
by [the small-hub tree bounds, §3](../c6-exact-large-cap-residues/).
Thus (6) pays **two** per missing deficiency if we request two
deficient other corners for n=1, or one for n=2.

A part s=1 has j=3 (since d≥2j) and n values 1,1,2. Its incident
triangles therefore request five deficient corners among its three
neighbors. Degree-three vertices in a sphere triangulation on h≥5
are nonadjacent: an adjacent pair would close a tetrahedron.
For r such parts with only full neighbors the requests are in
disjoint sets of triangles. If F requests fail, at most 3r hubs
share at least 5r−F deficiencies. Their slack plus the triangle
slack is at least 2r−F+2F≥2r. For a **single** such part each
neighbor appears only twice, so a neighbor receiving two deficiencies
pays at least two by evenness. The total is then at least
2(5−F−3)+2F=4.

A part s=2 with j=4 pays two itself (β=−2); at j=3 the counts
1,2,2 also pay two at this hub. The only other case is 1,1,3.
With only full neighbors the two ones request four deficiencies
on three hubs, forcing at least two slack by the same evenness
argument. In the mixed partition 2+1 we need only two extra: either
the 2 pays them itself or both small hubs have j=3, so the 1 has
only full neighbors. These payments cover every listed partition.
This finishes the upper bound.

## 5. Attainment by matched disk pairs

[ends.txt](ends.txt) stores 50 triangulated disks. A row is

    b m z a data

with m ordinary hubs, plus z when b>0 (otherwise z=−1). Labels
start at 0, using digits, lowercase and uppercase in sequence.
The rim is a,...,a+5 in cyclic order. Each six-character record
in data gives three vertices x,y,z of a triangle and three arm
lengths on xy,yz,zx. Insert a root joined to all three vertices,
then stack on each edge the indicated number of times, starting
at the root and always using the most recent triangle on that edge.
The only special code is one s and two hyphens: use the 322 patch
with the three at the position of s, as in the
[middle-cap construction](../c6-middle-cap-exact/) §3. This patch
keeps 3-connectivity by the same spoke argument; ordinary stacks
are triangulations. Thus the expanded H is simple and 3-connected,
so Steinitz and polarity give the required convex polytope.

The disks can be found by growing concentric triangulated rings,
closing the inner polygon and fitting integer arm increments or
omissions from lengths 111, including the free change 111 to 000.
No completeness of that search or optimizer is assumed.

Join one disk of residue b and one of residue zero by a standard
width-six annulus. Its triangles for rings X,Y are
Xᵢ Xᵢ₊₁ Yᵢ and Xᵢ₊₁ Yᵢ Yᵢ₊₁, indices cyclic. Use lengths 111.
Insert any number of extra rings: the first annulus stays unchanged,
each subsequent one omits the unit arm on each of the three edges
0–1, 2–3, 4–5 of its **lower** ring. Every inserted hub now has
degree 4·6−1=23. Neither end load changes. Every added annulus
has the same low degree counts, so k and W are affine in the number
of inserted rings by the polar identities. The formula is affine
at step six as well.

The checker selects a disk pair for every (b,m mod 6), verifies
the base and one insertion by expanding H, checking sphere topology,
degrees and k, and counting distinct pairs of faces sharing a vertex
directly. The largest base m is 48, hence each m≥43 is reachable
from the base of its own residue. This is a finite witness check
plus an unbounded extension argument, not extrapolation of sampled
optima.

    python3 -B check.py | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS
