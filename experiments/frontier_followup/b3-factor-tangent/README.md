# B3 bootstrap: a factor-affinity tangent optimizer for report compression

This is an exact optimization principle for the prior fixed-count
planted triple bootstrap and its conditional report channels, p=13/25,
q=12/25 (more generally 1/2≤p<1 for this report kernel). It is not a
new density theorem by itself, and does not change the sharp incidence
loss constant, fitted overlap proof, or fixed-depth order of limits.

## Actual variable-to-factor orientation

Write U_0(z),U_1(z) for the probabilities of report z **conditional on
the vertex's true label** 0 and 1. Its unconditional prior mass and
centered posterior ratio are

    m_z = q U_0(z)+p U_1(z),      x_z = U_1(z)/m_z−1.

Drop zero-mass reports. Then x_z∈[−1,q/p] and E_m x=0; the probability
law μ below puts mass m_z at x_z. Derive the factor rather than treating
this posterior ratio as a raw class prior. Put τ=q/p,
ψ(0)=1, ψ(1)=−τ. The planted factor density relative to three
independent Bernoulli(p) bits is 1−∏ψ(label):
for type j it is 1−(−τ)^j, exactly the installed weights. Since
E[ψ(label)|report z]=−x_z, the pair law for independent conditional
report channels at the two actual child coordinates has conditional
type-0 and type-1 likelihood factors relative to m⊗m

    1−x_z x_w      and      1+τ x_z x_w,

respectively. The same sum for unordered reports simply multiplies
each off-diagonal mass by two. Thus for the *same* report channel
at the two child positions the factor Bhattacharyya affinity is

    F(μ)=∫∫ φ(xy) dμ(x)dμ(y),     φ(z)=sqrt((1−z)(1+τz)).

The product-law step is the exact local limiting tree update already
used in the previous bootstrap, not an independence assertion about
overlapping vertices of the finite hypergraph.

## Global tangent bound, then a one-dimensional dynamic program

Because 0≤τ≤1,

    φ(z) = sqrt(1−[(1−τ)z+τz²]) = 1−Σ_{n≥1} a_n z^n,

with a_n≥0. This follows from the power series of 1−sqrt(1−s), whose
nonconstant coefficients are all positive, followed by formal
substitution of a polynomial with nonnegative coefficients. At z=1,
monotone convergence gives Σ a_n=1, so the series converges absolutely
and uniformly on [−1,1], including the endpoint z=1.
Products xy belong to that domain. Consequently

    F(μ)=1−Σ_n a_n (∫ x^n dμ)^2,

a concave functional of the law μ. Define the mixed affinity
F(ν,μ)=∫∫φ(xy)dν(x)dμ(y). With no regularity assumption on
the report laws, the exact difference

    2F(ν,μ)−F(μ)−F(ν) = Σ_n a_n (E_ν X^n−E_μ X^n)^2 ≥ 0

is a global upper tangent majorant for the affinity we seek to lower.
The formula is useful because F(ν,μ) is **additive in the new bins**.

Given a finite ordered score distribution in both true-label rows,
keep a current partition with law μ and a finite set of allowable
ordered cuts. A candidate bin [i,j) has unconditional mass
M=q A_0+p A_1 and posterior ratio X=A_1/M−1, where A_l is the
sum of conditional row-l mass in this bin. Its additive cost is

    M · Σ_(existing reports z) m_z φ(X x_z),

with zero cost for zero-mass bins. Compute least total sum of these
costs among contiguous partitions into the permitted number of reports
by the usual ordered segmentation dynamic program (one constant cost
per candidate interval; O(M_reports times number-of-boundaries²) DP
once costs are built). Require the **current partition's literal cuts
be allowed**: if starting from arbitrary valid boundaries, union them
into the candidate set once, or before each proposal if the discretization
changes. Ignore duplicate boundaries and disallow zero-length bins.
With this inclusion the old partition is a feasible competitor, so an
exact minimizer satisfies F(ν,μ)≤F(μ), giving F(ν)≤F(μ). Approximate
evaluation is allowed to *propose* a partition, but an accepted
monotone improvement must use an exact interval sign comparison,
or keep the previous partition whenever the comparison is unresolved.
This does not claim global optimum for the nonlinear objective, nor
that improving this one-stage target necessarily lowers a full
bootstrap density by any particular amount.

This gives a first-principles way to optimize the actual factor basin
statistic rather than the ordinary single-channel Bhattacharyya
surrogate. It can also be used on full exact score counts after
compound Poisson truncation; it does not weaken any outward arithmetic
check in a downstream density certificate.

## Exact witnesses

Run python3 check.py. Counts define two conditional rows with 8
ordered likelihood scores and exactly 3 bins. Exact radical bounds
select (5,7) as the unique single-channel surrogate minimizer;
one factor tangent minimization selects (4,6), with true factor
affinity 0.9615317829→0.9608697779, independently checked as also
the exact best true-factor partition on this finite panel. Lower
and upper displayed decimals in CHECK are enclosing fractions.
Separate comparisons verify the squared-moment tangent direction
across other rational partitions. This is an optimization fixture,
not a lower-density recovery result or a finite-sample performance
claim; new density proposals require a distinct complete exact FIT,
REACH, INVARIANT and contraction receipt.
