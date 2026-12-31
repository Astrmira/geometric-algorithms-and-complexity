# Dimension-independent projective rigidity and compactification of diagonal ellipsoid lifts into minimal-dimensional ordinary balls

This is a generalization of the C1/C2 axis-ellipse results 137–149 to genuine **axis-parallel diagonal** ellipsoids in R^m, m≥2. It concerns the restricted diagonal positive-definite quadratic family, not the full rotated ellipsoid family and not arbitrary higher-dimensional ANN. The proof reuses the exact scalar double-order-web rigidity of 147/148; its geometric inputs are extended explicitly.

## 1. Main finite dimension and dense projective statements

Fix m≥2 and connected nonempty open U⊂R^m. The source ranges are genuine ellipsoids with compact closure in U, of the form
\[
           q(x)=\sum_{i=1}^m a_i x_i^2+\sum_{i=1}^m b_i x_i+c<0,
                        \qquad a_i>0 ,
\]
with either consistent open or closed convention, and positive radius level after completion of the squares.

(i) The smallest target Euclidean dimension d in which **every finite source stock's complete diagonal-ellipsoid trace family** can be faithfully represented by actual ordinary d-balls is
\[
                              d_{\min}=2m-1 .
\]
The upper statement is finite-stock dependent and permits arbitrarily thin physical lifts; it is not a claim of an exact continuous embedding. The lower statement is a finite VC obstruction for this diagonal family only.

(ii) In this minimal target dimension d=2m−1, let P_n be any finite distinct source stocks becoming locally dense in U, and \(X_n:P_n\to\mathbb R^{2m-1}\) distinct actual physical sites exactly realizing the complete compact diagonal-ellipsoid trace family by actual balls. Put
\[
       \phi(x)=(1,x_1,\ldots,x_m,x_1^2,\ldots,x_m^2),\qquad
                    G_n(x)=(1,X_n(x),|X_n(x)|^2).
\]
Both have \(2m+1\) homogeneous coordinates. There are invertible real homogeneous matrices N_n such that the first coordinate of \(N_nG_n(x)\) is positive on actual labels of each compact source subset, eventually, and
\[
               \frac{N_nG_n(x)}{(N_nG_n(x))_0}
                             \longrightarrow \phi(x)
\]
locally uniformly on **all original actual labels**. No genericity requirement on the full stocks and no a priori physical metric convergence, continuity or boundedness assumption is needed. As in m=2 the conclusion is asymptotic, not exact finite projective equivalence or a quantitative condition bound.

## 2. Minimal finite dimension

For the lower bound choose a small genuine diagonal ellipsoid in U and normalize its x₁² coefficient to one. Use the source row basis
\[
                     B=(1,x_1,\ldots,x_m,x_2^2,\ldots,x_m^2)
\]
of size 2m, and A=(B,x₁²), a permutation of φ.

The B functions restricted to any relatively open piece of the ellipsoid boundary are linearly independent. Reduce by axis translations/scalings to the unit sphere: the same function span becomes \(1,x_i,x_j^2\ (j\ge2)\). If a linear combination vanishes on the sphere, evaluate at ±e₁ to make constant and x₁ coefficient zero, then independently at ±e_i to make each remaining linear and square coefficient zero. If it vanishes on a nonempty relatively open boundary patch, it vanishes on the whole connected real analytic sphere by the identity theorem (m≥2), hence is zero as above. Thus the boundary B span is 2m, including on every open boundary patch. In particular choose 2m distinct boundary labels with independent B rows. Varying the 2m free normalized coefficients in a small neighborhood of the baseline ellipsoid assigns arbitrary sufficiently small strict ± signs to those 2m evaluations by invertible interpolation; positive coefficients, genuine radius and compact containment persist. Hence the diagonal-ellipsoid family shatters a 2m label stock.

Ordinary d-balls cannot shatter d+2 labels. For any d+2 physical points choose a nonzero affine dependence row λ with \(\sum\lambda_i=0,\sum\lambda_i X_i=0\). For normalized sphere powers \(F_i=|X_i|^2+\ell\cdot X_i+c\), the sum \(\sum\lambda_i F_i=\sum\lambda_i |X_i|^2\) is fixed. A finite shattering would include two opposite strict sign assignments on all indices with λᵢ≠0, one making every λᵢFᵢ positive and one negative, contradiction. Strict signs can be retained/obtained by the usual finite open-ball shrink or closed-ball enlargement. Thus d+1≥2m and d≥2m−1.

For the upper bound, for a given finite source stock choose one genuine compact ellipsoid representative per finite realized trace and strictify all finite boundary evaluations by small semiaxis shrink (open) or enlargement (closed). In source coordinates u write each normalized strict power
\[
       q=u_1^2+\sum_{i=2}^m a_i u_i^2+\sum_{i=1}^m b_i u_i+c,
                         \qquad a_i>0.
\]
Use actual d-dimensional thin sites
\[
                      Z_t=(u_1,\ldots,u_m,t u_2^2,\ldots,t u_m^2).
\]
The ordinary normalized sphere power
\[
     |Z|^2+\sum_{i=1}^m b_i Z_i
         +\sum_{i=2}^m (a_i-1)Z_{m+i-1}/t+c
\]
evaluates exactly on them as \(q(u)+t^2\sum_{i=2}^m u_i^4\). Choose one t>0 sufficiently small to retain the strict signs at every finite representative/label evaluation. Each sphere is genuine for small enough t because its value remains negative at the lifted source ellipsoid center (equivalently its completed square has positive radius²). The sites are distinct, and every original trace has its exact selected representative sphere. This proves the minimal finite dimension.

## 3. General exact boundary reconstruction and orientation

Let integer \(L=2m+1=d+2\). An admissible boundary set I of \(L-1=2m\) distinct source labels has independent B-rows and fits a genuine normalized diagonal ellipsoid compact in U. For any additional source label j strictly off that fitted boundary, restrict the full exact trace realization to the L-label stock I∪{j}.

Small variations of the normalized source coefficients around that fitted ellipsoid can assign every one of the \(2^{L-1}\) strict sign patterns on I while retaining the fixed strict off sign at j. This uses the invertible B evaluation matrix, and openness of genuine positive definiteness/radius/compact containment. Exact actual balls realize those finite sign choices; their finite boundary membership signs can be strictified by shrinking or enlarging their radii consistently. Their normalized actual power has the physical squared coefficient +1 and affine parameters \((c,\ell)\) of dimension d+1=L−1. Within the strict off-sign halfspace constraints at j, the map from these parameters to the L−1 boundary evaluations is affine. Its image attains all strict orthants.

The convex hull of one evaluation vector in each strict orthant contains zero in its interior: if not, a nonzero supporting/separating linear functional with all values of one weak sign is contradicted by one opposite strict orthant. Consequently the affine evaluation map has full rank L−1, meaning the actual physical affine rows \((1,X)_I\) are independent. A convex combination of the actual coefficient vectors gives zero boundary values and retains the strict off sign at j, since all had that strict sign. This is a true sphere: its completed-square radius² is nonnegative because it contains actual boundary points, and positive because the boundary set has distinct actual sites (two suffice). Its center and normalized coefficients are unique by affine row independence. The true normalized sphere through I therefore has the correct strict sign at j. This is the general-dimensional finite reconstruction underlying 137.

Define the intrinsic orientation
\[
                      e(I)=\operatorname{sgn}
                   \frac{\det[(1,X)]_I}{\det[B]_I}\in\{-1,1\}.
\]
It depends only on those four-in-m=2, now L−1, actual labels, not on the selected extra strict label. For any such j the full L-row physical/source determinant ratio sign for I∪{j} equals e(I): subtract the normalized reconstructed actual sphere power's affine terms from the last physical feature column and the fitted source ellipsoid's B terms from the last source feature column; expanding on the extra row yields the two affine-block determinants times the corresponding actual and source powers at j, whose signs agree. If two admissible sets share L−2 labels and their L-label union has nonzero A determinant, both extra labels are strictly off the respective fitted boundaries, so the same ratio proves their e factors coincide. This is the general counterpart of 138, using actual spheres and exact membership only.

## 4. A general positive frame and two exact order webs

Choose **L+2=2m+3** distinct baseline boundary points of one compact genuine ellipsoid in U such that every L−1=2m of their B rows are independent. Section 2's full B span on every angular open patch permits the usual successive avoidance of the finitely many proper row spans of prior ≤L−2 independent rows. Take disjoint small role neighborhoods so every L−1 points picked from different roles fit a genuine compact diagonal ellipsoid with independent B rows; interpolate and use openness over the finitely many baseline subsets.

In the first L+1=2m+2 roles choose ideal source anchors so every L of their A-rows are independent, possible by independence of the A-coordinate polynomials on every open subset and generic finite perturbation. Choose actual anchor labels approaching them, keeping those finite generic determinants nonzero. Use the first L as homogeneous source basis columns \(\mathsf A_n\) and actual physical feature columns \(\mathsf G_n\). The actual basis is invertible by §3. Every L−1 anchor role subset is admissible and their e factors agree by one-role swaps with strict L-label anchor unions. Cramer's rule for the extra anchor gives \(\alpha_n=\mathsf A_n^{-1}A_{L+1}\) and \(\beta_n=\mathsf G_n^{-1}G_{L+1}\) with all matching nonzero coordinate signs. Thus the actual positive projective frame
\[
            M_n=\mathsf G_n\operatorname{diag}(\beta_{n,i}/\alpha_{n,i})
                                       \mathsf A_n^{-1}
\]
sends the basis rays by positive factors and the extra anchor exactly to its actual G value, with determinant sign e.

In the final (L+2)-th role choose a smaller patch avoiding the finitely many ideal projective hyperplanes spanned by **any L−1 of those L+1 anchors**. Each is a proper polynomial condition on A(x), since the corresponding A rows are independent and the source monomials span all L on every open subset. This avoidance is possible and persists on compact subpatches for actual references approaching them. For any actual probe p in this patch and a set of L−2 of the anchors, use one more distinct anchor j: both (anchors L−2+j) and (anchors L−2+p) are admissible, and their L-label union is strictly independent by avoidance. Therefore their e factors agree. The e of every role-probe fitted set is thereby anchored to the same e, without requiring genericity of the other original source labels. All finite reconstruction comparisons can be made on their strict L-label subsets, exactly as in 148.

Let coordinates \(u_n(p)=\mathsf A_n^{-1}A(p)\), \(v_n(p)=\mathsf A_n^{-1}M_n^{-1}G_n(p)\). Their coordinate signs all match and are nonzero on probe labels: use L−1 of the basis anchors plus p and the strict source determinant, applying Cramer's rule and positive frame as in 138. Comparisons to the extra anchor similarly nonzero by the hyperplane avoidance. For indices i=1,…,L−1 define signed ratios relative to that extra anchor, with basis index L as denominator,
\[
  r_i=\frac{u_i/u_L}{\alpha_i/\alpha_L},\qquad
  R_i=\frac{v_i/v_L}{\alpha_i/\alpha_L},\qquad
                    s_i=\log|r_i|,\quad t_i=\log|R_i| .
\]
On a smaller source sign patch the r_i have fixed nonzero signs σ_i=±1, none equals one, the target signs match, and each r_i−1 has the matching sign of R_i−1. The latter follows by comparing the i/L ratio at p to the extra anchor using the L−2 complementary basis anchors in the L-label determinant (strict by avoidance).

For two probe labels p,q and indices i,j, use **L−2 basis anchors complementary to i,j** in their L-label source and target determinant. Its nonzero sign (when the associated source ratio inequality is strict) after the positive frame agrees on both sides. Reduction in basis coordinates to the two-coordinate determinant shows exact preservation of every strict ratio order \(|u_i/u_j|\) by \(|v_i/v_j|\); sign factors from nonzero coordinate denominators match. Thus first-web strict orders s_i,s_j,s_i−s_j match those of t_i,t_j,t_i−t_j.

For the second web, take the extra anchor plus **L−3** basis anchors complementary to i,j,L (so exactly L−2 anchor labels), and the two probes p,q. Each quartet-in-2D, now L−1, role fit is genuine. Reduction of the L-label determinant to the remaining three basis coordinates, then division by the extra anchor coordinates and the two probes' last-coordinate factors (matching signs), gives the sign of
\[
                   \det\begin{pmatrix}
                       1&1&1\\
                       r_i(p)&r_j(p)&1\\
                       r_i(q)&r_j(q)&1
                        \end{pmatrix}
\]
and its analog with R. Subtract first row from latter two, yielding strict order agreement for absolute slope ratios \(|(r_i-1)/(r_j-1)|\) and their target analogues, since the individual factor signs align. Hence exactly the second componentwise-web orders of 147 for
\[
                           g_\sigma(s)=\log|\sigma e^s-1|.
\]
The separate coordinate orders also align because gσ is strictly monotone on the relevant sign branch, with the matching branch for σ=+ by comparing to one. Source ties in either web impose no needed target equality; whenever the source difference is strict the corresponding L-label determinant is nonzero, so the physical sign argument uses just that strict finite subset. This establishes both exact webs without full-stock genericity.

## 5. Dense scalar rigidity and global normalization, in dimension m≥2

The scalar order-rigidity argument of 147 §§4–5 (with tied-source refinement 148 §3) needs only the two exact order webs on samples dense in a pair-coordinate open rectangle. Its proof is dimension-free: monotone step extensions, strict inward sample comparisons of unequal-length increments, normalized Helly limits with no jumps and equal-length increments forcing a common nonzero affine slope, then the second web's \(g_\sigma\) increment ratios excluding all zero/infinite slopes and diverging offsets. The only finite affine scalar shape satisfies
\(g_\sigma(a s+b)=c g_\sigma(s)+d\); logarithmic differentiation yields
\((a-1)/x=(c-1)/(x-\sigma)\) on an interval, so a=c=1,b=0. Hence each output log ratio converges locally uniformly to the source log ratio. The monotone sandwich handles heterogeneous target values at source ties, since normalized affine limits are continuous. We invoke this fully proved scalar lemma, not a new general ordinal-uniqueness claim.

Its geometric source-pair condition holds here. In the last role patch the ideal source ratio functions s_i are real analytic and nonconstant on every open subpatch (two independent linear forms on A cannot be proportional there). Choose a point avoiding their gradient-zero sets, coordinate zero and ratio-to-one degeneracies, and all strict anchor-hyperplane exclusions already described. The combined log ratio map has derivative rank m: source φ is a projective immersion, invertible basis change and dehomogeneous coordinates preserve the rank, and logarithm of nonzero signed ratios is a local invertible componentwise coordinate change. Because m≥2, at least two of its individual nonzero gradients are independent. For every other coordinate its nonzero gradient is independent of at least one of an already independent pair. Choose those finitely many pairs covering all L−1 coordinates, with the same rank-two conditions on a smaller neighborhood.

For each such pair its smooth source map has rank two, so its image of a small neighborhood contains an open two-dimensional coordinate rectangle (local submersion theorem or fixing m−2 coordinates and applying the two-dimensional inverse function theorem). The actual source ratio functions converge smoothly from the actual anchors to the ideal ones. Local source label density implies their pair-coordinate samples are locally dense in that rectangle: every smaller coordinate-open rectangle has nonempty open preimage under the ideal pair map, and actual labels there eventually map into it by convergence. The scalar web proof applies, including to the second smooth monotone-transformed pair chart. It gives uniform ratio convergence on sampled pairs in smaller coordinate rectangles. The preimages of these inner rectangles contain neighborhoods of the chosen central point, so intersecting the finitely many source neighborhoods gives one open patch where all normalized projective coordinate ratios v_i/v_L converge to u_i/u_L, with their exact common signs.

Thus as in 147 \(M_n^{-1}G_n/v_L\to A/u_L\) locally uniformly on actual labels there. Dehomogenization gives A itself, and the homogeneous leading coordinate is eventually positive since \(v_L/u_L>0\). A prototype calibration can be translated and isotropically scaled to place its generic last-role point at any prescribed source point of U, while all other roles fit in U. The φ/A feature action of that axis-affine transformation is invertible, so source ratio functions/rank properties transport exactly.

For overlapping local normalizations choose L+1 generic ideal source labels in their open overlap with every L of their A-rows independent, and approaching actual labels. Their two normalized projective frames both converge to that same basis plus extra ray. The relative projective matrix has representative \(V_n\operatorname{diag}(\beta/\alpha)U_n^{-1}\), using the two basis matrices and respective extra-anchor coordinates, converging to identity. As both local homogeneous denominators have positive orientation at an overlapping actual sample, the scalar representative can be chosen positive for large n. This proves that both local normalizations give the same uniform dehomogeneous limiting A features, and positive denominators, across their overlap. Connected open U is path connected; finite overlapping neighborhood chains from one base patch to any other, then finite covers of any compact subset, propagate the same base normalizer globally. This proves (ii), including all original nongeneric labels, with no metric convergence assumption.

## 6. Bounded physical compactification in minimal target dimension

Suppose additionally the actual maps are uniformly physically bounded, after any permitted overall similarity. Take an arbitrary subsequence and normalize the inverse matrices M_n=N_n⁻¹ by positive scalar to norm one, then pass further to \(M_n\to M\ne0\). By the exact equality \(M_n\phi_n=d_n G_n\) for dehomogeneous \(\phi_n\to\phi\), leading positive \(d_n\), density and boundedness, \(d(p)=(M\phi(p))_0\ge0\) on U, and d(p)=0 implies Mφ(p)=0. In particular d is not the zero polynomial.

The physical Lorentz form \(Q(z)=z_0 z_{2m}-\sum_{i=1}^{2m-1}z_i^2\) vanishes on every actual G; hence \(Q(M\phi)=0\) by passing along actual labels at every source point. The homogeneous quadratic identities on φ_m are exactly
\[
              Q(Mz)=\sum_{i=1}^m \lambda_i
                       (z_0 z_{m+i}-z_i^2).                      \tag{7}
\]
Indeed among all unordered products of the source coordinates \(1,x_i,x_i^2\), the only repeated polynomial monomials are \(x_i^2=1\cdot x_i^2=x_i\cdot x_i\) for each axis. Products \(x_i x_j\) with i≠j, \(x_i^2 x_j\), \(x_i^2x_j^2\) and pure cubic/quartic powers each have uniquely specified factor pairs within this feature list. Independence of monomials on every nonempty open set proves exactly this m-dimensional quadratic kernel.

All λ_i≥0: any nonzero vector (λ_i) gives a mixed block between z₀ and the nonzero linear combination of square-coordinates of rank two with one positive and one negative direction, plus independent diagonal entries −λ_i at the original linear coordinates. A negative λ_i would add a second positive direction, impossible under pullback of the physical Lorentz form of positive index one. If r≥1 of the λ_i are positive, the pullback has rank r+2 and a positive direction. As in 146, the physical restriction to im M is nondegenerate: a nonzero null radical would force this image subspace into the orthogonal complement of a null vector, which has no positive vector by Cauchy–Schwarz in Lorentz coordinates. Hence \(\operatorname{rank}M=r+2\) and its kernel equals the pullback radical.

Keeping only the active original coordinates and scaling \(u_i=\sqrt{\lambda_i}x_i\) on them, this gives the factorization
\[
                        M\phi(x)=A V_r(u),
                       \qquad V_r(u)=(1,u,|u|^2),                \tag{8}
\]
where A is an injective homogeneous linear map to physical features with pullback exactly \(Q_r(w)=w_0 w_{r+1}-\sum_{i=1}^r w_i^2\). Since V_r has leading coordinate one, Mφ never vanishes; thus d>0 on all U. Consequently that subsequence of actual physical maps converges locally uniformly on actual labels to the finite continuous physical dehomogenization of (8). It depends **only** on those r original coordinates, and is injective as a function of their vector where defined, because proportional V_r rays are equal vectors when their first coordinates are one.

The physical image lies in one affine r-plane or a genuine r-sphere. The annihilator of im M of dimension \(d-r\) supplies affine and sphere-power linear feature equations. If the physical infinity basis \(e_\infty=(0,\ldots,0,1)\) belongs to im M, all annihilator equations have zero quadratic coefficient, giving \(d-r\) independent affine plane equations (their spatial normals independent since a nonzero pure constant linear combination cannot vanish on a nonempty actual image). The resulting carrier is an affine r-plane. Otherwise exactly \(d-r-1\) independent annihilator equations can be chosen affine, giving an affine (r+1)-plane, and one further equation a true ordinary sphere after dividing by its nonzero squared coefficient. Its intersection with that affine (r+1)-plane is a genuine r-sphere, since the image has distinct values and the slice radius is positive. These are the two possible carriers.

The fractional coordinate shapes are also exact. In the affine r-plane case, use rigid plane coordinates Y and the canonical homogeneous linear embedding of V_r(Y) back to physical features (its Q pullback is Q_r, as in the line case 146). Comparing with (8) gives an invertible Lorentz isometry on r+2 coordinates. The denominator \(d(u)=a+b\cdot u+c|u|^2\) is a null dual row, so \(4ac=|b|^2\); either it is a nonzero positive constant or \(c|u-p|^2>0\) on the active coordinate domain. Lorentz polarization gives
\[
                 |Y(u)-Y(u')|^2=
                              |u-u'|^2/[d(u)d(u')].
\]
Thus Y is a similarity or a similarity after ordinary inversion about p, by the Euclidean inversion distance identity and uniqueness from r+1 affinely independent reference coordinates in an open domain. This is an r-dimensional analogue of 141.

In the r-sphere case choose physical rigid coordinates in its affine (r+1)-plane centered at its sphere center, of physical radius R>0. Its lifted feature span is exactly \(\{(s,Y,R^2s)\}\) in those coordinates (with the other fixed physical coordinates zero), and the restricted Q is \(R^2s^2-|Y|^2\). The first-coordinate covector is strictly positive norm for the inverse Lorentz form on this span. Pulling back by the Q_r-isometry (8), the denominator \(d(u)=a+b\cdot u+c|u|^2\) is therefore a timelike dual row: \(4ac-|b|^2>0\). Its positivity forces c>0 and completion of the square yields \(d=c(|u-p|^2+\rho^2)\) with \(\rho>0\). The same Lorentz polarization gives
\[
               |X(u)-X(u')|^2=|u-u'|^2/[d(u)d(u')].
\]
Compare with actual inversion of the affine r-plane embedding \(u\mapsto (u-p,\rho)\) in R^{r+1}; its inverted point distance² is \(|u-u'|^2/[(|u-p|^2+\rho^2)(|u'-p|^2+\rho^2)]\). Hence X is exactly a fixed similarity/rigid embedding of that inversion with scale 1/c. To verify uniqueness, the open active-coordinate domain (projection of open U is open) gives an open piece of that modeled sphere, supplying r+2 affinely independent reference points in its affine (r+1)-plane. Equal pairwise distances up to a fixed factor determine the corresponding rigid similarity, and every other point is uniquely determined by its distances to those reference points in the carrier. Thus the sphere parameterization is the usual stereographic-type inversion of an offset plane, not merely an arbitrary rational map.

If all λ_i vanish, M has rank one because its nonzero image is totally isotropic for real Lorentz index one. As in 149 the physical maps converge uniformly on compacts away from the zero set of the nonzero nonnegative axis polynomial d to one constant physical point. This is the concentration branch; it is not automatically globally uniform near potential d zeros. Section 7 gives its exceptional-set restriction.

## 7. Full-active sphere exclusion and exceptional zero geometry via positive ordinary-ball orientation

For any genuine compact source ellipsoid E with actual normalized physical witness row w_n (leading squared coefficient +1), set \(u_n=w_nM_n\). Because \(\phi_n\to\phi\) and dehomogeneous denominator d_n>0 on compacts, its evaluations have the correct exact source membership signs. After positive norm-one normalization, every coefficient subsequential limit has correct weak signs on both source sides and vanishes on all boundary points, by density and continuity. The boundary A span is the L−1 rank shown in §2 (one ellipsoid relation). Therefore each normalized limit is precisely the unit positive-oriented source q_E row. As in 149, pass to a limit of the unit vectors \(\nu_n=M_n^{-1}e_\infty/\|M_n^{-1}e_\infty\|\), obtaining \(\nu\ne0\) and
\[
                             q_E\cdot\nu\ge0
                  \qquad\text{for every genuine compact }E,      \tag{9}
\]
because \(w_n e_\infty=1\). If \(e_\infty\notin\operatorname{im}M\), then that inverse norm must diverge (otherwise a bounded inverse subsequence would produce a preimage of e∞ for M), and hence \(M\nu=0\).

Suppose r=m (all λ_i>0). If the physical limit were the r-sphere carrier then e∞ would not belong to im M, and ν∈kerM. The radical of (7) has \(\nu_0=\nu_i=0\) for all original linear coordinates and \(\sum_i\lambda_i \nu_{m+i}=0\). For tiny genuine centered ellipsoids about any point of U with independently arbitrary positive diagonal coefficients and radius level tending to zero, (9) forces each \(\nu_{m+i}\ge0\), since all constant and linear coordinates of ν are zero. Because λ_i>0 all these square coordinates must vanish, contradicting ν≠0. Thus the full-active limit lies in an affine m-plane, not an m-sphere. When r<m this argument does **not** exclude spheres because inactive-coordinate components of ν may survive; see the actual construction below.

In the rank-one concentration branch im M is a physical null ray with nonzero first coordinate, so e∞∉im M and \(M\nu=0\), equivalently \(d_{\rm row}\cdot\nu=0\). If d has an interior zero, translate to that point. Nonnegativity and the diagonal quadratic form give
\[
                           d(x)=\sum_i A_i x_i^2,\quad
                       A_i\ge0,\qquad\sum_i A_i>0 .
\]
Tiny centered genuinely positive definite ellipsoids in a local disk, with independent arbitrary positive coefficients and radii tending to zero, give every \(\nu_{m+i}\ge0\) from (9). If all A_i>0 then annihilation forces all these square coordinates zero. Vary the tiny center independently on either side of each coordinate and vary the positive coefficients arbitrarily, taking radii to zero; (9) gives \(-2h \nu_i+h^2\nu_0\ge0\) for small h of either sign, so every \(\nu_i=0\) and \(\nu_0\ge0\). A centered true ellipsoid of strictly positive radius then gives \(-r_0^2\nu_0\ge0\), contradiction ν≠0. Therefore not all A_i are positive. The exceptional zero set within U, if nonempty, is an affine **original-coordinate subspace of positive dimension** and codimension between one and m−1. For m=2 this specializes exactly to the single-line alternative of 149. Away from that subspace the physical maps converge locally uniformly to the one point.

If the source empirical laws converge to a probability supported U assigning zero mass to every proper original-coordinate affine subspace, the same compact-set Portmanteau argument of 149 forces full original physical variance to vanish in this rank-one branch. A planar/ambient absolutely continuous source law suffices. Nonvanishing variance then ensures subsequential compactness in the positive-active rank cases. As before no conclusion of nonconcentration follows from normalizing diameter alone.

## 8. Actual realization of the permitted continuous forms

Every constant chart is realized by scaling the finite thin construction of §2 toward a point. All active-coordinate fractional affine-carrier forms described above are also realized: apply the desired positive scales on active coordinates, shrink the inactive coordinates by positive \(\epsilon_n\to0\), use the finite-bank thin construction in d=2m−1 actual coordinates, and apply the prescribed physical similarity/reflection. If the target chart includes inversion about a pole in the active plane outside the projected source domain, the pole is strictly outside every scaled representative (they are compact ellipsoids in the original U); translate it to the origin before the thin construction so that the true actual sphere's power at the inversion origin equals its positive source ellipsoid constant there. Ordinary 3D inversion in previous proofs is replaced by its identical Euclidean d-dimensional substitution formula, retaining genuine ordinary balls when this constant is positive. Sites are distinct, and on every compact set the limit is the desired fractional r-plane map. With full r=m the pole is outside the source domain as required.

For r<m and a prescribed r-sphere chart from (8), use one of the inactive original axes for the positive offset \(\rho\) of the inversion pole from the active plane (physical ambient d permits that coordinate). Choose the finite strict representative bank first and shrink the inactive axes sufficiently fast afterward, so the scaled compact representative closures and all scaled labels lie in a strip close to the active r-plane and **strictly exclude** the fixed off-plane pole. Translate to the pole's coordinates, then use the same true thin ordinary ball lifts; all representative powers at the true inversion origin are their strictly positive source constants there. Invert actual sites and balls and apply the desired fixed physical similarity. The pre-sites converge locally uniformly to the active r-plane at offset \(\rho\), whose inversion gives exactly the target r-sphere chart. Inactive coordinate scales and thin t can always be chosen positive for every finite bank while tending to zero on compacts. This is true finite full trace coverage; no global noncollapsed chart with a pole in U is required. Thus the spherical branch for r<m is genuinely possible, not prematurely excluded by the full-active obstruction.

The rank-one coordinate-subspace concentration exceptions can also be attained by the escaping-pole idea of 149. Fix k uncollapsed original coordinates J with 1≤k≤m−1 and an inactive pole-axis j₀. After a finite strict representative bank is picked, let B_n bound the absolute source-coordinate extents of all labels and compact representative closures, choose L_n≥n(B_n+1), Δ_n→0, and ε_n=Δ_n/L_n. Use scaled translated coordinates u_i=x_i for i∈J, u_i=ε_n x_i for inactive i≠j₀, and u_{j₀}=ε_n(x_{j₀}−L_n). The source pole is strictly outside every representative closure, and physical pre-sites are the true thin lift Z=(u,t_n u_2²,…,t_n u_m²) with sufficiently small t_n≤1/n chosen for exact signs. Each actual sphere excludes the inversion origin due to the representative's strictly positive power there. Invert actual sites/balls, then scale by Δ_n. All actual mapped norms are bounded by 1/(1−1/n), since |u_{j₀}|≥Δ_n(1−1/n). Away from the coordinate subspace x_i=0 for i∈J, norms are at most Δ_n/|(x_i)_{i∈J}| and tend to zero uniformly on compact subsets away from it. On any actual labels exactly in that subspace, Z/Δ_n→−e_{j₀} uniformly (other inactive coordinates are bounded by B_n/L_n and all normal heights there divided by Δ_n are O(t_n Δ_n)), hence the scaled inverted images tend to the distinct point −e_{j₀}. One may choose Δ_n also smaller than all positive active-coordinate norms in the finite stock to collapse all off-subspace labels uniformly. Thus the possible positive-dimensional original-coordinate exceptional subspaces are sharp at the level of actual finite instability examples, by choosing dense stocks containing labels on them. These are the higher-dimensional versions of 149's line spikes. To obtain an arbitrary continuous constant limit no spike is needed.

## 9. Scope and controls

This extends the double-order-web geometric rigidity of 147/148 to the entire restricted family of diagonal positive ellipsoids at their minimal finite ordinary-ball ambient dimension \(2m-1\). It supplies the corresponding axis-rank/sphere-plane compactification of bounded exact dense maps. It does not assert such rigidity for arbitrary rotated full ellipsoids, higher-than-minimal target dimensions, finite imperfect trace matches, or high-dimensional ANN algorithms. The finite normalization is asymptotic with no rate or bit bound. The common ordinal affine-scale step is related to classical conjoint measurement (Luce–Tukey 1964; Fishburn–Roberts 1988); the geometric contribution is the admissible physical-boundary frames, two separate webs, full scalar extreme-scale exclusion via 147, and minimal-dimensional Lorentz compactification.

Independent native controls check genuine diagonal ellipsoid interpolation and real ordinary sphere reconstruction in m=3, target d=5, with actual positive multi-role frames and both webs on mixed source probe labels; higher-dimensional polynomial-kernel, rank and actual thin sphere power checks include m=4. These are finite geometric checks of the dimension-dependent inputs; the dimension-free scalar lemma and asymptotic proof remain the rigorous universal argument.