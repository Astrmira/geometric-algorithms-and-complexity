# C5: strict request-level separation of the optimal zonoid relaxation from the shared Euclidean metric model

## 1. Result and precise scope

The earlier zonoid cone Z(V) is the exact smallest closed convex conic relaxation of true SPD reciprocal vectors s_i=sqrt(v_i^T Q v_i). A previous six-label example separated reciprocal parameter vectors, while the rank-two Gale theorem showed local strict request compatibility still exact for complete inventories of nullity at most two. The present packet establishes a stronger, genuinely **request-family level** separation on an actual generic sixteen-direction C5 inventory.

There is a true integer rank-four positive-block direction stock (four disjoint positive blocks of size four), and an explicit common positive rational reciprocal vector in ri Z(V), with 24 specified triples simultaneously appearing as strict negative-intercept affine caps on that one radial stock. Indeed it is the unit-sphere stock of a genuine centrally symmetric zonotope-support norm and every distinct signed label is strictly exposed. Yet **no common positive reciprocal vector in Z(V) permitting those 24 requests can have squared evaluations of any one real symmetric quadratic form on these directions**, not even an indefinite form. In particular no shared positive definite metric and hence no true ordinary-ball metric stock on these directions realizes all 24 requests. The certificate uses exact interval LP bounds and a second-order convex envelope with a finite rational dual. This is not merely a numerical optimizer failing to find a metric, and it is not merely one infeasible reciprocal vector: the whole stated cap request region in Z is excluded from the quadratic evaluation manifold.

The nonrealizability is restricted to this actual fixed direction stock (and the required negative-intercept score model, which applies to all its strict triple caps because each misses an entire positive block). The positive witness is a centrally symmetric **norm** stock, not an actual Euclidean ball stock. No claim about unrestricted 24-triple request realizability on different directions, common stereographic pole in the norm model, or free H(16,3) is made.

## 2. Direction inventory, actual norm witness and required circuit walls

input.json contains the 16 integer v_i. Each of four consecutive labelled blocks sums to zero and all rank-four subsets except the complete blocks are independent. This is exactly a genuine generic (4,4,4,4) Tverberg direction skeleton. There are 560 independent three-row null supports and 548 distinct gcd-normalized absolute-evaluation generator columns G_h, computed from ordinary integer cofactors. The actual reciprocal witness is
s_i^0=||v_i||_1+tau sum_h G_h[i],
tau=(1+max_i sum_h G_h[i])^(-1).
Since coordinate absolute projections are in Z and all generator columns have positive coefficient, this is in ri Z, strictly positive and rational. It is the evaluation vector of a concrete norm, the support function of the Minkowski sum of the coordinate segments and the positive collection of generator segments (their union spans).

The requested label masks are listed in input.json, each with its rational normal a_t. All 24*16=384 strict scores a_t.v_i-s_i^0 are directly verified, positive exactly on the stated triple. The radial points p_i=v_i/s_i^0 consequently realize every request on a single actual stock.

The witness norm also gives all signed points ±p_i as strictly exposed vertices of their centrally symmetric convex hull. Let u_h be the rational null ray chosen so G_h[j]=|v_j.u_h|; these signs and normalized absolute evaluations are recomputed exactly from cofactors. A supporting form at direction i is
b_i=sum_k sign(v_i[k]) e_k+tau sum_h sign(v_i.u_h) u_h,
where zero signs are taken as zero. Then b_i.v_i=s_i^0. For a different label j not parallel to v_i, there is some independent three-row null support whose hyperplane annihilates v_i but not v_j: extend v_i,v_j to a four-row basis and use the three rows excluding j. This generator has strictly positive weight, contributes zero to b_i.v_j, but contributes a positive absolute term to s_j^0. Therefore |b_i.v_j|<s_j^0. A small rational positive scaling of b_i gives a strict singleton cap including p_i and excluding all other ±p_j. The verifier computes every supporting score using exact signed integer generator evaluations and checks all 16*32=512 strict symmetric singleton scores after scaling. Hence the positive witness is actual full exposed symmetric norm geometry; it is not a possibly nonconvex radial assignment. In general this argument shows every positive ri-Z vector has such a symmetric-norm exposed realization on all its distinct unoriented rays.

To prove exclusion of any other shared metric, we need only a subset of the necessary direction-circuit sign conditions, not the exact entire cap catalogue. For every wall row r in the file (26 in total), the certificate records a specified requested triple t; the row is an actual nonzero five-label direction dependence with r_i<=0 on selected labels, r_i>=0 on the others. Each identity sum_i r_i v_i=0 is exact and the five nonzero coordinates have the required signs. If a.v_i-s_i is strictly positive on t and strictly negative off t, then r.s=-sum_i r_i(a.v_i-s_i)>0. Thus every simultaneous true cap realization forces all these strict wall signs. In the following exclusion proof we weaken them to r.s>=0; failure even in this weaker system suffices. The original actual witness s^0 satisfies them strictly, checked separately.

## 3. A finite system all true SPD cap realizations must satisfy

Normalize by the sum of reciprocals at the four basis labels E={0,1,4,5}. In vector notation e has ones there and zero elsewhere; scale s and all cap normals so e.s=1, possible because s>0. Scaling a true metric by a positive square factor allows this without changing any cap signs. For convenient integer magnitudes use the directions V_i=v_i/1000 in the quadratic evaluations; this does not change the existence of an arbitrary symmetric metric Q, which can be scaled accordingly. Let Q have its ten unrestricted symmetric matrix coordinates and q_i=V_i^T Q V_i, a known rational linear form in those coordinates. Actual metrics require q_i=s_i^2.

The candidate region is therefore constrained by:
 s=G theta, theta>=0,
 e.s=1,
 r.s>=0 for every required oriented wall,
 q_i=V_i^T Q V_i=s_i^2.
The first constraint follows for actual SPD from the previous zonoid theorem. To exclude this system we use rigorous outer approximations of the final quadratic equalities, NOT a further assumption on a metric's condition number or a preselected finite metric range.

### Certified reciprocal intervals

For a needed lower or upper bound on s_i, let c=+e_i or -e_i respectively, and b the stated rational bound c.s>=b. The corresponding certificate is a finite list of positive rational weight coefficients w_j on required wall rows r_j satisfying
(c-b e-sum_j w_j r_j).G_h >=0    for every finite generator column.
Indeed multiplying by theta>=0 and summing gives c.s-b>=sum w_j r_j.s>=0, using e.s=1. Thus these bounds are valid on the entire normalized zonoid compatibility region, not sampled metric points. The exact checker rebuilds and checks every such inequality. The data gives all interval endpoints used to define the rows below; only 15 specific lower/upper bounds are actually required by the final dual and proved. Some other endpoint numbers merely specify tangent locations, which need no interval validity.

Write a needed interval as l_i<=s_i<=u_i. The 15 checked bounds use 123 positive rational wall weights; all 15*548=8220 generator residual comparisons are exact and nonnegative (in fact positive in the frozen certificate). They force the required intervals even with all cap walls weakened to nonstrict.

### Necessary linear envelopes in (s,Q)

For each required q_i=s_i^2, the convexity identities yield exact linear necessary inequalities:

1. for a proven interval l<=s_i<=u,
   (l+u)s_i-q_i >= l u
   because (s_i-l)(s_i-u)<=0;
2. for any rational tangent location x, with no interval assumption needed,
   q_i-2x s_i >= -x^2
   because (s_i-x)^2>=0.

These are linear in the variables s and the ten symmetric quadratic coordinates, as q_i=V_i^T Q V_i is linear in Q. They are valid for *every* real symmetric Q if it attains the stated squares; no PSD property is needed for these particular constraints. The data uses x equal to a stored endpoint or its midpoint. All domain assumptions for the seven used secant rows and the one used direct lower bound are certified by the preceding 15 bounds. Tangent rows are globally valid.

## 4. Exact final contradiction

The final dual records 24 rows: nine required weak wall inequalities, seven interval secants, seven square tangents, and one certified direct lower bound. Write each row as
A_j.s + B_j.Q >= b_j
with B_j the ten-coordinate quadratic-evaluation coefficient vector, obtained by the preceding formulas. Let w_j>0 be the stored exact rational coefficients and lambda the free rational multiplier for e.s=1. The proof checker derives each row afresh and verifies:

 sum_j w_j B_j = 0   in all ten coordinates exactly;
 R = lambda+sum_j w_j b_j >0 exactly;
 c = lambda e+sum_j w_j A_j has c.G_h <0 for every generator column (all 548 exact rational strict sign comparisons).

If a simultaneous metric existed, multiplying the valid rows by w_j and adding lambda times the normalization would give c.s>=R>0. But s=G theta with theta>=0 implies c.s<=0, contradiction. In fact the coefficient comparisons are all strictly negative, so even weak walls cannot escape. The quadratic variables were unrestricted in this proof and all their coefficients cancel. No PSD pair/diagonal/semidefinite constraint is used in the root dual. Thus the proof excludes any real symmetric form attaining the required squares for a compatible Z reciprocal, stronger than excluding one SPD.

This is an explicit finite **degree-two geometric obstruction for strict cap request compatibility beyond the optimal linear zonoid relaxation**: we use certified linear bounds to obtain valid quadratic-envelope cuts, then cancel the metric variables. It does not contradict the optimality of Z as a convex conic outer approximation in s, because the additional constraints are the nonlinear squared-value equalities.

## 5. Exact replay, counts and separation from exploratory discovery

The discovery used numerical LP and a metric-family trial, but no numerical solver appears in the verifier or is needed to trust the result. The final compact file stores only the walls used by the exact bound or root dual certificates and only their 24 associated requests. Endpoint numbers in unused bounds are only tangent locations; code verifies every actual secant interval and direct-bound dependency, and does not silently treat unused endpoints as proved. All arithmetic is rational/integer.

Run python3 verify.py with assertions enabled and the standard library. It independently rebuilds:
- 1820 rank-four direction tests, 560 rank-three null supports, 548 distinct generator columns;
- the exhibited actual positive zonoid norm reciprocal vector;
- 384 requested strict cap scores and 512 strict signed singleton scores;
- all 26 true directed wall relations;
- exact certificates of 15 needed reciprocal interval bounds, using 123 wall weights and 8220 direct generator comparisons;
- the final 24-row rational dual, zero coefficients on all 10 symmetric evaluation coordinates, strictly positive RHS and 548 strictly negative generator residuals.

The two independent native runs are byte-identical. The original larger actual Z-cap catalogue contained 151 triples; this larger numerical discovery count is not needed for the theorem and not claimed as a verified exhaustive count in this packet. The actual supplied 24-triple family is enough for the exact contradiction. No minimal-number-of-requests or minimal-stock-size claim is made. Restricting the full direction stock changes the exclusion problem. This explicitly fills the previously open distinction between a nonmetric reciprocal parameter and a genuine strictly realizable request family lying outside the true shared SPD model.
