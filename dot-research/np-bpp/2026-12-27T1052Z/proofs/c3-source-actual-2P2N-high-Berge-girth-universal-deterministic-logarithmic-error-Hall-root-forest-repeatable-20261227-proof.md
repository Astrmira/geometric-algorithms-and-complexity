# Actual 2P2N proper OR3: repeatable Hall-root repair, universal inverse-girth error, and the empty fixed-gap NO boundary

Date: 2026-12-27. Internal C3 mathematical result, coordinated with NAV's majority-incumbent actual compensation-tree matching. Source formulation, not native exact-one B2 rows. No numerical experiment, no hidden source target, no complexity assumption.

## 1. Exact claim

Let F be any finite signed CNF formula of m actual proper three-literal clauses: a clause has three distinct actual variables, with arbitrary signs. Different clause IDs are retained even when their variable sets coincide. Let n be the number of active variables, ignoring isolated variables. Assume each variable occurs positively at most twice and negatively at most twice. This includes exactly-two-of-each-polarity (2P2N), but does not require equality. Write g for the Berge girth of the actual variable-clause incidence hypergraph, counting a simple incidence cycle of length 2k as Berge length k. Let g=infinity if the incidence graph is a forest.

There is a deterministic polynomial-time algorithm which, from any initial binary word, strictly decreases the actual number h of false clauses until it returns a word with

    h <= floor(n/g)     (finite g),

and h=0 if g=infinity. The algorithm need not know g: it stops only when none of its actual matching-root tree moves strictly improves h without losing an old satisfied clause. The bound is then automatic. In particular, n<=3m, so h/m<=3/g for m>0. On the exactly 2P2N source, 4n=3m and the stronger h/m<=3/(4g) holds. For every fixed epsilon>0, true source Berge girth g>3/epsilon is sufficient for h<epsilon*m, in deterministic polynomial time, on EVERY such formula, not only a YES formula. For g growing as Theta(log m), the actual false-clause fraction is O(1/log m).

This is a genuine repeatable consequence of the degree-two false-token Hall matching recently developed independently on majority incumbents by NAV. The new condition is on both literal polarities and hence persists after arbitrary actual flips, which removes the majority-only initialization barrier. It is an unconditional structural approximation statement, not a general NP or B2 solver.

## 2. Incumbent demand matching

For any current actual word w, classify rows by the number of true literals. A bad row has zero; a critical row has exactly one; a multi-true row has two or three. Make a bipartite graph with a left vertex for every actual bad or critical row and a right vertex for each active actual variable. Join a left row to every variable whose literal in that row is false at w. Thus the left degree is 3 for bad and 2 for critical. Each right degree is at most 2, since the currently false polarity of that variable has at most two actual occurrences in the entire formula.

For every set S of demand row IDs, counting physical incidences gives 2|S| <= number of its incidences <= 2|N(S)|. Hall's theorem therefore yields a matching saturating every demand row, computable by ordinary bipartite matching. Write f(r) for the matched false variable of row r. This is an injective map on demand row IDs.

For every critical row r, let o(r) be its unique actual true variable. Add a directed arc o(r)->f(r), labelled by the actual row r, on the variable vertex set. The endpoints differ because the clause is proper. For each bad row b, declare f(b) a marked root, with its distinct bad label b. No variable has more than one incoming arc; a marked root has no incoming arc at all, since f is injective across BOTH kinds of rows. Distinct roots are distinct variables.

A root's forward reachable set contains no directed cycle: if the first entry path meets a cycle, the first cycle vertex would have both a predecessor on the cycle and one from the path, contrary to indegree at most one. Nor can two distinct marked roots' forward sets intersect, by following the unique predecessor backward. Each marked root is therefore the root of a directed arborescence of actual variables. In particular its labelled undirected tree has exactly |T|-1 distinct critical row edges. All outgoing critical arcs from its vertices remain inside T. Distinct root supports are disjoint, so the sum of their numbers of variables is at most n. With h bad rows there are exactly h such marked-root sets.

Equivalently, subdividing each tree arc by its actual critical row ID gives a tree subgraph of the ORIGINAL incidence graph. Row IDs are distinct on the arcs by construction. A critical row used as an arc may have a third incidence not included in this tree; that does not harm the tree subgraph or its simple path witnesses. No fictitious adjacency is introduced.

## 3. One candidate move, exact physical accounting

Flip every variable in an entire marked-root tree T, and no other variable. Its marked bad row b becomes satisfied because its matched false literal on f(b) becomes true. Other originally bad rows may also become satisfied; none can become newly bad.

Every originally critical row remains satisfied. If its sole old true variable is outside T, that literal is unchanged. If the sole old true variable is in T, its matched false successor is also in T by forward closure; that successor's literal changes to true.

An originally multi-true row remains satisfied whenever at most one of its variables lies in T. Indeed, it has at least two distinct old true literals; at least one such literal is unchanged. We need not make any assumption about its remaining false literal.

Suppose |T|<g. If an actual multi-true row r contains two distinct variables a,b in T, use the unique simple path between a,b in the incidence-tree subgraph of §2, and add the two actual edges a-r-b. Row r is NOT any of the tree's critical row IDs, because it is originally multi-true. The result is an actual simple incidence cycle. If the tree path contains ell critical row vertices, its Berge length after adding r is ell+1<=|T|<g. Contradiction. Thus every multi-true row contains at most one variable of T. When g=infinity the same contradiction holds for every finite T.

Consequently every tree T of size <g (or every tree when the source incidence graph is acyclic) is a true strict improvement: no old satisfied row is lost, and at least the root bad row is repaired. This reasoning concerns the actual original signed clause truth, not merely the satisfaction of matching edges.

Even without girth, candidate moves can be evaluated on the actual formula; some large or cyclic-neighborhood trees may still be true improving moves. The girth condition below is only a guarantee that at least one candidate succeeds.

## 4. Deterministic repeatable algorithm

At each current word enumerate its actual demand rows, compute one saturating matching with a fixed deterministic tie convention, and extract all marked-root trees. Evaluate flipping each tree on actual clauses, accepting the first candidate that does not lose any old satisfied row and repairs at least one old bad row. Recompute the entire demand graph after each move. Stop if no such tree exists (or no bad row exists). Every move decreases the integer h by at least one and preserves all old satisfied rows, so there are at most m moves. Matching, reachability, and actual clause evaluations are polynomial. The algorithm does not need g or any satisfying word in advance.

If h>n/g at a finite-g stage, the average of the h disjoint root-tree sizes is at most n/h<g. A smallest tree is strictly safe by §3, so stopping is impossible. At termination h<=floor(n/g). If g=infinity and h>0, the same reasoning gives a safe finite tree, so termination has h=0.

A useful implementation can look only at smallest trees, but exhaustive testing of all current trees is equally polynomial and ensures no missed available actual safe move from the chosen matching. No guarantee is made about other matching choices when the algorithm stops at small h.

The exact 2P2N condition is maintained automatically at all stages: each literal polarity was bounded by two in the source itself, not merely under the initial majority assignment. This is why recomputing the argument is valid after arbitrary flips.

## 5. Actual excess-polarity extension and its limitation

Here is a directly checkable conditional version for an arbitrary proper signed OR3 source with every polarity occurring at most three times. At a current word write d_v^- for the number of false occurrences of variable v, and E(w)=sum_v max(0,d_v^--2).

All bad rows alone admit a matching (their left degree is 3 and right degree <=3). Start with one such matching and augment to a maximum matching in the bad+critical demand graph. Ordinary augmentation preserves coverage of all previously matched left rows, so every bad row remains matched. If c is the number of unmatched demand rows, they are all actual critical rows. For any demand subset S with b(S) bad row IDs, physical incidence counting gives

    2|S|+b(S) <= 2|N(S)|+sum_{v in N(S)} max(0,d_v^--2).

By the bipartite matching deficiency form of Hall's theorem, c<=floor(E(w)/2). Build the same directed labelled arcs from MATCHED critical rows, with all h bad roots still present. The disjoint-tree argument is unchanged. A tree is called clean if it contains no sole old true variable of any UNMATCHED critical row. At most c marked trees are not clean, since their supports are disjoint and each unmatched critical row has one owner. For a clean tree the critical-row proof of §3 works also on the unmatched critical rows (their sole oldtrue stays outside the tree). Hence if h-c>n/g, there is a clean root tree of size <g and a true strict improvement. This is a mechanical test using the actual chosen matching; c can be replaced by the number of dirty marked trees, a potentially smaller measured charge.

An arbitrary sequence in which E(w)<=E_* at all visited words therefore admits a repeatable safe descent guarantee h<=floor(E_*/2+n/g) at a stopped word. The unconditional 2P2N theorem is E_*=0. If a given actual word has E(w)>0 but every false-degree-three variable has a false occurrence in a multi-true row, none of these incidences is used in the demand graph; in that case its demand right degree is nevertheless <=2 and the stronger matching conclusion holds at that word.

For balanced exact5 sources the initial majority word has E=0, but E(w) equals the number of actual variables using their minority polarity after flips. There is NO proved invariant keeping this quantity small, and no proved upper bound keeping only the reachable unmatched-owner charge o(m) for arbitrary YES input. The excess theorem is not a general approximate exact5 algorithm.

## 6. Scope of a reduction: why the high-girth 2P2N target cannot carry a fixed-gap NO promise

The theorem has no YES hypothesis. Consequently for any fixed eta>0, a formula satisfying proper 2P2N and g>3/eta necessarily has an actual assignment with fewer than eta*m false clauses. The NO set of a fixed positive gap promise (every assignment violates at least eta*m rows) is EMPTY in this class above this girth. In particular a claimed gap-preserving randomized reduction taking both YES and fixed-gap NO exact5 source formulas to proper high-source-girth 2P2N formulas with a fixed positive output gap cannot be correct: even a NO image that meets all these output conditions cannot exist. This is a combinatorial target-class obstruction, independent of any complexity assumption, and NOT a complexity lower bound for exact satisfiability of 2P2N sources.

A sign-cap reduction alone is insufficient. For example replacing occurrences by copies linked by directed Boolean equality implications can keep each clone's per-sign incidence low at the 2CNF level, but a critical two-literal implication has only one false candidate. Hall's proof above then fails. The standard proper OR3 conversion of (not u OR v) to (not u OR v OR a) AND (not u OR v OR not a) duplicates both endpoint literal occurrences; combining such equality links with original occurrence rows generally exceeds the 2P2N cap. Even if a different compiler satisfies the literal cap and produces actual logarithmic source girth, its fixed positive gap NO transfer would contradict §4. Shrinking an output NO gap to O(1/g) is not a reduction to a fixed-gap promise and does not yield the requested NP inclusion by this approximation guarantee.

Possible genuinely nonempty targets would have a YES-specific mechanically obtainable invariant (for example, a repeatable low dirty-root charge at actual incumbents), could allow enough polarity-cap violations to carry the gap, or ask exact decision rather than fixed-gap approximation. None of these stronger acquisition/transfer statements is proved here.

## 7. Attribution and verification scope

The demand matching/arborescence at a majority-polarity exact5 incumbent is NAV's recent independently established source mechanism (also related to B4's earlier true Hall seed forests). This note isolates the sign-symmetric source condition under which it repeats at every actual incumbent, derives the quantitative inverse-girth universal bound, and states the empty-NO target boundary. No target word is used in matching, repairs, or stopping. No claim is made that high-girth arbitrary bounded-occurrence sources have this sign-symmetric degree property.

Independent internal NAV audit requested; its response, if received, will be recorded separately by the coordinating root. No empirical controls are used to support the proof.
