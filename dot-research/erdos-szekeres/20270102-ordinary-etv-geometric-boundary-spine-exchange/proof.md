# Actual rank-spine exchange for a shared boundary vacancy

## Scope and notation

Ordinary distinct points in strict general position, sorted by x. Let each exact outgoing cup and cap first-edge length be U(i,j), C(i,j), counted in edges. Their down-closed Ferrers ideal D_i is the union of rectangles [U(i,j)]×[C(i,j)] over all j>i. All D_i are contained in [p]×[q]. Row widths, from row 1 upward in cap rank, form a nonincreasing tuple D=(D_1,...,D_q). For every i<j the cell (U(i,j),C(i,j)) lies in D_i minus D_j: were it in D_j, its witnessing next edge would extend either a cup or a cap beyond the exact first-edge length of i→j. Consequently all types are distinct; a proper inclusion forces the larger type earlier. If the U rank of a first edge is at most that of the next edge, the actual turn must be cap (a cup would strictly decrease U along the two edges). Dually nondecreasing C forces cup. These are implications about actual geometry, not just a formal type walk.

This note addresses d=2 rank-word deletion Hall, i.e. forbidden convex p+q vertices, with p,q≥2. The total word length is p+q; desired output length is p+q−2. For an interior E⊆[p−1]×[q−1] pad E_q=0, and define `W_E=(p,E_1+1,...,E_{q−1}+1)`. Erasing first and last boundary-word letters produces the same middle word from E and W_E. If both actual types are occupied call this pair a double. Its canonical row path uses each A_j(E)=(W_E[1..j],E[j+1..q]) for j=q,q−1,...,0. Successive edge U ranks lie in [E_j+1,W_{E,j}], C=j. All differences are nonempty, and W_{E,j}=E_{j−1}+1 for j≥2 ensures the cap turns. The column path is its transposition and gives a p-edge cup. Both paths together have p+q vertices (two strict monotone opposite chains between the same endpoints); if all path types are occupied, the forbidden polygon exists. Row and column intermediate types are full width only and full height only respectively.

We prove several local exchange theorems in this model, independently of the previous two-color sector results. No theorem below claims the general Hall conjecture.

## Theorem 1: several doubles supported by the SAME row vacancy at the SAME cut

Let E,F be distinct interior types which differ only in row v, 1≤v≤q−1, with E_v=s<F_v=t. Assume E,W_E,F,W_F are all occupied. Assume both canonical column paths are entirely occupied, and every row-path type other than the common A=A_v(E)=A_v(F) is occupied. Then there are actual p+q strictly convex vertices, whether A itself is present or absent. In particular one absent row type at a fixed cut cannot be the sole obstruction for two doubles.

Set B_E=A_{v+1}(E), B_F=A_{v+1}(F), C_E=A_{v−1}(E), C_F=A_{v−1}(F). These are all present, including when they are an endpoint. There are strict inclusions B_F⊃B_E⊃C_F⊃C_E, so this is their actual x order. B_F→B_E has U in [s+2,t+1]; C_F→C_E has U in [s+1,t]. The connecting actual edge B_E→C_F has its rank cell in one of exactly two row intervals:
* row v+1, U∈[E_{v+1}+1,s+1] (low);
* row v, U∈[t+1,W_{E,v}] (high).

Here E_{v+1} is zero if v=q−1. The previous canonical edge into any B has maximum U=E_{v+1}+1, if it exists, and the next canonical edge out of either C has minimum U=W_{E,v}, if it exists. If the connecting edge is low, replace the missing E step pair by B_E,C_F,C_E. If it is high, replace the missing F step pair by B_F,B_E,C_F. In the first case the U ranks on the detour are nondecreasing, since low≤s+1 and the last interval begins at s+1; in the second case the first interval ends at t+1 and high≥t+1. The preceding and following canonical turns are also nondecreasing by the displayed ranges. No additional endpoint turn is needed when v=1 or q−1. Hence one actual complete q-edge cap is restored, and its existing column cup gives the forbidden polygon. QED.

This applies to arbitrary separation t−s, not only adjacent types. Transposing every ideal and interchanging cup/cap gives the column theorem.

## Theorem 2: two distinct cuts, aligned actual order

Let E,F be doubles sharing a row-path type A=A_j(E)=A_k(F), with 1≤j<k≤q−1. Assume both full column paths, and all row-path types except A, are occupied. Write e=E_j and f=F_k. Necessarily
E_i=A_{i+1}−1 for i<j, E_j=e∈[A_{j+1},A_j−1], E_i=A_i for i>j;
and analogously for F at cut k with f∈[A_{k+1},A_k−1].
Thus E⊇F. Define B_E=A_{j+1}(E), C_E=A_{j−1}(E), B_F=A_{k+1}(F), C_F=A_{k−1}(F). B_X is A with row immediately below the cut enlarged to x+1; C_X is A with its cut row reduced to x. The two B types are incomparable, as are the two C types, but every B strictly contains every C. They therefore occur in x order with both B labels before both C labels.

If the order of B_E,B_F is the same as that of C_E,C_F (aligned), one actual forbidden polygon must exist.

Proof. If B_E precedes B_F and C_E precedes C_F, edge B_E→B_F has U∈[A_{j+1}+1,e+1]. Edge C_E→C_F has U∈[f+1,A_k]. Edge B_F→C_E has its U either in [e+1,A_j] (row j), or in [A_{k+1}+1,f+1] (row k+1). In the first case detour B_E,B_F,C_E on the E row path; in the second B_F,C_E,C_F on the F row path. The incoming U maximum is respectively A_{j+1}+1 or A_{k+1}+1, and outgoing U minimum A_j or A_k. All turns are therefore caps and the appropriate q-edge chain is restored.

If B_F precedes B_E and C_F precedes C_E, edge B_F→B_E has U∈[A_{k+1}+1,f+1], edge C_F→C_E has U∈[e+1,A_j], and B_E→C_F has U either in [f+1,A_k] or in [A_{j+1}+1,e+1]. For k=j+1 these intervals are adjacent portions of the same difference row, rather than different rows; this does not change the argument. If in the first interval use the F detour B_F,B_E,C_F, otherwise the E detour B_E,C_F,C_E. The incoming and outgoing turns again follow from the displayed bounds, including at endpoint cuts. The complete column cup closes the polygon. QED.

For the two crossed orders the proof does not assert a restored cap: the two cross edges can take rank branches that defeat both specified detours. This precise missing case matters for multi-hole Hall.

## Theorem 3: cross-splice of adjacent interiors, and rook-strip extension

Let G⊆F be two interior ideals, where F minus G is a rook strip (at most one additional cell in every row and column). This includes the single-cell adjacent case. Assume W_G and F occur as actual labels. Form all hybrid row types R_j=W_G[1..j]+F[j+1..q], and similarly all hybrid column types by transposition (transpose of W_G is W_{G^transpose} in the exchanged rectangle). If all their labels are present, then the stock contains a real p+q-gon.

Indeed F_i≤G_{i−1} for i≥2. If the inequality failed, nonincreasing row widths and the at-most-one added cell per row would require adding the same column to two adjacent rows, contrary to rook-strip. Also F_1≤p−1. Thus every hybrid is an ideal, and W_G,i≥F_i+1 in every row. The U interval on R_i→R_{i−1} is [F_i+1,W_G,i]; by G⊆F, its upper endpoint W_G,i=G_{i−1}+1 is at most F_{i−1}+1. All cap turns follow, and the transposed argument gives the full p-edge cup. QED.

In the adjacent case F=G plus cell (u,v), the row hybrids coincide with G's row path for j≥v and F's row path for j≤v, sharing the type at j=v. (W_G and W_F first differ in row v+1.) The column hybrids similarly splice exactly at cut u. Hence both full paths can be assembled from a switch of the two canonical path inventories, even if neither original double is occupied and only W_G and F are. In particular, when both associated boundary spines are available, one cannot select an outer G type and an adjacent larger inner F type. This is an actual exchange constraint between outer/inner choices, stronger than merely counting empty boundary slots.

## Limits and next problem

These results remove several ways that one vacancy could be overcharged by distinct collisions and describe forbidden adjacent outer-to-inner transitions. They do not treat arbitrary missing path types, crossed orders in Theorem 2, or multiple interacting vacancies on a nonadjacent chain. The proposed universal raw deletion-deck Hall statement remains open; even assigning one distinct boundary vacancy per collision would need a further bridge to the original per-word subsequence choices. The controls below test exact rank intervals and turns; full physical cup-cap stocks intentionally do not satisfy the forbidden-polygon hypothesis, so their selected artificial unavailable path types test the detour implications rather than provide counterexamples to the theorem.
