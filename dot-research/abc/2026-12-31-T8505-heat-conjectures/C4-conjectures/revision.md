# Revised conjecture program: saturation, scale births and signed directions

This is a successor to c4_shape_spectroscopy_conjectures_20261231.md. Preserve the earlier file as an honest historical conjecture list. Several statements are now proved in substantial subclasses and others refuted. Only the explicitly numbered new conjectures below are speculative.

## Proven / refuted since the earlier conjecture list

* Pure unsaturated convolution pressure for pair palettes is now proved for full-support quasi-Bernoulli ordinary integer-base digit laws **including carries**, and for arbitrary positive weighted iid digit alphabets prior to that extension. It is decisively false as a universal invariant of all nonatomic or even Frostman measures: two separated Bernoulli Cantor components with unequal mass dimensions yield unsaturated pressure-root exponent 2 but true palette exponent \(1.6847569549\ldots\); the discrepancy in a family can approach \(2-6/5\).
* In place of that false universality, the **saturated** geometric single-scale spectrum now determines the exponent for every positive-Frostman circle measure, with mean bounded between its supremum baseline and that quantity times \(O(\log n)\); see c4_geometric_occupancy_spectrum_final. This needs no stationary law or dimension limit.
* The Frostman hypothesis cannot simply be discarded: a fixed absolutely continuous measure with extreme stages has actual exponent at least \(5/3\) on a subsequence but its greatest single-scale spectrum exponent at most \(4/3\); see c4_non_frostman_scale_counterexample_final.
* Taking an antichain of enlarged **bare** active-neighborhood sum windows at every scale is also insufficient, even allowing usual shifted grids: deterministic comb stocks separate \(n^{3/2}\) true cost from \(O(n\log n)\) baseline+antichain, and an independent fixed absolutely continuous iid comb-stage construction separates \(n^{5/4-o(1)}\) true cost from \(n^{6/5+o(1)}\) baseline+bare-antichain. These are separate counterexamples, not the same as the supremum obstruction.
* A genuinely scale-free **birth-marked** upper and per-scale lower exist universally for all nonatomic circle measures: each point has one actual maximum-neighbor-gap birth scale, both neighbors lie within the local three-bin block at that scale, and the expected palette is upper-bounded by the sum of birth-active occupancy scores over all scales (finite even for extremely slow local mass decay). Equality and cross-scale compression of this score are still open.
* All-trace pressure (former C2) is proved for arbitrary positive binary iid digit probabilities without carries; the uniform binary exponent is 2.8401154508 and concentration drives it to 4. For general no-carry alphabets there is a distinct-cell pressure lower and maximum-five-partition pressure upper, with overlapping four-cell representations handled by conditional entropy. Dominance of the one-one-one-one partition is open.
* The earlier mixture C4 exponent prediction with threshold \(1/5\) is **falsified** by a genuinely hybrid boundary-neighbor + interior-mid-chord guard. The corrected circle/disk mixture threshold \(2/5\) is now proved, including sharp logarithmic factor below and at the new transition; see the three successive sparse-contamination packages.
* The convex/nonconvex analytic curve conjecture C3 is still a conjectural matching classification outside the proved positively curved convex theorem and transverse-visibility lower.

## N1. A joint-mass representation spectrum is the thermodynamic invariant

For a general positive-Frostman circle measure use regular angular mesh \(B^{-1}\), probabilities \(m_i(B)\), and independently chosen bin-pair labels. For positive mass bins define \(x_i=-\log m_i/\log B\). For a residue s and mass exponents \(x,y\), let \(R_B(s;x,y,\delta)\) count unordered distinct-bin representations \(i+j=s\) with \(x_i\in[x,x+\delta],x_j\in[y,y+\delta]\) (treat the pair types symmetrically). Define an **additive multifractal representation spectrum** by the number of residues with \(R_B\) of order \(B^r\),
\[
 f_\mu(x,y,r)=\lim_{\delta\downarrow0}\lim_{B\to\infty}
  \frac{\log\#\{s:B^{r-\delta}\le R_B(s;x,y,\delta)
                             \le B^{r+\delta}\}}{\log B},
\]
where supporting hypotheses and limsup/liminf versions may be needed. For \(n=B^\lambda\), the candidate occupancy exponent is
\[
 \Psi_\mu(\lambda)=
 \sup_{x,y,r}\{f_\mu(x,y,r)+
       \min(0,r+3\min(0,\lambda-x)+3\min(0,\lambda-y))\}.
 \tag{*}
\]
The natural shape exponent would be \(\max(1,\sup_{\lambda>0}\Psi_\mu(\lambda)/\lambda)\).

Conjecture: for large families of statistically self-similar measures, including overlapping self-similar measures with nontrivial Fourier/additive structure and mixtures of Gibbs components, this representation spectrum admits a thermodynamic formalism (a joint-mass pressure or entropy variational principle) whose clipped transform (*) determines the shape exponent; when the spectrum does not converge, a pair of upper/lower variational objects governs exponent oscillations. The exact Frostman saturated-occupancy theorem makes (*) a justified candidate if a sufficiently strong joint large-deviation spectrum exists, but the existence, uniformity over scales and thermodynamic structure are not established in this breadth.

Why ambitious: this would connect actual geometric selector complexity to a **three-variable joint spectrum** measuring masses of both summands and additive representation entropy, not to ordinary multifractal dimensions, classical additive energy, or one convolution pressure. It would detect mixtures with highly unequal saturation scales: the explicit pressure counterexample has one component already saturated while the other is still sparse. A decisive counterexample to the formalism would reveal that missing cross-type dependence or scale oscillations defeats even this mass-aware entropy description.

## N2. Directionally decorated birth packing is the scale-free replacement

Let \(P\) be any finite distinct circular stock. For point p write \(V_p=(p-\ell_p,p+r_p)\) in a local lift, where \(\ell_p,r_p>0\) are the respective half immediate-neighbor gaps. For every nonadjacent pair define a **dominant-side window** \(J_{pq}\) as follows. Let \(g=\max(\ell_p,r_p,\ell_q,r_q)\). If the maximum is a left half-gap, take the one-sided open interval \((p+q-g,p+q)\); if it is a right half-gap take \((p+q,p+q+g)\), modulo a turn. Resolve ties by a fixed rule, or consider both valid choices. This is a signed birth decoration using just the largest of the four real half-gaps and its side, not the full interval \(V_p+V_q\). It is always contained in the actual feasible doubled-axis interval and has at least one quarter of its length. Let \(\nu_{\rm dir}(P)\) be the greatest size of a disjoint open \(J\)-window packing.

Conjecture (deterministic strong form): for every \(\epsilon>0\), uniformly over all sufficiently large finite distinct circular stocks,
\[
 \nu_{\rm dir}(P)\le n^\epsilon\big(n+E(P)\big).
\]
Since stabbing all J-windows suffices to hit all true allowed intervals, the reverse inequality up to constants holds by circular interval-piercing/packing duality. Thus this would give a scale-free near-equivalence with a **signed birth antichain**, a drastic simplification of the four-endpoint actual angle intervals. There may even be a universal linear-gap bound \(O(n+E)\), but the near-exponent statement is the actual conjecture here.

Why this is genuinely difficult: an arbitrary family of intervals can all contain a common point while their chosen dominant-side subintervals are mutually disjoint over immensely separated scales. Any proof must derive a special property of the source cyclic Voronoi partition and the availability of *all* cross-pair demands, rather than invoke elementary interval covering. The prior comb counterexamples do not refute this conjecture: their allowed windows occupy disjoint asymmetric annuli, and the dominant half-gap window retains those displacements. Bare active-neighborhood windows, by contrast, all touch the core-sum and lose the displacement.

A direct probabilistic version could use subbin quantization of signed birth windows and marked Poisson occupancy, but the deterministic conjecture is deliberately stronger and testable on adversarial finite rational angle stocks. A counterexample would show that the whole four-endpoint asymmetry, not even a dominant marked side alone, is indispensable.

## N3. Minimal sufficient stochastic scale information

The universal birth theorem gives a rigorous expected upper \(\sum_k B_k(2n)\) with no Frostman bound and only a per-scale \(\sup_k B_k(n/2)\) lower. The earlier counterexamples show both a blind supremum and an enlarged-window antichain can lose polynomially much. Conjecture: there is a *universal finite-depth stochastic compression* of the directional birth spectrum, using local Poisson marks (birth side, relative point offset and gap width) plus additive sum residue, whose expected active-antichain capacity gives \(E(P_n)\) up to \(n^{o(1)}\) for every nonatomic circle law, even with arbitrarily slow maximal-cylinder decay.

The intended invariant may use several shifted hierarchical meshes and actual local point/adjacent half-gap data, but must not simply reconstruct the exact all-pair Voronoi intervals and call their known stabbing optimum a new theorem. A meaningful form should use finite local marks per scale and a representation-pressure/packing computation, and should be stable under shifts and constant-factor changes in Poisson intensity. The deterministic N2 principle is a concrete candidate of sufficient signed geometric information; N1 is a concrete candidate of sufficient stochastic mass information when scales can be truncated. Combining either with a chain-compressed birth law is a deep separate goal, not a claimed consequence of current proofs.