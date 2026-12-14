# One 3D unit-ball sample for stretched-exponential thresholds

Let P=floor(log₂ N). Choose a power of two H=2^b with H≥P and
b=o(sqrt(P)), and set d=floor(P/(8b)). For sufficiently large
N choose
```
    s = floor(min(b, log₂(d/b))/4).
```
Then there is **one** set of N distinct rational sites in R³
with the following simultaneous bounds for all integers
1≤r≤c₀ dH:
```
       τ(r) ≥ c N min{1, d s / r } .
```
Here τ(r) is the minimum actual-site transversal of r-heavy
open unit balls and constants c,c₀>0 are absolute. The
witness balls may all share the origin. The construction is
existential: the underlying randomly chosen retained table
and permutations succeed with probability tending to one.
No efficient search for a successful table or useful
coordinate bit bound is asserted.

For b=Theta(log₂ P) the bound recovers the full normalized
log N factor to any fixed logarithmic power, as in
[note 117](../../../notes/117_shared_polylog_thresholds.md).
For b=floor(P^α) with fixed 0<α<1/2, it instead gives the
normalized factor Omega(P^(1−α) log₂ P) on the **same**
set at every threshold through c₀ d·2^(floor(P^α)).
This exceeds every fixed power of log N in threshold reach,
at the stated loss in the normalized lower bound. It neither
claims the full logarithm there nor reaches r=N^β for
fixed β>0. The change is a new choice of the adversarial
entropy scale, not a new geometric realization.

## 1. The retained switch table

Use the same transport as [note 117 §§1–2](../../../notes/117_shared_polylog_thresholds.md):
d rounds, each with one independently uniformly permuted
digit line of radix H³, then identity digits of radices
H, H³, H. There are n=H^(8d)≤N positions. Retain each input
label independently with probability 1/H. A path follows
the permutation for free, then at an identity digit moves
from x to y, collecting retained inputs in (x,y] on its
current line if y>x and none otherwise. Identity moves
may pass through empty positions. Distinct steps of a path
collect distinct inputs, according to the highest original
digit differing from its starting word.

Fix an auxiliary integer s≤k'≤H and a proposed net S of
size ≤β n/H, where
```
                       β = γ s/k'
```
and γ is a sufficiently small positive absolute constant.
A normal entry has retention fraction in [1/(2H),2/H]
on every current permutation line. Fix the retained labels,
S and preceding permutations, with the current entry normal.

For this round consider independent three-state output
positions, with good, bad and empty probabilities equal to
the actual three proportions on each permutation line.
The true permutation model is this model conditioned on
the correct counts on every line. For a multinomial with
probabilities a_j/H³ for integer a_j, its count vector
(a_j) is a mode (move a unit from any overrepresented
positive-probability coordinate to an underrepresented one);
so its probability is at least (H³+1)^−3. Conditioning all
lines therefore costs at most exp(O(n b/H³)). This conditioning
is only within the current round.

## 2. A light box in the independent model

Put L=16Hk'. As before use disjoint H-by-2L-by-H boxes
in the three identity coordinates, omitting at most half
the positions. There are B=Theta(n/(L H²)) boxes. At least
half are light, with total bad probability at most
16β L H, by the global sum bound |S|≤βn/H.

Pair the parallel slices at b₀ and b₀+L; these L pairs
use disjoint slices. Discard any pair in which a slice
has total bad probability >H/4. This discards at most
64β L pairs. The remaining slices each have at least H/4
expected good sites. A good site is isolated if all
other sites in its row and column are empty. As in note
117 §2, there are at least δH isolated good sites except
with probability exp(−Ω(H)), for a small absolute δ>0:
the expected number is at least (1−2/H)^(2H)·H/4;
revealing each cell changes the count by at most three,
and comparing to its empty state yields conditional
variance ≤18/H per cell. The bounded-difference
exponential moment at fixed small tilt then has
variance bill O(H), giving the stated tail. Independence
of pairs and a binomial bound show that at least L/2
pairs have sufficiently many isolated good endpoints
on both slices, except with probability exp(−Ω(HL)).

Now condition only on the two terminal slices of one
qualifying pair. For endpoints (a,b₀,c) and
(a',b₀+L,c') with a≠a', c≠c', exchange them in either
direction by changing the first, middle and last
identity coordinates in that order. The first and last
changes are safe by isolation, and the decreasing middle
change is free. The increasing change must use column
(a',c), where it should see at least k' good points and
no bad. Throw out columns whose total bad probability
in the whole box exceeds s/2. At most
```
        (32 β L H)/s = 512 γ H²
```
columns are thrown out. In any remaining column, probability
of no bad points in the interior is at least 2^−s:
for u∈[0,1/2], concavity gives log₂(1−u)≥−2u.
Conditioning on no bad points maintains independence and
gives expected good count at least
(L−1)/(2H)−s/2≥7k'. Its probability of reaching k' is
at least 1/2, for example by the independent Bernoulli
variance bound and Chebyshev.

Every candidate endpoint edge uses a different column by
the two isolation properties, so these successes are
independent for this pair conditional on its two slices.
Among any two subsets of at least δH/2 isolated endpoints
there are Ω(H²) feasible edges even after deleting equal
coordinates and the unsafe columns, taking γ small
enough absolutely. If the maximum matching has size
<δH/2, unmatched left/right subsets of these sizes have
no successful edges. A union bound costs at most 4^H and
fails with probability exp(−Ω(H² 2^−s)), since s≤b/4.
We have not conditioned on any other slice, which could
lie in an interior column. Union over the L≤16H²
individual slice pairs and over the previous independent
slice-count event keeps this exponent. Success gives
Ω(LH) disjoint endpoint pairs, each with two safe paths
and at least k' hits in one direction.

## 3. Keep the entropy bill in its true scale

Independent light boxes and the within-round conditioning
above show that a normal round fails to have Ω(n/H)
disjoint successful pairs with probability at most
```
  exp(−Ω(n 2^−s/(H k')) + O(n b/H³))
      ≤ exp(−Ω(n 2^−s/(H k'))).
```
Indeed k'≤H and 2^s≤H^(1/4), so the correcting exponent
relative to the main one is O(b H^(−3/4)). All constants
are independent of N, H, s, k'. The O(B) choice of
failed light boxes is absorbed by the box exponent.

For fixed retained labels of cardinality ≤2n/H, fixed
S and k', the event that at least half the d rounds
have normal entry **and** fail has probability at most
```
          2^d exp(−Ω(d n 2^−s/(H k'))).
```
This follows iterating over a specified subset of rounds:
at each step normality depends only on the retained
labels and previous permutations. It does not condition
on any future normality event. For a given k', the
number of S under its cap is at most
```
 exp(O((n/H) β log(2/β))) ≤ exp(O(n s b/(H k'))).
```
This is the critical improvement over replacing the
adversarial entropy factor by b² while fixing the unsafe
column exponent as a positive fraction of b. By the chosen
s,
```
       d 2^−s/(s b) ≥ (d/b)^(3/4)/s → ∞ .
```
Thus union over S and all at most H auxiliary integers
still costs o(1) probability (the main exponent is also
much larger than d+b, uniformly). For example its minimum
over k' is at H and grows as
Omega(d n/(H^(9/4))), where n=H^(8d).

Independently verifying normality: conditional on all
permutations, every entry line has H³ distinct original
inputs and retained cardinality binomial of mean H².
A union bound gives failure probability at most
2dn exp(−Ω(H²))=o(1), using H≥P and n≤N.
When all entries are normal, the retained total lies
in [n/(2H),2n/H]. Average the preceding union bound
over retained inputs in this mass bracket, then intersect
the normal event; no future conditional cost is paid.

In the resulting single good table, start one path at
every good label. On a successful round exchange each
selected endpoint pair and leave other paths following
themselves. Each round ends with exactly one path at
each good label, so at least d/2 successful rounds collect
Omega(d k' n/H) hits summed over all paths while avoiding
S. At most 2n/H paths give one trace of ≥c₁ d k' distinct
retained hits. For given r≤c₀ dH, use
k'=max(s,ceil(r/(c₁d)))≤H by taking c₀<c₁. The absence
of S on that trace proves a hitting lower bound
Omega((n/H) min{1,d s/r}) in the same retained table
at all these r.

## 4. Actual unit balls, isolated copies, and N sites

The exact rational 3D unit-ball realization is the unchanged
one in [note 117 §1](../../../notes/117_shared_polylog_thresholds.md)
and [note 108 §5](../../../notes/108_interval_switches.md).
For reference, read input digits low first, use weighted
site exponents G(w)=1+Σ D_i(w_i)B_i with D_i(z)=3^z at
identity digits and z+1 at permutation digits, and
B_{i+1}=16 B_i max_z D_i(z). Use output angular parameter
T(v)=Σ_identity C^(−3D_i(v_i)B_i)+Σ_perm v_i C^(−B_i)
at large integer base C. Site (C^(−4G(w)),V(T(v(w))))
uses the rational unit-circle map V. For start word a
and output t choose u=C^(−4G(a))/16, axial center
2u/(1+u²) and radial vector (2u²/(1+u²))V(T(t)).
Unit-ball membership is the same exact inequality
```
  (1+u²)(1−V(T(v(w)))·V(T(t))) < 2z−z²,
  z=C^(−4G(w))/(2u/(1+u²)).
```
For w≤a the right side excludes. Otherwise compare the
highest input difference i and lowest output difference j
by their strict separated exponents; j<i excludes, j>i
includes, identity j=i gives the interval comparison,
and permutation j=i excludes. Equal prior outputs identify
the correct line, and equal permutation output on that
line forces equal input there. A finite C suffices for
all signs. Centers are of norm <1, so every unit ball
contains the origin. All labels and centers are rational.

Make floor(N/m₀) disjoint copies of the retained table
of size m₀, isolated by one new lowest identity digit
naming the copy, left unchanged in its queries. This
is the same exact geometric transfer, which never
selects points in a different copy. Since m₀≤2N/H,
these copies occupy N−o(N) sites. Any leftover sites
can be placed rationally outside all finitely many
witness balls. Summing the per-copy bounds proves the
theorem without any rounding shift in r.

The proof gives high-probability existence of the finite
tables; `check.py` controls parameter exponents, exact
conditioning/round arithmetic and reduced toy switches.
It is not a claimed computational replay of the gigantic
asymptotic random construction.
