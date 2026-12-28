# Exact maximum-closure mincut selection of actual pair regions from a measured binary support

Companion to actual pure pair-region anatomical boundary additive legal optimum transfer, and prior uniform kernel support graph criterion. Standard maximum-weight closure via mincut credited. This is target-free mechanical subset acquisition inside a measured support bank, no claim every stock has a favorable support or full Pareto optimization.

## 1. Actual component and outside-label dictionary

Given any actual u∈ker_GF2 A, build graph on its active material support: each touched original row has exactly two support labels, edge indexed by actual row. Take its connected bipartite components. They have disjoint touched rows, each active material has all three actual incidences represented, and no original row touches two different components. Every third label of any chosen row lies outside the entire support u (since exactly two active labels); hence outside all candidate components. Drop nonbipartite components. This yields candidate pair regions i with actual row set R_i, m_i=|R_i|, third-label set P_i (sets of actual IDs; repeat incidences still counted in m_i). Any subset I of candidates is a structurally valid cleaning batch, regardless of true targets, because third labels outside all candidate active material supports. No compatibility guessing.

Let m(I)=Σ_i∈I m_i and P(I)=union P_i. The exact anatomical exterior incidence boundary is

 c(I)=Σ_{p∈P(I)}(3−deg_{R(I)} p)
     =3 |P(I)|−m(I).

Every selected row contributes exactly one third incidence, so sum of selected-region third degrees is m(I), even if a label occurs in several rows/components, and total original degree of each outside material exactly3. Thus c≥0 automatically; this is exact actual incidence accounting, not cut-count approximation.

## 2. Maximum closure weighted objective

For any rational τ≥0, minimize c(I)−τ m(I)=3|P(I)|−(1+τ)Σ m_i. Build a directed closure network with one candidate node per i of reward (1+τ)m_i, one actual outside-label node per distinct p of negative reward −3, and implication arc i→p for every p∈P_i. Selecting a component must select all its labels. A maximizing closed set will not include unused negative-reward labels, so its value exactly −[c(I)−τm(I)]. Standard mincut realization: source arcs of positive reward, sink arcs of absolute negative reward, implication arcs with capacity larger than total finite capacities (exact rational, or scale by common denominator); source shore closed at optimum, cut cost total positive reward minus selected reward. Actual objective verified by original counts. Polynomial exact mincut, no true source recognition needed. Empty I allowed; if some nonempty subset has c/m<τ, objective strictly negative and returned set nonempty with favorable ratio. If need best nonempty at equal value, pin one actual candidate to source per trial and take best; still polynomial. Can test multiple measured supports independently or a verified disjoint union bank with third labels outside all active supports. No generic theorem that an arbitrary inspected support or its basis produces useful pair comps.

Similarly minimize c(I)+β(N−m(I)) (add constant βN and set τ=β). This yields a useful bicriteria acquisition with slack: for positive desired bounds C,K and β=C/K, if some candidate subset has c≤C/2 and residual row count N−m≤K/2, then minimum objective≤C, and because both terms nonnegative, selected subset has c≤C and N−m≤K. Strict inequalities similarly transfer. This does not enumerate every Pareto optimum or solve arbitrary constrained maxclosure, only weighted objectives with verified returned values.

## 3. Promise use

Apply previous additive cleaning theorem D*≤D_clean*≤D*+c to the returned batch. Residual exact/additive legal optimizer with error ζ and c+ζ<εN distinguishes promised exact YES versus D*≥εN NO by actual verified full-word D threshold, even without necessary third-zero pins. Residual variables outside S∪P each retain exactly3 outside incidences, rows widths≤3; if outside row count K small then at most K free material labels and direct exhaustive residual legal optimizer costs 2^K poly(N). If K=O(log²N), this is deterministic quasipolynomial on the measured acceptance subclass. In fact very small K itself yields an immediate near YES candidate by selecting no residual bits (D=K) when K<εN; do not pretend such a favorable region always exists, especially on fixedgap NO. Larger residual may still admit an independently verified optimizer. Failure to find a favorable region/backend gives UNKNOWN, not NO.

No new raw inventory or sampled control. All row/component support and boundary/objective conditions mechanically checkable; no generic small c, K, good support, or general NP inclusion.
