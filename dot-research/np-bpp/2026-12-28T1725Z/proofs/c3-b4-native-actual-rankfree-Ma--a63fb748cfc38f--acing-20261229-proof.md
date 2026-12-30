# Gap-facing high-coefficient Mahler detection; weaker L2 residual via torus orthogonality

Date: 2026-12-29 UTC. C3/B4 follow-up to rank-free complex Mahler measure/Jensen positive matching witness. B4 independently conceptually audited the L2 extension. This is conditional on a verified polynomial filter residual and a supplied three-cover chart; neither the favorable filter nor a low degree is asserted universal.

## 1. Actual near-packing high-coefficient target class

As before, L/R/U are the three exact dual covers, W rows each, N=3W materials. Every actual perfect matching M of the L/R cubic bipartite graph has exactly W materials; each material has one actual U tag. Its parity syndrome is s=1+A_U 1_M in GF2^W. Write n_j for the number of U rows with j selected matching materials (j=0,1,2,3). Then sum n_j=W and sum j n_j=W, so n_0=n_2+2n_3. Moreover wt(s)=n_0+n_2.

Keep one matched material from each OCCUPIED U class, dropping the others. The result is physically row-disjoint: L/R matching disjointness is preserved under deletion, and U classes now selected at most once. It has weight W-n_0<=W. Each kept material covers three distinct physical rows, exactly one each, so the actual odd-parity defect is the number of uncovered rows,
  D=N-3(W-n_0)=3 n_0 <=3 wt(s).                                    (1)
This is a verified legal packing in the original physical inventory, not only a parity witness. This direct occupied-color rounding is a simple special case of earlier supplied-near-dual matching transfers.

Pick an integer syndrome budget 0<=tau<=W. Let the supplied rational Boolean-coordinate polynomial P satisfy P(0)=1. Define the HIGH GOOD class of actual matchings by BOTH conditions
  E_good = { M : wt(s(M))<=tau and |P(s(M))|>=1 }.
Every exact physical target matching lies in E_good, since its syndrome is zero. We do not assume that all low-defect matchings have a large filter coefficient. A matching outside E_good might be a perfectly reasonable near solution but with |P|<1; it is charged in the residual just as any other outside matching.

Use the signed determinant-moment polynomial of the main Mahler proof,
  Z(X)=sum_M eps(M) P(s(M))^2 X^{1_M}.
It is multiaffine, all actual matching monomials are distinct, and each coefficient of a high good M has magnitude P(s)^2>=1. For a simple explicit upper bound on its coefficient l1 sum take an integer U_max>=max(1,3^W B^2), where B=max(1,sum of absolute rational coefficients of P); any separately verified smaller bound is also valid (e.g. 3^W if |P(s)|<=1 pointwise on the Boolean cube). Its logarithm and encoding bit length are polynomial in the explicit feature coefficients and W unless huge coefficients were supplied. Let V_1 be a verified upper bound on the nonnegative sum
  sum_{M notin E_good} P(s(M))^2,
including all the low-defect but subunit coefficients. If V_1<1 with inverse-polynomial margin, the previous direct Mahler proof applies verbatim with U_max instead of 3^W+1. Whenever E_good nonempty, one of its coefficients is a multiaffine Newton vertex of magnitude >=1 and hence E log|Z|>=0 on independent Haar phases. If the class is empty, |Z|<=V_1 on the unit polydisk. Using t=(1+V_1)/2, the hit probability is at least log(1/t)/(log U_max+log(1/t)); finite rational disk coupling and the edge-forcing witness construction are exactly as in that proof, with a polynomial dependence on log U_max and 1/(1-V_1). This works in any edge restriction because the SAME P, high predicate, and residual bound are retained. In particular it never loses the large-coefficient property on a detected child: EVERY high good coefficient was defined to have magnitude at least one. If P can have small values on useful matchings, those terms cannot silently be counted as large-coefficient witnesses.

A final actual high-good matching yields the legal packing (1) with D<=3tau and all physical rows checked. For a fixed gap promise NO in which each legal word has D>=delta_gap N, take 3tau<delta_gap N. Then no high good PM can exist on the NO side of this promise; the original exact YES side has a high good PM by P(0)=1. Under the verified filter premise this is thus a gap-facing randomized conditional discriminator with positive actual near witnesses, rather than relying on an exact NO certificate. We do not assert all exact NO stocks have the positive physical gap, nor that all B2 stocks have the supplied exact dual covers or the required filter.

## 2. A strictly weaker L2 residual admission

The direct polydisk bound in the previous theorem used an l1 residual less than one in order to certify each individual hit. One can weaken that residual substantially while retaining randomized detection, using an additional elementary analytic fact.

With the same high class, polynomial, and U_max, let
  V_2 >= sum_{M notin E_good} P(s(M))^4                              (2)
be a separately verified nonnegative rational bound. Put
  L = max(1, ceil(log_2 U_max)+1);
one may take any explicit larger integer L, e.g. an integer bit-length bound on U_max plus one. Assume
  V_2 <= 1/(128 L).                                                  (3)
This is a squared coefficient-mass bound, not a bound on the possibly enormous l1 residual. The old V_1 condition does not appear.

### 2.1 YES: a large Newton vertex implies a frequent magnitude above 1/2

If E_good nonempty, the same multiaffine inversion of variables absent from a high-good monomial and unit monomial multiplication makes its coefficient componentwise leading. Jensen gives E log|Z(U)|>=0 for independent Haar unit phases U. Also |Z(U)|<=U_max. Thus
  p_yes = Pr(|Z(U)|>=1/2) >= log2/(log U_max+log2) >= 1/L.             (4)
The proof is the prior split of the expected log between the two events. This requires only a high coefficient, not that all signed terms have coherent signs and not that any unsigned partition function is computable. The theorem still applies if the class contains just one PM.

### 2.2 NO: exact monomial orthogonality supplies a low hit rate

If E_good empty, every actual matching contributes to the residual in (2). Let Q_M=X^{1_M} denote its actual edge monomial. Independent Haar phases satisfy
  E Q_M(U) conjugate(Q_{M'}(U)) = 1[M=M'].
Indeed if monomials differ then at least one distinct material variable has exponent difference +1 or -1, and that circle integral is zero, independent of all the remaining ones. This uses actual material IDs (not merely endpoint pairs). Therefore
  E |Z(U)|^2 = sum_M |eps(M)P(s(M))^2|^2 = sum_M P(s(M))^4 <= V_2.
Consequently by Markov
  p_no = Pr(|Z(U)|>=1/4) <=16 V_2 <=1/(8L).                          (5)
The identities are exact torus statements; no assumption of independent matching signs or approximate cancellations. Notice why (2) is sufficient: many very small outside coefficients may have large sum but small sum of squares.

### 2.3 Exact finite rational coupling and frequency test

Use the same polynomial-bit unit-disk sampler as in the main Mahler note. Set eta=1/(16 W U_max) and choose a power-of-two angle grid sufficiently fine that each Haar phase is within eta/2 of its coupled grid point (Q>=128 W U_max suffices up to enlarging once; choose Q>=256 W U_max to be explicit). Approximate each grid point by a rational complex number with error <=eta/8 via certified rational trigonometric approximations, then shrink by 1/(1+eta/8), as previously. Every resulting sample lies in the closed unit disk and is within eta of the coupled Haar phase. The same monomial telescoping and coefficient l1 U_max bound gives
  |Z(X)-Z(U)| <= W U_max eta =1/16.
Hence the exact sampled test |Z(X)|>3/8 has probability at least 1/L in the YES-high case (because 1/2-1/16>3/8), and at most 1/(8L) in the NO-high case (a sampled hit implies the Haar magnitude exceeds 5/16>1/4). This uses a strict rational squared-norm comparison. The bit length of Q and the rational approximation is O(log U_max+log W); large Q does not require grid enumeration. The exact determinant Fourier evaluation and coefficient bit lengths are as in the main theorem.

Draw n independent samples, rounded up to a multiple of 2L, with n>=8L log(1/epsilon) (increase the constant if desired). Declare the high class present if the number of hits is at least n/(2L).

If high present, the hit probability is >=1/L and the failure lower tail is bounded by exp(-n/(8L)) using multiplicative Chernoff at half the mean. If high absent, dominate the hit count by Bin(n,1/(8L)). Its mean is n/(8L), the threshold is four times that mean, and the standard multiplicative bound is (e^3/4^4)^{n/(8L)}<=exp(-n/(4L)). Thus either error is <=epsilon. With L=poly in the explicit coefficient encoding and W, this uses O(L log(1/epsilon)) samples, independent of symplectic rank. The per-sample determinant count is at most sum_{j<=2h} binom(W,j), with polynomial bit cost per explicit rational determinant and sum. Fixed h and polynomial encoding yield polynomial time; h=O(log N) with quasipolynomial coefficient encoding yields a conditional quasipolynomial method. No generic small h, residual, or cover acquisition is implied.

This is a TWO-SIDED internal high-class test, unlike the strict l1 polydisk hit certification. A high-absent slice can have a finite false frequency decision. Do not interpret an individual sampled hit as a certificate of true high existence under (2). The probability analysis is exactly why a frequency test is used.

### 2.4 Adaptive literal slice witness

When the top frequency test declares high present, recursively partition the actual L/R matchings at the next left vertex by its chosen material edge. For every tested child the high predicate is the same fixed predicate on remaining actual matchings, and the sum in (2) only decreases (same P and same original syndrome). Thus the hypotheses apply on every restriction. At a true parent at least one child is true. Run each child frequency test with error <=epsilon/(3W+1). Conditional on all past choices, a child is a fixed current actual restriction and its new independent phases satisfy the same bound. A union bound over at most 3W+1 invocations ensures all decisions encountered are correct with probability >=1-epsilon. On that event the procedure either correctly reports no high class, or keeps one true child through W stages. If a branch cannot be completed, report failure/UNKNOWN as appropriate; if a matching is produced, verify actual L/R perfect matching, wt(s)<=tau, the filter predicate if desired, and the legal packing (1). A false internal frequency decision never justifies an unverified witness. In particular the final procedure may be made one-sided as an existence/extraction algorithm that accepts only a literal verifier, though unsuccessful runs can miss YES. For the fixed-gap promise with 3tau<delta_gap N, such a verified near word excludes NO.

This proof also handles exact target detection by setting tau=0. In that case the large coefficients are precisely true target matching coefficients because P(0)=1; all other matchings enter (2). It does not count targets. The earlier Kasteleyn exact count result remains a different conditional capability.

## 3. Strict actual L1 versus L2 separation

Use the same connected alias-cube chain, with m cubes and the first material ID3 deleted as a literal matching restriction. Each cube has original L/R graph with all edges (l,c) joining right (l+c+1) mod4. U triples are {0,3,6}, {1,4,9}, {2,7,10}, {5,8,11}; join consecutive cubes by swapping right endpoints of local edges9 and3, both factor0. The actual full physical graph is connected and proper, as checked in the earlier alias and Mahler proofs. The two-edge cut at each join forces equal crossing bits for any odd L/R word, so local perfect matchings are restored. Thus the restriction on perfect matchings is encoded exactly by the two-state transfer whose entry T_ab is the number of the nine local cube perfect matchings with bit at edge3=a and bit at edge9=b.

The measured local table is
    T = [[5,1],[1,2]].
The first bit is fixed zero by the actual deletion, and the last bit is arbitrary. Therefore the exact matching count is M_m=(1,0) T^m (1,1)^T. It obeys 5^m<=M_m<=9^m: choosing local neither-connector modes independently gives the lower bound; every global perfect matching restores to one of nine local perfect matchings on each block. Conversely a sequence satisfying the connector equality is a genuine global matching since every switched endpoint is covered exactly as in its restored local matchings.

The raw physical exact target set of this branch was independently obtained in the prior proof: the common bit-zero exact word has connector bits one and is excluded by the deletion; the common bit-one branch has 2^m targets choosing independently local masks 0x891 or 0x462. Let tau=0 and use the explicit rational degree-at-most-W filter
  P(s)=1 if s=0, and 2^{-m} otherwise,
i.e. 2^{-m}+(1-2^{-m}) product_i (1-s_i), W=4m. This is deliberately a high-degree supplied projector perturbation. Its high class is exactly the 2^m true target matchings, and its residuals are
  V_1=(M_m-2^m)/4^m >= (5/4)^m-(1/2)^m,
  V_2=(M_m-2^m)/16^m <= (9/16)^m.
Thus the L1 admission V_1<1 fails eventually by an unbounded factor, whereas the L2 admission holds for large m: a valid coefficient bound is B<=2^W, hence U_max=3^W 2^{2W}, with L=O(m), and the exponential V_2 upper bound is eventually <=1/(128L). This is a strict asymptotic separation of the residual conditions on actual connected physical analytic sources with explicit forced-edge slice and exact filter. It is not a small-degree filter construction and does NOT imply that these growing instances are solved in polynomial time by our determinant evaluation.

The fixed replay obtains the entire table T by enumerating the nine local matchings and computes the exact DP M_m for m=1,...,64. With the explicit bit-length L used in the code, the first simultaneous L1-fail/L2-admitted test is m=9: 3,956,433 actual perfect matchings, 512 exact targets, V_1=3,955,921/262,144>1 and V_2=3,955,921/68,719,476,736 <=1/(128*131). The proof of eventual separation is the analytic bounds, not extrapolation from these finite tests. The replay does NOT evaluate the exponential Fourier polynomial on the huge alias source; its DP is a strict residual-condition control only.

## 4. Fixed exact rational cube frequency and near-packing controls

Independently use every one of the 56 fixed proper U partitions of the ordinary cube, tau=0 and tau=2, with supplied P_tau=1 on wt(s)<=tau and 1/16 otherwise. On the small W=4 Boolean syndrome cube this is an explicitly supplied degree-at-most-four polynomial. (For actual counting the Fourier values of its square are used directly.) The verified pointwise bound |P_tau|<=1 gives U_max=3^4=81, L=8. Each bank's non-high residual V_2<=9/65536<1/(128*8). These finite controls happen also to have small l1 residual; they validate the frequency and physical rounding algorithm, while Section 3 independently gives a strict L1/L2 separation.

The sampler uses the predeclared same rational disk finite grid construction as the earlier cube test, with exact rational radius checks. Fixed pseudo-random seeds generate test inputs only; the theoretical probability bound is from Haar coupling and Chernoff, not from this measured success fraction. For each predicate and child restriction use 64 fixed-frequency samples, checking each exact Gaussian-integer parity-character determinant calculation independently against full matching-monomial enumeration. The threshold 3/8 and hit fraction 1/(2L) are tested exactly. The fixed 64 trials are an identity/frequency control, not a claimed general epsilon bound. Every accepted result is checked for the actual high predicate; near results are trimmed by taking one per occupied U class, verifying legal weight, row counts and exact D=3n_0<=3tau on original physical rows.

Complete exact replay:
- 56 actual banks, 112 top predicate tests (tau=0 and2); 88 high-present and 24 high-absent;
- 33,536 phase samples, 536,576 exact Gaussian-integer determinant moments, 33,536 independent direct signed moment comparisons, 402,432 exact disk radius checks;
- 412 child frequency calls; 88 verified actual physical packings, of which 48 have nonzero legal defect (near witnesses, not exact solutions);
- 27,906 hits on high-present calls and zero hits on high-absent calls in this fixed small control;
- 64 alias transfer DP tests, first strict L1-fail/L2-pass m=9, with exact integers for all reported residual ratios.

The tau=0 cubes recover the prior 32 exact YES and 24 exact NO census. Tau=2 gives a high near matching on all 56 cubes. This near/exact distinction is intentional; the physically near packings of exact NO cubes do not establish or contradict any fixed-gap property. No raw files or high-girth generation is used.

## 5. Limits

The gain is conditional analytic detection with weaker residual mass, not a way to compute the unsigned V_2 from a cancellation-prone signed scalar. Exact monomial separations and torus orthogonality provide the probability gap; the verified residual hypothesis is independent and remains the acquisition bottleneck. Charging all subunit good coefficients in the outside set is essential for the large-coefficient witness property under recursive restrictions. The final gap threshold must be strictly below the promised physical NO gap. No generic low-degree filter, favorable residual, dual cover, NP-in-BPP or NP-in-quasipolynomial-time conclusion is claimed.
