# Absolute continuity of true conic fiber compatibility thresholds, quantitative away from coalescence

## Result

Strengthen c4_weak_strict_contact_local_pressure_final. For a fixed C² positively curved oval with a genuine conic atom, at each fixed canonical/common scalar index s the conditional pair-origin mark measure is f(p)^3 f(s-p)^3 dp. For distinct generic endpoints, the boundary of the actual weak allowable shape interval along its pencil fiber is determined by one real threshold measured away from the preferred chord-normal rank-one endpoint. Its finite value has an ABSOLUTELY CONTINUOUS conditional origin law, not just an atomless law. The sole infinite-threshold exception is an ellipse atom with no actual boundary points in its canonical ellipse interior; its entire ray including round endpoint is weak, hence no finite restricting threshold.

More quantitatively, restrict to contact origins in the compact closure of genuine atom density points, with actual chosen chord separation at least delta>0. On this restricted origin family the unnormalized conditional threshold pushforward has bounded Lebesgue density, uniformly over s, in the natural threshold ratio variable and in any fixed normalized physical fiber coordinate. Constants may depend on Gamma, atom, delta and the fixed canonical chart. This is not a claim of a uniform probability-normalized bound where the conditional mark intensity tends to zero; the conditional density bound is for the original f³ f³ measure. Away from coalescence it yields quantitative control of small physical threshold bands and independent opposing threshold near-coincidences.

Consequently for a finite local marked Poisson block, the expected shape measure of selected hits lying in an interior weak threshold for ANY of their assigned marks is absolutely continuous in the physical fiber coordinate, for ANY adaptive weak-cover policy; on the separated-origin restricted process it has bounded density (constant depends on block length). This resolves the potential mark-dependent singular-selection loophole at thresholds more strongly than mere no-equality. When integrated over the scalar s with Lebesgue parameter and regular pencil coordinates, that boundary-assigned component is area-absolutely-continuous in the two-dimensional physical shape plane. Singular global transport mass at regular interior shapes can therefore only be used for genuinely strict assignments in such local policies. This is useful for later global regularization, but no complete physical transport sufficiency is asserted.

We also verify that the opposite rank-one endpoint of an individual hyperbola atom can NEVER be weak, by a true inward ray to an actual outside violation, not an abstract shape degeneracy.

## 1. Express the threshold as an infimum of outsider quadratics

Use the exact fixed-index double-contact formulas of the preceding weak/strong lemma. In each canonical chart the weak polynomial has a square with variable coefficient a determined by its pair origin, and a nonnegative scalar parameter tau measuring distance in the pencil away from the preferred rank-one endpoint. Divide out its positive scale. On the actual Gamma it takes the form

    (l_s(z)-a)^2 - tau d(z),

where l_s is an affine/linear function of physical chart coordinates (depending on the fixed index s), d is a fixed signed conic equation up to a positive constant (independent of origin), and tau>=0. Points with d<=0 impose no weak upper restriction on tau. Points with d>0 impose

    tau <= (l_s(z)-a)^2 / d(z).

Thus define the threshold

    theta_s(a) = inf_(z in Gamma:d(z)>0)
                           (l_s(z)-a)^2 / d(z),             (1)

with infimum infinity if the set empty. These are the concrete cases:

Ellipse in unit circle coords: chosen chord unit normal n(s), a=c=n dot chosen p, l_s(z)=n dot z, d(z)=1-|z|², tau=mu/Delta for nonround shape Q=Delta n n^T+mu I with Delta>0. The parameter ranges from 0 at preferred rank-one to infinity at round center. The threshold infinite case means the actual boundary is everywhere on/outside its ellipse, so the round weak case occurs for all those marks and was already shown removable toward strong SPD. If any actual point has d>0, this set is origin-independent and gives finite threshold for all generic marks.

Parabola canonical (t,t²): fixed sum s=S, a can take -pq so l_s(x,y)=y-S x and square is (y-S x+pq)^2; equivalently switch the signs of both l_s and a. Use d(z)=y-x², tau=lambda/D where D=Q22>0 and lambda=Q11-D S². The finite-index degenerate center corresponds to tau=infinity, preferred rank-one tau=0. There is at least one actual z with d>0: at a genuine conic accumulation contact, the vertical upward ray is strictly inward since the true convex curvature side is that of the parabola and tangent is not vertical. It exits the bounded actual body at z above that same parabola x-coordinate. Thus finite threshold.

Hyperbola canonical positive branch y=1/t: fixed log sum s, P=exp(s)=pq, a=H=p+q, l_s(t,y)=t+P y, d(z)=2(t y-1), tau=(B0-B)/A with A=Q11>0, B0=A P. The feasible closed PSD fiber parameter ranges from tau=0 (preferred chord-normal rank-one) to 2P (opposite rank-one). Again d>0 at some actual boundary point: the vertical inward ray at a true positive-branch curvature contact t=p>0 exits the bounded body at same t and greater y>1/t. These formulas use canonical charts even for a physical common-asymptote opposite sign group; the appropriate normalization/reversal returns its canonical positive branch, so preferred endpoint may be physically opposite. Parameter change within the fixed physical fiber is smooth projective reparameterization. All needed forms were proved in the previous weak/strong theorem.

For a selected pair with actual conic contacts, l_s(z)=a is the actual straight chord line (its intersection with the conic gives chosen p,q). This line meets the strictly convex actual curve only at those two distinct selected contacts. At them d=0. If tau=0 preferred rank-one, the nonnegative square is already strict away from them.

## 2. Positive attained threshold, uniform away from coalescence

Let K be the compact closure in its canonical parameter hull of the genuine atom's density contact points (e.g. arclength density points of its measurable conic intersection). At these, the actual curve is on the conic and their value/first/second derivatives of the conic equation vanish along actual C² arclength; the closure has the same property by continuity. This was proved explicitly in the preceding weak/strong lemma by Taylor expansion at accumulation zeros and conic gradient nonzero. All positive conditional origin density marks have both parameters in K outside a null set. Fix delta>0 and restrict to pairs from K with actual Euclidean chord length >=delta in the canonical plane (or equivalently any fixed world-coordinate positive separation, up to a chart constant). This is a compact pair domain; the indices s range in a compact scalar interval/circle. The following bounds are uniform over it.

The first derivative of l_s along the actual curve at either selected contact has absolute value bounded uniformly below by a positive constant depending on delta. Indeed l_s is a nonzero chord-normal linear form in the canonical chart, with norm bounded away from zero on the compact s range. Its tangent derivative cannot vanish for a nondegenerate chord of a strictly convex smooth curve (support tangent cannot contain another boundary point). Compactness and continuity give the uniform bound (for ellipse use local n orientation lifts or absolute value). Consequently in a sufficiently small actual arclength neighborhood t of either selected contact z0,

    |l_s(gamma(t0+t))-a| >= c |t|

uniformly. On the other hand d and its first and second derivatives vanish there. The uniform modulus of continuity of the second derivative of d composed with the fixed C² actual curve gives

    |d(gamma(t0+t))| <= omega(|t|) t²,

omega(u)->0 uniformly over the compact contact set. Therefore along d>0 approaching either selected contact the ratio in (1) tends to infinity UNIFORMLY over these separated pairs. This uses matched second jets, not merely first-order tangency. We may take the two near-contact neighborhoods disjoint, uniformly from delta.

Away from these neighborhoods the numerator |l_s(z)-a| is bounded strictly below uniformly for actual z in the corresponding compact complement, since the chord line hits no other boundary point. Thus also as d(z)->0 there the ratio tends to infinity uniformly. If the set {d>0} is nonempty choose one fixed outsider z0 with d(z0)>0; l_s(z0) and a are uniformly bounded on the separated compact pair set, giving a fixed finite upper bound U for (1). This set was shown nonempty for parabolas/hyperbolas and is either empty globally or nonempty for the given ellipse. In the latter case the preceding uniform divergence arguments imply that any minimizing sequence of outsiders is, for all sufficiently low values (<=U+1), bounded away from both contacts and from d=0. Thus an active minimizing ACTUAL outsider exists, with

    d(z) >= d_min>0,
    |l_s(z)-a|>= a_min>0

uniformly for those minimizers. In particular

    0<theta_min <= theta_s(a) <= U<infinity                  (2)

on the separated compact generic origin domain in all finite-threshold cases. This proof handles infinitely many or fat-Cantor conic contact subsets, because it is a compactness plus C² modulus argument, not a finite arc decomposition.

At a single distinct generic pair without fixed delta the same proof gives positive finite attained threshold (except the ellipse all-outside case); cover all distinct generic pairs by countably many positive delta cutoffs for the later absolute-continuity conclusion.

### Hyperbola opposite rank-one impossible

For a hyperbola canonical positive branch with selected parameters p,q>0, P=pq,H=p+q, B0=A P, at the opposite rank-one endpoint B=-B0 the shape matrix is A(1,-P)(1,-P)^T and its kernel direction k=(P,1). The double-contact polynomial is

    F(t,y)=A(t+P y-H)^2+2(B-B0)(ty-1).

At the selected point (p,1/p) its gradient is 2(B-B0)(1/p,p), a nonzero OUTWARD normal (negative multiple of (1/p,p), which points into the canonical hyperbola's inward/upward side). Its dot product with k is 2(B-B0)H<0. Thus k is strictly inward relative to the actual supporting tangent at that generic contact (actual tangent/inward curvature matches). The ray from that point in direction k enters the actual convex body, then exits its bounded extent at a distinct actual boundary point. Since k is in the kernel of the shape Q, along the ray

    F((p,1/p)+t k) = F(p,1/p) + t grad F(p,1/p) dot k
                    = 2(B-B0)H t < 0 for every t>0.

At the actual exit this violates weak outsider nonnegativity. Therefore tau=2P is NEVER weak for distinct generic contacts. It follows theta<2P (the finite threshold in (1) is attained and weak boundary valid). On compact separated pair domain there is even a uniform positive gap from the opposite endpoint: otherwise take a converging pair subsequence with theta->2P, shape matrices/quad coefficients converge to the wrong rank-one of that limiting distinct pair, and nonnegativity of their weak boundary polynomials on the fixed compact actual Gamma passes to that limit, contradiction to the ray argument. This provides endpoint control for opposite-sign shared-index pressure.

## 3. Stronger real-analysis lemma: finite threshold laws absolutely continuous

Fix one scalar s and a compact separated finite-threshold origin family as above, and let a range over the resulting origin-variable subset. For each a choose any active minimizer z from §2. The corresponding function of the variable is the convex quadratic

    g_z(u)=(u-l_s(z))²/d(z),   d(z)>0,

with g_z(a)=theta_s(a). Its derivative at this active point has magnitude

    |g_z'(a)| = 2 |a-l_s(z)|/d(z)
               = 2 sqrt(theta_s(a))/sqrt(d(z)) >= c0>0,

uniformly by (2) and bounded d on compact actual Gamma. Also its quadratic coefficient 1/d(z)<=1/d_min uniformly. Partition the origin-variable set into the two classes E_+ where there exists an active minimizer of positive derivative at least c0, and E_- where there exists one of negative derivative at most -c0. Their union covers all origin variables (may overlap; harmless). The exact choice of minimizer not required. The infimum function is measurable (upper semicontinuous as inf of continuous g_z), and these classes may be taken measurable by maximizing/minimizing over the compact d>=d_min set; even outer-null estimates below would suffice.

For a<b in E_+ use an active POSITIVE derivative minimizer at the RIGHT endpoint b. By exact quadratic expansion,

    theta_s(a) <= g_z(a)
      = theta_s(b) - g'_z(b)(b-a) + (b-a)^2/d(z)
      <= theta_s(b)-c0(b-a)+(b-a)^2/d_min.

Thus whenever 0<b-a<=c0 d_min/2,

    theta_s(b)-theta_s(a) >= (c0/2)(b-a).                  (3)

For a<b in E_- instead use its active NEGATIVE derivative minimizer at the LEFT endpoint a, giving

    theta_s(b) <= g_z(b)
      <= theta_s(a)-c0(b-a)+(b-a)^2/d_min,
    theta_s(a)-theta_s(b) >= (c0/2)(b-a).                  (4)

These inequalities hold for arbitrary a,b in the respective class and small distance, even if the intervening origin-variable values are missing from a complicated atom support or theta changes irregularly there. We never differentiated the infimum itself or assumed it smooth.

The variable a lies in a fixed bounded interval. Partition it into finitely many subintervals of length <=c0 d_min/2. On each class E_+ or E_- in each such small interval, (3) or (4) makes theta injective with inverse Lipschitz constant <=2/c0 on its IMAGE subset. A Lipschitz function on an arbitrary subset of the real line maps Lebesgue outer-null subsets to null; more quantitatively, its output outer measure is at most its Lipschitz constant times input outer measure (extend it by a standard Lipschitz extension or use interval coverings). Thus for any Borel threshold value set B,

    Lebesgue measure {a in the origin-variable domain: theta_s(a) in B}
                <= C_delta |B|,                            (5)

uniformly in s. The constant is the finite number of class/subinterval pieces times 2/c0. It depends on the compact separation and conic geometry but not on the complexity of the true atom support. This is stronger than proving countability of exact threshold level sets: it proves absolute continuity of the threshold pushforward and a quantitative strip bound. Outside this separated compact scope, take a countable union of increasing separated scopes (delta tending to zero), giving the absolute-continuity conclusion without a uniform global density bound.

## 4. Transfer to exact conditional conic mark laws and physical fiber coordinates

In each conditional sum fiber the map from endpoint parameter p to its one-dimensional variable a has nonzero derivative away from coalescence, and finitely many monotonicity pieces. More explicitly: ellipse a=cos(angle p-relative-normal), derivative abs proportional to chord length of its two reflected chosen points; parabola a=-p(S-p), derivative abs |2p-S|=|p-q|; hyperbola log parameter u has a=exp u+exp(s-u), derivative |exp u-exp(s-u)|=|p-q| in raw t. On the fixed compact separated case these lower bounds are uniform (canonical/world chart constants fixed), so the conditional submeasure f_C(p)^3 f_C(s-p)^3 dp pushed to a has bounded density with a uniform bound over s (sum finite inverse branches). Even without separation the derivative zeros occur only at coalescence and are finite in a fixed fiber, so pushforward of the AC origin law is AC by countably covering noncritical monotone chart pieces.

Combining this with (5) proves uniform bounded-density of the unnormalized separated conditional threshold law, and absolute continuity of all finite thresholds for distinct generic origins. The corresponding conditional normalized probability density, where desired and intensity positive, is divided by its total conditional mass; no uniform probability-normalized control near a zero-intensity sum coordinate claimed.

The natural threshold parameter tau is a fixed-fiber smooth strict projective coordinate away from its degenerate center at infinity. On every compact finite threshold band, its map to the normalized physical trace-one fiber point is smooth with inverse derivative bounded, uniformly over the compact s range. For example in the ellipse/parabola cases the unnormalized canonical matrix on that fixed fiber is R0(s)+tau R1(s), with R0,R1 linearly independent fixed on that fiber, and congruence plus trace normalization is a fractional-linear parametrization. Its derivative never zero and has uniform lower bound on compact ranges (the trace denominator positive and bounded, linear independence continuous). In the hyperbola case the cross coefficient/diagonal ratio is an equivalent finite affine/projective parametrization of the entire compact segment, with thresholds strictly away the opposite endpoint on separated pairs by §2. Arc-length coordinate on the physical straight segment differs only by a fixed orientation/scale continuous in s. Thus the AC/bounded-density statements carry to the actual weak boundary point in the physical fiber, not just the canonical ratio coordinate. For the ellipse all-outside infinite case there is no finite active restricting threshold; its round endpoint is removable to strong as previously shown.

## 5. Consequence for adaptive local weak assignments and singular supply

Fix the homogeneous local marked Poisson interval block of length L at a fixed macro s, as in the previous weak=strong pressure theorem. A weak boundary-used interior shape of some selected decorated hit means that at least one of its ASSIGNED interval marks has this shape as its restricting threshold (at interior physical fiber). Such a mark necessarily gives the true weak threshold equality; by the earlier interval monotonicity and geometric strictness results, at an interior shape not equal to its threshold the mark is strong.

Let E be any deterministic Lebesgue-null subset of the interior physical fiber coordinate. By the proved threshold law absolute continuity, probability there is ANY interval mark in that finite Poisson block with threshold in E is zero. Hence irrespective of how a weak covering policy chooses its shapes adaptively from the observed intervals, its count of boundary-used selected shapes lying in E is zero almost surely. In particular the expected measure of those boundary-used shapes is absolutely continuous on the interior fiber. This is different from the generally invalid inference that adaptively selected shapes avoid exceptional origins merely because each FIXED shape has null threshold-origin mass; here we invert that statement using the proved AC threshold pushforward.

On the separated origin family with the uniform density bound, assignment of each covered demand to one serving selected hit gives the stronger quantitative estimate: the number of distinct boundary-used hits with threshold in any Borel E is at most the number of actual block marks whose threshold lies in E. Choose for each such hit one of its associated threshold-causing marks; those witness marks are distinct because each mark assigned to one hit. Taking expectations and using the Poisson mark intensity integral on [0,L], whose scalar start/length factor integral is L⁵/15, shows the expected boundary-used shape measure of E is <= C_delta (L⁵/15) |E| (sum finite atoms if multiple). This is uniform in the choice of adaptive covering policy. It is a finite-block density bound, not an asymptotic uniform-in-L pressure estimate.

Finally on a regular two-dimensional physical shape region of one conic's pencil, local coordinates (s,b) with scalar index s and straight-fiber coordinate b form a smooth local diffeomorphism (index differential nonzero, b coordinates along its fibers). For a measurable family of such local block policies indexed by s and integrated against Lebesgue ds, the interior boundary-used expected measure is AC first in b for every s, as above, and hence AC with respect to ds db by Fubini. On regular compact patches of shape space this implies AC with respect to physical planar shape area by ordinary change of variables, countably patch-cover the regular domain. Thus if a global transport measure dominates these local expected supply measures in the usual disintegrated sense, its singular part in regular shape space cannot be responsible for this interior boundary-assigned mass. Singular transport capacity can still occur, but only in strongly compatible assignments (or at explicitly singular pencil/round/PSD endpoints needing separate care). At the actual all-outside physical model, true finite guards of a strong assigned pair still require the earlier robust guard argument; no arbitrary global pressure LP sufficiency is concluded here.

The above AC distinction is a tool toward coordinated weak-to-strong global regularization: it rules out concentration of continuously many binding physical outsider thresholds on a common zero-area shape budget. It does not automatically permit independent relocation of shapes across different index families while preserving their common global transport plan.

## Native controls

Standard-library Fraction checker verifies the active-quadratic inverse-Lipschitz inequality on exact finite infima of positive-denominator quadratics (120 banks, 25,117 sign/denominator class memberships, 9,557 same-small-interval derivative comparison inequalities), and 364 exact hyperbola opposite-rank-one kernel-ray linear-negative identities. Replay python check.py -> MATCH 120 25117 9557 364. The uniform threshold regularity and absolute-continuity proofs are analytical using the true C² contact geometry, not an approximation by finite outsiders.

Dependencies: c4_weak_strict_contact_local_pressure_final/proof.md (exact square/contact formulas, countable forbidden endpoints, weak/strong local equality), c4_projective_pencil_transversality_final/proof.md (physical fiber coordinates and regular index maps), c4_conic_atom_leading_decomposition_final/proof.md (canonical retained densities and true contact geometry).
