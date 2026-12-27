# Feige triple-deficit native affine KERNEL: actual source augmented transfer coordinate minor, TU-distance lower on rank-light lifts

2026-12-27 NAV. This is specifically the separately audited FEIGE triple-deficit compiler variant (not a claim for main RAL Petrank construction). It uses prior exact base real/GF2 affine chart and actual typed repetitions. Gives a bridge-specific necessary structural bound: a large intrinsic source TU-transfer rank deficit persists in the native affine kernel under rank-light lifts even when exact target decoding is easy. This rules out assuming a small TU-kernel tail on every image of this explicit reduction; no SAT/NP lower bound, no statement about arbitrary other randomized compilers.

## 1. Native affine integer kernel TU backend, with true binary material bounds

For any native actual square cubic incidence A, exact feasibility is Ax=1, x∈{0,1}^N (legal weight N/3 follows). Let K=ker_Z A, dimension d=dim_Q ker A. Suppose we have actual TU integer bank B⊂K of rank d-k, independent columns with actual A B=0 checked. No OR count clamp needed. First solve integer A z_ref=1 by SNF. If no integer affine origin, exact NO. Otherwise all integer affine solutions z=z_ref+v, v∈K.

Normalize B at actual unit pivot J: B B_J^-1=[I;C], C entries0,+/-1 and integral. Quotient map p(z)=z_N'−C z_J, kernel primitive B Z^(d-k). On the affine set, differences p(K_Q) have real/rational dimension k. Choose k actual coordinate evaluations I of p-space independent on p(K_Q). Equality of p_I on ANY two affine solutions implies p difference0, hence actual difference in B rational span and integer primitive bank.

For Boolean actual x, every coordinate p_I(x) lies [-N,N] (one actual material bit minus a +/-1 sum of at most |J|<=N-1 other bits; safe bound N). Enumerate (2N+1)^k integer quotient tuples, solve exact integer linear A z=1 and p_I(z)=q (SNF) for reference z0 if exists. For every actual Boolean target with same q, its difference from z0 is in B integer lattice. Solve TU feasibility 0<=z0+B t<=1 with bounded integer t domain containing every actual target coefficient (bound via unit pivot inverse applied to x_J-z0_J, polynomial bit). Integral RHS, signed bounds TU; exact integral LP vertex gives true x. Reject all profiles iff no binary exact word. Deterministic (2N+1)^k poly(input bits) exact native solver, QP if k=O(log N). This is weaker requirement than prior augmented image [A;I] near-full TU bank; only actual affine transfer kernel matters. It does not assume such bank available.

Define intrinsic delta(K)=d-max rank of actual TU integer bank contained in K. General coordinate-zero restriction and coordinate projection monotonicity from prior note: restrict bank by actual physical coordinates (normalize at unit pivot extending independent pinned rows, delete pivot columns), then project by deleting rows; TU and true lattice containment preserved. Rank codim cannot increase.

## 2. Recall exact Feige triple-deficit base homogeneous chart (actual signs)

Source proper exact-five OR3 with n original vars, m=5n/3 rows; optional connector clauses each with two previous reps and private fresh positive variable, total M clauses. Let signed source original incidence D_s (m x n) with sign sigma_i=+1 positive literal, -1 negative, one per actual occurrence. This note applies to parent archived Feige compiler, not Petrank/RAL necessarily.

For each occurrence i actual a_i,b_i and external zeros z_i,z'_i; rows (a_i,b_i,z_i), (a_i,b_next,z'_i). Each external zero z has actual private p,r,s,t with rows (p,r,z),(p,r,s),(z,s,t). Selector actual row (h_i,neg_i,l_i), neg_i=b_i if positive source lit else a_i. Each actual clause has three heads row (h1,h2,h3). Triple completion copies every partial row/material 3 times, each actual missing slot of partial x completed by private u,v and rows (x1,u,v),(x2,u,v),(x3,u,v).

Prior exact base proof (audited C4) gives full partial and completed GF2 and R nullities d0=56 M on completed stock, tied copies also in R. Recall real homogeneous formulas (dots for tangent):
     dot z_i=-dot a_i-dot b_i,
     dot z'_i=-dot a_i-dot b_next,
     dot s=dot z, dot t=-2 dot z, dot r=-dot p-dot z,
     sum heads dot h=0 within clause,
     dot l_i=-dot h_i-dot neg_i,
     dot v_slot=-dot x-dot u_slot.
Completion ties copies: all deficit labels tied by actual three slot equations; zero gadget t,p,r,s deficit and dot s=dot z ties degree3 external z; for a/b one neg label degree3, other deficit and tied external zero row ties it also; h,l both deficit. Therefore no hidden copy variation; full actual real and integer homogeneous equations with these free parameters (integer choices give integer actual directions).

Pin dot t=0 on actual zero-gadget t material coordinates (all base t, any/all tied copies). These are exact-valid Boolean target pins t=1 from GF2 XOR of three actual zero-gadget rows, but here only restrict TRANSFER DIRECTIONS. In real homogeneous chart dot z=dot s=0; all source tangent occurrence a/b complementary, a_i+b_i=0 and a_i+b_next=0, hence one source direction xi_v for all occurrences of variable v:
        dot a_i=xi_v, dot b_i=-xi_v,
        dot neg_i=-sigma_i xi_v.
Thus selector formula EXACTLY
        dot l_i=sigma_i xi_v-dot h_i.
Other private tangent axes p and slot u remain, with actual complements. One may also pin t-slot u/v readouts zero as known exact-valid; doesn't affect following projection because arbitrary source directions extend with those both zero.

## 3. Actual coordinate reduction of native kernel lattice to augmented source transfer lattice

In each ORIGINAL source clause choose fixed two occurrence positions 1,2; impose actual physical TRANSFER coordinate pins dot l_1=dot l_2=0 (one tied copy sufficient; all copies equivalent). Do NOT assume exact Boolean target l bits are always zero! These pins only restrict the bank under analysis, not solution space used to solve. Because dot l=sigma xi-dot h, get dot h_1=sigma_1 xi_1, dot h_2=sigma_2 xi_2, and actual head row dot h_3=-(dot h_1+dot h_2). Therefore remaining actual l material has
        dot l_3=sigma_3 xi_3-dot h_3
               =sigma_1 xi_1+sigma_2 xi_2+sigma_3 xi_3
               =(D_s xi)_clause.

Define physical coordinate projection pi on actual completed native labels: for each ORIGINAL variable retain one actual a occurrence representative, and for each ORIGINAL source clause retain its remaining actual l_3 representative. Let K0=ker_Z A_base, P all these actual t and chosen l-coordinate zero pins. Then EXACT integer image equality

      pi({v∈K0: v_P=0}) = { (xi,D_s xi): xi∈Z^n }.         (1)

Necessity from actual formulas above, xi read from integer material coordinates. Sufficiency/backfill for ANY integer xi (not Boolean): set each occurrence dot a=xi_v,dot b=-xi_v; for fresh connector variable choose xi=0; all external zeros/s/t zero; choose private p=r=0. For each original clause set head tangents as above and l by actual formula. For connector clauses no l pins needed, choose all head tangents zero (sum0), each l=-dot neg. All actual partial homogeneous equations hold. Repeat across three tied copies. For every missing slot of x choose dot u=0,dot v=-dot x; actual completion homogeneous rows all0, t slots both0. All integer, respects physical pins, exact original coordinate image. Thus also real rational image by linear span. This is a true **coordinate** restriction/projection of homogeneous integer transfer lattice, not just semantic OR equivalence of Boolean words.

Let Lambda_aug={ (xi,D_s xi): xi∈Z^n}, primitive rank n due first identity readout. Deleting those n identity rows projects exactly to Lambda_source=D_s Z^n. Therefore coordinate monotonicity
      delta(K0) >= delta(Lambda_aug) >= delta(Lambda_source).  (2)
This compares intrinsic rank distance to primitive TU banks, not requiring saturation Lambda_source.

In particular any source modular lower rank deficit (rank_Q D_s-rank_GF_p D_s) lower-bounds native base kernel TU tail. Our actual growing balanced cographic parity-pair source has index-two torsion rank a linear in live source, and actual full completion projection to live rows preserves its large intrinsic deficit. It is genuine connected proper exact-five SAT YES source (easy allzero), yet its Feige-variant native base kernel cannot have TU bank rank tail o(a). This is a method-parameter obstruction even on some YES stocks, not general lower bound on solving those sources.

## 4. Independently verified real rank-light typed lifts, at most e loss

Let final actual typed L-sheet lift of completed B0 retain every row incidence base type (same-base switches allowed). Repeating ANY actual real homogeneous base vector across fibers yields true homogeneous lift vector (each actual row contains the correct base types), and integer repeated maps likewise; repeated subspace V0 of real dimension d0. Conversely any actual fiberconstant real lift homogeneous vector descends to base because every typed row agrees with its base sum. Thus V0 exactly the repeated base kernel, independent of column permutations.

Assume independently verified lift GF2 nullity <=d0+e as in prior rank-light distribution theorem (or direct rank test). Then real nullity <= GF2 nullity (any nonsingular GF2 minor is nonzero integer determinant in R), so real full kernel V has dimension d0+e' with 0<=e'<=e. This uses earlier equality of base real and GF2 dimension d0, not generic across arbitrary base. No claim rank-light property on every random lift; previous separate repaired-distribution proof gives high probability events/acceptance in this Feige variant if its hypotheses hold.

Actual fiber-difference linear forms dot x_(v,j)-dot x_(v,0) on V have common nullspace V0, hence their span dimension e'. Choose e' independent such actual differences, and pin BOTH physical material readouts occurring in each form to zero. At most 2e' actual coordinate pins; resulting V_P lies in V0, with dim>=d0-e'. This is stronger than arbitrary difference pin, deliberately use actual coordinate pins to preserve TU bank. Any integer vector in V_P is repeated and descends integrally (coordinate values) to K0; no division by sheet count. No hidden type reconstruction need for lower bound, type history used only as proof of intrinsic obstacle.

Let B* ANY actual TU bank in integral native lift kernel, rank dim V-Delta (Delta its actual rank loss). Restrict to those coordinate pins by unit-pivot normalizing/delete as earlier; resulting TU span W⊂V0 has dim>=dim V-Delta-2e'=d0-Delta-e'. Thus codim of W in V0 <=Delta+e'. Integer basis columns repeated. Now impose same actual semantic t and chosen l_1,l_2 coordinate zero pins (one physical fiber representative each sufficient under repetition), preserving TU bank. Codim in full corresponding restricted repeated base subspace cannot increase (intersection). Project onto actual one material representative per source variable and remaining l_3 of each original clause, using physical coordinate projection (retain one actual fiber copy). Again TU persists and rank codim cannot increase. Actual projected integer columns belong Lambda_aug by (1); full repeated base target image Lambda_aug has rank n. Hence
       delta(Lambda_source) <= delta(Lambda_aug)
                            <= Delta+e'
                            <= Delta+e.
Take best native lift kernel bank:
       delta(ker_Z A_lift)+e >= delta(D_s).                   (3)

In rank-light lifts e<=1 (prior construction acceptance) this loses at most one extra dimension. Growing easy SAT parity-pair source has intrinsic delta(D_s) linear in source size (from actual torsion rank), so even with L polynomial in base size (and actual logarithmic native girth achieved by prior verified typed repair), delta(ker_Z A_lift) remains linear in source size, superlog in final N unless forbidden nonpolynomial L padding. Thus the exact native affine-kernel backend §1 cannot be assumed to have low rank tail on every image of THIS explicit randomized Feige reduction, even though prior blind exact fiberconstant source recovery works. No generic solver lower bound for these stocks, which may be easily solved by cographic free-shore/source bridge.

## 5. Scope: coordinate source minor and possible escape

This is an actual transfer-coordinate obstruction, stronger than observing high dimension. It holds only with the specific Feige canonical chart, actual t/l selector pins and independently verified real rank-light repetition. It is NOT asserted for all Petrank/RAL random native stock, arbitrary lifts with large extra real kernel, or all possible gap-preserving compilers. Non-coordinate aggregation or nonlinear source readout can evade the coordinate TU monotonicity (fiber sums are not row deletion; arbitrary linear pins not preserve TU). Even a one-hot explicit full 7-pattern clause menu with source readouts x_i=sum_{pattern} pattern_i h can still exhibit a similar source-sum coordinate minor by pinning all patterns except 111,110,101,011: tangent sum of four head phases0, top-head tangent then sum_i dot x_i. This illustrates why merely replacing selectors by redundant local menus may not remove structural source transfer complexity when actual coordinates permit that minor. This last observation applies only when those actual local pattern coordinates and unrestricted integer source tangents/backfill indeed supplied; not a universal gadget classification.

To leverage an alternative randomized promise-preserving compiler, one would need genuine low-tail bank acquisition on its distribution or a different backend; cannot infer it from standard gadget semantic equivalence, rank-light factor collapse or padding. No new finite run and no claim NP⊆QP/BPP.
