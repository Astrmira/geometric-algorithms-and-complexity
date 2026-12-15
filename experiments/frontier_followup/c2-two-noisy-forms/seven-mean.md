# The complete seven-equation row for q>1, including singular value eight

Keep the model and notation of [mean-staircase](mean-staircase.md).
For **m=7** and any fixed q>1 the worst order at R under the
budget M_q≤b(γ) is given by the first applicable row:

| budget at zero | worst order |
|---|---|
| O(γ²) | Θ(R) |
| O(γ^(3/2)) | Θ(R [1+α(R)]) |
| otherwise | Θ(R ln R) |

**The same table holds under s₈≤b(γ)**, where s₈ is the eighth
largest singular value of the fourteen-column evaluation matrix
divided by √N. There is no logarithmic slack in either transition.
These are worst orders for a uniform budget, not necessary tests on
a single table. The q=1 upper transition is not asserted here.

The lower examples come directly from [rank-staircase §6](rank-staircase.md).
The linear upper threshold is [mean-staircase (1)](mean-staircase.md).
It remains to transfer the new [pointwise A band](seven-endpoint.md)
without losing a logarithm on the exceptional labels.

## 1. Keep the small test margin on the nonlinear pieces

Write h=√γ. We need the following uniform version of the pointwise
proof. If all n labels of a group have δ_i≤K h³ for **variable**
K≥1, then the group is the disjoint union of at most C K parts
on each of which the net cost at every absolute threshold k>0 is

    C (n_part/k) [1+α(max(2,n_part/k))].                             (1)

Parts below threshold cost zero. For the argument below it also
suffices to have pieces of linear cost C K n_part/k, in place
of O(K) subparts satisfying (1). Such pieces can simply keep
their original label set and be charged factor K.

Set r=Kγ. If r is bounded below by a fixed positive constant,
divide the whole sphere into O(1/γ)=O(K) slabs of width <γ/2
parallel to one fixed hyperplane. Project within each and use
[linear 3D halfspace nets](https://arxiv.org/abs/1410.3154).
For r small, repeat the escape proof of seven-endpoint §§2–4
with **K among the base-field parameters**, making the following
changes. We assert boundedly many pieces before the O(K)
subdivisions. No variable cardinality is put into a first-order
predicate.

* In flat slabs and the osculating graph rule use tolerance **r**
  instead of γ. The original γ-margin tests on such pieces cost
  C K n_part/k, by [mean-staircase §1](mean-staircase.md).
  Equivalently one can group signed normal offsets in O(K) bins
  on each graph tile with the same bin indices across all tiles.
  On each index class the definite runs and the bounded number
  of uncertain tiles per test are unchanged: the uncertainty
  definition uses the *geometric* tolerance r. Each tile now
  projects onto a translated 3-flat within the γ margin, giving
  linear cost on this index class. The same subdivision without
  tiles works for flat slabs.
* An escaping point therefore has w≫r and s²≫r. The 12- and
  11-monomial steps have exactly the same dichotomies as before:
  for u≳h the normalized residual is O(K h³/(u w))=O(r/w);
  for uv≳h w it is O(K h³/min(s w,uv))=O(r/w).
  Here r/w is the graph rule's new infinitesimal tolerance.
  Thus the non-graph case still satisfies u≪h and uv≪h w,
  not merely inequalities at the larger scale √r. All the
  changes of frame and (4) of seven-endpoint are unchanged.
* In the eight-monomial row now |F|=O(K h³). Since
  K h³=r h≪s³, the leading-class argument, including (5)
  there, is unchanged. If |d| is infinitesimal the same proof
  still gives ‖P(t)‖≳s. Use the corrected-cubic piece whenever
  s u²=O(K h³). Otherwise if ‖P(t)‖≳s u²/h² we have in particular
  ‖P(t)‖≳K h. This is more than enough for the projection step.
  In the remaining case ‖P(t)‖≪s u²/h² as before. The implicit
  equation and both derivative bounds are unchanged. In the last
  display of seven-endpoint §4 replace each O(h³) by O(K h³):
  the additional term O((u²/s²) K h³) is absorbed there too.
  Thus in (1) of seven-endpoint the clipping bound is C K h³,
  with a fixed coefficient on h² ‖P‖ as before. The small
  derivative and transverse bounds still use h, not √r.
* On the corrected-cubic piece clip as there, then use O(K)
  bins of width ε h³. Each bin satisfies the comparison proof
  with unchanged constants, yielding (1).
* On a projection piece the actual assumptions needed are
  ‖P‖≳h, |d t| ‖Y‖²=O(h² ‖P‖), ‖Y‖=O(h). They hold also in the
  small-|d| case. Replacing L by t² costs O(γ), and orthogonal
  projection to P(t)·Y'=−A₂(t)−d t³ costs O(Kγ) **in one known
  direction P(t)/‖P(t)‖**. Group the first error into boundedly
  many bins of diameter cγ, the signed displacement in that
  direction into O(K) bins of diameter cγ. Add back the two
  bin representatives, the latter times P(t)/‖P(t)‖. For each
  pair of bins this is still a bounded-format one-parameter
  family of lines, not a constant translation in two unrelated
  Cartesian directions. Bounded score coefficients and small
  fixed c preserve signs. Apply [ruled-surfaces](ruled-surfaces.md).

All estimates are uniform in K. In particular taking a separate
unspecified compactness constant for each K in the original
pointwise statement would *not* give this argument.

## 2. Pay the parts by square-root weights

Assume M_q≤C₀ h³ with fixed C₀. Use the layer δ_i≤h³ and
then 2^(j−1) h³<δ_i≤2^j h³ for j≥1. Let f_j be the fraction
of labels in layer j. It has ≤C 2^j parts by §1. Write p_l
for the fraction in each nonempty part over all layers. Then

    B=Σ_l √p_l ≤ √C Σ_{j≥0} √(2^j f_j) = O_{q,C₀}(1),

by f_j≤C₀^q 2^(−q(j−1)) for j≥1. Give part l the absolute
threshold (N/R)√p_l/B; these sum to N/R. Its relative parameter
is R B √p_l≤R B, and these parameters sum to R B².
Summing (1) proves O(R [1+α(R)]). For the linear-cost pieces
the same arithmetic can instead treat each as one piece of
weight √(K p_l), multiplying its cost by K but using the linear
bound and the same Cauchy–Schwarz estimate within each layer.

Finally the bottom seven right singular vectors give M₂≤√7 s₈.
Pointwise residual ≤δ on seven orthonormal restrictions implies
s₈≤√7 δ by min-max. Thus lower budgets need only be divided by
√7 in the examples. These inequalities and the existing linear
threshold give exactly the stated spectral table.

Run `python3 -B seven_mean.py | diff -u SEVEN-MEAN-CHECK.txt -`
for finite scale, translation and allocation checks.
