# A1: approximate shortlist certification has tight m+1 online cost, not a universal 2×

A useful limit of the earlier exact ranked-ID / fixed paid-page interval certificate machinery. It distinguishes returning *any* acceptable approximate candidate from certifying one specified output or preserving an exact transcript.

## Model

Let eligible labels E have true real scores s_i, conservative independent intervals [l_i,u_i], and optional fixed disjoint paid pages with positive additive costs; reading a page collapses every member's interval. A returned label must belong to a fixed proposed shortlist S⊆E of size m. The acceptable additive regret is τ>0 relative to the **global** maximum over E. The algorithm must correctly certify an acceptable label if one exists, or prove none in S is acceptable. It has no extra promise that S actually contains one. It may use all previously observed scores, but cannot assume geometric joint correlations in this information-model benchmark.

After any reads, label i is certainly acceptable iff

    l_i+τ ≥ max_{j≠i} u_j.

It is certainly unacceptable if u_i+τ<max_{j≠i} l_j. Both are exact under independent intervals. The offline benchmark on a positive actual instance is the minimum cost of pages which certify **some** acceptable shortlist label, with the actual scores known to that offline choice. It is not the certificate of a pre-agreed index, nor a transcript-fixed exact winner.

## Upper bound: page witnesses of size m+1

Maintain the live candidate labels not already proved unacceptable. Stop if one is certified; if none remain, report impossibility. Otherwise find a,b with the two largest current upper score keys among all E (ties arbitrary fixed IDs). For each live shortlist label i≠a, take a as its blocking competitor; for i=a take b. Since none is certified, the relevant comparison is ambiguous in the unfavorable direction: u_j>l_i+τ. Form W from the distinct unread pages of the unresolved endpoints of all these blocker pairs.

Its size is at most m+1: if a∉S only a adds one label to S; if a∈S then only b can add one outside label. Projection onto pages can further reduce the count. No blocker of a live candidate can have both endpoints known with a failed inequality, since it would then be proved unacceptable.

Every feasible offline certificate must hit W. Its selected true acceptable i has not been excluded online. If the offline certificate bought none of the unresolved endpoint pages of i's blocker pair, keep the currently known endpoints at their actual values and move the still-free endpoints to the adverse interval extremes. This is compatible with that certificate (other scores unchanged), and i is no longer τ-acceptable. Thus at least one such page is necessary. We do not claim every individual blocker is necessary for every offline choice; the union is the witness.

Maintain page residual costs and run the same primal-dual saturation rule as the exact ordered-ID proof: on W charge δ=min residual(W) to each distinct page in W, buy each saturated page, collapse all its members, and repeat. Each page is charged to at most its positive original cost. Every valid offline certificate hits every witness. Hence

    cost_online ≤ (m+1) Σ_W δ_W ≤ (m+1) OPT_shortlist.

This holds with heterogeneous fixed page costs or singleton vector reads. If no valid label exists, the procedure eventually proves it; on those instances the positive-certificate competitive benchmark is undefined.

## Lower bound: exactly m+1 for deterministic policies

Put m candidate labels on separate unit-cost pages, with initial intervals [0,τ]. One extra outsider label (not a permitted return) has interval [0,3τ/2] on its own unit-cost page. All other scores are absent. Use the following consistent adversary against any deterministic policy.

Before it reads the outsider, reply zero to any candidate it reads. If it reads every candidate before the outsider, set the outsider's actual score to zero. It cannot certify before the outsider is bought; one offline read of this low outsider would certify any candidate even with all candidate scores unknown. This needs m+1 online pages versus one offline page.

Otherwise it reads the outsider while some candidates remain. Set the outsider's score to 3τ/2. Reply zero to further candidate reads until its last unread candidate, whose actual score is τ. A candidate at the unresolved lower bound zero or read value zero cannot be certified against the outsider. The last candidate must be read; its value τ certifies it since τ+τ≥3τ/2. Offline, reading just that final high candidate certifies it even without the outsider or any other candidate. Again the deterministic online total is m+1 versus one. Each branch is a fixed actual positive instance consistent with all answers. No valid certificate may rely on an unstated promise that the shortlist contains a valid answer; in the latter branch such a promise would change the last-candidate conclusion.

Thus the factor m+1 is tight for every shortlist size m. The examples fit scores in [0,3/4] at τ=1/2. They are information-model examples and do not claim a lower bound against algorithms with arbitrary geometric access to query coordinates or data vectors.

## Practical interpretation for the ANN lines

For a fixed recommended label (m=1), the same 2× page certificate principle survives even for additive regret. For a short fixed shortlist, competitive cost grows with its size. However letting the online algorithm freely choose any approximate hit while the offline comparator may pick another hit destroys the previous universal 2× guarantee, even for equal-cost scalar reads. Returning approximate IDs is not the same output contract as exact sorted-ID rank or numeric scored rank.

One can use a graph ANN to propose a small shortlist, exact/coarse global upper bounds to justify its additive error, and the page-aware certificate above within a frozen interval model. If no candidate certifies, keep expanding or use a true full fallback; do not claim global recall from an uncertified beam. A changing shortlist, sidecar bounds that are adaptively refined from geometry, and cache/coalesced physical costs require separately charged access models. No production code or measured latency is involved.

## Independent replay

The verifier uses 3,000 random integer-score stocks with independent trusted boxes, varying positive page costs, candidate pools, and additive tolerances. It checks all 114,132 page subsets, verifies each of 59,028 offline-certificate hit obligations at an actual online witness, correctly handles 2,658 positive and 342 impossible shortlist instances, and checks the m+1 capacity bound. It independently replays every possible position of the outsider read for m=1,…,12 (90 lower-bank scenarios), with exact score inequalities rather than sampling approximate regrets.
