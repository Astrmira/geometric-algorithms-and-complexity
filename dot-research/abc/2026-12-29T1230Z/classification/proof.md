# C5 — Two opposite four-volume signs: exact rank-four Plücker sign-pair classification

This is an ordinary oriented-volume structural result used to reduce possible geometric perturbation patterns near the spatial cyclic order type. It does not assert geometric realizability of every surviving pattern and does not solve the unrestricted ball-trace question.

## Statement

Let n≥7, and prescribe nonzero sorted spatial four-row determinant signs on n ordered labels, all one common sign except exactly two distinct quadruples Q,R with the opposite sign. The sign-level three-term rank-four Grassmann–Plücker conditions (each relation must have both term signs) hold **if and only if** the unordered pair of flipped quadruples is one of:

1. Two four-label cyclic windows with nonadjacent starting labels;
2. A four-label cyclic window W={i,i+1,i+2,i+3} (indices modulo n), together with exactly one of {i−1,i+1,i+2,i+3} or {i,i+1,i+2,i+4}.

Thus precisely binomial(n,2)−n+2n=n(n+1)/2 of the binomial(binomial(n,4),2) formal two-flip pairs survive every three-term sign check. For n=13 the counts are 65 two-window and 26 window/nonwindow, 91 total; no pair of two nonwindows survives. These are necessary for actual spatial determinants; passing sign-level relations is not a claim of realizability.

## Rank-four orientation facts

For independent fixed two-label columns S in a real rank-four homogeneous point matrix, and four further sorted labels a<b<c<d, the quotient by span(S) gives the two-dimensional determinant relation
```
Δ(S,a,b)Δ(S,c,d) − Δ(S,a,c)Δ(S,b,d)
                          + Δ(S,a,d)Δ(S,b,c)=0.
```
All six bases are distinct. With common sorted signs, the product parity for sorting the appended labels into S is independent of the pairing (total number of inversions between S and a,b,c,d is fixed), so the three signed terms have signs +,−,+ up to an overall sign.

The middle product uses a pair of cyclically interlacing residual pairs. Each of the other two products uses one of the two noncrossing partitions of the four residual labels; each participating residual pair joins adjacent cyclic positions among these four. These descriptions are invariant under rotating or reversing the cyclic label order, even if the two positive pairings exchange roles.

With two reversed basis signs, a relation becomes forbidden in exactly two ways:
* one flipped basis in its middle product and the other flipped basis not among its six bases, yielding all terms positive after common normalization;
* each of the two positive products contains exactly one flipped basis (and the middle none), yielding all terms negative.
Indeed flipping twice within the same product restores that product, and flipping the middle plus one positive produces both signs. This precisely characterizes the sign-level necessary relational checks.

## 1. A nonwindow flip forces a very specific partner

Take a nonwindow Q with cyclic labels q_0,q_1,q_2,q_3. Call the four gaps between these consecutive Q labels g_0,...,g_3; a gap is nonempty if it has a label outside Q. There are at least two nonempty gaps because Q is not four cyclic consecutive.

A pair of labels u,v in Q can be one crossing pair of a middle Plücker product with base S=Q\{u,v} exactly when there exist outside labels in both cyclic arcs between u,v. For any such middle relation, the other flipped quadruple R must be among its remaining five bases to repair the otherwise all-positive relation. In particular R must contain S.

If there are at least three nonempty gaps, then the adjacent Q pair across each nonempty gap is interlaced with some outside pair (choose one outside in the gap and another in a different gap). The complementary two-label bases S of any three such adjacent pairs have union all four labels of Q. The required containments S⊂R would force R=Q, impossible for distinct flips. The same argument applies to exactly two opposite nonempty gaps: their complementary bases are disjoint pairs covering Q.

The only possibility for Q is exactly two adjacent nonempty gaps; rotate its indexing to assume g_0,g_1 nonempty and g_2,g_3 empty. The crossing residual Q pairs are q_0q_1, q_1q_2 and q_1q_3. Their complementary S's have union {q_0,q_2,q_3}. Hence R must be those three labels plus one outside label x (it replaces q_1).

For the middle relation using residual pair q_0q_1, take any outside r in gap g_0 and any outside s in gap g_1. Since R contains S and q_0, it can be one of the other bases of this relation only if x is one of r,s. This must hold for every such pair. Consequently x is the unique member of one of the two nonempty gaps: if neither gap is that singleton, choose r,s both different from x. Since n≥7, the two nonempty gaps cannot both be singletons (there are at least three total outside labels, so exactly one can be singleton when this holds).

Replacing q_1 by that singleton x makes R a consecutive cyclic window. Conversely Q is obtained from that window by replacing its first label with the previous label, or its last label with the next label. This proves the only allowable nonwindow type and excludes any pair of two nonwindows.

To verify sufficiency at sign-condition level, consider the specified near-window pair Q,R. The R window cannot occur as a middle crossing basis, since its outside labels are all in one gap. Every middle relation involving Q uses one outside label in each of its two nonempty gaps and a Q residual pair involving q_1; the singleton x is among those outside labels, and the complementary S is a subset of the three shared labels. Therefore R also occurs among the six bases and repairs that relation. The two unique labels q_1,x of Q and R are cyclically adjacent (the singleton lies immediately next to q_1). In any relation containing both Q and R, their residual pairs after removing S share the remaining common label w and pair it with those two adjacent unique labels. Among a cyclic four-set, w cannot be adjacent to both of two labels which are themselves adjacent (a four-cycle has no triangle). Thus the two residual pairs cannot lie in different noncrossing/positive products; no all-negative relation is introduced. This establishes sign-level sufficiency.

## 2. Pairs of true cyclic windows

Neither cyclic window can be a middle crossing basis. If their starting labels are cyclically adjacent, the two windows have three common labels, a unique first endpoint u and a unique last endpoint v of the combined five-label block. Choose S as any two of the three common labels, let w be the third, and choose an outside label z (exists since n≥7). The four residual labels have cyclic order u,w,v,z. The two flipped residual pairs {u,w},{w,v} lie in the two different adjacent-pair/noncrossing partitions, i.e. in the two positive products. The resulting all-negative relation is forbidden.

If the windows' starting labels are not adjacent, their intersections have at most two labels for n≥7. If at most one, no relation contains both (each relation fixes S of size two). If exactly two, any relation containing both must use that two-label common S; their two residual pairs are complementary and thus lie in the **same** product. Flipping both within it restores its term sign. Neither can be a middle crossing basis independently. Thus every nonadjacent window pair passes all sign relations.

Combining the two cases gives binomial(n,2)−n unordered pairs of nonadjacent windows and exactly 2n distinct window/nonwindow pairs (unique window partner because n≥7 gives at most one singleton gap). The count and classification follow.

## 3. Independent finite replay and scope

audit.js independently implements the sign-rule test directly, without using the analytic classification: enumerate every rank-four relation indexed by S and four outside labels. For each middle basis intersect the allowed-other-flip lists (the remaining five bases of all relations where it is middle); record forbidden pairs of bases in different positive products. Test every unordered pair of four-label bases against both rules. Then compare the resulting allowed unordered pairs against the analytic classification.

For n=7,8,9,10,13,16,20 the full enumeration verifies exactly n(n+1)/2 pairs. At n=13, 715 four-label bases, 255,255 potential pairs, and 25,740 three-term relations leave the prescribed 91. At n=20, 4,845 bases, 11,734,590 pairs, 581,400 relations leave 210. The full 91-pair list at n=13 is in results.json. These exact combinatorial checks are not a coordinate search or SAT solve.

**Scope:** criterion for passing every three-term Plücker *sign* relation, not a claim every surviving assignment is a realizable spatial matrix, nor a ball-trace theorem for any of them. Every actual nondegenerate rank-four configuration with precisely two opposite sorted four-volumes is among these patterns; an independent geometric or finite trace-conflict proof would still be needed to guarantee a safe five for all such samples.
