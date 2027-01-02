# Exact one-sided shifted-cut reduction to one-stock clipped pressure

This is a reduction and an exact lower bound on its gap-interface pressure, not a proof of the infinite one-sided inequality.

## 1. Notation and exact decomposition

Use three injective coordinate orders and no unanimous pair. Normalize (a,c,d). E_r is the positive unit mixed-difference bank of the ordinary-role-r rectangle chain rank H_r(u,v), with a cut selecting coordinate r>=u and r+1<=v. K counts overlapping triples of these banks (no sum-plane requirement in K). For any fixed pair g=(C,D) in E_1 and h=(E,A) in E_2 with D<=E, its contribution to K is exactly H_0(A,C), by summing the mixed differences with input>=A and output<=C.

Let P=Shift(A,B;h) in role 0 as in the companion triangle-basis note: all A a-values are below all B, all A c-values above all B, and the B d-values are inserted into one gap of A d-order. Relabel A_low, A_high according to whether their d-values are below or above that gap. Write m=H_0(B)=|E_0(B)|.

In the rank table for role 0, B occupies the first input-threshold block (decreasing a) and the first output-threshold block (increasing c). A occurs after B in both orders. Off-diagonal input/output blocks have zero mixed differences: where at least one threshold is in B, A is excluded and the relevant A-threshold direction does not alter the subset. On the B×B block one gets exactly the ordinary bank of B. On the A×A block the rank function is max(H_0^A,m), since all A/B cross pairs are F_0-comparable and an ordinary-0 chain cannot use both. The positive mixed differences of this block are those of (H_0^A−m)_+. These differences are nonnegative: a monotone supermodular rank table remains supermodular under the nondecreasing convex function t→(t−m)_+, by the four-corner inequality. All row/column increments remain at most one. Boundary rows/columns have clipped rank zero. Thus summing clipped bank contributions over rectangles gives exactly
  C_m(A)=sum over compatible old A opposite pairs (g,h) of (H_0^A(A_h,C_g)−m)_+.

For any role-0 arc in the A block, the relevant opposite-bank restrictions, c>=c_f in role 1 and a<=a_f in role 2, exclude all B roots. By cumulative rank and mixed-difference identities the filtered genuine opposite banks equal those of the corresponding A restrictions. Therefore the total contribution of the A block to K(P) is exactly C_m(A).

For any f in E_0(B), let B^1_f be B restricted to c>=c_f and B^2_f be B restricted to a<=a_f. Their role-1 and role-2 chain heights are u,v respectively (both positive, because endpoints of the f arc are actual B roots). The opposite-bank restrictions in P include all A along with the respective B restriction. Order role-1 supplying arcs by ascending output d, role-2 supplying arcs by descending input d. If G(t) is the number of the former with output<=t and H(t) the number of the latter with input>=t, compatibility corresponds exactly to the downset union over t of the integer rectangles [G(t)]×[H(t)]. Here [j]={1,...,j}, with [0] empty. The same description applies to B alone with cumulative functions G_B,H_B; its pair body D_B lies in the tile [u]×[v].

## 2. Exact gap-interface area Q

Write G_A(t)=H_1^A(−infinity,t), H_A(t)=H_2^A(t,+infinity). Define G_L,H_L from A_low and G_R,H_R from A_high. Set p=G_L(+infinity), q=H_R(−infinity). On the complete d axis of the joined stock, the pair of rank functions is:
- below B: (G_L(t), max(H_A(t), v+H_L(t)));
- in the B range: (max(p,G_B(t)), max(q,H_B(t)));
- above B: (max(G_A(t), u+G_R(t)), H_R(t)).
For role1 a chain crossing the two blocks must go from B to A in c-increasing order. Only A_high can follow the B chain in d; if the d cutoff is in or below B, there can be no such crossing. This proves the G formulas, including the equality by concatenating maximal chains. For role2 a crossing chain goes from A to B along a and can precede B only from A_low, establishing the H formulas. Empty subset ranks are zero.

The combined pair body contains D_B at the same ordinal positions. Let Q_{u,v}(A,h) be the cardinality **outside** [u]×[v] of the union of the following integer rectangles:
(i) the below-B rectangles from the first formula, for all low cuts;
(ii) the above-B rectangles from the third formula, for all high cuts;
(iii) the rectangle [max(p,u)]×[max(q,v)].
The last rectangle's outside-tile part is exactly supplied by the two gap boundary cuts [p]×[max(q,v)] and [max(p,u)]×[q]. Indeed a point outside the tile has either i>u (hence i<=p) or j>v (hence j<=q). Those two boundary cuts select respectively the whole low A piece and all B^2, or the whole high A piece and all B^1. No arbitrary simultaneous attainment of the full middle rectangle is assumed. Every other in-B rectangle lies within that last bounding rectangle. Hence the entire outside-tile part is precisely Q_{u,v}, independently of the internal B restrictions except for their heights u,v. The actual pair count inside the tile is at least |D_B| and at most uv. It is exactly uv whenever D_B is the full tile.

It follows rigorously that
  K(P)−K(B) >= C_m(A) + sum over f∈E_0(B) Q_{u_f,v_f}(A,h).
Define Q(A,h)=min over integers u,v>=1 of Q_{u,v}. Then the right hand side is at least C_m(A)+m Q(A,h). All possible B f-arc counts are included; m is exactly the number of role-0 arcs, not the number of B labels. The contribution C_m is an exact telescope from the genuine mixed differences.

The minimization is finite: suffice 1<=u,v<=n_A (using 1 if n_A=0). For fixed v and u>=n_A, decompose the outside region into the right part i>u, and top part i<=u,j>v. The low rectangles have widths <=n_A. High rectangles have widths u+G_R(t) since G_A<=n_A. The right part, translated by u, is independent of u: only the high rectangles contribute. The top part includes the fixed low rectangles and, from high cuts or the gap rectangle, rectangles whose widths are u and whose heights above v do not depend on u. Therefore its cardinality is nondecreasing in u. The same argument with interchanged roles and low/high establishes monotonicity beyond n_A in v. This justifies the finite domain without assumptions about tail ranks.

## 3. The one-stock criterion is equivalent to the one-sided shifted-cut inequality

The sufficient criterion is
  C_m(A)+m Q(A,h) >= |A|,  for every integer m>=1 and every gap h.
In fact it is necessary if the desired one-sided shifted join inequality holds for arbitrary nonempty no-coherent second component B, even when B is restricted to a particular explicit family.

To see this, fix positive integers m,u,v. Make a macro B_0 F_0-chain: a in increasing and c in decreasing macro order, with d-word
  u−1,u−2,...,0,u,u+1,...,u+v−2.
The first run has u labels, the second v−1 (possibly zero). Its role-1 height is u, role-2 height v, and at the d threshold u−1 both full heights are present in the respective opposite rank functions. In particular the complete compatible pair body is the u×v tile. Now replace each macro label by m stage-distinct roots forming an ordinary-role-0 chain internally (a,c both increasing, d decreasing), keeping all macro relative orders strict in every coordinate. This is a valid rank stock, has no coherent rainbow (any spanning triangle has a uniform cross color per pair of macro blocks; triangles within blocks have color 0), and consists of F_0-separated ordinary0 chains. It is also realizable on a zero-sum plane before the optional independent shifted join, by choosing macro a gaps sufficiently large compared to d, setting c=−a−d, and taking sufficiently small ordinary0 microchains.

The role0 bank of B is exactly the m loop arcs at the last macro block: in its rank table every earlier full/partial macro block is dominated by the last full block whenever both are selected; on either off-diagonal boundary earlier blocks cannot create mixed differences. Equivalently, iterating the block proof in §1 with all blocks of equal height m kills the earlier clipped ranks. For each last-block f arc, the opposite restrictions include all earlier macro blocks and nonempty appropriate suffix/prefix of the last microchain. No ordinary role1/2 chain uses two roots from a single macro block, and any eligible representative of a block preserves the macro comparisons. Their heights are u,v for each f. Both full ranks occur at a common d cut: use the macro pivot of value u−1, whose role1 descending run and role2 increasing run meet there. If the pivot is not the last macro block, both restrictions contain its entire microchain, and any root of that block provides a shared pivot. If the pivot is the last macro block, necessarily u=v=1; the common f-loop root serves both. Thus the pair body is the full u×v tile for every f.

For this B, K(B)=muv. In the joined stock the B-local tile is full, so the inequality in §2 is an equality, and
  K(Shift(A,B))−K(B)=C_m(A)+m Q_{u,v}(A,h).
Choosing a minimizing u,v proves the necessity of the one-stock criterion. No physical realizability of an arbitrary abstract rank join is claimed. For the abstract no-coherent class this reduction is exact in both directions and, by the external shifted-cut decomposition, an infinite proof of the boxed criterion would yield K>=n in that entire class. It remains open here. It suffices to check m<=g0(A), since C_m=0 for larger m and mQ is nondecreasing.

## 4. Proven F_0-chain lower bound on Q, and an auxiliary sufficient target

For every (not necessarily no-coherent) A, every gap and u,v>=1,
  Q_{u,v}(A,h) >= height(F_0(A)).
Use the full-tile B construction of §3 with m=1 and its single role0 arc f. Let T be a chain of the F_0 order in A, i.e. a strictly increasing a and decreasing c subsequence. For each x∈T let p_x be the maximum role1 chain length **ending at x** in T∪B^1_f; let q_x be the maximum role2 chain length **starting at x** in T∪B^2_f. Chain witnesses imply the true cumulative supply G(d_x)>=p_x and H(d_x)>=q_x, so the pair ordinal (p_x,q_x) belongs to the genuine combined pair body. If x is below the B gap, it can precede any B^2 maximal ordinary2 chain (strict a,d), hence q_x>=v+1. If x is above, it can follow any B^1 maximal ordinary1 chain (strict c,d), hence p_x>=u+1. All chosen cells lie outside the tile. For two distinct roots of T, the a,c orders oppose, so the d ordering makes them ordinary1 or ordinary2 comparable. Along a strict ordinary1 comparison ending rank strictly increases, and along a strict ordinary2 comparison starting rank strictly decreases. The corresponding p or q code differs, proving injection. Maximizing over T establishes the lower bound and Q>=1 for nonempty A.

A more precise possible sufficient tool: let chi_K(A) be the minimum number of **distinct** compatible A opposite-pair buckets needed for an integral cover of all A roots by ordinary0 chains in their genuine rectangles. Do not assume such a cover always exists. If it exists using b<=Q(A,h) buckets, then C_m(A)>=sum over those b buckets of (length of assigned chain−m)_+ >= |A|−mb. The boxed criterion follows. The same implication holds for a fractional chain cover with bucket usage at most 1 and total expected used buckets <=Q, by linearity and the clipped chain capacity bounds. Neither the existence of such covers for the whole no-coherent class nor chi_K<=Q is proved in this packet.

The finite controls test the one-stock criterion and equivalence directly, not merely the full shifted stock count. They are empirical support for the still-open infinite criterion.
