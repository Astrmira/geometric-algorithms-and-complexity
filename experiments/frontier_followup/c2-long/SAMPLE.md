# The common cloud step

This is the needed part of the sparse hull method, with all details
for arbitrarily slowly growing windows. We have already fixed the
horizontal path to a label s₀ retained in every remaining fibre.
For a node D in the selected tree let B(D) count all original labels
in D between its extreme retained anchors in increasing projected
a order inclusive (ties broken by label), zero if D has none.
This is monotone under inclusion; each nonempty count is between
one and $q^m$. We have ensured at every recorded f that all child
retained densities are $\ge\alpha/4000$ and each child count at
least $\beta B(I_f)$.

Sample $N_0=\lceil m^3/(\alpha\beta)\rceil$ anchors uniformly
without replacement from each $I_f$, adding s₀. This is possible
since $N_0=\exp(o(m))$ and $f\ge m/4$. For each surviving fibre
with probability $1-o(1)$ the following hold at all starts:

1. Every child has a sampled retained label.
2. For $B=B(I_f)$, $n_f=q^f$, the number $R_f$ of sampled anchors
   in the retained parent span is at most $3N_0B/n_f$. Every
   child span includes at least $\beta N_0 B/(2n_f)$ samples
   **from that child**.

Indeed $B/n_f\ge\alpha/2000$, and the relevant hypergeometric
counts have variance no larger than their means. Apply Chebyshev
and a union bound over $O(qm)$ tests. Fix samples retaining at
least half the population by averaging.

Order all sampled anchors and determine their lower hulls jointly
over all starts. At a fixed t these are signs of $\exp(o(m))$
bounded-degree polynomials in the same $(u,V)$, via pair order
and triple orientation tests. A hyperplane arrangement in the
fixed-dimensional monomial lift has only $\exp(o(m))$ faces
including lower-dimensional faces. Retain a single class of this
cost. Every sampled retained anchor is strictly exposed by its
own supporting line and is therefore a hull vertex. Resolve
duplicates and discard nonvertex collinear points deterministically.

Write $2^{a_f}\le R_f<2^{a_f+1}$. The signed integer increments
of these exponents across ordered starts have total absolute
value $O_{q,\beta}(m)$: by step 2,
$\log R_f=\log N_0+\log B(I_f)-f\log q+O_\beta(1)$.
Thus recording all exponents costs $O(\log m+
k\log(2+m/k))=o(m)$ for $k=O(m/h)$ starts by weak compositions
and signs. In sample ranks relative to s₀ the parent span lies
within $[-2^{a_f+1},2^{a_f+1}]$. The child spans are ordered
and disjoint: at fixed t any two disjoint retained nodes have
their labels separated in z by the score difference of the
two nodes, and a order agrees by singleton comparisons. Each
child span contains at least $\beta 2^{a_f}/6$ consecutive
sample ranks (count all samples between its endpoints). Hence
a mesh of integer step $\lfloor\beta 2^{a_f}/20\rfloor$ meets
each span and costs only $O_{q,\beta}(1)$ bits per start to
record one such mesh rank per child. The step tends to infinity.

For every twelfth child starting at rank four up to $q-3$, select
the first sampled lower hull vertex at or after the recorded mesh
rank. Its label is common across the selected class. It lies
between sampled retained anchors of the preceding and following
children since those exist and are vertices. This remains true
under ties with weak projected bracketing, and distinct selected
anchors are strictly separated by many intervening retained
anchors. All record costs together are $o(m)$ bits.
