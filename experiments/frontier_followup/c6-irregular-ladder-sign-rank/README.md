# An oscillation cost for rank-five sign tests on irregular vertical ladders

In the [vertical polynomial obstruction](../c6-rank-five-vertical-polynomials/README.md),
the score vanished exactly, all vertical labels were tested, and the
polynomial extended through the entire fiber. Here even **sign-only
tubes with wandering centers** require a linear number of rational
pieces on a regular ladder. The pieces may change with each test, and
the feature map can be arbitrary between sampled labels.

## Statement

Take q→∞, B=floor(M/q)→∞. Column x∈[q] carries an arbitrary finite
ladder Y_x⊂[1,M] of real labels with gaps at most g≥1 (count gaps to
both endpoints too). Index scores by the sites (x,y), y∈Y_x, and
integer lines p(x)=c+jx with 1≤j≤B meeting the rectangle.
Assume rank at most five. A successful test at (x,p) requires:

* p(x)∈[1,M]. At some label z with |z−p(x)|≤g the score is ≤0;
  at all labels with |y−p(x)|>g the score is strictly positive.
  The other labels are unconstrained.
* After a fixed positive rescaling per site, the vertical score on
  Y_x is piecewise rational of degree ≤D in numerator and denominator,
  with **at most P consecutive pieces**. Poles at sampled labels of
  their piece are forbidden. The partition and rational functions may
  depend on both x and the individual line.

For fixed D, if Pg=o(M), the total number of successful tests is
**o(qBM)**. In particular, in any family with Ω(qBM) successful
geometric sign tests and M/g→∞, a positive fraction require Ω(M/g)
pieces for that degree under **any** common site rescaling. This
follows by contradiction along a subsequence with vanishing relative
piece budget. For g=1 one essentially needs label-scale complexity.
By contrast the rank-six score (y−p(x))²−g² passes the sign test on
every ladder at every occupied column, using just one quadratic.

This applies to selecting balls in R³ (rank ≤5 after expanding
squared distance minus squared radius) and affine cuts in dimension
four. For example, a common piecewise rational embedding of each
vertical ladder with bounded degree and o(M/g) pieces cannot recover
a dense menu of these tube incidences by such cuts. This does not
rule out embeddings with arbitrary labels, sparse tests, or other
four-dimensional facet constructions. In particular an isolated
tetrahedron alone provides only four contacts, not a positive density
of a full column menu.

## Proof

Assume ≥εqBM successful tests along a sequence. Write A=M/P and
T=min(q,A). We need an x window and an integer slope scale R where
the corresponding vertical length L=nR is much larger than label
uncertainty but much smaller than a typical piece. Choose

    n=floor(√((1+g/B)T)),    R₀=max(1,g/n),    R₁=min(B,A/n).

Indeed g=o(A) and g=o(Bq), so n→∞, n=o(T), and g=o(Bn).
Thus R₁/R₀→∞. Use dyadic integers R between
R₀(R₁/R₀)^(1/3) and R₀(R₁/R₀)^(2/3). There are unboundedly many,
and uniformly R=o(B), g=o(L), L=o(A). Write L_max for the largest
such L.

**Localize and shear.** Partition the x range into blocks of length
n, discarding a final short block. There are ≤2BM lines meeting the
rectangle, so one block x=x₀+u, u∈[n], has Ω(nBM) tests. Shear
intercepts to c'=c+jx₀, still in [−M,2M] for lines with a test.
There are Ω(BM) lines with Ω(n) successful columns in this block.

Use part 1 of the linked vertical polynomial proof on these
positive-density column sets, with n replacing q. It gives four
shared columns u_i and Ω(BM) lines succeeding there, with
u_i/n→t_i along a subsequence and six fixed integer pairs (U_l,V_l)
such that **every** choice of six signs is strictly separated by a
quadratic at the six numbers U_l+t_i V_l for some i. To recall why:
at X=−21/4,−319/120,−81/920,123/104 the values of the six lines with
intercepts (19,−4,2,13,−19,9), slopes (−5,−17,−10,−13,3,10) realize
every sign set as a circular interval in some increasing order. A
quadratic cuts that interval. A rational affine relocation of these
four abscissas into (0,1) preserves the property by transforming
the lines and clearing denominators, as do small perturbations of
the abscissas. A finite menu of four such disjoint neighborhoods
suffices: each possible weak limit of 1/n-weighted column sets is
dominated by Lebesgue measure and has positive mass bounded below.
At a positive Lebesgue density point of its density function, each
of four proportionally wide neighborhoods in a short rational interval
has positive mass. Compactness and openness of strict lower bounds on
open-set masses give a finite subcover with uniform positive bounds.
Average the resulting Ω(n⁴) choices per line to get common columns.

**Common local charts from rank, not a common partition hypothesis.**
Apply the site rescaling and restrict the matrix to these lines.
Choose at most five basis score columns. At each of the four fibers
refine their partitions jointly into at most 5P intervals, placing
cuts between labels. On each interval multiply each row by the
product of the squares of the basis denominators there. This is
positive even if poles lie between labels. Every retained score is
now a polynomial of degree ≤10D on that interval, since all are
linear combinations of the basis with unchanged coefficients. No
information about breakpoints of the other lines is needed.

Set W=√(A L_max). Discard lines whose centers at any selected fiber
are within W of a cut or a ladder-domain endpoint 1,M. At each
fiber each fixed slope loses O(P(W+1)) integer intercepts. The loss
is o(BM) since W=o(A). The remaining centers have common local
polynomial charts throughout their W neighborhoods, containing
arbitrarily many labels since W/g→∞.

**Dominant power without a zero.** For each remaining line at each
fiber expand the cleared polynomial at its chosen z as
Σ_{k=0}^{10D} a_k(y−z)^k, now allowing a₀≤0. Let N be the number
of available dyadic scales. For any two nonzero monomials,
|a_k|L^k and |a_j|L^j have ratio in [1/N,N] at only O(log N)
scales. Averaging over the four tests per line yields a single
R for which all but o(BM) lines have a uniquely dominant power at
each fiber, every other term smaller by a factor ≥N. Each polynomial
is nonzero by sign tests. Labels within g of z±L exist and lie in
the chart. Their scores are strictly positive, since g=o(L).
Consequently the dominant power is even with positive coefficient;
it cannot be constant since a₀≤0. Retain a positive density with
the same four exponents e_i≥2, fixed along a subsequence.

**Extract the six lines.** Split (c',j) by residues modulo (L,R).
A positive-density class remains in an integer rectangle of side
lengths comparable to M/L and B/R, both tending to infinity.
The finite multidimensional Szemerédi theorem gives six lines with

    c'_l=c'₀+L h U_l,     j_l=j₀+R h V_l,

for a bounded positive integer h: apply the theorem in a fixed
sufficiently large dense subsquare, ignoring the negligible outer
fringe. Equivalently use [density Hales–Jewett](https://annals.math.princeton.edu/2012/175-3/p06)
as in the linked proof, part 3. Pass to a fixed h.

**Contradiction.** Take a nontrivial column relation on the six
lines, fixing its signs along a subsequence (assign either sign to
zeros). Choose the separating fiber i and quadratic Q(b)=q₀+q₁b+q₂b².
All six centers at that fiber differ by O(L) and W/L→∞. Thus they
belong to **one and the same** interval of the common partition.
The relation holds there as a polynomial identity, from more than
10D distinct labels. Write v=(y−c'₀−j₀u_i)/(Lh). After positive
division of each polynomial by its individual a_e(Lh)^e, e=e_i,
the results converge coefficientwise to

    (v−U_l−t_i V_l)^e,

since |z−p(x)|≤g=o(L), h is fixed and the other powers are negligible.
The functional q₀[v^e]−(q₁/e)[v^(e−1)]+(q₂/binom(e,2))[v^(e−2)]
therefore has the prescribed strict signs on the six polynomials
even before the positive divisions. Applying it to the original
relation gives a strictly positive sum equal to zero.

Run python3 check.py for the sign table, shifted-power identities,
a denominator-clearing example and scale arithmetic. These finite
checks do not substitute for the density proof.
