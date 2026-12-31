# Bold conjectures after the diffuse-doubling theorem: atomic scenery and stationary anisotropy

These are **discovery-track conjectures**, deliberately independent of the proof-track packets. Neither is a known theorem or an inference justified by finite controls. They are not merely names for the unresolved C1/C2 inequalities.

## Definitions and normalization (both conjectures)

For a compact probability μ in Euclidean space let H(μ,R) be the minimum number of actual support points hitting every ordinary open Euclidean ball of μ-mass ≥1/R. For one infinite iid sequence from μ and its N-label prefix P_N, let τ_k(P_N) be the smallest number of actual labels meeting every ordinary open ball with at least k labels. For coincident labels use the usual labeled range space convention (choosing one point meets an ordinary range containing that position). Define the natural-log leading coefficients
\[
 h(\mu)=\limsup_{R\to\infty}\frac{H(\mu,R)}{R\ln R},\qquad
 h_{\rm iid}(\mu)=\lim_{M\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N:\ N/k\ge M}
 \frac{\tau_k(P_N)}{(N/k)\ln(N/k)} .
\]
In the empirical definition take M>1; for sufficiently large N the maximum is nonempty. It is the directed limsup over all integer threshold/prefix pairs with N→∞ and R=N/k→∞, not a fixed polynomial ratio or a chosen subsequence. The reference normalization for Conjecture A is R³, where the leading universal upper coefficient for these ordinary balls is the known 1 (main 09-switch.tex thm:profile, b=1). Conjecture B below is stated in any fixed d≥3 with the same unscaled R lnR denominator and predicts zero, not a dimension-independent positive universal coefficient. In dimensions one and two the ordinary ball hierarchy already has separate linear-net theorems.

## A. Scenery atomicity as a leading-log budget (sharp conjecture in ordinary spatial R³)

For a compact probability μ and support point x, let \(\mu_{x,t}\) be its normalized restriction to the actual ball \(B(x,e^{-t})\), translated and rescaled to the closed unit ball, viewed as a probability on that compact ball. Fix a continuous decreasing cutoff ψ on [0,∞) equal to 1 up to 1 and to 0 at and beyond 2. For a probability ν on the unit ball define the continuous concentration observable
\[
 A_{M,\epsilon}(\nu)=
 \sup_{z_1,\ldots,z_M\in\overline B(0,1)}
 \int \max_{i\le M}\psi(|u-z_i|/\epsilon)\,d\nu(u).
\]
For fixed M this tends, as ε↓0, to the sum of the largest M atom masses of ν (count missing ones as zero). This follows by compactness of optimal-center subsequences and continuity from above; taking sup over M yields total atomic mass. It is continuous at fixed M,ε for weak convergence (the relevant integrands form a compact uniformly equicontinuous family).

Define the physical-log-scale average atomicity budget
\[
 \mathcal A(\mu)=
 \sup_{M\ge1}\lim_{\epsilon\downarrow0}\limsup_{T\to\infty}
 {1\over T}\int_0^T\int A_{M,\epsilon}(\mu_{x,t})\,d\mu(x)\,dt .
\]
This is a number in [0,1], independent of an initial finite scale shift and robust to taking all finite numbers of possible atoms rather than arbitrarily privileging one dominant atom. If the measure generates a limiting scenery distribution in the usual dynamical sense, then the observable average is the expected total atomic mass under that distribution. In particular any compact Ahlfors s-regular probability with s>0 has \(\mathcal A=0\): normalized ball mass of an ε-neighborhood is uniformly O(ε^s), so each fixed M concentration observable tends uniformly to zero. More generally any limiting scenery distribution supported on nonatomic probabilities has budget zero.

**Conjecture A.** For unrestricted ordinary strong nets in R³,
\[
    h(\mu)\le\mathcal A(\mu),\qquad
    h_{\rm iid}(\mu)\le\mathcal A(\mu)\quad\text{almost surely}.
\]
The coefficient 1 is the known universal sharp finite leading coefficient (not evidence for this new inequality). The conjecture is intentionally sharp; even a universal function tending to zero with \(\mathcal A\) would be a weaker major structural discovery. One can separately ask in other dimensions whether the corresponding universal leading coefficient multiplies this budget.

Why this is natural: an ambient ball query brings only a bounded number of geometric directions at an ordinary scale. The full logarithmic factor in the known hard tables appears to exploit long intervals of "frozen address information" followed by very fine geometric distinctions. Scenery atomicity measures how often a normalized view collapses to finitely many apparently atomic masses across physical scales. It is not Hausdorff dimension, upper or lower local dimension, VC dimension, Delaunay density or input bit length. Near-volume hard laws assembled using tiny, widely separated child banks can maintain quite high lower local dimension yet still spend some physical log-scale fraction in frozen images. Conversely a stationary geometric fractal can have small dimension but no atomic frozen scenery at all. The proven diffuse-doubling linear theorem is one reason mass dimension by itself no longer looks like the right organizing variable.

Why the consequences are wide: all positive-dimensional Ahlfors regular laws, including arbitrary singular/non-diffuse curved or anisotropic supports, would have vanishing worst-ratio full-log coefficient, even though the proof-track only reached matched codimension-one regularity or doubling+diffuseness. It would give a dynamical/renormalization criterion for when actual high-dimensional geometry can create the maximal combinatorial net entropy, and would quantitatively force any positive-leading fixed hard law to occupy a positive physical-scale fraction in atom-like views. It is compatible with the current sparse sublog hard examples, which can have h=0. It is much stronger than simply saying "a positive local dimension is good" or "Ahlfors regularity probably suffices."

What would genuinely refute it: a compact law with nonatomic sceneries for almost every physical log scale (for example an explicit stationary self-affine fractal or a uniformly regular singular surface measure) carrying a positive full-log leading ball-net coefficient. Such a result would establish a qualitatively different mechanism: persistent finite-to-finite geometric complexity without any local freezing. Another informative refutation would be a law whose hard coefficient exceeds the time-average frozen fraction, indicating that the logarithmic entropy is amplified by rare contacts rather than conserved across scales. A counterexample here is not just a parameter failure; it would change the first-principles picture of the source of logarithmic hardness.

## B. Stationary anisotropy should not create arbitrary full-log entropy

Consider a stationary strongly separated self-affine construction in a fixed finite-dimensional Euclidean space R^d, d≥3: finitely many fixed affine contractions with invertible linear parts, pairwise disjoint first-level compact cylinders, and pushforward of a shift-invariant ergodic symbolic law of positive entropy with its nonzero conditional child probabilities bounded away from zero on its allowed branches. This includes ordinary positive Bernoulli weights and irreducible finite-state Markov measures as clean initial falsification classes. If symbolic support is in a proper closed invariant subshift, use its actual pushforward support. Allow condition numbers of long products to grow exponentially and allow the law to be singular in lower-dimensional tangent directions. The obvious exact separation / uniform hyperplane diffuse proof for strongly separated similarities no longer applies.

**Conjecture B.** Every such stationary self-affine law with no atomic address component has \(h(\mu)=h_{\rm iid}(\mu)=0\) (the iid claim almost surely). This is independent of the positive sharp coefficient used in A and makes sense with the same natural-log denominator in any fixed dimension. If desired, begin with diagonal or dominated-splitting Gibbs systems as a clean falsifiable family, but the proposed principle is stationarity rather than any coordinate palette.

The geometric intuition is that the Oseledec/Lyapunov filtration gives only finitely many persistent anisotropic regimes under renormalization. Each can repeatedly flatten to a lower-dimensional contact geometry, but stationarity should recycle those same regimes rather than manufacture a logarithmically growing inventory of independent query switches. The natural analogy is the difference between an ergodic transfer operator with a finite set of stable Lyapunov directions and an adversarial nonstationary tower repeatedly changing its comparison scales. The observed circle/cylinder double-log behavior and the linear theorem for friendly similarity systems suggest that secondary, non-full-log complexity may be organized by the transitions between Lyapunov groups. No specific universal loglog exponent is asserted now: that would be a premature choice rather than the underlying principle.

A constructive disproof would be equally profound: one explicit stationary self-affine strongly separated system and a fixed invariant probability achieving positive full-log ball-net coefficient would give a concrete scale-recurrent geometric hardness mechanism, unlike the current deliberately scheduled hard-bank towers. It would also give a sharply defined case in which classical dimension / Lyapunov entropy does not describe geometric range complexity. It might show that the conjectured atomic-scenery budget A is incomplete, perhaps because non-atomic elongated tangent measures support a hierarchy of contact directions.

These conjectures can stand without an immediate proof route. They involve fractal scenery distributions, entropy production and multiplicative ergodic anisotropy, rather than a marginal improvement of a remaining finite sample bound. The proof-track statements 102–105 are to remain explicitly narrower, and should not be described as verification of A or B.
