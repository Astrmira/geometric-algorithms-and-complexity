# Analytic non-reflection chords retain the sharp local all-scale rate even at rank-zero pairs

## Result

Let Gamma be a fixed real-analytic strictly positively curved nonelliptic closed planar oval and mu comparable to arclength. Call an unoriented direction a **reflection chord direction** if all parallel body chords in that direction have midpoint on an affine line as a function of their perpendicular height, equivalently the convex body has an affine reflection which reverses that chord direction. There are only finitely many such directions for a nonellipse.

For ANY fixed distinct macro pair (p0,q0) whose chord direction is NOT one of these reflection directions, there exist fixed small separated open target arcs around p0,q0 such that the complete true physical pair palette K_all serving every cross-arc stock pair against every other actual stock point obeys

    E K_all(P_n) = Theta(n^(6/5)/(log n)^(1/5)),

with the lower holding with probability tending to one and upper bounded in probability at this order. In particular this holds even when the first projective chord-rank determinant D vanishes at the chosen macro pair; no all-three-rank assumption is needed there. The lower is obtained from a generic smaller subpatch within the target arcs, and the upper treats ALL actual macropairs in those arcs.

By compactness this gives the same order upper for the union of all actual pairs whose chord length (or shorter arclength separation) is at least a FIXED positive threshold and whose direction lies outside FIXED neighborhoods of the finitely many reflection directions. If the nonelliptic analytic body has no affine reflection, the direction restriction is unnecessary for any such fixed separation threshold. We do NOT yet claim the all-oval global theorem as these thresholds shrink with n; near-coalescing pairs and n-dependent reflection neighborhoods remain to be controlled. This result identifies the geometric obstruction to local nonparallel root variation precisely as genuine global affine reflection, not mere first-rank vanishing.

The proof uses two finite-order analytic local estimates and the already proved logarithmic-rank weighted cover and varying-load factorial bounds. Instead of bi-Lipschitz pair-to-shape-line separation (which fails at D=0), we use the measure of small projective line-parameter balls, yielding a sparse deletion of actual demand coincidences even at finite-order singularities.

## 1. Reflection directions and their intrinsic finiteness

Fix an oriented chord direction e and perpendicular n. For each interior support height y, the body chord intersects the smooth oval at two transverse endpoints x_-(y),x_+(y) in e-coordinate, with x_-<x_+. Transversality follows from strict convexity (tangent parallel to this chord orientation occurs only at the two extreme support heights). The two branches are real analytic in y over the full connected open height interval, by local analytic IFT and uniqueness on each side. Their sum is analytic. The chord coefficient of the earlier exact physical F_Q is

    L(p,q)=s(p,q) e e^T + e n^T+n e^T,
    s=x_-'(y)+x_+'(y)

in these chord coordinates. Thus s as a function of height is constant iff x_-+x_+=a y+b globally. In that case the affine map

    (x,y) -> (a y+b-x, y)

interchanges the two endpoints of every body chord in this direction, maps the entire closed interval between to itself, and is an affine involutive symmetry of the body, determinant -1, negative eigendirection e. Conversely an affine reflection preserving the body whose negative eigendirection is e preserves each parallel e-line (its induced quotient map is identity); its restriction to each line reverses it, and the affine formula takes exactly this form, so the endpoints' sum is affine in y. Equivalently constant s in height is the desired reflection property. If s is constant on ANY nonempty open height interval, analyticity extends that equality through the whole connected interior height domain, giving the same global reflection.

Translate body centroid to zero and use its positive-definite covariance matrix C for uniform area measure. Any affine reflection just described fixes centroid and after translation is linear. Since its determinant magnitude 1 preserves uniform area measure of the invariant compact body, it satisfies T C T^T=C. The invertible conjugation by C^(-1/2) maps it to an orthogonal determinant -1 linear reflection. Its negative eigendirection transforms by the same fixed invertible map. The covariance-normalized body is not a disk, since Gamma not ellipse. It can have only finitely many Euclidean reflection symmetries: if infinitely many, multiplying them by one fixed reflection gives infinitely many distinct rotations preserving the body. The subgroup of rotations preserving a fixed compact body is closed (uniform convergence of linear maps preserves equality of sets). An infinite subgroup of the circle contains arbitrarily small nonzero angular increments, by compactness and differences of two close elements; their multiples approximate every angle, so its closure is the entire rotation group. A compact convex body with nonempty interior invariant under all rotations about its centroid must be a disk, contradiction. Thus only finitely many reflection chord directions of the original body. This finiteness argument itself does not need analyticity; analytic continuation is needed for the local-to-global equivalence above.

## 2. Near-normal interior shapes have two nonzero partials even when projective rank vanishes

Fix any given distinct macro pair (p0,q0) in a non-reflection direction. Work in arclength pair coordinates, with fixed local orientation of e=(q-p)/|q-p|, n=J e. Consider the trace-one rank-one form Q0=n0 n0^T with n0 the chord normal at the base pair. At the base F_(Q0)=2 Q_en+s Q_ee=0. Differentiating with Q0 FIXED gives

    derivative_p F_(Q0)=2 derivative_p theta,
    derivative_q F_(Q0)=2 derivative_q theta,

where theta is local chord angle: at base e.n0=0,n.n0=1, the term s(e.n0)² has zero derivative, while 2(e.n0)(n.n0) has derivative 2 theta'. In particular both partials nonzero because derivative of chord angle in p arclength equals -T_p.n/|q-p| and in q equals T_q.n/|q-p|; strict convexity makes the endpoint tangents transverse to the chord. No D condition is involved.

The exact physical sufficient interior strip theorem on fixed separated arcs allows Q11=a..2a and F small for arbitrarily small fixed a>0 (reduce its sufficient a if needed; its proof uses only a sufficiently small positive margin). At the base F=0 line, the matrices with Q11 in that interval approach Q0 as a→0, since in chord frame Q12=-s Q11/2, Q22=1-Q11. Therefore choose a fixed genuinely interior SPD Q_* there, with Q11 strictly between a,2a, for which F_p,F_q both nonzero by continuity from Q0. This shape is on the true F=0 line of the given base pair, regardless of projective determinant rank.

In fixed shape-plane trace-one affine coordinates (t,u) choose unit t-direction V tangent to that F=0 line and u-direction transverse, origin Q_*. Then F_u at base nonzero (L indefinite det=-1, so its traceless shape coefficient nonzero). As in prior local construction choose sufficiently small fixed SPD rectangle Omega about Q_*, separated larger local arclength arcs I,J, and narrower anchor arcs I0,J0, with:

* all Q in Omega have physical moving-frame Q11 in (a,2a), and F_p,F_q,F_u bounded away from zero with fixed signs on I×J;
* for every Q in Omega and p in I the unique root q=g_Q(p) of F_Q(p,q)=0 stays strictly inside J by fixed margin; take J then I,Omega small using local IFT and q-partial lower bound;
* for every anchor e in I0×J0 its F=0 line Q_e(t)=(t,ell_e(t)) stays inside Omega with fixed margin on a common positive-length t interval T by affine formula and smaller anchor arcs. Its direction V_e=(1,ell'_e(t)) is bounded and independent of t.

This is the root setting of the earlier generic theorem, except we have not asserted first-rank sweep or local bi-Lipschitz pair-map. They are replaced below by finite-order analytic statements.

## 3. Non-reflection is exactly what prevents a locally constant projective root graph

At the base anchor e0, fixed Q_* on its line, let V_0 denote its nonzero traceless shape-line direction (can use V), and define the analytic one-variable function

    A_0(p)= V_0 . L(p, g_(Q_*)(p)),

where dot denotes trace inner product. Analyticity holds because Gamma analytic and local root analytic by F_q nonzero. At p0 this vanishes, since V_0 tangent to the anchor F=0 line. We claim A_0 cannot vanish identically on any neighborhood of p0.

If it did, along that root graph both Q_* .L=0 and V_0 .L=0. These two fixed symmetric matrices are linearly independent (trace 1 versus 0), so L lies in one fixed one-dimensional linear subspace. In moving chord coordinates det L=-1 always, so within a connected local parameter arc its proportionality factor is a fixed value (up to sign, continuous L fixes sign). Thus L itself constant there. Its actual chord normal n is a null direction of this fixed indefinite form, since n^T L n=0 by displayed chord formula. It has exactly two distinct projective null directions; continuity forces the chosen n direction constant locally, hence chord direction e constant locally (consistent orientation). Then s=e^T L e also constant. As p varies through an open arclength interval along this root graph of parallel chords, its chord perpendicular height y=n.p varies through an open interval: derivative n.T_p at the base nonzero by transverse tangent, and remains nonzero locally. The two root pair endpoints are exactly the two actual boundary intersections of their chord. Therefore s in that direction is constant over an open y interval. By §1 this is a global reflection direction, contradicting choice of base. This proves nonidentity.

Consequently there exists finite integer m>=1 with A_0^(m)(p0)!=0 (choose lowest nonzero derivative since A_0(p0)=0). Shrink I around p0 so throughout it that m-th derivative is bounded away from zero with fixed sign. Choose a small positive-length helper subarc I1 strictly inside I, a fixed distance from p0, on which |A_0| bounded below by a positive constant; possible by its finite order zero (Taylor) and analyticity. Shrink anchor arcs and t interval T, but still positive lengths, and shape rectangle margins if necessary, so for every anchor e, t∈T the analogous function

    A_(e,t)(p)=V_e .L(p,g_(Q_e(t))(p))

has |A^(m)|>=c>0 throughout I with fixed sign, and |A|>=c'>0 throughout I1. This follows by uniform continuity of the finite m derivatives of the jointly analytic root and coefficient on a fixed compact small parameter/domain rectangle. Analytic IFT supplies these derivatives because F_q bounded away and all inputs analytic; the line Q_e(t) parameters depend smoothly on e. We do not require A' nonzero or monotonic A on all I. Every A still vanishes at its own anchor p_i exactly because V_e tangent to its anchor shape line and g receives selected q_j.

This also holds uniformly for the one-sided shifted levels used in the all-gap-scale physical proof:

    F_Q(p,q)=d_h,    d_h=±const h,

and shifted anchor lines Q_e^h(t)=(t,ell_e(t)+d_h/F_u(e)), same V_e. For h small, their roots and finite m derivatives uniformly close to the unshifted ones by analytic IFT with nonzero F_q and the fixed interior margins; shifted shape lines O(h) away. Thus A^h_(e,t)(p)=V_e.L(p,g^h_(Q_e^h(t))(p)) retains its derivative lower bound and helper lower (and exact own-anchor zero). On helper the t-root derivative is -A^h/F_q, nonzero uniform sign and magnitude bounded above/below. Hence its q-root sweeps a fixed positive-length interval in t∈T just as before; arbitrary shifted grid q-center visitation has positive time fraction. This yields the same deterministic helper integral edge-count and anchor strip normalizer lower of prior local theorem without D≠0. The algebra only uses exact u-root linearity and does not presume V_e,Q_e^h span L^perp at shifted level; we used that spanning only at the unshifted base nonidentity argument.

## 4. Far shared-edge count from finite-order sublevel, not a first derivative bound

Use one-sided signed incidence graph E_Q^h of the prior all-scale theorem (fixed cell mesh b h and shape band |F_Q-d_h|<=w0 h). Its both-side degree O(1), edge O(M), M=1/h, because F_p,F_q bounded away independent of rank. Each anchor strip S_e^h={t in T, |u-ell_e^h(t)|<=eta_s h} is incident to e; the helper integral still provides area >=c h within it where graph edge count >=c M, by §3. This establishes the normalizer area lower for varying lambda loads exactly as before.

For Q,Q' on that same S_e^h with t-separation Delta_t>0, any common potential edge (p_i,q_j) satisfies |V_e.L(p_i,q_j)|<=C h/Delta_t: subtract their F=d_h+O(h) values, write Q-Q'=Delta_t V_e+O(h), and use bounded L. Move q_j to the shifted root of Q_e^h(t), at distance O(h) by F_q lower. This gives

    |A^h_(e,t)(p_i)|<=C' h/Delta_t

since Delta_t bounded above by a constant. The relevant one-variable function A^h has |m-th derivative|>=c throughout I. For small t0 its sublevel |A^h|<=t0 therefore has measure <=C t0^(1/m), by the elementary divided-difference argument already proved: choose m+1 separated sublevel points and bound the m-th derivative, contradiction unless length at most this power. It also has at most a fixed number (<=2m+1, endpoint adjustments harmless) of connected interval components: each level A^h=±t0 has at most m distinct roots inside I by repeated Rolle with never-zero m-th derivative, and the boundary of the sublevel lies in those levels. For large t0 the same count/range bound after constants is trivial on fixed I. Thus the number of grid p-centers in this sublevel is at most C(1+M t0^(1/m)), by mesh b h and total length/component count. Each p-center incident to O(1) q-centers. Hence

    |E_Q^h ∩ E_Q'^h| <= C (1+ M (h/Delta_t)^(1/m)).

In particular for far pair threshold Delta_t>=M^-1/2 the common count is O(M^(1-1/(2m))). This is a polynomially vanishing FRACTION of all M edges, sufficient for the refined factorial joint bound of the logarithmic-rank theorem:

    normalized joint <=(1+O(M^-beta)) exp(C r² |G∩H|/(M lambda)).

At r=c_* sqrt(lambda log M), far factor exp(O(log M · M^-1/(2m))) is 1+O(M^-gamma) for some fixed gamma>0. Near shape pairs retain their O(M^-1/2) area proportion (bounded strip width O(h) and area >=c h), unrestricted bound M^(1/16) for c_* small. Thus anchor-integrated conditional variance still O(M^-alpha) for fixed alpha>0, now dependent on m. Single factorial, exact fixed-n marked/free zero count correction and normalizer upper/lower require only bounded graph degrees and activity probabilities comparable sqrt(lambda/M), unchanged. Every earlier factorial-good anchor and integrated weight argument therefore applies at these finite-order rank singularities; only the pair-codegree control between distinct anchors needs a different deletion scheme handled next.
