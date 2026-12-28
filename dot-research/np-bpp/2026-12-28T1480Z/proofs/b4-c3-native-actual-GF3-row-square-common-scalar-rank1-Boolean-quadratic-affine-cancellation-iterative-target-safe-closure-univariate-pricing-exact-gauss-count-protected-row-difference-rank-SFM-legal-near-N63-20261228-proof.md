# GF3 actual row scalar consensus, rank-one quadratic affine cancellation and protected-row difference-rank near solver

Status: constructive actual homogeneous/affine source acquisition, exact safe closures and measured conditional solving, plus a fixed shortgirth proper cubic control. Credit C3's preceding actual GF3 local minority-owner and paired MaxLin3 reformulation for the basic row pattern and owner consensus; the new features here are the row S scalar rank-one quadratic representation, mechanical homogeneous-coefficient affine saturation (including full material Booleanity), univariate rank-one pricing/root propagation, exact odd-field Gauss backend and protected-row difference-span rank-density near construction. Standard degree-two linear cancellation, quadratic Gauss counting and submodular minimization are used as known algebraic tools, not claimed new generic algorithms. No universal rank bound, NP inclusion, highgirth solver or unapproved raw run. The only replay in this file is the predeclared analytic N63 shortgirth carrier; parent separately measured a raw GF3 saturation and verifies its own data in its companion archive.

## 1. Actual GF3 row scalar and exact target characterization

Use the actual material vector y∈GF(3)^N on the affine chart

  A y = 1,

where A is the actual proper square cubic row-material incidence matrix, each row three distinct material IDs and each material degree three. Gaussian elimination either finds an affine chart y=a+K phi with independent columns of K, phi∈GF3^d, or proves this system inconsistent. Inconsistency excludes a true Boolean exact-one word since every one would satisfy these equations. Exact physical target means binary x∈{0,1}^N with ordinary integer Ax=1, not merely a mod3 solution. For any binary x with Ax=1 mod3, ordinary row count in {0,1,2,3} must be exactly1; hence over binary physical words there is no ambiguity. The target legal W=N/3 follows by degree3.

The C3 owner observation: a row triple y_i,y_j,y_k summing to1 mod3 has exactly two equal residues m and one m+1. All equal or all distinct would sum zero in GF3, and when two equal m the third z satisfies 2m+z=z-m=1. The local sole owner is the minority material. Let b_(r,v)∈{0,1} be this owner's flag for material v in row r; it equals I(the other two residues coincide). For each actual row define

  S_r = sum_{v in r} y_v^2  (mod3).

In its pattern m,m,m+1, this gives S_r=3m^2+2m+1=1-m. Thus every actual local owner flag, regarded also as an F3 value, obeys

  b_(r,v) = y_v + S_r - 1.                                 (1)

When two actual row occurrences r,s belong to the SAME physical material v, their owner flags disagree iff S_r!=S_s, because their y_v term cancels. Thus the owner-pair mismatch count in C3's formulation is exactly the ordinary three-color cut boundary of the S_r values on the row-interaction multigraph (one pair edge for each two occurrences of a material, three such pair edges per material; keep actual multiplicities). This is an identity, not a probabilistic law or independence assumption. Exact coherent owners throughout a connected physical incidence component iff all its S_r are one constant S; then x_v = y_v+S-1 mod3 in that component is genuinely binary and gives the exact local owners. Adding a global GF3 constant c to y on a component preserves Ay=1 (three incidences) and shifts all S_r by 2c, so their differences are invariant. Fixing one arbitrary material phase to zero per component is existence-preserving for this common-S formulation, not a claim to preserve each target binary word itself.

A simpler ALL-BINARY-TARGET-SAFE formulation avoids arbitrary shifts:

  Q_r := S_r - 1 = 0 for every actual row r.               (2)

On Ay=1, this is equivalent to y itself being an actual exact binary word: S_r=1 forces m=0 and the row pattern is precisely 0,0,1. Since every material belongs to rows, all words are binary. Conversely any exact-one target x has x^2=x coordinatewise and S_r=1. Thus (2) plus the affine chart is EXACT, and every target x satisfying any prior necessary affine constraints is retained without a global gauge choice. The difference/common-S equations are also exact for existence on the unrestricted chart up to componentwise shift, but using (2) makes all-target affine closure especially transparent. For an arbitrarily externally restricted chart a global shift may leave it; do not claim target preservation under such a shift without checking.

There is an analogous even simpler bank of material Booleanity polynomials

  f_v=y_v^2-y_v.

They vanish iff y_v is 0 or1 in GF3. Together with Ay=1 they are equivalent to exact binary target. On the affine chart Q_r=sum_{v in r} f_v. Thus the full material polynomial span contains the row scalar equations. Including all material Booleanity rank-one quadratics in affine cancellation is a safe (possibly stronger) classical degree-two closure rather than a distinct nonlinear target.

## 2. Canonical row rank-one square normals and iterative exact affine cancellation

Order the materials of a row cyclically as (i,j,k). Its cyclic differences D1=y_j-y_k, D2=y_k-y_i, D3=y_i-y_j obey D1-D2=D2-D3=D3-D1=1 mod3 (using row sum1 and -2=1). Thus its three local owner choices are the three phases of ONE affine GF3 form, with known cyclic offsets. Every row's three difference forms have the same homogeneous normal up to the harmless choice of orientation. So there is one canonical projective row difference normal (possibly zero), not three unrelated normals.

Substitute y_k=1-y_i-y_j in S_r. Direct expansion in F3 gives

  S_r = 1 + y_i+y_j - (y_i-y_j)^2,
  Q_r = y_i+y_j - (y_i-y_j)^2.                              (3)

On chart y=a+K phi write t_r=K_i-K_j (row vector), c_r=a_i-a_j. Then

  Q_r = (a_i+a_j-c_r^2)
        + (K_i+K_j-2c_r t_r) phi - (t_r phi)^2.

Its homogeneous degree-two symmetric coefficient is minus the rank-one matrix P_r=t_r^T t_r. If t_r=0, the entire Q_r is affine. Represent the homogeneous coefficients either as upper triangular symmetric matrix entries (congruence-correct, offdiagonal polynomial coefficient equals twice matrix entry) or directly as polynomial monomial coefficients; these encodings are invertibly related because characteristic three is odd. For the material bank,

  f_v = (a_v^2-a_v) + (2a_v-1) K_v phi + (K_v phi)^2,

with homogeneous coefficient K_v^T K_v. For common-S existence instead form q_r=S_r-S_ref per connected component, with homogeneous difference P_ref-P_r and affine difference terms. These still necessary for every true binary target and invariant under component global shift.

**Mechanical rank-one affine cancellation algorithm.** Build rows of these homogeneous coefficient vectors over F3, carrying their affine coefficient/constant row of the selected exact polynomial bank. Perform ordinary Gaussian elimination on the HOMOGENEOUS coefficient columns and apply the same row operations to the affine part. Every zero homogeneous combination is now a carried affine polynomial which MUST equal zero at any exact target satisfying the bank. Compute all such affine equations at once (a full nullspace basis of the homogeneous row map suffices). If the affine system is inconsistent, no exact target exists. Otherwise solve the affine system and substitute an independent affine subchart phi=phi0+B psi. If rank dropped, recompute the rank-one normals and affine coefficients and repeat. Each nontrivial restriction strictly lowers phase dimension, so at most initial d rounds, all polynomial exact GF3 operations (O(N d^2) homogeneous bank storage up to representation choices, ordinary elimination overhead). If no additional affine rank remains, stop. All retained constraints are pointwise necessary exact target consequences. This is NOT a heuristic rank threshold or a pseudo-law inference. For the direct full row/material bank, the invariant is the exact set of binary target words on the original physical inventory; no genuine target removed. For a paid protected bank, the same closure is exact only for its chosen polynomial feasibility conditions, with scope below.

In the common-S formulation a reference row is arbitrary within each physical component, and a zero homogeneous dependence of differences yields a necessary affine relation. Using direct Q_r=S_r-1 permits all homogeneous dependencies (not just combinations of S with coefficient sum zero); it can additionally fix the otherwise free global shift by an affine relation. Including material f_v covers all row Q_r and may supply additional affine consequences. A stable bank need not be empty and can retain many nonlinear constraints, hence this is not an automatic solver. No generic rank shrink is claimed. Parent independently measured a strict raw affine reduction for its own GF3 bank; this note does not access or reproduce that raw input.

## 3. Univariate rank-one pricing, exact residual Gauss backend and its limitation

After affine saturation, every homogeneous dependence in the selected bank already has zero affine remainder as a polynomial on the retained chart. (Otherwise another affine rank drop or contradiction was available.) Therefore that bank's polynomial span is identified injectively with its homogeneous coefficient span. In particular if a candidate rank-one symmetric matrix t^T t lies in this measured span, recover one exact linear combination of the polynomials by GF3 elimination. Its affine part is unique because zero homogeneous combinations have zero affine part. Include actual row normals and material normals (with their actual signs), or a mechanically supplied/candidate short-sum direction bank; no assertion one can enumerate all virtual rank-one matrices in polynomial time. If for a nonzero t its carried linear part is proportional to t, this witnessed polynomial is a univariate quadratic in z=t phi with a computed constant term. Over F3 test z=0,1,2 exactly. No roots is a correct exact-target contradiction for the bank; one root is a new affine pin, reducing dimension; two roots is a necessary binary domain on that affine phase value (combine repeated/proportional directions consistently). Iterate unique-root affine pins with the homogeneous cancellation/rechart. A rank-one polynomial with genuinely independent linear part is not a univariate condition and must not be pinned by this rule. The individual row quadratics are already rank-one, so their univariate cases are free to scan. Full material Booleanity cancellation can itself produce some of these affine pins via additional combinations. This is a finite candidate pricing/rank-one propagation rule, not a generic promise that useful univariate constraints exist.

At any saturated chart choose a basis of its homogeneous coefficient span with rank k. Carry the corresponding k quadratic polynomials q_1,...,q_k. Since all homogeneous dependencies have identically zero affine residual, these basis equations are exactly equivalent to the selected whole polynomial bank. There is a deterministic exact count/feasibility method in 3^k times polynomial arithmetic, by the ordinary quadratic Gauss formula on an odd finite field. We state it exactly to avoid a numerical Fourier evaluation assumption.

With omega a primitive abstract cubic root of unity, the number of solutions on F3^d is

  Z = 3^(-k) sum_{lambda∈F3^k} sum_{phi∈F3^d}
                 omega^( sum_j lambda_j q_j(phi) ).

This is the standard character orthogonality expansion of all-zero output. Every inner exponent is a single affine quadratic. Express it as phi^T H phi + ell^T phi + c with symmetric H over F3. Congruence elimination diagonalizes H; if a nonzero form has all diagonal entries zero, a nonzero offdiagonal produces a nonzero diagonal on the sum of two coordinate vectors since 2!=0. Isolate pivots, leaving nondegenerate diagonal h_i∈{1,2} and radical variables. If the linear part has nonzero component on the radical, its inner character sum is zero by summing a free nontrivial linear character. Otherwise complete each nondegenerate square over F3, producing a shifted constant c' and

  omega^(c') 3^(d-rank H) product_i (1+2 omega^(h_i)).

Each scalar factor is exact since the two nonzero field values have square one. Work entirely in the integer ring Z[omega], omega^2=-1-omega, e.g. represent a+b omega as the integer pair (a,b); no approximate complex arithmetic. All intermediate magnitudes have polynomial bit length (bounded by exponentials in d+k), and the sum is an exact real integer divisible by 3^k. Hence count zero is a proof of infeasibility of the selected bank; positive gives an actual witness by recursively fixing a phase coordinate to one of 0,1,2 with positive restricted count. The same k polynomials under affine pins suffice for each count even if rank decreases. At most d such stages. The independent chart maps each phase to one actual y; for the complete direct Boolean target bank this is an exact binary solution count and verified witness; for a common-S unrestricted chart count additionally includes component global shift orbits and should not be called the binary count without accounting for them.

**Important full-bank rank limitation.** The canonical row difference normal bank has rank >=d-c where c is the number of physical incidence connected components: if a homogeneous chart direction h=K psi is annihilated by all t_r, two row entries equal imply all three equal (their homogeneous row sum is zero and -2=1), hence h is constant on each physical component. The kernel on the retained chart has dimension at most c. If a global-shift gauge was fixed in each component, the kernel is zero. The span of rank-one matrices t_r^T t_r has dimension at least the rank of its vector bank: choose independent t rows, invertible change of coordinate makes them distinct coordinate axes, whose outer squares are independent diagonal matrices. Thus for the FULL Q_r bank, k>=d-c (and the reference-difference homogeneous rank is at least d-c-1 in a connected component). The material Booleanity bank spans at least d via independent material coordinate readouts. Consequently a blanket assertion of low full nonlinear output rank is no better than enumerating the phase dimension (apart from the genuine affine saturation rank drops, a few gauge coordinates, and counting utility). This is a precise method boundary, not a complexity lower. Partial protected banks can have much smaller row-normal rank and are the stronger near application next.

## 4. Low-rank protected actual row acquisition and legal near decoding

Take any protected subset R of ACTUAL physical rows. Paid rows are its complement (count every actual occurrence; no invented logical weights). Let b = rank over F3 of the homogeneous canonical row difference normals {t_r:r∈R} on the currently verified chart. Select an independent basis from them and enumerate all 3^b possible values of its linear functionals. Because they are independent, each profile is extendible to some chart parameter; the known affine offsets determine every protected row's actual cyclic difference values. There are two rigorous constructive backends for each profile.

**Exact protected scalar rows.** To insist Q_r=0 for every protected row, formula (3) becomes an AFFINE equation y_i+y_j=(y_i-y_j)^2 once the row difference value has been fixed by the profile, in addition to the linear difference-profile pins on the chart. Solve the resulting affine system. It is exactly equivalent to the selected protected quadratic feasibility on that profile. On a feasible y, every protected row is already binary exact-one. (Indeed difference values0,1,2 and y_i+y_j equal their square give pair bits respectively 00,10,01, and the third determined by the exact mod3 row.) Any invalid residue2 material elsewhere can be clamped to a binary value arbitrarily, since a material appearing in even one protected row is already binary and cannot be such an invalid material. Thus no protected row is changed and every non-exact row belongs to the paid set. The weaker common-S protected conditions can likewise be solved after fixing squares using an extra scalar shift variable per physical component, but we do not need them for this direct method.

**Even weaker protected owner consistency.** Credit C3's local minority owner formulation: a fixed row difference profile already determines exactly one owner in each protected row regardless of y's value shift. Check only whether all protected occurrences of each physical material assign the same owner flag. If yes assign that actual material its consistent bit; fill materials with no protected occurrence arbitrarily (e.g. zero). Every protected row is exact by construction. This need NOT be affine-realizable as a global y or have a common row scalar across disconnected protected clusters; it is a direct verified binary physical word and may be easier to find than a globally realizable protected solution. Enumerating profiles from the actual linear chart compresses the search without assuming every independent row assignment is affinely realizable. Every true exact YES word in the original chart induces a profile feasible under either backend, since its local owners and binary values agree. If all profiles of a chosen protected set are infeasible even by the weaker backend, this is a correct exact-NO certificate (relative to already verified necessary chart restrictions). If some profile is feasible we construct a near word, not automatically a full exact target.

**Legal trim proof and actual gap.** Let x be the binary word after either backend, with at most P paid rows non-exact, and let a_j count actual rows of selected count j (j=0,1,2,3). Then Q=a0+a2+a3<=P and initial parity defect D0=a0+a2 (native convention: defect is even selected count, since complement z=1-x and each row degree3). Its weight W has 3W=a1+2a2+3a3. When N divisible by three, overweight excess satisfies 3(W-N/3)=a2+2a3-a0. If overweight delete exactly W-N/3 selected materials (arbitrary), each deletion changes parity at no more than three actual rows; otherwise no deletion. We obtain an actual legal word W<=N/3 and

  D <= a0+a2+max(0,a2+2a3-a0) <= 2Q <=2P.                   (4)

If N not divisible by3 the legal floor adds at most two to the bound, and exact YES is in any case impossible by incidence count; the target promise normally uses N divisible3. Verify the final physical weight and ALL actual rows directly, not a projected count. This is a genuine upper bound on actual legal D. An odd-only optimization lower, or failure of an incomplete branch search, is not a gap NO certificate. If a comparator yields small paid set as below and every profile is examined, actual YES guarantees a near witness, and promised fixedgap NO cannot have a verified legal near word below its gap threshold.

**Target-free mechanical low-rank protected acquisition.** On any verified chart (including after the necessary affine saturation above), measure the row-normal bank t_r. Its rank function rho(R) is a linear matroid submodular rank, with repeated/projectively equivalent actual directions naturally grouped by exact coefficients. For raw unit row weights let pay(R)=N-|R| (or use exact actual physical row multiplicity weights in a verified quotient). For lambda>0 solve by exact rational submodular minimization

  min_R [ lambda rho(R) + pay(R) ].

This is a submodular rank plus modular cost, with polynomial exact F3 rank/value oracle. We use the previous rank-density SFM backend; no guessed true target. If there is any comparator protected set R* with rank <=b0 and paid total <=eta, choosing lambda=eta/b0 (positive eta,b0) gives optimum <=2eta. Hence the mechanically obtained R satisfies

  rho(R)<=2b0,       pay(R)<=2eta.

For integer physical row counts eta and b0 unknown one can scan all feasible positive integer pairs (eta<=N, b0<=d) and their rational lambdas, retain the measured favorable tradeoffs, polynomial SFM overhead; or choose a desired threshold in advance. The zero-rank case selects all zero-normal rows, and the zero-paid case the full set if its rank cap is met. All rows of the same projective normal direction can be retained without extra rank once that direction is chosen, but offsets/owner tests remain distinct per actual physical row.

Then the protected profile algorithm has at most 3^(2b0) branches, polynomial work per branch. If a comparator on the measured chart has b0=O(log^2 N) this is conditional deterministic QP; if also 4eta is strictly below the fixedgap NO threshold, exact YES produces a legal near word by (4), and promised NO cannot. Equivalently measure the computed rank and paid count directly to certify the applicable runtime and near guarantee. If paid cost is large, a positive actual near witness can still be verified, but a feasible protected assignment which fails the desired near test does not imply NO. No generic low protected rank or sparse omitted-row mass is asserted.

A low homogeneous quadratic-difference span for a protected row bank also bounds its difference-normal span up to one reference direction, by the independent rank-one matrix argument above. Thus direct profile enumeration/affine linearization is simpler than invoking the full Gauss count for such a measured low-rank protected set. The constructive advance is actual protected physical row acquisition and rigorous pay, not assuming that solving arbitrary quadratic systems of high output rank is tractable.

## 5. Fixed analytic physical control N63: exact affine and univariate reductions

Use only the predeclared shortgirth logical force-one source with rows

  {F,a,b}, {F,a,c}, {F,b,c}.

Over GF3 row subtraction gives a=b=c=t, F=t+1, one free t. Its positive Boolean exact-one solution is unique logical t=0,F=1. Compile this actual positive logical inventory to a proper square cubic using the previously audited 21-times occurrence cloud, with explicit internal equality connectivity here. Triplicate each logical payload row (9 payload rows). For a logical variable of occurrence count d, each triplicated occurrence gets its own clone, total 3d; arrange clones in d triples P_j={C_(3j),C_(3j+1),C_(3j+2)} and d triples Q_j={C_(3j),C_(3(j+1 mod d)+1),C_(3(j+1 mod d)+2)}. This is two partitions and their overlap graph connected (cyclic links). For each triple add a fresh private pair p,q and the three actual rows {clone,p,q}, one per clone of the triple. Each clone appears in one payload and one cloud row of each partition; each fresh private material in exactly its three cloud rows. All rows proper and distinct because of the unique clone ownership and fresh private pairs. Within each cloud, row differences equate the three clones over ANY field, and the connected partitions force all clones of the logical variable equal. Each private pair has one independent free p and q=1-v-p, where v is the common logical material value.

Here d_F=3, d_a=d_b=d_c=2; total9 occurrences, so 27 clone material IDs, 18 cloud groups (36 distinct private IDs), N=63. Physical rows 9 payload plus54 cloud =63. Exact homogeneous GF3 nullity d=19 (logical t and 18 private p variables), with full affine parametrization as above. The replay independently checks raw GF3 row rank44, independence of this chart, its entire actual constant/normal row identities, each material degree3, and distinct rows on this one explicit mathematical construction.

Every payload row has values (t+1,t,t), hence S_r=1-t and Q_r=-t identically affine (its homogeneous row difference normal zero). The direct row scalar cancellation therefore forces t=0. At that point the 18 distinct cloud free splits are independent: six F=v1 groups have q=-p and Q=-p^2, while twelve v0 groups have q=1-p and Q=-p^2+p. Their distinct p^2 homogeneous directions are independent, so no further affine-only rank drop by the row scalar bank. The six v1 groups' univariate Q has unique GF3 root p=0; three duplicate row equations per such group give a rank6 affine pin. Remaining twelve Q roots are exactly {0,1}. Using the full material Booleanity bank, in a v1 group f_p=p^2-p and f_q=p^2+p cancel their homogeneous parts to pin p=0 automatically. In v0 groups f_p=f_q=p^2-p, no new affine pin. Thus the material bank obtains the same further reduction by affine cancellation rather than separate univariate root propagation.

Exact mechanical replay outcomes:

  first chart: d19, actual row scalar homogeneous rank18,
               affine cancellation rank1 -> d18;
  row scalar next: hom rank18, affine rank0 (stable);
  univariate row pricing on d18: 18 duplicate singleton row equations,
               independent affine rank6 -> d12;
  material Booleanity first: hom rank37, affine rank1 -> d18;
  material Booleanity next: hom rank18, affine rank6 -> d12;
  material next: hom rank12, affine rank0 (stable).

The remaining twelve independent v=0 private pairs may each select p=0 or1 with q=1-p. All clone flags fixed from logical t=0. Therefore the exact physical solution count is 2^12=4096, with weight W=21 (degree3 exact every row). The companion self-contained deterministic replay enumerates all 4096 actual full words, independently checks all 63 physical rows per word (258,048 checks) and W=21, as well as the rank-cancellation statistics and singleton roots. The proof of count completeness uses the exact cloud equality+private pair parametrization, not just finding these words. This is a strict shortgirth analytic control of acquisition and univariate closure, not a highgirth stock or new hardness claim.

Companion same stem including `-proof` plus `-replay.js` and `-result.json`. No other raw inventory was read or run in this worker. The mathematical results concern actual physical row identities, exact GF3 target-preserving affine closure, measured partial row-normal rank acquisition, and the checked legal trim bound, not a universal promise solver.
