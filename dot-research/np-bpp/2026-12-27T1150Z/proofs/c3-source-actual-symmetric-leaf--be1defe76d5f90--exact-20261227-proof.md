# Actual symmetric-leaf mixed cap2 source: exact root provider menus, saturated tree transport, root-preserving slack retraction, and quadratic weighted-coherence matching formulation

Date: 2026-12-27. C3 source-level global search formulation. This extends the earlier directed tree mixed OR2/OR3 fixed-gap bridge (and its independent majority-leaf paid-slot variant), not an assertion that joint matching and submodular coherence costs can be optimized polynomially. All variables, rows, and selected incidences below are actual. No new raw fixture run.

## 1. Generic tree gadget saturated transport face: affine equality, not extra freedom

Consider any of the directed variable-tree expansions in the preceding work. An original variable is replaced by k actual variables connected by a tree of k-1 actual width-two implication rows. Every original literal occurrence is attached to one gadget variable. In the incidence matching transportation polytope, every actual variable has mass one and every actual row occupancy at most one. If every internal implication row of this gadget is constrained SATURATED (unit occupancy), sum all variable mass equations within the gadget. Internal rows contribute exactly k-1, so the total weight on genuine external original-row incidences of this gadget is exactly 1. The external edge weights across gadgets are therefore a fractional full incidence matching of the original source, with the original actual row capacities preserved.

Conversely, give any original fractional full incidence matching and distribute each occurrence's edge weight onto its actual external incidence in the gadget. Let z_u denote the sum of prescribed external weights at gadget variable u, so sum_u z_u=1. There is a UNIQUE extension to saturated internal implication rows. For a tree link e, remove it and let S be the variables on one side. Sum their variable mass equations: the |S|-1 internal links of that side each have row mass one, giving the sole edge weight of the crossing link at its endpoint in S as

    1 - sum_{u in S} z_u.

The other endpoint receives sum_{u in S} z_u. These weights are nonnegative and sum to one. To verify all variable equations and existence constructively, choose one external occurrence endpoint e0 with probability equal to its prescribed incidence weight, and orient the entire local tree toward that endpoint. Assign each implication row to its endpoint farther from e0 (every variable except e0 uses the edge to its parent in that tree orientation, and e0 uses its selected external row). This local full matching saturates every internal row. The convex mixture over external endpoints is exactly the above cut formula, verifies unit variable masses, and has the given external weights. Across gadgets the mixture proves feasibility of the fractional transport weights, not simultaneous integral external row assignment. The original external row capacities hold by hypothesis.

Thus the saturated-implication face is an actual affine bijection to the original source fractional incidence transportation polytope, preserving the exact external coordinates. There is no hidden extra real dimension on that face. In the integral case it is a bijection of full matchings with exactly one external provider occurrence per original variable and canonical internal tree orientation. No claim is made that these matching-assigned Boolean bits satisfy all original rows even when the decoded roots do: additional positive source clones may remain false. New genuine search freedom comes from allowing implication-row occupancies to have slack and multiple external providers per gadget.

## 2. One-sided leaf provider menu and root-preserving fill retraction

First recall the one-sided independent-leaf gadget of the paid Hall theorem: for an exact5 source variable gauge its three majority occurrences positive, keep both actual minority negative occurrences at root v, replace the three majority occurrences by positive leaves p1,p2,p3. Use fresh internal q and implications

    p1->q, p2->q, q->v, p3->v.

The root has two negative original occurrences plus two positive incoming implication occurrences; q has two positive incoming and one negative outgoing; every leaf one positive original and one negative outgoing. Actual per-polarity cap2, n'=5n,m'=17n/3, max charge 2 per broken implication as previously proved. All source rows proper; local incidence tree preserves a given source girth.

An EXTERNAL PROVIDER is an actual occurrence edge of an original-row vertex used by an integral matching that saturates every actual gadget variable and obeys original-row capacity one. At least one external edge is used per gadget, since its internal rows are only k-1. Assign each variable the truth value satisfying its unique matched actual literal. Suppose all gadget implications are actually true.

The EXACT coherent local provider menu is:

- Root v=0: all positive clones must be false. Only negative root external edges can serve as true providers, at most one by root variable capacity. Thus exactly one chosen negative original occurrence, all internal implication rows saturated, all gadget variables false.
- Root v=1: negative root occurrences cannot be used as true providers. Any nonempty subset S of the three positive leaves may be the actual external providers. Such an S is realizable with full variable matching, all implications true and exactly |S|-1 unmatched internal implication rows. Set exactly the selected leaves and their ancestors toward v to true, all others false. Each inactive nonroot variable is matched to its outgoing implication by the negative antecedent literal. Each active internal variable selects one edge from an active child to match by its positive consequent literal. Each active leaf uses its chosen external edge. Other active-child implication edges remain unmatched but true. Every variable is matched exactly once, no internal row matched twice, and all child->parent implications true. The root v has an active child since it is not an external negative provider in this case.

Conversely for this LEAF-separated gadget, every true positive leaf must be externally matched: its only other incident literal is its negative outgoing implication. Any true internal nonroot q must match an incoming positive implication from a child. Such a child cannot be false, because an inactive nonroot variable has only its outgoing negative edge available to match truly; the same implication cannot also be matched at its parent. Thus by induction active internal variables truly have selected positive leaf descendants. The implication-satisfying matched-assignment patterns are exactly the minimal ancestor union of selected positive leaves (with all root-false gadgets fully inactive). This necessity is not needed to establish local menu completeness, but explains the exact slack semantics. In the older smaller tree p1 is also an internal clone, so it may be true via a descendant p2 even when p1 is not externally selected; this particular iff uses the leaf-separated variant.

Root-preserving matching closure: take any full integral matching word of the expanded leaf source whose implication rows are all actually true. Decode its roots. If an original source row is satisfied by the root assignment but its substituted actual row is false, the row is externally UNMATCHED (a selected occurrence would be a true literal). An old minority original literal true at its root would already satisfy this transformed row. Hence there is a true majority root occurrence whose own positive leaf is currently false and externally unselected. Add that actual leaf as an external provider of this one unused row. It is consistent with the existing provider polarity for that variable. Rebuild ONLY that gadget's internal matching via the local active-ancestor construction; leave every other actual external edge and all other gadgets unchanged. The root value does not change, previously selected leaves stay true, only additional positive leaves/ancestors become true, and every implication stays satisfied. No original row can lose a satisfied root-negative literal because roots are unchanged; no substituted positive leaf previously true is turned false. Thus this is a genuine oldgood-preserving actual word and full matching update.

Repeat for each remaining root-satisfied but transformed-false row. At most the number of original rows many steps; at termination every root-satisfied row is actually true and every root-false row is necessarily false by the implications. All roots unchanged, every implication true, and the final transformed false count equals the original decoded source false count. It is an existence-safe root retraction and genuine matching extension, not a claim that any initial matching word is close to a desired root target.

## 3. Symmetric leaf gadget with exact occupancy objective

For the stronger global matching formulation split BOTH source polarities into distinct positive literal-occurrence leaves. Gauge the three-occurrence majority literal as v and two minority occurrences as not v. The actual new variables per original variable are:

    root v, internal q, positive-branch leaves p1,p2,p3,
    negative-branch leaves n1,n2.

Every occurrence in every original OR3 row is replaced by the POSITIVE literal of its respective leaf (the n-leaves represent the originally negative root literals). Add the following six proper width-two clauses:

    p1 -> q, p2 -> q, q -> v, p3 -> v,
    n1 -> not v, n2 -> not v.

The root has two incoming positive consequents (q,p3) and two incoming negative consequents (n1,n2). q has two positive incoming and one negative outgoing. Each of the five leaves has one positive occurrence in its original row and one negative antecedent in its own outgoing implication, and no other incidence. Thus every polarity has actual occurrence at most two, maximum total degree four. Every transformed original row is a proper all-positive OR3 on distinct actual leaves because the original variables were distinct; all new width-two rows are proper. The gadget incidence tree has seven variable vertices and six link rows. Counts n'=7n,m'=m+6n=23n/3.

For any original word, set positive leaves/root-arm internal bits consistently to v, negative leaves to not v. All implication rows hold and every original row truth is preserved. Conversely decode any full actual assignment by roots. If an original row is false at the roots but true at its substituted leaves, choose one true leaf whose corresponding root literal is false. Along its implication path to that root literal at least one actual link is false. Charge that actual source row to a violated link along this path. Give each link weight equal to its number of descendant external occurrence leaves: weight 2 for q->v, and weight 1 for each of the other five links. Each particular leaf can be charged only once globally since it is in one actual original row, so an implication's weight bounds the number of charged original bad row IDs, even when several branches share that link. Thus for every transformed Boolean word,

    U_src(decoded roots) <= b3 + sum_e w_e I[e false]
                           <= 2 U_out.                       (1)

Here b3 is the number of false transformed original OR3 rows, e the actual implication row IDs, w_e in {1,2}. This is all-word, no assumption of implication consistency. Exact YES equivalence and fixed input gap delta give

    delta_out >= delta m / (2 m') = 5 delta/46.

This is a proper mixed OR2/OR3 cap2 bridge with genuine nonempty fixed-gap NO images, conditional only on the input source gap promise. True incidence girth inheritance is the same tree contraction argument as before; no arbitrary girth amplification is asserted.

Every balanced exact5 source has a full original variable-saturating incidence matching by Hall (each variable degree5, a neighboring original row at most3 incidences, so |N(S)|>=5|S|/3>=|S|). Lift it by the saturated-tree construction §1 to obtain a full integral incidence matching in the transformed formula. Thus the following actual global matching objective always has a nonempty feasible set.

## 4. Exact linear original occupancy and quadratic local implication objective on full integral matching

Take ANY full integral matching of the symmetric transformed incidence graph (all actual variables matched once, actual row occupancy <=1). Assign each actual variable the bit satisfying its matched incidence literal. It need not satisfy the implication rows.

Each external leaf has exactly two actual incidence edges: positive in its original source row, negative in its outgoing implication row. Therefore that leaf is true IFF it is externally matched to its original row. Because every transformed original OR3 row consists solely of such positive leaves, it is satisfied IFF it is occupied by the matching. This is an exact BOTH-directions identity, not a bound counting matched rows while overlooking additional true literals. In particular

    b3 = m - number of matched original-row IDs

is LINEAR in the integral edge indicators (sum of unused row capacities) for every full matching.

Write x_u for a variable bit under its matched literal. It is the sum of actual matching-edge indicators at u having a positive literal sign. Implication violations are exactly quadratic:

- on a positive consequent link child c->parent p, violation x_c(1-x_p);
- on n_i->not v, violation x_{n_i} x_v.

For the negative-branch leaves gauge y_{n_i}=1-x_{n_i}; keep all positive-arm and root bits unchanged. Then the latter expression is x_v(1-y_{n_i}), also a directed cut indicator. All weighted local implication losses are therefore a sum of actual directed-cut submodular terms ON THE GAUGED BIT COORDINATES. This does not assert submodularity on arbitrary edge-indicator subsets or polynomial optimization of their joint matching constraint.

Define the full-matching objective

    J = (m - number of occupied original rows)
         + sum_actual_implication_links e w_e I[e false].      (2)

It is exactly linear original occupancy plus degree-two weighted implication costs in actual affine bit readouts, with no extra quartic exit indicator. All quantities are evaluated at the actual integral matching word. Equation (1) gives U_src(decoded roots)<=J for every feasible matching.

In fact minimizing J over full integral matchings equals the original minimum number of false clauses. We prove the converse upper next, via a coherent provider menu and oldgood-preserving source matching lift; no claim this joint cost optimization is tractable in general.

## 5. Symmetric coherent local provider menu and exact root-preserving closure

In the symmetric gadget, all true external providers are leaves. In any implication-satisfying full matched word, their set is nonempty (at most k-1 internal rows). If root v=true then all negative leaves are false by their implications and only positive providers can be selected; if root=false the opposite. Conversely ANY nonempty subset S of leaves in one actual polarity branch is locally realizable as genuine external providers with all implications satisfied and full matching of all gadget variables:

- For the positive branch, as in §2 set selected leaves and their ancestors in that positive branch/root to the active values (positive side true, root true), other positive leaves/internal nodes without selected descendants false. Negative leaves all false.
- For the negative branch, root false and chosen negative leaves true, unused negative leaves and the entire positive branch false. Match root to a negative consequent link from one chosen negative child, other selected negative leaves external with their root links unmatched and true.
- In both cases every inactive nonroot variable matches its own outgoing implication through its negative antecedent. Every active positive internal node matches one incoming edge from an active child. The active root matches a true consequent edge from an active child of its chosen polarity. Selected leaves match their designated original rows externally. Unused additional active-child links are slack but true. All distinct actual endpoints are covered exactly once; no internal or external row is used twice (external provider sets are assumed disjoint in actual row IDs globally).

Thus coherent local menu is any nonempty subset of the three majority leaves OR any nonempty subset of the two minority leaves. The number of unmatched implication links equals |S|-1 because the number of external matched edges of the gadget is |S|, and it has six internal rows for seven variable vertices. Positive and negative root-contradictory provider sets cannot coexist if all implications true.

Given any coherent full matching word, every original transformed row satisfied is occupied by §4. If its decoded source root assignment satisfies some row currently unoccupied, there is an actual majority- or minority-branch leaf in that row corresponding to a true root literal. Its leaf is currently false (row unoccupied) and its external incidence unused. Add that leaf to the gadget's same-polarity provider subset, and rebuild that gadget's internal matching by the construction above. Other external incidences remain exactly unchanged and the new row was free. Root bit unchanged; selected leaves only increase, all implication rows stay true, and no previously true original transformed row is lost. Do this repeatedly until every root-satisfied original row is occupied. The resulting matched word has exactly U_src false transformed original rows and zero implication losses. This is a deterministic existence-safe retraction to occupancy truth for a fixed root word with an initially coherent full matching; no hidden target supplied.

For every original source assignment w there is a root word w' with no more actual failed clauses and a TRUE full original incidence matching. Proof: in the underlying original incidence graph choose a full variable-saturating matching minimizing the number of incidences whose literal is false under w. Set each variable to satisfy its chosen literal, obtaining w'. If an old satisfied row r became false, r must be unoccupied by the chosen matching (any matched row has a true witness in w'), and some literal of r that was true under w became false. Its variable v was flipped, so its existing chosen occurrence was false under w. Reassign v's matching edge to r's formerly true occurrence, preserving full matching because r is unoccupied, reducing false-cost by one, contradiction. Hence w' preserves all previously satisfied source rows, and by construction its chosen matching is truly satisfied.

Lift this true original matching using one appropriate leaf provider in each gadget, coherently. Its roots are precisely w' (one selected true original literal per variable). Apply the root-preserving closure above, adding genuine extra provider leaves only in currently unoccupied root-satisfied rows. At termination J=U_src(w')<=U_src(w). Apply to an original optimal w. Combined with (1) this proves the exact equality

    min_{full integral transformed matchings} J
        = min_{original source words} U_src.                 (3)

In particular a true original gap instance is exactly represented by a linear-occupancy plus quadratic-local-coherence full matching objective. There is NO assertion that polynonomial mincost matching applies to this nonlinear objective.

## 6. Exact projected local weighted cost, and why the combinatorial difficulty is not magically gone

One can also project (2) to external-provider choices on original row IDs. Take any globally selected collection of external leaf edges, at most one per original row and at least one per gadget (otherwise seven variables could not all be covered by six internal rows). Write p for the number of its selected positive leaves and n0 for selected negative leaves. For any internal full matching realizing those external edges, root truth chooses one sign: all selected leaves of the opposite sign have true bit one and false corresponding root literal. Their actual tree paths to that false root literal each contain a violated implication. Charge one broken link per such leaf. By the descendant weights w_e, the total weighted implication penalty is at least the number of opposite-sign selected leaves. Minimizing over root truth gives lower bound min(p,n0).

This bound is attained locally for every nonempty provider subset, including mixed polarity subsets. If p>0 and choose root true, realize the positive branch as in §5; selected negative leaves use their external rows, their outgoing links to not v are left unmatched and false (unit weight each); unselected negative leaves match outgoing through negative antecedents. Root is matched via an active positive child. Cost exactly n0. If n0>0 and choose root false, match root through one selected negative leaf's true consequent not v; other selected negative leaves externally and their links slack true, unused negative leaves match outgoing. Set q=false and match q through q->v negative antecedent (v false); every selected p1,p2 leaf matches externally and its unit-weight implication to false q is unmatched and false; unselected such leaves match their own outgoing implication. If p3 selected, its implication to false v is unmatched and false (unit weight), otherwise it is matched at p3 and true. Every gadget variable is matched, no row capacity conflict, cost exactly p. Thus choose either feasible root sign attaining min; if one side empty choose the coherent sign for zero. No local word under these external constraints can have smaller weighted cost by the preceding charge lower bound.

Therefore the exact optimal internal penalty for external provider counts is min(p,n0), and the projected objective is

    m - sum_gadgets (p+n0) + sum_gadgets min(p,n0)
      = m - sum_gadgets max(p,n0),

over actual leaf-occurrence choices with at most one per source row and nonempty choice per variable. This is the familiar signed representative coherence difficulty expressed in a genuine matching graph. It confirms explicitly that the nonlinear matching+submodular problem must not be replaced by ordinary mincost matching or a standalone mincut. The merit of (2) is an exact quadratic objective on physical full-match assignments, enabling possible global flow/transport/correlation techniques; the projection is an honest limitation on claiming automatic tractability.

## 7. Scope and next open step

The saturated tree transport affine bijection gives no extra degrees of freedom; genuine implication slack permits multiple coherent source providers. The symmetric gadget ensures exact linear original-row occupancy and quadratic directed-cut local coherence on actual full matching bits, with exact original optimization identity and a true root-preserving oldgood retraction. This is a new well-defined global objective, not a proof of a universal small-cost optimizer. Arbitrary highgirth construction is not assumed, and all mixed-width implications remain actual constraints.

The earlier correlated phase-risk transportation method for proper OR3 extends formally to widths at most three (same property that at most one disjoint group can meet a row more than once), but applying it to a mixed exact objective and obtaining a low initial/terminal cost on all YES still requires proof. No algorithmic lower bound, all-source near guarantee, quasipolynomial NP inclusion, or polynomial matching+submodular solver is claimed. No empirical run was made.
