# Raw two-deletion matching by the boundary-router graph

This is independent of the geometric sole-boundary-vacancy count theorem. In particular, a cardinality bound is not silently replaced by a raw subsequence matching. Here we prove matching only when the primary map has at most one duplicate.

## Statement

Let p,q≥2 and L=p+q−2. Inputs are any distinct binary words with p H and q V symbols. The primary output deletes the first and last symbols. The output set U is the union of the three grades of length L with p−2, p−1, or p H symbols. Every output is compatible with an input precisely when it is a subsequence obtained by deleting two positions. The grade-p and grade-(p−2) outputs will be called row and column vertices, respectively; the remaining outputs are middle vertices.

If the input family X has at most one excess occurrence in its primary output map, and |X|≤|U|, then there is an injection from X into U assigning to each input a compatible output. This is a purely combinatorial result and uses no geometric rank hypotheses. Since each boundary output has exactly one primary preimage and each middle output exactly two, the only nontrivial case is one double middle output.

## The boundary router

A row vertex t has unique primary word VtV, and a column vertex s has unique primary word HsH. Define a directed graph B on all boundary vertices. The arc r→s means that the primary input of r admits s as an output of two deletions. All legal arcs are included, whether or not the primary input of a vertex belongs to X.

Claim: B is strongly connected for every p,q≥2.

First restrict attention to row vertices. From row word t we may move any particular V in t to the front or to the back, in one arc: remove that original V and the unwanted one of the two added end Vs of VtV. We may also move any two distinct occurrences of H in t to opposite ends, in two arcs. Indeed, delete those two Hs from VtV, reaching the column word s=V(t minus the chosen Hs)V. Its primary HsH then permits deleting the displayed two Vs, reaching H(t minus the chosen Hs)H, a row word again.

These operations suffice to transform any row word into any prescribed target row word. First place H at both ends by the two-H operation, possible since p≥2. Keep a distinguished leading H. While retaining this leading sentinel, move any chosen non-sentinel H to the back by choosing it and the sentinel in the two-H operation; the resulting leading H is the new sentinel. Any chosen V can separately be moved to the back by the single-V operation. Given a target beginning H, process the desired subsequent symbols in order, moving an occurrence of the desired symbol among the not-yet-moved non-sentinel letters to the back. There are always enough such letters because their multiset is precisely that of the desired unprocessed suffix. After L−1 operations the target is reached. If the desired target begins with a nonempty run of a Vs, rotate that run to the end to get a target beginning H, reach this intermediate word, and move its final a Vs individually to the front. This is valid also when q=2, since then no V occurs in a row word. The construction uses at most 3L+2 arcs.

Thus every row vertex reaches every row vertex. Exchange H and V to obtain the same property for column vertices (q≥2). Every row has at least one arc to a column by deleting two Hs from its primary input; every column has at least one arc to a row by deleting two Vs. This proves strong connectivity of the full boundary graph.

Claim: Every middle word w can be reached in one arc from at least one boundary vertex's primary input (the arc here is to that middle output, not part of B).

If w begins or ends with V, insert one V at the other end if necessary to obtain both ends V, and insert one H internally. If both ends of w already are V, insert the two added symbols internally. The resulting word has p H and q V, and primary deletion gives a row vertex. Deleting the inserted H and V instead gives w. If both ends of w are H, exchange H and V in this construction to obtain a column vertex. Since w has length at least two, these insertions are always possible.

## Matching proof

Choose one primary representative input for every occupied output. This is already an injection on all inputs except the possible one excess input x. If none exists, we are done.

The input x has at least two H and two V. By deleting two Vs it admits a row output r, and by deleting two Hs it admits a column output; choose the row output r. By the cardinality hypothesis some output h is unoccupied in the primary injection. If h is a boundary vertex, take a directed path in B from r to h. If h is a middle vertex, choose a boundary parent r' as in the preceding claim, take a directed path in B from r to r', and append the arc from r' to h. Shorten the boundary portion of the path by removing directed cycles; all its vertices are distinct.

Start at r and stop at the first output along this path that is unoccupied. All earlier boundary vertices have their unique primary input available and currently matched to them. Match x to r, and shift each displaced boundary input along the next arc, until reaching this unoccupied output. The path has no repeated output. Every shifted input uses an actual two-deletion output by the definition of B. No other assignment changes. Thus an injection of the entire input family is obtained.

The proof also works with an arbitrary number of missing primary outputs as long as there is only one excess input. It does not justify repeating the same router when there are two or more excess inputs: after the first augmentation, shifted boundary inputs need not be at their own primary output. A higher-excess result requires a genuinely residual-network argument or disjoint routing.

## Consequence for the ordinary ETV rank-window problem

The ordinary outgoing Ferrers-rank type is injective on a real general-position point stock. Encode its rank rectangle [p]×[q] by these H/V words. The primary deletion of the endpoints has at most two preimages in each middle grade, exactly corresponding to the inner and outer types. Consequently, whenever at most one middle type is doubled and the output count bound is known, the stronger original two-deletion Hall injection also follows. In particular this applies to the single row-boundary-vacancy case with one double covered by the preceding exact count theorem. It makes no claim for the two- or three-double cases or for the full ETV conjecture.

The accompanying standard-library verifier builds every raw graph by literal deletion of two positions. It checks strong connectivity, the middle parent property, and a deterministic augmentation for each possible single doubled output and each possible single free output in small grids. These are exact finite controls, not a substitute for the proof.
