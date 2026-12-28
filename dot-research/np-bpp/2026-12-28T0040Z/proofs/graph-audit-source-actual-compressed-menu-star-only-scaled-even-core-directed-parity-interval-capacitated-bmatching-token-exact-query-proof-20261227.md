# Exact star-only scaled-even core query via directed parity intervals and capacitated b-matching

This is an exact positive subclass of the parity-network-flow boundary, not a reserve certificate. It uses the additional actual structure that all even/core directions form only a star (one grouped interval per nonroot), and can handle arbitrary ordinary exception graph, arbitrary binary capacities, and either orientation of each core or exception edge. No general parity-flow or native B2 solver claim.

Input is the verified complete-coin bounded count query with all actual affine offsets and old-menu dependency rows retained. Require an actual integer direction representation as follows: in reduced graph divergence coordinates, on each nonroot vertex i there is exactly one core direction of the form twice the incidence of the edge joining i to its component's root o (either orientation), with count t_i∈[0,S_i]_Z. All OTHER directions are ordinary oriented incidence columns on that component, each count f_j∈[0,U_j]_Z. No other even edge directions. The core star gives full real rank and image lattice 2Λ. If a given representation has separately retained complete-coin groups for ordinary root-leaf edges parallel to star directions, the theorem also permits them; each group must be a verified disjoint subset of actual old bits with complete own interval. Maximal line grouping is not required for correctness. Zero directions can be backfilled arbitrarily. Signed original intervals are shifted to these nonnegative ones along with the target. Components solve separately; no exception connecting different core components is admitted. All representation and capacity assumptions are mechanically checked, not inferred from arbitrary chart data.

## 1. Exact elimination of each core count

Let b_i be the requested actual divergence target in full vertex coordinates, restoring the root coordinate by zero total in each component (reject nonzero total when supplied). Let ε_i=+1 if core edge direction is i→o and −1 if o→i. Let

    z_i = Σ_(ordinary out of i) f_j − Σ_(ordinary into i) f_j.

At nonroot i the actual equation is

    z_i + 2 ε_i t_i = b_i.

Eliminating t_i∈[0,S_i]_Z gives the exact condition

    z_i ∈ [min(b_i,b_i−2ε_i S_i), max(b_i,b_i−2ε_i S_i)]_Z,
    z_i ≡ b_i (mod 2).

Conversely such a z_i determines t_i=(b_i−z_i)/(2ε_i) as an integer in its original bounds. There is no additional independent root equation, because every direction has total divergence zero and all nonroot equations and target total zero imply the root equation. This elimination is special to the star: each nonroot is incident to exactly one core direction, so its parity interval is independent of all other eliminated core counts. Additional even nonstar edges would invalidate this reduction in general.

## 2. Directed ordinary flow as token degrees

For each ordinary directed arc j=(u,v), capacity U_j, regard its U_j abstract integer units as tokens. Assign f_j of them to its tail u and U_j−f_j to head v. These are real integer allocations, not a direction sign relaxation. Let I_i=Σ incoming ordinary capacities, O_i=Σ outgoing capacities, and D_i the total number of tokens assigned to vertex i. Then exactly

    D_i=z_i+I_i,

and any allocation of every arc's tokens to its two endpoints corresponds to one legitimate ordinary flow f_j in its box.

For each nonroot i translate the divergence interval of Section 1 by I_i, intersect with its physical token incidence interval [0,I_i+O_i], and retain parity p_i=(b_i+I_i) mod2. Let g_i be the smallest integer in the resulting interval with this parity and F_i the largest. If interval contains no integer of that parity, reject. Otherwise the allowed token degrees are precisely g_i,g_i+2,…,F_i. These are explicit integer bounds, with 0≤g_i≤F_i≤I_i+O_i and F_i−g_i even.

The root token degree has no direct core-elimination constraint. But the total assigned token count is the constant U_total=Σ_j U_j in its component, so any allowed degree vector at nonroots forces root parity

    p_o = (U_total−Σ_{i≠o} p_i) mod2.

Impose at root the full interval [0,I_o+O_o] restricted to this parity; compute its g_o,F_o by the same clipping. This loses no actual feasible assignment, since its root parity is already forced by the total. If no root-incident ordinary edges, this just verifies the required root parity zero. The resulting exact problem is assign every arc's tokens to its endpoints so that every vertex degree is in its specified parity interval. No additional coupling to core variables is needed. Ordinary loops have zero divergence and can be chosen zero and omitted (their old bits backfilled zero).

## 3. Direct ordinary perfect matching for small total capacity

For clarity a simple polynomial-size-in-total-capacity witness construction is as follows. Create U_j distinct token vertices for each arc, adjacent to the slots of its two endpoints. At each actual vertex i create F_i distinct slot vertices; g_i are mandatory slots adjacent only to incident token vertices, and F_i−g_i optional slots also form a clique among themselves. No other edges. A perfect matching assigns every token exactly one endpoint slot. Each vertex i receives at least g_i and at most F_i matched token slots. Remaining optional slots are paired internally, so the number received has parity F_i, the prescribed parity. Conversely any valid token allocation of degree D_i can fill all g_i mandatory slots first (all incident tokens connect to all slots at i), fill D_i−g_i optional slots, and pair the F_i−D_i unused optional slots arbitrarily in their clique (even by parity). Thus this matching is an exact equivalence, with actual flow and core-count backfill. It handles arbitrary directions and root parity, not just a bipartite sign gauge.

The expansion is polynomial in Σ U_j, not necessarily binary input size. This is sufficient when physically bounded or explicitly unary capacities occur. The following compact capacitated construction removes that numerical dependence.

## 4. Binary-capacity compact exact b-matching gadget

For each ordinary arc j=(u,v) create a single fresh token vertex A_j of prescribed exact degree U_j in an undirected capacitated b-matching. Add edges A_j-u,A_j-v each capacity U_j. Their nonnegative integer multiplicities sum U_j. Let the multiplicity toward u be f_j, toward v then U_j−f_j. Thus this is exactly the compact version of assigning all its tokens.

For each original vertex i set its exact matching degree F_i. Let C_i=(F_i−g_i)/2. If C_i=0 add nothing. Otherwise add fresh vertices a_i,b_i each with exact degree C_i and the three triangle edges (i,a_i),(i,b_i),(a_i,b_i) each capacity C_i. Their exact degree equations give

    x_(i,a_i)+x_(a_i,b_i)=C_i,
    x_(i,b_i)+x_(a_i,b_i)=C_i,

so both incidences at i equal one integer l_i∈[0,C_i], with x_(a_i,b_i)=C_i−l_i. They contribute exactly 2l_i unused token slots to i's required degree. Consequently the ordinary token edges at i have sum F_i−2l_i, precisely its original allowed parity interval. Conversely every allowed token degree D_i determines l_i=(F_i−D_i)/2 and all triangle edges, within exact capacities. The triangle is a loopless two-unit unused-quota gadget and needs only two vertices and three edges regardless of capacity size.

The complete graph has one actual vertex per direction endpoint, one token vertex per ordinary group, and at most two additional vertices per endpoint. All capacities and required degrees are encoded in binary polynomial length. We must solve exact capacitated b-matching with prescribed degrees. This is standard through the integral capacitated b-matching polytope and polynomial-time blossom separation (primary Letchford, Reinelt and Theis, *Odd Minimum Cut Sets and b-Matchings Revisited*, SIAM J. Discrete Math., https://epubs.siam.org/doi/10.1137/060664793 , revisiting the Padberg–Rao separator). One direct use is to optimize the sum of integer edge multiplicities with degree UPPER bounds equal to the prescribed degrees and actual edge capacities. The known b-matching polytope is their convex hull, with an exact polynomial-bit separation algorithm; exact LP optimization/vertex backfill gives an integral maximizer. A perfect capacitated b-matching exists iff its maximum total multiplicity equals half the sum of all prescribed degrees (reject odd total); reaching this upper bound forces every single degree saturated. This avoids numerical expansion and uses only polynomial-size objective/bounds. No new b-matching algorithm is claimed.

Every exact b-matching yields original ordinary arc flows f_j, all prescribed parity interval degrees, then core counts t_i by Section 1. Verify the original actual Vq=d and reconstruct original Boolean menu evaluations using the complete-coin group witnesses. Conversely any original valid query gives these exact multiplicities. Hence on the verified star-only class the algorithm decides membership exactly, no reserve/no modular case enumeration and no UNKNOWN except failure of the structural assumptions. Its polynomial bit bound includes arbitrary binary capacities.

## 5. Fixed tiny directed signed controls

Take root o, three leaves1,2,3. Core orientations o→1, 2→o, o→3 with count capacities (2,1,1) and doubled incidence. Ordinary directed cycle arcs 1→2,2→3,3→1 with capacities (3,2,1). A true feasible core count (1,1,0) and ordinary flow (2,1,1) has target full divergence (0,−1,1,0) in order (o,1,2,3). Incoming ordinary capacity vector on leaves is (1,3,2). Core elimination and clipping give degree intervals/parities: leaf1 [0,4] even, leaf2 [2,4] even, leaf3 [2,2] even; root [0,0] even. The exact matching gadget's token degree conditions therefore reconstruct the valid signed flow.

Also retain a separate ordinary group o→2 capacity1, parallel to the normalized core edge direction but with its own old bits; this is allowed by the verified disjoint grouping scope. Set its flow to1 in the above word, giving target (1,−1,0,0). Now total tokens seven, all three leaf parities still even, so root token parity must be odd. Its unique incident token slot is forced occupied. Since o is the arc's tail, root token degree one reconstructs its desired flow one. This tests nontrivial restored root parity and opposite core orientation. A separate impossible signed target (−3,1,1,1) in the first graph has odd root parity but no root ordinary token incidence, and is exactly rejected by clipping.

Companion exact finite replay enumerates original integral counts and independently parity token assignments and compact gadget degrees to confirm all three cases, including full witness reconstruction. No stock rerun or physical native claim.

## 6. Scope

This exact tractability subclass is strictly additional to the classical parity-flow boundary: the hardness embedding previously added a full connected even star to arbitrary preexisting even directions, but did not make the **entire** core a star. General parity flow cannot be reduced by the independent leaf elimination in Section 1. The positive theorem thus does not contradict the known hardness. It requires the full augmented query direction matrix (including old affine/dependency coordinates) to have the verified star-only representation; it does not acquire such a chart on arbitrary raw source inventories. No general NP inclusion, native physical gap assertion or universal graph-semantic compression follows.
Fixed replay files graph_star_even_core_bmatching_signed_control_20261227.py and graph_star_even_core_bmatching_signed_control_20261227_result.json. Complete enumeration independently compares all original core and ordinary count choices with every token allocation and forced compact absorber degree solution in the small cases: feasible solution counts 3,3,0 respectively, matching exactly. Also scale the first case's capacities and divergence by k=2^40. The explicit witness core (k,k,0), ordinary (2k,k,k) and exact token/absorber degrees is checked with integer arithmetic. The largest absorber capacity 2k exceeds two trillion, but compact graph size stays fixed. This last control verifies one constructive binary-large witness, not an exhaustive large-capacity solve or a benchmark of the classical b-matching routine. Its old complete-coin affine menu can be represented with O(log k) actual bits per group as before.
