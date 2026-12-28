# Sparse forest sprinkling: one PSD average simultaneously prices all localized excluded block menus
## Scope and new statement

This is a further consequence of the previously proved true OR3 local perturbation/tight resource results, exact orthogonal-residual PSD addendum, and quantitative near-tight resource budget theorem:

- B2-native-actual-OR3-parity-pseudomoment-local-full-support-perturbation-PSD-tight-resource-frame-joint-minimizer-hull-adaptive-integer-chart-invariance-sqrtlog-proof-20261228.md.
- B2-native-actual-OR3-local-full-support-perturbation-exact-orthogonal-residual-block-PSD-no-small-mixing-required-all-rank-local-moment-compatibility-addendum-20261228.md.
- B2-native-actual-OR3-full-support-residual-PSD-perturbed-growing-joint-Gaussian-locality-primitive-support-mass-quantitative-near-tight-resource-budget-proof-20261228.md.

Use exactly the actual source OR3 selector/pair-cloud affine integer subchart L_* of the earlier native high-girth construction (including its repeated affine integer embedding in actual repaired typed high-RAW-girth lifts). Let n denote the actual number of source root labels, m number of source rows, maximum source root occurrence D (fixed), proper ternary rows, and incidence girth 2g. The prior fixed-gap NO source family has g≥c ln n for some fixed c>0 and all sufficiently large n, with D fixed (for its explicit random construction D=768 suffices, and one can choose a conservative fixed c>0). No assumption is made that an arbitrary raw input admits this source chart or that source graph extraction is possible.

Let t≥1, k=96t², with 4k≤g (thus k≥2). Consider arbitrary verified full resource frame identities F−b=R+Σ_j λ_j f_j(p_j), λ_j>0, as in the preceding theorem, with measured true integer profile rank≤t. That theorem gave an individual near-tight budget lower on any fully short-span block whose full local menu contains a point of positive f_j. The present result produces ONE common PSD moment average, independent of the resource bank, which charges ALL such blocks simultaneously with a uniform positive factor.

In particular write β=−b. For each selected fully short-span block j whose original parity-covariance short construction yields an actual full-span local support (or equivalent verified support with the same bounds), let D_j be a positive integer coefficient denominator of its rational slack polynomial on its true normalized integer image. Call it incompatible if some point of its entire true local satisfying OR3+split menu has f_j>0. There is an explicit constant α>0 depending only on D,c (not on raw size, chart repetition, block count or weights), such that the averaged degree-two functional proves

    β ≥ α^k · 2^(−10k) · Σ_{incompatible j} λ_j/D_j

up to the fixed factor 1/2 or 1/4 made explicit below. All block slack expectations are nonnegative under this one common functional, whether or not individually tight in the original parity law. Thus no abundance of tiny individual positive contributions can evade the total resource budget merely by placing them in different local regions. No universal λ_j or D_j bound, frame existence, generic near-tight guarantee, or solver is claimed.

## 1. Sparse source row sets with a robust acyclicity margin

For an actual source row set S, let Good_k(S) mean that every simple source incidence cycle has MORE than k source rows outside S. This is equivalent to:

    S ∪ T is an actual incidence forest for EVERY set T of at most k source rows.

Indeed if a simple cycle has ≤k rows outside S, add precisely them; conversely a cycle in S∪T has at most |T|≤k outside S. In particular S is itself a forest, and all pair-scope forests S plus one or two primitive scopes used in the perturbation construction are forests. This replaces the earlier conservative bound |S|+k<g: S may now be large and disconnected.

Choose each actual source row independently for S with fixed rational probability 0<p<1. The number of simple source incidence cycles containing exactly ell source rows is at most n(2D)^ell: choose an actual starting root, traverse its chosen incident row (≤D choices) and one of at most two other roots, and repeat these overcounted actual walk choices ell times. Properness ensures no one-row cycle, and every true cycle has ell≥g. This bound also allows a factor of a fixed constant without effect.

We need a uniform conditional estimate. Prescribe in advance any T_0 of at most k source rows to belong to S, and ANY set A_0 disjoint from T_0 to be excluded; condition these Bernoulli coordinates as indicated. All remaining rows are still independent with selection probability p. For a specific simple cycle of ell≥g≥4k source rows, violation of Good_k means at least ell−k rows selected in S. At most k of these selections can be forced by T_0, so at least ell−2k≥ell/2 must be selected among the remaining random row choices. Union bound over at most 2^ell subsets of cycle labels (forced exclusions can only help) gives conditional probability at most

    2^ell p^(ell/2).

Hence with a=4D sqrt(p),

    P[not Good_k(S) | T_0⊂S, A_0∩S=∅]
       ≤ n Σ_{ell≥g} a^ell
       = n a^g/(1−a)        when a<1.

Choose once a rational p=2^(−M) with fixed integer M sufficiently large that a≤exp(−4/c). For example any M with (M/2)ln2≥ln(4D)+4/c suffices. Since g≥c ln n, the upper bound is ≤n^(−3)/(1−a), uniformly over ALL such prescribed T_0,A_0. In particular for sufficiently large n it is ≤1/2. The conditional probability of Good_k is then ≥1/2 even after forcing any allowed ≤k local set and any excluded labels. The unconditional probability is at least 1−O(n^(−3)). This is a source-graph statement using its bounded root occurrence and logarithmic SOURCE girth; raw highgirth alone is not a substitute.

## 2. Each good S supports a true pair-consistent SPD functional valid for every rank-t block

For a good S, use the symmetric full-support ν row law on all source rows of S (probabilities 5/24 for each soletrue, 1/12 each doubletrue, 1/8 alltrue), original parity-even law μ^0 outside S, and the true actual local selector/phase/split choices as before. Define E_S by exact first and second moments on S plus one or two primitive coordinate scopes. Good_k ensures these are genuine forests; the omitted-parity-path consistency proof from the companion theorem is unchanged. It relied only on the larger scope union being a forest, not on the count of S rows separately. Similarly, the exact residual-block PSD proof is unchanged: all altered roots/selectors of S jointly follow an actual full-support S-forest law, hence one real SPD covariance block, and unperturbed selector residuals have zero conditional mean given any one root and remain orthogonal outside their own pair. Split residuals and independent outside roots/device phases retain their diagonal blocks. Thus E_S has an exact PSD augmented moment matrix on the independent parameter chart, and E_S F=0 for the true physical energy, including its repeated actual chart.

For any actual rank-r≤t nonnegative joint quadratic f on its normalized integer profile image, use the short projected dual-lattice construction with S premarked. The previous quantitative proof only charged newly touched clauses outside S, using original orthogonal unchanged residual coordinates, and charges newly active split residuals. The selected short forms therefore require at most 96r²≤k additional actual source rows beyond S. Good_k ensures the union is a forest; it gives exactly the required true local integer moments of the short span. The same Gaussian shifted lattice covering/Schur proof gives E_S f≥0, and the proper-complement strict trace lower when applicable. It does not require bounded cardinality of S itself, merely this forest-augmentation property and the already verified exact orthogonal residue basis. Rational null quotient normalization remains as before.

In particular for EVERY resource frame of the stated rank type, not just any predeclared frame, all block slack expectations are nonnegative under every good E_S and R has nonnegative expectation by PSD. These statements hold simultaneously for every choice of good S, even if later frame coefficients are chosen using the moment functional.

Define the averaged moment E_bar by the exact Bernoulli law on S conditional on Good_k. This is a finite rational convex combination (p rational, finite sample space), so its augmented degree-two matrix is PSD, its physical E_bar F=0, and all rank-t direct block slack expectations are nonnegative. This is an existence of one common exact moment functional, not a global Boolean law and not an assertion that the exact conditional average is directly computable by summing over all S efficiently.

## 3. Isolation events for full local block support

Let a fully short-span block j be chosen using the original parity moment as in the prior quantitative theorem. Its actual support sets T_j of source clauses, P_j private split coordinates, and V_j actual root/device labels satisfy

    |T_j|≤k, |P_j|≤k, |V_j|≤4k,
    |V_j|+|P_j|+5|T_j|≤10k.

More precisely, these follow from B=|P|+T_ng+V_free≤k, |T|≤|P|+T_ng, |V|≤3|T|+|P|+V_free. Include all actual root labels in the stars of T_j and all standalone gate/explicit root labels of the block in V_j; independent device phases have no source rows. Let V_j^src be the actual source-root part of V_j. Define A_j to consist of all actual source rows outside T_j incident to at least one root in V_j^src. Then |A_j|≤D|V_j^src|≤4Dk, and A_j∩T_j=∅.

The event I_j is T_j⊂S and A_j∩S=∅. On this event, every source row of T_j is perturbed and no other row of S is incident to ANY of the actual roots in its readout scope. Thus the S-forest components containing T_j or the local free roots are exactly those in the local T_j forest (with any needed isolated roots). ST_j cannot connect these local root scopes through a selected path: any such path would have to enter a root of V_j^src through an excluded incident row. This exclusion includes all roots in T_j, not merely the roots with an explicit coefficient; it also includes roots used only by a standalone pair gate. So the actual block's entire needed first-and-quadratic profile law under E_S equals that under the true fully perturbed T_j local law. All other private gadget phases and conditional split selectors involved have exactly their genuine local law as before; independent device bits do not create source graph connections.

Unconditionally

    P(I_j)=p^|T_j| (1−p)^|A_j| ≥ p^k (1−p)^(4Dk).

The conditional cycle estimate of Section 1 with T_0=T_j and A_0=A_j gives P(Good_k|I_j)≥1/2. Therefore

    P(I_j | Good_k) ≥ (1/2) p^k (1−p)^(4Dk) =: γ.

This is a uniform bound for every possible block support, not a union over a predetermined bank. Put α=p(1−p)^(4D), so γ=α^k/2, an explicit constant base independent of N and the number of resource blocks.

On I_j, every specified full local Boolean parameter word on the involved actual root/selector/gadget/split coordinates has true probability at least

    2^{−|V_j|−|P_j|} 18^{−|T_j|} ≥ 2^(−10k),

as proved in the prior support-count theorem: one fair initial root per component, actual conditional ν pattern ≥1/6, true selector choice ≥1/3, fair independent gadget/isolated root and conditional split choice ≥1/2. Extra S components are disjoint from the scope and integrate to one. This is a local word probability, not an exact target probability in the full source.

If block j is incompatible in the stated sense, choose one actual local menu point with f_j>0 on its true integer normalized profile. Since its coefficients have denominator D_j, that positive value is at least 1/D_j. There is a full local parameter preimage word producing that point, of at least the displayed probability. Thus on good S∩I_j,

    E_S f_j ≥ 2^(−10k)/D_j.

For all other good S, E_S f_j≥0 by Section 2. Averaging yields

    E_bar f_j ≥ γ 2^(−10k)/D_j.

Finally evaluate the exact full verified identity with E_bar:

    β=−b=E_bar R+Σ_j λ_j E_bar f_j
      ≥ γ 2^(−10k) Σ_{incompatible j} λ_j/D_j.          (1)

This is the asserted simultaneous weighted restriction, with γ=(1/2)α^k. It applies to every finite verified such bank on the retained actual chart, including adaptive selection of its coefficients. No sign cancellation between different positive-weight incompatible slacks is possible in the common average. For proper-short-span blocks one may additionally use their measured original trace lower as in the preceding theorem, but (1) only counts the stated fully local incompatible blocks. The prior individual threshold still applies and can be stronger for one block. Target safety of any near-tight minimizer pin additionally requires the applicable ambient profile granularity and exact ambient identity, as in the preceding theorem; averaging does not remove that condition.

## 4. Optional polynomial-sample mechanical realization, not an exact solver

This section concerns constructing a finite common moment average with the same uniform effect up to a factor of two, given the actual source chart and known constants above. It is not required for the deterministic inequality (1), which used the exact conceptual conditional average.

Good_k(S) is mechanically checkable in polynomial time. Assign each actual source incidence edge weight zero if its row is in S, one otherwise. Every simple incidence cycle has total edge weight EXACTLY twice its number of unselected row vertices, because it traverses two incidences of each visited row vertex. Find the minimum weighted simple cycle by, for each incidence edge e, removing it and taking shortest nonnegative-weight alternate path between its endpoints, then adding e's weight. A shortest path can be taken simple, and its union with e is a simple cycle; the minimum over edges equals the true minimum (any original cycle provides an alternate path). If no cycle exists, take infinity. Thus Good_k holds iff this minimum is >2k. Zero-weight edges and disconnected components do not invalidate the test. This is a deterministic actual finite graph test, not an oracle for source satisfiability or actual high-girth discovery from raw chart.

Independent rational Bernoulli trials and rejection of bad S therefore generate independent samples from the actual conditional good law, with expected ≤2 proposals per accepted sample for all sufficiently large n by Section 1. A finite proposal cap and binomial tail (success probability ≥1/2) gives failure probability as small as desired without changing the uncapped accepted distribution on the success coupling; alternatively use expected work only. Each accepted E_S matrix is computable exactly by ordinary forest conditional transfers: for any pair of primitive scopes add their actual at-most-two rows to S, which remains a forest by Good_k; the required marginal is obtained by factor-tree message summation of binary root states, uniform true selector choices and independent conditional split choices. This is polynomial in the actual source/parameter size per pair. All row/selector/split probabilities are fixed-denominator rationals, so summing/multiplying over at most O(m+n) forest nodes gives polynomial bit-length (one can use the product of these finite per-factor denominators as a common denominator). The affine coordinate transformations and physical readouts are exactly those of the verified chart. The exact finite sample mean is a rational PSD moment functional with F=0 and all rank-t direct validity, regardless of statistical success.

To ensure simultaneous frequency bounds independent of the later frame, enumerate conceptually all possible pairs of sets of actual source IDs T,V with |T|≤k, |V|≤4k. The number M_evt is at most (m+1)^k(n+1)^(4k): overcount a subset by a tuple of length k or 4k with an added blank symbol. Only V's source-root IDs are relevant for the isolation event, even if the actual full support also has many private device phases or split copies; these are already in the fixed local mass bound. No arbitrary block coefficients need enumeration.

For each event I(T,V) defined using its rows T and all outside rows incident to V, the preceding conditional probability estimate gives at least γ, all such pairs simultaneously. Take Q independent accepted good sets with

    Q ≥ (8/γ) [ln M_evt + ln(1/δ)].

Standard independent Bernoulli Chernoff for a fixed event of probability q≥γ gives failure probability for fewer than (γ/2)Q occurrences at most exp(−Qγ/8) (the usual lower-tail at q/2 suffices). A union bound over M_evt proves with probability ≥1−δ that EVERY such local isolation event occurs in at least γ/2 fraction of the sample. Counts, γ and Q may be rounded conservatively up; no approximate matrix PSD test is needed.

Under this event, the exact finite sample mean satisfies the simultaneous inequality (1) with γ replaced by γ/2, for every verified rank-t resource bank and every incompatible fully local block meeting the support bound. Nonnegativity and F=0 are deterministic for the computed mean; only this uniform positive quantitative factor relies on the sampled frequency event. For a fixed constant D,c and k=O(log N) (e.g. choose k≤c ln n/4 on the stated source family with polynomial raw lift size), Q=exp(O(k))·O(k log(m+n)+ln(1/δ)) is polynomial in N for moderate inverse-polynomial failure δ. The exponent is extremely large because p is conservatively tiny. Each matrix and averaged coefficient is exact rational; their bit lengths are still polynomial in the total sampled representation size. This does NOT compute a global satisfying source word, verify generic rank-bounded certificate existence, recover a hidden high-girth source chart, or yield NP⊆BPP/QP. It is an optional explicit common moment construction given the existing verified actual chart and its structural assumptions.

## 5. Limitations and novelty within the existing line

The new step is probabilistic forest sprinkling with a cycle-margin event robust under adding any bounded number of actual rows, and local-scope isolation conditioning that is uniform over all possible small supports. Combining it with the proven exact residual covariance block structure and Gaussian projected-short-span direct validity permits a single averaged PSD certificate to pay all mutually different local obstructions simultaneously. The earlier individual perturbation bound did not give this simultaneous sum. The result still concerns the specified full resource identity and true integer profile ranks. It does not imply persistence of isolated joint minimizer hulls, arbitrary Boolean cut hierarchies, tightness of a generic objective, favorable profile denominators, or any global algorithm lower bound. The stated fixed-gap NO carrier is an analytical random existence control, not an arbitrary source reduction. No new raw instance or tuned experiment has been run; independent audit is requested.
