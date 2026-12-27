# Low-rank cross-Gram price enumeration and local/far exact integer response cuts

**Scope.** Companion to actual coordinate excess and orthogonal lattice elimination proofs. A verified target-safe integer lattice, bounded actual coefficient labels, and block cut structure are required. Low-rank actual cross-Gram summary can support exact global acquisition without forcing a summary equality or enumerating each eliminated integer coefficient. New strict proper connected cubic physical family has a growing retained dimension, arbitrarily many non-edge-local eliminated terms sharing rank-three summaries, and incompatible natural full-basis sign gauge, but exact mincut price enumeration after local elimination. No general favorable rank/gauge/width, arbitrary near lower, hard benchmark, or NP conclusion.

Credit: C4 prior concave count-summary tangent mincut mother (confirmed this actual integer-lattice elimination/automatic orthogonal concavity is distinct); known conditional optimization, classical cut objective, earlier actual energy/orthogonal pair elimination and raw twin-cloud parametrization. The general low-rank two-block exact-price argument is elementary; new use is on true physical integer coordinate norm/cross-Gram with verified periodic/local response and actual strict carrier, not claim of a new generic bilinear optimization paradigm.

## 1. Exact low-rank conditional price acquisition, with bounded actual coefficient boxes

Recall actual physical cubic A x=1 integer chart L=a+B z with genuine full integer basis B and retained every exact target. Let μ=(1/3)1, c=its real orthogonal projection to affine chart, z_* such that c=a+B z_*, C_0=||c−μ||². Physical coordinate excess is E=||a+B z−μ||²−2N/9, even nonnegative integer, E=0 iff exact binary. Positive E≤e gives legal absolute row defect ≤3e by preceding actual clamp/trim theorem.

For any budget e≥0, set R=2N/9+e−C_0. If R<0 no qualifying integer point. The full SPD Gram G=B^T B gives a necessary coordinate bound for every qualifying point, by Cauchy in the G norm:

    |z_i−z_{*,i}| ≤ sqrt(R (G^{-1})_{ii}).

Take explicit closed integer intervals containing these bounds. Need measured polynomial label lengths (or stated larger complexity); never infer bounded coefficients just from rank or binary physical coordinates. Huge rational centers are allowed if intervals short; exact rational G inverse and integer square-root upper bounds. This is a true box for all qualifying points, not necessarily all integer feasible points. If no qualifying point exists, optimization over that box appropriately certifies absence whenever complete.

Partition coefficient variables into two blocks x,y with the centered quadratic (up to constants) of form

    F(x,y)=F_X(x)+F_Y(y)+2(x−α)^T C (y−β),

where F_X,F_Y are block objectives, here the respective Gram quadratics. Let each block admit an exact polynomial optimization oracle for every additional rational linear price over its actual finite box (e.g. signed submodular quadratic encoded by ordered threshold graph cut). Fix arbitrary exact rational row-space basis of C consisting of r independent actual rows. For every y in its finite box, the summary of these r rows times y determines the full C y by exact linear combination. C entries are integer for original Gram; with rational projected coefficients one may scale by common denominators or chosen row denominators and include exact summary encoding/width. For integer C, summary basis coordinates range over explicitly bounded INTEGER intervals, using box-coordinate minima/maxima of each linear form. Enumerate all summary tuples in their product (including some unattainable). If each width polynomial and r=O(log N), this is quasi-polynomial; for fixed r polynomial. More generally actual product size determines cost. Rank alone does not bound widths: large basis coefficients can give huge summary intervals even for short boxes.

For each enumerated summary s, reconstruct the full C(y−β) price vector by the exact row relations as if this summary were attained. Solve X with this price over its full box, obtaining x_s. Then, with x_s fixed, solve Y actual original objective over its full box (no requirement that chosen y have summary s). Compare actual values of all returned pairs. Exactness: any global optimum (x*,y*) on the box has one enumerated actual summary s*. The X solution for s* is optimal with y* fixed, so F(x_s*,y*)≤F(x*,y*). Reoptimizing Y with that x can only improve; equality follows from global optimality. Every candidate is actual feasible in the full rectangular coefficient box. Thus the best is exact. Unattainable summary tuples merely choose some valid X price, cannot create false objective values. If all computed values exceed budget, complete enumeration excludes that lattice radius; for e=0 and target-safe chart exact NO. If qualifying lattice point found, actual integer backfill and physical check. This principle does not require an exact quota-constrained mincut (which could be difficult). We optimize linear prices, not force summary.

This lemma also applies to nonquadratic block cost F_X,F_Y with every-price oracle. General proof is coordinatewise optimality just once at a price derived from the true global optimum, not a generic guarantee that alternating minimization from arbitrary price converges to optimum. The number of possible summaries is finite and measured; no generic small cross rank.

## 2. Local/far orthogonal integer elimination with automatic concave periodic profiles

Now use the preceding orthogonal elimination setup with verified full physical integer basis [U V], U_l pairwise orthogonal, A_l=||u_l||² integer, g_l=u_l^T V, target center coordinates (α,β). Partition U into **local** bank L and **far** bank P; "far" denotes arbitrary row coupling in retained coefficient variables, not a physical distance. Complete square only the local bank. Put

    H = V^T V − Σ_{l∈L} g_l^T g_l / A_l,
    S = V^T V − Σ_{all l} g_l^T g_l / A_l.

Both SPD, since they are Gram of V projected off respectively some or all orthogonal U columns. S is full Schur complement, needed for valid global range. For a retained integer y, minimizing all eliminated coefficient coordinates exactly gives physical squared norm

    C_0 + (y−β)^T H (y−β) + Σ_{l∈L} ψ_l(y)
        + Σ_{l∈P} h_l(g_l(y−β)),

where

    ψ_l(y) = A_l dist[α_l−g_l(y−β)/A_l,Z]^2,
    h_l(s)=min_{k∈Z} [A_l(k−α_l)^2 + 2(k−α_l)s].

The local ψ are the true periodic rounding response from preceding proof. The far h is **concave** as pointwise infimum of affine functions of s, while exact even though minimizing over integer k. Its minimizing k is nearest integer to α_l−s/A_l by completing a scalar square. At any summary value s, the chosen k gives a global affine upper function to h, exactly tight there. This automatically keeps the negative quadratic/periodic correction together instead of discarding the rounding term: h_l(s) = −s²/A_l + A_l dist(α_l−s/A_l,Z)^2. No convexity assertion on h_l; concavity is exactly the price mechanism.

Require a verified retained-coordinate sign gauge on the local-projected H making it graph tension (nonpositive offdiagonals, nonnegative row sums); local g_l must be edge-local as prior proof, and the total H edge square plus assigned local ψ must be discrete-convex on the actual finite label intervals (sufficient edge weight ≥Σ A_l/4). Zero-cross constants included. This part is a verified exact convex graph tension oracle with arbitrary linear unaries. Far g_l have arbitrary support; far rows need not be edge-local or have local convexity.

Compute actual retained label bounds using **FULL** S, not H: for any qualifying physical word, after optimal elimination its retained y has (y−β)^T S(y−β)≤R since the full eliminated periodic terms in the all-completed-square formula are nonnegative. Thus

    |y_i−β_i| ≤ sqrt(R (S^{-1})_{ii}).

Use polynomial measured intervals (or when S itself graph tension, the prior positive path weight bound). Even if H graph tension has much larger conductance, it would be wrong to use H alone to bound labels, because far concave profiles can lower that energy. d=0 simply independent rounding. Negative R rejects radius. All comparisons exact.

The far summaries are g_l y, actual INTEGER forms because physical basis integral. Choose r independent actual far rows as row-space basis; enumerate the product of their integer summary ranges from those true retained intervals. For each tuple reconstruct all g_l(y−β) scalars (using exact rational dependence and offset), choose corresponding k_l by nearest integer and replace each far h with its affine upper branch A_l(k_l−α_l)^2+2(k_l−α_l)g_l(y−β). This adds only linear unary prices and constants to the exact local convex tension objective. One mincut gives retained y. Backfill **all** local and far eliminated coordinates by their true nearest integers conditional on this returned y, whether or not y matches the originally enumerated summaries. Compare actual physical E. As before, every price branch is a global upper function on the same retained box, and some branch exactly tight at a true optimal retained y* because its summary is enumerated. The best backfilled candidate therefore attains exact minimum over all y in that box with all eliminated coordinates optimized (or correct absence of radius). This is the same two-block/concave tangent principle, with exact far linear response automatically generated from actual orthogonal integer elimination; no summary-equality constraint or exponential independent far coefficient enumeration. Product summary width polynomial/quasi-polynomial measured as §1. Even if r small, coefficients or inverse S widths might be unfavorable: no generic result. No lower physical near conclusion from negative E budget.

## 3. Strict actual proper connected cubic cloud carrier with rank-three far bank

Use explicit aggregate variables a,b,c, three d_{ab},d_{ac},d_{bc}, three e_{ab},e_{ac},e_{bc}, and three f_a,f_b,f_c. Introduce following nine actual-type positive exact-one aggregate equations (each RHS1, three distinct roles):
- (a,b,d_ab), (a,c,d_ac), (b,c,d_bc);
- (c,d_ab,e_ab), (b,d_ac,e_ac), (a,d_bc,e_bc);
- (e_ab,e_ac,f_a), (e_ab,e_bc,f_b), (e_ac,e_bc,f_c).

For M≥0 add M aggregate equations (a,z_i,w_i), independent new z_i,w_i. Allow fixed integer multiplicity K≥1 of each aggregate equation. These will be exterior physical rows after distinct singleton-copy construction, not duplicate physical rows.

Exactly solve full aggregate equations over integers:

    d_ab=1−a−b, d_ac=1−a−c, d_bc=1−b−c,
    e_ab=a+b−c, e_ac=a+c−b, e_bc=b+c−a,
    f_a=1−2a, f_b=1−2b, f_c=1−2c,
    w_i=1−a−z_i.

All a,b,c,z_i are free integer coordinates, and converse holds. Use retained gauged coordinate h_i=−z_i, so w_i=1−a+h_i. Uniform aggregate values1/3 is a true real center satisfying every equation. Aggregate occurrence degrees (including K multiplicities):
a:K(3+M); b,c:3K; each d:2K; each e:3K; each f:K; each z_i,w_i:K. Sum 3K(9+M), as exactly 9+M aggregate rows each3.

For each aggregate variable v with degree d_v create a separate connected physical twin-column cloud as earlier: t_v=3d_v actual singleton materials on right, s_v=2d_v pair nodes on left each with two actual physical materials. Choose any connected simple (3,2)-bipartite incidence graph H_v on these left/right counts (subdivide a connected loopless cubic multigraph on 2d_v nodes, allowed three parallel edges for d_v=1; for more nodes even cycle plus opposite matching). For each actual H_v edge include pair+singleton physical row. Each pair material has degree3, singleton gets degree2 inside cloud. Include THREE physical exterior copies of each of the K aggregate row copies, assigning one distinct actual singleton to every occurrence; exactly t_v available in its cloud, so each singleton gets its one additional incidence. All actual rows proper and distinct: internal pair rows from simple H_v, exterior rows use distinct physical singleton occurrences (even between copies). All variables physical degree3. Row-connected because H_v each connected and base aggregate incidence connected (for M=0, a,b,c via d/e/f; each attachment connects to a). Counts

    N = Σ_v (3d_v+4d_v) = 7·3K(9+M)=21K(9+M),
    #rows = Σ_v 3(2d_v) + 3K(9+M)=21K(9+M).

Identical-column pairs are exactly private physical pair groups; singleton columns contain one external row and so cannot coincide with pair columns. Distinct singleton columns cannot coincide because their two internal cloud rows are distinct to each right node. Therefore physical pair cloud parser can discover these aggregate variables/equations (with actual multiplicities) from raw rows and verify integer identities without a supplied truth word.

Every actual physical integer solution has each cloud's singleton values equal aggregate scalar v by internal equations, pair sums1−v, and satisfies all actual aggregate equations. Conversely every aggregate integer solution and arbitrary integer pair splits give full physical integer solution. Thus the actual full homogeneous lattice has an explicit genuine saturated basis [U V]: one pair anti vector e_u−e_v per private pair, U mutually orthogonal A_l=2; remaining V columns from free coordinates a,b,c,h_i, each derivative lifted into every corresponding singleton and one private member u of each pair sum (the other v unchanged). Surjectivity and independence follow from exact aggregate parametrization and independent integer pair split. Actual particular at a=b=c=h_i=0 by formula, pair u=sum and v=0. Exact binary target exists (a=b=c=0, d=1,e=0,f=1, all z_i arbitrary bits and w_i=1−z_i; each pair sum0 or1 split). This is an easy YES family, no hidden target required by exact algorithm or claim of arbitrary source hardness.

Choose far bank **all** pair anti columns of the d and e clouds (3 of each aggregate type). Their cross row g_l is minus the corresponding aggregate homogeneous row form because pair sum is 1−v. For d, forms g are a+b, a+c, b+c. These three independent forms span the three global a,b,c coordinates over Q. For e, g includes −a−b+c, −a−c+b, −b−c+a. Thus far summary rank exactly3 (three d forms have determinant ±2, and all far rows lie in that span). They do not depend on M retained h_i. Number far U columns =3(2·2K)+3(2·3K)=30K. In particular one may let K grow while M grows, producing many far physical corrections coupled to only three summaries. Three-coordinate e forms cannot be edge-local under **any** sign gauge/permutation of this retained basis. All other pair anti columns chosen local; their g forms single coordinates a,b,c, f's ±2 corresponding coordinate, z_i unary, w_i edge a-h_i. Thus local g edge condition holds.

Compute actual H (projecting V off all local U, but not far). For each local cloud homogeneous form r_v on retained coords, actual singleton copies contribute 3d_v r_v r_v^T, pair u/v projection distributes each pair-sum derivative evenly to both physical pair members so contributes (2d_v)/2=d_v times r_v r_v^T. Thus local H contribution 4d_v outer product. For far cloud pair u unchanged, combined weight3d_v+2d_v=5d_v outer product. This checks exact physical Gram, not an abstract invented interaction graph.

Among global a,b,c, each d form of norm pattern on two coordinates contributes +10K to its pair offdiagonal. Each of three e forms has two + entries and one − over those coords, weight15K. For any global pair their aggregate signs are + once, − twice => contribution −15K. Net global offdiagonal −5K. Global diagonal a:
- local a singleton form contribution 4K(3+M);
- two d forms 20K;
- three e forms 45K;
- f_a form −2a, weight4K times square4 ⇒16K;
- M w_i local forms −a+h_i, 4KM.
Total a diagonal 93K+8KM; b,c diagonal93K. Attachment h_i diagonal8K (z_i and w_i local forms), offdiag a,h_i −4K, no other new offdiagonals. Row sums a=83K+4KM, b,c=83K, h_i=4K. Thus H already tension gauge with nonnegative row sums. Local periodic penalties satisfy the sufficiency bound: each assigned local pair column norm2, total required edge weight per cloud =s_v*2/4=d_v. On anchor a edge contributions from a and f_a clouds give demand K(4+M), below weight83K+4KM; b,c demand4K below83K. At attachment anchor h_i demand K from z_i below4K, and edge a,h_i demand K from w_i below4K. No local other edge requirements. Combined local Φ therefore globally convex.

Full Schur S uses weight4d_v on ALL clouds; global offdiagonal now −4K (d contribution+8K, e contribution−12K), diagonal a=80K+8KM, b,c=80K, h_i=8K; attachment same offdiag−4K. Row sums a=72K+4KM, b,c=72K,h_i=4K. Hence its positive graph has minimum edge weight≥4K and is connected to anchor0; full physical radius e=O(N) gives polynomial retained intervals without using unsafe H-only bounds. Far summary basis rows have coefficients0/1 on just a,b,c, so their actual integer range widths polynomial in these label intervals. Rank3 enumeration therefore polynomial for all K,M. Every far term is retained exactly as concave integer-elimination price, not absorbed into fictitious convex edge response. Local merged graph cut and true far/local backfill verify actual E.

The natural **full** supplied basis also fails the simple superbasis sign gauge: pick any pair U of e_ab-cloud. Its cross to V_a,V_c has negative and positive signs respectively (pair sum derivative minus e_ab). Full retained Gram V_a·V_c =−5K from the same d/e calculation (now all local weights5d, but local f/attachments do not affect global a-c offdiagonal). To make both U–V pairs nonpositive requires opposite V_a,V_c gauges, while V_a·V_c negative requires equal gauges. Inconsistent triangle. This is a fixed-basis obstruction only, not no-superbasis theorem. The preceding edge-local orthogonal elimination cannot include these support-three cross rows in any one tension within the supplied retained coordinate gauge, while price enumeration of the rank-three far bank is exact. No assertion that another kernel basis, graph representation, raw local repair or unrestricted solver cannot solve this easy family faster.

For example K=M≥1 gives growing retained dimension M+3, far bank 30M, actual N=21M(9+M), with constant cross-summary rank three. No new stock search or numerical experiment was performed; the full physical construction/degree/lattice/Gram verification is analytic. The exact target count or fixed small replay is not needed to prove the optimization identity; true aggregate existence was supplied independently above.

## 4. Scope

This is a conditional extension of actual integer lattice geometry leveraging shared low-rank price summaries, not universal favorable cross-rank. All summaries and coefficients come from verified physical lattice basis inner products. Neither unrestricted near word nor arbitrary Boolean SAT candidate is required to be in this affine exact integer chart; negative near-radius failure is not a global physical lower. Any positive candidate is backfilled to actual integer physical coordinates then checked/clamped/trimmed. Actual Gram/edge convexity and radius box checks are mandatory. The strict analytic carrier exhibits a genuine mechanism beyond fixed supplied-basis sign test and edge-local-only elimination, but not a generic problem difficulty or reduction-image tractability claim.
