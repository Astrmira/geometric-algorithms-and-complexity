# Arbitrarily straight analytic query curves can force complete rank navigation

**Theorem.** For every n≥2 and every ε>0, there exist n distinct rational Euclidean sites p_i in R⁵ and a polynomial query curve γ:[0,1]→R⁵ such that:

1. All sites lie in the ball of radius 2, and pairwise distances are at least 1/(2n).
2. γ is injective, regular and lies within ε of the unit straight segment γ₀(s)=(s,0,0,0,0). In fact for every integer j≥0 simultaneously,

       sup_{0≤s≤1} ||γ^{(j)}(s)−γ₀^{(j)}(s)|| ≤ ε.

   Thus speed, length and curvature can be arbitrarily close to those of the straight segment. No restriction on polynomial degree as n grows is asserted.
3. For every ordered pair of distinct site labels (a,b), some rational parameter/query witness has strict first nearest label b and strict second nearest label a. The remaining labels, if any, all have strictly larger squared distance than a.

Consequently any all-query/all-source rank-halving graph at cutoff s=1 must contain all n(n−1) directed arcs. The affine-line query law Θ(n log n) therefore has no extension to smooth or analytic curves based merely on arbitrarily small uniform geometric derivative perturbations, even when stock radius and pairwise separation are controlled. This is a rank-semantics obstruction, not a lower bound for all approximate metric ANN methods.

## 1. Quartic ordered-pair score witnesses

Let r_i=i/n∈(0,1], i=1,...,n. Consider affine scores in a three-coordinate query x:

    h_r(x)=r⁴+x₁r+x₂r²+x₃r³.

For distinct r=a,b, the polynomial (r−a)²(r−b)² expands as

    r⁴−2(a+b)r³+(a²+4ab+b²)r²−2ab(a+b)r+a²b².

The common constant a²b² does not change ordering. At x=(-2ab(a+b), a²+4ab+b², −2(a+b)), the two scores for a,b are equal and strictly lower than all others. Every other r differs from both a and b by at least 1/n, giving the strict gap at least n⁻⁴. Perturb x₁ by ±η with η=1/(8n⁴): between any two labels the resulting score difference changes by absolute value ≤η, since r∈[0,1]. Hence the lower two labels stay strictly separated from all others; their mutual difference is exactly ±η(a−b), with magnitude ≥η/n. Choosing opposite signs realizes both ordered first/second pairs. All witness coordinates rational, uniformly bounded, and every comparison necessary to the claimed rank order has margin at least η/n. Let x_h, h=1,...,n(n−1), enumerate these ordered witnesses.

## 2. Interpolation with arbitrarily tiny derivative perturbation

Choose distinct strictly increasing rational parameters s_h in (0,1), e.g. h/(n(n−1)+1). Interpolate the three coordinate values x_h by a single vector polynomial X(s)∈R³ using ordinary componentwise Lagrange interpolation. Its coefficients are rational, degree ≤n(n−1)−1. Because all derivatives beyond its degree vanish, the finite norm

    D=max(1, max_{j≥0} sup_{s∈[0,1]} ||X^{(j)}(s)||)

is finite. Choose a sufficiently small positive rational κ≤min(1,ε/D). Define

    γ(s)=(s, κ X₁(s), κ X₂(s), κ X₃(s), 0).

At each witness s_h its transverse query is exactly κ x_h. All derivative closeness assertions hold simultaneously by construction. This is an entire polynomial map, not merely piecewise smoothing. Its first coordinate is s so injectivity and regularity are immediate. For example speed lies in [1,sqrt(1+ε²)], its arc length does also, and curvature is bounded by ε (since speed≥1 and ||γ''||≤ε). All specified parameters and witness points are rational.

## 3. Actual bounded, separated rational Euclidean stock

For each grid label r, set its first four coordinates as

    (0,−r/2,−r²/2,−r³/2).

Choose a positive last coordinate approximating

    z_r* = sqrt(2+κr⁴−(r²+r⁴+r⁶)/4).

The radicand is at least 2−3/4=5/4 and at most 3. Choose positive rational z_r sufficiently close that squared error e_r=(z_r*)²−z_r² satisfies |e_r|<κ η/(8n), and (if desired) z_r≤z_r*, giving norms squared ≤2+κ≤3. Let p_r be this actual rational site. Its norm is <2 and the first nonzero coordinate alone separates distinct labels by at least 1/(2n), independently of κ.

At witness s_h, expand actual squared distance:

    ||γ(s_h)−p_r||²
       = ||γ(s_h)||²+2+κ [r⁴+x_{h,1}r+x_{h,2}r²+x_{h,3}r³]−e_r.

The longitudinal query coordinate s_h contributes only to the common squared query norm because all site longitudinal coordinates are zero. The first/second ordering is exactly that of the known affine witness scores, since every required comparison has pre-rounding margin at least κη/n, while perturbing any pair of intercepts changes the score difference by <κη/(4n). Hence all claimed ordered pair witnesses survive in actual Euclidean squared distances.

At a witness with b first and a second, source a has rank2 and the only permissible rank-halving outgoing neighbor is b. Therefore every ordered edge a→b is forced, for all n(n−1) pairs.

## 4. Interpretation: geometry versus ranking discontinuity

This construction fixes the stock diameter and a natural O(1/n) separation independently of the tube width κ, so the effect is not simply caused by collapsing the entire dataset toward a point. The relative ranking margins do tend to zero with κ, as they must; the result shows why curvature/length/derivative closeness alone does not control exact rankings. A separate positive theorem uses bounded pair crossing complexity (e.g. polynomial curve of fixed degree, independently of n), and another positive margin-transfer observation controls rank ambiguity inside a narrow tube. The present polynomial degree grows quadratically with n and therefore does not contradict the fixed-degree theorem.

No claim is made that this worst-case stock or query family resembles typical embedding workloads, or that metric-distance approximations need complete graphs. It is an exact obstruction to using intrinsic smooth geometry alone as a sufficient hypothesis for the specified discrete rank navigation property.
