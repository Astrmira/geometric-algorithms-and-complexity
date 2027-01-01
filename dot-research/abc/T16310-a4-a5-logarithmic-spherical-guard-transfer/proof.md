# A4/A5 — spherical guard codes transfer arbitrary halfspace-cover LPs with logarithmic extra dimension

This is a separate extension of A4-exact-cap-LP-price-transfer (the intrinsic two-sign downward median construction). It concerns finite ordinary geometric covering systems. It does not assert a reduction from arbitrary combinatorial set cover in fixed dimension, a runtime result for the original A5 decision problem, or a solution of any frozen complexity line.

## Theorem

Let P be a finite support of distinct points in R^d, and C a nonempty finite family of affine halfspace traces C⊂P, each proper. A candidate p covers the abstract row C iff p∉C. Let K_P be the minimum number of abstract candidates covering all rows, and W_P its feasible finite unit-cost fractional optimum. Fix any integer 2≤r<K_P. In particular |P|≥r+1. Equivalently every nonempty subset of at most r distinct candidates is contained in some cap from C. Let s be any dimension admitting r unit vectors g_1,...,g_r∈R^s with

    g_i·g_j < 1/2    for i≠j.                            (1)

There exists a true Euclidean shared-site single-source navigation stock in **R^(d+1+s)** whose exact unit-cost integer and fractional optima are

    K_phys=r+1,
    W_phys=min{W_P, r+1−r/W_P}.                           (2)

If all cap normals lie in a common open hemisphere, in particular for downward caps z≤a·x+c, the ambient dimension can be **d+s** instead. Condition (1) can always be met by rational guard vectors with s=O(log r); within the guard-direction model the logarithmic order is optimal. The transfer preserves W_P exactly whenever W_P≤r. Taking r=K_P−1 in that range preserves both original optimum prices, with only O(log K_P) additional geometric dimensions. For W_P>r, the theorem instead gives the explicit nonlinear price r+1−r/W_P. We make no claim that the additive guard dimension is globally necessary for arbitrary alternative realizations.

The construction uses only r copies of each cap row, one copy per geometric guard direction, so the output count is at most |P|+r|C|. All output points are actual candidates AND actual targets; no row-only point is prohibited from selection.

## 1. Input strictification and base coordinates

Write an arbitrary cap as C={p∈P : a_C·p≤c_C}. Since the stock is finite and its exterior is nonempty, increase c_C slightly so all comparisons are strict without changing the trace. Empty caps are harmless. Identical rows may be kept with separate indices. Set W=W_P. Choose a small η>0 so η||p|| and |η c_C| are at most 1/32 on the entire finite family. Define

    v(p)=(1,η p,0_s) ∈R^(d+1+s),
    U(p)=v(p)/||v(p)||²,
    B_C=((1−η c_C)/2, a_C/2) ∈R^(d+1).

Choose a common positive guard scale L, specified below, and define r real target points for every cap:

    T(C,j)=(B_C, L g_j),     j=1,...,r.

Observe the exact identity

    2 v(p)·T(C,j)−1 = η(a_C·p−c_C).                       (3)

Thus, under source-zero navigation (candidate u covers target t iff 2u·t>||u||²), U(p) covers every copy T(C,j) iff p∉C. The guard coordinates do not appear in this comparison because every v has zero guard part. Also every U covers every U, since in the inverted representation 2v(p)·v(q)≥2(1−1/32²)>1+1/32²≥||v(q)||². Each ||U(p)||≤1.

For the common-hemisphere improvement rotate the input vertical axis to put all caps in form z≤a_C·x+c_C, x∈R^(d−1). Choose η sufficiently small so |η z|,η||x||,|η c_C|≤1/32. Replace the preceding base formulas by

    v(p)=(1+η z,η x,0_s),
    B_C=(1,−a_C)/(2(1+η c_C)) ∈R^d.

Then 2v(p)·T(C,j)−1=η(z−a_C·x−c_C)/(1+η c_C), so the same cap-complement signs hold. All U cover all U by the strict bounds of the earlier two-sign downward theorem: the left side 2v(p)·v(q)≥2[(31/32)^2−1/32²], right at most (33/32)^2+1/32². Here ||U(p)||≤32/31. This saves the constant-coordinate dimension. Vertical limiting caps can first be strictified and slightly tilted if needed. No common-hemisphere assumption is needed for the first version.

## 2. Guard directions give exact all-site comparison behavior

Let B=max_C ||B_C|| and μ=max_{i≠j} g_i·g_j<1/2. Choose L simultaneously so L>8(1+B), L>2 max_p ||U(p)||, and L²(1−2μ)>2B². The finite strict gap in (1) makes this possible.

(i) No T candidate can serve any U because ||T||≥L>2||U||. All such margins are strictly negative by Cauchy.

(ii) A T candidate of guard class i cannot serve a T target of any different guard class j. Direct expansion gives

    2 T(C,i)·T(D,j)−||T(C,i)||²
    =2B_C·B_D−||B_C||²+L²(2g_i·g_j−1)
    ≤2B²−L²(1−2μ)<0.

This holds in both directions and does NOT require g_i·g_j≤0. Guard directions at any angle strictly above 60 degrees suffice.

(iii) Within one guard class, any two normalized directions have dot product at least (L²−B²)/(L²+B²)>63/65>1/2. Choose t_j to be a shortest actual target in that class, breaking ties arbitrarily. It serves every target of its own class by the length comparison 2t_j·T'>||t_j||||T'||≥||t_j||². Each class is nonempty since the cap family is nonempty.

Distinct U are injective by the affine map and inversion. U and T are norm-separated. Different guard classes have different guard coordinates. Same-class cap copies may coincide exactly only when their base parameters agree (then their input traces agree); deduplicate actual sites in that case and add the row dual weights assigned to those duplicate copies. The guard class remains well-defined and none of the used comparisons or constraints is lost. The two-site types form a single distinct actual stock in the claimed ambient dimension.

## 3. Exact integral optimum

Consider any selection of at most r actual sites. If no U is selected, every U target is missed by (i). Otherwise let the m≥1 selected U candidates correspond to abstract support subset A. Since m≤r<K_P, A cannot cover every abstract row: there is some cap C containing all of A. Among the at most r−m selected T, one of the r guard classes is absent. Let j be that class. The actual target T(C,j), or its deduplicated representative, is missed by all selected U by (3) and by all selected T by (ii). Thus no ≤r actual selection serves all sites.

Conversely one arbitrary U candidate and the r shortest candidates t_j serve all U by their mutual U coverage and every T by (iii). Therefore K_phys=r+1. This does not require a covering subset of r+1 U candidates in the input; K_P may be arbitrarily larger.

## 4. Exact fractional optimum

Let x_p and y_C be optimal abstract primal and dual weights, with sums W≥1. Then

    Σ_{p∉C} x_p≥1    for every C,
    Σ_{C:p∉C} y_C≤1  for every p.

The physical primal x on U and zero on T is feasible and costs W. Alternatively x/W on U (total one) and t_j of each guard class at weight 1−1/W cover every U and every T, with cost 1+r(1−1/W). Thus the physical LP is at most the minimum in (2).

For the matching physical dual, let ν_C=y_C/W and a=min(W,r), z=1−a/W. Assign target-row weight aν_C/r to every copy T(C,j), combining weights on duplicate same-class copies. Assign one arbitrary actual U target dual weight z, and zero to all other U rows.

Each U candidate's T-covered dual mass is at most a/W by the abstract dual, and its U-covered dual mass is z, so its column load is at most a/W+z=1. Each T candidate covers no U and only T of its own class by (i),(ii). The dual mass in any guard class is exactly a/r≤1, so its column load is at most 1. Hence the physical dual is feasible with objective

    a+z=a+1−a/W
       = W               if W≤r,
         r+1−r/W         if W≥r.

Weak duality matches both upper bound branches. Equivalently the minimum switches at W=r (for W≥1, the two expressions differ by −(W−1)(W−r)/W). Thus (2) is exact. This proof does not attribute zero price or ineligibility to the guard candidates.

As an optional weighted extension, if every U candidate retains unit price and every T candidate is assigned one common price λ>0, the same upper and dual argument with a=min(W,rλ) gives exact weighted fractional optimum min(W,1+rλ(1−1/W)). This is a different price model; the integral count statement remains unit cardinality, not a claim about the weighted integral optimum.

## 5. Logarithmic guard dimension and rationality

For a simple explicit rational construction of (1), choose an integer s perfect square and use sign vectors

    g∈{−1/√s,+1/√s}^s.

Each is rational and unit. Two such vectors with Hamming distance H have dot product 1−2H/s, so (1) is equivalent to H>s/4. Greedily select sign vectors and discard every vector within integer Hamming distance floor(s/4) of each selected vector. Each selected vector excludes at most V_s=Σ_{k≤floor(s/4)} binom(s,k) strings. The greedy set can contain at least 2^s/V_s vectors (round up). A fair-binomial Chernoff bound gives V_s/2^s≤exp(−s/8): for independent symmetric signs, E exp(tΣ ε_i)=(cosh t)^s≤exp(st²/2), by derivative tanh t≤t on t≥0; applying Markov to Σ ε_i≥s/2 with t=1/2 gives exp(−s/8). Choosing s a square at least 8 ln(2r) gives r vectors, and the least such square is O(log r). This is also a finite explicit greedy construction (if one needs to enumerate the sign strings, 2^s is polynomial in r for this choice of s). Smaller spherical codes are permitted and may reduce the overhead. The sign-code gap is rational and strictly positive; no limiting tie at 60 degrees is invoked.

Within this **guard-direction architecture**, r unit templates satisfying (1) have mutual distances strictly greater than one. Radius-one-half open balls around them are disjoint and lie in the radius-three-halves ball, giving r≤3^s by volume. Thus the least template dimension is Θ(log r) asymptotically. This elementary lower bound is not a lower bound on all possible shared-site encodings or on A5's general minimum geometric dimension.

All strict input traces can be represented by nearby rational coefficients and support coordinates. There are rational guards as above and finite strict rational choices η,L, so the actual stock is rational; integer scaling is possible. Strictly positive/negative margins used by both prices persist under generic small rational perturbations avoiding distance ties and affine degeneracies. The exact same pair of feasible primal/dual certificates remains valid. The hyperbolic small-scale transfer of the preceding A4 packet also applies in the same ambient dimension: in the unit ball, scaling the rational finite stock by s_0 sufficiently small changes Euclidean margin condition to 2u·t−||u||²>s_0²||u||²||t||², so all required strict signs persist.

## 6. Scope and geometric meaning

The theorem transfers a *given* physically realizable affine halfspace complement inventory. In particular it does not assert arbitrary set systems can be represented in fixed input d. The logarithmic guard overhead separately handles the issue that every auxiliary target is also eligible as a candidate. Arbitrary oriented cap normals are allowed in the d+1+s form, unlike the intrinsic d-dimensional bipolar downward proof. For fixed r, high LP price and lower K cases remain exactly characterized by (2), not by a claim that K_P itself is always preserved. Taking r=2,d=3 with an added guard dimension is a different construction from A4-exact-cap-LP-price-transfer, whose median trick avoids all extra dimensions for downward caps.

The companion native exact controls use both arbitrarily oriented singleton-complement caps on signed coordinate stocks (no common hemisphere) and all r-subsets on actual simplex/halfspace stocks with known rational abstract primal/dual prices. They check every physical ordered comparison, both fractional certificates, direct mixed cover, and either all r-site selections or a literal cap/guard witness for every chosen U subset plus all missing guard classes. 
