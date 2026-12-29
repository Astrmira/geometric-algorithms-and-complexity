# Hybrid exact affine chain repairs improve the explicit clearance constant (not the order)

For fixed 1<λ<3, let V be the equivariant cap-repair body from c4-quadratic-affine-chain-repair-theorem.md, with unit-normal support h_V, horizontal support r=1−α_λ=2 sqrt(2(λ−1))/(λ+1), and vertical support 1. Both V_s=T_s V and any scaled-axis rectangle R_s=T_s R are increasing Minkowski summand chains, because both axes increase and the rectangle differences are rectangles. Each lies in the corresponding affine-law ellipse if the base rectangle half-widths (p,q) satisfy p²+q²≤1. Any fixed Minkowski convex mixture of these two shape sequences is still an exact chain and still contained in that ellipse. One can optimize the mixture's inner containment fraction explicitly.

On the first-quadrant unit normal circle write u=|n_x|. The cap support h_V(u) is constant 1 on u≤u0, and on the tip branch equals
    r u+C u^(1−p0)(1−u²)^(p0/2),  p0=(λ+1)/2, u0²=p0−1.
Its first derivatives agree with the constant branch at u0. Direct differentiation of F(u)=u^(1−p0)(1−u²)^(p0/2) gives
    F''/F = p0(p0−u²−1)/(u²(1−u²)²) ≤0   for u²≥p0−1.
Therefore h_V as a function of u∈[0,1] is concave. A rectangle's support p u+q sqrt(1−u²) is also concave there. Every convex mixture is concave, so its minimum directional support occurs at an axis, and the inner-ball fraction is exactly the smaller of its two axial supports.

Now the cap's axial support point is C0=(r,1), and the possible inscribed rectangle axial pairs form the first quadrant of the unit disk. For the mixture, the optimum equal-axis point is the largest positive diagonal point in the convex hull of C0 and that quarter disk. If r≤sqrt(2)−1, its x+y cannot exceed sqrt(2), so the uniform fraction 1/sqrt(2) is best within this mixture family. If r>sqrt(2)−1, the second tangent from C0 to the unit disk has contact point
    (p,q)=(2r/(1+r²),(1−r²)/(1+r²)),
because p²+q²=1 and rp+q=1. This contact lies strictly below the diagonal while the cap lies above it. The tangent line p x+q y=1 bounds the entire hull on the supporting side, and its intersection with the diagonal lies on the segment C0—(p,q). Therefore
    γ_hybrid=(1+r²)/(1+2r−r²).
The mixture weight on the cap is t=(p−q)/(p−q+1−r), so its axes exactly equal γ_hybrid. This fraction is strictly better than both r and 1/sqrt(2) if sqrt(2)−1<r<1. For instance γ_hybrid−r=(1−r)²(1+r)/(1+2r−r²)>0. Its near-3 loss is still Θ((3−λ)²), with slightly improved higher-order constants; at λ↓1 it retains the sharp fixed-axis limit.

Use the actual chain T_s(t V+(1−t)R) as inner repair. Every ellipse trace with included relative clearance δ>1−γ_hybrid is retained by a common slight shrink and optional finite chain-preserving smoothing; robust primal nets are linear across the unbounded parameter interval. This is the optimum within this two-source Minkowski-mixture construction, not a claimed global optimum over all convex chain repairs.

Exact controls: symbolic differentiation checks the cap concavity, and actual algebraic support tangency and mixture axes are verified at six λ values. For λ=2 the cap support has x=2sqrt(2)/3 and explicit cubic boundary. The hybrid gives a strictly larger x-axis point than the cap alone. Its normalized body is t V Minkowski-added to a centered rectangle. Since V is unconditional and coordinatewise downward closed in the first quadrant, an actual point (x,y) belongs to this mixture iff the residual (max(|x|−(1−t)p,0),max(|y|−(1−t)q,0)) belongs to t V. The replay uses this exact membership rule and verifies a rational target x=118/125, y=0 strictly outside the old cap but strictly inside the hybrid, together with ordinary containment checks. No numerical approximation is used for the inequalities.
