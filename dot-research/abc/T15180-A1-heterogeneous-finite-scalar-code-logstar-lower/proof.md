# A1 supplement: sharp log-star alphabet lower extends to arbitrary heterogeneous independent scalar codes

## Scope

This strengthens A1-ann-endpoint-nonuniform-logstar-codes. That theorem proved Θ(log* D) alphabet order for contiguous ordered interval codes to keep expected fixed-k exact rereads bounded in the specified iid flat scalar-normal model. We now remove the contiguous and common-table restrictions on the **lower bound**: each projected label can have its own arbitrary finite measurable scalar encoder, designed using its projected location and the known query-conditioning scale, but fixed independently of all actual residual values at other labels. The index exposes these per-label codes and exact individual reads, not joint residual-dependent metadata.

The same common interval tower upper remains valid. For any fixed read expectation budget K and any fixed γ∈(0,1), at least a (1−γ) fraction of the labels in the local projected normalized unit ball need Ω_{K,γ}(log* D) possible code values for all sufficiently large D. Consequently the optimal maximal per-label alphabet order is still Θ(log* D), even with heterogeneous arbitrary finite scalar encoders. Local average bits in that ball have asymptotic leading lower coefficient one on log₂ log* D; no global average across all n labels is claimed. The model and notation D, y_i, W_i, κ, true score S_i, stable IDs and fixed-k iid workload are precisely the preceding theorem's.

## 1. Noncontiguous fibers can be replaced by intervals without increasing candidate reads

For each label i, let its finite scalar map E_i:[0,D]→A_i have measurable code fibers, where W_i is uniform on [0,D]. Empty fibers may be discarded. For every nonempty fiber F, set a(F)=inf F. Because the normalized score function
                 S_i=||y_i||²+W_i+κ W_i²
is continuous strictly increasing in W_i, the sharp lower score given that code alone is
                 L_i=||y_i||²+a(F)+κ a(F)².
It need not be achieved in the fiber. The lower-order exact read procedure remains valid when using infima: every actual score is at least its lower tuple, and it reads exactly the count C of lower tuples no greater than the true kth tuple. This is an always-correct exact-score algorithm with individual reads.

Furthermore, any always-correct exact-ID algorithm in the specified oracle must read every non-output label whose lower score is strictly below the true kth score. Indeed there is some W'_i in its CURRENT code fiber sufficiently close to its infimum so that its actual score becomes strictly below that kth score; continuity and the strict inequality suffice even if the infimum is not attained. All other data and codes are identical, so an algorithm that never reads i has the same observation transcript and fails on at least one assignment. For the continuous iid law, the true kth score is almost surely not equal to ANY fixed lower score value of ANY label/fiber: there are finitely many such constants, while every true score has a continuous distribution and the kth can equal a fixed value only if some true score does. Thus any always-correct exact-ID algorithm reads at least C−k almost surely. A worst-input bounded-error randomized guarantee yields the usual (1−2ε) coupling factor, but the alphabet theorem below concerns uniformly bounded expected reads of always-correct algorithms.

Now for each i collect the distinct infima a(F), ordered increasingly. They include zero because the fibers partition [0,D]. Use them as contiguous interval cutpoints: for W<D give it the new interval whose starting cutpoint is the largest a≤W. If D itself is a fiber infimum include the optional singleton {D}; otherwise let the final bin include D. This uses at most as many code values as E_i (distinct infima cannot outnumber fibers). For every actual scalar W, its original fiber infimum is ≤W, and the new interval lower is at least that infimum. Therefore the newly computed lower score at every label is at least the original lower, and the true scores have not changed. Pointwise the new lower-order candidate/read count C'≤C. No assumption about the shape or attained infima of original fibers is made. Measurability ensures expectations are defined; the domination itself is deterministic.

In particular any common noncontiguous finite scalar code can be replaced by one common contiguous interval quantizer with no greater guaranteed lower-order reads, and the preceding log-star alphabet lower applies. We now extend to heterogeneous label-specific cutpoints rather than requiring the new intervals to be the same at every label.

## 2. A per-label lower-event sum, robust to heterogeneous cutpoints

Suppose the original always-correct exact-ID algorithm has E reads≤K uniformly. Then E C≤K+k and hence the interval replacement has E C'≤K+k. For a normalized projected site i with ||y_i||²≤1, examine each of ITS OWN interval bins [a,b) with lower cutpoint a≤D/8. Use the preceding theorem's actual no-small-score event H_a: all true normalized scores are strictly larger than T_a=2a+1. It obeys uniformly
                  Pr(H_a) ≥ exp(−C(a+1)^p),   p=q/2+1,
because each independent small-score probability is at most T_a/D≤1/2, their sum is ≤C'(a+1)^p by lattice counts, and the product lower follows. This proof is independent of every encoder.

If W_i∈[2a+2,b), the label lies in the specified bin, its actual score is >T_a, and its lower code score is
      ||y_i||²+a+κ a²≤1+2a=T_a
since κD≤1. On H_a it must therefore be counted by the interval lower-order procedure. The high-mark event automatically avoids a small score at i and is independent of all the other labels' no-small-score events. Thus the probability of this particular witness is at least
      (b−2a−2)_+/D · exp(−C(a+1)^p).
For distinct bins at one label these witness mark intervals are disjoint, even though their H_a events differ. We may therefore sum their probabilities at that label. Define
      F_i = Σ_{bins [a,b), a≤D/8} (b−2a−2)_+ exp(−C(a+1)^p).
Then exactly as a finite-event lower,
                        Pr(i counted in C') ≥ F_i/D.    (1)
This is the heterogeneous refinement of the earlier one-bin common-table argument; it does not presume a common bin at many labels, nor independence between the random stop and candidate marks.

There are N∼V_q D labels with normalized projected radius≤1, from the actual lattice counting proof. Summing (1) gives
                     (1/N) Σ_{near i} F_i ≤ (K+k)D/N ≤K₀
for a fixed constant K₀. For any fixed γ∈(0,1), by Markov at least a (1−γ) fraction of those near labels satisfy F_i≤K₀/γ. At EACH of these labels, every own bin starting a≤D/8 separately obeys
                     b ≤ 2a+2+(K₀/γ) exp(C(a+1)^p),
since its nonnegative summand in F_i cannot exceed F_i. Thus the earlier log* recurrence lower applies separately through that label's bins until the first cutpoint≥D/8: each such encoder needs at least c_{K,γ} log* D−O_{K,γ}(1) distinct intervals. The original encoder has at least as many code values as its interval replacement.

Consequently the maximum per-label finite alphabet has sharp Θ(log* D) order even allowing arbitrary label-specific measurable scalar maps, since the common tower interval construction from the preceding theorem attains the upper. Stronger, a fraction arbitrarily close to one (any fixed 1−γ) of the near labels requires that order.

For allocated fixed-width (or worst-width) per-label codewords of b_i bits, not variable-length entropy coding, the possible code alphabet has size ≤2^{b_i}. Then then for the near labels
  (1/N)Σ b_i ≥ (1−γ)(log₂ log* D−O_{K,γ}(1))
by the preceding fraction bound. Taking D→∞ then γ↓0 yields
  liminf [near-label average bits]/[log₂ log* D] ≥1.
The common tower upper attains that leading coefficient up to an additive constant. This is only the normalized projected unit-ball neighborhood; that set can be a vanishing fraction of the full stored stock, so one must not infer a global average bit lower over all n labels.

The exact-code table may be query-scale-conditioned and label-specific under this theorem, but it must remain an independent scalar encoding: if a change to one actual residual also changes graph links, other labels' codes, or joint metadata visible to the query, the oracle indistinguishability premise fails. No general ANN graph lower is asserted.

## 3. Native finite controls

The verifier separately checks arbitrary common and heterogeneous noncontiguous finite code fibers on rational normal-slack stocks: infimum-cut interval replacement increases every lower, both candidate sets contain the actual top-k, the new one is contained in the old, and genuine same-code single-label challengers exist where required. Finite rational supports have attained minima; the above proof handles the nonattained continuous infima.

It also independently checks exact finite arithmetic of the heterogeneous high-mark/no-low-score product witnesses and their disjointness per label. These are algebraic controls of the actual finite oracle argument, not a simulated asymptotic bit benchmark.
