# Quantitative angle budget for two shared polynomial features, and the fixed-degree 3D graph-lift strip obstruction

This is a direct quantitative extension of the C6 exact weak two-polynomial-feature line-incidence bound. Unlike the quadratic common-pencil compactness lemma (which supplies an exact new pencil), this proof obtains the **line-incidence bound itself from near-zero scores**, in any fixed degree. It uses elementary interpolation and a two-dimensional approximate support-angle lemma, not quantifier elimination or high-dimensional cone alignment.

## 1. Statement

Fix integer d≥2. Let P be N distinct rational planar labels of coordinate bit length at most B≥1. Let finitely many distinct actual lines L contain \(r_L=|P\cap L|\ge d+1\) labels each. For every requested L suppose a degree≤d real polynomial q_L has coefficient max norm one, with:
- all coefficients of degrees at least two in one common linear subspace W of dimension at most two (linear/constant parts unrestricted);
- |q_L|≤δ at d+1 distinct chosen actual labels of its line;
- q_L≥0 at every base stock label off its line.

There is \(C_d>0\), independent of N, number of requests, choice/conditioning of W or query coefficients, such that for
\[
                        \delta<2^{-C_d(B+1)}
\]
one necessarily has
\[
                            \sum_L(r_L-2)\le 2d N.          \tag{1}
\]
The exact zero case is the corresponding C6 agent's independently proved degree-d weak two-polynomial-feature bound. Below we prove the near-zero statement directly and do not claim exact supports with a possibly adjusted W in this general d setting.

A corollary is the exclusion of any fixed-degree shared **3D polynomial graph lift retaining two independent affine planar coordinates** for sufficiently fine rich-line-prefix strip tests. Its degree constants can depend on the fixed feature degree. Arbitrary nonpolynomial/non-graph free-ball realizations are not covered.

## 2. Uniform interpolation and positive convex weights on each real line

A line through two rational B-bit points has a rational equation of O(B) bits. Use as its scalar coordinate x or y, whichever varies along it. Distinct labels have distinct values. On this line q_L restricts to a univariate polynomial of degree≤d. The d+1 pinned stock labels give a nonzero fixed-size rational Vandermonde determinant with bit length O_d(B+1); its inverse entries are bounded by 2^{O_d(B+1)}. Evaluate the resulting coefficients at all other stock-coordinate values (each B-bit). Thus on **every** stock label of L,
\[
                           |q_L|\le\beta,\qquad
                    \beta=\delta2^{O_d(B+1)}.             \tag{2}
\]

At any stock p interior to the ordered set of labels on L (neither extreme), choose a convex combination of **all other** line labels equal to p with all weights α_j positive and
\[
                              \alpha_j\ge2^{-O(B+1)}.      \tag{3}
\]
For clarity, shift the scalar line coordinate so p is at zero; let t_min<0<t_max be its two extreme other coordinates and T=max |t_j|. Their magnitudes and nonzero gaps are between 2^{-O(B+1)} and 2^{O(B+1)}. First assign equal tiny positive weights with total weight ε to all other labels, where ε≤min(|t_min|,t_max)/(4T) and ε≥2^{-O(B+1)}. Their weighted scalar sum has magnitude≤εT. The remaining mass \(1-\epsilon\) can be assigned to the two extreme labels in positive proportions correcting the scalar sum to zero (the needed average lies strictly between the extremes). All weights are at least ε/(r_L−1). The number of distinct planar rational labels of B-bit numerator/denominator data is at most 2^{O(B+1)}, so (3) follows without an additional uncontrolled count term. This convex combination is along the actual line, hence is correct in both planar coordinates.

## 3. At a fixed stock point, many extremely small support values are impossible

Let p be a fixed stock label and consider all requested lines through p on which it is interior; denote their number by m. For each such line use its positive convex combination of §2. Choose a real coefficient-orthonormal basis F_1,F_2 of W in the vector space of nonaffine polynomial terms; if W is smaller, enlarge to two dimensions. These polynomials have no affine terms and bounded coefficients; for every q_L we have
\[
                  q_L=A_L+\lambda_{L,1}F_1+\lambda_{L,2}F_2
\]
with A_L affine and \(\|\lambda_L\|\le F\) for a constant F=O_d(1), since the original full coefficient max is one. On B-bit stocks the feature values have norms at most 2^{O_d(B+1)}.

Define vectors in the **same** R² at p,
\[
 z_L=\sum_{j\in (P\cap L)\setminus\{p\}}\alpha_j(F_1(p_j),F_2(p_j))
                       -(F_1(p),F_2(p)),\qquad
 f_M(v)=\lambda_M\cdot v.
\]
They have \(\|z_L\|\le Z=2^{O_d(B+1)}\) for a uniform Z≥1. Affine parts cancel in the convex combinations, so
\[
             f_M(z_L)=\sum_{j\in L\setminus p}\alpha_j q_M(p_j)
                                        -q_M(p).           \tag{4}
\]
For L=M, formula (2) gives \(|f_L(z_L)|\le2\beta\). For L≠M, all the other labels of L are off M (distinct actual lines through p), hence their q_M values are nonnegative, while |q_M(p)|≤β. Thus
\[
                           f_M(z_L)\ge-\beta .             \tag{5}
\]

Choose \(\eta=2^{-C'_d(B+1)}\) with a sufficiently large constant, and require β≤η. We claim that for every M **at most d lines** L in this local family satisfy \(|f_M(z_L)|\le\eta\). Indeed if this condition holds for an L≠M, the weighted nonnegative sum in (4) is ≤η+β. By (3), every q_M(p_j) along L except p is then ≤\((\eta+\beta)2^{O(B+1)}\); the remaining value at p is bounded by β. The same bound is already true for L=M by (2). The line has at least d+1 distinct labels. Thus interpolation shows its entire restriction polynomial is small, after expressing line parameters relative to p, with coefficients ≤\((\eta+\beta)2^{O_d(B+1)}\).

If this happened on d+1 distinct lines through p, it would force all coefficients of q_M small, a contradiction to normalization. Here is the precise argument: translate p to zero. Choose an integer j∈{0,...,d+1} such that the linear scalar coordinate X=x+j y is nonconstant along every one of the d+1 chosen lines (each nonzero direction forbids at most one j); take Y=y. In the new rational linear coordinates all these lines have distinct rational slopes \(s_i=Y/X\) of O_d(B+1) bits. Write the translated q_M as the sum of homogeneous binary forms h_j(X,Y), 0≤j≤d. The coefficient of t^j on the restriction to (t,s_i t) is h_j(1,s_i), whose absolute value is at most \((\eta+\beta)2^{O_d(B+1)}\) by fixed-size interpolation at d+1 actual rational labels on that line (their scalar parameters are distinct). For each j, use any j+1 of the distinct slopes and invert the fixed-size Vandermonde to recover the coefficients of h_j, still with that type of bound. Translate and transform back to physical coordinates, preserving the same type of bound. Consequently the original coefficient max would be ≤\((\eta+\beta)2^{O_d(B+1)}<1\) by choosing C'_d sufficiently large, β≤η sufficiently small. This proves the local near-zero counting claim. It includes L=M (its self-value ≤2β will be below η under the eventual smaller β threshold).

This argument is why the bound on polynomial degree and the **actual planar** line geometry matter: approximate support alone on arbitrary vectors, without a controlled near-zero count, would not give the desired result.

## 4. Elementary approximate two-dimensional support-angle lemma

Here is the local analytic argument in full. There are m vectors z_i∈R² with norm≤Z, and linear forms f_i of norm≤F, where F,Z≥1. Suppose
\[
             f_i(z_j)\ge-\beta,\quad |f_i(z_i)|\le2\beta,
\]
and each f_i has at most d indices j for which \(|f_i(z_j)|\le\eta\). Assume 0<η≤1 and
\[
                      \beta\le\eta^3/(100F^2 Z^2)
\]
(with smaller harmless constant if desired). Then m≤2d.

If m≤d there is nothing to prove. Otherwise every f_i has norm>η/Z, since some |f_i(z_j)|>η. Let h vectors be small, \(\|z_j\|\le\eta/(2F)\); all are counted near zero by every form. If no big vectors remain, m≤d. For big vectors define unit directions \(u_j=z_j/\|z_j\|\), and unit form directions \(v_i=f_i/\|f_i\|\) using the Euclidean representation. Put
\[
                             \rho=2FZ\beta/\eta^2 .
\]
For every big j and every i, \(v_i\cdot u_j\ge-\rho\); for each big i, \(|v_i\cdot u_i|\le2\rho\). The assumed bound gives ρ<1/50. Fix one big i as reference. All the big directions lie in a common angular arc of length at most \(\pi+2\arcsin\rho\le\pi+4\rho\). Choose angular coordinates on that arc and let θ_min,θ_max be the actual extrema.

Each big i lies within 12ρ of one of these extrema. Otherwise both endpoint separations are ≥12ρ and, by the total arc length bound, ≤π−8ρ. Its own v_i is within \(\arcsin(2\rho)\le4\rho\) of one of the two perpendiculars to u_i. In the +π/2 case its dot product with u_min is at most −sin(4ρ)<−ρ (the relevant sine argument lies between 8ρ and π−4ρ), and in the −π/2 case the same holds for u_max. Both contradict the inequalities. Thus the big indices partition into at most two nonempty clusters, each contained in an endpoint arc of width 12ρ (assign overlap arbitrarily).

For any nonempty cluster choose representative j in it. For another i in this cluster, the distance of unit directions is ≤12ρ, and \(\|z_j\|>\eta/(2F)\). Therefore
\[
 |f_j(z_i)|\le Z\big(|f_j(u_j)|+F\|u_i-u_j\|\big)
 \le 4FZ\beta/\eta+12FZ\rho
 \le 28F^2 Z^2\beta/\eta^2\le\eta.
\]
The h small vectors also have |f_j|≤η/2. Thus each nonempty cluster has at most d−h indices. With at most two clusters, m≤2(d−h)+h≤2d. This proves the lemma, including overlapping angular arcs and zero vectors. The reliance on a nonzero form norm is justified by m>d and the near-zero counting assumption, not by a numerical normalization of arbitrary input features.

## 5. Finish the quantitative line bound

For each p, apply §4 to the local z and f vectors of §3. The constants F depend only on d, Z≤2^{O_d(B+1)}, η=2^{-C'_d(B+1)}, and β=δ2^{O_d(B+1)}. A sufficiently large C_d in the starting δ threshold ensures all the required inequalities (including 2β≤η). Thus each p is interior to at most 2d requested lines. Each distinct L contributes exactly r_L−2 interior stock labels. Summing this charge proves (1).

The proof works without numerical assumptions on W itself or its basis: orthonormalizing only its finite-dimensional coefficient space made F,Z bounds uniform, and the actual q polynomials stayed normalized. In contrast to the quadratic two-projection result we did not need to produce an exact common pencil after taking limits; we proved the incidence restriction directly.

## 6. Fixed-degree planar-coordinate graph embeddings into true 3D balls

Suppose a stock of planar base and nearby child points is mapped into R³ by a shared polynomial map of fixed degree e whose three physical coordinate functions have linear span, modulo constants, containing the two independent original affine coordinates x,y. A standard case is \((x,y,f(x,y))\) with f a polynomial of degree≤e, up to affine changes of its row coordinates. Equivalently the coordinate-function span with constants is contained in span{1,x,y,f} for one remaining polynomial f (if all affine, choose f=0). Coefficients may depend on stock size, precision or the chosen common lift and need not be rational, bounded, or fixed beforehand.

Every true Euclidean ball power on the mapped stock is the polynomial
\[
 q_B(x,y)=\|F_{\rm map}(x,y)\|^2-2C_B\cdot F_{\rm map}(x,y)
                               +\|C_B\|^2-R_B^2
\]
of degree≤D=2e (use D=max{2,2e}). Its nonaffine coefficient vector lies in the at most two-dimensional shared span generated by the nonaffine parts of the squared norm polynomial and f. Thus it meets exactly the two-feature polynomial hypothesis after positive coefficient max normalization.

In the HS strip-prefix base of main note 75, N=kM/2, base bit length B=O(k), the requested lines have r≥k/4 and transversal >N/2048. For large k their total Σ(r_L−2)>2D N. Each prefix w=0 singleton test requires strict hit signs at its on-line base labels and misses at off-line base labels. Its w=1 children are nearby genuine misses at displacement 2g (g=2^{−m−3}/M). Uniformly translate the w=0 child coordinates by −g vertically to recover the small-bit base grid; the shared polynomial map composed with this translation retains its fixed degree and planar-coordinate span property.

A nonzero normalized polynomial q_B of fixed degree D has gradient on the bounded base+nearby neighborhood bounded by a constant depending only on D (or by 2^{O_D(B)} if not first bounded). If a true hit q_B≤0 has a miss q_B≥0 within 2g, its |q_B|≤2g2^{O_D(B)}. (All strict finite signs can use the indicated weak bounds.) Pin any D+1 distinct rich-line hits, possible for sufficiently large k. Choose the child word length m=C''_D k with sufficiently large fixed multiplier to make that tolerance <2^{−C_D(B+1)}. The log-bit point coordinates are retained. This contradicts (1). We do not assert that the original note's particular constant multiplier already exceeds our unspecified quantitative constant.

Thus the entire shared **fixed-degree polynomial graph/planar-coordinate-preserving** true 3D ball lift class is quantitatively obstructed for those sufficiently fine rich singleton-prefix strip tests. This is stronger than excluding only two quadratic feature projections or one fixed smooth local limiting form. It does not exclude arbitrary nonlinear/nonpolynomial point placements, polynomial placements not spanning the original planar coordinates, degree growing with k, or smaller specially chosen line subfamilies.

The exact zero weak rich-line bound and its original local z_L angle idea were proved independently by the C6 agent in c6-weak-two-polynomial-feature-line-incidence. Here the finite-degree interpolation and quantitative approximate endpoint-angle budget supply the uniform near-zero extension reaching fixed-degree true graph lifts.

## Exact controls

The replay uses actual degree-2,4,6,10 perturbed polynomial product stars with 2d real target directions through one point and d+1 points per line. The two shared nonaffine features have tiny positive perturbations (2^-300), and every original degree score is rationally evaluated on the actual line stocks. It checks 5,152 nonnegative score evaluations, 624 exact affine-cancellation support identities and 44 exact d-near-zero budgets, attaining the local 2d count. Independent degree-2,4,6 translated interpolation with tiny rational direction-parameter spacings verifies 49 homogeneous coefficients and 15 independent line restriction evaluations. Three asymmetric positive convex-weight controls have arbitrarily tiny extreme label distance. Four rational approximate-angle banks include shared small vectors and endpoint arcs near opposite directions, with 418 exact cross-support conditions and 40 near-zero counts; the counts equal 2d minus the shared small vectors. A separate exact scale-failure control has nine vectors each seeing only itself within η, but much looser β, demonstrating why the tiny-error hierarchy cannot be omitted. Finally nine real ball scores for mixed planar-coordinate-preserving polynomial maps of degrees 2,3,4 verify 441 direct physical squared-distance identities and 237 homogeneous coefficient span identities. These controls test the delicate finite geometry and algebra; the general theorem is the interpolation and angle argument above, not numerical optimization of the exponent.
