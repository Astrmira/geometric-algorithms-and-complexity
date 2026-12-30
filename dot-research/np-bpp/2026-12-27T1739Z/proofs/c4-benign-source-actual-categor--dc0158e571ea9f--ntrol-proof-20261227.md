# Mechanical renamable-Horn gauge acquisition on actual categorical min-map feature relations, with exact implicit meet propagation

2026-12-27. C4. This is a broader algebraic interface condition after the categorical majority/2SAT quotient. It allows actual external OR3 rows touching **three** packets and genuine local feature relations that are neither bijunctive nor have a greatest tuple in the natural flag polarity. We mechanically discover a common feature-complement gauge making every finite local relation meet-closed (Horn) and every concrete external contribution clause Horn. Lazy exact forbidden-pattern witnesses learn only binary sign constraints; there is no exponential enumeration of prime implicates. Then solve by true finite-table least fixed-point propagation. Strict proper bounded-occurrence analytic control. No generic gauge existence, source solver, or NP inclusion.

## 1. Actual packet feature synthesis problem

Use the actual compatible private/owned packet bank of the preceding nonlinear priced recourse theorems. Distinct actual private sets and owned row sets are disjoint, every owned boundary outside ALL candidate private labels. For each packet i and actual live boundary assignment b, compute its true owned-row minimum and the full menu of externally visible minimizing private profiles, with actual full private min completion witnesses. For every actual external row r which meets the packet, take the contribution flag equal to the OR of exactly its physical packet literals in r. The finite feature relation T_{i,b} consists of all simultaneous such flag tuples realized by true local min profiles at b. Store a true min witness for every distinct full feature tuple. All these are actual finite tables; no assumption they are affine or bijunctive.

Fix a retained packet set and paid external row IDs (possibly none). For every un-paid external row touched by retained packets, enumerate all consistent actual outside contexts on the relevant packet boundary labels and directly free row literals (including unretained private labels). Shared actual live labels use the same bit. A concrete row/context with some direct literal true imposes no condition; otherwise require OR of one true contribution flag for each retained packet in that row, indexed by its actual boundary pattern. There are at most three flags, since each original physical row has three literals and same-packet literals are grouped together. These are positive clauses in the natural flag variables, not constraints on abstract menu names without physical meaning.

Thus the exact synthesis problem consists of:

- disjoint variable blocks, one per actual packet/boundary pattern, each required to belong to its true finite feature relation T;
- explicit positive external clauses of length at most three, with actual owner/context labels.

A satisfying feature vector is precisely a joint selection of true local minimizing maps universally satisfying the required external rows. Actual witnesses backfill each true feature tuple; the converse follows by evaluating the genuine maps. This equivalence is the same categorical contribution proof, here with no two-packet restriction and no local majority restriction.

We can first eliminate any feature coordinate constant throughout its true local relation, substituting its fixed actual value in all external clauses and projecting it away from its local table. Record it for backfill. This is mechanically exact, can expose shorter clauses, and avoids requiring a polarity on a physically irrelevant constant feature. An empty external clause means immediate infeasibility of the required map problem. Nonempty remaining local relations retain at least one true tuple.

## 2. Renamable-Horn gauge target

Let f_j be the remaining natural feature bits, and choose one global sign s_j in GF2 for each actual feature variable. Write the gauged bit q_j=f_j+s_j. We seek a gauge s such that:

(i) every true local feature relation after its coordinate complement is closed under ordinary bitwise meet (AND of two tuples);

(ii) every concrete external clause after the same complement has at most one positive gauged literal (Horn).

This is a fully specified factor-wise gauge condition. It is sufficient for an exact polynomial solver below. Failure does NOT rule out satisfying maps or some other global Horn representation using interactions between factors; we recognize this actual factor-wise representation class.

Condition (ii) is ordinary 2SAT on the sign bits: original contribution flags appear positively f_j, which become positive q_j when s_j=0 and negative ¬q_j when s_j=1. For each pair of distinct flags in any external context clause, add sign constraint s_j OR s_l (forbid two positive gauged literals). Clauses of length at most one need no sign-pair constraint. Natural flag variables from distinct contributing packets in a row are distinct local block coordinates. Duplicate occurrences, if any, can first be removed as ordinary Boolean clause simplification.

Condition (i) seems to require testing all possible sign vectors or enumerating every prime clause of a categorical relation. Instead we learn polynomially many valid pair constraints from actual failed meet closure witnesses.

## 3. Lazy exact pair-sign learning from actual local forbidden patterns

For one true finite relation T⊂{0,1}^d and a candidate local gauge s, its meet in natural coordinates is

u meet_s v = s + ((u+s) AND (v+s)),                               (1)

where addition is XOR. Enumerate all pairs of actual tuples u,v in T and test membership of (1) in T from the complete local table. This is polynomial in the explicit table size and dimension. If all pass, the gauged relation is meet-closed. If one fails, obtain its actual missing natural word z=u meet_s v not in T.

### 3.1 Obtain an actual minimal forbidden partial pattern

Starting from the full coordinate set, successively drop a specified coordinate of z whenever no tuple in T agrees with z on the remaining specified set. Each test is an exact finite-table scan. When no more drops are possible, retain an inclusion-minimal specified coordinate set P such that no actual tuple agrees with z on P. Since T is nonempty, P is nonempty. Minimality means that for each j in P, there exists an actual tuple agreeing with z on P minus {j}; such witnesses can also be read and retained directly. Greedy dropping is sound: if a drop failed earlier (there was a matching tuple on the smaller set), it cannot become allowed later when more specifications have been removed, since that same tuple remains a witness. A simple repeated scan suffices regardless.

The clause on natural feature coordinates

C_P = OR_{j in P} (f_j != z_j)                                    (2)

is valid for all tuples of T, and it is inclusion-minimal valid among clauses obtained by removing its literals. It is an actual prime implicate in this useful sense. No other clauses are enumerated.

After complement gauge s, literal (f_j != z_j) is (q_j != z_j+s_j), positive precisely when z_j+s_j=0. Under current s this clause is false at q(z) but true at q(u),q(v), whose ordinary meet is q(z). Any Horn clause is closed under meet: if the AND falsifies all its negative literals, both inputs have their antecedent positive bits equal one; if there is a positive head and its AND value is zero, at least one input's head is zero, falsifying the clause there; if there is no head both inputs would already fail. Thus the current transformed clause (2) necessarily has at least two positive literals. Choose any two of their actual indices j,l.

### 3.2 The learned pair sign constraint is necessary for EVERY valid gauge

Let s' be any gauge making the actual relation T meet-closed. Every actual minimal valid clause (2) must then have at most one positive literal after s'. To prove, suppose it has two positive gauged coordinates j,l. By minimality in natural coordinates, there is a true relation tuple satisfying all specified equalities of z except coordinate j; since it must satisfy full clause (2), its only true literal in (2) is j. Likewise another true tuple has only literal l true. After the gauge, these two words have positive head j or l respectively, other positive clause literals false, and all negative literals false in both (their underlying gauged bits one). Their bitwise meet makes every positive literal false and still every negative literal false. It therefore violates the valid clause, contradicting closure. This proof also works if additional positive literals occur; the witnesses for minimality make them false.

Hence a necessary constraint for every valid gauge is that the chosen two natural literals are not simultaneously positive:

(s_j != z_j) OR (s_l != z_l).                                    (3)

This is ordinary 2SAT on the sign bits. The current candidate gauge violates it, because j,l were selected positive under current s. Add it to the sign system, optionally retain the actual failed meet pair and minimal forbidden pattern/witnesses as an independently verifiable learning certificate. The condition is valid regardless of how other local or external relations behave.

### 3.3 Complete polynomial gauge acquisition

Start with the external pair sign constraints from §2. Solve their 2SAT. If infeasible, no gauge satisfies the specified factor-wise requirements. Otherwise take the actual candidate s; test all local finite tables for signed meet closure. Upon any failed table learn a new constraint (3), then repeat. If every table passes, accept that gauge.

Each learned constraint excludes the current 2SAT solution, so was not already present or implied by the current sign system. Across D total feature variables there are at most four distinct binary forbidden-sign combinations per unordered variable pair, hence O(D^2) such clauses overall. Consequently the loop terminates after polynomially many actual relation checks, finite-table prime witness scans, and exact 2SAT calls. No exponential sign enumeration or full prime-implicate enumeration is required. Any accepted gauge is genuinely valid by the direct closure and external-pair checks; if the sign system becomes UNSAT, every clause learned was necessary for any valid gauge, so rejection is complete for this specified gauge class. This is an independent actual algebraic recognition result for finite relations plus external clauses.

This argument may equally be used for a condition involving join-closed (dual-Horn) relations and at most one negative literal per external clause by complementing all gauged bits; global complement exchanges meet/join and Horn/dual-Horn. No extra branch is needed for that symmetric condition.

## 4. Exact implicit Horn solver without listing the local Horn clauses

Given a successfully verified gauge, use its actual complemented local relation tables R=T+s and the explicitly gauged external Horn clauses. Although a finite meet-closed Boolean relation admits a Horn CNF, it is unnecessary to enumerate that representation. We can propagate its exact least compatible tuple directly.

Maintain a set F of feature coordinates required to be one, initially empty (unit positive clauses or other hard positive pins can be processed as usual). Repeatedly:

- For each local block R, collect its actual table tuples whose one-set contains all currently forced-one coordinates in that block. If no tuple exists, report the map system infeasible. Otherwise take their coordinatewise meet r_min. It is a member of R by finite meet closure, and still contains all mandatory ones. Force every one-coordinate of r_min.
- For each external Horn clause, write it as implication: if all indices of its negative literals have their underlying gauged bits forced one, then force its unique positive head if present; if no positive head, report infeasible. Clauses with no negative body are ordinary forced heads or empty contradiction.

Continue until no new bits forced or contradiction. Every forced bit belongs to every possible solution, by induction: in a feasible solution its local block tuple must be among the compatible tuples, so contains their meet, and external implications must be honored. Thus on contradiction no actual compatible feature assignment exists.

At a stable non-contradictory state set all other bits zero. For any local block, its meet r_min among current compatible tuples has exactly the current forced-one set of that block: it contains that set and by stability all its additional ones have already been forced. Thus the assigned block is actually r_min and belongs to R. Every external Horn clause is satisfied, because a fully true negative body was processed and its positive head included or contradiction would have occurred. Therefore the stable assignment is an actual global solution. This is the exact least-model fixed-point algorithm for Horn relations, implemented with actual finite-table membership and minima rather than an exponentially many-clause presentation.

There are at most D additions of forced bits. Each pass costs polynomial in explicit local tables and context clauses, hence deterministic polynomial in their measured size. Back-complement the feature tuple in each block. It lies in its actual original min feature image, so look up the stored full true minimizing private assignment for the corresponding boundary pattern. This gives compatible nonlinear maps for all retained packets; actual external contexts by construction are universally safe. No hidden satisfying assignment has been supplied.

If gauge recognition succeeded and the Horn solver reports infeasible, this is a true no-map conclusion for the current retained subset and paid requirements, not merely absence of a conservative gauge (the gauge is invertible and actual relations exact). As before one can derive an inclusion-minimal set of whole external owner requirements that are jointly inconsistent by removing groups and rechecking the same exact solver, all local tables retained. The gauge remains valid when external clauses are removed. The prior NAV/C4 minimal-owner-core argument then permits deterministic no-pay greatest-subset elimination (drop all packets touching any minimal core row), or paid branching on an actual core owner versus dropping that union. If packets are dropped, retain their nonchanged local feature tables for remaining packets; new universal constraints on each un-paid touched row arise by requiring fewer packet contributions for contexts with unrestricted removed bits, and can be viewed as subclauses of the old contribution clauses under the same actual surviving boundary patterns. Subclauses of Horn clauses remain Horn. Alternatively simply rerun the verified gauge acquisition. If sign gauge recognition itself fails, no conclusion of map infeasibility is licensed; other relational/gauge representations or packet choices might work.

The true fiber projection and explicit physical paid-row near bound of the previous theorem follow using the obtained maps: local owner minima are exact, universally satisfied external clauses cost zero after substitution, remaining unaffected rows retain their actual costs, and paid external IDs cost at most their total weight. No hidden low-rank or small paid budget premise is inferred from gauge recognition.

## 5. Strict growing actual proper bounded-occurrence source with three-packet external rows and non-bijunctive menus

For each of M≥4 cyclic module IDs i introduce two distinct live boundary variables x_i,y_i and three distinct private labels a_i,b_i,c_i. Each packet owns the following two proper actual OR3 rows:

(¬a_i OR ¬b_i OR ¬c_i),
(a_i OR x_i OR y_i).

For any live boundary pattern the true minimum cost is zero, achieved e.g. by a_i=1,b_i=c_i=0. The full minimum relation consists of all triples except (1,1,1), with the additional requirement a_i=1 when x_i=y_i=0. These statements follow directly from the two actual clauses. Each private label appears externally, as specified below, so these are the actual full visible min profiles, not a lossy selection.

At a live boundary with x_i=1 or y_i=1, the minimum relation all triples except111 is NOT majority-closed (110,101,011 have majority111 missing). Its natural coordinatewise greatest tuple also does not exist: each coordinate takes one somewhere but111 absent. Thus the previous majority feature condition or the simpler choose-greatest-flag method cannot be assumed. There are seven profiles, well outside the two-state cap.

Add these two actual unowned clauses for each cyclic i:

(b_i OR a_{i+1} OR a_{i+2}),
(c_i OR a_{i+1} OR a_{i+2}).

Each contains a positive literal from THREE distinct packets (M≥4 ensures i,i+1,i+2 distinct). Each packet contributes only a singleton private literal per row, and every label has external occurrences. Its actual feature relation is therefore its visible (a,b,c) relation with repeated copies of those flags wherever the same material appears in several external row contributions. Non-majority closure persists because those three bit values all remain visible. Repetition does not create an independent option; the exact tuple table records copies equal.

There exists a verified nontrivial common gauge: complement every feature copy of a_i and leave every b/c copy unchanged, for every boundary pattern block. Write q_a=1−a, q_b=b, q_c=c. The local minimum relation becomes exactly

(q_a OR ¬q_b OR ¬q_c),

and, when both live boundary bits zero, the fixed constraint q_a=0. Equality of repeated flag copies is represented by two Horn implications if needed. Equivalently the actual complemented tuple table is meet-closed, as is directly checked by these local relations. The external clauses become

(q_b,i OR ¬q_a,i+1 OR ¬q_a,i+2),
(q_c,i OR ¬q_a,i+1 OR ¬q_a,i+2),

with each q indexed by its actual concrete boundary pattern in each module's flag block. These are Horn, including all universally enumerated boundary contexts. The natural all-zero sign choice leaves three positive external flags, hence is not Horn; complementing all flags gives for a generic local boundary the non-meet-closed all-triples-except000 relation. A mixed gauge is genuinely useful.

The gauge above proves the existence hypothesis for the mechanical sign learner of §3; the optimizer is not supplied with this feasible gauge or a target private word, and the lazy complete algorithm must find some valid gauge. The global map problem is feasible (as a mathematical witness, all q=0 for the displayed gauge corresponds to a=1,b=c=0 across all true boundary patterns, satisfying all owned and external rows). Thus the exact implicit Horn solver returns true collective min maps under whatever valid gauge the acquisition finds. Every live 2M-bit assignment has a genuine exact private extension from the resulting maps, so the successful exact projected objective is zero on arbitrary live rank 2M.

Physical checks: all rows are proper and signed scopes distinct. Owned rows lie within a packet plus its own live x,y; external rows contain three distinct-module private labels, with b or c from the designated module, so they cannot duplicate owned rows or each other. Each a_i has two owned and four external occurrences (the two rows of each preceding module i−1,i−2), degree six. Each b_i,c_i has one owned, one external, degree two. Each live x_i,y_i has one. The incidence is connected through the cyclic external rows, with all module labels connected by their own first owned row and second boundary row. This is a genuine proper bounded-occurrence source (maximum six), not asserted balanced exact-five or high girth. The private/owned sets and boundaries are physical and can be checked directly from this specified layout. No raw benchmark/tuning.

This is a strict extension beyond the two-packet majority synthesis: the actual seven-profile local image is non-bijunctive and the external rows have three contributing packets, yet exact systematic acquisition and solution follow from a learnable common semilattice gauge. It is not a claim that no other generic source method could solve the family (it is easy by explicit global assignment).

## 6. Scope and next direction

The essential new fact is that a missing signed-meet tuple gives an actual minimal forbidden pattern whose two currently positive literals induce a *necessary pairwise polarity constraint for every semilattice gauge*. This permits polynomial acquisition of the common renamable-Horn structure from finite true local tables, even if listing all their prime clauses would be enormous. The exact Horn map solve then uses only finite table meets and true universal external contexts. Other polymorphisms and factorization classes may provide useful alternatives, but no generic common one is assumed or inferred here. Every accepted map has actual min witnesses and exact physical backfill; paid near bounds require measured physical pay. The result is a genuine categorical nonlinear source tool, not universal SAT/NP inclusion.