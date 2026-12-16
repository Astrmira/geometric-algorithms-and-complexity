# C6: exact finite cofacial counts at three odd caps and a folded end at 24

Let W_q(k) maximize the number of unordered cofacial vertex pairs of a
convex three-polytope with k vertices and polygon sizes at most q. As in
the [local defect budget](../c6-ridge-defect-facet-budget/), subtract
this count from binom(k,2) to get the minimum missing-pair count. This
is not a simultaneous realization on facets of a four-polytope.

Put r=q−6 and R=k−12=mr+b, 0≤b<r. Write [b odd] for b modulo two.

**Theorem.** For q=13,15,17 and m at least 43,25,30 respectively,

    W_q(k) = 54 + ((q+9)R − b(r−b))/2 − ceil((m+[b odd])/2).

The right side is an upper bound also at q=19,21,23 for m≥25.
No optimal starting index is claimed. The count is exact for every
residue in the first three cases, not just the asymptotic coefficient
from [the previous parity argument](../c6-all-ridge-cap-coefficients/).

**Additional result.** At q=24 the
[large-cap formula](../c6-exact-large-cap-residues/) now holds for
m≥10 except possibly m=5 mod 12 **and** b=8. Section 4 settles the
other three previously unresolved classes.

## 1. The cost of losing one unit of the planar budget

Take the simple 3-connected plane graph H of the polar; it has k
faces. We use the identities and local tree lemma from
[§§1–2 of the parity argument](../c6-all-ridge-cap-coefficients/).
Let U be the h vertices of degree ≥7, L the remaining l vertices,
c the number of components induced by L, and e(X) the number of
edges induced by X. For h≤3, the identities
2W=Σ d(d−2) and Σ(d−2)=2(k−2) give
W≤6(k−2)+3q(q−2)/2, smaller than the stated bound for m≥25
(substitute R≥25r and b(r−b)≤r²/4, retaining the positive
coefficient of m). Assume h≥4.

Write s=d−6 on U; let o count odd s, E be the sum of facial lengths
minus three per face, and N count vertices of degree 4 or 5. Set

    D₁=3h−6−e(U), D₂=2h−4−c, D₃=e(L)−l+c, D=D₁+D₂+D₃.

All are nonnegative by planarity, bipartite planarity after low
component contraction, and cycle rank. The bookkeeping gives

    R = Σ_U s + D,
    108+(q+9)R−2W = Σ_U s(r−s) + (r+3)D + 2(E+N).             (1)

The cited parity argument proves o≤2(E+N)+5D. For **D=1** we need
the sharper o≤2(E+N)+3. It already follows there when D₂ or D₃ is
one: only an empty or cyclic triangle can escape the tree charge,
and it has three corners.

If D₁=1, completing H[U] to a plane triangulation adds one edge.
As h≥4 its two incident triangles have distinct opposite vertices,
so before completion there is one quadrilateral and otherwise only
triangles. There are 2h−4 low trees. Each touches exactly three
distinct hubs: contracting the trees and retaining simple crossing
edges exhausts the bipartite edge bound. Each triangular region
contains exactly one tree (the empty-region bound is D₂=0; two
trees there would give a forbidden three-star minor with an exterior
star). Thus the quadrilateral contains two trees.

These two trees force at least one excess unit. In a tree T in
that region at most one vertex touches all three of its hubs:
two together with a star drawn outside the quadrilateral give
a planar K₃,₃ contradiction. Thus its hub incidences number at
most 2|T|+1. For t total tree vertices in the quadrilateral the
number of interior edges is at most t−2+2t+2=3t. A triangulated
quadrilateral with t interior vertices needs 3t+1. Hence outside
the four exceptional corners the triangular tree charge uses at
most 2(E−1+N); even adding all four corners proves the claim.

## 2. Concentration with parity retained

For odd r define f(s)=s(r−s)+[s odd], 0≤s≤r, and
F(mr+b)=m+f(b). The forward differences of f are nonincreasing:
the first is r and the next two are r−4, then r−8 twice, etc.
Moving units from smaller to larger parts until only one nonfull
positive part remains proves Σ f(s)≥F(Σ s).

A single step of F gains at most r. Any run of D≥2 steps gains
at most (r−2)D: the differences repeat with period r, so the
maximum for complete periods and a remainder occurs starting at
a period boundary. A period gains one; a remainder of length
at least two averages at most r−2. For a singleton remainder
following at least one period the two extra units are more than
absorbed by the preceding period.

Thus (1) is at least F(R−D) plus 0 if D=0, r if D=1, and
(r−2)D otherwise. In particular it is at least F(R). Its left
side is even, giving the asserted ceiling. This is why using just
the older 5D charge would leave an unproved gap for one missing
unit.

## 3. Certified realizations at q=13,15,17

Start with a simple spherical triangulation K on m ordinary hubs
and one additional hub z if b>0. Its target degrees in H are q
and 6+b respectively. In each face put a low tree. Its three
digits give, in order, the number of low neighbors of each corner
**minus one**. Each hub's final degree is therefore the sum of
2 plus its digit over incident triangles.

Use the following patches up to permutation. A root touches all
three corners. A unit arm stacks a new vertex in the triangle of
the root and a boundary edge; extending the arm stacks again on
the same boundary edge.

| Digits | Interior | E+N |
|---|---|---:|
| 000 | root only | 0 |
| 222 | root with all three unit arms | 0 |
| 110 | one arm, along the two ones | 1 |
| 211 | two arms meeting at the two | 1 |
| 332 | three arms, extended between the threes | 1 |
| 322 | as 332, remove the edge from one extended-side hub to the first arm vertex | 1 |
| 100 | two adjacent vertices, each touching the one and a different zero | 1 |

For 322 the retained high charge three is on the uncut side.
Both 322 and 100 have a single quadrilateral. For 100 its other
two faces along the outer edges incident to the one, and the face
between the two spokes to the one, are triangles.

All graphs are simple and 3-connected. The initial triangulation
is 3-connected; after at most two deletions every remaining low
vertex still reaches a surviving corner. Indeed with two deleted
corners the low tree is intact; with one deleted corner each low
vertex has another corner except possibly the single-spoke vertex
of 322, which has two neighboring low vertices each with two
spokes. With no deleted corners every low vertex has a spoke.
Thus Steinitz applies, and taking the polar realizes the count.

### Reading the finite proof

[seeds.txt](seeds.txt) contains 191 rows. Each has

    q b w p n z at data

The n core labels start at zero, z=−1 denotes no exceptional hub.
The final string uses six characters per triangle: three labels
(0–9, a–z, A–Z consecutively), then its three digits. These are
witnesses, not a claim that the search exhausts all possibilities.

The first 2 at−w−2 triangles are below the repeatable strip; the
next 2wp form p standard annuli of width w, starting at labels
at−w through at−1. Each annulus joins ring i to the next ring
by vertical edges and one consistently oriented diagonal per cell.
The remaining triangles form the upper end. The verifier checks
the vertex intervals and exact annulus list, sphere topology by
edge multiplicities, connectedness, circular vertex links and Euler
characteristic, and all corner loads. In particular the two ends
of the repeatable strip contribute a combined q at each matching
position, while its internal hubs already have q. The exceptional
hub never lies strictly inside the strip.

Consequently one may splice in any number of extra copies of this
same annulus block, shifting the upper end and its labels. The old
end loads are unchanged and each new hub has degree q. All low
components are trees, one per triangle, so D=0. Since the block
adds wp ordinary hubs, attainment also requires that its E+N cost
is wp/2. The checker verifies **both** one and two copies by direct
pair counts (two primal vertices are faces of H sharing a vertex).
Equation (1) then gives exactly this cost increment, since every
step wp used here is even. Thus the same equality holds for every
number of copies. The checker covers every (b,m mod 12) in each
of the three caps by steps dividing 12. The largest initial m in
each cap is as stated in the theorem.

## 4. The width-six fold at q=24

Take n≥2 rings of six, hence m=6n+5 in this construction. Use
standard strips between consecutive rings: for lower L and upper A
the triangles are Lᵢ Lᵢ₊₁ Aᵢ and Lᵢ₊₁ Aᵢ Aᵢ₊₁, indices cyclic.
At the bottom use one more such strip with lower boundary folded
to the walk z,h,u,v,u,h. This is a disk: the lower boundary of
the annulus is identified in reverse pairs along a path. The
three triangles at v are replaced by the single triangle
u A₂ A₃, removing v. At the top ring B put a triangle of new
vertices C₀,C₁,C₂. Join Cⱼ to B₂ⱼ, B₂ⱼ₊₁, B₂ⱼ₊₂, filling the
three remaining gaps by B₂ⱼ Cⱼ₋₁ Cⱼ.

In this core z has degree three, u,A₂,A₃ have degree five, and
the three C's and the three odd-indexed B's have degree five.
Every other vertex has degree six. Use 222 throughout and give
each edge of u A₂ A₃ two extra arm extensions, each Cⱼ B₂ⱼ₊₁
four. Extensions can go on either side of the edge. This makes
every ordinary hub degree 24 and z degree 12. For b=6 do nothing
further. The following changes avoid every loaded edge:

* b=7: use 322 in z h A₀, with the three at z.
* b=5: use 211 in z h A₀, with the two at h. Use 322 in
  h A₀ A₁, with the three at A₀.

These modify only the final degree of z. The core has D=0;
the extensions contribute 18 to N (six at the bottom and twelve
at the top). The two modifications cost one or two additional
units of E+N respectively. Substitution in (1) gives exactly

    W = 30+7R+floor((342m+T(b))/2),  T(5)=39, T(6)=54, T(7)=67.

The [previous upper bound](../c6-exact-large-cap-residues/) proves
optimality. Every formerly open m=5 mod 12 with m≥10 has this
form. The maneuver does not give b=8.

## Replay

    (python3 -B check.py && python3 -B fold.py) | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS

The fold script expands twelve examples. The infinite fold argument
is by the degree counts above. The odd-cap proofs use the finite
witnesses and the repeatable-strip verification together.
