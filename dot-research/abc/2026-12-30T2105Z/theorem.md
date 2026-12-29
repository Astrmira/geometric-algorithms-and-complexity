# Localizing the remaining uniform implicit-cubic problem to a positive pole at a saturated nodal endpoint

We use the fixed/reducible implicit-cubic linear theorem and the general perturbed-node clearance/pole normal form established in the accompanying C4 notes. The following is a rigorous reduction of the uniform question over a substantial class, not its full solution.

Fix 0<λ<3 and m=6−2λ²/3. Let the graph domain [0,b] be common, 0<b≤1, normalize g(0)=0, and impose the original bounds |g'|≤λ, |g''|≤m a.e. on C^{1,1} graphs. Normalize a defining polynomial's coefficient norm to one. Consider a compact class of defining polynomials all of which are **irreducible real cubics of degree exactly three**; in particular the class has no reducible or lower-degree limit.

If the uniform linear strong-net constant is unbounded on this class, there must be a sequence whose limiting cubic has an ordinary real node on the limiting graph at an **endpoint**, with all the following conditions:
  * the limiting graph has |g'|=λ and g''=m at that endpoint;
  * the nearby polynomials are nonsingular perturbations in the relevant node chart, with nonzero normalized critical value ρ;
  * the nearby critical-point abscissa is outside the actual graph domain;
  * on the graph side the pole in the actual deficit h has **positive** sign: σ=sign(ρ/x)=+1 in the normalized xy-coefficient form below.

The existing nodal example has exactly these conditions; no new uniform lower bound follows by this characterization. It excludes a negative singular deficit, interior-node smoothing, and noncritical endpoint limits as independent causes of nonuniformity. Families permitted to approach reducible or lower-degree polynomials, or to have domain collapse, are not included in the compactness statement.

## 1. Higher derivatives of the near-node normal form

In the normal form from the preceding theorem,
   F=ρ+xy+B y²+C x³+D x²y+E xy²+J y³,
a small-slope actual branch under bounded second derivative satisfies |ρ|≤C₁ |x|³. Its expansion is
   y=φ(x)−ρ/x+R(x),
   R=ρ L₁(x,ρ/x²)+(ρ²/x³)L₂(x,ρ/x²),
where φ is the analytic zero-ρ tangent branch for the current five coefficients. They and L₁,L₂ are uniformly analytic in a fixed small chart over bounded coefficient sets. For any fixed finite k, not merely k≤2, chain differentiation gives
   |R^(k)|≤C_k[|ρ|/|x|^k+ρ²/|x|^{3+k}]
            ≤C'_k |ρ|/|x|^k.                             (1)
Indeed (ρ/x²)^(j)=O_j((ρ/x²)/|x|^j) and the clearance ensures the argument is uniformly small; every derivative of the composed L_i through fixed order k is O_k(|x|^{−k}). This proves (1) in particular through order four.

Restore the affine shear of g in the normal-form coordinate x and denote by φ_bg the correspondingly sheared analytic zero-ρ branch. Write r=|x|, a=|ρ|, σ=sign(ρ/x). On a single side of x=0, define the actual critical deficit
   h=6−(2/3)g'^2−g'',
and the background H=6−(2/3)φ_bg'^2−φ_bg''. With derivatives in the outward coordinate r, (1) gives
   h=H+2σ a/r³+O(a/r²),
   h'=H'−6σ a/r⁴+O(a/r³),
   h''=H''+24σ a/r⁵+O(a/r⁴).                             (2)
All H derivatives through the required order and all implied constants are uniformly bounded in the node chart. To check the slope-squared terms, g'−φ_bg'=ρ/x²+R', with corresponding derivative differences through order two O(a/r³), O(a/r⁴). Products of these errors are no larger than the displayed orders because a=O(r³) by clearance. Since r=|x|, derivatives in r account for the sign on either side exactly. The global critical bounds ensure h≥0 on the actual graph domain.

## 2. Negative-pole sectors are uniformly linear

Assume σ=−1. Reduce the chart radius r̄ so the error O(a/r⁴) in h'' is bounded by 12 a/r⁵ throughout the chart. The uniform bound on |H''| is K₀. Pick L₀≥K₀+1, and split the positive r coordinate at r₀=(a/L₀)^{1/4}, ignoring empty pieces.

For r≥r₀, a/r⁴≤L₀. Equation (2) gives a uniform bound on |h'|. Since g'''=−h'−(4/3)g'g'' up to the orientation sign, there is a uniform Lipschitz bound on g''. The source 05-shape-law critical C^{2,1} theorem yields uniform linearity on this interval.

For r≤r₀, a/r⁵≥L₀/r. Using (2), h''≤K₀−12a/r⁵≤0 for r̄≤1. Thus h is nonnegative concave on this graph piece. On any subinterval of length l, a nonnegative concave function with maximum M has h≥M/4 on its middle half: interpolate between a maximizer and the relevant endpoint. Consequently its middle-half integral is at least lM/8, hence at least one eighth of the full integral. If h is identically zero the source permits arbitrary balanced weights. The monograph exponential A' and E factors are uniformly comparable to one after ordinary parameter normalization, so this middle-fraction bound gives uniformly balanced secants, exactly the sufficient hypothesis of its counting proof. This interval also has uniform linear strong-net cost. Combining at most two intervals costs a constant factor in either incidence orientation. Thus no negative-pole sector can cause an unbounded linear constant.

## 3. Positive-pole sectors with a positive background deficit are also uniform

Suppose σ=+1 but the limiting endpoint has |g_*'|<λ or g_*''<m. In either case its background critical deficit is strictly positive. Uniform analyticity of φ_bg in the coefficient neighborhood implies H≥η>0 on a sufficiently short fixed node chart for all sufficiently close laws. In (2) the positive term dominates its relative O(r) error on that chart, hence h≥η throughout actual graph branches there. The original bounds already give a uniform upper bound on h. It follows that on every short interval its middle half carries a positive constant fraction of its integral, giving uniform balanced-secants exactly as before.

Therefore a positive-pole sector can evade these arguments only at a limiting point with **both** |g_*'|=λ and g_*''=m (the critical budget is saturated in the limiting graph). This does not prove that it actually has superlinear nets.

## 4. Compactness and endpoint localization

Suppose the uniform linear constant fails in the stated class. Take a sequence of graphs/laws with relevant net costs divided by R tending to infinity. Polynomial coefficient compactness and the uniform slope/Lipschitz-first-derivative bounds allow a subsequence with F_n→F_* and g_n→g_* in C¹ by Arzelà–Ascoli. The limit graph satisfies the same C^{1,1} bounds and F_*(s,g_*(s))=0. The fixed irreducible cubic theorem proves g_* extends analytically locally throughout its compact domain.

Away from singular points of F_* lying on the graph, F_{*,y} is nonzero (finite-slope graph and differentiated equation). In any compact such patch, F_{n,y} stays uniformly separated from zero along the nearby graphs. Implicit differentiation three times gives
   F_y g'''=−[F_{xxx}+3F_{xxy}g'+3F_{xyy}(g')²+F_{yyy}(g')³
                  +3(F_{xy}+F_{yy}g')g''].
All numerator terms are bounded uniformly on the compact normalized graph box, so g''' is uniformly bounded. This gives uniform linearity there by the source theorem.

An irreducible cubic has at most one distinct real singular point: if it had two, restricting to the line through them gives a polynomial of degree at most three with two double zeros, so the line is a factor. If a singular point lies on the C^{1,1} limit graph, the fixed-cubic local classification proves its tangent is simple; hence it is an ordinary real node. The nearby node-normal-form coefficients and the actual small-slope chart are well controlled by coefficient and C¹ convergence.

If the limit node's abscissa is strictly inside (0,b), the nearby critical abscissa lies in the graph domain for large n, and the entire actual graph near it belongs to the small-slope chart. The clearance theorem forces ρ_n=0 because there is a graph point at x=0. On such laws the graph is the uniformly analytic branch Ψ(x,0) throughout the node chart, including continuity through zero. It too has uniform linear cost. This also handles any endpoint-node subsequence with ρ_n=0. Combine the finitely many fixed charts (near-node, away-node) by summing primal nets or dividing the dual absolute threshold among their parts. If all patches are uniformly linear, the assumed divergent net-cost ratio is impossible.

The only remaining case is a node at a graph-domain endpoint, with ρ_n≠0. Clearance then implies the nearby critical abscissa is outside the domain on that endpoint side; otherwise its graph point would be in the local small-slope chart. Pass to a subsequence with fixed σ on the actual chart. The negative sign case is uniformly linear by Section 2. The positive case with a noncritical background is uniform by Section 3. Thus the listed conditions are necessary for any unbounded uniform constant. They are not claimed sufficient.

## 5. Independent exact higher-derivative check

The companion rational checker uses exact polynomial equations through degree four in a local Taylor variable and solves each derivative coefficient by dividing by the actual implicit F_y. It independently encloses the background branch by directed rational root bisection. The outward 640-bit interval calculations verify the normalized residuals in (1) through order four and all three actual deficit expressions in (2), with both signs of x and mixed cubic coefficients. On 180 deterministic rational node marks, all 900 derivative and 540 deficit interval inequalities pass. The uniform-net conclusions use the analytic concavity/compactness argument, not these finite samples.
