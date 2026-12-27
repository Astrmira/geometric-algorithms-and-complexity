# Actual private-region / exterior-scope composition: centered interaction cutrank, true shared-label width, paid scope acquisition and pendant tree criterion

2026-12-27, NAV. Pure finite ordinary signed source mathematics. This composes the exact private failure-profile / grouped-summary menus into a global, graph-acquired solver when a VERIFIED combined interaction/label separator width is low. Classical rank-decomposition algorithms and ordinary dynamic programming are credited. New aspects are the actual region-scope bilinear objective, genuine local difference witnesses, integer-valued cost summary (rather than a rational basis state), raw shared-label truth consistency, monotone whole-scope physical payment, and a strict tree-independent pendant-width comparator. Independent analytic actual positive and negative controls included. No fixed-stock rerun, no universal low width or NP⊆QP/BPP assertion. Saved locally for root's archive/push.

## 1. True local menus, actual exterior scopes, and the global model

Consider a normalized weighted ordinary signed source (initially proper OR3), with distinct actual raw label IDs and original row owners. Nonnegative integer row weights for the count-time bound below; unit weights measure actual failed physical clauses. Rational weights can be scaled but resulting integer weight sum enters the complexity (pseudopolynomial for huge weights). Remove tautological rows as always true and record exact empty-row constants. Earlier verified true projections/backfill may supply current symbolic weighted rows with their original physical loss certificates; distinguish symbolic row weight from a unique physical row unless earlier proof supplies one-to-one ownership.

Select disjoint actual private regions R, each with a genuinely private raw variable set I_R whose labels have NO occurrence outside that region in the current source. Remaining shared labels are exterior. Different private regions have disjoint private variables. For each region row i, decompose its actual literal disjunction as A_i(private)∨D_i(exterior). For each distinct exterior disjunction D, define actual grouped cost
    g_{R,D}(h_R)=Σ_{i∈R:D_i=D} w_i·1[A_i(h_R) false].
For any one consistent exterior word y, row loss of the region equals Σ_D g_{R,D}(h_R) b_D(y), where b_D(y)=1[D(y) false]. Empty exterior scopes b=1 give a local private unary cost; tautological exterior scopes always contribute zero. No cloned variable bits or independent copies of identical exterior truth.

Suppose each region has a COMPLETE genuine profile menu M_R over its g_{R,D} vectors, with a real private raw-word witness for every profile. Earlier exact private failure covariance rank/menu acquisition, grouped count support over true private components, bounded internal enumeration, etc. can supply such menus on their proved scopes. This theorem requires that local menu preparation is correct and feasible, not that arbitrary SAT private regions can be solved in polynomial. If using a restricted local menu of true witnesses instead, the global optimizer is exact only on that restriction; exact original target completeness requires true full menu or a separately proved existence-safe restriction.

A region atom R chooses one menu state z_R with its genuine local g values and saved private witness. Every distinct nonconstant exterior scope D is assigned to a scope atom. A scope atom chooses actual raw bit values on its actual exterior literal labels and outputs its real Boolean b_D. If multiple regions use the same normalized actual literal set D, they may share this ONE scope atom. Different scopes may share raw variables; those choices must be equal on EVERY actual shared label. Original clauses outside all private regions can be included as scope atoms and their weighted failure costs are local UNARY costs. If several actual outer-only rows have the same D, sum their weights with exact owner bookkeeping. One may group several scopes into a packet atom with a genuine local assignment/menu on their union labels; then b-vector features are all computed from that one state. But grouping is optional: single-scope atoms and the raw boundary mechanism below allow arbitrary overlap.

The global true objective over all atom choices that are raw-label coherent is
    cost(z,b) = constant + Σ_region c_R(z_R) + Σ_scope c_D(b_D)
                 + Σ_{R,D} g_{R,D}(z_R) b_D.
Here c_R covers its empty-exterior group and any genuine remaining local costs; c_D covers exterior-only actual clauses and local constraints/costs. Every term is integer, every coupling is one actual profile weight times an actual signed-disjunction failure bit. The row owner groups are disjoint, and no actual physical loss is counted more than once. Full private menus and actual exterior truth make this objective EXACTLY the original weighted failure optimum, with backfill by concatenating independent private witnesses and a single exterior word. Conversely every original word induces genuine coherent atoms at the same cost. If some local hard constraint is imposed, it must be actually target-necessary or otherwise clearly specify the restricted model; exact weighted optimum over unrestricted approximate words is then not asserted. Hard local target feasibility can be handled by excluding illegal local states.

This framework is specific to actual min-private-profile cost factors, not a general low-degree coefficient abstraction of arbitrary truth functions. It is compatible with earlier positive-only Möbius or other safe projections, but in that case exact/near claims about original rows inherit those proven backfill inequalities.

## 2. Centering by true local variation, symmetric integer interaction matrix

For each atom v let x_v denote its interaction feature vector: for a region, its actual g_{R,D} coordinates; for a scope/packet, its actual failure bits. Actual pairwise cost is bilinear, written
    Σ_{u<v} x_u^T H_uv x_v,
where H_vu=H_uv^T, and H_uv nonzero only between region and scope/packet (actual group incidence). Weights may be on region g coordinates as above, leaving H selectors 0/1. Local unary cost can depend on the whole atom state, including raw bits. Atom features alone need not identify all raw port assignments; raw consistency handled separately.

Choose ANY genuine local baseline x_v^0 for each atom, not presumed globally coherent or optimal. Write Δx_v=x_v−x_v^0. Bilinear expansion absorbs all baseline-baseline terms into one known constant, cross baseline/difference terms into an adjusted local unary, and leaves exactly
    Σ_{u<v} Δx_u^T H_uv Δx_v.
Adjusted unary values may be signed; finite minimization remains exact. This algebra works for every actual tuple, even if baselines globally disagree on raw shared labels.

For each atom choose a basis of its feasible feature-difference span consisting of actual local differences
    d_{v,1},...,d_{v,r_v},
each obtained as x_v(real state)−x_v^0. This is exact Gaussian from local menu feature vectors (region or packet). All feasible Δx_v equal unique rational combinations of these basis directions. For one nonconstant ordinary scope atom, b_D∈{0,1}, choose actual states with failure0 and failure1, r_v=1. Existence is immediate for normalized nonempty non-tautological OR (set its literals all false / one true). Empty/tautological scopes need no variation; absorb as unary/constant. Do not invent feature directions from a nonreal local profile.

Construct symmetric integer matrix W on the disjoint union E of all atom basis direction IDs. Zero blocks on same atom and all non-interacting atoms. Cross block entries
    W[(u,i),(v,j)] = d_{u,i}^T H_uv d_{v,j}.
These are actual difference-pair interaction values; integer when weights integer. The matrix is symmetric and, for single scope atoms, bipartite between region directions and one direction per nonconstant scope. The grouping of all directions of the same atom is retained: no cut splits one atom's choices.

For a set S of whole atoms, write E_S for its basis direction IDs and define
    ρ(S)=rank_Q W[E_S,E_barS].
This is the actual centered INTERACTION cutrank. It measures variation that can affect the opposite side, rather than raw graph edge count or private label dimension. It is exact Gaussian, not an approximate low-rank regression. Centering baselines removes large constant/unary features; using true feasible variation can lower cutrank substantially.

## 3. True raw label boundary and symmetric submodular combined cost width

For exterior raw label v let P_v be the actual set of scope/packet atoms that contain its truth bit. Define
    B(S)={v : P_v∩S≠∅ and P_v∩barS≠∅},
    b(S)=|B(S)|.
Region atoms have no exterior raw bits, only g menus. Scope atoms with identical exterior D may be merged into one, but different scopes sharing a raw label are tied by this boundary mechanism. This is the actual hypergraph vertex boundary over labels, not number of scope copies.

Both ρ and b are symmetric submodular integer functions on atom subsets, with value0 at empty.

Proof for b: each label contributes indicator that its actual atom set P_v is split by the cut. For two sets S,T, if neither splits P_v, intersection/union do not split it. If exactly one splits, the other either contains P_v or misses it, so exactly one of intersection/union can split. If both split, sum of indicators for intersection/union is at most2. Thus submodular on each label; sum gives b.

Self-contained proof for grouped cutrank ρ over Q. Let E be all feature direction IDs, V=Q^E. Consider the graph linear subspace
    Γ={(z,Wz): z∈V} ⊆ V⊕V,
with dimension |E|. For S atoms let E_S^2 be the subspace of V⊕V with both coordinate halves supported in E_S. Define
    g(S)=dim(Γ∩E_S^2).
Intersections obey E_S^2∩E_T^2=E_{S∩T}^2 and sums lie in E_{S∪T}^2. Therefore
    g(S)+g(T)
      = dim[(Γ∩E_S²)+(Γ∩E_T²)] + dim(Γ∩E_{S∩T}²)
      ≤ g(S∪T)+g(S∩T).
So g is supermodular. Moreover a vector (z,Wz) belongs to Γ∩E_S² iff z is supported in E_S and W[barS,S]z=0, hence
    g(S)=|E_S|−rank W[E_barS,E_S].
Since W symmetric,
    2ρ(S)=|E|−g(S)−g(barS).
The RHS is symmetric submodular, proving claim. This handles arbitrary grouping e.g. many feature directions per region. Rank is over Q, not a specific finite field; exact rational Gaussian.

### Cost width, not just dimension

Let W_tot be the sum of the nonnegative actual row/group weights in the current objective (or any verified bound covering all interaction coordinates). For integer current weights, define
    Λ = ceil log2(2 W_tot+1),   κ(S)= b(S)+Λ ρ(S).
If W_tot=0 all actual coupling is zero; use Λ=1 if convenient. κ is an integer-valued symmetric submodular connectivity function with κ(empty)=0. Λ is needed because one interaction coordinate is an INTEGER weighted count, not a single bit. Proof of the integer bound in §4; with negative adjusted unary terms after centering, coupling count range is still bounded by true original nonnegative weights. If arbitrary rational weights, use exact common scaling and its measured W_tot, which can be huge; state count is pseudopolynomial in that numeric range, no hidden bit-complexity claim. One can use smaller independently verified cut-specific coordinate ranges in measured DP, but automatic submodular acquisition is for this uniform certified κ, not arbitrary optimized width expressions.

A subcubic decomposition tree has exactly one leaf per actual atom, edges giving atom cuts. The tree CAN be acquired mechanically under a small κ branchwidth comparator (not necessarily given). Invoke classical deterministic symmetric-submodular branchwidth approximation of Oum–Seymour, with exact Gaussian/label-count oracle; for its general singleton bound formulation see Korhonen–Oum, Branch-width of connectivity functions is fixed-parameter tractable, arXiv:2601.04756v2, Theorem 5.3, https://arxiv.org/pdf/2601.04756 . Original primary Oum–Seymour, JCTB 96 (2006) 514–528, https://mathsci.kaist.ac.kr/~sangil/pdf/rwdfpt.pdf . The general theorem returns a decomposition of width ≤3k+c or verifies branchwidth>k in 2^{O(k+c)}poly oracle time, c=max singleton κ. If c>k it immediately implies width>k; under width≤k, c≤k, so acquisition time 2^{O(k)}poly and result width O(k). Every returned cut is independently evaluated by exact current κ. A large-width certificate is not source SAT NO. For k=O(log²N) and bounded exact weight arithmetic, this is quasipolynomial structural acquisition. No general small κ theorem.

Graph sufficient condition: suppose a verified tree decomposition of the atom graph augmented by edges joining atoms sharing any raw exterior label has bags T whose summed atom bound
    Σ_{v∈T} (number of exterior label ports of v + Λ r_v)
is ≤K. Assign each atom leaf to a bag containing it; replace bag nodes by subcubic junction trees linking incident bag edges and assigned leaves. For any resulting leaf cut between different bags, communication crosses their bag intersection, and for a cut within one bag junction all cross interaction edges must incident that bag (nonbag atom's connected bag subtree lies in one branch, and graph edge must occur in a common bag). Similarly any shared raw label crossing such cut belongs to a bag atom: its occurrence atom set is a clique in augmented graph and a crossing pair needs a separator endpoint. Thus cross W rows/columns are covered by bag direction indices, rank≤sum r_v of bag, b≤sum label ports, κ≤K. This is a sufficient graph structure, but cutrank can be much smaller than this vertex-separator bound, as the example below shows. Automatic κ acquisition does not require an existing tree decomposition.

## 4. Exact DP with REAL integer outside interactions and shared raw bits

Root a verified subcubic decomposition by subdividing one edge. For any node side S choose k=ρ(S) independent columns of W[E_S,E_barS], by exact Gaussian. Each column corresponds to an actual outside atom direction d_{v,j} (the difference of two real local feature states).

Given a genuine choice of local atom states in S, its interaction summary on selected columns is
    s_l = Σ_{u∈S} Δx_u^T H_{u,v_l} d_{v_l,j_l}.
Each coordinate is an INTEGER evaluation against an ACTUAL outside feature difference. We do NOT enumerate rational coefficients of Δx in its local basis. Because the selected columns span the true cross matrix column space, these k integers determine the linear cost contribution against EVERY possible outside tuple of actual feature states: each direction column's value is the same fixed rational combination of these summary evaluations, and any outside feature tuple is a combination of its local directions.

Bound magnitude of s_l by W_tot. If the reference outside direction is from a region, each coordinate difference of its g profile has absolute value ≤sum true weights of its actual owner group D, and all interacting inside scope/packet Δb feature bits have absolute value≤1. Sum across D≤W_tot. If the outside direction is a scope/packet, each d failure-bit difference has magnitude≤1, inside region Δg each bounded by its actual owner-group weight; sum≤W_tot. Each actual physical/source group counted once in the interaction. Thus |s_l|≤W_tot (or a separately verified larger bound if using another measured weighted encoding). Number of possible summaries ≤(2W_tot+1)^ρ. This is why Λ appears in cost width; rank over rational field need not control coefficient denominators in arbitrary basis, but these particular state coordinates are real integer evaluations.

The other state coordinates are the actual raw bits on B(S), enforcing exterior truth consistency. A partial choice is feasible when every local atom state is genuine and all raw labels shared among atoms inside S agree. Two such partial choices are equivalent for extension if their raw bits on B(S) and interaction summary agree. They impose the same raw compatibility with any outside tuple, and have exactly the same total bilinear cross cost against that outside tuple. Keep one actual witness with smallest internal cost per equivalent state. Internal cost includes actual adjusted unary terms of atoms in S and all centered interactions whose both endpoints lie in S, not any outside interactions.

At a binary node S=S_1⊔S_2:
1. Combine feasible child states if all raw labels occurring in both children have equal bits. Such labels were in both child boundary sets and hence explicitly stored.
2. Cross interaction between children is independent of which witnesses of these summaries are used: replacing child 1 by another same-state assignment does not change its interaction against any tuple in child2, and vice versa. Compute it from retained actual witnesses. Sum child internal values and cross contribution.
3. Parent boundary bits read from children carrying them (if a label appears in both, compatibility already enforced).
4. Parent interaction summary evaluate against its chosen actual outside columns using joined witnesses; equivalently reconstruct the corresponding child outside column evaluations and add. Either way exact integer values.
5. Keep min internal cost actual joint witness for resulting parent state.

Induction: any actual word on S restricts to child states, replacing each child by its retained min witness preserves all compatibility and interactions both to sibling and outside. So no optimal state lost. Conversely every retained combined witness is genuinely feasible in S. At root there is no outside interface, choose minimum actual cost plus centering constant. Concatenate real exterior raw-label choices (all shared equality enforced) and each region's saved actual private witness. Evaluate original actual source rows physically. No fictitious summary/state accepted.

Leaves:
* A region atom iterates its exact local menu, with real private witness and unary value; no raw exterior port bit is implicitly assigned by a region profile.
* Scope atom with single actual OR disjunction D need not enumerate all its potentially many raw labels. Only enumerate its bits on B({D}), and actual failure bit feasibility. A failure=1 requires every shared literal false and all unshared literals false (can assign the latter accordingly); failure=0 possible if any shared literal true or a free unshared literal can be set true. Store one actual local raw assignment for each feasible option. Normalized nonempty non-tautology ensures the stated feasibility; empty/tautological scopes already constants. If a raw variable appears nowhere else, its local choice has no future compatibility effect. This gives at most 2^{b({D})+1} genuine leaf options even for wide exterior scopes.
* Packet atom with multiple scopes needs its genuine realizable local menu including raw boundary bits and actual failure features, plus local unary costs. It may enumerate small raw packets, or use prior exact failure-profile rank/menu conditional on boundary pins; require an actual correct backend, not a guessed independence of scope bits. Simpler universal construction uses one atom per distinct actual scope as above, so no packet-menu assumption beyond single ORs.

State count ≤2^{b(S)} (2W_tot+1)^ρ(S)≤2^{κ(S)}. If decomposition width w, naive child-pair combination ≤2^{2w}poly per node, actual witness storage/backtracking polynomial overhead. Add the work of preparing genuine private region menus. Thus total 2^{O(w)}poly plus local menu work. Combining automatic acquisition, hidden κ width k=O(log²N) and QP actual local menus implies conditional QP global exact weighted solver, not universal NP⊆QP. If all old rows positive/unit and no pay, exact min0 equivalent actual SAT, verified backfill. If costs are prior near-safe projected objectives, evaluated output gives original failure bound by their own backfill. No generic lower actual near claim from a large width.

## 5. Mechanical paid WHOLE scope acquisition on any fixed atom decomposition

Using SINGLE nonconstant scope atoms (one feature direction per actual distinct D), there is a useful monotone actual deletion structure. Region atoms/profile menus stay fixed; paid token is an entire scope atom D, removing ALL its region group interactions and outer-only row costs from the retained objective. Charge
    c_D = sum of actual row weights of all owner groups assigned exterior scope D, across all regions and actual outer-only rows.
For original unit physical rows these owner sets are disjoint; each actual paid row counted once, even when same scope cost appears in many regions. If symbolic rows arise from previous exact or near-safe projection, c_D is the proved upper-bounding weight under that trace, not necessarily one physical row per owner. Region constant D=empty terms remain unary, tautological scopes have zero loss, no fake deletion item.

After paying D, its feature direction and raw occurrence atom disappear. Keep complete original genuine menu for each region and fixed feature-difference coordinates; simply remove the paid interactions/actual scope feature. Retained objective min over full menu still exactly respects the retained costs (some profile choices may now have identical cost; no loss). Recompute centering constant/unary terms for retained interactions only. W for retained atoms is exactly a submatrix of the original centered W (possibly retaining unnecessary zero region directions). Raw boundary labels counted only among remaining scope atoms. Thus for a FIXED leaf decomposition, both cutrank and b never increase under paying atoms. We can leave removed leaves as zero singleton dummy leaves to preserve all cut partitions.

Given any hidden allowed paid-scope comparator attaining ρ(S)≤k_ρ and b(S)≤k_b on all fixed cuts, mechanically acquire a constant-factor bicriteria paid set by two types of true witnesses.

### Rank witness

If current rank at cut exceeds K_ρ=k_ρ+ℓ_ρ−1, choose an actual nonsingular square minor of order k_ρ+ℓ_ρ of the cross matrix, Gaussian. Because W bipartite region directions ↔ single scope directions, any nonzero determinant term matches region rows to scope columns and scope rows to region columns. Hence among the chosen rows and columns there are EXACTLY k_ρ+ℓ_ρ distinct scope atoms (one direction each). This is the witness paid-token set.

Any comparator achieving rank≤k_ρ on the cut must delete at least ℓ_ρ of THESE scope atoms. If fewer deleted, removing those rows/columns from the nonsingular minor lowers its rank by at most their count, leaving rank>k_ρ. Other paid scope tokens outside this selected minor do not affect its entries, since retained W is a submatrix. This is valid against an original comparator even after other algorithm removals, by monotone union of paid sets (current witness lies entirely in current retained directions).

Thus witness size k_ρ+ℓ_ρ, every comparator hits at least ℓ_ρ. This uses one feature direction per real scope; multi-feature packet deletion would need a different bound by number of directions removed. Do not apply the smaller witness count to arbitrary packet grouping.

### Actual raw boundary witness

If current b(S)>K_b=k_b+ℓ_b−1, choose k_b+ℓ_b distinct actual crossing labels. For each label choose one currently retained scope atom containing it on EACH side of the cut, using actual occurrence lists. Witness is union of their at most 2(k_b+ℓ_b) scope tokens. Let a be a verified bound on number of distinct raw labels in any scope atom (for original unprojected OR3 a≤3; wide projections use measured bound).

Any comparator attaining crossing count≤k_b must extinguish at least ℓ_b of these chosen labels from its cut boundary. To extinguish one, delete all its atom occurrences on at least one side, in particular at least one of its two chosen endpoints. Each paid scope atom contains ≤a distinct labels, so comparator hits at least ceil(ℓ_b/a) distinct witness tokens. This argument uses actual labels only, not feature rank or numeric cost. Comparator may remove many other atoms too; they cannot extinguish a chosen label if both chosen actual scope atoms survive.

### Joint primal-dual bicriteria

Assign nonnegative physical scope payment weights c_D and optional protected scope tokens. Remove allowed zero-weight tokens immediately (monotonicity structurally safe; exact SAT with zero weights still require proper checks). While any fixed cut violates a threshold, choose its true witness above, raise its dual price by minimum residual cost among allowed witness tokens, subtract, delete at least one tight allowed token. If no allowed token, no such protected structural comparator, not actual SAT NO. Each actual scope atom performed once, absent future witnesses; at most #scopes steps, exact rank/label scans polynomial.

For each witness type, any comparator must hit a stated minimum number m_W of its actual tokens. Each allowed token sum of dual prices≤its cost. Deleted set tight at deletion, so total cost≤Σ_W |W|y_W; comparator cost≥Σ_W m_W y_W. Hence paid cost≤max_W (|W|/m_W) OPT, joint across all cuts and both criteria. With k_ρ,k_b≥1 choose ℓ_ρ=k_ρ, ℓ_b=k_b. Rank witness factor2, boundary witness factor ≤4a, so joint factor ≤max(2,4a), final ρ≤2k_ρ−1 and b≤2k_b−1. If a target is0 choose ℓ=1 on that type, preserving cap0 and its respective factor≤1 (rank) or≤2 (boundary). All tokens charged once, never once per cut, direction, occurrence, or interaction edge.

Compute exact DP of §4 on the retained fixed atom tree. On true original exact YES, its retained model is exact YES (removing cost groups cannot invalidate real word). Backfill arbitrary values for exterior labels now absent from all retained scope atoms, and original region witnesses from selected profiles. Every removed true owner group has failed weight≤its paid c_D in the reconstructed word; no retained cost changed by assigning absent labels because they appeared in no retained exterior scope. Therefore actual original weighted U≤retained evaluated optimum + total paid weight. On exact YES with known hidden comparator payment q, guarantee U≤max(2,4a)q (unit source weights; with symbolic weights use proven physical trace). For general real terminal near solver use its verified retained cost similarly. This is true global scope-pay acquisition under a fixed-tree small width/payment comparison, not a universally small comparator claim. A declaration "no comparator under budget" is not SAT NO. It also does not assume the optimal decomposition after paying is the original tree.

## 6. Tree-independent hidden pendant bound (no pay needed under low added-rank/label mass)

The previous fixed-tree acquisition can be strengthened under a different hidden structural comparator, without discovering its tree or paid groups.

Suppose a hidden set P of SINGLE scope atoms is removed, keeping every region atom and original direction bases. On the remaining atoms suppose there exists ANY subcubic decomposition of width ≤k for κ computed with restricted W, retained raw label occurrences, and the SAME original Λ. Define
    r_P = rank_Q W[:, E_P],
the rank of the FULL original matrix columns for all removed scope directions (one per nonconstant scope atom), and
    t_P = number of distinct actual raw exterior labels appearing in P scopes.
These may be much smaller than |P|, or not. Suppose they are bounded by r,t respectively. Then the FULL original actual atom system (no payment) has a subcubic decomposition with κ width at most
    k + Λ r + t.

Proof, explicit tree extension. Take the unknown successful tree on the remaining atoms. Attach a whole binary pendant subtree with leaves exactly P to a subdivision of any tree edge (if 0/1 remaining atoms, use the trivial corresponding tree with a pendant group; empty P trivial). For any cut corresponding to an old tree edge, all restored atoms P lie on ONE side. Added W rows OR columns are a submatrix of their full row/column bank of rank ≤r (symmetry), so cutrank rises by at most r. Any extra crossing raw label must occur in some newly restored scope, hence at most t additional. A cut strictly inside the pendant subtree separates only a subset of P from all others; its cross matrix rows or columns come entirely from the full P bank, rank≤r, and every crossing raw label belongs to union of P scope labels, b≤t. The edge separating pendant bank gives same. Thus bound holds for all cuts.

Consequently actual automatic κ branchwidth acquisition on the FULL unmodified atom model, with supplied bound k+Λr+t, obtains a width O(k+Λr+t) tree, then exact global menu DP. Hidden P, its true direction basis, and its decomposition need not be found. If k+Λr+t=O(log²N) and local menus QP, full exact global solver QP under this comparator, even when |P| large. This is a sufficient low GLOBAL added-rank and raw label mass condition; it does not compare against arbitrary many paid atoms with high column rank or union labels. Use original fixed local menu directions and weight cap Λ when checking the statement, not a recomputed lower-dimensional rank after pay whose relation to original is unproved. No universal small t/r/k.

## 7. Strict analytic actual dense proper3 positive: highwidth incidence, low centered cutrank

Let there be m actual private region labels x_i (one per region) and n actual exterior packets j with raw labels y_j,z_j. Pick both sign classes nonempty among index labels t_i∈{+,-} and s_j∈{+,-}; choose sizes ≥2 if desired. For EVERY pair i,j use one actual proper three-literal clause
    (x_i with sign s_j  ∨  y_j with sign t_i  ∨  z_j with sign t_i).
Each region R_i consists of its n clauses; x_i appears nowhere outside and has both signs with possibly high count. Its exact private menu has two real x_i values. All y_j,z_j also have both signs since both t classes nonempty. No unate label.

Optionally add the following four actual packet-local clauses on y_j,z_j and a fresh a_j:
    (¬y_j∨z_j∨a_j), (¬y_j∨z_j∨¬a_j),
    (y_j∨¬z_j∨a_j), (y_j∨¬z_j∨¬a_j).
These force y_j=z_j on EVERY exact target, verified by the false implication direction: if y_j≠z_j then one pair requires both a_j and ¬a_j. For the full weighted optimizer keep all eight actual packet words and their real local four-row failure price. Alternatively restrict packet menu to equality words as a target-safe exact branch if explicitly requiring these real clauses true; then don't claim unrestricted near optimum for equality-violating words. All a_j mixed, proper rows, signed clause IDs distinct. This source is not asserted linear (same packet scopes share multiple labels), not native high-girth, nor exact5.

True exact source word:
    x_i=0 for t_i=+, x_i=1 for t_i=−;
    y_j=z_j=1 for s_j=+, y_j=z_j=0 for s_j=−.
Check every actual main row: if s_j+ and t_i−, x_i true; if s_j+ and t_i+, exterior positive true. If s_j− and t_i+, ¬x_i true; if s_j− and t_i−, exterior negative true. All optional equality rows true for any a_j. This is an actual analytic word, not a heuristic sample. The algorithm uses menu construction and rank oracle, not these bits.

Actual private region profile dimension1 (x_i bit); each exterior packet features b_+(y,z)=1[both0], b_−(y,z)=1[both1], with local variation dimension at most2, genuine menu by enumerating 4 or8 words. Packet grouping mechanically evident from actual exterior scope incidence: all outer literal scopes and any local equality clauses involve only y_j,z_j,a_j within that packet, no cross-packet raw labels. Thus b(S)=0 when using packet atoms. Or use separate scope atoms and group all same-j atoms as a tiny pendant packet (raw boundary then bounded by ≤3 per leaf group).

For region x_i baseline0 and real difference to1, its profile coefficient change on its actual j scope is −1 if s_j+ and +1 if s_j−. Scope is positive exterior disjunction for t_i+, negative for t_i−. Hence the FULL rectangular region→packet direction matrix has at most TWO distinct row types (one per t_i class), even if each packet's local feature basis chosen arbitrarily. Its rank≤2. Symmetric W therefore has total rank≤4, so every grouped cutrank≤4. With hard equality packet state restriction, b_+,b_− complementary, and choose direction from packet y=z0 to1; cross scalar becomes outer product of t_i,s_j signs, rank1, even stronger. In full weighted variant rank≤2 enough. Cost width≤4Λ with W_tot polynomial physical row count, hence deterministic polynomial global optimization by §4/automatic κ oracle despite dense raw incidence structure. Local menus constant-size, no hidden target.

For a concrete sign check with m=n=2, t=(+,−),s=(+,−), the main rows are
    (x1∨y1∨z1), (¬x1∨y2∨z2),
    (x2∨¬y1∨¬z1), (¬x2∨¬y2∨¬z2).
At hard-equality packet baseline y=z0 and difference to1, Δb_+=−1, Δb_−=+1. Cross difference matrix [[1,−1],[−1,1]] rank1, actual word x1=0,x2=1,y1=z1=1,y2=z2=0 checks all four. The full packet menu rank≤2 also includes y≠z choices with their true local equality failure price. This arithmetic check is independent of a target-directed solver.

The actual main incidence contains K_{m,n} as a minor: for each real clause vertex keep edges to x_i,y_j (discard z_j edge), then contract its edge to x_i, leaving all pairs x_i—y_j; discard packet-local gadgets. Thus raw incidence can have arbitrarily high graph treewidth and dense interactions, even though centered grouped interaction rank constant. This is a strict structural positive beyond ordinary low graph width, not a difficult SAT stock.

## 8. Strict global limitation with ALL local menus constant: actual cubic expander interaction

Take any simple connected cubic BIPARTITE expander H with actual left/right vertex IDs and edge expansion ≥h>0 uniformly. Infinite such simple families follow for example from MSS, Interlacing Families I, Annals (2015), Theorem 5.5/its d-regular family conclusion, starting K_{3,3} and Ramanujan 2-lifts, primary https://cs-www.cs.yale.edu/homes/spielman/PAPERS/Marcus_Spielman_SrivastavaIFI.pdf ; simple base lifts remain simple, connected via eigenvalue bounds, and Laplacian Rayleigh on a centered indicator yields edge expansion ≥(3−2√2)/2 for sets ≤half. Only expansion used, no girth assertion.

One private-region raw label x_i per left vertex, one exterior packet y_j,z_j per right vertex. For each actual H edge one proper3 clause (x_i∨y_j∨z_j), except choose a perfect matching M of H (regular bipartite Hall), give ALL THREE literals negative on edges of M. Thus every main variable has both polarities (two positive, one negative). Add actual packet equality gadget y_j=z_j as in §7 if desired; it is exact-target true and local. All original actual rows distinct proper. Source has exact words with all x_i=0,y_j=z_j=1 (positive rows by exterior, negative by ¬x), and all x_i=1,y_j=z_j=0 (vice versa). Optional equality rows all true. Hence every key raw bit admits both values among exact targets, not a hidden fixed-value implication. Easy source.

Region menu two x words, packet full actual menu constant size (or two equal-bit modes when treating equality as hard exact-target condition). Centered interaction block for EVERY actual H edge is nonzero: in hard equality mode x0→1 and exterior equal packet0→1 give product (−1)(−1)=1 for positive edge and (+1)(+1)=1 for negative edge. Full weighted local packet variation includes this direction too, so its exact basis has a nonzero pairing. No cross interaction on nonedges. Grouped atom graph is H. Actual exterior packets independent raw-label-wise, b(S)=0; the obstruction is pure actual cost interaction.

For ANY subcubic decomposition tree of these region and packet atoms, some cut has both sides ≥(N_atom/3) up to rounding and one ≤half (leaf centroid). H expansion yields Ω(N_atom) actual crossing edges. In this bounded-degree bipartite crossing graph, greedily choose an induced matching of size ≥#crossedges/(2d²) (d=3): after selecting edge uv, discard crossing edges whose left endpoint neighbors v or whose right endpoint neighbors u, at most 2d² possibilities. Then among selected endpoint atoms no off-matching cross pair has interaction. For each induced matching edge select actual basis direction at each endpoint with nonzero W pairing. The corresponding cross submatrix is diagonal with nonzero diagonal (after ordering), hence rank ≥induced matching size = Ω(N_atom). Thus EVERY atom decomposition has linear centered cutrank for this actual constant-menu easy YES family. Raw-label constraints or sophisticated candidate tree selection cannot make this particular all-target centered variation width small. In hard equal-bit packet menu each of both states is genuine and neither gives everywhere-zero cross variation. Existence-only canonical choice of one global satisfying word is a different approach and trivial here.

This is a strict new structural limit of global cutrank menu composition, not a generic algorithm lower bound, not NP-hardness. Fixed-tree paid scope comparator may also need large mass here, but no universal claim. Interactions remain actual edge-owner rows. No highgirth/exact5 native claim (packet equality and repeated exterior pair may share labels); graph H is merely a verified expander in the actual interaction representation.

## 9. Summary

Genuine exact private menus and actual outer scope truth factors form a grouped pairwise objective. Centering on actual feature difference witnesses gives true symmetric cutrank plus actual shared raw label boundary; their weighted sum is integer symmetric submodular, enabling classical automatic branchwidth acquisition. DP stores only integer cost interaction summaries and real boundary truth bits, combines exact witnesses, and reconstructs/checks actual original rows. Whole-scope paid acquisition on a fixed atom tree is monotone with strong true rank/label witnesses and bounded factor; a low full-column-rank/small raw label mass hidden removed bank permits full-tree reconstruction without paying at all (pendant width theorem). Strict dense highwidth positive and sparse expander constant-menu linear-width negative delineate scope. No universal low-width, small-pay or NP⊆QP/BPP assertion; no stock retune.
