# Actual symmetric provider purification and singleton-free active-branch global rechart: exact tie-face mismatch acquisition

2026-12-27. C3 sequel to the exact symmetric leaf weighted-J reformulation and one-mincost three-branch fractional certificate. No C3 raw retune. Root independently fixed three small source controls and subsequently exact tie scans; observations are separate evidence, not used as proofs.

## 1. Exact purification and root fill after any full matching

Use the actual symmetric leaf mixed OR2/OR3 gadget previously proved, with nonempty external provider subset per original variable. Every original transformed row has only positive leaf literals, hence its true matched-word indicator is actual occupancy. Write P_g,N_g for the selected external provider counts of the original majority and minority branches. Keep the actual original row occupancy of a chosen full matching M when first locally reconfiguring every gadget to its exact minimum weighted implication loss min(P_g,N_g). This is possible by the explicit local physical full matching proof. Choose root polarity of a larger branch, ties as specified. The resulting actual weighted objective is

    Jloc(M)=V0(M)+sum_g min(P_g,N_g),

where V0=m-number of occupied actual original rows. Decode the actual roots to an original source word; its true U<=Jloc.

Next PURIFY the matching: in every mixed-provider gadget remove all selected external providers on the opposite branch to the chosen root sign, leaving its nonempty larger-branch providers. Original external row occupancy decreases by EXACTLY the number of removed actual provider edges because each original row has at most one such matching edge. Refill the entire gadget internally using its coherent same-polarity local tree construction, preserving every external occurrence not removed. All implications are now actually satisfied; their weighted loss decreases by exactly sum min(P_g,N_g), previously the local optimum. The weighted J is therefore UNCHANGED by this purification. Do not claim every previously matched external row stays occupied: the removed wrong-sign provider rows were precisely the charge paid. The chosen root word is unchanged by purification; the row effects are accounted by the exact weighted identity.

Finally use the earlier actual root-preserving fill retraction: for any original clause satisfied at these fixed roots but still unoccupied in the transformed coherent matching, choose one actual true-root-polarity leaf in that row and add it as an external provider. That row was unoccupied, so no other actual matching edge is displaced. Its gadget has an existing nonempty same-polarity provider set; enlarge it and refill the local implication tree. Root stays fixed, positive leaf set only increases, old satisfied original transformed rows are not lost, all implications remain true. Every original root-satisfied row can be filled, while any root-false row remains unoccupied. At termination the matching is coherent and J=U exactly for its actual decoded root word. This is a deterministic monotone objective improvement (possibly equality) from locally minimized J to the true root error. No unknown target is used.

In particular we can start from ANY genuine full matching and obtain such a saturated-provider-truth (not necessarily all rows occupied) coherent source rechart. There is no claim it solves the source.

## 2. Deterministic strict active-branch mincost descent, and free singleton roots

On actual full matching edge indicators, set

    t_g=P_g+N_g-1,
    J_c = V0 + sum_g min(P_g,N_g,t_g).

At integral matchings min(P,N,t)=min(P,N) because each gadget has at least one provider, so J_c is EXACTLY Jloc, the optimally internally reconfigured weighted objective. For a fixed branch policy alpha assigning to every gadget one of the actual affine functions P_g,N_g,t_g, define the linear full matching objective

    A_alpha = V0 + sum_g alpha_g.

It is always an upper bound on J_c. At the current actual matching select an active branch for each gadget, i.e. one attaining the local min; then A_alpha=J_c there. Minimize A_alpha by ordinary actual full mincost matching, locally reconfigure, purify and root-fill as in §1. The resulting true original U is no larger than the old objective. At a coherent filled incumbent its objective is exactly its actual source U. Accept a strict decrease of U, recompute active branches at its new original provider matching and repeat. There are at most m accepted strict rounds; each uses polynomial matching and exact local/actual row checks. A failed strict-improvement round may simply stop (or use the exact tie scan below). No arbitrary neutral iteration count is assumed.

A natural source-independent active convention after purification/root-fill is:
- if a gadget has K>=2 coherent external providers, its unique active branch is the count of providers of the opposite polarity to its current chosen root;
- if it has K=1, choose its active t=0 branch (tied with the opposite-count zero branch).

Let I1 be the set of actual current one-provider gadgets and I2 the others. For this convention the linear objective simplifies to

    A_alpha(M') = m - |I1|
                   - sum_(g in I2) (# external providers in g
                                     of its CURRENT root polarity in M').

Indeed for a single-provider incumbent the branch t=P+N-1 cancels all prospective external occupancy count of that gadget except one; multi-provider opposite branch counts only the prospective favorable providers in its current sign. This has a useful effect: currently singleton roots can choose entirely new polarities without any branch penalty beyond their nonempty baseline, while multi-provider roots have their current polarity favored by the linear objective. The selected global full matching may still change any root; local reconfiguration and actual verification decide the returned word.

For comparison, over coherent proposed matchings where current multi-provider roots retain their signs and current singleton gadgets each have exactly one provider (arbitrary sign), this fixed branch objective equals their actual occupancy J. The global mincost optimizer and subsequent fill therefore returns a word no worse than the best J in this restricted proposal domain; it need not itself REMAIN in that domain, and it does not optimize all retimings of root truth with arbitrary new singleton multiplicities. In particular the singleton t branch may fail to reward additional new providers of the same singleton after its sign switches, which can hide useful gains in a linear tie face. It must not be viewed as a universally strict root-escape rule.

A source-independent initial policy all t yields the constant m-n on every full matching (each gadget contributes external count minus one). A fixed deterministic full matching (for instance lex ties) followed by actual purification/root-fill is therefore a legitimate initial state without target. Initial all-majority-sign branches are a different predeclared valid policy (maximize actual majority provider score). Neither has a guaranteed low original U. The next section handles exact linear ties, even the all-t constant objective.

## 3. Exact detection and acquisition of a better matching in the ENTIRE current primary optimum face

Fix alpha active at a coherent filled actual incumbent of objective J0=U. Let A*=min A_alpha over all true full matchings. Always A*<=J0.

If A*<J0, the chosen primary optimum already yields a strict actual gain after local reconfiguration/purification/fill, since J_c<=A_alpha and U<=J_c.

Suppose A*=J0. It is not safe to infer stationarity from a single arbitrarily chosen optimal matching. For every actual gadget g and each alternative affine branch beta in {P_g,N_g,t_g}, solve a LEXICOGRAPHIC full mincost matching: minimize the same primary A_alpha, and among its optimal full matchings minimize the actual affine difference beta-alpha_g. Exact lexicographic optimization can be done by integer objective scaling: primary has integer coefficients/constant; every single gadget branch count is in [0,4] on integral matchings, so the secondary difference lies in [-4,4]. Multiplying primary edge objective by a fixed integer >8 and adding secondary edge objective preserves primary optimum and returns the secondary minimum. Constants in t are included when comparing secondary values. One can also use the exact primary optimum face LP and integral mincost reasoning. All edge costs refer to actual selected external occurrence counts.

If any such secondary minimum is strictly negative, its actual reconstructed matching M' satisfies A_alpha(M')=J0 but J_c(M')<=A_alpha(M')+[beta-alpha_g](M')<J0. Indeed substituting just this one branch lowers the affine envelope; the true min over branches is no larger. Local reconfiguration, purification and root fill therefore give actual strict original gain. At most 3n exact weighted matching calls are needed in one full tie scan (skip trivially same branches).

If every secondary minimum is >=0, then for EVERY full matching M' on the current primary optimum face and every gadget, the fixed branch alpha_g is already an actual minimum among all three branches on that M'. Hence J_c(M')=A_alpha(M')=J0 on the ENTIRE integral primary optimum face. Conversely if any primary-optimal matching had J_c<J0, some local difference would necessarily be negative (J_c=A_alpha-sum nonnegative local mismatches), so a secondary call would expose one. Thus this is a complete exact test for strict J_c improvement WITHIN THE PRIMARY FACE, not merely sampled optimal tie choices.

There is a nuance about actual root decoding and its fill: local J_c is the cost before optional root-preserving fill, and a matching may decode to a source word with U strictly less than that local J. A direct actual gain from root fill is always allowed; evaluate the true root-filled words of any secondary optima found, including nonnegative secondary ties. The all-face J_c certificate does not by itself exclude a lower U obtained by a different root tie that leaves that face after purification.

For alpha-ALIGNED root ties, a sharper statement holds. If alpha is active at a primary-optimal matching and its branch counts P or N, use the minimizing local root polarity that removes exactly that counted side (ties in P=N aligned this way). Purification then preserves A_alpha: each removed provider raises vacancy one and lowers the counted branch one. If the active branch is t, removing providers lowers t by the same amount as vacancy rises, irrespective of local root tie. The subsequent root-preserving fill adds providers one at a time; each addition lowers vacancy by one and increases any chosen branch by at most one, so A_alpha never increases. Since we started at primary optimum, it must remain equal after every such move. Thus if all primary-optimal matchings have alpha active throughout as certified by the exact secondary tests, aligned local reconfiguration/purification/fill cannot yield actual U<J0, for this filled coherent matching is still on the face and has J_c=U. If instead an equal-count root chooses the opposite tie relative to an active P/N branch, purification may increase that primary score and exit the face. This is a separate possible actual source escape, not covered by the no-negative-difference certificate.

Every successful scan gives strict integer U decrease after actual root word verification, so interleaving primary mincost descents with tie scans has at most m accepted strict updates and polynomial work per round. Neutral face moves or arbitrary policy changes are not asserted to converge.

## 4. The all-t case is a genuine special global escape, not an unexplained stall

If alpha_g=t_g for ALL gadgets, then

    A_alpha = V0 + sum_g(P_g+N_g-1)=m-n

on EVERY full matching. At an incumbent of this value, its primary optimal face is the ENTIRE matching set. If original optimum is strictly below m-n, there is an actual matching with J_c<m-n by the exact source/provider reformulation, hence some gadget alternative affine branch is strictly smaller than t on that matching. A full exact secondary scan in §3 MUST find a strict actual improvement. Conversely if every alternative has minimum >=0, then J_c=m-n on every feasible full matching and the exact original optimum equals m-n by the same reformulation. There is no universal equality: this is a verified conditional exact conclusion of a complete all-t face test. Root fill cannot hide a further lower-J matching outside a constant entire face, since the face includes all feasible matchings.

If some gadgets use sign-count branches (the ordinary coherent multi-provider policy), the primary objective is not necessarily constant and this global exact conclusion disappears. Only the face-local statement of §3 remains. Subsequent source improvements can have new active branches and must be recomputed; no guarantee every nonnear incumbent offers a negative secondary difference.

## 5. Scope, relation to previous work and independent control

This is a global old-root rechart over actual provider matchings, not a fixed orientation mincut on the original source. It uses exact known local weighted-coherence minimization, drops incompatible providers with exact J preservation, fills actual root-satisfied unoccupied rows coherently, and offers exact primary optimum-face tie acquisition via bounded-range secondary linear matching costs. The local face-mismatch method echoes earlier conditional optimal-face search in grant/matching contexts; here the separable three-branch objective makes a SINGLE actual gadget mismatch sufficient, so testing all alternatives is polynomial. No arbitrary source SAT optimizer or generic low-cost target is assumed.

Root independently observed target-free strict descent and subsequent tie-face escapes on a fixed predeclared set of three proper balanced exact5 n60/m100 controls; these are separately archived actual finite results, not used by this theorem. C3 did not rerun or tune them. The current methods can stall at nonconstant primary optimum faces or at globally poor active branch policies; escaping those with verified small unconditional loss remains unproved. No NP inclusion or universal fixed-gap solver follows.
