# Deterministic output-sensitive zero isolation of actual mismatch patterns

2026-12-28 C7. New exact backend for retained actual factor-incidence copy relaxation: finite-field polynomial root counting isolates ZERO discrepancy without a small real/GF2 rank, small unary zero-implication source count, or full mismatch enumeration. Deterministic, output-sensitive in the ACTUAL number of attainable binary mismatch patterns (not necessarily number of all local witnesses). No universal small support/count/complexity guarantee. Standard finite field polynomial root bound credited.

## 1. Actual permitted state relation and multi-parity query

Keep previous verified original owner-factor cover and necessary class literal representation, true complete exact-one local menus with actual private witnesses, measured retained incidence width w after deleting m edges. Each feasible relaxed state z assigns global shared phases and local full copied patterns under retained consistency. For every deleted incidence e=(B,c), d_e=b_c−beta_e and binary mismatch p_e=b_c xor beta_e; p=0 iff all original consistency constraints hold, hence exact actual physical backfill. Fix an ordering of the m deleted IDs.

Use permitted actual state set Z_F: either all relaxed feasible states, or previous verified real minimal origin face restriction mu*·d=0 where mu*·d universally nonnegative and has minimum0. Set mu*=0 for whole relaxation. All true exact targets survive; if no permitted state, exact NO already by earlier steps. Let

    P={p(z): z∈Z_F} ⊆ GF2^m,
    S=|P\{0}|,

a finite set of actual binary mismatch patterns. S may be exponential and is NOT given to the algorithm. The task is exactly decide if 0∈P, with actual witness if yes.

Given any linear map J:GF2^m→GF2^s, exact query whether a permitted actual state has Jp=0. This is previous one/two parity oracle generalized to s flags: each coordinate e contributes fixed s-bit column times (b_c xor beta_e), separable into global class XOR contributions and local copied XOR contributions. Each shared class forget XORs its chosen global component, each factor forget its full local copy component; joins XOR accumulated syndromes of disjoint forgotten vertices. For implicit finite commutative aggregate menu, deleted-copy fold stores minimum local supporting objective and actual predecessor per pair (deleted product, s-bit XOR value), tries both copy bits and coalesces by product+syndrome. Future cost additive, acceptance depends on entire aggregate, and desired hash condition only accumulated syndrome, so one optimum per fold state sufficient. Explicit full menu pattern gives its local hash component directly.

DP maintains minimum exact real supporting objective mu*·d per state including accumulated s-bit syndrome. At root demand zero syndrome; if no state or min>0, no permitted state of that hash; if min=0, return actual attaining state and reconstruct its actual p (negative min impossible). Without face use mu*=0, ordinary exact hash-word feasibility. No approximation or pretending a convex combination is actual state. Whenever required state absent, conclusion rests on fully executed exact DP.

Let K bound prior explicit menu or finite aggregate state domains (>=2). This query costs 2^O(s) K^O(w+1) poly(actual input, objective bit length, witness output); each bag state times at most2^s syndrome values, joins may square, deleted folds likewise. Coefficient columns s-bit, exact rational supporting costs as prior. This does not assume arbitrary high-rank weighted deleted-code mincost oracle. All these hash queries treat added syndrome bits as a global XOR resource, not new actual materials or incidence edges.

## 2. Polynomial evaluation hash and zero-only decision

If m=0 then any permitted state already exact; handle directly. Otherwise for each s=1,2,3,... use finite field F_s=GF(2^s), represented by degree<s binary polynomials modulo an irreducible polynomial. For alpha∈F_s define

    h_alpha(p)= sum_{j=0}^{m−1} p_j alpha^j ∈ F_s.                  (1)

This is GF2-linear with explicit s-bit columns alpha^j. Zero convention alpha^0=1 including alpha=0. Coefficients p_j∈{0,1} injected into field. For EACH alpha in field, run exact query §1 with J=h_alpha and target zero.

There are precisely three possible fully verified outcomes for this query:

* No permitted state hashing zero: conclude original exact NO. If p=0 attainable, it hashes zero under every alpha in every field.
* Permitted attaining witness has actual p=0: conclude original exact YES, backfill and verify every actual physical row exact.
* Permitted attaining witness has p nonzero: AMBIGUOUS, continue to next alpha/field; no conclusion about exact existence. Its zero hash might collide with zero or other patterns. Arbitrary DP tie-breaking fine. If user/time/runtime cap halts before first two outcomes, return UNKNOWN (or previously verified near result), never infer NO from nonzero hash witness.

This is zero isolation rather than full injective hash or sampling. It never discards the true target since p=0 always hash0, and any decisive result verified by exact feasible-state oracle and actual mismatch/row checks.

## 3. Deterministic termination and output-sensitive bit/time bound

For each fixed nonzero actual p, polynomial f_p(X)=sum_{j=0}^{m−1}p_j X^j is nonzero over every characteristic-two field, degree<=m−1, hence at most m−1 roots in F_s (root bound follows from factor theorem over fields and induction). Thus at most (m−1)S field elements are roots of ANY nonzero attainable mismatch pattern. If |F_s|>(m−1)S, there exists alpha with no nonzero attainable p hashing zero. At that alpha the permitted zero-hash bucket either empty (0 not attainable) or consists exclusively of p=0 patterns; whichever actual optimum witness DP returns gives a decisive outcome. This does NOT require know S, enumerate patterns, or random probability. Loop s increasing by1, all alpha, must terminate by s* with 2^s*>(m−1)S, and at most max(1,ceil(log2((m−1)S+1)))+1 levels, conservative for S=0/m=1. For m=1 nonzero polynomial constant, all fields isolate automatically.

Deterministic field construction: finite field of size2^s exists for each positive integer s. Enumerate the 2^s possible monic binary degree-s polynomials until irreducible found (for s=1 any irreducible linear works). Test irreducibility by exact polynomial arithmetic and gcd with x^(2^j)−x for j=1,...,floor(s/2), reducing repeated squarings modulo candidate. If candidate reducible, some irreducible factor has degree j<=s/2 and divides x^(2^j)−x, giving nontrivial gcd. Conversely irreducible degree s has none such (standard finite field irreducible factor property). Each test poly(s) binary ops; enumeration cost 2^s poly(s). All field elements listed as s-bit residues; alpha^j columns by repeated multiplication mod f, m poly(s). No need huge real numbers or probabilistic field assumptions.

For each s there are 2^s alpha queries each 2^O(s) K^O(w+1) poly(input). Sum over increasing s dominated by upper 2^O(s*) times polynomial, hence total deterministic bound

    (m(S+1)+1)^{O(1)} * K^{O(w+1)} * poly(actual input, witness cost),

including optional previous exact real face acquisition. This is polynomial in the NUMBER OF DISTINCT ATTAINABLE MISMATCH PATTERNS, not exponential in their affine span rank and not in count of all z witnesses that may map to same p. In particular with measured/theoretically proved S polynomial, fixed old w and polynomial state representation, deterministic polynomial exact solver. If S<=N^{O(log N)} under these same input conditions, quasipolynomial bound. The algorithm does not need known S, but runtime may be exponential if S large; no guarantee on arbitrary original factorizations.

Optional simple bounded mismatch weight guarantee (no need field-element enumeration): if every nonzero actual p has support size<=k, choose distinct field elements gamma_j in GF(2^s), 2^s>=m, and demand k moment hashes sum p_j gamma_j^h=0, h=0,...,k−1, via k*s binary flags. Any nonzero such support of size r<=k makes first r equations a nonsingular r×r Vandermonde system on distinct gamma_j, impossible with all coefficients1. Therefore one query isolates zero whenever the support-size premise verified. Without premise a returned nonzero witness ambiguous. This is standard power-sum/Vandermonde code fact, not generic sparsity.

## 4. Strict actual support-count escape from all earlier rank and unary closure criteria

Use previous strict conditional-phase module template, exact stem `B2-native-actual-copy-mismatch-nonlinear-zero-implication-pair-parity-oracle-SCC-source-coordinate-reattachment-strict-conditional-phase-AND-positive-carrier-proof-20261228.md` §4: 25 proper positive logical rows implement complete eight-pattern boundary menu x=(a xor b) AND y using eight selectors, exact unique private witness and common force-zero F. Here REMOVE its primary XOR mismatch pair; use m>=2 secondary pairs only.

Central C_i on external (a0,a1,y_i,x_i), leaf L_i on (b0,b1,y_i,x_i), common four global phase labels a0,a1,b0,b1, all other module-private labels fresh. As before F=0 forced by 3-row positive gadget. Add one extra factor S containing ALL unordered pairs of distinct y labels as rows

    (y_i,y_j,s_ij),       i<j,

fresh private slack each. These are proper distinct positive rows, distinct from all module rows. Exact local feasibility of S is precisely at-most-one chosen y bit: pair sums <=1 by exact-one rows, and conversely any zero or singleton pattern sets each slack to 1−y_i−y_j. COMPLETE y boundary menu has m+1 patterns with explicit private witness.

Logical original rows M=50m+binom(m,2)+3. All proper distinct, every logical label occurs, actual incidence connected via F and secondary module boundaries (AMO group also connected through y). Apply previous proper connected square cubic 21-times occurrence-cloud compiler, N=21M. Chosen verified class aliases equal inside each cloud plus forced F constant. Each original logical payload copy belongs to corresponding module or AMO/force factor; shared x,y,phase cloud internal rows allotted once to an incident factor, private cloud rows to own owner, fresh split bits local and extend every chosen aggregate phase. Thus actual disjoint owner sets and precisely the local complete menus above, physical witnesses as prior. No new raw stock or general alias parser.

Outer incidence TD bags each contain four phase label vertices, AMO factor vertex S, C_i,L_i,y_i,x_i. Nine vertices, width<=8. Connect these bags as any tree; all global/shared phase and AMO factor subtrees connected, each local incidence covered. Force factor isolated if F constant, attach singleton. Delete only (L_i,x_i) edges, retained width unchanged or smaller. Factor explicit state domain max(8,m+1) polynomial N, actual AMO witness table polynomial N, no hidden exponential menu.

In any relaxed state let A=a0 xor a1, B=b0 xor b1, then global x_i=A*y_i, local leaf copy=B*y_i. Retained all shared phase incidences and all y incidences, so y=0 or one of m unit vectors by AMO. Hence

    d_i=(A−B)y_i,       D={0} union {+e_i,−e_i : i=1,...,m},
    P={0} union {e_i : i=1,...,m}.

All stated patterns actually attained by choosing phase bits and a zero/singleton y, then verified local menus (independent private witnesses). Conv(D) full-dimensional crosspolytope, origin strict interior, real minimal face full with affine rank m; actual GF2 mismatch affine hull full rank m. No coordinate universally forced zero. For any distinct i,j, p=e_j has p_i=0,p_j=1; hence NO nontrivial zero implications, all m SCCs isolated sources. Earlier real/binary affine and unary implication measured restoration criteria can require m triggers on this bank. But there are only m+1 actual mismatch patterns including origin, so deterministic hash procedure polynomial with no reattachment. In fact any nonzero alpha already maps every e_i to nonzero alpha^i, so zero bucket isolates immediately in this particular family. Exact YES known by taking all y=0 (or A=B), but no such target supplied to solver. This is legitimate strict calibration of support-count structure distinct from ranks/implications, not a general algorithm lower bound.

Chosen bank and original owner assignment only; no claim full auxiliary real/GF2 alias saturation would keep same factorization, no arbitrary small support, no new NP claim. Independent audit requested.
