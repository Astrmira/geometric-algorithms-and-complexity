# A5 intermediate positive target threshold: deterministic finite-field upper and cubic spherical LP lower

## Statement

Use the continuous exact threshold conversion problem of A5-target-threshold-dimension-phase. For fixed d>=2, source angle alpha->0, target inner-product threshold 0<b<=1/2, put N_alpha=alpha^{-(d-1)}. In addition to the earlier bounds, one has

    D <= C_d min(N_alpha,
                 b^-2 (1+log N_alpha),
                 b^-2 (1+log N_alpha/log(2+1/b))^2).

All upper bounds admit smooth embeddings with exact continuum ties. Moreover with m>=c_d N_alpha the size of a strictly alpha-separated directional code,

    if m b>8:
        D >= min(1/(2b^2), sqrt(m/(8b))),
    else:
        D >= m/10.

Consequently for b=N_alpha^{-kappa} with every fixed 0<kappa<=1/3, the exact dimension order is

    D = Theta_{d,kappa}(b^-2) = Theta_{d,kappa}(N_alpha^{2 kappa}).

This closes a genuine intermediate regime between fixed positive b (logarithmic) and near-zero b=O(1/N_alpha) (linear in N_alpha). The general range 1/3<kappa<1 remains open under these bounds. The precise negative threshold constant also remains open. The physical navigation target b=1/2 is unchanged.

## 1. Deterministic finite-field code compression

Recall the prior patch-conflict coloring: for target b>0 its required distinct same-color block coherence is tau=eta/(2M)=Theta_d(b), with bounded patch degree, bounded color count and B=O_d(N_alpha) total blocks. Any unit code of the required coherence suffices, because near patch pairs use distinct orthogonal colors and far leakage is bounded per patch pair. Replace random sign codes by polynomial graph codes.

Choose integer k>=2 and prime q with q>=(k-1)/tau and q>=k. Each polynomial f over F_q of degree <k gives a unit vector in R^{q^2}, indexed by pairs (x,y) in F_q^2, with value 1/sqrt(q) at exactly the q coordinates (x,f(x)), zero elsewhere. Its norm is exactly one. Distinct polynomials intersect in at most k-1 such coordinates: their nonzero difference of degree <=k-1 has at most k-1 roots over a field (division by x-a and induction). Thus their INNER PRODUCT is in [0,(k-1)/q] (or its signed value if some whole vectors are flipped), in particular absolute value <=tau. There are q^k distinct codes, as k<=q and the polynomial root bound distinguishes their functions.

Take k=max(2,ceil(log max(B,2)/log(1/tau))+1). Choose a prime q at least max(k,(k-1)/tau), at most twice its integer ceiling, by Bertrand's elementary prime-interval theorem (alternatively use an appropriate power of 2 and the corresponding finite field). Then q^k>=B and

    q^2 = O(tau^-2 [1+log B/log(1/tau)]^2).

Assign distinct polynomials to each same-color set of block labels. Different colors remain exactly orthogonal; tensor these codes with the same (d+1)-dimensional local geometry. This is a deterministic algebraic code construction preserving every original local dot formula, every norm and the proportional far-pair leakage bound. Thus it establishes the additional upper term in the statement. It can use the smooth hats and private tangent feature U_i of the prior stability theorem. For b shrinking as a fixed negative power of N_alpha the logarithm ratio is bounded by a constant depending on kappa, and this upper is O_{d,kappa}(b^-2).

For fixed d,b, the earlier best O(log N_alpha) random sign-code construction can also be made deterministic polynomial in B: choose the sign-code length ell=ceil(2 tau^-2 log(4 B^2)). Enumerate all 2^ell sign strings in a fixed order, sequentially choosing one meeting the coherence tests against all previously chosen codewords of that color. At each step the union of fewer than B bad events has measure <1/2 under a uniform sign string by the same Chernoff bound, so at least half the enumeration qualifies. Because ell=O_{d,b}(log B), 2^ell=B^{O_{d,b}(1)}. This is not uniform polynomial in 1/b or a practical bound on its giant constants; it clarifies fixed-threshold deterministic construction rather than adding another asymptotic dimension cost.

## 2. Cubic spherical positive-kernel lower, self-contained

Every strictly alpha-separated set of m>=c_d N_alpha source directions maps to m target unit vectors Y_i with all off-diagonal inner products strictly below b. Work in ambient dimension D>=2 (the asymptotic packing makes D>=2; the degenerate D=1 case has at most two unit vectors).

Suppose Db^2<=1/2 and let u=1/(bD). Consider the cubic polynomial

    f(t)=(t-b)(t+u)^2.

It is nonpositive on the entire off-diagonal interval [-1,b]. Expand f in the normalized first three zonal spherical harmonic kernels for the unit sphere in R^D:

    Z_0=1, Z_1=t,
    Z_2=(D t^2-1)/(D-1),
    Z_3=((D+2)t^3-3t)/(D-1).

For D=2 these are exactly the cosine multiple-angle polynomials; for D>2 the ordinary addition kernels of degree 0,1,2,3. Each matrix [Z_l(Y_i·Y_j)] is positive semidefinite by the addition theorem (the same elementary harmonic proof used in the previous sphere harmonic packet). The coefficients of f are

    f_0=(2u-b)/D - b u^2 = (1-Db^2)/(bD^2),
    f_1=u^2-2bu+3/(D+2),
    f_2=(2u-b)(D-1)/D,
    f_3=(D-1)/(D+2).

All are nonnegative and f_0>=1/(2bD^2)>0. Indeed u>=2b in this range follows from Db^2<=1/2 (or use f_1>=-b^2+3/(D+2)>0), and the remaining coefficients are visibly positive. Sum f(Y_i·Y_j) over all ordered pairs. Positive semidefiniteness makes every nonconstant harmonic total nonnegative, while the constant term gives m^2 f_0. Off-diagonal f is nonpositive, so the sum is <=m f(1). Consequently

    m <= f(1)/f_0 <= 2bD^2 (1+1/(bD))^2
                     = 2bD^2+4D+2/b.

If m b>8 and D<1/b, the right hand side is <8/b, contradiction. If Db^2>1/2 instead, D>1/(2b^2)>=1/b directly for b<=1/2. Therefore mb>8 implies D>=1/b, and either Db^2>1/2 or the preceding polynomial bound gives m<=8bD^2. This is the claimed lower in that regime. For mb<=8, the quadratic Gram rank bound from the prior phase packet gives D>=m/[bm+2(1-b)]>=m/10.

Finally choose b=N_alpha^{-kappa}, fixed 0<kappa<=1/3. For large N_alpha, mb>8. The two terms in the minimum lower scale as N_alpha^{2kappa} and at least a constant times N_alpha^{(1+kappa)/2}; the latter exponent is >=2kappa precisely for kappa<=1/3. The lower is Omega_{d,kappa}(b^-2). The finite-field upper from section 1 gives matching O_{d,kappa}(b^-2). The strict comparison table is still the original full continuum threshold, not only a finite spherical code: the code is used only for block compression, while the previous local exact formulas supply the table.

## 3. Independent finite exact controls

The replay has three independently checked pieces.

A. Deterministic polynomial-graph frames in actual patch transfer. Three banks (d=3,4; source a=15/17,63/65) use target b=1/8. Their actual color classes are small, so choose prime q independently per color at least 1/tau, and use affine lines of distinct slopes f_j(x)=j*x+j^2 mod q; they meet exactly once. Some code vectors are flipped in sign to exercise both leakage signs. Exact direct root counts test representative pairs in every nonsingleton color, and all code dot and conflict zero relations are checked. The transfer uses the rational private local U_i and outward radicals from the preceding metric proof, with full comparison signs, ties and quantitative clipped-distance checks on 218 actual rational directional sites. Totals: 200 centers, 1,294 blocks, 286,152 code-pair tests, 88,236 exact conflict zero tests, 269 direct affine root count checks, 7,833 actual geometric pair and clipped metric checks (791 strict near, 7,032 strict far, ten exact ties), including 447 mixed adjacency-weight far pairs. The replay reports the actual prime graph-code dimensions; these deliberately conservative finite frames are not advertised as numerical compression of tiny banks.

B. Higher-degree polynomial code check. For q=5,7,11,17,31 and degrees k=2,3,4, sample distinct actual coefficient lists, evaluate every polynomial at every field element, and independently count all coincidences. Across the 15 banks, 32,871 pairs satisfy the degree-(k-1) root bound. This verifies the generalized code mechanism rather than extrapolating from affine lines.

C. Exact cubic LP identity. For nine dimensions D=2,...,89 and reciprocals b=1/q with q in {5,7,11,17,31,61}, keep Db^2<=1/2. All 45 banks check the exact rational Gegenbauer-polynomial coefficient formula and nonnegativity; 1,575 rational t identities including all relevant signs on [-1,b]. Independently evaluate the exact f sum on real regular simplex and orthoplex unit-vector Gram matrices and verify the upper bound.

Run node A5-target-threshold-intermediate-finite-field-and-cubic-replay.js, compare the data JSON. The exact table, intermediate asymptotic matching and finite-field root bound are mathematical proofs, not floating estimates, and the finite replay checks the underlying physical/code arithmetic.
