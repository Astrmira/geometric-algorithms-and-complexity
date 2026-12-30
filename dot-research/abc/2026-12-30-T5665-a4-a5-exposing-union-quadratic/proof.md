# A4/A5: quadratic sharp order of the planar minimal-exposing-deletion union

## New result

Let U_d(s,t) denote the supremum of the size of the union of all inclusion-minimal deletion sets of size at most s for a finite family of open affine halfspaces in R^d, under the condition that the minimum feasible deletion cardinality is t. This is the *union of labels*, not the count of deletion sets. We proved the latter exactly in root-audited T4375, which also established U_d(s,t)≤t(1+U_{d−1}(s)) for generic arrangements, with U_1(s)≤2s. The prior sharp-count construction gave a union of ds+t labels, without claiming it was an upper bound.

For every d≥2 and 1≤t≤s we now construct a real generic arrangement where every one of exactly

                      t [1+d(s−t+1)]

constraint labels belongs to an inclusion-minimal deletion of size at most s, and the minimum deletion cardinality is exactly t. Consequently for d=2,

    U_2(s,t) ≥ t(2s−2t+3),   U_2(s)=max_t U_2(s,t) = Θ(s²).

Indeed choosing an integer t nearest (2s+3)/4, within [1,s], gives U_2(s) ≥ (1/2)s²+O(s). The old universal generic bound U_2(s)≤2s²+s supplies the other direction. This disproves possible bounds U_d(s,t)≤ds+t and U_2(s)≤3s: already s=3,t=2 gives 10 labels, and s=8,t=4 gives 44. It establishes sharp quadratic **order**, not the exact coefficient or exact U_2(s,t) for general t. For higher d it establishes a quadratic lower bound, while the previous O_d(s^d) upper remains.

## Construction with independent local contradictory stars

Let L=s−t+1. We create t groups, each consisting of one centre halfspace and d subgroups of L identical leaves before generic perturbation. Every group alone is infeasible if it retains its centre and at least one leaf from each of its d subgroups. The groups will have mutually compatible strict witness positions, so that the cost to switch an individual group is L leaf deletions instead of one centre deletion.

Choose t rational unit vectors n_j, j=1,...,t, in the first two coordinates of R^d:

             n_j=((1−j²)/(1+j²), 2j/(1+j²),0,...,0).

For each j define orthonormal tangent vectors B_{j,1}=(-n_{j,2},n_{j,1},0,...,0), and B_{j,h}=e_{h+1} for 2≤h≤d−1. With ε=1/[4(1+t²)²], choose d independent row normals

             a_{j,0}=n_j,
             a_{j,h}=n_j+ε B_{j,h},  h=1,...,d−1.

They are independent by subtracting the first row. Leaf subgroup h consists of L copies of a_{j,h}·u<1. Let ρ=ε²/(8d³)>0, and make the centre halfspace

             −(Σ_h a_{j,h})·u < −(d+ρ/2).

If the centre and one leaf from each subgroup are all retained, their inequalities sum to 0<−ρ/2, impossible; all d+1 normals have a positive dependence with full rank d.

The origin strictly satisfies every leaf and strictly violates every centre.

For each j and each h∈{0,...,d−1}, prescribe r_ℓ=d when ℓ=h, and −1 otherwise, so Σr_ℓ=1. Set

             v_{j,h}=r_0 n_j+Σ_{ℓ=1}^{d−1} ((r_ℓ−r_0)/ε) B_{j,ℓ},
             u_{j,h}=n_j+ρ v_{j,h}.

Then a_{j,ℓ}·v_{j,h}=r_ℓ. At u_{j,h} the chosen leaf subgroup h is strictly violated (value 1+dρ), the other d−1 subgroups are strictly satisfied (value 1−ρ), and the centre is strictly satisfied (Σ of leaf values d+ρ>d+ρ/2).

For a different group q≠j, all its leaves remain strictly satisfied: since

             1−n_q·n_j=2(q−j)²/[(1+q²)(1+j²)] ≥ 8ε,

and |B_{q,ℓ}·n_j|≤1, the unshifted point n_j gives a_{q,ℓ}·n_j≤1−7ε. The displacement ρ v_{j,h} changes this by at most ε/2: indeed ||v||_∞≤d+(d²−1)/ε≤2d²/ε, ||a||_∞≤2, so ρ |a·v|≤ρ·4d³/ε=ε/2. Hence no other group's leaf is violated. Its centre is then necessarily strictly violated, since that group's leaf-sum is <d.

## Minimum and inclusion-minimal deletion certificates

Every feasible deletion set must delete at least one label from each group: otherwise that group's positively dependent blocker is retained. Thus it has size≥t. Deleting the t centre labels (call this T0) is feasible at the origin, so min deletion=t. Restoring any centre of T0 leaves a full blocker, proving minimality.

For any j,h, delete all L leaves in subgroup h of group j and the t−1 centres of the other groups. This has exactly L+t−1=s labels. The explicit strict witness u_{j,h} realizes it. Restoring even one deleted leaf yields a full contradictory blocker in group j (its centre and one leaf per subgroup retained); restoring any deleted centre yields a full blocker in its own group. Thus each size-s deletion is inclusion-minimal. Their union with T0 includes every centre and every leaf. These are all the labels of the stock; no further minimal-pattern classification is necessary to infer the union exactly.

## Generic actual physical positions

The identically oriented repeated leaves are only the convenient starting coefficients. For every choice of one leaf in each subgroup along with its centre, the d+1 row normals have full rank d and an all-positive kernel dependence. Under sufficiently small arbitrary perturbations of the independent row coefficients (including constants), this normalized dependence remains strictly positive and the weighted sum of constants remains strictly negative (original margin ρ/2). This preserves global infeasibility of every blocker, not just bounded-domain infeasibility. There are finitely many blocker combinations and strict witness signs, so a common open perturbation neighbourhood preserves all min-cardinality and minimality conclusions.

Map an inequality a·u<c to a physical label Q=(-a,c)∈R^{d+1}, with distinguished site p=(0,...,0). In the A4 score model f_Q(u)=z_Q−u·proj(Q), use u→−u if desired: f_Q(−u)=c−a·u>0 is exactly satisfaction, so p is strictly lowest among all retained points. Equivalently, one can take Q=(a,c) with slope u directly. These are actual physical site coordinates; independent coordinates provide full freedom to avoid projected affine-dependence determinants for every d+1 labels and full-space affine-dependence determinants for every d+2 labels (including p). Every such determinant is a nonzero polynomial on the unrestricted coefficient space, so a generic rational perturbation in the open neighbourhood exists. After common positive scaling the coordinates can be integers. The full stock remains a legitimate geometric A4/A5 exposing-deletion system, not an abstract conflict hypergraph. No artificial guard constraints or restricted slope domain are needed.

## Independent exact replay

The verifier constructs the rational normals and witnesses above, writes the coefficient rows with a common integer denominator, then multiplies by 10^24 and adds small deterministic integer perturbations independently. It checks every required strict witness label-by-label; every centre-plus-one-leaf-per-subgroup blocker has all-positive cofactor dependence and exact negative weighted constant sum; all projection and physical genericity determinants (including the distinguished site) are checked. It obtains:
- 37 actual generic banks, d=2,...,5;
- 995 fully checked contradictory blocker combinations; 268 strict witnesses; 4,955 exact signs;
- 118,735 projected GP and 1,067,222 full-space GP determinant tests;
- 1,195,636 logical assertions.
Among these are s=3,t=2 in d=2 with exact 10-label union, s=8,t=4 with exact 44-label union, and s=10,t=5 with exact 65-label union. All controls leverage the above logical witness/blocker proof, not exhaustive arrangement-cell sampling. 

The data supply actual perturbed integer row lists, group membership, exact witness slopes and deletion labels. Standalone replay emits exact JSON. The proof establishes arbitrary s,t,d independently of the controls.

## Implications and limits

This lower matches the previous generic planar quadratic upper in asymptotic order. Any attempt to prove a linear-sized union of all shallow exposing deletions in two-dimensional slope space is impossible. In particular one cannot take the older sharp-count example's ds+t union, or the all-optimum t=s example's (d+1)s union, as a global union bound. This is also a structural obstacle to naive linear-in-j shallow-pair charging that counts every possible hidden-to-exposing label partner indiscriminately. It does not determine the exact pair-count maximum of A4's original all-stock model, nor improve δ_down directly; a hidden point may have many possible deletions but their simultaneous coexistence across different distinguished points imposes further geometry. No assertion about general algorithmic hardness or any unrelated complexity subline is made.
