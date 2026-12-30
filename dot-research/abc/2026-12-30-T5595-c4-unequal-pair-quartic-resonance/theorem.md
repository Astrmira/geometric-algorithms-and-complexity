# Quartic area-slack law and actual optimal tilt near every nontrivial triangular-lattice resonance

This strengthens the exact unequal-area baseline-threshold packet c4_unequal_pair_exact_baseline_threshold. For the actual unit circle plus actual ellipse x^T diag(k²,k^(−2)) x≤r² with r≥1, arbitrary-stock optimal weak piercing density equals the circle baseline iff r²≥T(k), where
     T(k)=min_A min_{W≻0, det W=1, tr(W A A^T)=k²+k^(−2)} Φ(W).
Here A ranges over the genuine automorphisms of the reference equilateral triangular lattice, and Φ(W) is the reference primitive circumradius squared. This exact characterization keeps arbitrary different metric primitives. We compute its threshold response up to fourth order near any **nonzero arithmetic resonance** λ>1, including the shape orientation of the optimal actual primitive.

Fix such λ and one genuine A with largest singular value λ. Let α_L be its physical high left singular axis, d=2logλ. Choose a side ε∈{+1,−1} and put k=λ exp(εΔ), Δ>0 tending to zero. Let α0=α_L on the increasing side and α0=α_L+π/2 on the decreasing side. Write C=cos(6α0), S=sin(6α0). Then the exact constrained optimum corresponding to this A is
        T_A(k)=1+3Δ²+2C Δ³+(1+3C²)Δ⁴+O_A(Δ⁵),            (1)
and for its unique optimal determinant-one metric W close to I the high-axis tilt satisfies
        α_opt−α0=(S/2)Δ+O_A(Δ²) modulo π.                  (2)
Thus the obvious geodesically aligned trial is generally NOT optimal at fourth order: it would have quartic coefficient four, whereas optimizing the actual orientation gives 1+3C². The fourth-order gain is exactly 3S² Δ⁴.

The set of automorphisms with that fixed λ is finite. Other resonances cannot compete sufficiently close (by the isolated arithmetic spectrum and the earlier lower P_-(max{k²/λ(A)²,λ(A)²/k²}) bound). Consequently if C_ε(λ) is the minimum of C among these actual maps on the chosen side, the unrestricted physical baseline threshold has the full expansion
       T(k)=1+3Δ²+2 C_ε(λ)Δ³+(1+3 C_ε(λ)²)Δ⁴+O_λ(Δ⁵).
Ties at cubic order automatically agree at quartic order. This determines an actual phase boundary for arbitrary supplies; it does NOT give the complete density value below the boundary.

## 1. Exact hyperbolic trace equation

Write the eigenvalues of W as exp(t), exp(−t), t≥0, high axis α. In trace-zero tangent angle ψ=2(α−α0) the trace constraint is exactly
    cosh(d+ε u)=cosh d cosh t + ε sinh d sinh t cos ψ,
                         u=2Δ.                           (3)
Indeed the two determinant-one SPD matrices multiply with half-trace cosh d cosh t + sinh d sinh t cos 2(α−α_L). Both sides are positive real with d+εu>0 locally. The aligned trial ψ=0 has t=u and is feasible. Its exact physical radius product has expansion, uniformly over angles,
    Φ(W)=1+3t²/4 + t³ cos(6α)/4 + t⁴/4 + O(t⁵),          (4)
obtained by expanding the two actual radial products P_±(exp t) and their cosine weights. It is analytic in t and angle with all derivatives of any fixed order uniformly bounded near zero.

Any constrained minimizer has t≥u by the hyperbolic triangle inequality (or the maximum-eigenvalue order inequalities), and has cost no larger than the aligned trial 1+3u²/4+O(u³). Since Φ≥P_-(exp t), with its unique minimum at t=0 and leading excess 3t²/4, this entails t→0 and t/u→1. The trace equation expanded at t,u=0 gives ε sinh d · u = ε sinh d · t cosψ+O(u²+t²). Since d>0, it follows that cosψ→1, so every minimizer lies in an arbitrarily small neighborhood of the aligned tangent angle modulo 2π. This step excludes remote stationary branches and does not assume alignment in advance.

## 2. Analytic elimination and unique minimizer

For ψ in a fixed sufficiently small neighborhood of zero, solve (3) as t=u v(u,ψ). Divide the analytic trace equation by u, extending analytically to u=0; there the equation becomes ε sinh d (1−v cosψ)=0. Its v derivative is nonzero, so the analytic implicit function theorem gives a unique local solution v(u,ψ), analytic jointly up to u=0, with v(0,ψ)=1/cosψ. This covers all minimizers by the preceding localization. In particular v(u,0)=1 exactly, and it is even in ψ. Differentiating (3) with respect to ψ² at zero (or twice in ψ) gives the quadratic angular coefficient of t:
    ∂_{ψ²} t(u,0) = sinh d sinh u / [2 sinh(d+εu)]
                  = u/2+O_A(u²).
Joint analyticity and evenness now imply, uniformly near zero,
    t = u + (u/2+O_A(u²)) ψ² + O_A(u ψ⁴).                (5)

Subtract one from the objective and divide by u²: the resulting function G(u,ψ) is analytic near (0,0) by (4) and the elimination t=u v. Its leading G(0,ψ)=3/(4 cos²ψ) has gradient zero and Hessian 3/2 at zero. Shrink the fixed angular interval so G(0,·) has strictly positive Hessian there. Joint continuity preserves positive Hessian for all small u. Thus every global minimizer, already localized to the interval, is the unique critical point given by the implicit function theorem. At ψ=0, t=u and its ψ derivative is zero. Equation (4) with cos(6α)=cos(6α0+3ψ) yields
       ∂ψ G(u,0)=−(3/4) S u + O_A(u²).
Consequently its unique stationary angular displacement is
       ψ(u)=(S/2)u+O_A(u²).
This establishes (2). It also proves uniqueness of the actual W near I for the fixed A, not uniqueness across symmetry-related A.

## 3. Fourth-order result and arithmetic selection

For a path ψ=p u+O(u²), (5) gives t=u+(p²/2)u³+O(u⁴). Using (4),
 Φ(W)=1+3u²/4+C u³/4
           +[1/4+(3/4)p²−(3/4)S p]u⁴+O_A(u⁵).
The optimal p=S/2 gives fourth coefficient 1/4−3S²/16. Substitute u=2Δ:
    16(1/4−3S²/16)=4−3S²=1+3C²,
which is (1). If S=0 the fourth-order gain is zero; otherwise the exact optimized orientation improves the aligned upper trial by a strict fourth-order amount for all sufficiently small positive Δ.

The cubic coefficient is explicitly arithmetic. In the Eisenstein notation of the preceding packet, U=δu_c,V=δv_c (where u_c,v_c are complex linear/conjugate-linear coefficients and δ=i sqrt3), N=|V|²>0. Since arg α_L=(arg U+arg V−π)/2 modulo π, one has
    cos(6α_L)=−Re(U³ V³)/[N(N+3)]^(3/2).
On the decreasing side the cosine and sine each change sign. Thus finite norm-pair lists determine the exact two one-sided coefficients C_ε(λ) and hence both quartic coefficients. This is distinct from the earlier both-deformable Bravais cubic coefficient, which involved a difference of left and right phases.

The arithmetic spectrum λ_N=(sqrt(N+3)+sqrt N)/sqrt3 is locally finite. For fixed λ, every other resonance has a positive minimum separation in log contrast in some compact surrounding interval. The earlier lower radial bound (2) of the baseline-threshold packet gives its value strictly above one when separated, while the aligned trial at λ tends to one. More distant resonances are excluded by the same bound and coercivity. Therefore for k sufficiently near λ only the finite maps with that exact λ can minimize. Among them a strictly higher cosine costs an order-Δ³ excess exceeding any order-four correction; tied cosines also have identical order-four coefficient. Taking their finite minimum gives the global expansion uniformly with O_λ(Δ⁵).

## 4. Actual independent algebraic controls

For the true physical lattice shear A=[[1,2n/sqrt3],[0,1]], n positive integer, one has N=n² and
   cos(6α_L)=n(n²−9)/(n²+3)^(3/2),
   sin(6α_L)=3sqrt3(n²−1)/(n²+3)^(3/2).
These follow by expanding the triple-angle formula from its actual high-left eigenaxis (cos2α_L=n/sqrt(n²+3), sin2α_L=sqrt3/sqrt(n²+3)). In particular n=1 has C=−1 and S=0; n=3 has C=0 and S=1, the maximal possible fourth-order angular benefit. No claim that the chosen shear alone is the minimizing phase among all maps of its norm is needed for these fixed-map controls.

The replay independently verifies the formal coefficients through exact symbolic expansion of (3) and the radial products. It then constructs actual competing feasible metric shapes for both sides and several rational contrast ratios 1+h, using the rational stereographic tangent prescription tan(ψ/2)=S h/2. Precisely this choice has ψ=(S/2)u+O(u²) since u=2log(1+h). No approximate real root is used for feasibility: exp(t) is the appropriate positive algebraic root of the quadratic trace equation. Rational enclosing intervals for every square root certify the true positive metric eigenvalue and strict improvement over the algebraic aligned trial whenever S≠0 for all sufficiently small tested h; both are real physical metric shapes allowed by (1) of the previous packet. The fourth coefficient can also be checked without transcendental logarithms: in h=e^Δ−1 the predicted trial expansion is
   1+3h²+(2C−3)h³+[15/4−3C+3C²]h⁴+O_A(h⁵).
The rational interval checks verify convergence at its expected linear normalized remainder scale. Across 7 actual shears, both sides and 3 rational ratios (42 rigorous algebraic trials), there are 36 certified strict angular improvements and 6 exact-alignment symmetry controls. The normalized h-scale remainder bounds are less than 18 for the fourth coefficient and 13 for the gain comparison. The exact n=3 fixed shear has maximal fourth-order gain 3. The optimized expansion itself is proven analytically above; the explicit trial does not need to be claimed globally minimizing at each finite h.
