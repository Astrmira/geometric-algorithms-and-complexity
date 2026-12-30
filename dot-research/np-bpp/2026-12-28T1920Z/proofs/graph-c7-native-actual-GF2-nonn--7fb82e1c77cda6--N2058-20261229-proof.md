# Exact L1 spectral-excess deletion and hidden affine excess acquisition for an actual nonnegative risk

**Date:** 2026-12-29. Binary affine policy chart, verified actual nonnegative Fourier risk. Conditional exact/near backend, no generic small-excess chart, no raw data or NP inclusion. This responds constructively to the earlier moment-identical policy boundary: the code risk there has exact spectral saturation and is easily solved without a large favorable basin.

## 1. Direct exact weighted sign system

Let q(x)>=0 on a supplied binary affine coordinate chart, and let its exact rational Fourier expansion be

  q(x)=a_0+sum_{alpha!=0} c_alpha (-1)^{alpha·x}.

Coefficients must be verified for the actual risk (e.g. explicit low-degree actual formulas expanded exactly, or a separately verified sparse representation), not merely fitted on samples. Put L=sum_{alpha!=0}|c_alpha| and E=L−a_0. The best sign equation for term alpha is alpha·x=1 when c_alpha>0, alpha·x=0 when c_alpha<0. If a sign equation is violated it pays 2|c_alpha| above its individual minimum. Hence the exact identity

  q(x)=−E+2 sum_{violated sign equations} |c_alpha|.

If E<0 there is no zero-risk point. If E=0, zero risk is exactly simultaneous satisfiability of the affine sign equations, solved by Gaussian elimination. For E>0, any exact zero has total violated weight E/2; it violates at most floor(E/(2 w_min)) equations, where w_min is the least nonzero coefficient magnitude. Enumerate omitted sign equations of that count cap and total weight <=E/2. Solve all remaining affine equations. Any solution has q<=0 by the displayed identity and hence q=0 by verified nonnegativity; verify the actual risk and original physical backfill. Completeness follows by choosing exactly the target's violated signs; soundness follows from the exact identity. For a desired near-risk threshold tau replace the allowed omitted weight by (E+tau)/2; if feasible any solution has q<=tau, and a target with q<=tau supplies its omitted set. Negative allowed weight rejects. If all nonconstant coefficients vanish, handle the constant separately.

For K nonzero coefficients and deletion cap e the search is K^{O(e)} poly(N), exactly weighted; rational comparisons are literal. This resembles weighted MaxLin2 but parameterizes the *spectral excess above the sum of independent minima*, not rank of a given matching syndrome or arbitrary paid linear equations. The previous code carrier q=3 wt(Bx+a) has E=0 unless duplicate opposite-sign readouts cancel (which is itself recognized exactly by merging coefficients). No favorable uniform basin is needed.

For actual odd Q3 risk, every physical row count is one or three, W=N/3+2Q3/3. Apply the previously established actual legal trim bound to any positive-risk witness as appropriate; the zero-risk case is already an exact legal word. This theorem is about verified risk on the supplied chart, not arbitrary material words outside it.

### General finite-profile minimum-affineness corollary

More generally suppose actual q is a sum of finitely many functions of small affine profiles, plus a constant. Each profile may be over GF2 or GF3 or their separate product. Suppose every factor's minimizing profile set is an affine coset (in the separate product sense), and the least positive gap between a nonminimal value and that factor's minimum is g_min>0. Let E be negative of the sum-of-minima lower bound (including constant). Nonnegativity implies any exact target has total above-minimum excess E. If E<0 there is no exact target. Otherwise at most floor(E/g_min) factors can be nonminimal. Enumerate their IDs, their exact profile values (bounded menus), requiring total above-minimum excess exactly E. Impose each chosen profile and each other factor's affine min set as linear equations. Solve jointly in separate fields on the genuine affine product chart, or check supplied cross-field legal mode compatibility if there is any (not assumed automatically). Under a genuine full product this is ordinary Gaussian; actual final predicate verification always remains. For near threshold tau allow total excess <=E+tau and the corresponding count cap. A target determines a feasible branch. No generic min-affineness: a GF3 real character pair can have two tied minimizing residues, not a coset, so it cannot be silently treated as linear. Nor is a mixed legal subset of a product of field charts automatically Gaussian.

## 2. Mechanical hidden low-excess affine chart acquisition

Let the verified coefficients be integer multiples of a known rational grid Delta>0; choose it once (e.g. exact common denominator). Any binary affine restriction preserves this grid. Thus a target excess cap 2 Delta e ensures the deletion solver above needs at most e omitted equations. On a currently restricted chart, write the active Fourier support A including zero even if needed only as a marker. Suppose a hidden affine subchart of additional codimension <=k contains a zero-risk target and has E<=2 Delta e.

If the current excess is already below cap, use the exact sign solver. Otherwise let H_* be the homogeneous normal subspace of the hidden extension. Fourier restriction projects every frequency to the quotient modulo H_*, multiplying its coefficient by a sign determined by the affine shift. When multiple frequencies project to the same one, their signed coefficients merge; any projected zero contributes to the constant. If H_* contains **no** nonzero difference alpha−beta of two current support frequencies incl zero, then the projection is injective on A, no nonzero frequency becomes zero, the constant remains unchanged and every other magnitude remains unchanged. The excess would remain exactly unchanged, contradicting the hidden lower cap. Therefore at least one such difference belongs to H_*.

Enumerate all nonzero pair differences of current support and both affine values of each. Restrict by exact signed merge and recurse with one fewer codimension credit. A branch with a hidden normal and the hidden affine value preserves the hidden target. At every accepted low-excess node use the deletion solver with cap e; if it finds a target, return its literal verified physical word. If budget exhausts without a witness, report UNKNOWN for the acquisition problem, not generic exact NO. Nonnegative constant charts are trivial.

The Fourier support never increases under restriction. With initial K support, complexity is K^{O(k+e)} poly(N), using exact rational operations. For polynomial K and polylogarithmic k,e this is quasipolynomial; no generic existence or acquisition of such comparator is asserted. This is a spectral-cancellation objective, different from hitting all active row normal planes: the strict example below reduces excess while every active row rank remains two. Near thresholds may analogously include tau in the deletion budget, provided actual risk cap and exact verification are maintained.

## 3. Strict raw full odd affine chart limitation

On the full raw GF2 odd affine chart, the all-one material word is an available common witness to count-three on every original row. Take it as phase origin. Each physical row's count-three event is then a homogeneous flat of codimension r∈{0,1,2}. Its indicator has Fourier coefficients 2^{-r} on its annihilator span, zero elsewhere. All coefficients are nonnegative in this origin; no inter-row cancellation occurs. Including original physical multiplicity, the raw total Q3 has

  a_0=sum_rows 2^{-r},
  L=N−a_0,
  E=N−2a_0 = (number of rank-two rows)/2 − (number of rank-zero rows).

A genuine YES chart cannot have a rank-zero row here (always count-three would exclude every exact word). Thus raw excess is exactly one half the active rank-two row count on YES. It can be linear, and every affine reparameterization preserves constant and coefficient absolute sum. This rules out a universal small raw affine spectral excess via simple affine basis changes; it does not rule out nonlinear recharting, actual pins or other risk objectives. It is consistent with the earlier full raw common-witness support-width invariant.

## 4. Strict actual canonical control, constant positive E and exponentially tiny basin

Use the earlier verified positive exact-one XOR gadget (12 logical rows) and 21-fold occurrence-cloud compiler. Start with one logical odd row (x,y,z), canonical z=1+x+y over GF2; its count-three indicator is xy. Append t independent input policy bits u_i, and one private XOR gadget y_i=x xor u_i per bit plus q' equality alias and penalty row (y_i,y_i',P1), 15 logical rows per i, as in the prior verified gadget. All gadgets share x so the logical incidence graph is connected. Canonical policy backfill makes each XOR row and each equality cloud exact; only those listed penalty or special rows can have count three. Physical N=21(1+15t), exact actual risk

  Q3=3xy+3 sum_i (x xor u_i).

All policy words are physically odd; the uniform phase dimension is t+2, and the exact policy count is exactly three: choose xy=0, and all u_i=x. Thus the zero-risk basin mass is 3/2^{t+2}, exponentially small. Nevertheless expansion of the special row gives constant 3/4 and coefficients −3/4 on x,y, +3/4 on x+y. Each XOR penalty gives constant 3/2 and coefficient −3/2 on its own x+u_i. Therefore E=3/2, w_min=3/4, independent of t. The full sign system is inconsistent because x,y,x+y signs from xy contradict; deleting a permitted single sign equation repairs it, and Gaussian solution plus exact risk test finds a target. All other constraints are preserved within the canonical chart.

Independent literal controls t=2,6,10,14 physical N=651,1911,3171,4431: every inventory proper, connected, all degrees three; exhaustively checked 69,904 policy words and 303,878,064 actual row counts. Fast exact Walsh coefficients (69,900 nonconstant entries checked), total E/min magnitude and number of terms agreed with formula. All 279,616 sign-system checks yielded no undeleted solution and precisely the three permitted exact policies after one affordable deletion. No global raw chart spectrum claim.

## 5. Strict actual cancellation under one affine pin not hitting any active plane

Use t disjoint pairs of policy bits x_i,y_i and one shared h. For each i implement y'_i=y_i xor h by the positive XOR gadget (12 logical rows), add two logical odd rows (x_i,y_i,z_i) and (x_i,y'_i,z'_i) with canonical z_i=1+x_i+y_i, z'_i=1+x_i+y'_i. No extra target constraints on policy bits. The shared h connects the logical graph, and the physical 21-fold compiler gives N=294t. Canonical all other rows exact, literal Q3:

  q=3 sum_i [x_i y_i+x_i(y_i xor h)].

Unconditioned constant is 3t/2 and nonconstant absolute sum 9t/2, hence E=3t. Pin h=1. Now each bracket equals x_i, so q=3 sum_i x_i, E=0; exact Gaussian sign system gives all x_i=0. Pin h=0 instead gives 6 sum_i x_i y_i. The full basin probability is half (3/4)^t plus half (1/2)^t, still exponentially small. Importantly the two active normal planes before pin are span(x_i,y_i) and span(x_i,y_i+h), neither containing h. After the pin their projected spans both retain rank two (now identical). Thus this pin does not hit or kill **any** active rank-two plane but cancels the combined excess completely, strictly outside a requirement of reducing all row ranks by a normal rank cover. The spectral acquisition enumerates h as a difference of supported normals (e.g. y_i and y_i+h).

Literal controls t=1,3,5,7, physical N=294,882,1470,2058: every material degree three and all inventories proper connected. Exhaustive 34,952 policy words, 70,562,352 row checks, 34,952 Fourier entries and 34,952 projection checks all agreed; 32 active plane checks confirmed rank two and no pin-line hit. Examined 1,356 candidate support-difference/value branches: best excess zero, attained by h=1 for t>=3; for t=1 a different equally valid pin also attained zero. Exact counts after h=0 and h=1 respectively 3^t and 2^t matched.

Separate small complete acquisition replay: 120 nonnegative binary banks of sums of literal affine flat indicators, dimensions 3/4, 1,080 codimension/deletion budget cases. Exhaustive all affine subcharts up to cap and exact target existence agreed with support-difference branching and sign deletion in all 875 hidden-comparator YES and 205 no-comparator cases. 2,248 search nodes, 4,567 candidate normals, 2,840 brute chart checks and 13,077 deletion checks. Negative cases mean no comparator at those caps only, not generic solver NO.

**Conclusion:** exact spectral excess and its support-difference affine reduction supply a mechanical conditional solver even with exponentially small good basins. The strict raw common-witness formula is an explicit obstruction to claiming universal small excess. No NP inclusion or arbitrary source acquisition claim follows.
