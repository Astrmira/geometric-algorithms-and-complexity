# Stretched exact-mass windows inside every prescribed polynomial band

Fix a target band 0<a<b<1 and a width exponent 0<γ<2/3.
There is a **single** compact atomless law μ in R³, a
bounded injective rational sequence in its support, and
a fixed countable common-core rational unit-ball library
with these simultaneous properties. Put L=log₂ N.
For every sufficiently large N, both in every N-term
odd-stride block of that sequence and almost surely
eventually on iid prefixes from μ, there is a contiguous
subwindow inside [N^a,N^b] containing Θ_{a,b,γ}(L^γ)
**consecutive dyadic thresholds** k such that
```
  k τ_k/N ≥ Ω_{a,b,γ}( L^(1−γ) log L )      for 0<γ<1/2,
  k τ_k/N ≥ Ω_{a,b,γ}( L^(2−3γ) )          for 1/2≤γ<2/3.
```
Every sampled site belongs to a certified k-heavy witness
at every one of these thresholds. In fact the support
library has families of **exactly** prescribed μ-mass
e=h/2^{S_i} at each generation, throughout the displayed
stretched window of integers h below. At multiples of
2^{S_i} the odd-stride empirical mass equals e, exactly.

This increases the Θ(log L) consecutive scales of
[matched exact-mass windows](../c1-matched-windows/README.md)
to a polynomial in L, paying the indicated amplitude
loss. The window location may vary with N but the law
and sites do not. For γ<1/2 the product of width and
amplitude remains Θ(L log L) as a lower-bound order,
not a gain in integrated scale budget. This neither
gives the full logarithm here nor covers a constant
fraction of the Θ(L) dyadic scales in the polynomial band.

## 1. Exact-size stretched exchange tables

Take a large generation parameter D and put
```
 B=floor(D^γ), H=2^B, q=floor(D/(8B)),
 n=H^(8q), m=n/H=2^d, d=B(8q−1)=D−O(D^γ).
```
Use the same switch network as the
[stretched exchange theorem](../c1-exchange-stretched/README.md),
but independent retention (1+H^−2)/H instead of 1/H.
This change preserves its conditional proof: fixed
normal line fractions in [1/(2H),2/H] and the retained
size bound 2n/H are the only properties of the original
retention law used before the concentration of normality.
Both still hold with failure probability o(1) at the new
retention rate. Use s=Θ_γ(log D) when γ<1/2; for γ≥1/2
use s=1 and [the small-budget variant](../c1-exchange-depth-budget/README.md)
with proposal cap coefficient Θ(min(1,q/B)).
Thus before cleanup, for every integer 1≤h≤c₀ qH,
the hitting cost is at least
```
  Ω(m min{1,A_D/h})              A_D=q s when γ<1/2;
  Ω(m w_D min{1,A_D/h})          A_D=q, w_D=min(1,q/B) otherwise.
```
Set w_D=1 in the first case. All probabilities and
constants are uniform for this one schedule and these
h; the realization remains existential.

The oversampling gives a retained count in
[m+m/(2H²),m+2m/H²] except with probability
2exp(−Ω(m/H⁴)). This tends to zero since m=2^{D−o(D)}
and H=2^{o(D)}. On every middle identity line at
least H²/3 positive-input slots are retained, except
with probability at most q n exp(−Ω(H²)): before
retention each such line has H³−1 distinct original
positive-input labels, even after fixing all earlier
permutations. The number of raw labels whose q middle
input digits are all zero is n H^{−3q}=m H^{1−3q},
eventually < m/(4H²). Remove those retained dormant
labels first; none is a positive input on any middle
identity line because the not-yet-processed input digit
is unchanged by earlier switches. There are still
more than m labels. Choose a uniform m-subset of the
remainder: the probability a prescribed set of t of
its retained labels is deleted is ≤(2/H²)^t. On a
middle line with u≥H²/3 positive slots, the cost of
losing ≥u/4 is at most 2^u(2/H²)^(u/4). Its union
over all lines tends to zero. Thus one can finish the
cleanup with all middle line positive counts ≥H²/4.

At most 2m/H² total labels were deleted and nothing was
added or replaced. A net for the new h-heavy paths plus
the deleted labels hits the old h-heavy paths: any old
heavy path avoiding deletes has unchanged mass. The
deletion loss is negligible uniformly up to c₀qH:
the smallest old bound divided by m is Ω(s/H) in the
first regime and Ω(w_D/H) in the second, while
w_D≥c/B and H/B→∞. Thus the exact-size table retains
the same orders.

## 2. Exactly h hits and full per-scale participation

Every h-heavy path contains a path with exactly h hits
as an actual subtrace. Stop within the identity step
which reports the hth distinct retained input, using
that input as the last slot of the increasing interval.
Later identity moves stay fixed, and permutation
moves follow their own position for free. Earlier
reports do not change and reports at different steps
are distinct by the highest differing input digit.

Every retained input has some positive middle identity
digit. Its line there has at least H²/4 retained
positive slots, larger than c₀ qH for fixed γ>0 and
all large D. Choose any h consecutive such retained
slots containing the input. Starting one slot before
the first and ending at the last collects exactly
these h labels. An arbitrary prescribed earlier entry
position is reachable by reversing the neutral earlier
moves (each is a bijection on all positions); later
moves are neutral again. This proves full participation,
and the strong lower bound transfers to the exactly-h
sublibrary by the truncation property. Empty slots do
not count as hits.

## 3. Transfer to one compact law and the polynomial band

Recursively put this exact m-child table at each parent
of generation i with D=D_i, using the strict rational
unit-circle realization and private unit tangencies of
[matched windows](../c1-matched-windows/README.md). The
construction fixes the zero child at its parent and keeps
all earlier signs throughout disjoint descendant
neighborhoods. A summable center perturbation budget
keeps all unit balls containing the same prescribed
B(0,1−η), any fixed 0<η<1. Eventual-zero addresses are
rational and distinct. All children are equally weighted,
giving the compact atomless law. Write S_i=Σ_{j≤i}d_j.

Each exactly-h ball at level i contains whole descendants
of h children in just one parent. Set e=h/2^{S_i}. The
witnesses have exact mass e, cover the whole support,
and use a strong transversal of support sites only if its
cardinality is at least
```
              Ω(w_D A_D / e)   when  A_D ≤ h ≤ c₀ q H.
```
This follows by projecting a candidate net to actual
child labels separately in each of the 2^(S_i−d_i)
parents, and applying the cleaned local bound.
The upper threshold h is asymptotically much less than
the total local child count m.

The index sequence reads the address in successive
blocks of low bits. Every N-term progression with odd
stride has per-child count floor(N/2^{S_i}) or its
ceiling. For N≥2^{S_i} each level-i witness therefore
has between Ne/2 and 2Ne members, and all sites participate.
Multiples of 2^{S_i} give exact mass. On iid prefixes,
the same factor-two counts hold almost surely eventually
simultaneously for all i,h with Ne≥128 S_i: there are
at most 6·2^{5S_i} different witness traces on the
2^{S_i} children, and each determines the full-support
trace. A two-sided Chernoff bound costs ≤2exp(−Ne/8)
at length N. Summing over N≥128 S_i/e costs at most
32e^{−1} exp(−16 S_i), where e^{−1} ≤2^{S_i} is
reciprocal mass. Sum over these traces and all i; the
Borel–Cantelli conclusion holds without independence
between different tests or prefixes. As usual, empirical
nets use sample sites so the support lower bound
applies, and the all-site witness coverage survives.

Finally choose a fixed λ>1 with
λ<(1−a)/(1−b) and take D_i=ceil(λ^i), ignoring the
finite small prefix. Since d_i=D_i−O(D_i^γ) and γ<1,
S_{i+1}/S_i→λ. For every large N one can find i with
S_i/L in a fixed closed interval strictly contained in
(1−b,1−a) and with D_i=Θ(L). At that generation
q,B are Θ(L^(1−γ)),Θ(L^γ) respectively. For every
dyadic k with
```
   (N/2^{S_i}) A_D ≤ k ≤ c₀ (N/2^{S_i}) qH/4 ,
```
take h=ceil(2k·2^{S_i}/N). This lies in the window,
the empirical count is ≥Ne/2≥k, and Ne=Θ(k).
The dyadic logarithmic width is B+O(log D)=Θ(L^γ)
and its endpoints lie strictly inside the desired
polynomial band for large N. In the iid case all its
thresholds have Ne≥128 S_i eventually because of the
fractional polynomial buffer. In either case the
normalized bound is Ω(w_D A_D), as asserted.
No single site supply or disjoint budget is changed
as k moves within this whole local window.

Run python3 -B check.py for exact cleanup, truncation,
residue and window calculations. The asymptotic exchange
existence and geometry are the linked proofs; the
checks use small controls, not numerical certification
of the asymptotic random tables.
