# Physical C4: three asymptote pencils force a unique interior singular optimum and an explicit full-oval coefficient

## 1. Main theorem

There exists a single fixed C∞ strictly positively curved closed planar oval Gamma, with exactly three positive-arclength conic atoms (all negative-branch hyperbola arcs), and an arclength-comparable iid probability mu on it, with the following properties.

Let the C4 shape metric space be positive-definite trace-one symmetric 2×2 matrices Q (and its compact joint-pencil graph closure used in the continuous weak-pressure transport LP). The three different physical pencil indices I_12,I_23,I_13 have the exact identity

    I_13(Q)=I_12(Q)+I_23(Q).                              (1)

The first two give local coordinates around Q_0=I/2. The three physical scalar pressures, for some positive sufficiently small ell and any fixed atom mass 0<m<1/3, are

    r_12(s)=r_23(s)=r(s)
           = c_* (m/ell)^(6/5) (ell−|s|)_+^(1/5),
    r_13(s)= r(s/2)/2,
    c_*=(15^(1/5)Gamma(6/5))^(−1).                       (2)

Here positive part is as usual. Each has total mass

    T=(5/3)c_* m^(6/5).

For the **full continuous weak-pressure transport LP of T10435**, with all test weights on the joint physical shape graph and true complete-oval weak compatibility, the optimum is T and is attained by a **unique measure on a one-dimensional curve strictly inside the regular SPD shape domain**, given explicitly by

    (I_12,I_23)=(s,s),  s∈[−ell,ell],  mass r(s) ds.       (3)

In particular the optimizer has no absolutely continuous density in the two-dimensional shape coordinates. There is no rank-one boundary binding, no shared-index sign exclusion and no missing physical compatibility for the selected metric bank. The singularity is forced by the three simultaneous distinct pencil pressures.

Using the established full physical theorem T10435, the actual free-SPD strict all-pair/all-outsider ellipse palette E(P_n) of iid stocks on this one fixed oval therefore satisfies

    E(P_n)/n^(6/5) -> T in probability,
    E[(E(P_n)/n^(6/5))^a] -> T^a for every fixed a>0.      (4)

This is a real three-distinct-pencil physical variational example with an elementary explicit leading coefficient (one group's full capacity despite all three positive-mass conics). No independent-Poisson substitute for actual guard arrays is used: T10435 is exactly the previously proved full physical bridge.

Moreover any feasible measure of this same physical LP of mass at most T+δ has mass at least T/2 in an O(sqrt(δ)) neighborhood of the interior curve (3), for sufficiently small δ. In particular any such optimizer approximation with shape-area density has L^p norm at least c_p δ^{−(1−1/p)/2}, 1≤p≤∞. We prove this lower only; the matching sharp smooth-target regularization exponent from the separate abstract theorem is not automatically asserted for these genuine physical pressures, which have the endpoint power 1/5.

## 2. Three actual oblique directions and the exact joint index graph

Take the three unit directions

    v_1=(1,0),  v_2=(3/5,4/5),  v_3=(−3/5,4/5).

Every pair is linearly independent; their pairwise sum directions are all distinct and nonzero. For i<j define the oblique physical coordinates near a corresponding chosen point,

    z=o+t v_i+y v_j,

and a branch of the hyperbola ty=c>0 with t<0,y<0. Set its calibrated scalar parameter

    u=log|t|−(1/2)log c.

Writing the actual quadratic form Q in these oblique coordinates gives coefficients

    A_i=v_i^T Q v_i,   B_ij=v_i^T Q v_j,   A_j=v_j^T Q v_j.

For an affine-adjusted shape polynomial F in these coordinates,

    t² F(t,c/t)
       = A_i t⁴ + L_x t³ + (2 B_ij c+L_0)t² + c L_y t + A_j c².

Thus a genuine four-root guard request on the atom has exact product relation

    ∏_{k=1}^4 t_k = (A_j/A_i)c²,
    (1/2)Σ_k u_k = (1/2)log(A_j/A_i) = I_ij(Q).          (5)

At limiting double roots p,q this is simply I_ij=u_p+u_q. Formula (5) is the same calibrated hyperbola index as T10120, now applied in an arbitrary fixed nonsingular affine coordinate frame; it is an exact polynomial identity, so there is no change of condition merely because the axes are oblique in the physical plane. The actual allowed Q remain all physical SPD matrices, not only matrices diagonal in any one frame. Equation (1) follows immediately by cancellation of the positive directional quadratic values.

For completeness the map to the two chosen indices is invertible globally wherever their finite values specify a physical shape. Write

    R=exp(2 I_12), S=exp(2 I_23),
    A_1=t_0, A_2=R t_0, A_3=RS t_0.

(The symbol t_0 in these formulas is a positive scalar directional quadratic value, distinct from the conic parameter t in (5).) The three rank-one direction forms are linearly independent. Directly for Q=[[q11,q12],[q12,q22]], tr Q=1,

    t_0=[7/16 +(25/32)(R+RS)]^(−1),
    q11=t_0,
    q12=(25/48)t_0(R−RS),
    q22=(25/32)t_0(R+RS)−(9/16)t_0.

These solve the three directional equations and the trace constraint exactly. At R=S=1, Q=I/2. They yield a smooth coordinate diffeomorphism in a neighborhood of (I_12,I_23)=(0,0) contained strictly in the SPD disk. All three different projective hyperbola pencil centers here are different: their asymptote direction pairs are (v_1,v_2), (v_2,v_3), (v_1,v_3), distinct pairs of directions.

On the compact joint shape-index graph, any lift at which the first two indices are finite has all three A_i positive: a nonzero PSD trace-one limit has at most one null direction among these distinct nonparallel directions, and the index joining such a direction with a nonnull one would diverge. Thus (1) holds at every lift with finite first two indices and the displayed inverse determines its physical matrix and all its graph coordinates. In the small finite index rectangle used below this inverse is SPD, so in particular no singular graph lift can duplicate the same data there.

## 3. Three genuine hyperbola arcs on one fixed positively curved nonelliptic oval

We give the geometric construction, including the full-oval outsider comparison, rather than assuming that separately possible conic contact selectors coexist physically.

### 3.1 Analytic base oval and reference self-contact selectors

Use the analytic support function h_0(theta)=1+ε cos(3 theta), with 0<ε<1/16 (for instance ε=1/100). Its radius of curvature ρ_0=h_0+h_0''=1−8ε cos(3 theta) is strictly positive. The corresponding support parametrization gamma_0=h_0 n+h_0' tangent is a real-analytic strictly positively curved oval Gamma_0. It is invariant under rotation by 2π/3, but is not a circle as its support is nonconstant. If one nonzero conic polynomial vanished on an open arc, analyticity would make it vanish on the entire closed oval. Such a nondegenerate closed strictly convex conic is an ellipse, and an ellipse invariant under a genuine 120-degree rotation must be a circle (its center is fixed and its symmetric quadratic shape commutes with the rotation). A degenerate conic cannot contain this oval either. Thus the base has no conic arc.

For pair i,j, choose outward normal n_ij=(v_i+v_j)/|v_i+v_j| and its unique base support point a_ij. These three normals are distinct. In the oblique frame of §2 initially use c=1 and the negative-branch point t=y=−1. Its tangent direction is v_i−v_j, perpendicular to n_ij, and its second-order bending is inward in the negative n_ij direction. This local branch is a strictly concave graph in coordinates with outward vertical direction n_ij.

At Q_0=I/2, A_i=A_j=A=1/2 and B=B_ij< A, with |B|<A. The anchor limiting self-double-contact quadratic is

    F(t,y)= A(t+y+2)^2 + 2(B−A)(t y−1).                  (6)

Its physical quadratic part is exactly Q_0 (in this oblique basis A,B,A). On the hyperbola, t²F(t,1/t)=A(t+1)^4, so it is strictly positive away from the anchor. At t=y=−1 its gradient components in oblique coordinates are both 2(A−B)>0. In physical coordinates the Euclidean gradient is a positive multiple of v_i+v_j, hence points in the outward normal direction. Its zero boundary is a genuine nondegenerate Euclidean circle: the quadratic part is SPD, its zero point has nonzero gradient, and its sublevel has nonempty strict interior.

On a sufficiently small graph patch the outward derivative is positive. The hyperbola graph lies strictly outside the anchor circle graph except at the anchor, by the positive restriction just computed and that outward derivative. For normal angles near n_ij, the support of the local hyperbola graph is strictly greater than the circle's except at the anchor normal: compare the graph location at the circle's support point's tangent-coordinate value. All these are actual ordinary circle/ellipse interiors and ordinary graph support inequalities.

Scale this entire local conic and anchor circle by a small factor λ_ij>0 about the anchor, translate anchor to a_ij. The physical normalized quadratic shape remains Q_0. The hyperbola now has c=λ_ij². Its parameterized points are

    z(u)=a_ij + λ_ij(v_i+v_j) − λ_ij(e^u v_i+e^(−u) v_j).

Thus its calibrated index coordinate u is exactly the one in (5), centered at zero.

### 3.2 Preserve each anchor circle on the full new oval

Before adding hyperbola patches, each small anchor circle can be made strictly contained in the base body except at its own contact a_ij. Indeed for any support angle theta, use the shorter angular interval from theta_ij to theta, length≤pi. The support gap of h_0 above the tangent point a_ij is

    h_0(theta)−a_ij·n(theta)
       = ∫_(theta_ij)^theta ρ_0(u) sin(theta−u) du
       ≥ (min ρ_0) [1−cos(theta−theta_ij)].

The support gap for a Euclidean circle of radius R_c tangent at that point is exactly R_c[1−cos(theta−theta_ij)]. The anchor circles' radii scale by λ_ij. Choose their scales so every such radius is less than min ρ_0/2, obtaining strict margin away from the contact normal.

Choose disjoint fixed angular patch neighborhoods around the three theta_ij. Within each choose a smaller near chart |theta−theta_ij|<R_i<pi where the preceding local graph/support comparison holds and where the scaled hyperbola's positive analytic tangent-angle radius ρ_H is strictly below ρ_0 (decrease λ_ij if necessary). Each patch neighborhood has unused subintervals on both sides outside this smaller chart.

We insert a prescribed tiny log-parameter interval centered at u=0 on each hyperbola: lengths ell,ell,2ell for pairs (12),(23),(13). The tangent-angle parameter is analytic with nonzero derivative on this local arc, so the corresponding angular core intervals have lengths O(ell) and are disjoint inside the near charts. In each core set the new radius equal to ρ_H. On transition pieces of angular width O(ell) use positive interpolations between ρ_H and ρ_0 with flat cutoff endpoints and analytic interiors; take the old radius elsewhere for the moment. Throughout the near chart this interpolated radius is ≥ρ_H, and it is strictly positive.

To match the original curve outside each patch, cancel the displacement perturbations separately on the two sides of its anchor exactly as in the physical T10120 splice. In normal-angle coordinates the position derivative is ρ(theta) tangent(theta). On either side the excess vector integral against tangent is O(ell). Choose two fixed small disjoint bump supports on that side outside its near chart but inside its patch, with different non-antipodal tangent directions. Their two vector integrals are linearly independent for sufficiently narrow supports, by continuity of tangent and independence of its values. Solve the two linear equations for coefficients canceling the excess; both coefficients are O(ell). They may have either sign, but leave the new radius strictly positive for sufficiently small ell because the old radius has a positive minimum there. Choose smooth flat-endpoint bumps analytic on their interiors. These corrections do not change the near chart inequality ρ_new≥ρ_H.

Integrate position at each theta_ij starting with a_ij. The two exact vector cancellations imply that this local integrated patch agrees with the original position outside the patch on both sides. The three modifications are disjoint and each rejoins the base exactly, so the result Gamma is closed, C∞ and has strictly positive radius of curvature everywhere, hence an embedded strictly convex oval. Its displacement from Gamma_0 is O(ell). On each selected core it equals the desired physical hyperbola arc exactly, including the anchor position.

In the near chart the new and hyperbola supports match in value and first derivative at the anchor. The same linear support equation gives

    h_Gamma(theta)−h_H(theta)
        = ∫_(theta_ij)^theta (ρ_new−ρ_H)(u) sin(theta−u) du ≥0.

Both orientations of the integral have the same nonnegative sign. The hyperbola support is itself strictly above the anchor-circle support except at theta_ij. Outside this near chart the base body had a strict compact margin from that anchor circle; the O(ell) position perturbations of all three disjoint patches preserve it when ell is sufficiently small. Thus the actual final oval contains each of the three anchor circles, and meets each one only at its own contact. Indeed any other common boundary point would give a common supporting normal where the two support values agree, impossible.

On each near chart, the final outward graph also lies pointwise on or outside the continued local reference hyperbola graph: for their common tangent-coordinate interval both upper graphs equal the infimum of the tangent support lines at the available upward normals (their own tangents occur in those intervals). The inequality h_Gamma≥h_H yields the graph comparison. Restrict the horizontal graph window as needed. This is the outward comparison beyond the core, not merely containment of the three anchor circles.

### 3.3 Exactly the three conic atoms

Outside the exact cores there are only finitely many analytic-interior pieces: base radius pieces, translated base position pieces, transition pieces and correction bump pieces. The position function is analytic on the interior of each. Every transition/bump has an endpoint at which its jets match a translated base analytic germ (flat cutoff, and position may differ only by a translation when radius jets match). A conic identity on any such analytic piece would extend to the entire piece and then give all-zero jets for the same nonzero conic polynomial on that translated base germ. Its analyticity would imply a conic identity on the base, which was excluded. The unchanged and translated base pieces themselves are likewise nonconic. This includes the finitely many intermediate regions between corrections. Thus no such piece contains positive-arclength contact with a different conic; the isolated piece endpoints have zero mass. The only positive-mass conic atoms are the three actual exact hyperbola arcs. They are different conics because their asymptote direction pairs differ. Consequently T10435 applies to precisely these three different scalar pencil groups.

## 4. Uniform true contact compatibility for a common regular SPD chart

At Q_0 and the self anchors, the preceding construction gives strict positivity of each anchor circle quadratic at every other point of the final full Gamma. We need uniform compatibility for an entire neighborhood of shapes and all pair origins in the respective small arcs.

For given Q and four negative roots t_1,...,t_4 in a small log-parameter neighborhood of zero, if their product has the value in (5), the coefficients of

    A_i ∏_{k=1}^4(t−t_k)

uniquely prescribe L_x,L_y,L_0 of the actual ellipse polynomial in (5). Precisely, the coefficients at t³,t,t² respectively give L_x,c L_y,2 B_ij c+L_0. The positive quadratic part is the given physical Q; compatibility with the constant coefficient is exactly the product relation. Since c>0 is fixed for this atom, all coefficients depend continuously on Q and the four roots, including when roots coalesce. The limiting case of roots p,p,q,q gives the exact double-contact polynomial on the selected arc. At Q_0 and all roots equal to the anchor this is the polynomial (6) after its scaling/translation.

Choose a compact regular SPD neighborhood K of Q_0 sufficiently small, and shrink the log intervals using ell sufficiently small, so the following conditions hold simultaneously for all three atoms, all Q∈K matching the relevant index, and all four roots from the corresponding arc:

* The affine-adjusted polynomial is strictly positive on the full final oval away from a fixed small chart of that atom's anchor. This follows from coefficient continuity around the anchor polynomial and its strict far-boundary margin on the base away from that chart, then on Gamma by the uniformly small O(ell) position perturbation. Constants can be chosen in this order: first the fixed scaled anchor geometries and local derivative charts; next the compact far margin on the base, the fixed coefficient neighborhood of the anchor; finally ell sufficiently small for the splice perturbation and the required root/shape neighborhoods. Thus no margin on a changing zero-length arc is assumed uniform without a fixed chart.
* On the local graph chart its outward-direction derivative is uniformly strictly positive in the strip between the reference conic graph and the actual graph. At the anchor the physical derivative is nonzero and outward by (6); shrink the fixed chart and then coefficient neighborhood to preserve this on a compact small neighborhood of the anchor. The actual graph is in that neighborhood for sufficiently small ell.
* Along the exact conic core its restriction is exactly the prescribed quartic divided by t². It has exactly the requested sign pattern there. On the continuation of the hyperbola beyond the core but within the graph window it is strictly positive because all four roots are inside the core. Since the actual local graph lies outward of the continued hyperbola and the outward derivative is positive, all those actual neighboring outsiders have positive polynomial value as well.

For double contacts p,p,q,q the same proof gives nonnegative polynomial on the entire Gamma, with equality only at the requested contacts. This also covers the coalescent p=q by the anchor argument and continuity; no distinct-contact lower margin is required on the exact conic itself. For finite guarded requests with distinct nonadjacent contacts, choose the first and second extra roots in the respective left/right neighboring gaps of each contact, giving one negative lobe around each selected point and strictly positive values at every other atom stock point. The allowed index is exactly the open window of half-sums of the four neighboring log parameters. Any scalar in that window is attainable: the sum of the four independent open root-parameter intervals is exactly its full interval, and the negative t map preserves the required ordered root gaps up to reversal. The selected points are strictly inside and the other points strictly outside; the other-atom and all other full-stock signs follow from the graph/far proof.

Conversely for **any** physical SPD Q, without restriction to K, if it strictly serves such a guarded pair, the four required sign changes along the conic force four distinct roots in those gaps. Degree four and its positive leading coefficient give precisely formula (5) and the necessary index window. This prevents any shape outside the chart from circumventing the necessary scalar pressures. Missing endpoint guards or adjacent pairs contribute the standard O(n) exceptions in the established physical guard theorem; for the limiting LP the local marks are the double-contact selectors and are all compatible in K at their exact scalar index.

Finally decrease ell further so the entire inverse-coordinate rectangle |I_12|,|I_23|≤ell is within K, and all three scalar target support intervals have a compatible shape along the explicit curve (3). This is possible since K is a fixed neighborhood of Q_0 and the inverse chart is smooth.

## 5. Choose an arclength-comparable law with three exactly correlated pressures

On the first and second exact atoms choose the calibrated-u density f=m/ell, constant on [−ell/2,ell/2]. On the third choose f/2=m/(2ell), constant on [−ell,ell]. Endpoints have measure zero. Each atom receives total mass m, and assign the remaining positive mass 1−3m by a constant positive arclength density on the remaining portion of Gamma. On the finite three exact arcs the derivative of arclength with respect to u is continuous, bounded above and away from zero on the compact interval, since the oblique hyperbola arc is a regular curve. Thus these calibrated densities give finite positive arclength-comparison constants on every arc and on the complement. No continuity of the probability density at transitions is required by the full physical theorem, and the chosen law is fixed independent of sample size n.

The physical guarded interval pressure formula for a hyperbola atom, established in the previous conic decomposition and used in T10120, is

    w(s)=(f³*f³)(s),   r(s)=c_* w(s)^(1/5).

It is in the calibrated index of (5), so it has the same coefficient in these different oblique frames: the scalar guard widths are exactly the half-sum of the four calibrated gaps. Here the ordinary convolution has the explicit overlaps of two equal intervals. For pairs 12 and 23 it equals f⁶(ell−|s|)_+. For pair 13,

    w_13(s)=(f/2)^6(2ell−|s|)_+ = w(s/2)/32.

Taking the fifth root proves (2) exactly. In particular each pressure is even, positive on the interior of its finite support, and

    ∫r(s) ds = (5/3)c_* f^(6/5) ell^(6/5)
             = (5/3)c_* m^(6/5) = T.

This equal-mass physical law did not require a smooth square root of a general prescribed convolution. The simple intervals and their factor-two scaling give the desired third marginal transfer exactly.

## 6. Exact full weak-pressure LP and its unique interior minimizer

Use precisely the joint graph X_F and continuous weighted weak-pressure LP L_F of T10435. For any feasible measure ν, test its group-g inequality with a nonnegative continuous weight of the form ψ(x)=a(I_g(x)), supported at finite scalar indices as needed for continuity on the compact graph. The weight is constant over the entire macro fiber. Every local weighted cover must hit all marked intervals; ignoring compatibility cannot decrease the lower count below the scalar one-color pressure r_g(s). Therefore the genuine pressure inequality implies

    (I_12)#ν ≥ r(s) ds,
    (I_23)#ν ≥ r(s) ds,
    (I_13)#ν ≥ r_13(s) ds.                              (7)

One may first use continuous weights compactly supported in any finite index region and then measure domination there. In each group our constructed K-compatible shapes also achieve the scalar count for every local mark configuration: given the index s in the pressure support, take Q with (I_12,I_23)=(s,s) for the first two groups, or Q with (I_12,I_23)=(s/2,s/2) for the third. It belongs to K and is weak-compatible with every origin mark by §4. Hence there is no hidden extra local unweighted pressure in this example.

Define ν_0 on the *actual regular joint graph* by pushing r(s) ds through Q(s,s) from §2. Its mass is T. It satisfies all the **full weighted** local inequalities, not only (7): for any nonnegative continuous ψ on X_F, in the local process at scalar s in group 12 or 23 use the one fixed shape Q(s,s) for every hit of an ordinary unweighted scalar optimum. All marks are compatible with this actual shape. Its expected normalized weighted cost is at most ψ(Q(s,s)) r(s), hence the genuine pressure P_(g,s)(ψ) is no larger. Integrating gives at most ∫ψ dν_0, exactly the required inequality. For group 13 the identical argument uses Q(s/2,s/2) and r_13(s) ds, whose transport to the curve is exactly ν_0 by the factor-two identity. Outside the pressure support there is no local demand. This verifies full LP feasibility including weights depending on all graph coordinates.

Every feasible measure has mass at least T by (7). For any optimum ν of mass T these three scalar marginal dominations are equalities on their finite supports. In particular ν gives no mass to an extended/undefined index value. Let X=I_12, Y=I_23, Z=I_13; by §2 the identity Z=X+Y holds everywhere on this full-mass finite graph part. Then

    ∫Z² dν = ∫s² r_13(s) ds = 4∫s² r(s) ds,
    ∫X² dν = ∫Y² dν = ∫s² r(s) ds.

It follows that

    ∫(X−Y)² dν = ∫(2X²+2Y²−Z²) dν =0.

Thus X=Y ν-almost everywhere. Their marginal is r(s) ds and the inverse shape chart in §2 is unique, so ν=ν_0. Its full support lies strictly inside SPD because ell was chosen small and Q(s,s) is continuous near Q_0. In particular no absolutely continuous shape-area optimizer exists; it is not a rank-one boundary or exceptional index graph lift. The domain compatibility is ample enough that the single shape at each local index serves every possible origin, and the singularity arises from the three different pencil marginals.

All hypotheses of the already established full physical theorem T10435 are met: one fixed C∞ strictly positively curved oval, arclength-comparable fixed iid law, exactly the three positive-mass conics grouped by their distinct pencil centers, actual free-SPD all-outsider palette. It gives (4) for the computed value L_F=T. Its geometric decomposition and actual correlated guard-array upper handle all remaining pairs of the stock. We do not separately replace those by ideal intervals, or assume microscopically independent guard processes when invoking this theorem.

## 7. Quantitative forced interior concentration for near-optimal physical supply

Let ν be feasible with mass ≤T+δ. By (7) the mass outside each finite target support for X or Y is at most δ. Restrict to the graph where |X|≤ell and |Y|≤ell, deleting mass at most 2δ, and call the restriction ν'. This rectangle has a unique smooth strictly SPD inverse Q by §2. For each of the three scalar marginals of ν', the total variation distance from its prescribed target is at most 3δ: the original excess measure has mass at most δ, and the mass removed from ν contributes at most 2δ to any marginal. This remains valid if the original graph had extended-index mass, which the two-support restriction discards.

On this rectangle the identity Z=X+Y is exact and X,Y,Z are bounded. Thus the previous moment identity, with the total variation errors, gives

    ∫(X−Y)² dν'≤C_ell δ.

Its total mass is at least T−2δ. By Markov's inequality, at least T/2 mass (for sufficiently small δ with T fixed) lies inside a strip of width C sqrt(δ) about X=Y in this compact rectangle. The shape-coordinate inverse has smooth bounded Jacobian there, so the corresponding shape-area volume is O(sqrt(δ)). For any AC physical shape measure of mass≤T+δ, Hölder yields

    ||dν/d(area_Q)||_p ≥ c_p δ^{−(1−1/p)/2}, 1≤p≤∞.

This is a quantitative interior singularity lower, even though the feasible domain is full-dimensional and the support curve lies away from every shape-space degeneracy. We do not claim equality of the density blow-up exponent for this physical r: its endpoints have power 1/5 rather than the smooth compact targets of the separate abstract overcomplete regularization theorem. T10435 ensures the physical leading value but does not give this quantitative regularization cost.

## 8. Exact reproducible controls

check.py uses only exact Fraction arithmetic with the actual rational directions v_1,v_2,v_3 and a grid of rational ratios R,S near one. It verifies the inverse trace-one SPD matrix, the three directional form identities, and their exact product relation. It tests the physical Q_0 anchor-circle polynomial at rational negative hyperbola parameters, verifies the physical outward gradient by its dot products with the oblique axes, and then constructs 450 actual four-root quadratics in those oblique frames with the exact product required by the physical shape. Their five alternating signs are checked by direct evaluation in the **physical** coordinate quadratic form plus affine terms, with exact equality to the quartic identity. It also verifies the factor-32 raw pressure identity and equal atom probability masses at rational scalar samples, and finite equal-marginal variance identities. Output is results.txt. The global smooth oval splice and all-outsider compatibility follow from the analytic support/graph proof in §§3–4 rather than finite sampling of an oval. The full physical limit follows from the established theorem T10435, not these finite controls.

This is a genuinely physical three distinct-pencil example: the transport's singularity is mathematically forced entirely within regular positive-definite matrices by the exact physical index identity and by equal-scale conic pressure laws. It does not assert universal uniqueness or singularity of the full physical transport for arbitrary ovals.
