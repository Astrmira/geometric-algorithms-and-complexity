# No earlier contractibility for finite-negative sphere VR and for all powers on the Euclidean circle

Status: analytic result plus explicitly unproved bold conjecture, root reviewed. Uses equivariant topology to turn the spectral terminal classification into a genuine global obstruction before uniform energy. No homology group numerical prediction outside stated scopes.

## 1. Exact theorem

For unit sphere S^(k−1), k≥2, Euclidean chordal metric and any finite p_*>0 with α=p_*/2, let A₀ be uniform p-energy, Q centered harmonic moment quadratic. Consider VR_p strict E<h and closed E≤h, either finite or completed probability measure versions.

(A) If the number of negative harmonic modes is finite (α integer, or α noninteger with floor α odd), then at EVERY scale h with 0<h<A₀ the space is NOT contractible, for both strict and closed conventions. The same holds strict h=A₀, and for finite-closed exact h=A₀ with α noninteger odd floor (terminal sphere theorem). Combined with earlier final phase contraction, uniform energy is therefore the exact first possible contractibility boundary in these cases.

(B) For the Euclidean circle k=2, for EVERY finite p_*>0, EVERY 0<h<A₀ gives noncontractible VR_p in both measure variants and strict/closed conventions. For infinite negative spectrum (noninteger α even floor), STRICT h=A₀ is contractible by previously proven terminal theorem, so this identifies exact first contractible scale (including equality) on circle for ALL p. For finite negative cases endpoints as above. This is global noncontractibility, not a full homotopy classification or a claim connectivity monotone.

These results concern metric VR, not Čech_p, abstract VR, or geodesic circle. Use earlier harmonic expansions:
 T16120
 T16155

## 2. Elementary equivariant cohomological obstruction

Lemma: let G=C_q cyclic group of prime order q, acting continuously on nonempty Hausdorff space Y. If an equivariant map Y→S(W) exists where W is finite-dimensional real G-representation and action on its unit sphere is free, then Y is not contractible.

Proof use standard homotopy quotient EG×_G Y→BG, associated locally trivial fiber bundle with fiber Y over universal principal numerable G-bundle. If Y contractible, pullback H*(BG;F_q)→H*(EG×_G Y;F_q) is an isomorphism by Serre spectral sequence for contractible fiber (or the standard associated bundle homotopy argument; no CW assumption on Y needed for ordinary Serre fibration of locally trivial bundle over CW base). The same for EG×_G S(W)→S(W)/G has contractible EG fiber because G action on sphere free, so its H* equals that of finite-dimensional compact manifold S(W)/G (or if S⁰ finite discrete similarly). Thus H^j_G(S(W);F_q)=0 for j≥dim W. Equivariant map gives a commuting diagram of projections to BG, so the base cohomology pullback for Y factors through H^j_G(S(W);F_q)=0 in sufficiently high degree. This contradicts H^j(BC_q;F_q) nonzero in arbitrarily high degrees (classic cyclic group cohomology: q=2 polynomial degree1; odd prime polynomial degree2 tensor exterior degree1). Hence Y not contractible. No abstract simplicial realization or finite dimensionality of Y is assumed.

The same obstruction may be viewed as finite-dimensional free representation sphere forbidding an equivariant map from a contractible free G-space; here existence of map itself implies Y action free, since target free. Standard Borel construction proof given to avoid mistaking nonexistence of fixed point alone for obstruction (infinite E G is free and contractible).

## 3. Finite negative spectrum: antipodal action

Write harmonic energy E=A₀−||z_-||²+||z_+||² where negative degrees are precisely odd l≤L, finite-dimensional H_-. This was proved by Rodrigues sign in preceding even/non-even packets. For any admitted μ at h<A₀ we have z_-(μ)≠0. Thus
          μ ↦ z_-(μ)/||z_-(μ)||
is a continuous map to finite-dimensional unit sphere S(H_-). Antipodal map x→−x on original sphere acts on degree-l harmonic by (−1)^l, so sends every negative coordinate to its negative. Therefore the direction map is equivariant for C₂ with antipodal free action on target. Applying lemma gives noncontractibility for all h<A₀, strict or closed, finite or completed. At strict h=A₀ also negative norm nonzero, same argument. At closed exact h=A₀ finite-support non-even case, zero moment would require uniform nonatomic measure (all nonconstant harmonics present nonzero coefficients), impossible; thus if Q≤0 then negative norm nonzero and same argument, agreeing with previous explicit sphere. For integer α finite design exists and closed exact h=A₀ contractible, so no contradictory assertion. Completed at closed equality also contracts by uniform.

## 4. All powers on circle: prime rotations and finite Fourier truncation

For k=2 circle, each nonconstant real harmonic H_l (l≥1) is a two-dimensional real representation under rotations, identified with coefficient of complex Fourier character e^{i l θ}. At ANY fixed scale h<A₀ put δ=A₀−h>0. The energy gap of every admitted μ forces
          ||z_-(μ)||² ≥ δ
(strict >δ in strict case), since positive part≥0. By absolute uniform convergence established in prior packets, the total weighted squared norm of moment tail l≥N is uniformly bounded by
          B_N=Σ_(l≥N) |a_l| dim H_l →0.
Indeed each block moment norm²≤|a_l| dim H_l by Jensen and addition constant norm, uniformly in probability. Choose prime N sufficiently large so B_N<δ. It follows truncated negative vector from degrees 1≤l<N is nonzero in every admitted μ. Normalize it to define a continuous direction map into S(W), where W=direct sum of negative Fourier representations of degrees l<N. Nonempty W since l=1 negative.

Let G=C_N act by rotation angle2π/N on original circle and on measures by pushforward. Energy invariant, and truncated direction map equivariant because harmonic coefficients transform as rotation by multiple l of angle (depending sign convention conjugate rotation, irrelevant). Every nontrivial element of prime C_N acts without nonzero fixed vector on W: for each 1≤l<N and group element j=1,...,N−1, complex character exp(2π i lj/N)≠1. Thus action on unit sphere S(W) free. By §2 VR space cannot be contractible below A₀. This works with all probability measures or finite supports, strict and closed. The required N varies with scale, no global fixed prime assumption.

If spectrum infinite-negative, previous theorem says strict at uniform A₀ contractible (and closed completed/finite there too). For finite-negative cases strict uniform retains finite sphere, closed and above according to exact endpoint convention. This proves earliest contractibility boundary on circle regardless p.

The same strategy would extend to other compact homogeneous spaces admitting arbitrarily high-order finite symmetries with no fixed vectors in any finite growing subset of negative modes. For spheres of dimension>1 with infinitely many negative degrees, naive cyclic groups have invariant even harmonics, so we do NOT assert this generalization unconditionally.

## 5. Bold conjecture: unbounded topological escalation toward the infinite-negative uniform threshold

This is explicitly UNPROVED, a separate conjecture rather than relabeling a technical gap. Let p_*=2α with α not integer and even floor (e.g. p_*∈(0,2), (4,6), (8,10),...), for Euclidean chordal round sphere S^(k−1), k≥2. Then squared-distance power kernel has infinitely many negative harmonic directions. We have proved exact contraction at uniform scale h=A₀=E(ω), and for circle noncontractibility at every smaller h; for finite-negative neighboring p intervals terminal finite-dimensional sphere instead.

**Conjecture (infinite negative spectral signature forces unbounded topological escalation):**
For every integer q≥0, there is ε_q>0 such that every strict metric VR_p sphere thickening with energy threshold h in (A₀−ε_q,A₀) is q-connected, but no such thickening is contractible; in fact there are infinitely many distinct ordinary homotopy types as h increases to A₀, with first nonzero homotopical dimension tending to infinity. This holds for both finite-support and completed models (their strict inclusion expected equivalence here). The final strict scale A₀ contracts as the limit of these escalating phases, in contrast to the finite-index adjacent regimes with a fixed terminal sphere. We do not demand that intermediate phases all be wedges or single spheres, or that connectivity globally monotone for all smaller radii.

Why it matters: this would give a spectral-index principle for the existence of infinitely many topological phases, depending on analytic regularity and sign of kernel eigenvalues, not merely on the sphere radius or diameter. It would explain why the p=∞ circle's infinitely many odd spheres can already have analogues for finite p in certain parity intervals, while neighboring p intervals have finite terminal harmonic index. It predicts a striking qualitative transition in topology as p passes even integers, implicating harmonic analysis, optimal transport metric thickenings, homotopy connectivity and persistence stability. It is easy to refute if one finds a single infinite-negative sphere VR that becomes contractible below A₀, or an infinite sequence h↑A₀ with bounded connectivity, yet current tools do not force either possibility. Circle exact subthreshold noncontractibility is consistent but does not prove unbounded connectivity. In general dimension even that subthreshold statement unresolved beyond scopes above; contractibility of direct union and compact nullhomotopies do NOT by themselves imply uniform high connectivity of each near-terminal phase.

This conjecture is intended as an ambitious structural direction; no manufactured numerical evidence, no claim of a route sufficient for proof. It addresses a particularly deep part of Adams et al's 2024 Q5 connectivity question without pretending their whole question is closed.