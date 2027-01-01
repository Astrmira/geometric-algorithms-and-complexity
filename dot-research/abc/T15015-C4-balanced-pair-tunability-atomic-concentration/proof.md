# Tunable two-arc SPD thresholds and balanced-conic concentration of near-extremal oval stocks

## 1. Statements

Let Γ be a C⁴ strictly convex closed curve with everywhere positive Euclidean curvature, and let E(P) be the complete strict ordinary ellipse pair-palette optimum for finite stocks P on Γ, as in the preceding global 1/8 theorem. Parameterize Γ in its oriented equiaffine arclength s (after fixing an orientation/area convention), with affine unit tangent T_p=P_s(s_p). Define the closed symmetric balanced relation B⊂Γ×Γ by
(p,q)∈B iff det(q−p,T_p+T_q)=0.
It includes the diagonal, and is invariant under invertible affine coordinate changes (up to orientation choice). For distinct centers, balance is exactly equality of the two local second derivative magnitudes in normalized chord coordinates, as proved below.

**Theorem A (exact local tunable additive order).** Fix any distinct *unbalanced* pair p,q and an integer k≥1. There exist arbitrarily small product neighborhoods of these centers such that any two disjoint contiguous endpoint groups of size ≤k, each padded by two immediate or virtual guards, lying in these neighborhoods have the following property. Some actual SPD metric slice with a tunable positive scalar A produces an exact parameter-window grid for their cross pair requests whose complete order of distinct grid endpoint values is identical to that of a physical additive half-neighbor window model on two strictly increasing rescaled local patterns. This applies to the full actual stock on Γ, not just to the padded groups, and uniformly over all local gap ratios. Hence for core sizes m,n≤k the cross requests need at most
[(m+1)(n+1)−(m−1)(n−1)/25]/4
metrics. There is no claim that the positive local coordinate scales can be chosen coherently across all different center pairs. That is why this bound is the prior worst-pair additive upper rather than an assertion of the exact global mixture coefficient C.

**Theorem B (mass-distribution bound).** Given stocks P_N with N→∞ and weakly converging empirical probability measures μ on Γ,
limsup E(P_N)/N² ≤ 3/25 + (μ⊗μ)(B)/200.
This is a uniform bound over arbitrary stock shapes given the limit measure, not just a probabilistic assertion. It uses the preceding global rank-one window lemma for balanced or near-balanced center pairs.

**Theorem C (balanced rigidity).** A pairwise-balanced finite substock of at least five points on Γ lies on one nondegenerate conic, whose tangent at every such point is exactly the tangent of Γ there. If Γ is real-analytic and not an ellipse, each balanced fiber B_p={q:(p,q)∈B} is finite, uniformly bounded by a constant D_Γ. Therefore for every nonatomic weak limiting measure μ on a nonellipse analytic Γ the upper bound of Theorem B is 3/25. More generally, if all atoms of μ have weight ≤ε, its upper is at most 3/25+D_Γ ε/200. If a stock sequence has E(P_N)/N²→1/8, then every weak subsequential limit is supported on a finite pairwise-balanced atomic clique. A support of five or more atoms necessarily lies on a single tangent-matched conic; the support size is Γ-uniformly bounded. This is a concentration obstruction, not proof that such sequences attain 1/8. The exact global common coefficient C conjecture remains open.

## 2. Chord coordinates and the continuous double-contact family

For distinct p,q choose affine coordinates p=(0,0), q=(1,0) with increasing local oriented coordinates a=−y at p and b=y at q. Write P(a)=(X(a),−a), Q(b)=(Y(b),b), as in the prior global rank-one theorem. Let
p_1=X'(0), p_2=X''(0), q_1=Y'(0), q_2=Y''(0).
Both p_2>0 and q_2<0 by positive Euclidean curvature and orientation.

For metric shape with horizontal coefficient A>0, vertical coefficient 1 and off-diagonal B, the continuous double-contact form
F_A(x,y)=A x²+2B_0 xy+y²−A x−A p_1 y,
B_0=A(p_1−q_1)/2
vanishes and is tangent to the curve at p and q. Indeed its affine-in-x coefficient is forced by equal zero at (0,0),(1,0); its p derivative forces the indicated affine-in-y coefficient; the q derivative then gives B_0. At the two contacts its respective oriented-coordinate second derivatives are
H_p(A)=2+A(2p_1 q_1−p_2),    H_q(A)=2+A(2p_1 q_1+q_2).     (1)
This follows by the quadratic Hessian term along tangents (p_1,−1),(q_1,1) and the first-gradient term on the second derivatives (p_2,0),(q_2,0).

For sufficiently small A, the shape is SPD (A>B_0²) and these local second derivatives are strictly positive. Fix larger graph neighborhoods of p,q where both corresponding second derivatives of F_A stay uniformly positive for all small A, by continuity from y². Outside these neighborhoods, y² is bounded away from zero since the chord intersects Γ only at p,q; the F_A perturbation is small there. Thus F_A is strictly positive on Γ except for the exact two tangencies. Fix a compact interval 0<A_0<A_1 sufficiently small so all these strict properties, including SPD interior status, hold uniformly. We will tune A inside this same interval, not send A to an uncontrolled singular parameter.

## 3. Smooth exact threshold with adjustable local weights

Consider four local nodes P(a),P(a'),Q(b),Q(b') with a<a',b<b'. The two crossing diagonals are the first and third points, versus the second and fourth. For fixed A and variable B=B_0−z, compare their lifted quadratic heights. The four-row determinant with columns (1,x,y,G), where G=A x²+2Bxy+y², is affine in B. Divide by the two positive differences (a'−a)(b'−b) using within-arc row divided differences. This produces a C¹ function of the four local nodes and B, including arbitrary within-arc coalescence, since X,Y are C² and first divided differences extend C¹. Subtracting the affine part of F_A from G does not change this determinant.

At all local nodes zero, the transformed rows, using height F_A+2(B−B_0)xy, become
(1,0,0,0),
(0,p_1,−1,0),
(1,1,0,0),
(0,q_1,1,2(B−B_0)).
Their determinant is exactly 2(B−B_0). Its derivative in B is therefore nonzero uniformly over fixed A. Its derivatives in the a and a' nodes, evaluated at all zero and B=B_0, both equal H_p(A)/2, and in b,b' both H_q(A)/2. To see this directly, at B=B_0 the height and first tangent derivatives at each center vanish. All matrix derivative terms from geometric columns multiply a zero height column. The divided-difference height row on the p side has each node derivative H_p/2 (by the first divided-difference integral formula), and on q side H_q/2; their determinant cofactors are both +1 in the displayed rows.

There is consequently a unique nearby exact threshold Z_A(a,a',b,b') in z for each four-set, C¹ in all nodes, continuously in A. At the origins Z_A=0 and its two derivatives in a,a' equal
α_A=H_p(A)/4,
its two derivatives in b,b' equal
β_A=H_q(A)/4.                                 (2)
This follows by implicit differentiation using ∂/∂z=−2. These weights are bounded strictly positively over our compact A interval. Shrinking local neighborhoods ensures that all four node derivatives remain positive and uniformly as close to the weights (2) as desired, for every A in the interval. This is a gap-free statement, including colliding parameters.

The sign of the determinant is positive for strict support of the first diagonal (on the four points), by the same four-point affine interpolation and chord-ratio sign calculation as in the prior global theorem. The determinant strictly decreases with z in the local neighborhood. Therefore the threshold exactly gives opposite crossing inequalities z<Z_A for the first diagonal, z>Z_A for the second. There is no approximation in those inequalities.

For selected endpoints P(a),Q(b) with respective two guards on each side, let the two crossing threshold bounds be
(Z_A(a^-,a,b^-,b), Z_A(a,a^+,b,b^+)).
They are strictly ordered by node monotonicity. We verify true support for the whole stock for any z between them, not just crossing feasibility. Use the exact ratio test of the previous global theorem, substituting the height G after the fixed affine subtraction from F_A; this shifts all ratios by a constant but leaves inequalities unchanged. In each arc use its vertical coordinate y. On fixed A the local baseline F_A has zero first derivative at its center and positive second derivative H_p or H_q. The nearby exact height G minus baseline affine part thus has size O(δ²) at selected endpoints, derivative O(δ), since |B−B_0|=|z|=O(δ) by the C¹ threshold. The same-arc ratio derivative formula in the prior theorem (divide both chord residuals by y−y_0 via integrals of first derivatives) now tends to H_p/2 or H_q/2, uniformly over A and coalescing parameters. In detail the chord y slope tends to zero, the chord interpolant adjusted-height slope tends to zero, the ratio denominator tends to one, and the numerator derivative integral of the second derivative tends to H_p/2 or H_q/2. Hence each same-arc positive-denominator guard ratio strictly exceeds its negative-side counterpart. The two cross comparisons from the exact threshold determine the other two needed inequalities. All four therefore admit a common affine correction. Its difference from the baseline F_A is small uniformly (choose c correction of order δ from the ratios, and fit the linear-in-x and constant terms from the well-separated selected endpoints). Strict local convexity in y on the larger fixed arcs persists, giving positivity beyond the immediate or virtual guards; away from those arcs, the baseline F_A has uniform positive margin, so all other true stock sites are positive as well. Actual metric Q is SPD by its uniform A interval interior margin and small z.

Thus all cross-group requests genuinely have the displayed open parameter windows on each chosen A-slice. Each is a sufficient full-stock support window; for our upper bound no assertion is needed about extra feasible metric values outside the window.

## 4. Tune A to achieve the exact weighted additive endpoint order

The weight ratio R(A)=α_A/β_A is a ratio of two positive affine functions of A. By (1) it is nonconstant, hence strictly monotone on our A interval, precisely when p_2+q_2≠0. This is the unbalanced case.

Fix padded group sequences a_0<...<a_{m+1} and b_0<...<b_{n+1}, m,n≤k. The actual threshold grid is S_ij(A)=Z_A(a_i,a_{i+1},b_j,b_{j+1}) for 0≤i≤m,0≤j≤n. Compare it with the weighted additive grid
L_ij(A)=α_A(a_i+a_{i+1})+β_A(b_j+b_{j+1}).
Uniform closeness of all four first derivatives to (2) implies, for any two grid corners,
|S_ij−S_i'j'−(L_ij−L_i'j')|
≤ε[|a_i−a_i'|+|a_{i+1}−a_{i'+1}|+|b_j−b_j'|+|b_{j+1}−b_{j'+1}|].
This follows by integration along the segment of four local node parameters, which stays in our small product neighborhood; both endpoint pair orders are respected along it. Because each sequence is ordered and the indices shift together, the bracket is exactly |Δa|+|Δb|, where Δa=(a_i+a_{i+1})−(a_i'+a_{i'+1}) and likewise Δb. This identity is why arbitrary internal gap ratios cause no failure.

For same-sign Δa,Δb or if either one is zero, the additive difference has absolute value at least min(α_A,β_A)(|Δa|+|Δb|). Otherwise it can be small only if R(A) is close to the positive cancellation ratio r=−Δb/Δa. There are at most N=((k+1)²)² such ratios for the finite endpoint comparisons. The interval of available R(A) has a fixed positive length. Choose one R-value in it separated from all these potential ratios in normalized distance: for ratios r in a bounded neighborhood of the available positive compact interval, exclude subintervals of total length less than half the available length by choosing a common small separation depending only on N and the interval. Ratios outside a sufficiently large or small neighborhood already satisfy |R−r|/(1+r) bounded below. More explicitly, with R in [r_min,r_max], r≥2r_max+1 automatically gives |R−r|/(1+r)≥1/2; for remaining r, choose distance to each at least length/(4(N+1)), divided by 2r_max+2. Thus there is some A and some constant c>0 independent of the actual gaps so all mixed comparisons obey
|α_AΔa+β_AΔb|≥ c(|Δa|+|Δb|).
Choose the product neighborhoods small enough that ε<c and the same-sign bound also dominates. Then *every* distinct pair of actual grid endpoint values has exactly the same strict order as the additive grid (there are no accidental equalities; structural repeated endpoint labels remain identical). This proves the promised exact weighted additive grid equivalence. It does not assume the stock is generic, nor any lower gap bound; tuning A can depend on the stock.

The real intervals (S_{i−1,j−1},S_ij) therefore have exactly the same disjointness and transversal optimum as the physical additive half-neighbor windows on increasing rescaled patterns α_A a and β_A b. Invoke the previous sharp-refined additive run-square upper
4b≤(m+1)(n+1)−(m−1)(n−1)/25.
Each hit is a true common SPD support metric for all requests it covers by §3. This proves Theorem A.

## 5. Balance and concentration: why the exceptional centers are geometric

At p,q in oriented chord coordinates use equiaffine arclength with det(P_s,P_ss)=1. The derivative of the local a with respect to s is positive, and the identity for reparameterization gives a_s³ det(P_a,P_aa)=1. Here det(P_a,P_aa)=p_2. Similarly b_s³ det(Q_b,Q_bb)=1 with det(Q_b,Q_bb)=−q_2. Thus
p_2+q_2=0  iff  a_s=b_s.
But the vertical components of the two affine unit tangents are −a_s and b_s. Their sum has zero vertical component exactly when it is parallel to the horizontal chord, i.e. det(q−p,T_p+T_q)=0. Changing affine coordinate conventions for area rescales both affine-arclength tangents by the same factor, so the condition is coordinate invariant. This establishes the balanced equivalence used in Theorem A.

Now fix some k and η>0, and let B_η be the closed set where |det(q−p,T_p+T_q)|≤η. Outside this set all center pairs are unbalanced and distinct; that region's closure bounded away from zero is compact. Choose a finite collection of safe tuned-ratio product neighborhoods (Theorem A) covering center pairs with absolute balance determinant ≥η, with a Lebesgue-small-arc threshold for these neighborhoods. Use also the finite product cover from the preceding global rank-one theorem for every center pair regardless of balance.

Partition the N-stock into consecutive size-k cores as in that theorem; pad them with near virtual guards. Broad cores relative to the fixed safe-arc threshold number O_{Γ,k,η}(1), since the sum of disjoint core spans is at most the curve length. Their incident requests, residual sites, and within-core requests cost O_{Γ,k,η}(Nk) individual metrics. Every good core pair with representative center pair outside B_η admits the tuned additive upper of §4, because its product of padded arcs fits one safe tuned patch; the remaining good core pairs admit the prior monotone-rank-one upper (k+1)²/4. The compactness constants may depend on k,η, but k,η are held fixed while N grows.

Choose one representative site per core. Their equally weighted empirical measure converges weakly to the same μ as the original stocks: for any uniform-continuous test function, all but O(1) cores have arbitrarily small span as N→∞ with fixed k (the threshold may be chosen arbitrarily small), and the residual and broad-core contributions are negligible. Product empirical measures then converge to μ⊗μ. Since B_η is closed, the limsup fraction of ordered representative core pairs in B_η is at most (μ⊗μ)(B_η) by the closed-set weak convergence bound; the diagonal and omitted cores have negligible pair fraction as N→∞. Converting ordered core pairs back to unordered ones gives
limsup E(P_N)/N²
≤ (k+1)²/(8k²)
  − [(k−1)²/(200k²)] [1−(μ⊗μ)(B_η)].
First take k→∞ and then η↓0; B_η decreases to B and finite measure continuity from above applies. This proves
limsup E(P_N)/N²≤3/25+(μ⊗μ)(B)/200.
No equidistribution or nonatomicity was needed for this quantitative upper.

## 6. Rigidity of all balanced cliques

Take any finitely many pairwise-balanced sites P_i with their actual nonzero oriented affine tangent vectors T_i. Let r_i=det(P_i,T_i) and define three-vectors
v_i=(1,x_i,y_i),   w_i=(−r_i,J T_i),
where J=[[0,1],[-1,0]] so P_jᵀ J T_i=det(P_j,T_i).
Expanding the balanced relation gives
v_jᵀ w_i=v_iᵀ w_j,     v_iᵀ w_i=0.
Any three sites on a strictly convex oval are noncollinear, so their v_i are independent. Define a linear map M on their basis by M v_i=w_i. The pairing identity implies M is symmetric (its bilinear form is symmetric on a basis). For any further site, its w_i−M v_i is perpendicular to all three basis vectors by the same pair identities, so w_i=M v_i. Thus all sites satisfy the same homogeneous quadratic conic equation
(1,x,y) M (1,x,y)ᵀ=0.
The matrix is nonzero because T_i≠0, and the conic's gradient at the sites is exactly 2 J T_i. If there are at least five sites, a degenerate conic (at most two lines, or lower-dimensional real locus) cannot contain them because no three are collinear. Hence it is a nondegenerate conic with exactly the asserted tangent directions. The argument extends to arbitrary infinite pairwise-balanced sets by fixing the same three basis sites.

This includes examples of circle, parabola, and hyperbola stocks with their consistently scaled affine tangents, as exact rational controls below verify.

## 7. A nonellipse analytic oval has uniformly finite balanced fibers

Assume Γ real-analytic and not an ellipse. Its equiaffine arclength coordinate and tangent are real-analytic due positive curvature, so the balanced determinant is real-analytic in each point parameter. Fix p. We first prove its fiber cannot be identically balanced as a function of q.

Choose area-preserving affine coordinates with p at origin and T_p=(1,0), with inward y>0 throughout Γ except p (strict tangent support). If the fiber were identically balanced, write r(s)=q(s)−p. Then for every q≠p,
r_s+T_p=λ(s) r
for a smooth scalar λ, since r≠0. The affine-arclength determinant identity det(r_s,r_ss)=1, differentiated using the displayed equation, gives
1=λ' det(r,T_p)=−λ' y,
so λ'=−1/y. As y_s=λ y, we get λ''=−λ λ'. Hence (2λ'+λ²)'=0 on the curve minus p, a connected interval. Differentiating r_s twice then gives
r_sss=(2λ'+λ²) r_s,
i.e. constant equiaffine curvature on that interval, extending constantly across p by smoothness. A closed nondegenerate curve with constant equiaffine curvature is an ellipse: for its periodic affine tangent T, the equation T_ss=−K T with constant K has no nonconstant periodic solution if K≤0; if K>0, integration of its sinusoidal solutions gives an ellipse (det(T,T_s)=1 ensures nondegenerate axes). This contradicts assumption.

Therefore for each p its analytic balanced fiber function is nonzero and has only finitely many zeros on the compact parameter circle. The number is uniformly bounded in p. Indeed the functions f_p(q)=det(q−p,T_p+T_q) depend continuously on p in every C^j norm (their q-dependence lies in the finite-dimensional span of 1,q_x,q_y,T_{q,x},T_{q,y},det(q,T_q)). For any fixed nonzero analytic f_p, each of its finitely many zeros has finite multiplicity. Surround them by small intervals where some derivative of order m corresponding to that zero is bounded away from zero; on the remaining compact complement f_p is bounded away from zero. All these bounds hold for nearby p' by C^m continuity, so repeated Rolle bounds the number of zeros in those intervals uniformly. Compactness of the p-parameter gives a finite subcover of such local zero-count bounds, hence one D_Γ.

If μ is any nonatomic probability, μ(B_p)=0 for every p by finiteness, thus (μ⊗μ)(B)=0 by Fubini. More generally if every atom has weight ≤ε, any B_p has measure ≤D_Γ ε, giving the stated mass bound. This proves Theorem C's distribution consequences for arbitrary nonatomic measures, not just absolutely continuous ones.

Finally if E(P_N)/N²→1/8, Theorem B forces every weak subsequential μ to have (μ⊗μ)(B)=1; otherwise its upper is strictly smaller. As B is closed, every two points in supp μ must be balanced: nonbalance would give two open neighborhoods of positive μ mass whose product is in the complement, contradiction. The support is contained in one finite balanced fiber, hence has size ≤D_Γ, and if it contains at least five points, §6 gives the common tangent-matched conic. This is an exact extremal concentration obstruction. It leaves open how much palette cost can occur inside such concentrated multiple-contact clusters, so it does not establish the global equality to C.

## 8. Exact controls

The rational radial test oval from the preceding global upper is reused (r(θ)=1+cos(3θ)/100, uniform positive curvature). The standard-library checker computes actual rational local tangent/second derivative chord-chart values by differentiating its rational stereographic map, checks nonbalance and exact distinct weight ratios at two A values, evaluates the true four-point interpolation variance lines, and tunes A to a rational slice with exact equality of actual-vs-additive grid threshold ordering. Four literal full stocks verify 2,751 grid-order comparisons, all 105 requested cross pairs by a total of 24 true SPD metrics and 2,050 full-stock outside tests. One deliberately resonant input rejects the first A candidate because its actual endpoint order differs from the additive order, then succeeds with A=257/51200 instead of 1/200. Another has extremely uneven rational local gaps. Thus tuning is not merely asserted on tests all already additive at the first slice. No floating-point arithmetic is used.

Separately, rational seven-site circle, parabola and hyperbola stocks with consistently scaled affine unit tangent vectors verify 63 exact balanced pairs and the common symmetric conic matrix with its actual tangent covectors. These reproduce the algebraic rigidity mechanism; the proof covers arbitrary finite or infinite balanced cliques. No external priority claim and no full arbitrary-oval exact coefficient claim.
