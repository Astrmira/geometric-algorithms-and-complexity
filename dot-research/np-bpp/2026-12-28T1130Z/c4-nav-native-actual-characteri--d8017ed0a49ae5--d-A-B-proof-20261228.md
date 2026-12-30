# Exact maximum characteristic-3 first seam over all distinct-shift row orientations by linear matroid intersection

2026-12-28 C4–NAV. New constructive theorem after the nilpotent GF3 triangular seam regression (9,810B). NAV confirms this is not his prior GF4 row-option rank or actual left/right incidence multi-twist MI: here row shift orientations, cyclic right differences, exact FIRST seam rank. Full second seam and simultaneous GF4 primitive rank not optimized. Fixed previous A/B support controls with deterministic orientation design and exhaustive 2^n orientation distributions as separate small actual algebra experiment authorized by root; no new highgirth stock or optimizer retune. No general exact cover/gap transfer.

## 1. Row orientation reduction in characteristic3

Actual proper square cubic base A, each row r has three distinct material columns in a fixed order a,b,c. Work over GF3. Let V be a matrix whose d columns are a basis of right kernel of A, and U whose d columns are basis of left kernel ker Aᵀ (square base nullity d). Write v_a,v_b,v_c for row coordinate readout vectors of V, and u_r for row r of U. Since V lies in kernel, v_a+v_b+v_c=0 on actual row. In characteristic3 this implies

             v_a−v_b = v_b−v_c = v_c−v_a =: d_r.

Indeed v_b−v_c=v_a+2v_b=v_a−v_b, and v_c−v_a=−2v_a−v_b likewise. Reverse differences negate. A distinct-shift actual cyclic3 row uses permutation q_a,q_b,q_c of 0,1,2. Its C row as in seam note multiplies V to

         (CV)_r = q_a v_a+q_b v_b+q_c v_c = ε_r d_r,

with ε_r∈{+1,−1}, orientation sign: coefficient0 disappears and 2=−1. All cyclic differences equal, so exact value independent of which slot receives zero, except orientation. Conversely choose canonical shifts (1,2,0) for +, (2,1,0) for −, generating either desired sign. The other four distinct-shift permutations amount to adding a common cyclic shift to all three slots in that row, modulo3, corresponding to relabeling its raw row sheet t. This is row gauge/permutation, preserves full raw ranks over every field, physical connectivity and status; thus TWO orientation choices per base row represent all distinct-shift row assignments for rank. C V unchanged under common shift because A V=0. d_r can be zero (if right row readouts equal), no difficulty.

First seam L=π C|ker A (from prior triangular T) can be represented exactly by d×d matrix Uᵀ C V: map π to left-readout evaluation Uᵀ, which kills im A and has rank d, so induces isomorphism of cokernel onto F3^d. Thus

            L(ε) = Σ_r ε_r u_rᵀ d_r = Uᵀ diag(ε) D,

where D has row vectors d_r. This is a sum of fixed actual rank-one row contributions with independent ± coefficients in F3, not independent perturbation of incidence slots (distinct-shift requirement preserved).

## 2. Exact maximum first-seam rank and constructive orientations

Consider two ordinary linear matroids on the SAME actual row ID ground set: independence of left readout row vectors u_r, and independence of cyclic-difference row vectors d_r, respectively. Let k be maximum common independent set cardinality, computable deterministically by ordinary linear matroid intersection with exact GF3 rank oracles. If multiple maxima choose any. Zero vectors never contribute to nonempty independent set.

For any orientation ε, rank L(ε)≤k. For otherwise a nonzero larger square minor of Uᵀ diag(ε) D would, by Cauchy–Binet, have some nonzero term indexed by equally many actual row IDs with both restricted determinants nonzero (all ε nonzero); these rows independent simultaneously on both banks, contradicting k. This is exact upper bound on any distinct-shift row assignments.

Conversely acquire a common independent I of size k. If k=0 arbitrary orientations have rank0 by upper bound. Else choose k coordinate rows J on left side such that U0=(Uᵀ)_{J,I} is invertible, and k coordinate cols T on right side such that D0=D_{I,T} invertible. Gaussian elimination gives those minor positions. Fix orientations outside I arbitrarily. The corresponding k×k minor of L equals

                 M_others + U0 diag(ε_I) D0.

Multiply left by U0^{-1}, right by D0^{-1}; equivalent nonsingularity of

                         B + diag(ε_I)

with B fixed GF3 matrix. Choose signs of I in some fixed order so leading i×i minors are nonzero. Previous leading minor invertible (empty det1); determinant of current leading minor affine-linear in its current diagonal sign, coefficient previous leading determinant nonzero. Of the TWO distinct F3 values +1,−1 at most ONE forbidden. Choose allowed sign by exact test. Subsequent unchosen diagonal signs outside previous leading block cannot change it. At end this k×k transformed minor nonsingular, so rank L≥k. Upper bound gives equality.

Thus deterministic polynomial construction attaining EXACT maximum possible FIRST seam rank of the distinct-shift 3-cover over GF3. Obtain actual shift permutation row by row from chosen ± orientations. The argument does not require choosing polynomial identity testing or simultaneous three matroid intersection, and does not say chosen rows form an actual incidence matching — they are actual row difference/left covectors. It also does not optimize any second seam or complex/GF4 block. This is a different matroid-intersection object from NAV prior slot/twist incidence or full GF4 row option construction.

Rank bounds and payoff. Cubic A·1=0 in GF3. Every right cyclic difference d_r vanishes on the parameter direction corresponding to actual allones word, so rank D≤d−1; therefore k≤d−1 and every first obstruction rank r≤d−1 as expected earlier. Let s be second obstruction rank of seam formula and d_lift=3d−2r−s. Maximize first r=k gives excess ≤2(d−k). If base mod3 Ax=1 consistent, prior (M(1)=0) means s≤d−r−1, so any orientation excess≥d−r+1≥d−k+1. In particular if measured k=d−1, constructed first-rank maximizer MUST have s=0 and excess exactly2, minimal possible among distinct-shift covers of consistent base. For inconsistent base, if k=d−1, first-rank maximizer gives excess1 or2 (s0/1); whether s=1 can be attained or GF4 rank n−1 simultaneously is a separate question. More generally maximizing r need not minimize full 3d−2r−s when s varies (do not infer). Row-gauge equivalence does not change s's resulting full nullity, but sign choices may. Connectedness is also separately checked: a distinct-shift actual cover has true exact sheet0 word, degree and proper incidences; arbitrary first-rank-optimal signature need not force connectedness or semisimple rank condition. We establish neither generic simultaneous GF4 rank nor generic global min characteristic3 nullity.

## 3. Two fixed actual base supports: deterministic max first seam and exhaustive orientation tradeoffs

Use precisely the A (n6) and B (n9) base row supports from the previous seam regression, both actual connected proper cubic. This is a separate authorized fixed analytic small design control, NOT modifying the earlier raw shift controls or retuning a highgirth stock. The driver c4-actual-fixed-A-B-characteristic3-first-seam-matroid-max-orientation-leading-sign-minor-exhaustive-tradeoff-replay-20261228.js uses exact GF3 right/left bases, enumerates small common-independent row subsets to independently check max k (the general theorem uses polynomial MI), deterministic choose first I/J/T, fix remaining signs +, and choose + then − by transformed leading-minor test. Builds actual cover for those signs and directly computes GF2/GF3/rational ranks, GF4 primitive rank, second seam rank via Gaussian, proper/connectivity and physical exact sheet0. It also exhausts all 2^n orientation patterns (row cyclic shifts gauge), confirming max first rank and reporting tradeoff counts. No fresh raw generator search.

A base: d=2 over GF3, mod3 Ax=1 consistent, common-independent maximum k=1 with chosen I={0}. Deterministic signs ZERO-based row order [-,+,+,+,+,+]. Actual first r1, second s0, GF3 excess2 (minimum proven for consistent base), GF4 primitive rank5, full raw GF3/GF2/rational ranks14, proper connected exact sheet0 YES. This differs from earlier provided A shift control's r0,s1 excess3, as expected. All 64 canonical orientations counts by (r,s,GF4 primitive rank):
 (0,0,4): 8
 (1,0,5): 54
 (0,1,5): 2.
Thus for this small base every max-first orientation happens to have desired GF4 rank, but not a general theorem.

B base: d=2 over GF3, mod3 Ax=1 inconsistent, common-independent maximum k=1 with chosen I={1}. Deterministic signs all +. Actual r1,s1, GF3 excess1, primitive GF4 rank8, full raw GF3/GF2/rational ranks24, proper connected exact sheet0 YES. All 512 canonical orientation counts:
 (1,1,8):318
 (0,1,7):56
 (0,2,8):24
 (1,0,8):90
 (1,0,7):6
 (1,1,7):18.
This explicitly shows the caveats on an actual base: SAME maximum r=1 can give s=0 or1, and 24 max-first orientations have GF4 primitive rank7, not desired8. The deterministic output here happened to attain both good ranks and excess1, but we do not assert this always. Some nonmax-first orientations attain GF4 rank8 as well (r0,s2), further distinguishing objectives. These counts exhaustive over all row orientations up to row shift gauge, no replacement of previous B-listed/corrected regression controls.

Both fixed designed outputs choose actual sheet0 (one material per base type), verified all3n actual row counts1, true target weight n. Actual proper and connected checked directly. No growing-girth lift or generalized YES/NO promise claim.

## 4. Boundaries

This theorem optimizes exactly one nilpotent seam in characteristic3. Combined with earlier seam formula it gives a meaningful measured mod3 rank control on distinct-shift designated covering and explains possible excesses by actual common independent readout bank. It does NOT optimize arbitrary cyclic p-power Smith exponents (separate Graph work), guarantee full ternary kernel repeat (distinct shifts inherently add at least one), simultaneous GF4 primitive or real/GF2 rank, or full secondary seam optimum. The new simultaneous q5 exact-repeat theorem controls both finite fields by different coprime-width mechanism, not contradicted. No universal low comparator for exact/near native problem, no fixedgap-NO transfer, no NP inclusion.
