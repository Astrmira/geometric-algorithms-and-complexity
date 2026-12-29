# General near-node cubic law: necessary cubic-root clearance and universal simple-pole curvature profile

Consider a real cubic polynomial with a perturbed ordinary real node and an actual finite-slope C^{1,1} graph branch in a small neighborhood of one of its limiting tangents. We show that bounded physical second derivative forces horizontal clearance of order |ρ|^{1/3} from the critical-point abscissa, and that on this regular graph region the perturbation necessarily has the same leading simple-pole curvature profile as the explicit earlier nodal example. This gives a structural reason for the hyperbolic coefficient transfer, not a complete strong-net order result.

## 1. Normal form

Let F₀ be a real polynomial of total degree three with a node whose Hessian is indefinite and nonsingular (two distinct real tangent lines). Assume the chosen tangent is nonvertical. For polynomials F sufficiently coefficient-close to F₀, there is a unique nearby critical point solving ∇F=0 by the implicit function theorem for the gradient; the Hessian there is still indefinite and nonsingular. Translate to that critical point, then shear the vertical graph coordinate by the nearby tangent slope of the quadratic form. Keep the horizontal coordinate x equal to the original abscissa minus the critical-point abscissa. The coefficient of x² in the quadratic part is zero by this shear, and the xy coefficient is nonzero because this tangent is simple. Divide the polynomial by the xy coefficient. We have the exact normal form
   F(x,y)=ρ+xy+B y²+C x³+D x²y+E xy²+J y³.                (1)
All five coefficients are bounded in absolute value by K in any sufficiently small fixed coefficient neighborhood. The parameter ρ is the normalized polynomial value at the nearby critical point; it can be either sign or zero. No cubic terms were discarded.

We prove the following directly for (1), constants depending only on K and an upper bound M for |y''|. Take a C^{1,1} graph of F=0 in a small chart with |x|,|y|,|y'|≤r and |y''|≤M a.e.; r is chosen sufficiently small in terms of K,M. The small slope assumption is precisely the chart of the chosen limiting tangent and is automatic locally along graph sequences converging in C¹ to that tangent branch.

## 2. Actual differential equations force the clearance

Set p=y'. The exact first derivative equation is F_x+F_y p=0 where
   F_x=y+3C x²+2Dxy+E y²,
   F_y=x+2B y+D x²+2Exy+3J y².
Initially |F_y|≤(1+Kr)|x|+(2K+5Kr)|y|. Using |p|≤r in the first derivative equation and absorbing terms O(Kr|y|) gives
   |y|≤4r |x|+6K x²
for sufficiently small r. Decrease r further so |y|≤|x|/(16K), taking K≥1. Then F_y=x+O(Kr|x|+K|y|), and by a further choice of r its magnitude is between |x|/2 and 2|x| when x≠0. In particular the graph is analytic at all these points by the ordinary implicit function theorem; the bound on y'' now holds pointwise there since it holds almost everywhere.

These estimates also imply that at x=0 we must have y=0; (1) then forces ρ=0. Thus for ρ≠0 the graph chart avoids x=0 entirely.

The exact second derivative equation at x≠0 is
   F_y y''+F_xx+2F_xy p+F_yy p²=0,
where F_xx=6Cx+2Dy, F_xy=1+2Dx+2Ey, and F_yy=2B+2Ex+6Jy. For small r, F_xy≥3/4, |F_xx|≤8K|x|, |F_yy|≤3K. Hence
   (3/2)|p|≤(8K+2M)|x|+3K p².
By |p|≤r the quadratic term is absorbed, proving |p|≤C_{K,M}|x|. Substituting into the first derivative equation and using |F_y|≤2|x| yields
   |y|≤C_{K,M} x². 
Substitute this in (1) to obtain
   |ρ|≤C_{K,M}|x|³.                                      (2)

Thus an actual graph with bounded physical curvature cannot approach the perturbed critical abscissa faster than order |ρ|^{1/3}. In particular the apparently stronger smoothing scales |ρ|^{1/2} of a generic nodal equation do not belong to this admissible C^{1,1} small-slope graph region. This is a necessary statement, not an assertion that every point beyond the scale is automatically admissible.

## 3. Analytic expansion, uniformly including the shrinking clearance window

Put u=y/x and w=ρ/x². For x≠0 the exact equation is
   0=w+u+B u²+x(C+D u+E u²+J u³).
The analytic implicit function theorem at (x,w,u)=(0,0,0) gives u=Ψ(x,w), because the u derivative is one there. This construction and bounds on derivatives to any fixed finite order can be taken uniform for |B|,|C|,|D|,|E|,|J|≤K: choose one small neighborhood making the u derivative at least 1/2 and use the implicit derivative formulas. Let φ(x)=x Ψ(x,0) be the actual analytic tangent branch obtained by setting ρ=0 with the same five coefficients. At (0,0), Ψ_w=−1. Consequently there are analytic functions L₁,L₂ with uniform derivative bounds on a smaller neighborhood such that
   Ψ(x,w)=Ψ(x,0)−w+w[x L₁(x,w)+w L₂(x,w)].
For example factor out w using the analytic integral difference formula, then split the analytic factor vanishing at (0,0) along the radial path. Equation (2) ensures |w|=O_{K,M}(|x|), so the whole admissible graph near the node belongs to this neighborhood. It follows that
   y(x)=φ(x)−ρ/x + ρ L₁(x,ρ/x²)
                           +(ρ²/x³)L₂(x,ρ/x²).           (3)

For 0≤k≤2, chain differentiation and w^(k)=O(w/|x|^k) bound the kth derivative of each L_i(x,w(x)) by O_{K,M}(|x|^{-k}), since |w| is small and coefficients are uniformly controlled. In particular the remainder R in (3) obeys
   |R^(k)(x)| ≤ C [ |ρ|/|x|^k + ρ²/|x|^{3+k}]
              ≤ C' |ρ|/|x|^k,      k=0,1,2,
the last inequality by (2). Thus, uniformly on the actual admissible graph region (both signs of x),
   y=φ−ρ/x+O_{K,M}(|ρ|),
   y'=φ'+ρ/x²+O_{K,M}(|ρ|/|x|),
   y''=φ''−2ρ/x³+O_{K,M}(|ρ|/x²).                         (4)

The coefficient −2ρ/x³ is determined by the exact normalized nodal value and the chosen xy coefficient. It is the universal leading singular second derivative, with a relative O(|x|) error for the singular term when ρ≠0. This gives a rigorous local reduction for shape-law families degenerating toward irreducible nodes, under physical bounded slope and curvature. It does not cover more singular/reducible limiting quadratics without separate treatment, nor establish a hitting-set upper/lower by itself.

## 4. Sharp scale and relation to the explicit lower-transfer family

The lower clearance scale in (2) cannot be replaced by a uniformly larger asymptotic scale than |ρ|^{1/3}. For instance the explicit earlier normal form with y²+xy−(m/2)x³+ρ=0, choose x∼ρ^{1/3} with positive ρ and sufficiently large fixed proportionality factor. The analytic branch formula gives y=O(x²), y' bounded and y''=m−2ρ/x³+O(x), bounded and positive for large proportionality constant. Thus graph points with actual bounded curvature can occur at this exact order (the earlier fixed-domain budget normalization also gives graph intervals approaching this scale when truncated appropriately).

The explicit nodal-limit pole transfer already constructs genuine critical-budget shape laws with this kind of pole profile and strict hyperbolic coefficient incidence tables. Equation (4) shows the rational-pole mechanism is intrinsic near any ordinary nodal degeneration satisfying the stated local chart hypotheses, rather than a peculiarity of that example. It does not imply every global near-node shape law is captured by one uniform finite table, or that those tables have superlinear net cost.

## 5. Independent rational controls

The companion checker samples 80 deterministic small rational coefficient stocks in the exact normal form (1), both signs of x and four dyadic magnitudes. It chooses an actual rational graph mark and sets ρ by the exact polynomial equality. Both graph derivatives at that mark are independently evaluated by implicit differentiation in Fraction arithmetic. The analytic zero-ρ branch is independently enclosed by directed root bisection on the simple scaled equation for u, then its derivatives are enclosed with 640-bit outward dyadic intervals. All 640 marks and 1920 exact interval-normalized residual inequalities in (4) pass. This is independent of the earlier explicit pole example and checks nonzero mixed cubic terms as well.
