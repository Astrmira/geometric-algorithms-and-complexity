# Crossing depth harmonic energy controls rank-navigation graph size

This is an explicit refinement of the sampled-envelope workload theorem. It identifies a directly geometric, workload-dependent output-size bound that depends more heavily on shallow than deep order changes.

Consider n labelled score functions along an ordered query sweep. Assume their ranking sequence changes via one adjacent transposition at a time; equivalently, take a finite sequence of total orders such that consecutive distinct orders differ by one adjacent swap. At event e, let ℓ_e be the number of labels strictly preceding the swapped pair, so the pair had ranks ℓ_e+1 and ℓ_e+2. Assume the prefix trace range system has VC dimension v. Repeated crossings count separately. Let cutoff 1≤s≤n/2.

**Theorem.** There exists a cutoff rank-halving graph with

    O_v( n + Σ_e 1/(s+ℓ_e) )

directed arcs. The graph is deterministic, works at every represented order, and remains bounded by the trivial complete directed graph if this expression exceeds n². The sum is weighted by actual crossing depth, not ambient dimension, total curve length, rotation angle or raw number of swap events.

## 1. Exact sampled-envelope expectation

Choose a uniform r-element subset S of the n labels. At one adjacent swap, the identity of its earliest-ranked member changes if and only if BOTH swapped labels are selected and NONE of the ℓ_e preceding labels are selected. If either swapped label is missing, the relative order of S cannot change at that event. If any preceding label is selected, the minimum is unchanged. Conversely when both are selected and no preceding label is selected, the sampled minimum swaps from one to the other.

Consequently, writing F_P(r) for the expected number of changes of sampled minimum in the sweep, linearity gives the exact formula

    F_P(r) = Σ_e C(n−ℓ_e−2, r−2) / C(n,r),

where a binomial coefficient is zero when its lower index is out of range. This counts changes even when a pair re-crosses later; there is no independence assumption between events.

For a small scale t≤n/6, take r=ceil(n/(6t))+2 as in the sibling theorem. Factor the probability into selection of the pair, then absence of selected lower labels. The first factor r(r−1)/(n(n−1)) is O(1/t²), since r≤n/(6t)+3≤2n/(3t). The second, if nonzero, is

    C(n−ℓ_e−2,r−2) / C(n−2,r−2)
     = Π_{j=0}^{r−3} (1−ℓ_e/(n−2−j))
     ≤ exp(−ℓ_e(r−2)/(n−2))
     ≤ exp(−ℓ_e/(6t)).

When zero it satisfies the same bound. Thus

    t F_P(r) ≤ C Σ_e t^{-1} exp(−ℓ_e/(6t)).

Use the already established sampled-envelope graph bound: O_v(n + Σ_{dyadic t≤n/6} t(1+F_P(r))). The baseline Σ t≤O(n). For every integer ℓ≥0 the remaining dyadic sum satisfies

    Σ_{doubling t≥s+1} t^{-1} exp(−ℓ/(6t))
        ≤ C'/(s+ℓ).

For ℓ≤s this follows from a geometric series Σ1/t≤2/(s+1). If ℓ>s, the portion t≥ℓ is O(1/ℓ); for t<ℓ, group by dyadic ratio ℓ/t between 2^j and 2^{j+1}. At most one scale per such interval except boundary equality, and the contribution is bounded by 2^{j+1} e^{−2^j/6}/ℓ. This series converges to an absolute constant. The large-scale truncated n contributes only the baseline large-scale term. This gives the asserted harmonic depth-weighted expression.

## 2. Polynomial score sweeps and exact tie treatment

A family of n full-domain univariate score polynomials h_i(x) of degree ≤m has finite chronological order cells, including every root and domain endpoint with fixed-ID lex ranking. Pick finite representatives preserving all these orders. Add small constant offsets c_i to each h_i so that all comparisons among the representative points become strict and match those old orders. Since the set of old strict comparisons is finite, the allowed offsets form a nonempty open set near a tiny ID-ordered perturbation. One can now choose offsets generically within this open set to ensure:

- no two perturbed score polynomials are identical;
- every real equality root of a pair is simple (if a difference derivative vanishes identically, avoid equality entirely; otherwise there are finitely many critical values);
- no two distinct pair equality events occur at the same real parameter.

For the last condition an explicit sequential argument works: choose the offsets one label at a time within their small independent open intervals. Existing equality events are a finite set of real parameters. Exclude new offsets making the new polynomial equal any existing label at any such event. This simultaneously excludes triple equality and crossings of the new label with different labels at the same parameter. Also exclude each new pair's finite possible critical-contact offsets. All forbidden choices form a finite set at each step, so a valid choice exists. The intervals can be chosen within the full-dimensional perturbation box that already preserves original finite representative orders.

At every perturbed equality exactly two scores meet and no other pair ties; simple root ensures crossing. They are adjacent in the full rank order at that event: if another value lay strictly between them arbitrarily near the root, continuity would force triple equality at the root. The event's ID tie order is one of the two neighboring strict orders and does not add any new permutation beyond them. Thus the entire perturbed sweep can be represented by an adjacent-transposition sequence. Build the graph on that full sequence; since all original order representatives persisted, it is valid for every original query. The associated crossing levels ℓ_e are those of this generic perturbation, not claimed to be invariant under arbitrary perturbations.

For a query curve γ(x) whose coordinates are degree≤m polynomials, the physical squared-distance ranks arise from h_i(x)=||p_i||²−2p_i·γ(x). Their prefix VC dimension after perturbation is O(log(m+2)) by the bounded pair-flip argument of the sibling theorem. Hence the harmonic energy bound applies including all original physical ties. It can be much more informative than the worst-case Davenport–Schinzel multiplier when nearly all rank exchanges are deep in a particular workload. The sampled-envelope formula itself does not require polynomials or geometry; only the exact adjacent-swap order sequence and a VC bound for prefixes.

## 3. Scope

The theorem bounds arc incidences in the exact all-source rank-halving model. Given a finite known order sweep, the ℓ_e are explicit. For polynomial coefficients of fixed degree the score order events can be enumerated with exact real-algebraic operations, but no optimal preprocessing time claimed. The energy is a sufficient bound, not a necessary lower bound or an equality: redundant repeated crossings can overcount the same graph obligations. It is not a measurement of actual ANN latency, distance approximation, index memory after compression, or generalization beyond the supplied query sweep.
