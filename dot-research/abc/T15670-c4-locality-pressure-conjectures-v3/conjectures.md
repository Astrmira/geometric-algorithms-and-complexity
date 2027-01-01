# Locality pressure conjectures v3 — moment-topology transition and uniform singular pressure

**Conjectures and theorem status are separate.** The prior SLS primary support-rate conjecture was proved. The v2 CEP conjecture claiming that the interval of critical narrow occupancies alone determines a 0/1/2 polynomial exponent has now been **refuted**, not merely left open: actual adjacent-two contraction proves Θ(η^d) for S={0,1,2,5}, contradicting its predicted exponent 1, and O(dη^d) for S={0,1,4}, contradicting its predicted exponent 2. The third-occupancy refinement is a theorem but is not yet an exact polynomial prefactor classification. The tentative universal absence of critical three-narrow runs is also refuted by S={0,1,2,3,7,8}, whose exact critical triple mean is 1/10. Preserve the historical v2 text with these explicit status changes; do not cite CEP as an active conjecture.

## SYM — Strong symmetric midpoint arity law

In the equal-weight midpoint case S={0,1}, w_0=w_1=1/2, conjecture
  Γ_d = 1/(2·3^(d−1)),   d≥2.
For d=2 this is the global conic C=1/12 because Γ_2=2C. Arity one is excluded by the exact Γ_1=1. This is much stronger than the known exponential rate log3 and bounded prefactor: it asserts the exact prefactor and the factor-three relation for every finite arity.

It predicts the literal collective organization of iid motifs: one broad direction and one isolated middle per triple on every other direction is not just sufficient but optimal. The all-arity brackets are currently
  1/2 ≤ 3^(d−1)Γ_d ≤ 6/11.
The heterogeneous equal-size example has density≥6/35>1/6, so the iid restriction cannot simply be dropped. A proof would need to account for both roles played by a common motif ensemble, not only worst arbitrary rectangles. The physically exact five-row strip 6/5 is another obstruction to the naive rectangle proof.

This conjecture deliberately excludes unequal positive weights. Fixed-d continuity as a weight tends to zero demonstrably precludes the same formula for all positive weight vectors.


## MTR — Moment-topology regularization transition (new strong conjecture)

Let \(\mathcal K\) be the space of finitely supported normalized nonnegative kernels over nonnegative integral offsets, Γ_d its unrestricted true iid moving-average sum-window coefficient, and for α≥0 let
  ||w−v||_α = Σ_(s≥0) (1+s)^α |w_s−v_s|.
Define the lower topological regularization
  L_(d,α)(w) = lim_(ε↓0) inf{Γ_d(v): v∈\mathcal K, ||v−w||_α<ε}.
The upper regularization is exactly 2^(−d) for every finite kernel, every d≥2, and all α (indeed all finite coordinate-weighted ℓ1 norms): this is a theorem supplied by arbitrary small sparse activation. For d≥3, the lower regularization is exactly 0 at all w and every 0≤α<d−2, by the uniform-positive dust mechanism. Thus the weak moment topology allows maximal local oscillation at every kernel, not merely at points with some zero entries.

**Conjecture (sharp lower-regularization phase):** for every finite kernel w and d≥3,
  L_(d,α)(w) =
    0, if 0≤α<d−2;
    Γ_d(w), if α≥d−2.
The first line is proved. The second line, including the critical endpoint, is entirely conjectural. It says moment topology of order d−2 is the exact threshold after which a kernel cannot be approached by lower-coefficient geometries, although its coefficient can still jump upward almost to the maximal possible value. Equivalently at and above the critical order the coefficient is lower semicontinuous (not continuous). The d=2 analogue suggests lower semicontinuity already under the unweighted l1 norm, but it is explicitly a further conjectural case, not an implication of the d≥3 theorem.

Why this is a potentially deep law: the proved sharp **aspect exponent d−1** says that Γ_d is the nonvanishing capacity of an essentially d-dimensional sum-combination family realized on a one-dimensional line with aspect growth k^(d−1). The proved **dust threshold d−2** emerges when one distributes an arbitrarily small positive mass across all N offsets: its least weight ε/N multiplied by the number of possible slice combinations produces the suppression scale ε N^(d−2). The exponent differs by exactly one, attributable to averaging the weight over locality taps. It is conceivable that this is a universal moment regularity principle for extremal Minkowski packing capacities, analogous in spirit to the dimension threshold of critical regularity theory: below it the ordinary local law carries no quantitative memory of the kernel, above it the original capacity survives all vanishing perturbations. The conjecture would bridge support combinatorics, infinite-dimensional topology, capacity dimension, and the sharp aspect realization theorem.

The claim is not that exact support entropy η(S) is continuous: support can change discontinuously, and the upper envelope is known maximal even in extremely strong weighted norms. Nor is the conjecture a claim that the optimizing finite geometry stays fixed. It requires a truly uniform lower construction for arbitrary vanishing perturbations with tails at arbitrary disparate scales. A counterexample would be any finite w and α≥d−2 with v_n→w in ||·||_α but liminf Γ_d(v_n)<Γ_d(w), even if the lower limit is positive. The most dangerous mechanism is a hierarchy of increasingly distant tiny dust scales which jointly suppresses packing while every single-scale dust perturbation is too small by the critical moment test. Another possibility is a logarithmic pileup at α=d−2 which makes the sharp endpoint fail even if α>d−2 works. These are concrete potential falsification routes, not assumptions smuggled into the conjecture. No proof or lower bound is presently claimed in the stronger topology.

## SC+ — Uniform singular pressure (strengthening of the original SC)

For the two-site kernel (1−λ,λ) and d≥2, the original SC conjecture remains
  lim_(d→∞) −log Γ_d((1/2)e^(−τd))/d = log(2+e^(−τ)), τ≥0.
It interpolates between the proved fixed-positive high-arity rate log3 and the endpoint log2. The actual fixed λ prefactor P_±(λ)=liminf/sup_d 3^d Γ_d(λ) is now known to diverge as λ approaches zero, with rigorous power envelope
  1/(6log2) ≤ liminf_(λ↓0) log P_-(λ)/log(1/λ)
  ≤ limsup_(λ↓0) log P_+(λ)/log(1/λ) ≤ log₂(3/2).
New true iid replicated dimer motifs remove the prior congruence restriction on m, and the joint-scale upper includes log(3−(1/2)min{τ/log2,1}); the lower remains log3−log(3/2)min{τ/log2,1}. The exact curve is still open.

**Stronger uniform conjecture:** there are absolute finite constants 0<c≤C such that simultaneously for all d≥2 and 0<λ≤1/2,
  c·[2+(2λ)^(1/d)]^(−d) ≤ Γ_d(λ) ≤ C·[2+(2λ)^(1/d)]^(−d).
It recovers SC on exponential paths λ_d=(1/2)e^(−τd) and predicts the same singular fixed-weight prefactor exponent exactly 1/3 in both envelopes:
  P_±(λ) ≍ (2λ)^(−1/3) as λ↓0.
It also matches the exact endpoint coefficient up to the same universal finite factors as λ→0 and fixed d, and the proven log3 rate at λ=1/2. The factor comparability, not equality, is intentional because the exact symmetric midpoint prefactor is an independent problem SYM. This would unite the iterated and jointly scaled limits at one quantitative pressure law rather than postulate two unrelated exponents. No uniform theorem of this strength follows from the present estimates.

A proof would identify the microscopic geometry of near-zero neighbor weights and the additive packing entropy. A refutation may occur through a different fixed-weight exponent, subexponential corrections on the joint λ_d scale diverging beyond any bounded factors, or a rigorous crossing of the original SC curve. The existing actual lower prefactor construction (rare-active Poisson) and upper (start higher arity with arbitrary-partition capacity then padded recurrence) leave ample space around 1/3. The intuition leading to 2+e^(−τ) is the capacity of m dimer choices per 2m+1 sites under the genuine collision threshold log m<τ, not an existing continuous-motif theorem.

Importantly this uniform conjecture is only for two consecutive taps. The general-support analogue based on continuously interpolating reciprocal η values is already false in a basic form: for S={0,1,3}, full support η=2/5 exceeds the η=1/3 of the retained symmetric pair, and the full-support lower holds for any positive tiny third coefficient even at d-dependent scales. Fixed-d discontinuity for general supports is now a theorem. Any general multiscale pressure law must accommodate support activation and nonmonotonic symbolic entropy; it cannot merely substitute a continuous weight interpolation into the one-tap/two-tap formula.

These are bold, falsifiable hypotheses about natural geometric regularization structures. Their significance does not rest on an assumed proof route. No unproved lower regularization or pressure identity is represented as a theorem.
