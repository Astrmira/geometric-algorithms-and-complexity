# Opposite B1 parents on a proper bounded-occurrence source: exact rescue hardness, not a fixed-gap barrier

2026-12-27. Mechanism scope note accompanying the two-parent provider union and exact shortened-cut-face rescue. Prior known-incumbent B1 controls concerned a single near word. Here both available parents are completely opposite and each violates exactly one original proper clause; their unrestricted variable-choice cube is the entire transformed formula. This is an ordinary exact SAT hardness reduction (not an ETH claim, not a quasipolynomial exclusion, not a fixed-gap lower bound). It does not assert hardness of the specifically restricted two-offer cut face, which can be solved under the conditions in the companion.

## 1. Actual mixed-clause core admitting both constant words

Start with NP-hard proper bounded-occurrence 3CNF SAT, e.g. the previously checked Feige exact-five proper source. For exact satisfiability one may remove duplicate clause triples if needed, preserving SAT and only reducing variable occurrences (so max occurrence is still at most five). Denote original signed clauses by F. Introduce two anchor values a,b intended fixed to a=1,b=0.

Keep each original clause having both signs as-is. For each ALL-positive original clause (x OR y OR z), introduce a new private t and replace by the two proper rows
                     (x OR y OR NOT-t),
                     (t OR z OR NOT-a_copy).
When a_copy=1, this pair is existentially equivalent in t to the old OR3 clause: if x or y true, choose t=1; otherwise the first row forces t=0 and the second requires z=true. If all old literals false it is impossible. The original x,y,z are distinct and t,a_copy fresh. For each ALL-negative original clause (NOT-x OR NOT-y OR NOT-z), use new private t and
                     (NOT-x OR NOT-y OR t),
                     (NOT-t OR NOT-z OR b_copy).
When b_copy=0 this is the dual argument: if one of NOT-x, NOT-y true choose t=0, else the first row forces t=1 and the second requires NOT-z. Both replacements consist entirely of mixed-sign proper OR3 clauses. Each old variable's original occurrences are preserved exactly once. Every private t appears exactly twice.

In either transformation a_copy and b_copy are actual copies of their corresponding anchor, assigned uniquely per guarded occurrence. To force equality of copies without creating extra all0/all1 failures or large degree, give each anchor family a fresh distinguished root, used in no guarded row. If there is at least one external copy, link all its copies and the distinguished root in a directed cycle of implications A_i -> A_(i+1), encoded by two actual proper OR3 rows
                 (NOT-A_i OR A_(i+1) OR z_i),
                 (NOT-A_i OR A_(i+1) OR NOT-z_i)
using a fresh padding variable per link. Together these rows are exactly the binary implication, regardless of its pad bit: a false antecedent implication would require both z_i and not z_i true. A satisfying word around the directed cycle forces all its A bits equal. The cycle has at least two vertices (root plus external copies); if no copies needed, use just the distinguished root with no cycle. Same for B family. Each link has distinct endpoints and a fresh pad, every row proper, all these linkage clauses mixed. Both all0 and all1 satisfy the entire transformed mixed/linkage core irrespective of the original input. A copy appearing in one guarded row has at most four linkage occurrences (two incoming positive, two outgoing negative) plus one guarded occurrence, total at most5. A distinguished root has at most four linkage occurrences and none guarded. Padding variables have degree2.

## 2. Two anchor unit gadgets, actual opposite near words, max occurrence eight

Force the distinguished a-root to one using four actual clauses
                           (a OR L_u OR L_v)
over all four sign choices of the private variables u,v. When a=0, exactly one of these four rows is false for ANY bits on u,v, so satisfiability requires a=1. When a=1, all four are satisfied. Force distinguished b-root to zero with four analogously signed rows
                           (NOT-b OR L_u' OR L_v')
on a separate fresh pair. These clauses proper, no repeated literal variables, and each padding variable occurs four times. Together with cycle links, distinguished roots occur at most 4+4=8 times. Every original variable still has occurrence at most5, every external copy at most5, every private internal/split variable at most4. Thus maximum actual occurrence <=8, no unbounded high-degree global anchor. The construction uses linear many rows/variables. It is not claimed exact5 or balanced-sign on the final formula.

The all-zero complete Boolean word of the ENTIRE transformed actual inventory violates exactly one a-anchor row and no other row: every mixed clause and linkage implication is true, and the b anchor is correct. The all-one complete word violates exactly one b-anchor row and no other row. These two supplied parents are completely opposite on EVERY variable, including all t/copies/pads/anchor variables. Both have true verified source B=1 independent of F.

Any satisfying transformed word has a=1,b=0, the linkage clauses enforce these values on every corresponding external anchor copy, and existential elimination of each private t gives the original clause. Conversely any satisfying original word extends by these anchors and the explicit per-clause t choices, with all linkage and unit clauses satisfied (padding choices arbitrary where their conjunction is satisfied). Thus transformed SAT iff original SAT. Its NO optimum is exactly one, not merely at least one, because the displayed near parents always exist and every failed count integer.

## 3. Correct interpretation

A solver which, given an arbitrary proper source of max occurrence <=8 together with two completely opposite B1 parents, ALWAYS finds a satisfying word whenever one exists (or correctly decides that no satisfying word exists) in polynomial time would imply a polynomial algorithm for the original NP-hard SAT input. The same unrestricted two-parent recombination problem is all of this transformed formula because the opposite parents differ on every coordinate. This is an exact computational hardness reduction, not a proof excluding quasipolynomial algorithms or any particular complexity inclusion. It does not use source/native logarithmic girth, and crucially there is no fixed positive gap in error fraction: NO opt=1. It must NOT be used to challenge a guarantee of an epsilon-near word for fixed epsilon, since these supplied parents already meet such a guarantee at large size.

This explains why small parent defects alone cannot guarantee exact rescue of arbitrary omitted singleton offers under a particular chosen parent-witness bank or its optimum shortened face. It does not give an obstruction to the measured low-dimensional/low-t flow-path face solver (that solver explicitly only tests the chosen shortened face), nor to different global near-word methods. No generic algorithmic lower bound, ETH, or fixed-gap NO claim. No fixture search or empirical control; the construction and its two exact parent error counts are directly symbolic and all actual occurrence degrees accounted.
