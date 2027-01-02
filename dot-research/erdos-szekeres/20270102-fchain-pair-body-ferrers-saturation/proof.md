# Exact F-chain pair body and complete Ferrers saturation by two linear extensions

Fix a pair-generic additive stock A forming an F0-chain, i.e. its roots ordered by strictly increasing a have strictly decreasing c. Write the resulting distinct d values as a permutation-order sequence d_1,...,d_n. In role1 ordinary chains increase c,d, which means a subsequence decreasing in d in the a-order, with reversed chain orientation. Role2 ordinary chains increase d,a, i.e. an increasing d subsequence in the a-order.

For root x define b_x as the maximum length of a decreasing-d subsequence STARTING at x in increasing a-order, and g_x as the maximum length of an increasing-d subsequence STARTING at x. Equivalently b_x is the role1 max ordinary chain ENDING at x; g_x is the role2 max chain STARTING at x. The rank pair code (b_x,g_x) is injective: for x preceding y, either d_x>d_y and b_x>=b_y+1, or d_x<d_y and g_x>=g_y+1.

## 1. Exact full pair body, not just lower bound on its size

Let P(A) be the positive pair degree body of the two actual other roles1,2 (there is no role0 degree coordinate). Pair degree (p,q) is attainable iff there are a role1 chain of length p with maximum d<=some shared cutoff and a role2 chain of length q with minimum d>=that cutoff. The necessity is immediate. For sufficiency choose those two chains, put a=max(maximum role2 a, -d-minimum role1 c), c=-a-d; both chains are eligible at the resulting true sum-zero cut.

Select x last in the role1 chain and y first in the role2 chain. Then b_x>=p,g_y>=q,d_x<=d_y. If x=y its code dominates (p,q). Otherwise d_x<d_y. If x precedes y in a-order, increasing concatenation forces g_x>=g_y+1, and x's code dominates. If y precedes x, decreasing concatenation forces b_y>=b_x+1, and y's code dominates. Conversely each rank pair at one root is pair-compatible by its two witness chains at the shared cutoff d_x.

Hence the exact pair body is the coordinate downclosure of the rank-code image:

    P(A) = Down({(b_x,g_x): x in A}).

In particular |P(A)|>=|A|, with equality iff the image itself is a positive integer Ferrers downset. Call this equality case pair-tight for this particular F0-chain model. No general three-role tightness is assumed.

## 2. Exact characterization of every pair-tight permutation order type

Let D be any finite positive integer Ferrers downset. Its elements have coordinates (p,q). Give D two partial orders:
- alpha: x=(p,q) precedes y=(p',q') if p>=p' and q>=q' with distinct elements;
- delta: x precedes y if p<=p' and q>=q' with distinct elements.

That is ordinary product order with both coordinates reversed for the a-order, and the first increasing and second decreasing for the d-order. These are simply two explicit grid partial orders; no claim that their linear extension counts are identical.

For an arbitrary F0-chain, the original a and d orders of its rank-code image must be linear extensions of these two grid partial orders (even if its image has holes). Proof: if code of x coordinatewise dominates that of y, x cannot follow y in a-order because whichever d comparison holds would force a strictly larger corresponding rank at y. For delta, if p_x<=p_y and q_x>=q_y but d_x>d_y, then either x precedes y in a-order forcing b_x>b_y, or y precedes x forcing g_y>g_x. Both violate the assumed rank inequalities. Thus d_x<d_y.

Conversely choose ANY linear extension of alpha on a full downset D as its a-order and ANY independently chosen extension of delta as its d-order. Interpret these orders as a permutation sequence. If x precedes y in a but d_x>d_y, then p_x>p_y: otherwise if q_x<=q_y, alpha requires y first, and if q_x>q_y, delta requires d_x<d_y. Likewise if x precedes y with d_x<d_y then q_x>q_y (same two-order argument exchanging comparisons). Consequently every decreasing-d subsequence starting at x has length at most p_x and every increasing one length at most q_x.

These upper bounds are simultaneously attained. Since D is downclosed, the cells (p,q),(p-1,q),...,(1,q) appear in that order in a, and have decreasing d by delta, giving length p. Similarly (p,q),(p,q-1),...,(p,1) appear in that order in a and have increasing d, giving length q. Thus the exact rank code of every constructed root is its prescribed cell (p,q). The full pair body is exactly D by Section 1, so its cardinality equals the number of roots.

There is a true additive physical realization of any such abstract order pair: choose a_i=M*i in the chosen a-order, with M>|D|, choose d_i to be its distinct integer rank in the chosen d-order, and put c_i=-a_i-d_i. Then c_i strictly decreases with a, so this is an F0-chain and all three stage scores are distinct. This realizes arbitrary such order extensions, not necessarily with old fixed a,c,d coordinates.

It follows that the total number of pair-tight d-permutations of length n is exactly

    sum over Ferrers shapes D of area n of e_alpha(D)*e_delta(D),

where e denotes number of linear extensions. No symmetry or closed hook-length formula for e_delta is claimed. The bijection is exact because the d-permutation in a-order determines its unique rank code image and hence both orders on the cells, and the converse ranks are as proved.

## 3. Every F-chain admits abstract Ferrers saturation at fixed pair body

Take an arbitrary F0-chain A, with rank-code image I and full downset D=P(A)=Down(I). The two actual orders restricted to I extend the corresponding partial orders by Section 2. Each can be extended to its whole respective partial order on D, preserving the original order on I: add edges imposing the old total subsequence order; any cycle would imply a backwards comparison between old labels, inconsistent with that original linear extension, using transitivity of the underlying partial order. Topological sorting then gives the required full extension. Applying Section 2 realizes all D cells with exact ranks.

Thus the original abstract a/d ordered stock embeds as a subsequence of a larger pair-tight permutation having exactly |P(A)| roots and the SAME full pair degree body. The number of inserted roots is precisely its original pair surplus |P(A)|-|A|. Original rank labels and relative a,d orders are preserved by this completion. As above, this is an abstract order-type extension followed by a new physical additive realization; it does NOT claim that one can fill the missing cells while keeping every old real coordinate fixed.

This supplies a genuine Young-diagram version of the surplus in the ordinary-minimal-layer deletion problem. It does not yet provide the needed full-stock lost/nonlost transport: adding the B stock may change degree codes and requires actual sum-zero geometry, and completion must not be applied as a fictitious coordinate-preserving monotone insertion.

## Exact replay

check.js independently enumerates all d-permutations through n=8, computes their ordinary monotone-start rank pairs, and verifies both product-order extension conditions. It independently enumerates every Ferrers shape of each size and counts the two extension numbers by subset dynamic programming, reproducing the exact tight counts predicted by the bijection. For all permutations through n=7 it constructs full extensions preserving both original orders, recomputes exact rank pairs and pair body, and verifies inserted-hole counts. No floating point geometry or asymptotic enumeration claim is involved.
