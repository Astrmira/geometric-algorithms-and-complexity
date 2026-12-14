# Description-budget thinning for one hereditary C1 sequence

Write Z=log₂ N. Fix 0<δ≤1, 0<η<1, a universal description machine
and either of the two calendars below:

* fixed A>0: B=Z^A and G=Z;
* fixed 0<α<1/2: B=2^(Z^α/4) and G=Z^(1−α) log₂ Z.

There are constants κ,c>0 and one bounded injective rational sequence
in three-space, with one countable library of rational-center open
unit balls all containing B(0,1−η), with the following property.
For **all** large N, choose N distinct nonnegative offsets F, integer
k≥1 and arbitrary starting index x≥0. Suppose

    1+max F ≤ 2NB/k,      K(F | N,k) ≤ κ N min{1,Z/k}.

K is plain program length in bits to print the sorted offsets; it
does **not** get x or the sequence as an oracle. Retain any ≥δN
of the terms at x+F. Every subset of survivors hitting all library
balls with ≥k survivors has size at least

    c N min{1,G/k}.

This removes the root-balance assumption in [periodic exchange §4](../c1-periodic-exchange/README.md)
and replaces a small polynomial gate budget by a nearly linear
**bit** budget. Fan-in-two circuits on offsets qualify with sufficiently
small constant times N min{1,Z/k}/Z gates (encode wires and interval
length explicitly). Arbitrary binary periods up to a small constant
times N min{1,Z/k} qualify for taking N consecutive selections when
mean spacing times k is ≤B: print the period and phase, and the span
is at most N times mean spacing plus one period. The display also
allows arbitrary deletions *after* such thinning. This is existence,
not an efficient sequence generator or a resolution of the free
polynomial-band problem. Compare the finite ball question in
[arXiv:2612.15139](https://arxiv.org/abs/2612.15139); the use of
local avoidance for description complexity is motivated by
[Rumyantsev](https://arxiv.org/abs/1009.3649), not claimed as a new
local lemma.

## 1. Balance without knowing the mask

Use the roots and calendar of [hereditary exchange §5](../c1-hereditary-exchange/README.md)
with R≥256/δ a power of two, ε=δ/128. Color all nonnegative
integers with R colors so that every qualifying translate has
≤2N/R occurrences of each color. Here is the argument even for
unbounded starts. Initially color independently uniformly.
For each distinct translate support of size N in the family take
one event of imbalance in any color. Its probability is ≤R exp(−N/(3R))
by Chernoff. At any one index the number of size-N events meeting
it is at most

    N · floor(2B) · 2^(κN+1),

since k≤2B, and any one of the N offsets can be that index.
Use the asymmetric local lemma with weight y_N=exp(−N/(6R)).
For κ sufficiently small the sum of weights at a site over N≥N₀
tends to zero as N₀ grows. Make it <1/(24R). A size-N event
depends only on intersecting supports, so its product of neighbor
factors (1−y) is ≥exp(−N/(12R)), enough for the lemma. Apply
to finite subfamilies and use compactness of the coloring space.
Counting support rather than span is important here.

## 2. A tail estimate for one prescribed roster

Use the independent random switches and uniform ordered list of
[hereditary exchange §§1–4](../c1-hereditary-exchange/README.md):
H=2^b, n=H^(8d), m=n/H, b→∞, d/b→∞, db=o(H),
s=floor(min{b,log₂(d/b)}/4). Fix w≥m/H prescribed slots among m,
Q=n/w, and j≥s integral with (m/w)j≤H. Fix λ>0 small.
With failure probability at most

    exp(−a w min{1,b/j})                                      (1)

the following holds simultaneously for all disjoint marks S and
unmarked survivors U on these slots:

    |S|≤γ(s/j)w, |U|≥λw ⇒ a path avoids S and reports ≥c₁dj on U.

All positive constants here depend only on λ. The key is to split
the two reasons for trimming a mixing line: **moderate** crowding
matters only for survivor mass; **severe** crowding can block whole
columns, but is exponentially more expensive per occupied site.

Indeed fix C=ceil(128/λ), L=ceil(CQj), t=floor(λL/64), M the
number of whole columns of length L as in periodic exchange.
Then ML=(1−o(1))n, L≤(C+1)H². Require on entry to each round:

1. roster occupancy on lines of fraction >4/Q totals ≤λw/8;
2. roster occupancy on lines of fraction >1/2 totals ≤ξw/j,
   where ξ=λ/(4096(C+1)).

Given the switches the roster occupies uniform w positions. Compare
independent Bernoulli(1/Q) conditioned on total w, costing ≤n+1.
Specifying the exceptional lines and their positive counts costs
≤(H³+2)^(n/H³) choices. For each count l the binomial bound gives
(eH³/(Ql))^l, at most (e/4)^l or (2e/H)^l respectively.
Thus violations cost exp(−Ω(w)) and exp(−Ω(bw/j)) respectively,
even summed over rounds: w≥n/H² and w/j≥n/H². This conditioning
is only for estimating violations, not future switch probabilities.

At a qualifying entry expose the >1/2 lines first, banning every
column with a mark there (≤ξw/j≤2ξ(C+1)M columns). On all lines
above 4/Q ignore survivors for the profile; on lines between 4/Q
and 1/2 still randomize **marks** normally. Elsewhere use actual
survivor and mark fractions v,u. Thus 0≤v≤4/Q and total v-mass
is ≥7λw/8. On nonexposed lines u≤1/2 and u+v≤1; on exposed
lines use both fractions zero. Ends and remainders remove at most
(λ/32+o(1))4w, leaving ≥λw/2 in interiors. At least λM/16
columns have interior v-sum ≥λL/(4Q)≥16j by the cap. Discard
whole-column u-sum >s/2 at cost ≤4γ(C+1)M. After bans and any
endpoint cut of size ≤ρM/H, ρ=λ/128, at least λM/32 candidates
remain for sufficiently small γ.

For clarity the remaining probabilities are those of hereditary
exchange §3. For each profile and cut, independent mark bits on
unexposed lines leave each candidate clean with probability ≥2^(−s).
Chernoff gives ≥(λ/64)M 2^(−s) clean except with probability
exp(−Ω(M 2^(−s))). Conditioning on line counts, enumerating
profiles and cuts costs log O(nb/H³+M/H)=o(M 2^(−s)).
For fixed S,U after mark placement, on lines with roster fraction
≤4/Q use independent survivor bits of means v/(1−u) in remaining
positions. Every such clean candidate has expected ≥16j interior
reports, independently across columns before count conditioning.
For any cut, missing j in all clean candidates costs
exp(−Ω(jM 2^(−s))); count and cut corrections are absorbed again.
The bounds hold uniformly in the initially exposed lines' outcomes.

Over ≥d/4 qualifying failures of the first kind, union over S
and rounds costs log O(w sb/j+d), absorbed by Ω(w d 2^(−s)/j).
For the second kind log O(w+d) is absorbed by Ω(w d 2^(−s)).
These follow by iterated conditioning on the past only. Both
remaining exponents dominate the exponent of (1). Thus except
as in (1), at least d/2 rounds succeed per pair. The matching
and exchange proof of hereditary exchange §4 applies unchanged:
all actual marks enter the endpoint loss 2H|S|≤2γn. This proves (1).

## 3. Amplification across the geometry

Read the low bits of the absolute index in its color root as in
periodic exchange §2. Use D=(R+root)2^i, p=D−(R+root),
b=ceil((A+4)log₂ D) or ceil(D^α), d=floor(εD/(32b)),
λ=δ/(64R). Use **independent** tables and lists for every
m-slot copy at every parent, not one repeated list. To see that
this is allowed, isolate each copy by an extra finite branching
level of privately tangent sites (one per copy) and put that copy's
own finite patch there. This is precisely the iterated strict
placement of hereditary exchange §5, with two levels per block:
the high child bits choose copy, low bits choose slot. Use summable
center increments over both levels, translate each zero child to
its parent, and keep strict signs on all descendants. Thus all
eventually-zero addresses remain rational, and tests are confined
to their own copies. Small levels can use placeholders.

For given N keep the roots with p≤Z<p+D and both margins ≥εZ.
At most δR/4 are lost by hereditary exchange §5, so ≥δN/2
survivors are in kept roots. In each kept root project **all**
x+F before coloring onto its first p+D bits. No repetitions
occur since 2^(p+D)≥N^(1+ε)>2NB. The resulting rosters total N
per root. The sum of capacities m of touched copies per root is
≤2NB/k+2m·2^p≤3NB/k: each parent sees a consecutive cyclic
interval before masking, and m·2^p=o(N) by the calendar.

Put h=max{1,B/k}. Ignore rosters with w/m<δ/(48Rh), losing
≤δN/16 survivors across roots. For others put
j=max{s,ceil(k/(c₁d))}. Then (m/w)j≤H eventually since h k≤2B
and H/(Bs)→∞. Moreover

    min{1,b/j} ≥ c₂ min{1,Z/k}

uniformly, since s≤b and bd=Θ(Z). Write f=min{1,Z/k}.
For a fixed root, N,k,F and phase x mod 2^(p+D), the probability
of ≥δN/(16R) total w in nonignored copies failing (1) is at most

    2^(N H/m) exp(−a c₂ f δN/(16R)) ≤ exp(−c₃ Nf).

Indeed there are ≤NH/m such copies and independent failures,
m≥2^(εD/5) eventually, H=N^o(1), f≥N^(−o(1)).
There are only polynomially many phases since D≤Z+2R.
Union over roots, phases, k and ≤2^(κNf+1) descriptions per k
is summable over N on reducing κ. Hence a single choice of tables
works eventually by Borel–Cantelli. No independence across N is
needed. A bound on *local* description complexity was never used.

Finally drop failing copies (≤δN/16 loss) and copies with fewer
than 2λw survivors (≤2λRN loss). Remaining w sum to ≥δN/4.
For γ≤λ, a net of ≤γ(s/j)w marks in any such copy leaves ≥λw
unmarked survivors, so (1) supplies a missed k-heavy confined ball.
Sum the costs using ds=Θ(G). This proves the claim.

Run python3 -B check.py for reduced exact controls, not a finite
verification of the asymptotic probability theorem.
