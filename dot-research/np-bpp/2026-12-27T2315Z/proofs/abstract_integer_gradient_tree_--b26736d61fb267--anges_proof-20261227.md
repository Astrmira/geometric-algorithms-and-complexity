# Integer gradient optimization on trees: nested interval sublevels, coarea-variation bound, exact segment DP independent of numeric potential widths

Pure abstract deterministic optimization. This handles genuinely NONCONVEX plateau Boolean-window edge penalties on trees, without the previous global gauge convex/concave condition. Exact time polynomial in total numerical cost variation/weights and binary potential data, hence bit-polynomial for unweighted or polynomial-numeric-weight objectives. Arbitrary binary-large weights are not claimed exact bit-polynomial (path covering-subset identity gives a boundary).

## 1. Model and hard domains

Actual potential graph a tree (or forest, solve components independently), rooted arbitrarily. Integer potential at vertex v has finite hard box [L_v,U_v] (fixed vertex included by equality). For each tree edge parent v, child c, combine all HARD difference bounds to one nonempty integer interval I_e=[a_e,b_e] on d=φ_c−φ_v (reflect signs as necessary). No extra hard edges between tree vertices outside this tree. If any hard interval or box empty, infeasible. Numeric bounds binary encoded, widths need not polynomial.

Vertex unary h_v(t) arbitrary nonnegative integer-valued piecewise-constant function on its box, supplied finite constant segments (weighted Boolean windows permitted). Pair edge cost f_e(d) nonnegative integer-valued piecewise-constant on its hard interval, supplied finite segments, with special **quasiconvex** property: every nonempty integer sublevel set is a single consecutive interval. Equivalently all sublevels nested intervals, not necessarily discrete convex. Subtract each edge's minimum as known constant; normalized edge min0, max w_e≥0. Then J_{e,j}={d∈I_e:f_e(d)≤j} is nonempty interval for j≥0, nested in j; for j≥w_e equals I_e. A single weighted Boolean unit-window penalty f_e=w 1[d∉J] with J=I_e∩{t,t+1} nonempty satisfies this property even with long both-side flat tails, typically neither convex nor concave. If J empty, cost constant w subtract it and normalized f=0 on all I. Aggregate multiple windows only allowed if actual aggregate sublevels still intervals; no generic such claim. Costs can also be integer-valued finite piecewise-affine with polynomial numerical cap, converted to constant segments by integer threshold crossing, no need enumerate numeric width.

For subtree rooted at v, define F_v(t) exact min normalized subtree cost conditioned on φ_v=t, finite only when HARD constraints of subtree feasible. Because all soft costs finite on respective hard domains, this feasible label domain is a consecutive integer interval (possibly empty). Proof inductively: leaf box interval; child c feasible interval D_c maps back via edge d∈I to parent interval D_c−I (Minkowski difference); intersect all these with own box. Integer intervals sums/differences attain every integer therein, so exact. If subtree interval empty, report actual hard infeasibility. All subsequent value function representations separately track this interval, never treat infeasible exterior as achievable.

For child edge define message
G_e(t)=min_{s∈D_c, s−t∈I_e} (F_c(s)+f_e(s−t)),
finite on its parent-feasible interval. At vertex
F_v(t)=h_v(t)+Σ_{children e} G_e(t)
on intersection of its box and all message domains. Ordinary exact tree DP; key is bound on numerical number of segments.

## 2. Nested interval sublevels and component bound under edge message

For function f finite on integer interval D and cap M_f≥max feasible cost, let S_{f,k}={t∈D:f(t)≤k}; empty for k<0, full D for k≥M_f. Components of subset of integers mean maximal consecutive intervals, with adjacency difference1.

For child function F=F_c, edge cost f_e min0 max w, J_j its nested desired sublevel interval. Exact message sublevel identity:
S_{G,k} = union over j=0,...,min(k,w) of (S_{F,k−j} − J_j)
for k≥0, empty for negative. Here X−Y={x−y:x∈X,y∈Y}. If message ≤k, choose j equal actual integer edge cost for some minimizing child, giving membership. Conversely membership supplies child and difference with total cost≤k. In special unit-window case only two distinct sublevel intervals matter: j=0 good window J, j=w hard interval I, so S_G,k=(S_F,k−J)∪(S_F,k−w−I).

Claim comp(S_G,k)≤comp(S_F,k) for EVERY k. Base subset at j=0 is S_F,k−J_0, a dilation by nonempty integer interval; each component of S_F,k maps to interval, so component count cannot increase. For any j≥1, every component C of S_F,k−j is interval contained in S_F,k. Its expansion C−J_j is interval containing the nonempty subinterval C−J_0 since J_0⊂J_j, and C−J_0 lies in base subset. Thus each newly added interval intersects base union, never creates a new connected component; it may merge components. If base empty then S_F,k empty => all lower sublevels empty. This proves claim for all k, including costs plateau, no derivative/convexity assumption. This intersection argument is why arbitrary noninterval edge sublevels are not covered.

## 3. Discrete coarea variation bound independent of potential ranges

For nonnegative integer-valued f finite on nonempty finite integer interval D and integer cap M≥max_D f, define artificial EXTENSION \bar f on all integer labels equal f on D and M outside. This is only an analytic device, not feasible exterior. Define
TV_M(f)=Σ_{t∈Z} | \bar f(t+1)−\bar f(t)|,
finite because exterior constant. Then exact discrete coarea identity
TV_M(f)=2 Σ_{k=0}^{M−1} comp(S_{f,k}).
For any two integer values their absolute difference counts thresholds k where associated sublevel indicators differ. For each k<M, exterior cap means sublevel finite bounded subset of integers and each connected interval contributes exactly two indicator transitions. Sum. If M=0, empty sum and zero variation, while feasible domain interval still tracked.

For edge message normalized max weight w, choose cap M+w when child cap M. For k<M the component bound gives no increase. For M≤k<M+w, S_F,k is entire feasible CHILD interval, component count1; hence
TV_{M+w}(G)≤TV_M(F)+2w.
This is independent of number of potential labels, even exponentially large. Constant min edge shifts already subtracted; if w=0 exact no increase.

At vertex combine child messages and unary. Let child message caps M_e, own unary cap U=max box h_v, total cap M_v=U+Σ M_e. Extend every message and unary to its own cap outside its true feasible interval. Their sum \bar S equals real F_v on common feasible interval D_v; far tails outside every interval are M_v. Total variation of sum ≤sum of individual TVs (triangle inequality). The artificial extension of actual F_v sets all labels outside D_v to M_v. Since D_v interval, this editing cannot increase TV versus \bar S: left tail's path from constant M_v far left to value at first feasible label has variation ≥direct absolute jump, and replacing it by one direct jump uses exactly that lower bound; similarly right. Inside unchanged. Therefore
TV_{M_v}(F_v) ≤ TV_U(h_v)+Σ_e TV_{M_e}(G_e).
No claim pointwise outside relaxation accepted. If D_v empty, actual infeasible stop.

Inducting tree,
TV_{M_v}(F_v) ≤ Σ_{u in subtree(v)} TV_{U_u}(h_u) + 2 Σ_{e internal to subtree(v)} w_e.
For unary sums of weighted Boolean interval deficits on own vertex box, choose U_u sum weights; each individual term extended to its weight outside box has at most one good subinterval, hence TV≤2w, and sum ≤2 total unary weights. This works even arbitrary resulting unary nonconvexity. More general arbitrary piecewise-constant unary use its actual extended TV bound (numeric). Since all function values integers, each nonzero adjacent jump inside feasible interval contributes at least1 to TV. Number of internal breakpoints ≤TV (constant segments ≤TV+1) and endpoints tracked independently. Thus entire DP value functions have compact descriptions polynomial in total numeric weights/variation, regardless of numeric widths of label intervals. This is the substantive structural bound.

## 4. Exact interval-envelope computation and actual witness backfill

Represent each child value function as consecutive feasible integer segments C=[l,r] with constant value c; edge piecewise cost as segments J=[a,b] with value w on hard interval. Each pair of child segment and edge segment offers a parent interval
[l−b,r−a]
at constant candidate value c+w. This is exact: t in this interval iff intersection [l,r]∩[t+a,t+b] nonempty integer, so choose such s; both costs as offered. For any t, every feasible actual s lies in one pair, so minimum over all covering candidate intervals equals exact G_e(t). Sweep sorted integer start and end+1 events; maintain smallest active cost (priority queue or direct scan polynomial), merge adjacent equal value segments if desired. Keep one actual witness offer per produced segment for backfill (if merging values, retain original witness subdivisions or store candidate offers separately and recover a covering minimum offer at requested t). Domain interval and infeasibility verified independently. Numeric endpoint arithmetic binary polynomial, never loop over every label.

At vertex sum child piecewise functions and unary on true common domain by sweep over union of all segment events, producing exact F_v and storing children/edge messages. At component root choose any label t in minimum-cost segment, respecting actual hard box. Recurse: for each child choose a stored/re-found minimum covering offer, choose integer s=max(l,t+a) (≤min(r,t+b)), yielding actual child value and edge cost. Continue to leaves. Verify all vertex boxes, actual edge differences, all objective terms and restored constants. Forest components independent, solve separately. Correctness of recurrence and actual arithmetic prove exact optimum, not approximate.

The number of offers per edge ≤(#child segments)×(#input edge cost segments). By §3 first factor bounded by total numeric variation plus1, so total time polynomial in number of vertices, explicit cost segment counts, total numeric weights/variation, and binary endpoint/weight lengths. If integer costs are unit Boolean penalties or total weights polynomial in input size, this is true polynomial BIT time even with exponentially wide potential ranges. If binary-large weights or large numeric unary variation, it is pseudo-polynomial in that weight/variation parameter, NOT generic bit-polynomial. Bounded variation not generic for arbitrary numeric weights. Earlier abstract path weighted covering-subset identity is consistent: binary weights cause numerical blowup. Quasiconvexity of EDGE sublevels essential for the component proof, not true for arbitrary aggregate multiple separated Boolean windows.

## 5. Scope

This is a structural exact optimizer for tree interaction/hard graphs with nested interval edge sublevels, including nonconvex Boolean-window defect penalties disallowed by the previous mixed gauge theorem. It preserves actual integer boxes and full objective, no random rounding. It is not a generic small-tree acquisition, arbitrary cyclic graph solver, or arbitrary binary weights exact bit-poly result. All mathematics formal. The weighted cost-scaling approximation extension, if used, must explicitly address preserving interval-sublevel property and numerical cap.