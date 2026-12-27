# Actual exact-one forest boundary: target-free weighted nogood certificates and logarithmic-height localization

## 1. Setting and actual Boolean messages

The true finite region is an unpinned forest of proper positive exact-one rows, each with three distinct original material IDs. Every degree-one material is a boundary coordinate and every other material is private, of degree two or three. No exterior constraints are included in this region response. A partial boundary assignment prescribes at most one bit value per actual boundary ID, and is a nogood iff no Boolean exact extension exists. A prime nogood is inclusion-minimal by its prescribed actual leaf assignments. Everything below works without an actual target or its labels.

Root each connected incidence tree at a row; its three child materials have disjoint descendant subtrees. Every nonroot material has zero, one or two child rows, each child row having two child materials. The subtree rooted at a material can be satisfied with either root bit: choose that bit, then recursively satisfy every child row by either both children zero (parent one) or one child one and one zero (parent zero). All choices are independent across disjoint child subtrees. This includes every leaf, which is a boundary material.

For an observed partial assignment, upward messages are exact possible Boolean bit sets at material vertices: empty, {0}, {1}, or {0,1}. At a row whose two child subtrees are nonempty, if both children are forced one then no parent bit is possible; if exactly one child is forced one then only parent zero is possible; if both are forced zero then only parent one is possible; otherwise either parent bit is possible. At a material, intersect the possible states from its child rows. At the component's root row, exact feasibility means exactly one of its three child materials can be one while the other two can be zero (under their individual messages). For every accepted choice the disjoint child subtrees provide actual simultaneous Boolean backfill. Empty messages propagate upward without additional assumptions.

## 2. Minimum consistent forcing certificates

Assign each boundary label v nonnegative rational observation costs w_v(0),w_v(1), either of which may be infinite (disallowed). The cost of a partial boundary assignment is the sum of its observed-bit costs. Define C_v(b) to be the minimum cost of a partial boundary assignment within the subtree rooted at v that has at least one actual exact extension there and forces its root bit to b. Use infinity for no such observation. Leaf values satisfy C_v(b)=w_v(b).

For a nonleaf material v with child-row pairs (u,w), the exact recurrences are

    C_v(0) = min over child rows (u,w) of min(C_u(1), C_w(1)),
    C_v(1) = min over child rows (u,w) of (C_u(0)+C_w(0)).

For forcing zero, a child row must exclude parent one; because the partial assignment is consistent, some child of that row must be forced one. The other child can be left entirely unobserved and set to zero. For forcing one, a child row must exclude parent zero; this requires both children forced zero in that row. The two child subtrees are disjoint, making certificate costs additive. Conversely if every child row admits the opposite parent bit, every child subtree can be simultaneously satisfied with that parent bit by independence of the incidence tree; hence that bit cannot be forced. Other child rows may be left entirely unobserved, since every unpinned subtree has extensions for either parent state. These arguments prove both necessity and sufficiency inductively, and explicit minimizing observations and actual local witnesses are retained by backtracking.

## 3. Minimum inconsistent observation, exact weighted separation

At a nonroot material v, define

    J_v = min over its child rows (u,w) of C_u(1)+C_w(1),
    K_v = min over ordered distinct child rows (u,w),(p,q)
                [ min(C_u(1),C_w(1)) + C_p(0)+C_q(0) ].

Use infinity for an empty menu. J_v witnesses a single child row whose two children are forced one; K_v witnesses two child rows forcing contradictory parent bits. Every finite expression is an actual infeasible partial leaf assignment within the rooted subtree, using disjoint forced-child certificates. At the component root row with three children a,b,c, define

    R = min{ C_a(1)+C_b(1), C_a(1)+C_c(1),
             C_b(1)+C_c(1), C_a(0)+C_b(0)+C_c(0) }.

These four cases exactly represent a violation by nonempty child menus: either at least two forced-one children, or all three forced-zero. They use actual disjoint child certificates.

The cheapest globally infeasible partial boundary assignment has cost exactly the minimum of all J_v,K_v,R over all components. For sufficiency use the explicit finite witness at its selected node, leaving all remaining leaves unobserved. For necessity, take any infeasible partial assignment. Some component is infeasible. If its child material subtrees are all feasible, the root row violates one of the four R cases. Otherwise choose a deepest material vertex with empty possible-state message. All its child material subtrees are feasible; its failure is either two forced-one children in one row or two distinct child rows imposing incompatible singleton parent states. In either case the indicated forced-child observations have costs at least the corresponding C values, and are on disjoint leaves. All remaining observed-bit costs are nonnegative, so the total cost is at least the appropriate J or K expression. This proves the global equality, including zero weights and infinite entries.

Each recurrence has constant degree size, so it uses O(number of incidence vertices) rational additions/comparisons and linear-size stored pointers. Bit-length remains polynomial because values are sums over subsets of actual nonnegative rational costs. Backtrack to a violated partial assignment, then if desired greedily drop observations while infeasibility remains (exact messages); its cost cannot decrease below the computed minimum, and the result is prime. No target, solution search, or enumeration of all boundary patterns is used.

Applications and scope:
- For given rational fractional boundary vector x in [0,1], choose w_v(b)=|x_v−b|. The clause that forbids a partial assignment b on S has valid inequality sum_{v∈S}|x_v−b_v|>=1 (the terms are affine given the prescribed bits). A computed minimum below one gives an actual violated valid clause; otherwise no such forest-boundary nogood clause is violated. This is a polynomial exact separation oracle for these clauses, not a stronger ordinary global LP: if x is the boundary restriction of a feasible fractional actual row system on the forest, total unimodularity already ensures it lies in the exact Boolean response convex hull and hence satisfies every such valid inequality.
- For an independent product boundary law with probabilities p_v(b), maximize the probability of an infeasible partial event by replacing minimum-cost additions with maximum-probability products, using the above choices. This is equivalent to logarithmic costs for positive probabilities; rational products avoid numerical logarithms, with a separate infeasibility flag and convention zero for any selected zero-probability bit. The empty observation has probability one and is feasible, so cannot be a nogood. This identifies a strongest actual forbidden observation event under the specified product law; no general success or low-dependency guarantee is asserted.

## 4. Complete-tree prime nogood localization

Now take the complete depth-d material-rooted exact-one tree from graph-audit-source-actual-complete-exactone-tree-Boolean-leaf-certificate-complexity-erasure-reconstruction-critical-branching-proof-20261227.md, with two child rows at every interior material (or three at the root center). All leaves lie at depth d. At any nonroot material with subtree height h, the child subtrees have height h−1, and the same Boolean messages apply. Use a material root with no required bit; the exact feasibility criterion is whether its message is nonempty. For any minimal infeasible partial leaf assignment S, pick a deepest material with empty possible-state message. It exists, because a material-rooted region fails precisely when its root message is empty. Every child material subtree there is feasible. As in §3, a single row with two forced-one children or two rows forcing contradictory parent bits witnesses the failure. This node's entire descendant subtree already contains an infeasible observation; inclusion minimality of S implies that all of S is within that descendant subtree.

Let k=|S| and h be the height of this material subtree. Its failure uses at least two disjoint forced-child certificates. Each child subtree, with height h−1, has some actual exact extension consistent with its observations; thus the complete-tree Boolean forcing lower A_(h−1)=2^floor((h−1)/2), B_(h−1)=2^ceil((h−1)/2) applies to its forced root independently of all other rows. It follows that

    k >= 2 * 2^floor((h−1)/2),
    h <= 2 floor(log₂ k).

This is a target-free localization theorem: every prime nogood of width at most k lives entirely inside one actual descendant subtree of height at most 2 floor(log₂ k), of incidence diameter at most 4h<=8 floor(log₂ k). Its complete leaf set has at most 4^h<=k^4 vertices; a three-row center changes this by at most the factor 6/4=3/2. A single leaf observation never makes this unpinned tree infeasible. For k<2 no nogoods exist.

Mechanically enumerate each actual descendant subtree of height at most 2 floor(log₂ k), every subset of its boundary leaves of size at most k, and all corresponding bit patterns. Exact Boolean message evaluation and delete-one checks give precisely the prime nogoods of width at most k, after removing duplicate actual patterns. A locally infeasible pattern is globally infeasible; prime minimality can be checked locally because every feasible descendant root bit extends through the unobserved exterior of that rooted tree. Alternatively check all deletions in the full tree directly, still within polynomial overhead. Completeness is the proved height bound. Total time is at most poly(N) k^{O(k)}, including all subtrees and checks; for k=O(log N/log log N) this is polynomial, and for k=O(log N) it is quasipolynomial. The polynomial weighted separation in §§2–3 does not need this enumeration or a complete-tree assumption.

The localization is specifically for complete material-depth trees and leaf-only observations. No arbitrary irregular-tree height bound, outside-pinned closure, nonlinear multiregion inference, or high-girth global algorithm follows. This is a target-free exact acquisition of local Boolean forbidden patterns, not an assertion that all global contradictions admit small such certificates.
