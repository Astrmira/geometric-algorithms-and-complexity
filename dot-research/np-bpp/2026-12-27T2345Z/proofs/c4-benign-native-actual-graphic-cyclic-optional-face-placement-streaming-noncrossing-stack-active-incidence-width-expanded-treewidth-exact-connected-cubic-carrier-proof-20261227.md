# Cyclic optional face placement: true noncrossing stack states, active incidence width, and exact native split rank

C4, 2026-12-27. Ordinary graph combinatorics and exact finite-state optimization. This is a genuine extension of the optional-subsequence forest factor acquisition to cyclic face-decision factors: a face contributes a compact stack automaton whose domain is controlled by actual pending color occurrences, not its overall length. A streaming schedule with measured simultaneous active incidences and pending-color capacity yields an exact dynamic program. An expanded bounded-arity constraint graph gives a separate measured treewidth version. A strict connected proper physical cubic affine branch has m distinct-variable incidence cycles, minimum variable-deletion forest budget at least m, 4^m legitimate face placements, yet a bounded-width streaming schedule and exact rank-one dual-superchart acquisition. The result is conditional on the verified schedule or the expanded decomposition, not a generic small-width or NP inclusion theorem.

Dependencies:

- c4-benign-native-actual-graphic-independent-multi-apex-fixed-face-occurrence-noncrossing-monochromatic-block-interval-DP-exact-split-rank-connected-cubic-branch-proof-20261227.md (actual independent-apex disk lemma, planar split rank).
- c4-benign-native-actual-graphic-independent-apex-optional-face-corner-placement-forest-incidence-factor-exact-noncrossing-subsequence-DP-exponential-choice-connected-cubic-branch-proof-20261227.md (forest optional placement theorem and strict ear carrier).
- c4-benign-native-actual-odd-weight-linear-unary-cycle-superchart-parity-matching-graphic-surface-dual-homology-codim2g-blind-bounded-genus-noncographic-cubic-carrier-proof-20261227.md (physical odd unary objective).

## 1. Actual optional placement model

Use the exact previous model. A verified graphic labeled normal chart is C(G). An independent nonisolated apex set A is removed, leaving a planar core K with a verified embedding in the sphere per connected component. Every actual graph edge e incident to an apex has exactly one core endpoint and color equal to its original apex label. Its candidate face list J_e is nonempty; each candidate face comes with one actual corner occurrence at this core endpoint. Slots sharing one corner wedge are given a prescribed order. No unknown continuous geometry or anonymous virtual port is substituted. Every face thus has a fixed circular sequence of potential slots. Select exactly one candidate slot for each actual edge e. In every face the selected slots inherit their order and must be partitioned into a minimum number of monochromatic noncrossing blocks. A block is nonempty and represents one split apex star. The objective is the total group count, plus any explicitly specified unary placement prices if desired (for exact rank minimization use no extra prices).

The earlier disk lemma proves that this partition criterion is necessary and sufficient for drawing all stars in that face with pairwise disjoint interiors and their recorded boundary slot orders. The earlier forest-factor theorem gave exact polynomial optimization when the bipartite candidate graph (actual edge vertices e joined to their candidate face vertices) is a forest, without restricting any face length or degree. The cyclic case below does not require that graph acyclic.

## 2. Exact stack language of a face's monochromatic noncrossing partitions

Cut the circular candidate order of one face at any specified position. Write its slots i=1,...,s in linear order; let c_i denote the apex color. The property of being noncrossing is unchanged by this cut: a crossing is equivalent to a sequence of four increasing distinct selected indices alternating in their memberships in two different blocks (exchange the names of the blocks if necessary). Skipped slots are absent.

For a selected subsequence, process its slots left to right. A stack of *open blocks* is maintained. A block is opened at its first selected occurrence, closes at its last selected occurrence, and is open strictly between these occurrences; for a singleton these two actions happen at the same slot. The active block identities can be distinguished by their opening slots. The optimizer need only retain their colors in stack order as future feasibility depends on those alone; its witness records actual opening slots during backtrace.

At slot i the exact allowable actions are:

    SKIP: do not select the slot; stack unchanged, new-block cost 0.
    OPEN-CLOSE: select it as a new singleton block; stack unchanged, cost 1.
    OPEN-KEEP: select it, open a new block of color c_i, push its color, cost 1.
    JOIN-KEEP: select it into the current top open block (top color must equal c_i); stack unchanged, cost 0.
    JOIN-CLOSE: select it into the current top open block (top color must equal c_i); pop that block, cost 0.

There are no free arbitrary pops between slots. The decision to close a nonsingleton block is made at the selected occurrence that is to be its last. A duplicate color at multiple stack depths is permitted; joining chooses the actual top block, not any block of the same color. The empty start and empty finish are required. Unary selection/skip costs are charged exactly once at their respective actions, separately from the new-block cost.

**Stack lemma.** These accepting action sequences describe exactly all noncrossing monochromatic partitions of selected subsequences, with total new-block cost equal to the number of blocks.

For necessity start with such a partition. The intervals from the first to last selected occurrence of its nonsingleton blocks cannot partially overlap without containment: if p<q<r<s are the first/last endpoints of two partially overlapping distinct block intervals, these are four alternating selected slots. Thus simultaneously open blocks are nested by intervals, and ordered by their actual opening times. More strongly, if a block P is open below a different block Q, an occurrence of P while Q is still open is impossible. Indeed take a prior P occurrence before the first Q occurrence, the first Q occurrence, the proposed current P occurrence, and the future last Q occurrence. These four are distinct increasing selected slots alternating between P and Q. Hence an existing block may be joined only when it is at the top. Opening at first occurrence and popping at last then produce exactly the stated actions; a singleton is an instantaneous open-close, inside any currently open interval if needed. A skipped occurrence has no effect. Each block opens precisely once, so the cost agrees.

For sufficiency read any accepting sequence, assigning each selected occurrence to its newly opened or joined block identity. Every occurrence of a block has that block's color, and every block is nonempty. Suppose there were a crossing of two distinct blocks P,Q witnessed by p<q<r<s with p,r in P and q,s in Q. If P opened no later than p and Q opened later than P, then Q remains open at r (it has a future occurrence s), and it was opened by q, so P cannot be joined at r while Q is above it. If Q opened earlier than P, then P is open at q (it has occurrence r after q), and Q cannot be joined at q while P is above it. These are the two possible orders of the blocks' distinct opening slots, giving contradiction in both cases. Thus every accepted partition is noncrossing. Each open action creates one actual block, no join creates one, and all blocks have been closed when the sequence ends. This proves the lemma.

### Exact pending-color capacity at a local cut

At face-prefix length j let a_(f,c,j) be the number of CANDIDATE slots of color c in positions <=j and b_(f,c,j) the number of candidate slots of that color later than j. Define

    u_(f,c,j) = min(a_(f,c,j), b_(f,c,j)),
    B_f(j) = sum_c u_(f,c,j).

In every accepting stack run the number of open blocks of color c at this cut is at most u_(f,c,j): distinct open blocks of that color need distinct already processed selected first slots and distinct future selected last slots. Candidate counts bound both independently, regardless of which optional incidences are eventually chosen. Thus a necessary local state bound, computed entirely from the actual prescribed slot list, is that the stack is a word of colors in which each c occurs at most u_(f,c,j). Its length is at most B_f(j). If B_f(j)=0, the only possible stack is empty. If B_f(j)>0, there are at most B_f(j) eligible colors and at most B_f(j) positions, so the number of permitted words is bounded by

    sum_{l=0}^{B_f(j)} B_f(j)^l <= (B_f(j)+1)^{B_f(j)+1}.

This is only an upper bound on the finite state set; some of these words cannot arise or cannot finish. It is safe to prune those violating the cap because every genuine accepting partition obeys it. No assumption that open-block colors are all distinct is used. In particular, relying only on the number of different repeated colors instead of their actual pending multiplicities would not justify the same bound.

The stack automaton can be generated mechanically by enumerating all words obeying the cap at each cut, with its five possible slot actions as above. This is a compact conditional representation when the measured pending multiplicities are small. A face of arbitrarily large length can have constant capacity, for example pairs of each color in consecutive order, whereas a face with highly repeated colors can have large capacity and the previous interval oracle may be much better locally. Neither model dominates the other without a structural measurement.

## 3. Exact interleaved streaming schedule solver

Supply a linear schedule of ALL candidate slots (not just selected incidences), processing each once. For each actual face its slots must appear exactly in the prescribed linear order obtained from its chosen circular cut. Slots of different faces may be arbitrary interleaved. Such a schedule always exists by concatenating face lists, but its measured width may depend strongly on the interleaving and on the allowed prechosen circular cuts. Our algorithm verifies the supplied schedule and orders. It does not claim to find an optimum small-width schedule in general.

At cut t of the global schedule define j_f(t) as the already processed prefix length of face f. Let

    I_t = {actual edge e with at least one processed candidate
           and at least one unprocessed candidate},
    b(t)=|I_t|,
    B(t)=sum_f B_f(j_f(t)).

These are directly computed from actual slot edge IDs and colors. Face lists with no slots have capacity zero. The state after cut t consists of

1. One bit a_e for every e in I_t, indicating whether one of its already processed candidate slots has been selected.
2. The current stack word of every face, subject to its local capacity bound, with empty words implicit.

Initially all variable bits and face stacks are empty. At the next slot of actual edge e in face f, determine the old chosen-so-far bit from the state if e was already active, or zero if this is its first occurrence. Choosing SKIP leaves it unchanged, and choosing any selected action is allowed only if it was zero, changing it to one. (Thus selecting a second candidate of one actual edge is forbidden.) If this is the final scheduled candidate of e, require its updated bit equal one, then forget it. Otherwise retain it as the active bit. In particular an edge with a single candidate is selected in its only slot and introduces no lasting bit. Other incidence bits are unchanged. For the face stack, apply exactly one of the five actions of Section 2, respecting the actual slot color and top check, and enforce the cap of the next local cut. Charge the new-block cost and the actual unary decision cost if specified. Other face stacks are unchanged.

Keep the minimum cost for every reachable state, with a predecessor and action for backtrace. At the final cut require all stacks empty, the variable constraints having already been checked at their final candidates. An accepting backtrace yields every actual slot choice and every actual block identity by replaying the push/join/pop actions with identities labeled by their opening slots. It enforces exactly one placement for each graph edge and precisely disjoint noncrossing star groups for each actual face. Conversely every true permitted choice and noncrossing partition yields an accepting stack action sequence at every face by the stack lemma. Interleaving them in the verified schedule preserves the exact variable rule, and every intermediate stack satisfies the necessary capacity bound. Thus every genuine global placement/partition is represented, with exactly its group count and unary prices. This proves exactness of min-cost state DP by ordinary prefix induction.

For explicit size bound, at cut t the incidence bits have at most 2^{b(t)} values. The product of face stack word counts with positive B_f is at most

    product_{f:B_f>0} (B_f+1)^{B_f+1}
      <= (B(t)+1)^{2B(t)}

because there are at most B(t) positive-capacity faces and sum_f B_f=B(t). For B(t)=0 the product is one as usual. Thus the entire state count at any cut is bounded by

    2^{ b(t)+ 2B(t) log_2(B(t)+1) }.

Each state has at most five outgoing transitions, with literal stack operations, bit updates and cap checks executable in polynomial time. Let W=max_t[b(t)+2B(t)log_2(B(t)+1)] measured on the verified schedule, and let M be the total number of candidate slots. Sparse reachable-state DP uses 2^{O(W)} poly(M) time and space (or roll state layers for values and rerun/recompute when a full witness is needed). All finite objective entries are sums of at most M group units and M specified slot prices, so exact rational bit complexity is polynomial beyond this state count. The empty-face case is harmless. No global occurrence-var repetition is hidden by graph-color aliases: active flags are on actual edge IDs, not colors.

For M polynomial in physical size N this is polynomial when W=O(log N) and deterministic quasipolynomial when W=O(log^2 N). The sharper expression above, rather than a constant bound in terms of the number of faces, is what justifies these complexity regimes. No generic W bound.

The same exact rank conversion as before follows from the reconstructed physical stars. The actual planar split graph G' has v-|A|+F_tot vertices and c_K connected components, so

    r = F_tot - |A| - (c_K-c_G)

is its exact cut-space rank excess over C(G), retaining every labeled actual edge coordinate. Minimize group count (zero extra placement prices) to minimize r within this permitted slot model. The actual planar dual cycle superchart and exact Gaussian extra parity constraints then permit weighted native odd-defect optimization by the earlier 2^{O(r)} poly(N) randomized matching backend, always checking actual raw row backfill. The placement DP is deterministic. Downstream parity cost still depends on the actual optimized r.

## 4. Separate expanded bounded-arity constraint graph / treewidth version

The stack language also allows tree decompositions rather than a single global schedule. The following is exact with a supplied verified decomposition and a measured local state bound. It does not rely on decomposing the original high-arity face factors with small tables.

For each ordered face list of length s, create distinct state variables S_(f,j) for j=0,...,s, with finite domain the stack words obeying its cap at local cut j. Boundary j=0,s domains are the singleton empty word. For each candidate slot (e,f), introduce its selection bit x_(e,f). Add the ternary local relation on (S_(f,j-1), x_(e,f), S_(f,j)) describing the five allowable stack transitions at that slot. The cost table is the minimum new-block cost (plus the prescribed unary decision price) among actions producing those three values. There can be two actions producing identical input/output stack words and bit, for example opening-and-closing a singleton vs joining-and-keeping a same-color top block. It is legitimate to keep the cheaper action for this table: both produce the same state and selection bit and all subsequent abstract stack legality depends solely on that state. Store an attaining action for witness reconstruction. At the start the open block identities are empty; replaying any of the locally chosen actions produces a valid partition of the recorded colors by the stack lemma. Thus forgetting identities or choosing one minimum action does not lose any better global completion.

For each actual incidence variable e, order its candidate slots by any fixed list. Instead of one high-arity exactly-one constraint, form its auxiliary Boolean prefix path: q_(e,0)=0, q_(e,d)=1, and for successive candidate bits require q_(e,l)=q_(e,l-1)+x_l as an ordinary integer identity with all three bits Boolean. This enforces at most one chosen so far and exactly one at the end. It adds only ternary hard zero-cost local relations. Their variables are distinct from the face stack states except for the true shared candidate bits x. Unit domains enforce the endpoints. Thus all local factors have arity at most three, even if the actual face or incidence degree is arbitrarily large. The resulting finite constraint graph is mechanically defined from actual labels, not an assumed decomposition of arbitrary face costs.

Let H_exp be the primal graph on these state and bit variables, adding all edges within every ternary factor scope. Let a supplied tree decomposition of H_exp have width t and be verified (all vertices covered, all primal edges covered, bags of each vertex connected). Every factor scope is a clique of size at most three and lies within a bag: the vertex-containing subtrees of a tree decomposition intersect pairwise on clique edges; any pairwise-intersecting finite family of tree subtrees has common intersection (root tree and choose the subtree whose highest vertex is deepest). Assign every factor to one such bag, once. Let

    B_max=max_(f,j) B_f(j),
    D=max(2, (B_max+1)^(B_max+1))

be a conservative maximum domain bound. Enumerate all explicit capped stack domains; construct their local transitions and the prefix-bit relations. This costs poly(M) D^{O(1)}. Use ordinary min-sum bag assignments on the verified tree decomposition: each bag table fixes its at most t+1 variables, charges its assigned factors once and sums child messages minimized over child-only variables consistent on the actual separator. The connected-bag property ensures that variables outside the separator cannot create an unrecorded conflict between child subtrees; local hard factors +infinity handle infeasible assignments. Induction on the tree gives exact optimum. Backtracking yields all candidate bits and states, then the recorded actions reconstruct the true partitions and actual planar split graph.

A direct implementation costs D^{O(t+1)} poly(M), retaining exact rational arithmetic. In particular this is a different measured tradeoff from the streaming b+B log B width: it can exploit tree structure between arbitrarily many faces without requiring their simultaneous states in one path order, while a single face with very large B_max may make all of its explicit state domains expensive. The earlier forest optional-interval oracle remains preferable for high B_max on a true incidence forest. We do not assert generic small t or B_max, or an external treewidth recognition bound. A supplied decomposition is checked and used with exactly the stated parameter.

## 5. Strict analytic actual cyclic physical carrier, bounded streaming width

We modify ONLY the permitted slot lists of the preceding ear-family construction, with a specified concrete chain of ears. The entire physical graph/chart construction, actual branch and exact word argument are unchanged. We give the exact actual occurrences and rank separation to justify this cyclic extension.

### 5.1 Verified physical graph and choice geometry

Start from the same explicit planar wheel triangulation with premerge apex copies a_1,a_2,b, 38 vertices, 108 edges and 72 true listed triangle rows. As in the earlier proof, it admits a NAE coloring with a_1=a_2 and all these listed parity rows generate its cut chart. In an inner stellar triangle face containing no apex, take an actual core edge with endpoints x_0,x_1. Define w_0=x_0. For i=1,...,m perform the neutral ear insertion of a fresh vertex w_i along the existing boundary edge (w_(i-1), x_1) of the continuing remainder face. The insertion creates a distinct ear triangle face E_i with boundary vertices w_(i-1), w_i, x_1, and replaces that remainder dart by the detour through w_i. At the next step use the side of the new edge (w_i,x_1) belonging to the continuing remainder, NOT its earlier ear-face side. Its boundary eventually contains the consecutive path

    x_0=w_0, w_1, ..., w_m, x_1.

All distinct ear faces remain. For each i insert a fresh apex t_i in its E_i joined to u_i=w_(i-1) and w_i, along their actual existing ear edge, with its neutral triangle row. There are 2m added vertices, 4m new edges and 2m new listed triangle rows. Induction on these neutral additions verifies the genuine full abstract cut chart and NAE extension as in the previous proof. They are inside the inner core face, so add no new old apex neighbor.

Apply the same verified three-copy cyclic clone/filler completion to all T=72+2m listed triangle constraints, grouping filler triples WITHIN each actual abstract material label. Thus the physical inventory is connected, cubic, proper distinct, with N=30T=2160+60m materials and rows. The full actual odd chart is J_m+ with one link-private vertex/triangle per true equality link, rank 685+20m. Impose the actual even length four physical clone parity query on path a_1,r_1,h,r_5,a_2, identifying those premerge graph potentials. It retains the actual exact physical word from the explicit NAE coloring. The restricted chart is precisely C(G) on the actual merged graph labels, rank 684+20m. The actual K5 subdivision on old wheel/a/b edges remains (the two diagonal paths use merged a and b); hence G is nonplanar. The independent apex set is A={a,b,t_1,...,t_m}. Its actual planar core after deletion is connected as before. All these properties use the existing verified physical completion and branch proof, not a fabricated boundary-word-only carrier.

Track the common remainder face F_0 and the distinct ear faces E_i through all link-private triangle insertions and the apex deletions as before. A link-private triangle on a core-core edge may be placed in either chosen true adjacent face side; if it cuts off a new triangle from a marked face, retain the detour continuation as the marked face. Further triangles on that same original edge can be inserted into a new triangle face already cut off or its other side, so do not require reusing a no-longer-present boundary dart of the mark. The detour retains every old endpoint, and the original path of vertices w_0,...,w_m occurs in the same cyclic order in the boundary of the marked F_0, possibly separated by new detour vertices. No edge selected for a t_i star is a core-core link; all of its incident link-private triangles are placed within the original ear. After deleting t_i the private vertices on those edges are core leaves in the corresponding ear face E_i. Such leaves do not split this face. None occurs in F_0. The old a/b star positions are exterior and unaffected by these additions. Consequently the indicated actual faces and their actual core corner occurrences remain verified and distinct.

This time BOTH original graph edge labels t_i-u_i and t_i-w_i have two candidate placements: their original actual ear slots in E_i, or actual core corner occurrences of their respective endpoints u_i and w_i in the common face F_0. All other actual incidences remain fixed to their original premerge slots. In particular each link-private leaf adjacent to t_i has its fixed t_i-star incidence assigned to E_i. There are exactly six such incidences for t_i: each of those two original t_i edges is used in exactly one listed triangle, hence its three copies induce three cyclic equality link vertices, all attached by triangles along the edge. No other actual t_i neighbors are added. Therefore each E_i has exactly eight candidate slots colored t_i (six fixed plus the two flexible original edges); none is from another apex. Its selected subset always contains six fixed slots. The only candidate slots in the marked F_0 are the 2m flexible occurrences. All old apex slots are in their unchanged exterior core-face positions.

At the common face F_0 use the actual order of the old path of corner vertices w_0,w_1,...,w_m in its boundary. At w_0 the first candidate is t_1-u_1. At each shared intermediate w_i the two candidate edges are t_i-w_i and t_(i+1)-u_(i+1). Give them that order in their common actual corner wedge, or choose their corresponding fixed ordered slots there. This is legitimate because both are optional new placements, and no old fixed incidence slots occur there in F_0. At w_m the last candidate is t_m-w_m. Detour vertices contain no extra candidate slots. Thus the actual circular sequence in F_0 has a cut giving

    t_1,t_1,t_2,t_2,...,t_m,t_m.

This is an actual option-order construction in one planar face, not a presumed color permutation after the fact. The original ear positions retain their true premerge cyclic order (all one color). The two candidate slots of each flexible edge are unique per face; all other edges have single candidates as required.

### 5.2 True factor cycles and bounded schedule

The optional incidence-to-face factor graph now contains, for EACH i, the length-four simple cycle

    F_0 -- (t_i-u_i) -- E_i -- (t_i-w_i) -- F_0,

where the middle labeled objects are the two distinct actual incidence variables, not apex colors. These cycles have disjoint variable sets (they share the face F_0 only). Deleting variable vertices to make the factor graph acyclic therefore requires at least one of each pair, at least m deletions. A forest-modulator enumeration based on deleting incidences cannot have a sublinear modulator on this carrier. All 2m flexible edges choose independently between their two declared slots, yielding exactly 4^m permitted placements.

Use the following verified streaming schedule. Process all the old fixed-only face lists first, each in its prescribed order; their total relevant apex slots are constant independent of m because the added ear vertices/edges and private link triangles are entirely inside the selected inner core face and create no old apex incidence. Then for i=1,...,m, process the entire E_i list in its actual order, followed immediately by the next two slots of F_0 (the color pair t_i). This is an interleaving respecting every face order: the earmarked F_0 order above is consecutive by i, and each E_i is processed once. Degree-one fixed variables never enter the active-variable set. The only variables whose earlier and later candidates are separated by this schedule are the two flexible edges of the current ear module; both first candidates are processed in E_i, both final ones in the following F_0 pair. Thus b(t)<=2 at every cut. No previous module variable remains active at a later module.

During E_i processing all eight candidate slots have one color, giving B_(E_i)(j)=min(j,8-j)<=4. No other unfinished ear face contributes a nonzero cap. The F_0 prefix ends exactly at a previous color-pair boundary then, so its cap is zero: every earlier color has completed both candidates and every later color has processed neither. During the subsequent F_0 two-slot processing the single current color contributes at most one, and all ear lists processed so far already have capacity zero. Thus B(t)<=4 throughout these modules. The preceding old fixed-only face phase has some constant maximum capacity independent m and b=0. In total W is bounded by an absolute constant of this explicit family. Hence the streaming DP computes the exact optimum in deterministic polynomial time in the actual physical size, despite the linear feedback-variable budget and exponential permitted choices. This is a strict separation of the two stated structural conditions, not a generic computational lower bound for other placement algorithms.

### 5.3 Exact attained ranks

As before the all-inside placement uses the genuine premerge three old apex stars plus one t_i star for each module, exactly m+3 groups. Every placement needs at least one group for every t_i and at least three groups among the old labels a,b, because if each of a,b remained one star the unchanged old K5 subdivision would appear in the supposedly planar split graph after deleting the t_i copies. Thus the exact minimum group count is m+3, giving

    r_opt = (m+3) - (m+2) - (1-1) = 1.

The all-outside placement assigns both flexible edges of each t_i to their actual F_0 candidates. At least one t_i group remains necessary in E_i because of its six fixed link incidences; at least one additional t_i group is necessary in F_0. Its total count is at least 2m+3. This is attained by keeping one nonempty remainder t_i star in its ear face and one group consisting of its two flexible slots in the common face. Those F_0 groups are pairwise noncrossing because the slots of each color form one consecutive pair. The old three stars remain drawable, and the disk lemma covers all faces. Thus r_all-outside=m+1. More generally, if either flexible edge of some ear is assigned outside, that module needs exactly one extra group; the two flexible edges together still make just one outside group of their color, even if either is absent. This follows from the same consecutive-pair order, not from any generic crossing assertion.

The actual planar split optimum is therefore rank one with exact parity backfill on the genuine physical branch, while the naive all-outside placement gives rank linear in m. The scheduled DP is an acquisition theorem, not needed for every conceivable solver of this specially designed easy family. The physical target-existence argument is the explicit NAE extension with a_1=a_2; the branch is not assumed necessary on unrestricted input, and no growing-girth or generic reduction claim is made.

## 6. Scope and mathematical credit

The result combines the elementary stack characterization of noncrossing partitions with actual incidence exactly-one flags, measured pending-color capacity and the previously verified native graphic-to-cycle-superchart rank conversion. The expanded bounded-arity decomposition version uses standard finite CSP tree-decomposition dynamic programming only after constructing exact local stack relations and genuine actual candidate bits. These are complete conditional algorithms under their respective measured widths, not a claim that arbitrary high-degree face menus have small domains. No generic small schedule width, treewidth, apex set or final rank, no arbitrary repositioning of corner slots, and no unrestricted NP complexity conclusion. The strict carrier is analytic, with all actual physical dimensions and face choices specified; no numerical stock run or retuning.
