# Exact thin-pole contraction and the full physical-edge walk dimension

**Status: proved for ordinary B5 actual planar matching/comparison networks.** This is a strengthening and clarification of the preceding bank-only gauge result. It gives a useful local minimum-witness reduction and an all-edge path-count space whose exact dimension is at least the paid price in any global optimum. The possible bridge from this dimension to the number of old demand edges is stated as a separate conjectural direction, not assumed in the proof.

## 1. Thin-pole contraction: exact physical reduction with retained hidden reach

A productive physical matched pair consists of hidden poles p,p*, and its matching edge. Call a hidden pole thin if its comparison degree is exactly one, not counting the matching edge. Work with a simple comparison graph: identical parallel comparisons or tautological comparisons between the two mates of one pair may be deleted, since their literal arcs are identical or reflexive. (A self-loop comparison at a productive pole would imply self reach and is not a permissible useful edge.) Such deletions preserve the old support, all literal reach, planarity and price. We therefore ignore these redundant cases throughout.

**Contraction theorem.** Suppose p is thin, its only genuine comparison is p--q, and q is a hidden pole of a different paid pair. Then the whole pair (p,p*) can be deleted and every comparison p*--z replaced by q--z, producing a real feasible fixed-circle signed comparison network with one fewer paid pair. The exact old support and no-self property are preserved. In fact all reach among retained old and hidden literals is exactly preserved. Remove duplicate or reflexive comparisons created by the operation.

### 1.1. Literal proof

The only way any literal path can ENTER p* is from q, using the comparison q--p followed by traversal of the matching edge p--p*. Every literal path that subsequently leaves p* uses a comparison p*--z, going to z* (or the old sink if z is old). Thus every occurrence of p* inside an old-to-old or retained-literal-to-retained-literal walk is part of
\[
 q\longrightarrow p^*\longrightarrow z^*.
\]
The only way to LEAVE p is the mate-reversed route via q*; every occurrence of p is part of
\[
 z\longrightarrow p\longrightarrow q^*.
\]
Each of these pairs of arcs is replaced by the two mate arcs corresponding to comparison q--z. Neither endpoint of a walk whose reach is under consideration is p or p*. No old transit is introduced. A comparison p*--q is impossible in a productive feasible witness: q→p*→q* would make q reachable from q's mate polarity, so any old origin reaching q would reach both q,q*, and by literal contraposition would reach itself. A comparison p*--q* merely yields a same-state arc q→q (and its mate), which can be dropped. If an introduced comparison already exists, one copy suffices. All other new comparisons join two genuine physical poles, at least one of them hidden (q), so no prohibited old-old comparison is created.

For the forward implication, compress every visit to one of p,p* in any old or retained hidden literal walk, deleting reflexive repetitions if needed. This yields a true new walk with the same retained endpoints. For the reverse implication, every new arc using q--z can be expanded to its above true two-step literal route, while all original retained arcs are unchanged. Expanded walks may revisit states, which is harmless for reachability. Consequently the two literal reach relations on retained states are identical, including old demanded edges and absence of old self.

### 1.2. Physical proof

At the physical embedding level contract the embedded path q--p--p*, consisting of the original unique comparison and p's matching edge, into q, using a thin neighborhood of that path disjoint from all other vertices and edge interiors. None of these vertices are old, so the old circle and old positions are untouched. The matching edge at q to its own mate is retained; all incident comparisons formerly at p* have simply been reattached to q, in the rotation arising from contraction. The physical graph after contraction is planar. Delete parallel redundant comparison copies and any comparison parallel to q's own matching edge (the reflexive literal arcs described above). Matching edges other than the deleted pair have not been identified with one another and all poles remain actual distinct poles. This is an ordinary planar edge contraction with exact rotation, not a proposed arbitrary interlacing of pole sides. The resulting embedding has exactly the comparisons of Section 1.1.

Thus a globally minimum-paid witness has no thin hidden pole attached by comparison to another hidden pole. Each of its thin poles has an old root as its comparison neighbor. All paid pairs in a minimum witness are productive; hence each hidden pole has comparison degree at least one.

Let C count actual comparison edges and t paid pairs in such a simple minimum witness. If s of the 2t hidden poles are thin, their total hidden comparison incidence plus the fat-pole incidences is at least
\[
 s+2(2t-s)=4t-s .
\]
The old comparison incidence count is at least s, because every thin pole attaches to an old root. Sum degrees to obtain
\[
 \boxed{C\ge2t.}
\]
This inequality is about the actual physical simple comparison count of a minimum witness. It is also valid after iterative thin contraction of any productive feasible witness once no such contraction remains, irrespective of global minimality.

## 2. Full-edge visit span: rank C−t

For any productive feasible physical B5 witness (minimum or not), now count traversals of ALL physical comparison edges and matching edges in each finite old-demand literal walk. The visit count vector is in \(\mathbb Z_{\ge0}^{C+t}\). Each literal step uses one actual comparison and if its target is hidden, the associated matching edge. A literal walk includes the final comparison to its old sink, and has no old transit. We include all finite demand walks, allowing repeated states. Let W be the linear span of their visit vectors over any field (no characteristic restriction is needed in this full-edge theorem).

**Theorem.**
\[
 \boxed{\dim W=C-t.}
\]
Its orthogonal complement is the image, bijectively, of arbitrary scalar potentials \(\phi\) assigned independently to all 2t hidden physical poles, with old potentials zero. The corresponding edge-count coefficients are
\[
 \alpha_{pq}=-\phi(p)-\phi(q)\quad\text{for each comparison},\qquad
 \beta_i=\phi(p_i)+\phi(p_i^*)\quad\text{for each matching edge}.
\]

### 2.1. From annihilating edge coefficients to potentials

Suppose \((\alpha,\beta)\) annihilates all the old-demand walk vectors. For every productive hidden literal v, define \(\phi(v)\) as the weighted physical edge sum of any true old-source prefix reaching v (including the final matching traversal entering v). This value is well-defined, since appending a fixed sink-reaching suffix from v gives a demanded old-to-old walk of zero sum, and thus all prefixes have equal sums. The no-self condition guarantees the concatenated walk is a genuine demand, and productivity guarantees prefixes and suffixes for both literal orientations.

Take such a prefix ending at v and reverse it by taking the literal contraposition. The suffix from v* to the original old source's sink has the same physical traversals in reverse order EXCEPT the prefix's last matching edge (the reversed route begins at v*, not v). Its weighted sum is therefore \(\phi(v)-\beta_i\). Append it to any prefix reaching v* and use orthogonality to obtain \(\phi(v^*)+\phi(v)-\beta_i=0\). This gives the stated \(\beta_i\).

For a comparison p--q with both endpoints hidden, the true literal arc p→q* has physical weight \(\alpha_{pq}+\beta_{i(q)}\). Extend a prefix to p by this arc to get \(\phi(q^*)=\phi(p)+\alpha_{pq}+\beta_{i(q)}\). Substituting the pair identity gives \(\alpha_{pq}=-\phi(p)-\phi(q)\). An old-hidden comparison gives the same identity with the old endpoint potential zero (the one-hop prefix suffices). Old-old comparisons are forbidden by the physical model.

### 2.2. Converse and dimension

For arbitrary pole potentials with old potential zero, the prescribed coefficient sum on a literal arc p→q* (q hidden) is
\[
 (-\phi(p)-\phi(q))+(\phi(q)+\phi(q^*))=\phi(q^*)-\phi(p).
\]
On the final comparison to an old sink the coefficient is \(-\phi(p)\). All contributions telescope from initial old potential zero to final old potential zero, even with repeated states. Hence every such edge coefficient vector annihilates every old-demand walk.

The potential-to-coefficient map is injective: if all comparison and matching coefficients vanish, potentials alternate along every physical edge, so propagation from an old root yields zero throughout its physical connected component. Every component containing a paid pair contains at least one old root by productivity. This uses no division by 2 and holds also in characteristic 2. There are exactly 2t independent potentials, so the orthogonal complement has dimension 2t in a space of dimension C+t. Thus \(\dim W=C-t\).

As an exact topological check, when all productive physical components include old roots, the value C−t is also \(n'-c+f\), where n' counts nonisolated old vertices, c the number of nontrivial physical connected components, and f the sum of their bounded-face counts. This follows directly from the Euler cycle rank of the full physical graph, with V=n'+2t and E=C+t. The theorem itself does not rely on planarity; the thin-pole reduction to the all-edge dimension ≥t does.

## 3. Exact multiplicative full-edge gauge

With individual positive weight variables on both comparison and matching edges, the old boundary walk response is again the formal sum of monomials over actual finite old-demand walks. The same finite-coefficient/convergence argument as in the preceding matched-bank-only gauge theorem applies. Multiplicatively scale each comparison variable by \(\exp(\lambda\alpha_{pq})\) and each matching variable by \(\exp(\lambda\beta_i)\). All walk monomials remain unchanged exactly when the direction is in the annihilator above. Hence the real one-parameter multiplicative gauge space for the full edge weights has dimension 2t, and the dimension of the quotient spanned by edge-exponent monomials is C−t. This is a statement about individual monomials and multiplicative parameter symmetries, not a claim that the numerical map from weighted networks to the m old-pair rational response functions has full generic Jacobian rank.

Combining Sections 1 and 2, every globally minimum physical B5 witness (with redundant comparisons removed) has full-edge walk-span rank
\[
 \boxed{C-t\ge t.}
\]
Unlike the bank-only gauge, which can have rank t−g<t at genuine optimum (even cycle blow-ups), accounting for all physical edge parameters gives a natural space of at least t independent monomial directions. This alone does not prove t≤m: one old demand may have many different walk monomials, and m scalar boundary response functions need not recover every monomial direction.

## 4. Independent actual controls

The standalone JS replay independently computes the full physical edge-visit span over the prime fields 101 and 103 without using the potential formula, using an augmented vector of C+t edge counts plus a final coordinate 1 and exact Gaussian closure under actual literal arc transformations. Each arc adds the comparison coordinate and, if target hidden, the matching coordinate, times this last entry. Literal reach basis vectors are propagated until no independent vectors remain; the exact resulting terminal span is the span of all finite walks, including SCC cycles.

The replay also performs the explicit geometric thin-pole contraction on actual rotations. It removes the two poles, splices the contracted rotation at q using the cyclic neighbor slots from the old physical routes, deletes duplicate/reflexive comparisons and checks the physical Euler embedding and every retained literal reach by actual BFS. It iterates the contraction until no thin hidden-to-hidden comparison remains; then checks productive incidence counts and C≥2t exactly. It includes intentionally subdivided true inner cycle comparisons and the stronger controlled fan splitting (one new thin pole and a mate with 2,...,9 outgoing comparisons) with actual plane rotation and full retained reach checks; contraction correctly resolves the fan rather than only degree-two chains.

Default native summary: 343 actual stocks, including 300 arbitrary productive physical stocks, cycle blow-ups, exact lattices, alternating SCC controls, and explicit serial/fan splits. There are 1,559 paid pairs, 3,928 comparisons, 2,369 total span rank, 686 independent dual-prime exact rank checks, 4,990 old source spans, 38,590 actual literal basis records, 34,592 propagations, and 17,788 sink-basis records. The surgery is exercised in 20 stocks with 30 paid reductions, 27,976 exact retained-literal reach checks, 66 redirected comparisons and 2 duplicate removals. Reduced stocks have 1,529 paid pairs and 3,896 comparisons. The native results are implementation checks; the all-size proof is above.

## 5. Open inverse-problem route

A natural strong conjecture now is that some minimum B5 witness admits at least t_min independently recoverable full-edge directions in its numerical boundary response entries indexed only by the m demanded old pairs. Stronger versions ask whether the generic response rank of a suitably comparison-minimal saturated optimum equals C−t, or whether its topological cycle count \(f\) is ≤ the old demand graph cycle rank (so C−t≤m). Any such statement would require a new theorem about physical support-minimality, actual planar geometry and possible nonlinear response equivalence; it is not a consequence of the monomial gauge calculation. Known planar network parameterizations and inverse problems suggest a route, but ordinary rectifier edge counts or ordinary reachability-minor guarantees do not encode the matched-pole support and no-self constraints of B5.

Another discrete formulation is the essential-incidence matrix with one row per old unordered demand and one column per physical comparison/matching edge, a 1 indicating that deleting that physical edge from allowable literal traversals destroys the row's reach. Its rank ≥t_min for a minimum witness would directly imply the sharp t≤m conjecture. That assertion is not proved here either. The established results of this packet are exact thin-pole geometric removal and all-edge monomial span/gauge, including the dimension lower bound for an optimum.
