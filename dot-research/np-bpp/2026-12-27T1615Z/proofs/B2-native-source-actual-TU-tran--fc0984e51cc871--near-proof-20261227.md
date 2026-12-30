# Verified integer TU transfer bank: exact quotient-rank-tail solver without graphic assumption; mixed integer exceptions improve global near

2026-12-27 NAV. Credit B4's independently audited physical clamp, TU bank Frobenius/higher-moment conditional expectation and symmetric slack factor2. New exact backend: a low CODIMENSION of any actual TU transfer bank suffices, with automatic polynomial-width actual quotient coordinates even for large Smith invariants. No graphic rowspace, no special weighted labels, no hidden target. Also a quantitative mixed bank with arbitrary actual integer exceptional directions. No theorem yet acquiring a near-full TU bank in arbitrary source.

## 1. Actual data and primitive TU bank

Actual proper signed OR3, m physical rows, n Boolean variables, D in Z^{m x n} signed incidence, b actual negative literal counts. Variable occurrence <=d (d=5 balanced exact-five). Lambda=D Z^n. For integer z, actual clamp x_v=1[z_v>=1] satisfies every row with affine integer count K_r=b_r+(Dz)_r>=1 (physically false implies each affine literal <=0). Complement of x satisfies every row with K_r<=2. Thus if optimize virtual integer counts on Lambda with correct physical objective upper, recover real word by clamp and actual row verification.

Verified transfer matrix consists of actual integer vectors in Lambda with explicit checked preimages (obtain SNF if needed), totally unimodular. Retain independent columns B of rank r, with actual integer preimages Z_B. Since TU, choose actual row indices J of size r giving nonsingular minor B_J with determinant +/-1. For every integer v in rational span B, t=B_J^{-1} v_J is integer; thus B Z^r=span_Q B intersect Z^m, primitive (even if full Lambda not saturated). No target hypothesis.

Reorder physical rows as J,N. Normalize B on its actual COLUMN basis by right multiplication B_J^{-1}; then
       B B_J^{-1} = [ I ; A ].
Every A_{ij} is 0,+/-1: Cramer's replacement of row j of B_J by row i of B gives determinant ratio of actual r-square minors (up to sign), all TU. The normalized B is also TU by completing any A minor with identity rows to full-size determinant, but only entry bound needed for quotient. No arbitrary column scaling of actual D. J empty (r=0) gives A empty, Q below equals D.

## 2. Exact bounded-coordinate actual quotient

The quotient map on integer physical row vectors is
       P(v)= v_N - A v_J,
whose kernel on rational space is span B. It maps integer vectors to integers; its integer kernel exactly B Z^r by primitive bank. Put actual projected signed incidence
       Q= D_N-A D_J.
Every actual column D_{:,v} has at most d nonzero +/-1 entries. For any quotient coordinate, coefficients are the actual one retained-row entry and a {-1,0,1} combination of its selected-row entries. Hence
       |Q_{i,v}| <= d
even if Q is dense. Let k=rank_Q Q=rank D-r (since span B subset im_Q D). Choose k independent actual ROWS I of Q by Gaussian elimination. Their restriction Q_I has the same rowspace as Q, so equality of Q_I z determines equality of FULL Q z for any actual vector z. Each actual Boolean x has
       q(x)=Q_I x in [-dn,dn]^k intersect Z^k.
No huge determinant, quotient-lattice basis coefficient, or Smith torsion size in this numerical width. These are actual coordinate projections of physical counts relative to b.

Algorithm enumerate all (2dn+1)^k integer tuples q. For each solve actual integer system Q_I z^0=q via SNF. If no integer preimage, skip (not an actual attainable projected count). If yes, obtain exact integer z^0 (not required Boolean). All integer vectors z with same q satisfy Q(z-z^0)=0, so D(z-z^0) lies in rational bank span; being integer belongs to B Z^r. In particular EVERY actual Boolean source word with this q is represented by an integer bank adjustment of this reference. Conversely any bank adjustment z=z^0+Z_B t with t integer retains q and gives actual Lambda count. This is the key automatic real-rank-tail exact cover of all actual words; no assumption full Lambda=some chosen integer basis or bounded index.

## 3. Exact physical objective in each quotient fiber, polynomial bit bounds

For each preimage z^0 set K^0=b+D z^0 (possibly large integer). Solve integral TU bank LP
      minimize sum_r s_r
      B t+s >= 1-K^0,
      |t_j| <= T,
      0 <= s_r <= L.
Bounds choose from actual data: let H=max_{a∈J}|(D z^0)_a| (0 if J empty), T=r*(H+3)+1. Every actual Boolean word x in this q has t=B_J^{-1}(D x-D z^0)_J with |t_i|<=r(H+3) since each B_J inverse entry 0,+/-1 by TU cofactors, and actual Dx entries in [-3,3]. Thus ALL true targets admissible. Let L=1+max_r|K^0_r|+rT. All t within bounds have slack needs <=L (entries B <=1). t=0 and its nonnegative slack gives nonempty bounded polytope; integral RHS, matrix [B I] plus bound rows TU; exact integral optimal vertex by ordinary rational LP. Recover integer z=z^0+Z_B t, clamp. Actual BAD count <=#physical rows with K^0+B t<=0 <=sum slack by integrality. If an actual Boolean target x exists in this q, its designated t has integer count K=b+Dx in {0,1,2,3} and slack exactly its actual #false rows; hence returned true word has defect no greater. No guarantee returned word remains same projected q after nonlinear clamp, NOT needed for objective optimization over original source.

At least one fiber has the actual globally optimal Boolean x*. Hence BEST returned verified actual word over all q has loss <=OPT, and of course every actual word loss>=OPT. Thus exact original Max3SAT objective, including exact SAT yes/no, achieved. Any fibers with integer references but no Boolean word cannot produce an artificially too-good objective because clamp is a genuine actual witness. This is deterministic, no labelled determinant random error.

All arithmetic bit lengths polynomial in actual input and verified bank: Q entries <=d, q entries <=dn; SNF supplies a particular integer solution of polynomial bit length (unimodular transformations, actual verification), hence H,T,L polynomial bit length even if numerically enormous. LP runtime polynomial in bits, not enumeration of t or slack. Complexity
       (2dn+1)^k poly(m,n,input/bank bit size).
Thus actual source rank tail k=O(log N) gives deterministic n^{O(log N)} (N source size), and k constant poly. No dependence on numerical coordinate ranges of arbitrary chosen exceptional integer basis, no extra torsion enumeration, no graphic normalization or saturation of full Lambda. For k0 the known full TU bank exact case recovered. A bank with larger k still may yield B4 approximate physical bound; this exact backend fills the low-tail regime. No claim arbitrary Feige source admits such bank.

## 4. Arbitrary integer exceptions for genuine global approximate improvement (no enumeration)

Same actual B and integer preimages. Add ANY verified actual integer transfer columns C in Lambda with preimages Z_C (may be large, not TU), retain independent projected columns below. Let Q_B denote the real orthogonal projector onto perpendicular of span B. Put H=Q_B C, choose subset C whose projected columns form independent basis (zero direction omit). Let Q_{B,C} projector onto perpendicular of the combined span. All are exact rational.

Use B4 symmetric slack comparison: for ANY integer reference z^0, solve integral TU bank LP minimizing total lower/upper slacks for target counts [1,2], i.e.
    B t+s^- >=1-(b+Dz^0),       -B t+s^+ >=(b+Dz^0)-2.
Separate nonnegative slacks, finite bounds large enough for fractional comparison, TU by expansion along unit slack columns and opposite/repeated original B rows. At optimum integer t, actual clause defect of clamp plus defect of complementary clamp <=sum both slacks, so choose the better actual word, loss <=half the slack. For any rational comparison t*, its summed fractional slack is sum_r ( |(b+Dz^0+B t*)_r-1.5| -0.5 )_+. Elementary (|a|-0.5)_+<=a^2/2. Therefore half slack <=one fourth squared residual from center. Finite bounds can be taken by exact computed comparison and reference: choose integer T>=max |t*_i|+1 and L>=1+max|K^0_r|+rT, guaranteeing nonempty and fractional feasible; all bits polynomial. This is actual B4 bank backend, now used after integer exceptional adjustment.

First choose Boolean reference w by deterministic quadratic conditional expectation for combined projection: c=D(w-0.5*1), guarantee
       ||Q_{B,C} c||^2 <= (1/4)||Q_{B,C} D||_F^2.
This is B4 independent fair-bit expectation and exact rational Gram calculation (no target). Then solve real/rational exceptional coefficients t_C* with
       H t_C* = - P_H Q_B c
where P_H is orthogonal projection onto span H. Such coefficients unique for independent H columns, rational exact. For ANY integer exception tuple a,
       Q_B(c+C a)=Q_{B,C} c + H(a-t_C*),
sum of ORTHOGONAL components. Round each actual coordinate t_C* independently to its floor/ceil, with probability of ceil equal fractional part f_j. Unbiased residual E(a-t*)=0, variance f_j(1-f_j)<=1/4. Thus
       E ||H(a-t* )||^2 = sum_j f_j(1-f_j)||H_j||^2 <= (1/4)||H||_F^2.
Choose rounding deterministically by exact quadratic conditional expectation (the remaining centered errors independent, conditional fixed vector plus diagonal variance); rational probabilities, no approximate randomness. Obtain actual integer a with squared projected exception residual<=same expectation. Now z^0=w+Z_C a integer actual reference. Fractional B comparison t_B* realizes -P_B(c+C a); its residual from center is exactly Q_B(c+C a). Solve actual TU symmetric slack LP described above, choose better clamp/comp, and verify all original rows. Bound
       h_actual <= (1/16)( ||Q_{B,C}D||_F^2 + ||Q_B C||_F^2 ),
or stronger measured f_j(1-f_j) term with actual reference/rounding by replacing second Frobenius /16 with (1/4) sum f_j(1-f_j)||H_j||^2. Compare to B4 B-only bound and return best actual word. This genuinely improves when projected exceptions capture more D covariance than their own rounding energy:
       ||P_H Q_B D||_F^2 > ||H||_F^2,
rather than merely adding columns or claiming arbitrary integer bank integral. No guarantee a given C satisfies it; target-independent mechanical check. If many actual D columns' projected variations parallel one short actual integer transfer, one exception can remove their aggregate tail at cost of that one projected variance. Numerical coefficients/projections exactly measured.

Optional stronger nearest-plane: since H projected columns independent, exact rational Gram-Schmidt b_j*; find integer exception vector by ordinary backward nearest plane for target H t*. The residual in span H is sum e_j b_j* with each |e_j|<=1/2 (choose integer coefficient for last current orthogonal component, subtract actual basis column, recurse); hence deterministic
       h_actual <= (1/16)(||Q_{B,C}D||_F^2 + sum_j ||b_j*||^2).
Use any actual unimodular integer basis change of C (with actual preimages transformed likewise) before rounding; choose best measured basis/order. This is standard nearest-plane mother, B4 adjacent lattice route, not claimed generic CVP approximation. All Gram calculations exact rational and polynomial bit size for given basis. If actual resulting residual coordinatewise <=0.5, fractional slack zero => exact NAE after TU LP; test actual result rather than assume universal.

The exact low quotient-rank enumeration in §§1–3 is generally stronger for very small k; this mixed rounding helps when exception rank large or exact enumeration expensive and measured rounding energy genuinely small. It does not require C represent all original lattice, and there is no generic small rounding energy/full-bank acquisition theorem.
