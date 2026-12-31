# Exact one-sided generic finite-stock tangent palette for analytic oval germs

## Theorem

Fix n and iid angular sample θ_1,...,θ_n from any nonatomic law absolutely continuous with respect to Lebesgue measure on the angular circle. For 0<e small take the actual physical stock

    P_e={ (1+e cos3θ_i)(cosθ_i,sinθ_i) : i=1,...,n }.

Consider the true unrestricted SPD ellipse pair repertoire E(P_e), testing every other actual point and strict inside/outside inequalities, with the same quadratic shape for any request group but request-specific affine/constant terms. Define a finite tangent model on the original angular stock by the shape plane B∈R² and selectors

    V_(B,a,d)(θ)=2cos3θ+B1 cos2θ+B2 sin2θ
                             +a1 cosθ+a2 sinθ+d.                 (1)

A tangent selector realizes a pair if it is strictly negative at both selected angles and strictly positive at every other stock angle (equivalently selected equal zero and outsiders positive). Each pair may choose its own a,d; B is shared over the group. Write E_tan for the tangent minimum.

Then almost surely for this FIXED finite stock there exists a positive stock-dependent e_* such that for every 0<e<e_*,

    E(P_e)=E_tan,

and more strongly EVERY subset of pair requests is feasible by one common actual SPD shape in P_e iff it is feasible by one common tangent B in (1). In particular the one-sided finite-stock limit is exact, not merely weak upper/lower semicontinuity. This is a FULL-stock/full-pair theorem, unlike the separate uniform-in-e and n local macro asymptotic. The n-dependence of e_* is entirely uncontrolled, so this does NOT supply a global uniform n-dependent log-fifth rate.

More generally, let x_e(θ) be ANY jointly real-analytic family of regular strictly positively curved embedded ovals for e near 0 with x_0(θ)=z(θ), and not identically ellipses on a neighborhood of zero. There is a finite order k>=1 and a canonical nonzero first nonconic jet class [h] modulo span{1,cosθ,sinθ,cos2θ,sin2θ}, determined by the family. For almost every fixed finite iid AC stock, all one-common-shape request groups eventually stabilize to the tangent model

    V_(B,a,d)(θ)=h(θ)+B1 cos2θ+B2 sin2θ+a.z(θ)+d.

This stronger analytic-germ theorem is proved in §6. It applies even when the first nonconic deformation occurs at arbitrary high order after a moving affine ellipse. A fixed base ellipse other than a circle is reduced to this case by fixed invertible affine map.

The tangent plane is not the actual circle palette at e=0: at the circle itself the shape restriction's third harmonic is absent. The preceding near-round local theorem shows a genuine asymptotic distinction. Here the new issue is whether additional common-shape patterns could arise only through higher-order perturbations as e→0; we prove almost surely no, because every structural concurrence in the limiting four-node constraint line arrangement persists exactly for geometric affine-rank reasons.

No assertion for every deterministic angle stock: exceptional stocks may have additional accidental parallelism/concurrences that split at higher order. No finite precision, growth bound for e_*, or asymptotic continuum limit for E_tan is asserted.

## 1. Exact physical shape plane and finite affine halfplane constraints

Let z(θ)=(cosθ,sinθ), x_e(θ)=(1+e cos3θ)z(θ); x_0=z. For small e the curve is uniformly strictly convex positive curvature, embedded with same cyclic order of angles. Normalize any actual quadratic part to trace2, write Q=I+e Bhat with Bhat=[[B1,B2],[B2,-B1]]. This parameterizes ALL trace2 SPD matrices for e>0, precisely ||B||_2<1/e. For arbitrary affine terms write b=e a,c=-1+e d. Original restriction divided by positive e is EXACTLY

    W_e(B;θ)+a.x_e(θ)+d,
    W_e(B;θ)=2g(θ)+e g(θ)²+
            (1+e g(θ))²[B1 cos2θ+B2 sin2θ],   g=cos3θ.      (2)

For e=0 formula becomes (1) and B unconstrained. All x_e,W_e smooth analytically through zero.

Exact selected equalization is valid for every true shape (c4_positive_curvature_oval_power_final §1): interpolate a strict selector with a same-Q quadratic centered at the currently larger selected value endpoint until selected values equal; all outsiders still strictly larger than it; subtract common value. At e=0 tangent model equality is also equivalent to strict request selection. Reverse by tiny constant decrease. Forward if the strict selector has unequal selected values, relabel them so U(p)<U(q). Form a second restriction with the same W_0 and a large positive multiple of a supporting affine function uniquely minimized at q (e.g. -z(q).z(θ)). On this finite stock choose the multiple sufficiently large that q is strictly below every other point, including p. Interpolate the two restrictions with the same B: the selected value difference changes sign, and all outsider differences relative to q are strictly positive at both ends, hence throughout. At equality subtract common chosen value. This requires no SPD for the tangent restriction; all stock circle points exposed.

For chosen distinct indices p,q, impose both selected values zero. There is a particular affine solution in (2), depending affinely on B; e.g. additionally impose derivative zero at p, giving unique affine solution by strict convex tangent at p (other endpoint distinct not on tangent). Uniform bounds in e not needed here, but this solution is analytic near zero for each pair. Denote the resulting values U_0(r) on other indices r (we omit e parameter from this symbol, not setting it to zero). Every other affine solution differs by τ l(r) where l is a fixed nonzero affine linear chord-normal function vanishing at x_e(p),x_e(q), and τ∈R arbitrary. Since no three distinct curve points collinear, all outsider l(r)≠0 and sign exactly determined by circular arc side (persists as e varies). The strict outside constraints are lower bounds τ> -U_0(r)/l(r) for l(r)>0 and upper bounds τ< -U_0(s)/l(s) for l(s)<0. If one side empty, always feasible for any B. Otherwise finite strict feasibility equivalent to EVERY opposite-side outsider comparison

    U_0(s) l(r)-U_0(r) l(s)>0       (l(r)>0>l(s)).           (3)

Each comparison is an affine strict halfplane in B.

To identify its geometric line, for each unordered four-index set A define fixed sorted order of its indices and the 4×3 matrix X_e,A whose three column functions evaluated at those indices are 1,x_e1,x_e2. Its rank3. Let w_e,A be its canonical real null row, component for position i equal (-1)^i times determinant of 3×3 matrix omitting row i (positions start at zero). All four components nonzero; it annihilates all affine terms, because any three circle/oval points noncollinear. Define the line form in three homogeneous coordinates (B1,B2,α),

    L_e,A.v =
       Σ_(i∈A) w_e,A,i [ (1+e g_i)²(B1 cos2θ_i+B2 sin2θ_i)
                             +α(2g_i+e g_i²) ],              (4)

and use α=1 for shape plane. This form analytic in e and angles; its zero set is exactly affine interpolation compatibility of the four values. For a comparison (3) from this A={p,q,r,s}, complete the weights on r,s, respectively -l(s)>0,l(r)>0, by weights at p,q to annihilate all affine functions. They exist uniquely: the combination of r,s weights' affine evaluation vectors lies in the span of p,q evaluation vectors because it annihilates their one-dimensional chord-normal null function, and p,q rows independent. Thus the resulting four-row null vector is a nonzero real multiple of canonical w_e,A, sign fixed near zero (ratio at r has positive numerator and nonzero continuous denominator). The left expression of (3) equals that weighted sum of W_e, since affine contributions cancel and U_0(p)=U_0(q)=0. Therefore each comparison is one of the two strict signs of L_e,A.(B1,B2,1), with sign fixed for all small e. All requests of a given pair group impose just a finite list of such signed halfplanes, with repetitions possibly requiring conflicting signs. This is exact full outsider feasibility, not a contact approximation.

## 2. Circle tangent line formula and distinct normals almost surely nonparallel

At e=0 write z_i=e^{iθ_i}∈C (complex notation only for algebra). Let b=(B1-i B2)/2 and effective shape term W=α(z³+z^-³)+b z²+bar b z^-². Four values W_i admit affine addition giving zero iff they interpolate in the real affine span 1,cosθ,sinθ. Multiply the value equations by z_i; complexified affine span becomes polynomial degrees ≤2, since z_i times affine basis spans 1,z_i,z_i². For real-valued W, solvability with complex affine coefficients implies real solvability in real original basis: take real part of the solution to real equations. Thus four-node interpolation condition is exactly that the remainder of zW modulo the monic polynomial P_A(z)=∏_(i∈A)(z-z_i) has zero coefficient of z³. Write e_j for elementary symmetric sums of the four z_i, so e_4=∏ z_i≠0, e_3=e_4 overline(e_1) by unit modulus. The remainder coefficients of z³ for z^4,z³,z^-1,z^-2 are respectively

    e_1, 1, -1/e_4, -e_3/e_4².

First two immediate by polynomial reduction; inverse powers via
 z^-1≡-(z³-e_1 z²+e_2 z-e_3)/e_4 and multiplying by z^-1 once more. Hence compatibility condition is

    b+α e_1 -(bar b+α bar e_1)/e_4=0.

Choose real angular lifts of those indices and S_A=sum θ_i so e_4=e^{i S_A}. Multiplying by e^{i S_A/2} gives a pure imaginary equation, equivalent to the real linear form

    B1 sin(S_A/2)-B2 cos(S_A/2)
         +2α Im(e^{i S_A/2} Σ_(i∈A) z_i)=0.                  (5)

Its B normal is nonzero always. Since canonical L_0,A from (4) has this same kernel and is nonzero, the two homogeneous forms differ by a nonzero real scalar (lift changes by sign immaterial). For two distinct four-subsets A,A', their B normals parallel iff S_A-S_A'∈2πZ. Conditioning on all but one index of their symmetric difference, this is a Lebesgue-null restriction on that continuous angle. Finitely many subsets, so almost surely EVERY two distinct lines have nonparallel normals at zero. Also by analyticity and finite number, same holds for sufficiently small positive e. These statements include α=0 directions/lines at infinity implicitly via pair-normal determinant.

## 3. Exact classification of limiting triple determinant identities

For three DISTINCT four-subsets A,B,C, the determinant of L_0,A,L_0,B,L_0,C is almost surely zero IFF the size of their union is at most 5. (Since distinct, union≥5.) In the union5 case this zero persists exactly for every sufficiently small e, independent of actual stock angles, by the original affine evaluations: the three null rows, embedded on union5 indices, lie in kernel of 5×3 rank3 affine matrix, dimension2. Thus their projections (4) to shape form space are linearly dependent for every e. We prove generic nonzero for union≥6, using both combinatorics of circuit supports and Fourier linear independence.

### Case I: some index appears in only one of the three four-subsets (a private index)

WLOG in A. Condition on all other angles, distinct and with L_0,B,L_0,C independent (indeed nonparallel normals by §2, condition a.s.). On varying the private angle θ in A with its other three fixed, the family of real canonical rows L_0,A(θ) spans R³. If otherwise some v=(B1,B2,α)≠0 annihilates every such row, then for each θ distinct from the three fixed sites, W_v evaluated at those four angles is affine-interpolable. At the fixed three the affine interpolant is uniquely determined by noncollinearity, independent of θ. Hence the entire W_v(θ) equals one fixed affine function of z(θ), over all θ by continuity. The independent Fourier modes degree2 and cos3 versus 1,cos1,sin1 force v=0, contradiction. Thus there exists θ with triple determinant nonzero, since other two rows span only a plane. Determinant is a real analytic function of private θ by (4), so its zeros have measure zero (analytic identity principle; not relying on branch choices in (5)). Conditional absolute continuity yields a.s. nonzero. This proof covers union≥7 automatically: twelve membership counts and no private index would imply union≤6. It also covers any union6 with a private index.

### Case II: union6 and no private index

There are exactly twelve memberships across six indices, each at least2, hence each exactly2. Therefore complements of A,B,C relative to union6 are three disjoint pairs; equivalently each pair of four-subsets shares exactly two indices, and no index in all three. Denote A={a,b,c,d}, B={a,b,e,f}, C={c,d,e,f}, after renaming.

Use rational real parametrization t_i=tan(θ_i/2), finite and distinct almost surely (the omitted angle π is Lebesgue-null). The affine basis 1,cosθ,sinθ, after multiplying each row by 1+t_i², spans polynomial functions 1,t,t², since numerators 1+t²,1-t²,2t form a basis. A null row for any four-subset A therefore has coefficients, up to nonzero common scale,

    v_A(i) = (1+t_i²) / ∏_(j∈A,j≠i)(t_i-t_j).                (6)

Indeed univariate divided difference of degree≤2 polynomial across four distinct t nodes vanishes (Lagrange interpolation coefficient of cubic is zero). The vectors v_A embedded on union6 annihilate affine basis and are proportional to corresponding canonical w_A. Suppose a dependence among rows v_A,v_B,v_C. At indices a,b only A and B present. Any nontrivial dependence must have both coefficients of A,B nonzero, since otherwise one forces the other zero then C zero. So ratios v_A(a)/v_B(a) and v_A(b)/v_B(b) equal. By (6) this requires

    [(t_a-t_e)(t_a-t_f)]/[(t_a-t_c)(t_a-t_d)]
       = [(t_b-t_e)(t_b-t_f)]/[(t_b-t_c)(t_b-t_d)].

This is a nontrivial polynomial equation after clearing denominators, not identity: at t_a,...,t_f=0,1,2,3,4,5 ratios are 10/3 and 6. Hence almost surely three embedded null rows independent.

It remains to ensure projecting these into effective shape coefficients does not collapse their rank. On the union6 points consider the real evaluation matrix of six functions

    1, cosθ, sinθ, cos2θ, sin2θ, 2cos3θ.

Its determinant is nonzero almost surely: independent analytic Fourier functions have an evaluation matrix nonsingular for some 6 points (otherwise all evaluation row vectors span proper subspace, a nontrivial globally vanishing linear combination); its determinant is nonzero analytic function of six angles, so zero set Lebesgue-null. Equivalently use polynomial/rational functions in t and clear denominators, a nonzero polynomial. Given this full rank, the map from affine-null row kernel to its three contractions with degree2/3 evaluation columns is a linear isomorphism (the kernel is 3D, and annihilating all six columns forces row zero). Thus the three independent null rows project to independent L_0 rows. This proves all cases. All finite pair/triple requirements hold simultaneously almost surely under iid AC angles; no stochastic shape choice enters this genericity argument.

Consequently for one such finite good stock, after decreasing e_* enough, EVERY nonzero triple determinant at zero retains its sign for all small e and EVERY zero triple determinant stays exactly zero by union5 structural identity. The signs of all pair normal determinants also persist. This is the geometric special structure ensuring no new triple-concurrence splitting at higher order, despite singular original ellipse matrix coordinates.

## 4. Signed strict halfplane feasibility is exactly stable

Write each chosen signed constraint as a_i(e)·B+c_i(e)>0, with a_i the two B normal coefficients of σ_i L_e,A_i and c_i the α coefficient (σ_i∈{+1,-1}). For a given finite union of requests, duplicates with same sign may merge, opposite signs of same line are infeasible for all e immediately. For different quadruples all a_i≠0 and every two independent, for the stock just proved good and all sufficiently small e. A system of one or two such strict halfplanes is always feasible if present because their normal equations admit arbitrary chosen positive values (rank of rows). For three constraints, define

    w=( det(a_2,a_3), det(a_3,a_1), det(a_1,a_2) ).

Then w is nonzero with every coordinate nonzero, spans the unique linear relation among the three row normals, and w^T A=0. The affine image of B→A B+c is the plane {y: w·y=w·c}, since rank2. Its intersection with positive orthant is nonempty iff w·c is a value of w·y with y_i>0. If w has both signs, this image is all R (vary positive y on both signs, intermediate values), so feasible always. Otherwise replace w by -w if all negative; w_i>0 and image is (0,∞), so feasible iff w·c>0. The value w·c is exactly (up to the same sign convention) the determinant of the three homogeneous signed coefficient rows (expand along last column). Thus the signs of pair normal determinants and triple determinants, including exact zero, completely determine signed triple feasibility. As all these signs persist, so does every signed one/two/three constraint feasibility. By finite Helly theorem in R² for convex sets (also valid for open halfplanes without compactness because it is finite), intersection of an arbitrary finite list nonempty iff every sublist of size at most3 nonempty. Empty list trivially feasible. Therefore EVERY group of signed strict constraints, independent of how it was chosen and with B unrestricted in plane, has same feasibility for e=0 and all sufficiently small positive e. No use of a weak/non-strict polyhedral limit, where degeneracy could silently admit spurious solutions.

Physical SPD adds domain D_e={||B||<1/e}. For any request group feasible in tangent plane choose ONE finite B solving its finitely many strict inequalities at e=0. By continuity strict inequalities hold at that same B for all sufficiently small e, and D_e contains B once e<1/(1+||B||). There are finitely many possible request groups on fixed n stock, so take minimum of all their positive witness thresholds (also include common determinant sign stability threshold); this gives positive e_*(stock). For any group infeasible in tangent plane, all-plane feasibility argument already forbids it at small e, hence also forbids D_e. Thus every request group's true one-common-SPD realizability exactly equivalent to tangent plane witness for all e in this interval, with no assumptions about how actual shapes approach I or infinity in B. Per-pair affine restrictions (2) and necessary/sufficient full outsider comparison (3) give actual physical strict selectors. Covering complete request family by minimum feasible groups is exactly palette cost; equivalence of entire group family proves theorem. For n≤3 there are no nonadjacent pairs and every pair is individually feasible for any B by empty outsider-side constraint, same result trivial; events distinct angles hold a.s.

## 5. Interpretation and scope

The local uniform near-round theorem verifies the logarithmic-order gain survives any prescribed tiny e_n>0, but does not describe all finite-stock shape patterns. This theorem instead proves every typical finite stock has an EXACT tangent shape-plane limiting mechanism: new patterns from arbitrarily high orders of analytic shape perturbation are unnecessary generically. The nontrivial reason is universal four-node affine elimination plus complete triple-concurrence classification; an arbitrary analytic family of halfplanes would not preserve its sign cells as parameter tends to zero.

It is not a statement of continuity in stock coordinates at actual circle, nor a global uniform n-dependent estimate of the tangent model; the limit is one-sided with positive e and stock-dependent interval. The explicit third harmonic formula (5) helps identify the special model, but the underlying line incidence classification only needs a genuinely nonconic analytic residual. The next section proves that extension rather than assuming it. It also does not establish a deterministic leading constant as n→∞. All native controls test exact rational angles, canonical affine-null line coefficients, integer determinant signs, structural triple zeros, actual perturbations, and independent finite feasibility/cover replay; generic theorem rests on proof, not finite replay.


## 6. General nonconic analytic-germ specialization and canonical first-order quotient

The entire finite-stock stability mechanism extends to analytic deformations of a circle of arbitrary order. Let x_e(θ) be jointly real analytic on (-δ,δ)×S¹, x_0=z, and all sufficiently small e positively curved regular strictly convex embedded ovals with cyclic θ order preserved. The latter properties follow from small C² perturbation of the initial circle if not separately assumed. Assume the curves are not all ellipses on any neighborhood of zero. We construct the leading nonconic jet intrinsically modulo real low Fourier modes, and repeat §§1–4 with only justified changes.

### 6a. Eliminate the ellipse jet to all lower orders, using five exact anchors

Fix any five DISTINCT anchor angles η_1,...,η_5 (deterministic, independent of stock). Almost surely no random sample angle coincides with any normalization anchor, by absolute continuity and finiteness; the affine fitting itself in fact does not require this noncoincidence. For each e fit the unique trace2 quadratic of the form

    f_e(x)=x^T Q_e x+b_e·x+c_e,
    Q_e=I+S_ehat,  S_e in R²,

whose values at x_e(η_j) are all zero, choosing S_e,b_e,c_e (five real coefficients). The 5×5 coefficient matrix at e=0 evaluates the functions cos2θ,sin2θ,cosθ,sinθ,1 at the five anchors. It is invertible: a nonzero trig polynomial of degree≤2 has at most four distinct zeros modulo 2π, since multiplying by z² gives a nonzero polynomial of degree≤4. The analytic inverse of this finite matrix exists for all small |e|, yielding analytic coefficients, with S_0=0,b_0=0,c_0=-1. In particular Q_e SPD uniformly near I. The level zero then is a genuine ellipse (strict positive quadratic part, and contains five distinct actual points; completing square gives positive radius).

The residual R(e,θ)=f_e(x_e(θ)) is jointly real analytic, identically zero at the five anchors for ALL small e, and zero for all θ at e=0. It cannot be identically zero on a neighborhood of e=0: that would put each entire oval inside the level ellipse, in fact equal its boundary (regular embedded circle into same 1D circle is open by local diffeomorphism and closed by compactness), contrary to assumption. Hence there is a finite least order k>=1 for which the Taylor coefficient h(θ)=(1/k!)∂_e^k R(0,θ) is not identically zero. Indeed if all coefficients vanished as functions of θ, analyticity at each (0,θ) and compactness give an all-small-e neighborhood of identically zero residual. Dividing by e^k, extend R(e,θ)/e^k analytically through zero with limit h. This follows from the local convergent Taylor expansion with lower coefficients identically zero, or repeated analytic coordinate division, compatible across θ charts. Because each anchor residual zero for all e, h vanishes at all five anchors. A nonzero h with five distinct zeros cannot lie in low Fourier span L_2=span_R{1,cosθ,sinθ,cos2θ,sin2θ}, by same root argument. Thus h is genuinely new analytic mode content, depending possibly on higher-order normal deformation not first derivative of x_e.

For an arbitrary actual trace2 SPD shape Q use Q=Q_e+e^k Bhat, B arbitrary subject precisely SPD of this expression. Every fixed B is inside this actual domain for sufficiently small positive e since Q_e→I and e^k→0. All actual shapes, including those with B unbounded along an e-sequence, remain represented. Likewise write arbitrary affine coefficients b=b_e+e^k a,c=c_e+e^k d. Dividing actual restriction by positive e^k gives EXACTLY

    W_e(B;θ)+a.x_e(θ)+d,
    W_e(B;θ)= R(e,θ)/e^k + x_e(θ)^T Bhat x_e(θ).

It extends analytically through zero with W_0(B;θ)=h(θ)+B1cos2θ+B2sin2θ. Define its homogeneous form via α multiplying the residual term. This is the replacement for (2), with nothing requiring ε-order linear or radial perturbation. Exact full-outside reduction §1 still applies (strict convex no collinear points, same affine equalization), giving canonical projected line (4) with new analytic terms. Orientation signs again fixed, and affine null rank structural identities identical.

### 6b. The generic line arrangement proof transfers without assuming third-harmonic formula

For any distinct four-angle set, the pairwise B normal components of L_0,A depend ONLY on cos2,sin2 and affine basis, not h. In §2 set α=0 in the polynomial derivation; it gives exactly normal proportional to (sin(S_A/2),−cos(S_A/2)). This proves all distinct B normals nonparallel a.s. regardless of which analytic h is used. The intercept from h need not have explicit formula; no previous cos3 identity is used for it.

In §3 Case I, private-index variation spans R³ because if a nonzero vector (B1,B2,α) annihilates all fourth-angle rows, then B1cos2+B2sin2+αh equals one fixed affine function of z for all angles. Since h∉L_2, first α=0, then independence of degree2 from lower Fourier forces B=0. Analyticity of h ensures determinant-zero sets of the actual real canonical rows have measure zero, just as before. In Case II the affine-null circuit coefficients (6) are entirely unchanged and generic independent. The six evaluation functions now are 1,cosθ,sinθ,cos2θ,sin2θ,h, linearly independent by h∉L_2 and analytic. Their generic evaluation invertibility follows by exactly the same span argument and real-analytic zero-set fact, so projection of independent row kernels is an isomorphism. Thus the SAME classification holds: union5 triple determinants zero identically and persist by rank2 kernel on five actual points; all others nonzero almost surely (including all six-node patterns). No extra determinant degeneracy arises from a high-order h merely because it was defined via moving conic normalization.

Consequently §4 signed strict halfplane feasibility is stable for every request group simultaneously, using identical sign-triple/Helly argument. For actual domain Q_e+e^k Bhat SPD, fixed finite witnesses in limiting tangent plane eventually feasible, uniformly over finitely many request groups. Conversely any actual feasible group has an all-plane witness at e and therefore its tangent signs feasible, so cannot arise via B→∞ or approach to singular Q. This proves the general analytic-germ specialization including all higher-order escaping shape sequences. Scope remains fixed n almost-sure, with no uniform e_*(n).

### 6c. Independence of five chosen normalization anchors, first nonconic jet class

Use a different five distinct anchors and fit f'_e with same trace2 convention, analytic. Difference f'_e−f_e has trace-zero quadratic part plus affine terms, parameterized by a 5-vector u(e). Its values at the five NEW anchors are exactly -R(e,η'_j). Those are O(e^k) since first k−1 residual coefficients vanish identically. Their coefficient matrix analytic uniformly invertible near zero by same trig root argument, hence u(e)=O(e^k). In particular the leading residual of f'_e is R(e,θ) plus O(e^k) terms; its coefficient at order k is

    h'(θ)=h(θ)+ell(θ),   ell∈L_2,

because evaluate leading trace-zero quadratic/affine coefficient difference at x_0=z gives a low Fourier combination. It cannot vanish identically (h∉L_2). Thus the first nonconic order k is INVARIANT under anchor choice, and class [h]∈analytic(S¹)/L_2 is independent of anchors. If h changes by ell, its degree2 terms simply translate all B by a common constant, its degree≤1 terms adjust affine a,d; entire tangent common-shape feasibility family unchanged. Multiplying h by any fixed positive constant also has no effect after common rescaling B and pair-specific a,d by same factor, since strict signs preserved. Hence the first nonconic jet class up to positive scale determines the exact generic finite-stock one-sided repertoire specialization. If base is any nondegenerate ellipse, first apply a fixed affine map to unit circle; such maps give bijection of actual SPD shapes via congruence, ignoring positive scale, and preserve strict pair selection. Angular parametrization should be that of this normalized base circle; a fixed analytic diffeomorphic reparametrization of a regular base ellipse does not disturb absolute continuity or the argument.

For the original radial third-harmonic family x_e=(1+e cos3θ)z, the unnormalized circle quadratic residual (||x_e||²−1)/e has first coefficient 2cos3θ, not in L_2. The general fit only adds an order-e conic correction (by the same invertible anchor evaluation argument), so k=1, [h]=[2cos3θ]. This recovers the concrete theorem exactly. The generalized result can therefore be viewed as a mathematical finite-stock selection specialization onto the first genuinely nonelliptic analytic deformation, rather than peculiarity of cos3. It gives a strong distinction between analytic higher-order shape geometry (all of it irrelevant to sufficiently small perturbation for fixed generic stock) and asymptotic scale-uniform results (where e_*(stock) may decay rapidly, and separate quantitative theory is needed).

The assumption of a non-identically-elliptic analytic germ is essential to having a finite nonconic order; infinitely flat nonanalytic deformations are not covered by this argument. The exact circle/ellipse family where residual zero identically is a separate conic regime, not part of this tangent nonconic theorem. Exceptional angle stocks are still excluded, and no stable arrangement claim for a general smooth h with positive-measure identity loci is made.

Dependencies: exact near-round scaled selector formula and positivity from c4_uniform_near_round_third_harmonic_final §1; actual equal-boundary equivalence c4_positive_curvature_oval_power_final §1; finite planar Helly theorem and elementary polynomial interpolation. The present fixed-stock exact theorem is independent of any stochastic logarithmic-rank cover lemma.
