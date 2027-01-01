# General rectangular endpoint-closure theorem for true two-three-edge gates

For all K≥6, 3≤D≤K−3, in the original two-three-edge-gate geometry (first boundary arc v0–v3, second vD–v(D+3)), every original gate scan supplies distinct long path labels from (0,D) to (D+1,K+1) in band 1≤Y−X≤K−1. This general path encoding is the repository's gates lemma. Enlarge as before to any monotone integer coordinate schedule satisfying the pair inequalities. The exact endpoint-closure theorem previously proved for K=6,D=3 extends to all K,D, with the only change being cup/cap threshold lengths D and K−D respectively. It is an exact fixed-geometry characterization of permissible labels/schedules, not a universal upper on the number of inner points.

For each true forward event p→q, a∈[0,2], b∈[D,D+2], require

    a≤X_p<X_q<b≤Y_q<Y_p<K+a.

Thus the independent normalized axes X and Y−D have respective pair endpoint bounds [a,b−1] and [b−D,K−D+a−1], and overall rectangular extents [0,U], [0,V], U=D+1, V=K−D+1. They again form chronological difference DAGs with zero-weight waiting arcs and weight-one strict transfer arcs: forward source→target on X, backward target→source on Y. All forward projections have sign det(q−p,v0−vD)>0. The graphs are acyclic by event chronology with the appropriate within-event orientation; their feasibility is the original gate-scan lemma.

An actual pair-event vertex cannot equal the initial or terminal path vertex: source X≤U−1 and normalized Y≥1; target X≥1 and normalized Y≤V−1. Desired first X and last X are exactly the bounds X(first-event)≥1 and X(last-event)≤U−1; desired first Y and last Y are similarly normalized-Y bounds ≥1 and ≤V−1. The adjacent endpoint vertices for either desired first or last step are in the band because D,K−D≥3. Componentwise monotone in-band interpolation as in the planar K=6 theorem realizes all desired endpoints. Strict opposite inequalities at each mutual event guarantee distinct labels across points.

Write f_p=first X and z_p=last Y. The DAG longest-path lower/upper tests give exact unary availability of each extra endpoint bound. The only new-lower/new-upper incompatibilities are 1+weighted-path-length>U−1 (X) or >V−1 (Y), equivalently lengths ≥D or ≥K−D. A strict-transfer path in X is exactly an increasing-angle forward cup; in normalized Y it is a reversed forward cap. Hence hard endpoint clauses are:
* a forward cup of at least D edges from p to q yields f_p→z_q;
* a forward cap of at least K−D edges from p to q yields z_p→f_q.

Both implications strictly increase the common positive projection, so all hard endpoint feasible assignments are exactly upward-closed subsets of the endpoint implication DAG, subject to unary literals. The coordinatewise union/intersection lattice property, O(n³) exact arithmetic construction, and exact 2-SAT test for requiring any designated points to be central (f_p≠z_p) are unchanged. The minimum noncentral-label count is again exactly the variable-deletion optimum of the induced central-color 2-CNF, because deleting a central requirement does not delete any true geometric event or original DAG bound.

The proof is also an abstract rectangle principle: for any valid monotone event-coordinate system of extents U,V with initial/terminal neighbors admissible and no event at either endpoint, the thresholds are generally U−1,V−1. Here the true three-edge-gate hypotheses make these extents D+1 and K−D+1 exactly.

As exact physical positive controls, check.py constructs six previously proved middle-layer lower stocks at K=6,7,8 (all admissible D), independently checks their actual χ=K via the original chain DP, their exact hull/GP/gates, and the entire generalized endpoint DAG and central 2-CNF; it reconstructs complete distinct central-path schedules on all inner points. The count is binom(K,D−1)+binom(K,D+1)−4, as already in the original middle-layer lower theorem. No all-central compression for arbitrary geometries is claimed; the K=6 physical counterexamples show such an inference is false.

Replay uses standard library only.
