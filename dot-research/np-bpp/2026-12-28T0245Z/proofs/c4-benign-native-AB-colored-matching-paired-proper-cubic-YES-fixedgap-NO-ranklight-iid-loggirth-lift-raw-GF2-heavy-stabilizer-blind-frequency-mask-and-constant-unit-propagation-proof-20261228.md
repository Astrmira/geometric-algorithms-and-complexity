# Actual colored-matching A/B paired YES/fixed-gap NO families: blind GF2 heavy-frequency decoder after verified logarithmic-girth rank-light typed lifts

Frozen 2026-12-28, C4. This transfers the immediately prior actual proper cubic colored-matching A/B unit-cycle YES and weighted forced-torus fixed-gap NO base families into a common **blind exact raw decoder** for a verified rank-light connected high-girth typed-lift distribution. The new part is the complete exact base GF2 local kernel/normal multiplicity dictionary and raw heavy-mask YES / constant-unit-propagation NO algorithm. The random lift/rank-safe repair and generic all-word gap theorem are earlier independent NAV results with their full scope and measured acceptance conditions; imports are explicit and not claimed anew. No new actual random lift is generated or numerically tested here, no arbitrary accepted lift gap guarantee, no general NP inclusion or SAT-hard reduction to this structured family.

Earlier base proofs:
* c4-benign-native-colored-bipartite-perfect-matching-unit-cycle-transfer-TU-maximal-minor-complete-recognition-M-convex-saturation-convex-cost-LP-exact-cubic-high-rank-control-proof-20261228.md (A/B-good blocks, exact proper native YES).
* c4-benign-native-positive-row-colored-matching-component-actual-matroid-base-response-weighted-convex-slot-parallel-matroid-intersection-legal-trim-and-connected-proper-cubic-fixedgap-NO-clean-component-proof-20261228.md (B-forced variant and all-word clean-component gap).

Inherited generic lift:
* root-b2-native-iid-cubic-lift-GF2-ranklight-exact-profile-entropy-Gaussian-parity-lattice-hopeful-pre-repair-proof-NAV-20261227.md.
* root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md.
* B2-native-generic-iid-typed-cubic-integer-defect-gap-entropy-transfer-seven-Fano-mode-highgirth-two-sided-raw-root-packing-proof-20261227.md (§§1–4 generic actual all-word integer gap transfer, §5 joint distribution).
The earlier heavy normal stabilizer / wrong-phase minimum-weight method from NAV's same generic gap/control note (§6) is credited; new here is its actual multiplicity proof and distinct physical decoder on these A/B bases. These previous proofs were independently audited earlier in this research; below we re-check their actual general-base hypotheses, exact quantitative tolerance and combination for this particular family. We do not rely on an unverified assertion that arbitrary rank-safe lifts retain gaps or full repetition.

## 1. Actual simple cubic bases and the common interaction graph

Let m>=3 for YES and even m>=4 for NO, t=m². Interaction graph Gamma has t A-nodes and t B-nodes indexed (i,j) modulo m. Join A_(i,j) to B_(i,j), B_(i-1,j), B_(i,j-1). These are three distinct actual adjacency directions. It is simple cubic bipartite and connected: contracting the same-cell edges gives the ordinary torus horizontal/vertical graph. Denote the three direction perfect matchings by M0 (same cell), M1 (negative horizontal), M2 (negative vertical). There are 3t actual edges of Gamma; use them as active color labels.

At each A-node place the same positive-row multigraph block with four positive-row vertices (left0,1 and right2,3) and six actual labeled material edges a0,...,a5:

    endpoint pairs: (0,2),(0,2),(0,3),(1,2),(1,3),(1,3)
    local colors:      0     0     1     2     1     2.

All three colors active, two actual material edges per color. Assign the three local colors to its actual three incident Gamma edge IDs. In the YES family designate color slot0 as the M0 interaction edge, and the other two in any fixed order. The NO A slots may be in any chosen order. Every A vertex has local response U_{2,3} when all positive rows exact (its five possible perfect matchings choose two distinct active colors).

At each B-node place the six positive-row vertices (left0,1,2 and right3,4,5) and nine actual labeled material edges b0,...,b8:

    endpoint pairs: (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4).

Two colorings:
* B-good (YES): local colors [0,0,1,0,2,2,3,4,2]; private colors0,2 (three edges each, non-stars); active colors1,3,4 singleton occurrence each. Assign active slot0 (local color1) to the M0 interaction edge of its B-node; slots1,2 to other distinct incident colors.
* B-forced (NO): local colors [0,0,1,1,2,3,0,4,1]; private colors0,1 (three edges each, non-stars); active colors2,3,4 singleton occurrence each. Assign forced active slot0 (local color2) to the A-node with same cell when B_i,j has even i, and A_(i+1,j) when i odd. This is an actual Gamma edge in each case. Other two local active slots assigned to remaining incident Gamma colors. Thus each even-i A has two designated forced B neighbors and each odd-i A zero.

Global physical inventory: all actual positive block vertices are positive rows R+, and each actual color (one per active Gamma edge and two private colors per B) is a zero-row label Z. Material edges join their two actual positive rows and their one actual color row. Counts: positive rows 4t+6t=10t, colors 3t+2t=5t, material labels 6t+9t=15t, so actual N0=n0=15t rows and materials. Every actual row has three distinct labels, each material three distinct row incidences. Positive rows distinct (no local endpoint pair shares all three edges); different blocks disjoint. Active zero rows span their A/B components, so cannot equal a positive row; private color triples in B explicitly non-stars, distinct from positive rows. Distinct zero colors partition edges, so zero rows distinct. Hence these are genuine proper/simple native square cubic bases. Physical incidence connected via each connected positive block and the active color connections given connected Gamma. Short base cycles occur, allowed by the imported typed-lift theorem.

### 1.1 Base YES and base fixed all-word gap

For YES the explicit word selects in every A exactly materials a2,a3, and in every B-good exactly b2,b3,b8. Those cover every positive vertex exactly once. At an A they select one edge of active slots1 and2, not slot0; at its B-good neighbor the chosen active singleton is slot0 (b2), and the other two selected edges are its two private colors. Thus for every M0 active color exactly its B material is chosen, and for every M1/M2 color exactly its A material chosen; every private color chosen once. All original native rows exact1, W=5t=n0/3.

For NO, recall the genuine clean-component fixedgap proof. A clean A has all4 positive rows exact1, so selects exactly two distinct active colors. A clean B-forced has all6 positive and both private Z rows exact1; actual exhaustive local response forces its single active slot0. Each even-i A and its two designated forced B neighbors cannot all be clean with all their shared incident color rows exact: two of A's three colors selected by those B's, and A must select two, causing one actual overlap zero row count two. If any component unclean a physical positive/private row is non-exact. Thus each such group contributes at least one original non-exact row. Groups are disjoint in positive/private rows and their potentially charged active color rows are attached to distinct A-nodes. Consequently for **all binary words**, not merely packings or legal ones, the native integer non-exact row count Q obeys

    Q >= t/2 = n0/30.                                         (1)

This is the all-word base gap used in the lift import. Under legal W<=n0/3 one also has parity defect D=n_0rows+n_2rows>=2Q/3>=n0/45 by the degree-three weight identity, as proved earlier. Parent parser for this section need not recover the row partition: this is the true constructed base and its independent gap proof.

## 2. Exact GF2 homogeneous kernel of both bases

The next derivation is about the actual n0 physical row incidence matrix over F_2. In this section all binary linear equations and readout forms are homogeneous; actual odd words are allones plus such a homogeneous vector. Each physical row of degree3 makes allones a particular solution of A y=1 mod2. Every exact binary original word belongs to this affine odd chart, but not every odd word is exact. Normal means the linear functional reading one homogeneous material coordinate, expressed in any basis of the homogeneous kernel.

### 2.1 A block all positive equations

Positive rows give:

    a0+a1+a2=0,       a3+a4+a5=0,
    a0+a1+a3=0,       a2+a4+a5=0.

Thus choose free u=a0, v=a2, w=a4. The complete solutions on this block are

    (a0,a1,a2,a3,a4,a5)=(u,u+v,v,v,w,v+w).

The three active color contributions (sum of actual same-color A materials mod2) are

    (l0,l1,l2)=(v,v+w,w),    l0+l1+l2=0.                     (2)

Conversely any three-bit even-parity active contributions give unique v,w and independent free u. The actual readout normal multiset from this block is:
* private independent axis u and u+l0 each once;
* active l0 twice (a2,a3), l1 once (a5), l2 once (a4).
These are equalities of actual linear readout functions, not equality of color names of selected materials (e.g. a3 has physical color slot2 but readout l0).

### 2.2 B block all positive equations

Read the actual listed positive vertices to obtain:

    b0+b1+b2=0,    b3+b4+b5=0,    b6+b7+b8=0,
    b3+b6+b7=0,    b0+b4+b8=0,    b1+b2+b5=0.

Choose x=b0, y=b1, z=b3, w=b6. Their complete solution is

    (b0,...,b8)=(x,y,x+y,z,x+z,x,w,w+z,z).

For B-good, the private color0 row is b0+b1+b3=0, which gives y=x+z. Private color2 row b4+b5+b8=0 is then automatically satisfied (indeed x+z+x+z=0 already). Therefore complete B-good solution including its private rows is

    (x,x+z,z,z,x+z,x,w,w+z,z).
    active (l0,l1,l2)=(z,w,w+z).                            (3)

The active parities again have exactly even-sum condition, with one independent free x. Actual readout normal multiplicities: x and x+l0 each twice (b0,b5 and b1,b4); active l0 three times (b2,b3,b8); l1 once (b6); l2 once (b7).

For B-forced, private color0 row b0+b1+b6=0 gives x+y+w=0. Private color1 row b2+b3+b8=0 gives x+y=0. Thus y=x and w=0. Complete solution is

    (x,x,0,z,x+z,x,0,z,z).
    active (l0,l1,l2)=(x+z,x,z).                            (4)

Here the physical active colors are respectively b4,b5,b7. Even-sum active parities again freely parameterize the two-dimensional block space; there is **no additional private axis**. Normal zero occurs twice (b2,b6); active l0 once (b4), l1 three times (b0,b1,b5), l2 three times (b3,b7,b8).

### 2.3 Global normal chart, active-color cycle space, dimensions

Each active color Z row has two A material bits and one B material bit, so its homogeneous equation equates the corresponding active parity of the A block in (2) to the B singleton parity in (3) or (4). Thus one actual common linear coordinate l_e per Gamma edge, satisfying at each Gamma vertex the XOR of its three incident l values zero. The attainable active l-vectors are exactly the binary cycle space K_Gamma of the actual connected cubic Gamma, with dimension

    3t - 2t + 1 = t+1.

Every such even parity assignment lifts freely and uniquely locally once each independent private axis is specified: equations (2),(3),(4) solve all actual material coordinates with no additional relations. A contributes independent u_i; B-good contributes independent x_j; B-forced no private axis. Therefore actual base GF2 homogeneous nullity is exactly

    d0 YES = (t+1)+t+t = 3t+1,
    d0 NO  = (t+1)+t   = 2t+1.                              (5)

This exact derivation accounts for every original positive/zero physical row. The chart does not assume full-real rank, nor does it reconstruct missing equations from a hidden target.

## 3. Actual distinct active normals and exact heavy multiplicity dictionaries

We need show active edge coordinate functions l_e on K_Gamma are all nonzero and distinct. For this it suffices Gamma has no edge cut of size one or two.

### 3.1 Gamma is three-edge-connected

Gamma is connected and cubic bipartite. Any subset S of its vertices has difference between crossing-edge counts at its A and B endpoint sides equal to 3(|A∩S|-|B∩S|), by counting incidence degree and canceling internal edges. A cut of size one would give difference ±1, impossible. A size-two cut must have one crossing incidence from each side, hence S balanced (equal A/B nodes). For each of its perfect matchings M0,M1,M2 individually, balanced S has equal counts of that matching's crossing edges from each side, since the matching covers all A and B vertices once. Thus any two-edge cut must consist of two edges belonging to the **same** direction matching. The other two direction matchings have no crossing edges, so S must be a union of whole cycles of their two-regular union.

If remove M2, M0+M1 consists of cycles with fixed j, length2m; M2 connects adjacent j cycles, with m edges per cyclic transition. A nontrivial proper union of these cycles has at least two transitions along the cyclic j-index and hence at least2m crossing M2 edges, not two. Remove M1 similarly. If remove M0, M1+M2 cycles consist of A positions of fixed i+j modm and B positions of sum one less: following alternately M1 then reversed M2 maps (i,j)→(i-1,j+1) on A, one cycle of length m steps. M0 connects adjacent such cycles (A sum s to B sum s, which is in cycle s+1), m edges per transition, again any proper nonempty union crosses >=2m. This proves no size-two cut for m>=3. The graph is cubic so edge connectivity exactly three.

For an undirected connected graph's GF2 cycle space, the orthogonal complement is the cut space (row span of vertex-edge incidence). Every binary row-space vector is the indicator of a cut obtained by XORing a subset of vertex rows. If a coordinate l_e vanished on all of K_Gamma, the singleton edge indicator would lie in that orthogonal complement, implying a size-one cut. If l_e=l_f for distinct edges, the two-edge indicator similarly lies in the cut space, implying a size-two cut. Neither exists. Hence all 3t active coordinate readout normals are nonzero and pairwise distinct. They span a space of rank t+1 because they are the coordinate readouts of the cycle-space chart. Independent private axes u_i and x_j from (5) ensure any material normals containing one of those private axes cannot coincide with active-only normals, nor with normals from different private axes. In each private axis pair the two forms differ by a nonzero active l, so both distinct.

### 3.2 Exact base normal multiplicities

**YES (B-good everywhere, m odd).** By construction active slot0 at both endpoints of an M0 interaction edge yields A multiplicity2 plus B multiplicity3=5 of that same common active readout normal. Any other M1/M2 edge has slot1/2 at both ends, multiplicity1+1=2. Each A private-axis pair yields two distinct normals of frequency1; each B private-axis pair yields two distinct normals of frequency2. The independent-axis argument above excludes any further coincidences. Thus exact base frequency dictionary histogram:

    frequency 1: 2t distinct normals (A private-axis pairs),
    frequency 2: 4t distinct normals (2t non-M0 active + 2t B private),
    frequency 5: t distinct normals (M0 active).

Total material labels 2t+8t+5t=15t. The heavy base set H0 defined by frequency at least half maximum is precisely the t distinct active M0 normals. Its cardinality t=m² is odd. The base exact YES word in §1.1 is **exactly the indicator of whether a material's base readout normal belongs to H0**: the M0 active forms occur on precisely a2,a3 in A, b2,b3,b8 in B-good. This is a physically verified word, not a claim that frequent normals must be desirable generally.

**NO (B-forced everywhere, m even).** Every B-forced block has zero normal exactly twice, from b2,b6. All other forms consist of its nonzero active normals and A's nonzero active/private forms. Thus zero normal has multiplicity exactly 2t. Every nonzero active normal occurs between2 and5 times (A1/2, B1/3), and every A private-axis form once and distinct. No further alias coincidences as above. For t>=16 the heavy base set at half maximum is exactly H0={zero normal}, a singleton and odd cardinality. The corresponding heavy mask is not an exact word (true base gap).

These two heavy base sets have **trivial translation stabilizer** in their respective binary dual vector spaces, since a nonzero translation of characteristic-two vectors acts in disjoint two-element orbits on any stable finite set, forcing even cardinality. Odd cardinality rules it out. This is the key raw repeated-fiber annihilator acquisition, using exact multiplicities not guessed semantic labels.

## 4. Generic actual typed-lift theorem import, full scope and quantitative joint event

We re-state the earlier independently audited general theorem exactly as needed, and check all actual prerequisites on these bases.

For any connected proper square cubic base (each actual row has three distinct material neighbors, each actual material occurs exactly three times), allowing short base cycles, choose independent uniform bijections on L row/material sheets for **each actual base incidence**. Use L=n0^C for a sufficiently large fixed polynomial exponent C>=64. The pre-repair GF2 expectation theorem proves

    E[2^e_initial] <= 2+o(1)

uniformly under its stated base scope, where e_initial is extra homogeneous nullity beyond the repeated base kernel. In particular e_initial<=1 with probability at least1/2-o(1) by Markov at threshold4. We checked the proof statement's n0 grows; it does not require bounded d0 or base girth. Its exact even-row type expectation denominator exponent2, global entropy dichotomy from connectedness, sparsity band bound and parity-lattice Gaussian prefactor cancellation all apply to our actual cubic bases with d0 from (5); no additional randomness of base colors needed.

The post-repair theorem, for the same independent typed random lift and L, chooses separated actual same-type two-incidence switches and opposite-bias kernel partners, with K=floor(L^{1/4}) switches cap, and produces with probability1-o(1) a connected actual cubic graph of incidence girth at least

    G=2 floor(log_2 N/2000),   N=n0 L,

and extra rank e_final<=max(e_initial,1). Its §5 proves throughout repair every nonbase homogeneous word has ones fraction within eta=L^{-1/8} of1/2 in EACH actual material fiber. We previously independently reviewed its true rank-one opposite-bit switch criterion, separated support-component sparse obstruction including the one-cluster case, connectivity and no-new-short-cycle proof. These statements explicitly allow short base incidence cycles; our loop-free physical row graph is simple at incidence-edge level even though H positive projection has parallel edges. Base properness/connectivity checked in §1. No change of original row/material IDs beyond typed rewiring. Repeated base homogeneous and exact words persist under every switch. Verification of selected bias is not inferred from rank alone.

Thus a typed generator can mechanically test final actual proper degree/incidence, connectivity, logarithmic girth, e_final≤1 (using actual rank and known d0), and when e_final=1 test the single extra nonbase homogeneous direction's ones fraction in every actual fiber within [15/32,17/32]. For sufficiently large n0 the theorem tolerance eta<1/32, so this weaker explicit test succeeds on its good event. All nonbase words differ from that checked representative by a repeated base word; within a fiber adding such a word either keeps or complements all its bits, preserving the checked symmetric interval. Therefore the per-fiber test is genuinely verified for all nonbase directions in the e≤1 case. If e=0, no extra direction and no bias test needed. The generator knows its typed fiber labels, permitted at generation; the later raw decoder below does not.

On the intersection of the e_initial≤1 event and the independently proved high-probability repair/bias/connectivity/girth events, these checks pass. Hence a trial has constant positive acceptance probability for sufficiently large base size. A capped O(log n0) independent retry generator succeeds with high probability, otherwise explicitly reports generation failure. No unconditionally successful generator claim. Verified girth is incidence girth lower Ω(log N), hence Berge girth Ω(log N), and cubic Moore upper bound gives O(log N). Both bases have d0=Omega(n0); with polynomial L, accepted lifted kernel dimension is Omega(N^(1/(C+1))), so not merely trivial small-nullity families.

**True NO gap transfer separate from rank preservation.** The NAV generic gap theorem §§1–4 explicitly handles ANY proper connected cubic base whose ALL binary words have non-exact-one integer row defect at least beta*n0 for fixed beta>0. Our NO base has beta=1/30 by (1), independently of weight legality. The precise gap theorem gives before repair, with probability 1-o(1), every actual physical word has integer defect >eta_gap N, eta_gap=(beta/100000)^2, with failure upper

    (L+1)^(11 n0) exp(-beta n0 L/24000).

We independently checked its hypotheses and constants in the proof: per-incidence independent profile probability denominator product binomial² by degree3; entropy row inequality uses pair mutual information minus h(parity error), local rounding with small true row error/pair mutual information gives exact-one; at least beta n0/2 rounding-failed low-error rows; global Jensen entropy correction h(eta_gap)<=2sqrt(eta_gap)=beta/50000, yielding total entropy loss >=beta n0/24000. The stated finite exponent/profile count therefore applies to these actual bases, not only the original Fano application. There is no rank assumption in the gap proof. After at most K same-type repairs, each changes only two true physical row scopes; for every assignment simultaneously Q can decrease by at most2K=o(N), hence final all-word integer defect >=eta_gap N/2 for sufficiently large n0. For every legal word with W<=N/3, cubic real count identity gives n2+2n3<=n0rows and parity D=n0rows+n2 >=2Q/3, so legal parity gap at least eta_gap N/3, a fixed positive constant fraction. Here n0rows denotes number of count-zero physical rows, not base size n0.

Intersect this high-probability gap event with the constant-probability measured-rank/girth/bias acceptance. No independence assumption; conditioning on acceptance costs at most a constant factor in failure probability. Thus with probability1-o(1) the accepted NO distribution satisfies this true fixed-gap legal parity promise. **Measured acceptance alone is not a deterministic gap certificate** for every possible generated NO realization: the actual gap is an independently proved high-probability distribution property. Exact NO holds on every measured accepted NO realization by the raw decoder proof below, even a rare gap-bad one. On YES, repeated exact base word always remains exact after typed switches, no random gap event needed. Therefore actual high-girth promise YES/fixedgap NO families exist and are generated with high probability after the stated capped verification; no claim every unchecked sample meets promise.

## 5. Blind raw heavy stabilizer and YES decoding on the measured lift

The raw solver receives only the actual final physical incidence rows/materials, not base partition, colors, block labels, direction matchings, m, fiber IDs, graph deck, or planted word. It computes full actual GF2 homogeneous kernel K' and all actual material readout normals in any basis. Every used operation below is exact and polynomial in physical size (possibly large polynomial exponent from lift generation).

Proof-only notation: K_0' is the repeated base subspace inside K', dimension d0; e=dim K'/K_0'≤1 on a measured accepted lift. In the dual space define

    E=ann(K_0') <= (K')*,  dim E=e.

Restriction of a raw normal to K_0' is exactly its base normal (all copies of the same base variable agree on repeated tangent words). For a base readout normal f of multiplicity m_f among base material labels, raw normals restricting to f are:
* if e=0, one raw form with weight m_f L;
* if e=1, precisely the two raw forms in one E-coset, with each form's frequency between (15/32)m_f L and (17/32)m_f L. To see this, choose any extra representative h giving a splitting K'=K_0' direct plus span(h). A material copy's normal is determined by its base restriction f and its bit h on that copy. In every actual base material fiber, the measured extra direction has both bit frequencies within [15/32,17/32] of L. Summing over the m_f base variables with that same f gives the stated bounds. This is representation independent.

Compute the raw frequency dictionary (exact counts of physical material labels per normal), and H equal to all raw normal types of weight at least half the actual maximum raw weight. We prove it is exactly the full union of E-cosets above H0 from §3 in both families.

YES e=0: heavy base multiplicity5, others≤2, clear. YES e=1: a heavy raw form has weight >=75L/32 while max heavy raw weight <=85L/32; every heavy exceeds half max. A nonheavy raw form has weight <=34L/32=68L/64, less than half even the heavy minimum 75L/64. Thus all and only heavy lifts pass. The separation is why we use the explicit verified 1/32 bias bound rather than a looser unexamined nearhalf tolerance.

NO e=0: heavy base normal zero has multiplicity2t, others≤5, t>=16. NO e=1: heavy raw forms each between30tL/32 and34tL/32, exceed half max; any nonheavy <=85L/32, less than half heavy min15tL/32 for t>=16. Same exact separation. Thus H full union of E-cosets.

The translation stabilizer of H in the raw vector space of normals is exactly E. Certainly every element E permutes each coset. Conversely any translation stabilizing H restricts to a base normal translation stabilizing H0; by oddness (§3) this restriction is zero, so the translation lies in E. Mechanically find it with no base knowledge: choose raw h0∈H, test each candidate shift h+h0, h∈H, for actual set equality H+shift=H. Every stabilizer shift must send h0 to some h in H, so list is complete; obtain linear basis by GF2 elimination. All set equality and frequency operations use actual material normals. On measured families result dimension ≤1. On other inputs the decoder can stop UNKNOWN if any intended condition not certified; no generic correctness promised beyond final positive verification and sound actual contradictions.

**YES shortcut: output physical heavy mask.** Select every actual material label whose raw readout normal lies in H. This word is exactly the repeated base heavy mask because every fiber above each H0 normal is wholly in the lifted union of E-cosets and no other fiber enters. By §3.2 this is the genuine base exact word selecting A a2,a3 and B-good b2,b3,b8, and repeated exact base patterns remain exact under all typed incidence switches. Thus this raw frequency-only selection yields the exact physical word on every measured accepted YES lift. Verify each original true row count1 and the legal weight N/3. No guessed value in any hidden fiber used. If arbitrary raw input happens to pass this direct check, that is always a sound exact YES witness.

On NO, the heavy mask cannot be exact (the deterministic raw proof below forbids any exact word). The raw algorithm then proceeds to the repeated-branch and contradiction route.

## 6. Raw branch weight certificate and exact NO via actual aliases and unit propagation

The full odd affine chart is allones plus K'. Any original exact target must lie there. Parameterize K' with its computed basis and regard each E basis element as a linear form on the tangent parameters. Enumerate its at most one bit value. On E=0, tangent lies in K_0' exactly (annihilator double-dual), and allones is a repeated odd origin. Thus this is the full repeated-base odd affine chart. If e=1, the other branch contains the nonrepeat tangents.

**Raw rejection of the wrong branch.** For every tangent in the nonzero-E branch, allones plus that tangent has physical selected fraction in each base fiber still within [15/32,17/32]: any such tangent differs from the measured extra direction by a repeated base word, and adding the repeated bit and allones can only complement a whole fiber. Thus every such word has weight >=15N/32>N/3 and cannot be a legal exact cover.

The raw solver certifies this without knowing base fibers or measured extra representative. On the actual affine branch, find a particular word and a tangent basis by Gaussian elimination of the E constraints, and for every physical material record its affine offset bit and restricted homogeneous normal. Group physical labels by equal restricted normals. A group with n0 offsets0 and n1 offsets1 contributes at least min(n0,n1) selected labels for any branch parameter, since the common normal value either keeps all offsets or flips them all. Sum these actual group minima to obtain a valid deterministic branch weight lower bound. In proof each original base fiber is contained in one equal-normal group (restriction to repeated tangent). Every fiber itself has both offset types at least15L/32 in the nonzero branch, by the measured bias; aggregating fibers cannot decrease the sum of minima (min of sums >= sum of minima). Hence the computed bound is >=15N/32, strictly beyond legal exact weight. Reject that branch by its actual verified bound. With e=0 only E=0 branch exists.

On E=0 branch compute actual restricted homogeneous normals, and identify equal ones as exact aliases of their selected bits because the allones origin gives offset1 everywhere. In particular restricted zero normal fixes physical bit1. These are true equations valid for all words in this odd-chart branch, not assumed local pattern identities. Use ordinary exact-one **unit propagation on original actual rows with multiplicities**: if one occurrence is fixed1, force every other occurrence0; if two occurrences fixed1 conflict; if all but one occurrence fixed0 force it1; if every occurrence fixed0 conflict. Equality aliases propagate they same value wherever they occur; any attempted conflicting pin is contradiction. A row containing two equal aliases is counted by actual physical occurrences, so forcing processes must not deduplicate multiplicity. This elementary propagation is sound for every actual exact target in this branch.

**NO contradiction at base level, inherited on actual repeated lift rows.** Equation (4) shows actual homogeneous readout zero precisely b2,b6 in each B-forced block. Their actual odd-word bits are therefore fixed1 in the repeated branch. From the original positive rows:
* b2=1 forces b0=b1=0 in left0 and b5=0 in right5;
* b6=1 forces b7=b8=0 in left2 and b3=0 in right3;
* left1 row (b3,b4,b5) then forces b4=1.

Thus actual designated forced singleton active slot0 (b4) selected1, other active slots b5,b7 selected0. No hidden target choice used. Its original shared color Z row forces both A materials of that active color to zero. At every even-i A block its two designated neighboring B's therefore forbid two of the three A active color sets. Check that any two A color groups cover a whole actual positive row: groups0&1 include a0,a1,a2 (left0); groups0&2 include a0,a1,a3 (right2); groups1&2 include a3,a4,a5 (left1) and a2,a4,a5 (right3). Thus one original A positive row is forced allzero, contradiction. This proves no exact target in the repeated branch. Every step is an original exact-one propagation, not an optimization of a latent graph.

On the measured physical lift restricted to E=0, all material labels within the same original fiber are exact equal-normal aliases, and their computed restricted normals are the base normals (under a linear identification). Every base row type has actual L rows with these three actual material types. Consequently the same fixed-value/alias propagation can be executed on actual raw rows: a forced bit of a given type is propagated to its equal-normal actual aliases, and a true row forcing involving other repeated types gives the corresponding real physical forces. Additional equal aliases across base types are also genuine and can only produce contradiction sooner or propagate soundly. Thus the raw solver's actual unit propagation must reach a genuine original allzero row or equivalent earlier contradiction, without knowing its hidden block. All original exact targets are excluded by the wrong-branch actual weight certificate and this repeated-branch true contradiction.

Therefore a **single deterministic polynomial raw decoder** solves exact YES vs exact NO on both measured accepted families:
1. Compute actual GF2 kernel and heavy frequency mask; if all original rows exact, output verified YES word.
2. Otherwise compute raw heavy stabilizer and branch; reject overweight wrong branch by actual alias-min certificate; reject repeated branch if true unit propagation contradiction. If all possible branches rejected, output exact NO. If anything outside proved structure or actual checks inconclusive, return UNKNOWN.
On the high-probability promise outputs of the typed generation theorem, this exact result distinguishes actual YES from true fixedgap legal NO. On a rare accepted NO output lacking the proved fixedgap event, exact NO still certified, not an unjustified fixedgap claim.

## 7. Immutable finite base and synthetic frequency-controls

Standalone exact JavaScript replay:

    c4-abstract-native-AB-colored-matching-paired-base-raw-GF2-normal-heavy-stabilizer-YES-mask-forced-NO-unit-propagation-synthetic-e1-frequency-replay-20261228.js

Builds one actual fixed YES base m=3 and one actual fixed NO base m=4 using the stated row constructions, no hidden target supplied to raw decoder. Verify actual incidence proper distinct cubic and connected, and independently exhaust all one- and two-edge cuts of their finite Gamma graphs by checking connectivity after deleting each actual edge/single pair. Compute full GF2 nullspace from actual full native row lists using exact binary elimination, derive every material readout normal, check every original row's homogeneous parity, and independently verify local formulas (2)–(4) on those actual computed normal vectors for all blocks. The active color normals nonzero/distinct, rank t+1, and with private axes span the full measured kernel. Compute raw frequency histogram, heavy mask, translation stabilizer, and for NO run actual equal-normal unit propagation without hidden roles.

Exact base results:

* YES m3,t9,n0=135: d0=28, active rank10,27 distinct active normals,18 independent private axes; frequency histogram {1:18,2:36,5:9}, heavy9, verified heavy mask weight45, all135 true rows exact1. Stabilizer trivial. 378 finite 1/2-edge cut connectivity checks pass.
* NO m4,t16,n0=240: d0=33, active rank17,48 distinct active normals,16 private axes; actual histogram {1:32,2:8,3:8,4:24,5:8,32:1}, heavy singleton, weight32 not exact; stabilizer trivial. Raw actual constant/equal-normal unit propagation gives true contradiction in one full scan in this fixed row order. 1176 finite 1/2-edge cut checks pass. No large arbitrary-word enumeration: true all-word and legal gap proof from the distinct clean triples is separate, already established.

Additional **synthetic frequency arithmetic control, not an actual lift**: take each measured base normal and assign two raw extension forms in an abstract one-extra-axis dictionary with L=64 synthetic copies and split30/34 or34/30 alternating by material ID. This stresses the precise [15/32,17/32] bounds. Both synthetic heavy sets exactly equal the required two-coset lift and their stabilizer exactly two elements. Wrong-branch alias-min weight lower computed4226 of8640 for YES and7520 of15360 for NO, both >1/3 and above 30/64 per-fiber bound, as required. This test verifies exact frequency and grouping arithmetic, not compatibility with an actual lifted incidence graph, not a sampled rank-light/girth graph, and not a gap experiment.

No fresh random or numeric high-girth lift is generated in this note. The high-girth existence/generator and fixedgap probability statements are rigorous imports under their stated general-base theorem scope and measured acceptance conditions. The new decoder proof applies to every such measured typed lift of these actual bases, independent of the particular random sample and repair path.

## 8. Scope and strongest actual implication

There is a genuine structured two-sided family of actual proper cubic native instances with growing logarithmic Berge girth obtained by the earlier polynomial-size iid typed lift and separated rank-light repair. On its verified accepted outputs, a common raw polynomial algorithm computes actual GF2 normals and solves exact YES/NO without base/role/fiber/partition/target metadata. YES directly recovered by heavy mask; NO excluded by verified affine-branch weight lower bound and actual original-row unit propagation. NO fixed legal parity gap holds with high probability by independent generic all-word gap transfer from the proved low-girth base gap. The explicit acceptance measurements and bounded retry failure are retained. This is a new positive structured high-girth recognition result at superpolylogarithmic actual GF2 nullity, not an arbitrary high-girth solver, not an NP-hard reduction into this family, not a deterministic gap proof for every accepted NO realization, and no NP inclusion or arbitrary solver lower bound.
