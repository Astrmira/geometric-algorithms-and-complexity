# Independent high-radix reuse can become easy by simultaneous matching

This is a model-level limitation of an otherwise plausible
route around the [monotone radix depth barrier](../c1-exchange-depth-budget/README.md):
reuse a single reservoir across many unrelated high-radix
lines, using independent mixing in every round. Independence
is genuine in the model here and **not** an assumption about the
actual dependent geometric switch or shear tables.

Let N=B K labels be independently partitioned in each of d≥2
rounds into B indexed equal-size buckets of size K, each
partition uniform. If K≥12(4d)^d, then except with probability
```
                d B exp(−cK) + exp(−c BK/(4d)^d)
```
there is a single set of at most 2B labels meeting **every**
bucket of **every** round, with absolute c>0. No geometry,
site positions or independent label traces are assumed beyond
the explicitly independent equipartitions.

## 1. Matching all but a small residue

Interpret one label as a tuple of bucket indices, one per
round. Expose the first m=floor(N/2) labels in a fixed order.
Greedily select a label when all its d buckets are as yet
unmatched, then mark all those buckets. Stop selecting after
B−floor(B/d) matches. A proof that this number is attained
does not condition on how specific buckets look after m.

Indeed for every bucket the remaining count after m is
hypergeometric with mean ≥K/2, so all have count ≥K/4
except with probability dB exp(−cK) by the elementary
hypergeometric lower tail and a union bound. On this
event the same is true at each earlier exposure by
monotonicity. During exposures, regularity of the remaining
counts is determined by past revealed tuple coordinates.
Condition on that past at time t. The next label has
independent bucket identities across d rounds, distributed
according to the remaining bucket capacities of each round.
This follows because fixing coordinates of exposed labels
conditions each independent uniform equipartition
separately. The matching choices are deterministic given
the same past, and introduce no extra constraints.

While regularity holds and the target match count has not
been reached, each round has ≥B/d unmatched buckets, so
its next coordinate is unmatched with conditional
probability ≥(B/d)(K/4)/(BK)=1/(4d).
Thus the next label gives a new match with probability at
least p₀=(4d)^−d on these histories. For the probability
estimate declare artificial successes after either reaching
the target or losing regularity; each exposure now has
success probability ≥p₀ given its past. These indicators
stochastically dominate Binomial(m,p₀), by the conditional
uniform coupling or the usual lower-tail exponential
moment iteration. On failure with retained regularity
there are <B successes, all actual. Since K≥12(4d)^d,
mp₀≥2B, and the resulting tail is at most exp(−c m p₀).
This proves the matched count with the stated probability.
Finally for every still unmatched bucket choose one of
its actual labels; there are d floor(B/d)≤B such
buckets. The original matching has ≤B labels. This
finishes the 2B upper bound including small B (if B<d
the target is simply all B matches).

## 2. A consequence for independently ordered collecting lines

Suppose in each round the full label order is an independent
uniform permutation, cut into fixed ordered lines with
lengths divisible by L. Slice each line into consecutive
aligned L-label blocks. These blocks over all its lines
are an independent uniform equipartition within each
round. Consider any test family in which a trace consists
of the union of at most d intervals, one on a line of
each round. Extra restrictions on which intervals may
co-occur only decrease the hitting number. Every r-heavy
trace has some round interval of size at least ceil(r/d).
Take L=floor(r/(2d)) and assume L divides the specified
line sizes; in particular L>0 in the relevant regime.
Such an interval contains a whole aligned L-block, except
the case of an interval shorter than 2L which the
threshold excludes. Thus if L≥12(4d)^d, the same model
with the displayed finite failure probability has an
O(dN/r) strong net for these tests, rather than the
general deterministic O(d log(2d) N/r) bound below.
No asymptotic almost-sure claim is needed.

## 3. Deterministic improvement and a matched positive regime

Independence is not needed to save one factor of d. In the
notation of [the general radix capacity bound](../c1-exchange-depth-budget/README.md),
there are D collecting digits, of which J have line
capacity at least r/(2D). All other digits together
supply <r/2 actual labels even when their contributions
are added with repetitions. The high digits must supply
at least r/2 labels in union, hence one of their J
fixed ordered line partitions contributes an interval of
at least r/(2J) labels. These are distinct pigeonhole
thresholds; J can depend on r. If r<8J take all labels. Otherwise split every
line into aligned full blocks of L=floor(r/(4J)) retained
labels, omitting the last possibly short block. Any indicated
interval contains a full block: at most L−1 sites precede its
first aligned full-block start, and a full block cannot run
past the end of the line if the interval has ≥2L sites.
There are at most JN/L blocks in total.

Sample each label at probability min(1,ln(2J)/L). When
sampling is not certain, each full block is missed with
probability ≤1/(2J), so buying one actual label per missed
block costs ≤N/(2L) in expectation. Adding the sample
gives the deterministic-existence upper bound
```
           τ(r) ≤ O((N/r) J (1+ln J)),  J≥1.
```
The same bound holds when p=1 or r<8J, as its right side
then upper-bounds N up to an absolute constant; J=0 gives
no heavy tests as previously. No separate sample or
fresh-label charge per digit is needed.

In particular for the depth-d exchange models with three
collecting digits per round, this upper bound is
O((N/r) d(1+ln d)). At every fixed 0<α<1/2, taking
b=floor((log₂ N)^α) in
[the positive stretched construction](../c1-exchange-stretched/README.md)
gives s=Θ_α(ln d), and at r=Θ(dH) within its claimed
range its matching Ω((N/r)d ln d) lower bound is
therefore order-sharp **within this fixed-ordered-line
architecture**. This does not match or rule out larger
net values for the actual 3D sample under other balls.

The proof says nothing about constructing a correlated
geometry with the opposite (large transversal) behavior.
It also does not compare to the much smaller auxiliary
thresholds where the [positive exchange lower bound](../c1-exchange-stretched/README.md)
uses d≫log K, or to all traces of actual balls in R³.
It identifies one regime where simply allocating the
same reservoir to many independent high-radix partitions
will not provide large hitting set multiplicity.

Run `check.py` for exact capacity, alignments and a
small complete conditioning-law check.
