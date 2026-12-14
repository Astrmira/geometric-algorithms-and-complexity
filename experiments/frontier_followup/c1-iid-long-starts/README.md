# Fixed iid law, almost exponentially many starting indices

For each fixed ε>0 and 0<η<1 there exists one compactly supported atomless
law in R³ and a countable library of rational-centred open unit balls
containing B(0,1−η). Write L=log₂ N. Almost surely, eventually **every**
length-N iid block starting at any index from zero through

    floor(exp(N/L^ε))

obeys both bounds in [iid occupancy](../c1-iid-occupancy/README.md)
simultaneously for all its thresholds. Specifically, with τ the minimum
sample-site transversal of the k-heavy library balls and g=kτ/N,

* g=Ω(1+log₂(1+log₂(N/k))) for k≥L^δ, for each fixed δ>0;
* g=Ω(u/(1+min{log₂ u,log₂(v/u)})²) for 2≤k≤L,
  u=log₂ k and v=log₂ L. Also g=Ω(1) for k=1.

The law can depend on ε but not δ. This replaces polynomially many
starts; it does not claim an unrestricted iid statement, or a full
single-log C1 bound. The issue is exponential confidence: one atypical
entry line is much too probable to simply reject the whole table.

## 1. Robust occupancy lemma

Use precisely the local lemma parameters and tables of
[iid occupancy](../c1-iid-occupancy/README.md), extending k through
2d⁴ as there. Its failure probability can be replaced by

    exp(−Ω(np/d⁵)),

jointly over occupancy and independent permutations. Here n=H^(8d),
H=2^b, b=floor(D/(64d)), d₀≤d≤√D, H^(−3/4)≤p≤H^(−1/4),
h=floor(1/p), s=floor((log₂ d)/4). As there take s≤K≤d⁵,
β=γs/K, A=16hK. Fix small absolute γ and then sufficiently small
absolute ξ>0. Constants below are uniform for large D and d₀.

Call a permutation line anomalous if its entry count X lies outside
[m/2,2m], m=H³p. At a round require

    Σ_anomalous (X+m) ≤ ξ np/K,       total occupied ≤ 2np.

For each round conditional on the permutations (not on occupancy),
the counts are independent binomials. For small absolute t>0,

    E exp(t (X+m) 1_anomalous) ≤ 1+exp(−Ω(m))

by Chernoff and Cauchy-Schwarz using E exp(2tX)≤exp(m(e^(2t)−1)).
Thus the requirements fail with probability exp(−Ω(np/K)) even
after union over d rounds, since m≥H^(9/4), K≤d⁵. This probability
is paid **once**, not once per proposed net.

Now fix the occupied roster, a proposed bad subset of ≤β n/h
occupied labels, and the history before a round satisfying the
requirements at its entry. Reveal all anomalous line outputs first.
Their occupied positions are forbidden barriers, at most ξ n/(hK)
in number. Every anomalous line position, empty or not, is a hole
with no usable good site; there are at most ξ n/K holes. On ordinary
lines use the independent three-state model of
[stretched exchange §§1–3](../c1-exchange-stretched/README.md)
before conditioning on line totals. Occupancy probabilities are
between 1/(3h) and 2/h. The correction remains exp(O(nb/H³)).
This is a sequential estimate, with no conditioning on future entries.

Tile by h × 2A × h boxes as in iid occupancy. Retained volume is
≥n/2. A positive fraction of boxes have all three bounds

    bad probability sum ≤ 32βAh,
    holes ≤ 32ξAh²/K,       barriers ≤ 32ξAh/K

by summing (there are ≥n/(4Ah²) boxes). Fix one such box.
In the A paired slices discard pairs with either slice having
more than h²/16 holes, h/16 barriers, or h/32 ordinary bad probability
sum. This loses at most (1024ξ/K+1024β)A pairs, below A/2.
Within each remaining slice disregard endpoints whose row or column
contains a barrier. At least (1−1/16−2/16)h² ordinary cells remain,
with expected good count ≥h/5. The expected number of good endpoints
isolated from every other occupied cell in their row and column is
≥(h/5)(1−2/h)^(2h). The same bounded-difference variance argument
as in stretched exchange applies on the ordinary cells (changing
one cell affects ≤3 isolated indicators in total, conditional
variance ≤18/h). Thus except with probability exp(−Ω(h)) at least
ρh isolated endpoints exist, for a fixed ρ>0. Different slice pairs
are independent here, so losing half the remaining pairs costs
exp(−Ω(Ah)).

For the middle moves delete full columns with any barrier, more
than A/4 holes, or total ordinary bad probability >s/2. This deletes
at most

    (512ξ + 128ξ/K + 1024γ) h²

columns. Choose γ,ξ so this is below ρ²h²/16. Conditional on just
one pair of terminal slices, every undeleted interior column has
probability ≥2^(−s) of no bad site; conditional on this it has
expected good count ≥(3A/4−1)/(3h)−s/2≥3K. Independence and
the Bernoulli variance bound give probability ≥1/2 of reaching K
(for d₀ large). The matching argument in stretched exchange now
applies: two subsets of ≥ρh/2 isolated endpoints offer Ω(h²)
distinct columns even after deletions and equal-coordinate exclusions;
successes are independent for that pair. Union over subsets and A
pairs costs only exp(O(h)+log A). Thus failure to make Ω(Ah)
disjoint exchanges costs exp(−Ω(h² 2^(−s))). Barriers cannot be
hit on any of the three moves, including the terminal slices by
isolation. Holes are not being treated as extra random trials.

Independence across boxes, then conditioning on ordinary line counts,
gives round failure exp(−Ω(n 2^(−s)/(hK))) as before. Union over
the identity of ≥d/2 failed regular rounds uses sequential exposure:
each specified event includes the entry requirements before failure.
The log number of bad rosters is O(ns log d/(hK)), absorbed by
d 2^(−s)≫s log d for large d₀. Following all nonbad occupied labels
and swapping endpoint pairs therefore gives a bad-free path with
≥c₁dK occupied hits, exactly as before. Anomalous labels not used
as endpoints simply follow themselves. Taking K=ceil(k/(c₁d))
and summing over K proves the strengthened lemma.

## 2. Shorter generations

Set a=min{ε/8,1/4}, f=a/4. Use the same two banks of eight
equal-mass roots and private tangency recursion as
[compact odometer §§2–3](../c1-compact-odometer/README.md).
For exponent r=a in the occupancy bank and r=f in the far bank use

    q_i(j)=floor((i+j/8)^(1/(1−r))),   D_i(j)=q_{i+1}(j)−q_i(j)

at i≥0 and j=0,…,7. Skip zero lengths. These are cumulative
parent bits and new child bits respectively, starting at zero.
Every large z has a generation with .4D≤z−q≤.8D and D=Θ(z^r):
take i+j/8 nearest z^(1−r)−.6. By the mean value theorem the
fraction (z−q)/D lies in [.6−1/16,.6+1/16]+o(1), including floors.
Only the generation lengths change, not the mass of a parent
1/(16P), P=2^q. Use placeholders for small generations.

Poissonize each block with mean N. Estimates below are joint over
the random tables and sampling; after conditioning back to N
the cost is O(√N). No independence between overlapping blocks
or between different threshold tests is needed.

## 3. Occupancy bank, k≤D at z=L

Install the two menus and allocations in iid occupancy unchanged
at every sufficiently large generation. For each k use the menu
there with D in place of the cutoff L; bounded k use its fixed
large d argument. For the selected y and menu entry, there are PT
independent tables with label mean λ and occupancy p=1−exp(−λ)
in the lemma range, and

    PT np = Θ(N w/M),    M=Θ(d),    w=1/(8(j'+1)²),

where j' is the menu index, O(log D). Poisson splitting gives
independence even among labels with many children. A union over
subsets shows that at least half these tables succeed except with
probability exp(−Ω(PT np/d⁵)): the 2^(PT) factor is absorbed since
np/d⁵ tends uniformly to infinity. This exponent in magnitude is
Ω(N/(D³(1+log D)²)), hence dominates N/L^ε.

Summing transversal costs gives g≥c w log₂ d. The menu calculation
gives the second stated bound since log₂ D≤v for large N. For
k≥L^δ in this range the second menu has bounded index and
log d=Ω_δ(log L). These estimates also handle bounded k as in
iid occupancy, by monotonicity from a fixed d².

## 4. Far bank, k>D from §3

Use the far-bank construction of compact odometer §5 at
z=log₂ R, R=N/k, writing E=Θ(z^f) for its generation length.
For bounded R use the covering ball. For large R take the window
with t=floor(z−q), right endpoint T, and w=floor(log₂ E).
There are m=Θ(P 2^T w) positions in this window (all parents).
Each position has mass ≥c/(P E 2^T), hence independent Poisson
count with mean ≥c k/(E 2^(T−t)). Put h=ceil(C E 2^(T−t))
with fixed C≥2/c. Every h-heavy test on positions having at least
k/h samples each is empirically k-heavy. With all positions
available the h-heavy tests require ≥c' m E/h choices by §5.

Call a position poor if it has fewer than k/h samples. Its
probability is ≤exp(−Ω(k/(E 2^(T−t)))). By independence, the
probability of ≥c'm E/(2h) poor positions is at most

    exp(−Ω((m E/h) k/(E 2^(T−t)))) ≤ exp(−Ω(N/E²)).

Indeed the subset enumeration costs O((m E/h) log(2E)) in
the exponent, absorbed since k=Ω(L^a)
and E=O(L^f), 2f<a. Adding every poor position to any projected
sample net gives a net of the full h-heavy system: tests avoiding
poor positions are empirically heavy. Thus on success g=Ω(w),
which yields both required bounds (for k≤L here, z∼L).

Finally all failure exponents dominate N/L^ε by a growing power
of L. Conditioning, summing over k and starts, and then N is
summable. Borel–Cantelli and Fubini fix a single realization of
the menus and permutations for almost sure eventual success.
The estimates are simultaneous; δ need not enter the construction.

## 5. One law for every ε

In fact one may remove **all dependence of the law on ε**, allowing
the lower-bound constants and eventual cutoffs to depend on ε.
Install the preceding construction for ε_i=1/i at a private root
of mass w_i=2^(−i), i≥1. To avoid any countable separation
assumption, first descend a binary spine: at level i split the
remaining mass equally between this root and continuation. Use two
private tangent children exactly as in compact odometer §2; shrink
neighborhoods along the spine as well as in the installed trees.
The single infinite spine address has zero mass. Finite-depth
separation gives isolation of each root's internal tests against
all other roots. Use one global covering ball. Local covering balls
can also be made private by moving the root's private tangent center
slightly toward its site before shrinking the root neighborhood.

For fixed i the subsequence in this root is iid with its local law.
Almost surely for all large N every block starting through
exp(N/L^(2/i)) has between w_i N/2 and N local samples: Chernoff
and a union bound suffice. These m samples are consecutive in the
local subsequence, starting no later than the original start, and

    N/L^(2/i) ≤ m/(log₂ m)^(1/i)

eventually. Apply the proved assertion at m. For k≤m the normalization
loses only m/N≥w_i/2. The ratios N/k and m/k differ by a bounded
factor depending on i. For k≤log₂ m the small-threshold expression
at m is at least that at N since its v decreases. For
log₂ m<k≤L use the large-threshold bound at m instead, of order
log L. Likewise k≥L^δ implies k≥(log₂ m)^δ. For k>m the global
covering ball suffices. Intersect these almost sure statements over
i, then take any i with 2/i≤ε. This strengthens the opening theorem
without changing either threshold profile or the common-core condition.

## 6. Simultaneous adversarial deletion

The same estimates hold even if, after seeing each block, one may
delete up to floor(N/L^ε) observations arbitrarily. Keep the original
N in the formulas, but restrict k to the number remaining. More
generally §§3–4 allow any fixed constant multiple of this deletion
budget, for their own exponent ε.

In §3 augment the projected surviving net by every label touched
by deletion. Every originally k-heavy path in the contributing
tables either meets this augmentation or still has all its samples.
Thus total loss in the net lower bound is at most the deletion count,
negligible compared with Ω(N/D) since a<ε. In §4 choose C≥4/c and
initially mark positions with fewer than 2k/h samples as poor. The
same independent-subset argument bounds this initial cost. Each additional
position falling below k/h requires more than k/h deletions, so the
extra cost is at most O((N/L^ε) h/k)=o(N/k) since h=O(E²).
Bounded ratios are handled by the covering ball of the survivors.

For §5 choose i with 2/i≤ε. The local deletion count is at most
N/L^(2/i), eventually below m/(log₂ m)^(1/i). Apply the local result
for k up to the surviving local count, which is ≥w_i N/3 eventually.
For larger k again use the global covering ball. No union bound over
deletion patterns is needed.
