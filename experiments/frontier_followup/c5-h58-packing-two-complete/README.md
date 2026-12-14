# C5 H58: a weighted single-anchor inequality and closure of packing two

Use the sixteen-site Euclidean open-ball setting with minimum strong
net size 12 for threshold three. Let H be the graph of missing exact
two-site traces. **If H is K4-free with 58 edges, its maximum number
of vertex-disjoint diamonds cannot be two.** This is a necessary-class
exclusion. It does not decide packing three or coordinate realization.

Fix disjoint diamonds A,B; the join has e≤7 by the
[eight-join exclusion](../c5-h58-four-diamond-packing/README.md).
Let R be the remaining eight vertices, E the number of edges on R and
a,b the numbers of contacts to A,B respectively. Under packing two,
R is diamond-free and **neither A+R nor B+R can pack two diamonds**:
otherwise add the omitted fourth-order block as a third diamond.
This latter test includes diamonds that mix the anchor and R.

## Weighted inequality

For any diamond D and eight diamond-free sites R in the K4-free local
class below, with D+R not packing two, write a for their contact count.
The exact finite lemma is

    E + 2a ≤ 42; equality only at (E,a)=(10,16) or (12,15).

Indeed every site sees at most two vertices of a densest four-set:
if the fifth vertex has degree ≥3, every vertex has degree ≥3 in
the five-set by maximality, violating the common-neighborhood matching
rule (the missing pairs form a matching). Hence a≤16 and E≤4+4+8=16.
For E<10 the lemma is immediate. For E=10,…,16 use close.cpp:

* Split R at a densest four-set. Enumerate both four-site shapes up
  to permutations by least six-bit code (lexicographic pairs); join
  masks are row-major. Cap contacts into the densest block at two
  per vertex, also in reverse only for a tie. Normalize the join by
  the two internal automorphism groups. Test diamond freedom, local
  guards and the true four-site maximum. This covers all R, allowing
  repeats from multiple choices of densest set.
* For d=16−a only d≤floor((E−10)/2) can meet or exceed 42. Enumerate
  each R site's 11 possible D neighborhoods of size ≤2, choosing a
  remaining site with fewest available values. Pretest individual and
  paired assignments against the full known R and D. Drop any partial
  assignment violating a local guard, exceeding the deficit budget or
  creating two disjoint diamonds. At the leaf only normalize the four
  D labels by internal automorphisms; the R order stays fixed.
* Across 4,091 R charts and 1,525,053 attachment recursion calls,
  no chart-deficit class exceeds 42. Equality occurs in 18 charts
  at E=10 and 74 at E=12, and nowhere else (residual.txt). The code's
  d2=E−10−d1 serves here as an arithmetic comparison: d1<d2 would
  already violate the single-anchor lemma regardless of whether a
  second anchor exists.

Consequently 58=10+e+E+a+b≤52+e, so e≥6. For e=6 both
single-anchor inequalities are equalities. Enumerate all ordered pairs
of equality assignments on the same labeled R, including repeats.
The two independent anchor normalizations lose nothing since every
compatible labeled six-join is tried. Of 57 pairs at E=10 and 163 at
E=12, respectively 10 and zero pass before adding joins. All 9,460
joined charts fail local guards. Here the join generator checks only
the cap, common-neighborhood conditions and K4 prohibition; full guards
are tested after inserting each join.

## Seven contacts: independent anchor-first search

Here E=9+d_A+d_B for d_A=16−a and d_B=16−b, so d_A+d_B≤7.
Each diamond touches at least 22 edges by the
[twelve-site bound](../c5-h12-strength/README.md), giving d_A,d_B≤6.
No H59 deletion threshold is used. In roster.cpp fix both diamonds
(mask 62, missing their first pair); normalize their join under the
two internal automorphism groups and interchange. An independent
set-based Python audit of every labeled seven-join confirms 164
locally passing masks and 10 orbits, all present exactly once. This
search does not require the previous partial seven-join pricing.

Enumerate R vertices in nondecreasing order of attachment-type index;
types are sorted by increasing total deficit, so the next deficit times
the remaining slots is a lower bound. All R internal edges are deferred,
so this order merely permutes unknown vertices. Enforce local rules
and forbid disjoint triples as soon as visible. For each of 480,972
full rosters try every potential R edge singly. Their passing union
must have enough edges and satisfy every four-site touch lower bound,
since it contains any possible completion. Only 576 rosters remain.
Try every subset of eligible edges of size E with the persistent local,
packing and R diamond-free tests, checking all four-site touch bounds
at completion. The 2,517 edge recursion calls yield **zero survivors**.

## Shared guards and replay

Adapted from the [H59 packing-two](../c5-h59-packing-two-complete/README.md)
and [residual-first](../c5-h59-e6-high-residual/README.md) programs.
Every common neighborhood has size ≤5, induces a matching, at size
five has at most one edge and for adjacent endpoints is independent.
For any edge, each third site adjacent to two of its common neighbors
forces a completion. At most three are allowed; a triple is independent
and cannot be shared between distinct edges. Two adjacent completions
force a [reciprocal partner](../c5-reciprocal-diagonal-completions/README.md)
with no extra completions either way. Violations persist under adding
edges or vertices, including saturation since exceeding it is forbidden.
Diamonds are enumerated as an edge plus two common neighbors. The
packing tests check disjointness by vertex masks, not edge disjointness.

    g++ -std=c++17 -O3 -march=native close.cpp -o close
    g++ -std=c++17 -O3 -march=native roster.cpp -o roster
    ./close | diff -u residual.txt -
    ./roster | diff -u seven.txt -
    python3 -B audit.py | diff -u AUDIT.txt -
    sha256sum -c SHA256SUMS
