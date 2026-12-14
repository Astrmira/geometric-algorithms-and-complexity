# Arbitrary intervals meeting windows on tree paths cannot carry all scales

Let N indexed labels occupy arbitrary nodes of a finite rooted tree. Each has an arbitrary nonempty horizontal closed interval [l_i,r_i]. A query gives a leaf t and a closed interval [a,b], possibly a singleton. It takes labels on the root-to-t path whose intervals **meet** [a,b]. Write τ(k) for its strong hitting number at threshold k, including every window and leaf. Then

    Σ_{1≤k≤N dyadic} k τ(k) = O(N log²(2N)/loglog(4N)).

Neither tree depth, horizontal endpoint size, ordering, thinning nor multiplicities need any restriction. In particular on every fixed polynomial band 0<α<β<1 at least one k in [N^α,N^β] has τ(k)=O_{α,β}((N/k) log N/loglog N), excluding a simultaneous full logarithm via this table. This applies to the realized tests of the dynamic-tree construction, not arbitrary extra balls on the same sites.

In two-priority notation (l_i,−r_i) the queries use (b,−a) with a≤b. The opposite inequality gives intervals *containing* a test interval. That case is NOT included: it can even encode arbitrary independent priorities after putting all left endpoints strictly to the left of all right endpoints. Nor is this a bound on arbitrary rectangles with two nonlaminar projections.

## 1. A one-time charge for stabbing intervals

For any m intervals and any geometric progression of positive thresholds h with ratio 2, there are stabbing nets H_h (cover all x of depth ≥h by selected intervals), with

    Σ_h h |H_h| ≤ 16m.

Use the finite ordered list of all endpoints plus one point in each intervening gap; no other positive incidence patterns occur. For h≤depth<2h, take the leftmost still uncovered point in this band as witness and buy an interval covering it with greatest right endpoint. Continue to exhaustion. No original interval contains two witnesses from this band, since if so the first purchase reached the second.

Group the bands into three residue classes of exponents. Within a class process them in increasing order. At a witness of band h, every interval which has already occurred at any previous band witness and covers this witness also covers a nearest previous witness on the left or right. Each such neighbour has depth <2h/8. Thus at least h/2 fresh labels can be charged here. Different witnesses of this band have disjoint charges. Each class pays at most 2m in band cost. To form H_h take the union of purchases in all bands of lower endpoint ≥h. Each purchase costs at most twice its band endpoint after summation. This gives ≤12m, sufficient as stated; empty low bands or high bands need no work.

## 2. Prefixes and rare large drops

For a single chain of m labels, with an arbitrary linear order of insertion, the stabbing problem with one free prefix at a **fixed** h costs ≤2m/h. At any insertion time when some uncovered x reaches depth ≥h, select two intervals among those already present covering x, attaining the smallest left and greatest right endpoint (one can suffice). Their union contains every present interval covering x. Hence none of the ≥h intervals charged now can be charged at a later selection, including one at the same time. Repeat until there is no such x and advance. Purchasing labels early is legitimate: the final net at any time uses only present labels. This does not assert an integrated linear prefix bound: antimonotone left endpoint vs insertion time, with a common right endpoint, realizes arbitrary contiguous blocks of indices.

Split the tree into chains following at each node a largest positive-subtree-mass child (mass counts indexed labels). A root path stops at the end of a chain or exits via a nonchosen child; a terminal exit into a zero-mass subtree is counted as the last prefix, not necessarily the whole chain. Ignore chains after the last positive subtree. Each positive nonchosen child has mass ≤half that of the parent, so at most D=1+floor(log₂ N) chain prefixes occur per path. The horizontal stabbing query intersects each such chain in the stabbing trace of that prefix, possibly empty.

Fix an integer B≥2. In each chain with top subtree mass M, mark the **exits** into nonchosen children of mass ≥M/B. These child subtrees are disjoint, so at most B different prefixes are marked in the chain. All remaining exits and the last prefix on a path occur at most E=1+floor(log_B N) times together: each nonterminal unmarked exit reduces the next top mass by a factor >B. A prefix may be used in both accounts when different children depart from one node.

At threshold k hit every marked prefix by §1 at h=k/(2D), and in each chain hit **all** prefixes by the insertion procedure at h=k/(2E). If neither net hits, marked prefixes contribute <k/2 in total and the others <k/2 (an absent category contributes zero). Integrating over dyadic k, the first payment is ≤32DBN because every fixed prefix costs its size times 32D and chain masses (labels on chains, not subtrees) sum to N. The second is ≤4EDN. Set B=max(2,ceil(sqrt(D))). This proves the displayed estimate for singleton windows. With vertical depth d there is also the direct bound 32(d+1)N by applying §1 at each node separately, without a prefix construction.

## 3. Windows add only linear fixed-threshold overhead

A window meeting an interval either stabs it at the left window endpoint or contains the interval's left endpoint. Both subtests are contained in the true query, so threshold k/2 for each suffices. For the second subtest order the leaves by DFS. Each left endpoint is an x-coordinate active over a consecutive interval of leaf times. We show that horizontal windows capturing ≥h active points have an O(N/h) strong net, even for **arbitrary** consecutive lifetimes. Break x ties into adjacent ranks, and refine all time events to single insertions/deletions, preserving all original snapshots. It suffices to hit the enlarged query family. For h≤1 take all.

Independently select each label with probability p=1/h. In the x-sorted active selected list with two permanent sentinels, track each consecutive gap over its maximal lifetime of snapshots. There are at most 1+3 times the sample size such records: each insertion opens two gaps and each deletion one. For a record let C be all original labels strictly between its endpoints active at any instant in its lifetime. The probability that this specified record appears is exactly

    p^s (1−p)^|C|,      s≤4.

Indeed for a possible record one must select its finite endpoints and the labels causing its birth and death when these are not initial/final times. Birth is endpoint insertion or deletion of an intervening blocker; death is the reverse. These support labels are disjoint from C, and their presence and absence of C suffice, including maximality at both ends. Thus the probability is at most 16 exp(−p|C|/2) times the probability for an independent p/2 sample.

In any record with m=|C|≥h add O((m/h) log(2m/h)) labels from C forming a net there, by the standard finite VC ε-net theorem: the ordered window and two lifetime inequalities are four thresholds on four coordinates, hence constant VC dimension. A window unhit by the original sample is inside a gap at that snapshot, so all its hits lie in the corresponding C. Expected local payment summed over records is O(1+pN), by the probability comparison, boundedness of u log(2u) exp(−u/2) for u≥1, and the p/2 record count. Including the original sample gives O(N/h) for h≤N. This contributes O(N log(2N)) integrated. The singleton proof above also works on a shifted geometric progression k/2 (at most D thresholds in use), completing the result.

## Scope

The path-partition construction at one threshold is not contradicted. It is the unrestricted simultaneous reuse of arbitrary released horizontal intervals by window **intersection** that fails. In contrast, allowing independent admission and release cutoffs in the containment orientation removes the one-time stabbing charge. No unrestricted C1 upper bound is inferred.

Run python3 -B check.py for finite witnesses, insertion charges, all-window coverage, and exhaustive small support/conflict identities. The proof, not the replay, gives the asymptotic bound.
