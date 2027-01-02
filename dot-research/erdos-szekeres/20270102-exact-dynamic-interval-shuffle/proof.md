# Exact dynamic two-word interval-shuffle feasibility and peak/valley witnesses

Let A be a scalar permutation word of actual F-chain or
interval-dominated virtual roots, and B another such word
with disjoint strictly higher scalar range. Fix the original
child interval heights as the comparison caps. For the exact
scalar model below, the allowed height on an interval is
the maximum of the two original word heights on that interval.
For actual F-chain children this is exactly their true
role1/2 height; for virtual children it is a sufficient
(demonstrably legitimate) bound.

Choose selected subsequences U of A and V of B, maintaining
their original internal orders. All rank functions in the next
criterion are recomputed on these SELECTED words. In contrast,
the cap heights always remain those of the full original words.

For a retained a in U and b in V and real cuts ell<=a,
t>=b, let respectively
- F_U(a;ell) be the LIS ending at a in U restricted to values>=ell;
- P_U(a;ell) be the LDS starting at a in that same restriction;
- Q_V(b;t) be the LIS starting at b in V restricted to values<=t;
- E_V(b;t) be the LDS ending at b in that same restriction.

Write H_A(ell),W_A(ell) for original A increasing/decreasing
height restricted to >=ell, and H_B(t),W_B(t) for original B
height restricted to <=t. These are computed on the full
original A and B and do not change when selecting subsets.

Define a pair direction I_bad(a,b) if for SOME such cuts

   F_U(a;ell)+Q_V(b;t) > max(H_A(ell),H_B(t)).

Define J_bad(a,b) if for SOME such cuts

   P_U(a;ell)+E_V(b;t) > max(W_A(ell),W_B(t)).

Only finitely many cut values are needed (the original
stock coordinates). All these functions include the respective
crossing root in their chain length.

## 1. Exact criterion for the selected subsets

**Theorem.** U,V admit a physical interval-dominated shuffle
with the prescribed scalar caps if and only if no retained
cross pair has both I_bad and J_bad. Moreover a feasible gap
order can be constructed by the following greedy algorithm.

Proof. If a precedes b, an increasing cross chain formed
from the selected rank witnesses for F and Q lies in the
desired interval. Hence an I_bad pair cannot be in that
relative order. If b precedes a, the corresponding decreasing
cross chain proves the J_bad order impossible. Conversely,
if every pair's actual order avoids its bad predicate,
every increasing mixed monotone chain crosses only from U to
V, has some crossing pair a,b, and its length bounded by
the displayed rank sum. Therefore it meets the interval cap.
Likewise every decreasing mixed chain crosses only from V to U.
All one-side chains obey the caps by selection monotonicity.
Thus the pair orders are exactly the relevant constraints.

The same propagation/gap argument as in the earlier four-rank
replacement theorem works now with full interval witnesses.
For retained a_i before a_k with a_i<a_k, any threshold
witness ell<=a_i of I_bad still lies in the domain of a_k;
F_U(a_k;ell)>=F_U(a_i;ell)+1. The cap of the original A
suffix remains the same at this same ell, so I_bad propagates
from a_i to a_k. If a_i>a_k, a J_bad witness at a_k has
ell<=a_k<a_i and P_U(a_i;ell)>=P_U(a_k;ell)+1, hence J_bad
propagates backward from a_k to a_i.

Analogously for b_i before b_j with b_i<b_j, any witness t>=b_j
for I_bad at b_j also allows b_i, and Q_V(b_i;t)>=Q_V(b_j;t)+1.
Thus I_bad propagates from b_j to b_i. If b_i>b_j, a
J_bad witness at b_i has t>=b_i>b_j and E_V(b_j;t)>=E_V(b_i;t)+1,
so J_bad propagates forward from b_i to b_j.

Consequently in the absence of a double-bad pair, for each
b_j the greatest selected A index forced before it by J_bad
is at most one less than the least selected A index forced
after it by I_bad. In fact for earlier b_i and later b_j
the same lower-vs-upper inequality holds: otherwise the B
propagation above yields the contradiction within one
b as in the previous four-rank proof. Taking the maximum
of the lower-bound gaps over b_1,...,b_j gives an allowed
nondecreasing gap selection for all b's. This yields a
shuffle respecting every pair order and hence all interval
heights. QED.

This is EXACT for a FIXED selected subset, rather than
an overstrong sufficient condition using ranks from the
full untrimmed child stocks. If one instead uses ranks
unchanged from original A and B, the same no-double-pair
proof gives a bipartite conflict graph, whose maximum
compatible subset size is |A|+|B| minus matching size.
That STATIC model can be strictly too conservative,
even if every rank is computed with the actual full
scalar interval caps: the previously archived second
seven-by-seven four-rank barrier is also a perfect
matching (max 7) in this stronger static full-interval
conflict graph, but its actual valid selected shuffle
has size 8. One must recompute selected-chain ranks.

## 2. Minimal forbidden subsets are peak/valley hyperedges

The feasible-selected-subset family is hereditary: deleting
roots from a valid shuffle preserves validity with the original
caps. If a selection is infeasible, choose a double-bad pair
a,b. Take an increasing orientation witness chain formed
by an increasing prefix ending at a in U and an increasing
suffix starting at b in V. It suffices to retain witness
chains of total length exactly its cap plus one (truncate a
prefix from its far end or a suffix from its far end, keeping
both crossing roots). Likewise retain a decreasing
orientation witness chain of length exactly its cap plus one,
formed by a decreasing prefix ending at b and a decreasing
suffix starting at a.

The union of the two witnesses is still an infeasible
selection because both pivot directions are ruled out at
the unchanged full caps. On the A side it is a bitonic
peak (increasing before a, decreasing after a); the two
chains share just the pivot because their original indices
lie respectively before and after it. On the B side it
is a bitonic valley (decreasing prefix followed by increasing
suffix around b). Thus every inclusion-minimal forbidden
selection is such a two-sided peak/valley union, of size at
most H_max+W_max: each witness has at most H_max+1 or W_max+1
roots, and the two roots a,b are counted twice. Here H_max,
W_max are maximum global original child heights.

Equivalently feasible selections are precisely the independent
sets of this finite hypergraph of peak/valley obstructions.
The simple minimum hitting problem is NOT asserted solved;
no general overlap bound for its transversal number has been
proved. In particular the static bipartite matching substitute
does not suffice.

## 3. Exact search and exploratory evidence

A complete branch procedure can start with all selected roots.
If a double-bad pair exists, take its two witness chains; every
physically valid subset must delete at least one vertex in
their union. Branch over these deletions, recomputing all
ranks in each child subset. Prune if fewer roots than desired
remain. With no double-bad pair, a greedy gap order gives
some valid shuffle. For shape constraints, enumerate all
admissible gap orders; if none works, one may still need to
try smaller subsets (the RSK shape is not monotone under
arbitrary deletion). This gives an exact finite search if
no search limit is hit.

Controls independently compare the dynamic criterion against
literal enumeration of ALL orders of each selected subset
on 80 small original word pairs (11,968 selected pairs,
97,736 checked literal shuffles, 7,101 valid greedy outputs).
They verify exact iff, not merely sufficient cases.

Two additional source files reproduce exploratory seeded
searches for the stronger virtual-shape join conjecture:
- 4,000 random word pairs with original lengths 6..13
  all found some compatible selection of size at least the
  area of λ(A) union λ(B) (587 contained shapes trivial,
  3,413 real searches, 0 timeouts; greedy chosen order
  had shape containment in 3,209 of them).
- 3,000 random word pairs with lengths 6..14, exact
  bounded shape search found 1,438 nontrivial shape
  containment witnesses, 1,542 inclusion-trivial cases,
  and 20 unresolved node-limit timeouts. No exhaustive
  negative result arose in that sample. Each timeout
  is explicitly not a success.

The full original virtual supplier existence conjecture
and the two-word shape union conjecture remain unproven.
These experiments do not imply a general complexity or
lower bound result, and no relation to NP or cryptography
is intended or pursued.

Dependency: earlier rank-replacement exact shuffle proof and
seven-by-seven physical counterexamples, manifest
91550727c1ac07d7a353b143370c139f434c9c0c0d089d8731a32d6d479e5758.
