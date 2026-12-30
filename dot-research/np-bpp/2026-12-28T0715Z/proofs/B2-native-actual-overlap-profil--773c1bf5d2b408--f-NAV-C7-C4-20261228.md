# Actual overlap-profile permutation network: measured connection-Laplacian global lower, direct physical defect charge

NAV, 2026-12-28. Compact complement to actual local profile conflict packing and direct arbitrary legal-word load lower. When local target covers have verified permutation agreement on actual shared-label bundles, a global connection/signed Laplacian can certify positive menu-distance lower even if every small conflict cluster is compatible. Standard connection graph Laplacian and spectral relaxation credited; C3 source permutation approximation and C4 spectral upper unrelated to this exact lower-charge integration. No generic positive eigenvalue or load, no new raw inventory.

## 1. Actual overlap compatibility and exact distance charging

Use actual local module menus T_B on assigned physical material sets M_B, each cover of its true local targets and possibly extra profiles. Give each nonempty menu an actual state indexing by [q] within a connected component of the following overlap network (different independent components can have different q). Distinct labels correspond to specified actual boundary profiles; no hidden category alignment. For an edge e oriented B→C choose an explicit shared physical material subset J_e⊆M_B∩M_C. Verify on EVERY pair of actual listed profiles that
    their predicted bits agree on J_e  iff  t_C=pi_e(t_B),
where pi_e is a verified permutation of [q]. If this special property fails, no such edge used by this theorem (other constraints may be handled differently). Spurious listed profiles must also pass this verification or be removed only by a separate true target necessity proof. Every incompatible profile pair has an actual Hamming disagreement on J_e; compute
    delta_e = min_(t_C !=pi_e(t_B)) Hamming_(J_e)(profiles)>0
if q>=2 (q1 edges irrelevant). This uses the genuine shared material labels, not same-length bundles. For q=2 it is a signed compatibility edge.

Choose actual nonnegative rational edge charging weights a_e, and module distance weights c_B such that for every assigned physical label i∈M_B
    sum_(e incident to B with i∈J_e) a_e <= c_B.                           (1)
Thus each local physical mismatch is charged at most its allowed module weight. Define omega_e=a_e delta_e and E_phys(x)=sum_B c_B d_(M_B)(x,T_B) on any actual full Boolean word x. For every B choose a nearest actual listed profile t_B to x on its M_B. For an incompatible edge, the two predicted profiles disagree on at least delta_e actual common labels. At each such label at least one prediction differs from the actual x label. Hence
    sum_e omega_e 1[t_C!=pi_e(t_B)]
        <= sum_e a_e [d_(J_e)(x,t_B)+d_(J_e)(x,t_C)]
        <= E_phys(x),                                                     (2)
by (1). The last inequality counts every shared label via its incident overlap charges; repeated overlaps are not magically disjoint. In particular a certified lower bound on the minimum weighted permutation-disagreement cost over *all* network state assignments is a valid lower bound on E_phys over *all actual physical words*. We made no global consistency or extendibility assumption on the listed profiles; using spurious profiles can only weaken this lower objective. The cover is necessary for true exact targets, so true targets have E_phys=0.

## 2. Global centered-vector spectral lower, exact rational certification

Let e_a be standard q-dimensional real coordinate vector, and for a choice t_B put
    u_B=e_(t_B)−(1/q)·1.
This lies in the true blockwise zero-sum subspace, with squared Euclidean norm 1−1/q. The permutation matrix P_e sends e_a to e_(pi_e(a)), fixes 1. Therefore
    ||u_C−P_e u_B||² = 0 if compatible, exactly 2 otherwise.
Define the actual weighted symmetric connection Laplacian L by its quadratic form on block vectors u:
    u^T L u = sum_e omega_e ||u_C−P_e u_B||².
It is rational PSD by construction (weighted incidence Gram). Orientation choice consistent; reverse edge has transpose permutation. The uncentered constant all-ones per label block is a trivial zero direction and must not be mistaken for an obstruction. Choose actual nonnegative rational vertex weights m_B. Suppose an exact rational test certifies
    u^T L u >= lambda sum_B m_B ||u_B||²
for EVERY vector in the direct sum of the per-block zero-sum subspaces, with some lambda>=0. This is a measured spectral premise. Verify it by forming a rational basis for that subspace (e_i−e_q independently per block), and checking the rational symmetric matrix of L−lambda diag_B(m_B I) restricted to that basis is PSD by exact arithmetic. No numerical eigenvalue tolerance or assumption of an orthonormal rational basis. One may acquire a rational smaller lower lambda by exact PSD tests; if no positive lower found then this route gives at most zero. If some m_B=0/graphs disconnected, the identical PSD test covers that circumstance. The guarantee applies only to the verified subspace/weights, not arbitrary group representations.

For any discrete assignment of module states, apply this to its centered onehot vectors. The actual weighted disagreement objective obeys
    sum_e omega_e 1[t_C!=pi_e(t_B)]
       = (1/2) u^T L u
       >= (lambda/2)(1−1/q) sum_B m_B.
By (2) this is a true lower E_L on E_phys. If the actual distance objective has integer/rational fixed denominator, round the lower UP to the next feasible objective lattice value (e.g. ceiling for integer E_phys) when it is not already integral. This uses only actual discrete objective gap. Different q components sum independent lower bounds. This is a spectral relaxation lower, not spectral rounding or guarantee a positive lambda on arbitrary source. If all profiles have a compatible global assignment, the corresponding centered nonzero vector prevents a positive certificate with positive total vertex weight, as expected.

Import the previous actual local virtual-basis/physical-load theorem for the SAME weighted menu objective and full original physical row IDs. Its independently verified aggregate bound on every original legal word is E_phys(x)<= (4 B0+G0)D(x) (or sharper actual count-type normalization). Thus if 4 B0+G0>0 the measured spectral/minimization lower E_L gives
    D(x)>= E_L/(4 B0+G0) for EVERY original actual legal x.
No global odd-chart proximity or exact multiple-profile gluing assumed; the inequality used actual shared labels directly. A fixed positive physical gap follows only when the actual lower/loads have the required measured scaling. Sparse local menu covers, permutation edge structure, overlap charging, spectral lower, and physical loads are all separate checks. We do not claim arbitrary source has these.

## 3. Strict long odd-cycle global incompatibility missing all proper local cluster contradictions

Take odd n>=3 actual logical Boolean materials x_i around a cycle. For each edge i,i+1 give fresh positive force motif
    (P_i,F_i,G_i), (P_i,F_i,H_i), (P_i,G_i,H_i)
forcing F_i=G_i=H_i=0, P_i=1 by true Boolean row sums. Add actual positive row (x_i,x_(i+1),F_i), hence opposite x bits. Logical rows all proper distinct, connected via shared x_i around cycle. Actual logical degrees x_i2, F_i3, P_i3, G_i/H_i2; M0=4n. Use the verified ordinary 21× occurrence-cloud completion (three payload copies per logical row and two triple partitions with private pairs per variable), giving actual connected proper square cubic BASE N=84n. No raw lift run.

One local module per edge contains all its four logical rows' actual payload copies and all equality cloud rows of their involved logical materials (x_i,x_(i+1),P_i,F_i,G_i,H_i). Sum logical degrees of these involved materials 2+2+3+3+2+2=14, so <=98 actual local labels and <=6·14+12=96 actual local rows. Exact local words enforce cloud copies equal, the true force motif zero, and edge opposite x bits. Choose actual one representative clone per x_i, the SAME one in both adjacent modules, with M_i the two endpoint representatives. Exact local menu is {(0,1),(1,0)}, each extends to local exact values. Actual local assigned mismatch d_i is0 if its two physical representative bits opposite,1 if same. If d_i=1 at least one actual selected local row count fails (otherwise all exact implies opposite). This gives direct physical local load as in previous conflict control: d_i<=Σ_{r∈R_i} 1[integerbad_r], with exact identity 1[bad]=|w_r^act|/4+d_r/2. Each original actual row appears in at most two local modules (shared core x_i cloud groups twice, force/payload private rows once). Therefore E_phys=Σ_i d_i<=2 Q_bad<=3D on every original legal word. This actual load proof uses no global odd chart.

For ANY proper subset of the n edge modules, its logical edge set is a forest of paths on an odd cycle with at least one edge missing. There exists a simultaneous opposite assignment of their shared endpoint representative bits, so their genuine local menus are compatible. Every conflict cluster of fewer than n of THESE edge modules has exact delta=0. Thus their local cluster-packing conflict lower is zero if not using a global cycle cluster. This is a concrete scope limitation for small such clusters, not all conceivable local module choices on the larger physical inventory.

However index each edge module's two profiles by the bit a_i at its first endpoint (next endpoint necessarily 1−a_i). Adjacent edge modules share the actual representative x_(i+1), so verified compatibility is exactly the swap permutation on two states: a_(i+1)=1−a_i. Each actual assigned representative lies in one overlap per module endpoint, so (1) holds with edge weights a_e=1,module c_B=1; delta_e=1. The resulting actual overlap network is an all-negative signed cycle of odd length n.

There is an explicit rational global spectral lower (no trig or spectral oracle). For any real sequence z_i on this cycle, set r_i=z_i+z_(i+1). Since n is odd, telescoping cyclic alternating sum gives
    2 z_i = sum_(j=0..n−1) (−1)^j r_(i+j).
Cauchy-Schwarz yields 4 z_i²<=n sum_j r_j². Sum over i: sum r_i² >= (4/n²) sum z_i². On each blockwise zero-sum 2-label vector u_i=(z_i,−z_i), the swap acts as −Id, energy is 2 sum r_i², norm²=2 sum z_i². Thus exact rational connection PSD certificate lambda=4/n² with all m_B=1. Section2 gives weighted disagreement lower (lambda/2)(1/2)n=1/n>0. Since true mismatch cost E_phys integer, E_phys>=1. Consequently original legal D>=1/3 (indeed integer D>=1) by the actual local row load charge. The exact problem is NO. This global positivity was not supplied by any proper cluster contradiction of the stated edge modules. It is of course also the elementary odd-cycle inconsistency; no hardness novelty claimed. The normalized gap vanishes as n grows, and the spectral lambda does not stay constant, so no fixedgap conclusion from this control. A measured constant lambda and linear vertex weight on another actual network with bounded physical loads would yield a genuine fixedgap lower by the general theorem.

This is an analytic proper physical base control, not a newly generated highgirth lift, no claim its bounded local load transports to lifted graph. Exact compatibility menus, physical overlaps and legal charge verified in the given construction.

## 4. Scope

Global spectral lower can close some menu contradictions without enumerating a large cluster. It is conditional on actual permutation overlap relations, measured charge weights, rational positive spectral certificate on the correct centered subspace, and independently verified physical robust loads. It gives no generic lower value, no approximate rounding claim, no arbitrary highgirth gap transfer, and no general NP⊆QP/BPP proof.
