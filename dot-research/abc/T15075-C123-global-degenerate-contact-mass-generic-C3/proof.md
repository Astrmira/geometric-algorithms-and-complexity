# Global degenerate-contact mass controls full-log hardness; generic C³ embedded surfaces are sublogarithmic in the polynomial window

This packet gives a compact global geometric exceptional set controlling the leading logarithmic strong-net coefficient for ordinary 3D balls on a fixed smooth surface with bounded positive area density. Unlike the previous ordinary-A3 theorem 311, it does not require finite contact type or the absence of umbilics; their total relevant mass may instead be small. A finite-jet perturbation and Fubini argument then proves that the exceptional set has area zero on a Baire-residual class of C³ embeddings, without invoking an unproved distance-singularity classification. The surface need not be convex.

## 1. A compact generalized empty-contact exceptional set

Let M be a compact embedded C³ boundaryless surface in R³. In fact C² is enough for the mass bound in section 2; C³ is used for the genericity argument. Consider normalized homogeneous sphere/plane forms

    q(z)=a |z|²+b dot z+d,   a>=0,   a²+|b|²+d²=1.                    (1)

Their coefficient set is compact; the zero polynomial is excluded. Define the degenerate global contact set Z(M) consisting of x in M for which some q in (1) satisfies

    q(z)>=0 for every z in M,
    q(x)=0,
    the Hessian of q restricted to the surface at x is singular.     (2)

At equality x is a global minimum of the restricted nonnegative function; its tangent gradient is zero and its tangent Hessian is positive semidefinite. The Hessian here is defined intrinsically at the stationary point, equivalently as the matrix of second derivatives in any local regular chart (changes of chart at a critical point give congruent matrices). Rank and semidefiniteness are thus coordinate invariant. In an orthonormal tangent graph its quadratic Taylor coefficient is

    J_q(x)=a I + (2a x+b) dot II_x/2.                                 (3)

For a>0, completing the square gives the actual ordinary sphere whose open interior is disjoint from M and whose boundary contains x. A radius-zero sphere cannot contribute to Z: its restricted quadratic coefficient at its center is a I, positive definite. Thus the a>0 case consists precisely of actual global nearest empty-sphere focal degeneracies with positive radius, as in 310. If a=0, condition (2) rules out a nonzero constant form (it cannot vanish at x), so b!=0; it is a true supporting-plane contact, degenerate in its restricted shape. If a form vanishes IDENTICALLY on M, it is still allowed by (1)–(2), and contributes all M to Z. For example a round spherical carrier may have Z=M. We do not exclude that case artificially.

The incidence defined by (1)–(2) is closed on the compact product of M and the coefficient set: uniform nonnegativity passes by continuity, equality and singularity by C² charts. Hence Z(M) is compact.

## 2. Main strong-net mass theorem

Let mu be a fixed probability law on M with density relative to surface area bounded above AND below by positive constants. Take P_N to be the first N iid physical samples from mu. For fixed 0<b_0<1/2, let R=N/k as usual. There is an absolute dimension-only constant C such that almost surely

    limsup_{N->infinity} max_{N^b_0 <= k <= N^(1-b_0)}
       tau_k(P_N)/[R ln(2+R)] <= C mu(Z(M)).                          (4)

The statement holds along any polynomially lower-bounded threshold sequence k>=N^b_0 and R tending to infinity, with the corresponding limsup. As before tau_k is the strong hitting number for actual unrestricted open or closed three-dimensional balls; include halfspaces too if desired, since the normalized compact family (1) also contains them. In particular if mu(Z(M))=0, the full logarithmic coefficient vanishes on this polynomial window. No assumption of finite-order focal contacts is needed. The sphere example Z=M shows why the theorem is only an upper obstruction and is not an iff characterization.

We supply the proof carefully because global nonnegativity and the small exceptional-set purchase are important.

### 2.1 Fixed charts and simultaneous iid counts

Choose a finite collection of regular C² ordinary chart maps from compact parameter rectangles whose interior images cover M. Shrink their domains as necessary; their area Jacobians are bounded above and below on their fixed compact rectangles. The chart pullback density of mu therefore has fixed positive upper/lower bounds. The rectangle count argument of section 3 of 311, which used a deterministic coordinate mesh of spacing N^(-2), sandwiching arbitrary rectangles by grid rectangles, binomial tails and Borel–Cantelli, applies to these fixed charts without any C⁴ premise. Thus with probability one for all sufficiently large N and ALL chart rectangles A (including open/closed edges),

    (N mu(A))/2 - C_M ln(2+N)
         <= |P_N intersect A| <= 2N mu(A)+C_M ln(2+N).                (5)

Here A denotes its physical chart image when taking label counts and population mass. For a finite set of fixed open neighborhoods U of Z, or a countable prescribed sequence of such neighborhoods, the usual strong law also holds simultaneously for the counts |P_N intersect U|/N.

Finally fixed positive-radius neighborhoods of any y in M have positive mu mass. We may use the almost-sure uniform local counting property of 309 (available for bounded-density smooth surfaces) or, more simply, the strong law for a fixed countable base of open chart neighborhoods: each positive-mass base neighborhood has asymptotically its positive fraction of actual stock labels. The countable base ensures this conclusion can be invoked even when a limiting point y is chosen from a data-dependent query sequence. We work on the intersection of these probability-one events. The iid samples have distinct physical locations almost surely.

In each fixed chart take an axis-parallel parameter rectangle strong net at label threshold h=ceil(k/G_R), with G_R=sqrt(ln(2+R)) tending to infinity. The Aronov–Ezra–Sharir rectangle epsilon-net bound gives size O((N/h)[1+ln ln(4+N/h)]) per chart, and hence for the fixed finite collection total o(R ln R). These are actual stock labels in true fixed coordinate charts. Only chart rectangle ranges are used at this step. Reference: Aronov, Ezra, Sharir, Small-size epsilon-nets for axis-parallel rectangles and boxes, SIAM J. Comput. 39 (2010), DOI 10.1137/090762968.

### 2.2 Buy the genuinely bad mass, and force every remaining query to have vanishing global fraction

Let U_j be a fixed decreasing open neighborhood sequence of compact Z, with mu(U_j) tending to mu(Z), for example physical distance-to-Z neighborhoods of radii decreasing to zero. If Z is empty use empty U. For any fixed U=U_j, take an ordinary ball/halfspace strong epsilon-net for the substock P_N intersect U with threshold ceil(k/4); if that substock has fewer threshold labels the empty set suffices. By the standard bounded-VC strong epsilon-net theorem its size is at most

    C_0 (|P_N intersect U|/k) ln(2+|P_N intersect U|/k)               (6)

when the threshold is nontrivial, for a dimension-only C_0 (a larger constant absorbs rounding and the factor 4). Since the stock fraction in U tends to mu(U), (6) is at most

    [C_1 mu(U)+o(1)] R ln(2+R)                                      (7)

for dimension-only C_1, uniformly over threshold sequences R->infinity. Indeed |P_N intersect U|/k <=R, and its prefactor is (mu(U)+o(1))R. This statement remains valid when mu(U)=0: the cost coefficient tends to zero.

In addition use the universal local-VC guard of 307 (or metric version 308) with p=ell ln R/k for a sufficiently small positive constant ell. Its size is O_d(pN)=O_d(ell R ln R). We need only its GLOBAL consequence, obtained by one fixed metric neighborhood containing all M (or explicitly adding the laminar family {P_N} to 307):

    |Q intersect P_N| <= C p^(-1)[1+ln(1+pN)]                         (8)

for all missed ranges Q. Thus with pN=ell R ln R tending to infinity every such query's empirical fraction tends to zero, and indeed the absolute count is O_ell(k). This part does not require a hypothesis about query radii or empirical density below the sampling scale.

Suppose (4) is false for a constant strictly larger than C_1 (or increase C_1 once). There is a subsequence with a fixed positive gap between its normalized hitting number and C_1 mu(Z). Choose a single U_j with C_1 mu(U_j) sufficiently close to C_1 mu(Z), then choose ell sufficiently small that the bound on the combined U-net and the local guard cost stays below this subsequence's hitting number by a positive constant times R ln R. Add the o(R ln R) fixed chart rectangle nets of section 2.1. For large N their union still has size less than the assumed hitting number. Therefore an actual k-heavy query Q_N misses all three guards. It has

    |H_N|>=k,     |H_N intersect U| < ceil(k/4),
    |H_N|/N -> 0,       H_N=Q_N intersect P_N.                       (9)

Thus at least (3/4-o(1))k of its actual hit labels lie in the CLOSED complement M minus U, which contains no point of Z. The sets U and chart nets were fixed or chosen as specified before selecting the missed query; no query-dependent purchase is hidden here.

### 2.3 Compactification of arbitrary moving balls and actual global contacts

For an actual ball B(c_N,r_N) normalize its square power (1,-2c_N,|c_N|²-r_N²) to unit coefficient norm, keeping its positive sign convention. For an actual halfspace normalize the affine coefficients including intercept, with a_N=0. Each actual admitted trace is q_N<=0 (or strict). The normalized coefficient sequence has a convergent subsequence to q_* of form (1), and q_N converges uniformly on bounded M. Its restriction also converges in C² in every fixed compact C² chart, by the fixed coordinate map and polynomial form; this is valid whether the actual ball radius and center stay bounded, tend to infinity, or the radius tends to zero.

If some y in M had q_*(y)<0, a fixed sufficiently small open subneighborhood of M around y would have power uniformly strictly negative for all large N. By the countable-base strong law above it contains a positive population fraction of actual stock labels, all then inside Q_N. This contradicts (9) and (8). Thus q_*>=0 on the entire fixed M.

Every converging sequence of actual hits of Q_N has limit x with q_*(x)<=0, hence q_*(x)=0. Such contacts exist, including outside U by (9) and compactness of the complement. In particular q_* cannot be a nonzero constant. No relation between limiting center and radius is needed for this compactness argument. If q_* were identically zero on all of M then Z=M by definition, contradicting the presence of contacts in M minus U. In the present hard-sequence argument that case therefore cannot occur once U contains Z.

All limiting contacts x in M minus U are by definition outside Z. Since q_* has a global nonnegative minimum there, the restricted tangent Hessian is necessarily POSITIVE DEFINITE. Hence each is an isolated strict zero of the limiting restricted power. This contact subset is closed in the compact complement M minus U and therefore finite (an infinite compact set would have a nonisolated accumulation point also in the subset).

All actual hits outside U of the varying Q_N eventually lie in any chosen union of small chart neighborhoods of these finitely many nondegenerate contacts. Otherwise compactness of M minus U would supply a contrary hit limit there. We need not control the number, geometry, or boundary measure of any degenerate contacts INSIDE U.

### 2.4 Positive-definite contact neighborhoods give actual chart rectangles

Choose each of these finitely many fixed limiting contacts inside the interior of one of the prechosen ordinary chart rectangles from section 2.1. The restricted limiting q_* power has positive definite Hessian in those chart coordinates (critical-point Hessians in charts transform by congruence). In a sufficiently small fixed parameter box around it, the actual q_N powers have uniformly positive definite Hessians for all large N by C² convergence. A unique stationary minimum exists near the limiting contact, for example by the usual implicit theorem applied to the gradient (actual q_N coefficients are the finite parameters), or by uniform strict convexity and the inward gradient on a small boundary. Because the limiting minimum is isolated and its power strictly positive on the fixed local boundary, all local actual nonpositive sublevel portions shrink to the contact and remain inside the chart.

If the stationary minimum value is positive there are no hits locally; if zero there is at most one admitted label (stock distinct). If negative, let D_N>0 be its negative value. Uniform upper/lower Hessian bounds give one axis-aligned outer parameter square with side C sqrt(D_N) enclosing the true local nonpositive sublevel, and one concentric axis square of side c sqrt(D_N) lying strictly inside the true negative sublevel, by Taylor around the stationary minimum. Both lie within the fixed chart for large N. Their population masses are comparable, since the fixed chart density has positive upper/lower bounds. This is a true inner rectangle in the actual Q_N, regardless of an actual radius/center divergence before normalization.

There are only finitely many limiting nondegenerate contact neighborhoods outside U. In (9) at least (3/4-o(1))k actual hits lie outside U. Apart from at most O(1) singleton hits, some one such outer rectangle therefore contains at least c_* k actual labels, for a fixed c_*>0 along the subsequence. Since k/log N tends to infinity, the upper side of (5) implies that rectangle's population mass is at least c'_* k/N. Its real inner rectangle has comparable mass, so the lower side of (5) gives at least c''_* k actual labels lying in it for all sufficiently large N. Since G_R tends to infinity, this is eventually >=h=ceil(k/G_R). The fixed chart rectangle net must hit that exact inner rectangle, hence hits the original actual Q_N, contradiction.

This proves (4). The proof did not assume a bound on the number of degenerate contacts in U, nor that the support has only finitely many bad regions, nor finite order of any focal function.

## 3. C³ jet geometry: an explicit measure-zero test for Z

The C³ assumption now matters. At any x in Z and any q witnessing (2), there are three possibilities. In local surface normal orientation let kappa_1,kappa_2 be the signed principal curvatures and e_i their unit principal tangent directions when they are distinct.

* If the point is umbilic, it belongs to the umbilic locus.
* If a=0 in (1), the supporting-plane normal b is a nonzero physical normal of the embedded surface at contact, by stationary minimality. The restricted Hessian is proportional to that signed shape form. Singularity thus implies one principal curvature is zero: x is parabolic (this includes higher degeneracy).
* Otherwise a>0, the sphere has positive radius, its center lies on the surface normal at contact, and the restricted quadratic form I-(c-x) dot II_x is PSD singular. If nonumbilic its kernel is one principal direction. By the elementary C³ cubic sign argument proved in 310 sections 5–6, the derivative of that simple principal curvature in its own unit principal direction must vanish at this GLOBAL nearest contact. To summarize why: in a principal tangent graph with signed normal center a0 and a0 kappa_i=1, the genuine restricted sphere power along the kernel t e_i has its quadratic coefficient zero and its cubic coefficient proportional to the third normal graph derivative g_{iii}; global nonnegativity for both t signs makes this derivative zero. At the origin the first metric derivatives of an orthogonal tangent graph vanish and the derivative of the corresponding simple shape eigenvalue along e_i equals g_{iii}. Thus the ridge equation D_{e_i} kappa_i=0 holds.

Consequently

    Z(M) subset {umbilic points}
                  union {parabolic points}
                  union {nonumbilic points with D_{e_i} kappa_i=0
                             for at least one i}.                   (10)

The ridge equation is independent of the sign choice of e_i and local unit normal for its zero set. This containment is sufficient; no assertion that every ridge point is a globally nearest contact is made.

## 4. Genericity by explicit finite-dimensional perturbations and Fubini

Fix any compact smooth abstract boundaryless surface Sigma admitting a C³ embedding in R³. Let Emb^3(Sigma,R³) be the space of all C³ embeddings, with the usual C³ topology on the compact domain (choose any fixed finite smooth atlas / norm). It is an open subset of the Banach space of C³ maps. For clarity, openness of embedding under sufficiently small C¹ perturbations follows from the local immersion charts with a uniform local injectivity scale on compact smaller subpatches (invertible tangent coordinate projection with uniformly controlled derivatives), and the positive Euclidean separation of images of pairs at least that scale apart in a fixed metric on Sigma; these two cases exclude local and global coincidences separately. Compact injective immersion is an embedding. Thus sufficiently small C³ perturbations remain embeddings. The space is Baire.

Let sigma be any fixed smooth positive area measure on Sigma (normalized if desired). Physical area on the image of any one embedding is equivalent to this measure, with positive continuous Jacobian. We prove there is a dense subset of embeddings for which sigma of the pullback of Z is zero, by elementary jet spanning and Fubini, not by assuming generic singularities of distance functions.

Start at an arbitrary C³ embedding X. Choose finitely many smooth coordinate charts on Sigma and smooth bump functions supported therein and equal to one on smaller neighborhoods whose interiors cover Sigma. In each chart include all monomials in its two coordinate variables of total degree <=3, multiplied by its bump function, and multiply independently by each of the three standard vectors in R³. Let these finitely many smooth vector-valued functions be W_1,...,W_L. For small parameter vector A in an open ball of R^L define

    X_A = X + sum_l A_l W_l.                                         (11)

Restrict the parameter ball sufficiently small that all these maps remain embeddings and remain in any prescribed C³ neighborhood of X. At every FIXED point z in Sigma, the affine map from A to the full vector-valued 0-,1-,2-,3-jet of X_A in one chart at z is surjective: choose a bump equal to one in a neighborhood of z, so polynomials through degree three realize arbitrary such Taylor data there by translation of their coefficients, separately in all three ambient coordinates. Contributions from other charts do not destroy surjectivity. The use of smooth vector-valued perturbations avoids losing a derivative by perturbing along a merely C² normal field.

We now show for this fixed z that the set of parameter vectors A for which its image is in the right side of (10) has Lebesgue measure zero. By the above surjective affine jet map it suffices to prove the exceptional jet set has measure zero in ordinary finite-dimensional jet coordinates. Formally choose any linear right inverse for that surjective map and split the parameter space into the jet directions and its kernel; Fubini shows preimages of jet measure-zero sets also have measure zero. We may restrict to the open immersion jet region, which is the only one produced by our perturbations.

In a local chart write the independent first derivatives X_i, i=1,2, with metric G_{ij}=X_i dot X_j positive definite and unit normal nu=(X_1 cross X_2)/|X_1 cross X_2|. Fix the 0- and 1-jet. The scalar second fundamental form h_{ij}=nu dot X_{ij} can be varied arbitrarily over symmetric real two-by-two matrices by varying the normal components of the second jet alone. The condition of umbilicity is h=kappa G for some scalar kappa. For fixed G it lies in a one-dimensional line in the three-dimensional symmetric h-space, hence has Lebesgue measure zero in second-jet coordinates. Parabolicity is det(h)=0, the zero set of a nonzero polynomial on those same three coordinates, hence also measure zero. These conclusions are valid conditional on every immersion first jet (choose any normal sign), and therefore by Fubini hold in the full finite-dimensional jet space.

Now fix the lower jets through order two at a nonumbilic point, so the two principal curvatures kappa_i of the shape form relative to G are simple. For each choose a coefficient vector v with v^T G v=1 yielding unit principal tangent e=sum_i v^i X_i. At this fixed lower jet v is determined up to sign. Differentiating the simple generalized eigenvalue equation h v=kappa G v along any chart direction w gives

    partial_w kappa = v^T (partial_w h - kappa partial_w G) v.       (12)

This follows directly by differentiating the equation and multiplying by v^T; the eigenvector derivative terms cancel because h and G are symmetric and v has the stated normalization. Local differentiation is justified for a simple eigenvalue of a C¹ shape form. The derivatives of G require at most the already-fixed second jet. The derivative of h is partial_w nu dotted with X_{ij} plus nu dotted with the third derivative of X. Derivatives of the normal itself also depend on the fixed lower jets only. Thus the dependence of the principal directional derivative on the FREE third jet has the form

    D_e kappa = lower-jet constant
                 + sum_{i,j,l} v^i v^j v^l nu dot X_{ijl}.             (13)

It is a nonconstant affine-linear function of the symmetric third-jet array. Indeed v!=0, and one can vary its normal components by the symmetric tensor v tensor v tensor v to get nonzero change (or select a nonzero coordinate of v and vary the corresponding pure third entry). Therefore the zero condition for either simple principal curvature is an affine hyperplane of measure zero in the third-jet coordinates. Its sign ambiguity under e->-e does not affect the zero set. These exceptional sets are measurable: locally on the open nonumbilic lower-jet sets simple eigenlines and eigenvalue derivatives are continuous, and the vanishing condition is sign-independent. Combine these two third-jet conditions and the bounded second-jet exceptions by Fubini.

We have proved for every fixed z that the exceptional parameter set in (11) has measure zero. Apply Fubini again, now over the finite smooth area measure sigma on Sigma and Lebesgue measure on the small parameter ball. It follows that for Lebesgue-almost every small parameter A, the pullback to Sigma of the union of umbilic, parabolic and simple ridge loci has sigma measure zero. By (10), so does the pullback of Z(X_A(Sigma)). Since the parameter ball was arbitrarily small within any prescribed neighborhood, embeddings with zero-area Z are dense. This argument establishes a precise finite-parameter almost-everywhere statement as well as density; it does not assume that random unstructured surfaces have bounded curvature or any fixed geometric complexity.

## 5. Upper semicontinuity upgrades density to a Baire-residual class

For each X in Emb^3 write Z_X for the pullback of the compact generalized contact set (2) to Sigma. We claim the set-valued map X -> Z_X is upper semicontinuous even in C² convergence of embeddings. Suppose X_j -> X in C² and z_j in Z_{X_j}. Pass to a subsequence z_j -> z by compactness of Sigma, and pass to convergent witnessing q_j -> q in compact coefficient set (1). The global nonnegativity conditions q_j(X_j(y))>=0 for all y pass to q(X(y))>=0 uniformly on the compact domain. Contact equality passes at z_j. Restricted Hessian matrices at these stationary points, expressed in a fixed local domain chart around z, converge by C² convergence and the polynomial coefficient convergence. Positive semidefiniteness and singularity are closed conditions on matrices (in these nonsingular coordinate charts rank is intrinsic). Hence z in Z_X. This proves that whenever an open subset V of Sigma contains Z_X, all sufficiently C²-close embeddings have Z_{X_j} contained in V; otherwise a sequence of contrary z_j in the closed complement would have a contrary limit.

By outer regularity of the fixed finite smooth measure sigma and compactness of Z_X, the preceding property implies

    limsup_{j->infinity} sigma(Z_{X_j}) <= sigma(Z_X).                (14)

For any epsilon>0 take open V containing Z_X of measure <=sigma(Z_X)+epsilon, use eventual containment, then let epsilon decrease to zero. In particular

    O_n = { X in Emb^3 : sigma(Z_X)<1/n }

is open in the C³ topology for every positive integer n. By section 4 it is dense. Their countable intersection, exactly the embeddings with sigma(Z_X)=0, is therefore Baire residual. This is a Baire-topology genericity assertion, distinct from the also-proved finite-parameter almost-everywhere perturbation statement.

Combining with the mass theorem (4), for every embedding in this residual C³ class and every fixed probability density on its compact image bounded above/below positively relative to area, its iid actual label stocks almost surely have vanishing full-log strong-net coefficient for ordinary balls throughout the polynomial threshold window. The probability-one statement is for each chosen law; it is not one sampled event simultaneously over uncountably many different laws. The genericity is in the space of embeddings of the fixed domain, not a claim about arbitrary finite free stocks.

## 6. Scope, sharp distinction and controls

This is stronger than merely excluding a particular nondegenerate focal configuration. It bounds the whole persistent logarithmic coefficient by the area-law mass of the compact set of GLOBAL degenerate sphere/support-plane nearest contacts, and the genericity proof handles finite and infinite query radii in one global coefficient compactification. It requires neither C⁴ nor finite-order singularities to conclude generic vanishing; the C³ third-jet argument is used only to show that Z has area zero densely/residually. Even a whole carrier lying on one exact sphere is allowed by the definition (then Z can have full area and the bound may be trivial); there is no silent assumption that q restricted to M cannot vanish identically. The theorem also makes no assertion that positive area of Z is sufficient for hard ranges.

The polynomial threshold hypothesis ensures empirical chart count comparison at k/log N tending to infinity, and the fixed compact carrier and density bounds are intrinsic restrictions. The free unrestricted finite-stock C1/C2/C3 original problems remain open. The novelty claimed here is the actual strong-net/global contact mass inverse and its consequence, not priority over the classical differential-geometric definitions of umbilics, parabolic points, ridges or generic jet behavior.

Native controls verify the relevant jet algebra in rational graph coordinates, conditional surjectivity of second- and third-jet maps (including explicit nonzero principal directional cubic), actual global normalized support/sphere forms and singular contacts including the identically-zero-on-sphere case, and exact finite containment logic in a sample chart-count model. The Fubini/Baire statements and stochastic net comparison are proved analytically above, not inferred from finite controls.
