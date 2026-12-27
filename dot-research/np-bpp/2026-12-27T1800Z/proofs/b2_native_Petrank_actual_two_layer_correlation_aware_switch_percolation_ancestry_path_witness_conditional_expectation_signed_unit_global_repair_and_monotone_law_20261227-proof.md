# Correlation-aware two-layer schedule: actual ancestry/path witnesses, exact conditional expectation, and signed-unit repair
2026-12-27 | B4 | Pure mathematics | Scoped probabilistic-to-deterministic theorem

This extends the tailored two-layer geometry from its source-girth sufficient condition to a **measured** probabilistic bound valid on arbitrary actual proper balanced exact-five source words. It also proves that the final component moves are actual signed-unit atlas atoms, so no integer optimization LP is needed to execute these moves. No generic small probability bound or source-girth assumption is made.

Mother results:
* b2_native_Petrank_actual_balanced_exact5_tailored_metric_Hall_bad_witness_two_layer_endpoint_bmatching_pseudoforest_source_girth_atomic_cancellation_global_repair_20261227-proof.md (shifted-center metric, actual witness Hall, endpoint b-matching, two-layer decomposition).
* b2_native_actual_full_integer_TU_atomic_atlas_signed_unit_circuit_polar_MaxSAT_oracle_and_conformal_monotone_repair_marginal_law_equivalence_20261227-proof.md (full atlas and exact monotone marginal law).

All graph vertices and switches here are actual recovered source coordinates and physical clause occurrences, not hidden target labels.

## 1. The statement

Let n be the number of occurring variables, m=5n/3 physical clauses, and w any actual Boolean word of a proper balanced exact-five ternary CNF. Let h be its false-clause count. Acquire the actual current coherent integer affine y, tailored affine p, positive-on-tangent diagonal weights w_i, shifted ambient center c, and actual witness selections by the two-layer mother theorem. In particular K is the number of minority variables selected in both of their true occurrences; one special selected coordinate per such variable has w_s=2,c_s=1. The following exact identities hold (proved in the mother note):
\[
 E(z)=\sum_i w_i(z_i-c_i)^2,\quad
 E(y)=E_{\min}+4h,\quad
 4h_{\rm clamp}(z)\le E(z)-E_{\min}\quad(z\text{ integral affine}),
\]
\[
 v=y-p,\qquad
 \langle p-c,u\rangle_w=0\ (u\in V),\qquad
 2\|v\|_w^2-\|v\|_{1,w}=4h-K.
\]
The last identity uses w_i>=0; some selector weights may vanish but the metric is positive definite on V. Its direct proof and the shift at special selected coordinates are in the audited mother theorem.

Acquire the exact weighted unmatched-event charge C_0 by endpoint-capacity-two b-matching as in the mother theorem (at majority take the special direct false-head assignment, C_0=K=0). Optionally split selected degree-two schedule nodes, paying a precisely counted nonnegative P_0 as described in Section 2. For a positive integer L, the following construction mechanically computes a rational nonnegative U from actual path and directed ancestry-walk events, and deterministically selects a complete schedule attaining:
\[
 \boxed{\qquad 4h>K+C_0+P_0+U
      \ \Longrightarrow\ \text{strict actual source-defect improvement}.\qquad}
\]
It uses n*8^{O(L)} times a polynomial factor, including exact rational conditional expectations. Hence polynomial for L=O(log n), and quasipolynomial for L=O(log^2 n) (the algorithm itself does not require source girth). Recompute the actual metric, witnesses and graph parameters at each new incumbent. Each certified successful iteration lowers the integer h, so at most m successful rounds are needed; a failed sufficient condition is UNKNOWN, not a NO claim.

The result also acquires a full exact monotone-repair marginal law when C_0=P_0=U=0, and gives direct physical gain/batch bounds (Section 5). No uniform bound on K,C_0,P_0,U relative to h is asserted.

## 2. Actual bit product law for switch scheduling, with optional segmentation

Every physical clause has one currently selected witness p_j and two other heads. There are precisely two switches p_j->q, one for each head, that must be put in opposite layers 0 and 1. A switch has a selected-position garbage contribution -1 and a head garbage contribution +1. The current truth direction is +1 on a current true literal and -1 on a false literal, since every truth variable is active in both layers. A mandatory opposing cancellation is present at a selected true position or at a chosen false head. A two-ended mandatory switch has selected true owner and chosen false head; it comes from a currently good physical clause.

Construct the complete set of these potential two-ended mandatory events (one event for each good row's unselected false head). The candidate undirected variable graph has that event's two actual variables as endpoints. Its degree is at most eight, counted with multiplicity: a true occurrence can own at most two such events and a false occurrence can be a head at most once; there are five occurrences, at most three true.

Assign a maximum-weight subset of the events to their own endpoints with capacity two, as in the mother theorem, with event weight
\[
 \gamma_e=w_{g_{j,p_j}}/2\in\{1,2\}.
\]
Unassigned event total weight is C_0. Orient every assigned event toward its assigned endpoint (the orientation need not agree with owner->false head). At majority all events can simply be assigned to their false endpoints, obeying the cap; selected true weight is then two and gamma=1.

Build the bipartite multigraph S of physical clause IDs versus assigned endpoint nodes. Every assigned event is an edge between its own clause and its assigned endpoint, carrying the original event ID. Both shores have degree at most two: each clause has at most two events, each assigned endpoint at most two. Parallel edges are allowed and form a cycle of length two. The graph is a collection of paths, even cycles and isolated nodes.

One may leave S unchanged, giving P_0=0. Alternatively choose any set of its degree-two endpoint nodes to break, replace each by two independent degree-one copies along their incident edges, and declare one of its two actual assigned events prepaid. Such an event is excluded from the retained candidate graph but still participates in the layer schedule. The total charge P_0 is the sum of gamma over these distinct prepaid events; the event is attached to exactly one endpoint and is prepaid at most once. In the resulting schedule each original unbroken endpoint has at most one assigned event per layer by proper degree-two edge coloring, and each broken endpoint has at most one retained event total.

For a mechanical bounded-segment option, let R>=1. In each path of S, traverse its degree-two endpoint nodes and break every R-th such node if needed; in a cycle with q degree-two endpoint nodes, keep it if q<=R, otherwise choose ceil(q/R) breaks at approximately uniform spacing along the circular order. Every resulting component has O(R) edges (at most 2R+2 with conservative treatment of path endpoints). The number of path breaks is <=q/R, the number of breaks in a long cycle <=2q/R. Summing over disjoint endpoint nodes gives <=2n/R breaks and P_0<=4n/R, or <=2n/R in the majority special case. Breaking a component may or may not help the eventual probability bound: previously contradictory layer demands can become compatible after splitting, so no monotonicity is claimed. The procedure may choose no breaks if that gives the better verified charge.

Properly two-edge-color the final degree-two bipartite multigraph by alternating along each path/cycle. Fix one such base coloring per nonempty component. Give each component its independent fair orientation bit; invert its entire coloring if that bit is one. Thus every assigned event has layer equal to its fixed base color XOR a single component bit. If a physical clause has two assigned events, their layers are opposite. If it has exactly one, the other switch goes in the complementary layer. If it has none, choose a fresh independent fair bit for its own two switch layers. Hence **every physical switch**, including unassigned mandatory events and optional one-ended switches, has a layer specified by a single affine bit literal, and the two heads per row always appear in different layers.

Retain only assigned nonprepaid two-ended mandatory edges. In each layer their orientation toward their assigned endpoint has indegree <=1, as just proved. Their weak components are pseudoforests. The retained candidate directed graph before random scheduling is fully known, of maximum undirected degree at most eight and indegree at most two (assigned endpoint capacity). After scheduling, its actual weak components can be large; no enumeration of their subsets will be required.

## 3. Exact correlation-aware collision witness bound

An optional one-ended switch has both its actual endpoint literals of the same current truth: either selected true and unselected true, or selected false and unselected false (the latter clause is currently bad). It has exactly one mandatory cancellation endpoint. Denote its two distinct endpoints by a,b and define the weight of separating its mandatory cancellation by
\[
 \eta_e=w_{g_{\mathrm{mandatory}(e)}}/2.
\]
This weight is in {1,2,4}: selected true gives one or two, chosen false unselected gives two or four. The selected false endpoint itself is nonmandatory. For every optional switch e and layer ell, let A(e,ell) be the event that e uses layer ell and a,b lie in the same weak component of the layer's retained mandatory graph. This is the actual collision condition we aim to suppress.

Fix L>=1. Acquire the following two finite witness families in the actual retained candidate graph for a given e,ell:
1. Every simple undirected candidate path from a to b of length at most 2L-2.
2. Every directed candidate **walk** of length L ending at a or at b, using the chosen assignment orientation (not necessarily owner->head). Repetition is allowed; this is essential for components containing a directed cycle.

For each witness impose that the optional switch e and every candidate edge of that witness use layer ell. Each event is a conjunction of actual independent orientation-bit literals. If two demands on the same bit conflict, discard the impossible event. Otherwise if d distinct bits are demanded its exact probability is 2^{-d}, irrespective of repeated edges or repeated bit occurrences. Every witness carries actual edge IDs; an undirected path edge may be traversed either orientation but its layer demand is unchanged. In particular if a witness includes the other switch of e's own physical clause, their demands for the same layer are incompatible and automatically discarded. Repeated identical witness events can be deduplicated or safely counted more than once.

Claim: A(e,ell) implies the union of these witnessed events. To prove this, work in the actual chosen layer's retained directed graph. If either endpoint has an incoming predecessor walk of length L, that is exactly a witness of type 2 (using actual retained edges in their orientation). Otherwise both endpoints' predecessor chains must terminate in fewer than L steps, because every vertex has at most one incoming edge. If their weak component is unicyclic, it has as many edges as vertices and the indegree bound forces every vertex to have indegree one, so neither chain could terminate. Thus a common weak component in the remaining case is a tree, with exactly one indegree-zero root: it has one fewer edges than vertices and all indegrees at most one. Both terminating predecessor chains arrive at this unique root. Their common ancestor gives a simple undirected path between a,b of length at most 2(L-1). This is a witness of type 1. If a,b are distinct and L=1, the first family is empty and the same argument holds (two distinct roots cannot belong to the same tree). This proves the implication on every schedule, without independence assertions about the actual graph's edges.

Let Q(e,ell) be the sum of probabilities of all consistent witness conjunctions for this pair. A pointwise upper bound on its collision indicator is the sum of those conjunction indicators. Another pointwise upper bound is simply the indicator that switch e uses layer ell, whose expectation is 1/2 by the independent fair bit schedule. BEFORE any bits are assigned, select whichever of these two upper-bound expressions has smaller unconditional expectation. Keep this selection fixed throughout the conditional-expectation algorithm. In a tie choose either. Define
\[
 U=\sum_{\text{optional }e}\eta_e
          \sum_{\ell=0,1}\min\{1/2,Q(e,\ell)\}.
\]
There is thus an explicit nonnegative weighted sum F of conjunction indicators (some just the one-bit chosen-layer indicator) which pointwise upper bounds the **true** total collision weight and has expectation exactly U.

Deterministic acquisition: assign the independent orientation bits one at a time, always taking the value with no larger conditional expectation of F. For a conjunction its conditional probability is zero if contradicted; otherwise 2^{-d'} where d' is the number of demanded bits not yet assigned. All computations use exact rational dyadic values and the integral eta weights. The conditional expectations for the two bit values average to the current value, so this always succeeds. At the end the actual collision weight is <=F<=U. This is a true conditional expectation bound on actual schedules; one must not change the choice of the upper-bound expression after observing a prefix unless separately proving a valid pessimistic estimator.

Complexity: there are O(n) optional switches. From each endpoint the number of possible candidate undirected walks of length d is at most 8^d, so all required simple paths can be enumerated in n*8^{O(L)} time. Directed predecessor-walk enumeration has at most 2^L possibilities per endpoint and is also included. Distinct bit sets/compatibility are directly checked in polynomial time per witness. All exact probabilities have denominators powers of two with exponent at most the number of bits, O(n); rational sums and comparisons have polynomial bit length in n and the event list size. Conditional expectation can be implemented even by recomputing every conjunction at every bit, still polynomial in n and event count. This uses no approximate independence assumption about paths containing repeated orientation bits.

Optional interpretation: a constructive variable-event Lovasz local lemma criterion for the actual witness conjunctions (with dependencies from shared bits) can instead certify simultaneous avoidance, even when this simple union expectation is not small. For example one may verify a standard Moser--Tardos sufficient condition P(E_i)<=x_i prod_{j dependent on i,j!=i}(1-x_j) with rational 0<x_i<=1/2. Resampling the variables of a violated actual conjunction then has expected at most sum_i x_i/(1-x_i) resamplings, and bounded restarts give a verified avoiding schedule or UNKNOWN. This invokes the standard constructive variable LLL, only for the explicitly enumerated conjunction family. The deterministic theorem above does not require this extra criterion or any generic favorable dependencies.

## 4. Actual component atoms and total cancellation

Fix the schedule acquired by Section 3. In each layer take the weak connected components of its retained mandatory pseudoforest, including all isolated variables. Put each separated two-ended mandatory switch (which must be unassigned or prepaid) in the component of its FALSE head. If its endpoints in fact lie in the same component, put it there and no cancellation is lost. Every retained two-ended switch has endpoints in one component automatically. A one-ended switch goes to the component of its unique mandatory endpoint, unless its optional other endpoint lies in that same component. In that actual collision case, detach the switch into its own selector-only atom bank. These actions are all mechanical and retain one copy of each actual switch.

For each variable component take its truth direction on all constituent variables (current bit 1 gets +1, bit 0 gets -1), and the selected +1 / chosen head -1 selector direction from each switch assigned there. Call the full actual integer tangent d_C. For each detached switch take just its two selector directions (and corresponding garbage direction), giving its own d_C. Every truth and every selector entry is 0 or +/-1, because each variable occurs once per layer and each clause has precisely one switch per layer. A garbage row can receive at most one truth contribution and at most one switch contribution in one atom. If both are present in a variable-component atom, they have opposite signs and cancel: two-ended switches have opposite oldliteral truth endpoints and are mandatory at both; one-ended switches kept in a component contain only their mandatory paired endpoint, because the same-truth optional endpoint was excluded by the collision-detachment rule. A detached selector-only atom has no truth contribution. Hence every garbage entry is also 0 or +/-1. **Every d_C is a genuine signed-unit integer tangent**, in the actual saturated Petrank transfer lattice, and thus itself a rank-one TU bank. This is stronger than merely saying that its larger component column space has a TU gauge.

Across the two full layers before separation all directions are conformal to v and sum to 4v (as established in the mother theorem: truth directions sum 2 sign, selected selector +2, each other -1; garbage follows). After segmentation/detaching, every direction is still counted exactly once. Thus
\[
 v=\sum_C u_C,\quad u_C=d_C/4.
\]
A separated two-ended switch loses only the opposing selected true cancellation, whose normalized weight is gamma=w_g/2. Its false-head cancellation remains within its component. All such separated events are unassigned or prepaid, so their charge is <=C_0+P_0. A detached optional switch separates only its unique mandatory cancellation, whose normalized weight is eta; other contributions had the same sign or were absent. Only actual collided switches are detached, whose total eta <=U by Section 3. Truth, selector, and otherwise same-sign garbage terms introduce no cancellation. Consequently
\[
 C:=\sum_C\|u_C\|_{1,w}-\|v\|_{1,w}\le C_0+P_0+U.
\]
This is a genuine verified atomic combination. Positive-on-tangent weights with some zero selector weights cause no problem in this inequality. For exact coordinatewise conformality claims later, we will have no separated opposing pair at all and hence may use any strictly positive L1 weights independent of the tailored metric.

## 5. Direct signed-unit repair and exact physical gain

For an acquired atom define delta_C=2<v,u_C>_w-||u_C||_{1,w}. Summing these expressions and using Section 1 gives
\[
 \sum_C\delta_C=4h-K-C\ge4h-K-C_0-P_0-U.
\]
Since d_C=4u_C is signed unit, its weighted square norm equals its weighted L1 norm exactly (including the possible zero weights). Consider the actual integer affine unit step z=y-d_C. Its energy difference is
\[
 E(z)-E(y)
 =-2\langle y-c,d_C\rangle_w+\|d_C\|_w^2
 =-2\langle v,d_C\rangle_w+\|d_C\|_{1,w}
 =-4\delta_C.
\]
Projection orthogonality was used in the middle equality and is valid with the shifted center c. The new truth vector is actually Boolean: it flips precisely the component's variables (or none for a selector-only atom). The new selectors are also onehot: each assigned switch changes old selected s=1 to 0 and its one chosen head from 0 to 1; other rows remain as before. The garbage coordinates are the corresponding actual affine readouts, possibly nonbinary for false clauses. This is an explicit coherent truth/selector move with no LP needed. The integer clamp comparison implies the actual defect of this new word is at most h-delta_C. Thus any positive delta_C gives strict actual progress, and the sum of positive actual gains is at least 4h-K-C_0-P_0-U whenever this is positive. A selector-only atom cannot be profitable: its truth remains fixed, whose integer affine excess is already lower-bounded by 4h attained by y.

This also sharpens the earlier high-source-girth chunk theorem by a factor of four on its stated sufficient gains. Its same truth-plus-switch allocations after cuts are signed unit by the identical row argument, and the direct step gives gain at least delta_C, not just delta_C/4 from its small fractional LP comparison. If chunks have at most dB variables, each bank touches at most 5dB physical clauses and each actual row touches at most six chunks (three variables, two layers). Coloring the actual move-conflict graph gives maximum degree <=25dB, so the best conflict-free color class has gain at least the sum of profitable gains divided by 25dB+1. Thus the sharpened majority batch bound under the earlier G>8B condition is 4(h-n/B)/(100B+1), and the arbitrary-recenter bound under G>10B is (4h-K-C_0-8n/B)/(125B+1). The earlier weaker published bounds remain valid. Combining moves in a conflict-free class is exact because their physical touched clause sets are disjoint; no source row is double-counted.

The present no-source-girth schedule may have larger components. It can always take the single best actual profitable move, or construct the actual conflict graph and use the measured independent-batch gain. Even for large components, direct evaluation of each atom on actual affected rows is polynomial, and strict iteration terminates in <=m steps whenever its measured condition continues to hold. The probabilistic method is thus a substantive acquisition rule, not just a sufficient condition phrased in terms of an unknown direction.

## 6. Exact monotone-repair law when all actual charges vanish

If C_0=P_0=U=0, the acquired schedule has no separating mandatory event and no optional collision (all these charges are positive on the relevant garbage occurrence). There are then no detached selector-only atoms. Every component signed-unit direction is coordinatewise conformal to v, by the exact cancellation accounting, even on selector coordinates of weight zero. Thus each component move is a genuine monotone repair by the full-atlas face theorem. Giving weight 1/4 to each actual component direction gives their exact sum v. Normalizing these weights is an actual finite probability law over monotone repairs with the specified common flip and witness switch marginals. More generally if the actually observed separated/collision count is zero despite a positive conservative bound, the same conclusion holds.

For the zero-charge case let M count minority variables in the current word. There are 2n+M false literal occurrences; 3h of these lie in currently bad clauses. The exact total number of two-ended mandatory events across layers is therefore 2n+M-3h. All are retained under C_0=P_0=0. Let z be the total number of weak unicyclic components of the two actual pseudoforests (including allowed parallel two-edge cycles). Each layer has n variable vertices, and component count equals number of vertices minus number of edges plus number of unicyclic components. Hence the exact total component count is
\[
 T=3h-M+z.
\]
For majority this simplifies to 3h+z. All T components have a nonzero truth direction; isolated vertices count, and there are no standalone selector-only atoms in the zero-charge case. By the exact two-layer sum, normalizing the equal component masses gives common truth flip and witness departure probability rho=2/T, each other head probability 1/T. Each currently bad physical clause is repaired with probability 4/T (equivalently it is repaired by four of the component moves counted with their actual layer labels). This can also be checked directly: in each layer the selected bad variable's component flips that literal true and keeps the witness; the chosen false head's distinct component flips that head true and switches the witness. They are distinct because same-false optional collision is absent. All components preserve every initially good row. For h>0, this law necessarily has T>=4, as the four components associated to a bad row must be different as actual layer-labeled moves. No generic existence is inferred from the counting identity.

This exact law is stronger than a collection of independently feasible row marginals. The schedule acquisition produced actual complete repair support words. It connects the geometric face theorem to a concrete probability law built from graph orientation bits and their true path correlations.

## 7. Limitations and non-overlap

The witness bound U is a computable conservative quantity, not the actual minimum collision cost. A long ancestry event can be present even if its optional chord is not a collision; correlated bits on repeated paths are handled exactly but can make the bound large. Breaking schedule components is a possible tradeoff, not guaranteed monotone improvement. There is no proof that U is uniformly small on all satisfiable sources, on all balanced exact-five sources, or on the primary Petrank reduction image. In particular high girth of the independently lifted native inventory says nothing by itself about source ancestry structure. The earlier girth partition theorem and this no-girth measured schedule theorem are complementary.

C7 independently confirmed that this ancestry/path conjunction schedule is distinct from its earlier majority marking, re-pairing and source menu LLL work. The underlying shifted-center metric and exact two-layer geometry were independently audited by C3; the full atlas and conformal law were independently audited by NAV. All constructions in this note use actual graph/table data and exact rational arithmetic. No fresh stock, retuned seed, unverified universal probability estimate, or NP inclusion is asserted.
