# Near high-class sparse-character residual bound without amplitude cap

A stronger consequence of our preceding random product annihilator functional proof for complex sparse linear-character filters on actual independent PM flip cubes. C3 and Root independent conceptual PASS. This removes that preceding note's optional amplitude-cap requirement for near residue class lower. It does not extend to arbitrary quadratic phase dictionaries or generic solver.

## 1. Auxiliary functional support controls every coefficient

Use preceding notation: binary cube b∈{0,1}^m, sparse complex character product sum G with K terms, slopes in all qth roots (q2/3/6), G(0)=1. Independent uniform auxiliary roots a; normalized product functional
 H(a)=Σ_b G(b)∏_{i:b_i=1}(−a_i)^−1.
These product coefficient functions are distinct orthonormal characters on auxiliary root space. Thus coefficient extraction by conjugate character is exact:
 G(b)=E_a H(a) · overline{∏_{i:b_i=1}(−a_i)^−1}.
Also T=E|H|²=Σ_b|G(b)|². Each atom survives only if all a_i≠its slopes, so actual support fraction η=Pr(H≠0)≤ε=min(1,K((q−1)/q)^m). η>0 because E H=G(0)=1.

For every b, apply Cauchy–Schwarz to the exact coefficient integral on support of H (character modulus1):
 |G(b)|²≤η T.
At b=0 this implies T≥1/η. This gives a bound on all near coefficients relative to total energy, with **no pointwise amplitude cap**, including complex signed cancellation.

## 2. Outside any specified cube subset (in particular syndrome-radius ball)

Let S⊂{0,1}^m have cardinality A (the near ball, or a larger set containing all exempted high-good profiles). Then
 Σ_{b∈S} |G(b)|² ≤ A η T.
If 1−Aη>0, outside squared mass ≥(1−Aη)T≥1/η−A. If nonpositive, trivial outside≥0. With η≤ε obtain
 V1_outside ≥ max(0, ε^{-1}−A)
and in particular replacing ε by K((q−1)/q)^m (possibly >1 yielding trivial bound)
 V1_outside ≥ max(0, (q/(q−1))^m/K−A).
If outside count 2^m−A>0, Cauchy-Schwarz on outside squares gives
 V2_outside=Σ_{b∉S}|G(b)|⁴ ≥ [max(0,(q/(q−1))^m/K−A)]²/(2^m−A).
If S is whole cube both outside masses zero and use trivial bound, not a division by zero. This is an exact nonnegative residual argument; no approximate indicator expansion or signed cancellation.

## 3. Actual near high-good Mahler class and physical syndrome scale

Use C3's verified true connected logarithmic-girth PM flip cube carrier from cited retraction proof, m blocks of L lifted sheets, N=12mL, m≈L^a. Literal actual U parity syndrome has disjoint repeated supports exactly 2L copies per flip, so wt(s)=2L wt(b). The near class from C3's Mahler theorem requires both wt(s)≤τ and filter absolute magnitude≥1. Its intersections with this literal cube are contained in the Hamming ball of radius r=floor(τ/(2L)); choose that entire ball S, A=A_r=Σ_{j≤min(r,m)} binom(m,j). Even if some inside-ball matches have subunit filter values and thus count as outside true high-good, discarding all inside-ball coefficients is conservative. Original residual over actual matchings contains the outside-cube-ball terms. Hence the bounds above apply to the actual V1 squared and V2 fourth coefficient masses for sparse linear-character G with normalized G(0 original syndrome)=1, without any within-good amplitude cap. Physical packing defect after taking one per occupied U color is D≤3 wt(s); do not identify syndrome radius itself with exact physical legal defect. This is a method boundary not a near solver guarantee.

For K=2^{o(m)}, fixed relative radius r≤α m with H_2(α)<log_2(q/(q−1)), the subtracted ball is exponentially smaller than the leading dimension term, so V1 exponential for q2,3,6. V2 likewise exponential for q2,3 because leading base (q/(q−1))²/2>1; for mixed q6 current argument gives no exponential V2 lower. No arbitrary radius or nonnative quadratic phase claim. C3's source has exact all-domain retraction, so these residual-filter lower bounds are not arbitrary algorithm lower bounds.

## 4. Independent exact radius controls

60 fixed complex product-character dictionaries q2/3/6, m2..5, arbitrary signed complex coefficients in Z[ω], normalized origin analytically by nonzero scalar. Enumerate full native cube and auxiliary product functional root choices. Check each individual exact coefficient bound against measured support fraction η, then for every radius0,...,m test squared outside lower using both measured η and conservative K((q−1)/q)^m, and fourth outside Jensen where outside nonempty, exact integer norms/inequalities after scalar denominators cleared. Counts:
{
  "tests": 60,
  "cubePoints": 900,
  "functionalPoints": 48720,
  "coefficientChecks": 900,
  "radiiChecks": 270,
  "positiveKBound": 53,
  "positiveMeasuredBound": 76,
  "fourthChecks": 210
}

No raw external inventory access; actual high-girth flip cube structural construction is the cited independently verified C3 proof. This note improves the preceding sparse complex linear-character residual lower only; no arbitrary approximate representation or general NP lower.
