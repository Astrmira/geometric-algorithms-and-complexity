# Retaining low numerical rank signed response objective: deterministic rational approximation, integer summary DP and spectral remainder

Frozen C4 2026-12-28. Extends actual product-local finite algebra/response syndrome and spectral omitted-tail theorem. Rather than ignore a large spectral cross coefficient matrix or retain only small-rank GF2 normal spans, retain a low NUMERICAL matrix-rank approximation and optimize it exactly by bounded ordinary INTEGER summary profiles. Deterministic rational greedy power-Rayleigh deflation acquires rank controlled by measured Frobenius density, rational grid rounding with exact PSD spectral remainder certificate; no exact irrational SVD factors assumed. Conditional fixedgap yes-near P/QP on measured local menus, coefficient density and ranks. Strict rank-one complete bipartite inequality actual positive source where raw L1/spectral-ignore both huge, small GF2 span cannot protect many terms, but low numerical rank integer-profile objective exact. No general small Frobenius density/rank or NP inclusion. No new raw run.

Credit: prior C4 actual spectral-tail tensor-flattening norm proof (16,303B), C4-B4 actual signed W product-local and response expansion, B4/other weighted profile and spectral tools; classical spectral approximation, power method and integer summary knapsack/DP. Related to dense pairwise objective approximation in spirit; no novelty claim for numeric low-rank optimization independent of actual native chart/physical gap composition.

## 1. Verified actual odd product objective and one-block-feature scope

As prior product-local theorem: actual native square cubic odd affine chart (maybe verified necessary/existence-safe canonical projection) with independent parameter blocks and target-complete actual finite local atom menus. Every product of block atoms is ONE actual physical odd word (A x=1), true YES target retained. Physical weight W counts every original material once, aggregate actual signed normal coefficients C−(1/2)Σ cχ. On verified product may also perform exact real local character restriction/response tensor expansion, still exact W on whole product. Retain all unary local objective costs, optionally prior protected small-rank GF2/response signature terms (exact syndrome DP). Now select a cross signed coefficient piece with explicit real rational matrix M:
       R(t)=u(t)^T M v(t),
where u length p and v length q, each entry a true ±1 feature function of ONE specified local block atom. Features may repeat, appear on both sides, block may contribute several features, and M any rectangular matrix; sign orientations actual. This ONE-BLOCK property is ESSENTIAL for ordinary additive summary DP. If flattening uses products spanning multiple blocks, spectral-ignore bound remains valid (prior theorem) but this retained low-rank summary theorem does not automatically apply. Require exact stored decomposition of actual signed coefficient function; if incomplete piece, other terms either retained by earlier methods or paid via verified tail bound.

Physical objective on product
       W = W_other − (1/2)u^T M v + T_other
with W_other exact computable from unary local costs + protected syndrome (constant included) and T_other omitted residual with verified range bound B_other (e.g. signed L1 or spectral). Coefficients c in M are signed CHARACTER coefficients, not W coefficients; factor−1/2 fixed. p,q>0 (empty piece trivial). Actual N divisible3 for YES.

Suppose rational low-rank approximation M0=A B^T of rank<=r and actual residual norm cert ||M−M0||₂<=λ. Then retain M0 exactly, omit remainder R_res=u^T(M−M0)v. Since features actual ±1,
       |R_res|<=λ sqrt(p q).
Its contribution −R_res/2 to W has RANGE <=λ sqrt(p q). Thus if exact minimize W_other−(1/2)u^T M0 v over product (next section), on true YES
       W_out <= N/3 + B_other + λ sqrt(p q).
Actual odd 3W=N+2Q, legal trim W−N/3 selected physical labels (integer, nonnegative) yields D<=3(B_other+λ sqrt(p q)). Verify all actual physical bits/rows/weight/trim. If below εN and all measured certs pass, this is conditional exact decision of usual promised YES vs NO D≥εN, same as previous theorem. No absolute objective lower on arbitrary Boolean assignments without odd property. Not optimizing real relaxation or hidden duplicated material values.

## 2. Exact bounded integer profile DP for retained low numerical rank

Convenient scale by actual N: write M_bar=M/N. Suppose protected approximation M0_bar=hat A hat B^T with r columns and common rational grid denominator L≥1, integers alpha_{i,l}=L hat A_{i,l}, beta_{j,l}=L hat B_{j,l}. Verify factor representation exact (matrix explicit, no SVD approximation interpreted as equality unless checked). For any product of actual local atoms,
       u^T M0 v = (N/L²) sum_{l=1}^r a_l b_l,
       a_l=sum_i alpha_{i,l} u_i(t),   b_l=sum_j beta_{j,l} v_j(t),
ordinary signed integers. Crucially each u_i,v_j depends on only one local block, so for each block atom compute its own 2r integer additive contributions (some0, possibly both sides) by summing terms assigned to that block. A feature's local dependence may be via actual nonlinear response vector on verified finite menu; no problem because exact stored ±1 values. Have also any previous protected RESPONSE/GF2 syndrome contribution in F2^b. These are separate from ordinary integer summaries; do not XOR integer sums.

Let Amax=max |alpha|, Bmax=max |beta|. Every partial/final summary |a_l|<=p Amax, |b_l|<=q Bmax. Form DP across independent actual blocks with state (a_1..a_r,b_1..b_r,σ) (σ∈F2^b); for each block atom update ordinary integer sums by addition and σ by XOR. Store minimum exact unary/local cost and attaining witness. Initialization all zeros; unavailable states∞; backfill choices. At end add exact protected-syndrome cross costs, constant, and −N/(2L²) Σ a_l b_l. Choose min. This is EXACT minimizer of retained objective over all product of target-complete local menus, no enumeration of global tuple. It optimizes low-rank bilinear cross interactions even if matrix terms involve many linearly independent original normals. State bound
       2^b · (2pAmax+1)^r (2qBmax+1)^r.
Measured numeric Amax,Bmax ranges matter, not just rational coefficient bit lengths (large encoded magnitudes alone could yield exponential DP). Rational local/objective costs exact; compare by common denominators. If all summary ranges polynomial in input and r=O(1), polynomial profile DP for b=O(log input); r=O(log input), b=O(log² input) => QP. Add true local solver/menu construction costs (must also meet desired bound). If feature/response expansion itself enormous or factors unbounded grid, cap/UNKNOWN. No generic low rank or small response dictionary.

## 3. Deterministic rational approximate spectral-rank acquisition with explicit bit control

We give actual acquisition, not assuming exact irrational SVD factors. Works for any explicit rational M_bar; complexity measured by selected rank r and dimensions/bit, can cap. Fix rational target norm τ>0 for normalized residual. Let τ0=τ/2. Need approximation to M_bar with residual≤τ by rational rank factors with polynomial numeric grid under favorable measured scale. Use deterministic rational greedy RIGHT-orthogonal deflation.

### 3a. Exact polynomial-bit power-Rayleigh step and rank bound

At iteration have rational residual B (initial M_bar), Frobenius F_i≤F0=||M_bar||_F. Check exact PSD τ0² I−B^T B≽0 (equivalently norm≤τ0). Rational PSD test via exact symmetric pivot/Schur complements: negative diagonal fails; zero diagonal requires all its row/column entries zero for PSD (otherwise a two-coordinate direction negative); remove true zero rows, positive diagonal pivot and recurse. Standard exact Gaussian minor bounds. If pass stop. If B nonzero and test fails, λ=||B||²>τ0².

Let A=B^T B PSD, q columns. For every coordinate start e_j compute v_j=A^ell e_j, with ell=ceil(log_2(q+1))+1. Ignore zero vectors. Choose v with maximum EXACT rational Rayleigh
       R(v)= v^T A v/(v^T v).
Elementary spectral theorem proof R(v)>=λ/4: fix unit eigenvector for largest λ, has coordinate inner product absolute at least1/sqrt(q) with some start e_j. Decomposition of A^ell e_j into orthonormal eigenvectors: weight (squared norm) on eigenvalue λ at least λ^{2ell}/q. Total weight on eigenvalues<λ/2 at most (λ/2)^{2ell} (sum initial squared coeff≤1), ratio low weight to that top weight ≤q·2^{-2ell}≤1. Thus at least half total weight on eigenvalues≥λ/2, Rayleigh for this start≥λ/4; chosen best no worse. No numerical eigenvalue computation or unknown start.

Exact rational rank-one projector P_v=v v^T/(v^T v). Replace residual
       B' = B(I−P_v).
Then B−B'=B P_v rank1, and Frobenius squared decreases EXACTLY R(v):
       ||B||_F²−||B'||_F²=||B P_v||_F²=||B v||²/||v||².
Right projection orthogonality proof trace or rowwise orthogonal splitting. While exact norm cert fails, decrease≥λ/4>τ0²/4. Therefore after at most ceil(4 F0²/τ0²) such steps must pass (else nonnegative Frobenius contradicted); can stop sooner by exact PSD or zero. Telescoping original M_bar minus residual is sum of r such rank-one pieces, r measured no larger than this upper. No need eigenvalue/orthogonal basis exact irrational factors. Each residual may not exactly preserve earlier projector subspaces (different v), irrelevant Frobenius decrease + telescoping sufficient.

**Exact bit bound**, critical since rational projector recomputed. Represent B=B_num/D_i with COMMON positive integer denominator and integer numerator matrix, all entry/denominator bit length bounded L_i. Initial common denominator product of input rationals, polynomial encoded input. A_num=B_num^T B_num integer entries bit O(L_i+log p), A=A_num/D_i². Compute v_j=A_num^ell e_j INTEGER; scale from A^ell common and cancels projector/Rayleigh. Its bit length O(ell (L_i+log(pq)+1)). Norm G=v^T v positive integer same order. Projector denominator G, next B' common denominator D_i G; numerator B_num(G Id−vv^T), bits bounded by
       L_{i+1} <= K0(ell+1)(L_i+log(pq+1)+1)
for absolute constant K0 (matrix product/sum bit bounds). No fraction blowup across q starts; all fixed same scale. Thus after r steps bit bound (O(log(q+1)))^r poly(input bit+log(pq)). For fixed r polynomial; for r=O(log input) at most exp(O(log input log log input)) times polynomial provided dimensions polynomial input, hence QP. Larger r may be expensive; state measured bound and cap, no blanket polynomial bit for arbitrary log² or linear r. Each step q starts, ell exact matrix multiplications or powers, Rayleigh comparisons and PSD rational elimination polynomial in dimensions/current bit lengths. Number steps r. This provides deterministic acquired low-rank approximation in desired conditional rank regimes.

### 3b. Normalize rank-one pieces, rational grid rounding with exact certificate

Each exact rank-one piece at iteration i,
       B_i P_v = a_i b_i^T,
       a_i=B_i v/sqrt(G), b_i=v/sqrt(G),
with b_i Euclidean norm1 and a_i norm≤||B_i||_2≤F0. These vectors conceptual irrational; need not form exact sqrt. Choose rational/integer F_bd>=max(1,F0) by exact squared Frobenius comparison (ceil plus1). Want coordinate rounding to grid 1/L, each error <=η=1/L. Can compute rounded value of any rational n/sqrt(G) deterministically by sign and BINARY SEARCH integer j such that
       (j/L)^2 G <= n²
exact rational comparison; j bounded by L F_bd for a_i, L for b_i. Take floor absolute and restore sign, error<1/L (allow equality). Thus no floating approximations or irrational coefficient assumptions. Numerator bit polynomial in exact v,B_i bits and logL. Each rounded vector entry numerator bound L(F_bd+1) or 2L respectively.

Let rounding errors e_i,f_i with ||e_i||<=sqrt(p)η, ||f_i||<=sqrt(q)η. Rank-one spectral error
       ||a_i b_i^T − (a_i+e_i)(b_i+f_i)^T||₂
          <= sqrt(p)η + F0 sqrt(q)η + sqrt(pq)η²
by triangle and ||ab^T||=||a||||b||. For η<=1 use crude bound η[p+F_bd q+pq]. Choose integer
       L >= max(1, ceil(2 r (p+F_bd q+pq)/τ0))
(for r0 piece M0=0 no rounding). Sum r rounding errors≤τ0/2, exact unrounded residual≤τ0, so final rounded residual≤1.5τ0<τ. Could choose weaker/tighter constant; this suffices. Verify FINAL rational rounded factor matrix M0_bar by exact PSD τ² I−(M_bar−M0_bar)^T(M_bar−M0_bar)≽0; actual certificate, no assumption rounded estimate enough if implementation invalid. If check fails return UNKNOWN/recompute within chosen cap, not false near. Factor grid numerator/range measured as §2, L numeric polynomial in p,q,F_bd,r,τ0^{-1}. Under favorable scale below all polynomial; otherwise DP may be huge even if bit sizes manageable. This addresses objective summary state-size, not just coefficient encoding.

### 3c. Measured Frobenius-density criterion and deterministic P/QP regime

Let Lpq=ceil(sqrt(pq)), exact integer, measured C=Lpq||M_bar||_F = Lpq||M||_F/N. Desired residual W-tail budget e.g. εN/6, choose rational
       τ= ε/(6 Lpq),  τ0=τ/2
with fixed positive promised fraction ε (rational threshold or stricter rational bound). Then verified unscaled ||M−M0||≤Nτ implies B_res=N τ sqrt(pq)<=εN/6. If other omitted tail B_other<=εN/12 (or zero), total B<εN/3, strict fixedgap margin. Number rank pieces
       r <= ceil(4 F0²/τ0²) = O(C²/ε²).
No blanket density bound on actual coefficient matrices! If C=O(1) and fixed ε, rank constant; if C=O(sqrt(log input)) fixed ε, r=O(log input). In those regimes p,q explicit polynomial input, F_bd≤O(C+1), τ^-1 polynomial, L numeric polynomial, bit bound §3a polynomial/QP as appropriate, profile DP input^{O(r)} times 2^b. With verified local menu construction similarly bounded and any retained syndrome b small as above, deterministic P/QP conditional. If features/other task data already QP-sized, use precise bound (p q L F_bd)^{O(r)}2^b rather than multiply exponents and falsely claim all QP. This resembles known dense signed objective approximation (dense matrices with weights O(1) have Frobenius≈sqrt(number entries)), but here exact actual product/local target completeness, signed material objective, and legal trim give rigorous native promised classification. No universal dense favorable C or unrestricted NP claim. Measured factorization alone sufficient even when Frobenius bound pessimistic or r lower than acquisition bound.

## 4. Strict rank-one actual complete bipartite signal inequality carrier

Take m≥2 left signals x_i and m right signals y_j, independent actual logical core bits. One true force0 motif (P,F,G),(P,G,J),(P,J,F): exact necessary P1,F=G=J=0. For every core add actual complement row (x_i,bar_x_i,F) or (y_j,bar_y_j,F). For EVERY pair (i,j) include TWO proper positive rows
       (x_i,y_j,z_ij), (bar_x_i,bar_y_j,z'_ij)
with fresh mate per row. They require inequality (forbid both1 and both0). Full logical odd chart after force pins core independent, mates parity determined. Exact targets exist: all left0,right1 or vice versa (in fact exactly these two core words). True easy class, no harder source claim. All rows proper connected, logical count
       ell=3+2m+2m².
Local domains singleton core blocks {0,1}, no cross defects retained as local, exact singleton algebra2. Full product huge but actual low numerical rank objective.

Apply usual verified canonical physical 21× occurrence-cloud completion to whole logical stock (3 occurrence copies, same-label 2 triple partitions, fresh pair each triple, canonical pair0 and complement aggregate, exact-safe). Proper distinct connected square cubic N=21ell, all count1 logical words extend, every core assignment gives actual physical odd via mate parity and canonical cloud. Verified source/force complement chart (not blind arbitrary parser). As prior actual physical identity
       W=7ell+2Q_log=N/3+2Q_log,
physical odd Q=3Q_log. On logical inequality edge, defects sum 1_{x_i=y_j}; with u_i=chi_{x_i}, v_j=chi_{y_j},
       2*1_{x_i=y_j}=1+u_i v_j.
Hence actual W
       W=7ell+m²+ (Σ_i u_i)(Σ_j v_j).
All unary coeffs cancel (two complementary rows), cross signed coefficient matrix M=−2 J_m (all minus2). Distinct cross normal e_xi+e_yj each |c|2. Full raw signed L1 tail2m², spectral ignoring bound also ||M||₂ sqrt(m·m)=2m·m=2m² (rank1 worst residual). Any polylog-rank original-normal span captures at most O(polylog²) cross labels (weight2 and information-set injection), so raw small-rank syndrome plus L1 omission cert cannot cover almost all cross mass. This is statement for that measured singleton partition and objective coefficient certificate, not solver lower or all partitions. True exact YES.

If ignore ALL cross with fixed lex unary ties, all core0, violates ALL m² inequality edges, Q_log=m². Actual W=N/3+2m², odd Q=3m². Explicit trim each bad edge's both-zero clause mate z'_ij=1, remove two of its three distinct occurrence clones. Incident row IDs disjoint for all chosen clones (different payload copies and per-copy internal rows), thus actual legal D=6m², positive fraction asymptotically (not optimal). This demonstrates raw spectral-ignore or unary-only minimizer not near for small gap on THIS true YES.

Instead numerical rank1 M exact = A B^T (e.g. A all−2, B all1 before scaling; normalized −2/N,1 rational, integer profiles simple). DP only two ordinary cumulative sums U=Σ u_i,V=Σ v_j, each in [−m,m] step2. Min W=7ell+m²+UV achieved U=m,V=−m or opposite; recover all left0,right1, actual Q0,W=N/3,D0. No original-normal protected syndrome needed. Numerical rank one despite huge GF2 cross labels and raw norm tail. This is strict exact improvement of retained low numerical rank objective certificate over spectral IGNORING, and unary-only actual output. Measured density C=m·||M||_F/N=2m²/N≈1/21, general approximate algorithm also favorable; exact known rank1 simplest. No hardness claim.

Tiny analytic m4: ell43,N903,N/3=301. Ignore-all W333,odd Q48, chosen legal trim D96. Rank1 retained exact W301,D0. No new raw run. Optional prior accepted exact-repeated typed logarithmic-girth lift of connected proper cubic base with SUPPLIED VERIFIED deck and canonical source projection, measured e0 scope only: W coefficients scale width L, exact rank1 unchanged after normalization, physical N/W/counts scale, true target retained; no blind raw parser or generic lift acceptance. This strict source YES, no fixedgap NO construction.

Conclusion: actual signed response matrix low numerical rank can be retained with exact integer-sum DP even when GF2-normal span high and omitted spectral norm too large. Rational deterministic power-Rayleigh + bounded grid provides rigorous conditional approximation acquisition with measured density/rank. True physical W/error/trim and promised decision conditional; no universal density or NP inclusion.
