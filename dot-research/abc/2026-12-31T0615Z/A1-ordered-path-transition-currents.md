# A1: full ordered path transition law, second-order current, cubic circulation

## 1. Ordered path-pair events inherit the all-orders physical expansion
Fix the genuine physical query model of A1-recursive-flat-kernels-all-orders: comparison arrangement finite, deterministic terminating search, label a of each open chamber is its full exact path (or another feature), Gaussian full-density query X with independent centered Gaussian Z of PSD covariance C≤I. For any bounded function E(a,b) of the ordered pair of chamber labels, consider E[E(label(X),label(X+σZ))].

The all-rank recursive flat-kernel theorem applies without any symmetry or nonnegativity assumption. If E(a,a)=0 for all labels, replace the local endpoint-disagreement indicator by E(start label,end label) everywhere in that theorem's recursion. A nonzero endpoint event still requires a comparison plane crossing, and no other step of the compact-support induction, affine short-displacement exact identity or complex analytic integration uses the form of the indicator. Its boundedness follows from finitely many labels. For arbitrary diagonal values subtract E(a,a) from E(a,b), leaving an off-diagonal function; expectation of the removed start-only term is constant in σ. Hence every finite ordered transition table entry has a convergent local analytic expansion with exponentially small physical remainder, uniformly over C≤I, as in the preceding theorem.

In particular this handles ordered first-divergence/reunion/terminal tuples of two search paths: each is a finite function of the two full path labels. For a prescribed tuple, use its event indicator and the diagonal subtraction if necessary. Distinct ordered tuples may have different signed higher-order coefficients; the nonpositive corner correction property of equality-valued feature loss must **not** be applied to each tuple individually.

## 2. First and second order of ordered transition currents
For labels a≠b define p_ab(σ)=Pr[label(X)=a,label(X+σZ)=b]. Let F range over the open codimension-one fragments having labels a,b on their two sides, and orient the unit normal n_F from the a-side into the b-side. Then
p_ab(σ)=σ /√(2π) ∑_{F:a↔b} (∫_F f) √(n_Fᵀ C n_F) + O(σ²),
and more precisely its antisymmetric current is
p_ab(σ)−p_ba(σ)=−σ²/2 ∑_{F:a→b} ∫_F ∇f(p)· C n_F dS(p) + O(σ³).    (1)
Both statements hold for fixed geometry uniformly over C≤I. In particular the leading transition matrix is symmetric even when the Gaussian base density is asymmetric. If two labels share no fragment, their direct transition may still occur at order σ² but its first possible antisymmetry is order σ³.

**Proof.** For a generic segment x→x+σz, let J_ab count actual directed crossings of fragments switching a→b, and I_ab be its endpoint event. Outside conditional null start sets crossings are transversal and nonsimultaneous. The directed crossing integral is
E J_ab = ∑_F∫_0^σ∫_F E[(n_F·Z)_+ f(p−tZ)]dS dt .
Its first term uses E[(n·Z)_+]=sqrt(nᵀ C n)/√(2π), with error O(σ²) by Gaussian derivative bounds on line/plane translates. The difference J_ab−I_ab vanishes unless at least two comparison planes crossed. For small displacement distinct parallel planes cannot both cross; starts are in a normal tube of radius O(σ|z|) about a codimension-two intersection, giving integrated defect O(σ²|z|²), uniformly in z. The omitted long tail is of the same or smaller order by Gaussian moments. This proves the first formula.

For antisymmetry, reflect Z→−Z in the crossing formula of J_ba. The expected difference is the same oriented positive prefactor times f(p−tZ)−f(p+tZ). Expanding at f(p), integrating t, and using
E[(n·Z)_+ Z]= Cn/2
(the |n·Z| Z half term vanishes by symmetry), gives crossing difference −σ²/2 times the surface derivative sum, plus O(σ³). Bounds for Gaussian directional derivatives integrated on plane translates justify the remainders as before.

It remains to show the **ordered defect** correction does not contribute at order σ² even though each directed defect separately can. Put R_ab=J_ab−I_ab, a bounded signed function. Segment reversal gives R_ab(x,z)=R_ba(x+σz,−z). By symmetry and translation change of variable,
E(R_ab−R_ba)=∫ E_z[R_ab(x,z)(f(x)−f(x+σz))] dx.
For sufficiently short displacements its support lies in a union of O(σ|z|) normal tubes around finitely many codimension-two flats, as above. For any such flat the integral along the full translated flat of |f(p+q)−f(p+q+σz)| is ≤const σ|z| uniformly in the translation q, by the Gaussian directional first-derivative bound; multiply by tube normal area O(σ²|z|²). Thus the ordered defect difference integrates to O(σ³ E|Z|³). Long tail is O(σ³) by the same moments, since signed defects are bounded. Subtracting gives (1). This argument does not claim that the individual second-order ordered corrections have a fixed sign.

## 3. Odd-order currents have zero net marginal drift
By summation over the finite label set,
∑_b(p_ab−p_ba)=Pr[label(X)=a]−Pr[label(X+σZ)=a].
The latter distribution is Gaussian with mean μ and covariance Σ+σ² C. The probability of the fixed chamber union labeled a is analytic for small covariance parameter t=σ²: Σ positive definite, the covariance-inverse/determinant density is holomorphic for complex t in a sufficiently small disk and dominated by an integrable Gaussian envelope there. Thus its Taylor expansion has only even σ orders. Combining with the all-order ordered expansions, the sum of every odd-order antisymmetric coefficient over the other labels is zero. Cubic antisymmetric current, for example, can be nonzero for individual ordered pairs but is a pure circulation with no net gain/loss at any label. This is a consequence, not an assumption about detailed balance.

## 4. Literal four-point strict terminal example: cubic circulation across nonadjacent regions
Take the square database {±1}², undirected graph edges flipping one coordinate, strict greedy distance descent from any fixed start. It is strictly navigable for every database target; terminal for a generic physical query is its sign vector. Let X's two coordinates be independent N(μ,1), μ=1, and Z independent standard 2D Gaussian. Write π_+=Pr[X_1>0], and φ_0=exp(−μ²/2)/√(2π), the 1D marginal density at zero. The two one-coordinate signed flip probabilities have exact local expansions (rank-one strips):
r_+(σ)=Pr[+→−]=aσ+bσ²+cσ³+O(σ⁴),
r_−(σ)=Pr[−→+]=aσ−bσ²+cσ³+O(σ⁴),
a=φ_0/√(2π), b=μ φ_0/4>0, c=√(2/π)(μ²−1)φ_0/6 (here c=0).
Indeed for r_+, integrate f(x) over 0<x<−σ Z for negative Z; the Taylor moments on the half-Gaussian give these coefficients, with the signs reversed on the quadratic term for r_−. Unchanged sign probabilities are π_+−r_+ and (1−π_+)−r_−. The coordinates are independent, so whole terminal transitions are products.

The diagonal pair ++ and −− shares no open comparison interface. Its ordered difference is
p_{++ ,−−}−p_{−−,++}=r_+²−r_−²=4 a b σ³+O(σ⁴)>0
for sufficiently small σ. Thus a real cubic current occurs with zero first and second pair coefficients, exactly involving codimension two. For edges of the quadrant square:
p_{++ ,−+}−p_{−+,++}=p_{++ ,+−}−p_{+−,++}
 = 2b π_+ σ²−2ab σ³+O(σ⁴),
p_{−+ ,−−}−p_{−−,−+}=p_{+− ,−−}−p_{−−,+−}
 = 2b(1−π_+)σ²−2ab σ³+O(σ⁴).
The other diagonal has zero current by exchange symmetry. At label ++ its cubic coefficients +4ab−2ab−2ab sum to zero, and likewise at the three other labels. This is a literal nonzero pure circulation in a genuine geometric navigation terminal table; not a comparison-level independent-noise approximation (the coordinate flips genuinely independent in this actual query law).

## 5. Independent controls
The first attached exact geometric replay modifies the recursive flat-kernel evaluator to use genuinely directed events: for each start/velocity sample evaluate its forward ordered distinct label event, reverse ordered event, or the ordered predicate a<b. Local fan labels and frozen signs are evaluated independently exactly as in the all-order proof. With 15 central/nonconcurrent rational d=2,3,4 banks and 480 flats, it checks 4784 exact physical ordered identities, 148775 local kernel evaluations, 1845 nonzero ordered kernel support bounds, 1850 affine short-displacement certificates, and skips 466 endpoint ties; no float signs.

The second replay multiplies the full quadrant 4×4 transition series symbolically in (σ,a,b,c,π_+) as exact integer-coefficient polynomials through order three, computes all 12 off-diagonal antisymmetric entries, verifies the formulas and all four exact cubic marginal cancellations. No numerical Gaussian approximation determines the existence or sign of the circulation.
