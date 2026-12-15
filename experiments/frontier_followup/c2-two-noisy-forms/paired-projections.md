# The second singular value: the square-root threshold without any logarithmic loss

Use the [mean staircase](mean-staircase.md) model. There are N labelled
sites on the unit S³, affine tests with spatial norm at most 1 and
absolute margin at least γ on **every** label, 0<γ≤1. Write τ for the
minimum number of original labels hitting all traces of size at least
N/R, for R≥2. Use any fixed Euclidean norm on the 14-dimensional space
of quadratic restrictions; δ_i is the maximum absolute residual on label i
of m orthonormal restrictions allowed to vary with the input.
Put M_q=(Σ_i δ_i^q/N)^(1/q). Singular values are in decreasing order
for evaluation in an orthonormal basis divided by √N, padded with zeros.

**Theorem.** For m=13 put a=1/2, and for m=11 put a=1. For **every**
fixed q>0, including the old critical values q=2 and q=1 respectively,

    τ ≤ C_q min{ N, R log(2R), R log(2+M_q/γ^a) }.                    (1)

In particular

    τ ≤ C R log(2+s₂/√γ),          τ ≤ C R log(2+s₄/γ).

A uniform linear guarantee under M_q≤b(γ) holds **if and only if**
b(γ)=O(γ^a) near zero, and likewise for s_(15−m)≤b(γ). This settles
the s₂ endpoint left in [mean-powers §6](mean-powers.md). Together with
that note, the worst orders for fixed K>0 and p>0 under M_q≤Kγ^p are

| m | Θ(R log R) | Θ(R) | Θ(R^(3/(3+2pq))) |
|---|---|---|---|
| 13 | p<1/2 | 1/2≤p<1 | p≥1 |
| 11 | p<1 | 1≤p<2 | p≥2 |

The same table applies to the indicated singular values at q=2.
These are suprema over inputs and margins at fixed R. The new upper
bounds do not assert a matching loss for each finite ratio M_q/γ^a or
resolve unrestricted logarithmic-bit C2. In particular the subcritical
moments in (1) are **not** asserted for the other staircase rows.

The main geometric result is independent of the quadratic formalism.
For sites on S³ of Euclidean diameter D the cost is

    O( R log(2+D²/γ) ).                                               (2)

One cannot justify this by assigning a single flat to an entire
spherical patch of diameter much larger than √γ. Instead approximate
the height on **each pair** of small boxes, using a different flat
for each pair. This suffices for hereditary sparsity, not a global
rank reduction.

## 1. From sparse pair graphs to a logarithmic surcharge

Let n labels carry traces of strict affine halfspaces in ℝ⁴; it is
enough to keep a subfamily admitting the desired witnesses. At an
absolute threshold b>0, let k=⌈b⌉ and r=n/k. Skip k>n. Suppose for
every subset of labels of size h and each fixed integer L≥2 the graph
joining pairs that co-occur in any trace of restricted size at most L
has at most C_L P^c h edges, P≥2, c absolute. No shrinking or freedom
to move a threshold is required. Then the minimum strong-net size is

    O(r log P).                                                       (3)

To see this, on a fixed h-label restriction the graph is
2C_L P^c-degenerate, up to integer rounding, since deleting vertices
can only add eligible edges among those left. Each size ≤L nonempty
trace is a clique. Orient by a degeneracy order and count by the
first vertex, obtaining at most C'_L h P^(c(L−1)) distinct such traces,
plus the empty trace.

Split the **original** heavy traces into bands
l≤|E|<2l for l=k,2k,4k,… up to n. In a band take a maximal packing
of symmetric differences ≥l/2. It has size at most

    C (n/l) P^C.                                                      (4)

For detail, write M for the packing size and d=5 for a VC bound.
Take s=⌈16 d n/l⌉. When s>n the claim follows by the preceding
clique count on all labels with L=64d. Otherwise sample s labels
uniformly without replacement. The unit-distance graph of distinct
restricted packing members has at most d times its number of vertices
in every induced subgraph. This is the usual VC unit-distance lemma:
split on one coordinate, count within the halves by the union and
intersection of their projections, and add the intersection size
for crossing edges. The intersection has VC dimension at most d−1;
induct on the number of coordinates, with dimension zero trivial.
Weight a vertex by the number of packing members giving it and an
edge by the smaller endpoint weight. Summing over integer weight
levels gives total edge weight ≤dM.

Delete a uniformly random one of the s labels. Expected weight of
the edges differing in that label is ≤dM/s. Conversely expose the
s−1 retained labels first. Each class of m packing members agreeing
there splits m=m₀+m₁ on the last label and contributes at least
m₀m₁/m. Its expected contribution is ≥(m−1)l/(4n) because every
unordered pair differs on ≥l/2 as-yet unexposed labels. Thus the
expected number of distinct projections onto the s−1 labels is
≥M−4ndM/(sl)≥3M/4. Each member has expected restricted size
≤2l(s−1)/n≤32d; by Markov at most M/4 members in expectation have
size >128d. Use the clique count with L=128d on the remaining
distinct projections. This proves (4) with absolute exponents.
This is the standard shallow-packing argument; compare
[Mustafa's proof](https://lipn.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf).

For each band draw ⌈A(n/l) log P⌉ uniform labels independently.
For each packed E, a trace assigned to E intersects E in at least
l/2 labels, hence at least |E|/4. A constant-size local 1/4-net on
E would suffice for all its assigned traces. The probability that
the local draws in E fail to be such a net is at most
C exp(−c' A log P), by the binomial lower tail and the fixed-threshold
[Haussler–Welzl sampling bound](https://doi.org/10.1007/BF02187876)
conditional on the local count. Repair each failure with that
constant-size net. By (4) the expected repair cost is O(n/l)
for sufficiently large fixed A. Summing over the bands proves (3);
duplicate draws may be ignored. Thus no restriction to exactly k
or artificial change of margins is needed.

We use the elementary fact that on h labelled points in ℝ³ the
analogous pair graph for ordinary strict halfspaces has O_L(h)
edges. Perturb into general position preserving the finite strict
witnesses (move a separating threshold slightly first if necessary).
Independently keep labels with probability 1/2. Each pair in question
becomes a two-point trace with probability at least 2^(−L), using a
fixed witness. There are O(h) two-point traces: for a proof valid
also with interior points, in a generic direction the winner is a
hull vertex. If the runner-up is a hull vertex it is a neighbor
along a hull edge, by linear optimization along edges. Otherwise the
runner-up lies in the convex hull of at most four original hull
vertices by Carathéodory, so the winner must be one of that fixed
set of at most four. Planarity bounds the hull edges. Taking
expectations proves the claim. The same result also follows from
standard [three-dimensional halfspace estimates](https://arxiv.org/abs/1410.3154).

## 2. Two-box interpolation on a spherical patch

Use n labels from a patch of diameter D and put P=2+D²/γ.
First suppose 0<D≤1/4. Rotate a site to the north pole and write
the others as (x,g(x)) with x∈ℝ³, ‖x‖≤D, g(x)=√(1−‖x‖²).
The Lipschitz constant on this whole ball is ≤2D. Cover the
x-sites by disjointly assigned boxes of diameter ≤γ/(16D);
a grid uses O(P³) boxes. Pick one representative x_A in each
nonempty box. For **each pair** A,B, including A=B, choose an
affine function u interpolating the two heights. If x_A≠x_B take

    ∇u = (g(x_B)−g(x_A)) (x_B−x_A) / ‖x_B−x_A‖²,

and fix the constant by A; if the representatives coincide use
a constant. In either case ‖∇u‖≤2D regardless of how close the
representatives are. For any x assigned to either box, comparing
to its own representative gives

    |g(x)−u(x)| ≤ (2D+2D) γ/(16D) = γ/4.

Replacing g by u preserves every decision on their union since the
last score coefficient is at most one in absolute value. The
resulting tests there are ordinary **three-dimensional** affine
halfspaces. The construction is fixed for the box pair and works
on every subset of it. It need not preserve a score on a third box.

On an arbitrary h-label restriction, each pair co-occurring in a
trace of size ≤L occurs in such a trace restricted to its two boxes.
Apply the three-dimensional edge count on each box union. Summing
h_A+h_B over pairs, including the diagonal, gives O_L(P³ h), not
a polynomial in h of degree greater than one. Section 1 proves
(2), also at absolute thresholds with r=n/⌈b⌉. Diameter zero
needs just one label. For D>1/4 use a fixed finite partition of
S³ into patches of diameter ≤1/4 and divide b equally among the
patches. Each local diameter is ≤D and the number of patches is
absolute, so the same estimate holds.

## 3. Why two thin affine directions also suffice

Suppose the sites are within distance ρ of an affine two-plane.
Translate so its parallel plane passes through zero and split
coordinates into two tangential and two normal coordinates (x,y);
‖y‖≤ρ. Round the unit direction of the normal part of **each test**
to a circle mesh of accuracy min(1,γ/(4ρ)), retaining its original
length (a zero normal part needs no rounding). The score error
is at most γ/4, and on each of O(2+ρ/γ) mesh choices the projected
sites (x,e·y) work for all tests using that direction e. This is
a union of test families on the **same** labelled set. Summing
their restricted pair counts gives the hypothesis of §1 with
P=2+ρ/γ. The cost is O(r log P), not r times the number of choices.
For ρ=0 one three-dimensional projection suffices.

For small residual λ, the m-space intersects the five-dimensional
affine restrictions in dimension at least m−9. In a coefficient
orthonormal affine basis of the intersection, every unit combination
is bounded by Cλ on the labels with δ_i≤λ. Its spatial norm is
bounded below when this group is nonempty: the constant term is at
most the spatial norm plus Cλ by evaluation at one such label.
Consequently the row matrix of spatial parts has least row singular
value bounded below. For m=11 the labels are within Cλ of a common
affine two-plane, and for m=13 their diameter is ≤Cλ. For larger
λ boundedness of S³ suffices after increasing C. Thus for either
case and **any** group of n labels with δ_i≤λ, §§2–3 give

    τ_group(b) ≤ C (n/b) log(2+λ/γ^a).                               (5)

For m=13 we used log(2+Cλ²/γ)≤C' log(2+λ/√γ).

## 4. Averaging and sharpness

Set λ₀=max{M_q,γ^a}, λ_j=2^j λ₀. Use group 0 for δ_i≤λ₀ and
group j≥1 for λ_(j−1)<δ_i≤λ_j. The fraction f_j is at most
2^(−q(j−1)) for j≥1. Give group j the absolute threshold

    b_j=(N/R)(1−2^(−q/2)) 2^(−qj/2).

These sum to N/R, so every heavy trace reaches a local threshold.
By (5) the cost is at most

    C_q R Σ_{j≥0} 2^(−qj/2) [log(2+λ₀/γ^a)+j],

which proves (1) for every fixed q>0. The other alternatives are
taking all labels and ordinary VC theory. In fact for every t>1,
a uniform bound on the mean of [log(2+δ_i/γ^a)]^t suffices for
linear cost: dyadically group the logarithm itself, with local cost
factor O(2^j), fractions O(2^(−tj)) and threshold shares proportional
to 2^(−(t−1)j/2). No endpoint t=1 claim is made.

The last m right singular vectors satisfy M₂≤√m s_(15−m).
Conversely a pointwise bound λ implies s_(15−m)≤√m λ by min-max.
The pointwise strict full-log examples of
[rank-staircase §6](rank-staircase.md) therefore give necessity
even when failure of big-O occurs only along a sequence; its linear
examples give the middle lower bounds. The last column comes from
[mean-powers](mean-powers.md), including the endpoint. These lower
bounds use bounded open balls with the sign convention of that note.

Run `python3 -B paired_projections.py | diff -u PAIRED-PROJECTIONS-CHECK.txt -`
for exact rational tests of the interpolation, pair graphs, packing
count, normal mesh and layer inequalities. These checks are not a
formal verification of the asymptotic argument.
