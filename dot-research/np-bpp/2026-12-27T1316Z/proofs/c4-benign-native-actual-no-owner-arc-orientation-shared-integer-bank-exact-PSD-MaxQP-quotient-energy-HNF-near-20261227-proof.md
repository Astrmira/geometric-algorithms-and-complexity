# Actual no-owner arc orientation optimization: a shared integer-bank PSD MaxQP and measured quotient-energy near certificate

2026-12-27, C4. This is a different mechanical orientation-selection route, not an inherited orientation or a sparse-support representative hypothesis. It gives no universal small residual and no NP containment.

## 1. Exact orientation-dependent quadratic quotient energy

Let A be the actual square proper cubic native incidence matrix with N materials/rows. Choose a finite bank h_i (i=1,...,t) of true homogeneous real vectors Ah_i=0. For the ultimate lattice use each h_i integral; acquisition by saturated Smith integer kernel basis or any individually verified true integral direction is allowed. Nonnegative weights w_i are optional in the orientation objective. Treat every physical row occurrence independently, even if graph pairs or row signatures repeat.

Fix one canonical order a,b,c per actual row (e.g. raw ID order), and let epsilon_r=+1 select a→b→c→a, epsilon_r=-1 its reverse. For that orientation let H select the tail gain and J the directed gradient map of the actual 3N arcs. Let q_{2,epsilon}(h)=min_psi ||Hh-J psi||_2. This is exactly the Euclidean quotient norm of the cohomology direction YHh, where Y is any full fundamental-cycle matrix of that orientation. It is not merely an arbitrary least-squares proxy.

For one h and one row write t=psi+h/2 on the actual material coordinates. Let d=(t_b-t_a,t_c-t_b,t_a-t_c). Since h_a+h_b+h_c=0, the three FORWARD residuals are exactly

        -h_c/2-d_1,  -h_a/2-d_2,  -h_b/2-d_3.

Indeed h_a-(psi_b-psi_a)= (h_a+h_b)/2-d_1, and similarly. REVERSE residuals, indexing the same three unordered material pairs, are

        -h_c/2+d_1,  -h_a/2+d_2,  -h_b/2+d_3.

No signs are inferred from unknown target bits. Therefore squared row residual is

        sum_j d_j^2 + (1/4)(h_a^2+h_b^2+h_c^2)
         + epsilon_r [h_c(t_b-t_a)+h_a(t_c-t_b)+h_b(t_a-t_c)].

The bracket is a real linear function of t with coefficients

        B(h)_{a,r}=h_b-h_c,
        B(h)_{b,r}=h_c-h_a,
        B(h)_{c,r}=h_a-h_b,

and zero elsewhere. It sums to zero within that actual row. Let L be the graph Laplacian of the actual co-row undirected multigraph: include all 3 unordered pairs of each physical row with unit multiplicity. Then t^T L t is exactly sum of all pair differences squared, and the kernel consists of constants on each actual connected component. Every column of B(h) lies in im L because its entries are supported in one component and sum to zero. This handles disconnected inventories and repeated pair incidences. There is no division by a potentially singular matrix without anchoring: use L^+ on the orthogonal quotient or fix one actual coordinate t=0 in each component and invert its nonsingular principal minor; for these zero-sum linear loads the resulting scalar quadratic form is identical. All data and optimal quotient energies are exact rational for rational h.

By actual degree three, summing the constant terms gives C(h)=3||h||_2²/4. Eliminate t via t_*=-(1/2)L^+ B(h)epsilon, up to component constants. The exact equality is

        q_{2,epsilon}(h)^2
          = C(h) - (1/4) epsilon^T B(h)^T L^+ B(h)epsilon.

For a bank with shared epsilon, each vector has its own t_i, so the summed energy is exactly

        E(epsilon)=sum_i w_i q_{2,epsilon}(h_i)^2
                  = C - (1/4) epsilon^T M epsilon,
        C=(3/4)sum_i w_i ||h_i||²,
        M=sum_i w_i B(h_i)^T L^+ B(h_i) >=PSD 0.

Thus minimizing true aggregate quotient energy over ALL row orientations is precisely maximizing a computable positive-semidefinite quadratic form over actual row signs. This formulation never relies on inherited orientations or a preselected owner matching. Building M uses ordinary rational linear algebra (possibly dense, polynomial in N,t,input bit lengths); fixing actual component roots makes exact rank and bit complexity standard determinant bounds. The maximum sign value is at most 4C because every physical squared energy is nonnegative. The MinRank/XOR rank-zero result is a separate exact criterion; here directions may have nonzero quotient norms.

## 2. Mechanical sign acquisition and measured guarantee

Any actual sign choice gives a certifiable E by the exact quadratic formula, or by reconstructing each t_i and checking its actual arc residual. One can try spectral or local sign policies without claiming optimality; the exact measured E is what the eventual near guarantee uses.

For a standard global approximation, solve the PSD MaxQP relaxation max tr(MX) over X>=PSD0 with diagonal all ones, using a certified feasible (or suitably precision-controlled) correlation matrix. For any feasible realizable correlation X, Gaussian hyperplane signs have pair correlation (2/pi)arcsin(X_{rs}). The entrywise arcsine has expansion X+sum_{j>=1} a_j X^{∘(2j+1)}, a_j>=0. Each Hadamard power is PSD by repeated Schur product, and tr(M times any PSD matrix)>=0. By continuity at ±1, this proves

        E_random epsilon^T M epsilon >= (2/pi) tr(MX).

This is the classical PSD quadratic sign-rounding backend; no novelty or exact rational SDP optimum claim is needed. With a verified near-optimal relaxation, if true optimal energy is E_* then ideal expected residual is at most C-(2/pi)(C-E_*) plus the measured relaxation approximation term. More simply for any certified feasible X use the actual value S=tr(MX); if C>0, bounded sign value in [0,4C] implies a sample reaches at least (2/pi)S-delta C with probability at least delta/4 for 0<delta<1, unless that threshold is already nonpositive (automatic). This follows by splitting expectation at threshold and using the global upper bound 4C. Polynomially many independent samples for fixed delta, or standard finite-precision hyperplane backend with appropriate slack, may try acquisition; every returned sign and actual energy is verified exactly. If the measured threshold fails, report only failure/UNKNOWN. We do not assume exact rational optimizer attainment or that numerical SDP output is certified without checking. For C=0 the bank is zero (on positive weights) and energy zero trivially.

A simpler certifiable spectral bound for any approximate verified unit eigenvector of M with eigenvalue lambda (exact eigenpair for the displayed formula) is sign(u)^T M sign(u) >= lambda ||u||_1², because M>=PSD0 and the component along u has squared inner product ||u||_1². This is useful only when a dominant direction is measured nearly flat and carries enough energy. More generally the rational actual sign evaluation suffices even without eigenspace certification. These are selection policies, not additional universal spectral assumptions.

Importantly, the approximation factor is on CAPTURED energy C-E, not directly on the desired tiny residual E. Even when some orientation has E_*=0, the generic 2/pi guarantee allows residual (1-2/pi)C. If C is large this says nothing about a small fixed-gap defect. This is why direct rank-zero XOR or better instance-specific selection may still matter.

## 3. Integral direction bank and actual lattice rounding

Now use a verified actual INTEGER bank h_i, with unit weights for the directions whose total energy will certify rounding (arbitrary positive weights can be converted using their minimum or re-evaluate unweighted energy). Fix the selected physical orientation epsilon. Compute its actual fundamental cycle basis Y and v_i=YHh_i. Since H,Y integral, these are genuine integer homogeneous cohomology lattice vectors in V=YH ker_R A. Some may be zero or dependent; compute actual rank r and select an independent ordered subset after orientation, never count redundant directions as rank gain. Let d=dim V, k=d-r. If the h_i span the actual real kernel, their images automatically span V for EVERY orientation, so r=d; a saturated integer kernel basis is one possible mechanically acquired full bank. Its Euclidean lengths may be huge, and no favorable norm bound is assumed.

The affine integer cycle coset of YH(P0) in zbar+Λ (Λ=V intersect Z^cycle) is computed exactly by the prior SNF theorem; if it is empty there cannot be an exact cover. If nonempty, use the saturated prefix flag lemma on the independent v_i in their rational Euclidean quotient representation. The first r Gram-Schmidt lengths of a compatible full Λ lattice basis can be made individually at most the corresponding q_{2,epsilon}(h_i): a primitive generator of each saturated one-dimensional prefix quotient divides the projected integral vector, so its length cannot exceed that vector's length. Consequently

        sum_{j<=r} ||b_j^*||² <= sum_chosen q_{2,epsilon}(h_i)² <= E(epsilon)

for the verified unweighted bank, with exact polynomial-bit rational HNF construction from the earlier proof. Nonuniform lengths are allowed; choosing a minimum-weight independent subset by linear matroid greedy with weights q_2² can tighten this measured sum without changing any rank. There is no assumption that the actual h_i themselves are a saturated basis of cohomology; the saturation and affine offset are recomputed exactly.

Require integrality only in the remaining k lattice coordinates through the actual projected LP body
        p in [0,1]^N, Ap=1.
As in the earlier no-owner mixed sparse-capture theorem, these coordinates have a rational compact full-dimensional image (strict uniform center relative to the affine chart). On exact YES the projected integer residual body is feasible. Solve it by the prior fixed-dimensional mixed-integer oracle with its stated measured k and verification/one-sided failure scope. In the full-bank case k=0 no mixed integer search: simply take any p in the box chart, e.g. uniform p=1/3, with the actual affine lattice coset computed as above.

Subtract the chosen integer suffix, use deterministic exact nearest-plane rounding on the captured prefix, restore the suffix. The squared Euclidean quotient error is <=(1/4)sum_{j<=r}||b_j^*||²<=E/4. For R=3N actual arc occurrences, the L1 quotient error is at most sqrt(R) times the L2 error. Apply the prior no-owner cyclic three-anchor averaging theorem (all original rows present) and actual weight-legal trim:

        Q_1 <= (1/2) sqrt(3N E),
        D <= (8/3)Q_1 <= (4/3) sqrt(3N E).

Here D is the verified legal native parity defect with W<=N/3. Specifically, the common-circle endpoint enumeration gives actual F_abs<=2Q_1, deleting T<=F_abs/3 selected materials from true overfull rows gives D<=4F_abs/3. If one requires an actual conflict-free packing, the weaker D_pack<=4Q_1 also holds, as in the earlier proof. All original physical row counts are recomputed. A full bank with measured E<(3/16)epsilon² N thus certifies a legal word of D<epsilon N, or a captured rank bank with the same energy and a tractable actual residual k does so after its exact/mixed suffix search. This gives a genuine alternative conditional polynomial/quasipolynomial solver criterion WITHOUT sparse support. The source goal remains unresolved because we have not established any universal bound on E or k.

## 4. Why normalizing arbitrary real bank does not solve the difficulty

One may choose orthonormal REAL h_i spanning ker A, in which case C=3d_R/4, small O(N/g) at highgirth, and every orientation has E<=C. But this is NOT a lattice bank: its images generally are not integer cohomology lattice vectors, and rescaling real directions does not shrink primitive lattice Gram-Schmidt lengths. That tempting formal substitution would falsely turn the known real-nullity bound into a universal near algorithm. The integrality/saturation step above is essential. Even a short real quotient direction need not have any short nonzero lattice point. The explicit integer bank may have large lengths (indeed a highgirth nonzero integer homogeneous vector has many nonzero coordinates), and a constant-factor PSD energy optimization may leave too much residual. Thus verification of the actual integer-bank energy is the substantive measured condition, not an automatic consequence of rank.

References to earlier C4 exact foundations:
- c4-benign-native-actual-directed-ternary-row-arc-no-owner-successor-DSU-exact-cohomology-rank-orientation-graphic-recognition-20261227-proof.md
- c4-benign-native-actual-directed-row-arc-saturated-real-kernel-binary-cuts-shared-XOR-complete-rank0-affine-minrank-partial-bank-20261227-proof.md
- c4-benign-native-actual-owner-cohomology-sparse-integer-edge-capture-saturated-HNF-flag-mixed-exact-residual-near-20261227-proof.md
- c4-benign-native-actual-no-owner-arc-cohomology-quotient-norm-sparse-integer-split-capture-successor-expansion-near-20261227-proof.md

No new raw stock run, no generic small integer-bank energy or successful orientation promise, no general BPP lower or upper inclusion.
