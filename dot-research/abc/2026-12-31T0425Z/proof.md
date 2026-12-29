# C7 seven-element cyclic roster on arbitrary three lines: at most 46, and genuine skew example with 23

Consider 21 distinct sites, seven on each of three arbitrary lines in Euclidean R³, and the literal cyclic Latin requests C=4(A+B) modulo 7. Each requested triple must be selected by its own genuine ordinary ball, containing precisely those three sites. The earlier main chapter 07-rosters.tex upper 40 covers directions spanning at most two dimensions; the earlier concurrent-line theorem gives sharp cyclic maximum 21 for lines through a common point, irrespective of independent directions. The following extends the noncompletion statement to ANY three lines, including independent-direction pairwise skew lines.

**Theorem.** At most 46 of the 49 cyclic triples can be simultaneously represented on any three lines. Conversely there is an explicit rational configuration of three pairwise skew mutually perpendicular-direction lines with 23 of the cyclic triples, strictly realized by rational-center ordinary balls of positive rational squared radii. Thus the concurrent bound 21 does not extend without concurrency. Neither result asserts any sharp maximum for arbitrary skew lines or for unrestricted 3D sites. The known 48 free-site construction and open 49 question remain unchanged.

## 1. Reduction of an independent-direction triple to a one-track/two-track/two-track ordered table

If the three line directions span a space of dimension at most two, use the main chapter's upper 40 for any Latin roster. Assume the three directions are independent; write the lines as p_g+t u_g for g=A,B,C, with u_g nonzero. There are unique finite points b on B and c on C such that

\[
 c-b=\lambda u_A,
\]

for a unique real scalar λ: solve the linear system in the three coordinates along u_A,u_B,u_C. If λ=0 the B and C lines meet. They then have a common affine intercept at the meeting point. Each alone has at most two singleton interval tracks, as recalled below, and the projection onto their label pairs has at most 4q-4=24 choices (initial at most four and each of at most 2(q-2) track switches introduces at most two pairs; the one-track/fewer-label cases have no larger bound). Since requests form a linear family, this gives at most 24 requests and is more than enough. Otherwise orient u_A so λ>0.

Write the ball center as z and its squared radius as R. Define the actual sphere power with inside-positive convention

\[
 P(x)=R-\|x-z\|^2.
\]

Any finite exact ball trace with weak signs can be made strict by slightly changing the radius in the appropriate direction, since the opposite signs have a strictly positive finite gap. Thus all selected sites have P>0 and all others P<0.

Let B_B=P(b), B_C=P(c), and s_A=2z\cdot u_A. By subtracting squared powers we obtain the exact relation

\[
 B_C=B_B+\lambda s_A+\|b\|^2-\|c\|^2.
\]

For a selected label on line A, that site must be strictly the nearest of the seven A sites to the ball center. The projected center coordinate along A must lie in the open nearest-neighbor interval of that label. Therefore its allowed s_A values lie in one ordered track of seven pairwise disjoint intervals, ordered by the physical line coordinate oriented as above. This conclusion is independent of the other groups and ball radius.

For each of lines B and C use its anchor b or c as signed-coordinate origin. On g with actual anchor a_g and site p_i=a_g+t_i u_g, its power equals

\[
 P(p_i)=B_g+S_g t_i-\|u_g\|^2 t_i^2,
\qquad S_g=2(z-a_g)\cdot u_g .
\]

For an individual singleton label i, its possible intercept values B_g when S_g is arbitrary form an open interval, the projection of a strict linear-inequality region in (B_g,S_g). At any fixed intercept, at most one label with positive t_i is selectable, since among positive coordinates only the unique smallest threshold (||u_g||² t_i²-B_g)/t_i can be singled out. At most one negative label is selectable similarly, by the largest threshold over negative coordinates. If a label has t_i=0 it is selectable only when B_g>0, and then excludes all other singleton choices. Thus each group has at most two tracks of pairwise disjoint open intervals (positive and negative labels ordered by the intercept B_g, a possible zero label can be assigned to either track). We only need this relaxation and do not require all slope/intercept combinations to be physically compatible. If at least 47 requests survive, all seven labels in every group are used (each occurs in seven requests), so their singleton intervals are nonempty.

For two retained requests with A label increasing in its single track and B label increasing in one of its two tracks, the corresponding s_A and B_B strictly increase between the two witnesses, even though witnesses have unrelated radii and centers. The exact relation above forces B_C to increase strictly. Hence if their C labels are in one C track, the C label cannot decrease. This is a necessary condition, with strict interval separation, regardless of whether B and C are skew, perpendicular, or share any extra structure. It is the one-track/two-track/two-track monotonicity condition audited below.

## 2. Exact combinatorial upper: this condition alone needs at least three deletions

Relabel C by 2C mod 7 so the cyclic equation is C'=A+B mod 7. A simultaneous nonzero multiplier and independent translations of A and B, with the consequent sum translation of C', preserve the whole cyclic table. Normalize the first two labels in the A order to 0,1; there are 5!=120 remaining A orders. Normalize the first label of the larger B track to 0 by the independent B translation. Place the larger B track first, with size s=4,5,6,7 (s=7 means a single nonempty track); the two tracks' internal orders are arbitrary. Thus there are 4*6!=2880 B layouts. These normalizations lose no possibility; the A/B order is arbitrary and all C two-track layouts will be considered. Labels of C' are not independently relabelled. The 345,600 normalized pairs of A/B layouts are exhausted.

For one pair of layouts, compare every pair of cells (i,j), (k,l) where A order i<k and j<l in one B track. Write their C' labels as x=i+j and y=k+l modulo 7. If x≠y and both cells are retained, the following is compulsory: if x,y are put into the same C' track, x must precede y. Record the directed constraint x→y and the underlying pair of cells. Equal symbols need no constraint.

For fixed distinct x,y the comparison graph is bipartite on the seven individual cells containing x and the seven containing y: indexing these cells by A labels is unique, because their column is determined from the cyclic sum. Compute its maximum matching m_xy by ordinary augmenting paths. If m_xy≥3, deleting at most two arbitrary cells cannot erase every comparison x→y; at least one disjoint comparison survives. Form the robust digraph D of all such directed arcs. Any possible two-track partition of C' must have acyclic induced digraph inside each track, and each track's order must be a topological order of that induced D. If D has a mutual-arc triangle, such a partition is impossible; otherwise test all subsets containing label 0 (exchange of two tracks permits this normalization), including all seven labels in one track. This is a necessary test even when the same two erased cells eliminate comparisons in multiple different arcs.

For every retained partition, enumerate every topological order of each induced robust graph (not only one chosen order). For each pair of C' orders, return to the FULL original comparison list. A comparison whose two C' labels lie in the same track but whose required order is reversed gives an undirected edge between its two physical cells; at least one endpoint must be deleted. Thus satisfying all monotonicity conditions by at most two deletions is exactly the existence of a vertex cover of size at most two of this finite violation graph. The replay checks it by selecting any uncovered edge and recursively branching on deleting either endpoint, to depth at most two. Isolated cells can be ignored and redundant branch choices do not remove any solution. This check is both necessary and sufficient for the ordered-table relaxation; no relative metric, interval width, or rank condition was added.

The literal deterministic native Node replay (replay-upper46.js) returns 51,078 A/B layouts that pass the robust-D partition test, 161,231 C' partitions, and 1,116,687 pairs of topological C' orders. In all 1,116,687 cases the size-two vertex-cover search fails. The other 294,522 A/B layouts are already excluded by robust D. Hence every ordered-table realization of the cyclic q=7 full table loses at least three requests. By Section 1 every physical three-line ball realization loses at least three. This proves the upper 46.

The replay operates only on 7-bit masks, small finite integer indices and adjacency; no floating coefficients, geometry approximation, heuristic pruning, or time cutoff. Matching, two-track partition and final deletion tests are covered separately above. All numerical count fields are exact integers within native safe integer range.

## 3. Rational actual skew positive lower

The file skew23-witness.json gives the literal three direction-orthogonal lines

\[
 A=(x,0,0),\quad B=(0,y,7/2^{22}),\quad
 C=(9/2^{22},1/2^{20},z),
\]

with the seven signed coordinates in each group listed in field-label order. Nonzero three offsets ensure the three lines are pairwise skew. Every listed ball center is an explicit rational point, and R is an explicit positive rational squared radius. The 23 requested triples are distinct and satisfy the original equation C=4(A+B) mod 7. Some witnesses are very far away compared to the tiny line gaps; this does NOT contradict the previously proved robust-margin transfer under bounded centers. We make no bounded-center claim.

Independent replay-skew23.py reads the literal witness file, reconstructs all 21 actual distinct physical sites, performs all 23*21=483 exact rational signed squared-distance comparisons, and checks strict positivity for all inside and all outside signs. Its exact minimum signed slack is 912252809969/36028797018963968 (>0). Every radius² is positive. No linear classifier free-height model is used. The coordinates were found numerically, but the exported witnesses and the acceptance test are exact rational arithmetic; the search is not evidence for completeness or optimality. This proves a genuine skew physical improvement 23>21.

## Scope

The new finite theorem closes the full-49 question **on the union of arbitrary three lines**, not the unrestricted 21-point question, not arbitrary nonlinear support, not an arbitrary Latin table (the geometric reduction is for every linear request family, but the finite combinatorial exclusion uses the cyclic sum). It also separates the concurrent and skew lower constructions; the bound 46 is not a claim of sharpness.
