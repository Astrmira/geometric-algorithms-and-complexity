# Basis-free shared-reserve LP for exact residue-period queries

This is a strict refinement of the previous core-basis reserve certificate for the exact complete-coin direction query Vq=d, 0≤q≤S integer. It keeps the same actual full-rank core lattice K0, exact exception orders δ_j, complete or partial residue acquisition, and verified integral enlarged period matrix. It removes the requirement that all reserve lie on one independent core column basis.

## 1. Joint fractional lift certificate

Let V0 comprise the actual core columns; their image lattice K0 has the full rational rank of V. Write exception period column p_j=δ_j v_j∈K0. In any verified integral coordinate chart of K0, assume enlarged period matrix [V0,p_j] becomes TU, as in the previous theorem. The following exact joint rational LP tests a sufficient reserve condition:

    V q*=d, 0≤q*_i≤S_i for all original variables;
    V0 (f_j^+−f_j^−)=p_j, f_j^+,f_j^−≥0 for each exception j;
    Σ_j (f_{je}^+ +f_{je}^−)≤q*_e,
    Σ_j (f_{je}^+ +f_{je}^−)≤S_e−q*_e for each core variable e.

This has polynomial explicit size in actual core and exception columns and binary bit length. It is not necessary to choose a core basis. Each f_j=f_j^+−f_j^− is a genuine real lift of its full period direction, and the disjoint signed capacities certify Σ_j |f_{je}|≤min(q*_e,S_e−q*_e) on every actual core coordinate. No integer constraint on f_j is required; the final integrality comes from the verified period system.

If the congruence system has a permitted residue tuple r (acquired by exact Smith representation for full cyclic ranges, reduced finite quotient DP otherwise), choose each exceptional q'_j a closest actual allowed integer with residue r_j. It satisfies |q'_j−q_j*|<δ_j as proved earlier. Set

    q'_core=q*_core − Σ_j ((q'_j−q*_j)/δ_j) f_j.

Then every core coordinate change has magnitude bounded by Σ_j |f_{je}|, within its verified shared reserve. Applying V0 gives exact cancellation of the exceptional changes, hence Vq'=d. Replace exception counts by q'_j=r_j+δ_jk_j. The resulting fixed-residue real period-box point proves feasibility of the enlarged integral LP (after exact K0 coordinate transformation); its right-hand side is integral by the actual residue condition. TU supplies an integer vertex, which is the needed exact bank query witness after count and old-menu reconstruction.

The basis-reserve theorem is a special case: choose f_j supported on the selected core basis with coordinate coefficients B^{-1}p_j. The new LP can split each direction across many core columns. If no certificate exists, this does not prove exact query infeasibility. Necessary congruence failure and ordinary unreserved LP infeasibility remain genuine NO tests.

## 2. Strict actual supplied simplex control with fractional parallel routing

Use four vertices u,a,b,v and four distinct oriented core edges u→a,a→v,u→b,b→v, with core direction columns equal to twice their reduced signed incidence vectors (pin the potential at v to zero). There is one exception edge u→v with direction v_*=e_u (ordinary reduced incidence). Each of the five direction groups has one old selected Boolean coordinate of that exact affine linear form in the potential; all count intervals [0,1].

More explicitly the old menu is the stable five-dimensional simplex {0,e_1,…,e_5}. Supply its rank-three integer subchart y_i equal to the five edge directions evaluated on integer potentials with v pinned. The map is injective by core connectivity. All y_i forms have offset zero. The zeroth barycentric form λ_0=1−Σ_i y_i has offset one, so query a specified zero-offset affine form forces its binary coefficient to be zero. Thus the actual restricted bank query on the remaining five original coordinates is precisely the direction system above, with singleton complete-coin groups. This is a supplied mathematical chart, not a physical native compilation.

The core lattice is twice the full reduced incidence lattice, because the four-edge core is connected and contains a spanning tree. The exception order is exactly δ=2. The enlarged period direction 2v_* and core columns, divided by two, give the reduced incidence matrix of the five-edge graph, TU.

Query actual target affine normal d=2v_* and offset zero. Set all four core variables q*_e=1/2, exception q*_=0. Each of the two directed u-v paths carries one-half on each of its two edges; since core directions are twice incidence, their total is 2v_*. Choose f_j=1/2 on each of the four edges, an exact real lift of exception period 2v_*; the reserve inequalities hold with equality on every core coordinate. The required residue r=0 is permitted. Thus the shared-reserve LP certificate succeeds, and the exact integral solution can select the two edges on either path (exception zero).

No independent core basis reserve of the earlier form can certify this example. In a core column basis, the nonzero period direction 2v_* has at least one nonzero integer coefficient; for a genuine basis of the core lattice this coefficient has absolute value at least one. A core variable of capacity one cannot have symmetric slack at least one. In fact any spanning-tree basis uses a single u-v path and has coefficients ±1 there. The earlier reserve test fails for every such basis, while the new LP splits the actual unit period repair into two half-routes and passes. This is a strict difference between sufficient certificate classes, not a runtime separation: this tiny query is easy by other methods. The original full direction matrix is also non-equimodular, because replacing an appropriate tree edge by the unscaled exception halves a nonzero maximal minor determinant.

## 3. General scope

For graphic core period directions this is a genuine multicommodity fractional reserve LP: each desired exception-period transport receives its own real path flow, sharing measured symmetric residual capacities. For an arbitrary direction matrix it is simply a real linear lifting system. The exact original Boolean reconstruction relies on the final integral enlarged period matrix and complete coin supports; fractional lifts alone do not certify integer feasibility without those hypotheses. Finite-group residue conditions, actual affine outputs, and all old-menu dependency equations remain in their exact augmented system. No universally favorable reserve, decomposition, or general solver complexity is claimed.
