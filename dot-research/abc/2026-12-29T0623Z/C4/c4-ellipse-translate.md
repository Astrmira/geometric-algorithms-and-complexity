# C4: exact two-shape criterion for translates of arbitrarily oriented ellipses

**Scope.** A shape is an SPD real two-by-two matrix A, with ellipse E(A) = {x : xᵀA⁻¹x ≤ 1}. All translations are allowed. Two shapes are called compatible if any two noncoincident translated boundaries have at most two distinct common points. Coincident copies count once. We allow arbitrary orientation and scale. This is a statement about one geometric mechanism for linear strong nets, not a converse to linear net size, and does not improve the seven-point critical number g*.

**Project comparison.** The proof of the outer-slope estimate in [chapter 5](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e/paper/geometric-transversals/chapters/05-global.tex) gives a triangle-side obstruction for axis-aligned affine laws with slope of absolute value at least three. We use that elementary observation directly and supply the converse translation, remove the common-axis restriction, and turn the result into a rational certificate and a sharp angular threshold. The formulation extends the cited project result. No claim of bibliographical priority is made; curvature-radius tests for convex Minkowski summands are classical.

## One cubic test, necessary and sufficient

Given A,B put a=det A, b=det B, z=tr(adj(A)B), and

    P(A,B) = z³ − 3ab z − ab(a+b).

Then all translates are compatible **iff P≤0**. If P>0 there is a translation with exactly four transverse boundary crossings (no counting of double contacts). The expression is symmetric and under the common change A→LALᵀ, B→LBLᵀ it is multiplied by (det L)⁶. In particular the comparison needs no eigenvectors, roots, or trigonometry for rational data. P=0 is on the compatible side.

**Proof.** Normalize by a common invertible linear map and rotation: A=I and B=diag(α²,β²), α≥β>0. The normalized invariant is (α⁴−β²)(α²−β⁴), by writing z=u+v,b=uv with u=α²,v=β². These two factors cannot both be negative under α≥β. If three distinct points lie on both boundaries they form a noncollinear triangle. Its three side lengths have product four times its area, since its circumradius is one. Under diag(1/α,1/β), this holds a second time; translations do not affect the computation. Thus the product of the three side-length stretch factors equals 1/(αβ). For α>β this product is strictly between α⁻³ and β⁻³: a nondegenerate triangle cannot have all three sides parallel to an extremal axis. Hence α²>β and α>β², or P>0. For α=β the boundaries are circles after normalization and may be treated directly, including exact coincidence.

Conversely suppose P>0. If αβ<1 exchange the shapes, normalize again and reorder axes: the pair is now (1/β,1/α). Therefore assume αβ≥1; α>1. Translate the ellipse to center (t,0). Comparing the two values of y² over a fixed x gives the quadratic

    H_t(x) = β²−1 + x² − q(x−t)²,          q=β²/α²<1.

It suffices to make H_t(−1),H_t(1)>0 and H_t(x₀)<0 for some −1<x₀<1. The two changes of sign give two distinct simple roots inside the interval; each has two choices of nonzero y, and nonzero H' there gives transversality. If β<1 use t=x₀=0. Otherwise α>β²≥1. Set e=1−β²/α>0, δ=min(1,e/(1−q)), x₀=1−δ, t₀=1−α. At t=t₀, H(1)=0 and H(x₀)=−2eδ+(1−q)δ²≤−eδ. Choose

    η = min((α−1)/2, eδ/(4qα)),     t=t₀+η.

Now both endpoints lie strictly within the ellipse's horizontal projection, so their H values are positive. For x₀∈[0,1] one has H_t(x₀)−H_t₀(x₀) = qη(2(x₀−t₀)−η) ≤ 2qαη ≤ eδ/2. This yields strict negativity and four crossings. All choices are rational when the normalized semiaxes are rational. Symmetry and common-affine covariance also follow immediately from the generalized trace and determinant. □

## Shape banks and rotation budget

Set K(A)=A/(det A)^(2/3). Compatibility is equivalent to K(A),K(B) being comparable in the Loewner order. Indeed normalize A to I. If αβ≥1 then compatibility is β²≥α (including identical circles); equivalently the largest eigenvalue of K(B) is at most one. The opposite determinant order is the exchanged case; normalization preserves the Loewner order by a common positive scalar and congruence. For equal determinants compatibility means A=B.

For finitely many distinct shapes, sorting by area and testing P on adjacent pairs certifies whether all translates from the bank have the pseudodisk property: these tests form a transitive decreasing Loewner chain. A failed adjacent pair itself supplies a four-crossing witness. The minimum number of translation-closed pseudodisk shape classes in a partition is precisely the width w of this finite poset (Dilworth); it can be computed by bipartite chain-cover matching. The qualifier “translation-closed” matters: an already drawn finite list in special positions can have fewer crossings. Reusing the project's linear bounds on primal and dual pseudodisk nets gives O(wR) strong-net upper bounds at relative threshold 1/R. For primal, union a net on the same sites for each chain; for dual, partition data ellipses by chain, and every heavy location is relatively heavy inside at least one nonempty chain. Sublinear dependence on w, or necessity of w for net cost, is NOT asserted.

For an explicit angular phase boundary consider two shapes of the same semiaxis ratio r≥1, the second scaled by s≥1 and rotated through θ from the first. Then compatibility holds **iff**

    |sin θ|(r−1/r) ≤ s^(1/3)−s^(−1/3).

To see this, normalize to A=diag(r²,1), B=s²Rθ A Rθᵀ. The generalized trace of A⁻¹B is T=s²[2+(r−1/r)²sin²θ] and determinant D=s⁴. For D≥1 the compatibility test says the smaller generalized eigenvalue is at least D^(1/3). Since the product is D, the trace is allowed up to D^(1/3)+D^(2/3). Substitution gives the claim, including equal area and r=1. Example: r=13/4, s=125/64. The boundary is |sin θ|=13/85. For the rational circle parametrization tan(θ/2)=1/14,1/13,1/12, the first angle is compatible, the middle has P=0 and remains compatible, and the last permits four transverse crossings. A positive angular budget is thus sharply necessary as well as sufficient; checking only the scale change is insufficient.

For completeness, write any shape as A=e^(2g)S for det S=1, and define δ(S,T)=arcosh(tr(S⁻¹T)/2). The eigenvalues of S⁻¹T are e^{±δ}. The same Loewner criterion yields 2|g₂−g₁|/3 ≥ δ(S₁,S₂). For S=Rθ diag(e^(2h),e^(−2h))Rθᵀ the right hand side has cosh equal to cosh(2h₁)cosh(2h₂)−cos(2θ₂−2θ₁)sinh(2h₁)sinh(2h₂). On a common-axis law this reduces to |g₂−g₁|≥3|h₂−h₁|. This condition is necessary for pseudodisks under all translations, not necessary for linear strong nets on arbitrary finite geometries.

## Exact arithmetic controls

Run the accompanying **c4-ellipse-translate-replay.js** with Node.js. It performs rational/integer tests, never estimates intersection numbers by sampling angles. The two-root certificate uses opposite signs in disjoint intervals of the actual quadratic and accounts for exactly four intersections. Finite controls are independent sanity checks; the general result is the proof above.

- 64 reduced positive rational semiaxes, 2,080 unordered pairs: P<0 on 594, P=0 on 5, P>0 on 1,481.
- All 1,481 inadmissible pairs have exact sign-bracket witnesses: 782 concentric straddling cases, 699 off-center nested cases, 406 role swaps.
- 8,320 exact congruence checks (including reflection, shear and rational rotation).
- 2,043 rational rotation tests of the independent sine-budget formula versus the direct determinant polynomial: 1,226 negative, 7 zero, 810 positive. Includes the 14/13/12 half-angle test above.

**Remaining frontier.** The structural sharpness above does not determine the extremal seven-site ratio, improve the uniform inner-slope primal epsilon-net bound, or equate failure of the pseudodisk hypothesis with a superlinear lower bound. These remain separate problems.
