# Actual source Hall SDR: negative-free surplus tree branch reservation, d3->d2 contraction, and physical paid-recourse price

2026-12-27. Complement to majority/false-Hall root forests (credit prior NAV/C7/C3), direct exact source-only d2 required matching and safe full receiver optimizer. New mechanism is an analytically counted supply of NEGATIVE-FREE entire descendant subtrees at negative d3 roots, with actual reserved-owner contraction and explicit comparison to ANY original feasible service by genuine outside row misses. Price determines usefulness; no universal small price/gap guarantee.

## 1. Actual false-head SDR and its directed pseudoforest

Relative fixed actual incumbent, old-one row r has unique oldtrue owner v and two distinct oldfalse head variables. For a proper strict-majority exact-five source, each variable has at most TWO oldfalse literal occurrences in whole formula, and at most3 oldtrue. Thus each head appears in at most2 old-one candidate row/head incidences, each old-one row has exactly2. For any actual set I of old-one row IDs, its head neighborhood has at least |I| vertices (2|I| edges, head degree<=2). Hall gives a full injective representative matching f of ALL actual old-one rows to distinct actual false heads. Obtain it deterministically by standard bipartite matching. If arbitrary incumbent/domain no longer satisfies degree2, can still test actual Hall matching; if absent this theorem doesn't apply, not original NO. No given target solution implied.

Form directed graph F on actual variables: for each old-one row r put one actual tagged arc v->f(r). Outdegree d(v) exact number of owner rows; indegree<=1. Each weak component is directed outward tree or directed cycle with outward attached trees, + isolated vertices. No proper-row self loops, distinct heads since f injective. An edge from a vertex to a child not along directed cycle goes into a finite descendant tree; no descendant can enter a directed cycle (cycle vertex already indegree1 from predecessor). Distinct such children of a root have disjoint entire descendant sets. Leaves have d=0. All actual owner rows of any descendant u have their F representative also a descendant (subtree closed under F outputs).

Fix signed measured unary c_v from actual oldzero reward/old2,old3/reference price majorizer and actual nonnegative miss prices w_r. Negative set Z={v:c_v<0}. Focus actual negative d=3 roots L3={v in Z:d(v)=3}. Under majority d<=3; if d>3 can still reserve one surplus row but does not necessarily get d2, no such reduction claim. Root chosen by negativity of CURRENT modeled unary, not target. Let Z size n_- (<=U initial oldbad under empty-reference unary recipe). Repeat prices nonnegative if repeats allowed in original model.

## 2. Guaranteed supply of negative-free whole branches, counted by unique predecessors

For each v in L3 consider its outgoing F edges except its cycle successor if v lies on directed cycle. At least TWO such off-cycle child branches (three if not on cycle). For each branch, inspect the entire actual descendant subtree T rooted at child. Call branch root-free if T contains NO vertex of Z (all its modeled unary costs >=0). Blocked negative d3 means EVERY off-cycle branch contains at least one other negative vertex.

For a blocked v, in every one of its off-cycle branches select a negative descendant z at minimum depth in that branch. The unique F parent path v->z has no earlier negative (or minimality fails); hence v is its nearest DISTINCT negative ancestor along reverse predecessor chain. Each z can have at most one such nearest negative ancestor, regardless of directed cycle elsewhere, because z in this off-cycle tree and predecessor chain unique. For different branches at same v, chosen descendants distinct. For different blocked v, chosen nearest negative descendants cannot coincide. Each blocked v contributes at least2 such distinct descendants. There are at most n_- negative vertices total. Thus

  #blocked negative d3 <= floor(n_-/2),

and in particular at least max(0, |L3|-floor(n_-/2)) negative d3 roots have one root-free whole branch. If F acyclic, each blocked consumes3, giving <=n_-/3, but we only require conservative 2 bound. No assumption on actual support, relative masses, or sizes/costs of these subtrees. If L3<=n_-/2, this guarantees no positive supply; do not claim every negative d3 has one.

Any chosen root-free offcycle subtree for EACH of distinct negative roots is pairwise disjoint. Proof: if two offcycle descendant sets intersect, their unique predecessor tree to first chosen branch parents implies one of the negative roots lies within the other's descendant set (or they would have two distinct incoming predecessors at a merging vertex); since branches leave any directed cycle immediately, no cycle traversal permits overlap. This contradicts root-free. Candidate children of a single root also disjoint. In particular choose at most one root-free branch independently per good root. All actual F owner rows/vertices of a subtree remain genuine physical variables, not freely changeable source labels.

## 3. Reserve/contract one actual branch: a sound restricted model, not all-target

Choose any family of q good negative d3 roots and one root-free child subtree T_v for each. Distinct branches disjoint and contain no chosen root. Let r_v be actual owned row of root v whose chosen F head is this first child. Impose the following verified conditional local service pattern:

- If root v active, every u in T_v active, reserve r_v to its actual F child, and reserve EVERY actual owned row of EVERY u in T_v to its own F representative (also in subtree).
- If root inactive, all T_v variables inactive, their owned rows inactive.
- Remove competing candidate arcs into absorbed T_v vertices from all remaining live rows, and remove their alternative service choices. Retain physical original row IDs and store actual reserved arcs for exact backfill.

All reserved receiving vertices have exactly one chosen reserved predecessor when active (root F edge for first child, unique F parent for others), none otherwise. Thus cap1 holds internally, NO repeat charge there, and all their actual owned rows served, not an assumed semantic implication. No other live row may point into absorbed subtree. Root v remains a real variable with two other live actual owned rows, receiving from outside according to same chosen active receiver policy. Add

  c'_v = c_v + sum_{u in T_v} c_u,

fixed activity cost (all branch unaries nonnegative), and remove absorbed vertex variables and reserved actual row r_v/inside rows from live optimizer. If any removed row had an actual alternative elsewhere it is forbidden by this chosen service restriction, not subtracted as original formula constraint. Other actual outside owner/miss prices and permitted ingress unchanged, except deleted candidate options. Model objective equals precise original physical unary/real service/repeat cost of its backfill: each selected absorbed vertex paid once through root, its actual rows served once by reserved F, internal ingress1, root unary/remaining service and outside nodes counted once. No fake repeated arrival or duplicated reward.

Root effective d3->2 (its physical original d remains3 and reserved row backfilled). Inside negative-free subtree may contain nonnegative d>=2 owners: all their service obligations reserved, so they are truly absorbed, not new live higher owners. No upper bound on subtree length/branching needed. Because f injective, any remaining UNRESERVED row's chosen F head lies OUTSIDE union of absorbed subtrees: each absorbed vertex's unique F incoming edge is exactly reserved root row or reserved internal parent row. Thus the surviving live actual rows still have a simultaneous injective representative matching to surviving real heads. No live row loses its last eligible real head solely by these deletions. This doesn't imply any active supports automatically feasible (selected-head activity still matters); preserves the structural Hall bank, not comparator choice.

The coefficient c'_v may become nonnegative (helpful for certain optimizers), but all other negative roots remain unabsorbed. Residual negative higher-owner count <=|L3|-q, and no NEW negative unary. Direct source-only pair-off matching now handles these effective d2 roots if external receiving forbidden; fixed receiver profiles, low-rank tensor, safe fake matching may be used otherwise. Important: comparison below is to full actual receiving/priced service; if additionally forbid external receiving to marked roots or impose other restrictions, need a separate comparison/charge. We do not imply actual original source-only feasible support preserved when reserve branch uses previously forbidden marked receiving; reserved interior receiving is explicitly allowed in this actual physical backfill and not part of residual external source-only constraint.

## 4. Actual paid-recourse comparison to ANY original feasible service

Fix any genuine original model support with an actual owned-row choice/paid miss and physical ingress caps; repeat allowed with nonnegative penalty. Compare to restricted reserve model with free root activity (keep original root bits). For each chosen reserve root v, set its T_v vertices to x_v (all selected iff root selected), impose all reserved actual F row services if active. External variables outside absorbed subtrees stay exactly as before. For each retained live active row not reserved:
- if original selected head outside union T, keep its choice;
- if original selected head in union T, replace with THAT ACTUAL row's own paid miss, at its real nonnegative price w_r;
- original misses retained.
Inactive retained owners no service. This comparison requires misses permitted at these affected rows; if originally forbidden, it is an explicit paid-near fallback allowing that original physical loss, not exact no-miss comparator preservation. If no original chosen external head enters any T (e.g. verified no competing incoming arcs at all), no new misses needed and exact no-miss comparator preserved.

Physical feasibility under priced comparison:
- Active reserved subtree's actual F arcs all target within itself, distinct heads and each internal selected vertex ingress1. No other incoming allowed after replacement.
- Inactive subtree no selected bits/owned service.
- Outside selected vertices remain active, all retained chosen heads outside remain selected. Removing old internal/root-reserved service arcs that previously pointed outside may lower outside ingress but never increase it. Outside repeat excess and nonnegative charges weakly DECREASE, including receiving roots; no new chosen edge from reserve points outside. If original repeat upper cap, preserved. Inside subtree new repeat excess0, original nonnegative repeat cost eliminated. Thus no concealed repeat charge loss. Exact total repeat equality (rather than upper bound) not protected.
- Removed original root-reserved-row or internal subtree misses either disappear or now genuinely served, never increase. Retained outside new miss cost charged once per actual owner row (one original chosen head). If original already miss, unchanged.
- Root selected unary unchanged plus actual new subtree variables. Activated old-inactive subtree vertices add their nonnegative c; old selected subtree vertices that become inactive remove nonnegative c. No negative root removed.

Therefore with Q old and Q' genuine new restricted service (or its contracted representation),

 Q'-Q <= sum_{chosen reserve roots v active} sum_{u in T_v previously inactive} c_u
          + sum_{retained active rows originally serving any absorbed head} w_r.
All repeat effects and old reserved misses nonpositive, so not omitted positive charges. Applies to arbitrary signed old source unary as long as each reserved subtree is root-free (nonnegative). Direct original physical bad change still bounded by Q' using same actual price majorizer and real paid misses.

Define measured global additive upper cost
  Delta(T)=sum_{all absorbed u} c_u
            + sum_{distinct live UNRESERVED actual rows with at least one allowed candidate head in union T} w_r.

Rows whose owner absorbed or which themselves reserved are excluded; count actual row ID once even two candidate heads in absorption. Then inequality implies for ANY original feasible comparator with all needed misses allowed (or explicit paid-near fallback), optimum of reserved restricted model <=comparator Q + Delta. If previous model optimum Q* known/exists, new restricted best <=Q*+Delta. This is an actual recourse certificate, not a claim restricted optimum no worse for arbitrary Delta. It can preserve strict improvement only when comparator margin exceeds measured price; no assumption general small price or that original priced model captures all true source SAT.

## 5. Mechanical light branch acquisition, physical price and residual parameter

For each good negative d3 v, inspect every eligible root-free subtree branch and compute deterministic local upper price

 delta(v,T) = sum_{u in T} c_u
              + sum_{distinct actual old-one rows r other than r_v and owned outside T
                    with at least one allowed candidate head in T} w_r.

This additive per-branch price compares to actual candidate occurrences, not abstract graph degree. It may count rows that become reserved/removed by another chosen branch and count same physical row across two disjoint T; hence sum over chosen branches upper bounds exact global Delta, safe. Because each absorbed actual vertex already appears as head of its unique F predecessor, false degree<=2 gives at most ONE other actual old-one candidate head occurrence per absorbed variable. Thus number of competing incoming arc incidences <=|T|, and weighted distinct competing row count at most their actual total weights. For unit rows, delta<=sum c_u+|T|. If original false degree larger but SDR exists, use actual occurrence measured bound, not 1. All prices nonnegative.

All candidate branch choices across distinct roots disjoint by section2, and per root choose at most one. Take minimum-price branch per good root (ties deterministic actual root/row ID). Sort these minimum nonnegative prices. To eliminate q distinct good roots under additive upper budget, cheapest q gives smallest summed upper price; under given budget choose longest affordable prefix, maximal number of such roots under this additive criterion. Exact Delta of chosen union can additionally dedup/credit rows removed elsewhere, but we don't assume additive bound tight. Every eliminated root changes d3->2 and no new negative higher owner, so residual negative d3 flags <=|L3|-q. On strict-majority exact5, combine with direct source-only d2 matching and negative higher flags, or full receiver profiled/tensor/majorizer elsewhere, under their explicit extra restrictions. If negative count large but all prices small, this is meaningful deterministic structural acquisition. If subtrees huge/competing actual rows costly, Delta may be large; no universal tiny price. If a zero price branch, comparison preserves original Q exactly (assuming candidate misses available/none actually required); no arbitrary price penalty needed. No claim exact original no-miss model unless absence/avoidance of competing arcs. One can rerun on recomputed reduced actual model, with flattened reserve ownership and fresh price accounting, but no universal iterative bound here; one pass sufficient theorem.

## 6. Existing controls and strict scope

Prior N75 actual d3 source-only unique-complement obstruction: one negative v with three distinct old-one rows, each external h_i free, internal s_i unary+1. Full false SDR can choose one free h_i head per row (distinct, no competing incoming). Each h_i is root-free d0 singleton branch, price0. Reserving one such row converts effective v to d2 with unchanged unary -1. Direct off-pair matching now selects v and other actual free heads, fixed reserve h included, physical bad1->0 and Q=-1. This contrasts earlier blind prepay one row policy, modified c_v=0 and no strict priced gain. It is a zero-price analytic control on EXACT SAME raw source, not evidence all branches cheap. If fixed deterministic SDR chose costly s_i instead, reserve charge positive, result may differ; report actual chosen representative. We do not tune SDR against known target.

Aim one fixed actual balanced-majority source acquisition estimate on supplied B6 stock (if accessible): from raw signed rows/actual incumbent derive old-one owners/negative price roots; verify false degree<=2/full SDR; deterministic representative matching; classify L3 roots good/blocked, record measured candidate branch sizes and actual physical delta, exact reserve choice/remaining higher count at one predeclared budget. No raw stock tuning or changed prices. If no good negative d3 or charge high, honest negative. Parent informed separately of control.

This is an actual restricted-service contraction with explicit comparator charge and exact Hall structural supply count, not a proof all true SAT solutions admit an uncharged representative branch, all nodes baseline majority after many flips, universal low receiver rank, or fixed positive-gap improvement. True source fixed-gap and NP inclusion remain open; source actual rows verified always.
