# Nonplanar stationary comparison graphs, even on middle-root switches

## 1. Scope

For the common-shift retained-donor subclass of cubic forward equal-width marks, recall the stationary realization: a lower-envelope cubic bank \(r_i\) and scalar rates \(C_i\) with every designated switch \(u\to v\) at \(x\) satisfying
\[
 r_u(x)=r_v(x),\qquad r_u'(x)+C_u=r_v'(x)+C_v,
\]
and an ordinary simple strict winner change. Then
\[
 p_i=r_i-(h/2)(r_i'+C_i),\qquad
 \delta_i=h C_i+(h^3/2)A_i
\]
for small positive rational \(h\), with cubic coefficient \(A_i\), gives the corresponding actual old and new bank whose aligned designated switch times persist; the identity is \(p_i(x+h)+\delta_i=r_i(x)+(h/2)(r_i'(x)+C_i)\).

One previous rational example had a three-cycle in its used stationary comparison graph. The two examples here rule out planarity as a universal explanation, and the second rules it out even when every retained base comparison is a genuine middle-root crossing of its cubic difference. A middle-root comparison is not necessarily a transition with globally earlier wins of its successor and globally later wins of its predecessor; that stronger fully-interior condition is explicitly not asserted for all the edges here.

## 2. Exact six-label complete bipartite graph

The rows of the first bank in data.json give the integer coefficients in increasing power order, followed by their integer rate. At the consecutive rational (indeed integer) times \(-4,-3,\ldots,4\), the directed genuine stationary transitions are
\[
 0\to1,\quad0\to2,\quad2\to3,\quad0\to4,\quad4\to3,\quad
 5\to1,\quad1\to3,\quad5\to2,\quad4\to5 .
\]
Each row of the bank is an actual cubic, with optional zero leading coefficient for the zero baseline. At each event the two polynomial values and the two stationary values are exactly equal; the derivative of the outgoing-minus-incoming polynomial is positive; every other polynomial value is strictly larger than the tied value. These are finite rational tests, sufficient for an ordinary actual switch on a neighborhood of the time, with no assumption on hidden switches elsewhere. The minimum derivative drop across the nine events is 4125 and the minimum outsider value gap is 14390.

The nine unordered edges are precisely the complete bipartite graph on the parts \(\{0,3,5\}\) and \(\{1,2,4\}\). Thus the stationary comparison graph already contains \(K_{3,3}\) on six labels.

## 3. A wholly middle-root nonplanar comparison graph

The second bank in data.json has eleven labels \(A,D,E,H,L,T,U,V,W,Y,[\), with exact integer polynomial coefficients and rates, and these fourteen designated genuine directed stationary comparison times:
\[
\begin{array}{c|c}
-35/39&E\to A\\
-31/39&H\to A\\
-25/39&E\to D\\
-7/13&L\to D\\
-5/13&U\to D\\
-11/39&U\to T\\
1/39&W\to E\\
5/39&W\to V\\
7/39&V\to L\\
11/39&V\to T\\
19/39&[\to H\\
23/39&[\to Y\\
25/39&Y\to T\\
35/39&W\to U
\end{array}
\]
All fourteen exact stationary comparison equalities and their outsider and derivative signs are verified directly. The minimum strict outsider gap is 524935044008375000, and the minimum derivative drop is 567772853446012500, in the displayed integer scaling.

For every directed event \(u\to v\), the leading coefficient of \(r_v\) is strictly greater than that of \(r_u\). Hence \(q=r_u-r_v\) has negative cubic leading coefficient and a simple root \(x\) at which \(q'(x)>0\). Its sign is negative immediately before \(x\) and positive immediately after \(x\); its signs at negative and positive infinity are respectively positive and negative. The intermediate value theorem forces at least one additional real root on each side of \(x\). Since the degree is three, these are all three distinct simple real roots and \(x\) is the middle one. The direct exact root isolator independently checks this fact for all fourteen comparisons. The same middle-root status will persist for the two actual banks below: their leading coefficients are unchanged and the retained ordinary crossing signs are unchanged.

The unordered comparison graph contains a \(K_{3,3}\) minor with disjoint connected branch sets
\[
 \{A,H,[,Y,T\},\quad\{D,L\},\quad\{W\}
\]
on one side and \(\{E\},\{U\},\{V\}\) on the other. Indeed the first branch set is joined by the four tree edges \(AH,H[, [Y,YT\); the second is joined by \(DL\). Across the sides use \(AE,TU,TV,DE,DU,LV,WE,WU,WV\). All these edges occur in the displayed stationary transition list. Contracting the indicated trees yields exactly \(K_{3,3}\). Thus even the actual middle-root stationary comparison graph can be nonplanar.

This does not automatically show the graph of only fully-interior marked core transitions is nonplanar. For transparency, the included exact root-cell inventory of the unguarded second bank has 133 distinct pair-root boxes, and among these fourteen designated middle-root comparisons exactly eight have both a strict global winner sample of the incoming label before the event and a strict global winner sample of the outgoing label after it. The data are reported individually in the replay output. The remaining comparisons have the required three pair-difference roots but not both global witnesses. No extrapolation to a stronger core theorem is made.

## 4. Both comparison graphs occur in true marked families

An independent private guard can turn each designated stationary boundary into one full ordinary equal-width mark. For each event \(u\to v\) at \(x\), choose a common sufficiently small rational \(e>0\) such that all base polynomial comparisons give \(v\) strictly winning throughout \((x,x+2e]\), and the intervals \([x,x+2e]\) for the events are pairwise disjoint. Such an \(e\) exists by simple switch and strict outsider signs; the replay verifies it by exact Bernstein coefficients, including the simple tied comparison's zero left endpoint.

Add the private polynomial
\[
 r_{k}=r_v+(t-x-e)(t-x-2e),\qquad C_k=C_v+e .
\]
It is strictly above its own copied base polynomial outside \([x+e,x+2e]\), and strictly below the base minimum inside that interval. As the intervals are disjoint, private guards do not interfere with any other designated run. The successor \(v\) is the strict ordinary winner on the whole interval \((x,x+e)\), with the original stationary \(u\to v\) entering switch and its own private \(v\to k\) exiting switch at \(x+e\). At the latter endpoint the stationary difference vanishes because the derivative drop equals \(e=C_k-C_v\). Thus both designated endpoints are stationary, and no guard is constrained at the unmarked other endpoint.

The complete actual equal-width old/new banks follow by the stationary formula of Section 1. Every full designated open interval and simple endpoint tie has strict margins away from the two tied neighbors; a sufficiently small positive dyadic \(h<e\) preserves the aligned intervals, so the actual old run \((x,x+e)\) is paired with \((x+h,x+e+h)\), retaining both donors. Choose \(h\) also smaller than every gap between successive designated spans, so all combined spans are disjoint.

This creates nine real marks on fifteen labels in the first case, and fourteen real marks on twenty-five labels in the second. In both cases the actual used retained-donor comparison graph contains the indicated nonplanar base graph. The result is a negative control for a proposed graph sparsity proof, not a superlinear marked-pair lower bound.

## 5. Replay

Use python check.py. Exact integer/rational comparisons validate all base stationary ties, all derivative and outsider signs, the branch-set connectivity and complete bipartite cross-edge certificate. Exact pair-root isolation verifies all claimed middle roots, and the finite strict root-cell samples distinguish the central-root condition from the actual earlier/later global winners. The checker next constructs private guards with a rational \(e\) certified at every base comparison by full Bernstein interval signs. It computes an explicit small dyadic \(h\) using full stationary-mark interval Bernstein subdivisions, evaluates the actual old and new shifted polynomial banks directly from coefficients, proves ordinary two-label endpoint switches, verifies strict ownership over every whole marked interval, and checks exact equal widths, shifts and combined-span disjointness. The supplied replay output records all independently verified counts.
