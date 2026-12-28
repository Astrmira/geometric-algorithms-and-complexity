# Randomized highgirth cubic gap compiler from dense-port nonlinear coherent clause regions

NAV, 2026-12-28. Compose the audited local highgirth three-mode region from the preceding proof with an arbitrary connected proper square cubic base exact-one instance. Each base ROW owns one large coherent region with three local Boolean modes, each original base material owns a shared fiber of degree-three labels. The construction preserves exact YES, preserves a constant physical all-word gap on fixedgap NO (including legal parity NO), has a full exact-word bijection on the uniform good event, and admits target-free canonicalization from any supplied word to a legal physical word of actual defect O(original failed rows). All new short cycles are repaired ONLY by external same-source-incidence switches: local region matrices and their Boolean-only nonlinear robustness remain intact. The standard source feasibility/optimization problem is NOT solved. This is a distinct typed gap image from the earlier C7 cloud-per-variable compiler, now using dense-port clause-region nonlinear retractions; no claim of blind raw region recognition or generic B2 solver. No raw run.

Local mother: B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md (37,320B; independent Graph audit §§3–7 PASS, donor distance clarification below; root/C7 checking original event/count sections). Credit C7 alternative RAL reservoir and separated repair mothers. This composition uses the EXACT local theorem premises and constants, not any guessed affine rank or true target.

## 1. Typed physical inventory from the actual base rows

Let the base be any connected proper square cubic positive ternary inventory: k actual material labels v, k actual rows r, each row three distinct labels, each label occurs exactly3 times in distinct rows. Its source incidence graph connected; no source girth assumption. For every actual row fix an arbitrary deterministic ordering of its three actual labels (defines the three modes of that local region). Each original incidence is an actual (row,material) pair, retained in the construction. Base exact word means Boolean exactly-one on every actual row. Either use an all-word NO gap beta>0 (every Boolean word has >=beta k failed exact-one rows) or the original legal parity NO gap eps>0 (every word of weight<=k/3 has >=eps k even-count rows); §4 covers both separately.

Choose constant J and all other fixed local constants of the mother. Let L be an even integer of polynomial magnitude in k, chosen below. For each actual base row r independently generate/repair one local region R_r with three modes, s=3L degree-one local ports in each mode (d=3s=9L total), private material count p=(93+67.5J)L and actual row count m=(96+67.5J)L=p+s. Its private labels all degree3 and ownership disjoint across rows. Its local connectedness and incidence girth g=2 floor((log_2 L)/64) are guaranteed by observed repair completion; original good events additionally give uniform nonlinear local Boolean retraction with absolute fixed coefficient C_R, and exactly three semantic mode words, as in mother. Explicitly one may take

    A = 1/gamma_1 + 8 C_eq,
    C_R = max(7, A, (5 C_g/6+1)+A C_g),

from actual local Hamming retraction (9), where C_g,C_eq,gamma_1 are uniform constants depending only on fixed local distribution, not L,k. Corrected local word is found by typed guard correction, majority modes and if necessary choosing a deterministic onehot vector; checks every actual local row. Its exact local word selects exactly p/3 private labels and s=d/3 ports. p is divisible3 since L even.

For each ACTUAL base material v create s distinct shared global labels a_{v,i}, i=1,...,s. Delete the degree-one local port NAMES (not their row slots): for each of the three actual incidences of v in distinct base rows r, match that row's corresponding mode's s port slots by an independent uniform bijection to the s labels a_{v,i}. In the physical raw graph each such shared material now occurs once per each of its three base incidence matching lists, hence degree exactly3. Within a base row the three modes correspond to distinct base materials, and within a mode every shared fiber label appears once, so no two ports of one region are identified to a same global label. All private labels retained, still degree3.

Full actual row/material counts:

    #rows = k m,
    #materials = k p + k s = k m = N.

No new row added in the external gluing. In each region every physical port row contains one shared label and its two old private labels (subdivision Y and external guard pad), distinct types; all other rows private. Thus actual rows remain proper distinct even before global short-cycle repair: within a good local region full local rows proper distinct, private IDs unchanged and port-slot substitution injective within region; across regions disjoint private labels (each row has at least two private labels), so no identical triples. Full incidence graph connected: each local region with its degree-one ports removed is connected on its row/private vertices (a degree-one leaf never an intermediate path vertex); every shared a_{v,i} joins the three distinct incident base regions, so actual base connectivity induces full connectivity. These facts hold for arbitrary chosen external bijections, not just random good events.

For every exact base Boolean word b, set all a_{v,i}=b_v, and in each local region choose its semantic exact onehot mode vector according to the three actual incident base bits. All actual row sums exactly1, regardless of both internal and external permutations. Actual full cubic incidence gives selected weight W=N/3 by counting incidences. All switches below preserve these completions. This completeness does not require the unobserved local expansion events, only successful typed inventory/repair.

## 2. External-only highgirth repair and polynomial success

### 2a. Simultaneous local good regions, polynomial sizes

The local mother gives, with fixed constants J,R, polynomially small failure probability O(L^-rho) for some fixed rho>0: reservoir small-support expansion, connectivity and large-activation entropy, cubic cloud expansion, cycle count cap and separation. Entropy failures exponential are stronger. The local observed repair may abort if cycle/count/connectivity precondition fails; same good event implies no abort. Choose an integer A sufficiently large, say A>max(2,2/rho), and L=2 ceil(k^A/2). By union bound all k independently sampled local regions are good with probability 1-o(1). Independence not needed for union bound but available. All local region sizes Theta(L); N=Theta(k L) polynomial in base k with fixed exponent A+1. The local incidence girth g is positive constant times log L for large L, and therefore positive constant times log N. We may use exactly this g as global target. Arbitrarily small bounded k can be dealt with by fixed finite decision or a separate wrapper; asymptotic reduction suffices.

For the local separated donor proof, the distance assertion is from DONOR endpoint toward its target: before a path could use an earlier new edge, it must first reach another earlier block from donor by an original segment of length at least g+4R+12 by donor exclusion. Earlier target cycles themselves need only be separated by >4R+10. Graph independent audit of local §3 clarified this direction; all local robustness proofs use only final block separation. No dependence on global external switches in any local event.

### 2b. Count only cycles involving external random incidence

Condition on all actual successfully repaired internal local region graphs; they are now fixed. Only external matching lists (one per actual source incidence) are sampled independently uniformly, each of size s=3L. No cycle of length<g wholly inside the private/row subgraph of one region exists, by its local girth. There are no private edges connecting regions. Hence EVERY short global cycle uses an external random incidence.

The ordinary last-exposure cycle count works conditional on the deterministic internal graphs, without assuming fresh randomness of their rows. For each short simple cycle, choose start/orientation so its closing incidence is one of its external random incidences. Enumerate all physical starts and non-backtracking edge/stub choices of length j<g, ≤2N·3·2^(j-1). Traverse the prefix using deterministic known region edges or lazy queries in external lists. If it is a simple cycle prefix and its closing incidence is random, that final matching assignment has not already been exposed by the prefix: a query exposing that edge would have traversed it and repeated its appropriate endpoint/start prematurely. Conditional on all earlier queries the remaining matching list is uniform, and the closing endpoint must hit one of at most3 stubs of the specified start vertex, probability <=3/(s-j) (actually at most one in a given type list). Prefixes not meeting these conditions contribute no successful oriented simple cycle. Count all possible closing-external orientations, overcount cycles safely. Thus

    E[#short global cycles | fixed local regions] <= O(N 2^g/s)
                                                 = O(k 2^g).

With probability 1-O(L^-1/32), number C_ext<=C k 2^g L^(1/32) <= C k L^(1/16), by Markov and 2^g<=L^(1/32). Fixed C covers ratio m/s. At our A, g C_ext + 2^g=o(L)=o(s). This estimate is uniform in the fixed local graphs; no hidden independent local-edge resampling.

### 2c. External switches alone

While any short global cycle remains, choose one ACTUAL EXTERNAL incidence e=(shared material v_i, port row) on it; it exists even if the cycle traverses multiple region boundaries, since internal private/row subgraphs unchanged and have girth>=g. Its typing is the particular actual incidence (r,v) of the base graph. Choose donor f in the SAME matching list, such that BOTH current donor endpoints have graph distance>=g from BOTH endpoints of e, and f lies on no current short cycle. By degree3, distance exclusion removes O(2^g) edges of any list, and at most O(g C_ext) edges lie on current short cycles. These total o(s), so a donor exists at every step. The standard two-edge switch e=(a,r_1), f=(a',r_2) -> (a,r_2),(a',r_1) permutes only two endpoints in the same actual incidence list. It destroys the chosen short cycle and creates none: with one new edge a putative short cycle gives an old path between previously distant pairs; with both new edges it either does the same or uses an alternate donor endpoint path of length>=g-1 because f was on no short cycle. This argument is for actual physical incidence cycles and allows arbitrary original multi-region paths. Thus at most C_ext switches eliminate all cycles <g. All lengths/log bounds explicit.

Every switch preserves:
- each shared label's one incidence in each of its same three base regions, and distinct shared labels within a mode;
- the entire private graph, guard graph and equality cloud graph of EVERY local region;
- when shared variables are SPLIT back into independent degree-one local port occurrences at those exact row slots, the same actual repaired region matrix, up to mere occurrence-variable naming;
- all true local retraction constants and exact-three-mode class on that split region, and every repeated exact source witness (both switched shared labels of same base type have same bit in repeat word);
- physical cubic degree, local proper/distinct rows, and global connectedness by the base incidence argument of §1, regardless of whether any external edges were bridges.

No separation of GLOBAL external switches is necessary because they do not change any structurally analyzed local matrix. This is not an unsupported use of the local guard robustness after generic internal repair. Final native physical graph connected, simple/linear (g>=6) and girth>=g, hence true Berge-girth Omega(log N). Each matching bijection can be sampled polynomially, all short cycles listed by actual bounded-degree walks length<g, donors found by scan, and all final graph properties checked. Abort wrapper: if observed local or external cycle-count/separation precondition fails, declare an abort (a reduction+solver wrapper can accept on abort; NO abort probability o(1)). On unobserved good event complement there may be a bad distributional output, probability o(1) for each fixed base. This is the explicit randomized promise reduction scope, not deterministic certification of all samples.

## 3. Exact-target bijection and actual arbitrary-word robust source decoding

Work on the simultaneous local good event and successful external repair. Take ANY full actual binary physical word X, not necessarily legal. Let Q be its #actual failed onehot physical rows. Restrict X to region r by splitting each shared label into its distinct local occurrence slots, retaining actual bit value at each slot. This is a legitimate local binary word X_r on the exact repaired LOCAL region (same matrix on its own port occurrence coordinates). Its Q_r is exactly the actual failures among that region's owned physical rows, so sum_r Q_r=Q.

Apply local theorem retraction to each X_r, obtaining actual onehot mode vector b_{r,j} and exact local semantic completion Y_r, with local Hamming changes H_r<=C_R Q_r. Let E be TOTAL number of OLD port-occurrence bits in X_r disagreeing with that exact local mode completion, across all actual regions and their ports. These count separate incidences even when tied to same global shared label, and E<=sum H_r<=C_R Q. No hidden assignment across regions is required for this operation; we temporarily allow distinct meanings for the same shared port's separate occurrences.

For each actual base material v, its three base incidence modes give three Boolean bits b_{r,v}. Let a_v be their majority, and h_v=#incident mode bits differing from a_v∈{0,1}. The three actual port assignments in the regions tied to any one physical shared label a_{v,i} all had the SAME old bit X(a_{v,i}), before their separate local retractions. Of the three chosen local mode bits, ANY common bit incurs at least h_v disagreements. Bijection matching across each incidence list ensures this applies once at each i=1,...,s, independent of actual permutations/switches. Therefore

    s H <= E <= C_R Q,       H=sum_v h_v.                        (1)

The base majority assignment a satisfies all but at most H original base rows: each old local onehot mode vector b_r is an exact assignment of that row's three incidence bits, and it can cease onehot after replacing by common a only if at least one actual incidence changed. There are precisely H changed base incidences, so the actual #bad base rows <=H. This is target-free robust SOURCE decoding from any supplied physical near word, with correct distinct incidence charge (no factor from degree overlap needed). If base all-word NO gap beta k, then H>=beta k. Consequently every full actual physical Boolean word obeys

    Q >= beta k s / C_R = (beta s/(m C_R)) N.                    (2)

Since s/m=3/(96+67.5J) fixed positive, a true constant physical all-word gap. No assumption of parity/legality or chart repetition for that lower.

In particular if Q=0, every local row exact; local theorem's exact three-mode classification forces each region's actual private and port bits already its semantic mode completion. Then E=0, H=0, all mode bits on each base variable consistent, and each actual shared label has that base bit (even one occurrence suffices). Thus a true base exact Boolean word; conversely §1 repeat completion. Local mode words fully determined with no free split/private options, so there is a genuine ONE-TO-ONE correspondence of exact Boolean words, on this typed good event. No all-integer or GF2 kernel repetition assertion.

## 4. Exact canonical physical reduced objective, legalization, second gap form

The same retraction yields an actual canonical physical family and a target-free near correction. For ANY common source bits a_v and local onehot mode vectors b_r (not necessarily consistent), set all actual shared labels in fiber v to a_v, all private labels of each region to its semantic completion for b_r. Then all non-boundary rows (internal equality, local source, guard) are EXACT, and every boundary equality row of incidence (r,v) is

    (actual shared bit a_v, actual subdivision-Y bit 1-b_{r,v},
     its actual external guard pad bit0),

with count 1+a_v-b_{r,v}. Each incidence has s distinct boundary rows and actual private owners. Thus this true canonical physical word has exact defects

    Q_can = D_can = s sum_{r,v∈r} |a_v-b_{r,v}|,                (3)

where D is the number of even-count rows (only zero/two failures arise; no count3). Selected physical weight is exactly

    W_can = k p/3 + s |a|,

since each local semantic mode chooses p/3 private labels regardless of b, and shared material fiber bits all equal. So if |a|<=floor(k/3), physical W_can<=N/3 and the word is legal. This exact count does not depend on the external matching permutation. Conversely for fixed a, independent choice of each b_r nearest onehot triple attains minimum local incidence disagreement

    min_{b_r onehot} sum_{v∈r}|a_v-b_{r,v}| = |t_r(a)-1|,

where t_r(a) is the actual original source row count. (For t=0 add one bit, t≥1 keep one selected and remove t-1.) Therefore the exact minimum D in the canonical legal family is

    s · min_{a∈{0,1}^k, |a|<=floor(k/3)} sum_r |t_r(a)-1|.       (4)

This is an exact reduced optimization identity for the specified feasible family, not for arbitrary full physical words. In particular it can encode the original hard source optimization. It is not a polynomial algorithm to minimize globally over source assignments.

For the given arbitrary physical input X in §3, using its actual local modes b_r and majority a gives boundary D_can=sH<=E. Its weight may be above legal threshold, but canonicalizing a needs only a small, explicitly chargeable source trim; it is not a hidden expensive physical projection. Since sum of local mode incidence bits is k (one per base row), and for each variable

    |3 a_v - sum_{r∋v} b_{r,v}| = h_v,

we have 3|a|-k<=H. Let ell=max(0, |a|-floor(k/3)), the number of source true bits to delete. If k divisible3, 3ell<=H. In general with ell>0, 3ell<=H+(k mod3)<=H+2. But H=0 would imply k=3|a|, k divisible3 and ell=0, so when ell>0 necessarily H>=1 and therefore ell<=H. Thus after deleting any ell selected a bits to obtain a' legal, actual #base incidence disagreements relative to the existing b_r increases at most3ell (each original base variable occurs precisely3 times). Consequently

    sum_{r,v} |a'_v-b_{r,v}| <= H+3ell
                             <= 2H if 3|k, <=4H in general.

Here '3|k' means divisibility, not absolute value. Choosing local nearest-onehot b'_r to a' can only further reduce disagreement. The resulting explicit true legal canonical physical word Y satisfies

    D(Y)=Q(Y)=s sum_r |t_r(a')-1| <= 4 s H <=4E<=4 C_R Q

(and factor2 instead of4 when k divisible3). All internal row sums1, boundary rows count0/1/2 as above, weight verified exactly. This is a polynomial target-free legal correction from ANY supplied physical input, not a source feasibility solver; if Q small enough the decoded source is near, not necessarily exact. Could choose a' maximum-benefit among majority bits via simple costs of its three incidence mode signs, but not needed for bound.

For completeness, the physical Hamming cost up through majority canonicalization is also controlled: private changes count sum H_r−E, since private IDs disjoint; changing an original shared label to its base majority bit causes at most E/2 such label changes, because each changed shared label originally disagreed with at least two of its three chosen incidence mode bits. Thus physical distance to majority canonical word with original b_r <=sum H_r<=C_R Q. Legal trimming of shared fibers adds at most s ell<=sH<=E. If choosing local nearest-onehot b'_r in a tie retains b_r, a change of local mode is needed only when b_r had at least one mismatch to a'; at most4H such rows after trim. Changing all its private labels costs <=p per region. Hence final distance <=C_R Q+E+4p H <=[C_R+(1+4p/s) C_R]Q, also fixed O(Q). This Hamming statement is conservative and not the main defect comparison; it does not assert exact single-word retraction across global source coordination.

Now if source NO is only fixedgap LEGAL parity promise, eps k even-count rows for EVERY legal source a', apply this actual output a'. Its parity defect D_base(a') <= sum_r |t_r(a')-1|, since t=0,2 contribute one and t=3 contributes2 to absolute defect but zero to parity, t1 zero. Thus eps k <=sum |t-1| <=4 C_R Q/s. It follows that EVERY physical Boolean word (including overweight) satisfies

    Q >= eps k s/(4 C_R) = (eps s/(4 m C_R)) N.                 (5)

So no need to assume original source all-word exact-one gap separately. On any legal physical word X with W<=N/3 and actual row count histogram q0,q1,q2,q3, incidence balance gives q0>=q2+2q3; D=q0+q2, Q=D+q3<=3D/2. Both (2) and (5) hence give a fixed positive LEGAL parity NO gap on the final true highgirth cubic native graph. Completeness exact legal YES by §1. As usual, a randomized reduction+decision wrapper can treat observed abort as YES; NO all-good event probability1-o(1), no claimed certification of every sample. This supplies the promised distributional gap bridge, not an algorithm solving its image.

## 5. Nonlinear local chart and what is / is not acquired

The full compiler has connected proper square cubic raw incidence with logarithmic Berge girth and polynomial blowup, positive source-to-native gap and exact-target bijection on its good event. Its true local regions (split external shared occurrences) have only three Boolean modes and target-free uniform O(Q_r) nonlinear retraction on every physical local word. The local mother's non-affine theorem remains EXACTLY valid for every such split region even after global external repair: local actual private/port matrix did not change. In each split region the dense fractional bank of all s^3 cross-mode port triples, weight1/s^2 each, gives uniform true Boolean local projected failure bound while at least 2/3-o(1) of its weight has no local real/integer affine projected identity witness. This establishes a positive coherent highgirth local nonlinear charge construction not captured by direct local real multiplier retiling. It does NOT claim the same absence of witnesses in the FULL global affine chart, which could have extra constraints from cross-region shared identification.

The decoder and canonicalization use actual construction types (regions, modes, shared fibers) and ordinary majority/onehot local choices. A blind deterministic or randomized raw parser that recovers these types without metadata is not proved here. More fundamentally, even supplied all type information and exact reduced objective (4), global common source coordination can still encode the full original gap problem. No generic polynomial or quasipolynomial solver, NP⊆BPP, or NP⊆BPTIME statement follows. This is a rigorously scoped alternative nonlinear gap-preserving construction and near transfer theorem. No new raw experiment.

Peer use: Graph independent local mother §§3–7 PASS, donor-distance directional clarification in §2a here; original guard/cloud entropy C7 independently audited mothers. Separate composition audit requested.
