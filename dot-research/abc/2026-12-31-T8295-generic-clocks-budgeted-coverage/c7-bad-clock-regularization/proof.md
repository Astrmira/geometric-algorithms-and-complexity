# C7: every bad observation word admits a stable generic bad repeated clock

## The regularization theorem

Fix d≥0 and any finite word of score labels, with strictly increasing real observation times. Realization means that at every observation the named label is strictly greater than every other label, where each score is a polynomial of degree≤d. Consecutive observations carrying the same label are allowed. Let k=d+1.

**Theorem.** If the word is not realizable at even one actual clock, replace each individual observation by k consecutive observations of the same label. There is an actual strictly increasing clock for this repeated word such that the strict infeasibility persists on an open neighborhood of that clock. In fact some selected comparison support has full relative rank on the labels it uses and a strictly positive dependence on all its selected rows. The neighborhood contains clocks generic simultaneously for every comparison subfamily. Thus, for the repeat-universal observation language (quantifying over every finite repetition pattern within the runs and every strictly increasing clock), generic clocks suffice to detect every failure.

The same result for a given selected set of comparisons follows by repeating precisely those comparisons. No DS_d assumption is needed; in the DS_d setting run compression and the forbidden alternation property are unchanged by repeating observations.

This is not a claim that the old word with exactly one sample per run has an open bad-clock region at the same number of observations.

## Proof

1. The strict inequalities have a nonzero nonnegative Farkas dependence. Select one with inclusion-minimal support. On the chosen support all weights λ_e are positive. Its comparison graph on the used labels is connected: if comparison rows split into two or more disjoint label components, the weighted sum is zero separately in each component, so a nonempty one gives a smaller support. Denote the number of used labels by r.

Write each row at time t_i as (e_a−e_b)⊗(1,t_i,...,t_i^(k−1)), where a is the observed winner and b a selected rival. The common score polynomial can be gauged to zero on one used label; the relative column space has dimension k(r−1).

2. All old comparison row relations are preserved by a common translation of time by s: the moment vector at t_i+s is obtained from the old one by the same invertible triangular binomial coefficient matrix. In particular the old positive weights λ_e give a positive dependence at every translated copy of the full comparison bank.

Choose k distinct common offsets s_0<...<s_{k−1}, in an interval shorter than the minimum positive gap between old observation times (if there is only one time, choose any finite short interval). Replace t_i by the consecutive block t_i+s_j, all carrying the same label. The new clock is strictly increasing. The selected support is the k copies of the old support, weighted by λ_e in each copy; summing the k translated dependencies gives a dependency with every selected row weight strictly positive.

3. The equality matrix of this replicated support has rank k(r−1). For any selected pair a,b at any old t_i, the degree≤d difference f_a−f_b vanishes on k distinct points t_i+s_j, so it is identically zero. The old support graph is connected, hence every score of the used labels is the same polynomial. Conversely such assignments give equality, proving the claimed full relative rank.

More constructively, select one old comparison edge per edge of any spanning tree on the r labels; take its k translated copies. Their k(r−1) rows form an invertible relative comparison matrix by the same roots-and-connectivity argument. Its determinant is nonzero at these actual times.

4. At a small independent perturbation of all repeated clock coordinates the chosen tree basis remains invertible. Keep the old positive weights of all nonbasis rows fixed and solve for the basis weights so that the total comparison row sum remains zero. This is an ordinary invertible linear system; its solution depends continuously on the clock and equals the original positive basis weights at the unperturbed clock. Thus for all sufficiently small perturbations it is still strictly positive. The clock order remains strict in a possibly smaller neighborhood. This proves robust infeasibility by Farkas. Equivalently, the original support rows positively span the entire relative space of the used labels, which is an open property here.

The generic-rank partition theorem of the preceding package (based on Lovett's GM-MDS theorem) holds on the complement of a proper algebraic set of clocks, simultaneously for all finitely many possible comparison subfamilies. This complement is dense in every nonempty increasing clock neighborhood. Hence the robust repeated bad clock can be chosen generic, even algebraically independent over the rationals. Every minimal positive circuit selected at that generic clock has the full relative rank and the exact size k(r'−1)+1 on its own r' used labels, by that theorem's corollary.

For a compressed word W, being repeat-universal means realizing every word obtained by replacing each occurrence/run by any positive number of copies, at every strictly increasing clock. If the property fails, regularize the particular nonrealizable repetition by the theorem; its run compression remains W and the resulting generic failure is permitted in the same quantifier. Thus exceptions alone can never hide a non-repeat-universal compressed word from the generic-clock formulation. This does NOT prove that nonrealizability can be detected from a single sample repetition count predetermined only by the compressed word length (our k factor multiplies a specific bad repetition), and makes no claim about pure-power gap clocks.

## Independent rank-deficient positive circuits at actual exceptional clocks

The need to distinguish real clocks from generic rank is substantial even for positive comparisons. Here is a real family in every d≥1, not asserted to give DS_d winner words.

Put k=d+1, n=k+2, choose an integer B>n, and let L be a positive integer divisible by 1,...,n−1. Take actual affine functions g_a(t)=a t−L B^a, a=0,...,n−1. For every a<b set t_ab=L(B^b−B^a)/(b−a). These are positive integers and all are distinct. For different b, the smallest time in larger b is at least L(B^b−B^{b−1})/(n−1)>L B^{b−1}, beyond every pair with smaller larger-index; for fixed b, strict increase with a follows from increasing divided differences of x↦B^x (or from averaging its increasing consecutive differences). Each is a two-score equality, with no triple equality.

At each label a define the signed pair weight
`
c_ab = 1 / [(a−b) ∏_{c∉{a,b}} (g_a(t_ab)−g_c(t_ab))],    b≠a.
`
It is nonzero, and c_ba=−c_ab because g_a(t_ab)=g_b(t_ab). Also g_a(t_ab)−g_c(t_ab)=(a−c)(t_ab−t_ac). Thus c_ab equals (∏_{c≠a}(a−c))^(-1) times the ordinary Lagrange barycentric weight at t_ab of the k+1 times t_ac, c≠a. It follows that for exponents 0≤h≤k−1,
`
Σ_{b≠a} c_ab t_ab^h=0.
`
Orient the comparison at t_ab from a to b if c_ab>0, otherwise from b to a, and use weight |c_ab|. Sorting these distinct times yields an actual strict-comparison instance with a strictly positive dependence. Each label has exactly k+1 incident distinct times, so the per-label signed moment kernel is one-dimensional. Any dependence on the full oriented pair bank must restrict to a scalar multiple of these nonzero c_ab at every label. Antisymmetry forces all label scalars equal, since the pair graph is connected. Consequently the whole row bank is a linear circuit of exact rank binom(n,2)−1.

At generic clocks those same selected comparison rows are independent: from the generic-rank criterion h(S)=binom(|S|,2)≤k(|S|−1) because n=k+2≤2k. So these are genuine positive circuits created only by exceptional timing **for that selected comparison bank**. They are not counterexamples to the regularization theorem: k repeated times per comparison immediately give robust relative rank k(n−1). Nor are they counterexamples to DS_d geometric universal-word classifications, since the winner strings can violate DS_d and the full comparison bank is stronger than selected pairs.

## Exact arithmetic replays

The standalone checker uses exact rational arithmetic and fraction-free Bareiss determinants. It verifies the known 12-run real DS3 obstruction on five labels, degree 3, with its explicit 17-row positive circuit. The k=4 repetitions give 68 selected rows at 48 times; a spanning-tree interpolation basis of 16 rows has nonzero integer determinant. Each time is then subjected to its own distinct rationally small jitter (implemented by integer affine scaling followed by an independent per-time integer offset). The checker fixes nonbasis weights and solves the exact rational linear system for the new basis weights. All weights remain positive, exactly annihilate all coefficient columns, and lie between one half and twice the original weights.

It also independently builds exceptional affine-contact positive circuits k=2,3,4,5 (degrees 1,...,4, n=k+2), with original row counts 6,10,15,21 and exact ranks 5,9,14,20. After k repetitions their exact full relative ranks are 6,12,20,30 respectively, and after independent clock jitter at scale 10^20 or 10^40 their positive corrected weights obey the same factor-two check. The constant-score d=0 case is also replayed. All six banks, 277 replicated rows in total, 1,002 exact assertions. These are exact controls of the open-neighborhood mechanism, not a random test or a numerical LP.


## Finite-repetition corollary

Let W be a compressed word on n labels and L runs. If W is not repeat-universal, regularization yields a generic-clock repetition of W that fails. Choose a minimal positive circuit of its selected comparisons; on r≤n actually used labels the generic-rank result gives exactly k(r−1)+1 rows. Keep precisely the observation coordinates occurring in that circuit. There are at most k(n−1)+1 such observations, still a generic clock (any nonzero polynomial on retained coordinates is nonzero as a polynomial on all coordinates), and the circuit still certifies a bad word. Compressing gives a bad subsequence of W. If W is inclusion-minimal among bad compressed words, the surviving run compression must equal W itself; hence failure can always be witnessed by a generic clock with at most k(n−1)+1 total repeated observations of that minimal W, and in particular L≤k(n−1)+1.

For an arbitrary W, keep the original positions of these active observations in the repeated witness and add one observation in every original run of W that did not survive. Choose its clock coordinate in an open interval allowed by the active clock order; at each end take a sufficiently far time on that side. Such added observations can always be chosen to make the enlarged clock generic (a finite or countable collection of proper algebraic exclusions in a nonempty open fiber; alternatively retain corresponding coordinates from the original generic witness). The old circuit is unaffected. This gives a generic bad repetition of W with at most L+k(n−1)+1 total observations. Thus repeat multiplicity is bounded by a finite clock-witness budget depending only on the number of original labels and runs; there is no unbounded repetition quantifier essential to deciding badness. No exact test of the sign-domain nonemptiness is supplied here. The preceding theorem alone gives the k-fold regularization of any specified bad repetition; the finite bound uses the additional generic minimal-circuit theorem.
