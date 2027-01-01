# Sharp adaptive competitive ratios for certifying partial top-K recall

We study the same independent score interval information model as the previous weighted static candidate theorem, but now allow adaptively reading exact scores. The objective is not to preserve a given ANN search transcript: it is to read and CERTIFY at least L labels of the actual top K, with 1≤L≤K≤n. The distinction causes a different competitive-ratio law.

## 1. Model and offline certificate

There are n unknown true scores g_i∈[l_i,u_i], independently completable, with fixed-ID lexicographic score order. Reading label i reveals its exact score (and costs c_i>0); the algorithm may adapt future reads. Output labels must have been read, including any trivial labels; there are no free already-acquired exact labels in the initial information state. We may assume all intervals nondegenerate for lower bounds.

For a read set S and its revealed values, let t be the key of the L-th smallest revealed score (if |S|≥L). The read set certifies at least L actual top-K labels for every completion of unreads iff

    L + #{i∉S : L_i < t} ≤ K,             (1)

where L_i=(l_i,ID_i). Indeed the worst completion puts every unread label at its lower endpoint; then the L-th best revealed label has exactly L−1 other revealed labels before it and the displayed unread labels before it. Raising unread scores cannot worsen that rank. The fixed ID resolves all equality issues; distinct labels cannot have identical endpoint keys. If (1) holds, the best L exact read labels are certified true top-K. Conversely if it fails, there is a consistent completion with fewer than L read labels in the true top K. Certification is monotone under revealing additional labels.

The offline optimum OPT(g) knows the actual score vector when choosing which labels to reveal, but must still pay for a set whose revealed values alone constitute a valid certificate under all completions of the remaining original intervals. It is not simply allowed to assert its omniscient answer. Thus OPT≥L for unit costs or at least the sum of the L cheapest costs in the weighted model.

Fix one optimal certificate S and its threshold t, and write B_t={i:L_i≤t}. By (1),

    |B_t \ S| ≤ K−L.                         (2)

Moreover with positive costs we can assume S⊆B_t: if a read label has L_i>t it must also have true score key >t, so dropping that label from S neither changes the L-th revealed score nor adds any unread label with lower key before that threshold. Its removal would save positive cost, contradicting minimality. Therefore |B_t|≤|S|+K−L. This is also the previous exact static candidate formula with each upper endpoint replaced by the actual score key, but offline is not required to compute it by any particular algorithm.

## 2. Unit costs: exact best deterministic competitive ratio

**Theorem.** With c_i=1 for all labels, the smallest possible worst-case deterministic competitive ratio over this independent interval model is exactly

    min(K,n−K+L) / L.

### Upper 1: lowest remaining lower endpoint
Read labels in increasing original lower-key order until (1) certifies. In the fixed actual instance, once all labels of B_t for an offline optimal S have been read, S is contained in the read set and certification holds. Thus this strategy reads at most

    |B_t| ≤ OPT + K−L ≤ (K/L) OPT.

The last inequality uses OPT≥L. This algorithm does not know the offline threshold; it simply tests (1) after each read.

### Upper 2: cardinality fallback
Any subset of size n−K+L has at least L labels of every K-element set, and so reading any such predetermined subset always certifies. It uses at most n−K+L reads, at a ratio at most (n−K+L)/L. Choose the better of these two policies based only on n,K,L. This proves the stated upper for all instances, including K=L and K=n.

### Matching adversarial lower
Use identical nondegenerate intervals [0,1] for all labels, ordered IDs 1,...,n. The adversary's eventual actual scores are zero on exactly L labels among the first K IDs, and one everywhere else. On a deterministic policy's queries, all labels outside those first K answer one; inside the first K, the first K−L labels queried answer one, then the remaining L labels answer zero. If the policy stops before all these responses, complete the scores consistently: if fewer than K−L inside labels have been queried, choose the requisite L zeros among the remaining first K; otherwise all remaining eligible inside labels can be zero as specified. Thus a fixed actual instance consistent with the policy exists.

The offline optimum in that instance reads the L zero-score labels. Their largest ID is at most K, and all L have actual key ≤that threshold; at most K−L unread labels can have lower key before that L-th zero (there are at most K labels up to its ID, of which all L zero labels were read). By (1) this is a certificate of size L, and OPT cannot be smaller.

If the online policy has not yet read all L zeros, its L-th best read score, if defined, is one. Every unread lower endpoint is zero, strictly earlier than that threshold. Hence (1) requires at least n−K+L reads. If it has read all L zeros, the response ordering forced at least K reads among the first K labels. Any correct policy must therefore read at least min(K,n−K+L) on its resulting actual instance, proving the exact lower ratio. This is a deterministic adversary argument, not a claim about optimal randomized expected ratios.

For example L=1 and K≈n/2 yields a ratio of order n, despite all initial intervals identical. For K=L the ratio is one. This is not inconsistent with separate constant-factor certificates for preserving a fixed search transcript: the relaxed recall objective allows an omniscient optimal certificate to choose a lucky subset that an online policy may need to discover.

## 3. Arbitrary positive costs: exact worst-case ratio supremum

**Theorem.** Allow arbitrary positive acquisition costs. The best possible worst-case deterministic competitive ratio, as a supremum over costs and interval instances, is exactly

    min(K−L+1, n−K+1).

### Weighted upper 1: a k-way witness credit policy

Set k=K−L+1. Keep nonnegative credits a_i initialized to zero for every label. Credits on an unread label never exceed its cost c_i. At each state that does not yet certify:

1. Let W be the k unread labels of smallest original lower keys, or all unread labels if fewer than k.
2. Increase a_i uniformly for all i∈W by δ=min_{i∈W}(c_i−a_i) until some label reaches its full cost.
3. Read every full-credit unread label, in any deterministic order, testing certification after each; stop immediately when (1) holds. Thus at the start of every new credit increment all unread labels have a_i<c_i.

This process is deterministic and terminates: every nonterminal credit increment funds at least one new read, until all labels are read if necessary. To bound its cost, fix the actual offline optimum S and threshold t from §1. At every state before certification, S is not fully read (otherwise its certificate would already apply by monotonicity). The earliest unread label of S in lower-key order lies in B_t. All unread labels preceding it belong to B_t\S, of which there are at most k−1 by (2). Therefore W always contains at least one unread label of S, irrespective of the unknown actual scores (the algorithm does not need to identify that label).

During each uniform credit increment δ, the sum of credits assigned to labels in S grows by at least δ. Over the entire execution those credits cannot exceed Σ_{i∈S} c_i=OPT. Hence Σδ≤OPT. Total credits assigned over all labels are at most kΣδ≤kOPT, and actual read cost is at most all assigned credits because every read is fully funded. This proves k-competitiveness, even when credits on currently unread labels survive their leaving a later W (nothing is reclaimed). Tied funding is harmless since all read labels already have full credits and the policy can stop before reading every tied label.

The witness property hinges on certificate minimality S⊆B_t, not a claim that arbitrary static candidate sets must intersect W. It is valid for every actual optimum simultaneously.

### Weighted upper 2: increasing-cost policy

Read labels in nondecreasing positive cost until (1) holds. Fix an actual optimal certificate S and let c*=max_{i∈S}c_i. Once every S label has been read the policy must certify; therefore every charged read prior to stopping has cost ≤c*. Independently, after r=n−K+L reads any set of r labels contains at least L of every K-label top set, so certification must hold by then.

The cost of the first L reads is at most OPT because they are globally L cheapest and S contains at least L labels. There are at most n−K additional reads, each of cost≤c*≤OPT. Total cost≤(n−K+1)OPT. Choose the better of the two weighted policies based on n,K,L, giving the claimed upper.

In particular if K=L the credit policy has k=1 and matches the exact offline optimum on every instance, now even with arbitrary costs. If K=n the cheapest policy matches optimum by reading the cheapest L.

### Matching weighted lower

For L=1 use the unit-cost adversarial instance already proved; its exact ratio is min(K,n−K+1), the required expression. For L>1, construct L−1 special labels of cost ε>0 each and intervals [−2,−1], which are always strictly earlier than every other label; their actual scores can be −1. The remaining n'=n−L+1 labels have unit cost and identical intervals [0,1]. Let K'=K−L+1. In this uncertain stock use the L=1 adversary: exactly one of its first K' IDs has actual score zero, others one; on uncertain queries tell one until K'−1 such first-K' labels have been queried, then the last answers zero. Special-label queries reveal −1 without changing this adversary.

Any certificate of L global true top-K labels must certify at least one of the uncertain read labels among the uncertain true top K', since at most L−1 special labels exist and all are globally earlier. With exact read values, if any uncertain read is in that prefix then the smallest uncertain read is. Before the lucky zero is read, to guarantee this under every unread completion the policy must have queried at least n'−K'+1 uncertain labels, all otherwise high. If it reads the lucky zero it has queried at least K' uncertain labels. Thus any deterministic policy incurs at least min(K',n'−K'+1) in unit uncertain costs alone, regardless of how it reads special labels.

An offline certificate reads the L−1 special labels plus the lucky uncertain zero, cost 1+(L−1)ε, sufficient by the unit L=1 reasoning and strict separation of special labels. Hence the ratio is at least

    min(K−L+1,n−K+1)/(1+(L−1)ε).

Let ε↓0 through positive costs. This gives the stated lower on the supremum without assuming zero-cost labels; together with the upper the optimal worst-case ratio is exact.

## 4. Scope

The competitive benchmark is an actual-instance-dependent offline optimal information certificate under the same original intervals, not an offline algorithm allowed to output unqueried scores. Upper algorithms use only exact read values and original interval endpoints/costs. The sharp lower uses deterministic adaptivity; it does not specify optimal randomized expected competitiveness or exploit geometric correlations among interval errors. Correlated errors can change the certificate test and all sharp bounds. There is no actual index runtime, physical I/O, or production recall measurement in this theorem. It identifies a fundamental cost of learning a favorable partial-recall certificate rather than merely preserving prechosen decisions.
