# Independent reuse: exact leading constants throughout the critical strip

Continue [the independent reuse model](../c1-random-reuse-transition/README.md).
There are d independent uniform orders of the same BK labels. A hits
every aligned K-block; F hits every union of at least dK distinct labels
made with at most one interval per order. Use the letters also for the
minimum costs. Suppose d tends to infinity, B≥d² with **no upper bound**,
and d/ln K tends to c in (0,∞). Then in probability

    A/B → a(c),                 F/B → f(c).

Define for x>1, t>1/x, with all logs natural,

    I_A(x) = x − x ln x + sup_{z>0} [x ln z − ln(exp(z)−1)],
    Z_t(s) = integral from 0 to t of exp(−s y) dy,
    I_F(x,t) = x [1 − ln x − inf_{s real} (s/x + ln Z_t(s))].

Then a(c)=1 for c≤1; for c>1 it is the unique x>1 with
I_A(x)/x=1/c. In contrast f(c) is the unique x>1 with I_F(x,1)/x=1/c
**even when c≤1**. Near-perfect aligned coverage need not imply
near-perfect interval coverage. These are model results, not a claim
of independent orders in 3D geometry.

Indeed the A saddle satisfies z/(1−exp(−z))=x, strictly increasing
from 1 to infinity. I_A decreases strictly (derivative ln(z/x)) from
1 to zero. In I_F change variables to u=xy: I_F(x,t)/x is one minus
the maximum entropy of a density on [0,xt] of mean 1. This follows
directly by relative entropy against the normalized exponential tilt;
the mean moves strictly from xt to 0 as the tilt parameter increases
from minus to plus infinity (derivative minus the variance).
The rate decreases continuously and strictly with xt by uniqueness
and full support, tends to zero at infinity (the tilt tends to 1),
and diverges at 1 by bounding the entropy of xt−u by 1+ln(xt−1).

## Necessary entropy

Fix m=floor(xB), x>1. For A in a single order, sampling positions
without replacement is upper bounded in probability by sampling with
replacement divided by the no-collision probability exp(−O(B/K)).
With replacement the coverage probability is

    m! B^(−m) [z^m] (exp(z)−1)^B ≤ exp(−B I_A(x)+o(B))

by the positive saddle and Stirling. There are exp((x/c+o(1))Bd)
proposals; orders are independent. This proves the lower bound for A,
including the deterministic floor B.

For F, the m+1 gaps of unselected positions form a uniform weak
composition of BK−m. For fixed real s, if the largest gap is ≤tK,
the numerator counting such compositions is bounded by

    exp(s(BK−m)/K) (Σ_{0≤j≤tK} exp(−sj/K))^(m+1).

Divide by binom(BK,m); the log probability is at most

    B [s + x ln Z_t(s) − x(1−ln x)] + o(B).

This holds simultaneously for any fixed finite grid of positive t;
ln K=O(d)=o(B). We need average gap control, not separate caps.
Fix small δ>0, truncate maximum gaps divided by K at a fixed integer
T>2, and round up to a positive grid of mesh ≤δ ending at T (use
the first positive value for zero). If the unrounded truncated mean
is ≤1+δ, the rounded mean is ≤1+2δ. For a T entry use the trivial
probability one instead of a gap constraint. For every other entry
use the **same** s minimizing s/x+ln Z_{1+2δ}(s). Replacing the
bound by one for T costs at most a constant times B per such entry,
independent of T since Z_T(s)≥Z_1(s); their fraction is ≤(1+2δ)/T.
Since ln Z_t(s) is increasing concave in t (differentiate, also at
s=0), Jensen and a union over exp(O(d)) profiles give probability
at most

    exp(Bd [−I_F(x,1+2δ)+O(1/T)+o(1)]).

Uniformly, any d intervals of lengths ≤TK, one per order, have
fewer than δdK/2 repeated occurrences with high probability. For
fixed positions each exposed label has conditional repeat chance
≤dTK/(BK−TK) relative to earlier orders. Union over ≤(BK+1)^(2d)
choices and over ceil(δdK/2) repeated draws costs at most

    (BK+1)^(2d) (C_{δ,T} d/B)^ceil(δdK/2) = o(1),

using B≥d² and exponential K. Hence an unrounded mean >1+δ would
give a missed heavy union by taking truncated gaps. If I_F(x,1)>x/c,
choose δ small then T large and union over proposals to exclude F≤m.

## Sufficient entropy: a local planting principle

We give the details because a first moment alone does not imply
attainability. Take fixed integers L,M,n, x=n/L. Partition each
order into H=floor(B/L) complete superblocks of length LK, each
subdivided into J=LM bins of almost equal lengths (for aligned
coverage take M=1). Ignore the final incomplete part for now.
Let Q be a fixed law on vectors of J bin counts summing to n.
Suppose every vector in its support certifies the desired local
condition regardless of within-bin positions. Write

    D = KL(Q || independent Poisson(n/J) counts on J bins).

If D/L < x/c, one can satisfy these local conditions using at most
(x+o(1))B labels with high probability, where satisfaction means
containing a feasible subconfiguration in each superblock.
We will only need monotone local tests repairable at constant cost
per failed superblock, as specified below.

First take U=floor(HLK/2) independent labels, each having d
independent coordinates uniform on the HJ bins. For m=nH fixed
selected labels in one order, plant independent Q vectors in the H
superblocks and uniformly assign the m labels to the resulting m
slots. Let W be this density relative to iid uniform bin choices;
write W_r for its marginal on any r specified labels. For p=r/m
let Q_p independently retain each slot with probability p and let
P_p be the product Poisson law with means pn/J. For the observed
counts v_h of the r labels in superblock h,

    ln W_r = Σ_h ln(Q_p(v_h)/P_p(v_h)) + O(ln(m+1)).

Indeed conditional on total r both count models give precisely the
respective marginal laws and both assign label names uniformly.
The conditioning factors are binomial(m,p) and Poisson(r) masses at
their means, polynomially bounded below. At p=1 use the point mass
for the binomial. By exchangeability and the entropy chain rule,

    E_plant ln W_r ≤ (r/m) E_plant ln W ≤ (r/m)(HD+O(ln(m+1))).

For the first inequality the successive conditional entropies
decrease, while the reference uniform cross entropy is additive.

Here are uniform fluctuation details. For 0<p<1, on its support
Q_p(v)=p^|v| (1−p)^(n−|v|) b(v), with
b(v)=E_Q Π_j binom(count_j,v_j). Thus the sum above, up to a
deterministic term, is the sum of

    g(v)=ln(b(v) Π_j v_j!)

over superblocks; g is bounded on its finite support, g(0)=0,
and the same statement holds at p=1. Moreover ln W_r≤C r+C ln(m+1):
the discarded terms are (m−r)ln(1−p)+r−r ln(n/J), with 0 ln 0=0.
To generate a planted marginal choose r slots without replacement
and, in each touched superblock, draw its Q vector and allocate bins
to its n slots in canonical order. Changing one chosen slot by a swap
alters at most two bounded summands for fixed vectors. Exposing the r
slots successively, the possible next choices couple by a transposition
of the remaining draw; thus conditional expectations have bounded
increments. Then expose at most r touched independent vectors with
bounded increments. Across d orders Azuma therefore bounds the upper
tail at εrd by exp(−Ω_ε(rd)), for fixed ε>0.

Truncate the d-order product density to require for every subset
of r≥m/d^5 selected labels

    Σ_orders ln W_r ≤ rd (D/n + ε).

Its planted probability is 1−o(1) by the preceding estimate and
binom(m,r)≤(ed^5)^r. Average this truncated density over all m-subsets
of the U labels to obtain Y of expectation 1−o(1). For two proposals
overlapping in r labels, condition on the common coordinates. The
two private parts are independent, and each conditional mean is
bounded by the common marginal density, with the large-r cutoff
enforced. Hence the product expectation is at most the corresponding
density supremum (the untruncated marginal integrates to one).
For r≥m/d^5 the overlap probability is at most

    binom(m,r)(m/U)^r ≤ exp(−r ln K + O(r ln d)).

Choosing ε with D/n+ε<1/c, these contributions sum to o(1).
For smaller r one can remove the O(ln m) loss entirely: the ratio
of Poisson(r) mass at r to binomial(m,p) mass at r is ≤1, since
conditioning the first of independent Poisson(r) and
Poisson(m−r) on their sum being m gives the binomial and Poisson(k) mass at k decreases
with integer k. Thus ln W_r≤C r, including r=0. By Cauchy–Schwarz
for the event E of a successful m-set,
Pr(E)≥(1−o(1))exp(−O(B/d^4)).

Upgrade this to high probability with o(B) repairs. Regard each
**entire label** as one independent variable. In the iid bin space
let E be the event of a successful m-set. If distance in label
Hamming metric to E exceeds ρB, every configuration in E, weighted
uniformly on its m certificate labels, has at least ρB mismatches
on those labels against each such distant configuration (otherwise
copy just the mismatched certificate entries). Thus its convex
distance to the distant set is at least ρB/√m. By
[Talagrand's product-space convex distance inequality](https://arxiv.org/abs/math/9406212)
the distant event has probability ≤exp(−ρ²B²/(4m))/Pr(E)=o(1)
for every fixed ρ>0.

For clarity, Hamming proximity alone at B=d² would still not yield
o(B/d) changes from that tail bound. Instead use **zero changes**
when B≤d³: all positive overlaps then fall above the sharpened cutoff
for large d, so the second moment is 1+o(1). When B>d³ apply convex
distance at threshold ρB/d: the exponent Ω_ρ(B/d²) dominates the
sharpened loss and diverges. In either case at most o(B/d) label
changes suffice in probability. Keep the certificate labels and repair
each lost bin hit with a real label in that bin, at cost o(B) overall.

To transfer to actual uniform orders, work on the full BK:
couple to the exact hypergeometric bin counts of the first U labels,
including the tail as one extra bin. Independently of the iid draws,
sample these target counts in each order. In each regular bin retain
a uniform subset of the iid labels up to the target count, shuffle
the excess labels uniformly into the deficits (including the tail),
then randomize within bins and complete all positions with the other
BK−U labels uniformly. Exchangeability in the U names conditional on
target counts makes each order exactly uniform, independently.

A certificate chosen after seeing iid bins could concentrate on
atypical bins. To control this let η=d^(-3). In every regular bin
the iid mean is μ=U/(HJ)=Θ(K); the target mean differs from μ by
a relative O(1/B+1/K) due to the tail and rounding. Call a regular
bin bad if either count differs from its own mean by more than ημ.
Binomial and hypergeometric Chernoff tails give expected total bad
bins O(dB exp(−Ω(K/d^6)))=o(B). In good bins the conditional
probability of losing any given iid label is O(η+1/B+1/K) by
uniform retention. Choose the nearby certificate before this
retention. Expected lost good-bin incidences are O(dm(η+1/B+1/K))
=o(B), since B≥d². For bad bins simply buy up to n real labels per
bin to restore any required count, and likewise restore any deficits
from changed coordinates. Bins have size tending to infinity.
Finally cover the incomplete tail separately at O(dL)=o(B)
cost by hitting every aligned block there, or, for intervals, by
placing points at both ends and at spacing ≤K. This proves the
planting principle in the needed form.

## Choosing the local laws

For aligned coverage take rational x>1 with I_A(x)<x/c and L
large through multiples of the denominator. Plant independent
Poisson(x) counts conditioned on all positive and total n=xL.
Then D/L→I_A(x): exponential tilting to positive Poisson(z) at
the saddle above leaves the conditional law unchanged, and the
probability of the mean total under that iid tilt is Θ(L^(−1/2))
by the lattice local central limit theorem (span one, finite
variance). Explicitly the conditioning probability is
exp(−xL)(exp(z)−1)^L (x/z)^n times this central probability.
This gives the claimed upper limit as rational x approaches a(c)
from above.

For intervals choose rational x with I_F(x,1)<x/c and t<1 close
enough to retain strict slack and xt>1. Draw n iid continuous
positions on [0,L] conditioned on maximal spacing ≤t, including
both boundary gaps. Use their counts in J equal bins as Q. Choose
fixed M so t+2/M<1. Any real placement of these counts after
rescaling positions by K has internal gaps <1 for large K.
At a superblock seam the two endpoint gaps could add to more than
one. Buying separate seam points would cost Θ(dB/L), too much.
Instead impose endpoint gaps ≤t/2 in the continuous
conditioning. Then across seams the sum is ≤t+2/M+o(1)<1, also
compatible with the tail treatment. This suffices to hit every
K-interval in every order, hence all required unions.

The conditioning has probability at least
exp(−L(I_F(x,t)+o(1))) on the exponential scale, including the
endpoint restriction. Here are details. The n+1 gaps are uniform
on the simplex of sum L. Choose iid gaps with exponential tilt on
[0,t] of mean 1/x+α<t for fixed α>0, parameter s_α. With probability
bounded below, both end gaps are ≤t/2 and the total is within
α(n+1)/2 of its expectation. This region has volume at least

    const · Z_t(s_α)^(n+1) exp((n+1)(s_α(1/x+α)−|s_α|α/2)).

On every such total u>L, the proportion of admissible slices
is no larger than at L by scaling down. Thus the volume is bounded
above by the desired probability times
((n+1)(1/x+3α/2))^(n+1)/(n+1)! using the positive orthant simplex.
Apply Stirling then send α to zero. Finally the unconditioned bin
counts are precisely independent Poisson(n/J) conditioned on total
n, which costs O(ln n) in entropy. Conditioning on spacing and
projecting to counts gives D≤L(I_F(x,t)+o(1)) by data processing.
Fix sufficiently large L and apply the principle. Sending x down
to f(c) finishes the proof.

Run python3 -B check.py for small exact checks of marginal truncation,
count entropy and the distinct-label menu, plus illustrative saddle
values. These checks do not substitute for the asymptotic proof.
