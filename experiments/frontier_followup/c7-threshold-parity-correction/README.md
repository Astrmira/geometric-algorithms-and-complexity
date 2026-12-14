# The parity correction for the high-threshold transversal

In the prescribed switched-prefix table let Q=q^(d−1), q≥2,
k=d+2−r (misses needed to avoid all heavy traces), and τ the
minimum transversal. Write

    Φ(z) = floor(z/2) + (1−1/q) · (z mod 2).

For every d≥1 and 1≤r≤d+1,

    τ ≥ Q Φ(k).

For k=1 the exact answer is Q by the disjoint constant-word paths.
For every fixed q and 2≤k=o(d), using the one-skip construction,

    Φ(k) ≤ τ/Q ≤ Φ(k) · [1+exp(−(√(2 log 2)−o(1))√(log(d/k)))].

In particular at r=d−1 the limit is **2−1/q** rather than the
linear-potential value 3/2 when q>2. For fixed odd k≥3 the additive
parity premium is (q−2)/(2q). For growing k the stated relative error
need not resolve an additive constant. The lower bound transfers
to strong nets on realizations; the upper bound concerns only the
prescribed table, not all balls.

## Lower bound: a nonlinear integer potential

Starting with zero at every word, keep z(w), the minimum number of
misses among paths avoiding all marks and arriving at w. These minima
are finite because switches are always available. At an endpoint add
one exactly where marked. At an internal layer, on a q-word fiber in
the current digit, write x for the old values, y for the new. At an
unmarked word i a hit can stay, so y_i≤x_i. At *every* word

    y_i ≤ 1 + min_{j≠i} x_j

by a switch. A mark forbids the stay; it is not a free zero-hit stay.

The increase of ΣΦ is at most the number of marks in the fiber.
Indeed each unit increment costs either 1/q or (q−1)/q. If no word
increases by more than one, this is immediate. Otherwise there is a
unique strict minimum x_i=a and i is marked. Let the second smallest
value be a+D with D≥1. All other entries fall to at most a+1. Hence
the total increase is bounded by

    F(D)=Φ(a+D+1)−Φ(a)−(q−1)[Φ(a+D)−Φ(a+1)].

Here F(1)=1, and each increase of D adds at most (q−1)/q while
subtracting at least (q−1)/q. Thus the entire fiber increase costs at
most one, paid by the mark at i. Summing through all layers and using
final z≥k on all Q words proves the bound. The odd correction is made
tight locally when (0,2,...,2) becomes (3,1,...,1) by one mark.

## Upper bound: one middle digit joins two conditional blocks

For k=3 split the layers into a left flank, one internal layer j, and
a right flank, with both flanks long. On each flank take a one-skip
cover (forcing at least two misses) **only on words whose digit j
is nonzero**. At layer j mark exactly the words whose j digit is zero.
The ancillary digits are copied freely except for this one condition.
The flank rule uses only its strictly internal digits and allows both
endpoint tests to miss independently. Even when the global path changes
a flank endpoint's digit this cannot affect its projected internal word.

An avoiding path enters the central layer with digit a and leaves it
with b. Each nonzero a costs at least two misses on the left and each
nonzero b at least two on the right, since digit j changes nowhere else.
If a=b=0 the central hit is forbidden, so this case cannot occur.
If exactly one is zero, the central switch adds the third miss.
If neither is zero there are already four. With failure fraction ≤e
in each one-skip scheme, the normalized cost is at most

    1/q + 2(1−1/q)(1+e) ≤ Φ(3)(1+e).

For odd k≥3 add (k−3)/2 disjoint ordinary one-skip blocks. For even k
use k/2 ordinary blocks alone. In the odd case reserve one layer for j,
and partition the rest evenly among the two flanks and the ordinary
blocks, with the flanks immediately adjacent to j. A block of length m
uses m−2 internal digits. All these lengths are Θ(d/k), so the stated
bound follows from the one-skip rate; the individual misses add.

Run `python3 -B verify.py` for exact local potential checks over all
initial values 0..4, all mark subsets at q=2..6, and explicit seven-layer
controlled examples at q=2..5. The short controls use the single-digit
flank seed, not the limiting front constant.
