# Open conjectures v2 — critical entropy prefactors, symmetric arity, and singular scaling

**Status: explicitly conjectural except where marked theorem.** This supersedes the earlier conjecture list. Its support-only high-arity spectrum (SLS) was subsequently proved in the exact dominant-gap/run decomposition theorem: for every finite support S and fixed positive weights, the ordered iid and heterogeneous exponential rates are exactly −log η(S). That is now a theorem, not an open prediction. The conjectures below target genuinely stronger phenomena.

## CEP — Critical entropy prefactor spectrum

For a finite support S and fixed positive normalized weights w, let Γ_d be the ordered iid physical sum-window coefficient, and η=η(S) the exactly known binary erosion maximum run-start density. In the binary de Bruijn graph, restrict to primary critical cycles attaining mean η. Let I=[h_-,h_+] be the interval of their minimum and maximum **narrow occupancy mean**, as in the recently proved secondary theorem.

**Conjecture:**
  lim_{d→∞} log(Γ_d/η^d)/log d =
    0, if I={η};
    1, if I={h_*} with h_*>η;
    2, if h_-<h_+.
This asks for the sharp polynomial order after the known exact exponential rate, not a change in that rate. The first case is already a theorem (bounded prefactor plus the independent positive constant lower). The second and third are genuinely open matching-lower hypotheses; the corresponding O(d) and O(d²) upper bounds are established. As stated, the conjecture concerns fixed positive weights as d→∞ and the common iid motif distribution; it need not hold for arbitrary heterogeneous motifs or d-dependent weights.

Why this is a natural next invariant: the dominant-gap proof coarse summation loses powers of d, but the refined product counts and exact random-tie uniformized threshold give a Laplace-type integral over the occupancy h. Near the critical symbolic spectrum:
- isolated optimal cycles have only singleton narrow runs, so the variable-run contribution vanishes at the critical point; this removes a factor d;
- a single nonisolated critical occupancy forces concentration of h into width O(1/d), removing the second factor;
- a whole interval of critical occupancies has a macroscopic plateau in h, and the nontrivial run excess may remain positive. The strongest upper then allows both factors.

This resembles secondary free-energy exponents at isolated versus degenerate maximizers in statistical mechanics, yet the continuous geometry is constrained by a common iid law and genuine interval disjointness. The conjecture says that the symbolic critical set controls not only entropy rate but the exact polynomial multiplicity of the extremal continuous pack.

Concrete first tests:
- S={0,1,3}, η=2/5, I={2/5}: bounded prefactor already proved.
- S={0,1,2,5}, η=2/7, I={3/7}: predicts a true linear prefactor in the logarithmic-order sense.
- S={0,1,4}, η=1/3, I=[1/3,1/2]: predicts a true quadratic prefactor in the logarithmic-order sense, even though it shares the primary η with a contiguous two-point kernel whose prefactor is bounded.

The last example is especially consequential: supports can have the same exponential constant yet differ by a polynomial in arity, purely because secondary symbolic critical occupancies differ. A proof would likely require actual motif realizations of the occupancy plateau, overcoming conflicts across the many near-dominant switches; the upper classification does not construct them. A rigorous smaller upper exponent in either nonisolated class would falsify the corresponding prediction. Merely exhibiting one finite pattern, or replacing iid by heterogeneous motifs, would not.

## SYM — Strong symmetric midpoint arity law

In the equal-weight midpoint case S={0,1}, w_0=w_1=1/2, conjecture
  Γ_d = 1/(2·3^(d−1)),   d≥2.
For d=2 this is the global conic C=1/12 because Γ_2=2C. Arity one is excluded by the exact Γ_1=1. This is much stronger than the known exponential rate log3 and bounded prefactor: it asserts the exact prefactor and the factor-three relation for every finite arity.

It predicts the literal collective organization of iid motifs: one broad direction and one isolated middle per triple on every other direction is not just sufficient but optimal. The all-arity brackets are currently
  1/2 ≤ 3^(d−1)Γ_d ≤ 6/11.
The heterogeneous equal-size example has density≥6/35>1/6, so the iid restriction cannot simply be dropped. A proof would need to account for both roles played by a common motif ensemble, not only worst arbitrary rectangles. The physically exact five-row strip 6/5 is another obstruction to the naive rectangle proof.

This conjecture deliberately excludes unequal positive weights. Fixed-d continuity as a weight tends to zero demonstrably precludes the same formula for all positive weight vectors.

## SC — Singular locality crossover

For two-site weights (1−λ,λ), λ_d=(1/2)e^(−τd), conjecture
  lim_{d→∞} −log Γ_d(λ_d)/d = log(2+e^(−τ)), τ≥0.
It interpolates from the proved fixed-positive log3 rate at τ=0 toward the endpoint log2 rate, staying strictly above log2 at each finite τ. It is a precise candidate quantitative law for the noncommuting singular-locality and high-arity limits.

Rigorous surrounding bounds already include:
- fixed-positive rate log3, endpoint rate log2, and fixed-d continuity at endpoints with noncommuting limits;
- lower rate log3−log(3/2) min(τ/log2,1);
- actual iid randomized dimer/triple mixture with request-weighted binomial tilt giving the upper log(θ/a+(1−θ)/b), a=m/(2m+1), b=1/3, 2m+1 divisible by3, θ log m<τ;
- any τ>0 gives limsup strictly below log3, τ<log2 forces liminf above log2, and the upper approaches log2 at O(e^(−τ)) error as τ→∞.
The old very coarse tropical guess max(log2,log3−τ) is demonstrably false as a formula by the sharpened lower rate; the new smooth curve is not established.

One source of this conjecture is the real random dimer collision scale: m narrow choices in 2m+1 sites have per-axis cost 2+1/m, and in the all-dimer regime independent random lower endpoints suppress collisions if log m<τ. Formally smoothing the integer choice m to the capacity threshold e^τ suggests 2+e^(−τ). This is a geometric/entropy intuition, not an illicit continuous-choice construction. Mixed motifs, support geometry or finer arity correlations might make the actual curve smaller or larger within the proved bounds; a single rigorous crossing bound at one τ would falsify this formula.

SC probes a different question from CEP: here the weight minimum itself shrinks exponentially in arity, so even a factor that was bounded at fixed weights can contribute to the primary rate. A theorem on this interplay would relate symbolic entropy, singular perturbation, and additive packing multiplicity, rather than simply refine one constant.

No statement in this list is asserted beyond its explicit established subcase. The former SLS statement is absent from the open list because its clean dominant-gap proof has now closed it.
