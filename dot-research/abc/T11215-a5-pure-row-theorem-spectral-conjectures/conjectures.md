# Bold spectral purification and residual phase conjectures for A5
Status: conjectures, NOT proved. Separate from the exact scalar purification and integer-translation theorems.

The now-exact unrestricted leading value is μ/D(μ), with D a real finite-type dominated-fair transport supremum. The uniform Euclidean closed value E(μ) is false at genuine interior ratios, while the exact integer asymptotics D(n+ε)=n+ε²+O(ε³) and D(n−ε)=n−3ε+4ε²+O(ε³) agree with the Euclidean arithmetic skeleton through quadratic order. The transport defect has an entropic/fragmented-row structure, and integer mass and residual mass play very different roles.

## Conjecture P: spectral integer purification

For every integer q≥1 and fractional ratio a∈(0,1), the unrestricted invariant D(q+a) can be approached arbitrarily closely by genuine finite-type dominated-fair patterns in which:
- every limiting margin lies in [q,q+1];
- in every actual row-one table every column has at least q pure entries equal 1 (unit rows);
- only the remaining residual row mass aT needs nontrivial fragmentation and nonuniform margins.

Equivalently, with the rigorously defined pure-row residual supremum P_q(a) in pure-row-purification-and-integer-translation.md,

    D(q+a)=q+P_q(a).

This is a statement about optimizing over ALL margin patterns and tables, not a claim that each fixed margin pattern has a pure optimizer. The stronger fixed-marginal statement is actually false: explicit dominated-fair row-pattern certificates at margins (q+1/4,q+3/4) can be feasible with energy>q despite the pure-row spectral architecture being infeasible at those fixed margins (see pure-row-fixed-margin-spectral-obstruction.md).

Why potentially deep:
- It would explain the integer/residual split in the true *spectral* invariant, not just the known scalar collision-energy maximum. The original geometry would have an integer reservoir of physically saturated simplex-score rows and a genuinely fractional interacting system.
- It would imply a nontrivial relation between different geometric densities, D(q+a)−q nonincreasing in the integer level q. The restricted P_q law is already proved, by an exact rank-one change in type covariance under appending/removing unit rows. This connects arithmetic fragment geometry to a spectral mean-variance penalty.
- It would give a uniform residual limit as q→∞ with an explicit transport spectral law, whose value at a=3/5 is already known to remain strictly nonuniform (integer-translated genuine counterexamples). Thus it predicts a real family of phase transitions, not the now-false uniform Euclidean formula.
- The exact unweighted total square/power purification theorem supplies a natural deterministic concentration mechanism. But upgrading it to shared fair diagonal energies plus a joint type covariance bound would require a new global redistribution principle. Local row swaps alone cannot prove it.

Falsification criterion: find any μ=q+a with a true unrestricted dominated-fair energy strictly above the supremum of the pure-row residual class at that same μ, or show a strict increase in D(q+a)−q from one integer q to a larger one (since the pure class is proved monotone). A fixed-margin impurity advantage by itself does not suffice; margins are optimization variables.

## Conjecture Phase: finite margin phases (stronger, deliberately ambitious)

Even after the pure-row reduction, genuine nonuniform fragment laws can mix arbitrarily many distinct fractional column masses, and the type PSD covariance condition couples them. A much stronger conjecture is that at every ratio q+a, the pure-row residual optimum P_q(a) can be approached using **at most three distinct residual margins**, irrespective of q, a and precision. Their values and mixture weights may be real and their rational grid denominators / row-pattern supports unbounded.

This is a tentative "finite phases" principle, analogous in spirit to phase coexistence in constrained thermodynamic variational problems: the shared fair energy and mean margin impose scalar constraints, while integer row filling and the type covariance penalty may force coexistence of a small number of residual margin bands. It is not a dimension-count theorem (the PSD type constraint can have arbitrarily many modes), and no proof route is known. It is intentionally strong enough to be disproved by a genuinely higher-phase optimal mechanism.

If true together with Conjecture P, the exact unrestricted geometric threshold would reduce to a fixed-dimensional margin-phase search plus local fragment-pattern distributions, rather than the current polynomial-parameter but potentially enormous SDP family. This would be a conceptual compression of the arithmetic phase diagram. If false, finding the multi-phase mechanism would itself explain how nonuniform geometry escapes the Euclidean skeleton.

Evidence is limited and not used to validate either claim: the known genuine strict physical competitors at 8/5 and 11/7 use three nearby margin types and pure integer core rows; the 8/5 pattern persists at every integer translation by exact PSD control. Known finite-type examples do not prove three phases suffice. These guesses should stand as natural explanatory hypotheses, and be tested independently after discovery rather than being declared from a small scan.