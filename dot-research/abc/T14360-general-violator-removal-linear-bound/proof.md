# 289. Sharp sampling with arbitrary bounded deletion in degenerate violator spaces

This is an independent combinatorial result motivated by the geometric conflict-list sampling in 286–287. It applies to general violator spaces, without nondegeneracy, basis regularity, an objective function, or a canonical basis. In the standard parameter regime it gives the linear dependence on dimension and removal budget that the published *Random Sampling with Removal* work achieved under its additional nondegenerate/regular hypotheses, and answers the polynomial-dependence question explicitly recorded there for general violator spaces. This is a self-contained proof and a comparison to specific published theorems; no claim about priority or absence of all subsequent work is made.

Let (H,V) be a finite violator space on n labels of combinatorial dimension δ>=1. Take a uniform r-element subset R of H, with 1<=r<=n, and allow ANY removal of at most k labels of R after seeing R, for 0<=k<=r. Write

    Z'(R)=max_{D⊂R, |D|<=k} |V(R without D) without R|,
    Z(R)=max_{D⊂R, |D|<=k} |V(R without D)|,
    s=δ+k.

If r>=4s, then for every integer h>=0,

    Pr(Z'(R)>=h) <= min{1, 8^s exp(-r h/(2n))},                 (1)
    Pr(Z(R)>=k+h) <= min{1, 8^s exp(-r h/(2n))}.                (2)

Consequently for ALL r>=1,

    E Z(R) <= 8 (δ+k) n/r.                                     (3)

The bound is simultaneous over all removal sets, hence includes an arbitrary adaptive or randomized removal rule without assumptions on how that rule improves a solution. A separate lower example below gives Theta((δ+k)n/r) in the usual regime δ+k<=r<=n/2. The unsampled/all-label distinction in (1)–(2) is essential.

## 1. Exact abstract assumptions

We use the standard definitions of Gärtner–Matoušek–Rüst–Škovroň, *Violator Spaces: Structure and Algorithms*, Discrete Applied Mathematics 156 (2008), 2124–2141, https://arxiv.org/abs/cs/0606087, and Clarkson–Gärtner–Lengler–Szedlák, *Random Sampling with Removal*, Algorithmica (2020), arXiv v3 2019, https://arxiv.org/pdf/1512.04226.

For every G⊂H the map V gives a subset V(G)⊂H satisfying:

- Consistency: G∩V(G)=empty.
- Locality: if F⊂G and G∩V(F)=empty, then V(G)=V(F).

Here subset notation permits equality; the equality case is immediate. A basis of G is any inclusion-minimal B⊂G with V(B)=V(G). Since H is finite, at least one exists. The combinatorial dimension bounds the cardinality of every such basis by δ. We use no implied uniqueness of a basis, no equality of extreme-label sets after deletions, and no relation to a totally ordered objective value.

We will repeatedly use the elementary middle-set consequence: if B⊂G⊂F and V(B)=V(F), then consistency gives G∩V(B)=empty, so locality gives V(G)=V(B). This consequence is valid in every violator space, including possibly cyclic ones.

## 2. A weakly cross-intersecting deletion family and its coloring bound

Fix an arbitrary sample S⊂H, not random for now, and consider its family of DISTINCT violation sets obtainable by at most k deletions,

    F_k(S) = {V(S without D): D⊂S, |D|<=k}.

We prove the key bound

    |F_k(S)| <= 2^(δ+k).                                       (4)

This is a count of distinct violation sets, not of removal subsets or extreme-label sets. It can hold even when there are many different degenerate bases.

For each distinct W_i∈F_k(S), choose a witness D_i with W_i=V(S without D_i), and normalize the deleted set to exactly the violated sample labels

    K_i=W_i∩S.

Consistency implies K_i⊂D_i, hence |K_i|<=k. Since S without K_i contains S without D_i and is disjoint from W_i, locality gives

    V(S without K_i)=W_i.

Choose any basis B_i of S without K_i. Then B_i⊂S without K_i, |B_i|<=δ, and V(B_i)=W_i. In particular B_i∩K_i=empty.

For different W_i,W_j, at least one of B_i∩K_j and B_j∩K_i must be nonempty. Otherwise, because B_i,B_j⊂S and K_i=W_i∩S, K_j=W_j∩S, we have

    (B_i union B_j) ∩ W_i = empty
        = (B_i union B_j) ∩ W_j.

Locality applied from B_i and from B_j would then give

    V(B_i union B_j)=W_i=W_j,

a contradiction. This establishes a weakly cross-intersecting set-pair family with disjoint within-pairs and at least one cross intersection for every two DISTINCT indices. We do NOT assume both directed cross intersections.

Independently color every label in S with one of two colors, 0 or 1, each with probability 1/2. For a fixed index i the event that all B_i labels have color 0 and all K_i labels have color 1 has probability

    2^(-|B_i|-|K_i|) >= 2^(-δ-k).

For any two different indices these events are mutually exclusive, by the cross-intersection property: a label in either directed cross intersection would require both colors. Summing the disjoint event probabilities proves (4). This is a direct coloring proof; no set-pair inequality requiring two directed intersections is being invoked.

More quantitatively the coloring argument with probability p for color 0 gives

    |F_k(S)| <= p^(-δ) (1-p)^(-k) for every 0<p<1.

For k,δ>0 choose p=δ/(δ+k), giving the entropy-form upper bound ((δ+k)/δ)^δ ((δ+k)/k)^k, always at most 2^(δ+k). For k=0 the family of deletion results has one member, and this is also the limiting coloring bound. We use the simpler (4) below, which has the advantage that its logarithm is O(δ+k), not O(k log δ) or O(k log |S|). No nondegeneracy was used.

## 3. Random split preserving a witness basis AND the actual deleted violations

Assume r>=4s. After drawing the uniform r-subset R, choose a uniform r_1=floor(r/2) subset R_1 of R, and write R_2=R without R_1, r_2=ceil(r/2). This is a new split chosen independently AFTER the original sample and any of its adaptive removal choices.

For a fixed R on the large-event side Z'(R)>=h, choose a witnessing violation set W=V(R without D), |D|<=k, that has at least h labels outside R. Normalize K=W∩R (as in section 2); then |K|<=k and V(R without K)=W. Choose any basis B of R without K, so |B|<=δ and B is disjoint from K. These choices may depend arbitrarily on the FULL original sample R, including all degeneracies. The following conditional probability is still valid, since the random split has not yet been chosen:

    Pr(B union K ⊂ R_1 | fixed R,W,K,B)
       = product_{i=0}^{|B|+|K|-1} (r_1-i)/(r-i)
       >= 4^(-δ-k).                                         (5)

Indeed |B|+|K|<=s and r>=4s ensures every numerator r_1-i is at least r/4. Empty products have value one.

On that inclusion event, B⊂R_1 without K⊂R without K. By the middle-set consequence of locality,

    V(R_1 without K)=W.

Thus W belongs to F_k(R_1). Also R_2∩W=empty because R∩W=K⊂R_1. Finally W contains at least h labels outside R, which all lie outside R_1. In particular |W without R_1|>=h. This last assertion counts available labels in the second-stage sampling population; counting deleted labels in R_1 as if they were available to R_2 would not be legitimate.

Define the split-success event E: there exists W'∈F_k(R_1) with |W' without R_1|>=h and R_2∩W'=empty. For every R with Z'(R)>=h, its conditional split-success probability is at least 4^-s by (5) and the preceding argument. It is not necessary to preselect a universal basis or a consistent deletion rule across different samples. Hence

    4^-s Pr(Z'(R)>=h) <= Pr(E).                               (6)

## 4. Condition on R_1 and use the coloring count

In the joint sampling experiment R_1 is uniform of size r_1 from H. Conditional on any realized R_1, R_2 is independent of the witness choices in the sense that it is a UNIFORM subset of size r_2 of H without R_1. This follows from the elementary uniform splitting experiment (every disjoint ordered pair with these two sizes is equally likely).

Conditional on R_1, the entire family F_k(R_1) is fixed. Its cardinality is at most 2^s by (4). For one W' in it with at least h available labels outside R_1, avoidance by R_2 has hypergeometric probability at most

    (1 - h/(n-r_1))^{r_2}
       <= exp(-r_2 h/(n-r_1))
       <= exp(-r h/(2n)).

If the necessary avoidance is combinatorially impossible its probability is zero. Thus a union bound over the distinct-set family, not over all (r_1 choose k) removal sets, gives

    Pr(E | R_1) <= 2^s exp(-r h/(2n)).

Averaging and combining with (6) proves (1). At any removal D of at most k, consistency implies V(R without D)∩R⊂D, so Z(R)<=Z'(R)+k. This proves (2).

An equivalent high-probability statement is that, with probability at least 1-beta, every possible deletion of at most k sampled labels leaves at most

    k + ceil((2n/r)((δ+k)ln 8 + ln(1/beta)))

violators in total, for 0<beta<1 and r>=4s. This is genuinely simultaneous over arbitrary later deletion decisions, not only a guarantee averaged over a particular removal rule.

## 5. Expectation bound for every sample size

For the larger-r regime, integrate the tail (1). Since the maximum is integer-valued, for real t>=0 the event Z'>t implies Z'>=floor(t)+1, so the same bound by 8^s exp(-r t/(2n)) is valid. Thus

    E Z'(R) = integral_0^infty Pr(Z'>t) dt
       <= integral_0^infty min{1, exp(s ln8 - r t/(2n))} dt
       = (2n/r)(s ln8 + 1).

Adding k gives E Z <= (2n/r)(s ln8+1)+k <= 8 s n/r because s>=1, n/r>=1, and 2ln8+3<8. If r<4s then the trivial bound Z<=n<4 s n/r suffices. This proves (3) uniformly. Dimension zero would force every violation set equal to V(empty)=V(H)=empty, so can also be handled trivially. The bound can of course be capped by n and the unsampled one by n-r.

For a fixed removal rule K(R) of exactly k labels, its random total violation count is no larger than Z(R). The same statement holds for random/adversarial rules of at most k labels. Thus (3) gives the desired linear-in-(δ+k) expectation, with no basis regularity or nondegeneracy assumption.

## 6. Matching classical example

Take H with a total order. For a set G having at least δ labels, define V(G) to consist of those labels strictly below the δth smallest label of G but not in G. For a set G with fewer than δ labels, define V(G)=H without G. This is a violator space: consistency is immediate; adding any labels not in V(G) leaves the δ-smallest cutoff unchanged in the first case, and leaves G unchanged in the second case. A basis is the δ smallest labels (or all labels if fewer); the dimension is exactly δ when n>=δ, as a set of the δ globally smallest labels has V empty whereas every smaller subset of it has nonempty V.

Assume δ+k<=r and delete the k smallest sampled labels. The new cutoff is the (δ+k)th original sampled label. There are r+1 exchangeable gaps of unsampled labels before, between, and after the sorted sampled labels. Their joint uniform composition distribution from uniform sampling gives mean (n-r)/(r+1) per gap. Hence the expected number of violated UNSAMPLED labels is exactly

    (δ+k)(n-r)/(r+1),

and the expected total violation count is that number plus k (the removed labels). For r<=n/2 this gives Omega((δ+k)n/r), with a universal constant. In this usual regime the general upper bound (3) is order-optimal jointly in the variable dimension and deletion budget. For sampling fractions close to one, the exact lower formula is the appropriate comparison; we do not claim an unqualified Theta(n/r) lower in the corner r=n,k=0.

This example is the familiar order-statistic obstruction used in prior sampling-with-removal work; the new point is obtaining its order of growth without imposing nondegeneracy on the general upper bound.

## 7. Optional iid constraint-mass form

The same conditional split proof directly applies to iid constraint samples from a probability space (H,mu,V), assuming V is defined on every finite set of constraints, has dimension at most δ on these finite sets, and the relevant membership and violation-mass events are measurable. Assume we may delete at most k SAMPLE POSITIONS, not k distinct values with arbitrarily many occurrences; in a non-atomic sampling model these are the same almost surely.

Draw r independent sample positions and randomly split their indices AFTER seeing the full sample into R_1 and R_2 of sizes floor(r/2),ceil(r/2). For a witnessing deletion of positions and its violation set W, retain in the first half all deleted positions (at most k), and one surviving sample position for each of a chosen basis's at most δ distinct constraint values. The conditional probability of this inclusion is again at least 4^-s. The first-half constraint set remaining after those deletions is between the witnessing basis and the original remaining constraint set, hence has identical V=W. Any original sample value that belongs to W occurs only at deleted positions (otherwise consistency fails); all those positions are first-half. Thus the second half avoids W, and the first half has W in its at-most-k distinct-value deletion family. Repeated constraint values cause no problem under the stated position-deletion budget.

Conditional on the first-half iid values, the second-half values are iid with law mu. For any W' in the fixed first-half family with mu(W')>=epsilon, avoidance has probability at most (1-epsilon)^r_2 <= exp(-epsilon r/2). The family still has at most 2^s distinct violation sets by the coloring argument on its distinct constraint values. The same split proof gives

    Pr(max_{at most k deleted sample positions} mu(V(remaining set))>=epsilon)
        <= min{1, 8^s exp(-r epsilon/2)}                       (7)

for r>=4s. No measurable choice of a particular witness basis is necessary beyond measurability of the finite-union success events: conditional on any full sample with a witness, there exists a finite index subset whose preservation gives the stated lower bound. The split event itself is a finite union over permitted deletion subsets of first-half indices and thus is measurable under the stated assumption. Integrating (7) yields expected max violation mass O((δ+k)/r), uniformly over arbitrary adaptive removals; for r<4s this follows from the trivial mass <=1. For non-atomic constraint distributions this is the same abstract chance-constrained setting considered in the cited work. It does not assert a bound if an allowed deletion removes unboundedly many iid positions under a budget that counts only distinct values.

## 8. Precise comparison to literature

Clarkson, Gärtner, Lengler and Szedlák, *Random Sampling with Removal*, arXiv:1512.04226v3 (2019), uses exactly the consistency, locality, basis and combinatorial-dimension conventions of section 1 (see their Definitions 1–2 and 6). Their general violator-space Theorem 27 bounds the expected violation count after a k-removal rule by

    δ [sum_{i=0}^k (δ²+δ)^i] (n-r)/(r+1) + k,

using a count of possible EXTREME-label sets (their Lemma 26) and witness families of bases. Their Theorem 31(iii) obtains the much sharper bound 7(δ+k)n/r under the additional NONDEGENERATE AND BASIS-REGULAR assumptions. The journal version presents the corresponding results as Theorems 5.5 and 6.3 (https://www.research-collection.ethz.ch/items/5074450a-ac12-403a-8da8-19437498b5ed). See also the SoCG 2016 preliminary article https://doi.org/10.4230/LIPIcs.SoCG.2016.40. Their final 2019 version, page 31 (PDF page 32), explicitly identifies improving the exponential k dependence for general violator spaces to polynomial as open.

The difference in our argument is that it counts DISTINCT VIOLATION SETS after deletions, not distinct extreme-label sets or all bases, using the weakly cross-intersecting coloring bound (4). The subsequent two-half sample conditioning avoids a union over all possible deletion subsets. It yields a linear bound and an exponential tail for the simultaneous maximum over deletion sets, under the same general violator-space axioms, without the nondegenerate/basis-regular hypothesis. For the usual parameter regime the order-statistic example of section 6 shows that the linear form is sharp. We do not claim to improve their exact hypergeometric tail constants in the nondegenerate regular subclass, where their result is more detailed, or to improve all bounds in arbitrary consistent spaces (the coloring proof requires LOCALITY).

A targeted search of the title and combinations of general/degenerate violator-space removal, polynomial removal dependence, and subsequent references found the cited 2016/2019/2020 versions and the earlier Gärtner 2015 paper *Sampling with Removal in LP-type Problems*, https://jocg.org/index.php/jocg/article/view/2980, but did not establish a later result giving the same general bound. This is not an exhaustive bibliographic priority assertion. The mathematical claim here rests on sections 1–7, which can be checked from the axioms alone.

The native independent controls exhaust small abstract violator-space mappings (including degenerate and cyclic examples) and verify the weak-cross/coloring and split implications directly, without relying on geometric LP-type objectives or the numerical sampling controls of 287.
