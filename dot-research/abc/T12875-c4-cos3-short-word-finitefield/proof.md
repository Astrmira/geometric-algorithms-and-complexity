# Exact finite-field obstruction to all open metric word relations of length ≤10 in pure cos3 tangent

## Result

In normalized pure third-harmonic tangent model g(θ)=2cos3θ, exact metric-contact partner local involutions Φ_B. There is NO nonempty reduced word of length at most10 in independently variable shapes which acts identically on a nonempty open regular composition chart. Earlier deck reduction excluded words with low-multiplicity generators; new finite-field resultant certificate excludes all residual minimal candidates through length10, including alternating six-cycle (AB)^3 and eight/ten cycles. In particular alternating SIX-cycle exact macro closure between two metric matchings has joint shape+point measure zero on regular analytic composition charts in pure cos3 tangent. This is not full free-word conjecture, no general positive-e extension claimed. Also does not mean individual six cycles impossible (open identities only).

Proof uses algebraic compatibility polynomial and specialization modulo prime4099 to rigorously rule all complex-path solutions at chosen shape variables and starting point, not sampling real shapes or numerical root tests.

## 1. Symmetric algebraic compatibility relation

For unit complex endpoints p,q, tangent shape B complex =B1+i B2, compatibility line as previous (cos3 rays):
 Im(B overline(pq))=4 Im(pq(p+q)).
Multiplying by 2i p²q² (p,q unit) gives polynomial
  P_{b,c}(p,q)=4(p+q)((pq)^3−1)+c (pq)^3−b pq=0,          (1)
where b=B, c=bar B. Treat b,c as INDEPENDENT complex parameters under complexification (linear invertible map from real B1,B2 to pair complex variables). Equation symmetric p,q, bidegree(4,4). Actual strict partner necessarily satisfies (1), so for obstruction ignore positivity and allow all algebraic roots. Given p finite nonzero over any characteristic≠2, polynomial in q has degree exactly4, leading coefficient4p³≠0, constant−4p≠0. Thus all projective roots finite nonzero. Similarly vice versa. Homogenize in each endpoint to bihomogeneous degree(4,4) polynomial over integers in b,c. 

## 2. Universal homogeneous resultant and why one modular noncycle suffices

Fix word w of even length 2k and independent shape symbols. Start p0 variable z in P¹. Define homogeneous root polynomial F_0(X,Y)=X−zY. For each word step, apply homogeneous resultant eliminating current endpoint variable to F_i and appropriate bihomogeneous compatibility polynomial, yielding F_{i+1} in next endpoint homogeneous coordinates. Coefficients polynomial with integer coefficients in all shape b,c and starting z; degree declared 4^(i+1). Homogeneous resultants determinant expressions specialize over any field. Any actual compatible path beginning z has its step endpoint zero of corresponding F_i by basic resultant common-root property (even if some specialization identically zero). 
For forward first k symbols and reversed last k symbols separately, same start z (relation symmetric), obtain F_left,F_right; closed path of entire word implies common projective root at middle. Universal final homogeneous resultant R_w(b's,c's,z) then vanishes. If word acts identity on nonempty open real metric/start composition chart, there is a compatible closed path for all those real parameter values. Thus R_w vanishes on open product of B1,B2 coordinates and z on unit circle arc. Since b=B1+iB2,c=B1−iB2, invertible complex-linear change; polynomial zero on real open shape boxes ⇒ all shape coefficients vanish for each z in arc; each coefficient polynomial in z zero on infinitely many values ⇒ identically zero. Hence open identity implies UNIVERSAL polynomial R_w≡0. 
To refute, exhibit one finite-field specialization where no ANY compatible closed path and resultant nonzero. No analytic branch tracking/real-to-complex continuation assumptions. At specialization z finite nonzero and char≠2, each step has exactly degree4 polynomial roots finite nonzero by (1), so resultant successive polynomials not identically zero and no projective roots at ∞ or0. Basic product formula for resultant gives exact next root set union over previous roots. Multiplicities irrelevant; we may compute monic squarefree root-set polynomial. If left/right gcd1 ⇒ no common projective root ⇒ specialized homogeneous resultant nonzero. Therefore universal integer polynomial not identically zero. This is a genuine modular certificate of impossibility of open relations. Complex shape specialization c not conjugate b allowed because universal polynomial in independent variables would vanish there too; we do NOT claim these modular or complex paths physically strong.

## 3. Exact finite-field recurrence

Use prime P=4099 (trial division verified, ≡1 mod3), start z=2, three metric symbols assign (b,c):
 0→(0,0); 1→(1,0); 2→(2,3).
Symbol0 P_{0,0}(p,q)=4(p+q)((pq)^3−1), roots q=−p or q=ζ/p with 3 cube roots ζ in field. For monic nonzero-constant f of degree m, exact next root-set polynomial product f(−q)∏_{ζ³=1} q^m f(ζ/q) followed squarefree monic. 
Other symbols use resultant over Fp. For fixed q polynomial in p coefficients low-to-high:
[-4q, −4−bq, 0, (4q+c)q³, 4q³].
For monic f previous roots, next polynomial degree 4 deg f (leading coefficient nonzero product); compute values at q=0,...,degree and interpolate Newton forward differences modP. Since P>1024 (largest degree here), exact interpolation unique. At q=0 the compatibility degree in p drops to1, but f monic ensures resultant product over f roots agrees even degree drop (extra leading-f factor1). Verify at ten unused field values independently. Compute univariate resultant with Euclidean algorithm 
 Res(f,g)=(-1)^(degf deg g) lead(g)^(deg f−deg rem) Res(g,rem)
when remainder nonzero, constant base, zero common factor. Squarefree quotient via gcd derivative, deg<P so no inseparable issue; all root-set polynomials nonzero constant. 
For each canonical word compute possible middle root set from start z=2 along first half, and from same z=2 along reversed last half. If gcd [1], no algebraic-closure cycle. Code standard library exact modular integer operations (no numerical package). All comparisons exact.

## 4. Exhaust minimal word candidates length≤10

Previous tangent deck theorem pure cos3 (odd active harmonic) implies:
 - any generator occurring once rules out open identity;
 - if occurs exactly twice, intermediate nonempty reduced subword would itself be identity on open variables (deck rotation necessarily 0), yielding shorter counterexample;
 - shortest counterexample even by orientation, reduced and cyclically reduced (first=last implies conjugate shorter identity; analytic local diffeo reparam starting point).
Thus if any relation length≤10, choose shortest; each occurring generator appears≥3. k_symbols≤3. Canonical under cyclic shift, reverse order (inverse), relabel symbols (independent variables): any relation transfers to representative using local open chart inverse/root conjugacy and relabel. Exhaust all words length6,8,10 with k≥2, each count≥3, cyclically reduced. For k=2 only alternating powers. For length10 k=3, counts3,3,4. Finite exact enumeration in checker yields11 representatives:
 010101
 01010101
 0101010101
 0101020212
 0101021212
 0101201202
 0101201212
 0101202102
 0102010212
 0102012012
 0102102012.
At above one common specialization, forward/reverse half root sets degrees 64 each (length6),256 each (length8),1024 each (length10). ALL gcd=[1], native MATCH 4099 11 11. Thus no possible shortest relation ≤10; all reduced identity words in this range impossible, including pure two-metric alternating 6/8/10. No statement about fixed nonidentity rotations beyond preceding deck theorem or arbitrary longer words. 

In particular six-cycle compatibility closure for two metrics on any regular analytic composition chart in (shapeB,shapeC,p) is not identically zero: if it were, gives word (AB)^3 identity. By zero-set theorem, joint closure null. This may be used with line-parameter Fubini as four-cycle was, to control structural extra pinned-center edges in pure cos3 tangent. Need further arguments for arbitrary tree ghosts and other harmonics, not asserted here.
