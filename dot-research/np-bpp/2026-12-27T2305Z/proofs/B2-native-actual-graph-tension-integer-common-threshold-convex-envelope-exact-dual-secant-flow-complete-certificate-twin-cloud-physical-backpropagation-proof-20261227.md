# Complete exact dual secant certificates for verified integer graph tensions

**Scope.** Companion linking previous actual physical integer-coordinate energy, verified obtuse-superbasis graph-tension minimization, raw twin-column convex quotient, and balanced dual residue secant proof. On the measured exact graph-tension chart, dual secant certificates are not merely sufficient: every true integer optimum has an exact mechanistically acquirable balanced secant proof using the corresponding graph edge duals. In the raw twin-cloud **unit signed gradient** class, supporting slopes back-propagate to every actual physical coordinate at its balanced integer split. No generic graph/superbasis structure, no unrestricted CVP certificate theorem, no arbitrary SAT inclusion. No new raw control or search.

Credit: classical convex discrete difference/tension optimization and integrality (our common-threshold proof here elementary), standard convex subgradient/KKT and flow conservation, earlier actual dual secant frame and physical coefficient lattice verification. Known polynomial CVP on lattices with obtuse superbasis is explicitly credited in preceding proof; this is the exact dual certificate connection and physical slope backfill, not a new generic convex graph solver.

## 1. A common-threshold exact convex interpolation identity

Let an ordinary graph on potential vertices 0,...,d have exact rational discrete-convex univariate edge functions φ_e(k), k∈Z, on integer directed potential differences k=y_i−y_j (use a fixed orientation). One may include finite domain bounds if desired; here consider finite values and a coercive total objective, with potential0 fixed0 or one root per graph component fixed0. Discrete convexity means adjacent differences φ(k+1)−φ(k) nondecreasing. Let \bar φ be its piecewise-linear interpolation between consecutive integer arguments. Then \bar φ is convex and agrees exactly with φ on integers.

For any actual real potential vector y, round using SINGLE uniform θ∈[0,1]:

    Y_i = floor(y_i) + 1[{y_i}≥θ].

A pinned integer root remains fixed for every θ except irrelevant measure zero. For an edge, write y_i=m_i+f_i, y_j=m_j+f_j, f_i,f_j∈[0,1). If f_i≥f_j, the rounded edge difference is m_i−m_j or that value+1, with respectively probabilities 1−(f_i−f_j) and f_i−f_j. If f_i<f_j the two adjacent values instead m_i−m_j−1 and m_i−m_j, with exact mean y_i−y_j. Thus each actual rounded edge difference takes the floor and ceiling of its real value with correct linear weights (if integer, fixed). Therefore

    E_θ φ_e(Y_i−Y_j) = \bar φ_e(y_i−y_j)

SIMULTANEOUSLY over all actual edges; no assumption independent edge rounding. Summing gives exact expected total interpolated objective attained as average of actual integer-potential words. There are at most d+1 nontrivial threshold cells given coordinate fractional parts, so one can deterministically choose best actual cell if needed. For rational y all intervals/ranks/costs exact rational. Hence min over integer potentials equals min/inf over real potentials of the convex interpolated sum: one inequality by inclusion, other by shared-threshold average. Given existence of an optimum (e.g. positive weighted square on connected graph with root pinned), there is an integer optimum; any integer global optimum is a global minimizer of the entire continuous interpolation. This is a special graph tension identity, not arbitrary separately rounded linear forms with ≥3 nonzero potential coefficients.

At an integer optimum y*, for each oriented edge e with k*=y_i*−y_j*, its interpolation subgradient interval is

    [φ_e(k*)−φ_e(k*−1), φ_e(k*+1)−φ_e(k*)].

Convex optimization of finite continuous piecewise-linear sum on rooted potential space implies one can choose edge slopes s_e in these intervals such that their signed divergence is zero at all free potential vertices. Here is the precise condition/proof: write n_e=e_i−e_j as reduced integer normal, e_root=0. The subdifferential of total function at y* is the Minkowski sum of these slope intervals times n_e (finite convex continuous functions, or see directional derivative/linear piecewise maxima). A minimum on the whole free real vector space has 0 in this set. Thus

    Σ_e s_e n_e = 0

with slopes in those actual intervals. Conversely existence of such slopes at integer y gives exact global optimum by supporting affine lines summing to a constant lower. With rational φ and y* integer, finding these s_e is an ordinary rational interval flow feasibility/LP (zero divergence, independent edge lower/upper bounds). Can be solved and verified exactly in polynomial bit complexity in graph/objective encoding. Root divergence then follows from total sum zero (or leave only free constraints). If convex interpolation domain has additional hard constraints, condition must include their normal multipliers; here no extra potential bounds charged as real hard constraints. Our bounded-radius mincut returns a globally optimal integer potential when successful (outside box all points above its budget), so using unconstrained KKT is sound in that case. On a truly truncated conditional optimum without proof of globality, do not assume exact zero divergence.

## 2. Complete dual residue secant frame for verified obtuse superbasis

Take previous actual integer-coordinate lattice proof:
B2-native-actual-affine-integer-coordinate-energy-clamp-legal-trim-Babai-orthogonal-block-obtuse-superbase-graph-tension-mincut-exact-N12-cubic-lattice-proof-20261227.md

Chart L=a+B Z^d with verified complete integer basis (retains true exact targets), ambient actual positive cubic Ax=1. Let μ=(1/3)1, c real orthogonal projection to affine chart, z_* rational coordinate c=a+B z_*, C_0=||c−μ||², G=B^T B. For integer coefficient vector z, r=x−c=B(z−z_*). Genuine actual E=C_0+||r||²−2N/9 is even nonnegative, E=0 iff actual binary exact. No generic near lower from exact chart.

Verified integer obtuse superbasis b_0=−Σ_{i≥1}b_i, pair dot ≤0 gives positive graph weights w_e=−b_i·b_j (integer; discard zero weights), connected graph on 0,...,d with root0 (rank d). For n_e=e_i−e_j (e_0=0), true Gram identity

    G=Σ_e w_e n_e n_e^T,
    ||r||² = Σ_e w_e [ n_e^T(z−z_*) ]².

Apply §1 to φ_e(k)=w_e(k−n_e^T z_*)². It is convex integer difference function; finite continuous interpolation has global minimum because connected nonnegative edge square energy coercive on rooted potentials. Suppose a verified globally min integer coefficient vector z^opt is obtained from previous closest-vector/mincut method, or any candidate claimed optimal. Use actual residue value t_e^opt=n_e^T(z^opt−z_*). Edge unweighted adjacent quadratic secant slopes at this residue are 2t_e^opt−1 and2t_e^opt+1. From §1 there exist rational slopes s_e in these unweighted intervals such that

    Σ_e w_e s_e n_e=0.

Mechanically find by exact rational interval flow/LP (weighted slopes as flow). Conversely if this LP feasible at candidate, it itself supplies direct global exact proof, no need trust optimizer separately. If infeasible, candidate is not globally closest in this measured chart, by the same interpolation theorem.

For every graph edge define actual physical integer-lattice dual q_e=B G^{-1} n_e, so B^T q_e=n_e∈Z^d and q_e∈span B. This is a verified true dual readout (unit coefficient difference). Actual r always gives q_e^T r=n_e^T(z−z_*) in its fixed integer translate. Choose affine lower for squared residue

    (q_e^T r)^2 ≥ s_e(q_e^T r) + [ (t_e^opt)^2 − s_e t_e^opt ].

This line is a convex combination of the two valid adjacent residue secants through t_e^opt, with slope interval above. Each separately valid for all actual residues (adjacent chord, no lattice point in its open interval). Therefore this combined line is valid and exact at the chosen optimum. Use weight w_e in the prior dual secant frame. Exact resource in coefficient space is Σ w_e n_e n_e^T=G, slopes cancel by conservation. Its intercept sum equals objective at given integer candidate:

    Σ_e w_e[(t_e^opt)^2−s_e t_e^opt]
        = Σ_e w_e (t_e^opt)^2

since Σ w_e s_e n_e=0 and t_e^opt=n_e^T(z^opt−z_*). Hence this true rational balanced secant frame gives a lower equal to min residual norm². Add C_0 subtract2N/9 for exact physical integer E minimum. Certificate size polynomial: actual full basis/Gram verified, edge duals rational, conservation slopes bounded rational intervals and their exact true residue t_e^opt. One need not physically form q_e vectors if storing coefficient normals n_e and the verified Gram; q_e=B G^-1 n_e is unique explicit rational dual and identity remains verifiable. If desired, compute all q_e exactly. No approximate PSD spectral error, no SDP needed for this structured exact resource.

Thus on any chart with verified actual obtuse superbasis, the measured **edge dual bank and affine residue secants give a complete exact shortest affine integer energy certificate**, acquired via a feasibility flow at integer optimum. The general constant-frame bank need not be complete. This does not say arbitrary lattice has such a basis or a polynomial first-kind structure recognition; known closest-vector algorithms in this class explicitly credited. It is a certificate unification of graph tension convex interpolation, slope resource conservation, and actual physical lattice energy.

Important: if algorithm only solved inside a coefficient box, to invoke completeness of zero divergence use the previous radius proof that any point outside box has strictly higher norm than returned qualifying point. Otherwise one may have constrained optimum with boundary multipliers; this note does not discard them. In exact case threshold success E=0 is globally minimum automatically. In near case successful exact cut inside complete radius box gives true global lattice minimum too; negative radius failure proves no qualifying point but may not have furnished global optimum or its slope certificate unless solved by known full CVP algorithm.

## 3. Actual pair-cloud unit-gradient quotient: back-propagation to all physical coordinate secants

Use previous raw twin-column convex aggregate proof:
B2-native-actual-orthogonal-integer-lattice-elimination-periodic-edge-convex-tension-cut-twin-column-cloud-exact-physical-energy-strict-21-cubic-proof-20261227.md

The measured raw identical-column pair/singleton structure gives actual components (“clouds”) each with n_v singleton materials forced same integer aggregate a_v, and p_v identical-column private pairs each constrained to sum1−a_v. Every actual exterior row remains a genuine equation on aggregate coordinates (occurrence multiplicity retained). Entire original integer chart verified via arbitrary integer pair splits and full aggregate integer affine equations. This proof assumes full split fiber permitted (no added private restrictions on individual pair values). For given integer aggregate a_v, min physical squared norm contribution

    f_v(a_v)= n_v a_v² + p_v φ_2(1−a_v),

where φ_2(s)=min_{x+y=s, x,y∈Z}(x²+y²), balanced x,y differ by at most1. Discrete-convex as prior proof. Require aggregate integer affine lattice equal verified **unit signed graph-gradient chart**

    a_v=a_v^0+σ_v(θ_j−θ_i),  θ integer (root0), σ_v=±1,

with actual integral particular and saturated full integer gradient image (verification as prior proof), no arbitrary stride k>1. Parallel graph edges carrying different cloud costs allowed. Then edge function of integer θ_j−θ_i is f_v of this unit shifted/signed difference; convex interpolation agrees exactly with shift/sign of the interpolation of f_v, since integer shift and sign preserve all breakpoints. Tension objective sum f_v on integer potentials, any integer optimizer with actual balanced split backfill minimizes true physical integer ||x||², equivalently E=||x||²−N/3. Common-threshold theorem §1 applies with these f_v edges. At actual integer optimum a_v*, there exist rational subgradient slopes τ_v in the local difference intervals of f_v at a_v* so that

    Σ_v τ_v da_v =0

for every homogeneous aggregate direction da (equivalently conservation of graph-edge slopes σ_v τ_v; represent exact θ normal). Mechanical interval flow/LP computes/checks. If a candidate is only an interval-truncated optimum without proof outside, global conservation need not hold. The actual bounded radius method provides globality upon qualifying optimum; otherwise use certificate as independent check.

We can **push these slopes to the original physical coordinates individually**, not merely certify a quotient objective. Since local interpolation f_v is the sum of interpolated integer square and interpolated φ_2(1−a), with the same integer breakpoints, its subgradient interval at a is the sum of actual n_v singleton square slope intervals minus the p_v pair sum slope intervals. Thus choose slopes η_i for each singleton, and one η_e for each pair sum, such that

    τ_v = Σ_{singletons i in v} η_i − Σ_{pairs e in v} η_e,

with each singleton η_i∈[2a−1,2a+1], each pair η_e∈∂\bar φ_2(1−a). These are actual closed rational intervals; any τ_v in summed interval can be exactly decomposed, e.g. deterministic greedy addition of slack from minimum endpoints. All signs for derivative of 1−a accounted in the minus.

For a balanced pair with integer sum s, choose q=floor(s/2). If s=2q, both members q, and ∂\bar φ_2(s)=[2q−1,2q+1], exactly common allowable square slope interval at both members. If s=2q+1, members q,q+1, and ∂\bar φ_2(s)=[2q+1,2q+1], the intersection of their individual square slope intervals. Hence assign that SAME η_e to each physical pair member; each is a valid supporting slope of the integer square at its actual balanced value. Pair anti-direction cancels exactly (same member slopes). This includes negative sums/values by floor q; no Boolean assumption on optimizer. For every actual physical homogeneous direction dx, singleton coordinates in cloud equal da_v and pair member changes sum −da_v; so

    Σ_actual i η_i dx_i = Σ_v τ_v da_v =0.

This follows from actual integer affine fiber structure and aggregate conservation, no fictitious independent cloud choice.

Now convert from square x_i² to squared physical residual (x_i−c_i)^2. The actual coordinate dual q_i=P_K e_i represents physical residual x_i−c_i, with m_i=B^T q_i integral. Its actual adjacent residue slopes at optimum r_i=x_i^opt−c_i are 2r_i±1, so take s_i=η_i−2c_i in that interval. The whole affine center c is perpendicular to homogeneous direction K: since positive cubic Ax=1 gives every homogeneous direction sum zero, μ perpendicular K, and c−μ perpendicular K by real projection, hence c perpendicular K as well. Therefore Σ_i s_i dx_i=0 for all actual directions dx (η slopes already cancel and c term vanishes). Pick all **actual physical coordinate dual secants with unit weight λ_i=1**, exact Gram resource Σ m_i m_i^T=G (physical coordinate frame). For each coordinate supporting line through its actual optimum residual value, slope s_i valid on true integer residue translate; slope cancellation implies their sum constant and exactly value ||x^opt−c||². Thus balanced dual secant certificate proves original full physical integer E minimum, with exact actual per-coordinate lines and no hidden aggregate objective proxy. This works despite full natural physical integer basis sign gauge potentially failing, because raw pair-sum convex elimination is exact and slope decomposition respects all physical directions. Certificate verification by true B, actual coordinate slopes in their local intervals, and B^T s=0 is polynomial bit size (plus exact physical word checks). No need to find fancy rational PSD weights.

This is a completeness statement for the measured **unit signed gradient** aggregate chart with independent full pair split fiber. If arbitrary integer coordinate stride k with |k|>1 is used (a_v jumps by k per unit potential), interpolation of f_v at skipped values can have wider slope interval and cannot simply divide aggregate slope by k and assert valid actual nearest-square residue secants. Likewise additional congruences/private restrictions on pair members may spoil φ_2 completeness, and higher-arity nonedge couplings require separate analysis. General orthogonal-local periodic or far-summary method can still solve some such charts, but not claimed to admit this especially simple all-coordinate frame proof.

## 4. Scope and prior concrete controls

The earlier actual connected proper cubic dipole and strict N12 integer-feasible NO verified obtuse superbases fall under §2. For N12 (scalar a, g norm²60), optimum a=0, center a*=1/3, residue t=−1/3, unweighted adjacent slopes [−5/3,1/3] contain0. Choose s=0, exact edge lower 60*(1/9)=20/3, giving E4 exact. This illustrates direct conserved secant slope at a nonbinary integer optimum.

The earlier actual 3-color twin-cloud N=7t strict supplied-basis gauge-failure carrier has unit signed triangle aggregate gradients and independent pair splits, so §3 gives complete physical coordinate secant certificate at its true exact target (E0). In contrast the N84K fixed-gap NO twin-cloud family with scalar aggregate derivatives (1,-2,4) has nonunit strides; this note does NOT infer its all-coordinate-only secant frame complete, and the prior explicit global dual residue resource was used to certify exact E12K. That strict constant-only bank gap remains separate.

All examples reuse prior analytic controls, no raw rerun. Completeness claimed exclusively for verified graph tension/verified unit gradient convex quotient classes and exact chart objective, not general integer lattice. It supplies an upper/lower certificate connection that can be checked independently from any particular mincut/CVP solver. It does not assert a method to obtain a favorable measured lattice structure on arbitrary input, or a near global physical lower outside the exact chart. No NP inclusion.
