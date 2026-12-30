# Native exact-one odd defect transport: complete bank-free polynomial acquisition of fixed universal kernel shifts by constant pin-span

2026-12-27. C4 standalone proof, with independent root finite replay. This strengthens the preceding actual defect-token transfer/sink certificates and restricted terminal allocation, by removing the supplied circuit or kernel-shift bank altogether. It does not assert the transfer network is connected, that a sink exists, or that every instance has such a certificate.

## 1. Actual affine odd chart and the local defect identity

Let the physical inventory have N material labels and N proper rows, each row containing three distinct labels and each label occurring in three rows. Let A be its actual 0/1 incidence matrix. The construction and certificates below work on any explicitly verified nonempty affine GF(2) odd chart Y = a + K' contained in {y : Ay = 1 mod 2}; K' is an actual homogeneous subspace of ker_GF(2) A. Extra physical pins or necessary affine equations may be included. Affine feasibility, the particular a, and a basis of K' are computed by ordinary exact binary Gaussian elimination. No claim that arbitrary extra pins retain a global exact target is needed to certify transformations on Y.

Precisely one or three labels are selected in each physical row. Write delta_j(y)=1 if row j contains three selected labels (a defect token) and zero otherwise. Then 3W(y)=N+2Q(y), where Q=sum_j delta_j. If Q=0, y is an exact legal word, W=N/3. Tokens refer to actual row IDs, not any semantic duplicates.

For h in K', each physical row's restriction of h has even parity, so has either zero or exactly two ones. If zero, its defect state stays unchanged. If two, the unflipped third label is w, and

delta_j(y+h) = delta_j(y) + y_w mod 2.                         (1)

Indeed if y_w=0, odd parity forces the two participating labels to have opposite values, and flipping them retains a onehot row. If y_w=1, the two must be equal, both zero or both one. Flipping them exchanges a onehot row with the all-one row. This proves (1) for every actual chart word. In particular, a fixed shift that touches a row universally preserves its defect if and only if the unflipped third label is zero on the entire conditioned chart.

A directed transfer certificate from distinct rows r to s must work for every word in Y with r defective and s not defective. We condition on each of the three possible actual onehot patterns of s separately. We may use a separate fixed global shift h in K' for each nonempty pattern slice. It must change exactly the two defect labels r,s, removing one token from r and adding one at s, while preserving all other defect states. A sink triple certificate on distinct rows r,s,t must work for every word in Y with those three rows defective: one fixed global shift must remove exactly those three tokens and preserve every other defect. Such shifts preserve Y, including all its included affine pins.

Previously the actual shifts were scanned from a supplied bank. Here we prove complete polynomial acquisition of the certificates of precisely this fixed-universal-shift class.

## 2. Complete solver for one conditioned slice

Let P be a nonempty affine subset of Y obtained by fixing a collection of explicit actual material bits L to prescribed values. Here L is the union of all labels in the two transfer rows or the three sink rows. A material f_v is the homogeneous readout linear functional on K', namely f_v(h)=h_v. Let

W_L = span_GF(2){ f_v : v in L } subset (K')*.

A homogeneous functional is zero on the tangent K_P={h in K' : h_L=0} if and only if it belongs to W_L. In fact K_P is the annihilator of W_L, whose annihilator again equals W_L by finite-dimensional linear algebra. Therefore a physical label w is constant throughout P if and only if f_w lies in W_L. Compute a particular y^P in P and check this membership for every material. If so its constant value is y^P_w. In particular each forced-zero label lies in W_L. A non-forced-zero label takes value one at some word of P: either it is constantly one or its homogeneous variation on K_P is nonzero. This last implication is essential for the necessity of a universal preservation certificate.

Find a basis of W_L by Gaussian elimination. Enumerate each of its 2^rho binary evaluation vectors alpha (rho=dim W_L). For any prospective h in K', alpha determines h_v on every v in L and on every label constant in P, even when the label is outside L. We will test these values and impose some further linear coordinates equal to zero. Everything is polynomial except the factor 2^rho.

Consider first any physical row j other than the designated changed rows. Determine the number of its three labels that are forced zero in P. Because P is nonempty and odd, that number can only be 0, 1, or 2.

* No forced-zero labels. The only valid possibility is h restricted to the row equals 000. Indeed a nonzero restriction touches exactly two labels, and its unflipped third is not forced zero; some y in P has one there, toggling this row's defect by (1). Thus add the three linear equations h_v=0 on the actual row labels.
* Exactly one forced-zero label w. The valid restrictions are 000 or the pair flip omitting w; equivalently h_w=0 (because h is even on the row). This bit is determined by alpha. If it is one, reject alpha. If it is zero, no other linear condition is needed.
* Exactly two forced-zero labels u,v. Both h_u,h_v are determined by alpha. The valid restrictions are 000 or a pair flip omitting one of u,v; equivalently not (h_u=h_v=1). This also is a complete check on alpha. With both zeros forced, the third physical label is always one; flipping both forced-zero labels would toggle the defect. If at most one of their h-bits is one, even parity guarantees either a zero restriction or a safe pair flip.

There are no additional cases: three forced zeros would contradict the verified nonempty odd slice. Notice that the apparent nonlinear exclusion in the third case is tested only on a constant-rank fully assigned space of functionals; it never creates a nonlinear unknown constraint in the remaining solve.

At each designated changed row, the full actual h-bit restriction is determined by alpha. To toggle its defect for every y in P, it must have exactly two ones and its unflipped third must be a physical label prescribed one in that row's condition. For a fully defective row all three labels are prescribed one, so any pair is suitable; for a onehot destination the suitable pair is uniquely its two prescribed-zero labels. Check these explicit masks. Every designated row must pass; there is no allowance for an additional unintended defect change. If two designated rows overlap, their bit assignments and the restrictions of h are of course taken on the same actual labels, so the affine consistency check and shared alpha enforce compatibility automatically.

Finally solve the linear Gaussian system for h in K':

- the chosen evaluations alpha on the basis of W_L;
- all h_v=0 equations obtained from unaffected rows having no forced-zero label.

If it has a solution, return an actual physical shift h. The other row tests are already fully ensured by alpha and the universal parity of K'. We may check the returned shift again, directly using (1) on every physical row and the Gaussian forced-zero list; this is a polynomial independent certificate verifier.

### Exactness

Soundness follows by the row case analysis. The chosen h is a true homogeneous chart direction, so y+h remains in Y. On the designated rows the specified defect flips occur, and every other row's defect is preserved for every P-word.

For completeness, suppose there is a fixed h* in K' implementing exactly those defect flips and no others for every y in P. Its W_L evaluation vector alpha* is enumerated. On unaffected rows having no forced-zero label, any nonzero restriction would toggle for a P-word by (1), contradiction; hence h* meets all added linear zero pins. On one- and two-forced-zero rows, the same identity forces precisely the enumerated alpha tests. On changed rows its restriction and required omitted label pass because the condition fixes all their physical bits. Thus h* is feasible in the Gaussian system corresponding to alpha*. The algorithm accepts. Conversely, rejection of every alpha proves that no such fixed universal shift exists on this slice. It is not a proof that no state-dependent transformation exists, nor that the underlying exact-one target is absent.

The proof uses actual physical row parity rather than a semantic list or quotient approximation. In an alias chart the actual readouts f_v may be equal, zero, or repeated; all membership/evaluation arguments remain valid.

## 3. All transfer arcs and sink triples in polynomial time

A proper physical row's three homogeneous forms sum to zero on K', so their span has rank at most two. If the condition fixes all labels of p rows, dim W_L ≤ 2p even if the rows overlap or have additional dependencies.

For every ordered pair of distinct physical row IDs r,s, independently process all three onehot patterns of s together with the all-one pattern of r. First check contradictory shared-label pins and affine feasibility of the slice. Infeasible patterns do not need a shift, since their precondition cannot occur. For each nonempty slice run §2 with rho≤4, thus at most 16 evaluation vectors. If every nonempty pattern slice admits a shift, we have a complete fixed-shift transfer certificate for r→s. When the union precondition is empty, the corresponding implication is logically vacuous; one may omit that arc (we recommend omitting it), or store it flagged vacuous. An implementation must not execute a shift for an infeasible pattern: on any actual execution word the pattern is necessarily one of the nonempty slices.

For every unordered triple of distinct physical row IDs, first solve the joint all-one condition. If empty, omit or flag it vacuous. Otherwise run §2 with rho≤6 and at most 64 evaluation vectors. Acceptance gives a true fixed-shift sink certificate on that triple and rejection rules out every such shift on that condition.

All Gaussian computations use actual binary incidence/chart coordinates. There are at most 3N(N−1) pair-pattern tests and binom(N,3) triple tests. Each test requires polynomially many exact binary eliminations or rank-membership/readout operations and a constant number of linear solves. Even an unoptimized implementation recomputing all elimination each time is polynomial (a simple dense bit complexity bound O(N^6) up to polynomial bookkeeping, since each of O(N^3) conditions admits O(1) O(N^3)-bit eliminations; efficient reuse is optional). Return a graph on actual row IDs with at most N(N−1) directed arcs and a list of at most binom(N,3) actual sink triples. Each retained arc has up to three N-bit shifts plus pattern/precondition data; each sink triple one N-bit shift. The full explicit bank and its verification are polynomial size and time.

This is a mechanically acquired complete network for the fixed-global-shift certificate class, not a heuristic scan of selected directions. It may consist of no useful arcs or no nonempty sink triples.

## 4. Composition with actual transport and terminal allocation

For completeness, the transport backend is summarized. A current word in Y determines a set of defect-token row IDs. If a certified arc has occupied tail and empty head, read the actual onehot pattern of the head in the current word, apply its stored shift, and update those two token occupancies; the certificate guarantees all others unchanged. Distinct token IDs are only conceptual labels; their physical occupancies are binary row states.

For a directed simple path from an occupied initial endpoint to an empty final endpoint, one can transfer an occupation from start to end while restoring every internal occupancy. Use every path edge once. At each internal vertex initially occupied, its outgoing arc precedes its incoming arc; if initially empty, incoming precedes outgoing. The precedence graph is an orientation of a path on the arc indices, so acyclic. Topological order satisfies all local occupancy preconditions, including temporarily vacating and later restoring internal occupied rows. Each chosen shift therefore acts on a genuine Y-word with its actual pattern and preserves every other token. Check after every step or at least verify the final physical odd rows.

A strongly connected occupied row region containing a true sink triple can annihilate groups of three tokens from that region: fill each missing sink position along a path from an occupied row outside the already filled positions. The path may temporarily vacate an internal occupied sink row but restores it. A missing position and at least three total regional tokens guarantee an occupied row outside the filled positions. Once all three sink rows are occupied, perform the sink's certified shift, removing exactly three. Repeat.

In the more general directed network, use the separately proved terminal-load criterion: assign initial token row IDs to reachable terminal SCCs having a sink triple, so each terminal receives a multiple of three tokens. Assuming each initially occupied terminal is assigned appropriately (a terminal reaches no other SCC), this load assignment suffices by importing as needed while maintaining internal occupancies and finally annihilating in groups of three. Directed path movement may relabel conceptual tokens at restored occupied vertices without changing its physical meaning. Verified restricted load allocation can be solved by small GF(3) option-difference rank or by the complete disjoint two-token reserve spanning-tree criterion; alternatively use unique reachable terminal per basin and direct count modulo three. The basin universal divisibility condition can be verified by the actual affine GF(2) character coefficient method over GF(3). These are conditional backend algorithms from the preceding immutable proofs, not new assertions that the measured network meets their hypotheses.

If a certified execution reaches Q=0, the returned actual physical word has every row count one and W=N/3. Every accepted word is independently verified. If the chart has no adequate network, the method may stall; it has no right to infer global NO from certificate failure.

## 5. Fixed N18 actual positive control, independently replayed

Use the earlier pinned-slice positive carrier, not a new seed. Physical labels a,b,c,d,z,p1,p2,p3,p4,A1,A2,A3,A4,B1,B2,B3,B4,T; physical rows:

- r=(a,b,z), s=(c,d,z);
- (a,c,p1), (a,d,p2), (b,c,p3), (b,d,p4);
- for cyclic i=1..4, (p_i,A_i,B_i), (p_i,A_{i+1},B_i);
- R2=(A1,A2,z), R3=(A3,A4,T), (T,B1,B2), (T,B3,B4).

There are 18 distinct proper rows, every material degree three, connected incidence. Here use the actual odd chart with pin B1=0. This pin is an explicit slice condition for this carrier, not a generally authorized target-safe pin.

For y selecting a,b,z,A1,A2,A3,A4,T, W=8, defects r,R2,R3. The actual hC supported on {a,b,c,d} transfers r to s (and also s to r): if r is defective and s onehot, shared z=1 and c=d=0, and the cross p_i are all zero by odd parity. The reverse direction is symmetric. The excluded third of each cross row touched is a forced-zero p_i, and each designated row excludes the selected z.

The actual h* supported on {a,b,p1,p2,p3,p4,A1,A2,A3,A4} annihilates the triple r,R2,R3. Under the all-one condition on these rows, a,b,z,A1,A2,A3,A4,T all one; B1=0 forces p1=0 using (p1,A1,B1). The cross constraints give c=0 and, together with the r/s parity, d=0, then all p_i=0 and all B_i=0. Thus h* has precisely the designated defect toggles and the unaffected rows it touches omit forced-zero thirds. This is the §2 condition exactly. From y+hC with initial defects s,R2,R3, the transfer s→r followed by sink annihilation returns the exact word selecting z,p1,p2,p3,p4,T, W=6, Q=0. No supplied bank is required to mechanically rediscover the suitable shifts.

The root independently implemented the full §2 acquisition on this same pinned chart and compared it to exhaustive tangent candidates, without new case tuning. All 918 ordered-pair destination-pattern tests (18×17×3) and all 816 distinct triple tests agreed exactly. Pair-pattern status counts were inconsistent 208, vacuous 572, nonempty with no fixed shift 136, pass 2. Triple status counts were vacuous 794, nonempty with no fixed shift 20, pass 2. These are condition counts, not counts of distinct shifts or entire arcs; passes and vacuous branches are assembled according to §3. The earlier independent complete 2^18 physical binary-word check found eight odd words total, four in B1=0; the actual two transfer-precondition states and single sink-precondition state passed the original physical row checks. The controlled two-step path reached W=6 exactly. The root will keep the independent replay separately.

N18 is a connected proper cubic finite stock, not asserted high-girth. The comparison demonstrates complete fixed-shift acquisition and a real transport execution, not a universal useful transfer network or solver.

## 6. Scope, strengthening, and explicit limitations

The structural reason for polynomial acquisition is the constant *rank* of the forms determining the changed rows. All forced-zero labels outside them, no matter how many, share that same small span. It is unnecessary to enumerate kernel directions globally, or to search for a sparse support first. A large actual tangent rank or lack of a supplied circuit bank does not impair completeness within this class.

The proof in §2 more generally gives an exact 2^(2p) poly(N) test for a fixed explicit physical bit pattern on p designated changed proper ternary rows, specifying which row defects to toggle and preserving the others. This is useful only when p or the actual pin-form rank is small. It remains a fixed shift per such stipulated pattern.

It is strictly weaker than searching for an arbitrary state-dependent direction h(y), or finding the exact target by solving a general conjunction of nonlinear row conditions. A transfer may admit a suitable shift on each individual word while no single shift works on the entire onehot pattern slice. The complete graph can thus still fail to expose a needed path. No bound on the size of a sufficient adaptive split refinement, on terminal reachability, or on the rank of its modulus allocation has been established for general high-girth native YES instances. No NP⊆BPTIME or NP⊆BPP implication follows by itself. The theorem provides a verifiable polynomial actual nonlocal acquisition backend and an exact failure interpretation for its specified certificate class.