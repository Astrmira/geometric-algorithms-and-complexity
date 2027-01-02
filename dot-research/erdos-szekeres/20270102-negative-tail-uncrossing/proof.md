# Genuine negative-tail uncrossing and reversed laced-cap filtrations

This is an ordinary geometric consequence of the signed a=2,d<=1 problem, not an interweaving theorem for arbitrary ordinary cap stocks. It does not use the general Erdős–Szekeres conjecture.

Use the original actual planar strict GP stock with distinct x/y projections, ordinary cup edge length <=2, negative-only cup edge length <=1, rotated (-y,x) cup edge length <=b, true convex maximum <=K, K>=b+2. Write c(v) for ordinary incoming cap cardinality and h(v) for actual outgoing positive-only cap edge length.

## 1. Ordered row-to-row negative graph

For every actual level i, the row V_i={v:c(v)=i} is ordered both increasingly in x and increasingly in y. Indeed every C (negative) edge universally appends any incoming cap: positive followed by negative is a cap, and two negative edges necessarily form a cap by the negative-only cup restriction. Thus a C edge within one row is impossible. All pairs in a row are positive, and in the ordinary no-four-cup stock each edge is either universally prepending (L) or universally appending (R); equal-c edges must L.

Between V_i and V_(i+1), a C edge from a to b exists exactly when x(a)<x(b) and y(a)>y(b). Consequently the true C successors of a in the target row form a consecutive interval (or empty). Both endpoint bounds are weakly increasing as a moves forward in its row: the x inequality imposes a nondecreasing lower bound on target index, and the y inequality a nondecreasing upper bound. More importantly the following strict rectangle-completion property holds. If a<a' in V_i and b<b' in V_(i+1), and a->b', a'->b are both actual C edges, then a->b and a'->b' are also actual C edges. For instance x(a)<x(a')<x(b), and y(a)>y(b')>y(b); the other pair is symmetric in these inequalities. No extrapolated edge is used.

## 2. Uncrossing actual maximum-cap negative tails

Every ordinary K-vertex cap has a positive prefix of length ell<=b followed by a nonempty negative suffix, since its slopes strictly decrease and K-1>b. The pivot has c=ell+1 and each subsequent negative vertex increases the original c by exactly one, by appending the negative suffix to a maximal incoming cap at the pivot (see maxcap-low-positive-pivot-and-exact-negative-rank-tail.md).

Thus two actual Kcaps have a common rank interval in their negative tails from max(ell_1,ell_2)+1 through K, including their respective pivots when appropriate. In particular their tails both contain one vertex of every rank b+1,...,K. Those vertices are not merely sorted cap labels; they belong to the actual original c rows.

Suppose two actual Kcaps from s1<s2 have distinct final top labels q1>q2 (nested endpoints). If their tail vertices in even one common rank are in the non-reversed order, let i be the first subsequent rank where their order becomes strictly reversed. Such a rank exists at latest K. If their two tail vertices coincide at any common rank j, exchange the two suffixes starting there. Each exchanged suffix is a genuine C path, so it appends to either actual prefix by the C universal-appending property. Both resulting caps have exactly K vertices because the exchanged portions begin at equal original c rank. If there is no equality, use the last non-reversed row immediately before the first reversed row. The two C edges performing the reversal satisfy the rectangle-completion property, so replace them with the order-preserving two C edges and exchange the remaining suffixes. Again the resulting two caps are genuine Kcaps, with sources still s1,s2 and final labels now respectively q2,q1. There is no duplication of a label within either new cap, since all appended vertices have strictly larger x than its prefix endpoint.

This is a physical swap of paths, not a swap of endpoint rank types.

## 3. Lacing and the original convex obstruction

For two distinct Kcap sources s1<s2, their connecting edge cannot L (it would prepend the actual second Kcap), hence it is R and c(s1)<c(s2). For distinct top labels q2<q1 their outgoing actual Bheights satisfy h(q2)>h(q1), since their same-row positive L edge prepends a maximal Bcap from q1.

Call an actual Kcap mixed-laced when c(source)-1+h(terminal)>=b-1, as in mixed-lacing-row-minimum-transfer.md §2. If the two nested caps above were both mixed-laced, the exchanged pair remains mixed-laced:

* the first cap receives the earlier top q2 of greater actual Bheight;
* the second cap receives q1, for which the first source already satisfied the inequality and the later source has larger incoming rank.

The exchanged actual caps strictly interweave, by the original source/terminal separation and touching-cap lemma in the true convex-valid stock. This contradicts the proved mixed-laced pair obstruction (mixed-lacing-row-minimum-transfer.md §2).

Consequence: in a true convex-valid stock any two mixed-laced Kcaps with distinct sources and terminals necessarily have reversed endpoint order, and their negative tails must remain strictly reversed and disjoint in **every** common rank. In particular if k distinct-source/distinct-terminal mixed-laced caps exist, they occupy at least k distinct actual labels of each common row b+1,...,K, in the reverse of their source order. A pair whose tails meet cannot coexist, and a pair whose tails cross cannot coexist. The result applies to all positive prefix lengths independently and permits any distribution of complete or incomplete high height columns.

## 4. Scope and use

The row-edge completion property is specific to the actual planar B/C sign geometry. It is stronger than just comparing source and terminal ordinals. The lacing theorem for ordinary low stocks supplies distinct endpoint matching but does not by itself give original mixed-laced extensions, nor force their order at the first common negative rank. This theorem identifies a new exact obstruction on any actual successful transfer: the negative-tail routes must form a reverse-order vertex-disjoint routing. It does not yet exclude all such routings or prove the full arbitrary-b sector upper. In particular no assumption that nested ordinary cap witnesses can be uncrossed as general concave chains is made.

Clarification: R denotes the universally appending edge class, which includes negative C edges. Section 3 never requires the source-to-source edge to be positive; its strict c increase follows for either sign.
