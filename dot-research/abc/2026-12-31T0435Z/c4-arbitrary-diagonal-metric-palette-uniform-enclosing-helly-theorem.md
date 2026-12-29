# Exact uniform enclosing Helly numbers for arbitrary diagonal metric palettes (all d and 1<p<∞)

## Statement

Fix d≥1 and 1<p<∞. For q∈(0,∞)^d let the weighted L_p unit ball be

    B_q={x : sum_{l=1}^d q_l |x_l|^p ≤ 1}.

For any nonempty palette Q⊆(0,∞)^d, its enclosing Helly number h(Q) is the least h such that any finite point stock not contained in a translate of an actual B_q (q∈Q) has a substock of at most h points not so contained. We treat open balls separately with strict inequality. For p=2 these are completely arbitrary axis-parallel ellipsoids, with inverse squared semiaxis coefficients q. No ordering, regularity, connectedness, shape law, or compactness is required.

Define κ_+(Q) as the supremum of finite positive-exposed subset sizes: a subset {q_1,...,q_k} is positive-exposed if for each i some v_i∈(0,∞)^d satisfies

    q_i·v_i=1,   q_j·v_i<1 for all j≠i.

This is convex independence in positive supporting directions. Equivalently each q_i is outside the closed convex down-set conv({q_j:j≠i})−R^d_{≥0}: strict separation gives a nonnegative normal (finiteness and the unbounded negative orthant force nonnegativity), and a sufficiently small positive-vector perturbation preserves strictness. Normalize by q_i·v_i>0. A singleton always qualifies; the extended integer κ_+=∞ is allowed.

**Theorem.** For every Q, h(Q)≤(d+1)κ_+(Q), and

    sup_{∅≠S⊆Q} h(S)=(d+1)κ_+(Q),

both for open and for closed containment. For every finite k-element positive-exposed subset, its own palette has a minimally infeasible stock of exactly (d+1)k actual distinct points.

This recovers the planar strict opposing-axis cup result: writing q=(r/W(r),1/W(r)), v=(α,β), the normalized exposure condition is exactly α r+β=W(r) at its own node and strict < at every other graph node. When W increases strictly and W/r decreases strictly, strict cups admit positive slopes and intercepts as established in the companion proof. In arbitrary planar portfolios, use κ_+ directly, including all dominance relations. It is *not* asserted that h(Q) equals the uniform maximum for a fixed palette with extra shapes.

## Upper bound: weighted separable center compression

For any finite stock P, denote

    m_P(q)=min_c max_{x∈P} sum_l q_l |x_l-c_l|^p.

The minimum exists by continuity and coercivity for nonempty P, and empty stock has value zero. Closed feasibility is m_P(q)≤1; open feasibility is m_P(q)<1.

Take an arbitrary minimally infeasible finite stock P={x_1,...,x_n}. At each deletion i choose an actual q_i∈Q enabling that smaller stock to fit. At a minimizing center c_i for the full stock in metric q_i, zero belongs to the convex hull of the active center gradients. Otherwise a strict separating direction would decrease every active function, and the finitely many inactive functions have positive slack; sufficiently small movement reduces the maximum, impossible.

By Carathéodory there is a support T_i of ≤d+1 active sites with positive weights ω summing to 1 and weighted active gradient sum zero. Since each coordinate derivative in the weighted sum is q_{i,l} times the derivative of the one-coordinate function F_l(z)=sum_{x∈T_i} ω_x |x_l−z|^p, and q_{i,l}>0, every F_l has derivative zero at c_{i,l}. The differentiable convex functions F_l are minimized there. Thus the vector

    L_{i,l} = F_l(c_{i,l}) = min_z F_l(z) ≥ 0

does not depend on the new tested metric q. For every stock U containing T_i, every center c, and every q>0,

    max_{x∈U} sum_l q_l |x_l−c_l|^p ≥ sum_l q_l F_l(c_l) ≥ q·L_i.

In particular m_U(q)≥q·L_i. The equality m_P(q_i)=q_i·L_i follows because support sites are active at c_i. At p=2 this is the usual variance vector. 

Call a line/normal i covering index j if q_j·L_i>1 for closed balls, or ≥1 for open balls. Every i is covered by its own normal, by failure of full stock at all palette shapes. A covered j must belong to T_i because otherwise T_i⊆P\x_j and the variance lower bound contradicts actual deletion feasibility at q_j.

Take an inclusion-minimal subcover over the finite indexed deletion nodes. Each of its m normals has a private covered index j, not covered by any other selected normal. Distinct private nodes have different coefficient vectors, since identical q values have identical coverage. For each selected normal L normalize it by q_j·L. In the closed case this denominator is >1, other private values were ≤1; in the open case denominator is ≥1, other private values were <1. Thus the normalized L is nonnegative, equals 1 at its private node, and strictly <1 at every other private node. Perturb it by a sufficiently small positive vector and renormalize to keep the strict inequalities: the finite strict slacks guarantee this. The m private nodes now form a positive-exposed subset, m≤κ_+(Q). Every n index is covered and can belong only to the support of the covering normal. Consequently n≤sum_i |T_i|≤(d+1)m. This proves upper bound without assuming Q finite.

## Lower bound: strict flat simplex degeneration

Choose k positive-exposed nodes and exposing v_i>0 as above. In metric q_i let z_i=(v_{i,l}^{1/p})_l. It is an actual unit boundary point, strictly inside every other selected target metric's unit ball at center zero. Distinct exposing vectors yield distinct positive z_i: if v_i=v_j, strict cross exposure at q_j would contradict q_j·v_j=1.

The following local construction works at each such z independently. For q=q_i put Φ(x)=sum_l q_l |x_l|^p and G(x)=∇Φ(x). Since 1<p<∞, G is an odd coordinatewise homeomorphism of R^d; homogeneity gives G(t x)=t^{p−1}G(x) for t>0. Given any nonzero gradient direction n, invert G and normalize the inverse to Φ=1; its gradient lies on that ray. This map into the unit boundary depends continuously on the ray.

Take n=G(z)≠0. In n^⊥ choose d affinely independent tangent vectors u_1,...,u_d summing to zero; for d=1 take sole u_1=0. For example a regular (d−1)-simplex centered at zero. For h>0 choose a unit boundary stock T(h) with one site -z (gradient ray -n), and d sites with gradient rays n+h u_1,...,n+h u_d. The latter converge to z as h→0. All d+1 sites distinct: the rays differ and the odd gradient homeomorphism ensures distinct points; d=1 has just the two opposite sites. The d+1 gradient rays admit a strictly positive linear dependence (subtract d copies of n via -n, and the u_i sum zero). Their positive rescalings to actual gradients have the same property. Every d rays are linearly independent: all d positive rays are independent by affine independence in the tangent plane; replacing one by -n preserves independence because any d−1 of the centered-simplex tangent vectors are independent. For d=1 every ray is nonzero. Thus after any one deletion the remaining gradient vectors have convex hull strictly separated from zero. 

For the full stock, the convex maximum of Φ(x−c) is minimized at c=0 with value 1: weight the active functions by the positive dependence weights normalized to sum 1. Their weighted center gradient vanishes and the weighted convex objective is globally minimized at zero with value 1. The maximum is at least this weighted minimum. For any deletion, choose a unit vector e with G(x)·e>0 on all retained sites, guaranteed by the strict separation. For sufficiently small t>0, moving the center to t e makes all Φ(x−t e)<1 by differentiation; additionally pick t≤h. 

After all d+1 deletion-center choices have been made, scale every point in the local stock, and every chosen center, by a common factor σ>1 sufficiently close to 1, with σ−1≤h. All finitely many deletion inequalities remain strict, whereas the full-stock optimum is exactly σ^p>1 by homogeneity (scaling the minimizing center along with sites). The local stock thus cannot be contained in any closed own target ball and each deletion is strictly contained by a chosen center tending to zero. All local stock points tend to ±z as h→0.

Carry this out at each of the k target metrics with one common sufficiently small h. The finite cross margin Φ_j(±z_i)<1 holds for i≠j. Continuity shows that all points of group i lie strictly inside target j at any of its chosen tiny center shifts, for sufficiently small h; all cross inequalities persist uniformly over the finite sample. Distinct target z_i make the different groups distinct; within each group distinctness was already shown. The full union is infeasible at every actual selected metric due to its own local stock. Deleting any point selects that group's metric and tiny center; the remaining local points and every other group fit strictly. This gives (d+1)k minimally infeasible points simultaneously for open and closed containment. Taking all finite positive-exposed subsets gives exact uniform equality, including ∞.

## Scope and independent exact replay

The result is for arbitrary diagonal positive metrics and p>1. Rotated general ellipsoids are not directly covered: while the upper proof has a covariance-matrix analogue at p=2, a positive semidefinite exposing normal need not be rank one. The lower construction uses multiplicative coordinatewise square roots / p-th roots of an exposing vector and relies on one isolating diameter. No claim is made for nonseparable quadratic forms, p=1, p=∞, or the full-palette optimum when extra shapes are present.

The rational replay concentrates on physical ellipsoids p=2. It constructs rational genuinely strict stocks in dimensions 1,2,3,4,5,6,8. Positive exposure is checked exactly; approximate tangent frames are used only to construct candidates, not as certificates. Every single-deletion physical norm sign is checked by Fraction arithmetic. At each target an independent circumsphere reconstruction solves d exact linear equations, then reconstructs positive barycentric weights and all full-stock containment inequalities. These certify its actual minimum enclosing ball radius>1, using the exact weighted variance identity, and check the resulting normal cover isolates each private target. Eight finite banks, 157 distinct actual points, 4,346 strict deletion signs, 29 MEB obstructions, 129 positive exposure signs and 129 normal-cover signs. The finite replay does not replace the dimension-independent proof.
