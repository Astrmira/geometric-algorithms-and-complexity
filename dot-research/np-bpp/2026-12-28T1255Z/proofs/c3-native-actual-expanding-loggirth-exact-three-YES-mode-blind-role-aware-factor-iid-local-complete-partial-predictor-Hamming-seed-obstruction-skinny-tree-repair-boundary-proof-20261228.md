# Actual expanding high-girth YES: blind factor-of-iid local predictors cannot acquire a close complete or mostly-correct partial seed, even after choosing among all true targets

Frozen 2026-12-28. C3. Pure analytic obstruction on the separately proved expanding actual three-exact-target family. This targets the seed-acquisition premise of the exact l1/skinny-tree and mixed-error/erasure repair theorems. No new raw instance, no lower bound for all algorithms.

## 1. Actual family and precise local predictor model

Use the previously frozen independently audited construction

    c3-native-actual-expanding-full-iid-fixed-Latin-base-separated-switch-loggirth-sparse-syndrome-robust-entropy-D2-legal-linear-Hamming-distance-exact-three-targets-YES-obstruction-proof-20261228.md

It gives connected proper square cubic actual incidence graphs of growing size N, with incidence girth g=Omega(log N) and uniform positive edge expansion, and EXACTLY three true binary exact-one words. These are the three global color classes, each of actual weight N/3. The colors are proof-level information, not inputs to a blind predictor. No claim of full GF(2) rank is needed. The construction is already globally easy if the three color modes are recovered; this theorem is only about blind locality.

An r-local factor-of-iid predictor is a common rule at every actual material vertex v, whose input is its rooted radius-r induced incidence neighborhood with row/material roles and random labels. Labels on different actual vertices are independent, identically distributed within each role (could include arbitrary local private bits, or independent continuous labels); independent labels on edges inside the induced ball may also be included. A shared common random seed, independent of the local labels, and global constants such as N and r are allowed. The local rule is equivariant under isomorphisms of this rooted role-labelled neighborhood; it does not have access to the latent color/copy/lift types, externally assigned unique IDs carrying global information, arbitrary global oracle advice indexed by material, or a nonlocal computation.

We allow output a Boolean prediction, or a rational observation prediction, or a special erasure symbol. In the latter case it is a partial predictor. It need not respect legality or satisfy any rows. We will quantify closeness to each actual target, including the best target chosen after the whole noisy prediction is seen.

Assume 2r<g. Each rooted ball at a material is the same role-aware rooted regular bipartite tree: nonbacktracking paths up to depth r are distinct, and no extra inside edge can close a cycle of length <=2r+1 (the graph is bipartite and g is even, so 2r<g implies 2r+1<g). Root degree three, every interior nonroot vertex degree three, and roles alternate from material root. Thus conditional on any value of the common seed, the distribution of the rooted labelled input is identical at every material. In particular the conditional law of its local output is the same everywhere. The following calculations are conditional on this common seed; all resulting probability bounds will be uniform in its value.

## 2. Complete prediction: fixed-target and best-target Hamming lower

First assume each material outputs a bit, with common conditional probability p of bit 1. Let x* be any of the three true physical exact words. Since exactly N/3 bits of x* equal 1, the expected Hamming distance of the complete prediction b is

    E[dist_H(b,x*) | common seed]
        = (N/3)(1-p) + (2N/3)p
        = (N/3)(1+p) >= N/3.                               (1)

Neither independence of target labels nor random selection of the true target is needed: the target is a fixed actual word and the local predictor's marginals are the same at each material. The same lower applies to a complete rational-valued observation vector measured by the number of positions differing from the target: if the common output masses at exactly 0 and 1 are p0 and p1, expected agreement fraction is (2p0+p1)/3<=2/3, while other values cannot agree with a binary target.

For a fixed x*, write I_v for the error indicator of the complete prediction at material v. Conditional on the common seed, I_v and I_w are independent whenever the incidence distance exceeds 2r, because their label neighborhoods are disjoint. Each vertex has O(2^(2r)) vertices within incidence radius 2r by degree three, so the covariance sum gives

    Var(sum_v I_v | common seed) <= C N 2^(2r)              (2)

for an absolute constant C (bound the contributing covariances in absolute value by 1, or 1/4). There is no need for conditional errors to be independent across nearby vertices. This argument also works for correctness and erasure indicators below. The common seed may be used by the rule to correlate all outputs; conditional independence for disjoint local label sets still suffices.

Now assume 2^(2r)=o(N), for example r<=a log_2 N with fixed a<1/2, in addition to 2r<g. Put epsilon_N=(2^(2r)/N)^(1/4), which tends to zero. Chebyshev with (1) and (2) gives, uniformly over the common seed,

    Pr[ dist_H(b,x*) < (1/3-epsilon_N)N | common seed ]
         <= C (2^(2r)/N)^(1/2) ->0.

The same probability bound holds after integrating the common seed. There are exactly three genuine targets, so union over them preserves o(1) failure and proves

    Pr[ min_{true exact x*} dist_H(b,x*) >= (1/3-o(1))N ]
        ->1.                                               (3)

This uses the complete genuine solution classification, not merely three planted words: even allowing a postselection of the most favorable true target, the reference is Hamming far. No legal-weight premise on b is needed; imposing legality or restricting the local rule cannot weaken this lower bound because it already holds for every rule in the specified model.

In particular a local predictor of this type cannot satisfy the premise of a sublinear-Hamming exact repair, and cannot produce a near-target reference with independent error rate <=10 percent as in the stronger skinny-tree decoder: the latter would have only near-0.1N errors with high probability by elementary independent mark concentration. Likewise any claimed conditionally dominated support law yielding such a concentration would conflict with (3). This statement concerns proximity of the produced seed; it does not itself imply that a global LP decoder applied to such a far seed cannot sometimes return an exact word.

## 3. Partial prediction: observed accuracy obstruction

Allow an erasure marker, with common conditional probability p_erased. Put q=1-p_erased, the common probability a coordinate is observed. For each fixed true target x*, let O be the number of observed coordinates and E_* the number of incorrect observed coordinates (not counting erasures). Allow observed outputs arbitrary real or rational values. Conditional on the common seed, let p0,p1 be the masses at 0 and 1 among all predictions (not normalized conditional on observing); let p_other=q-p0-p1. Then

    E[O | common seed]=N q,
    E[E_* | common seed]
       = (N/3)p0 + (2N/3)p1 + N p_other >= N q/3.          (4)

Indeed a predicted 0 disagrees at exactly the target's one class, predicted 1 disagrees at the other two classes, and any observed value distinct from both cannot agree. Thus among observed predictions, the average conditional error fraction is at least 1/3 whenever q>0. A small number of correctly identified bits may occur, but the model cannot systematically maintain a small error fraction while revealing a positive fraction of all coordinates.

The same radius dependence bound (2) applies to O and E_* separately. For any fixed true target, with conditional probability 1-o(1), uniformly in the seed,

    |O/N-q| <= epsilon_N,
    E_*/N >= q/3-epsilon_N >= O/(3N)-(4/3)epsilon_N.

Union over all three exact words and integrate common seed. Thus with probability tending to one, for EVERY exact target simultaneously,

    E_* >= O/3-o(N).                                       (5)

This remains meaningful even if the actual reveal rate O/N is selected adaptively by the common seed, or the target is chosen after the predictions. Two consequences for the known native partial/complete repair theorems:

* The pure-erasure peeling premise requires all observed bits correct, with a positive observed fraction exceeding 5/32 if the independent erasure rate is below 27/32. Inequality (5) excludes this reliable observation regime for the local predictor (except trivial o(N) reveals, which do not satisfy that independent-rate guarantee).
* The mixed-error/erasure LP condition of at most 5 percent independent errors and 20 percent independent erasures would give high probability observed fraction at least 0.8-o(1) and incorrect observed fraction at most 0.05+o(1). Inequality (5) instead forces at least 0.8/3-o(1) error fraction. In particular the predictor cannot supply that specific sufficient independent-mark law relative to any true target, even with target chosen after all predictions.

These are barriers to ACQUIRING the stipulated reliable reference or partial bits in the blind local model. They are not barriers to global acquisition or to a local algorithm that is fed genuine typed clues.

## 4. Scope and provenance

The proof uses identical role-aware tree neighborhoods and elementary dependency variance; it applies on the independently audited expanding high-girth exact-three-target YES family, not on a synthetically assumed target set. It is adjacent to prior B4 locality limitations for producing legal near-perfect covers on high-girth inventories, but here the specifically measured obstruction is complete or partial Hamming proximity to EVERY exact target, including postselection. The restriction to blind radius-r isomorphism-invariant factor-of-iid rules, independent local labels, optional independent common seed, and 2r<g and 2^(2r)=o(N) is explicit. It does not claim any lower bound for rules given material IDs encoding nonlocal information, global algorithms (even with limited arithmetic time), arbitrary global correlated label schemes, or larger neighborhoods. No assertion about NP, QP or BPP is made. No raw inventory or finite predictor replay was needed.
