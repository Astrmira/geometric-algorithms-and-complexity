# Block-local affine fiber elimination preserves free integer-interface width

2026-12-27. Exact algebraic inheritance lemma for the preceding integer+torsion shore-coset DP, here applied to free physical equality chart. It separates incidence-graph width from actual column-matroid width. General block condition verified, strict large physical E7 cloud family has width≤6 despite growing local fiber dimension. No new stock execution, no generic low width or robust near claim.

## 1. Kernel support formula for actual column connectivity

For any actual rational equality matrix A on physical variable ground set E, let H=ker_R A. For S⊂E write H[S]={h∈H : h_j=0 all j∉S}, i.e. true homogeneous directions supported inside S. Let d=dim H. The free-column connectivity of previous exact integer-interface DP is

`λ_A(S) = dim span(A_S)+dim span(A_Sbar)−rank A`
`       = d−dim H[S]−dim H[Sbar].`

First identity is the rational intersection rank; second follows directly by rank-nullity for the two column submatrices and whole matrix. No integer lattice saturation or mod-p surrogate assumed; for the free integer exact constraint DP the prior theorem proves this rational rank is the actual free quotient interface rank.

## 2. Exact block-local affine fiber representation

Partition physical variable ground into disjoint blocks E_i, i=1,...,b. Suppose we have mechanically verified the following true linear homogeneous chart:

`H = { ( T_i b_i + l_i )_i : b=(b_i)_i ∈ H_0, l_i∈L_i independently }.`

Here H_0 is a known rational aggregate homogeneous subspace in a direct sum of aggregate coordinate blocks J_i, T_i is local linear lift into physical variables E_i, and L_i is a local fiber subspace supported entirely in E_i. Require a verified local readout Π_i with Π_i T_i=identity on the relevant aggregate coordinate space and Π_i L_i=0; in particular T_i b_i+l_i=0 implies b_i=0 and l_i=0. Equivalently every physical local block splits into genuine aggregate readout plus independent local homogeneous variations. This is a strong actual structural condition; mere existence of some global projection with a direct-sum kernel is not sufficient unless the local lift property also holds. The chart equality both directions must come from the actual physical equations (or exact algebraic verification), not an assumed quotient.

Denote d_0=dim H_0 and d_i=dim L_i. The parametrization is injective (apply Π_i then subtract lifts), so d=d_0+Σ_i d_i. For a union of whole physical blocks S=⋃_{i∈I} E_i, one has EXACT support dimension

`dim H[S] = dim H_0[I] + Σ_{i∈I} d_i,`

where H_0[I] means aggregate vectors b vanishing on every aggregate block outside I. Indeed if a physical block outside I is zero, its local readout gives b_i=0, then l_i=0. Conversely any aggregate vector supported in I with independent fibers supported in I gives a physical vector supported there. The analogous formula holds for Sbar. Consequently

`λ_A(S) = d_0−dim H_0[I]−dim H_0[Ibar] =: λ_0(I).`

This is exactly the aggregate supported-kernel cut connectivity when aggregate blocks are the ground elements (even if each contains several aggregate coordinates). It can be computed as the span-rank connectivity of the corresponding grouped aggregate equality columns. For singleton aggregate coordinates it is the ordinary base column matroid connectivity.

## 3. Internal block cuts and decomposition lift

For a cut S⊂E_i that splits only one block i (Sbar contains every other full block), define

`r_i=dim{b_i : b∈H_0},`
`λ_{L_i}(S) = d_i−dim L_i[S]−dim L_i[E_i\S].`

Here r_i is measured actual aggregate readout dimension, not the number of local physical coordinates. The local λ uses the same supported-kernel formula and is nonnegative.

Every aggregate vector with b_i=0 has a physical lift identically zero on E_i when l_i=0, hence supported in Sbar. Their dimension is d_0−r_i. All fiber spaces of other blocks and the part L_i[E_i\S] also have support in Sbar, independently. On the S side all local fiber directions L_i[S] are available independently. Therefore

`dim H[Sbar] ≥ d_0−r_i + Σ_{j≠i}d_j + dim L_i[E_i\S],`
`dim H[S] ≥ dim L_i[S],`

and the exact support formula gives

`λ_A(S) ≤ r_i + λ_{L_i}(S).`

No claim of equality here; extra supported aggregate directions might lower connectivity still further.

Take a branch-decomposition of aggregate block ground with max λ_0 width k_0. Replace each block leaf by a local rooted binary decomposition of its actual physical variables; internal attached edges cut subsets S of that single block. Suppose each such local cut has λ_{L_i}(S)≤k_i, measured by the same linear support formula. Then the resulting actual physical variable branch-decomposition has width

`k_phys ≤ max(k_0, max_i(r_i+k_i)).`

Rooting/subdivision adds no new type of cut; one-block edge can use either formula and complement symmetry. Degenerate single-block/single-coordinate cases use the obvious leaf tree. If base tree is not supplied one can always bound k_0≤d_0 (every supported dimension nonnegative) and use ANY aggregate leaf tree; if d_0 large but a small-λ_0 tree is mechanically available, use the stronger measured width.

This is a constructive decomposition transformation with linear tree size in actual variables. It uses the actual physical linear kernel, not physical graph topology. It inherits free-column width of the original physical equality matrix; if one introduces additional congruence coordinates, a torsion-interface bound must be separately verified. No assertion that arbitrary sparse source gadget replacement has this local affine fiber structure.

## 4. Actual pair+singleton clouds

Recall the already verified native cubic cloud transformation used on the E7 and earlier pair-cloud carriers. Each base aggregate variable i has a connected local incidence region of singleton material copies and paired material nodes. Every actual pair row has two members of a pair plus one singleton, and all local singleton copies are equal in every exact REAL solution: each pair node's incident rows force all its adjacent singleton values equal, and connectedness of the local pair/singleton incidence region propagates. Every pair members' exact sum is1−x_i. Every exterior physical row is an actual repetition of one base exact-one row using actual singleton copies. Thus the full real affine chart is exactly the base affine solution lifted by equal singleton values and independent pair splits. Conversely any base affine solution and arbitrary pair split meeting its sum give a real physical solution. The same statement for integer solutions permits unrestricted integer splits; for Boolean exact targets, if x_i∈{0,1}, choose actual pair members in {0,1} summing1−x_i. Every original physical row is then true, and conversely a physical target yields true base target. No relaxed dummy row or deleted physical variable.

For the homogeneous chart, each aggregate direction b_i lifts as value b_i on every singleton, and −b_i/2 on both members of every pair. The local fiber L_i is a direct sum of the actual independent pair anti-lines span(e_u−e_v), each with disjoint physical support. A local singleton readout gives Π_i T_i=1 and zero on all fibers. Thus the exact condition §2 holds with scalar aggregate and r_i≤1.

Choose a local physical leaf tree in each cloud by treating every pair as a two-leaf sibling sub-tree, with singleton leaves ordinary. For every cut internal to that cloud, either each pair is wholly in one side (all its anti-lines supported on one shore, λ_{L_i}=0), or it is a leaf cut splitting just one pair (one anti-line supported on neither shore, λ_{L_i}=1). No cut splits multiple pairs. So always k_i≤1 and

`k_phys ≤ max(k_0,2).`

This remains true regardless of how complex the connected physical cloud incidence graph is. Singleton/pair local multiplicities and cycles can grow arbitrarily while these anti-directions remain one-coordinate-pair supported. Actual proper cubic and connectedness conditions of the prior physical cloud constructions are unaffected by choosing a decomposition tree. The bound is on algebraic column rank, not on incidence graph branchwidth/treewidth or physical source girth.

Combining previous exact free integer DP with positive original target1 row intervals, there are at most 2^{k_phys} states per cut for the raw physical Ax=1 decision (no additional torsion). Given supplied aggregate decomposition tree and exact cloud certificate, time poly(actual input)·2^{2 k_phys}, all physical original rows checked and true material word recovered if target exists. This is a second general route, distinct from reducing to a supplied tiny extracted base inventory; the actual DP may run on original full physical column system using its constructed tree. Neither route solves an arbitrary base with unbounded width.

## 5. Fixed E7 application (no new raw run)

Same actual analytic N=945K proper cubic cloud family. Base 27 aggregate labels and 45 base rows; exact base real kernel dim6 was independently checked by actual rational incidence rank21. Each cloud has 15K singleton copies and 10K pair nodes with independent anti-directions. Hence actual raw physical homogeneous dimension is 6+270K, growing arbitrarily. The exhibited full physical affine chart and local connectedness were independently checked earlier. Use ANY tree on the 27 base labels, since k_0≤dim H_0=6. Replace each leaf by physical cloud leaf tree as above. Therefore actual raw physical column rank-connectivity max≤6 on this explicit tree for every K, notwithstanding the growing kernel dimension and (expanding cloud choice) nonlocal physical structure.

For the raw exact-one target, the previous exact DP has at most 2^6=64 states per cut, with group G purely free, no added congruences or target-dependent chart conditions. It determines actual NO on this family in polynomial time, while the one-shot low-rank joint affine frame method could not; this is not a contradiction because different exact solver mechanism. The base combinatorial NO and fixed-gap transfer were proved previously; no new execution of this DP and no claimed empirical speed. It is a strict analytic high-nullity example showing measured interface rank can be bounded where the dimension of the full physical kernel is unbounded (physical lowgirth, fixed E7 base).

A legal parity-defect optimization allowing violated physical rows would require actual finite residual menus or different verified transfer; the above width inheritance is for the exact free physical chart Ax=1. One must not automatically use its small exact kernel width for arbitrary near optimization slack systems, which may have much larger nullity and connectivity. Prior independent expanding-cloud gap proof remains separate.

No universal base width, high-girth reduction, generic small interface, or arbitrary solver lower/inclusion asserted.
