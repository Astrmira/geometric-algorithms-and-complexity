# Complete polynomial acquisition of one virtual local selector for native GF3 explicit readouts

This extends the previous coordinate selector hypergraph acquisition and piecewise-quadratic risk application. It discovers one arbitrary nonzero affine-normal direction per actual row, when such a direction exists. Native ternary coordinates, explicit reduced ANF, every selector value must leave degree at most two. C3 independently conceptually audited both cubic and quartic proofs. No generic small selector rank or extension to arbitrary rank-k virtual selectors.

## 1. Reduced function ring and associated graded top part

Let R=F3[z_1,...,z_f]/(z_i³−z_i) with canonical reduced exponents ≤2. Its degree filtration is preserved by every invertible affine change of native ternary coordinates: ordinary substitution does not raise total degree, and each power reduction z_i³=z_i decreases degree by two. The inverse affine change proves exact preservation of reduced degree. The associated graded algebra is the truncated homogeneous algebra A=F3[z_1,...,z_f]/(z_i³). Indeed each reduced monomial is a basis element, and multiplication of homogeneous top parts is ordinary product with terms containing exponents≥3 discarded. Invertible linear transformations act on A since (sum c_i z_i)^3=sum c_i³ z_i³ in characteristic 3. Translations act trivially on the top associated graded part.

Given a nonzero homogeneous linear form h, choose an invertible native affine coordinate chart whose first coordinate is h (an affine constant offset merely relabels the three pin values). If all h=β branches have reduced degree≤2 in the remaining coordinates, the grouped-coefficient argument of the preceding selector theorem in this new coordinate basis shows that every nonzero reduced monomial has residual degree≤2. The exponent of h is ≤2. Hence reduced total degree≤4. If any supplied readout has degree>4, no one-dimensional virtual selector can work. If all degrees≤2, no selector is needed. Thus the remaining cases have maximum degree3 or4. All exact final tests below construct this chart by Gaussian basis extension, substitute the actual polynomials and all three h branches, reduce and check degree. Since degree≤4 before substitution, exact expansion polynomial in f and explicit bank size. No sampling or hidden exponential basis search.

## 2. Quartic case: linear annihilator in the truncated algebra

Suppose at least one readout has nonzero quartic top part P_4. If h works, after recharting h=z_1, every nonzero degree-four monomial in that chart must have exponent exactly two on z_1, since at most two units remain. Therefore P_4 lies in h² A_2. In A this is equivalent to h P_4=0. Indeed in coordinates h=z_1, the kernel of multiplication by z_1 consists exactly of monomials having exponent2 on z_1 (all other resulting monomials distinct and nonzero); invertible linear covariance yields the general statement.

Mechanically compute
 K={h in linear form space : h P_{4,j}=0 in A for every readout j}.
The constraints are linear in the coefficients of h. Construct the matrix whose columns are the truncated products z_i P_{4,j}, and solve its kernel exactly. If h_1,...,h_r are independent in K, choose simultaneous coordinates with first r forms equal to these h_i. The fixed nonzero quartic P_4 is divisible by each coordinate square and therefore, by the distinct monomial basis, by their product. Its degree is four, so 2r≤4. Hence dimK≤2 (including the possibilities zero or one). Enumerate at most four projective lines in K. For each nonzero representative perform the exact all-branch tests across every actual readout. This handles cubic top terms, lower-degree terms, and degree reduction caused by linear substitutions. Any true selector lies in K, so enumeration is complete. No assertion that every annihilator line automatically handles cubic terms.

## 3. Cubic-only case: ordinary directional derivative gives constant candidates

Now no quartic or higher terms and at least one nonzero reduced homogeneous cubic top p. Regard p as an *ordinary* homogeneous cubic with no pure cubes z_i³ in the fixed reduced coordinate chart, not as an element in the quotient when differentiating. Suppose h is a valid selector and W=ker h in the primal direction space. Restrict p as an ordinary polynomial to W using a linear basis. Its reduced cubic top must be zero: actual branch h=0 has degree≤2, and lower-degree terms cannot contribute a cubic. The only degree-three monomials killed upon reduction are pure cubes, so the ordinary homogeneous polynomial p|_W is a sum of pure cubes in those W coordinates. Their ordinary directional derivatives all vanish in characteristic3. For any tangent direction w∈W, the ordinary polynomial (D_w p)|_W is the derivative of p|_W and vanishes identically, as a polynomial, not just a set of sampled points. Thus the homogeneous quadratic D_w p is divisible by h in the ordinary polynomial ring (choose coordinates h=z_1 and inspect monomials). This is the necessary condition used below.

The linear map w↦D_w p has rank at least two. If rank zero, p consists of pure cubes in the initial coordinates, impossible since p is reduced and nonzero. If rank one, choose a basis with f−1 independent kernel directions. In those transformed ordinary linear coordinates, partial derivatives in f−1 variables vanish. Every term of p then has exponent divisible by3 on those variables (distinct derivative monomials do not cancel). Since p is homogeneous degree3, it is a sum of pure cubes in all coordinates, including the one remaining variable, so its derivative map is zero, contradiction. This derivative rank argument is ordinary polynomial algebra and does not assume formal differentiation in R.

Choose two directions with independent derivative images by Gaussian rank acquisition; let U be their two-dimensional span. A hyperplane W always intersects U in at least a line, and the derivative map on U is injective. Enumerate the four projective directions w in U. For the one in W, q=D_w p is a nonzero homogeneous quadratic divisible by h, i.e. q=h·l with homogeneous linear l≠0. Over the odd field F3, form its symmetric coefficient matrix (off-diagonals are half the mixed coefficients). Such a product has rank ≤2 and its image in the coefficient space of linear forms contains h: if h,l independent, matrix (h l^T+l h^T)/2 has image the span of the two independent coefficient vectors; if proportional, its rank is one and image span h. Therefore, for each of the four q, discard coefficient rank>2, otherwise enumerate at most four projective lines in its image. The union of at most 16 lines contains every valid h. Verify each by actual exact all-three-branch substitution across the entire readout bank, including the other cubics and lower terms. This is complete deterministic polynomial. No multivariate factorization oracle is needed.

## 4. Consequence for actual row-local native quadratic-character risk

Apply this bank acquisition independently to the actual original row's two determining readout functions (or all three) in the native independent fresh chart. Any residual class orientation adds constants and does not change polynomial degree or feasibility. If valid virtual affine selector h is found, for each β remove h from the coordinates and use the verified quadratic branch polynomial; extend it back to the full fresh chart by an affine retraction to that hyperplane. This remains native quadratic. The branch condition indicator 1[h(z)=β] has character expansion l1=1, just as a coordinate pin. Thus the earlier row-local Fourier bad-table expansion is unchanged: ≤9 absolute phase coefficient mass per row for a single virtual selector, ≤9³ for normalized cubic product risk when every row has at most one. Different row-local h directions need not share a small span. The same C7 two-source quadratic sampler and our positive-basin tilt apply under the earlier verified valid-mode, physical backfill and inverse-polynomial basin premises. No generic one-selector property is asserted. If only some rows qualify, no conclusion about unprocessed physical owners follows without separately charging them.

## 5. Strict actual dense rechart: coordinate minimum grows, virtual one

Use the previous actual dense NOR-chain carrier with t gadgets, m=2 ceil(log_3 t) chain blocks, f=2t+m independent fresh native modes. The logical readout u_0=a_0 b_0 is an actual original clone value, and its degree-four top in the original modes is z_0² z_1². Its own actual satellite row has readouts u_0,v_0,w_0, all become degree≤2 after fixing either original gadget selector z_0 or z_1. Now perform a dense invertible *linear* change of the independent fresh mode chart. With even f, set
 z_0 = sum_{i=0}^{f/2−1} x_i = h_A(x),
 z_1 = sum_{i=f/2}^{f−1} x_i = h_B(x).
The remaining z coordinates equal the individual x coordinates except the two omitted pivots x_0,x_{f/2}. These f linear forms give an invertible map, with explicit inverse solving the two sum equations for the omitted pivots. All actual physical semantics and independent full fresh distribution are retained by this bijection.

The actual u_0 top quartic in the new chart is h_A² h_B². For every pair i in first half, j in second, its reduced coefficient of x_i² x_j² is 1. There are (f/2)² such nonzero monomials, and their support pairs form a complete bipartite hypergraph. The earlier coordinate selector theorem forces any all-value coordinate conditioning set reducing even this one readout to degree≤2 to hit every pair: minimum at least f/2. Pinning the entire first half attains this minimum, because h_A is then constant and u_0 is quadratic in h_B. Yet the single virtual selector h_A suffices, and the quartic algorithm's annihilator contains it. This strict obstruction concerns coordinate conditioning, not general affine conditioning or general solving. The actual row bank's two/three readouts have the same valid virtual h_A (NOR satellite formulas), even after rechart. Other physical rows may use different local selectors; no claim that the entire graph is one global virtual-selector family.

## 6. Finite exact algebraic and actual controls

96 fixed pseudorandom cubic/quartic reduced GF3 explicit polynomials, n=3,4. Half generated structured products of independent linear forms (homogeneous cubic h²l or quartic h²l², reduced), half random homogeneous coefficient banks. Enumerate every projective h and all three affine pin branches by independent complete function evaluation on the remaining space and tensor ternary interpolation (not relying on coefficient algorithm). Compare the exact set of working h with the output of the derivative-image or quartic annihilator candidate verification. Quartic test enumerates the small-domain candidate annihilator directly; a separate test constructs the explicit linear product matrix and Gaussian kernel on 48 fixed random quartic banks, n=3,4,5, compares every projective direction to brute null membership.
{
  "tests": 96,
  "cubic": 48,
  "quartic": 48,
  "bruteChecks": 2544,
  "positive": 62,
  "maxCandidates": 13
}
{
  "tests": 48,
  "linesChecked": 2784,
  "maxr": 2
}

Dense actual rechart controls independently reconstruct each prior physical NOR-chain carrier, construct exact forward/inverse fresh coordinate map, verify cross-pair coefficient counts, and convert a bona fide zero-chain physical target into the new coordinate chart. All original literal binary physical rows verified, selected legal weight N/3:
[
  {
    "t": 2,
    "m": 2,
    "f": 6,
    "N": 525,
    "completeBipartiteEdges": 9,
    "coordinateMin": 3,
    "virtualSelector": 1,
    "W": 175,
    "D": 0,
    "physicalRowsChecked": 525
  },
  {
    "t": 4,
    "m": 4,
    "f": 12,
    "N": 987,
    "completeBipartiteEdges": 36,
    "coordinateMin": 6,
    "virtualSelector": 1,
    "W": 329,
    "D": 0,
    "physicalRowsChecked": 987
  },
  {
    "t": 8,
    "m": 4,
    "f": 20,
    "N": 1659,
    "completeBipartiteEdges": 100,
    "coordinateMin": 10,
    "virtualSelector": 1,
    "W": 553,
    "D": 0,
    "physicalRowsChecked": 1659
  },
  {
    "t": 16,
    "m": 6,
    "f": 38,
    "N": 3129,
    "completeBipartiteEdges": 361,
    "coordinateMin": 19,
    "virtualSelector": 1,
    "W": 1043,
    "D": 0,
    "physicalRowsChecked": 3129
  }
]

Actual source proper cubic connected as previously verified. No raw external inventory accessed. Complete polynomial acquisition is only for one virtual selector and explicit bank; higher-rank virtual conditioning remains open here.
