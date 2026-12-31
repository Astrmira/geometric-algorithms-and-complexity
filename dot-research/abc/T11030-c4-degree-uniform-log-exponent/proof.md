# A degree-only logarithmic-power exponent for nonsingular real algebraic ovals

## Corollary (uniform exponent, not uniform constants)

Let Gamma be a strictly positively curved, nonsingular compact oval contained in an irreducible real plane algebraic curve P(x,y)=0 of total degree d, with grad P nonzero everywhere on Gamma. Assume Gamma is not an ellipse. For any fixed iid arclength-comparable law, its genuine full free-SPD strict pair palette satisfies

    E[E(P_n)] = O_(Gamma,mu)( n^(6/5) (log(2+n))^(-beta_d) ),

where one deliberately conservative EXPLICIT exponent independent of the polynomial coefficients and particular oval is

    beta_d = 1 / [60000 (d+1)^2].                                (1)

The implied constant and threshold n0 depend on Gamma and density ratios and are NOT uniform, e.g. as the oval approaches a conic. The prior quantitative analytic theorem proved some positive exponent depending on the fixed manifold; this corollary bounds it by algebraic degree alone. The previous lower Omega(n^(6/5) log log n/log n) remains, so this is not a best log-exponent claim. Probability and fixed positive moment savings follow by the same Markov/interpolation steps of that quantitative theorem.

Two ingredients suffice: an elementary polynomial-degree bound on the maximum possible vanishing order of the chord-rank coefficient, and an explicit exponent ledger through the already established quantitative physical covering proof. Both are given below; no effective algebraic stratification theorem or uniformity in curve coefficients is assumed.

## 1. Polynomial numerator of the actual first determinant D

Use the chord coefficient L(p,q) from the actual pair necessary strip, written in fixed xy axes, for distinct p,q. Denote raw chord c=q-p and J the 90-degree rotation. Instead of a unit tangent, use the nonzero polynomial tangent field

    T(p)=J grad P(p),

since the endpoint tangent ratios forming s(p,q) do not depend on its nonzero normalization. Write

    a_p=T(p).c, b_p=T(p).Jc,
    a_q=T(q).c, b_q=T(q).Jc.

The b's are nonzero for distinct actual boundary points by strict convexity and smooth supporting tangent. Thus

    s=(a_p b_q +a_q b_p)/(b_p b_q).

In L=s e e^T+e n_c^T+n_c e^T use e=c/|c|, n_c=Jc/|c|. Consequently all three symmetric-matrix entries have a COMMON rational denominator

    R = b_p b_q |c|²,

and numerator entries of the polynomial symmetric matrix

    N=(a_p b_q+a_q b_p) c c^T
                + b_p b_q [c(Jc)^T+(Jc)c^T].

Each a,b has total degree <=d in the four pair coordinates (p_x,p_y,q_x,q_y), so deg N,deg R <=2d+2. In particular L=N/R. Regard these matrices using three raw symmetric entries as coordinates; the fixed linear map to orthonormal symmetric-matrix coordinates multiplies 3-determinants by a fixed nonzero constant, irrelevant for degree or absolute sublevel comparisons.

Let W_p=T(p).grad_p and W_q=T(q).grad_q be the polynomial tangent-direction operators on rational matrix entries. Actual arclength derivatives of L are W_p L/|grad P(p)| and W_q L/|grad P(q)|, up to their fixed orientation signs. Compute the determinant by subtracting multiples of its first column:

    det(L,W_p L,W_q L)
       = det(N, W_p N, W_q N) / R³.

Indeed W_p(N/R)=(W_p N)/R - N (W_p R)/R², and the second term is a multiple of N; same for q. Thus define a polynomial in four coordinates

    H(p,q)=det(N,W_p N,W_q N).

Its total degree is bounded by

    k_d=(2d+2)+3d+3d=8d+2,                                     (2)

because differentiating N reduces degree by one and multiplying by T of degree <=d-1 gives deg W_p N,deg W_q N<=3d. For the actual first determinant D(p,q)=det(L,L_p,L_q),

    |H(p,q)| = C_basis |D(p,q)| |R|³ |grad P(p)| |grad P(q)|

for distinct actual pair points, adjusting one fixed coordinate constant. Every factor on the right besides D is bounded ABOVE on the compact pair torus (even if R tends to zero at diagonal). Hence for all distinct p,q

    |D(p,q)| <= zeta   implies   |H(p,q)| <= C_Gamma zeta.      (3)

We require no lower bound on the denominator near coalescence. H is not identically zero on Gamma×Gamma: by the first-rank nonellipse lemma D is nonzero at some separated pair, where both R and gradients nonzero.

## 2. Bounded vanishing order by elementary elimination, on one oval and then on its product

We use the following elementary restriction estimate. If G(x,y) is a real polynomial of total degree <=k whose restriction to Gamma is not identically zero, at every point of Gamma some arclength derivative of G|Gamma of order <=2 d k is nonzero (where order 0 suffices when the value is already nonzero).

Here P irreducible over R and with a nonsingular real arc implies it is absolutely irreducible: if reducible over C, any irreducible complex factor invariant up to scale under conjugation could be scaled to a real factor, contradicting real irreducibility unless it is the whole polynomial. Otherwise complex irreducible factors occur in distinct conjugate pairs. At any real zero of P where one factor vanishes, its conjugate also vanishes, making the product's gradient zero. This contradicts the existence of the given nonsingular real arc. (Equivalently use uniqueness of factorization and conjugation.) Therefore P and G are relatively prime over C whenever G does not vanish identically on the oval: divisibility by P would certainly vanish on all of Gamma. The constant polynomial case follows immediately.

At a point of Gamma choose fixed rotated/translational coordinates so its local tangent has nonzero horizontal projection; then P_y≠0 there. By analytic IFT the local oval is y=f(x), f analytic, and x is a nonsingular analytic local parameter also relative to arclength. The resultant in y,

    S(x)=Res_y(P(x,y), G(x,y)),

is a NONZERO polynomial in x: relative primality over C[x,y] and Gauss's lemma imply no common polynomial factor of positive y-degree over C(x), because P is irreducible with y-degree positive in this chart. The usual determinant of Sylvester matrix gives the elementary identity S=A P+B G for some polynomials A,B in x,y (via its adjugate, clearing no rational coefficient denominators is necessary). This identity also covers the case G independent of y by the obvious resultant G^(deg_y P). Its degree in x is <=2dk: each term of the determinant has deg_y G<=k factors from coefficients of P (each x-degree <=d) and deg_y P<=d factors from coefficients of G (each x-degree <=k), as seen by counting rows of the two types. Affine coordinate change did not increase total degrees. Restrict the identity to y=f(x):

    S(x)=B(x,f(x)) G(x,f(x)).

If G(x,f(x)) vanishes to order m at the point, S vanishes to order at least m (B analytic, no poles). Since S is a nonzero polynomial, m<=deg S<=2dk. If G were identically zero in the local arc the identity would instead make S identically zero, already excluded. The analytic local x-to-arclength reparameterization has nonzero derivative and preserves finite vanishing order. This proves the restriction estimate without needing a local multiplicity form of Bezout's theorem. All elementary resultant properties used here follow directly from its finite-degree one-variable polynomial determinant criterion and adjugate identity.

Apply the estimate to H on the pair product as follows. By its nontriviality choose one fixed p_* in Gamma such that q↦H(p_*,q) is not identically zero on Gamma. For EVERY q0, the restriction result gives some q-arclength derivative of order j<=2 d k_d at q0 with nonzero value there. Holding this q0 and derivative order, the resulting function

    G_{q0,j}(p) = (partial_q^j H)(p,q0)

along actual arclength in the second variable is still a polynomial in p of degree <=k_d: the differentiation only changes its q-dependent coefficients, evaluated at q0. Because this polynomial has nonzero value at p_*, it is nonzero as a restriction to Gamma. For EVERY p0, the same restriction theorem yields some p-arclength derivative of order i<=2 d k_d which is nonzero at p0. Thus at EVERY pair torus point (p0,q0), H in analytic arclength coordinates has a nonzero mixed derivative of order

    i+j <= 4 d k_d.                                            (4)

If order is positive, some ordinary directional derivative of that same total order is nonzero there, because the associated homogeneous polynomial in a direction has one nonzero coefficient. Take local rectangles in that direction where the derivative retains a positive uniform bound, and use the one-dimensional divided-difference sublevel estimate of the quantitative analytic proof. The torus is compact, so finitely many rectangles suffice. With uniform maximum order (4), the resulting area sublevel exponent is at least

    c_D = 1/(4 d k_d),

though its constant depends on the fixed curve and H. By (3), away from the null diagonal this gives

    meas{|D|<=zeta} <= C_Gamma zeta^(1/(4d k_d)).                 (5)

This argument also avoids any need to bound the polynomial degrees of the analytic removable extension of L on the diagonal. The H polynomial itself is defined there and (4) includes all pair points. The same earlier analytic removal proof gives bounded finite derivative norms of L on the fixed oval, as needed in the geometric construction; no uniform values of those norms are required.

## 3. Explicit main-loss exponent in the quantitative physical proof

Use the parameter choices and the exact physical guards, factorial moments and full-stock truncation of c4_quantitative_analytic_log_saving_final. With c_D as in (5), its integer power K can be chosen to be

    K = 24 d k_d,   zeta=delta^K,   A=delta^-1, epsilon=delta^6,

so K c_D=6. The constant C_D multiplying the bad-area estimate may vary by curve but that does not affect powers. All other estimates in that proof depend on bounded derivatives and positive curvature with arbitrary fixed constants; the following ledger demonstrates that the MAIN varying-parameter loss exponent is structural, not dependent on those constants.

Physical strip and quantitative patch parameters there can take

    a = c zeta²,
    m = c zeta a       (so m comparable to zeta³),
    R0 = c zeta m³     (so R0 comparable to zeta^10),
    r0_big = c m R0    (comparable to zeta^13),
    r0_anchor = c r0_big.

Each c here is a positive fixed curve-dependent constant sufficiently small for the underlying quantitative proof (possibly different on each line but uniform over all good base pairs). Radius R0 is the arclength pair/shape stability rectangle, not the rational denominator R of §1. The original proof explicitly allowed these choices using only first-rank derivative margin m and rational derivative Lipschitz bound O(m^-2), along with bounded geometry. Thus at most O_Gamma(zeta^-26) anchor patches cover the good pair region. The helper I1 length, t-sweep interval T, and anchor ranges all have length comparable to r0_big. The transverse derivative of its q-root is >=c zeta r0_big and <=C/m. Hence its swept q length >=c zeta r0_big²>=c zeta^27, and speed upper <=C zeta^-3.

The cell mesh bcell h uses bcell comparable to delta^-1, and incidence half-band width w0 h uses w0 comparable to epsilon=delta^6. The deterministic guard-centered margin kappa is a fixed small multiple of epsilon. For one such patch and one grid-shift pair:

1. Number of helper cells (centers within interior I1) is >=c M zeta^13 delta. For each helper, a fraction >=c w0/bcell >=c delta^7 of its swept q-interval lies within c w0 h of some q-center, because its swept length >=c zeta^27 is much greater than bcell h for the chosen logarithmic delta. Dividing by speed upper C zeta^-3 gives a t-time measure >=c zeta^30 delta^7 in which that helper has a q-incidence for all u in the anchor strip of halfwidth eta_s h, eta_s comparable to delta^6.
2. Integrating the edge count over the anchor strip S_e, summing helpers and transverse widths, yields

       integral_(S_e) |E_Q| dQ >= c M h zeta^43 delta^14.

   Its total area <=C h (loose bound adequate). The whole graph maximum degree is <=C(1+1/(m bcell))<=C zeta^-3 both for the actual width w0 h and the enlarged net threshold C h, so edge count <=C M zeta^-3.
3. Choose cutoff |E_Q|>=c M zeta^43 delta^14 with its c small relative to the integral lower. The contribution below that cutoff is at most half the integral bound by finite area <=C h; thus the area where the cutoff holds is >=c h zeta^46 delta^14 after dividing the remaining integral by C M zeta^-3.
4. The three guard subcell lengths are each >=c delta^6 h, and full cell length <=C delta^-1 h. Reference independent Poisson activity probabilities p_v thus lie in [c delta^18 M^-1/2,C delta^-3 M^-1/2], via the product of three means and no-others factor (full mean o(1)). The reference normalizer lambda_Q=sum_edge p_v p_w has upper <=C zeta^-3 delta^-6 everywhere and lower >=c zeta^43 delta^50 on the subset from point 3. Choose that lower cutoff for Omega'. Its anchor subset area therefore remains >=c h zeta^46 delta^14.
5. The conditional high-factorial weight lemma of the quantitative proof applies with all these varying constants since they are fixed powers of delta and zeta=delta^K; for any fixed b<=1 with delta=(log M)^-b, all polylog exponents finite and fixed. The edge-commonality constants are also polylog by the already established |A'|>=c zeta, |F_q|>=m/2, degree bound and strip area. Thus its good-anchor event Z_e>=1/2 and all conditional moment errors through M^-1/5 remain valid with k=floor(c_* log M/log log M) and some fixed c_*>0. The constants c_* and threshold may depend on d/curve, but this is only a fixed multiplicative constant in k. The exact multinomial conditioning and polylog maximum-trace proof were already uniform in arbitrary such fixed polylog powers.
6. At each good active anchor, the integrated fractional weight lower is at least k/(2 lambda_upper) times that subset area, as in the earlier (10). With above bounds this is >=c h k zeta^49 delta^20. Expected total unscaled fractional weight stays bounded by constant because its normalizer gives expected density 1+o(1) and Omega contained in bounded plane region. Greedy rounding has factor O(loglog M), from the proved polylog maximum active trace. Therefore the local MAIN cost has expectation <=

       C zeta^-49 delta^-20 M (log log M)^2/log M.

   The discarded bad anchors and rare maximum-failure costs are O(M^(4/5) polylog(M))+O(M^(2-J)) for arbitrarily large fixed J by the same previous proof.

7. The number of deterministic shifted grids needed per anchor arc is at most C bcell/kappa <=C delta^-7; two arcs multiply to delta^-14. Multiply local main cost by all anchor and shift choices, bounded C zeta^-26 delta^-14, to give global main local-critical cost

       C zeta^-75 delta^-34 M (log log M)^2/log M.               (6)

All constants involving the actual curve affect only multiplicative factors or the sufficiently large M threshold; each displayed power came from the explicit uniform-margin construction. The remaining local bad/failure terms after multiplying the polynomially many choices remain O(M^(4/5) polylog M)+o(1) for sufficiently large fixed J. The original full-stock coarse/fine/bad macro/tiny gaps/extra outsiders/close pair discards are unchanged with area O(delta^6) from (5); their total expectation <=C M delta + O(M^(5/6) polylog M). All these auxiliary polylog exponents can depend on the fixed d and chosen b but are finite and do not impede the comparison: M^(5/6)(log M)^C=o(M delta) for ANY such fixed C,b. We do not need an explicit exponent for those lower-in-M terms. Strict physical sufficiency remains for every selected ellipse of the narrow bands; the enlarged graph level is used only in the maximum-trace rounding bound. The final palette covers all requests after unioning the already verified genuine outsider-safe families of the quantitative proof.

Substitute zeta=delta^K into (6) to see the only main logarithmic factor loss besides loglog squared is delta^(-(75K+34)). Choose b=beta_d in (1); it satisfies b<=1/4 and

    4(75K+34)=4(75*24 d(8d+2)+34)
             = 57600 d² +14400 d +136
             <= 60000(d+1)² = 1/b.

Hence delta^(-(75K+34)) <= (log M)^(1/4), and (6) is O(M (log M)^(-1/2)) after absorbing loglog squared for large M. The other main term is C M delta = C M (log M)^(-beta_d), which dominates since beta_d<1/2; all lower-power-of-M terms are negligible. This proves (1), replacing M by ceil(n^(6/5)).

No new asymptotic probabilistic independence assertion was made: the proof inherits the exact fixed-n multinomial activity comparisons and geometric strip incidence matching from the quantitative theorem, while making its previously unspecified power loss explicit. The genuinely new algebraic step is the finite degree-only mixed derivative order (4), whose exponent feeds that ledger. In particular curves of bounded algebraic degree cannot exhibit the arbitrary slow smooth zero-atom decay constructed in the companion theorem (though constants can deteriorate arbitrarily as curves vary).

## Scope and dependencies

This applies to fixed nonsingular compact irreducible algebraic ovals with strictly positive curvature and no ellipse, and a fixed comparable law. If a polynomial description is reducible, one may apply the result to a nonsingular irreducible defining factor when such a factor exists on the whole oval; no reducible singular-branch generalization is claimed. A conic oval is excluded from the logarithmic saving as in previous theorems. The degree-only exponent is conservative, with no claim of optimal dependence on d or even any genuine d-dependent sharp threshold.

Dependencies: c4_quantitative_analytic_log_saving_final (exact all-scale physical proof and quantitative patch/moment construction, with main exponents audited explicitly above); c4_positive_curvature_oval_power_final (definition of L,D, nonellipse rank lemma and physical geometry). The elementary resultant vanishing-order argument and explicit degree/polynomial-loss calculation are new here.
