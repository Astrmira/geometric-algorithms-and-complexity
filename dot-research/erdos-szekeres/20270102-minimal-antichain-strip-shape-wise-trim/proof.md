# Minimal-antichain deletion is a vertical strip of the Greene chain profile

This is a finite poset theorem independent of the planar problem.
Its permutation consequence provides a shape-wise rank trim, and a
geometric compositional consequence follows from the previous
interval-profile trim theorem. All weights here refer to proof
auxiliaries. The resulting statement about stock coloring is unit.

## 1. General poset theorem

For a finite poset P let a_k(P) be the maximum cardinality of a
subset that is a union of at most k chains, with a_0=0. Let
delta_k(P)=a_k(P)-a_(k-1)(P). These are the row lengths of the
Greene chain profile (in particular, for a permutation poset
they are the RSK row lengths by Greene's theorem).
Let M be any subset of the minimal elements of P, and let Q=P-M.
Then for EVERY k>=1,

                    0 <= delta_k(P)-delta_k(Q) <= 1.         (1)

In particular a single minimal element can be deleted without
destroying any box except one outer corner. Removing a subset of
the minimal antichain removes a vertical strip, i.e. at most one
box of each row. There is no restriction on the cardinality or
height of P, or the size of M.

Proof. Give the elements of M weight u in [0,1], and all others
weight 1. Let F_k(u) be the maximum weight of a union of at most k
chains of P. Its integral min-cost flow realization has a
source s, a sink t, split input/output vertices for each poset
element, unit-capacity element arcs of cost minus its weight,
source-to-input and output-to-sink arcs of capacity one and cost
zero, and output-to-input arcs for every strict increasing poset
comparison, capacity one and cost zero. A direct s-to-t arc
of capacity n+1 (or any sufficiently large bound for fixed k)
permits empty chains. The network without residual arcs is
acyclic. Each integral flow of value k therefore decomposes
into at most k vertex-disjoint nonempty chains plus empty chains.
Conversely every chain union can be partitioned into disjoint
chains by assigning each repeated element to just one chain;
transitivity preserves chains. Thus the minimum cost is
-F_k(u). Standard integral augmenting flows also establish
attainment for every k, including k exceeding |P|.

When u=0, deletion of M does not alter the attainable weight:
restricting chains to Q keeps them chains of Q, and every chain
union in Q is also permitted in P. So F_k(0)=a_k(Q). At u=1,
F_k(1)=a_k(P).

For each fixed k, F_k is a maximum of finitely many affine
functions of u: a chosen integral flow has slope equal to the
number of elements of M it uses, integer between 0 and |M|.
Thus it is differentiable outside finitely many breakpoints,
and at every differentiable u the slope equals the number of
M-vertices used by EVERY optimal integral flow of value k.

Fix u and choose an optimal integral k-flow f. In its residual
network no directed cycle has negative cost, by optimality.
A shortest s-to-t residual path can be chosen simple (erase
cycles of nonnegative cost). It has unit available capacity;
the direct empty-chain arc ensures existence for k<=n,
and for larger k one can enlarge its capacity. Augment one
unit along it. The resulting flow is optimal for value k+1:
indeed the residual difference of any optimum (k+1)-flow
and f is one unit from s to t plus residual cycles; any
difference decomposition has cost at least the shortest
path cost since cycles have nonnegative cost. No augmenting
path returns to s, so it cannot reverse any previously used
source arc. Every previously used source arc remains used,
and ONLY one additional unit leaves s.

Each element of M is minimal in P, so its input node has
no incoming arc from any poset element. Its use is exactly
the flow on its source arc. The augmentation retains every
used member of M, and adds at most one new member of M
(the source arc on the simple path). This is independent of
what happens to other original chains in the augmenting path.

At every u where both F_k and F_(k+1) are differentiable,
apply this augmentation from any optimal integral k-flow.
The resulting optimal (k+1)-flow has at least as many used M
vertices and at most one more than the k-flow. Therefore

                     0 <= F'_(k+1)(u)-F'_k(u) <= 1.

Integrate from 0 to 1 (piecewise affine continuous functions):
the difference is

     [F_(k+1)(1)-F_(k+1)(0)] - [F_k(1)-F_k(0)]
       = delta_(k+1)(P)-delta_(k+1)(Q).

The same argument from k=0 (F_0=0) treats the first row.
This proves (1). QED.

**Why minimality matters.** If M is an arbitrary one-element
set the assertion can fail even for a permutation poset:
π=(2,5,3,1,4) has RSK shape (3,1,1), whereas removing its
middle value 3 gives (2,2). This is the same shape
nonmonotonicity example from Adin–Roichman, Shape Avoiding
Permutations, Example 3.3. Such a removed vertex is not a
minimal element (2 precedes 3 and is smaller).

## 2. Arbitrary rank-layer deletion

In a permutation P, with the strict partial order i<j and
d_i<d_j, the LIS-ending rank r_i is the length of a longest
chain ending at point i. For a positive integer W let P'
retain exactly the roots with r_i>W. Original rank level 1
consists of minimal elements; after deleting levels 1,...,j−1,
all elements of original rank j are minimal in the remaining
poset, since every predecessor has smaller original rank.
Apply (1) successively to the first W rank levels. Greene's
theorem (see source below) gives, for every row i,

               lambda_i(P') >= max(0,lambda_i(P)-W).         (2)

Thus its Young diagram contains the original Young diagram
with the first W columns deleted and the remaining columns
shifted to the left. In fact it is also contained in the original
shape (stepwise vertical strips). The analogous LIS-start rank
filter follows by reversing both positions and values and
using Greene's theorem (chain and antichain sizes unchanged).
For LDS-ending use value negation, and for LDS-start reverse
positions alone; either operation exchanges increasing and
decreasing roles, so Greene gives the conjugate partition.
Consequently deleting all roots of LDS-starting or LDS-ending
rank <=W leaves a shape containing the original rows after
the first W, shifted upward:

              lambda_i(P') >= lambda_(i+W)(P).               (3)

Equation (3) applies uniformly to ordinary nonrectangular
and nontight virtual permutation suppliers. Empty sequences
are allowed. Nothing here asserts that arbitrary subsequences
have smaller shape, that (2)/(3) are exact equalities, or
that the chosen rank-filtered sequence realizes the literal
remaining diagram exactly.

## 3. Shape-wise ordered overlap merge in the physical setting

Use the previous interval-dominance setting: A and B are
virtual permutation sequences over true d-separated, cross
F0-incomparable child stocks, dominated in both interval
chain heights. Write lambda(A),lambda(B) for their Young
diagrams. Suppose W is the number of rows of lambda(A), and

             lambda_i(B) <= lambda_i(A) for all i<=W.        (4)

There is no condition on the remaining rows of B; the
intersection in overlapping widths is covered by A.
Then a legitimate virtual interleaving retaining all A and
a subsequence of B exists with its Young diagram containing

                      lambda(A) union lambda(B).

If B has higher d than A, take its LDS-starting rank trim
>W, call it B'. Place B' before A. The established
one-direction interval-profile trim proves that physical
interval dominance and all true F0 comparisons are preserved,
and that the decreasing height of the combined sequence does
not exceed max of the two original decreasing heights.
This is a skew concatenation: no increasing subsequence can
cross from B' to A, because all B' values are larger. For
each k, a union of k increasing chains therefore allocates
its chains independently to the two sides. Greene's theorem
shows the row lengths of the concatenated shape are the
decreasing rearrangement of the multiset of row lengths
of lambda(A) and lambda(B'). Indeed the best allocation
chooses the k largest rows of these two nonincreasing
lists. By (3), B' has row lengths at least the tail rows
of B after W. By (4), every one of these tail lengths is
<=lambda_W(A) whenever W>0. Therefore the ordered union of
the rows of A with those tail rows of B (which describes
exactly lambda(A) union lambda(B)) is coordinatewise
contained in the larger sorted multiset shape of B'+A.

If B is below A, use LDS-ending trim >W and place B' after A.
The same skew concatenation and (3) apply. If A empty, keep B.
The transposed version holds on overlapping columns instead
of rows: assume lambda(B)^T_i<=lambda(A)^T_i for i<=H,
H=number of columns of A. Exchange the increasing/decreasing
roles by negating values and use the corresponding pair of
prior trims; transpose the resulting shape back. This
retains all A roots and a subsequence of B. QED.

In the real reverse-F0 tree, a pair of children with legal
used colors U_A⊆lambda(A), U_B⊆lambda(B) therefore gives a
new virtual supplier at the parent, without any
mandatory-full requirement, provided either (4) or its
transposed counterpart holds. The merged shape contains
all existing child colors. Appending the actual F-dominating
parent root preserves interval dominance by the external
parent lemma; its new RSK box is a legal new color outside
the merged shape and hence outside all prior colors. The
result is a virtual supplier for the larger tree. This
covers arbitrary nesting whenever this sufficient overlap
condition holds at each composition (and e.g. any two
rectangular child RSK budgets, after choosing one as base).
More children may be merged successively only when each
next child's d range is outside the entire current group
and the stated overlap condition holds for the current
actual Young diagram. Arbitrary suppliers need not satisfy
(4) or its transpose. General nonmandatory recursion and
the unrestricted co-point/ES conjectures remain open.

## Sources/dependencies

The finite poset assertion and its flow argument above are
the new tool. We use the well-known integral min-cost
flow representation/single augment argument and explicitly
proved the marginal comparison, rather than presupposing
any higher Greene-profile deletion theorem.

C. Greene, An Extension of Schensted's Theorem, Advances
in Mathematics 14 (1974), 254–265, Theorem 3.1:
https://www.sciencedirect.com/science/article/pii/0001870874900310

R. M. Adin and Y. Roichman, Shape Avoiding Permutations,
arXiv:math/9912119v2, Example 3.3:
https://arxiv.org/pdf/math/9912119v2

Previous interval-profile trim packet, manifest SHA256:
617779ffd0b4348f5093ab5030b27a50aa1b5c5a4702f8d33055c8e0ec2bff9b.
Previous RSK-budget theorem, manifest SHA256:
fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909.
The geometric composition and valid new box are those tools
applied with the strictly stronger rank-filter shape bound.
