# A1: exact basin/reunion-class navigation certificates, and their sharp loss of constant read competitiveness

## Summary and scope

For a fixed graph and fixed true query, strict deterministic greedy search induces an exact successor forest. We derive deterministic and probabilistic consequences distinguishing first score-decision divergence, state reunion, and terminal output disagreement. Quantized decisions may change internal trajectory freely while remaining in an exact basin; only cross-basin moves or premature stops can destroy the exact terminal guarantee.

Then, for one finite score-extremum request with **known semantic classes** and independent score intervals, we derive an exact class certificate and a weighted online page-read algorithm competitive with the best same-class offline interval certificate by factor r+1, where r bounds the number of currently plausible representatives of the leading class (or their distinct unread fixed pages). Unlike exact-ID extrema, semantic coarsening has **unbounded** competitive read cost in general: a class containing m hidden contenders can require m online reads while the best class certificate uses one. The theorem handles heterogeneous fixed disjoint paid pages and exact cached values, not dynamic physical I/O/cache/coalescing. It is not a claim that true basin classes can always be identified cheaply at runtime.

The deterministic navigation part specifically uses the entire exact continuation map for the chosen fixed graph/query. An arbitrary approximate graph or beam candidate path does not inherit class labels from a baseline path without checking its own reachable states.

## 1. Exact basin labels separate first divergence from final loss

Let a finite directed graph have a fixed true score f(s) for each vertex, with larger score better. At a state s, exact greedy selects the true best among its outgoing neighbors and itself, breaking ties by a deterministic total order that gives self priority over equal scores (so every move strictly improves the actual scalar score). Thus its trajectories are finite. Denote its terminal label by T(s). An exact move s→t preserves T(s); an exact stop is at the root s=T(s).

Consider a second greedy traversal on the same graph with fixed possibly erroneous scores fhat(s), using the same self-tie/strict-progress rule. It is likewise finite since each move strictly increases its own fixed approximate score. Define an **escape** as either:

- a move s→t with T(t)≠T(s), or
- a stop at a nonroot s≠T(s).

If no escape occurs from start s0, every visited state has the same true basin label T(s0), and the final stop is at its own true root. Therefore the final approximate label is exactly T(s0). This argument does not require any internal ordering or exact successor identity to be preserved, and allows arbitrarily many benign first/subsequent action divergences. In particular

    {different final label} ⊆ {at least one escape}.

The reverse need not hold: an approximate path can cross to another exact basin and subsequently return. An early approximation error that remains in the same basin does not by itself justify a recall-loss claim.

A sufficient semantic action certificate at s is to preserve the exact winner's action class, defined as MOVE(T(t)) for a neighbor candidate t and STOP(s) for self. The STOP tag is essential: using only the basin label for the self candidate would fail to distinguish stopping prematurely within a basin. If every selected action has the exact class at every actual visited state, there is no escape. The no-escape invariant is slightly weaker than preserving all such classes (e.g. root move within its own basin is not literally the exact STOP action, though a path taking it must eventually escape or fail to terminate). Class certification needs only the relevant exact continuation labels, not exact winner IDs within a move class.

## 2. First state reunion with an exact trunk

Fix start s0 and its exact path P=(p0,...,pL) in that order. For every state s in the same exact basin, let J(s) be the index of the first vertex of P encountered on the exact continuation from s; it exists because the terminal root pL is shared. For vertices off P, an exact move preserves J. On the trunk J(p_j)=j.

Suppose an approximate traversal is now off P at a state s with finite J(s)=j. Until it next enters P, require each approximate move to preserve J and forbid premature stop. Because the approximate greedy rule strictly increases its own fixed score, only finitely many off-trunk moves can occur. Thus it must re-enter P; the J invariant forces that entry to be precisely p_j. If after that re-entry the approximate actions coincide with the exact ones, the full suffix reunites as well; merely keeping a basin class does not imply that no later action diverges.

This is state reunion (same vertex on the exact and approximate routes), not equality of iteration indices, work, or duration. It permits a finer intermediate statistic than final-root agreement. In a known fixed-query workload the T/J labels can be computed using exact continuations. For new query regions they require independently sound region-wide continuation certificates, not just observed training labels.

## 3. Probabilistic consequence: charge escape hazards, not every comparison flip

Allow random fixed score errors (possibly correlated and shared along the path). At each approximate iteration define the conditional escape hazard p_k given its entire preceding history, taking p_k=0 after stopping. There are at most n finite moves/stops because approximate scalar progress is strict. By conditioning,

    Pr(different terminal) ≤ Pr(at least one escape)
      = E sum_k 1(no earlier escape) p_k
      ≤ E sum_k p_k.

This is an exact first-escape identity followed by a one-sided terminal bound. It distinguishes initial first divergence on the common exact path from further hazards along the newly visited approximate states. An unconditional covariance estimate does not in general equal a hazard conditioned on adaptive state/history.

For a particular state s let a be its exact winning action candidate (self included with state-specific tie priority), and let Bad be those candidate actions that would escape. If an approximate winning action b∈Bad is taken, its scalar approximate score is at least as large as a's. Writing fhat_i=f_i+ε_i gives necessarily

    ε_b−ε_a ≥ f_a−f_b.

Thus a sound conditional bound on these **bad-class cross-differences** can upper-bound the escape hazard, e.g. by a union bound over Bad or by a sharper joint tail on them. Benign comparisons between two candidates leading to the same valid basin are removed. With zero scalar gap, deterministic tie priority still matters; the nonstrict inequality above remains a necessary scalar condition. This is a valid way to allocate quantization precision toward actual terminal-risk comparisons rather than all local argmax comparisons. It does not assert a distribution-specific conditional covariance bound without that input.

## 4. Exact finite-box winner-class certificate

Consider one finite local extrema request separately. Candidate i has a fixed scalar true score, known interval [l_i,u_i], and a fixed deterministic ID tie priority. Work with lexicographic ordered score keys including tie priority; write L_i,U_i for its lower and upper key. Keys from distinct IDs are distinct, even at equal scalar score. True scores in unread intervals are independently admissible (a fixed page may reveal several exact scores at one tariff, but the underlying uncertainty is this box model). Each candidate belongs to one known class K(i); the output requested is the class of the true winning ID, not the ID itself.

A class A is already certified exactly iff either it is the only class present, or

    max_{i∈A} L_i > max_{j∉A} U_j.

Sufficiency is immediate. For necessity, if this inequality fails, set all class-A scores to their respective lower endpoints and take the outside candidate of highest upper at its upper endpoint. Because keys cannot tie across distinct IDs, some other-class candidate wins; this is an admissible independent-box assignment. Thus no sound class certificate exists under those intervals. When only one class is present the answer is immediate.

Notice any uniquely certifiable class must equal the class of the global highest-upper candidate a: taking that candidate at its upper guarantees it wins, independently of others. We can find the certificate by one pass of class maxima. This may stop much earlier than an exact winning-ID certificate because ambiguous permutations within a class are immaterial.

## 5. Weighted fixed-page online algorithm and (r+1) bound

Each candidate's exact read belongs to one of disjoint immutable pages. A page has fixed positive tariff and a read reveals all its candidate scores, cached thereafter. Candidate-independent intervals are retained until their page is read. The offline comparator is a least-tariff page set whose actual revealed exact scores certify the true winning class under the same interval model. It need not determine the winning ID.

If class is not yet certified let a be highest upper globally, A=K(a), and b highest upper outside A. Since no certificate exists,

    U_b > max_{i∈A} L_i.

Form the witness of candidate indices b together with all i∈A having U_i>U_b, and project to their distinct **unread** pages, obtaining W. At least one unread page remains (a cannot already be exact in this situation). Let r bound the number of distinct unread pages of the class-A plausible representatives at every encountered step. In particular r is no greater than the largest size of any class; shared pages can reduce it. Thus |W|≤r+1.

**Offline hitting fact.** Every offline sufficient page certificate contains at least one currently unread page in W. To prove it, combine such an offline set with all pages already read. This union still certifies the same final true class. If that class is not A, global highest upper a must have been lowered by an exact read: leaving its upper possible prevents certifying a different class. Thus its currently unread page must belong to the offline set. If the class is A, and b remains unread even in that union, its upper U_b forces some A representative's resulting lower to exceed U_b. No current A lower does, and only a member with current U_i>U_b can achieve that after a read, so one of its unread pages must be in the offline set. If b is instead newly read, its unread page is already a witness. If it was previously exact, the same representative requirement applies at its exact key. This proves the hitting fact in all cases.

Use residual tariffs initialized to each page's true tariff. At each unresolved step, subtract the minimum residual tariff among W from every page in W and read a page now having residual zero (an already-zero residual witness gives a zero-decrement step). Update its exact scores and repeat until the class criterion succeeds. Only unread pages are selected; the algorithm terminates after at most all page reads.

For each decrement λ, at least one offline certificate page in W is debited λ by the hitting fact. Assign this λ to one such offline page. Cumulative assigned λ to a page never exceeds its initial tariff, because every assignment is also an actual residual-tariff decrement and debits stop when the page is read. Thus sum λ≤offline optimum. Every online purchased page reached zero residual, so its true tariff is accounted for by previous decrements; total online tariff ≤sum over all witness debits ≤(r+1)sum λ. Therefore

    online read tariff ≤ (r+1) offline best class-certificate tariff.

The exact-ID extrema result corresponds to singleton classes r=1. For general class semantics this new bound can be substantially worse, despite requiring less output information. We do not claim that r+1 is sharp in every class-size configuration.

**Unbounded lower.** With m candidate IDs in one class A, each independent interval [0,1] and a separate unit-price read, and one known class-B candidate of score 1/2, choose one hidden A score=1 and all others=0. An offline class certificate buys just the high A read. An adversary against any deterministic algorithm can return 0 to its first m−1 A reads and place the high value at its last unread index, so the algorithm must read all m to certify A on that realization. These scores have true normalized vector realizations, e.g. query e1 and candidate x_i=s_i e1+sqrt(1−s_i²)e_{i+1}, with separate IDs and axes. Thus no constant competitive class-read bound survives increasing plausible class size, even though every exact class has a short offline winner certificate in this adversarial realization. This prevents a naïve extension of the exact-ID two-competitive theorem to basin classes.

## 6. Beam semantics and practical connection

For a general finite complete algorithmic state (including queue, visited set and whatever other state defines exact continuation), the deterministic invariant generalizes: assign each state the terminal exact output of its exact continuation. If alternative transitions preserve that output class and termination returns the assigned class, the final class is unchanged. A finite state/termination assumption is needed. In accepted-beam navigation a state is not just a current vertex; an approximation can alter candidates, admission/eviction and stop behavior. The continuation labeling must be well-defined for all approximate states in scope, not only the true path, and may be exponentially expensive. The previous exact semantic extrema recheck and this class certificate solve different objective granularities.

For fixed-query workloads one can compute exact basin/reunion labels offline and concentrate precision on cross-basin comparison margins, or use them as finite-geometry research targets. For a true deployment these labels would have to be certified over query regions or validated on held-out workload queries. We do not assert their online cost is small, and no conditional noise model, measured recall or physical read-speedup follows from this mathematical reduction.

## 7. Reproduction

The executable constructs actual normalized integer unit-vector stocks and true queries with a directed graph and fixed perturbed scores, independently checks exact root forests, first divergences, terminal mismatches, class escapes and off-trunk reunion invariants. Separately it generates finite independent interval banks with shared fixed-price pages, brute-forces the cheapest actual class certificate, checks the max-lower/outside-upper criterion against endpoint-realizable winning classes, and executes the weighted witness algorithm, verifying every charged witness hits a chosen offline certificate. These finite controls supplement the deterministic invariants, probabilistic conditioning identity and competitive proof.

Native replay: 850 actual unit-vector graph/query stocks, 13,834 starts, 6,945 first divergences, 6,825 terminal mismatches all with an escape, 100 benign-divergence/no-escape paths, 20 escape-and-return paths, 8,403 exact escape cross-score inequalities, 76,829 off-trunk episodes (37,260 satisfying reunion invariant). Independent 2,400 interval/page banks, 49,122 offline subsets, 54,471 class certificate checks, 2,949 weighted reads and 2,957 offline witness-hit checks; total 274,828 exact assertions. Observed max ratio 36/13≈2.769 in these banks is a control, not sharp theoretical bound; exact-ID two-competitive result indeed cannot be automatically extrapolated to arbitrary classes.
