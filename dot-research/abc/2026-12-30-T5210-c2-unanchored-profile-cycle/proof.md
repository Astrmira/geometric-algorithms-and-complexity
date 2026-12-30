# Arbitrarily deep exact cylinder/parabolic-profile cycles, even at full lifted rank five

This is a negative control for the proposed iterative C2 reduction, in response to the need for an actual termination invariant. It proves that the **unanchored profile transitions themselves can repeat any prescribed finite number of times**, on a single genuine physical ball row whose stock consistently has full five-dimensional paraboloid-lift rank. Thus "the lift rank is five, so repeated translations/inversions and lacunarity refinements must terminate in five steps" is false without a stronger anchored invariant. This is not a counterexample to the low-codegree incidence conjecture, and does not prove that every intelligently chosen reduction fails: it exhibits actual compatible repeated choices. A single row has trivial point-pair codegree one.

## 1. The exact operation whose repetition is at issue

Use a physical coordinate t=x>0 and transverse coordinates (Y,Z). Suppose a row has a growing true-hit chain in a narrow constant transverse band
\[
 s\le Y\le C s,\qquad |Z|\le C' s,\qquad s\ll t ,
 \tag{1}
\]
of widely separated t values. The previous cylinder theorem excludes the transverse-locally-dispersed subclass; the remaining branch can have marks lacunary about the transverse projection \((Y_0,Z_0)\) of an actual reference hit. Subtracting that transverse reference preserves t and gives the physical linear/translation chart. If the transverse offset of retained marks obeys a quadratic profile
\[
 s'\,t^2\le Y-Y_0\le C'' s' t^2,\qquad |Z-Z_0|\le C'''(Y-Y_0),
 \tag{2}
\]
the monomial reduction allows ordinary inversion about the translated geometric origin. At a missed pole this is a true ball-to-ball (or boundary halfspace) operation preserving actual signs. The new chart again has a bounded constant transverse band since actual quadratic norm is comparable to t². This operation need not decrease the rank of the sphere lift, and we now construct arbitrarily many legal instances in sequence.

We describe the cycle in the positive x-sector and choose \(Z_0=0\) just to simplify the construction; transverse translation is allowed to be geometric even though its *transverse reference* is a genuine stock hit rather than the geometric inversion pole. The construction applies to any fixed finite marker-count thresholds by starting from sufficiently many base marks.

## 2. Reverse one cycle by exact inversion and a small transverse shift

Let a current physical finite stock \(P'\) consist of positive-t hits of a real ordinary ball \(B'\) missing zero, with transverse profile \(s\le Y'\le C s\) and \(|Z'|\le C'Y'\), where its absolute transverse width is extremely small relative to all its t' values. The t' values are strongly lacunary. Put \(I(q)=q/\|q\|^2\).

First choose an actual axis point \(q_*=(\tau,0,0)\) genuinely inside \(B'\), with \(\tau>0\) well beyond the existing largest radial t' value by a large factor (choosing the lower separated end instead would also work). We will ensure such a point exists with strict interior margin at every finite step by an explicit initial buffer below. It is a geometric construction of one extra genuine reference label, not a claim that all arbitrary rows admit one.

Choose a small \(Y_0>0\) with
\[
 10\max_{q\in P'} I(q)_Y\le Y_0\le20\max_{q\in P'} I(q)_Y ,
 \tag{3}
\]
and vector \(u=(0,Y_0,0)\). All the displayed inverted transverse Y's are positive, so this is possible; choose it dyadically if desired. Define the preceding stock and its preceding actual ball by
\[
 P=\{u+I(q):q\in P'\}\cup\{p_*=u+I(q_*)\},\qquad
 B=u+I(B').
 \tag{4}
\]
Since zero was strictly missed, \(I(B')\) is an actual ordinary open ball. In detail if \(B'\) has center c' and squared radius R'², \(D'=\|c'\|^2-R'^2>0\) and its inverted center is \(c'/D'\) and squared radius \(R'^2/D'^2\). Thus all labels of (4), including the added actual reference p_*, are truly inside B. Their physical power signs follow from the exact ordinary inversion identity, not a limiting assertion.

For p=u+I(q), let \(t=q_x/\|q\|²>0\), its actual first coordinate. Its absolute transverse Y lies in \([Y_0,1.1Y_0]\), while \(|Z|\le C' Y_0/10\); the added actual reference has transverse projection exactly \((Y_0,0)\). After subtracting that reference projection,
\[
 {Y-Y_0\over t^2}
 =Y'\,{\|q\|^2\over t'^2}.
 \tag{5}
\]
If \(|Y'|,|Z'|\ll t'\), the quadratic ratio is between 1 and 2, hence (5) is in \([s,2Cs]\). Also the residual Z is bounded by a fixed multiple of residual Y. Thus the physical transverse deviation from this **actual reference projection** has radial magnitude comparable to \(s t^2\). The chosen transverse shift Y_0 is common to these markers.

The inverse radial coordinates satisfy \(t=(1/t')(1+O((Y'^2+Z'^2)/t'^2))^{-1}\), so their order is reversed with the widely separated true radial scales retained. The added reference \(p_*\) is very far inward in their radial t-order because \(\tau\) was large. Both the true physical radial chain and the transverse deviations from the actual reference are consequently lacunary at any desired fixed separation factor, by sufficiently separated original t' scales and narrow Y'/Z'.

Now perform the forward reduction on P: subtract the genuine reference transverse projection \((Y_0,0)\), drop that actual reference label, invert about zero. This recovers **exactly** P' and B' (and the dropped label would map to the true hit \(q_*\)). No leading-term approximation, synthetic label replacement, or change of the actual membership test is made. The quadratic profile (5) is the legitimate profile used to justify this reduction. The preceding stock again satisfies the constant profile (1). Thus (4) provides one reverse step of a possible cycle.

## 3. Arbitrarily many reverse steps, strict actual hits/misses maintained

Fix an arbitrary finite desired depth H and a sufficiently large finite base marker count K (any fixed thresholds can be accommodated). Fix a large gap factor G. Choose distinct positive t'_i as powers with successive ratios at least G³, for instance \(t'_i=G^{3i+1}\), i=0,...,K−1. At the base level choose
\[
 q_i=(t'_i,\ \epsilon y_i,\ \epsilon z_i)
\]
with fixed \(1\le y_i\le1.2\), small \(|z_i|\le1/10\), and ε>0 arbitrarily small. Pick a positive-x-centered ordinary sphere whose axis intersection is a symmetric multiplicative interval \([G^{-D_0},G^{D_0}]\), where D_0 is much larger than \(3(K+H)\), the initial extrema and every finite added reference scale. It misses the origin strictly, has ample axis margin for all these base points, and for small ε they are genuine hits. At ε=0 this ball is invariant under inversion about zero since the product of its two positive axis endpoints is one.

For a rigorous existence argument as ε→0, perform H reverse steps of (4) with \(\tau\) at least a factor G³ beyond the current largest t, say \(\tau=G^3\max t\). At ε=0 all stock lies on the positive axis, every transverse shift vanishes, inversion reverses all t values exactly, the same ordinary ball remains, and the added reference t is \(1/\tau\), at least factor G³ inside the previous smallest t after inversion. The extreme exponents change by at most 3 at each added scale plus reversal. Our choice of large D_0 supplies strict hit margin at every chosen such q_* and holds the whole stock strictly inside this one ball and strictly away from the missed origin. All points remain nonzero throughout these finitely many operations.

For small positive ε, the stock positions and true ball parameters converge at each fixed level to those axis limits. Indeed the max in the positive shift bound (3) tends to zero, translations and the inversion of a ball with strictly positive D' are continuous, and the added radial reference chosen by max t and inversion is continuous. Even if the shift is chosen dyadically anywhere in (3), its limit is still zero, so this finite-step convergence holds uniformly over those choices. All actual strict hit/miss inequalities, the positive t ordering and large radial gaps persist for sufficiently small ε. Make ε smaller if necessary so \(|Y|,|Z|\ll t\) at every level. The constant transverse-band property does not require a limiting inequality at a zero value: at each level it follows directly from (3), with positive Y_0 and actual residual Y>0, and the inversion relation (5) then supplies the quadratic bounds in the true positive small scales. Hence the transverse gaps likewise persist by explicit factor comparison with the large radial ratios, even as ε→0. This establishes any finite number H of reverse steps with actual ordinary balls, true hits and missed geometric poles.

If desired every current geometric origin itself may be included as a separate true-miss stock reference; the positive sector and chosen true-hit chains exclude it. After a transverse shift, the subsequent inversion pole is the geometric origin of the translated chart (not the full 3D position of the genuine transverse-reference hit). That is exactly the cylinder-to-parabolic chart operation being tested.

Read the construction in the forward order from its most deeply reversed state. At each step drop the one actual reference and subtract/invert as above. The surviving chain has one less reference and recovers the previous complete state, so the constant-band and quadratic-residual profiles repeat H times on genuinely compatible choices.

## 4. Non-dispersion and genuinely fixed full lifted rank

At every reversed step the true transverse radii of the labels relative to the added reference's transverse projection are zero at the reference, and comparable to \(s t^2\) for all other labels. Since the t values are strongly lacunary, these positive transverse radii are strongly lacunary as well. The corresponding angular radii about the straight axis are comparable to \(Y_0/t\) by the absolute constant transverse band and the narrow sector, so they too form a separated radial set in angular coordinates. (Direction perturbations do not change these magnitudes by more than fixed constants.) The true physical norms are similarly comparable to t.

For each of these three tests, this geometry is deliberately not a locally dispersed marker stock at any useful large fixed marker count: in a subset of k≥3 of the lacunary points, let R be its largest positive radius from the indicated geometric reference. All but at most one label lie within radius R/G_1 for arbitrarily large available gap G_1. Any coordinate square/cube containing the subset has side at least a fixed multiple of R by comparing its farthest label and one of those much smaller labels. But a smaller square/cube about the reference of side \(2R/G_1\) contains all but one mark. For \(G_1\) much larger than the specified shrink factor this violates any occupancy bound with fixed \(\beta<1/2\). This is independent of whether the containing membership is centered at the reference or a shifted grid. Thus a proof cannot justify termination simply by claiming one of the previous local-dispersion tests must fire after a fixed number of these legitimate profile changes. This argument concerns those tested conditions; some *different* selection or additional counting theorem may of course handle the row.

The full five-dimensional lift is nevertheless fixed rank five in generic examples. Use lifted coordinates \((1,x,y,z,x^2+y^2+z^2)\). For sufficiently general small rational choices of the finitely many y_i,z_i (with at least five base labels), the determinant of five such lifted row vectors is nonzero for generic positive ε. To see existence, at fixed distinct t's select the y and z constants independently so the five columns \(1,t,y,z,t^2\) are independent (take any y,z columns completing the independent columns \(1,t,t^2\)); a sufficiently small perturbation within the positive y and narrow z boxes preserves this open condition for some choices, since the determinant polynomial is not identically zero. The exact lifted determinant with the additional ε²(y²+z²) quadratic contribution has this nonzero leading term proportional to ε², hence is nonzero for every sufficiently small nonzero ε after possibly avoiding finitely many roots. Rational choices are dense and suffice.

Positive scaling, transverse translation, and ordinary inversion induce invertible projective linear transformations of these five homogeneous lifted coordinates (for inversion simply exchange the squared-norm and homogeneous-constant coordinates after a common positive projective multiplier). They preserve the rank of any five retained independent labels. The reverse steps retain all previous core labels through such transforms and add one genuine reference; hence rank stays exactly five at every stage. This is a genuine failure of unanchored iterative profile count as a monotone rank potential. It does not forbid an invariant involving anchored subspace interpolation, or a separately proved canonical anchor selection that excludes these cycle choices.

## 5. Exact extreme-scale replay

The standalone exact replay constructs three reverse depths 2, 5 and 9, each with six independent initial true hit labels and one added genuine reference per level. It represents physical labels as homogeneous integer lifts \((h,x,y,z,q)\) with \(h q=x^2+y^2+z^2\), h>0, so actual physical coordinates are (x,y,z)/h. Positive sphere powers are represented by integer coefficient vectors on this lift; positivity of the quadratic coefficient and discriminant gives a real ordinary sphere, and positivity of the constant coefficient verifies the missed origin. Inversion swaps h and q in positions and swaps the constant and quadratic coefficients in scores. A rational transverse translation is applied by the exact homogeneous linear formulas with positive common scaling. This avoids uncontrolled floating arithmetic or superfluous radical geometry.

For every actual reverse level the replay verifies integer lift identities, all real sphere hit signs including the added actual reference, the strictly missed geometric origin, constant band and quadratic relative profile bounds, transverse and physical radial gap ratios, and the exact recovery of all older lifted label identities and sphere scores up to positive homogeneous scaling after the forward translate/invert. It independently checks rank five by a nonzero 5×5 determinant modulo a fixed prime; because the integer lift matrix has nonzero determinant modulo that prime the real determinant is nonzero as well. The actual transformed stock is not exactly planar or rank-deficient. The largest integer homogeneous representation has more than a million bits before normalization; this is a representation size, not a claim about minimal coordinate bit lengths. The exact tests are in results.json (16 reverse levels in total).

These controls are not a superlinear family, do not contradict the already proved precision-free near-linear subclasses, and do not falsify the full C2 incidence conjecture. They identify precisely the missing termination argument: counting the number of successive geometric profile transformations or the dimension of the raw five-dimensional lift is insufficient, even for bona fide balls on arbitrarily narrow real scales.
