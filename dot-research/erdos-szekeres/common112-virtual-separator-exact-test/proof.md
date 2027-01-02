# Exact virtual separator test for all actual critical representative pairs

The common H-cone two-phase theory requires all source-side short witness tails in a set R and terminal-side tails in a set T with every comparison R->T H, at least one actual attaining linked witness per original critical pair-kind. A common actual middle point or full slab is unnecessary. This note gives an exact test for whether *any* such common conic-separated representative choice exists for a fixed collection of original pair-kinds. It does not claim existence universally.

Let h=(h_x,h_y), h_x>0, be the strict upper slope cutoff. Write coordinates of each actual point as (x,t) with t=h_x y-h_y x. No two x or t values coincide, because the stock has distinct abscissas and no comparison parallel to h. An original forward comparison is H iff both x,t strictly increase. All LM comparisons increase x and decrease t. Hence in every actual source-side short tail (L cup of rank witness or LM prefix of lower convex cup), the largest x is attained at its last vertex a and the largest t at its source root u. In every actual terminal-side short tail (M or LM cap), the smallest x is at its starting root w and the smallest t at its last vertex z. The exact linked witness semantics (same z for the polygon lower and upper paths, with the optional final H edge) are as in the full affine duality and marker proof.

For one actual linked witness, the allowed open rectangle of virtual separators in (x,t) is
  (x(a), x(w)) × (t(u), t(z)).
It is nonempty iff a virtual point can lie strictly above/right of every source-tail point and below/left of every terminal-tail point. This is exactly simultaneous strict H-predecessor/H-successor membership. The rectangle may be empty; an actual critical pair does not by itself imply tail separation.

Fix the whole collection of original pair-kinds whose representatives one wants to support. Define
  X*= min over all their terminal roots w of x(w),
  T*= max over all their source roots u of t(u).
Then the following are equivalent:

(i) there exist choices of one actual attaining short witness per pair-kind and common point sets R,T containing their respective tails such that all cross R->T comparisons are H;
(ii) for every pair-kind there is at least one actual attaining linked witness with x(a)<X* and t(z)>T*;
(iii) the fixed canonical subsets
  R*={p in original stock : x(p)<X*, t(p)<=T*},
  T*set={p in original stock : x(p)>=X*, t(p)>T*}
contain, respectively, both tails of at least one actual attaining witness for every pair-kind.

Proof. Any cross-H family of actual subsets has max_R x < min_T x and max_R t < min_T t; since the roots themselves occur in their tails, each source-tail last x is strictly below X*, and each terminal-tail last t strictly above T*. Thus (i) implies (ii). If (ii) holds, all points of each chosen source tail have x<=x(a)<X* and t<=t(u)<=T*, while all terminal-tail points have x>=x(w)>=X* and t>=t(z)>T*. This gives (iii). All comparisons from R* to T*set strictly increase both coordinates, because their threshold inequalities are strict on opposite sides, so (iii) implies (i). Equivalently one may choose a virtual point with x immediately below X* and t immediately above T*, using the next actual coordinate gaps; finitely many distinct values make those gaps strictly positive. No actual stock point need occupy this virtual separator. These canonical quadrants use the entire stock and maximize the eligible tail representatives at the fixed extreme-root constraints. The two bounds X*,T* are fixed from the full selected pair-kind list BEFORE any choice of representative. For a rank kind, source L-cup choices and terminal M-cap choices are independent, but for a polygon kind the true linked witness must meet both inequalities simultaneously; checking two unrelated representatives is not sufficient.

If this test succeeds for every original critical pair-kind, the exact conic two-phase, full-cap deficit, and state-splice results may be applied globally without finding a common actual central vertex or slab. The small local rank premises are automatic for these nonempty quadrants: any source LM cup within R* can append H to a terminal point, so its length <=2; any terminal LM cap within T*set ends at a point with incoming H from every R*, so its length <=2. The original L/M restricted bounds are inherited. The literal failure reasons can be distinguished: a source root itself at/after X*; a terminal root at/below T*; all its source tails run too far x; all its terminal tails fall too low t; or a true linked tradeoff when each bound is attainable separately but never together. These reasons are geometric, not a conclusion that six cut fails.

The same equivalence holds for any subset of original pair-kinds provided its extrema are recomputed solely from that subset. This can be useful for a later boundary peeling or multiple-band decomposition, but overlapping separators cannot be given separate additive budgets by this theorem.

## Exact controls

The replay enumerates all actual linked witnesses and both independent original/dual projections, computes the extrema (x and exact integer t) from the entire original critical pair-kind list, compares the simple last-vertex inequalities against explicit containment of every point of every linked witness in the two fixed quadrants, and checks the state-splice cut when the common separator test succeeds and safe levels exist. No common real slab is required. Default: 44 actual stocks, 17 full common-separator successes, including 13/40 canonical and all four phase/hybrid controls. Fourteen yield actual supported width-six cut by the state mechanism; the phase fails the direct-switch criterion despite being separated, and the b4 canonical success has no tested safe adjacent level. There are 691 missing original pair-kind occurrences across failed stocks; the mutually exclusive first-failure categories in the replay are 392 sourceRoot, 0 targetRoot, 271 sourceTail, 28 targetTail, 0 tradeoff. A zero category is not an analytic absence (in particular sourceRoot takes precedence over simultaneous targetRoot failure). This is a sufficient-model applicability census, not evidence that other geometries are impossible.

Commands: node replay.js small; node replay.js default. Both emit exact deterministic JSON.
