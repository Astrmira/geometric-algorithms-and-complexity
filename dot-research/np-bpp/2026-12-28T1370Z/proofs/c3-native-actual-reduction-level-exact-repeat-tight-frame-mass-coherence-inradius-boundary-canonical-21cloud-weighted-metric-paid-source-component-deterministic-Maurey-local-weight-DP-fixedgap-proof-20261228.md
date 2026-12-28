# Actual reduction-level tight-frame mass: exact repetition, coherence obstruction, canonical cloud metric, and paid component solver

2026-12-28. C3, with Graph pairwise-index Maurey and frame provenance. Pure proof, no new raw stock. This is a measured structural theorem and a limitation of the full-box tight-frame method, not a general B2 solver or a complexity lower bound.

## 1. Conventions and exact-repeat invariance

The actual native inventory is a square 0/1 incidence matrix A with one row per actual owner and one column per actual material, every row and column of size three. Distinct physical material IDs are used even when a logical source has repeated slots. A legal binary word b has W(b)=sum b_i <= N/3. Its parity defect D(b) counts actual rows with even selected cardinality. Exact target means Ab=1 over the integers. Fixed-gap NO means every legal binary word has D>=delta N for a specified positive delta.

Write K=ker_R A and P={h in K: -1/3 <= h_i <= 2/3 for every i}, the full unpinned centered affine box. Sum h_i=0; for feasible x=1/3+h, E(x)=sum x_i(1-x_i)=2N/9-||h||^2. Let R^2=2N/9. In particular an actual exact target attains radius R. The previous native fixed-gap variance/rounding proof supplies legal rounding D<=3E (and improved constants); the current proof instead uses directly verified binary predictors.

A rational tight frame on a real direction space T consists of nonzero a_j in T and nonnegative rational w_j such that sum_j w_j a_j a_j^T=P_T. Interval widths Delta_j are measured over the domain (or valid containing intervals). Its ideal half-width atomic mass is

    M_0 = (1/2) sum_j w_j ||a_j|| Delta_j.

The rational Maurey implementation uses a rational s_j with ||a_j||<=s_j<=2||a_j|| and mass M=(1/2)sum w_j s_j Delta_j; thus M_0<=M<=2M_0. Directions of zero weight can be dropped. The secant width sum is Phi=sum w_j Delta_j^2 and the usual measured effective-width rank is Phi/max_j(w_j Delta_j^2) for Phi>0.

Consider a verified typed uniform-width L cover of a genuine base A0, where each incidence is replaced by a perfect matching. Assume the ACTUAL full real kernel is exactly the repeated base kernel. This last hypothesis is checked by actual rank equality plus the automatic inclusion of repeated base solutions, or comes from a separately proved accepted exact-repeat condition. It is not inferred from an arbitrary random lift. Define the isometry J from base coordinates to physical coordinates by Jv=repeat(v)/sqrt(L). Then

    K_L=J K_0,    P_L=sqrt(L) J P_0,    P_{K,L}=J P_{K,0} J^T.

The box equality follows because every repeated centered coordinate obeys its same base interval. The projection formula follows from the isometry, and is valid without any transitivity of the cover. Every physical tight frame pulls back to a base frame via J^T, and conversely. In fact use the unnormalized rational repetition map if implementing the frame: multiply weights by 1/L. Under the isometric identification, direction norms are unchanged and interval widths scale by sqrt(L). Hence for corresponding exact domain intervals, ideal atomic mass M_0 scales by sqrt(L), Phi scales by L, and effective-width rank is identical. These statements concern the best attainable ideal mass and exact intervals; conservative containing intervals can only worsen the corresponding bound. Rational upper-norm implementation can be transported with at most a constant factor, not necessarily exact sqrt(L) scaling if that number is irrational.

The actual Gaussian support width E_g sup_{h in P} g.h also scales by sqrt(L), because J^T standard Gaussian is a standard Gaussian on the base direction space. The exact-target radius R scales by sqrt(L). Thus normalized atomic mass, normalized Gaussian width, and the full-box secant effective-width parameter gain nothing from a uniform exact-real-repeat high-girth lift itself. A base fixed gap may worsen through a reduction; this cannot provide an improvement in a parameter normalized by the allowed physical defect.

The same equalities apply to verified repeated restrictions, with the corresponding shifted/scaled affine centers. If a cover has extra real modes, full-box equality is no longer justified. One may restrict to repeated modes only with a separate target-existence argument and verified decoder; no such argument is assumed generically.

## 2. Universal inradius/coherence lower bound for the UNPINNED full-box method

Let d=dim K>0, and ell=max_i (P_K)_{ii}, the largest coordinate leverage. For any unit vector u in K,

    ||u||_infty <= sqrt(ell).

This follows from u_i=<P_K e_i,u>. The entire centered segment +-u/(3||u||_infty) belongs to P, since every coordinate has absolute value at most 1/3. Therefore the width of the linear measurement u.h over P is at least 2/(3||u||_infty)>=2/(3 sqrt(ell)). This is an actual feasible-box lower bound, not an estimate from the code dimension alone.

Normalize any tight frame by u_j=a_j/||a_j|| and lambda_j=w_j||a_j||^2. Then sum lambda_j u_j u_j^T=P_K, and trace gives sum lambda_j=d. Substituting the width lower bound into the definition gives

    M_0 >= d/(3 sqrt(ell)),
    M_0/R >= d/sqrt(2N ell).                                      (1)

It holds for arbitrary real tight frames, including redundant ones, hence also for our finite rational banks or optimized nonnegative frame weights. If d=0 there is no nonzero direction and the lower bound is unnecessary.

For uniform leverage, ell=d/N, so M_0/R >= sqrt(d/2). More generally ell<=C d/N gives M_0/R>=sqrt(d/(2C)). In particular the measured Maurey certificate q=O(M^2/(delta N)) cannot be polylogarithmic on such a family when d is much larger than polylogarithmic, with delta fixed. This is a lower bound on this particular full-box atomic-mass certificate. It is NOT a lower bound on the number of atoms actually needed for some target, or on all target-free predictors, or on all algorithms. Safe nonlinear/existence-preserving restrictions, local box cells, non-tight atomic representations, and other solvers are outside it.

Under a verified exact-real-repeat L-cover, diagonal projection entries are exactly the corresponding base entries divided by L. Thus (1) preserves its normalized strength even if all deck automorphisms of the lift were hidden. Material transitivity of a base is sufficient for uniform leverage: coordinate permutations preserving the actual row set commute with the kernel projector, and trace then sets every diagonal to d/N.

A strict growing positive control is the previously proved actual cyclic tripartite triangle family: for odd m>=3 there are three disjoint vertex parts A_i,B_j,C_k (indices mod m), with every edge between different parts an actual material. The actual rows are the distinct triangles k=i+j+t, t=0,1,2. N=3m^2, each material appears in exactly three rows. The referenced full graphic cut/Fourier proof gives d_R=d_2=3m-1, connected proper incidence, and genuine YES (all edges of a fixed pair of parts are a target; every actual row has one). For clarity, the base is indeed material-transitive. Translations of indices (i,j,k)->(i+a,j+b,k+a+b) preserve each t and are transitive separately on the AB, AC and BC edges. Write the row relation with coordinates X=i,Y=j,Z=-k, so X+Y+Z belongs to {0,-1,-2}. In these coordinates any permutation of the three parts preserves that same row collection. Such permutations exchange the three edge classes. Hence the base projection leverage is uniform, as claimed. Apply the separately verified exact-repeat log-girth lift theorem to this positive family (or use any verified rank-preserving repeat lift); the real and binary kernel equal base repetition, using the real/binary rank sandwich where relevant since their base nullities agree. The lifted full-box ideal mass ratio remains at least sqrt((3m-1)/2). With polynomial lift width, this diverges polynomially in the final physical size, despite logarithmic girth and a true YES target. No fixed-gap NO property or new sampled lift is claimed for this control.

## 3. Canonical positive 21x occurrence-cloud metric

Consider a genuine positive logical exact-one source with M_rows=M_s owner occurrences, three logical slots per owner, and logical material multiplicities d_i>=1 counting all slots (possibly repeated logical slots). Thus sum_i d_i=3M_s. The previously proved proper occurrence-cloud compiler uses three payload copies of each owner. For each logical material i, 3d_i distinct physical clones are partitioned into triples on each of two shores, arranged so the incidence graph of the two triple partitions is connected for that logical material. Each triple group owns a fresh physical pair p_g,q_g. Each of its three distinct clones has an actual cloud row (clone,p_g,q_g). The physical counts are:

    clones 9M_s; triple groups 6M_s; pair materials 12M_s;
    payload rows 3M_s; cloud rows 18M_s; N=21M_s.

Every clone has one payload and two cloud incidences; every private pair material has three. All rows are proper physical triples. Connectedness of individual equality clouds forces all clone values for a logical material to agree in every real affine exact-one solution and every exact binary target. This does not rely on a local near assignment. In every such solution the pair sum for a group owned by value v_i is 1-v_i. Consequently in the existence question we can impose the canonical private pins p_g=0, q_g=1-v_i: an exact binary target persists after choosing these values, and the whole logical affine box is exactly represented by this restricted physical affine box. This operation preserves existence, not all physical targets. It can be used only with a verified source/compiler or verified blind inverse and private pair identities, not arbitrary raw frequency guesses.

For a varying logical assignment v, the canonical physical vector x(v) has all 3d_i clones equal to v_i, all d-independent-in-group p equal 0, and 2d_i q entries equal 1-v_i, per logical material. In particular, for a Boolean logical word b (even if it has logical bad rows),

    W_physical=6M_s+sum_i d_i b_i,
    D_physical=3 D_logical.

The cloud rows are all exact, and each logical owner parity is repeated in its three distinct physical payload rows. This is also true for repeated logical slots because the physical clones are distinct but equal in value. Therefore a weighted legal logical word sum d_i b_i<=M_s is an actual legal physical word. Do NOT substitute an unweighted count of logical materials for this weight when source degrees vary.

For any logical affine variation v-v', the physical squared Euclidean norm equals 5 sum_i d_i(v_i-v'_i)^2. Let L_log be the logical homogeneous kernel with weighted inner product <h,k>_d=sum d_i h_i k_i. The exact affine logical box contains its uniform vector 1/3, and sum d_i v_i=M_s for every feasible v, by summing the actual logical rows. Its centered norm and variance satisfy

    ||v-1/3||_d^2 = 2M_s/3 - E_d(v),
    E_d(v)=sum_i d_i v_i(1-v_i).

The canonical physical embedding of v=1/3 has centered offset h0 from the physical 1/3: clones zero, p entries -1/3 and q entries +1/3, 6M_s of each. Thus ||h0||^2=4M_s/3. This offset is orthogonal to every embedded logical homogeneous variation, since their dot product is -(2/3)sum d_i delta v_i=0. Accordingly

    ||x(v)-1/3||^2=4M_s/3+5||v-1/3||_d^2,
    E_physical(x(v))=5 E_d(v).

The logical target radius squared is 2M_s/3, physical target radius squared is 14M_s/3. The weighted logical direction space is carried to the canonical physical variation space by a sqrt(5)-scaled isometry. Tight frames (using the weighted inner product on the logical side) and Gaussian support widths of the centered directional domains therefore scale by sqrt(5), while squared secant widths scale by 5 and effective-width rank is unchanged. The ideal mass divided by full target radius changes only by sqrt(5/7) after these free private pins; the orthogonal fixed offset has no effect on centered Gaussian width. Rational implementations incur the same bounded norm approximation as in §1. The largest benefit here is removing the free private pair directions by a valid existence-preserving restriction, not shrinking the remaining intrinsic logical width. Uniform exact-repeat width L then gives exactly the invariance in §1.

This identifies a specific gap-facing limitation: source-to-native occurrence replication, by itself, does not give a polylogarithmic measured mass certificate on the intrinsic source. Nor can attaching a fixed easy exact block of size p improve the fundamental ratio M_0^2/(delta N): if the old guaranteed absolute defect threshold is G, fixed correct padding does not increase G (a deficit on the original block still extends with zero padding deficit), so the normalized guaranteed gap becomes G/(N+p). This last statement concerns independent exact padding, not arbitrary coupled reductions with stronger newly proved gaps.

## 4. Weighted paid source component solver with deterministic pairwise-index candidate compression

A more useful sufficient reduction-level condition is a cheap actual owner deletion that leaves locally low measured atomic mass. The following solves that class even when the sum of local ranks or global mass is huge. It uses the independent Graph/C3 pairwise-index Maurey proof, with its elementary weighted modification given here.

Suppose the source above is available/verified as an actual compiler source, or its exact relevant projected constraints, weights, and physical backfill are verified. Delete a measured set B of p logical owner occurrences, and take connected components of the remaining variable cooccurrence graph, including any isolated variables. Every retained owner is wholly inside a component. Retain the original full positive weights d_i, including all deleted incidences. For each component C let D_C=sum_{i in C} d_i. Define the local centered affine box from its retained rows, with uniform 1/3 center. This local box has direction T_C=ker_R A_C (with the retained actual logical slot coefficients), feasible by the uniform center even for repeated slots and isolated variables. Its weighted sum need not be fixed, which is why the local exact weight is an explicit DP state rather than assumed to be D_C/3.

Acquire or verify a rational tight frame in the weighted Hilbert space of T_C: with inner product <a,h>_d, identity sum_j w_j a_j <a_j,h>_d=h for all h in T_C. Each a_j lies in T_C. This is an exact rational matrix identity using D=diag(d_i) and the D-orthogonal projector P_{T_C,d}. Obtain rational measurement bounds l_j,u_j on <a_j,h>_d by exact LP over the local affine box (or valid conservative bounds). Set mu_j=(l_j+u_j)/2, s_j rational with ||a_j||_d<=s_j<=2||a_j||_d, unit-bounded atom b_j=a_j/s_j, m_j=w_j s_j(u_j-l_j)/2, mass M_C=sum_j m_j, and center v0=1/3+sum_j w_j a_j mu_j. One can use a dyadic power s_j bracketing the square root of the positive rational norm squared; it has polynomial bit length. Zero masses are dropped. If M_C=0, all nonzero measurement terms are fixed and the box consists of v0; use this one candidate.

Now fix epsilon>0. For each C with M_C>0, set

    q_C=max(1,ceil(8 M_C^2/(epsilon D_C))).                         (2)

A true logical exact global target v* restricts to this local box. More generally ANY desired local point v* in the box has

    v* = v0 + M_C E[sigma b_J],

where index J has known probabilities m_j/M_C and the unknown true sign mean conditional on J=j belongs to [-1,1]. This follows by expanding its measurements in the tight frame; the sign mean is (2<a_j,v*-1/3>_d-l_j-u_j)/(u_j-l_j) for nonzero masses. No target information is used by the algorithm to sample or enumerate indices.

Let a be the number of nonzero atoms. Choose a prime Q>=max(q_C,8a q_C) of size O(a q_C+1) (via finite search/sieving and Bertrand's bound, with Q=2 allowed for tiny cases). Round the rational index probabilities to counts k_j/Q summing to one, using floors and distributing the remaining count; each absolute error <=1/Q, total variation <=a/(2Q)<=1/(8q_C). For the rounded probabilities, imagine independent signs with the TRUE unknown conditional means, independently per position conditional on its index. The resulting atom mean differs in weighted norm from the original target-law atom mean by at most 2 TV; atom norm <=1.

Enumerate all Q^2 affine hash seeds A,B in F_Q; at q_C distinct field arguments t=0,...,q_C-1 form A t+B, with bins of sizes k_j giving indices. Under a uniformly random hash seed every pair of distinct positions is independent uniform on F_Q. Thus with the imagined independent conditional target-biased signs the signed atoms are pairwise independent. For a candidate

    \hat v = v0 + (M_C/q_C) sum_t sigma_t b_{J_t},

the expected squared weighted error from v* is bounded by the marginal bias squared plus variance:

    E ||\hat v-v*||_d^2
      <= (2M_C TV)^2 + M_C^2/q_C
      <= 2 M_C^2/q_C.                                           (3)

The variance calculation requires only pairwise independence in the weighted Hilbert space. In particular some hash seed AND some sign string has error no greater than (3), irrespective of the unknown sign means. Enumerate all 2^{q_C} sign strings for each hash seed. This is deterministic and includes that candidate. It uses no candidate-dependent LP or floating normal approximation. All vectors in the actual list are rational, and positive weights/integer d_i maintain polynomial arithmetic bit length for q_C polynomial in the original input size. The list size is O((a q_C+1)^2 2^{q_C}). This is the same compressed pairwise-index method as the earlier Graph/C3 frame proof; here it is applied independently with weighted norm and variable local material budgets.

For each candidate and EACH integer k in 0,...,D_C, solve exact weighted nearest binary assignment of total weight k:

    min over y_i in {0,1}, sum_i d_i y_i=k
        sum_{i in C} d_i (y_i-\hat v_i)^2.

This is ordinary additive subset-sum DP, retaining the better of choosing 0 or 1 at each coordinate and storing a witness; weights d_i are actual slot counts, so D_C<=3M_s and the DP has polynomial size, even when binary input notation permits large independent numbers in other problems. Infeasible k are omitted. For each k keep the found binary candidate whose actual retained logical parity defect in this component is least. All row checks use the original retained logical slot multiset and actual repetitions. No claim is made that this list solves the local parity problem exactly.

For a true global target, take its actual local k*=sum d_i v_i*. The good hash/sign candidate of (3) exists in the deterministic list, and the corresponding nearest binary assignment y of budget k* has squared distance to that candidate no larger than v*. The triangle inequality therefore gives

    sum_i d_i |y_i-v_i*|
       = ||y-v*||_d^2
       <= 4||\hat v-v*||_d^2
       <= 8M_C^2/q_C <= epsilon D_C.                            (4)

If M_C=0, the point itself is v* and exact. A retained logical row can change its parity only if some changed material occurs in that row, so the number of retained bad rows is at most the weighted Hamming count in (4), because every changed logical material has at most d_i retained owner slots. The stored candidate for that budget is at least as good in retained defect. This reasoning also covers isolated materials and repeated logical slots; incidences are counted with multiplicity, a sound upper bound even if parity cancellations occur.

Finally use an additive knapsack DP across components, indexed by total actual logical incidence weight K, to minimize the sum of stored retained defects subject to K<=M_s. It uses only polynomially many states (and each component's polynomial table). The unknown true global target has total weight exactly M_s, so its collection of local budgets participates in this DP and proves that the output has retained logical defect at most epsilon sum_C D_C=3 epsilon M_s. Put back the p deleted logical rows, adding at most p parity defects. Therefore on every true source YES the verified backfilled physical word has

    W<=N/3,
    D_physical <= 3p + 9 epsilon M_s,     N=21M_s.                (5)

No retained rows, weights, or physical pair incidences are silently discarded by legality. On arbitrary source inputs the procedure still returns an actual legal binary physical word (or checks and rejects an invalid supplied structural certificate), but the bound (5) is conditional on source YES. If its measured parameters satisfy

    3p+9 epsilon M_s < delta * 21M_s,

it distinguishes native exact YES from the specified native fixed-gap NO on this verified structural class by actual physical witness threshold. Under an actual uniform typed L cover, repeating the backfill multiplies both defect and size by L. For a decision algorithm on the raw cover, descent of a true physical YES to a true source YES is required, e.g. verified full real repetition plus the source inverse above. In the independently accepted joint-good fixedgap reduction, use its guarantee separately; exact rank alone is not a fixedgap theorem. In a reduction proof where the source is known internally, no blind parser is needed; in an arbitrary raw instance, source acquisition and exact physical backfill must be checked.

If the number and bit sizes of frames and their atoms per component are polynomial in N, and every q_C is O(log N), the local enumerations and both DPs cost deterministic polynomial time. If every q_C=O(log^2 N), they cost deterministic N^{O(log N)} time. One may cap q_C and report UNKNOWN when structural parameters exceed the measured regime; there is no generic small parameter statement. Fixed positive delta and epsilon are sufficient for the stated fixed-gap regime. The global rank and even a natural global additive atomic mass may be large: only the maximum local sampling length enters these time exponents, because the coupling in the composition is one polynomial-sized integer weight budget, not a product of local sign lists.

Exactly the same construction applies directly to a native inventory after paying p whole actual rows: take d_i=1, components of retained cooccurrence, use local unweighted tight frames and exact local cardinality DP, combine under total N/3, and get D<=p+epsilon N on true YES without any compiler. For that version a verified nonuniform affine center can be used in place of uniform if the whole target-containing domain is correspondingly represented.

## 5. Scope and provenance

This proof reuses our earlier exact-repeat lift, 21x occurrence-cloud equality/private-pair backfill, and the deterministic Graph/C3 pairwise-index Maurey proof. The latter's simple variance argument remains exact in a weighted rational Hilbert space. The newly proved parts are the lift/canonical-metric parameter invariance, the universal full-box coherence mass bound (with a strict actual transitive positive family), and the weighted paid owner-component composition eliminating any product enumeration of local candidates. Graph's independent block-local width theorem and frame weight LP are adjacent, not claimed here; clause-owner deletion and integer incidence budget are explicit in our source version.

Reference stems in the campaign archive:
- c3-graph-native-actual-fixedgap-rational-tight-frame-bounded-atom-Maurey-fair-sign-domination-deterministic-pairwise-index-field-seed-compressed-complete-sign-topk-legal-near-polynomial-QP-measured-proof-20261228.md
- c3-native-actual-complete-tripartite-cyclic-three-Latin-triangle-cubic-full-graphic-cut-Fourier-rank-unbounded-minimum-derivative-rank-affine-target-span-exact-repeat-loggirth-YES-method-boundary-proof-20261228.md
- c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md
- c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md

The existing fixedgap reduction gives no general bound ensuring small p, small local frame mass, a favorable verified decomposition, or an existence-preserving restricted domain with low coherence. In particular simply propagating a high-girth lift or private cloud compiler does not establish desired quasipolynomial time. The results above do not establish NP subset BPTIME(n^{O(log n)}) or NP subset BPP.
