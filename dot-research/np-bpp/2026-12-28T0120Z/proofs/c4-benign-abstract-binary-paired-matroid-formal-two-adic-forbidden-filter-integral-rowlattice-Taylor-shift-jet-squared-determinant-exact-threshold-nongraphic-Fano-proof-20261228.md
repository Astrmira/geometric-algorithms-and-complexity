# Binary-characteristic cofinite filter by formal 2-adic valuation and integral-row-lattice Taylor shift jets

C4, 2026-12-28. Pure finite binary linear algebra and formal power series. The preceding odd-characteristic count-polynomial jet backend applies to correctly represented graphic/regular independence, not arbitrary binary matroids. Here keep characteristic TWO and actual binary pair independence. A formal multiplicative forbidden-count weight has exact vanishing degree equal to a sum of powers of two of true count differences. Using integral row-lattice compression, a single multivariate Taylor Pfaffian jet and composable formal shift operators evaluate that weight WITHOUT the exponential forbidden-character expansion. The oracle exactly decides a measured threshold on the 2-adic separation cost of an accepted independent set, with one-sided randomized error. A true Fano-containing nonregular binary column stock gives an explicit contrast to unverified odd-field transfer. No generic small separation threshold or NP inclusion.

Dependencies: c4-benign-abstract-capacity-paired-matroid-cofinite-forbidden-count-multiplicative-character-filter-sparse-exponent-Pfaffian-huge-range-signed-proof-20261228.md (marked acceptance polynomial and true signed forbidden counts); c4-benign-abstract-graphic-regular-paired-matroid-cofinite-count-odd-characteristic-polynomial-filter-rational-basis-truncated-binomial-Taylor-Pfaffian-jet-proof-20261228.md (different odd-characteristic regular-matroid polynomial jet); c4-benign-abstract-capacity-paired-matroid-Pfaffian-truncated-ring-determinant-unit-series-even-coefficient-minimum-product-resource-basis-weighted-proof-20261228.md (characteristic-two square extraction and I+zF unit-series determinant). The new formal filter and operator composition are proved here.

## 1. Actual binary pairs and signed forbidden summary counts

Let L actual items carry pairs of distinctly labeled columns u_i,v_i∈F2^b. An independent item set I means all its 2|I| actual paired columns jointly independent over F2. We keep this exact representation throughout and only extend its characteristic-two field (which preserves rank). No odd-characteristic conversion, graph orientation assumption, or regularity required. Identical column values in different items still have distinct item marker IDs.

For fixed cardinality k, reject if k>L or 2k>b, handle k=0 directly. Let A be the actual signed INTEGER summary matrix with one row per count constraint. The true complete count vector is c(I)=A1_I. For each row j a finite explicitly listed forbidden value set F_j⊂Z is given. Acceptance is c_j(I) not in F_j for every j. We do not assume arbitrary count predicates have small forbidden lists. Remove duplicates and values outside verified reachable count range if desired; correctness not affected. The number of actual forbidden factors is F_tot=sum_j |F_j|. Fixed-k predicates need not be downward-closed across sizes.

We additionally define a true integer cost of separation for accepted sets,

    Lambda_I = sum_(j,v in F_j) 2^{nu_2(c_j(I)-v)},

where nu_2 is the exact exponent of two dividing the nonzero signed integer, defined by its absolute value. If ANY forbidden value is hit, declare the set rejected rather than giving it a finite cost. Empty forbidden lists contribute zero. The new oracle asks for an actual independent accepted size-k set with Lambda_I<=given nonnegative integer threshold Lambda. This is a more specific YES condition than acceptance alone; if all acceptable independent sets have greater 2-adic cost, the jet may correctly say NO for this threshold. No bound on this cost is assumed. For example an accepted difference of odd magnitude contributes one, while difference 2^a times an odd integer contributes 2^a, potentially enormous despite a short bit encoding.

## 2. Exact INTEGER row-lattice compression (no even denominator scaling required)

A rational count row basis is useful in the preceding filters; however here even denominators in a substitution exponent cannot be silently inverted. There is a clean integral alternative retaining the same rational dimension r.

Assume nonempty item stock and choose a fixed item index i0. Write a_j=A_(j,i0), and form actual integer DIFFERENCE rows

    D_j=A_j-a_j 1.

All D rows have zero in coordinate i0. Let L_Z be their row lattice over Z. Compute an integral lattice basis B_1,...,B_r of L_Z, e.g. by exact row Hermite normal form (ordinary polynomial-bit integer normal-form algorithms may be used; verify actual lattice-basis inclusion both directions by its exact integer transforms or supplied integer coordinate checks). Every basis row B_l is an integral combination of true difference rows, so also has first chosen coordinate zero. Every D_j is an integral combination of these basis rows by the definition of the lattice basis. Thus recover the exact INTEGER matrices T,a such that

    A_j = a_j 1 + sum_l T_(j,l) B_l.

No saturation assumption is needed: use the true integer row lattice, not arbitrary independent rational rows with missing divisibility. A saturated integer basis would also represent every original row by integers if correctly verified, but is unnecessary here. The rank is exactly r=rank_Q([1;A])-1 because the span of difference rows has zero at i0 and splits off the independent all-ones direction. If all difference rows zero then r=0 and counts depend only on cardinality. Standard integer basis/coordinate computations have polynomial encoding size, or regard such an explicitly verified basis and its true transforms as provided. B entries can be negative and need not be actual selected resource rows; that is safe for THIS total-degree jet, which does not use individual basis capacity bounds. All exponent operations below use signed integer B,T,a and exact bit arithmetic.

For a true item set of size k define sigma_l(I)=sum_(i∈I) B_(l,i), integer. Then exactly

    c_j(I) = a_j k + sum_l T_(j,l) sigma_l(I).

Thus no rational exponent or fractional power of a formal variable is needed. This also improves the earlier rational-basis odd-prime filter if desired (denominators absent), but our method stays characteristic two.

Alternative if one deliberately uses an arbitrary rational basis: choose positive integer D clearing ALL denominators of T and a, replace them by integral D T,D a and scale every forbidden value to Dv. Then exact actual scaled count Dc_j is obtained with integer exponents and rejection equivalence unchanged. The cost on an accepted set would instead be

    sum 2^{nu_2(D(c_j-v))} = 2^{nu_2(D)} Lambda_I.

So even denominator scaling can make the required truncation much larger; one must state that measured scaled threshold and cannot divide formal exponents by an even integer. The integral difference-row lattice basis above avoids this issue entirely. It will be used in the theorem and controls.

## 3. Exact formal valuation of forbidden-count factors in characteristic two

Work over GF(2^s) and a formal variable x. The series 1+x is a unit, so its SIGNED integer powers exist, including ordinary formal inverse for negative integers. For any nonzero integer Delta, write Delta=2^h m with m odd, possibly negative. By Frobenius,

    (1+x)^Delta = (1+x^(2^h))^m.

The formal expansion of (1+y)^m has constant term one and linear term m y=y in characteristic two, for every signed odd integer m. For negative powers this follows from the unit inverse (constant one, inverse linear term negates the original, which equals the original in characteristic two), or the ordinary exponent group law. Consequently

    ord_x( (1+x)^Delta - 1 ) = 2^h
                                     = 2^{nu_2(Delta)},

with leading coefficient one. This is an exact formal power series identity, not a field-residue count test. In particular

    (1+x)^c - (1+x)^v
      = (1+x)^v [ (1+x)^(c-v) - 1 ]

is identically zero if c=v, and otherwise has that exact valuation for Delta=c-v and leading coefficient one because the prefactor is a unit with constant term one. The difference's sign does not matter.

For a full count profile define the formal forbidden-value weight

    f_c(x) = product_(j,v∈F_j)
                      [ (1+x)^(c_j) - (1+x)^v ].

Any forbidden profile has f_c identically zero as a formal series; any accepted one has nonzero f_c with valuation EXACTLY Lambda_I and leading coefficient one, since power series form an integral domain and leading degrees add in products. This is the binary characteristic replacement of the odd-prime count polynomial filter. In particular truncating modulo x^(Lambda+1) preserves a nonzero leading coefficient iff the profile is accepted AND its measured separation cost is <=Lambda. Large powers of two dividing actual differences can cause legitimate accepted profiles to disappear in a small jet; no false claim of general acceptance equivalence at a fixed small degree. If all differences odd for a witness the cost equals F_tot, but no generic bound of that kind is assumed.

## 4. Marked binary paired Pfaffian jet for true integer basis counts

Set n=2k. Choose random projection P∈GF(2^s)^(n×b) and independent scalar markers t_i∈GF(2^s), keeping distinct formal marker variables in the nonzero proof. Let U_i=P u_i, V_i=P v_i.

Use a multivariate TOTAL-degree Taylor jet ring in variables Z_1,...,Z_r:

    J_Lambda = GF(2^s)[Z_1,...,Z_r] /
                    (monomials of total degree > Lambda).

It has volume binom(r+Lambda,Lambda) (r=0 means field). For each actual item form

    W_i(Z)=product_l (1+Z_l)^(B_(l,i))

in the corresponding truncated formal power series ring. Exponents B_(l,i) are signed integers; compute them exactly by repeated squaring and unit inverses (inverse of a series with constant one in a nilpotent augmentation ideal is its finite geometric series). This avoids any illegal division by factorials in characteristic two. Because these integer powers obey the unit group law, for ANY selected set I the product of these item weights is exactly product_l(1+Z_l)^(sigma_l(I)) in the truncated ring, despite signed counts. Negative powers are formal expansions with nonnegative powers of Z, not Laurent monomials with negative Taylor degree.

Define the alternating polynomial/series matrix

    M(Z) = sum_i t_i W_i(Z) (U_i V_i^T - V_i U_i^T)

over this ring; minus equals plus in characteristic two. The established paired-column Pfaffian identity is valid as a polynomial identity over commutative rings, including these truncated exact rings. Hence its true Pfaffian jet is

    G(Z)=sum_{I:|I|=k} det(P C_I) (prod_{i∈I} t_i)
                              product_l (1+Z_l)^(sigma_l(I)),

where C_I is the matrix of the actual 2k paired BINARY columns of the DISTINCT item set. All terms are interpreted modulo total Taylor degree>Lambda. This is an encoding of actual signed integer basis count powers; it does not replace sigma by a field element.

### 4.1 Exact characteristic-two extraction through determinant squared

To compute G exactly, use the doubled jet ring J_(2Lambda) in Z. Build the item weights and M there. In characteristic two the alternating determinant identity gives

    det M = Pf(M)^2 = G_full(Z)^2 = sum_beta g_beta² Z^(2 beta)

as a formal power series (before truncation), with g_beta true field Taylor coefficients. Every term of total degree>2Lambda is discarded by the ring ideal, and cannot affect lower-degree terms. For desired beta with |beta|<=Lambda, the doubled multi-index 2 beta has total degree<=2Lambda, and its determinant coefficient equals the square of the original Pfaffian coefficient, with no cross terms. Hence taking the field's unique square root recovers it exactly.

For the determinant computation use the already proved auxiliary-variable unit-series algorithm: in

    J_(2Lambda)[z] / z^(n+1)

form I_n+z M(Z). Its determinant's z^n coefficient equals det M. Throughout elimination the active matrix has constant-in-z identity because the offdiagonal factors are z-positive. Every diagonal pivot is 1+z-positive, invertible by finite geometric series through z^n; multiplying exact pivots gives det(I+zM) even if M(0) singular. This proof does not require a nonzero constant Pfaffian, unlike the previous odd-characteristic alternating unit pivot routine. Exact ring elimination is valid with the nilpotent z and Z ideals, both retained by ordinary truncated arithmetic. Extract z^n and Z^(2 beta), then take Frobenius square root (power 2^(s-1)) of its scalar field coefficient. This yields ALL coefficients of the true G in J_Lambda. Complexity polynomial in n+1 times the doubled-jet volume binom(r+2Lambda,2Lambda), the explicit item stock and exponent bit length; no expansion over actual count ranges.

We emphasize that evaluation random P,t is over GF(2^s) and all actual binary pair columns retain their exact binary independence; the double extraction does not reinterpret them over an odd field.

## 5. Formal Taylor shift operators encode the forbidden factors WITHOUT exponential expansion

Work now in the enlarged total-degree jet

    R_Lambda = GF(2^s)[x,Z_1,...,Z_r] /
                       (all monomials of total degree>Lambda).

Embed the computed G(Z) into this ring. For each true summary row j define a substitution

    1+Z_l  ->  (1+Z_l) (1+x)^(T_(j,l)),
    x      ->  x,

i.e.

    Z_l -> (1+Z_l)(1+x)^(T_(j,l)) - 1.

All T entries are genuine signed INTEGERS from the lattice basis above. Each replacement of a generator Z_l has zero constant term, x maps to itself, and integer powers of 1+x are units with constant one. Thus the substitution preserves the positive-total-degree filtration exactly: every monomial of degree>Lambda maps to terms of degree>Lambda. It descends to a well-defined algebra endomorphism on the truncated ring, including negative exponents computed by its nilpotent inverse. This proves that using only the precomputed Taylor jet cannot miss lower-order contributions under subsequent shifts.

Define the linear operator S_j on that ring by this substitution followed by multiplication by the unit (1+x)^(a_j k). For a fixed actual size-k item set contribution

    g_I(Z) = product_l (1+Z_l)^(sigma_l(I)),

the exact exponent law gives

    S_j g_I = (1+x)^(a_j k + sum_l T_(j,l) sigma_l(I)) g_I
            = (1+x)^(c_j(I)) g_I.

This equality is an identity of formal integer powers, then reduced into the jet. Also S_j leaves any multiplicative scalar polynomial/series in x unchanged by its substitution (apart from the displayed common scalar (1+x)^(a_j k)), so if h(x)g_I is the current term, S_j(h g_I)=h(x)(1+x)^(c_j(I))g_I. It acts linearly on the field coefficients t_i and determinants, which are constants in x,Z.

For every actual forbidden factor (j,v) apply the operator

    S_j - (multiply by (1+x)^v)

to the current polynomial. On each term for I this multiplies its x-series by precisely [(1+x)^(c_j(I))-(1+x)^v], with all prior x-only factors retained. By induction after all F_tot factors, set all Z variables to zero (another exact augmentation-ideal-respecting evaluation). The final univariate truncated polynomial is EXACTLY

    H(x)= sum_{I:|I|=k}
                det(P C_I) (prod_{i∈I} t_i) f_(c(I))(x)
            modulo x^(Lambda+1).

We have never expanded the product over forbidden values into exponentially many exponent directions or enumerated the true count range. The previous computed Pfaffian Taylor jet is propagated by this sequence of genuine formal shift/subtract operations. Order does not matter on true monomial contributions since the scalar multiplications commute there, but any fixed order works without relying on global commutation proof.

### 5.1 Finite bit and measured algebra cost

The enlarged operator ring has scalar coefficient volume binom(r+1+Lambda,Lambda). Substitution and multiplication are finite polynomial arithmetic on this truncated stock. For each operator compute its replacement series and scalar powers by signed integer repeated squaring/nilpotent inverse; a direct implementation replaces each monomial using its powers of the fixed replacement series (precompute their powers up to Lambda if useful) and collects truncated coefficients. This costs polynomial in its ring volume, r,Lambda, and exponent bit lengths per operator; total linear factor F_tot. No integer exponent's numeric magnitude appears as an iteration count. The determinant stage's doubled jet volume is binom(r+2Lambda,2Lambda), times n+1 for the unit z grade. All these are measured finite representation sizes; no claim they are generic small. The actual row-lattice basis and its integer coordinates have polynomial bit size as usual; if one uses an externally supplied exact basis, include its encoding. The count magnitude may be huge (as in the 2^80 control) without direct numeric range dependence if Lambda is favorable. Conversely high 2-adic valuations can make a useful Lambda enormous, defeating this jet while another filter may be better.

## 6. Exact threshold semantics, one-sided probability and true witness

Regard projection entries P and item markers t_i as formal variables first. If an item set I is dependent, det(P C_I) identically zero. If any count is forbidden, f_c identically zero. If it is accepted but Lambda_I>Lambda, the factor vanishes modulo x^(Lambda+1) by the exact valuation proved in Section 3. Thus if NO accepted independent size-k set of cost<=Lambda exists, the entire computed univariate H is identically zero under every P,t evaluation. A nonzero result is a one-sided sound YES for that true threshold question, not merely acceptance of a relaxed formal test.

Conversely suppose a fixed true accepted independent I* has separation cost lambda*=Lambda_(I*)<=Lambda. The x^lambda* coefficient of its factor f is exactly one. The marked coefficient polynomial [x^lambda*]H in P,t therefore contains the unique monomial prod_(i∈I*) t_i with nonzero determinant polynomial coefficient (actual independent columns admit a preserving projection). Other distinct item sets have distinct marker monomials even if their count weights are the same; they cannot identically cancel this coefficient. Hence that coefficient polynomial is nonzero of total degree <=3k in the sampled projection entries and distinct marker variables. Random evaluation over GF(q) fails to detect it with probability at most 3k/q by the elementary finite-field polynomial zero bound. All actual Taylor arithmetic is exact and the unit z-Gram determinant has no constant-Pfaffian nonzero precondition. Thus the decision has one-sided sound YES, false NO probability at most 3k/q when the threshold genuinely feasible.

Use q power of two sufficiently large for inverse error, e.g. q≥3k times the chosen number of adaptive calls divided by total delta, and exact finite field construction from earlier proof (here polynomial q suffices for typical polynomial call/confidence bounds; only log q enters field arithmetic). There is no additional random prime or random scalar collision event. The measured true separation parameter handles EXACTNESS of count comparisons over characteristic two; it is not inferred automatically from field size.

To recover a TRUE item set at the stated k,Lambda, run deletion self-reduction on the actual threshold predicate with fresh P,markers, as before. A YES permits deleting an item. Under correct oracle replies the inclusion-minimal remaining feasible stock is exactly a size-k accepted independent set of cost<=Lambda. Verify actual binary paired independence, exact cardinality, ALL true integer forbidden conditions, and exact 2-adic cost (trailing-zero valuation on each nonzero signed integer difference, sum powers of two as integers; can stop if larger than Lambda). This verification needs no expansion of huge powers in formal series. If a rare bad decision causes failed witness check, return UNKNOWN/retry. Exact optimum/threshold confidence follows by conditional union bound, while every verified witness is genuinely feasible.

For acceptance-only optimization this algorithm is conditional: if some accepted independent set of interest has low measured separation cost then a modest jet finds it; NO at small Lambda is NOT a proof that no accepted independent set exists at higher cost. At fixed k the threshold property is monotone in Lambda; one may search higher degrees up to a prescribed budget or certify exact minimum separation cost within it. Across different k, arbitrary cofinite predicates need not monotone and the basis count constant a_j k changes; no binary search in k without a separate guarantee.

The measured runtime is polynomial in ordinary finite input encoding, n, field arithmetic, explicit F_tot, and the jet volumes (n+1) binom(r+2Lambda,2Lambda) and binom(r+1+Lambda,Lambda). Thus Lambda=O(log N) with polynomial r gives a quasipolynomial arithmetic upper bound (or small r plus polynomial Lambda gives polynomial in those volumes), but neither condition is generic. This provides a complementary signed-bit separation tool, not a replacement for the preceding odd-field regular jet or arbitrary-binary cofinite character filter in every case.

## 7. Strict nongraphic binary pair control and huge signed graph control

Pure finite synthetic binary column stocks, not raw physical optimization. Both computed in exact GF32 (modulus X^5+X²+1), using the previous true paired column stock conventions, fixed xorshift32 seeds 987654321+104729*c for control index c=0,1. Same prescribed P and markers for all jet thresholds within one control. Compute Pf Taylor jet via doubled-degree binary determinant with unit z pivots, apply exact signed formal shift factors, and compare both the full G Taylor coefficient array AND the filtered univariate coefficients to direct enumeration of all size-two pair sets using the original projected columns. No seed retuning. True acceptable independent sets and their exact measured 2-adic thresholds counted directly.

### Control 1: genuine nongraphic nonregular represented binary column stock

Use four items of two columns in F2^4, where a mask encodes coefficients on the four basis bits (low bit first):

    i0 = (3,5)   = (e1+e2, e1+e3)
    i1 = (6,8)   = (e2+e3, e4)
    i2 = (1,2)   = (e1, e2)
    i3 = (4,7)   = (e3, e1+e2+e3).

These columns contain all seven distinct nonzero vectors in the first three coordinates, the Fano restriction, plus e4. Their represented binary matroid is NOT graphic: that restriction has rank3 and seven distinct nonzero nonparallel columns, whereas a simple graphic matroid of total rank3 has at most six edges (one rank-three connected component can have at most four vertices and six edges, or splitting ranks among more components only reduces the maximum sum r_j(r_j+1)/2). Loops and parallel edges would give zero or repeated column normals, forbidden by those seven distinct nonzero vectors.

It is also nonregular, so NOT valid to reinterpret over the odd field in the earlier polynomial jet. For an elementary Fano odd-characteristic contradiction, normalize three basis columns to e1,e2,e3. The three pair-sum columns can be scaled as v12=(1,a,0), v13=(1,0,b), v23=(0,1,c), with a,b,c all nonzero. Their circuit relation forces determinant -b-ac=0, i.e. b=-ac. The seventh column lies in span(v12,e3), span(v13,e2), and span(v23,e1), by its three genuine Fano circuits. Its coordinates therefore satisfy y=a x, z=b x=c y=ac x for some nonzero x (otherwise the column would be zero or parallel to a basis element, incompatible with matroid). Hence b=ac, contradiction in odd characteristic since 2ac!=0. Thus the represented Fano restriction cannot transfer to any odd field as the same matroid. In our actual pair stock the naïve unsigned odd determinant of the first two pairs is literally -2, whereas these four columns are dependent over F2; this is a concrete independence failure relevant to the paired task.

Take k=2. Genuine binary independent pairs of items are exactly {1,2},{1,3}: any selected pairs without item1 live in the first three-dimensional span, and {0,1} depends because its first three columns sum zero; the other two with item1 give three independent first-three columns plus e4. Use actual signed summary row A=(-2,1,2,4) and second row A2=2A+1. The integer difference-row lattice basis is B=(0,3,4,6), T=(1,2) and a=(-2,-3) (indeed A=-2*1+B, A2=-3*1+2B). Forbid first summary 3 and second summary 9. Thus {1,2} is forbidden at first count 3, while the ONLY accepted independent set {1,3} has counts (5,12) and exact separation cost

    2^nu2(5-3) + 2^nu2(12-9) = 2 + 1 = 3.

The predeclared thresholds Lambda=0,1,2,3,4,5 give true accepted independent sets under threshold [0,0,0,1,1,1], and exact evaluated filtered coefficients:

    Lambda=0: [0]
    Lambda=1: [0,0]
    Lambda=2: [0,0,0]
    Lambda=3: [0,0,0,17]
    Lambda=4: [0,0,0,17,17]
    Lambda=5: [0,0,0,17,17,17]

All coefficients match direct true binary determinant formal-filter sums. All full count Taylor Pf coefficients also match direct signed binomial-series item expansion. Thus small jet gives genuine threshold NO, degree3 detects the true nongraphic independent accepted pair, respecting binary dependence that odd reinterpretation violates. No arbitrary solver hardness implication.

### Control 2: huge signed count range on genuine binary graphic pair columns

Use the earlier six-item actual graph stock with edges (0,1),(1,2); (2,3),(3,4); (4,5),(5,6); (0,3),(1,4); (2,4),(3,5); (0,2),(1,6), each pair distinct actual edge IDs. Here keep its binary incidence columns (one at each endpoint), not the odd-field representation. Let M=2^80, k=2 and the same signed summary rows/forbidden values as the previous huge-range character filter:

    A1=(10M+7,9M+5,-3M+2,2M+11,-M+19,5M+1),
    A2=A1+M*1,
    F1={19M+12}, F2={-2M+21}.

The integral difference basis is B=A1−A1[0]*1, T=(1,1), a=(A1[0],A1[0]+M). All exponents may have 80+ bits and signed values; the formal powers are computed by repeated squaring and nilpotent inverse. Exactly 11 independent pairs are accepted as before. Their true separation costs consist of six with cost3, two with cost5, two with cost9, and one with enormous cost 2^82+1 (for pair {3,5}, its first difference is −12M, second difference odd). These costs are exact by integer trailing-zero valuation, not inferred from a truncated zero result.

Use predetermined thresholds Lambda=2,3,4,5,6. True accepted independent counts at these thresholds [0,6,6,8,8]. The filtered evaluated coefficients are:

    Lambda=2: [0,0,0]
    Lambda=3: [0,0,0,31]
    Lambda=4: [0,0,0,31,22]
    Lambda=5: [0,0,0,31,22,6]
    Lambda=6: [0,0,0,31,22,6,23].

All match the direct original binary determinant sum of exact formal weights, and every original Pf count Taylor coefficient matches its independently enumerated actual-item binomial-series sum. This confirms the method can handle the huge signed numeric range with a small threshold jet when some accepted witnesses have small measured valuation, while honestly leaving an accepted large-cost pair invisible at these degrees. Its exact enormous separation cost is not a large exponent that the small jet secretly computed in full.

Both finite controls use fixed samples and exact field/unit arithmetic; all 11 threshold test outcomes agree with actual existence at that measured cost. The general soundness/random bound is mathematical, not inferred from these small cases. A standalone replay with BigInt exact separation costs is frozen separately. No raw physical stock execution or parameter retuning.

## 8. Scope

This is a genuine binary-characteristic paired-matroid formal filter, using an integral row-lattice basis, exact valuation of signed forbidden factors, truncated Pfaffian square extraction and degree-preserving shift substitutions. It avoids product expansion over all forbidden factors when a favorable 2-adic separation threshold is measured, and works on nonregular binary examples that cannot use the odd-characteristic Taylor backend. It is correctly a threshold solver for accepted independent sets of separation cost<=Lambda; generic acceptable sets may require much larger degree. No generic favorable parameter bound, arbitrary larger-block parity backend, physical chart acquisition or NP inclusion.
