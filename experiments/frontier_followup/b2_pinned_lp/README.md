# Portable exact regression for note 17's high-girth LP fixtures

The current numerical routine adaptively picks odd cuts based on a floating optimum. Solver version, basis degeneracy and traversal can change the cut family even when **all generated cuts are valid**. In the recorded environment, the high-girth no-pair yields \(20/3\), contradicting the old empirical assertion \(\le6\). That historical range is not a solved bound and should not be enlarged to fit a specific rerun.

Instead pin a valid, explicit small cut family for each original seeded fixture. The verifier reconstructs the actual 28-row source formulas, the actual hypergraph (520 vertices, 468 hyperedges), every local XOR facet and the weight row. For every nonlocal constraint it builds the RHS and coefficients independently from the claimed odd source-row selection and GF(2) boundary. It then checks exact feasible primal vectors, exact signed dual bounds and full primal/dual equality for the **fixed** LPs, without invoking a solver. Floating solves only suggested witnesses. The fixed-cut yes/no optima are respectively \(4,20/3\). A different heuristic search may legitimately return a different value because the fixed-cut models need not coincide.

Evidence for the entire closure is separate: the yes-pair exact primal witness is integral with its actual parity syndrome, so has value 4 in the full closure too. The no-pair \(20/3\) is a valid exact lower bound on the full closure (additional valid cuts only increase a minimum). Enumerating exactly the seven-dimensional kernel and every singleton coset of the source matrix gives the distances \(d_0=8\), \(\min d_1=5\). Thus Lemma 17.2 applies with \(L_0=8\), and its actual construction certifies full-closure upper bound \(4+4(28)/8=18\). The full NO optimum is not claimed to be \(20/3\).

Suggested upstream replacement: keep the two numerical values descriptive, not hard inequalities tied to heuristic iterations. Check the explicit exact fixed-cut receipt as a separate regression. If keeping guardrails around the heuristic, use only mathematical invariants (base LP is feasible at residual zero (literal weights 1/2, private weights 1), adding valid cuts cannot lower its optimum, and the complete-closure feasible point gives a legitimate upper bound, 4 for YES and 18 for NO, with a tolerance only for solver arithmetic). It is **not** legitimate to impose the fixed NO lower bound \(20/3\) on another heuristic subset that need not include the certificate's cuts. No source edit is made in this packet.

Run:

    python -B verify.py /path/to/geometric-algorithms-and-complexity
    sha256sum -c SHA256SUMS

The repository fixture constructor is used for indexing the pinned source instance, but all proof arithmetic is exact rational/integer. No current solver outputs are imported by verify.py.
