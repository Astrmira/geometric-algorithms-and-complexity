# Actual no-owner cyclic arc cohomology: approximate phase transfer, sparse integer split capture, and expansion obstruction

2026-12-27, C4. Ordinary native connected cubic exact-one inventories; the conditional results below do not give a generic small residual rank, a fixed-gap reduction, or NP containment.

## 1. Actual arc frame and notation

Let A be the N by N incidence matrix of the actual proper 3-uniform 3-regular inventory, with three distinct physical materials per row. Write P0={p in [0,1]^N: Ap=1}, d_R=dim_R ker A. Every row is oriented cyclically, independently, a→b→c→a. There are R=3N directed arc occurrences, retaining actual row IDs; arcs are never deduplicated. Let J be the R by N directed incidence gradient map, (J psi)_{uv}=psi_v-psi_u, and let H be the tail map, (H p)_{uv}=p_u. Use any full integral fundamental-cycle matrix Y of this directed multigraph, so ker_R Y=im_R J, and each non-tree edge is a signed identity pivot. This includes parallel edges and loops; actual row arcs have distinct endpoints but the later quotient can have loops.

For a common circle parameter theta in R/Z, mark material v selected when theta belongs to the half-open arc [psi_v,psi_v+p_v) modulo 1. Length 0 is empty and length 1 is the whole circle. Exact alignment Hp-J psi in Z^R makes the three arcs of every row consecutive and partition the circle, proving actual exactness. Prior no-owner theorem gave the exact affine cycle image rank d=rank(YH|ker A)=d_R-(c-b), where c is the number of successor components and b the number of raw material components. We now allow nonzero alignment error without deleting any owner or row.

## 2. Approximate circle alignment and actual legal defect

Fix any p in P0 and real psi. On directed row a→b→c→a let e_1,e_2,e_3 be the three circular distances to integer of p_tail+psi_tail-psi_head, all in [0,1/2]. Anchor an ideal consecutive partition at actual start psi_a, with lengths p_a,p_b,p_c. Its b-start differs circularly from actual by at most e_1; its c-start differs by at most e_1+e_2 by the triangle inequality. Equal-length arcs whose starts differ circular distance t have symmetric-difference measure at most 2t (also true for lengths 0 or 1). Therefore the expected absolute row-count discrepancy F_r=|k_r-1| under the uniform common theta is at most 4e_1+2e_2: at each theta the ideal count is exactly one and the actual count differs by at most the number of changed memberships. The same argument anchoring at b and c gives the two cyclic permutations. Averaging these three valid upper bounds for the SAME actual row expectation yields

E_theta F_r <= 2(e_1+e_2+e_3).

This is not a random choice of anchor per physical material; it is averaging three bounds on one common parameter law. Thus for ANY integer wrap k in Z^R,

E_theta F <= 2 ||Hp-k-J psi||_1,   F=sum_actual_rows |k_r-1|.

Given cycle target z=Y k integral in the full fundamental-cycle coordinates, k can be chosen explicitly as its non-tree representative iota(z), zero on the forest. The rational LP minimizing ||Hp-iota(z)-J psi||_1 over psi attains

Q(YHp-z)=min_{Y b=YHp-z} ||b||_1.

Here Q is a norm on the cycle quotient; the equality uses ker Y=im J. Minimize jointly in p in P0 if desired. All quantities are rational for rational p,z, and original actual rows are retained. Anchor psi=0 in each raw component to remove lineality. With rational endpoints, sorting at most 2N arc endpoints and testing one point of each complementary interval finds a deterministic physical word of F≤2Q; half-open endpoint conventions also work, but interval interiors already cover the integral expected value. No assumption on independence of row or material events.

Let W be its selected count. If W≤N/3, it is legal, D=#rows with even selected count ≤F. Otherwise delete exactly T=W-N/3 selected materials. During each deletion use a material in a currently overfull row, which exists while W>N/3 (*sum row counts=3W*). Such a deletion decreases absolute defect on one row by 1 and increases it by at most 1 on each of the other two, so F increases by at most 1. Also 3T=sum_r(k_r-1)≤F before the deletions. Hence final D≤F+T≤4F/3, and

D ≤ (8/3) Q(YHp-z).

If require actual conflict-free packing, a stronger feasibility variant removes any selected material from an overfull row until all counts≤1. Each removal reduces total excess U=q_2+2q_3 by at least one, so at most U removals. The final uncovered-row count is N-3W_final≤q_0+2q_2+4q_3≤2F_initial. This gives D_pack≤4Q, not the sharper weight-legal bound. In the main B2 convention legal means W≤N/3 and parity defect D. Every returned word is explicitly checked on original physical rows, with the correct objective. There is no paid-row term because no row was dropped.

## 3. Saturated integer cycle lattice and short capture

Let V=YH ker_R A. Use exact rational elimination and integer Smith/Hermite normal forms to compute the affine integer cycle coset
(y_0+V) intersect Z^dim(cycle)=zbar+L Z^d,
where y_0=YH(1/3), if nonempty. For genuine exact YES it is nonempty because every binary exact cover supplies literal row alignment (start 0 or appropriate cyclic prefix), equivalently every directed closed walk has integer Hx gains since x integral; in particular YHx integer. If the affine integer coset is empty, no exact target. Distinguish the integer lattice Λ=V intersect Z^dim(cycle) and its rational Euclidean quotient image TΛ, T(v)=P_perp iota(v), with P_perp the exact orthogonal projector to (im J)^perp. T is an isomorphism onto an actual subspace; ||T v||_2 is minimal Euclidean norm among Yb=v. Q(v)≤sqrt(R)||Tv||_2 by Cauchy-Schwarz.

Enumerate actual integer representatives b supported on at most s ARCS, with |b_e|≤M. Keep v=Y b in V, and greedily take r independent nonzero such v. Then they are true saturated lattice vectors, with ||T v||_2≤M sqrt(s). Use the previous exact column-HNF primitive flag lemma, or the equivalent independently computed saturated prefix lattices, to extend these captured rational directions to a full integer lattice basis in which the first r Gram-Schmidt lengths are ≤M sqrt(s). Briefly, for each prefix of independent vectors w_i=T v_i, let L_i be its saturated lattice intersection. L_i/L_{i-1} is cyclic, choose an integer generator b_i compatible with all previous basis elements. Projection of w_i onto the new orthogonal direction is a nonzero integer multiple of the projection of b_i, so ||b_i^*||≤||w_i||. For polynomial exact bits use a one-shot HNF flag or compute each prefix saturation independently in input integer coordinates; no repeatedly multiplying growing bases is required.

Impose integrality only on the remaining k=d-r coordinates t_{r+1},...,t_d of z=YHp in that affine lattice basis. The actual projected LP body in k coordinates is compact, full-dimensional relative to those coordinates (uniform p=1/3 is a strict box-relative center and the linear image is surjective); exact rational separation and feasible p backfill use the original Ap=1. This is the same mixed integer projection backend as the prior owner theorem: deterministic fixed-dimension integer convex feasibility or randomized Reis-Rothvoss with appropriate amplification and only verified physical output. It is not ordinary coordinate pinning. On YES some integer residual profile is feasible. For any feasible p and fixed integer residual coordinates, subtract those lattice columns. Round only the first r coordinates by exact rational nearest-plane in the saturated prefix. The squared Euclidean quotient error is ≤(1/4)Σ_{i<=r}||b_i^*||²≤r M² s/4. Restore the fixed integer suffix, obtaining actual integer z in the affine cycle coset. Section 2 gives

Q(YHp-z)≤ (M/2) sqrt(3N r s),
D≤ (4M/3) sqrt(3N r s).

No owner PM or orientation repair is paid. With highgirth real-nullity d_R≤C N/g, this fraction is ≤(4M/3)sqrt(3Cs/g). Thus a measured short capture satisfying sM²/g sufficiently small and residual k sufficiently small provides actual fixed-gap YES recovery by the mixed backend and verified threshold. Enumeration of general sparse reps costs (3N)^{O(s)}(2M+1)^s; it is quasipolynomial for s=O(log N), bounded/logarithmic M. The mixed backend gives quasipolynomial time under its own small-k regime. The approximation threshold is measured, not implied by highgirth alone.

Prior explicit HNF/SNF and bit complexity details: c4-benign-native-actual-owner-cohomology-sparse-integer-edge-capture-saturated-HNF-flag-mixed-exact-residual-near-20261227-proof.md. Primary integer-feasibility specialization: c4-benign-native-actual-owner-cycle-integer-cohomology-lattice-saturation-SNF-separation-oracle-fixed-parameter-variable-p-near-20261227-proof.md. This extension only changes the arc quotient, count R=3N, and its direct physical rounding.

## 4. Actual successor graph and exact sparse split representation

Build a bipartite 3-regular graph S with out-copy u^+ and in-copy u^- of each actual physical material. Every row arc u→v places exactly one edge u^+v^- in S labeled by that physical row/arc occurrence. Let C(w) denote the original S component of vertex w. The quotient gradient subspace W in ker A consists exactly of
h_v = alpha_{C(v^+)}-alpha_{C(v^-)}.
Indeed on every row u→v→w→u, S edges identify the respective out and next in component, so Ah=0 by telescoping, and the actual starts psi_v=alpha_{C(v^-)} solve Hh-J psi=0. Conversely exact alignment gives these equalities. This is the DSU quotient from the no-owner rank proof, with only a harmless orientation sign convention.

For ANY b with v=Yb in V, there exist h in ker A and actual real starts psi such that
Hh-J psi=b.
Define lambda(v^+)=psi_v+h_v, lambda(v^-)=psi_v. On every actual S edge u^+v^-,
lambda(u^+)-lambda(v^-)=b_{uv}.
Let E0=supp b, |E0|≤s. Thus lambda is constant on each component of S-E0. There are at most s more components than originally (each deleted edge increases count by at most one; loops/parallel edges harmless). In each original component C, choose one reference piece (e.g. largest) and subtract its lambda value from ALL its pieces. This subtracts a vector h0 in W from h and leaves all edge differences b unchanged.

If b is integral, the normalized piece values are integers: in each original component contract every piece of S-E0. The contracted graph is connected; an edge crossing two pieces corresponds to a deleted physical arc with signed integer difference. Propagate from reference zero along any such path. Every piece has a simple path using at most s deleted edges, so |theta_piece|≤s M when |b_e|≤M.

Conversely, given arbitrary actual E0 and piece values theta (reference zero per old component), define

h_v=theta_piece(v^+)-theta_piece(v^-),
psi_v=theta_piece(v^-),
b_{uv}=theta_piece(u^+)-theta_piece(v^-).

They are integer for integer theta, and b=Hh-J psi, support contained in E0. On every intact physical row (all three arc occurrences outside E0), Ah=0 by telescoping. Impose Ah=0 only for the at most s original rows touched by E0. Test actual amplitude ≤M. Now v=Yb lies in V, and every sparse integral representative is obtained by this recipe. This is an exact constructive characterization of sparse representatives in the ACTUAL arc chart; it does not require target knowledge, and does not assume a sparse vector h (h may be a large piecewise cut).

Consequences for acquisition:
- For each E0, form its successor components mechanically and solve a small exact rational/integer kernel on at most s piece variables and at most s damaged physical row equations. The image in V is exact.
- Enumerating integral theta in [-sM,sM] costs at most (2sM+1)^s, but can be avoided for rational direction-span acquisition using elimination; short integer amplitude must then be individually verified, not assumed from the rational span.
- Enumerate actual E0 of bounded size. If no split or the split small-side volume test below rules out nonzero v, skip the potentially huge integer enumeration. Duplicate E0 and repeated arc row labels leave soundness unchanged.

## 5. Expansion obstruction for sparse capture (fixed actual orientation)

Let tau(E0) be the sum over original S components of size(C) minus size(largest component of C-E0). The preceding normalized representation shows that h-h0 is a true homogeneous kernel vector supported on at most tau(E0) physical materials: it can be nonzero only if at least one of its two out/in copies lies outside the reference piece. More sharply the number of DISTINCT such actual material IDs is enough. This is true even when original S has many components or quotient edges are loops. If tau(E0) is smaller than the true minimum nonzero support of ker A, h=h0 in W, so v=YHh=0. Hence NO nonzero sparse capture can use that cut, independent of its amplitudes.

For cubic high-Berge-girth g, any nonzero homogeneous real h has support at least

L_g = 3 * 2^{floor((g-1)/2)-1}    (g>=4).

Reason: restrict the raw bipartite incidence to nonzero materials and their touched rows. Every material has degree 3; every touched row has at least two supported materials since Ah=0 forbids a single nonzero. From a supported material, alternating nonbacktracking paths at material levels give at least three children at first level and factor at least two thereafter. Up to depth 2 floor((g-1)/2) edges in the original incidence graph (girth 2g), all such paths have distinct endpoints, else their union yields a cycle shorter than 2g. Counting only the last material level gives L_g. This conservative bound is sufficient; using the true minimum support if available only strengthens it.

If each original S component has edge expansion at least gamma>0, meaning |delta(U)|>=gamma |U| for every U of at most half its vertices, each nonlargest remaining piece has size at most half and its entire boundary lies in E0. Summing boundaries of these pieces counts each deleted arc at most twice, so tau(E0)≤2s/gamma. Therefore

2s/gamma < L_g   =>   rank of all s-supported captured quotient directions is zero.

This is orientation-specific and only a mechanism obstruction: it is not a lower bound on exact solving or on other non-sparse lattice rounding, and no generic expansion bound for the successor graph is claimed. Conversely large splits are necessary, not sufficient; the damaged-row linear constraints may still kill every quotient direction.

The successor S itself has girth at least g (a simple alternating S-cycle projects to cyclic nonbacktracking raw incidence walk, as checked in the prior no-owner rank note), so local small S components are impossible at large g. But long thin separations can exist; the above theorem allows mechanical acquisition without deleting physical rows. It is not a paid-row separator construction: all original Ah=0 equations remain in the split solve, and eventual phase rounding measures errors against every original row.

## 6. Scope and next concrete acquisition issue

This closes the rigorous transfer of the measured sparse basis rounding mechanism to the more flexible no-owner frame, and identifies precisely which *actual successor edge cuts* can supply short quotient directions. The NAV compiler-specific nongraphic projection obstruction gives linear d_arc+e on rank-light true Feige compiler lifts; that does not by itself rule out approximate sparse capture of a large part of d_arc. On the other hand, successor expansion can forbid such capture for a fixed frame. Neither small residual rank nor sufficiently many actual low-volume-boundary split directions is known for general B2 highgirth YES, so universal quasipolynomial or polynomial solving remains unproved. The next relevant structural question is to acquire a good orientation and genuine small successor separators on the actual reduction output, or to prove a precise mechanism-specific obstruction there, rather than assume a favorable abstract lattice basis.

Prior no-owner rank reference: c4-benign-native-actual-directed-ternary-row-arc-no-owner-successor-DSU-exact-cohomology-rank-orientation-graphic-recognition-20261227-proof.md; exact saturated basis shared XOR and affine MinRank: c4-benign-native-actual-directed-row-arc-saturated-real-kernel-binary-cuts-shared-XOR-complete-rank0-affine-minrank-partial-bank-20261227-proof.md.
