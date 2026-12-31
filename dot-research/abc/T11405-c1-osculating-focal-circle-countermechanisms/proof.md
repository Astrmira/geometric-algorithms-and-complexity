# C1: two sharp counter-mechanisms around the fixed-radius focal conjecture

This records two concrete refinements of packet185 (positive persistent radius-matched focal tube lower) and packet186 (non-focal tame center surface sublog upper). They identify two distinct boundaries of possible necessary conditions for full logarithmic strong nets with **one fixed radius**. First a genuinely analytic center surface with no open matched principal-curvature patch can still have the full log **order** from one osculating focal circle. Second a genuinely non-focal smooth center surface, arbitrarily close to a plane and with uniformly tiny principal curvatures, can have the full sharp profile once tameness is dropped. All centers and data physical; no original C1 common-all-k sample or C2 bit bound. Neither mechanism asserts the missing classification for tame isolated focal contacts.

## 1. General finite-bank transfer through second-order tube contact along a fiber

Take a true local radius-one tube \(C_0(s,\phi)=\gamma(s)+V_s(\phi)\) with positive factor g(φ) on an angular patch (185). Suppose another allowed center surface contains a chart \(\widetilde C(s,\phi)\) with
\[
   \widetilde C(0,\phi)=C_0(0,\phi),\qquad
   \widetilde C(s,\phi)-C_0(s,\phi)=o(s^2)\quad(s\to0)          \tag{1}
\]
for each φ in a neighborhood of the chosen angular patch; uniform in φ is sufficient but pointwise at each fixed φ already suffices for finite banks. These are coordinates on the two genuine center surfaces, not a virtual query perturbation of the allowed locus. For example equality of all s jets through order two along s=0 for C² charts on a compact angular interval implies (1) uniformly by Taylor.

For every finite strict rectangle-bank implementation in 185, use the same actual data
\[
                   p_q=\gamma(qX)+q^2\omega
\]
and now choose actual unit-ball centers \(\widetilde C(qS,\phi)\) on the new locus. For finite S,φ, the displacement \(\delta_q=\widetilde C(qS,\phi)-C_0(qS,\phi)\) is o(q²) (when S=0 it is exactly zero). All original centers and data are uniformly bounded as q→0, so the exact physical power difference is
\[
 |\widetilde C(qS,\phi)-p_q|^2-|C_0(qS,\phi)-p_q|^2
                  =2(C_0(qS,\phi)-p_q)\cdot\delta_q+|\delta_q|^2
                  =o(q^2).
\]
Thus after dividing by q², the true limit is exactly the strict comparison already obtained in 185. Choosing q sufficiently small **after** the finite bank is fixed transfers every exact physical incidence sign, with radius identically one. Arbitrary local allowed center neighborhoods and local actual data neighborhoods persist, and strict finite replication/filler still works as in 185. In particular the existing main note49 full pointwise logarithmic order \(\Theta(\min\{N,R(1+\ln R)\})\) transfers to this second-order contact setting. This is the same dyadic-table order lower, not a claim of the complete sharp leading coefficient from main09-switch. The same view works after rescaling for any single prescribed positive radius r.

This simple stable finite-bank transfer is essential: requiring an entire open patch of the center surface to be an exact tube is not necessary. A single focal circle's transverse jet can suffice.

## 2. Explicit analytic counterexample to the persistent-open-patch necessity conjecture

Let
\[
                R(x)=1+x^3,\qquad
                \widetilde C(x,\phi)=(x,R(x)\cos\phi,R(x)\sin\phi)
\]
for |x|<1/12 and any fixed small open interval of φ, or its compact local closure. It is a real-analytic embedded surface of revolution. At x=0 it agrees through two transverse x derivatives with the exact circular cylinder center chart \(C_0(x,\phi)=(x,\cos\phi,\sin\phi)\). Difference is exactly \(x^3(0,\cos\phi,\sin\phi)\), hence (1). At fixed radius 1, the genuine ordinary center-restricted ball family therefore attains full logarithmic **order** by §1, with queries arbitrarily close to any point of this x=0 circle patch and data arbitrarily close to the origin on the old cylinder's axis. All hard centers may be chosen near the same point c(0,φ₀); that point is inside all these unit balls. No claim of fixed support or exact sharp coefficient one is needed to refute necessity of an open matched-curvature patch.

We check directly that the allowable analytic surface has **no two-dimensional open patch on which any principal curvature is identically of magnitude one**. With inward signed normal
\[
                  n=\frac{(R'(x),-\cos\phi,-\sin\phi)}
                             {\sqrt{1+R'(x)^2}},
\]
and shape operator S=−dn the meridian and angular principal curvatures are
\[
    \kappa_x=-\frac{R''(x)}{(1+R'(x)^2)^{3/2}},\qquad
    \kappa_\phi=\frac{1}{R(x)\sqrt{1+R'(x)^2}} .
\]
These follow by the first fundamental coefficients E=1+R'^2,G=R² and orthogonal second fundamental coefficients \(R''(x)V\cdot n=-R''/\sqrt{1+R'^2}\), \(-RV\cdot n=R/\sqrt{1+R'^2}\). Cross coefficients vanish, so they are genuine principal curvatures. For R=1+x³, \(\kappa_x=-6x/(1+9x^4)^{3/2}\), hence its absolute value is <1/2 on the open chart. The angular curvature is positive, equals 1 iff
\[
         (1+x^3)^2(1+9x^4)-1
          =x^3(2+9x+x^3+18x^4+9x^7)=0 .
\]
For |x|≤1/12 the bracket is strictly positive (even dropping the positive 18x⁴ term, it is at least \(2-9/12-1/12^3-9/12^7>1\)). Thus \(\kappa_\phi=1\) precisely at x=0, and neither principal curvature is −1. Reversing the signed normal changes both signs, so the focal condition of magnitude one occurs precisely along this one-dimensional focal circle, not any open two-dimensional matched patch. The curve is a genuine focal fiber of the normal offset map \(F(c)=c+n(c)\): at x=0, n=(0,−Vφ), hence F=0 for all angles.

For direct actual sign comparison without relying on the general tube statement, use the old finite straight-cylinder rectangle bank with scaled horizontal query S, site X and normal displacement \(\theta^2 W/2\) from 185. At x=qS, the center displacement from unit cylinder equals (qS)^3 V, and the actual data are \(p=(q X,q^2\theta^2 W/2)\). The old unit-cylinder power exactly equals
\[
       q^2[(S-X)^2-\theta^2 W\cdot V]+q^4\theta^4/4.
\]
The new actual unit-ball power is
\[
       q^2[(S-X)^2-\theta^2 W\cdot V]+q^4\theta^4/4
       +2q^3S^3+q^6S^6-q^5 S^3\theta^2 W\cdot V .
\]
Divide q² and let q→0: the same strict old table limit. All parameters finite before q, so strict signs simultaneous. This exact formula independently verifies (1)'s applicability in the simple analytic example.

Conclusion: the speculative necessity of an *open* matched-curvature patch proposed in 185 §5 is false. The example does not contradict 186, since its focal circle is a real locus where non-focal curvature hypothesis fails.

## 3. Smooth everywhere non-focal near-planar surface can have the full fixed-radius profile

Use packet180's proved fixed compact C∞ regular center curve carrying every finite sharp switch bank with one unit radius, arbitrarily close in any prescribed finite C^m norm to the planar short circular arc
\(\gamma_0(t)=(\sin t,1-\cos t,0)\), 0≤t≤T<π/4. Take such a curve \(\gamma(t)=(X(t),Y(t),Z(t))\) so close to baseline in C² (or in any desired larger finite C^m norm) that X'(t)>c>0 throughout. Its inverse t=t(x) on the compact x interval exists, smooth with extension to a larger interval; choose the perturbation sufficiently small so the same monotonicity holds on a slight neighborhood of the endpoints. Set
\[
                         f(x)=Z(t(x)).
\]
This is C∞, and arbitrarily small in every prescribed finite C^m norm if the initial curve perturbation was sufficiently C^m-small: for m≤2,
\[
 f'(x)=Z'(t)/X'(t),\qquad
 f''(x)=\frac{Z''(t)X'(t)-Z'(t)X''(t)}{X'(t)^3},
\]
and X' bounded below, X'' bounded near the fixed arc. Higher fixed derivatives likewise are finite polynomial/rational expressions in derivatives of X,Z with denominators powers of X', by repeatedly differentiating using \(d/dx=(1/X')d/dt\). Each expression contains a Z derivative factor, all arbitrarily small; no all-order uniform claim beyond desired finite m is necessary.

Take a fixed compact generalized cylindrical graph of centers
\[
                  \Sigma_f=\{(x,y,f(x)): x\in I,\ y\in J\},
\]
where I includes the γ x interval (with a small extension) and J is any compact interval containing all Y(t) with interior room. This is an actual embedded smooth surface with coordinate chart extending outside the compact rectangle, and it contains **the entire same curve γ**. Its principal curvatures for the upward normal are zero along the y ruling, and \(f''(x)/(1+f'(x)^2)^{3/2}\) along the x generating curve. Choose \(\|f''\|_\infty<\varepsilon<1\). Then every allowed center point is strictly non-focal for fixed radius one: both signed principal curvatures have magnitude <ε. Furthermore the surface can be made arbitrarily close to a fixed plane in any prescribed finite C^m graph norm. There is absolutely no principal curvature match ±1 anywhere. No tubular persistent or isolated focal feature is present.

Nevertheless the allowed centers include γ. For fixed radius one, every genuine bank of 180 centered on γ is also a genuine bank on Σ_f, with identical physical data and radius. Therefore the full unrestricted sharp pointwise profile and simultaneous compact critical window occur on this same fixed smooth non-focal surface; all data can still be arbitrarily near the arc circle center O. Unrestricted true 3D upper bounds apply as usual. This shows **the tameness hypothesis in 186 is essential** even under arbitrarily strong elementary smooth positive radius/curvature separation and near-planarity. It is not enough to bound derivatives to any finite order or to keep principal curvature far from ±1.

Using 181's explicit analytic-away-from-one-endpoint construction instead of the bump one, the same reparameterized graph is real analytic away from the endpoint x=0 (local real analytic inverse theorem since X'>0 there), and smooth across it; the hard behavior can again concentrate at that end. No definability is asserted: in fact if this non-focal surface were tame in the sense of 186, its proven full hard profile would contradict 186, so it cannot satisfy that assumption.

## 4. Refined conjectural boundary, clearly unproved

For compact **tame** or locally real-analytic allowable center surfaces with one radius r, a more natural candidate after the preceding two contrasts is expressed through the actual focal maps
\[
                         F_\pm(c)=c\pm r n(c)
\]
(local oriented normals; the pair is orientation-independent). These maps encode data sphere centers of tangent radius-r balls.

**Focal-fiber finiteness conjecture:** If both focal maps have finite fibers on every local chart of a fixed compact tame center surface (equivalently no positive-dimensional fiber anywhere, with uniform component count automatically available from tameness in the definable setting), then fixed-radius strong nets have sublog order. This is not proved by 186, which only treats the non-focal rank-two case. It would allow isolated rank drops and focal curves whose focal image varies along the curve, and is refutable by a genuinely analytic example with finite focal fibers yet Ω(R ln R). The matched tube in 185 and the analytic osculating focal circle in §2 both have positive-dimensional focal fibers and evade this proposed obstruction. The smooth non-tame counterexample §3 shows why the conjecture still needs a tame restriction; indeed it is nonfocal but wild. The sphere singleton-radius linear example shows a positive-dimensional fiber is not sufficient by itself, so the conjecture is only a possible necessity direction. An eventual complete criterion would need the transverse and angular geometry of contact fibers, not just their cardinality.

This is a new structural conjecture prompted by an explicit falsification of the narrower persistent-open-curvature necessity claim. It is not a disguised assertion that an unresolved inequality was proved. A proof/refutation would sharply connect singular focal-map geometry with extremal strong-net behavior. No original all-k C1/window or C2 result is claimed.

## 5. Checks and provenance

Main note49 provides the old dual dyadic rectangle table order; 185 proves the actual tube transfer; 180/181 provide the wild curve complete leading profile. Here new contributions are the analytic osculating-circle transfer and explicit curvature counterexample, and the smooth everywhere non-focal center-surface separation. Native exact rational controls verify an actual analytic revolution surface's radius-one physical trace powers with the perturbation x³ and x⁴ at all finite table queries, the explicit focal curvature sign conditions, and the uniform error after scaling. The smooth graph extension uses the analytic inverse/chain rule proof above and the already frozen exact finite center-bank controls in 180; it does not rely on samples of a hypothetical constructed curve.
