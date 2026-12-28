# Full actual normal-support stabilizer and blind native odd-chart minimum T-join on arbitrary mixed A/B cubic bases and verified rank-light logarithmic-girth lifts

Frozen 2026-12-28, C4, immutable. This extends the earlier all-B-good YES/all-B-forced NO raw heavy-frequency decoder. It handles **arbitrary mixtures** of the two B-types, arbitrary actual slot permutations and arbitrary verified connected simple three-edge-connected cubic bipartite interaction graph Γ. The new invariant is the stabilizer of the FULL actual homogeneous normal support, not a heavy-frequency threshold. It identifies the repeated chart even when every heavy-frequency separation is ambiguous. The subsequent actual plane-incidence parser reduces the full weighted minimum physical odd-row defect to one weighted T-join, without input source labels or known target. This is a genuinely exact **odd-chart** optimum on the stated family; it is not a general optimum over arbitrary legal (possibly nonodd) words. No general NP inclusion, no unverified arbitrary rank-safe lift guarantee, and no new random-lift execution.

Prior actual block/kernel mother: c4-benign-native-AB-colored-matching-paired-proper-cubic-YES-fixedgap-NO-ranklight-iid-loggirth-lift-raw-GF2-heavy-stabilizer-blind-frequency-mask-and-constant-unit-propagation-proof-20261228.md, independently audited Graph §§2,3,5,6. Prior generic iid ranklight and nearhalf all-extra-bias import and arbitrary Γ: c4-benign-native-AB-arbitrary-3edgeconnected-Gamma-same-size-paired-greedy-disjoint-star-fixedgap-NO-and-Fourier-multidimensional-heavy-coset-highprob-ranklight-acceptance-addendum-20261228.md, independently audited Graph and NAV. Standard graph T-join/matching and prior actual normal-line/matching region ideas are credited; novelty is exact blind support-stabilizer recovery, mixed physical plane parser, and exclusion of all nonrepeated affine branches at the objective level.

## 1. Actual base, complete chart, and distinct support

Let Γ be connected simple cubic bipartite with t A-nodes and t B-nodes, no edge cut of size one or two. In particular t>=3. At each A use the actual four-positive-row, six-material block with endpoint pairs

    (0,2),(0,2),(0,3),(1,2),(1,3),(1,3)

and active colors [0,0,1,2,1,2]. Assign its three local active slots in ANY permutation of its actual three incident Γ edges.

At each B use the six-positive-row, nine-material block with endpoint pairs

    (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4).

Choose independently either:
* B-good colors [0,0,1,0,2,2,3,4,2]; its private colors0,2 (three materials each), active colors1,3,4 singleton at slots0,1,2;
* B-forced colors [0,0,1,1,2,3,0,4,1]; private colors0,1, active colors2,3,4 at slots0,1,2.

Again assign active slots in any permutation of actual incident Γ edges. Make the actual native rows be all positive-row vertices of the material block graphs and one zero row per color (shared active color = two A materials and one B singleton, or private color triple in one B). There are N0=15t actual rows and materials, proper square cubic. Every row has three distinct material IDs, every material has two distinct positive row endpoints and one distinct color row. Positive row supports within a block distinct, private colors explicitly non-stars, distinct color rows disjoint, shared active colors cross distinct blocks. Physical incidence connected from the connected block graphs and Γ. This is the same checked construction, noweight assumption or source assignment imposed.

Use homogeneous chart K0=ker_F2 A0; actual odd words are y=1+h, since actual rows have degree3. Let l_e be homogeneous active color parity coordinate. At any interaction vertex its three slot parities l0,l1,l2 obey l0+l1+l2=0. The exact complete local homogeneous material readout tuples (derived earlier directly from actual rows) are:

    A:        (u,u+l0,l0,l0,l2,l1),           u independent.
    B-good:   (x,x+l0,l0,l0,x+l0,x,l1,l2,l0), x independent.
    B-forced: (l1,l1,0,l2,l0,l1,0,l2,l2),      no private parameter.

Each of these, with freely supplied even triple l, satisfies all actual local positive and private-color rows; converse from their actual equations. Shared Γ-color equation exactly identifies the A and B active parity l_e, with no additional equations. Thus active parity space is precisely the binary cycle space of Γ, dim t+1, and all private parameters at the t A blocks and g B-good blocks are independent, so full homogeneous nullity d0=2t+g+1. Material readout normals are elements of K0*. Every l_e nonzero and pairwise distinct: zero singleton or equal pair would make a one- or two-edge cut because the orthogonal complement of graph cycle space is graph cut space. Denote their span V of dimension t+1. Each private axis u_i is independent modulo V, with actual pair of normal labels {u_i,u_i+l_i} for the slot0 active edge at that block. Private pairs have two distinct nonzero labels not in V and disjoint across axes. Zero label occurs iff any B-forced.

Hence full *set* of distinct actual base readout normals is

    S0 = { l_e : e∈E(Γ) }
         ∪ ⋃_(i=1..p) {u_i,u_i+l_i}
         ∪ ( {0} if b=t−g>0 else ∅ ),                    (1)

where p=t+g≥3. Multiplicities may vary arbitrarily with slot assignments and B mix, but this exact set structure never changes.

## 2. Stabilizer of full normal set is trivial, and base repeat annihilator is blind

Translation stabilizer Stab(S)={a:S+a=S} of any nonempty finite subset of a binary vector space is a vector subspace. It can be computed from the actual set S in polynomial time by choosing s0∈S, trying all a∈S+s0 and exact hash membership checks of S+a=S. No search over total chart dimension; |Stab(S)|≤|S|≤N, and every affine assignment of its dual can be enumerated in at most N branches.

**Lemma 1. Stab(S0)=0 for every mixture and arbitrary slot assignments.** Project S0 onto K0*/V. Its image is {0,e1,...,ep} where the ei are independent coordinates induced by private axes. A nonzero translation preserving this set must send 0 to e_i and hence send some e_j, j≠i, to e_i+e_j, outside the set. Impossible for p≥2. Thus any stabilizer translation lies in V. In each private quotient fiber ei, S0 has precisely the pair {u_i,u_i+l_i}. A stabilizer in V must be either 0 or l_i for every i. Since at least two different A vertices have distinct slot0 interaction edges, their l_i are distinct nonzero. Thus only zero can stabilize all pairs. This proof requires no heavy normal threshold, no parity of t, and no assumption of equal frequencies, no hidden gauge requirement.

Now consider an actual L-sheet typed lift of this base after verified type-preserving far-switch repair, with repeated homogeneous subspace K_rep embedded in K=ker_F2 A and dim(K)−d0=e. Let E_ann=Ann(K_rep)⊂K*, rank e. Restriction π:K*→K_rep* identifies K_rep* with base K0*. Choose arbitrary complement coordinates for K over K_rep, used in generator verification only. Let η=L^−1/8. Verify all nonzero complement words (2^e−1 many) have a fraction in [1/2−η,1/2+η] in EACH true typed material fiber. Fraction test can be exact rational comparison or weaker explicit tolerance ≤2η if needed with corresponding constants below. Since adding repeated direction complements whole fibers, this is equivalent to the same bound for every homogeneous h∉K_rep. Assume

    2^(e+1)η < 1,    η<1/30.                            (2)

These conditions hold for large L under earlier verified general-e bound e≤floor(log2 L/16). No independence of actual extra normal labels is inferred from rank alone.

For a particular base material fiber, its L actual homogeneous readout normals have common π-image a∈S0. Their extra coordinates define probability distribution p on F2^e, with all nontrivial Walsh coefficients |p_hat(z)|≤2η by exactly those verified fiber tests. Fourier inversion gives each coordinate pattern w

    |p(w)−2^−e| ≤ 2η(1−2^−e) ≤ 2η.

By (2), every w occurs. Therefore the full actual normal support S, computed from RAW homogeneous matrix kernel without knowing fibers or source, is exactly

    S = π^−1(S0).                                      (3)

In particular support is full preimage, not only approximately so. By Lemma1 and restriction homomorphism, Stab(S)=E_ann. Proof: E_ann translates each coset; if a shift preserves S then π(a) preserves S0 and equals0. Thus a raw-only algorithm mechanically recovers precisely the repeated annihilator E_ann by one support stabilizer scan. This is stronger than earlier heavy-half-max extraction and handles all B mixtures.

A raw decoder need not trust any claimed generator metadata: it can compute K and its actual material normals a_v in arbitrary basis and compute E=Stab(S). Every exact/odd physical word is of form y_v=1+t(a_v) for a unique actual linear functional t∈K** (normal readouts span K*). Enumerate assignments λ=t|E. For each coset C of E intersecting S choose actual representative a_C. For all v with a_v∈C, write a_v=a_C+e_v. Actual bits in branch λ have form

    y_v = b_C + λ(e_v) mod2,     b_C = 1+t(a_C).

Hence min weight in this branch is bounded below by

    L_λ = Σ_C min(#v in C: λ(e_v)=0, #v in C: λ(e_v)=1). (4)

This is an exact mechanical necessary lower bound on all actual words in that branch (relaxes coherence of b_C values) even for arbitrary inputs. If λ≠0 in the stated accepted lift, each actual true typed fiber's extra scalar λ has balance ≥1/2−η in either phase by measured nearhalf. Grouping several fibers into one C cannot decrease sum of separate minima, so

    L_λ ≥ (1/2−η) N,   for every nonzero λ.              (5)

The decoder evaluates (4) directly from actual material IDs and normals, not from hidden fiber labels. Branch λ=0 is exactly K_rep for the stated family. On arbitrary input it is simply a verified affine branch; one can safely return UNKNOWN if structural recognition or exclusion tests fail.

## 3. Actual projected row dictionary and blind private-plane parser

Restrict to λ=0. Project each actual normal a_v into K*/E and merge equal projected labels, with actual affine origin allones. A projected zero normal material has physical y=1. Each physical cubic row has three homogeneous normal labels with XOR zero. In the stated family, by the exact local formulas, the distinct projected row multiset types and their base multiplicities are:

    A at each node:
       {u,u+l0,l0} multiplicity 3
       {l0,l1,l2}  multiplicity 4.

    B-good at each node:
       {x,x+l0,l0} multiplicity 6
       {l0,l1,l2} multiplicity 2.

    B-forced at each node:
       {l0,l1,l2} multiplicity 2
       {0,l1,l1}   multiplicity 3
       {0,l2,l2}   multiplicity 3.

Here slot0/1/2 always refer to the actual Γ-edge at that vertex. To check A counts, its two positive rows at left0/right2 are u-private triples; two other positive rows active triple. Its three shared color rows with B singleton parity l_e contribute one private triple for slot0 and active triple for slots1,2 (assign each shared row to its actual A origin exactly once). B-good six positive rows give 4 private-plane rows +2 active-plane rows; its two private-color rows add2 private-plane. B-forced six positive rows give 2 active rows, 2 each of {0,l1,l1},{0,l2,l2}; its two actual private-color rows add1 duplicate-zero of each. This accounts for all 7t A-attributed and8t B-attributed physical rows. In repeated branch of L-sheet lift each base physical row type occurs L times with the same projected label triple, regardless of typed rewiring or repaired cycles. In particular weights are multiplied by L, not inferred from unphysical row counts.

**Distinctness critical.** Every plane triple has three distinct nonzero labels: active edges distinct from three-edge connectivity and each private pair uses independent nonzero axis. Denote by a plane its actual unordered support of three nonzero labels (the nonzero vectors of rank2 binary plane). Active planes at different Γ vertices are distinct: identical triples would mean the same three incident Γ edges joining these two vertices, impossible in simple Γ. Private planes for different axes distinct, and private labels occur in no other plane, because every other label either belongs to active V or a different independent axis. Each active label l_e occurs in the two distinct active planes of its actual edge endpoints, possibly additionally in private plane(s) when e is slot0. All repeated-zero triples in this family feature only active l_e; one B vertex per active shared edge implies each such type multiplicity exactly3L when present. There are no all-zero triples.

Consequently raw parser works as follows, entirely on actual data:

1. Form a dictionary of distinct unordered projected triple supports with three distinct nonzero labels and their actual physical multiplicities r(P). Keep repeated-zero types {0,z,z} with multiplicities c(z), reject any unexpected row type (a true homogeneous XOR-zero row can only be these or {0,0,0}; the last is absent on this family).
2. For every nonzero label compute its incidence degree among DISTINCT three-nonzero plane supports, not among physical rows. Private labels have degree1; active labels degree≥2. A plane with exactly two degree1 labels is a private plane with two exclusive labels and one attached active label. A plane with no degree1 label is active; no other plane type arises. Check these exact facts from raw.
3. Make core graph H with one vertex per distinct active-plane triple. Each active label must belong to exactly two distinct active planes; make edge e between its actual two plane vertices. Check every active label and private attachment, no repeated-zero on private labels, no extraneous label, cubic proper graph. In the family H is exactly Γ up to reindexing, no need to know which shore or block type. Raw recognition can optionally verify bipartite/connected/simple, although weighted T-join backend itself does not need bipartite. On an exact accepted family all checks pass.

Why does the physical parser retain **all** actual constraints? Every original row belongs to one verified type; its actual binary word value is determined by the projected labels in λ=0. Duplicate planes correspond to repeated exact same nonlinear constraint and positive integral cost multiplicity, not independent approximate surrogate. A true raw exact word in λ=0 must give every active plane one selected label, every repeated-zero active label z=0 (physical 0), and every private plane exactly-one. Conversely any selection of projected labels satisfying these makes every original physical row exact; verify actual word directly. Analogous statement for parity-odd words, next section.

## 4. Exact full odd objective reduces to one minimum-weight T-join

For any actual odd binary word, rows have counts1 or3. Let Q be the number of original row IDs of count3 and W the total selected physical material count. Cubic incidence gives exact identity

    3W = N+2Q.                                        (6)

Thus minimizing Q over actual odd words is equivalent to minimizing W there, and an odd word of Q0 is exactly an original exact-one solution.

In the λ=0 chart assign each projected nonzero label physical bit b∈{0,1}; zero label bit1. At an active plane (core graph vertex), physical row odd condition is that its three incident edge labels have odd selected degree1 or3. Thus active selected edges Z⊂E(H) must be an all-vertices-odd subgraph. Every attached private plane {p,q,z} has p,q unique globally except repeated physical copies of that very plane. For any chosen active bit b_z, choose b_p,b_q as follows: if b_z=1 set both0, if b_z=0 choose exactly one1. This satisfies every actual copy of that private plane exactly, and there is no other constraint on p,q. At repeated-zero rows {0,z,z}, physical count is1+2b_z, hence charge c(z)b_z.

At core vertex v of actual plane multiplicity r_v, an odd selection Z contributes r_v(deg_Z(v)−1)/2 to Q. All private rows can simultaneously achieve zero for any active odd selection; any alternative choices only add nonnegative physical defects. Therefore true minimum odd Q in branch λ=0 is

    min_Z [ Σ_v r_v(deg_Z(v)−1)/2 + Σ_(e∈Z)c_e ]
      = 1/2 [ min_Z Σ_(e=uv∈Z) (r_u+r_v+2c_e) − Σ_v r_v ],  (7)

over actual edge subsets Z with every vertex odd. All weights are nonnegative integers after scaling by2. No local table hull substituted for actual word objective.

For completeness, any selected odd Z backfills a true original odd material word in λ=0: assign actual bit to each material according to its projected label, and zero label=1. Every physical row is verified odd by the above dictionary, so y+1∈K by definition of original chart. Its resulting functional t annihilates E because S is E-stable: for every e∈E, choose a∈S with a+e∈S, actual material bits equal on these two representatives, hence t(e)=0. Thus candidate is actually in the stated branch, without assuming that projected structural plane equations generically generate all quotient line dependencies. On this construction local kernel formula independently gives same conclusion. This argument is important for safe raw recognition: backfill and full parity verification certify genuine chart membership.

Minimum weighted all-vertices-odd subgraph is the standard minimum-weight T-join problem with T=V(H). Exact polynomial backend for nonnegative edge weights: for each connected component require even |T∩component|; compute shortest paths between T vertices, build metric closure and minimum-weight perfect pairing (standard polynomial weighted general graph matching). XOR chosen shortest paths to obtain actual edge subset with exactly T as its odd-degree set. Conversely any T-join decomposes into trails pairing odd vertices and cycles; discard cycles at nonnegative cost, each trail costs at least its metric distance. Thus metric pairing minimum≤any T-join, while reconstructed XOR has cost≤pairing, giving equality. This uses no bounded treewidth, all actual edge labels recoverable. No need to optimize over hidden B types.

In the mixed cubic family each core vertex multiplicity r_v is 4L (A) or2L (B), and c_e is either0 or3L from at most one B-forced endpoint. Formula (7) specializes to positive edge weight before doubling

    w_e = 3L + c_e ∈ {3L,6L},    constant = 3tL.       (8)

Any ordinary perfect matching of Γ is a feasible odd Z (all degrees1), with physical Q at most3L per B-forced node, even if it violates every forced designation. A cubic bipartite graph has perfect matching by Hall (3|X| crossing incidences to N(X) with capacity3), so

    Q_rep,opt ≤ 3tL = N/5.                            (9)

This proves a uniform bound for every arbitrary mixture/slot choice; no sampled solver or small residual hypothesis.

For arbitrary actual raw input satisfying the parser checks and some recovered E, formula (7) solves its λ=0 branch exactly, by genuine full odd backfill above. If checks fail, UNKNOWN; if no T-join possible, that branch has no odd word. One may additionally allow allzero triples with fixed defect constant or repeated unary cost on leaf labels via local tables; not needed/claimed in this theorem.

## 5. Global optimality over all raw odd branches, exact decision and legal near output

For mixed accepted lift, every nonzero λ branch has W≥L_λ≥(1/2−η)N by (4)–(5), so via (6)

    Q ≥ (1/4−3η/2)N > N/5,                          (10)

where strict inequality precisely uses η<1/30. Combined with (9), the **full raw physical odd-chart optimum**, not just repeated-fiber optimum, is exactly the T-join value in λ=0. This is an objective-level exclusion of nonrepeated directions despite their existence. Note no need to enumerate all nonzero branch words or know hidden source labels; evaluate branch counts (4). At e=0 there are no extra branches.

A completely safe observable raw algorithm:
* compute full actual GF2 homogeneous kernel and normal support, E=Stab(S);
* parse raw λ=0 dictionary and solve actual weighted T-join, backfill physical word and verify each row odd, computed W,Q;
* for every other λ∈E* (≤N choices), compute exact integer lower weight (4). If each ≥ found W, certified global minimum over the entire raw odd chart (equality okay). If any lower is too small, retain actual candidate as a verified upper bound but report no global optimum claim (UNKNOWN as needed).
* If Q=0, full original exact YES regardless of other branches. If certified global min Q>0, full original exact NO, since every original exact word is odd. Exact NO does NOT imply fixed-gap NO in general. The previous disjoint-star base all-word gap and generic highprob lift transfer, on their own hypotheses, give fixed-gap families; this parser also works on all other mixtures without asserting gap.

Legal near output: here N=15tL divisible3. By (6), Q multiple3 and excess W−N/3=2Q/3 integer. Remove exactly 2Q/3 selected actual material IDs, optionally use deterministic smallest material in first overfull row as long as overweight (an overfull row exists when W>N/3 by cubic sum). Initial parity defect D=0, each actual removal toggles exactly its three true row parities, so legal final D≤3(2Q/3)=2Q, W=N/3. Verify full original physical row parity defect. This is a **constructed legal upper bound**, not claimed optimal among all legal nonodd words, and does not conflate integer nonexact rows with parity defect D. If odd optimum0 no trim needed.

Generator scope: earlier independently audited generic ranklight iid theorem on any proper connected square cubic base with L=n0^C≥n0^64 gives initial E[2^e]≤2+o, rank after separated actual type-preserving repair ≤max(e_initial,1), and simultaneous nonbase nearhalf within each actual fiber η=L^−1/8 w.h.p. This was explicitly imported and re-reviewed in the general-e addendum. Therefore e≤floor(log2 L/16), conditions (2), degree/connectivity/logarithmic girth, and exact measured fiber tests hold w.h.p. on that theorem's joint event. Generator verifies each complement combination/fiber, not raw decoder. No new random lift sample, no acceptance inferred simply from rank or girth. Earlier generic all-word gap transfer requires an independently proved base all-word gap, not just positive Q_odd. In a separate potential gap extension we will derive such base robust bound for expander Γ; not assumed here.

## 6. Fixed finite raw controls (no hidden source labels used by decoder; no random lift)

Standalone immutable pure-JS replay:
c4-actual-native-mixed-AB-cubic-normal-support-stabilizer-blind-plane-parser-minimum-odd-weight-Tjoin-fixed-base-replay-20261228.js, 7,231B.

Three fixed constructed bases, with arbitrary cyclic permutations of A slots by i mod3, B slots by (2j+1) mod3 then moving actual forced incidence to slot0. Γ edges A_i→B_(i−d) mod t for d in listed fixed set. Forced dictionary B_j→A_i; every other B good.

* t3 offsets0,1,2, forced {0:0}. Actual N45 proper cubic; homogeneous d9, distinct support20, active vertices6/edges9, private5, two repeated-zero types. All raw distinct triple multiplicities histogram: w2×3, w3×3,w4×3,w6×2. Raw support stabilizer trivial. Metric pairing DP13 states. All16 active odd edge profiles independently physically backfilled (720 row checks); minimum Q0 (2 active optimum profiles). All512 full odd words enumerated independently; optimum0,32 exact words. True solver W15, physical counts[0,45,0,0], legal D0.
* t4 offsets0,1,2, forced {0:2,1:2}. Actual N60, d11, support25, active vertices8/edges12, private6, four repeated-zero types. Triple histogram w2×4,w3×4,w4×4,w6×2. Raw stabilizer trivial. Pairing DP34 states. All32 active profiles (1920 original row checks); optimum Q3 with6 profiles. All2048 full odd words independently enumerated; optimum Q3,32 optimal full words. True T-join W22, row counts[0,57,0,3]. Deterministic legal trim actual material IDs30,31 (zero-based), final W20, row counts[2,57,0,1], D2≤6.
* t10 offsets0,1,3, forced {0:3,2:3,4:5,6:7,8:9}. Actual N150, d26, support61, active vertices20/edges30, private15,10 repeated-zero types. Triple histogram w2×10,w3×10,w4×10,w6×5. Raw stabilizer trivial. Pairing DP10946 states. All2048 active profiles physically backfilled (307,200 row checks); optimum Q3,4 active profiles. No full 2^26 odd enumeration attempted. True T-join W52 row counts[0,147,0,3]. Deterministic trim actual IDs66,67 to W50, counts[2,147,0,1], D2.

The replay constructs actual row arrays and verifies each support distinct, degree3 all rows/materials, computes its own raw GF2 elimination/normal dictionary before parsing, does not pass Γ roles or forced dictionary to parser/solver. Tiny exact T-join backend shortest paths + pairing subset DP (finite replay only; theorem uses polynomial weighted matching). Independent full active cycle-space enumeration via actual parsed incidence; full raw kernel enumeration on first two cases checks exact odd optimum, not only the chosen private backfills. Total 309,840 active-profile actual row checks + 145,920 full odd checks. All true selected output row counts and trims verified. These are lowgirth genuine bases. Earlier higher-e Fourier stress was synthetic support arithmetic only and no actual repaired highgirth realization numerically generated. The theorem's highgirth scope is the independently audited conditional joint distribution stated above.

## 7. Limitations and structural gain

The all-B-good heavy mask was a special solution pattern. The full support stabilizer needs neither pure type nor multiplicities, because private-axis pairs break all translations, and measured Fourier positivity puts each entire extra coset into actual physical support. The actual projected row plane parser recovers the whole mixed interaction graph and exact owner weights, rather than recognizing a single target. It solves exact odd minimization globally despite unbounded chart dimension t+g+1 and arbitrary Γ of the stated type, including expanders. It can certify exact NO and produce legal near outputs on NO, but a fixed positive gap among all legal words needs a separate all-word argument. Nothing here guarantees support-stabilizer captures a repeated chart on arbitrary highgirth cubic inventory, nor that arbitrary native row-plane factors have this private-leaf and degree2 core property. No arbitrary NP inclusion or solver lower bound.
