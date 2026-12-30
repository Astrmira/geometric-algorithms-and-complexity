# Exact symmetric two-metric triangle minimax, and exact unrestricted near-pair weak piercing density

This solves the two-form instance of the preceding near-palette optimal Bravais lattice theorem in closed form. It is not merely a local shear improvement and not just a numerical minimization.

Let Q_1,Q_2 be any two positive definite determinant-one planar forms, and put k=exp(d(Q_1,Q_2)/2), using the determinant-one SPD shape distance d=log maximum relative eigenvalue. After a common area-preserving affine midpoint normalization, the two forms become diag(k,k^{-1}) and diag(k^{-1},k): diagonalize Q_1^{-1/2}Q_2Q_1^{-1/2}, whose eigenvalues are k²,k^{-2}, and take its half-metric coordinate normalization. Thus it suffices to solve this symmetric pair.

Define c=(k+k^{-1})/2, d_0=(k−k^{-1})/2, h_0=d_0²/c², and
`z_* = sqrt( (2−4 h_0+sqrt((2−4 h_0)²+12))/6 ).`
For 1≤k<√2+√3 the exact determinant-one triangle minimax multiplier is
`m({Q_1,Q_2})=H(z_*)=(c³/8)(9z_*−z_*^{-3}),`
where H(z)=c[c²(9z+6/z+1/z³)−12d_0²/z]/16. A symmetric 45° affine shear/stretch with eigenvalues sqrt(z_*),1/sqrt(z_*), applied to an equilateral triangle whose edge directions are 15°,75°,135°, attains the minimum in symmetric midpoint coordinates.

In particular for 1≤k≤209/200, the previously proved arbitrary-supply near-palette lattice theorem applies (two-point shape radius log k). For all translates of these two actual common-area-normalized ellipses, the unrestricted optimal weak piercing lower density is exactly
`ρ_inf= c³(9z_*−z_*^{-3})/(12√3).`
For physical common semiaxis product J, this expression equals J times the physical density. A Bravais lattice attains the closed optimum and arbitrarily slightly higher density lattices give the open infimum. The exact triangle multiplier result itself has the larger scope k<√2+√3; unrestricted non-lattice equality here is asserted only on the near-pair interval.

## 1. Complex representation of any actual triangle shape

Write the plane as C. The three signed unit edge directions of the reference equilateral triangle can be taken as the three cube roots ω of 1 (their unoriented directions are still separated by 60°). Every real determinant-one linear map has complex representation
L(z)=u z+v conjugate(z),   |u|²−|v|²=1.
Indeed writing u,v in real and imaginary parts gives the ordinary real map matrix with rows (Re u+Re v, −Im u+Im v), (Im u+Im v, Re u−Re v). Its determinant is exactly |u|²−|v|². Such maps represent every actual triangle of the prescribed area after vertex ordering, as in the earlier palette theorem.

Put a=(sqrt k+1/sqrt k)/2 and b=(sqrt k−1/sqrt k)/2. The two metric square roots are the complex real-linear maps z↦az±b conjugate(z). Thus after each the edge map has coefficients u_±=a u±b conjugate(v) and v_±=a v±b conjugate(u). The determinant-one metric squared circumradius multiplier is the product of squared edge norm factors, and therefore
G_±=|u_±³+v_±³|².
To see this directly, ∏_{ω³=1}(u_±ω+v_± conjugate(ω))=u_±³+v_±³ by the cube-root product identity. The reference triangle's area is A_0=3√3/4 and its radius is one, so this is the actual multiplier r_±²/(A/A_0) for any scaled triangle of area A.

## 2. A global phase reduction, not a restricted-family ansatz

Let u=r e^{iα}, v=s e^{iβ}, r,s≥0, r²−s²=1; if s=0 choose an arbitrary β. Define
 X=r³e^{3iα}+s³e^{3iβ},
 Y=r²s e^{3iα}+s²r e^{3iβ},
 D=e^{i(α+β)}.
Expanding the coefficient cubes exactly gives
u_±³+v_±³=A±B,
 A=a³X+3ab² D conjugate(Y),
 B=3a²b D^{-1}Y+b³ conjugate(X).
Here a²−b²=1. Put h=a²+b², g=a²b², T=r²+s², y=|Y|. A direct cancellation gives |X|²−|Y|²=T (since the common mixed term is 2r³s³ cos(3(α−β)), and (r^6+s^6)−r²s²(r²+s²)=(r²+s²)(r²−s²)²). Averaging the two products and bounding the only phase-dependent real part,
 max(G_+,G_−)≥(|A+B|²+|A−B|²)/2=|A|²+|B|²
 =h[(1+g)T+(1+10g)y²+6g Re(D^{-1}XY)]
 ≥h[(1+g)T+(1+10g)y²−6g y sqrt(T+y²)].
The simplification uses a^6+b^6=h(1+g) and a²−b²=1.

For fixed y, the last lower bound is strictly increasing in T if g<1/2: its derivative divided by h is (1+g)−3g y/sqrt(T+y²)≥1−2g>0. The condition is exactly k−k^{-1}<2√2, i.e. k<√2+√3. For any original r,s phases, y≤rs(r+s). The right-hand side is a continuous strictly increasing function of s≥0 with range [0,∞), since r=√(1+s²). Thus for any y there is a unique s′≤s with r′ s′(r′+s′)=y, r′=√(1+s′²). This minimizes T′=r′²+s′² among possible maps with that given y.

Moreover the preceding lower bound at T′ is exactly attainable, including the maximum-versus-average step. Choose the new phases
 u′=r′ e^{iπ/12}, v′=s′ e^{-7iπ/12}.
Then e^{3iα}=e^{3iβ}=e^{iπ/4}. Hence X,Y have this same phase with magnitudes r′³+s′³ and r′s′(r′+s′). Also D=−i, so D^{-1}XY is negative real and attains the phase lower bound. The resulting A and B have phases e^{iπ/4} and e^{-iπ/4}, respectively, times real scalars (may have either sign or vanish). Therefore Re(A conjugate(B))=0 and the two moduli |A+B|², |A−B|² are equal. Their common value is the lower bound at T′. For y=0 the same choice with s′=0 works, with the irrelevant v phase arbitrary.

It follows that **every** determinant-one actual triangle shape can be replaced by a member of this one-dimensional explicit shear family with no larger maximum metric multiplier. This proves the global phase reduction, rather than assuming symmetry of a minimizer.

For clarity, write r′=cosh ζ, s′=sinh ζ, ζ≥0 and w=e^{-ζ}≤1. The chosen map is the rotation by π/12 followed by the symmetric real determinant-one matrix
[[ (w+w^{-1})/2, (w−w^{-1})/2 ],
 [ (w−w^{-1})/2, (w+w^{-1})/2 ]].
Its complex coefficients are exactly the chosen u′,v′; its eigenvalues are w and w^{-1} along the ±45° axes. The reference edge angles become the 15°,75°,135° directions before the symmetric matrix is applied (sign changes of edges do not change their metric factors).

## 3. Exact single-variable solution and physical density

Set z=w²∈(0,1]. The two metric products are equal on the phase-reduced family. Evaluating their ordinary quadratic forms on the three reference edge directions gives
H(z)= (c/16)[c²(9z+6/z+1/z³)−12d_0²/z].
For completeness, the transformed metric's mean diagonal, half diagonal difference, and off-diagonal are respectively c′=c(z+z^{-1})/2, d_0, e′=c(z−z^{-1})/2. The two paired directions sin(2θ)=1/2 have factors c′+e′/2±sqrt(3)d_0/2, and the third factor is c′−e′. Multiplying gives H. This is independently checked by actual physical circumcenter equations in the replay.

The derivative is
H′(z)= (c/16)[9c²−(6c²−12d_0²)z^{-2}−3c² z^{-4}].
Hence its sign is the sign of the quadratic 3t²−(2−4h_0)t−1 with t=z². This has precisely one positive zero t_*, displayed above; t_*≤1, strictly less than 1 for k>1. The objective tends to infinity as z→0, and changes from decreasing to increasing at z_*=sqrt(t_*), so the unique member of the reduced family giving the minimum is z_*. Substituting the critical equation yields H(z_*)=(c³/8)(9z_*−z_*^{-3}). By Section 2 this is the global value of m, not just the minimum over the reduced family conjectured. At k=1 it reduces to z_*=1,m=1.

For two prescribed equal-area metrics of distance 2log k, their SPD shape circumradius is log k: the metric triangle inequality gives the lower bound, and the affine midpoint normalization shows it is achieved. Thus when k≤209/200 the preceding exact near-palette theorem identifies the density infimum as 2m/(3√3), achieved by the Bravais lattice formed from the two sides of this optimally sheared actual triangle scaled to area (3√3/4)/m. All translates of either actual ellipse are pierced; the two congruent-up-to-point-reflection triangles in each lattice parallelogram have transformed radii≤1 in both metrics. The preceding vertex-star lower bound prevents improvements by arbitrary nonperiodic supplies. This establishes the density formula in the statement, including all close arbitrary pairs via the determinant-one midpoint affine normalization.

## 4. Fourth-order small-shape response

Let x=log k. Then c=cosh x, d_0=sinh x. The exact root formula expands to z_*=1−x²/2+O(x⁴). The derivative vanishes at z_*, so replacing it by 1−x²/2 in H changes the optimum only by O(x⁸) (bounded second derivative on a fixed near-unit interval, and O(x⁴) argument error). Direct expansion gives
`m=1+3x²/4+x⁴/16+O(x⁶).`
By comparison the best midpoint-equilateral orientation had multiplier c(c²−3d_0²/4)=1+3x²/4+x⁴/4+O(x⁶), as seen in the preceding pair witness. So the precise shape optimization improves the fourth-order coefficient by 3/16 while preserving the uniform second-order enclosing-radius law. With three equally spaced orientation metrics the preceding exact result has a negative cubic term, and with all orientations it has a positive cubic term. These are different actual palette geometries, not approximations to a single general rotation law.

## 5. Independent exact controls

For three rational squared-aspect inputs (so the metric square-root complex coefficients are rational), the replay constructs exact rational complex maps for five different hyperbolic stretch parameters and sixteen pairs of rational unit complex phases. For all 240 maps, it verifies det=1, exact equality of the **actual real affine triangle product** with the complex cube product, the A±B expansion, the T/y identity, and the averaged phase expression. Exact rational bisection of the positive critical root produces a width-2^-120 bracket and corresponding rational bounds for the optimal multiplier (width <10^-30). The bounded optimum is strictly below the midpoint-equilateral multiplier on each nonzero pair, and the chosen near-optimal shear is compared with all actual affine maps in these controls.

The replay independently forms the actual physical reference triangle with radicals cos15°,sin15° and the symbolic real determinant-one shear, solves the two actual metric circumcenter linear equations symbolically, and verifies squared radii equal H(w²) identically for both metrics. It separately checks the derivative identity and both exact Taylor coefficients. All rational/analytic checks run offline with Python/Sympy. Neither the finite random-like affine stock nor symbolic samples serve as a substitute for the global phase reduction in Section 2.

The exact global density proof in this packet depends only on the prior near-palette/vertex-star theorems; for larger k the closed formula remains a mathematical triangle minimax computation on the indicated range, but we do not claim all arbitrary weak supplies have that density there.
