# Genuine high-girth dense-port coherent region: uniform Boolean retraction and nonlinear triple charge, with most projected triples non-affine

NAV, 2026-12-28. This is a new physical high-Berge-girth coherent REGION construction, not a full square cubic inventory until external degree-one ports are identified. Its private materials all have degree exactly3, all local rows proper distinct triples, and d=Theta(local rows) port occurrences of degree1. It has exactly THREE genuine exact local Boolean words, uniform target-free O(Q_R) Hamming retraction on ALL local binary words, and true necessary cross-mode projected triples forming an exact fractional port cover with uniform O(Q_R) weighted virtual failure. Crucially at least 2/3-o(1) of the weight of a particular dense fractional cover has NO real or integer affine row-span witness. Thus a genuine nonlinear Boolean charge in raw highgirth regions can evade the earlier direct projected-triple linear multiplier method. This is a structured randomized construction with explicit typed labels; no general raw parser, arbitrary-region retraction, native solver or NP inclusion. The proof combines the C7 alternative RAL random guard reservoir/separated-switch geometry with a new dense-port subdivided-expander region, robust postrepair component expansion, and highgirth private kernel dimension.

Earlier audited C7 ingredients and credit:
* B2-native-alternative-RAL-image-independent-equality-cloud-robust-guard-reservoir-all-word-gap-loggirth-randomized-compiler-20261227-proof.md (original guard entropy, cubic configuration expansion, typed cycle repair).
* B2-native-alternative-RAL-image-guard-small-support-expansion-separated-loggirth-repair-full-exact-source-repeat-bijection-addendum-20261227-proof.md (small-support guard expansion, initial connectivity, separated repair blocks, exact postrepair purity and cloud connectivity).
* C7 also developed a subsequent blind parser robust decoder, including small-set guard activation component charge. Here we need a uniform robust bound on ALL guard words, actual final (3,2)-subdivided cloud expansion for every induced smaller shore, and combine them in a degree-one port region; C7 confirmed these extensions distinct. We provide the relevant probabilistic and robustness arguments explicitly.

## 1. Full physical local inventory

Fix a sufficiently large constant positive integer J (chosen below), and an even positive integer L tending to infinity. Three modes indexed j=1,2,3. In mode j create actual private labels:
- 2L core labels Y^c_j, each three internal equality incidences;
- 3L subdivision labels Y^b_j, each two internal equality incidences plus one boundary equality incidence;
- 6L phase occurrence labels X_j, each one equality incidence to a core label, one equality incidence to a subdivision label, plus one source incidence.

Create s=3L distinct actual local boundary port labels P_j per mode, each used just once, in a boundary equality row with a subdivision label. These are genuine local degree-one material occurrences, NOT yet globally identified copies of shared base variables. There are d=3s=9L ports. Each mode has 15L equality rows of three types: 6L (X_j,Y^c_j,g), 6L (X_j,Y^b_j,g), 3L (P_j,Y^b_j,g), with the specified stub multiplicities and distinct external guard pad g on each equality row. All core/subdivision labels have total degree3.

There are 6L source rows, each with one X_j from each of the three modes; every private X occurrence used once. Thus mode-private labels total 3(2+3+6)L=33L, equality rows45L, source rows6L. Now attach C7-type guard reservoir INSIDE THE SAME local region:
- P_e=45L external guard pad labels (each used exactly once on an equality row, plus 2 guard incidences);
- P_i=J P_e internal guard pad labels (each 3 guard incidences);
- P=P_e+P_i, guard pad halfedges D_g=2P_e+3P_i=(90+135J)L;
- R_g=D_g/2=(45+67.5J)L actual guard rows, each two pad slots and one owner slot;
- U=D_g/6=(15+22.5J)L distinct owner labels, each 3 guard incidences.

L even ensures all integers. The local private material count p and row count m are exactly

    p=33L+45(1+J)L+(15+22.5J)L=(93+67.5J)L,
    d=9L,
    m=45L+6L+R_g=(96+67.5J)L=p+d/3.

Every private material has degree3, every port degree1, every row has three incidences. Initially the incidence is allowed to be a multigraph (parallel stubs in a guard row, etc.), later repaired to proper distinct rows. Both shores together have (198+135J)L vertices; maxdegree3, size Theta(L) since J fixed. Port density d/m is a strictly positive fixed constant, NOT tending to zero.

All incidences are sampled as independent typed uniform bijections between halfedge lists and row slots:
- For each of the three equality types of each mode, the appropriate X/P and Y stubs independently assigned to its two typed slots. In particular each X has exactly one core-side and one subdivision-side halfedge, each core Y has3, each subdivision Y has2 internal and1 external, each P has1. All lists here size 6L or3L.
- Assign the distinct external pad equality halfedges by an independent uniform bijection across all 45L equality pad slots.
- For each mode, independent uniform source permutation of its 6L X source stubs.
- Uniform bijection of all D_g mixed pad guard halfedges to the two pad slots of each guard row, independent uniform owner halfedges to owner row slots.
Thus every actual partition matching list size>=3L, and all probabilities below refer to this explicit independent inventory, not a partially deterministic graph.

Every onehot mode vector b=(b_1,b_2,b_3) has the semantic Boolean exact completion

    X_j=P_j=b_j,    Y^c_j=Y^b_j=1-b_j,
    all guard pads=0,    all owners=1.

All actual rows exactly one under this completion, regardless of permutations. Every typed switch below preserves these THREE words, because within the material endpoint list of each typed matching all semantic values agree for every b. This does NOT alone prove these are the only exact words; that is derived after uniform robustness.

## 2. Original random inventory: reservoir and cloud events

We recall/derive the probabilistic events, all simultaneous over words or cuts for the sampled inventory.

### 2a. Small-support guard expansion and initial connectivity

Condition on the owner grouping of guard rows. Construct the actual auxiliary bipartite pad-owner graph H: one edge per actual guard pad slot, joining its pad label to the owner of that row (physical two-incidence path pad--row--owner). Pad degree2 or3, owner degree6, parallel edges retained. For a pad set T let h_T be its total guard halfedge count and Gamma_H(T) its distinct owner neighbors.

There exists a fixed sufficiently small epsilon>0 such that with probability 1-O(L^(-c_0)) (some absolute c_0>0),

    |Gamma_H(T)| > (2/5) h_T    for every nonempty T with h_T<=epsilon D_g.   (1)

Here is the C7 counting argument for exactly these pad degrees. For fixed h, T size a lies between h/3 and h/2. For any fixed owner set of size b<=2h/5, probability all h chosen halfedges land in its 6b slots is at most (6b/D_g)^h by sampling without replacement. Union bound over possible a,b and label sets. For small epsilon, binom(P,a)<= (3eP/h)^(h/2), binom(U,b)<=(eU/(2h/5))^(2h/5) (monotonicity of (eU/t)^t for t<=U), P<=D_g/2, U=D_g/6. Multiplying the slot probability at b<=2h/5 gives [(C)(h/D_g)^(1/10)]^h, with absolute C, and at most (h+1)^2 count-type prefactor. Choose epsilon so C epsilon^(1/10)<1/2. Below sqrt(D_g) the bound sums polynomially small, above sqrt(D_g) exponentially small. The impossible b=0 case contributes zero. All degrees are preserved by the subsequent typed switches.

Also H is connected with high probability. If a connected component had pad halfedge count h<=D_g/2, it would contain exactly h/6 owners. Small h contradicts (1). For epsilon D_g<=h<=D_g/2, let alpha=h/D_g. For any fixed pad set and h/6 owners, probability its selected slots are exactly those owners' slots is 1/binom(D_g,h). Across pad degree types, entropy upper bound on pad label choices is exp[(D_g/2) H_b(alpha)] times polynomial; this is weighted Jensen since every pad has at least2 halfedges. Owner choices <=exp[(D_g/6) H_b(alpha)]. Binomial denominator >=exp[D_g H_b(alpha)]/(D_g+1). Thus a polynomial number of possible count profiles has total probability exp[-Omega(D_g)] on the compact alpha interval. Here H_b denotes natural-log binary entropy. This proves initial guard physical subgraph connected, since every auxiliary edge has its actual guard-row two-edge path. Every other local material/row connects into it through some equality row with pad: graph source rows attach X, all Y and ports have equality incidences, all X have equality incidences. Thus full actual initial local region is connected.

### 2b. All-word large guard activation entropy

For the SAME fixed J (chosen sufficiently large), for the fixed epsilon of (1), there is tau>0 such that with probability 1-exp[-Omega(L)] every guard word with total selected pad halfedges h>=epsilon D_g has at least tau R_g failed actual guard rows. This event is simultaneous over Boolean words, not only exact assignments.

We restate the exact exponent from the C7 mother to verify its present use. Let beta=P_e/P=1/(J+1), d_g=D_g/P=3-beta. For a pad word, selected pad label fractions x_e,x_i give halfedge fraction alpha=(2beta x_e+3(1-beta)x_i)/d_g. Let q be fraction of unselected owners. If at most tau R_g actual guard rows fail, selected guard-pad slot count alpha D_g differs from q R_g by at most2tau R_g. Hence |q-2alpha|<=2tau. For fixed pad/owner words the chosen guard pad slots are uniform among binom(D_g,alpha D_g) choices. At good rows, unselected owner allows two possible pad patterns, selected owner one; allow all four patterns on failed rows. Thus #slot strings with <=tau R_g errors <=2^(qR_g) sum_{b<=tau R_g} binom(R_g,b)4^b. Multiplying by pad/owner choice counts, natural-log entropy exponent relative to P is bounded by

    E = beta H_b(x_e)+(1-beta) H_b(x_i) +(d_g/6) H_b(q)
        +(d_g/2) q ln2 - d_g H_b(alpha)
        +(d_g/2)[H_b(tau)+tau ln4]

up to polynomial profile factors. At tau=0 and q=2alpha≤1, weighted Jensen first gives pad-label entropy <=(d_g/2)H_b(alpha). For 0<alpha<=alpha_0=2^-12, the exact-defect exponent is at most

    d_g[-H_b(alpha)/2 + H_b(2alpha)/6 + alpha ln2]
    <= d_g alpha[-ln(1/alpha)/6 + 1/3+(2/3)ln2] <0.

At alpha∈[alpha_0,1/2], use instead pad-label entropy <=(d_g/3)H_b(alpha)+(beta/3)ln2, giving E<= (d_g/3) F(alpha)+(beta/3)ln2 where

    F(alpha)=-2H_b(alpha)+(1/2)H_b(2alpha)+3alpha ln2.

F(0)=0, F'(alpha)=ln(4alpha(1-2alpha)/(1-alpha)^2)≤0, with strict inequality except isolated alpha=1/3, because (1-alpha)^2-4alpha(1-2alpha)=(1-3alpha)^2. Hence F<0 for alpha>0. Fix J large enough beta ln2 < -F(alpha_0) (d_g>=2), obtaining strict uniform negativity on this compact interval. On alpha>=epsilon, the exact feasible set has compact strict negativity; by continuity of entropy and the perturbed condition |q-2alpha|<=2tau, choose positive fixed tau small enough for uniformly negative exponent on perturbed profiles as well. Polynomial union over counts proves event. This also handles any alpha just above1/2 allowed by the perturbed condition since limits at tau→0 have alpha<=1/2. No independence from later word selection is needed.

### 2c. Original cloud expansion by actual subdivided cubic graph

Ignore boundary port rows and guard pad incidences within a mode's equality graph. Contract each private X and its two internal equality rows to one edge from its core Y to its subdivision Y. The resulting auxiliary graph G_j^sub is a genuine (3,2)-biregular multigraph with 2L core vertices degree3 and 3L subdivision vertices degree2. It is the once-subdivision of a uniform cubic configuration graph on its core labels: the independent typed bijections pair 6L core stubs uniformly to 6L subdivision stubs, and grouping the latter in fixed pairs induces a uniform pairing of core stubs. Loops/parallel core edges allowed initially and remain actual distinct paths.

Use the independently audited elementary cubic configuration expansion bound, briefly recalled: for fixed core shore size a<=n_c/2, having <=gamma a crossing edges requires at least ceil((3-gamma)a/2) disjoint internal specified pairs among 3a stubs. Endpoint/pair counting against uniform pairing probability gives union bound over shores [C(a/n_c)^((1-gamma)/2)]^a for gamma<=1/2 and small relative a. Split below/above sqrt(n_c) to obtain polynomially small failure. For a/n_c∈[eta,1/2], exact crossing-count pairing probability

    binom(3a,k)binom(3(n_c-a),k) k!
      (3a-k-1)!! (3(n_c-a)-k-1)!! / (3n_c-1)!!

times binom(n_c,a) has continuous normalized entropy exponent (uniform O(log n_c) factorial error), at k=0 equals -H_b(a/n_c)/2. Compact continuity permits a fixed small gamma>0 giving negative exponent for all k<=gamma a in this range. Choose gamma<=1/2. Thus each original core cubic configuration expands by gamma with probability 1-O(L^(-c_1)), independently sufficient to union over the THREE modes.

The corresponding once-subdivision G_j^sub has edge expansion at least gamma_0=(4/gamma+1/2)^(-1). Indeed for any shore S in the subdivided graph, let T be its included core labels. If |T|<=n_c/2, every original core cut edge contributes at least one subdivision cut edge, so |delta_sub(S)|>=gamma|T|. Among included subdivision labels, those adjacent to any included core label are at most3|T|; all remaining included subdivision labels have both neighbors outside, each contributes two cut edges. Therefore |S|<=4|T|+|delta_sub(S)|/2 <=(4/gamma+1/2)|delta_sub(S)|. If core T is bigger, apply same reasoning to complement S. This proof counts multiplicities correctly (including a core loop's two distinct subdivided incidences). In particular all original clouds connected. gamma_0<=1/2, fixed.

## 3. Separated actual log-girth repair, preserving local type counts and connectivity

Choose a sufficiently large fixed integer R (depending only on gamma_0, see §§4-5). For explicit asymptotics set even g=2 floor((log_2 L)/64), so g grows logarithmically, is eventually >=6, and 2^(4g)=o(L). Define short cycles as actual incidence cycles of length<g, including length2 parallel-incidence cycles. All sampling lists size>=3L; all physical vertices degree<=3.

Lazy exposure of a simple cycle along a non-backtracking walk, conditioning on earlier exposed matching endpoints, shows the probability that its last unexposed matching endpoint closes at the specified start is at most3/(3L-g). Enumerate physical starts and degree3 departure/continuation choices. Thus expected #short cycles O((p+d+m) 2^g/L)=O(2^g), and with probability 1-o(1) (indeed failure can be made polynomially small by Markov with a small extra power of L) C_0<=O(2^g L^(1/32)) short cycles. This uses the actual independently permuted typed lists of §1. The exponent choices satisfy g C_0 2^g=o(L).

As in C7 separated repair, w.h.p any two distinct original short cycles at distance >4R+10. Explore actual incidence BFS ball of radius g+4R+12 from any vertex, querying at most K_0=O(2^(g+4R)) random matching endpoints. Conditional probability each new query hits an already discovered physical vertex <=O(K_0/(3L-K_0)), counting at most3 stubs of a vertex in any list. Probability of two distinct collision queries <=O(K_0^4/L^2), by union bound over query pairs and conditional product. Two distinct cycles at distance<=4R+10 would lie in one such ball, whose connected subgraph with two cycles gives at least two collision edges (including overlapping cycles). Union over Theta(L) vertices gives O(2^(4g+16R)/L)=o(1), polynomially small for fixed R. Boundary ports degree1 only decrease BFS counts.

On these observed good events, choose one target incidence edge of each original short cycle. For each target choose a distinct donor edge in the SAME typed matching list with both endpoints at original distance >=g+4R+12 from all original short cycle vertices and all previously chosen donor endpoints. Excluded edges O((gC_0+C_0)2^(g+4R))=o(L), donors exist. Each block is the set of all vertices of its original short cycle plus its two donor endpoints. Different blocks have original distance >4R+10. Switch inside each block its target incidence (a,r) and donor (a',r') into (a,r'),(a',r), in any fixed order.

Before a switch, its donor endpoints remain current distance>=g from its target cycle: any short path using an earlier new edge would first have to reach a different earlier block along an original untouched segment of length>=g, impossible; a path with no earlier new edge is already ruled out by original distance. More explicitly the donor was chosen far from every original short cycle and every other donor (later donors also exclude earlier ones). The donor lies on no current short cycle inductively. The switch destroys the chosen target short cycle and creates none: a possible cycle using one new edge only supplies an old short path between formerly distant endpoint pairs; one using both either also joins formerly distant pairs by an old short path or contains a donor endpoint alternate path of length>=g-1 (otherwise donor had a short cycle). All other original target cycles remain undisturbed because their blocks are disjoint. Hence all short cycles eliminated with at most C_0 switches, actual final girth>=g and all rows proper distinct (no length2, no length4). Typed incidence degrees and semantic exact completions preserved. At most2C_0=o(L) actual row lists changed, counted with multiplicity.

Connectivity of full local incidence graph is preserved EVEN with degree-one ports: each target edge lies on a cycle disjoint from donor. If donor is nonbridge, deleting donor keeps connected, target still on its cycle, deleting target keeps connected. If donor is bridge, deleting it splits into precisely two components, target cycle lies wholly in one component, deleting target keeps that component connected, and the two new crossed edges include an edge reconnecting the two old donor components (target endpoints in one, donor endpoints on opposite sides). Thus every switch keeps connected. No reliance on cubic no-bridge property that would be false for degree-one ports.

Also every distinct pair of blocks has final distance >4R+10: new edges lie wholly inside one block; any path from one block to another must include an original-edge segment between two distinct blocks, length exceeding 4R+10 by original separation. This remains true even when passing through additional blocks. Polynomial procedure: degree3 bounded walk enumeration of cycles length<g, verify cycle separation/count and connectivity, choose donors by lists and perform switches, verify properness/degree/girth/connectedness. If an observed precondition fails use an abort; probability polynomially small in L on all these bounds. Probabilistic expansion events need not be efficiently checked to establish the distributional theorem. No claim that every repair of random inventory preserves robustness; the separated choices here are essential.

## 4. Uniform actual final guard activation bound, all Boolean words

Now fix a repaired local region satisfying the good original and repair events. Denote final guard auxiliary graph H'. Take ANY binary local word; let T_all be its selected guard pad set, total selected pad guard halfedges h, actual failed guard row count Q_g. We prove

    h <= C_g Q_g,     C_g=max(30,4/tau).                         (2)

If h>=epsilon D_g, the same material word in original inventory has at least tau R_g failed guards by §2b. At most2C_0=o(R_g) physical rows changed; hence Q_g>=tau R_g/2 for large L. Since h<=D_g=2R_g, (2) follows. If h=0 trivial. Otherwise h<epsilon D_g.

Split the graph on selected pad labels, all their actual final guard edges, and their incident owners into connected components. For one pad subset T let h_T be its halfedge count, a its #selected pad labels, o its #neighbor owners, r its #distinct actual touched guard rows. Actual selected physical subgraph is connected via pad--row--owner paths; it has a+o+r<=h_T/2+h_T+h_T=(5/2)h_T vertices and exactly h_T+r edges (one pad-row incidence for each selected halfedge, one row-owner incidence for each touched row). This remains true if a touched row contains two selected pads, because the row and owner edge counted only once. If a neighboring owner has all its three guard rows exact, then it is unselected and has exactly three selected pad halfedge incidences (one in each row). Assign to this component all failed actual guard rows whose owner belongs to it, count Q_T. Distinct selected components have disjoint owner labels and hence disjoint row ownership, with sum_T Q_T<=Q_g. Every touched bad owner contributes at least one such failed row. Therefore

    o=|Gamma_H'(T)| <= h_T/3+Q_T.                                 (3)

The original small-support expansion §2a applies to the SAME pad label subset T (typed degrees unchanged), since h_T<=h<epsilon D_g. Count b actual switch blocks that affect an auxiliary guard adjacency from T. A pad-slot switch changes at most two auxiliary edges, an owner-slot switch at most four, other switches none; thus

    |Gamma_H(T)|-|Gamma_H'(T)| <= 4b.

We can restrict b to switches making an actual change to a T adjacency. Every counted block has a representative selected pad in T at final distance at most2 from the block: if pad slot itself switched, pad is a block endpoint; if owner slot switched, the T pad on an affected row is still adjacent to that row. Other blocks cannot alter that row's unaffected incidences due separation, so the representative is indeed in the FINAL selected component. Pairwise representatives in different blocks have final distance >4R+6.

For b>=2, each representative can follow a simple path INSIDE its connected selected physical component to another representative, giving at least R+1 component vertices in its radius-R ball. These balls disjoint (distance>2R), so b(R+1)<=(5/2)h_T. Choose R>=600, giving 4b<=10 h_T/(R+1)<h_T/30. For b=1 with h_T>=120, loss<=4<=h_T/30. For b=0 loss zero. In these cases (1) and (3) imply o> (2/5-1/30)h_T=11h_T/30, hence Q_T>h_T/30.

The remaining case b=1, h_T<120 (fixed small size) is crucial for arbitrary dirty words rather than exact-only purity. For large L its connected actual selected physical subgraph has <=300 vertices, smaller than the final girth g, hence is a TREE. Count physical edges=vertices-1: h_T+r=a+o+r-1, so o=h_T-a+1>=h_T/2+1. By (3), Q_T>=h_T/6+1. This correctly handles short selected components without assuming exactness or a cycle. All cases give h_T<=30Q_T. Summing actual components proves (2) for the small support case.

Furthermore guard Hamming distance to the canonical guard completion (pads0, owners1) is bounded by

    #selected pads + #unselected owners <= h/2 + h/3 + Q_g
                                      <= (5 C_g/6+1) Q_g.        (4)

Indeed pad degree>=2, and any unselected owner whose three guard rows exact has exactly3 selected incidences (regardless of whether originally touched); unselected bad owners pay distinct failed rows. This is a genuine uniform all-word nonlinear guard correction estimate. It strengthens exact zero-pad purity and the initial large-activation fixed-gap statement; its postrepair proof uses actual component tree counts and separated block charges.

## 5. Uniform actual final cloud expansion (not merely exact connectivity)

Each final internal equality graph of a mode still contracts to a (3,2)-biregular graph G_j^sub' on the SAME core/subdivision Y labels, with its actual private X and equality-row paths of four incidence edges. Types preserved. We prove this final contracted graph has edge expansion >=gamma_1=gamma_0/2, for every cut, for sufficiently large L.

Take a vertex subset S of size<=half the Y labels in this mode; split its induced connected components T IN THE FINAL contracted graph. They have no edges between them, so cut counts add. It suffices prove |delta_final(T)|>=gamma_1|T| for each nonempty connected T of size a. Original cut |delta_old(T)|>=gamma_0 a by §2c on the SAME label set. An internal equality switch can modify at most two contracted edges (those of the actual at-most-two changed X paths); port equality switches, guard/source switches do not modify internal contracted edges. Charge each lost original crossing edge (no longer crossing in final) to a block altering that edge path. Different blocks cannot alter two incidences of the same original length4 internal path, since their vertices are separated by >4R+10 originally. Hence if b charged blocks, lost original crossings <=2b.

Every charged block has a Y vertex of T at final physical distance <=4 from it. To see this, choose original T endpoint of an old crossing path. If that Y's own incidence changed, it is a block endpoint. If its adjacent X incidence at the equality row changed, the unchanged Y-row incidence still places Y next to that block row. If instead a changed incidence is on the opposite end of the X path, the original T-side Y-row-X path stays untouched, placing that Y at distance at most3 from a changed X or row. No other block can alter these unaffected incidences due original separation. This does NOT assume the final changed edge still lies in T, only that its T Y label remains and that T's internal final induced graph is connected. The actual PHYSICAL induced component formed by all Y labels T and their INTERNAL contracted edges' X and two equality-row vertices has <=a+3*(3a/2)=(11/2)a vertices and is connected (by choice of T). Representatives from distinct blocks are pairwise final distance >4R+2. If b>=2, disjoint radius-R path prefixes in this component imply b(R+1)<=(11/2)a. Choose R large enough additionally 11/(R+1)<=gamma_0/2. Then lost cut edges<=2b<=gamma_0 a/2. If b=0, no loss. If b=1 and a>=4/gamma_0, loss<=2<=gamma_0 a/2.

For the remaining small a<4/gamma_0 (fixed bound), final induced contracted connected component is acyclic for large L: every contracted cycle of length k (including two parallel edges) lifts to an actual simple incidence cycle of length4k along distinct private X paths and equality rows, so a cycle in T of length<=a contradicts g>4a. Thus T is a tree. Write c its number of core Y labels and u its number of subdivision Y labels. If a>=2, every included subdivision label has at least one included core neighbor, and core degree3 gives u<=3c, hence c>=a/4. Degree sum across this connected tree gives

    |delta_final(T)|=3c+2u-2(a-1)=c+2>=a/4.

Singleton core/subdivision counts3 or2 likewise >=a/4. Since gamma_0<=1/2, this is >=gamma_1 a. Thus uniform cut bound holds in every case. Sum over induced components, and use complement for larger shores. In particular final contracted clouds are connected, with actual verified constant expansion on the distributional good event. This extends C7 separated cloud connectivity to all final cuts (the small-tree case uses actual degree-2 vertices alternating with degree3 vertices, not false cubic regularity).

## 6. Actual uniform nonlinear local majority retraction and true projected loss

Take ANY actual binary local word X, Q_R=Q_g+Q_eq+Q_src, with true failed physical row counts in the three disjoint row groups. Replace each Y bit conceptually by its complement Y'=1-Y. In an internal or boundary equality row, a discrepancy between its occurrence phase (X_j or P_j) and Y' requires a failed equality row OR its unique external guard pad bit1. Thus total number Xi of these actual row discrepancies satisfies

    Xi <= Q_eq + #selected external pads <= Q_eq + C_g Q_g.        (5)

For each mode choose b_j a majority of all its core+subdivision Y' labels (tie fixed deterministically), let A_j its minority count. On every contracted edge connecting opposite Y' bits, at least one of its two private X-to-Y equality comparisons disagrees. By the final expansion gamma_1 of §5,

    sum_j A_j <= Xi/gamma_1.

Count private X wrong relative b_j: if adjacent to some minority Y' label, at most3 per such Y (internal degree<=3); otherwise both Y' endpoints are b_j, so wrong X incurs a discrepancy. Bound <=3 A_j + Xi_internal,j. Count ports P wrong relative b_j: at most one per minority subdivision Y plus one per own discrepancy when Y' majority, bound <=A_j+Xi_boundary,j. Summing BOTH kinds of phase labels, each actual counted once, gives

    X_wrong + P_wrong <= C_eq Xi,   C_eq=1+4/gamma_1.             (6)

These are actual occurrences, not inferred shared label counts. Also Y' Hamming to unanimous b mode is exactly sum A_j.

Let I_bad=1[b_1+b_2+b_3 !=1]. The 6L source rows, one occurrence from each mode, would ALL fail under unanimous majority phases when I_bad=1. Each changed actual private X affects exactly one source row. Hence

    6L I_bad <= Q_src + X_wrong <= Q_src+C_eq Xi.                 (7)

This proves uniform robust port and mode-type rounding.

For ANY bank of projected triples each consisting of one actual port from each of the three modes, with nonnegative weights lambda covering each actual port exactly1, total weight is d/3=s=3L. Under unanimous b, weighted virtual failure equals s I_bad, since all such triples have the same mode sum. Restoring the actual original ports changes weighted failure by at most P_wrong (incident total weight1). Thus the actual all-word inequality

    Q_V(X) <= s I_bad+P_wrong
            <= (1/2) Q_src+(3/2) C_eq Xi
            <= (1/2)Q_src+(3/2)C_eq(Q_eq+C_g Q_g).              (8)

This is true Boolean nonlinear local-to-virtual projected triple charge with fixed constant independent of L, on the good highgirth region. It does not posit any affine projected triple row-space witnesses.

Indeed there is a stronger actual nonlinear Hamming retraction to a true local Boolean EXACT word. Guard completion allpads0 owners1 changes at most (5C_g/6+1)Q_g by (4). Replace Y' by its mode majority b and X/ports by b, changing <=(1/gamma_1+C_eq)Xi material bits by (5)-(6). If I_bad=0, resulting semantic unanimous mode is exact everywhere. If I_bad=1, choose any deterministic onehot mode vector b' and update mode materials accordingly; all three modes combined have 3(2+3+6+3)L=42L material coordinates (excluding guard), so extra Hamming <=42L I_bad <=7(Q_src+C_eq Xi) by (7). All output actual rows exactly one by the typed completeness observation of §1, verified directly. Therefore

    dist_H(X, output exact local word)
        <= (5C_g/6+1)Q_g + (1/gamma_1+8C_eq)(Q_eq+C_g Q_g)
                                     +7 Q_src
        = O(Q_R),                                                 (9)

with fixed explicit constant on this family. No hidden original exact word; the algorithm uses typed local labels, simple majority and deterministic choice between the three modes. This holds for ALL words, including exact and nonlegal ones, not just pure or selected-support samples. It is a genuine nonlinear physical Boolean retraction (not a linear section).

In particular Q_R=0 forces all guard pads0, owners1, Y' unanimous per mode, all X and P coincide with their b_j, and b onehot. Conversely the three semantic completions always exact. So the actual Boolean exact set of repaired local region is PRECISELY the three mode completions. Every cross-mode triple truly necessary on ALL Boolean exact region words. The selected-port count in each exact word is s=d/3; selected private count is 16L+U=(31+22.5J)L=p/3 by direct inventory count, consistent with incidence sum. This is a dense-port region, so earlier bounded-port highgirth legal-gap obstruction does not apply asymptotically.

## 7. Highgirth private kernel and at least 2/3-o(1) NON-AFFINE triple weight

Here is the strict limitation of any direct real/integer row-multiplier route on the SAME positive region, not just a comparison to another construction.

Let C=[C_P C_B] be its actual local row incidence matrix (columns private materials first, d port columns last). Let kappa=dim_R ker C_P. We prove a private-kernel bound directly for this irregular degree-one boundary, with no artificial cubic global completion. Let t=floor((g-2)/4), so incidence ball of radius 2t about any private material is a tree (4t+1<g). For any x in ker C_P, extend by zero on all ports. Every actual row sum of this extended real vector is zero. At a row reached outward from a private material of value a, the sum of the other two child material values (one or both may be a zero port) is -a. Their squared sum is >=a^2/2. The root private material has three distinct outgoing rows, so first outward material level squared mass >=(3/2)x_root^2. At any subsequent level, each nonroot private material has two outgoing rows, giving next squared mass at least its own squared value summed; degree-one ports contribute zero and have no outgoing rows. All outward branches/collisions are disjoint within the actual tree ball. Thus for any private root v,

    ||x||_2^2 >= (1+(3/2)t) x_v^2.

Let Pi be Euclidean orthogonal projector onto ker C_P in private coordinates. Take x=Pi e_v, its root value Pi_vv, squared norm Pi_vv. Hence either zero leverage or Pi_vv<=1/(1+(3/2)t). Sum actual private leverage scores (trace rank):

    kappa <= p/(1+(3/2)t)=O(p/g)=o(s)                            (10)

since p/s fixed and g→∞. This BFS argument needs only genuine private degree3, port-zero extension and actual highgirth; it is independent of guard semantics. In particular it does not incorrectly apply a square regular spectral bound to a region with degree-one ports.

The actual nonempty real affine chart C_P y+C_B a=1 has p+d variables and m=p+d/3 equations. Its homogeneous kernel dimension >=p+d-m=2d/3. Restrict the coordinate projection to port coordinates: private-only kernel of that map has dimension kappa. Therefore the real projected affine port chart has dimension >=2d/3-kappa, and its annihilator normal space A in R^d has dimension

    r=dim A <= d/3+kappa = s+kappa.                              (11)

An asserted linear identity sum_{p∈F} a_p=1 valid on every real exact region solution means 1_F∈A (constant then1, since the Boolean set nonempty). Conversely if it is valid on every INTEGER exact region solution, it is valid on the entire real affine chart: choose one known integer solution; the integer kernel spans the real rational kernel by rational elimination and clearing denominators of a rational nullspace basis. Thus real and integer universal projected linear identities coincide; there is no extra nonlinear integrality assumption hidden in (11).

There are s^3 proper cross-mode triples F, all truly necessary on Boolean exact local words by §6. Let alpha be the fraction whose indicator normal 1_F belongs to A (real/integer affine necessary as well). If alpha=0 the desired bound trivial. By averaging over fixed pairs of ports from modes 2 and 3, there exists one such pair for which at least alpha s distinct mode-1 ports yield triples with normals in A. Differences of these normals yield at least alpha s-1 independent coordinate differences supported SOLELY on mode1; use one of the available ports as fixed reference. Independently fixing other-two-mode pairs yields the same lower count of independent differences in mode2 and mode3. The three supports are disjoint, so dimensions add. Hence

    r >= 3(alpha s-1),    alpha <= (s+kappa+3)/(3s)=1/3+o(1).

This holds even when the three fixed-pair choices are unrelated, because their difference subspaces lie in disjoint actual mode port coordinates. Rounding integral counts only strengthens inequality. Choose the concrete dense fractional port cover assigning weight

    lambda_F = 1/s^2   to EVERY cross-mode triple F.

Each actual port is contained in s^2 such triples, so coverage exactly1 and total weight s=d/3. All triples true Boolean onehot, but at least (2/3-o(1)) of this TOTAL WEIGHT has normal outside A. Hence those projected triples admit NO real or integer affine identity witness C_B^T w=1_F,C_P^T w=0 (with row combination constant1). Yet full weighted virtual failure obeys uniform constant (8) and all words admit uniform Boolean retraction (9). This is a strict nonlinear-vs-affine-method separation on one actual high-girth dense-port region family, not merely a sparse-port impossibility. For any remaining affine triples, the previous direct highgirth real multiplier mass lower may apply; here most do not even belong to the affine row span.

Important scope: the local graph has ports of degree1. It is not by itself a square cubic raw instance, and its Boolean retraction uses its actual typed construction parsing, not available generically on arbitrary raw graphs. The nonlinear graph/majority map need not preserve arbitrary mixed real profiles. We have not asserted a generic small-region decomposition or a solver for all promised B2 instances. A subsequent separate proof would be required to identify/glue external ports into a full connected cubic highgirth family and prove its fixedgap promise and actual recognition or solving. No NP inclusion result. No raw data run or empirical asymptotic claim.
