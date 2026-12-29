# A5: Linear prescribed-price dimension remains exact on an explicit open box, with full general position

## Statement
The earlier A5-near-equal-price-linear-dimension.md construction had two targets of identical prescribed radius at each level. Here the dimension obstruction is robust, not a same-radius degeneracy.

Use the same m>=3, 0<lambda<=1, a_i=(1+lambda/m)^i, rho=m/(m+lambda), epsilon=lambda²/(32m⁴). The wide (+) and narrow (-) target traces remain prefix {1,...,j} and singleton {j}. Original lengths are r_i=2a_i and s_j^±=a_j/(1-epsilon). Put h=epsilon/100.

Independently prescribe every candidate and target length anywhere in the multiplicative box [1-h,1+h] times its original length. EVERY inventory in this box has exact prescribed dimension m, while its unconstrained incidence dimension stays 2. Both side spreads still remain <exp(lambda), combined spread <2exp(lambda). If the new lengths are pairwise distinct, we can realize in dimension m with all unordered point-pair distances distinct, affine general position, and no m+2 points on a common m-dimensional sphere. The origin is included in these geometric conditions. For rational chosen lengths, rational coordinates exist. In particular lambda can tend to zero while there are no physical distance ties at all.

## 1. Robust lower bound
Let tilde theta_ij^± be the perturbed threshold tilde r_i/(2 tilde s_j^±). At every diagonal, regardless of perturbation,
  tilde theta_jj^± >= (1-epsilon)(1-h)/(1+h) >= 1-epsilon-2h >= 1-2epsilon.
Therefore matched positives imply ||u_j-w_j^±||<2 sqrt(epsilon).

For i<j, the absolute difference between a perturbed threshold and rho^(j-i) is at most 2epsilon. Indeed the original threshold is (1-epsilon)rho^(j-i) and the multiplicative perturbation factor differs from 1 by <=2h/(1-h)<3h. Since rho^(j-i)<=1 the error is <=epsilon+3h<2epsilon. One positive and one negative still pin the candidate Gram matrix on both sides:
  |G_ij-K_ij| <= 2 sqrt(epsilon)+2epsilon,
  K_ij=rho^|i-j|.
By symmetry this also bounds i>j. The diagonal matches exactly. As before lambda_min(K)>=lambda/(2m+lambda), and
  ||G-K||_2 <= (m-1)(2 sqrt(epsilon)+2epsilon)
  < (m-1)(3lambda/(8m²)+lambda²/(16m⁴))
  < lambda/(2m+lambda).
For m>=3, the last left side is less than (3/8+1/(16m²))*lambda/m, while lambda/(2m+lambda) is at least (3/7)*lambda/m. Thus G stays positive definite, rank m, forcing dimension >=m all over the box. This uses no assumption about new equality or inequality relations among prescribed lengths.

## 2. Uniform strict-margin m-dimensional upper bound
Use the same exact candidate Gram G0=(1-epsilon)K+epsilon I, unit basis U_i, and tangent vectors V_j defined by U_j dot V_j=0, U_i dot V_j=1 for i≠j. Now choose a COMMON explicit tangent amplitude
  tau=lambda²/(128m³).
By the spectral lower bound of K,
  ||V_j||² <= (m-1)(2m+lambda)/((1-epsilon)lambda) < 3m²/lambda,
so tau||V_j||²<=1/4 and tau²||V_j||²<=epsilon/4. Set W_j^±=(U_j±tau V_j)/D_j with D_j=sqrt(1+tau²||V_j||²). Then 1<=D_j<=2, D_j-1<=tau/8, and D_j-1<=epsilon/8.
For i<j the old threshold theta=(1-epsilon)rho^(j-i) lies in (0,1), and
- wide positive margin (theta+tau)/D_j-theta >=(tau-tau/8)/2=7tau/16>epsilon/4 (since tau=m epsilon/4 and m>=3);
- narrow negative margin theta-(theta-tau)/D_j >=tau/2>epsilon/4.
On the diagonal, both dot products equal 1/D_j>=1-epsilon/8, hence margin >=7epsilon/8. For i>j, the old threshold is at least (1-epsilon)(1+lambda/m)>1+lambda/(2m), so even unit dot 1 has negative margin >epsilon/4.

Thus the fixed original m-dimensional directions have minimum original comparison margin >epsilon/4. For ALL pairs, original theta<exp(lambda)<3, so the perturbed threshold differs from it by less than 9h=0.09epsilon. These same directions continue to satisfy every sign strictly for ANY radii in the entire independent box. If necessary choose the rational perturbations below to enforce all labels distinct; the analytic directional construction also has distinct labels already:
different U_i have squared separations at least 2(1-rho) (from G0), while ||U_j-W_j^±||²=2(1-1/D_j)<=epsilon/4. Consequently different level direction neighborhoods are disjoint; within a level W_j^+≠W_j^- since V_j≠0 and tau>0, and W_j^±≠U_j. Hence no candidate or target positions can coincide for any radii. The upper dimension equals the lower.

For the spread, the original within-side ratios are <=exp(lambda-lambda/m), and the perturbation contributes a factor <=(1+h)/(1-h) whose log <3h<lambda/m. This preserves within-side spread <exp(lambda), and combined <2exp(lambda) similarly.

## 3. General position with independently prescribed distinct lengths
Choose any rational pairwise distinct prescribed lengths in the box; they exist since each interval has positive width and finitely many labels. More strongly, the following applies to ANY such distinct lengths, rational or real. Consider the fixed-length sphere for each point separately. The strict feasible comparisons allow an open neighborhood in the product of these spheres around the construction of Section 2.

Every undesirable equality or degeneracy is closed and has empty interior in the product of spheres:
1. Two different unordered distance pairs have a vertex belonging to only one pair. If one pair's two endpoints are fixed at origin and a prescribed moving point, its length is constant. If both pairs are of that kind they are distinct by the distinct prescribed lengths. Otherwise vary a non-origin point in the genuinely nonconstant pair not shared by the other pair if possible; if the only exclusive point is origin, vary the other non-origin point of the nonconstant pair. Its dot with the fixed nonzero partner varies on any open sphere patch. Thus the equality cannot persist on any product open set.
2. Any desired subset of m+1 points can be made affinely independent in arbitrary product neighborhoods by selecting points in succession outside the affine span of those already chosen, with origin chosen first if present. No full-dimensional-radius sphere's open patch is contained in a proper affine subspace. This gives affine general position.
3. For any m+2 labels, choose the first m+1 affinely independent within arbitrary neighborhoods (include origin among these if present). They define a unique m-sphere. Its center cannot be origin because the prescribed lengths are pairwise distinct (if origin itself lies in the chosen set, it is also impossible for a positive-radius sphere centered at origin to pass through origin). Consequently the last point's origin-centered fixed-radius sphere is not identical to it, and no open patch of that sphere lies in the determined sphere. Choose the last point off it.

There are finitely many such bad closed sets; their complements are open dense. Intersect with the nonempty open feasible neighborhood to simultaneously obtain all conditions. For rational lengths, rational unit directions are dense by rational stereographic retraction, hence the open nonempty set contains a rational realization. This genericity result does not require relaxing any already prescribed radius and does not assume a perturbation of the original equal-radius sphere pair preserves distinct length (the radii are independently chosen first).

## 4. Independent controls
The companion -replay.js/-data.json uses the explicit common tau, independently perturbs all 3m prescribed lengths by rational factors strictly within the box, verifying them distinct, and adds tiny exact rational jitter to stereographic parameters before full retraction. Cholesky and tangent solve only propose directions. Exact BigInt rational pairwise signs, all unit norms, all physical radii and pairwise squared lengths checked; affine and sphere determinants are calculated by exact fraction-free Bareiss elimination.
Nine banks m=3,4,5,8,16,32, lambda down to 1/100:
- 2,966 strict direction and independently scaled physical comparisons;
- 249 unit directions and their exact physical squared prices;
- 6,798 distinct pair distances, all compared as exact normalized rationals within each bank;
- 11,194 affine determinants and 15,568 cospherical determinants (every relevant subset for all five m<=5 banks; 64 each for three m=8 or 16 banks; m=32 only full distance/sign checks).
The analytic genericity proof is universal for finite m; random rational jitter and sampled larger determinants are only independent exact controls. No general position verified for unsampled subsets of the finite larger controls, and no coordinate bit-complexity optimum claimed.
