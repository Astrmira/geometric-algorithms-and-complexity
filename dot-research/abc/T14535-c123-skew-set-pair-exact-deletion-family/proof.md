# Exact deletion-family cardinality for ordinary LP-type problems, even with degeneracy

## Scope
Finite ground set H, ordinary LP-type value w defined on every subset (totally ordered; monotonicity; locality for nested equal-value subsets). Violators are V(G)={h in H: w(G+h)>w(G)}. Combinatorial dimension at most delta, meaning every inclusion-minimal basis of a set has at most delta labels. Unlike a general violator space, the ordinary objective provides a total order. For a fixed stock R and integer k>=0 let F_k(R) be the family of distinct V(R-D) over D subset R with |D|<=k. Then

    |F_k(R)| <= binom(delta+k,k).

The maximum is attained for every delta>=1,k>=0 when |R|>=delta+k. For delta=0 all states coincide. In particular this is polynomial in k for fixed dimension and requires no uniqueness of bases, no regularity, no nondegeneracy, and no assumption on |R|. The strict scalar objective is not necessary: objective ties between nonnested states may have different violator sets.

## Proof
Refine the value to sigma(G)=(w(G),rank V(G)) in lexicographic order, where rank is any fixed total ordering of all violator sets. If F subset G have equal w, locality gives equal V. Consequently refinement preserves monotonicity, all violation tests, locality, and all bases; it does not increase delta. Equal refined values always give equal V.

Each W in F_k(R) has normalized deletion K=W intersect R, a subset of some witnessing D and hence |K|<=k. Reinserting D minus K one by one keeps the refined value, because these labels are nonviolators and locality preserves V. Thus W=V(R-K) and the refined state sigma(R-K) is unique for W. Every other deletion yielding W has that same state. Choose any basis B subset R-K with |B|<=delta. Then sigma(B)=sigma(R-K) and V(B)=W.

Order distinct states W_1,...,W_m by strictly increasing sigma(R-K_i). For i<j, K_i must intersect B_j: otherwise B_j is disjoint from W_i because B_j subset R, and locality allows us to add all its labels to B_i without changing sigma(B_i). Monotonicity then gives sigma(B_j)<=sigma(B_i union B_j)=sigma(B_i), contradiction. Within each pair, K_i and B_i are disjoint.

This is exactly the one-sided set-pair condition of Frankl's skew Bollobas theorem, after padding each K_i to k and each B_i to delta by completely private dummy labels. Here is a direct proof using exterior algebra. Assign each real/dummy label a distinct real t, and the vector v(t)=(1,t,...,t^(k+delta-1)) in R^(k+delta). Any k+delta distinct vectors are independent by the Vandermonde determinant. Wedge the k padded K_i vectors to u_i in the k-th exterior power; wedge the delta padded B_j vectors to z_j. Identify the top exterior power with R, and form M_ij=u_i wedge z_j. For i<j, a common label implies M_ij=0. For i=j all labels are distinct and M_ii is nonzero. Therefore M is invertible, while its rank is at most the dimension binom(k+delta,k) of the k-th exterior power. This proves the bound. If delta or k is zero the direct one-state argument applies as well.

## Sharpness
Take a totally ordered ground set of n labels with ranks 1,...,n. For |G|>=delta define w(G) as minus the rank of the delta-th smallest label in G. For |G|<delta define w(G)=-n-delta+|G|. This is ordinary LP-type: below delta every new label violates; at/above delta exactly absent labels below the cutoff violate. Nested equal values have the same cutoff and violation set. The dimension is delta.

Order R by increasing rank. For each i=0,...,k, remove exactly i arbitrary labels chosen from the first delta+i-1 positions of R; keep position delta+i. Its cutoff becomes position delta+i. The normalized deletion equals the removed labels because all precede the cutoff. Distinct removal masks (including distinct sizes) give distinct normalized violator intersections and hence distinct W. Their number is

    sum_{i=0}^k binom(delta+i-1,i) = binom(delta+k,k).

For |R|>=delta+k all these deletions exist. No additional states are possible by the upper bound.

## Sampling consequences and provenance
The arbitrary-removal two-half sample argument in packet 289 applies without modification, replacing its weak-cross family bound 2^(delta+k) by binom(delta+k,k). For a uniformly sampled r-subset R of n, r>=4(delta+k), the probability that any <=k deletion has at least h UNSAMPLED violators is at most

    4^(delta+k) binom(delta+k,k) exp(-r*h/(2*n)).

For actual all-label violators add k to the threshold. This is a prefactor refinement, not an improvement in the asymptotic expectation order O((delta+k)n/r) already established in packet 289. General cyclic violator spaces need the weak-cross proof there; the triangular argument uses a genuine ordinary value order.

There is also a marginal incidence bound for distinct states (not merely the worst state). For q outside R and W in F_k(R) with q in W, put T=R+q. The same W belongs to F_(k+1)(T) and q belongs to K=W intersect T, with |K|<=k+1. For a fixed T, each W contributes at most k+1 possibilities for q, and the zero-deletion state contributes none. The exchange double count therefore gives

    E_R sum_{W in F_k(R)} |W minus R|
       <= (k+1) [binom(delta+k+1,k+1)-1] (n-r)/(r+1).

This supplemental bound concerns all distinct states. It is not a claim that every individual state has a small conflict list deterministically, nor a production ANN latency claim. In fixed dimension it supplies a polynomial bound for the state-dictionary exchange (packet 287).

The known combinatorial input is P. Frankl, "An Extremal Problem for two Families of Sets," European Journal of Combinatorics 3(2), 125–127 (1982), DOI 10.1016/S0195-6698(82)80025-5. Its one-sided intersection theorem is applied above; the exterior argument is self-contained. Source: https://www.sciencedirect.com/science/article/pii/S0195669882800255 .

Compare B. Gärtner’s primary paper *Sampling with removal in LP-type problems*, JoCG 6(2), 93–112 (2015), DOI 10.20382/jocg.v6i2a6, Theorem 3 (printed p.104, PDF page 12): for NONDEGENERATE problems and |G|>=k+delta, the exact-k level bound is binom(k+delta-1,delta-1), via refinement to a regular nondegenerate problem. Source: https://www.research-collection.ethz.ch/server/api/core/bitstreams/8e3028c5-9aa3-44f0-afb5-da718e07eaa6/content . Summing known level bounds yields this cumulative cardinality order and exact constant in that scope. Here the direct skew-set-pair proof covers all degenerate ordinary LP-type problems without requiring nondegenerate refinements or an input-size condition. It does not assert the sharper exact individual-level formula under degeneracy. This packet is an independent derivation and extension in scope, not a priority claim. The general removal-expectation external open issue is tracked separately in packet 289, with the corrected journal citation for *Random Sampling with Removal*: Discrete & Computational Geometry 64:700–733 (2020), DOI 10.1007/s00454-020-00193-0.

The level cardinality bound is not itself claimed to resolve a separate published open question. It does not close C1–C3 unrestricted ordinary ball problems.
