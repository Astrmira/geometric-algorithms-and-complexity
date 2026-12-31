# Every one-indefinite/one-positive-definite positive-sum pair admits a ten-point obstruction

**Theorem.** For any a,b>0, the planar forms Q_A=(-a,1) and Q_B=(b,1), with arbitrary free affine parts, admit a ten-point stock on which every five-subset contains a triple strictly cut by one of these fixed forms. There is no excluded positive ratio r=b/a. Consequently at any C² nonumbilic surface point with fixed R>0 and normalized principal curvatures α1=Rk1>1, −1<α2=Rk2<1, a ten-point stock with no safe five using true ordinary balls all of radius R exists in every neighborhood. This is the entire one-supercritical/other-strictly-subcritical regime, not all common-radius regimes.

The proof combines a new exact bivariate family covering all sufficiently small positive r, two strict interval links bridging to r≥2, and the previously certified ID-PD tail T10250 (indefinite contrast tail). No numerical sign reliance.

## 1. Bivariate rational polynomial family for r→0

The explicit 10-point coordinates in bivariate-input.json are rational bivariate polynomials P(t,r). The geometric construction has two 3-label clusters at x=±100,y=0, separated at orders t and t² in x and their next higher orders in y; four exterior labels near upper y=500/lower y=−400 horizontal levels. Their first- and higher-order coefficients depend affinely on contrast r. Consider
  q_A=-8t x²+y²,  q_B=8rt x²+y²
for t>0,r>0. Thus b/a=r. Fix r first, then let t↓0, and use positive scaling/congruence in x to realize arbitrary a,b with this ratio. All ten points distinct for sufficiently small t and fixed r because the augmented determinants checked below are nonzero.

For each branch compute 330 augmented four-minor polynomials as in earlier packets using rows (1,x_i(t,r),y_i(t,r),q_j(P_i(t,r))) and e=(0,0,0,1). Lexicographic leading order means first choose minimum power of t with nonzero coefficient polynomial in r, then its minimum power of r. If p(t,r)=t^k r^l(c0+∑_{j>l} c_j r^(j-l)) + higher t terms, with c0≠0, the leading t coefficient has the sign of c0 for
 r≤min(1, |c0|/(2∑_{j>l}|c_j|)),
or ≤1 if the r-tail is zero. For every fixed such positive r, the higher t coefficients are finite, and choosing t sufficiently small guarantees p has that same sign. This can be made explicit by the analogous dominance bound in t on its evaluated coefficients. No uniform t across r is asserted.

Exact permutation-expansion polynomial arithmetic verifies all 660 augmented determinants nonzero, and their minimum r-dominance bound is
  r0=38313/4476200 ≈ 0.00855971.
At their stable lexicographic signs, branch A has25 strict cap triples and B30. The independent verifier constructs explicit signed 3-row polynomial cofactor ray supports for every kept triple (30 reduced witnesses,80 rays). Every admissible ray dot product has the stable nonnegative sign, identically zero precisely on its three defining rows; for each kept triple the ray positive row supports cover all11 signed inequalities, so their sum strictly satisfies them simultaneously. This yields actual strict affine coefficients by division by the positive last component for every fixed 0<r≤r0 and sufficiently small t. All 252 five masks are checked against the 30 witnessed triples. The 330 summed strict powers have positive lex-leading coefficients as an independent confirmation; the ray-wise bound from the 660 minors gives the stated r0 without needing any numerical extrapolation. Bivariate witness supports are in bivariate-certificate.json.

## 2. Two exact finite chamber links from small r to the tail

Evaluate the same bivariate point formulas at r=1/100 and t=10^-8. The resulting single rational planar stock is independent of the subsequently chosen contrast. Compute its all 210 distinct nonzero signed determinant roots -D_y/D_x, order decreasing, chambers k=0,..,210. Use q_z=z x²+y²; negative z gives ID coefficient a=−z, positive z PD coefficient b=z. At three exact rational representatives (chambers37,99,110), the checker independently constructs strictly satisfying sums of signed three-row cofactor vectors; all augmented minors are nonzero, hence the same ray signs and strict affine construction hold throughout each open chamber. The counts of strict triples found are 30,27,25 respectively.

Two successful pairs (ID chamber, PD chamber) yield exact open ratio intervals through the quotient of their positive magnitude intervals:
- (110,37): (0.006591033726516408..., 0.4935613356407845...), 30 strict witnesses.
- (99,37): (0.020672076557008718..., 37.07713846528874...), 28 strict witnesses.
The endpoints here are decimal descriptions only; bridge-certificate.json includes exact rational endpoints and witness supports. bridge.py verifies strict overlaps via integer cross multiplication starting at r0=38313/4476200, covering each preceding endpoint, and verifies that the final upper endpoint exceeds 2. Each link covers all252 five masks (504 checks). Thus the bivariate family covers (0,r0], the two open bridge links cover continuously from below r0 past2, and the independently verified tail covers (indeed below) [2,+infinity). Their union is every r>0.

## 3. Scaling to prescribed forms and actual physical graph surface

For any prescribed positive a,b with r=b/a, the successful construction uses some a',b'>0 with b'/a'=r. Rescale the planar x-coordinate by sqrt(a'/a) to match both fixed forms; affine parts transform accordingly. This preserves all strict separations. For actual local ball radius R, take α1>1,−1<α2<1 so Qplus=(1−α1,1−α2) indefinite and Qminus=(1+α1,1+α2) PD. Their sum is exactly 2I. The normalized branch forms in scaled tangent coordinates have negative x magnitude a and positive x magnitude b with ratio
  r=((α1+1)(1−α2))/((α1−1)(1+α2))>0.
Given our successful a,b choose common scale ratio (s1/s2)^2=a(1−α2)/(α1−1)>0 and normalize each branch by its own positive y coefficient. This realizes both simultaneously, without violating the positive-sum constraint. On any C² graph with these Hessian entries, place the ten labels at small tangent scale h. As usual a strict leading affine witness ell·u+gamma for branch sigma transfers via actual ordinary radius-R center (h a0,sigma[R+h²(gamma-||a0||²)/(2R)]), a0=−ell/2. Its normalized physical power tends to u^T(I−sigma R K)u+ell·u+gamma strictly, so sufficiently small h realizes every chosen witness with radius exactly R. This completes the whole stated regime.

## Scope

This complements the prior all-PD and maximal-principal focal line theorems. It does not solve the both-supercritical opposite-sign regime r near1, the case of a smaller-principal positive focal curvature with larger curvature supercritical, or the both-supercritical same-sign PD+ND regime. It also does not claim a fixed shape works for all radii or address global H(16,3). The construction is an existence theorem for each prescribed curvature pair and radius.
