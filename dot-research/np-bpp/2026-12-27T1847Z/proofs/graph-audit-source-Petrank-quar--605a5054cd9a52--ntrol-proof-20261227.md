# Actual quartet singleton membership: constant-clause-component linear backdoor, exact supported matching characterization

2026-12-27. Pure source/matching combinatorics. Extends the actual GF2² quartet translation gauge by local release of true clause singleton components. The sole additional nonlinearity for selecting one physical PM in the dyadic support is singleton membership, not arbitrary unknown local GL2 bases. Complete witness-guided acquisition within a bounded number of released actual clause components, with a strict small connected signed-source control. No universal small backdoor or NP inclusion.

## 1. Exact state-selection membership and support completeness

Take the actual giant AB graph and actual four-PM dyadic bank from the previous notes. Every actual projected edge e has a subset S_e⊆GF2² of the four matching states selecting it. At each actual AB vertex the incident subsets partition all four states. Only sizes 0,1,2 occur. Actual occurrence variable W1 row has two double-state phase edges, and its original quartet phase function is affine p_k(a)=b_k+h_k·a.

Instead of forcing a physical local translation of ALL four states, select only one actual supported PM. Introduce one chosen original bank state q_v∈GF2² at each true AB vertex v (q here is local state label, not the number of clauses). Require for each actual edge e=uv the membership compatibility

1[q_u∈S_e] = 1[q_v∈S_e].

This exactly characterizes genuine perfect matchings on the dyadic positive support, with possibly several q representations per matching. Forward: for each actual vertex exactly one incident edge contains its chosen state, because sets partition all four. Endpoint agreement makes these local choices a real global matching covering every true endpoint. Reverse: given any actual supported PM, at each vertex choose q_v any member of its selected actual edge's nonempty state set; since other incident sets disjoint, all other edges at that vertex unselected, so membership agrees at both ends. No hidden global state needs to be the same across vertices.

Any such selected support PM extends to a full quartet decomposition using the same actual dyadic multiplicities: remove one copy of each chosen actual edge from the degree-four bipartite multigraph, leaving degree three; decompose into three actual PMs by regular bipartite matching extraction. Thus even if a selected state assignment q does not come from a quartet translation, it is physically legal and admits a true full bank rechart. We do NOT need to find arbitrary local permutations to obtain it.

At each W1 occurrence k the selected phase is p_k(q_{W_k})=b_k+h_k·q_{W_k}; impose the same ACTUAL source coherence equations p_k=x_{v(k)} with one original truth x_v. A coherent supported PM implies original source SAT by the giant W1 selector truth argument. Conversely every satisfying source truth can choose the first-listed witness whenever true, any true alternative otherwise; then zero-weight first-label garbage is never needed (first literal's used label either consumed by variable when false or by test when true). Hence a true coherent giant PM exists in this exact dyadic support for every source YES. The membership/coherence system below is therefore exact source SAT existence if all local membership equations are treated exactly. No unsupported completeness for translation alone.

For actual edges:
- |S_e|=0: membership compatibility automatic.
- |S_e|=2: S_e is affine line with nonzero normal h_e, so compatibility is EXACTLY the linear equation h_e·q_u=h_e·q_v, just as in translation gauge. No other restriction from an unknown linear part is necessary.
- |S_e|=1, S_e={a_e}: compatibility is the nonlinear two-endpoint condition (q_u=a_e) iff (q_v=a_e). The prior translation gauge imposes q_u=q_v, a sufficient but potentially STRICTLY stronger condition.

This identifies exactly where a one-state enlargement can occur: singleton state sets, not double-state lines. For every compatible arbitrary local permutation rechart, the preimages of its state0 obey these same necessary linear double-edge constraints; no need guess those permutations. Conversely any q solving the exact membership equations gives a real state0 matching regardless of how higher bank states subsequently colored.

If a singleton equality is violated but exact membership is respected, its two endpoint q values must be DIFFERENT and both in GF2²\{a_e}; six ordered possibilities. An edge-level backdoor counts such unequal singleton equations: guess a few actual edge IDs and these finite endpoint values, remaining constraints linear. The stronger actual clause-component version below uses the fixed dyadic structure.

## 2. Actual singleton edges form disjoint six-vertex clause components

In the chosen /4 bank, each variable phase edge has size2. The first-listed actual selector in each clause has size2 on each W1/Y2 side; its used Z garbage size0. The other two selector occurrences each give size1 W1 selector, size1 Y2 selector, and size1 garbage at their own used label. Unused-label garbage and other applicable phase edges have size2. Therefore ALL singleton edges in the actual giant AB graph form, for each actual clause separately, two physical length-three paths

W1_clause — Z1_occ — Z2_occ — Y2_clause

(one path for each small selector occurrence). Sharing their W1 and Y2 endpoints, they form one actual six-edge cycle on exactly six distinct vertices: the two clause vertices and two pairs of external actual Z endpoints. Different clause components have disjoint vertex sets because occurrence Z labels and clause private W/Y vertices distinct. These are the only singleton edges. Variable W/Y vertices themselves are not in singleton components. This is mechanical from the actual multiplicity/support identities, not a topological drawing assumption.

At an unreleased clause component, impose all singleton endpoint equalities q_u=q_v, equivalently its six local q values equal (full translation equality for that component). This is sufficient for every singleton membership condition there. At a released component instead require the true singleton membership conditions and allow any of the at most 4^6=4096 explicit local state assignments to its six vertices. Enumerate and verify each by its actual six singleton sets. No clause of the original source is deleted, and no native physical row is paid. Release means only allowing nonlinear local state choices for that true clause-owned singleton component while still constructing a genuine support PM with all actual source coherence.

For clarity the local component also admits a matching interpretation independent of exact q labels: each of its six vertices has one double-state edge and two singleton edges; once the double-edge selection bits are fixed, vertices not covered by double edges must be covered by an actual matching in the singleton 6-cycle. This is a bounded actual local relation (e.g. even parity necessary but not sufficient). We use exact constant-size membership enumeration, not a guessed parity replacement or unproved global tractability.

## 3. Complete actual clause backdoor acquisition by Gaussian contradictory cores

Fix a budget b on the number of released true clause components, or equivalently components on which q is not constant. (A release whose q values happen equal is unnecessary, can be removed from a comparator.) We seek actual coherent supported PM under this budget.

Maintain in a search node a set of released actual clause IDs and a chosen valid local q assignment for each. The remaining feasibility system is linear over GF2:
- exact membership equations for all double-state actual edges;
- all actual source occurrence coherence equations;
- full q equalities for singleton edges of all unreleased clause components;
- unary two-bit pins realizing the local assignments of released components.

All actual equation owners recorded; zero-state edges automatic. If Gaussian consistent, reconstruct q and select the actual supported edge iff its state membership is one at its endpoints, check true matching endpoints/edge identities, check source phases/coherence and true witness literals. This is an exact original SAT solution (backfill via verified compiler), never a relaxation-only answer.

If inconsistent, Gaussian derivation yields an XOR of actual equations with zero left side and RHS one. Consider the actual unreleased clause IDs whose singleton-equality equations occur in that core. If none, no extending solution respecting current chosen local assignments can exist: all other equations are exact necessary constraints retained for every further release. Otherwise any comparator solution extending the current choices MUST release at least one of those clause components. If it kept all those unreleased, all equations of the contradiction would still hold. Branch on each distinct such true clause owner; for that component enumerate its ≤4^6 actual valid local q assignments and fix the chosen one. One can restrict enumeration to nonconstant assignments when counting truly necessary releases. The old equalities in that component are removed; exact membership there ensured directly by the fixed valid local pattern. Recompute Gaussian. Core minimization optional via exact tests, not needed.

Every branch increases released-component count by one. At any visited node consistent with a comparator of budget≤b, either already success or at least one contradictory-core clause is among its remaining necessary releases, and its valid local pattern appears in the enumeration, giving a compatible child. Thus by induction some branch succeeds within b if any such comparator exists. Conversely any success is exact. Exhausting the search excludes the defined b-release supported-assignment class, not arbitrary source SAT unless full unrestricted release allowed. The search has at most (4096·q)^b times polynomial exact Gaussian/verification work, where q is number of actual clauses; QP for b=O(log input). The single-edge version above similarly branches on actual singleton equality IDs and six unequal endpoint assignments, at most (6·#singleton_edges)^k input-polynomial for k broken singleton equalities. Clause count and edge-break count are different measured resources. No universal small budget assumed.

A mixed partial-coherence/true-release search could also branch on actual occurrence soft equations as in the translation note: each violating occurrence bounds at most one false selected source witness, whereas released singleton clauses still respect exact actual membership and do NOT themselves count as violated clauses. Such mixed budgets require separate explicit branch bookkeeping. The present theorem is exact coherence, with no source row sacrificed.

## 4. Strict connected signed-source control where ONE release succeeds and full translation fails

Use four actual proper distinct clauses, two blocks with shared w and u:

A1=(v_A OR w OR z_A),    A2=(v_A OR u OR z_A),
B1=(v_B OR w OR z_B),    B2=(v_B OR NOT u OR z_B).

Variables v_X,z_X are private to their block, w,u shared across blocks. All occur twice, actual source connected. Listed order defines dyadic first selector weights. This modifies the earlier positive translation control so the second small-selector variable is shared with opposite literal polarity.

Use global bank state (a,b)∈GF2², local b_X=b in A, b+1 in B. Set W-phase pairs for v_X=(a,b_X), for z_X=(1−a,1−b_X), shared w phase1−a at both its occurrences, shared u phase1−b at both (its negative B2 literal is true on local state00 just as A2's positive u literal). W1 selector pair in each block at local states 00,01,10,11 is respectively (second,second), (z_X,v_X), (v_X,z_X), (v_X,v_X). At unequal states swap actual v/z choices between the two clause positions on Y2 side; at equal states selectors align. Actual Y variable matching exists as in the prior two-occurrence proof: when v or z phases differ, its selected triple labels are three labels, the Y-side opposite clause witness consumes the formerly unused-in-variable label, and remaining two labels cover the two genuine Y rows; coherent shared w,u take the same original variable triples as W side, selected tests on them are aligned. Garbage on omitted labels. Every physical edge's multiplicity remains exactly the prescribed dyadic /4 law. All four original global states fail coherence because A needs a=b while B needs a≠b for v/z.

Full translation gauge is now inconsistent, in contrast with the earlier control sharing w only. One can see it directly in directional constraints: inside each block the v/z occurrence-to-clause paths impose equality of a-readouts and of b-readouts between its two singleton clause translation nodes (unused label paths link W occurrence to the other Y occurrence, used labels to its actual clause; W/Y clause translations equal via singleton paths). Shared w across A1/B1 propagates the a-direction readout via its double variable paths. Shared u across A2/B2 propagates the independent b-direction readout, including the cross occurrence shift with one positive and one negative used label. Hence the two block clause translations must have the same a and b coordinates. Coherence of v_A then demands t_a=t_b, while coherence of v_B demands t_a=t_b+1, impossible. The standalone Gaussian check independently confirms infeasibility on the full actual generated edge sets.

The exact deterministic replay enumerates actual valid local assignments for only one released clause, trying actual clause order and lex state patterns. It finds a solution releasing clause A1 (ID0) after 66 membership-valid local assignments tested. Reconstructed true state0 matching has coherent phases and actual truth

(v_A,z_A,v_B,z_B,w,u)=(0,1,1,0,0,1),

chooses actual witness positions [2,1,0,0] (zero based) and satisfies every original clause. All actual edge membership agreements and perfect matching endpoint uniqueness are directly checked. Thus a SINGLE true singleton-component release strictly extends the fixed quartet translation class; not just a potential algebraic representation. This is a small easy strict structural control, not a hard example or native girth claim. No fixed ID0 replay retune or additional hard stock.

Portable artifacts:
- graph_petrank_quartet_singleton_clause_release_strict_control.py (4863 bytes, SHA256 a9452e2bf4f300b2583c2ee8536d0861f5054a4fc2101288c7214e53824b29c7).
- graph_petrank_quartet_singleton_clause_release_strict_result.json (1352 bytes, SHA256 6a1c60bf19014ea47faa56c868cf52f94282630cd438129cfd262654cb293950), includes exact local-state assignment and actual selected matching IDs for independent verification.

## 5. Scope

The only nonlinear selection obstruction after actual four-state membership linearization is the true singleton clause component constraint; bounded release acquisition retains every true source clause and exact physical matching. A general source may require linearly many releases or other structure, and allowing unrestricted release simply recovers the original supported source SAT problem. This is not a universal NP improvement. The proof is a conditional bounded actual clause-group backdoor with explicit true witness backfill.
