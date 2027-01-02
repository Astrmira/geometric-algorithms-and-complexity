# Every interior critical-pair core is real; deleting their union leaves a separated skeleton

## Scope

Work with any finite stage-generic pair-consistent three-order stock in coordinates a,c,d, ordinary colors 0=(a,c),1=(c,d),2=(d,a). Let E_r be its critical arc banks and g_r their sizes. Write P_rs for the raw adjacent compatibility counts (role-r output≤role-s input at the shared stage). Write K for all cyclically overlapping critical triples and J for those additionally possessing actual lower and upper witnesses.

By the earlier raw pair extension lemma, every raw adjacent pair extends K; by the earlier no-coherent-triangle lemma, K=J on stocks with no coherent ordinary-color triangle. The following structural theorem does **not** need no-coherent, universals, or an actual zero-sum realization. It is valid in pure strict pair-consistent orders.

Sort E1=(g_1,...,g_m) by increasing output d, and E2=(h_1,...,h_l) by decreasing input d (indices here start at one; arc subscripts do not denote global heights). Write g_i=(C_i^0,D_i) in (c,d), h_j=(E_j,A_j^0) in (d,a). For every raw compatible pair i,j≥2 with D_i≤E_j, set
  C_i=min(C_i^0,max_{k<i} C_k^0),
  A_j=max(A_j^0,min_{k<j} A_k^0),
  B_ij={x∈S:a_x≥A_j,c_x≤C_i}.
Call these the interior cores. Each is nonempty, and β_ij=ordinary0 rank(B_ij)≥1.

Let B=union of all interior cores (empty when there are no interior pairs), T=S\B. Then:
1. K=P01+P20−g0+Σ_ij β_ij exactly.
2. If T is nonempty, its raw compatibility between roles1/2 is exactly the extreme star, and J(T)=K(T)≥|T|. More geometrically, there is a strict d-cut into L,H with no ordinary1 edge in low L and no ordinary2 edge in high H, apart from the trivial one-root/one-color cases.
3. The union B is a role0 F-upset, being a union of rectangles a≥threshold,c≤threshold, but the individual cores may overlap. The theorem does **not** assert Σβ_ij≥|B|, or K(S)−K(T)≥|B|; the latter is false for general coherent stocks even with one interior pair. In no-coherent stocks it is a possible stronger direction, not proved here.

## 1. Exact decomposition of raw K as core ranks

Fix f∈E0. Its raw neighbor sets G_f in E1 and H_f in E2 are nonempty. Induced between them, the raw E1/E2 graph is Ferrers (nested row neighborhoods when sorting by D_i). It has no isolated vertices: every compatible pair f,g or h,f extends a K triple by the raw pair extension lemma. A bipartite Ferrers graph without isolated vertices is connected; its first row in sorted order is adjacent to every available column, and its first column to every available row.

The number of edges equals |G_f|+|H_f|−1 plus the number of edges in neither the first surviving row nor the first surviving column: those two surviving lines are a star with |G_f|+|H_f|−1 edges. A global raw pair (g_i,h_j) contributes one such extra edge at f precisely when g_i,h_j are both neighbors of f, at least one earlier g_k (k<i) is also its neighbor, and at least one earlier h_k (k<j) its neighbor. These are exactly
   i,j≥2, D_i≤E_j, out(f)≤C_i, in(f)≥A_j.
Thus the arcs f giving that extra edge are exactly the ordinary0 critical arcs eligible in B_ij's rectangular rank; there are β_ij of them. Sum over f. The first-line part sums to P01+P20−g0, proving the exact decomposition.

The rectangles are genuinely nonempty, not formal extra-cell terms of rank possibly zero. Choose the role1 input root x having c_x=C_i from among the defining arc g_i or an earlier maximizer. Its d≤D_i by the ordinary-or-loop orientation and the output sorting. Choose similarly the role2 output root y having a_y=A_j from h_j or an earlier minimizer; its d≥E_j. If neither were in B_ij, then a_x<A_j=a_y and c_x=C_i<c_y. Since d_x≤D_i≤E_j≤d_y and these distinct roots have distinct stage values, this is a unanimous comparison, impossible. Thus one of the boundary roots belongs to B_ij. Its rank is positive.

The proof also shows that each summand β_ij is the cycle-rank contribution of a specific interior pair across all fixed-role0 fibers. No assumption of unique cycle or singleton inner pair is used.

## 2. The separated complement theorem

Suppose there were an ordinary1 edge z→x between surviving roots of T and an ordinary2 edge y→w between surviving roots of T with d_x≤d_y. The two edges may share their boundary root, but z and w are necessarily distinct and d_z<d_w.

The first ordinary edge spans a rank-at-least-two rectangle of bank1: input c≥c_z, output d≤d_x. Choose any two distinct eligible arcs and take the one of later sorted index i; i≥2 and at least one eligible earlier arc has input c≥c_z. Consequently D_i≤d_x and C_i≥c_z.

The second edge spans a rank-at-least-two rectangle of bank2: input d≥d_y, output a≤a_w. Choose any two distinct eligible arcs and take the one of later sorted index j; j≥2 and an earlier eligible arc has output a≤a_w. Consequently E_j≥d_y and A_j≤a_w.

Thus D_i≤d_x≤d_y≤E_j, and (i,j) is a raw compatible interior pair of the *original* stock. Its core B_ij is among those deleted in B. Because z survives and c_z≤C_i, necessarily a_z<A_j. Because w survives and a_w≥A_j, necessarily c_w>C_i. Therefore
  a_z<A_j≤a_w,  c_z≤C_i<c_w,  d_z<d_w.
This is a unanimous strict increase, impossible. We never used that the chosen arcs themselves occur in the reduced stock; the spans of the surviving edges in the full stock have rank at least two, which suffices.

It follows that if both ordinary colors1 and2 occur among T's pairs, the smallest d among all ends of ordinary1 edges is strictly greater than the largest d among all starts of ordinary2 edges. Choose a strict cut between these extrema. The low part has no ordinary1 edge, the high part has no ordinary2 edge. If one color never occurs, the corresponding condition is automatic; choose a cut adjacent to the appropriate extreme root to make the other block a singleton (one root alone is trivial). Thus T is in the fully separated class.

By the already proved all-separated theorem its raw matrix P12 is the extreme star, and J(T)=K(T)≥|T|, even if no original universal assumption was imposed. Equivalently, every consecutive ordinary1→ordinary2 path in S hits the union of interior cores, and the complement contains no coherent ordinary-color triangle. The conclusion is stronger than just forbidding a coherent triangle: it forbids any two such ordinary edges in the stated ordered d arrangement, even with disjoint endpoints.

## 3. Consequences and boundaries

This gives, for every stock and every cyclic choice of the shared stage, a canonical decomposition with a separated skeleton T and an F0-upset union of smaller rectangular cores. There are exactly P12−g1−g2+1 interior pair cells, and every core contributes its own positive rank β_ij to K's exact formula. The union may have more roots than the sum of the core ranks, even if there is only one core. Thus the structural theorem alone is not a complete proof of K≥n or J≥n. In particular the known actual one-interior coherent counterexample shows that deleting B need not decrease K or J by at least |B|, even though the complement is separated. This property is still a meaningful possible route for no-coherent stocks, requiring a nontrivial additional count argument, not a corollary asserted here.

When the P12 degree diagram has exactly one inner cell, these definitions specialize to the earlier one-interior cycle-core rectangle and its exact β count. The present proof of the separated complement is independent of the previous adaptive-cut construction and works for arbitrary many overlapping cores.

## 4. Replay

Run node check.js. It samples actual zero-sum GP and pure pair-consistent stocks, rotates every stock through all three roles, constructs every interior core, checks each positive rank and the exact multicore decomposition of K, recomputes the arc banks of the surviving complement and verifies its raw star plus the actual no-ordered-edge condition. It separately records optional full deletion-loss statistics for coherent and no-coherent stocks; such finite observations are not used in the theorem or claimed to prove additional count inequalities.
