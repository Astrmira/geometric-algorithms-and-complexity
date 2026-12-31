# Singular near-round blowup: a uniform log-fifth local rate for arbitrarily tiny nonzero third harmonic

## Result

There is an explicit analytic family of strictly positively curved ovals

    Gamma_e(theta) = (1+e cos(3 theta)) (cos theta,sin theta),   0<=e<=e0,

and two fixed separated positive-length small angular arcs around p0=0,q0=pi/4 such that the complete actual cross-arc pair-palette K_e(P_n), with every other actual point of the full iid stock tested as outsider, obeys

    sup_{0<e<=e0} E[K_e(P_n)] <= C n^(6/5)/(log n)^(1/5),
    inf_{0<e<=e0} Pr{K_e(P_n)>=c n^(6/5)/(log n)^(1/5)} ->1.

Sampling is uniform in theta (or any fixed angular density with uniform upper/lower positive bounds); it is arclength-comparable uniformly over this family. Constants and chosen arcs independent of e, n. Thus the matching local all-gap-scale log-fifth order holds for ANY sequence e_n>0 within (0,e0], even e_n tending to zero arbitrarily rapidly. In contrast at e=0 the actual unit-circle cross-arc palette has order Theta(n^(6/5)) with high-probability lower and mean upper by the earlier conic arc result. This is a genuine nonuniform/singular circle limit: infinitely fine near-round shape anisotropy can exploit an arbitrarily tiny nonzero fixed-third-harmonic deformation, unlike the robust nearly-hyperbolic flat-patch lower.

The result is a fixed LOCAL macropair arc family but includes all actual gap scales and every true outside point. We do not assert the whole-oval uniform rate for this varying family; near-coalescent or globally symmetric macro directions require separate work. Nor is there an assertion for arbitrary radial perturbation g. The explicit g=cos3 theta is chosen to give exact double-contact factorization and all-SPD projective ranks in the blowup.

This refines the singular near-round idea at a genuinely n-dependent asymptotic scale, not just fixed finite-stock continuity/discontinuity. The proof has two sides: actual interior sufficiency using shapes Q=I+e B with B bounded and a nondegenerate limiting shape-plane line geometry; and a **uniform all-SPD necessary strip** using effective homogeneous coefficients normalized by max(e, anisotropy), so no actual shape can bypass the lower by approaching/escaping the near-round region.

## 1. Exact near-round restriction and affine double-contact scalar

Let u(theta)=(cos theta,sin theta), R_e(theta)=1+e g(theta), g=cos3 theta, x_e=R_e u. This is a C-infinity joint analytic curve family with e=0 unit circle, so for sufficiently small fixed e0 it has uniform positive curvature, regular speed bounded above/below and strictly convex embedding (radial positive, small C² perturbation). With angular density comparable to constant, arclength comparability uniform. The family e>0 nonellipse: invariant under 2pi/3 rotation about origin but nonconstant radial function; any ellipse invariant under such rotation must be centered disk (centroid fixed, covariance quadratic rotationally invariant), contradiction. Thus the varying family passes through conic only at zero.

For upper shapes set

    Q_(e,B)=I+e Bhat,
    Bhat=[[B1,B2],[B2,-B1]],

B bounded in some fixed compact shape rectangle, SPD for all sufficiently small e>0, trace2. Pair-specific affine terms b=e a, c=-1+e d. The actual quadratic restriction to oval divided by positive e is EXACTLY

    U_(e,B,a,d)(theta)
      = [R_e(theta)²-1]/e + R_e(theta)² u^T Bhat u
                                   + R_e(theta) a.u + d
      = 2 g(theta)+e g(theta)²
                   + R_e(theta)²(B1 cos2theta+B2 sin2theta)
                   + a.x_e(theta)+d.                         (1)

Here no approximate actual sign predicate: U>0/<0 equivalent original ellipse quadratic because e positive. As e→0 this has smooth analytic extension via explicit numerator formula. For general homogeneous effective coefficients introduce alpha by replacing first term α(2g+e g²); alpha=1 upper. All finite C^k norms smooth and uniform on bounded parameter sets, including e=0 extended algebraically. At e=0,

    U_(0,alpha,B,a,d)=2alpha cos3theta
                          + B1 cos2theta+B2 sin2theta
                          + a1 cos theta+a2 sin theta+d.

For distinct separated endpoints p,q, impose

    U(p)=U(q)=U'(p)=0

as three linear equations for affine unknowns a1,a2,d, derivative wrt theta. The 3×3 matrix of affine basis functions is invertible uniformly on each fixed compact separated macro rectangle and small e: at e=0 an affine circle function l(theta)=a.u+d vanishing at p with derivative zero means affine line tangent at p (or zero function), and if nonzero cannot also vanish at distinct q. Thus rank3. For actual strictly convex x_e the same tangent line argument, uniform compact bound. Hence for any effective alpha,B there is unique affine solution of these three conditions, linear in (B1,B2,alpha), analytic in e,p,q. Let

    F_(e,alpha,B)(p,q)= U'(q) after this affine solution.        (2)

This is a LINEAR homogeneous functional of (B1,B2,alpha) with smooth coefficient L_e(p,q) and all finite derivative uniformity on chosen fixed separated macro rectangle. For alpha=1 in upper B plane, it is affine in B. It is exactly the double-contact compatibility scalar: F=0 iff (there exists affine solution with U and U' zero at both selected endpoints), since our three conditions unique. At e=0 we can identify its projective coefficient and explicit strong solutions for all nearby p,q. 

For all effective shapes define the chord-normal affine function ell_(e,p,q)(theta)=n_chord·(x_e(theta)-x_e(p)), zero at p,q, derivatives at the two ends nonzero with opposite signs (strict convexity/transverse tangent and orientation). Every alternative affine solution satisfying equal values U(p)=U(q)=0 differs from our p-derivative-zero one by scalar tau times this function, because space of affine terms with two distinct zero values is one-dimensional. On fixed separated macro rectangle its first derivative magnitude at endpoints bounded below and all finite derivatives bounded, uniformly in e. In particular the solution which instead has q derivative zero differs by tau=-F/ell'(q), and its p derivative equals -F ell'(p)/ell'(q), nonzero multiplier bounded above/below when F≠0. These exact derivative allocations will allow asymmetric true guard bands.

## 2. Explicit limiting strong family and three rank determinants

Write S=p+q, D=p-q in local angular lifts. Define the degree-two nonnegative trigonometric polynomial

    f2(theta)= |exp(i theta)-exp(i p)|² |exp(i theta)-exp(i q)|².

Its two zeros are exactly at p,q, each double with positive second derivative for p≠q. Its Fourier coefficient of exp(2 i theta) is exp(-i S); coeff of exp(i theta) is -2(exp(-i p)+exp(-i q)) = -4 exp(-i S/2) cos(D/2). Therefore the degree-three polynomial

    f2(theta) [ C+ 2 alpha cos(theta+S) ]                     (3)

has degree-three Fourier coefficients alpha for ±3 (hence top harmonic 2alpha cos3theta), and its degree-two complex coefficient is

    b = C exp(-i S) -4 alpha exp(i S/2) cos(D/2).              (4)

All other lower terms adjustable by affine a,d (degree≤1) and degree2 B with b=(B1-i B2)/2. It has double zeros p,q exactly. For upper alpha=1 and C∈[3,4], bracket≥1 all theta, so it is strictly positive away from these two zeros and second derivatives strictly positive there, genuine strong double-contact family on the entire circle in limiting restriction. For fixed separated compact p,q arcs, far positivity and second-derivative margins near contacts can be chosen uniform in p,q,C in that interval: continuity, f2 double curvature at p proportional squared chord distance to q bounded below, and actual compact complement.

Conversely EVERY degree≤3 trigonometric polynomial with same fixed top harmonic 2alpha cos3theta and double zeros at p,q differs from (3) with one chosen C by a degree≤2 polynomial with such double zeros. Multiplying degree≤2 trigonometric polynomial by z² (z=e^{i theta}) yields polynomial degree≤4; double angular zero implies actual double polynomial root since z nonzero, theta->z derivative nonzero. Two distinct double roots exhaust degree, so if nonzero polynomial proportional to (z-z_p)^2(z-z_q)^2. On unit circle after division this is proportional to f2(theta), and real-valuedness makes the proportionality REAL. Thus difference exactly a real multiple of f2. (If zero trivially.) All limiting double-contact B solutions precisely line (4) for C real. Its affine lower coefficients satisfy the unique p-derivative-zero solution in §1. Hence compatibility residual F_0 vanishes exactly on homogeneous linear hyperplane

    Im(b exp(i S)) +4 alpha cos(D/2) sin(3S/2) = 0,
    or  B1 sin S - B2 cos S +8 alpha cos(D/2) sin(3S/2)=0.

Both this form and actual F_0 residual are nonzero linear forms on effective 3-vector for each pair; same kernel ⇒ scalar multiples. Nonzero of F_0 also follows because not all B vectors lie on the affine line (degree-two double-root kernel dimension one). On a neighborhood with sin S nonzero and fixed generic arc, multiplier smooth and bounded away from zero by ratio of corresponding nonzero row coefficient. Thus the three determinant ranks for its coefficient L_0 are identical in NONZERO status to those of the explicit vector

    L=(sin S, -cos S, H), H=8 cos(D/2) sin(3S/2).

Multiplication by a smooth nowhere-zero scalar preserves determinant D(L,L_p,L_q) and D(L,L_p,L_pp), D(L,L_q,L_qq) up to its cube, because in differentiated columns additional terms multiples of earlier columns cancel. So compute with this simple L. Its first two coordinates' S derivative matrix det=1. L_D only third component H_D=-4 sin(D/2) sin(3S/2). Since L_p=L_S+L_D,L_q=L_S-L_D,

    det(L,L_p,L_q) = -2 H_D
                  = 8 sin(D/2) sin(3S/2).

For second p derivative, add L to last column L_pp, eliminating first two coordinates; H_pp+H=-12 sin((3S+D)/2)=-12 sin(2p+q). Hence

    det(L,L_p,L_pp)= -12 sin(2p+q),
    det(L,L_q,L_qq)= -12 sin(p+2q),

same calculation using q derivative S-D. All three nonzero at p0=0,q0=pi/4: D=-pi/4, S=pi/4, and sin(2p+q)=sin(pi/4), sin(p+2q)=1. Thus through continuity of L_e and its finite derivatives, for small fixed e0 the actual effective coefficient L_e has uniform triple rank lower at this base pair and in a small fixed separated angular rectangle.

For upper we also need a strong limiting B point at base with F_p,F_q nonzero on alpha=1 affine shape line. From first rank, L_p and L_q each linearly independent from L. As C ranges over actual B line (4) with alpha=1, homogeneous vectors (B,1) span the 2D plane L^perp (line direction last coordinate0, point last1 independent). Therefore each affine function F_p,F_q of C not identically zero along that line (otherwise L_p or L_q proportional L); each excludes at most one point of C. Choose C_* strictly inside (3,4) avoiding both, and corresponding B_*. This is an interior point of genuine strong limiting family as above.

## 3. Actual physical strong segments and signed finite guard strips uniform in tiny e

Choose fixed trace-independent affine coordinates on B plane centered at B_*, t along the limiting base line and u transverse (for F). Since derivative F_u nonzero there, first partials F_p,F_q nonzero by choice, and three projected rank nonzero, shrink a fixed compact shape rectangle Omega around B_* and fixed separated larger arc rectangle I,J about p0,q0. For all small e in [0,e0] the actual affine F_e for alpha=1 has F_u,F_p,F_q bounded away from zero and fixed signs throughout. This follows by joint smoothness from (2) and e0 small. All candidate B bounded, so Q_(e,B) SPD for every e>0 small uniform. Shrink larger shape rectangle initially, retaining interior margins for S_e shifts below.

On the actual F_e=0 line for p,q in this small rectangle and B within Omega or a slightly larger rectangle, the pzero affine solution U_e (1) is exact double-contact (F_e=0). It has uniform strict positivity away from selected contacts and uniform positive second derivatives in fixed small angular neighborhoods of both contacts. To verify: its B is within O(e) of the unperturbed F_0 line at SAME p,q (project along fixed affine transverse u because F0_u lower and F_e-F0=O(e) uniformly). The chosen rectangular neighborhood ensures this limiting B corresponds via (4) to C in [3,4] uniformly (p,q near base/B near B_* with C_* interior); then U0 has the stated uniform margins by (3). Smooth affine-solution coefficients converge in C² of restriction as e→0 (matrix inverse bounded) when B moves O(e), so actual Ue close C² and retains margins. Also Ue exactly zero and derivative zero at p,q, so positive in their punctured small neighborhoods by second derivative and exact local Taylor. For finite shape off-line (|F_e(B;p,q)|le C h), B within O(h) of compatible shape on same line via transverse coordinate and fixed margin; both pzero affine solution and qzero solution of §1 are O(h) close in C² of U to that strong actual double-contact restriction, uniformly. The latter adds tau ell with tau=-F/ell'(q)=O(h). They maintain positive second derivatives near both contacts and positive far complement, selected values zero by their definitions.

Let the true selected endpoints each have two actual neighbors in angular order. For small gap-scale h with all four gap sum in [h,2h), at least one genuine angular gap≥h/4. Choose that marked endpoint and side (one of 4 possibilities). At unmarked endpoint impose derivative zero using pzero or qzero solution, leaving other endpoint derivative (delta'= c_mark(e,p,q) F_e(B;p,q), where c_mark either1 or -ell'(p)/ell'(q), nonzero uniformly bounded magnitude and sign fixed on separated patch. Choose sign of F so this derivative has its potentially negative first-order direction on the marked LARGE gap side (derivative × signed displacement negative only there). Now any other actual point close to unmarked contact has U>=c distance²>0 by derivative0 and uniform second derivative lower. At marked contact, for the favorable direction derivative times displacement≥0 and the same quadratic lower positive no matter how tiny actual gap. In unfavorable direction every actual outsider is at angular distance at least h/4 by marked true neighbor property. Choose fixed small band constants w>0 so for |F|<=4w h we have |delta'|<=c h/16 (with c second derivative lower). Then its Taylor lower >=(c/2)dtheta²-|delta'| |dtheta|>0 on all those outsiders. Far positivity retained uniformly. Thus for each witness type an entire signed band

    F_e(B;p,q) in [w h,4 w h] or reflected,                  (5)

enforces full actual strict equal-boundary selection for that finite pair, regardless of unmarked/tiny other-side gaps. These signed band choices fixed across patch based on endpoint/side and nonzero sign c_mark (true angular direction). Subtract a sufficiently tiny positive original constant (or scaled U constant since e>0) to put both chosen points strictly inside and all finite outsiders strictly outside. Actual shape remains Q=I+e B, all e>0. This validates all physical sufficiency uniformly no matter how small e (strict margins in original quadratic may scale e, but positivity and common-shape definition require no precision lower).

We may use deterministic center-incidence shifted band |F_e(B;p_i,q_j)-sigma (5w/2)h|<=(w/2)h on full angular cells of length b h. For actual median points within kappa h of their centers, uniformly bounded F partials add at most w h/2 choosing fixed kappa tiny. Hence center incidence implies actual (5), and mark persistent actual angular gap≥h/4 as in previous one-sided marked/free exact-three construction. All constants independent of e,n. No use of near-normal physical sufficiency for this core shape family; instead explicit singular blowup yields robust ACTUAL strong-contact margins and signed strips after dividing by e.
