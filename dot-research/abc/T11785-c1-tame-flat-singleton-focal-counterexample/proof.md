# C1: a tame nonanalytic flat focal counterexample — full sharp fixed-radius profile with only singleton positive focal fibers

This is a deliberate falsification of the **general tame C∞** finite-focal-fiber conjecture of 187 and the corresponding tame generalization of the great-circle necessity conjecture in 197. It leaves their strictly real-analytic versions open. It uses a fixed genuine center surface definable in the usual non-polynomially-bounded o-minimal structure of restricted analytic functions and exponentiation, not arbitrary wild smooth oscillations. The center surface is everywhere analytic away from one focal line and has a true flat perturbation there. All balls have exactly the same physical radius. This demonstrates a sharp limitation of the earlier tame/nonfocal and focal-fiber discussion.

## 1. Statement and the actual geometry

Take radius one, and write \(V(\phi)=(\cos\phi,\sin\phi)\). On a sufficiently small fixed compact angular interval around 0 define
\[
        \delta(\phi)=
          \begin{cases}
              \exp(-1/\phi²),&\phi\ne0,\\
              0,&\phi=0 ,
          \end{cases}
        \qquad
        C(x,\phi)=(x,(1+\delta(\phi))V(\phi)).                      \tag{1}
\]
Use any sufficiently small compact x interval containing 0 in its interior. This is a genuine regular embedded generalized cylindrical surface, extending smoothly on an open chart, analytic for φ away from 0, and definable in the o-minimal expansion \(\mathbb R_{\mathrm{an},\exp}\). The latter standard theorem is due to van den Dries, Macintyre and Marker, "The elementary theory of restricted analytic fields with exponentiation", Annals of Mathematics 140 (1994), 183–205, doi:10.2307/2118545; only its o-minimality is used. Restricted sin/cos on a compact interval and exp are definable, and (1) is a piecewise composition of these. This is **not** a polynomially bounded structure; the flat function is essential.

After shrinking the angular interval if needed:

- its positive PSD-singular focal contacts are precisely the line φ=0 (x variable), of rank one with positive transverse stiffness; their actual focal image is the corresponding x-axis segment;
- every positive focal fiber is a singleton, and neither of the two signed focal maps has a positive-dimensional fiber anywhere on the compact chart;
- nevertheless for one fixed radius exactly 1 and centers on this one fixed surface, all data in any prescribed neighborhood of 0 and actual centers in any prescribed surface neighborhood of C(0,0), the complete unrestricted b=1 sharp pointwise profile
\[
                          (1+o(1))N(1-e^{-\ln R/k})
\]
holds as R=N/k→∞, including the existing compact positive critical k/ln R simultaneous common-stock window.

There is no actual great-circle positive focal arc. Thus finiteness of focal fibers or absence of great-circle fibers is **not** a sufficient sublog criterion for general tame C∞ center surfaces. The strictly real-analytic setting and possibly suitable polynomially bounded/quasianalytic tame classes remain different and are not refuted by (1). No universal C1 common-all-threshold stock or C2 bit theorem claimed.

## 2. Focal fiber analysis, explicitly excluding hidden arcs

Let \(\zeta(\phi)=(1+\delta(\phi))V(\phi)\) be the planar generating curve. Its derivative never vanishes because the positive radial value times V′ is an orthogonal derivative component of length at least one. Its smooth inward unit normal n(φ) near 0 is chosen with n(0)=−V(0). For the extruded surface the actual inward normal is (0,n(φ)), independent of x. Its two principal curvatures are zero along x-rulings and the signed planar curvature κ(φ) of ζ along its other principal direction, by direct product first/second fundamental forms. At 0 all derivatives of δ vanish, so ζ has unit-circle jets, in particular κ(0)=1; by continuity shrink the angular chart so κ>0 throughout. Therefore the opposite normal cannot have a radius-one focal curvature anywhere.

For the inward focal map,
\[
                            F_+(x,\phi)=(x,\zeta(\phi)+n(\phi)).
\]
The derivative of the planar offset ζ+n is \((1-\kappa(\phi))\zeta'(\phi)\), using planar curvature and signed inward normal. Its zero derivative condition is precisely κ=1. On φ>0 and φ<0 separately κ is real analytic. If κ≡1 on any open subinterval of either side, analyticity makes it identically one on that whole connected side in the chart. Then ζ+n is constant there. Letting φ→0 from that side gives ζ(0)+n(0)=0 from the identical circle jets; thus ζ+n=0 everywhere on that side. Since n is unit this would imply \(|\zeta|=1\), contradicting δ(φ)>0 for all φ≠0. No interval of κ=1 is therefore present. The set \(\{\phi:\kappa(\phi)=1\}\) is definable because curvature uses derivatives of definable smooth chart functions. A one-dimensional definable set is a finite union of intervals and points, so there are only finitely many such values in the fixed chart. Shrink to a positive interval about 0 avoiding all the others. Consequently exactly φ=0 is focal, with actual image F_+(x,0)=(x,0,0). The other principal curvature is 0, so the tangent power Hessian has the required rank one positive transversal direction there.

Every fiber of F_+ keeps its actual x coordinate fixed. If the remaining planar preimage in φ were infinite, definability would give an interval in that preimage. Its offset derivative would vanish throughout, forcing κ=1 on an interval, already excluded. Thus every fiber is finite; in particular on the positive PSD-singular contact set its fibers are singletons. For opposite normal map \(F_-(x,\phi)=(x,\zeta(\phi)-n(\phi))\) the offset derivative is \((1+\kappa)\zeta'\ne0\). It likewise has no constant subinterval, and definability implies finite fibers. There is no positive-dimensional focal fiber hidden at chart endpoints, because the chart and these derivative statements extend across them. This establishes the exact geometric exclusion, not merely no open matched-curvature patch.

## 3. Small angular contraction of the reciprocal switch bank on a true reference cylinder

Use the finite switch-bank reciprocal coding of 199, which gave the full sharp main09 profile on every positive great-circle focal arc. We will realize these same strict bank signs on (1) **without** any such fiber. The reference geometry solely for the error analysis is the exact unit cylinder \(\bar C(x,\phi)=(x,V(\phi))\), whose common focal x=0 circle is familiar. We will choose actual centers on (1), not on the reference cylinder.

Fix any finite Chapter 9 b=1 switch bank (radices, table, groups and chosen labels) required by the existing main theorem. The source is Astrmira/geometric-algorithms-and-complexity, main paper/geometric-transversals/chapters/09-switch.tex, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, thm:profile, lem:switch, sec:intervalgeom and sec:switch-groups. As in 199 define finite integer address quantities
\[
            A_z=3^z,\quad B_1=1,\quad B_{i+1}=16A_{m_i-1} B_i,\quad
 H_h=1+\sum_i A_{h_i}B_i .
\]
Let H_* be their finite maximum over all relevant addresses (including queries/fillers). No dependence on the later geometric scale is hidden in these integers. For a large integer M let \(\epsilon=M^{-1}\), choose the coding base
\[
                      C_0=M^4=\epsilon^{-4},
      \quad w_h=C_0^{-4H_h},\quad
                     T(v)=\sum_i C_0^{-3A_{v_i}B_i}.
\]
Keep fixed small rational distinct group offsets \(b_j\) in the angular parameter, and choose data/output arguments y=b_j+T(v(h)), s=b_{\mathrm{selected}}+T(t) as in main. For all sufficiently large M these lie in |y|,|s|≤1/8. We now use the strongly **contracted** actual unit-circle vectors
\[
            W_y=\frac{(1-\epsilon² y²,\,2\epsilon y)}
                           {1+\epsilon² y²},\qquad
            W_s=\frac{(1-\epsilon² s²,\,2\epsilon s)}
                           {1+\epsilon² s²}.
\]
The true angular coordinate \(\phi_s=2\arctan(\epsilon s)\) satisfies \(|\phi_s|\le\epsilon\). Thus all chosen query sectors shrink to the unique actual matched angular point 0.

Use the reciprocal longitudinal code
\[
              X_h=1/w_h,\qquad S_a=L/w_a,\qquad
                        \omega_h=(X_h²/2)W_y
\]
for fixed L>4, e.g. 8. As in 199, the reference-cylinder true normalized power limit, divided by X_h², is
\[
                   f=(S_a/X_h)^2-2(S_a/X_h)+1-W_y\cdot W_s .
                                                                    \tag{2}
\]
The extra angular contraction contributes a visible ε² factor:
\[
        1-W_y\cdot W_s=
             \frac{2\epsilon²(y-s)^2}
                    {(1+\epsilon² y²)(1+\epsilon² s²)}.
\]
We must check that this factor does not change the switch signs as M increases. If h≤a, the horizontal ratio S_a/X_h≥L>4 and (2) is strictly positive. If h>a, put Δ=H_h−H_a≥1; the threshold for angular inclusion is between x and 2x, \(x=L C_0^{-4\Delta}\). For matching group and unequal output, with E at first differing output digit as in main, the angular term is within fixed factors of \(\epsilon² C_0^{-6E}=C_0^{-6E-1/2}\). Main's criterion 3E>2Δ is equivalent to \(6E-4\Delta>0\); this is a nonzero **even integer** by the original level comparisons, so adding +1/2 cannot change its sign. Hence for sufficiently large M all strict intended signs are preserved with the contracted angles too. Equal outputs still give zero angular term and strict inclusion. Different groups have fixed angular-parameter separation before contraction, so their angle term ≥c ε²=c C_0^{-1/2}, dominating the maximum horizontal include threshold \(O(C_0^{-4})\); these are strictly excluded. A same finite choice of large M handles all queries and labels.

We also have a quantitative margin: for this fixed finite bank, after M sufficiently large, every |f| in (2) is at least \(c_1 C_0^{-4H_*}\) with fixed c₁>0. Indeed for h>a the angular term is either zero or vanishingly smaller than the horizontal threshold in the include case, or larger by a factor tending to infinity in the exclude case. The margin is then ≥constant x≥constant C_0^{-4H_*}. For h≤a the horizontal expression is positive with fixed lower bound. These comparisons include all group exclusions and equal outputs and do not require approximating a nearly zero sign. This is why the base grew only as a **fixed polynomial** of the reciprocal angular contraction.

## 4. Actual true physical powers and flat geometric perturbation

Choose the longitudinal physical scale
\[
                             q=C_0^{-20H_*}.
\]
The actual data are \(p=(qX,q² X² W_y/2)\). The reference cylinder query center is \(\bar c=(qS,W_s)\). Every quantity is genuinely finite, and \(qX,qS\to0\) as M→∞ (S≤L C_0^{4H_*}). A direct *exact* ordinary unit-ball power calculation gives
\[
           |\bar c-p|²-1
                       = q² X² f+\frac14 q^4 X^4.                 \tag{3}
\]
In normalized power divided by q², the error term \(q² X^4/4\le C_0^{-24H_*}/4\) is negligible compared to the finite bank lower margin \(c_1 X² C_0^{-4H_*}\) (indeed X≥1). For all sufficiently large M the ideal reference powers are therefore strict with all intended signs, and absolute physical power margins at least
\[
                              c_2 C_0^{-44H_*}
\]
for some c₂>0 independent of M in this fixed bank. The q² multiplies the normalized margin, and \(X²\ge1\); choosing a smaller c₂ harmlessly absorbs the residual. Larger H_* if needed handles finite filler parameters also.

Now use the **actual** allowed center on (1),
\[
                      c=(qS,(1+\delta(\phi_s))W_s).
\]
Every tested ball radius is still exactly one and the site p is unchanged. Its difference from the reference center is \(\delta(\phi_s) W_s\) in the normal plane. For sufficiently large M both ideal centers and sites are uniformly bounded (sites in fact approach 0). The exact actual power difference satisfies
\[
 \big|\,|c-p|²-|\bar c-p|²\,\big|
        \le 2|\bar c-p|\,\delta(\phi_s)+\delta(\phi_s)^2
        \le C_1 \delta(\phi_s)
        \le C_1\exp(-M²),
\]
using |\phi_s|≤1/M; at φ_s=0 the error is exactly zero. The last bound decays faster than every inverse power of M. Since \(C_0^{-44H_*}=M^{-176H_*}\) and the finite bank's H_* is fixed before M grows, this actual power error is eventually strictly smaller than every ideal sign margin. Consequently all finite switch signs are preserved on the **same fixed tame nonanalytic non-tube surface** (1). The proof neither samples a virtual point on the cylinder nor makes any approximate-radius query: the reference only controls the true physical powers of the allowed centers. This shows exactly why flatness bypasses the earlier finite-order angular obstruction.

All true centers tend to C(0,0), and actual sites tend to the focal origin, so the arbitrarily small data and center neighborhoods required in §1 are respected. Distinct input addresses and group vectors give distinct actual sites, as in 199. Fillers may use negative X (then (2) is strictly positive); choose all finite fillers before increasing M, and allow actual strict replication of labels by sufficiently small physical perturbations after the bank. These operations preserve strict radii and centers, and remain within desired neighborhoods.

The entire finite b=1 bank class is therefore available on (1); the old main sharp Chapter 9 pointwise leading and compact simultaneous critical-window construction transfers exactly as in 199. No new switch combinatorial estimate is asserted. The free ordinary 3D ball upper still applies, finishing the claimed full sharp profile.

## 5. What conjecture is refuted and what remains

The counterexample has *only singleton positive focal fibers*, so it directly refutes the earlier finite-fiber and great-circle-arc necessary conditions if asserted for **all smooth tame center surfaces**. Its focal locus is nonempty, hence it does not contradict the genuine strict nonfocal/tame upper of 186 or signed upper of 191. Its hard physical data stocks migrate towards the focal image while changing with the bank, hence the arbitrary fixed-law sublog theorem 193–195 still applies. It is also not an example of a wild nontame center curve: the flat radial function is definable in the standard tame \(\mathbb R_{\mathrm{an},\exp}\) structure. This is the precise feature that makes the earlier finite-fiber conjecture too broad in the definable category.

The strictly analytic (or perhaps appropriately quasianalytic/polynomially bounded tame) versions remain open. Nonzero definable flatness is unavailable in polynomially bounded o-minimal structures: if a definable one-variable positive function is flat at 0, then its reciprocal evaluated at 1/t grows faster than every polynomial as t→∞, contradicting polynomial boundedness. This elementary observation identifies a meaningful regularity boundary in the new counter-mechanism. Here the explicit flat error scales faster than every polynomial in the angular contraction, exactly what earlier finite-order attempts at isolated focal contacts could not guarantee. It does not prove the corresponding conjectures for analytic or polynomially bounded structures; there may be entirely different lower constructions there.

Packet199's positive great-circle sufficient condition remains a theorem (indeed gives sharp profile without any flatness hypothesis when such a fiber exists); this example shows that it is not a necessary condition across the whole tame C∞ category. The natural further question is whether **finite focal contact order** or stronger notions of quantitative tangent nonflatness can replace simple tame fiber finiteness in an analytic obstruction.

Native control: exact rational contracted-angle switch signs on the reference cylinder, with exact data/center coordinates and actual fixed-radius powers. For the nonrational δ perturbation, certify all actual signs by a rigorous rationally checkable **power error versus margin** inequality: |δ|≤exp(−M²)<2^{-M²}; ideal physical power is an exact nonzero integer numerator over the product of rational denominators squared, so its absolute value exceeds 2^{-B}, where B is the denominator bit length; compare M²>B+4 and the bounded norm error estimate above. This certifies the signs of the actual analytic-plus-flat centers without numerical approximation of an exponentially tiny real. The curvature/fiber proof is independent analytical geometry.
