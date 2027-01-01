# Positive-area hard-contact mechanism: formal circles, formal spheres, and the remaining smooth-law conjecture

This combines the global contact mass bound (313) with a local differential identity from the earlier actual channel-surface theorem T9800. It shows that any persistent full-log-hard C∞ area law must put positive mass on genuinely exceptional global contacts which, at almost every such point, are of INFINITE-order circular, linear, spherical or planar formal type. Ordinary open smooth channel patches and ordinary open spherical/planar patches can be removed from the exceptional mass. The remaining question is not an ordinary transversal focal contact or a fixed finite-order local singularity.

## 1. A basic flatness-at-density-points lemma

Let f be a scalar C∞ function on an open set of R^s. At almost every point of its zero set (relative to s-dimensional Lebesgue measure), every Taylor derivative of f is zero, including all positive orders.

Indeed almost every point of its measurable zero set is a Lebesgue density point. If the Taylor series at such a point has a first nonzero homogeneous term P_j of finite degree j, then P_j is nonzero on some open set of unit directions. Continuity of P_j gives a smaller open cone where |P_j| is bounded below by a positive constant on the unit sphere. Taylor's theorem with uniform small remainder on this cone makes f nonzero on the corresponding cone of all sufficiently small radii, a fixed positive fraction of every sufficiently small full ball. This contradicts density one of the zero set. Thus no derivative of finite order is nonzero. The same assertion holds componentwise for smooth tensor fields in any smooth chart, and for smooth surface-area or area-absolutely-continuous laws because coordinate Jacobians are positive.

We use “flat at p” for having zero Taylor jet of every order at p, including value zero. For a function whose derivatives of every strictly positive order vanish at p, its difference from its value at p is flat. Smooth products, derivatives, and sums of flat functions are flat. No analyticity or equality of a smooth function with its Taylor series is presumed.

## 2. Every positive-area global focal ridge is formally a circular/linear channel leaf

Let M be a compact embedded C∞ surface without boundary and Z(M) its compact set of globally minimizing degenerate sphere/support-plane contacts of 312–313. At a nonumbilic point choose smooth local principal curvature coordinates X(x,y), unit normal n and signed distinct principal curvatures K=K_x,L=K_y. These coordinates are smooth locally because the two simple principal line fields give smooth transverse flows. They satisfy n_x=-K X_x and n_y=-L X_y.

By the geometric argument of 310/312, each point of Z in this chart either has a bounded-radius nonumbilic globally nearest focal contact, at which one of ∂_x K or ∂_y L vanishes (the actual signed curvature ridge condition), or a degenerate supporting-plane contact, at which one of K,L vanishes. On the respective zero sets almost every point is a density point. Applying section 1 to the four smooth scalar fields K,L,∂_x K,∂_y L shows that at almost every nonumbilic point of Z, at least one of the two principal directions has its own curvature derivative flat to EVERY order. For a parabolic supporting contact one can take its zero-curvature direction: K itself flat implies ∂_x K flat. This conclusion is local and holds for almost every such point on a countable chart cover. The same orientation/sign is used within each local chart. We do not claim that a zero derivative at one arbitrary contact is already flat, or that flat jets imply identity in a neighborhood.

Fix one such point p=(x_0,y_0), interchanging coordinates if necessary so ∂_x K is flat at p. Define the scalar/vector homogeneous curvature-sphere parameters, WITHOUT dividing by K,

    U=KX+n,            V=K |X|²+2 n dot X.                             (1)

The principal-frame equations give the exact differential identities

    U_x=(∂_x K)X,
    V_x=(∂_x K)|X|².                                                  (2)

Thus U_x,V_x themselves are flat at p in ALL partial directions (the condition on ∂_x K was full flatness at a density point, not just derivatives along one line).

The homogeneous sphere equation holds pointwise on the whole chart by algebra:

    K|X|²-2 U dot X+V = 0.

Differentiate in y. Its gradient in physical X at the current coefficients is 2K X-2U=-2n and n dot X_y=0. Hence the chart also satisfies pointwise

    K_y |X|²-2 U_y dot X+V_y=0.                                       (3)

Now restrict to the actual principal curve gamma(x)=X(x,y_0) through p. By flatness of K_x and (2), the functions K,U,V restricted to this curve have all their positive-order x derivatives zero at x_0. Similarly K_y,U_y,V_y restricted to this curve have all positive-order x derivatives zero, because mixed derivatives commute and K_x,U_x,V_x are flat in ALL partial variables at p.

Consequently, if S_0 and T_0 are the following TWO ACTUAL fixed physical quadratic/affine forms with coefficients frozen at p,

    S_0(z)=K(p)|z|²-2 U(p) dot z+V(p),
    T_0(z)=K_y(p)|z|²-2 U_y(p) dot z+V_y(p),

then both S_0(gamma(x)) and T_0(gamma(x)) are flat at x_0. This uses their exact pointwise identities (3) before freezing coefficients; the difference after freezing is flat.

At the physical point X(p), their actual spatial gradients are

    grad S_0=-2 n,
    grad T_0=2(L-K) X_y.                                              (4)

For the second equality use U_y=K_y X+K X_y+n_y=K_y X+(K-L)X_y. These gradients are independent and nonzero because the chart is regular and nonumbilic. Thus the physical common zero locus S_0=T_0=0 near X(p) is an actual circle or line C_p: if both quadratic coefficients are zero, it is the intersection of two nonparallel affine planes; otherwise eliminate the common squared norm by a suitable nontrivial linear combination, giving a nontrivial plane, and intersect with the remaining sphere. Independence of gradients at an actual common point rules out tangency, empty sphere or radius-zero intersection. This includes K(p)=0 without any singular normalization.

The actual principal curve gamma has INFINITE-ORDER contact with C_p at X(p). To verify the geometric distance form of this statement, take a linear functional ell whose differential is nonzero on the one-dimensional common-gradient kernel in (4). The map z -> (S_0(z),T_0(z),ell(z)) is a local smooth diffeomorphism near X(p). For x close to x_0 compare gamma(x) with the inverse image of (0,0,ell(gamma(x))), an actual nearby point of C_p. Their physical distance is bounded by a local Lipschitz constant times |S_0(gamma(x))|+|T_0(gamma(x))|. Since both residuals are flat,

    dist(gamma(x), C_p)=O_j(|x-x_0|^j)  for every finite integer j.     (5)

Equivalently after the corresponding smooth parametrization of the circle/line the entire curve Taylor jet agrees. At a parabolic density point where K itself is flat, both K(p) and K_y(p) are zero, so the formal carrier here is a genuine line. We do not assert that gamma is actually contained in C_p near p: smooth infinite-order departures can occur, and such departures are central to the remaining problem.

This is a formal-jet consequence of a positive-area stationary-curvature set. It is weaker than the ACTUAL identity K_x identically zero on a chart used in T9800, but much stronger than a single quadratic focal coincidence.

## 3. Every positive-area umbilic part is formally spherical or planar

Let A=S-kappa I be the trace-free shape-operator tensor, with kappa=(trace S)/2. At almost every point of the umbilic locus, A is flat in a local chart by section 1. The Codazzi equation in Euclidean three-space gives

    (grad_v S)(w)=(grad_w S)(v),

with the Levi-Civita covariant derivative convention. Substituting S=kappa I+A yields

    (v kappa) w - (w kappa) v
      = (grad_w A)(v) - (grad_v A)(w).                                (6)

Take a smooth local tangent frame of two independent tangent vector fields. The two components of (6) express each first directional derivative of kappa as smooth linear combinations of covariant derivatives of A. Because A is flat and all connection coefficients are smooth, the right sides are flat. Thus the full differential of kappa is flat at the point, so kappa differs from its value there by a flat function as well.

Define U=kappa X+n,V=kappa|X|²+2n dot X without any division. With the Weingarten equation dn=-S dX,

    dU=(d kappa) X - A dX,
    dV=(d kappa)|X|²-2 X dot (A dX).

Both differentials are flat at p. Therefore U,V,kappa have only their constant Taylor terms there. The pointwise identity kappa|X|²-2U dot X+V=0, with coefficients frozen at p, gives an actual fixed sphere/plane equation whose residual on the full local surface chart is flat. Its physical gradient at p is -2n!=0. As in section 2, a local implicit coordinate argument implies physical normal distance from the whole true surface to this actual sphere or plane is O_j(|u-u_0|^j) for every finite j. If kappa(p)=0 it is a genuine plane, otherwise a genuine sphere of radius 1/|kappa(p)|. This is formal spherical/planar flatness of the whole surface at almost every umbilic-area point, not an assertion that the umbilic set contains a spherical open patch.

## 4. Remove all open regions with known sublogarithmic local geometry

We state a useful sharpening of the mass bound 313. Let M be smooth and G an OPEN subset admitting a countable collection of local chart patches covering it, such that on each patch every fixed area-absolutely-continuous law has a vanishing full-log measure and iid-prefix strong-net coefficient for true ordinary balls. Then for any full fixed-carrier law with positive bounded density as in 313, the right-hand side of both coefficient bounds in 313 can be sharpened to

    C mu(Z(M) minus G).                                              (7)

Here Z(M) minus G is compact. In particular G can be the union of known open planar/spherical patches and the actual nonumbilic smooth chart regions satisfying the T9800 hypothesis (each principal derivative is locally identically zero or bounded away from zero, in the required regular curvature chart). On a plane, actual intersection balls are disks; on a fixed sphere, they are affine halfspace traces, whose ordinary strong nets in R³ have linear size. T9800 already gives the sublog property on the true channel/ridge-free charts, with arbitrary area density; its archive is dot-research/abc/2026-12-31-T9800-c1-nonanalytic-channel-sublog/proof.md. A formal channel jet without such an open chart is NOT automatically included in G.

Here is the proof of (7). Partition G into a countable collection of disjoint measurable pieces each contained in one of its good charts (take one enumeration and remove earlier patches). Every piece's conditional law, if positive mass, is area-absolutely-continuous in that known chart even though its support may be irregular. For any desired positive delta choose finitely many pieces of G leaving remaining G-mass <=delta. In measure, buy from each of the L fixed pieces a restricted measure net at absolute threshold 1/(16 L R), and on the remaining mass a generic VC measure net at threshold 1/(8R). The former cost is o(R ln R) for fixed L by the known chart theorems, the latter O(delta R ln R). Any ordinary query having G-mass >=1/(4R) is hit, by pigeonhole. Since delta is arbitrary, the necessary restricted G-net cost at this absolute threshold is o(R ln R).

For iid prefixes the same argument works almost surely simultaneously over the countable chart pieces. A piece of positive fixed population mass has an iid conditional subsequence of the original sample (enumerate the labels in that piece in their original order), with length asymptotic to its mass times N by the strong law; the iid conditional law follows by independence of the original samples, or by conditioning on the membership indicators. Thus its full-prefix chart theorem applies at the integer threshold ceil(k/(16L)); when the original R tends to infinity the piece's effective R also tends to infinity. Zero-mass pieces have no labels almost surely. The leftover G-substock below population mass delta has asymptotic stock proportion at most delta by the strong law for this fixed measurable leftover. Its generic VC purchase at threshold ceil(k/8) costs O(delta R ln R). For k tending to infinity, the rounding error in the pigeonhole test is harmless (for instance the sum of maximum missed counts is less than k/16+k/8+O(L)<k/4 eventually). In the small k/logN regime the original trivial bound suffices as in 313. Hence along relevant thresholds the restricted G-net cost at absolute k/4 is o(R ln R), using arbitrary fixed delta and then its limit. A countable set of mass truncations may be used to choose a common probability-one event. This is the same elementary mixture mechanism as earlier fixed-law results, now applied only to the G-substock.

In the contradiction proof of 313, first buy this restricted G-net hitting queries with at least k/4 G labels (or mu-mass >=eps/4). Then choose a fixed open U containing compact Z minus G with mu(U) as close as desired to mu(Z minus G), and buy the ordinary VC net on only U at the same relative threshold. For the sample proof also buy the exceptional-label net of T8675, now with threshold k/8 rather than k/4. A remaining heavy query has at least n-5k/8-O(1)>=3n/8-O(1) actual hits outside G and U and the sample exceptions; in measure at least mu(B)/2 remains outside G and U. Use any compactified limiting global nonnegative power as in 313. Its contacts in the closed complement M minus (G union U) lie outside ALL of Z and therefore are positive-definite isolated contacts, finitely many. The ordinary fixed chart inner/outer rectangle arguments of 313 apply to these remaining query hits or measure exactly as before. Choose its error accuracy small enough that omitted nonexceptional counts are <n/8 rather than n/4; this is still possible by the original true-ball mass/count inequality, and still leaves a fixed positive fraction of k hits in some true inner rectangle. The fixed chart net hits it, contradiction. The added G-net cost is sublogarithmic and the only leading mass cost is from U. Let its mass tend to mu(Z minus G) to prove (7). The same trivial small-threshold bound and countable kappa argument as 313 produce the full iid-prefix profile.

It follows that a positive persistent full-log coefficient for a C∞ area law as in 313 necessitates POSITIVE area-law mass of Z minus G. At almost every point of this mass there is the infinite-order formal circle/line or sphere/plane mechanism of sections 2–3. In particular ordinary nondegenerate contacts, finite regular A3 focal contacts on the surface's generic part, actual open channel regions already controlled by T9800, and actual open planar/spherical components cannot by themselves account for the exceptional mass. We do not assert that every open canal surface irrespective of its second principal direction is covered by T9800.

One immediate conditional corollary concerns quasianalytic behavior. Suppose in all smooth nonumbilic principal charts the scalar fields ∂_x K and ∂_y L have the local property that a flat Taylor jet at a point forces identity zero on a neighborhood; and on all ordinary charts the trace-free shape tensor has the corresponding flat-to-identity property. At almost every point of the zero set of each of those fields, the density lemma makes it flat, hence an actual local identity. A nonzero derivative at a point is bounded away from zero on a smaller compact neighborhood. Thus almost every nonumbilic point lies in a good T9800 chart. At almost every umbilic, actual local shape-umbilicity follows from the tensor property; Codazzi makes kappa constant on the connected local patch and the exact curvature-sphere identity gives an actual sphere/plane. Consequently G has full area in this conditional class, so (7) is zero. This formulation avoids claiming that any particular nonanalytic function class automatically has the required quasianalytic closure under principal-coordinate operations.

A separate topological corollary of 312–313 is worth recording: the Baire-residual class of carriers with zero-area Z may be taken in the C² embedding topology, not just C³. The set-valued contact map and upper semicontinuity of the pulled-back area of Z in 312 already held under C² convergence. Every C² embedding on a fixed compact smooth abstract domain can be approximated in C² by smooth maps using local convolution and a smooth partition of unity; these approximants are embeddings for sufficiently good approximation because compact C¹ embeddings are open, as proved in 312. Applying the finite smooth-jet perturbation construction of 312 to one such smooth embedding, arbitrarily close in C³ and hence C², gives embeddings with zero-area Z arbitrarily close to the original C² embedding. Thus each set {area(Z)<1/n} is open and dense also in the C² embedding space, and their Baire intersection is residual. The theorem of 313 applies directly to this generic C² class without using ridge derivatives on a nonsmooth C² carrier.

## 5. Discovery-track conjecture (explicitly NOT a theorem)

**Smooth area-law universality conjecture.** For every compact embedded C∞ boundaryless surface in R³ and every fixed bounded positive area-density law mu on it, the leading full logarithmic strong-net coefficient of actual unrestricted Euclidean 3D balls is zero, both for measure strong nets and for iid actual prefix stocks at all thresholds:

    tau^mu_R=o(R ln R),
    lim_{L->infinity} limsup_N max_{R=N/k>=L} tau_k(P_N)/(R ln(2+R))=0
         almost surely.

This is a genuine uniform conjecture over arbitrary smooth carriers, including highly nonanalytic surfaces with positive-area flat Cantor sets and unbounded orders of local focal degeneracy. It is not the free finite-stock C1 original conjecture (where the carrier and all its complexity may vary with N), and a theorem about smooth fixed carriers would not settle that free question. It is also deliberately restricted to full bounded positive area-density laws, not arbitrary singular measures; earlier singular-law constructions do not settle it.

Why it is a natural large statement rather than merely a missing local estimate: the preceding theorems force any contrary law to exhibit a positive measured set of globally EMPTY focal nearest contacts whose own principal curves or full surfaces formally agree to every order with exact circle/line/sphere/plane, yet that mass cannot be carried by the standard OPEN geometric models already controlled. This concentrates the difficulty in non-quasianalytic, positive-area infinitely flat geometry across varying microscopic scales. Flatness is precisely where finite-order curvature derivatives and local algebraic classification stop being informative, while exact channel identities would be enough. A counterexample would therefore reveal a new way for an actual Euclidean ball family to exploit infinitely flat departures on area-positive sets, not just another anisotropic ellipse, ordinary singularity or generic local focal contact.

The conjecture is not claimed sufficient based on the formal channel condition; that condition is a necessary obstacle identified here. It may fail due to genuinely flat nonanalytic perturbations organized on fat sets; such a counterexample would itself be structurally informative. Conversely a proof would have to treat even these formal/contact strata rather than rely on analyticity, genericity, finite-order singularity or a global projection to one coordinate plane.

No validation threshold or prior-page count is imposed on this discovery-track statement. It is preserved separately from the proved mass bounds and differential identities above.

## 6. Controls and provenance

The exact curvature-sphere equations (1)–(4) are the same physical identities used under OPEN channel assumptions in T9800; here the novel use is at density points of arbitrary ridge sets and full flat Taylor jets, not applying a channel theorem outside its hypotheses. The Codazzi argument and local implicit residual-to-distance step are analytic proofs. A small independent exact jet replay checks the frozen sphere/plane and circle/line equations on rational finite-order formal approximants, with perturbations whose nonzero term is deliberately beyond the reproduced Taylor order; this only tests the stated distinction between formal osculation and literal exact carrier membership. It does not assert that a finite polynomial perturbation realizes a smooth infinitely flat focal set. All hard-family statements derive from the actual strong-net mass theorem, not from those controls.
