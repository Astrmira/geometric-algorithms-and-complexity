# Periodic thinning, arbitrary strides and circuit masks for one C1 sequence

Fix 0<δ≤1 and 0<η<1. There exists c₀>0 and one bounded injective
rational sequence in three-space with a countable library of rational
open unit balls containing B(0,1−η), for each of these regimes
(Z=log₂ N):

* fixed A>0: B=Z^A, G=Z;
* fixed 0<α<1/2: B=2^(Z^α/4), G=Z^(1−α) log₂ Z.

For every large N take **any binary periodic mask of period P≤N^c₀**,
with a≥1 ones per period and mean spacing h=P/a. Starting anywhere
take the first N selected terms. Keep any ≥δN of them. Simultaneously
for every integer k≥1 with hk≤B, every strong net for library balls
containing ≥k survivors costs

    Ω(N min{1,G/k}).

This includes all positive strides in range, even powers of two.
The period, not just its odd part, can be polynomial in N even
when h is constant. For example choose any half of the slots of
an even period of order N^c₀ and then delete half the selected
points adversarially. There is no loss proportional to the number
of chosen residues. The first regime matches VC and the trivial
bound. This advances the [odd stride theorem](../c1-hereditary-exchange/README.md),
not the free full-log polynomial-band problem. The finite worst-case
ball question in [arXiv:2612.15139](https://arxiv.org/abs/2612.15139)
is distinct from these quantifiers on one sequence.

## 1. Exponentially many roster choices

Use §§1–4 of hereditary exchange, with its n=H^(8d), m=n/H,
H=2^b and s, and the same hypotheses on d,b. Fix any family of
≤exp(√m) subsets of the m list slots **before randomization**.
There is a single list and table giving that lemma for every family
member of size w≥m/H, with Q=n/w and h there replaced by r=m/w.
Thus for j≥s integral with rj≤H, marks and other survivors from
the member satisfying

    |S|≤γ(s/j)w,   |U|≥λw

admit a path avoiding S with ≥c d j reports on U. Here λ>0
is fixed in advance. No union over all 2^m subsets as candidate
rosters is claimed; after choosing a roster, deletions are arbitrary.

Here are details replacing the small-union normality argument.
Write M₀=H³ for a mixing line length. In each round require only

    total roster labels on lines of count >4M₀/Q ≤ n/H^(5/2).

Given all permutations a particular roster occupies uniform w
positions. Compare independent Bernoulli(1/Q) draws conditioned
on count w, a factor ≤n+1. For specified excessive counts x on
specified lines the probability before conditioning is at most
the product of (e/4)^x by the binomial coefficient bound.
All choices cost at most (M₀+2)^(n/M₀); their log is o(n/H^(5/2)).
Thus failure is exp(−Ω(n/H^(5/2))) per round and roster, affordable
for the entire family. As before one does not condition the
subsequent round argument on future normality.

At a qualifying entry expose the permutations on excessive lines
first. Set profile and mark probabilities to zero there, banning
every candidate column containing one of the actual marks there.
The discarded survivor mass is o(n/Q). Take L=ceil(CQj), C=ceil(128/λ),
and t=floor(λL/64) in the box proof. There are M=(1−o(1))n/L
columns; L≤(C+1)H². Thus only o(M) columns were banned. The
interior profile mass is still ≥λ n/(2Q) since end and remainder
fractions are ≤λ/32+o(1) and regular densities ≤4/Q. At least
λM/16 columns therefore have profile sum ≥λL/(4Q)≥16j
(each contributes ≤4L/Q). Removing columns of mark sum >s/2
costs ≤4γ(C+1)M. With γ sufficiently small, cuts of size
≤(λ/128)M/H leave ≥λM/32 candidates.

On regular lines only, use the two count conditionings of §3:
profile, cut and conditioning log costs O(nb/H³+M/H) are
o(M 2^(−s)). Clean candidates still have probability ≥2^(−s);
their regular positions alone supply expected survivor count ≥16j
after conditioning on the mark placement, before fixing survivor
counts. Thus the two failure exponents are Ω(M 2^(−s)) and
Ω(jM 2^(−s)), uniformly in the exposed excessive-line positions.
Endpoint losses use **all** actual marks including excessive ones,
unchanged since 2H|S|≤2γn. Concatenation is unchanged.
Summing exponents over d/4 failures dominates respectively
O(w sb/j) for marks and O(w) for pairs, as in §3. The extra
√m log cost and the j menu are negligible since w/j≥n/H².
This proves the enlarged lemma.

## 2. Rotating roots rather than residue roots

Use the calendar and strict geometric placement of hereditary
exchange §5, including R≥256/δ a power of two, ε=δ/128,
D=(R+root)2^i, p=D−(R+root), b and d as there, but take
λ=δ/(64R). Assign index x≥0 to root

    floor(R {√2 x})

and read the low bits of **x itself** there, not a quotient. This
selects a subsequence from each full address tree. All strict signs
and private tangencies are unchanged. Distinct indices in one root
have different addresses. Take c₀=ε/1000. As in §5 keep roots
with p≤Z<p+D and min(Z−p,p+D−Z)≥εZ; at most δR/4 fail.

For each selected residue the root frequencies are 1/R+o(1)
uniformly in the starting phase. Indeed for any fixed nonzero
integer l, the frequency-l exponential average over T consecutive
visits in that residue is O_l(P/T), by geometric summation and
||lP√2||≥c/(|l|P) (distance to nearest integer, by conjugation).
Here T≥floor(N/P), so P/T=o(1). Approximate each interval indicator
above and below by fixed trigonometric polynomials with arbitrarily
small integral gap, e.g. use continuous ramps and Fejér means.
Hence ≥δN/2 survivors are in kept roots, independently of deletions.

## 3. Paying by density instead of by residue

The interval from the given start through the Nth selection has
length ≤Nh+P≤2Nh. In **each** kept root project this entire
interval, before root assignment, onto residues modulo 2^p.
Each parent sees consecutive child slots modulo 2^D with no
repetition since 2^(p+D)≥N^(1+ε) and h≤B=N^o(1).
Use full m-slot copies only; at a wrap the boundary aligns.
Loss per root is ≤2m·2^p=o(N) since m≤2^(εD/4) and D≤Z+2R.
Thus ≥δN/3 survivors remain. The number of ambient slots in
these copies summed over roots is at most 2RNh.

Inside a full copy the periodic selection before root assignment
is itself periodic with period ≤P: consecutive original indices
there differ by 2^p. This roster is among the permitted family
of §1: include all binary words of period ≤m^(1/4) truncated
to m, at cost exp(O(m^(1/4))). Indeed log₂ m≥εD/5 eventually
and D>Z/2. Root assignment and actual deletions now merely restrict
this roster. The sum of roster sizes w across all copies is ≤RN.

Drop copies with w/m<δ/(48Rh), losing ≤δN/24 survivors. Drop
also those with fewer than 2λw survivors, losing ≤δN/32.
Thus remaining w sum to ≥δN/5. In each such copy r≤48Rh/δ,
so j=max{s,ceil(k/(cd))} satisfies rj≤H eventually, as H
dominates B s by a diverging factor in both calendars. Apply §1:
a hitting set of size ≤γ(s/j)w in the copy leaves ≥λw unmarked
survivors and misses a k-heavy library ball confined to this copy.
Summing gives the theorem since ds=Θ(G).

## 4. More general masks

The same proof works when N indices in an interval of length
≤2Nh are specified by a fan-in-two Boolean circuit of ≤N^c₀ gates
on the binary **offset** in that interval, provided each root
has ≤2N/R selections. No periodicity is then required. This balance
is tested before deletions. Indeed offset in a copy is a constant
plus the slot index shifted by p bits, so O(Z) extra gates suffice.
Include all circuits of size ≤m^(1/4) on log₂ m input bits in
the family too: their log count O(m^(1/4) log m) fits. More
generally only the local circuit descriptions and enough total
survivors in kept roots are needed. This does not justify arbitrary
sparse masks concentrating on bad roots.

Run python3 -B check.py for finite arithmetic and roster controls.
