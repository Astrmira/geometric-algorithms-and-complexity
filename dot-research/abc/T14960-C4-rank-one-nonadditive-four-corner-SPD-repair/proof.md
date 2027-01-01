# Local rank-one monotone windows are genuinely nonadditive; SPD repair of an explicit corner obstruction

The preceding global oval theorem obtained upper 1/8 by monotone-window square packing rather than by assuming the exact additive half-neighbor model of conics. The distinction is necessary. We give an actual local analytic curve stock for which rank-one pair windows realize a four-corner packing expressly forbidden in the additive consecutive-gap model, at arbitrarily small scales. We also exhibit an actual common SPD metric repairing two of these separate rank-one requests. Thus the example is **not** a lower bound of four on the full SPD palette.

**Theorem.** At any C⁵ locally strictly curved plane graph point in the affine normalization
f(x)=x²+κx⁴+d x⁵+o(x⁵), d≠0,
there are arbitrarily small ten-site stocks (two consecutive five-site padded groups) for which the four corner cross requests of the 3-by-3 interior request grid have pairwise-disjoint admissible near-tangent rank-one parameter windows. Yet for two physical five-site guard patterns in the additive parabolic model, the four corners never form a disjoint packing. Moreover for the exhibited local stock the first two of those four requests are simultaneously supported by one actual SPD metric. The rank-one statement uses the near-tangent chart of the previous one-arc window theorem; no assertion concerns arbitrary distant rank-one directions or a lower bound for unrestricted SPD.

By reflection x one may take d>0. In particular this phenomenon occurs on every real-analytic strictly convex nonellipse oval with everywhere positive Euclidean curvature at at least one point: its equiaffine curvature cannot be constant, because the affine-arclength equation P_sss=−K P_s for constant K has only conic solutions (closed nondegenerate ones are ellipses); hence K_s≠0 somewhere, which is equivalent here to d≠0.

## 1. Uniform next rank-one root expansion including repeated-node limits

Let the four parameter nodes be t_l=h T_l, with T finite bounded, possibly depending on h and tending to repeated nodes; h>0 shrinks to zero. Define complete homogeneous polynomials h_j(T), and denote S=Σ T_l and p_j=Σ T_l^j.

For rank-one Q=(y−z x/2)², the normalized four-node determinant of columns (1,x,f,G) from the preceding monotone-window theorem, with G=(f−z x/2)², has unique near-zero root z. Uniformly for bounded T it satisfies
z=h S+κ h³ L_4(T)+d h⁴ L_5(T)+o(h⁴),
where
L_4=S³/12+(2/3)p_3,
L_5=S⁴/24−S² p_2/8+S p_3/3+p_4/2.              (1)

To derive this, let H_j denote complete homogeneous polynomials in the four given nodes after scaling out h. The normalized determinant is f[2]G[3]−f[3]G[2], as before. For f=t²+κt⁴+d t⁵+o(t⁵),
f[2]=1+O(h²),
f[3]=κ h H_1+d h² H_2+o(h²).
For z=hS+O(h³), the second divided difference G[2], to leading order, is
h²[−S²/4+p_2/2]+O(h⁴).
Indeed in any three of the four nodes the leading polynomial is t⁴−z t³+z² t²/4, and at z=hS the resulting order-two expression is exactly the symmetric quantity above (the omitted fourth node cancels algebraically). The third divided difference of G has terms
G[3]=h S−z+κ h³(2 H_3−S H_2)+d h⁴(2 H_4−S H_3)+o(h⁴).
Terms from products of two higher coefficients first occur at order h⁵ or later. The determinant root equation therefore yields
L_r=2 H_{r−1}−S H_{r−2}+(S²/4−p_2/2)H_{r−3}
for r=4,5. Substitution of the complete homogeneous expressions in power sums gives precisely (1). The root is indeed in the assumed hS+O(h³) range by the uniform monotone implicit-function construction and this expansion at z=hS; ∂D/∂z stays bounded away from zero. All divided-difference remainders are uniform over bounded colliding nodes: the C⁵ Taylor remainder and its derivatives of each order through 3 are o(h^{5−order}), and the integral divided-difference formulas apply without any minimum-gap condition.

Reparameterize the stock by
t=h T−(2κ/3)h³ T³.
This is increasing for bounded T when h is small. Then the κ p_3 term cancels in (1), leaving
z=h S+κ h³ S³/12+d h⁴ L_5(T)+o(h⁴).              (2)
The scalar S-only term cannot affect the following contact comparisons with equal leading S.

## 2. Degenerate four-corner contact cycle and its physical resolution

Use two five-site groups with limiting scaled parameters
A=(0,0,1,2,2), B=(3,3,7/2,4,4).
For interior grid requests (i,j) with i,j=1,2,3, write Z_ij for the threshold from adjacent-pair nodes (A_i,A_{i+1},B_j,B_{j+1}), indexed from zero. The additive window is (S_{i−1,j−1},S_ij); the actual rank-one monotone window is (Z_{i−1,j−1},Z_ij). The four corner targets in increasing intended interval order are (1,1),(1,3),(3,1),(3,3).

At the displayed limiting parameters, the three adjacent potential contact differences Z_02−Z_11, Z_20−Z_13, Z_22−Z_31 have zero additive leading term. Their L_5 differences, computed from (1), respectively equal
2157/16, −1055/4, 1039/8;
their sum is 15/16>0. This nonzero cycle sum is the genuine nonadditive effect (any separable function of individual breakpoint coordinates would cancel on this limiting contact cycle).

Set η=h⁴ and change the scaled parameters to
A_h=(0,η,1+(269d/2)h³,2+(4225d/16)h³−η,2+(4225d/16)h³),
B_h=(3,3+η,7/2,4−η,4).
For sufficiently small h all ten parameters are strictly ordered. At scale h in the physical graph, use the curvature-canceling reparameterization t=hT−(2κ/3)h³T³ as above. For the three contact differences, the additive contribution at order h⁴ is respectively
−269d/2, 4225d/16, (269/2−4225/16)d.
The higher-order h³ scalar S³ term in (2) cancels to smaller order because the compared S differ only by O(h³). The tiny outer gaps η contribute O(h⁵) to z. Hence each of the three full rank-one root gaps is
(5d/16) h⁴+o(h⁴)>0.
Thus all four intended rank-one corner windows are strictly pairwise disjoint at sufficiently small scale. Each is a genuine nonempty strict rank-one support window for its pair on the full ten-site stock by the previous one-arc theorem (all guards are actual sites). A rank-one metric at its interior can also be perturbed to SPD to give an individual physical ellipse support.

By contrast the previous physical additive guard-width theorem forbids any packing of all four corners of a 3-by-3 grid of consecutive-gap widths. For clarity, if the two mixed corners were ordered first-row-right before bottom-row-left, one would need a_1≥b_0+b_1+b_2 and b_1≥a_0,a_2. But a_1<a_0+a_2≤2b_1<b_0+b_1+b_2, contradiction; the opposite mixed order is symmetric. Consequently one cannot extend the additive upper merely by treating the exact smooth rank-one root as an innocuous perturbation of the additive sums. This obstruction exists at arbitrarily small scales with all physical gaps positive. It concerns the near-tangent rank-one window system, not the full SPD palette.

## 3. The missing SPD parameter repairs one of the three separations

Now use the actual SPD family
Q(z)=[[z²/4+h²,−z/2],[−z/2,1]].
Its determinant is exactly h²>0 for every z. Its four-point determinant is the rank-one determinant plus h² times the determinant with height x², whose normalized value is −f[3]=−κ h S−d h² H_2+o(h²).
Thus its root expansion modifies (2) by
−κ h³ S−d h⁴ H_2(T)+o(h⁴).
At our first corner contact Z_02−Z_11 the leading equal S persists and the H_2 difference equals 3 (because p_2 differs by 6 on those equal-sum quadruples). Its new strict gap is therefore
d(5/16−3)h⁴+o(h⁴)<0.
The first two corner windows now overlap strictly. The other endpoints of those two windows were separated from this contact at leading order h, so the overlap is a genuine open interval of common z. For each z therein all their four guard inequalities hold: the normalized determinant derivative in z stays strictly negative, root comparisons and orientation are as before. The full ten sites lie near the point; alternatively the same positive fourth-derivative/guard argument works after adding h² x² (which does not affect the fourth derivative and has small affine correction). Hence one common actual SPD metric serves both requests. The construction explicitly shows why the rank-one nonadditivity does not itself refute full-palette global universality.

## 4. Exact reproducibility

The standalone checker takes f(t)=t²+t⁵ (κ=0,d=1), h=1/100000, hence ten literal rational ordered sites. It constructs all sixteen actual rank-one and sixteen actual SPD-perturbed four-node threshold quadratic polynomials using exact crossing interpolation variances. It uses sign-certified rational bisection to isolate each near root, verifies all three strict gaps divided by h⁴ exceed 1/10, and verifies four individual rank-one physical pair supports against all 32 actual outsiders. Then it finds a common rational z in the strict overlap of the first two SPD windows and checks both literal strict ellipse supports against all sixteen actual outsiders. The shared SPD requests are (1,6) and (1,8) in the zero-indexed full ten-point stock. This explicit strict metric repair is an independent positive check, not a claim about the optimum of all four requests.

The general C⁵ proof uses Taylor expansion with colliding nodes and the previous actual guard-to-full-stock construction, not numerical fit. The input polynomial graph suffices as an exact local control; as discussed, the nonconstant equiaffine curvature condition supplies actual nonconic analytic oval points for the general theorem. This is a scoped falsification of a possible additive rank-one reduction, not a falsification of the global full-SPD conjecture.
