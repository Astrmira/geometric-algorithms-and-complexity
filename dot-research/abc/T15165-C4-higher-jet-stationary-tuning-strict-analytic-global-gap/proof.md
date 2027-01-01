# Higher-jet one-arc tuning: stationary sites no longer permit the 1/8 analytic-oval extremum

**Theorem A (uniform finite-core tuning).** Let Γ be a real-analytic strictly convex closed oval with positive Euclidean curvature, not an ellipse. Fix p in Γ and a positive integer K (a bound on each local padded group size). In affine graph coordinates at p normalize
  y=f(x)=x²+κ x⁴+...,
and let g be the local analytic osculating conic solution g=x²+κg² with g(0)=0. There is a finite first departure
  f(x)−g(x)=d x^r+O(x^(r+1)), d≠0, r≥5.
Write k=r−3. If r is odd, all two padded disjoint ordered site groups of size at most K in a sufficiently small two-sided neighborhood of p admit a fixed real SPD slice whose entire grid endpoint order is exactly a physical additive consecutive-neighbor sum model. If r is even the same statement holds on either closed half-arc separately, with every request endpoint interior to its padded array, arbitrarily near p. The neighborhood is uniform over *all* positive gap hierarchies, without a minimum separation assumption. All cross-pair windows give strict support against the entire original stock on Γ. In particular the width-debt bound of the preceding theorem applies.

The nonstationary special case r=5 has a simpler fixed positive interval of slices and was proved separately. The new cases include arbitrarily high finite departure and, crucially, one-sided neighborhoods of every curvature-stationary point.

**Theorem B (strict global analytic gap).** Let D_Γ be any uniform finite upper bound on the number of points in a balanced fiber
  {q∈Γ: det(q−p,T_aff(p)+T_aff(q))=0},
including p itself. Such a finite D_Γ exists for every nonellipse real-analytic positively curved oval, as proved previously. For its full physical all-SPD model on arbitrary N-point stocks,
  limsup_(N→∞) sup_{|P|=N} E(P)/N² ≤ 1/8−1/(80 D_Γ) < 1/8.
Thus the previously possible concentration on stationary balanced cliques cannot actually attain 1/8 on any fixed nonellipse analytic oval. The coefficient need not equal the conic universal constant C; cross-side r even, or off-diagonal balanced, remain separate geometric issues. Ellipses themselves have coefficient C≤1/10 by the conic theorem.

## 1. Exact osculating-conic coordinate and scalar normalization

Normalize the affine chart as in the earlier one-arc proof. Analyticity and nonellipse assumption guarantee that f−g cannot vanish to infinite order at p: otherwise the oval has an open analytic conic arc, hence the same quadratic equation holds on the whole connected analytic circle. A bounded nondegenerate strictly convex closed conic is an ellipse. The chosen κ fixes the fourth jet and all lower coefficients, so r≥5.

Introduce the analytic conic parameter τ by
  x=X(τ)=sin(2√κ τ)/(2√κ),
  g(X(τ))=(1−cos(2√κ τ))/(2κ)
if κ>0; for κ<0 interpret these as X=sinh(2√(−κ)τ)/(2√(−κ)) and g(X)=(cosh(2√(−κ)τ)−1)/(2(−κ)). For κ=0 use X=τ,g=τ². All are real analytic and X'(0)=1. Use this same parametrization of the horizontal coordinate on the actual graph, whether or not it is conic.

For four distinct x nodes write D_H for the determinant with columns (1,x,f,H), divided by their Vandermonde. It is symmetric analytic through all node collisions by the divided-difference formula. For SPD metric candidate Q=[[A,B],[B,1]], z=−2B, its crossing-wall threshold is exactly
  Z_A=(A D_{x²}+D_{f²})/D_{xf}.
Here D_{xf}→1 at the origin; it is positive in a sufficiently small neighborhood uniformly over A. The crossing determinant orientation is the same as in the previous one-arc physical window theorem. Put D=1−κA and choose a small fixed A1>0 with D bounded strictly positively for A∈[0,A1].

For the exact conic one has
  Z_A^0 = D Ψ(S),     S=τ_1+τ_2+τ_3+τ_4,
where Ψ(s)=tan(√κ s)/√κ if κ>0, tanh(√(−κ)s)/√(−κ) if κ<0, and s if κ=0. To verify the elliptic identity, on the conic x²=g−κg², so subtracting affine terms reduces the quadratic graph height to D g²−z xg. Use θ=2√κτ. Modulo the span of 1,cosθ,sinθ, this is
  D cos(2θ)/(8κ²)+z sin(2θ)/(8κ^(3/2)).
Adding an arbitrary real affine function on the conic only adds Fourier modes −1,0,1. Multiplying by u², u=e^(iθ), gives a polynomial of degree four, whose leading and constant coefficient ratio (constant/leading) is
  (D+i√κ z)/(D−i√κ z).
An affine fit to the four distinct conic points exists exactly when the four prescribed u are its roots. Their product is e^(2i√κS), so the ratio equation gives the displayed real tan formula near the origin. The converse follows because the degree-four polynomial with these roots and chosen leading coefficient has the constant coefficient required; reciprocally conjugate symmetry on the unit circle enforces real-valued Fourier coefficients in the other three modes. Alternatively the identity follows directly by taking the four-column determinants of the u² and u^−² columns. For the hyperbolic formula use u=e^(2√(−κ)τ), all positive; the corresponding leading/constant ratio is (D+√(−κ)z)/(D−√(−κ)z), yielding tanh and unrestricted real intermediate coefficients. For κ=0 the normalized determinant gives D_{x²}=0, D_{xf}=1,D_{f²}=Σx_i. Analyticity extends the formulas through repeated nodes.

Define the scalar transform of the **actual** Z_A by
  H_A(τ)=Ψ^−1(Z_A(X(τ_1),...,X(τ_4))/D).
It is analytic near zero in τ and A∈[0,A1], strictly order preserving in Z_A on a uniform scalar neighborhood. For the conic it is exactly S.

## 2. High-order symmetric expansion with uniform derivative loss

Let M=max_i|τ_i|. Put h_l(t)=the complete homogeneous symmetric polynomial of degree l in the four nodes. Since (x^r)[3]=h_(r−3)(x), the perturbation from f=g+d x^r+O(x^(r+1)) gives, in the normalized determinants,
  D_{x²}−D_{x²}^0=−d h_k(x)+O(M^(k+1)),
  D_{xf}−D_{xf}^0=O(M^(k+1)),
  D_{f²}−D_{f²}^0=O(M^(k+2)).
These orders are identities about Taylor jets of symmetric analytic functions, not only pointwise estimates. Indeed the divided-difference determinant is f[2] H[3]−f[3] H[2], the orders of the differences of f[2],f[3] are k+1,k, respectively. For H=xf they are k+2,k+1, and for H=f² they are k+3,k+2. The unperturbed xf[2], f²[3] vanish to at least order one, f²[2] to order two, while f[3] itself vanishes to order one. For H=x² the exact determinant is −f[3]. This gives the three displayed orders including all product terms. The unperturbed D_{xf}=1+O(M²), by the normalized fourth jet and divided differences. Replacing x=X(τ)=τ+O(τ³) preserves the homogeneous leading polynomial.

Since Z_A^0=O(M), taking the quotient and then the analytic scalar transform gives
  H_A=S+γ(A) h_k(τ)+R_A(τ),
  γ(A)=−d A/(1−κA).                                   (1)
The symmetric analytic remainder has the decomposition
  R_A=A R_{1,A}+R_0,
where all τ Taylor terms of R_{1,A} below degree k+1 vanish and those of R_0 below degree k+2 vanish. Indeed at A=0 the first perturbation of Z is degree k+2; the derivative of the transform along the conic has constant value 1/D and higher τ correction O(M²), so the degree-k term in (1) is exactly as displayed for all A. Subtracting the A=0 remainder and applying integral division by A gives the claimed analytic R_{1,A}, including at A=0. Compactness in A and analytic Taylor remainder bounds give constants independent of all gaps:
  |∇R_A|∞ ≤ C (A M^k+M^(k+1)),
  |Hess R_A|∞ ≤ C (A M^(k−1)+M^k).                     (2)
These estimates hold at every node tuple of sufficiently small norm. Also |γ| lies between two fixed positive constants times A for A>0, and its sign is fixed.

## 3. Matched displacement comparison for the higher homogeneous term

Here the delicate issue is arbitrary gaps much smaller than M. Suppose two distinct grid labels use adjacent-pair nodes from each of two fixed disjoint ordered groups. Let x,y be the corresponding four τ-tuples. For each group, the two coordinate increments have the same sign (or are both zero). If all increments are nonnegative, or all nonpositive, H_A and the additive score introduced below are strictly monotone coordinatewise for sufficiently small nodes, since (1),(2) give each derivative 1+o(1). Thus only the opposite-direction case matters.

Orient the comparison so the second (higher) group's two coordinates move positively and the first group's two move negatively. Let q_j≥0 be the former increments, p_i≥0 the latter magnitudes, Q=Σq_j>0, P=Σp_i>0. Along the straight path t(s)=x+s(y−x), all higher group nodes stay above all lower ones. Couple matched displacement mass by w_ij=p_i q_j/max(P,Q); the total matched mass is min(P,Q), its B-side marginal is q_j min(P,Q)/Q and A-side p_i min(P,Q)/P. The unmatched mass is exactly |ΔS|, where ΔS=Q−P.

Set
  D0=∫₀¹ Σ_ij w_ij (t_{b_j}(s)−t_{a_i}(s)) ds >0,
  M=max of absolute values among both complete endpoint tuples,
  W=M^(k−2) D0 >0.
Notice M may be much larger than particular changed gaps. We need compare all derivatives relative to W, not relative merely to M^k.

The generating function ∏(1−t_i v)^−1 gives the exact derivative identity
  ∂_b h_k−∂_a h_k=(t_b−t_a) h_(k−2)(t_1,...,t_4,t_a,t_b).
For nonnegative nodes the last homogeneous factor is bounded above by C M^(k−2) and below by max(t_a,t_b)^(k−2). If k is even the same upper bound holds for arbitrary signed nodes, and the factor is bounded below by c max(|t_a|,|t_b|)^(k−2). To see the latter, for every even integer l, h_l of six real nodes is a positive constant times the integral over the five-simplex of (Σu_i t_i)^l. This identity follows by the multinomial formula and the simplex monomial beta integrals (or polynomial integration, including l=0). For l>0 the integral is positive for every nonzero node vector because its linear form cannot vanish identically on the simplex. On the compact norm-one sphere its minimum is positive. The l=0 case is identically one. Hence the claimed bound including arbitrary signed nodes.

Likewise for p_k=Σ t_i^k, the derivative difference
  ∂_b p_k−∂_a p_k=k(t_b^(k−1)−t_a^(k−1))
is between positive constants times (t_b−t_a) max(|t_a|,|t_b|)^(k−2) both for nonnegative nodes and for arbitrary signed nodes when k is even. In the even case use the integral of the nonnegative even power x^(k−2) over the segment between a and b; upon scaling max(|a|,|b|)=1 its average has a strictly positive minimum by compactness, extended continuously when a=b with |a|=1. For nonnegative nodes this is also the elementary geometric-series identity.

It remains to compare the matched integral with the larger common W. If M is attained at a largest positive node of the B pair, write its smaller starting node b0. If b0≥M/2, every B node along the path is at least M/2 and the derivative factor lower bounds give cW immediately. If b0<M/2, the two B-node movement intervals cover [b0,M], because the initial and final tuples are adjacent pairs from the *same* ordered list, with the final index larger than the initial index. This is still true when the pair labels share a node. The interval coverage implies Σ_j∫ q_j 1_{t_bj(s)≥3M/4} ds ≥ M/4. Every A node is ≤b0<M/2 throughout because the two lists are disjoint globally ordered. On these high portions t_b−t_a≥M/4 and the repeated-node derivative factor is at least cM^(k−2). After matching, these portions retain the fixed B fraction β=min(P,Q)/Q. Therefore the matched contribution is ≥c β M^k. On the other hand D0≤2M min(P,Q)≤8 β M² because Q is at most 4M. Hence the lower is again ≥c' W. If M is attained at a most-negative A node instead, reflect all nodes and rename the two groups, retaining the original comparison path direction; for even k both symmetric polynomials are unchanged and the same argument applies with their derivative difference positive in ordered variables. For a nonnegative node set this second case cannot occur. For an entirely nonpositive set with any k, reverse the horizontal chart and apply the nonnegative theorem, which is permitted since the osculating conic and departure order persist (coefficient d changes to (−1)^r d). Thus the proof covers exactly the stated sign regimes.

Consequently the matched contributions of h_k and p_k to the oriented increment are both positive and between fixed constants cW,CW. The unmatched contributions have absolute value at most C M^(k−1)|ΔS|, by their gradient bounds. In particular the signs and orders admit the two-sided forms
  Δh_k = U_h+O(M^(k−1)|ΔS|),   cW≤U_h≤CW,
  Δp_k = U_p+O(M^(k−1)|ΔS|),   cW≤U_p≤CW.             (3)

For the symmetric remainder, swapping two coordinates and using (2) gives
  |∂_b R_A−∂_a R_A| ≤ C (A M^(k−1)+M^k)|t_b−t_a|.
All intermediate points of this two-coordinate swap, and of the original comparison path, remain in the cube of norm M, so (2) applies uniformly. Pairing and integrating the derivative differences and adding unmatched terms yields
  |ΔR_A| ≤ C[(A M+M²)W+(A M^k+M^(k+1))|ΔS|].        (4)
This is the relative estimate that survives arbitrarily small gaps.

## 4. Logarithmic slice tuning and exact additive order

Now let all nodes satisfy |τ|≤δ, hold A1 small fixed, and allow A∈[δ,A1]. This interval is nonempty for small δ, and its logarithmic length goes to infinity. Since M≤δ≤A, (4) gives
  |ΔR_A| ≤ o(1) A W+o(1)|ΔS|,
uniformly as δ→0 for every opposite-direction comparison and A in this interval.

Consider the exact score of the scalar increasing reparameterization
  G_A(τ)=Σ φ_A(τ_i),    φ_A(t)=t+γ(A)t^k.
For all small nodes φ_A' is positive. By (1),(3),(4),
  ΔH_A = ΔS(1+o(1))+sgn(γ) Θ(AW),
  ΔG_A = ΔS(1+o(1))+sgn(γ) Θ(AW),                    (5)
where the multiplicative bounds implicit in the two positive Θ terms can be chosen the same fixed lower and upper constants, independent of gaps, A, and δ; the o(1) terms likewise uniform (possibly signed). More formally isolate unmatched terms as an error bounded by o(1)|ΔS| and absorb the paired remainder into the strictly positive bounds for A W, using (3),(4).

There exists a fixed L>1 such that both signs in (5) equal sign(ΔS) whenever |ΔS|≥L A W, and equal sign(γ) whenever |ΔS|≤A W/L. For ΔS=0 the latter applies for every A; W>0. The only potentially bad A for any other comparison lie in
  [|ΔS|/(L W), L |ΔS|/W].
Each such interval has logarithmic length 2 log L. The number of different grid endpoint tuple labels and hence their comparisons is bounded solely by K. For δ sufficiently small, [δ,A1] has larger logarithmic length than the union of all these closed bad intervals. Choose A outside their union. Every distinct grid-label comparison then has exactly the same strict order for H_A and G_A. Same-direction comparisons were already strictly monotone. Structural equal endpoints are literally the same four-node tuple, so remain equal. This proves exact complete endpoint order after the positive scalar transform of Z, and it is precisely the additive model on the two arrays reparameterized by φ_A.

This use of a long logarithmic interval, instead of a compact coefficient interval, is what accommodates complete homogeneous polynomials of arbitrary finite order without assuming their difference is asymptotic to a fixed power sum with a single universal factor.

## 5. True SPD and every outsider

The selected A may tend to zero with δ, but A≥δ. All scalar Z_A walls are O(δ) by the analytic formula, so any z in the local range has |B|=|z|/2≤Cδ. Thus A−B²≥δ−C²δ²>0, proving genuine SPD, not just a semidefinite limit.

The local crossing determinant has positive denominator D_{xf} and Z_A strictly increasing in each node because its derivative at zero is 1−κA bounded positively on [0,A1]. Therefore the interval from the four-node lower guard threshold to its upper counterpart is strictly nonempty and satisfies the four immediate/virtual guard inequalities, exactly as the earlier one-arc physical support proof. We recall the uniform all-outsider argument, since here A is allowed to vanish.

The four-point ratio bounds have graph coefficient c=−A+O(δ²), uniformly in A and all gaps: f[2]=1+O(δ²), and the graph height terms 2B xf+f² have second divided differences O(δ²). Fit the remaining two chosen endpoint equalities with the affine-in-x and constant coefficients. The resulting coefficients are O(δ³), O(δ⁴) respectively by the derivative bounds on A(x²−f(x)), 2Bxf+f² and (c+A)f, which remain uniform for A∈[0,A1]. In a fixed sufficiently small larger graph interval the corrected F has strictly positive fourth derivative, since the tangent baseline F_A^0=A x²+y²−Ay has fourth derivative 24(1−κA) at the origin and all parameter corrections vanish uniformly. By the four-root Rolle argument, the actual F is strictly positive outside the two chosen endpoint brackets in this interval, because it is positive at the four guard nodes and zero at the two chosen contacts. Every actual outsider is outside those brackets. Farther along the compact oval, y² is bounded positively away from zero by strict tangent support; take A1 sufficiently small to preserve that positive margin for all A∈[0,A1] and the small actual corrections. The previous local-window theorem's argument thus applies uniformly even in the shrinking-slice regime.

Padded guards may be virtual, always chosen on the same half-arc if applying the one-sided statement: when there is no actual adjacent outsider on that side, choose the virtual node strictly between the endpoint and the side boundary, and before any actual outsider across that boundary, so all actual outsiders remain outside the bracket. If an actual site equals the stationary center itself, it may be omitted in the global stock counting at the cost of its O(N) incident demands; it remains an actual outsider in the preceding margin argument. This completes Theorem A.

## 6. From local shape tuning to a fixed-oval strict extremal gap

Only finitely many points of a nonellipse real-analytic oval can have stationary affine curvature: its analytic K_s is not identically zero (constant affine curvature on a closed strictly convex curve is an ellipse). In particular the set S of centers with even departure r is finite, because even r≥6 is stationary by the affine normalized fifth-jet criterion. Cut the circle at S and retain both endpoints of every resulting compact arc as distinct labeled copies (if S empty retain the original circle). Denote the resulting compact disjoint union by Γ̃, mapping continuously by π to Γ. Remove exactly-at-cut stock sites from the demand partition (at most |S|); they are still full-stock outsiders of every constructed metric. All other sites have a unique lift; a weak empirical subsequential limit ν exists on Γ̃, and μ=π_*ν is the original empirical limit.

Fix K, and divide the lifted stock into consecutive size-K cores separately on each of the finitely many arcs, with two padded guards arbitrarily close beyond the ends of each core, using virtual guards if needed. The small residual, the within-core pairs, and incidences with finitely many broad cores are O_{Γ,K,η}(NK) in the global cost, as in the earlier compact patch proof. The exact full-rank monotone one/two-arc method bounds every remaining core pair by (K+1)²/4 metrics. For each nonbalanced pair of distinct physical centers use the previous two-arc additive tuning; for equal physical center on the same lifted side use Theorem A (full-side if r odd, one-side otherwise). Their corresponding product neighborhoods in Γ̃² are relatively open, and every such pair of small enough padded arcs admits the stronger width-debt bound (K+2)²/5−1. For fixed K, let U_K be the union of these actual tuned product neighborhoods and let B_K be its closed complement. Every pair in B_K is necessarily one of:
  (i) distinct physical centers that are balanced;
  (ii) opposite lifted copies of the same cut center in S.
In particular no diagonal on a single copy is in B_K, though there may be balanced distinct points arbitrarily close to one another. We do not need the broader set (i)−(ii) to be closed.

For fixed η>0 the center pairs a distance at least η from B_K lie in a compact subset of U_K, admitting a finite safe cover and one uniform small-padded-arc threshold. Consequently all sufficiently short core pairs with representatives there use the stronger bound. The equally weighted representative measure converges to ν: fixed-size cores have small diameter except finitely many at every positive threshold; broad, residual and removed cut sites vanish in relative proportion. The bad fraction of ordered core pairs has limsup at most ν⊗ν(B_K^η) by closed-neighborhood convergence, with negligible diagonal excluded. Thus first N→∞, then η↓0,
  limsup E(P_N)/N²
  ≤ [(K+2)²/5−1]/(2K²)
    + [(K+1)²/4−((K+2)²/5−1)]/(2K²) · b,
where b is the larger measurable mass of (i)−(ii), when K is sufficiently large that the bad coefficient is nonnegative. If B_K empty use zero. The same b bounds every K because the necessary exception relation is independent of core size; taking K→∞ gives
  limsup E(P_N)/N² ≤ 1/10+b/40.                       (6)

It remains to bound b genuinely away from one. Uniform finite fibers imply all off-diagonal balanced pair mass is on atoms, by integrating the finite fibers against the nonatomic part in either coordinate. Let w_i be the physical atomic masses of μ. A cut atom can split into two lifted masses w_i^−+w_i^+=w_i, so its contribution from opposite copies is 2w_i^−w_i^+≤w_i²/2. A noncut atom contributes zero on its physical diagonal. Form the simple graph of distinct physical atoms joined when balanced. Every clique has size ≤D_Γ because all its sites lie in the balanced fiber of each site, including itself. Consequently
  b≤2Σ_{ij balanced edge} w_i w_j + (1/2)Σ_i w_i²
    ≤ 1−1/(2D_Γ).                                      (7)
Here is a direct weighted clique proof of the last inequality. For finite support normalize total mass to one. For any two nonadjacent vertices with positive mass, transfer their fixed combined mass entirely to one of them without decreasing this quadratic objective: holding all other masses fixed, the dependence on one transferred coordinate is a linear function plus the convex sum of their two squared weights (there is no mutual edge term). The maximum on that interval occurs at an endpoint. Repeat until positive support is a clique of size l≤D_Γ. Then the objective equals 1−(1/2)Σw_i²≤1−1/(2l)≤1−1/(2D_Γ). Nonunit masses follow by homogeneity; countably many atom weights follow by finite truncation and nonnegative monotone summation. This proves (7), allowing an arbitrary nonatomic component.

Combining (6),(7) gives the strict coefficient claimed. As the bound holds for every weakly convergent lifted subsequence (and every sequence admits such subsequences), it holds for the limsup of the worst stock over all N. Nothing here requires an effective numerical D_Γ; its uniform finiteness was separately proved using the analytic balanced-fiber equation and compactness. This is a new all-stock gap, not a claim about a typical IID law.

## 7. Rational controls and scope

The standalone checker uses polynomial graphs f(t)=t²+d t^r with exact κ=0 conic, r=6,7,8,9,11. Seven distinct positive, negative and signed stocks include both allowed sign regimes and arbitrarily uneven literal rational gaps. It checks exact entire grid threshold order against the stated additive power-sum reparameterization, choosing genuine SPD A from a geometric range beginning at the actual node magnitude. Every cross request is then hit by greedy scalar stabbing, and the resulting exact physical SPD fits are tested against all stock outsiders, including extra distant sites and central outsiders where applicable. One deliberately constructed near-resonance rejects the first slice, A=9/500000, and succeeds at A=9/250000. In total 4,410 exact endpoint comparisons and 2,525 actual full-stock outsider tests. These are finite exact controls of the proof rather than a numerical assertion about its uniform asymptotics. No even-r cross-side theorem is claimed; that remains a different issue. No claim that the new global upper is sharp or that the physical coefficient equals C.
