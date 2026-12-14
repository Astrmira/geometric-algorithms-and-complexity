# Sharp start-window transition for iid ball nets at superlinear log moments

Let N observations in a block of an iid stream start at any offset
0 through S=S(N), a prescribed nonnegative integer. Put L=ln N,
b=ln(S+1)/N, R=N/k. Put T=min{k,1+ln R}, U=ln(eT). Write g=kτ_k/N, where the net is chosen from
the observations and must hit **all** open balls containing at least
k observations. In fixed dimension, for any compactly supported
Lebesgue density f with ∫ f (ln⁺ f)^(1+δ) finite for some δ>0, almost surely eventually,
simultaneously in these blocks and integer 1≤k≤N,

    g = O_f( min{T, 1 + b T/U} ).                     (1)

Thus linear strong nets persist through exp(O(N ln ln N / ln N))
starts. This order is sharp. In dimension three, for **each** budget
and **each prescribed threshold sequence** k(N) with min{T,b T/U}
unbounded and any fixed δ>0, there exists one
compactly supported density having the prescribed (1+δ) log moment and a deterministic
subsequence with min{T,b T/U} →∞ along which, almost surely eventually,
**some** permitted block at k(N) satisfies

    g ≥ c_δ min{T,b T/U}.                                   (2)

In particular the linear-net property for *every* such density holds
simultaneously over all thresholds iff b L/ln L stays bounded:
for necessity take k=ceil(√N), for sufficiency use monotonicity of T/ln(eT). The density may depend on the budget.
These are all-ball results; the lower construction uses different
radii across scales. They do not solve the same-set C1 logarithm.

## 1. Upper bound

Rescale the support into a unit cube. Use [Note 67, theorem 1](../../../notes/67_entropy_ball_nets.md)
with r=R, fine-grid count R≤M≤2^d R and empirical cell fractions q.
Write p for the true cell probabilities. For the observation in cell j
put Y=min{k, ln⁺(M p_j)}. Pay directly for all observations with
ln⁺(M p_j)>k by putting them in the net. Their contribution to g
is at most the sample average of Y. If they are more than half the
sample pay for everyone at most twice as expensively. Otherwise
write q for the cell proportions on the n≥N/2 remaining observations.
Use Note 67 at relative threshold 1/R on this remainder (an absolute
k-heavy ball missing the paid points still qualifies). It gives an
additional normalized cost at most

    C_d(1+D(q‖uniform)) ≤ C_d(1+D(q‖p)+2 average(Y)).

For any fixed retained index set the number of types is at most
2^(N+M); a type has probability at most exp(−n D(q‖p)) by comparison
to the same type under q, without conditioning on retention. Union
over all 2^N possible sets. Thus D(q‖p)≤C'_d+4b outside probability
exp(−N−2Nb).

By Jensen on cells E Y≤H=∫ f ln⁺ f after rescaling.
Put V=(1+d)T≥Y, a=min(δ,1)/2, t=a ln V/V.
By Jensen again E Y^(1+2a)≤H' for a finite constant H'.
On Y≤1/t use exp(tY)≤1+2tY. The remaining contribution to
the expectation is at most V^a H' t^(1+2a)=o(t) as T→∞.
Thus ln E exp(tY)≤(2H+1)t for large T. Chernoff bounds the
probability that the average exceeds 2H+2+2b/t by exp(−Nt−2Nb).
Sum these errors over N thresholds and S+1 starts and then over N
(t≥c_δ,d/(1+ln N)). This proves (1) since g=O(T) deterministically
by taking all points or applying VC; bounded T is automatic.
With only finite entropy t=1/V still works by the first estimate
alone, giving 1+bT in place of 1+bT/U. No matching claim there.

## 2. Sharpness by atypical local sample sizes

Select N=N_i with T≥2^i and min{T,b T/U}→∞. In the unit cube take
disjoint boxes of side 2^(−i−4) with one additional disjoint box
for leftover mass. For prescribed moment order 1+δ take mass w=T^(−p)
in box i, p=4+2δ. Set

    m=floor(N min{1/4, b/(8p U)}),
    r=exp(T/1000),     J=floor(m/(64kr)).

Here m≫N/T and J→∞ since R≥exp(T−1). Pack J congruent subboxes
of equal mass w/J in box i by a cubic grid; their side lengths
are Θ(2^(−i) J^(−1/3)).
Use [Note 49](../../../notes/49_congruent_balls_tangent_to_a_line.md)
at threshold 1/r with K=1. There are O(r ln r) labels with
uniform probabilities, strict witness tests of mass ≥1/r
requiring Ω(r ln r) labels, and O(T²) bits. Keep just one test
per distinct trace, at most O((r ln r)^5) by lifting to halfspaces.
By similarity place this entire finite configuration including its
balls inside each subbox. Since numerators and common denominator
use O(T²) bits, the absolute squared-distance slack before scaling is
≥exp(−O(T²)), the point separations likewise, and the diameter is at
most exp(O(T²)). Thus one can thicken each label to a disjoint small
ball of radius J^(−1/3) exp(−O(T²+i)) preserving every sign, leaving the
witness balls inside its subbox. Distribute its probability uniformly
there. The integral of f(ln⁺f)^(1+δ) on this box is O(w T^(2+2δ)),
summable. Fill the last box uniformly.

In an N-block require the first m observations to lie in box i.
The event has probability exp(−mp ln T)≥exp(−Nb/8). Given this
event each designated witness receives at least 64k observations
in expectation among these m. Within any one subbox the probability
that any designated witness fails to be k-heavy is at most
O((r ln r)^5)exp(−8k)=o(1). By Markov at least half the subboxes
succeed together with probability 1−o(1), without any independence.
Even with the remaining observations the net must use Ω(J r ln r)
points by projection and isolation. Thus g=Ω_δ(min{T,b T/U}).
At least (S+1)/N disjoint blocks are available; the chance none
succeeds is at most exp(−exp(7Nb/8)/(2N)), summable along the
subsequence since Nb≫N/(1+ln N). This proves (2).

## 3. Absolute continuity alone

For every absolutely continuous law (even with unbounded support),
if ln(S+1)=o(N), almost surely for all allowed starts

    g=o(min{k,ln R}) whenever k and R both diverge.

Indeed truncate to a bounded box and bounded density there with
exceptional mass ≤η. Use a countable sequence η↓0. By Chernoff
eventually at most 2ηN observations are exceptional uniformly over
starts. The retained subsequence is iid with bounded normalized
density. Conditional on each block's membership mask, the type
bound of §1 and the deterministic bound on Y give linear nets at
all thresholds for this retained part except with probability
exp(−Ω(N)), summable even after the union. Use threshold ceil(k/2)
in each part. The exceptional part needs at most
O(ηN min{1,(1+ln R)/k}) by all points or VC, with an absolute
constant. Divide by the asserted scale and let η decrease.
The same conclusion holds after any adversarial o(N) erasures:
for the bounded part repeat the type bound over all masks of at
most N/4 erasures, increasing its constant to pay 2^N choices.
Thresholds and normalization still use the original N.

No uniform rate of this little-oh is possible, even along **any**
prescribed threshold sequence with T→∞. For any positive α(N)→0
take the same isolated boxes with w_i=2^(−i−1) and N_i so large
that α(N_i)≤w_i² and T≥4^i. Use m=floor(w_i N_i/2) and the same
r,J. Without forcing observations, the number of visits exceeds
m except with probability exp(−Ω(w_i N_i)). Conditional on enough
visits, use the first m: the same subbox estimate and Markov give
failure exp(−Ω(k)), also summable. Already on prefixes g≥c w_i T.
No moment is asserted for this density.

## 4. Uniformity over deletions

In fact (1) holds for **all** adversarial deletions with the original
N in the formulas. Keep only k up to the survivor count. For each
n=k,…,N prepare the grid at ratio n/k and evaluate the capped Y
on all N original observations on that grid. The mgf calculation is
unchanged (the same V suffices); pay an extra N in the union bound.
Require n D(q‖p)≤C_d N+2Nb for every n-subset on its own grid:
the same type argument works, since each grid still has ≤2^d N cells.

Pay for surviving observations whose log density on the **original**
grid exceeds k; the remaining n survivors have log density ≤k
there but might not on their coarser grid. Avoid that issue by
paying up front for every survivor whose log density exceeds k
on **any** of these grids. For the cost bound use one capped Y*
per observation, the maximum across grids. The dyadic averages of
f form a nonnegative martingale under uniform Lebesgue measure.
For the union A of cells with average >exp(y), take the maximal
such cells under inclusion. They are disjoint, and on each, at
least half its mass has f>exp(y)/2 in the sense of integrated
density (the complement contributes at most half). Therefore

    P_f(Y*>y) ≤ 2 P_f(ln⁺ f>y−ln 2),    y>ln 2.

So Y* still has the requisite bounded moments and the mgf proof
applies to the iid Y* directly. If n<k no further net is needed.
Otherwise apply Note 67 at n/k. After normalization this costs

    C_d [n/N + n D(q‖p)/N + average(Y*)].

This proves the assertion, including the weaker finite-entropy
version. No new stochastic independence is assumed after deletion.

## 5. Exact start transition for the full absolutely continuous class

The little-oh of §3 holds even for b=O(1), including arbitrary
deletions by §4. Indeed, for b≤B and each η>0 truncate so the true
exceptional mass p has ln 2+η ln p<−B−2. The chance of ≥ηN
exceptions is ≤2^N p^(ηN), enough for the union. Conditional on
the mask with fewer exceptions, use §4 on the bounded-density
part, replacing the mgf estimate by the deterministic constant
bound on Y*. Its type estimate with an increased constant has
failure probability ≤exp(−(B+2)N) per block since before deletions
this part has ≥N/2 observations. The rest of §3 applies verbatim.

Conversely for any prescribed k(N) with min{T,b} unbounded, pass to
a subsequence with T≥2^i and b≥8i. Use §2 with w_i=exp(−b/4)
and m=N. The masses sum to less than one, and there is no moment
requirement. The forcing event costs exp(−Nb/4); independent trials
as there give g=Ω(T) on some permitted block almost surely eventually
along the subsequence. Thus exponential (not near-exponential) starts
are the exact universal scale for nonsaturation under absolute
continuity. The lower bound needs no deletions.
