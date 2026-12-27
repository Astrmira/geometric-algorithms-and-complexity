# Actual cubic incidence damped BP center projection and a strict nonexact cubic optimum (2026-12-27)

Companion to the critical noisy-target exact-one reconstruction proof. This now concerns a target-free deterministic message map on the actual native incidence graph, not the posterior law with observed target bits. The critical center projection produces a genuine cubic gradient but is not a generic target acquisition rule. A connected proper cubic N=9 YES instance has a unique exact target which is a strict local minimum of this cubic, and two strict global maxima which are nonexact.

## 1. Exact linear center and damping

Let A be the real clause-by-variable incidence matrix of a connected 3-uniform 3-regular native inventory, N rows and N variables. Every physical row is a triple of distinct variables; each variable occurs three times. Use the actual incidence-edge space R^{3N} with its unweighted Euclidean inner product. Index message coordinates m_{vr} on variable-to-row incidences. Let R and V be symmetric linear operators summing the other two coordinates respectively in each row or variable star. The variable-to-row two-stage linearization of the exact BP posterior coordinate is T=−VR/2. Define
```
K = ker A,     K' = ker A^T,
E = {(a_v+b_r)_{vr} : a in K, b in K'}.
```
For lifted variable fields a_v, V a=2a and R a=−a, and for lifted row fields b_r, V b=−b and R b=2b. Thus both T and T^T act as identity on E. The two blocks are orthogonal because sum_{vr} a_v b_r = b^T A a=0; their edge norms squared are 3||a||² and 3||b||². In particular projection to E is exactly: average incident message values at each variable and row and project the resulting vectors separately to K and K'. There is no arbitrary weighting or presumed hidden target.

To show this is the entire linear center, first split the edge space into those m with both endpoint sums zero and the span of all lifted variable/row fields. They are orthogonal by the adjoint-sum definition. On the first space V=R=−I, hence T=−I/2. The second space consists of all m=a_v+b_r, with only the representation ambiguity of opposite constant fields, since the physical graph is connected. A direct computation gives on coefficients
```
a_new=(I−A^T A/2)a − A^T b,
b_new=A a/2+b.
```
Choose a real SVD of A. For nonzero singular value σ and singular vectors v,u satisfying Av=σu, A^Tu=σv, the coefficient space in this pair has matrix
```
[ 1−σ²/2   −σ ]
[   σ/2      1 ].
```
Its determinant is 1 and trace 2−σ²/2. Since row/column sums are 3, σ≤3 (for example the matrix norm bound ||A||₂≤sqrt(||A||₁||A||_∞)=3). The singular value 3 has multiplicity one by connectedness: equality in rowwise Cauchy on Av forces v constant on each row and hence globally. Its actual lifted direction is the single constant edge field, T=−2; the redundant opposite constant coefficient direction is omitted. For σ=0 the two kernel fields are precisely E; for σ>0 the displayed matrix has no eigenvalue 1. Therefore E is the full semisimple eigenspace at 1 and its orthogonal complement is T-invariant.

Damp the actual message map with α=1/2. Its linearization is (I+T)/2. For 0<σ<sqrt(8) the undamped roots are conjugate on the unit circle and distinct from 1. The squared modulus after damping is 1−σ²/8. For sqrt(8)≤σ≤3 both undamped eigenvalues lie in [−2,−1/2], so all damped eigenvalues have modulus at most 1/2. A possible repeated root at σ=sqrt(8) is strictly stable after damping even if defective. The constant and cycle directions are also strictly stable. Thus damping separates the actual center E from strictly stable other directions on every connected finite stock; no uniform spectral gap as N grows follows. This is a finite linear statement, not a nonlinear global convergence assertion.

## 2. Exact quadratic center projection

Use normalized real posterior variable m=(3π−1)/sqrt(2). In a neighborhood of the uniform BP fixed point m=0 the exact row and variable maps are rational:
```
R_*(u,w) = [−(u+w)/2+uw/sqrt(2)]/(1−uw/2),
V_*(c,d) = [c+d+cd/sqrt(2)]/(1+cd).
```
These are algebraic maps of messages whether or not messages are sampled from a posterior law. Around 0 the denominators are nonzero. Their second-order Taylor terms are respectively
```
R_*=−(u+w)/2+uw/sqrt(2)+O((|u|+|w|)^3),
V_*=c+d+cd/sqrt(2)+O((|c|+|d|)^3).
```
The resulting remainder in every coordinate is uniformly O(||m||_∞³) for sufficiently small ||m||_∞, since each output depends on four inputs and fixed rational functions. Orthogonal projection of the error has Euclidean norm O(sqrt(N)||m||_∞³), or O(||m||₂³) using the bounded-degree local dependence and fixed derivative bound. Only the local expansion is needed here.

Start with an arbitrary mechanical center field m_{vr}=a_v+b_r with Aa=0, A^T b=0. For row s and variable v, let w_s,u_s be its two other variables. The linear row output there is a_v/2−b_s. For the two rows s,t different from r at v, expand the whole map:
```
m'_{vr}=a_v+b_r+Q_{vr}+O_3,
sqrt(2) Q_{vr} =
   sum_{s ≠ r, s contains v} a_{w_s} a_{u_s}
   + (3/2) a_v b_r + a_v²/4 + b_s²+b_t²+b_sb_t .
```
Indeed each row quadratic is (a_{w_s}+b_s)(a_{u_s}+b_s)/sqrt(2). Its middle term is −a_v b_s/sqrt(2) because Aa=0. The variable-pair quadratic is (a_v/2−b_s)(a_v/2−b_t)/sqrt(2); using b_s+b_t=−b_r gives the displayed middle coefficient. This verifies all cross-terms and does not invoke independence.

Average Q over the three row incidences at v. Since sum b_r=0 at v and sum of the three b-pair products is −(1/2)sum b_r² there,
```
sqrt(2) avg_r Q_{vr} =
 (2/3) sum_{s contains v} a_{w_s}a_{u_s}
 + a_v²/4 + (1/2) (A^T b²)_v.
```
For each row, a_{w_s}a_{u_s}=(2a_v²−sum_{i in s}a_i²)/2. Thus the right side is (9/4)a_v²−(1/3)(A^T A a²)_v+(1/2)(A^T b²)_v. All incidence-image terms vanish under orthogonal P_K.

Average over the three variables at a row r instead. For the first term set t_v=sum_{s contains v} a_{w_s}a_{u_s}; its row sum is (A t)_r−sum_{v in r}a_wa_u=(A t)_r+(1/2)(A a²)_r, killed by P_{K'}. The cross term vanishes because (A a)_r=0. The a_v² term is in im A. Finally b_s²+b_t²+b_sb_t=(1/2)sum_{q contains v}b_q², so its row average is an im A vector as well. All quadratic terms in the row center projection vanish.

Consequently the undamped center projection is
```
a_new = a + [9/(4 sqrt(2))] P_K(a²) + O_3,
b_new = b + O_3.
```
Damping by 1/2 halves the quadratic coefficient. This is the exact Taylor expansion of the mechanical map consisting of genuine BP on an initial center field followed by orthogonal projection back to E. It is also the quadratic center component before projection in the full BP map. We do not assume an exact nonlinear invariant center submanifold. The gradient of F(a)=(1/3)sum_v a_v³ restricted to the real Hilbert space K is P_K(a²). Hence the leading nontrivial center drift is a true cubic-gradient ascent, obtained from actual incidence zeros and no supplied planted labels.

## 3. Stationary planted direction and true Hessian test

For any actual satisfying word x, let S={v:x_v=1}, U=V\S and s=(3x−1)/sqrt(2). Then A s=0, ||s||²=N, s²=1+s/sqrt(2), and P_K 1=0. Therefore P_K(s²)=s/sqrt(2). On the exact planted ray a=c s, the second-order a-update is [c+(9/8)c²]s (undamped); the coefficient is identical to the uniformly weak posterior variance coefficient of the noisy-target theorem, although the deterministic and statistical laws are distinct.

Consider F on the sphere ||a||²=N in K. Every planted s is stationary with radial multiplier 1/sqrt(2). For h in K tangent to s, the constrained Hessian quadratic form is
```
h^T(2 diag(s)−I/sqrt(2))h
  = (3/sqrt(2))(||h_S||²−||h_U||²).
```
The actual unselected pair graph H on U has one edge between the two unselected variables of each physical row, including parallel edges if present. It is cubic (each unselected variable lies in three rows). Since h_selected=−h_u−h_w in each such row,
```
3 ||h_S||² = sum_{uw in H} (h_u+h_w)²
            = 3||h_U||²+h_U^T Adj(H) h_U.
```
Thus the Hessian has exactly the sign of h_U^T Adj(H)h_U restricted to the realizable tangent subspace where the three incident edges of each selected owner have the same sum and sum_{v in S}h_v=0. The latter tangent equivalence follows from Ax=1, A h=0 and column regularity: sum h=0, and <s,h> is proportional to sum h_S. Negative definiteness on that actual subspace gives a strict local maximum, positive direction excludes local maximality, and zero eigenvalues require higher-order examination. This is not a uniform local stability theorem. The selected-mass fraction bound ||h_S||²≤2||h_U||² follows rowwise, but does not ensure the required ≤1 ratio.

## 4. Strict actual finite N=9 control

Use variables a,b,c,d,e,f,g,h,i in that order, rows
```
a d e
a e f
a f d
b g h
b h i
b i g
c d g
c e h
c f i
```
Each row has three distinct variables, rows are distinct, every variable has degree 3, and the incidence graph is connected through c. This is a proper actual cubic inventory, not a promised log-girth or fixed-gap hardness instance. The binary exact target is unique: if a=0, the first three rows require d+e=e+f=f+d=1, impossible over binary values; similarly b=1, then all six d...i=0, and c=1.

Real zero-sum rows force d=e=f=D and g=h=i=G, a=−2D,b=−2G,c=−D−G. Conversely each real (D,G) gives a kernel element, so rank=7, dim K=2. The planted normalized s corresponds to D=G=−1/sqrt(2). Tangent h with coordinates (2,−2,0,−1,−1,−1,1,1,1) is physically in K and <h,s>=0. Here ||h_S||²=8 versus ||h_U||²=6, strict positive Hessian. With one-dimensional tangent at s this is a strict local minimum of the cubic on the kernel sphere.

Put p=−(D+G) and q=D−G. Then
```
||a||²=(9p²+7q²)/2,
sum_v a_v³=(9p³+15 p q²)/4.
```
On ||a||²=9, eliminate q²=(18−9p²)/7, |p|≤sqrt(2). The actual cubic is
```
C(p)=(135/14)p−(18/7)p³.
```
Its derivative vanishes at p=±sqrt(5)/2, and it is odd. The positive maximum is reached at p=sqrt(5)/2 and q=±sqrt(27/28), giving two nonexact strict maxima on the circle, C=45sqrt(5)/14. The only positive planted ray on the sphere has p=sqrt(2), q=0, C=9/sqrt(2)<45sqrt(5)/14 (square both sides). The negative stationary interior points give lower values, and the endpoints do not exceed the positive interior maximum, so these are global maxima. The nonexact values violate the planted two-valued palette and this is confirmed by uniqueness of the binary target.

Thus even the ideal leading target-free center gradient can have strict globally preferred nonexact states, with the unique target locally disfavored. This does not exclude higher-order dynamics, different potentials, affine/nonlinear recourse, or acquisition exploiting other graph structure. It does exclude inferring success merely from the positive planted-ray coefficient or blindly maximizing the cubic gradient objective. No general source solver follows.
