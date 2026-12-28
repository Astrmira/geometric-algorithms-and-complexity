
# Actual affine Boolean symbol slice-rank cover: deterministic simultaneous integer-sum queries via last-nonzero avoidance, P/log-rank QP, and coupled dense-support cubic source

2026-12-28. B4 and root. Pure abstract exact affine Boolean source mathematics. Extends
`b4-actual-affine-Boolean-symbol-support-codegree-deterministic-small-residue-Vandermonde-integer-sum-query-stack-exact-poly-log-codegree-QP-closed-surface-two-query-20261228-proof.md`.
Both the exact noncoordinate affine-symbol restriction identity and fixed-degree zero-symbol terminal solver are credited to prior B4/C7/C4 proofs. The strict coupled carrier adapts the linked-stress actual readout construction from C4
`c4-c7-actual-Boolean-affine-leading-free-pivot-standard-clique-sparse-operator-composite-modular-annihilator-exact-coordinate-ring-count-polynomial-bit-proof-20261228.md`.
New measured parameter is the maximum DIMENSION of the actual symbol's extension-slice subspaces, not full coordinate support size. We build a common injective stack of actual integer sum queries deterministically by exact avoidance of finitely many rational linear forms, exploiting low slice dimensions even with very dense coupled coefficient support. No arbitrary rank maximizer/SDP, no random search, no generic small parameter or NP inclusion.

## 1. Actual symbol and extension slice dimensions

Input rational actual Ax=b, target x Boolean. Exact rational real affine elimination yields x=a+Ny, with d free y coordinates selected from the actual original x labels. If affine inconsistent, NO. Fix h≥2 (h=3 main case), use actual leading symbol S_h of the original Boolean readout equations: symmetric h-tensors T satisfying T(n_i,n_i,·,...)=0 for every row normal n_i of actual affine readouts. Actual free axes among these normals imply every repeated-index coefficient vanishes. The symbol computed by exact rational linear algebra, equivalently dual of homogeneous degree-h span of the normal squares times degree-(h−2) monomials. For fixed h its explicit matrix polynomial-sized in source input. No supplied moment functional or PSD extension.

For each distinct-index (h−1)-subset P of [d], define the actual rational subspace
    W_P = { (T_(P∪{i}))_(i=1..d) : T∈S_h } ⊂ Q^d,          (1)
where coordinates i∈P are zero (repeated index). Compute a basis by projecting the computed rational tensor basis and exact elimination. Define k_P=dim W_P and
    b = max_P k_P.
If S_h=0 or h>d, b=0, direct fixed-h zero-symbol terminal. Otherwise b≥1. This parameter may be much smaller than the number of supported extension indices in P: the latter counted possible nonzero entries, whereas (1) counts independent coupled coefficients. There can be dense W_P of rank1. Conversely b≤max support extension codegree, so the theorem subsumes the previous sufficient Vandermonde codegree condition. Exact full slice spaces, not only free leading monomial coordinates, needed.

For a rational linear functional ell on actual free bits, contraction at each P is precisely evaluation of ell on W_P:
    (C_ell T)_P = Σ_i ell_i T_(P∪{i}).
To ensure a stack of queries ell^1,...,ell^a annihilates the whole S_h, it SUFFICES that their common kernel intersects every W_P only in zero. Indeed if every contraction is zero, each slice vector of T is in that intersection, hence all T coordinates zero. The condition is sufficient, not necessary because couplings between slices may already force global T=0 with fewer queries. For our per-slice injectivity goal at least b scalar rows necessary, because a b-dimensional W_P cannot be injected into fewer coordinates.

## 2. Deterministic common rank cover with small integer coefficients

We give a self-contained algorithm to choose b integer row functionals that are simultaneously injective on every W_P. This is not maximum-rank linear matrix-family search. Let M be the number of nonzero initial slice spaces (≤binom(d,h−1)). Maintain previously chosen rows ell^1,...,ell^a. For each unfinished P set
    V_P = W_P ∩ ker(ell^1,...,ell^a),
explicit rational subspace by linear elimination. If V_P nonzero choose any exact nonzero vector v_P in it. We need the next row ell to satisfy ell·v_P≠0 for every unfinished P. There are at most M nonzero rational linear forms of ell.

**Last-nonzero-coordinate avoidance lemma.** Given M nonzero rational vectors v in Q^d, construct deterministically ell∈{0,1,...,M}^d such that ell·v≠0 for all. For each vector mark j(v)=largest index of its nonzero coordinate. Assign ell_1,ell_2,... in increasing order. When assigning ell_j, each vector whose last index is j forbids at most one rational value
    − [Σ_(i<j) ell_i v_i] / v_j.
There are at most M forbidden values, and M+1 integer candidates. Choose the smallest candidate unequal to every listed rational forbidden value. At this step each form ending at j becomes nonzero permanently (all future coefficients on that vector zero). Forms ending later remain unconstrained until their own last nonzero coordinate. At the end every nonzero form avoided exactly. All comparisons and chosen coefficients rational/integer exact. Time polynomial in explicit list size and bit length, no S-Z or derandomization of a multivariate determinant needed.

Use this ell as the next row. Its nonzero evaluation on each residual V_P means restriction is a nonzero linear functional there; the residual intersection with its kernel drops dimension EXACTLY one at every unfinished P. At all finished P no further restriction changes zero. Therefore after at most b steps all residuals zero, deterministically. Each row has coefficients from {0,...,M}. Exact ranks can be checked after every step. The set of full rows is injective on all W_P, hence their stacked contractions injective on S_h. The required query count b is optimal for this particular simultaneous per-slice injectivity certificate, not necessarily for the globally coupled symbol or any unrelated solver.

Time to compute slice bases, residual bases, witness vectors and integer rows is polynomial in the explicitly computed symbol data, d,b,M, with rational bit sizes bounded by standard linear algebra determinants: each residual can be recomputed against the original W_P basis and all accumulated small integer rows, avoiding long chains of rational basis changes. For fixed h this is polynomial source input, since all h-subsets and relevant linear equations are explicit polynomial count.

## 3. Actual affine branching and exact complexity

Every chosen query is an integer sum of actual free original material bits y. For each row ell^a, possible actual sum value beta_a is one of 0,...,d M because all coefficients nonnegative ≤M. Enumerate the Cartesian product of these b integer intervals (real-inconsistent subsets may be discarded earlier), appending actual affine equations ell^a·y=beta_a directly to original x material columns. No arbitrary transformed auxiliary variables, and no coefficient accumulation: these are small integer rows in original physical/source coordinates with O(log(d M+1)) bits, and there are at most b≤d. Every true Boolean solution survives exactly its own query tuple. The full tuple alphabet is at most
    (d M+1)^b ≤ (1+d^h)^b.                                   (2)

In every real-affine-consistent branch, its homogeneous free chart spans the kernel of all those appended rows. The exact residual symbol equality from previous noncoordinate contraction proof, for any h, says its new S_h is isomorphic to the original intersection ker C_ell^a: map tensor T' by L^{⊗h} where L injective homogeneous chart embedding; contraction with each row normal and each query functional proves both directions, symmetry gives support in all tensor factors of the kernel. Branch offsets do not matter. The stack in §2 injective, so residual h-symbol ZERO in every branch.

Now use any exact deterministic fixed-h zero-symbol terminal source solver (C7 zero third for h3; C4-B4-C7 fixed-degree verified monomial bank and finite quotient for general fixed h). Its complexity polynomial in explicit branch source input for fixed h. If any branch has actual Boolean word, exact YES; otherwise all branch tuples exhaust true possible values, exact NO. Count by disjoint branch partition if desired. No moment feasibility LP (the input ordinary affine constraints) and no unknown higher symbol acquisition needed beyond initial measured S_h and the exact zero check/terminal.

Time polynomial(source size) times d^{O(h b)}. For fixed h, P if b constant; deterministic QP if b=O(log input). If h variable must include explicit symbol construction/terminal d^{O(h)}, no fixed-h claim. These statements are conditional on actual measured maximum slice DIMENSION. No assertion general sources admit such parameter. For h3 this stack can be much stronger than support codegree bounds or a generic search for one full contraction.

### Sharp elementary dimension restriction (method boundary, also for dense coupled slices)

Let s=dim S_h, and choose s actual h-coordinate functionals T_Q on S_h linearly independent (possible because coordinate embedding injective). For any P, the chosen Q containing P correspond to independent coordinate functionals on W_P (a linear dependence there would pull back to a dependence among the chosen coordinate functionals on S_h). Thus at most k_P such chosen Q in this slice. Each chosen Q has exactly h different (h−1)-subsets P. Count:
    h s ≤ Σ_P k_P ≤ b binom(d,h−1).                         (3)
This is an elementary rank/count argument, no probability or basis-support independence; stronger than applying the preceding support-codegree lower only to full support. It also holds over any field for actual squarefree symbol coordinate spaces. Thus even slice-dimension compression needs b≥ceil(hs/binom(d,h−1)). Separately every individual contraction image has dimension≤binom(d,h−1), so any injective stack needs at least ceil(s/binom(d,h−1)) rows. These are method constraints, not algorithmic lower bounds for decision or arbitrary nonlinear reduction.

For comparison, parent-provided prior **GF(2)** giant N40320 chart diagnostic d115,s232945 cubic yields b≥107 even for slice dimension by (3), and contraction rank-slot count≥36. This only uses the previously supplied measured field-specific symbol size; no stock rerun, no claim rational real symbol same and no use of our rational affine terminal for that GF2 chart. It demonstrates an honest possible obstruction to this structural route. Unconstrained Boolean cube also shows dense slices can occur. No universal b bound.

## 4. Strict actual positive coupled carrier: dense support, every slice rank1

Adapt the previously proved linked-stress positive source construction to separate group triads. Let u≥1 triads of three groups each, g=3u groups, m≥2 cores per group, d=g m. In each group choose one anchor a0 and m−1 nonanchor cores. All logical rows below actual proper positive ternary exact-one.

Use one global force motif
    (P,F,G), (P,G,H), (P,H,F).
Exact Boolean implies P=1,F=G=H=0: subtract rows gives F=G=H, then P+2F=1 with bits. Add these verified necessary exact pins to the real projected affine chart. For every core t_i, add complement row (t_i,bar_t_i,F) with distinct complement. For each group:
- every unordered pair of distinct cores i,j gets (t_i,t_j,w_ij), fresh private w;
- each nonanchor i gets (D_i,t_a0,bar_t_i) with fresh D_i.
For every ORDERED pair of different groups in the SAME triad, each nonanchor i of first group and every core j of second add
    (D_i,t_j,Z_ij)
with fresh private Z. For every unordered pair of cores from DIFFERENT triads, add ordinary zero-pair row (t_i,t_j,W_ij), fresh W. These are all rows. All scopes distinct/proper, private labels unique, connected through common F/complements and pair rows. Every logical label positive degree. Logical row count
    R = 3+d+g binom(m,2)+g(m−1)
        +6u m(m−1)+9 binom(u,2)m².                          (4)
After the true force pins the real affine chart has exactly d independent actual core variables and every other material readout determined:
    bar_t_i=1−t_i,
    w_ij=1−t_i−t_j (within group and similarly W across triads),
    D_i=t_i−t_a0,
    Z_ij=1−t_i+t_a0−t_j.
All actual row equations hold by direct substitution, no hidden restriction on real cores; all noncore labels either fixed force bits or explicitly determined by their rows. Thus exact actual free-coordinate set is core.

### Exact second and third symbols

Core normals force diagonals zero. Within-group pair rows force all within-group offdiagonals zero; across-triad ordinary pairs likewise force cross-triad offdiagonals zero. Complement/difference normals produce no extra restriction beyond those. For two different groups in a triad, the Z normal is −e_i+e_a0−e_j; its stress constraint (all forbidden within-group and diagonals zero) is T_ij=T_(a0,j). Because all nonanchors i and all j included, stress is constant on first-group coordinate choice. Ordered cross rows in both directions force constant on second-group choice too. Thus cross-group offdiagonal stress is one common scalar for each unordered pair of groups inside each triad. Conversely any collection of independent such constants with all other stress entries zero satisfies every actual normal-square equation by the displayed formulas. Hence dim S2=3u.

For S3, since all pair-index slices must lie in S2 and tensor symmetric, a nonzero triple must use one core from each of the three groups within ONE triad. For fixed third core k, slice T_(i,j,k) is constant as i,j vary in their groups, by the second-symbol description. Fixing either of the other cores likewise forces constancy in k by symmetry. Therefore every triple coefficient within a given triad is a common scalar; each triad independent. Conversely such constant-per-triad tensors and zero elsewhere have all their slices in the described S2, so constitute the entire S3. Thus
    s=u,
    |H|=u m³,
    max supporting pair extension count=m.
But for a pair from different groups of one triad, its slice (1) is exactly the LINE spanned by the indicator vector of that triad's remaining group (m entries equal, other entries zero). All other pair slices zero. Hence measured b=max slice dimension=1, regardless of m or u. This is coupled tensor support with many dependent coefficients, not merely coordinate independent monomial triangles. There are no hidden support coordinates outside actual span.

The deterministic last-index algorithm can choose one actual core per group with coefficient1 (e.g. last index among group after fixing order) and zeros elsewhere: all nonzero slice indicator evaluations equal1. Thus one sum query already injective. Also simple allsum query satisfies each slice evaluation m>0 over Q. Query rank s=u. Every actual core normal involves one triad; any logical aux normal involves at most two triads (within group/readout Z remains one, cross-triad W touches two). Thus any single actual material bit contraction rank≤2; a stack of such coordinate queries needs at least ceil(u/2) rank-cover pins. Purely affine homologous rank-cover comparison only, no general algorithm lower bound. The single deterministic noncoordinate query can constrain representatives across ALL triads.

As m and u grow independently (e.g. m≈u), full support codegree m and total third dimension u can both be much larger than logarithmic thresholds, while every slice rank1. This is a strict structural separation from using full support codegree, and a different positive method than small-total-third-symbol methods. Simple transparent source family; not claimed difficult by unrelated algorithms.

### Exact logical Boolean solution count, proper physical backfill

Within each group at most one core selected due within-pair rows. If anchor selected1, all D_i=t_i−1 must be nonnegative, forcing every nonanchor1; impossible for m≥2 under within-pair prohibition. Thus anchors0 and D_i=t_i. If a nonanchor selected1, all cores in other groups of its triad must be0 by the outgoing Z rows. All cores outside triad0 due across-triad zero pairs. Hence at most one selected core anywhere, necessarily a nonanchor. Conversely zero or any one nonanchor1 makes every displayed readout Boolean and satisfies all rows, including actual force pins. Exact logical count 1+g(m−1). All auxiliaries affine determined. The acquired sum query (one selected representative core per group) has actual possible values0 or1 on solutions, but algorithm safely branches over full integer interval and every actual residual third symbol zero by the verified contraction equality.

Complete to actual connected proper square cubic physical inventory by prior 21× occurrence-cloud construction and blind repeated-pair parser (explicit in B4-C7 low-third source theorem §5): three fresh copies per logical row, two shifted triple partitions per logical label's clones, each cloud has fresh private pair and three rows, every degree3, N=21R square. Multiplicity-three repeated material pairs identify cloud groups; equality components recover clones of logical labels, payload triples collapse with multiplicity3. Exact physical words retract to logical and exact force pins, source solution backfills clones and private pairs (1−bit,0). This scoped short-girth projected chart is actual; no claim full raw physical kernel (private pair split freedoms) has identical s,b. No new raw/lift verification. All physical counts analytic.

## 5. Fixed exact finite controls

Companion rational replay constructs all actual logical labels, rows, and the displayed affine readouts, verifies every actual affine row identity by substitution, and independently solves augmented affine equations with verified force pins to confirm actual free dimension d. Then it constructs exact rational second stress constraints from every actual normal, derives the full symmetric third tensor basis by its coupled slice equations, scans every actual pair slice for support and dimension, and executes the last-nonzero avoidance query algorithm. Checks exact contraction rank on all actual readout normals and the chosen simultaneous query. It separately exhausts the original small core Boolean cube to verify the declared logical solution count, not to acquire the tensor rank. No raw physical solve.

Fixed controls:
- u1,m3: core d9, actual logical labels73, rows63, affine rank64, r3,s1, support27 triple coordinates, max support extension3, max slice dim1; query selects one final core/group, exact acquired rank1, uniform allsum rank1, max actual single material rank1. Seven true words among512 independent control assignments. Analytic physical N1323.
- u2,m2: d12, logical labels100, rows87, affine rank88, r6,s2, support16, codegree2,slice rank1; selected query one/group, acquired rank2, allsum rank2, max actual material rank2; seven true words among4096. Physical N1827.
- u2,m3: d18, logical labels223, rows204, affine rank205, r6,s2, support54, codegree3,slice rank1; chosen query one/group, acquired rank2, allsum rank2, max actual material rank2; thirteen true words among262144 independent assignments. Physical N4284.
All fixed exact rational ranks, actual affine identities, and integer truth control verified. The complete deterministic source query theorem supplies the polynomial branching terminal, while this replay isolates exact coupled symbol/slice acquisition without rerunning a large physical solver. Earlier noncoordinate branch controls test full terminal branch reconstruction. The algebraic growing proof covers arbitrary u,m independently.

## 6. Scope

Simultaneous slice-rank queries improve over support-codegree Vandermonde by exploiting ACTUAL linear coefficient coupling. The small-coefficient construction is deterministic and explicit even for dense rational v_P, and exact branch symbol loss does not depend on queried value. This does not prove small slice ranks on hard or arbitrary high-girth native source charts; (3) gives a concrete dimension barrier. It also does not preclude a smaller globally sufficient query stack than b, or guarantee this method is best among symbol/leading-bank/other source solvers. Conditional exact P for constant b and QP for log b, no generic NP inclusion.
