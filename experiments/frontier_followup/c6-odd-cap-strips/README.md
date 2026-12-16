# C6: exact caps 19 and 21, and a curvature correction at 23

Let W_q(k) be the maximum number of unordered cofacial vertex pairs in a
convex **three**-polytope on k vertices with face sizes at most q. This is
the local term only; simultaneous realization on a four-polytope is not
asserted. Put r=q−6, R=k−12=mr+b, 0≤b<r.

**Theorem 1.** For q=19 and m≥41, or q=21 and m≥53, every residue satisfies

    W_q(k) = 54 + ((q+9)R − b(r−b))/2 − ceil((m+[b odd])/2).

**Theorem 2.** At q=23, b=0 and m≥28 the formula above overestimates W
by **at least twelve**. More precisely,

    W_23(12+17m) ≤ 42 + floor(543m/2),

with equality for all m not congruent to 3 modulo 6.
We do not decide that last class or the off-lattice residues at 23.
No starting threshold is claimed best possible.

## 1. Filling the odd-cap bound through 21

The upper bound is [the middle-cap argument, §§1–2](../c6-middle-cap-exact/).
Use its §3 construction: triangulate a core of m ordinary hubs plus z
if b>0. Each triangle gets a low tree. Digits specify low neighbor
counts minus one; a triangle contributes two plus its digit to the
final degree of each hub. The verified patch types are 000, 222, 110,
211, 332, 100, 322, up to permutations. In particular the two
nontriangular patches retain 3-connectivity by that argument.
By Steinitz the resulting polar graph H gives a convex witness.

[seeds.txt](seeds.txt) gives one seed per (q,b,m mod 6). Each line is

    q b n z at data

where n is the number of hubs and z=−1 means no exceptional hub.
Each six-character record in data consists of three hub labels
(0–9,a–z,A–Z in order), followed by their digits. The first 2 at−8
triangles form the lower end. Next is one standard annulus joining
the six labels starting at at−6 to the six starting at at. For
successive rings X,Y its faces are X_i X_{i+1} Y_i and
X_{i+1} Y_i Y_{i+1}, indices cyclic. The remainder is the upper end.

To find these certificates, one may propagate a six-entry vector
giving the digit totals still needed on the current ring. For two
standard strips meeting, the two incident totals must sum to q−12 at
each position. Thus if one strip uses the needed vector below and
gives vector v above, the next state is q−12−v. Look for a self-loop
and grow both ways (reverse the ring when traversing backwards).
At the ends, allow nonuniform fans to a smaller or larger ring before
closing. In particular a wider intermediate ring helps at 21. Only
the supplied witnesses, not a completeness assumption about this
search, enter the proof.

[check.py](check.py) uses the preceding package's sphere, patch and
direct pair-count routines. It verifies the labelled cut, the sphere
and degrees, k and W, and the matching loads of the repeated annulus.
Thus repeating that annulus introduces six ordinary hubs of degree q
each time, leaving the end loads unchanged (z shifts with its end).
Each copy contributes a fixed number of low vertices of each degree.
Both k and W are therefore affine in the number of copies, by
2(k−2)=Σ(d−2) and 2W=Σd(d−2) over H. Checking one and two copies proves
the formula for every positive number of copies because the proposed
formula is also affine at step six. The 78 and 90 seeds have largest
m equal to 46 and 58 respectively; for any m≥that maximum minus five,
the seed of the required residue cannot be larger than m.

## 2. Why 23 differs: use the actual corner loads

We use [polar bookkeeping and the local tree lemma](../c6-all-ridge-cap-coefficients/)
with hubs U of degree at least seven. Let h=|U|, s=d−6 on U, E the
total facial excess over triangles and N the number of vertices of
degree four or five. For h≤3, W≤6(k−2)+3·23·21/2 by the degree
identities, strictly below our bound. Otherwise with D the nonnegative
planar defect in the middle-cap argument,

    R = Σ_U s + D,
    L := 108+32R−2W = Σ_U s(17−s) + 20D + 2(E+N).

Let f(s)=s(17−s)+[s odd], F(17a+c)=a+f(c), 0≤c<17. The middle-cap
argument bounds L from below by F(R−D) plus 17 for D=1 or 15D for
D≥2. At R=17m these bounds are at least m+32 for D=1 and
m−floor(D/17)+15D for D≥2 (f(c)≥1 for c positive). Thus L≥m+24.
For D=0 we have L≥Σ f(s); if the positive parts are not all full
they are majorized by m−1 copies of 17, then 16,1, padding with
zeros. Concavity gives L≥m−1+16+17=m+32.

It remains to consider a triangulated core of m hubs all of degree 23
in H, with one low tree T per triangle. For each of its three corners
let n be the number of neighbors in T. Define

    g(n) = max(n−3, [n even])  for n≥1,     g(0)=0.

We claim Σ g(n)≤2(E_T+N_T) in each triangle. The key change from
parity alone is that extra neighbors beyond the third keep costing.

* With a root touching all three corners, retain the root and the tip
  of each nonempty arm for the count. The baseline corner counts are
  one plus the numbers of incident arms. With zero or three arms all
  g vanish; with one or two arms the sum is two, paid by the root in
  N. Every internal arm vertex touches one or two hubs, paying one via
  E or N respectively. Adding its incidences increases the sum by at
  most two since g increases by at most one per step.
* Without a root there are two or three leaves, each touching two
  corners, and at most one branch of tree-degree three; see also
  [the leaf argument in §3](../c6-exact-large-cap-residues/).
  Here E_T=1+Σ_T(2−w) with w the number of hub neighbors. For two
  leaves their four incidences give sum at most two. For three
  leaves include the branch first: no corner count exceeds four,
  so the sum is at most three. The branch pays at least one extra
  unit by 2−w or N (w≤2). In either case add every tree-degree-two
  vertex as in the previous paragraph. Intermediate zero counts
  are the reason for defining g(0).

At a hub of core degree j these charges sum to at least 23−4j,
since Σn=23−j. They also sum to at least one, since Σ(n−1)=23−2j
is odd. For integer j,

    max(23−4j,1) ≥ 1 + 2(6−j).

Summing and using Σ(6−j)=12 proves L=2(E+N)≥m+24. Integrality gives
Theorem 2's upper bound.

## 3. Realizing the corrected bound

Join t+2 standard rings of six, t≥2. Add a vertices inside the rim at the
bottom and c at the top with (a,c)=(2,2),(3,2),(2,4),(3,4),(4,4).
Hence m=6(t+2)+a+c. At either end call the rim X, its next ring Y
and its inner vertices C. Join each rim edge to the C indexed by the
following cyclic word, starting at edge X₀X₁:

    2: 000111      3: 001122      4: 001223

At each change fill the triangle between that rim vertex and the two
C's. Close three C's by a triangle, four by a quadrilateral with
diagonal C₁C₃. These disks leave twelve hubs of core degree five,
all others six. Pair equal-degree hubs along edges as follows:

* Two: pair the C's, X₀Y₀ and X₃Y₃, and positions 1–2 and 4–5
  within each of X and Y.
* Four: pair X₁C₀, X₄C₂, C₁C₃, X₂X₃, X₅X₀. Pair consecutive
  vertices 0–1, 2–3, 4–5 in Y.
* Three (bottom only): pair each C_i to X_{2i+1}; pair X₀Y₀,
  X₄Y₃ and Y₄Y₅. This leaves the triangle X₂Y₁Y₂ of degree-six hubs.
* Pair all remaining whole rings consecutively.

Start with 222 everywhere. For each pair choose either adjacent
triangle and modify its arm along the paired edge. For degree five
extend from length one to four, adding three at each endpoint for
cost three in N. For degree six omit the arm, subtracting one at
each endpoint for cost one. Paired edges cannot share a triangle.
For the unpaired triple, use 000 in its face; on the other side
of Y₁Y₂ use 332 with threes on that edge. On X₁X₂Y₁ use 322 with
three at X₂. None of these triangles contains a paired edge.
Each of the three hubs thus loses one overall for total cost two.

All final hub degrees are 23. The extended arms are ordinary stacks,
and 322 is the same 3-connected patch as before. We have D=0 and
E+N=18+ceil((m−12)/2), attaining the corrected bound.
[lattice23.py](lattice23.py) expands twenty examples independently
of the upper-bound proof.

## Replay

    (python3 -B check.py && python3 -B lattice23.py) | diff -u CHECK.txt -
    sha256sum -c SHA256SUMS
