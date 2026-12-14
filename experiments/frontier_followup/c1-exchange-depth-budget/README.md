# Beyond the square-root exponent, and a radix-depth barrier

This is an addendum to
[the stretched-threshold exchange construction](../c1-exchange-stretched/README.md).
It improves its threshold reach at lower normalized cost and
gives a precise reason why simply increasing radices cannot
settle its polynomial-band target.

## 1. Smaller adversarial budget permits larger local radices

Let P=floor(log₂ N), H=2^b≥P, assume b=o(P), and put
d=floor(P/(8b)). Thus d→∞, but need not dominate b.
There is **one** N-site rational 3D unit-ball sample,
with a finite common-origin witness family, such that
simultaneously for all integers 1≤r≤c₀ d H,
```
       τ(r) ≥ c N min{1,d/b} min{1,d/r}.                       (1)
```
The constants are absolute. For b=floor(P^α) and fixed
1/2<α<2/3, this is
Ω((N/r) P^(2−3α)) for d≤r≤c₀d·2^(floor(P^α)),
strictly superlinear in N/r there. At small r the
factor min{1,d/b} is real, not omitted. At α≥2/3 the
displayed normalization no longer shows a superlinear
gain. The earlier proof is stronger below square-root
logarithmic depth as its s grows.

In the existing proof take s=1, but replace the small
constant γ by
```
         γ_N = γ_* min{1,d/b},        β = γ_N/k',
            1≤k'≤H ,
```
where γ_*>0 is an absolute constant chosen sufficiently
small. All light-box probability constants in §§1–2
of that proof are **uniform below** the absolute upper
bound on γ: smaller β only makes the discarded-slice
and discarded-column fractions smaller. The unsafe
threshold remains 1/2; a safe column sees no bad label
with probability ≥1/2, and its conditional mean good
count is at least 7k'. The true one-round failure
exponent is still Ω(n/(Hk')), including the
within-line conditioning (which costs O(n b/H³)).
Consequently d/2 failed normal rounds have probability
at most 2^d exp(−c₂ d n/(Hk')) for a uniform c₂>0.

For fixed k', the proposed net entropy is
O(n β log(2/β)/H). As d≥1 and b grows,
γ_N≥γ_*/b, and log(2/β)=O(b)
with an absolute constant for all sufficiently large
b, even after choosing γ_*. Thus the entropy is bounded
by C γ_N n b/(Hk')≤C γ_* d n/(Hk').
Choose γ_* so C γ_*<c₂/2. This version asks only for
constant domination of the exponent, not a ratio
tending to infinity. Union over all auxiliary
integers k' and the normality event is safe as before;
the remaining exponent is Ω(d n/H²) uniformly.
No probability claim requires effective evaluation
of the asymptotic thresholds for tiny N.

One safe path can still see ≥c₁ d k' retained sites,
as its proof never depended on γ. Now take
k'=max(1,ceil(r/(c₁d)))≤H. The lower bound in one
retained table is Ω((n/H)γ_N/k'). Isolated copies
and unused sites outside all witnesses give (1) with
the unchanged exact rational unit-ball formula.
This is high-probability existence of the underlying
random table, not an explicit efficient construction.

## 2. A capacity obstruction for monotone digit-switch tables

Consider any finite digital switch table of ambient
address product n=Π_j m_j, m_j≥2, with arbitrary retained
input labels, one per occupied address. There are N
actual labels. The permitted tests may be any subset
of full paths, and all actual label hits are collected
on ordered identity lines by one interval per identity
digit. Other digit operations can be arbitrary bijections
on their lines and collect no labels. More generally we
only need, at every identity digit, a fixed partition
of all labels into ordered lines of distinct labels,
each of size ≤m_j, and every query collecting an
interval from one such line. In the original switch
model the fixed line is keyed by already-written outputs
and not-yet-read inputs outside that digit. The global
prefix processing is bijective, so the original labels
do form such a partition, independent of query choices.
This does not assume the interval hits of different
digits are disjoint for the upper bound.

Let D be the number of collecting digits. If D=0,
all positive thresholds have hitting number zero.
For r>0, let J be the number of collecting digits whose
radix m_j≥r/(2D). If J=0 then there are no r-heavy
tests, because even the sum of their D line capacities
is <r/2. Otherwise the union of all low-digit hits has
<r/2 labels, so every r-heavy path has a high-digit
interval containing ≥r/(2J) labels. On each relevant
ordered line buy every ceil(r/(2J))-th retained label.
Every interval of that count is met, and cost over the
lines at a digit is at most 2JN/r. The union over the J
digits gives
```
                       τ(r) ≤ 2J²N/r .
```
One can always cap by N. If r/(2D)>1 then
```
                       J ≤ ln n / ln(r/(2D)).
```
These bounds are valid for arbitrary deletions, because
only the maximum capacity and the partitions were used.

In particular, if ambient address size n is polynomial
in actual sample size N and r≥N^η for fixed η>0, then
D≤log₂ n=O(log N), J=O_η(1), and the entire class has
τ(r)=O_η(N/r). This rules out obtaining a polynomial-band
full-log lower bound simply by retuning radices of the
unreplicated monotone switch construction within a
polynomial address universe. It does not rule out
massive sparse address spaces, multiple weighted clones
per address, noninterval collection, global rearrangements
that do not yield fixed line partitions, or free balls
realizing other traces on the same physical sample.
For a finite disjoint union of polynomial-address tables
with common polynomial exponent in the total N, the
bound at r≥N^η also sums over their actual masses:
positive ranges stay in one table and all its collecting
line capacities obey the same J bound. Off-table
filler labels do not matter.

Run `check.py` for integer controls on the cutoff/entropy
scale and exhaustive small independent interval-menu
checks, including empty and deleted lines. These checks
do not solve the unrestricted geometric problem.
