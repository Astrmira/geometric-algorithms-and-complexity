# Sharp whole-axis cubic envelope in a common-evaluation fiber

This is a sharp special affine-rank-three theorem, stronger
than the general endpoint-charge bound on this natural
coefficient hyperplane.

**Theorem.** Consider n distinct real cubics that all have
the same value at one real time τ. For the entire real-axis
strict-winner word (compress consecutive repeated labels),
the sharp maximum length in this class is

```
n=1: 1; n=2: 4; n=3: 7;
n≥4: 4n−6.
```

The sharp examples can be rational and have a common zero
at τ=0. The theorem is for this common-evaluation fiber,
not for all affine coefficient rank-three cubics.

## 1. Reduction to two quadratic envelopes

Translate the common time to zero and subtract their common
value, operations that preserve winner comparisons.
Write p_i(t)=t q_i(t), with real polynomials q_i of
degree at most two.

On the positive half-axis the upper envelope of the p_i
equals the upper envelope of the q_i. On the negative
half-axis it equals the lower envelope of the q_i. Each
quadratic-envelope word is DS2: four alternating strict
winner occurrences of two labels would force three zeros
of their quadratic difference. With k active labels a DS2
word has at most 2k−1 runs.

Let U be the set of labels winning strictly somewhere on
the positive half-axis, and D the analogous set on the
negative half-axis. Set k_+=|U|, k_−=|D|. The full
winner word is the concatenation of the two half-axis
words, after possible compression at zero.

**Crucial cross-half restriction.** If a label A repeats in
the positive upper word, there is a distinct label B winning
strictly between two of A's runs. At three positive times
q_A−q_B has signs +,−,+. It must be a genuine quadratic
with two distinct positive roots and positive leading
coefficient. Therefore q_A−q_B>0 for every negative t.
Label A can never be a lower-envelope winner on the
negative half-axis, since B is always below it there.
Similarly, if A repeats in the negative lower word,
a quadratic difference has signs −,+,− at three negative
times, so A is strictly below some other label throughout
the positive half-axis and cannot win that upper envelope.

Consequently every label winning in **both** halves appears
only once in each half. In particular, if both half-axis
words have repeated labels, each has at least one label
exclusive to its own half.

If both have repetitions, then k_+,k_−≤n−1, and hence
the total length is at most

```
(2k_+−1)+(2k_−−1) ≤ 4n−6.
```

If just one half has repetitions, the other consists only
of single occurrences and lacks at least one exclusive
label of the repeated half. Thus the total is at most
(2n−1)+(n−1)=3n−2. If both halves consist only of
single occurrences their total is at most 2n, also
≤3n−2 when n≥2. For n≥4 the larger of these bounds
is 4n−6. For n=3 it is seven. For two labels the
ordinary cubic pair bound is four; the one-label case
is immediate. This proves the upper, including all
ties or coefficient degeneracies that still permit
strict winner intervals.

## 2. Sharp rational construction for every n≥4

Let m=n−2, and use two baseline quadratics

```
T(t)=t²+1/4,     B(t)=−t²−1/4.
```

For i=1,...,m take the rational unit-circle parameters

```
a_i=(1−i²)/(1+i²),  b_i=2i/(1+i²),
Q_i(t)=a_i t²+b_i t−a_i/4.
```

They have exact tangencies to opposite baselines:

```
T(t)−Q_i(t) = (1−a_i)(t−1/(2i))²,
Q_i(t)−B(t) = (1+a_i)(t+i/2)².
```

Thus each middle quadratic touches T from below at its
own distinct positive time, and B from above at its own
distinct negative time. Now choose a single small
positive rational e and replace every Q_i by

```
Q_i^e(t)=Q_i(t)+e t.
```

On the positive half-axis it protrudes strictly above T
in a narrow bounded interval around 1/(2i). These intervals
are pairwise disjoint for sufficiently small e. Outside
its protrusion each Q_i^e is below T, and B is always
below T. Hence the positive strict winner word alternates
baseline T with the m distinct middle labels, yielding
2m+1=2n−3 runs.

On the negative half-axis the same perturbation creates
a narrow dip strictly below B around -i/2. These dips
are also pairwise disjoint and outside them B is the
strict minimum. The negative lower word has another
2m+1 runs.

For an explicit rational choice working for every m,
take e=1/[1000(m+1)^6]. For the positive protrusions
use intervals of radius δ=1/[8(m+1)^2] around 1/(2i).
They are disjoint and positive. Since 1−a_i≥1 and
the boundary times are less than 1, the quadratic
squared-distance term δ² strictly exceeds e t there,
while at the center the protrusion is positive.
A concave quadratic Q_i^e−T therefore has exactly
two roots in that interval and is positive between
them only. For the negative dips use intervals of
radius 1/8 around -i/2. They are disjoint and negative.
At their endpoints |t|<m+1 and
1+a_i≥2/(1+m²), so (1+a_i)/64 exceeds
e|t|. The convex quadratic Q_i^e−B is negative
at its center and positive at both endpoints, giving
exactly the desired dip interval. These are strict
rational inequalities for all m≥2.

Finally multiply the entire quadratic bank by t:

```
p_T=t T,   p_B=t B,   p_i=t Q_i^e.
```

All cubics have the same value zero at t=0.
On t<0 the p-upper envelope is the q-lower envelope;
on t>0 it is the q-upper envelope. The labels close
to zero on the two sides are respectively B and T,
which are distinct. Thus their concatenation has
exactly 4n−6 literal whole-axis runs.

## 3. Small sharp cases

For n=2 take p_A=0 and p_B=t(t²−1), whose strict
word is ABAB. For n=3 let

```
q_A=0,
q_B=−(t−3)²+1/100,
q_C=−2(t−1)²+1/100.
```

On t>0 the two small positive bumps are disjoint,
so the upper word is A C A B A. On t<0, both
nonzero quadratics are negative, and their difference
q_B−q_C=t²+2t−7 has exactly one negative root.
Thus the lower word is C B. Multiplying by t gives
the full word C B A C A B A of length seven.
The single-label case is immediate.

## Independent exact physical controls

The checker constructs the actual rational cubics
for every n=2,...,16 with the above specified e.
It isolates the roots of every pair difference
exactly, grouping shared roots (including the
common zero) by polynomial gcd and interval root
counts. It checks all roots are simple within each
individual pair and evaluates every distinct open
root cell, including both unbounded tails, by
rational arithmetic. The observed entire words
have lengths 4,7,10,14,18,22,...,58, precisely the
theorem's sharp formula. For n≥4 the negative and
positive half-axis lengths are each exactly 2n−3.
Some nonzero pair-root groups also coincide; they
are not falsely treated as disjoint root times.

Run `python check.py`. This is a complete
common-evaluation-fiber extremal theorem, not a
claim of sharpness of the whole affine-rank-three
class or a general marked-pair solution.
