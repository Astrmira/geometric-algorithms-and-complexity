# Closing all interior distinct-cut doubles for a single shared row-boundary hole

This supplements the earlier geometric-boundary-spine-exchange theorem. There the same-cut case and both aligned orders for different cuts were already proved. Here a direct two-branch construction eliminates all actual orders for arbitrary interior cuts, with no assumption about plateau widths, complementary saturation, or local matching.

## Definitions and hypothesis

Use exact global first-edge cup/cap ranks U(i,j), C(i,j), and outgoing Ferrers ideals in [p]×[q], for ordinary strict GP x-ordered points. For i<j the rank cell belongs to D_i minus D_j; hence proper inclusion forces the larger ideal earlier. If consecutive edges have nondecreasing U, their actual turn must be cap. Nondecreasing C similarly forces cup.

An interior type E has width<p,height<q, padded E_q=0. Define W_E=(p,E_1+1,...,E_{q−1}+1) and A_i(E)=W_E[1..i]+E[i+1..q], for i from q to 0. The row path is a real q-cap whenever all its labels are occupied: its edge removing row i has U range [E_i+1,W_{E,i}], and adjacent ranges are nondecreasing. Transpose gives the p-cup (column path). A double means both actual labels E and W_E occur.

Assume every full-width-only row-boundary type (first row p, last row 0) is occupied except a single type A. Assume all full-height-only column-boundary types are occupied (or only the two complete column paths below). Suppose E,F are doubles sharing this row vacancy at distinct cuts j<k, so A=A_j(E)=A_k(F), 1≤j<k≤q−1. Set e=E_j, f=F_k. The equalities give
E_i=A_{i+1}−1 for i<j, E_j=e∈[A_{j+1},A_j−1], E_i=A_i for i>j;
F_i=A_{i+1}−1 for i<k, F_k=f∈[A_{k+1},A_k−1], F_i=A_i for i>k.

Let B_E=A_{j+1}(E), C_E=A_{j−1}(E), B_F=A_{k+1}(F), C_F=A_{k−1}(F). The B labels are A with their respective row just below the cut enlarged to e+1 or f+1. The C labels are A with their respective cut row reduced to e or f. Both B labels strictly contain both C labels. The B pair is incomparable, and so is the C pair.

We do not need to know the actual order within either pair. Since B_F strictly contains C_E, their edge exists with B_F earlier than C_E. Its rank lies in one of exactly two strips: LOW (row k+1, U∈[A_{k+1}+1,f+1]) and HIGH (row j, U∈[e+1,A_j]). These are disjoint in U because f+1≤A_k≤A_{j+1}≤e. We give an unconditional route for each branch, eliminating all orders when both cuts are interior.

## Theorem 1: the LOW cross-edge branch

If the actual edge B_F→C_E is LOW and j≥2, a forbidden convex p+q-gon exists. The cut k may equal q−1.

Proof. We construct a different route for F, not the preceding two-step detour. Start with its original canonical row prefix from W_F to B_F (cut k+1). If nonempty, its last edge has U≤A_{k+1}+1. Then take the actual LOW edge B_F→C_E; its U is at least A_{k+1}+1 and at most f+1.

From C_E go to A_{j−1}(F) by changing one COMPLETE row difference at a time, in order k,k−1,...,j. These are actual embedded Ferrers ideals throughout: E≥F, and removing a lower row to its F value before upper rows preserves nonincreasing row widths. Rows above j and below k already agree. The precise U ranges are
* row k: [f+1,A_k];
* row i for j<i<k: [A_{i+1},A_i];
* row j: [A_{j+1},e].
Each interval is nonempty by the defining support equations. Consecutive maximum endpoints agree with or are less than the next minimum endpoint. The first interval begins at f+1, so the LOW cross edge joins to this chain in a cap turn.

Every intermediate type is a subset of C_E, which is strictly below A, hence none equals A. Because j≥2 and the last row is untouched, their first row remains p and last row remains zero. Therefore each is an actual occupied row-boundary label. They are distinct by the strictly positive row differences, and occur in the required order.

The last edge of this new chain has U≤e≤A_j−1. The following original F suffix from A_{j−1}(F) has first U≥F_{j−1}+1=A_j (if j≥2), so the suffix joins correctly. The cap uses exactly
(q−k−1)+1+(k−j+1)+(j−1)=q
edges. All labels form one strictly x-increasing path, so none can repeat. The original complete p-cup from W_F to F shares its endpoints and gives p+q strictly convex vertices. QED.

At the exceptional top cut j=1, every new type after C_E=E is an interior type rather than a row-boundary type. The SAME proof still works if those intermediate inner labels happen to be occupied; their absence is the genuine remaining obstruction, not a rank-turn gap.

## Theorem 2: the HIGH cross-edge branch

If the actual edge B_F→C_E is HIGH and k≤q−2, a forbidden convex p+q-gon exists. The cut j may equal 1.

Proof. Begin with the original E canonical prefix from W_E to A_{k+1}(E). From there go to B_F by removing one complete row difference at a time from row k+1 down to row j+1. The former type contains the latter, by the support equations, and the bottom-up alterations are all ideals. Their U ranges are
* row k+1: [f+2,A_k+1];
* row i for j+1<i≤k: [A_i+1,A_{i−1}+1];
* row j+1: [A_{j+1}+1,e+1].
All nonempty, and maxima/minima between adjacent intervals are ordered. The preceding original E prefix edge, if present, has U≤A_{k+1}+1≤f+2, so its join is a cap turn.

Every new intermediate contains B_F, which strictly contains A; therefore none is the missing type. Because k≤q−2 and row 1 is unchanged (j+1≥2), each intermediate is full-width-only and actually present. Each row alteration is strict so the chain is distinct and ordered.

Take the HIGH cross edge B_F→C_E, with U between e+1 and A_j. The new chain ends with U≤e+1, so the turn at B_F is cap. The original E suffix from C_E has next U≥A_j if present, safe as well. This gives exactly
(q−k−1)+(k−j+1)+1+(j−1)=q
cap edges from W_E to E, and the complete column cup supplies the forbidden p+q-gon. QED.

At the exceptional bottom cut k=q−1 the new intermediates can be full-height/full-width outer types. The same rank/path proof remains valid if those specific labels are occupied. It is their possible absence that prevents a general boundary assertion.

## Corollaries and residual

Under the stated sole row-hole and complete column-path assumptions, there cannot be two distinct doubles whose cuts both belong to [2,q−2], regardless of the actual crossed or aligned x orders. Same-cut pairs were already excluded for all cuts by the preceding theorem. The direct LOW/HIGH branch proof does not require aligned or crossed order. The two previously unresolved crossed orders are covered when both cuts are internal; aligned orders retain their earlier boundary proof. All row interval inequalities here allow arbitrary width descents in A and arbitrary free e,f: no constant plateau or rank-saturation/identity hypothesis is used.

The transposed column-hole result follows by interchanging cup/cap. Together with the earlier aligned and crossed two-step detours, the only different-cut cases left have LOW at j=1 (crossed order B_E before B_F, C_F before C_E) or HIGH at k=q−1 (crossed order B_F before B_E, C_E before C_F) and may lack required inner or outer intermediates. A missing inner label can still have its corresponding outer preimage occupied, or conversely; it is NOT automatically a free raw deletion word. The following section resolves the remaining boundary cases for counting by charging a truly missing middle word; the full raw deletion Hall conjecture is a separate obligation.

## 4. Both boundary branches force a truly missing middle word

The remaining boundary cases have a useful stronger replacement conclusion. Assume the complete row boundary except A and complete column boundary, and let E,F be two doubles supporting A at distinct cuts j<k. Then either the preceding immediate contradiction applies, or there is an interior G strictly between F and E (by inclusion) for which NEITHER G nor W_G is occupied. We prove this for both residual crossed branches.

Consider a fixed descending saturated inclusion chain from E to F, changing one cell at a time, finishing the rows in order k,k−1,...,j. Within each row remove the rightmost remaining cell until the F width is reached; all states are valid ideals. Every row j..k changes by a positive amount. Every strict intermediate type G on this chain fails to support A at ANY possible cut h:
* if h<j, support would require G_j=A_j, but G_j≤e<A_j;
* if h=j, its tail must agree with A, but row k has already decreased;
* if h>j, support would require G_j=A_{j+1}−1=F_j, whereas the chain changes row j last, reaching that value only at the final endpoint F.
Hence all strict intermediates have their complete canonical row and column boundary spines (no missing A). In particular none can itself be a double in a no-(p+q) stock.

If we suppose that none of these intermediates is a truly missing middle word, then each has exactly one occupied preimage, inner or outer. For two consecutive strict intermediates G⊂H (one added cell), it is impossible to have W_G and H occupied: the row/column hybrid spines switch between their respective intact canonical spines at the changed cell, so the earlier adjacent cross-splice theorem gives an actual p+q-gon. Thus along the ascending chain of intermediates the selections must be inner-only followed by outer-only, with either block possibly empty. In particular if the largest strict intermediate is inner, ALL strict intermediates are inner; if the smallest strict intermediate is outer, ALL are outer.

### Boundary LOW branch, j=1

Only the crossed order with C_F before E=C_E remains (the other actual orders were excluded by the earlier exchange theorem or an immediate HIGH/LOW route). Suppose no strict intermediate of the specified chain is missing both preimages. Let G be its largest strict intermediate, obtained from E by removing just the rightmost cell in row k (so G_k=A_k−1). We show it must be inner.

Choose the canonical support type F' at cut k whose free value is f'=A_k−1 (all other coordinates as F). Its C_F'=A_{k−1}(F') is a row-boundary label, contains C_F (possibly equal), and is distinct from A. Thus C_F' precedes E, using the crossed-order hypothesis.

Assume W_G is occupied. Take G's original row prefix to A_{k+1}(G), then remove rows k+1,k,...,j+1 to reach C_F', bottom to top. This is a chain of actual occupied row-boundary intermediates: the initial label may be W_G if k=q−1, which is assumed occupied; after the first step its last row is zero when necessary, and its first row remains p throughout. None equals A: before row k is removed, the enlarged row j+1 (or k if adjacent) is still above A, and after row k is removed it is strictly below A in that row.

The first row k+1 change has U range [A_{k+1}+1,A_k], because G_k=A_k−1. The next row k change has U range beginning at A_k (since C_F' there equals A_k−1) and ending at E_{k−1}+1. Subsequent rows k−1,...,j+1 have the usual intervals [A_i+1,E_{i−1}+1]. These are consecutive nondecreasing bounds; when k=j+1 the row-k interval is the last and ends at e+1. The preceding original prefix has U maximum A_{k+1}+1. The final edge in the new chain has U≤e+1. Follow the actual C_F'→E edge, which removes only the top-row strip [e+1,A_j] (and so has U≥e+1). This is a cap turn. The total length is q−k−1+(k−j+1)+1=q since j=1. Its actual p-cup from W_G to E is the adjacent one-cell column hybrid, all column-boundary types being present. Contradiction.

Thus G has its inner label, not its outer. By the monotone intermediate argument all strict intermediates of the chain have their inner labels. In particular the formerly possibly absent complete-row intermediates in the LOW route of Theorem 1 are present (they are states of this same unit-cell chain). That route gives a forbidden polygon for F, contradiction. Hence there is a truly missing middle word strictly between F and E. QED.

### Boundary HIGH branch, k=q−1

Here the only residual crossed order has B_F=W_F before B_E. Suppose no strict intermediate of the chain is missing both preimages. Let G be its smallest strict intermediate, obtained from F by adding one cell to row j (so G_j=A_{j+1}). We show it must be outer.

Choose the support E' at cut j whose free value e'=A_{j+1} is minimal. Its B_E'=A_{j+1}(E') is a present row-boundary label, contained in B_E, possibly equal; therefore B_F precedes B_E'. Assume inner G is occupied.

Take B_F→B_E', which removes only the external lowest strip in row k+1, so its U∈[A_{k+1}+1,f+1]. From B_E' remove rows k,k−1,...,j to reach A_{j−1}(G). Strict intermediates all have first row p (except final G when j=1) and last row zero. None equals A: before removing the extra row j+1 strip it is still above A there; once that row is removed, at least row k (or the same row when adjacent) is already below A. Thus all required labels are occupied.

The rank intervals on this chain are [f+1,A_k] in row k if k>j+1; [A_{i+1},A_i] for j+1<i<k; [A_{j+2},A_{j+1}+1] for row j+1 when j+1<k; and [A_{j+1}+1,A_j] in row j. When k=j+1 the combined row-k interval is [f+1,A_k+1]. In every case adjacent intervals are nondecreasing. The first one starts at f+1, so it follows B_F→B_E' by cap; the last one ends at A_j, so it joins the original G suffix starting at A_{j−1}(G) (if nonempty, minimum U≥G_{j−1}+1=A_j). Because k=q−1, the cap length from W_F=B_F is 1+(k−j+1)+(j−1)=q. The adjacent one-cell column hybrid W_F→G supplies the p-cup, contradiction.

Thus G is outer. By the monotone intermediate argument all strict intermediates of the inclusion chain have their outer preimages. The formerly possibly absent fullboth intermediate labels in the HIGH route of Theorem 2 are exactly W_H for appropriate complete-row states H of this same inner unit-cell chain (shift the row indices by one). All are therefore present. That route gives a forbidden polygon for E, contradiction. Hence a truly missing middle word occurs strictly between F and E. QED.

## 5. Complete counting closure for exactly one absent boundary type

Let L=p+q−2, with p,q≥2, and suppose a real no-convex-(p+q) stock occupies the entire column boundary and all except ONE type A of the row boundary. No saturation/complementarity assumption is made on any induced pool.

The rank-word output inventory of length L (grades p−2,p−1,p) consists of the column and row boundary types with one preimage each, and middle words with two possible preimages (E,W_E). Every actual double must support A: otherwise both its complete canonical row and column spines give a forbidden polygon. The support family for A is a total strict inclusion chain across its different cuts; the formulas at the start show E⊃F for any smaller cut j<k, and within a cut it is ordered by the free value. Same-cut distinct doubles are impossible by the earlier theorem. For consecutive doubles in the support chain, any aligned order or internal crossed branch is already impossible; both residual boundary branches now force a truly missing middle word strictly between them.

These open inclusion intervals between consecutive doubles are pairwise disjoint. If there are d doubles, there must therefore be at least d−1 distinct missing middle words (when d≥1). Write m for the total number of missing middle words. The exact occupied-type count is
binom(L,p−2)+binom(L,p−1)+binom(L,p) − 1 + d − m.
Since d−m≤1, this is at most the conjectured ETV number for d=2 deletions. For d=0 the same inequality is immediate. Transposition gives the symmetric sole column-hole result. If neither boundary has a hole, no double is possible by the canonical spines and the same count follows.

This is a genuine count closure for the stated *entire single-boundary-hole census*, including arbitrary missing middle words, not only a fixed stock or a plateau. It remains separate from the general ETV problem (multiple boundary holes) and from the stronger per-label raw deletion-subsequence Hall conjecture: a missing middle somewhere in an inclusion interval need not be directly in either duplicate's deletion deck.
