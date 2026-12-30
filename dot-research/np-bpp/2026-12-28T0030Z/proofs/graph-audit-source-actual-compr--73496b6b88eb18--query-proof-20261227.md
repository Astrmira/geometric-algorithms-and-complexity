# Bounded-genus baseline reserve acquisition by upward grid and integral overflow amplification

This strengthens the preceding margin-conditioned oracle. For a specified exact old-bank query, one can dispense with the positive reserve margin and a bound on dual frustration, while still using only the classical bounded-integer-weight signed cut algorithm on fixed-genus graphs. The key is not to certify exact reserve at an accepted approximate point: certify a real fixed-residue period solution with total box overflow strictly less than one, and use actual TU integrality to eliminate that overflow. This is an exact query-witness argument, not a general exact signed-cut oracle for binary rational weights, nor an exact baseline reserve LP solver.

Primary algorithm input remains Galluccio–Loebl–Vondrák bounded-genus signed cut enumeration for polynomially bounded integer weights; detailed primary article *Optimization via Enumeration: A New Algorithm for the Max Cut Problem*, https://kam.mff.cuni.cz/kamserie/clanky/1999/s443.pdf , abstract and §§4–5. Exact value-to-cut extraction by bounded penalties on existing spanning-tree edges was proved in the previous margin addendum. All new arguments below concern actual residue-period integer reconstruction, not improvements to that cut algorithm.

## 1. Actual query and necessary congruence

Use all assumptions from complete-coin grouping and adaptive graph reserve: a specific old Boolean affine-bank query represented exactly by bounded integer counts, shifted to Vq=d, 0≤q_j≤S_j; a verified full-real-rank core lattice K0, exact orders δ_j of all exceptional column directions v_j modulo K0; and actual enlarged period matrix in K0 coordinates equal to reduced oriented incidence columns. All affine offsets and old-menu dependency equations are already included in Vq=d. The union of actual core and exception-period edges has a verified orientable cellular embedding of fixed genus g (or verified separate component embeddings). No universal graph representation is asserted.

Acquire one actual permitted residue tuple r_j, 0≤r_j<δ_j and r_j≤S_j, with d−Σ r_jv_j∈K0. This is exact by previous lattice/syndrome algorithm: full cyclic residue ranges need only lattice representation, partial ranges use the measured finite quotient DP or another exact method. If this necessary congruence fails, the actual query is infeasible. The following reserve acquisition assumes an actual residue tuple is available. It does not enlarge residue ranges or skip that test.

## 2. Baseline reserve LP and capped scale

Let q* be the proposed original real feasible count vector and s_e≥0 core symmetric reserve variables. Impose Vq*=d and every actual original box, and

    s_e≤q*_e,   s_e≤S_e−q*_e.

The desired baseline whole-cube reserve constraints are s(δ_core(X))≥d_dem(X) for every vertex cut X, where d_dem(X) counts actual exception period edges crossing X (unit bound on each rounding factor). Demand-free components are vacuous. One may clip each reserve to m_dem, total exception edges, without destroying any baseline reserve: any cut containing a clipped edge still receives at least m_dem from that edge, and the whole cut demand is at most m_dem. Clipping only helps the explicit slack bounds. Thus the true baseline reserve feasible set may be restricted to 0≤s_e≤m_dem.

Choose integer M>m_core, the number of actual core directions (e.g. M=m_core+1). For a rational candidate satisfying explicit constraints, round reserves **up**:

    s^+_e = ceil(M s_e)/M,
    ε_e = s^+_e − s_e ∈ [0,1/M),
    Σ_e ε_e < m_core/M < 1

if there are core directions; rank-zero trivial cases handled directly. If no core directions and nonzero demand impossible under full-rank assumption, the zero-dimensional query is decided directly. Use signed integer cut weights M s^+_e on core edges and −M on exception edges. Their magnitudes are at most M m_dem+1, polynomial in actual graph size, independent of capacities and rational denominator of q*,s. Parallel edges can be combined by summing weights if necessary; loops never cross. Since the graph neither changes nor increases genus, the bounded-weight exact separator is applicable. For fixed genus it runs in polynomial time without any bound on the dual negative odd set.

- If an actual minimum rounded cut has negative weight, then its original s sum is no larger than its rounded s^+ sum, hence the actual candidate strictly violates that genuine **baseline** reserve inequality. Return this cut as a valid separator of the baseline LP.
- If the rounded minimum cut is nonnegative (necessarily zero is available), then s^+ is a genuine whole-cube cut-dominating reserve, but may exceed actual box slack by ε_e. Do not claim baseline reserve feasibility. Instead use the following exact query witness.

## 3. Real period solution with total overflow <1

Round every exceptional q_j* to a closest progression point q'_j in [0,S_j] with fixed actual residue r_j. Since this residue is permitted, the progression is nonempty and |q'_j−q*_j|<δ_j. In K0 coordinates the demanded change on core divergence is a signed combination of actual exception period directions with factors of absolute value less than one. The verified rounded-up cut domination of Section 2 guarantees an exact real signed core correction f with |f_e|≤s^+_e, by the two-way capacity transshipment cut theorem. Obtain it by an ordinary real/rational capacitated flow.

Set real q'_core=q*_core+f while exception counts are q'_j. The original exact equation Vq'=d holds. Each core coordinate can be outside its original [0,S_e] interval by at most ε_e, because q* had symmetric slack at least s_e. Exception counts are inside their exact intervals. Write q'_j=r_j+δ_j k'_j, where k'_j is in its legitimate reduced integer count interval.

Now use the actual fixed-residue period matrix A=[A_core|A_period] (incidence and hence TU) in K0 coordinates, and its integral target d0=(d−Σ_j r_jv_j) expressed in K0. Introduce one in-box variable x_e for each core count, and two overflow variables p_e,n_e. Replace the core count by x_e+p_e−n_e, with

    0≤x_e≤S_e,    0≤p_e,n_e≤1.

Retain each exceptional period count k_j in its original reduced interval. Enforce

    A_core x + A_core p − A_core n + A_period k = d0,

and minimize Σ_e(p_e+n_e). This actual bounded LP is integral: appending copies or sign negatives of columns of a TU matrix preserves TU (any minor with linearly dependent repeated columns zero, otherwise a signed original minor). Adding ordinary unit bound rows and equality copies preserves TU. Right-hand side and all bounds integral, so every vertex is integral.

Our real routed solution supplies a feasible point by clamping each core q'_e to x_e∈[0,S_e] and assigning its positive or negative overflow to p_e or n_e. The total objective is at most Σ ε_e<1, and each overflow variable individually lies in [0,1]. Thus the optimal LP value is less than one. There exists an integral optimum because the feasible set is bounded; its objective is a nonnegative integer, hence is exactly ZERO. Consequently every p_e,n_e=0 at that optimum. The remaining actual core and period counts are integral, satisfy all original bounds exactly, and obey the exact period equation. Restore original exceptional counts r_j+δ_j k_j and backfill real binary old-menu evaluations using complete-coin reconstruction. Verify the actual original query Vq=d and old-menu dependencies.

This is the critical integer overflow amplification. A tiny rational box violation after adaptive routing is not accepted as an integer word; it proves existence of an exact zero-overflow integer optimum in a verified integral auxiliary LP. No objective rounding or hidden repair assumption is used.

## 4. Exact witness acquisition without margin or large rational weights

Run the standard rational bounded-polyhedron feasibility framework on the true baseline reserve LP, with the modified oracle of Section 2. Until an accepting rounded-up cut test, every response gives a genuine separating inequality of that baseline polytope (explicit linear constraints also tested exactly). At any accepting point, stop and construct the exact old-bank witness by Section 3, even if the original candidate s was not itself a true baseline reserve. If the true baseline reserve polytope is nonempty, the feasibility algorithm cannot terminate with genuine separation-based infeasibility; it must reach an accepted point. The ordinary rational bit bounds of the true LP hold because its bounded count box has binary integral capacities and every actual cut constraint has polynomial coefficient description. Reserve variables have capped bounded scale. At all nonaccepting calls the modified process behaves as a legitimate exact strong separator, so the standard feasibility termination argument applies.

Thus whenever the baseline whole-cube reserve exists on the verified bounded-genus union, and necessary residues are feasible, we obtain an exact original integer query witness in polynomial bit time for fixed genus (plus the separately measured partial residue acquisition cost). There is no positive margin requirement and no small dual frustration requirement. In fact an accepted point need only satisfy the stronger exact useful conclusion of box overflow less than one; a true baseline reserve need not be present. If the process proves baseline reserve infeasible without accepting, this rejects only that sufficient reserve mechanism—the original query could still have integer solutions. If ordinary unreserved real LP infeasible or necessary congruence impossible, those earlier tests give genuine exact query NO.

The previous margin theorem sought an actual baseline reserve certificate. Here the output is an exact query witness, not a promise that the displayed real reserves pass all unrounded cuts, and not a generic exact rational cut minimization algorithm. This distinction is essential. We exploit integrality specific to the actual period direction chart and its bounded integer capacities. If the period matrix is not TU or the old coin groups lack interval support, the overflow objective may have nonintegral optima or yield invalid old bits, and the theorem does not apply.

No universally favorable graph chart, reserve existence, fixed-gap transfer or arbitrary NP inclusion is claimed. The result is a conditional exact lattice/menu query acquisition by combining bounded-weight surface cut enumeration, adaptive flow, and a strict integral objective threshold.

## 5. Strict supplied simplex fractional control with baseline reserve impossible

Four graph vertices u,a,b,v (pin potential at v=0), core edges along two directed length-two paths u→a→v and u→b→v. Four actual old coordinates are ten times their incidence potential forms, each singleton coin count in [0,1]. Exception chord u→v has four actual old coordinates with positive multipliers 1,2,2,4 and same direction w=e_u−e_v, giving complete normalized coin interval [0,9]. The old menu is the explicit stable eight-dimensional simplex {0,e_1,…,e_8}; the supplied integer affine chart maps three independent potentials to these eight coordinates, injective by the connected core. All eight coordinate forms have zero offset and zeroth barycentric form has offset one. The requested zero-offset form forces its coefficient zero, so this is precisely the displayed actual grouped query. Core image lattice is ten times the reduced integer incidence lattice, exception order δ=10, enlarged period incidence TU.

Request normal d=9w. In ANY original real feasible count vector the u-cut equality is 10(q_1+q_3)+q_exception=9, with exception count nonnegative. Thus the actual available symmetric core reserve on that cut is at most q_1+q_3≤9/10 <1, the unit chord demand. The true baseline reserve polytope is empty.

Nevertheless take q*_core=9/20 on all four edges and q*_exception=0, each core reserve s=9/20. This is a real solution of the actual query. With M=5, round reserve up to s^+=3/5. Every cut separating u and v crosses at least two core edges, so rounded reserve≥6/5>1, and all other cuts have zero demand. The actual residue required is r=9, permitted, with period k=0. Round the exception count to9 and route core correction −1/2 along both edges of first path, −2/5 along both edges of second. These corrections lie within 3/5 and supply exact required divergence in period coordinates. The real core values are (−1/20,−1/20,1/20,1/20), with total lower-box overflow 1/10. The augmented reserve excess sum itself is 4(3/5−9/20)=3/5<1. Integral zero-overflow period solution is core all0, chord9, giving exact old-bit choice all four core bits0 and all four chord bits1.

The fixed direct Fraction replay checks all 256 eight-bit old candidates with offset0, all 16 actual vertex subsets, all16 integer core period candidates, exact initial and rounded row coefficients and overflow. Unique exact query bit vector 00001111, unique zero-overflow period core0000; true baseline cut bound9/10 and actual fractional overflow1/10. Files: graph_residue_upward_grid_strict_fractional_control_20261227.py and graph_residue_upward_grid_strict_fractional_control_20261227_result.json. This is a strict applicability difference even beyond baseline reserve existence, not a hard query or physical native instance; no empirical stock tuning.
