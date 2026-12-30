# Sign-preserving coset cancellation LP for a measured actual compatible evaluation menu

2026-12-28 C7. Generalizes previous rank-two actual row plane all-three-branch signed-min cancellation. Standard Walsh orthogonality/linear programming, prior Fourier coset and phase drift credited. New scoped use of exact local compatible (target-covering) profile menu to optimize uniform removable signed coefficient blocks, with measured weighted curvature envelope. Does not change actual restricted objective; certifies mass cancellation already inherent in all allowed affine restrictions. No generic favorable menu/rank/shrink. Strict shared-H source from mother remains calibration, no new raw.

## 1. Actual chart and compatible profile menu on H

Use verified actual target-covering affine odd chart x_i=a_i+ell_i·b over GF2, independent d bits, all original proper cubic rows odd. Physical W=C+sum_{ell≠0} c_ell chi_ell(b), actual signed coefficients c=(n1−n0)/2 from exact material normal/offset counts, net weights w=2|c|, chi_ell=(-1)^{ell·b}. True actual Q3=(3W−N)/2, W≥N/3, exact iff W=N/3. Scope same as previous row-plane proof.

Choose measured actual normal subspace H rank k (e.g. span of designated actual row normals, can acquire by Gaussian basis). For e∈H* (2^k possible evaluations, all attained in independent chart), any actual row whose three normals all lie in H has all physical bits fixed by e and offsets. Let T be the exact subset of e making **every chosen such actual row** count1; can use all H-contained rows. Complete finite enumeration 2^k with actual original row count verification. This is exact local compatible menu for those rows, NOT necessarily exact global target projection. Additional independently verified necessary local profile restrictions may intersect it, preserving coverage. If T empty no exact target on current covered chart; otherwise EVERY actual exact target's H evaluation belongs to T. Branch all e∈T, no target selected. In branch e, pin actual k independent parity evaluations, complement normal basis gives remaining d−k independent parameters; all original rows still odd.

Choose actual linear complement K to H and representatives x∈K of normal cosets x+H. For x≠0, all those labels nonzero (x outside H); missing actual coefficients 0. Under branch e, chi_{x+h}=chi_x chi_e(h). Coefficients of coset H itself become exact constants and handled separately; original C retained. No arbitrary signed coefficient treated as nonnegative weight except via abs sign-preserving extraction below.

Rank2 row-plane special: three distinct nonzero row normals span H, unique excluded e0 determined by e0(ell_i)=1+a_i; T all other three if that one row chosen. Previous twisted-min method removes block t chi_e0 across coset; its Walsh transform supported only at excluded phase e0. General T can have many excluded evaluations.

## 2. Exact per-coset sign-preserving cancellation LP

For each actual nonzero coset x+H let s_h=sign(c_{x+h}) if nonzero (arbitrary +1 if zero). Solve finite rational LP

    maximize sum_{h∈H} u_h
    0≤u_h≤|c_{x+h}|
    sum_{h∈H} s_h u_h chi_e(h)=0       for EVERY e∈T.            (1)

Feasible u=0. Define removed signed block d_h=s_h u_h, residual r_h=c_{x+h}−d_h. Since removal aligned sign and within original magnitude, exact

    sum_h |r_h| = sum_h |c_{x+h}| − sum_h u_h.                   (2)

For every allowed branch e, constraint says removed block's actual restricted contribution chi_x sum_h d_h chi_e(h)=0. Thus omit it EXACTLY for every exact-target-compatible restriction, no objective pay or target modification. The actual aggregated projected coefficient is

    c'_x(e)=sum_h r_h chi_e(h)=sum_h c_{x+h} chi_e(h),

and uniformly

    |c'_x(e)|≤sum_h |c_{x+h}|−sum_h u_h.                         (3)

Total physical net mass reduction measured by 2 sum u_h across nonzero cosets (coefficient L1 removal), additional cancellation upon actual signed aggregation may be larger. All original physical material IDs and rows remain, actual branch row checks mandatory. Formula (1) maximizes sign-preserving removable coefficient magnitude among blocks vanishing on every allowed profile, not arbitrary coefficient modification or per-branch exact cancellation. It is a precise finite convex cone-kernel LP. If T=H* all profiles allowed, Walsh independence forces d=0 (no nontrivial blanket deletion); if T empty target branch already NO. No generic positive optimum. For T the 3 rank2 allowed profiles, omitted Fourier support 1-dimensional spanned by excluded character, maximizing aligned amount reduces exactly to previous twisted common signed minimum (or zero if incompatible signs).

Since c actual rational half-integers but LP solution may fractional, removed mass is analytical signed coefficient decomposition; branch restrictions still exact same physical W and final material bits Boolean. No claim actual material IDs deleted. Constants and canceled zero normals counted correctly.

Each coset has 2^k variables, |T|≤2^k equalities, bounded rational coefficients 0,±1 and actual coefficient bounds. Group actual coefficient dictionary by coset via Gaussian projection; only cosets with any nonzero coefficient need processing (others u=0). Fill absent 2^k entries. Thus polynomial in explicit dictionary/bit sizes and 2^k; if measured k=O(log N), polynomial, |T| branches at most2^k polynomial. Larger k may expensive; no generic small. Standard rational LP exact.

## 3. Weighted curvature envelope optimization, actual branch solve

For chosen complement basis, representative x has actual projected coordinate support T_x. All labels in its coset have this SAME projected support when H evaluations pinned. True F=Q3 coefficient (3/2)c'_x. Pair mixed derivative absolute max bounded by6 times sum of |c'_x| containing that pair. Therefore for EVERY allowed branch and any gauge, measured positive-curvature budget bounded by

    Lambda(e) ≤ 6 sum_{x≠0} binom(|T_x|,2)|c'_x(e)|
              ≤ 6 sum_x binom(|T_x|,2) [sum_h |c_{x+h}|−sum_h u_{x,h}].     (4)

Here binomial factor zero for unary projected support. Thus instead of raw L1 objective, maximize weighted uniform envelope removal

    6 sum_x binom(|T_x|,2) sum_h u_{x,h}

over same independent coset LP constraints. Nonnegative per-coset constant factors, so maximizing each positive-weight coset's L1 objective already maximizes this weighted envelope for FIXED chosen complement. For zero-weight cosets may secondary maximize L1. Exact. This optimizes a guaranteed weighted curvature UPPER envelope among sign-preserving universal vanishing blocks, not actual branch curvature itself: actual c'_x(e) independent of extraction because removed component vanishes, and can be computed directly exactly for every e. Further cancellation/sign structure may make exact derivative budgets and gauge much smaller than (4). Coordinate rebase to H/complement can change support sizes; do NOT compare (4) to original high-support mass without measuring new T_x.

Mechanical acquisition can enumerate candidate H built from actual row planes (single plane mother theorem or measured growing bank), compute exact local T, actual coset LPs, bound (4), actual branch dictionaries and verified gauge/derivative/omitted rank backends. Choose measured favorable H by actual worst branch bound/runtime (or certificate score), not hidden target phases. Larger H may give larger T or smaller residual, no generic monotonic improvement under choice of complement/gauge. Branch all T; use exact submodular or measured omitted-rank NSZ when verified, else curvature correction if branch Lambda<epsilon N, else UNKNOWN. Can recursively acquire new actual subspaces in residual chart, applying only actual local target-safe menu restrictions. Total rank/branch budget measured; exact target survives one path at every step. For fixedgap promise global conclusion needs all target-possible terminal branches resolved or one true near witness; failure to find shrink is not native NO.

Mother strict shared-H actual analytic source remains calibration: rank2 actual shared row plane, T three nonzero evaluations, uniform four-coset material weights minimum extracts48t actual net mass all branches, two constant NO branches and one submod OR branch, N567t+21. This general LP reproduces that one-excluded-character extraction exactly; no new stock/strict improvement claimed here. Multiple-row menu may permit combinations of several excluded Fourier characters not possible in one row plane extraction, measured by (1), but do not assume any large optimum or favorable native structure.

No new raw, generic small rank or cancellation. Standard Fourier/LP ideas credited.
