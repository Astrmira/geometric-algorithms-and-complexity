# Canonical mixed quadratic profile density, actual risk-profile rank acquisition, and two strict representation boundaries

Follow-up to C7/root universal additive phase oracle on legal canonical both-field quadratic banks. This note independently derives the quadratic isolated-cube density bound, connects it to exact profile feasibility, and applies it to actual raw GF3 fresh-first/compact-flat schedules. Credit C7 coefficient-block and phase oracle; new application/strict lower and independently replayed controls. No universal small profile count, basin, degree or NP containment.

## 1. Nonempty profile density in binary/ternary legal product

Each actual legal group has 2 or3 modes, represented canonically by 0/1 or 00/10/01 in both F2 and F3. Given m2 verified GF2 quadratic forms and m3 verified GF3 quadratic forms, consider any arbitrary Boolean acceptance predicate of their joint field-valued profile. Suppose a profile is attainable. We establish lower mass for any such nonempty accepted set under uniform independent legal groups. This requires no low ordinary coefficient rank.

### 1.1 Isolated binary edit cube, GF2 blocks first

Fix one accepted actual legal tuple, and in any set of k groups choose one alternative legal mode per group. Restrict each chosen group to two values, witness or alternative, encoded by an independent binary edit switch x_i=0/1 with witness at all0. For each field the original canonical coordinates on each two-value group are affine functions of that bit; hence every profile equation remains ordinary polynomial degree≤2 in the independent binary edit switches over its own field (reduce x_i²=x_i). Suppose the witness is the unique accepted point of this cube.

Require first GF2 profile equal its at-zero values. Build b=4m3+1 disjoint nonempty binary-support blocks v_1,...,v_b such that every union of chosen blocks preserves all GF2 profile equations. Inductively, having j−1 blocks, choose v_j on untouched coordinates satisfying m2 quadratic equations Q_i(v)=Q_i(0) and m2(j−1) linear equations polar B_i(v,v_l)=0 for each earlier block. The product of all GF2 equality indicators is nonzero at zero and degree≤2m2+m2(j−1)=m2(j+1) in those untouched binary variables. On any fresh set of size m2(j+1)+1 it cannot be supported only at zero: the unique reduced Boolean polynomial of singleton zero is ∏(1−x_l), degree equal the full dimension with nonzero top coefficient over GF2. Therefore exists nonzero v_j on that fresh set. Supports disjoint, profile union preserved by the quadratic polar addition identity and required cross orthogonality.

Allocate total
 K_2+1=Σ_{j=1}^b [m2(j+1)+1]=m2[2b+binom(b,2)]+b,
 so K_2=b−1+m2·b(b+3)/2.
If the isolated cube had at least this many coordinates, the b blocks exist. On b independent binary switches activating disjoint blocks, GF2 profiles are identically their target values. GF3 profile-equality indicator is ∏_{i=1}^{m3} (1−(Q_i−Q_i(0))²), polynomial degree≤4m3<b in those Boolean switches over GF3. It is nonzero at zero, so again cannot be supported only at zero (singleton polynomial has degree b, over GF3 as well). Some nonempty block union preserves both-field profile and hence acceptance, contradiction. Thus isolated cube dimension≤K_2.

For m2=0 this proof reduces to b singleton blocks; for m3=0 it needs one GF2 block, K_2=2m2. No assumptions about a priori witness location, coefficient sparsity, or field-independent input variable encodings beyond canonical legal groups.

### 1.2 Swap fields and measured derivative refinement

Alternatively build GF3-isotropic blocks first. Its quadratic equality indicator degree≤4 per equation, linear orthog equality degree≤2. Need b'=2m2+1 blocks to exceed the final GF2 product indicator degree2m2. Therefore
 K_3=b'−1+2m3[2b'+binom(b',2)].
Use K=min(K_2,K_3). With m=m2+m3≥1, coarse K≤25m³ (e.g. b≤5m, b+3≤8m, m2≤m).

Measured refinement: let R_p bound dimension of the common span of polar derivative linear normals B_i(·,v) for the first-field bank on the edit variables. The independent orthogonality equations at stage j have rank≤min(m_p(j−1),R_p); choose a basis and impose only those homogeneous equations. Then the first-field block-size bound becomes 1+(p−1)[2m_p+min(m_p(j−1),R_p)]. Sum over b or b' blocks as above. If R_p=O(m), K=O(m²). Such a measured bound is preserved under actual edit restriction (polar normal restrictions cannot increase rank). No generic small derivative rank claimed.

### 1.3 Box isolation gives density independent of number of groups

For any nonempty accepted set F, process legal groups in fixed order, maintaining the subset of F matching all previously chosen actual values. At current group with q legal modes:
- if all q occur among remaining accepted tuples, choose one with least frequency, mark this group singleton in a constructed box, and shrink current accepted slice by factor at least q;
- otherwise choose any occurring mode as witness value and a missing mode as alternative, mark this group a two-element pair in box, restrict current accepted slice to the chosen occurring mode.
Continue to fully specified accepted witness. There is exactly one accepted point in the whole resulting box: any other accepted point in box would have a first changed coordinate relative to witness; it cannot be singleton, and its alternative at a paired group was missing conditioned on that exact earlier witness prefix, contradiction. Thus this box is an isolated binary edit cube with paired group count≤K. Meanwhile original |F|≥product q over singleton groups by multiplicative reduction bound and nonempty final slice. Since every paired group has original domain q≤3, accepted mass≥3^{-K}.

This proves every attainable mixed profile (and any nonempty union of profiles) has mass at least 3^{-K}. It is stronger than a Hamming distance covering estimate of N^{-K}. In the pure-field case a direct product-field min-distance bound also gives linear K: GF2 profile indicator degree≤2m2 in canonical legal group tensor basis; GF3 ≤4m3. A nonzero function of group-degree d in this basis has support fraction≥3^{-d} by elementary induction: if nonconstant choose a nonzero nondefault-indicator coefficient function of degree≤d−1; on any outside assignment where that coefficient nonzero, at least one legal mode has nonzero full value, probability≥1/3. Constants trivial. Thus pure GF3 mass≥3^{-4m}, pure GF2≥3^{-2m}. This is enough for strict linear lower below.

## 2. Exact profile oracle from additive phase estimates, measured time

Root/C7 BOTH-field legal quadratic phase oracle (independently audited in adjacent note) estimates any profile-character phase to additive τ in poly(N,τ^-1), uniform actual canonical legal groups. For a specified joint profile value, normalized indicator expansion over its product residue group has 2^{m2}3^{m3} linear characters, each coefficient unit divided by group size, l1=1. Thus average profile probability estimated to additive τ with that many phase evaluations. Set τ<3^{-K}/4 using explicit K from §1. Probability0 versus ≥3^{-K} is then distinguished by threshold3^{-K}/2. A concrete prefix mode pin retains the same canonical quadratic class and same upper bound m, hence same density promise on remaining groups. Test each next mode's profile feasibility by same threshold, choose a surviving mode, iterate to actual full profile witness. No product independence between encoded fields is assumed within a group; both-field oracle handles it. For arbitrary acceptance predicate of m profiles, enumerate profile values (or use supplied predicate table, no compact table assumed), ask feasibility for accepted values, any positive yields witness. Complexity exp O(m+K+logN). If m=O(log^{2/3}N) in general mixed case or m=O(logN) with measured common derivative span O(m), K=O(log²N), target N^{O(logN)} time. With m=O(logN) but no measured derivative bound, generic K=O(log³N), which is broader quasipolynomial but not the precise target n^{O(log n)}. Pure field m=O(log²N) suffices for target QP, and m=O(logN) polynomial. No generic small profile count or low derivative span established.

## 3. Constructive actual pure GF3 risk profile rank acquisition

Universal fresh-first raw GF3 schedule yields actual readouts of native degree≤4, and more strongly **quadratic in the canonical two onehot feature bits of each independent fresh mode** (fresh selected bits are the feature pair and its affine complement; every chosen cheap difference is affine in all fresh bits alone; its mode indicators square this affine expression; actual affine particular response is a linear combination). Residual terminal class orientations add constants. This exact native representation also holds in other verified schedules when measured.

Use exact reduced legal group tensor basis per fresh group {1,I1,I2}, with I1²=I1,I2²=I2,I1I2=0. Every canonical legal function has unique expansion (tensor of linearly independent local function basis). Actual GF3 readout coefficients of group-degree≤2 known mechanically. For each original row at fixed relevant orientation, literal bad indicator is GF3 polynomial table on two determining readouts (raw sum1), degree≤4 in those values, hence group-degree≤8 after substitution. Test exact zero by coefficient reduction. Fixed rows identically good may be omitted. In a terminal class, if all orientation failure triple products (three actual bad row witnesses) vanish identically, class has min risk zero on every fresh tuple and cubic product surrogate identically0; test exact product coefficient identities at group-degree≤24 (fixed polynomial exponent, can group verified identical events). Such a class may be omitted entirely from adaptive zero/near support. For remaining classes also omit any row whose bad predicate identically0 at every orientation, but retain its original owner accounting denominator if computing the normalized cubic surrogate precisely.

Now collect the two actual determining **particular response** readout coefficient vectors of each remaining actual original row, modulo unit constant. Compute exact GF3 rank m and choose a basis of those actual quadratic functions (or linear combinations). Every retained readout is affine combination of basis profile values and fixed offsets; class orientation adds known constants. Therefore each actual retained bad count at each orientation, adaptive per-class minimum/H product, fixed row failures, and exact adaptive support predicate are all determined by this pure GF3 profile of m quadratic readouts. Groups certified identically adaptive-safe contribute zero and need no profile. Enumerate all 3^m feasible profile values via §2 pure-field oracle, choose exact-target or near-risk profile by literal computed predicates, recover actual fresh tuple and independently choose class orientations, verify original rows/weight/defect. Conditional polynomial for m=O(logN), target QP for m=O(log²N). This is a mechanical measured profile rank backend, not a generic guarantee. If compact affine-flat eager readouts have large native degree and no canonical quadratic representation, this criterion does not convert them for free; the next strict representation boundary applies even with tiny compact flat banks.

### 3.1 Actual favorable small-profile controls

Previous actual eager force+fresh basin carrier: t independent native fresh blocks (a_i,b_i,c_i), complements via common F forced0, designated ell=ceil(log_3 t) special modes, M=t penalties on each undesired label v in special block via (v,S,D), S1,D=−v. Standard connected proper cubic 21× occurrence compiler, actual logical raw values fixed after force+fresh selection, independent private cloud classes terminal. All nonpenalty logical rows literal exact; a private group with binary logical bit always has exact orientation; only D nonbinary when its undesired v1 gives class adaptive failure. Actual per-owner table verification: drop identically-good fixed payload rows and all classes with zero adaptive risk for every local native mode. Remaining actual owners are the penalty payload rows and D cloud rows, 9 per penalty output, and determining readout functions are affine combinations of the two undesired point-indicator functions of each special mode. Coefficient rank modulo unit exactly m=2ell (two independent nonconstant functions per distinct native group), no other dependence. Each attainable profile is the special-mode tuple (3^ell different values though ambient 3^m), each uniform density3^-ell. Actual H=R_bad=9M wrong-special count. This representation is favorable and exactly acquired; no hidden dictionary. Actual original physical constraints and exact witness/target counts were previously verified. New table and rank replay:
[
  {
    "t": 4,
    "ell": 2,
    "N": 567,
    "totalClasses": 162,
    "droppedClasses": 130,
    "keptClasses": 32,
    "droppedFixed": 33,
    "keptRows": 144,
    "profileRank": 4,
    "attainableProfiles": 9,
    "meanBad": 48,
    "actualRowTests": 15006
  },
  {
    "t": 8,
    "ell": 2,
    "N": 1071,
    "totalClasses": 306,
    "droppedClasses": 242,
    "keptClasses": 64,
    "droppedFixed": 57,
    "keptRows": 288,
    "profileRank": 4,
    "attainableProfiles": 9,
    "meanBad": 96,
    "actualRowTests": 28410
  },
  {
    "t": 16,
    "ell": 3,
    "N": 2751,
    "totalClasses": 786,
    "droppedClasses": 594,
    "keptClasses": 192,
    "droppedFixed": 105,
    "keptRows": 864,
    "profileRank": 6,
    "attainableProfiles": 27,
    "meanBad": 288,
    "actualRowTests": 207528
  },
  {
    "t": 32,
    "ell": 4,
    "N": 6783,
    "totalClasses": 1938,
    "droppedClasses": 1426,
    "keptClasses": 512,
    "droppedFixed": 201,
    "keptRows": 2304,
    "profileRank": 8,
    "attainableProfiles": 81,
    "meanBad": 768,
    "actualRowTests": 1505754
  }
]

## 4. Strict actual small-profile limitations: rare good AND rare failure

These lower bounds quantify over **any** mixed canonical legal quadratic readout functions, not merely the span of original physical labels, on the fixed independent fresh mode charts below. They concern exact event representation as a Boolean predicate of that joint profile (or exact representation of one conservative low-risk event), not approximate risk estimates or arbitrary solvers. They do not rule out eager-vs-fresh reparametrization, compact affine-flat certificates, or other methods.

### 4.1 Fresh-first pure AND-chain rare good/low-risk basin

Previous verified actual connected proper cubic AND-chain with t odd independent logical input modes, standard 21× compiler N=105t. Eager schedule t fresh and t cheap, all fresh profiles exact, actual high readout degree2t. Fresh-first schedule on same stock with payload ordering then clouds: f=(3t+1)/2 independent native fresh modes, original t input modes plus s=(t−1)/2 odd satellite modes, final one cloud mode; no cheap rows. Exact target-compatible fresh profiles (2·3^t−1) (all inputs, uniquely determined extra satellite modes; final cloud has two exact modes except unique all-product1 input). This was proved and actual finite replay measured53/485/4373 of243/6561/177147 for t3/5/7, original physical words verified. Thus exact adaptive good mass = (2·3^t−1)/3^f ≤3^{-t/3} for t≥3.

If this exact good predicate were some Boolean function of m=m2+m3 verified canonical quadratic profiles on its own independent fresh native mode chart (any quadratic functions in the legal feature pairs over either field), then nonempty accepted mass≥3^{-K} by §1. Since K≤25 m³, must have m≥(t/75)^{1/3}=Ω(N^{1/3}), refuting m=O(logN) exact representation for this fixed schedule. Under measured common derivative span O(m) in first-field block proof, K=O(m²), stronger m=Ω(√N). Pure-field representation has m=Ω(N) by linear density bound. No assumption that a basis of original readout functions is the only possible profile dictionary.

Prior positive-risk basin proof also yields explicit threshold: for selected odd satellite i≥3 disjoint original owner blocks of preceding even+odd satellite and driving complements. Given prior selected modes and input profiles, literal all-good block permits at most one value of independent odd mode; at least two of three fail. Bad block count B lower-tail dominated by Bin((t−3)/2,2/3), mean μ=(t−3)/3. Each bad block≥3 distinct original physical payload defects. Adaptive physical R_bad≥3B and normalized cubic q=H/N≥(R_bad/N)^3. For fixed a≤(1/300)^3, q≤a implies B≤N a^{1/3}/3≤7t/60. For t≥12, μ≥t/4, so threshold≤μ/2 and Chernoff ≤e^{-μ/8}≤e^{-t/32}=e^{-N/3360}. Event nonempty since original exact target exists. Thus *exact representation of this fixed positive-small-risk predicate* also requires mixed m=Ω(N^{1/3}), etc. It does not rule out approximate classifiers or an algorithm directly finding good modes without representing the entire event.

### 4.2 Compact-flat eager high-degree prefix-cycle rare FAILURE

Previous canonical actual-pin prefix-cycle penalty carrier t independent chosen-bit AND prefix plus one independent native mode, f=t+1. Physical actual R=5t+17 (M=2 penalties), N=21R. Verified supplied actual material p_g=0 pins preserve one exact logical extension; terminal residual signed class unique per native mode, adaptive exact orientation x=t_i (four minterms). All fresh tuples exact-compatible except singleton all native modes1, where final high-degree AND U=1 and fixed penalty D=2 outputs force18 literal actual bad rows. Complete adaptive obstruction union acquired exactly by compact affine-flat membership/complement intersections: singleton fixed failure, no class triple failure. Each actual readout uses ≤3 compact flats, degree up to2f, and exact polynomial support h1/GF7 two-frequency certificates succeed. Actual full original exact count (3^f−1)·2^{4R}, all physical witness verifications in preceding notes N777/1197/2037/3717 (f5/9/17/33), all legal D0. Eager good basin near1.

Nevertheless if the **exact good predicate** on this independent native fresh chart were Boolean predicate of m canonical BOTH-field quadratic readouts, its **complement** would also be a Boolean predicate of the same profile bank. Complement is nonempty singleton mass3^{-f}; §1 forces K≥f, hence m≥(f/25)^{1/3}=Ω(N^{1/3}), pure fields Ω(N), measured derivative-span version Ω(√N). This is a second strict actual representation obstruction, opposite to rare-good fresh-first. Favorable exact target basin does not imply exact small quadratic profile representation. The compact affine-flat obstruction and support annihilator routes solve this example without such representation. Scope fixed canonical actual-pin mode chart; no arbitrary affine gauge/global algorithm lower.

## 5. Independent finite mixed density controls

65 fixed random mixed quadratic banks on binary edit cubes of size K_2+1, m2,m3 in small regimes including one-field and two-field. Explicit greedy nonempty disjoint GF2 profile-isotropic support blocks with section sizes from §1, verify cross orthogonality and actual profile values; enumerate block switch unions until nonzero one preserving both fields. All pass, including max63-coordinate edit cube (no full cube enumeration).
{
  "tests": 65,
  "blockCandidates": 23664,
  "bothProfileChecks": 212,
  "maxCube": 63,
  "maxBlocks": 9
}

100 independent random actual legal mixed-profile accepted sets on small native groups (arbitrary chosen profile unions). Exact full legal enumeration then isolation-by-prefix procedure, verify resulting box contains exactly one accepted point, singleton mode-product bound≤actual accepted count. Results:
{
  "tests": 100,
  "acceptedPoints": 1190,
  "boxPoints": 548,
  "maxPairs": 4,
  "tightProduct": 20
}

No raw external inventories. These proofs identify both a complete conditional exact profile route and a strict obstacle to universally small profile compression, even in easy actual YES carriers. No general NP⊆BPP or NP⊆BPTIME(n^{O(log n)}) conclusion.
