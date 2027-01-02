# Outer roots, repeated loops and nonloop budget for two-sided box count

In a pair-consistent three-order stock, let m count roots that are not maximal in any of the three F-orders. Let D be the sum, over roots maximal in at least one F-order, of (the number of their maximal roles minus one). Let B be the total number of nonloop critical arcs across the three roles. Then the sum of the three critical-bank sizes is exactly
    g0+g1+g2 = n−m+D+B.
Indeed the critical loop labels of a role are precisely its F-maximal roots (proved in the one-all-loop-role packet); count every outer root once, then count repeated roles D and nonloops B.

The connected arc projection theorem gives
    J ≥ g0+g1+g2−2 = n−m+D+B−2.
If one role has no nonloops, the earlier all-loop-role theorem already proves J≥n independently. Otherwise B≥3. In particular:
* Every pair-consistent stock with m≤1 satisfies J≥n, hence every such actual additive stock satisfies V≥n.
* A smallest unit scalar counterexample J=n−1 must have nonloops in all roles and satisfy m≥D+B−1≥2.
* More generally any stock with m≤D+B−2 satisfies J≥n, independent of all-loop status.

These are statements about F-maximality relative to the three designated order pairs, not about Euclidean convex position. The condition can hold with a real interior root, and no implication that every convex stock satisfies this condition is asserted. The actual GP five-point fixture in expected.json has an interior label 0, m=1, D=0, B=3, J=6, and total g=7. It has nonloops in every role, so the outer/inner inequality rather than the all-loop case yields its conclusion.

The replay check.js derives the exact banks and verifies the counting identity, Hamming lower bound and these outer cases on finite actual and abstract pair-consistent stocks, including a strict GP interior fixture. The mathematical proof is the above identity plus the two previous theorems, not finite exploration.
