# Random priority makes prefix nets linear, even after seeing and editing the order

Let F be a set system on n labels. Assume **hereditary linear nets**:
on every m-label restriction, the traces of size at least s can be hit
by ≤A m/s labels of that restriction (1≤s≤m, A fixed). Order the labels
uniformly at random. A test takes any F-range and any initial segment
of the order, then intersects them. After arbitrary erasures only survivors
count, and **only survivors can be selected**. Write τ for the minimum
number of survivors meeting all tests with at least k survivors, and put

    T = min{k, 1 + ln(n/k)},    1 ≤ k ≤ n.

**Theorem.** For each x≥0, except with probability ≤exp(−x), simultaneously
for every k and every deletion mask of size d chosen *after* seeing the order,

    k τ ≤ C_A [ n + T (d + x) ].                                     (1)

Thus for all thresholds at once one has **O(n/k)** strong nets even
after n/(1+ln n) erasures, with failure at most exp(−n/(1+ln n)).
At one specified k both budgets improve to n/T. The normalization uses
the original n. For d≤n/2 this differs from survivor normalization by
at most a factor two. The net can depend on the threshold and mask.

For planar disks the hypothesis follows by paraboloid lifting and the
linear [3D halfspace net theorem](https://arxiv.org/abs/1410.3154).
In particular (1) upgrades the fixed-k expectation in
[the disk history reduction](../c1-lacunary-disk-prefix-history/README.md)
to a simultaneous large-deviation and adversarial-edit theorem. It needs
no Delaunay analysis, no genericity and no tie-breaking in the base space.
It also applies to arbitrary halfspaces in three dimensions. It does
**not** assume that linear nets are known for free three-dimensional
balls. The application to them in §4 requires a specific height regime.
For the unrestricted finite-sample question compare
[Cao, Xiao & Zhao v1](https://arxiv.org/abs/2612.15139v1).

## 1. Counting the union, not the history

For j≥1, unions of at most j base ranges have VC dimension ≤B j,
for an integer B depending only on A. Indeed on h shattered labels,
choose a net at s=ceil(2A), of size ≤h/2 (empty if h<s).
Its complement is realized on these labels as such a union. Every
constituent avoids the net so has fewer than s labels; hence h≤2js.
Take B=2s. In particular the prefix system has bounded VC dimension:
on m labels its trace count is at most (m+1) times that of F, by
restricting the order. This proof uses the same net hypothesis for
**both** counting and hitting; no extra union-complexity input is needed.

Fix k≥K_A, a sufficiently large constant. In a fixed m-label set X,
m≥2, take a uniform subset H of a prescribed size at least m/6.
Let Z be the maximum size u of a union U on X satisfying

    U uses ≤2u/k ranges,       |U ∩ H| ≤ u/12,

with zero allowed. For every real y≥0,

    Pr[ Z > m/k + y ] ≤ C exp(−c y).                                (2)

For an integer u≥m/k able to contribute, j=floor(2u/k)≥1.
The log of the number of possible unions is bounded by Sauer's lemma by

    B j ln(e m/(B j)) ≤ (2B u/k) ln(e m k/(2B u))
                      ≤ (2B u/k) ln(e k²) .

Here B j≤m and the bound is increasing in the dimension parameter.
For any fixed union of size u, the hypergeometric lower tail costs
≤exp(−u/48), since the mean is at least u/6. Choose K_A so the
counting exponent is ≤u/96. Sum the resulting geometric series
over u>m/k+y. In particular (Z−m/k)₊ has a bounded exponential moment
uniformly in X and k. Counting ordered lists of generators instead
would incur a log m loss even for slowly growing thresholds.

## 2. A single event over time and thresholds

Write m_i=floor(n/2^i), X_i for the unordered labels in the first
m_i positions, and use levels with m_i≥k. The earlier slab

    H_i = X_{i+1} minus X_{i+2}

has size at least m_i/6, is entirely present for every cutoff u
with m_{i+1}<u≤m_i, and the slabs are pairwise disjoint. Define Z_i
on X_i,H_i by §1. Conditional on all nested sets down to X_i, H_i
is a uniform subset of X_i of its fixed size. To iterate the
exponential moments use **even and odd i separately**: the variable
at i is exposed by X_{i+2}, before the next index of that parity.
Thus by Markov and a union over the two parities, then over k≤n,
with failure ≤exp(−x) one has for all k≥K_A

    Σ_i Z_i ≤ 2n/k + C_A (ln(2n) + x).                              (3)

Indeed if the one-step moment at some λ>0 is at most M, the
conditional iteration costs at most M^(1+log₂ n) per parity;
a threshold [ln(2n)+(1+log₂ n)ln M+x]/λ for each sum of positive
parts suffices. There is no union bound over edit masks.

## 3. Deterministic repair on this event

Fix any k≥K_A and any d deletions. On the survivors of each H_i
select a base net at threshold k/128, rounding up. This costs O_A(n/k)
in total. For level i consider every base range with <k/128 surviving
labels in H_i. Every missed k-heavy test with cutoff in this level
has such a range. Starting from the empty union U_i, greedily add
the **entire** restriction of any such range to X_i that brings
at least k/2 new labels (counting even deleted ones). At termination,
writing u_i=|U_i| and d_i for the deletions in H_i,

    #generators ≤ 2u_i/k,        |U_i ∩ H_i| ≤ u_i/64 + d_i.

Consequently u_i≤Z_i+16d_i: if u_i≥16d_i, the second bound is
at most u_i/12. Every missed test under consideration has ≥k/2
surviving hits in U_i, since fewer than k/2 labels of its range in
X_i lie outside the final union. On the survivors of U_i, hit the
prefix tests at threshold ceil(k/2). The ordinary VC net theorem
and the option of taking all these survivors cost O_A((u_i/k) T),
zero if too few remain. The prefix induced on this set is still a
prefix. Nothing picked outside the requested cutoff is counted as a hit.

Sum using (3), Σ d_i≤d, T≤k and T ln(2n)=O(n), giving (1).
Smaller k need only all survivors. The slabs, rather than nested early
prefixes, ensure a deleted label is charged at most once.

## 4. Actual balls, windows and replacements

For any n generic planar locations give the label at position i
height δ^(n+1−i), δ sufficiently small depending only on the planar set.
For **all open or closed 3D balls** the same bound (1) holds with a
changed absolute constant. Indeed on any surviving subsequence pick
the last survivor if present. Any ball missing it contains a planar
disk-prefix trace losing at most four of its hits by
[the height reduction §1](../c1-lacunary-disk-prefix-history/README.md):
on a subsequence the successive height ratios are still ≥1/δ and
the same four-row lower bounds persist. Use (1) at k−4 for k≥8,
otherwise all survivors. Closed traces are open traces by slight
enlargement on finite sets. No converse for arbitrary 3D clouds is claimed.

Three consequences:

* Even up to d arbitrary replacements or moves in the order are
  allowed at the same cost: remove those labels, then handle the
  inserted labels by a separate VC net at threshold ceil(k/2).
  Indeed either unchanged or inserted labels supply half the hits.
  This applies to the ball version even for unrestricted inserted
  3D locations. The unchanged sites must retain their old coordinates.
* For a uniform permutation of N fixed labels, in **every consecutive
  window** of length n, (1) holds with x replaced by x+2 ln(2N),
  with overall failure ≤exp(−x). Condition on each window's label set
  and sum the probabilities. For lacunary heights the very same
  N-site geometry works, not a fresh lift for each window.
* If any eligible edit with d≤g n/(2 C_A T) produces normalized
  cost kτ/n≥g>2 C_A, the order is exceptional: taking
  x=g n/(4 C_A T) in (1) bounds its probability by
  exp(−g n/(4 C_A T)). Thus a positive fraction of the full
  VC-scale gain T, when T diverges, requires an exponentially
  atypical priority order even allowing a sufficiently small
  **constant fraction** of adaptive edits. This is a necessary
  condition, not a statement that such exceptional orders exist.

Run `python3 -B check.py` for finite controls. The tail and VC statements
are analytic; the controls do not simulate asymptotic confidence.
