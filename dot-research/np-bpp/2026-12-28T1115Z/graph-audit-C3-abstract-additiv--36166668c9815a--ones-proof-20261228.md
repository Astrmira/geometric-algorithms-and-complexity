# Directed forest-path source charts: exact difference constraints, soft integer overflow, and paid legal sign trim

Pure finite-dimensional/network algebra alternative to an interval (consecutive-ones) additive source chart. Credit classical graph difference constraints and total unimodularity of oriented incidence, and C3's actual integer sign split/4e legal trim. The criterion is measured and exact on a supplied chart and forest, not recognition or universal TU structure.

## 1. Supplied integer affine source chart and forest substitution

Suppose a verified actual real affine chart of a proper square cubic physical matrix A is

x_v=b_v+T_v z,    v actual materials, z∈R^d,

with integer coefficients b,T, and every real source parameter in the chart satisfies actual Ax=1. A transformed readout y_v=x_v or 1−x_v is allowed independently, with the corresponding integer offset and signed linear coefficients. Both Boolean validity and absolute clipping error agree under this substitution. Assume every true exact target in scope is represented with source bits z∈{0,1}^d (full chart with Boolean source anchors, or separately verified existence-equivalent source chart). Otherwise exact rejection is only for the represented source slice. Source variables will always be constrained to [0,1] in the backend.

Supply a directed forest whose d oriented edges are identified bijectively with source coordinate IDs. Let ∂ be its signed vertex-by-edge incidence matrix (−1 tail,+1 head). For vertex potentials p, put z=∂^T p, i.e. z_e=p_head−p_tail. This parametrizes all z, since a forest allows unique integration of edge differences after fixing one root potential zero per connected component. The map ∂ from edge coordinates to vertex vectors is injective (independent forest edges).

A readout coefficient row t (as a column in edge coordinates) is *forest-path verified* if ∂t=0 or ∂t=e_v−e_u for two distinct vertices. The first case implies t=0; the second means u,v lie in same tree and t is exactly signed incidence of the unique path u to v, since that path has the stated boundary and ∂ is injective. This is mechanically checkable by exact matrix multiplication with supplied actual tree/edge IDs. It includes nonnegative directed paths as a special case, but permits signed traversal along an undirected tree path. Every such actual readout becomes

y=b+p_v−p_u,    or the constant b.

No generic such forest or source rechart is asserted.

## 2. Retained Boolean feasibility and constructive integer completion

Choose an actual set of retained material readouts that pass the forest-path check. Require 0<=y<=1 for them. Constants are checked directly; each path readout gives the two integer-bound difference inequalities

p_v−p_u <= 1−b,
p_u−p_v <= b.

Also impose source edge bounds 0<=p_head−p_tail<=1 and fix one gauge root to zero per tree. This is an ordinary system of graph difference constraints with integer right-hand sides. Feasibility is equivalent to absence of a negative directed cycle in its inequality graph (each p_v<=p_u+c represented as arc u→v of cost c). If feasible, add a super-source with zero-cost arcs and take shortest path distances, which satisfy all inequalities and are integral; shift each connected potential component by its root value to enforce the harmless root gauge. All actual source edges are internal to a potential tree, and every verified path inequality is within that tree, so these root shifts preserve all constraints. Standard shortest-path/Bellman–Ford checks give polynomial-bit constructive integer potentials. The source coordinates are then integer in [0,1], and all retained readouts are integer in [0,1], hence Boolean.

Since the full chart has integer coefficients, every actual material readout is integral for this integer source, including those not retained; actual Ax=1 is still exact by the verified chart. If all actual materials are retained, this is an actual exact target, and infeasibility excludes any true target in the represented chart. With a full/existence-equivalent premise it proves exact NO. If only a subset retained, infeasibility of these necessary restrictions likewise rules out a true target represented by source bits; successful retained feasibility gives the following actual near certificate, not necessarily exact target.

## 3. Paid material row bound and sharper integer sign trim

Let R be the number of actual physical row IDs touching at least one nonretained material ID (the paid set can be measured by union of actual incidences). Any row avoiding paid materials has all three Boolean coordinates from the constructed integer solution and sum1, hence exact. Let x be the integer solution reconstructed on ALL physical material IDs.

By the integer sign split theorem, positivity clamp b'_v=1[x_v>0] has every actual row count1 or2, because integer entries sum1. In particular all retained-only rows remain exact; so the number of clamped count2 rows is <=R. Cubic counting gives N divisible by3 (since actual integer Ax=1), and this number is exactly 3e with e=|b'|−N/3>=0. C3's greedy positive-side graph trim of exactly e selected materials guarantees true legal parity defect D<=4e. Therefore

D_legal <=4R/3 <=4·#paid material IDs.

The last inequality uses each actual material has exactly three incidences. The tighter measured actual e and actual reconstructed legal D can be checked directly. This improves the more general 2R clamp/trim bound because the underlying point is a full integer solution of Ax=1 and its positivity count excludes row types0/3. Arbitrary noninteger or merely locally consistent outside-chart words would not justify this improvement. A certified D below a promised fixed positive NO gap is genuine evidence under the usual native promise; no universally small R or successful forest chart.

## 4. Exact soft overflow LP in the fully verified network class

Suppose every actual material readout is forest-path verified (or restrict costs to a measured verified subset, accounting all others separately). Rather than imposing all its Boolean bounds, allow nonnegative slack variables e_v^- and e_v^+, with constraints

p_v−p_u >= −b−e_v^-,
p_v−p_u <= 1−b+e_v^+.

Each nonconstant readout uses the displayed endpoint pair (index v used here generically for endpoint; actual material ID determines it). Constant readouts incur their fixed overflow separately. Keep all source edge boxes and root gauges. Optimize sum_v w_v(e_v^-+e_v^+) with nonnegative rational actual weights, to measure L1 clipping error of the readouts; for the original physical E use unit weights per actual material ID or aggregate exact multiplicities of repeated readouts.

This LP has an integral optimal vertex. To check: after removing fixed root potentials, the coefficient matrix of the difference inequalities on potentials is a row-oriented incidence matrix (transpose of graph incidence, allowing deleted root columns and repeated rows), hence totally unimodular. Adding each slack as a new column with one ±1 nonzero entry preserves TU by minor expansion; adding single-coordinate bound rows also preserves TU. Any sign changes or row duplication of incidence preserve TU as well. All right-hand sides are integers. Source edge boxes and zero root gauges bound each potential magnitude by d along its own tree. Every slack can be capped at an explicit integer bound |b|+2d+1, since |p_v−p_u|<=2d and excess beyond this cap is never necessary. Nonnegative weights ensure capping does not increase the best objective (each slack can always be reduced to its minimum feasible value for fixed potentials). Thus one may use a bounded feasible rational polytope with TU constraints and integer right side, so every vertex is integral by the nonsingular submatrix determinant criterion. An exact LP optimization returning a vertex gives integral potentials and slacks; set each slack to its actual minimal violation if desired. Feasibility with slacks follows from any source bit profile, e.g. all source zero, as the chart globally satisfies Ax=1.

Consequently the optimizer attains the exact minimum weighted L1 overflow among source-bit profiles in this verified network chart, since all integer potentials correspond to source bits and all source bits integrate to integer potentials. For unit actual physical weights E=||x−clamp(x)||_1 (complementing a readout preserves its absolute error). If all actual materials are included with positive weights, E=0 iff exact target exists in the represented chart, so this is an exact target decision as well. If E>0, the underlying point is still integer Ax=1: the sign excess e=E_+−E_-<=E and actual legal trim D<=4e<=4E. Here E_+ sums negative-coordinate magnitudes and E_- positive overflow above one, in ORIGINAL physical x; equality uses the actual incidence sum. With weighted subset costs one cannot infer total E from them; use the separate measured paid material union bound or the computed actual full overflow. This LP is not an optimizer of arbitrary legal Boolean defect, only of stated source-chart overflow.

## 5. Strict beyond one consecutive-ones source order (supplied logical form)

Take a directed tree with a two-edge chain e0,e1 followed at its terminal vertex by three outgoing branches f1,f2,f3. The three path readouts have nonnegative supports {e0,e1,f_j}, j=1,2,3. They are forest-path verified with coefficient one and can be expressed in an additive source language as an intermediate s=z_e0+z_e1 and terminal readings y_j=s+z_fj. This is a pure supplied logical/source coefficient example, not a new native inventory.

There is no ordering of these five source coordinates in which all three indicated triple supports are consecutive intervals. If e0 and e1 are separated by an intervening coordinate, it must belong to every one of the three supports for all to be intervals, but their intersection is exactly {e0,e1}; impossible. Thus those two are adjacent. To make any triple containing this pair consecutive, its f_j must occupy the immediately preceding or immediately following position. There are at most two such positions for three distinct f_j, contradiction. Hence forest-path difference constraints strictly extend the single common consecutive-ones support criterion, even for nonnegative 0/1 path coefficients.

The entire theorem is conditional on the supplied measured forest/source chart and exact physical backfill. Network matrix/difference-constraint integrality is classical; we do not assert arbitrary additive DAG coefficients are network matrices, that a favorable forest can always be acquired, nor any general solver or complexity inclusion.
