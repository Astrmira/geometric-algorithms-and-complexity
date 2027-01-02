# Full generic single-root coefficient rank for every two-median-role macro

**Theorem.** Let a genuine additive rank stock (or any of the common strict weak-order stage systems with the established compatibility) have n roots, and suppose one role has no compatible distinct-root pair. Equivalently its two corresponding outer stage permutations are exact reversals on the labels. Then the positive compatible-copy coefficient map with a single independent scalar weight per root has generic characteristic-zero Jacobian rank n. This proves the strong algebraic rigidity conjecture from the earlier packet for this entire class, not only finitely many stocks. In particular n≤|D⁺| in this class (the count bound is also obtainable by classical two-chain packing; the generic rank statement is stronger).

One may cyclically relabel the roles to assume the absent same-role pairs are in role 0. Call σ0 the increasing outer label order, σ1 its reverse, and σ2 the arbitrary middle order. This is the exact two-median-role hypothesis; no statement about both omitted-class names being constant globally is needed.

## 1. Each root has a new degree in its descending outer suffix

For a root x let S_x consist of x and all labels GREATER than x in the outer σ0 order, and S_x'=S_x minus x. Work in the middle σ2 order restricted to these labels. Define

r_x = 1 + (longest increasing σ0-rank subsequence among S_x' terms strictly AFTER x in the middle order),
s_x = 1 + (longest decreasing σ0-rank subsequence among S_x' terms strictly BEFORE x in the middle order),

using zero for empty subsequences.

Since x is the smallest outer label in S_x, prepend it to the first increasing subsequence, producing a role 2 chain of length r_x starting at x in the middle order. Append it to the second decreasing subsequence, producing a role 1 chain of length s_x ending at x in the middle order (these chains respectively increase in stage orders σ2,σ0 and σ1,σ2). They are cross-compatible at the shared middle threshold x, with equality at the common root, whose role 1 and role 2 copies are different. Choose the maximum outer label v among all roots in both chains and give v a role 0 copy. Every role 2 root has σ0 position≤v, and every role 1 root has σ1 position≥that of v because σ1 reverses σ0. Thus the extra singleton is compatible with both chains, even if it belongs to one of the chains already. We have exhibited a genuine positive clique of degree

α_x=(1,s_x,r_x)

using only labels in S_x and using x.

**Exclusion in S_x'.** Suppose any compatible pair of role 1 and role 2 chains of those lengths existed using only labels strictly greater than x. Their cross-compatibility requires that the middle position of the last role 1 root be at most the middle position of the first role 2 root. A role 1 decreasing chain of length s_x cannot lie entirely *before* x, by the definition of s_x (the maximum there is s_x−1). Since x is unavailable, that chain's last middle position must be strictly after x. The whole compatible role 2 chain must then lie after x as well. But the increasing maximum there is r_x−1, contradicting its required length r_x. Thus even the pair is impossible among S_x', and in particular no positive clique of degree α_x exists there.

This argument includes the case s_x=1 or r_x=1 and empty prefix/suffix: a required chain of length one still cannot appear in an empty corresponding side. There is no ambiguity at x because x was deleted in the exclusion argument.

Consequently α_x is a strictly new feasible degree when adding x to its strict greater-label suffix. For x<y, the witness for α_y uses only labels ≥y, a subset of S_x'; hence α_y cannot equal α_x. The n degrees α_x are distinct.

## 2. A triangular Newton-leading exponent matrix

Give each root a scalar weight t_x, reused by its three individual role copies. For each positive degree α let f_α(t) be the coefficient polynomial of compatible-copy cliques, as defined in the direct coefficient-Jacobian packet. Its monomial exponent at a root is the number of that root's selected copies, an integer in {0,1,2,3}.

Order roots by increasing outer σ0 rank i=0,...,n−1. Assign the scalar weights

t_i = R^(−4^(n−1−i)), as R→+∞.

Distinct root-multiplicity exponent vectors have distinct base-4 weighted sums. Among terms of any fixed f_α, the unique smallest lexicographic root exponent vector (smallest outer root first, prefer its absence) dominates for this negative-weight specialization. There may be several cliques with that same root exponent vector; their combined coefficient is strictly positive and does not affect the dominant vector.

For degree α_x, §1 exhibits a feasible monomial whose exponents at all roots smaller than x are zero. Thus its minimal lex exponent leader has these entries zero too. The same leader must have strictly positive exponent at x, because otherwise it would use only labels in S_x', where degree α_x was proved infeasible. The n rows consisting of the leaders at α_x, sorted by increasing x, are therefore upper triangular in the n root-weight columns with strictly positive diagonal entries. Their determinant is nonzero over the rationals.

By the exact logarithmic Jacobian limit lemma, or directly from positivity of the coefficient monomials, the normalized derivative row

(t_i ∂f_α/∂t_i)/f_α

converges to its unique dominant exponent vector along these weights. The n×n minor for our n distinct degree rows tends to the nonzero triangular determinant, so it is nonzero for sufficiently large R. Therefore the ordinary coefficient Jacobian has generic characteristic-zero rank n. No modular experiments or asymptotic sign guesses are used in this proof; the exponent specialization is a theoretical witness.

The negative-priority construction is different from the previously failed root-wide lex *maximal* leader experiment on arbitrary three-role macros. It intentionally avoids small outer labels to exploit the freshly added minimum's exclusive degree in the two-role suffix. For arbitrary three-role stocks this exclusive-degree deletion argument is not established.

## 3. Replay and one genuine limitation on extending the deletion method

Run node check.js and compare JSON to control.json. It generates actual integer rank stocks with exact outer reversal and arbitrary middle permutation, computes all root degrees by independent chain ranks, checks that these degrees are distinct and independently impossible on the corresponding strict greater-label suffix, and checks the triangular minimal-root exponent leaders by complete selected-subset/copy-mask enumeration for small n. These controls illustrate the proof but are unnecessary for its general conclusion.

The corresponding statement that every arbitrary actual three-role stock has SOME root whose deletion strictly decreases the positive count-body cardinality is false. The control also retains a genuine six-root strict additive stock with |D⁺|=8, all six single deletions having the exact same D⁺ (hence size 8). This means a strict-degree addition order cannot be assumed outside the two-role class. It is not a counterexample to N≤D⁺ or the generic Jacobian rank conjecture; it has surplus 2.
