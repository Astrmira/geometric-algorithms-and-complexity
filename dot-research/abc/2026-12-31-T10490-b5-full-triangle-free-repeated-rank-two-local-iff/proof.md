# B5 complete triangle-free ground rank-two repeated-pattern theorem

**Status:** proved local Jordan iff for arbitrary triangle-free prescribed ground H_A, arbitrary circular old order, exact outside-center traces of size <=2, and arbitrarily repeated patterns. This includes repeated root NONEDGES whose distinct-center spokes properly cross. H_A need not be bipartite, outerplane, square-free or bounded degree. Ground-ground and ground-center statuses exact; distinct-center status free; no old self or transit, actual plane signed matched pairs; no direct old-old comparison wires.

**Theorem.** Exact physical feasibility is equivalent to the local Jordan condition J: for every two known demanded chords with four distinct alternating original endpoints, at least one of the two switched old-pair alternatives respects all prescribed negatives. No trace uniqueness, crossing-root connector hypothesis or further order condition is needed at rank two. A straight-chord construction with at most q+binom(q,2) paid pairs for q initial demands proves sufficiency: at a proper spoke crossing choose the root-edge/opposite sign whenever its ground connector is prescribed; otherwise choose the locally forced same-state exchange of the two root-center incidences.

This closes the residual repeated-nonedge-bank problem left by the previous triangle-free rank-two proofs. Its new proof is a minimum-bad-walk argument via the cap of the FINAL chord, avoiding any global bipartite coloring. It is independent of the large empirical controls. The bound two remains essential to the stated theorem: the prior high-rank five-old nonlinear and edge-cap tree no-go examples pass J on bipartite forests.

## 1. Crossing selection and minimum bad walk

Necessity J is the usual physical Jordan switch. For sufficiency assume J. Draw one straight chord for every prescribed positive ground-ground and ground-center relation (NO distinct-center chord initially) on generic strictly convex old positions, respecting their circular order, with no triple proper concurrence. Proper crossings always have four distinct old endpoints.

For two ground chords at a proper crossing, both switch alternatives being admissible would force K4, impossible in triangle-free H_A. For ground edge uv crossing spoke k-x, both alternatives would require ku and kv in addition to uv, a ground triangle. Thus these choices are forced uniquely by J. At a spoke-spoke proper crossing a-x, b-y (orient both ground-to-center):
- If ground edge ab is demanded, CHOOSE the opposite-state pairing ab and free distinct-center xy. This is compatible. Even if duplicate traces also make the swapped root-center alternative compatible, we choose the opposite one.
- If ab is a ground nonedge, opposite would force that forbidden edge. J forces same-ground-to-center-state pairing a-y,b-x. Together with original a-x,b-y and trace size two, this means both centers have the same exact trace {a,b}. We allow this same-state exchange; it is the genuine repeated-nonedge case.

Implement each proper crossing by the usual actual matched-pole split whose two ray groups are contiguous for the selected sign; uncrossed strands get private matched relays to avoid direct old-old comparisons. Each segment is an actual comparison giving two contrapositive literal arcs. In this construction each directed old-to-old walk follows initial strands in one of their two literal directions (forward or mate-reversed). At a proper crossing it can continue on the current strand or switch to the other in the orientation sharing its reached literal state. It cannot reverse along the same strand at a crossing, since reverse orientation would require the opposite literal. The geometric matched edge is NOT an added implication arc. At an uncrossed dummy relay merely continue; at old terminal no transit. Thus each switch between distinct strands has the chosen admissible endpoint pairing. In particular two forward ground-to-center spokes rooted at a,b cannot switch to each other in that direction if the actual root edge ab is present, because we chose opposite. The analogous statement holds for two reverse center-to-ground spokes.

Suppose some bad relation is learned: an old self, a forbidden ground-ground pair, or a forbidden ground-center pair (distinct-center extras are free). Reverse a center-ground bad walk by mating to start at ground. Choose a finite realizing directed literal walk with MINIMUM switch count L among ALL bad old pairs and all their realizing walks. The minimum exists by finite reachability and nonnegative switch count. Zero switches simply give an original demanded strand. One switch gives an allowed switched pair. Thus L>=2.

Write its used initial strands in actual travel directions as

  t_0 -> h_0, t_1 -> h_1, ..., t_L -> h_L.

Each chord has at least one ground endpoint; consecutive used chords cross properly with four distinct old endpoints. Nonconsecutive chords or old labels MAY repeat; nothing assumes a globally simple list. At each proper switch the selected compatible pairing contains both relations

  t_i-h_(i+1), t_(i+1)-h_i.                                  (S)

Every proper prefix can stop switching at h_i (i<L) by continuing along its reached strand to that old endpoint. It has i switches, so t_0-h_i is allowed and never self by minimality. Every proper suffix can start at t_i (i>0) and follow that strand to the original next crossing and then the remaining walk to h_L, with L-i switches; t_i-h_L is allowed, never self. These are actual literal WALKS even if they revisit vertices. Minimum among all bad endpoints, not only the fixed target, is essential. Whenever one endpoint is ground its allowed relation is a prescribed positive.

## 2. Leading-tail lemma, and its reverse

If the minimum bad walk starts at ground a=t_0, no ground tail t_i with i>0 is adjacent to a in H_A.

Suppose y=t_i is such a neighbor. Previous head h_(i-1) is adjacent to a by its proper prefix, and to y by crossed pairing (S). If it is ground, it is distinct from a (prefix self forbidden) and y (proper crossing distinct endpoints); together with a-y these edges make a forbidden ground triangle. Thus h_(i-1) is outside, with exact trace {a,y} (rank two). Its own chord's tail t_(i-1) must be ground a or y. It cannot be y, sharing an old endpoint with the next chord, so is a. If i-1>0, its proper suffix realizes the same bad relation starting a with fewer switches, contradiction. Thus i=1.

L>=2 means h_1 is a proper-prefix head. If h_1 ground, it and a,y form a triangle (three distinct labels by prefix and proper crossing). If outside, the consecutive used chords a->h_0 and y->h_1 are BOTH ground-to-center forward spokes at a proper crossing. But a-y is a ground edge by assumption, so the selected opposing relative state prevents switching between two such forward orientations. This argument does not require that h_0 and h_1 be unique centers of their common pattern; even if they are duplicate centers, we selected this opposite sign whenever root edge a-y holds. Thus no such y.

Apply the same lemma to the mate-reversed minimum bad walk when its target is ground c=h_L. It says no ground head h_i for i<L is adjacent to c. We call these the leading and trailing lemmas. Both use the selected ground-connector priority and trace-size bound, not trace multiplicity.

## 3. Elementary final-chord cap obstruction

Let a be the ground start of a minimum bad walk, with distinct target z, and final directed chord f=y->z where y is also distinct from a. If BOTH a-y and a-z are prescribed absent, the walk is impossible.

Consider the open cap K of f's supporting line on the side not containing a. No prescribed allowed neighbor w of a can lie on its open boundary arc. Indeed w then distinct from y,z (both forbidden to a), and the actual known demand chord a-w properly alternates with f. Both switch alternatives for these two demands would contain one of the forbidden old pairs a-y or a-z, contradicting J. No allowed neighbor equals the endpoints of f, and a is exterior. Thus all allowed-old-neighbor locations lie strictly exterior to K.

All the proper-prefix heads h_i, i<L, are such allowed neighbors (a ground). Each preceding used directed chord has its destination exterior to K. A segment on it beginning exterior cannot enter the open cap, by convexity of that complementary half-plane. At a proper crossing of such a chord with f, its incoming segment must approach FROM the cap interior, because its destination lies exterior and straight chord crosses the supporting line transversely. A shared endpoint is not a proper switching junction. Starting at a exterior, any sequence of the preceding used strands remains exterior, and therefore cannot approach the last proper crossing onto f, which would require being inside K just before it. This is the desired contradiction. There is no global direction/gauge assumption: the cap argument uses the actual directions h_i destinations of the given bad walk.

## 4. Ground-start cases

### 4a. Ground self a->a

Every positive-index ground tail would be adjacent to a by its allowed proper suffix; leading lemma excludes it. Every proper-prefix ground head would be adjacent to a by its allowed prefix; trailing lemma (ground target a) excludes it. Since L>=2, an internal strand t_i->h_i with 1<=i<=L-1 would have both endpoints outside. No such initial chord was drawn. Contradiction.

### 4b. Bad ground a->outside r

The final chord must have ground tail y and outside head r. The tail is not a, since its own direct demand a-r would contradict the chosen forbidden relation. It cannot be a ground neighbor of a by the leading lemma. Thus both y and r forbidden to a, and distinct from a. Apply final-chord cap Section 3, contradiction.

### 4c. Distinct forbidden ground a,c: the residual duplicate-bank case

Let a,c be distinct ground endpoints with ac absent; final strand f=t_L->c. Its tail is neither a (would already be a direct bad demanded edge, equivalently proper suffix from a forbidden) nor c (initial chords distinct endpoints). If the final tail is not adjacent to a, the Section 3 cap excludes the walk. If it IS ground adjacent to a, the leading lemma excludes it. Consequently the final tail must be an outside center Y adjacent to a and c (the final actual demand), with exact trace

  T_Y={a,c}.

Similarly reverse the bad walk by mating, which gives minimum bad distinct-ground c->a. Apply the same reduction to its final chord, the original first chord reversed. Thus the ORIGINAL first strand is a->X with an outside center X satisfying

  T_X={a,c}.

The only remaining case is a minimum bad a->c walk starting through X and ending through Y with the SAME repeated NONEDGE root-pair pattern {a,c}. X,Y are not presumed distinct. This is exactly the case missing in the previous globally-opposite-spoke proof.

Let f be the actual straight final chord Y->c, and K its open cap on the side not containing a. We prove all INTERNAL heads h_i, 1<=i<L, lie strictly exterior to K, and neither is an endpoint Y or c.

Each h_i is a prescribed neighbor of a by proper-prefix minimality. Suppose h_i lies on the opposite open arc K. Then the known demand a-h_i properly crosses f (endpoints distinct on this arc). Since a-c absent, the only locally compatible alternative includes a-Y and h_i-c. Thus h_i must also be adjacent to c. If h_i is ground, this contradicts the trailing lemma (i<L, ground target c). If outside, its trace contains a and c, hence EXACTLY {a,c}. Its own used chord has ground tail t_i either a or c (there are no initial outside-outside chords, and it has no other root). Since i>0, the proper suffix from t_i to c must be allowed and NOT self. This is impossible for t_i=a (the same original bad ac) and t_i=c (self), respectively. Therefore h_i cannot lie on arc K.

Also h_i cannot be c (earlier bad prefix a-c). It cannot be Y: that center has exactly {a,c}, and its used ground tail would yield the same forbidden shorter suffix/self just considered. Thus every internal h_i is strictly on the exterior side of f. No internal head lies at a cap endpoint. The only head before the final strand that could lie inside K, or at an endpoint, is the INITIAL head X.

If X is not strictly in K, the first straight strand a->X starts exterior and cannot enter open K; this includes X=Y, where it shares f's endpoint and its open segment stays exterior. All subsequent preceding strand destinations are strictly exterior, so the cap invariant of Section 3 would prevent the final proper switch onto f. Hence X strictly lies in K, in particular X≠Y. The initial straight chord a-X properly crosses f at an interior point p.

The FIRST ACTUAL switch of the bad walk must occur strictly AFTER p along a->X, hence inside K. Indeed if it switched before p, it would leave the first chord while still exterior; all subsequent preceding strands have exterior heads, so could not enter K and enable the final switch. If the first switch were exactly p, genericity ensures only these two crossing strands a-X and f meet there. Switching to f's forward Y->c direction would give the bad ac after just ONE switch, impossible by L>=2 and J/selected local pairing. Switching instead into f's mate-reversed c->Y direction makes the next tail t_1=c; its proper suffix to c then gives a self with L-1 switches, contradiction. Simply passing p on the initial chord is NOT a switch. Thus the first switch occurs at a distinct later proper crossing q strictly inside K.

Let the next used chord D be t_1->h_1. Its switch from a-X forces the paired relation t_1-X by (S). If t_1 ground, the exact trace {a,c} of X forces t_1=a or c; the proper suffix from it to c yields bad ac or c-self, both shorter. Hence t_1 is an outside center, and h_1=v is a ground endpoint (initial chord is ground-incident). Since L>=2, h_1 is a proper-prefix head and v is a prescribed neighbor of a. By the trailing lemma v is NOT adjacent to ground target c. We have v≠a by no proper-prefix self, and v≠c by bad ac prefix. The proper suffix from t_1 to c is allowed, so t_1 is a center adjacent to c; also it is adjacent to v by its own used demanded chord. Its exact trace is therefore

  T_(t_1)={c,v} with v distinct from a,c and v-c absent.

We already proved v=h_1 is strictly exterior to K.

The straight chord D=t_1->v passes through the interior point q of cap K and ends at v strictly exterior. It must cross f's supporting line within the disk; strict convex boundary endpoints ensure this line meets the convex disk exactly in the chord segment f. Thus D and f properly cross. Their four old endpoints are distinct: v≠c; t_1 and Y are different outside centers because their exact traces {c,v} and {a,c} differ (v≠a); ground and center sets disjoint. They cannot merely share an old endpoint to avoid a proper crossing, and generic straight layout excludes tangency/coincidence.

But this actual proper crossing of the two known demanded spokes D=t_1-v and f=Y-c FAILS local J! Its two switched pairings are:
- t_1-c (true) and Y-v (absent, Y only traces a,c);
- t_1-Y (free) and v-c (absent by trailing lemma).
Neither is allowed. Contradiction.

This closes the residual duplicate nonedge bank in entirely general triangle-free ground. It uses actual local statuses of D/f at a proper crossing forced by the cap geometry, not any hypothetical global bipartite orientation. It does not assume uniqueness of traces, or that the two equal-pattern endpoint centers can be merged nonlocally.

## 5. Outside-center self: at most two participating roots

The only possible minimal bad relation not covered above is outside self r->r (distinct outside-center relations permitted). For each used ground head before final, its proper prefix from r gives adjacency to r. For each used ground tail after initial, its proper suffix to r gives adjacency to r. Initial tail and final head are r outside. Thus EVERY participating ground vertex belongs to exact trace T_r, at most two roots. With zero or one ground root there cannot be a proper switch among any used strands (spokes share the only root, no ground edges among distinct roots), contradiction L>=2.

Let the two roots be a,b. An initial ground chord ab, if present, shares an endpoint with every used spoke (all ground endpoints in this two-root set); it cannot properly cross any used strand. Since the bad walk begins and ends on outside-incident spokes, it cannot switch into such a ground chord. Thus every used strand is a spoke of the a or b fan. Each proper crossing must use different roots, as same-root spokes share endpoint.

If ab is a NONEDGE, all used spoke crossings have the selected SAME ground-to-center orientation under the rule of Section 1 (J guarantees the exchanged root-center incidences). Starting from r toward its ground root is REVERSE center-to-ground travel. Every proper switch preserves that reverse orientation; the walk cannot end traveling toward outside r. Contradiction. Equivalently on these two roots one may assign BOTH to the same pure source role, all centers to sink roles, and the exchanged-demand rectangle criterion holds; no ground coloring of original H_A is required.

If ab is a ground EDGE, every proper crossing of these two fans chooses OPPOSITE state relative to ground-to-center directions. Suppose the first used strand is r->a (reverse a-fan; name roots accordingly). Through successive switches both the root fan and the ground-to-center direction alternate, so for the walk to end at outside r, it must end on a forward b->r strand. We prove the exact two-fan order impossibility.

A backward a-fan spoke p->a crosses a forward b-fan spoke b->q properly iff p,q lie on the SAME one of the two open boundary arcs between b and a, and when that arc is read from b toward a their order is p before q. This follows from the alternating order b,p,q,a. If they are on different arcs or identical center, there is no proper crossing. For a fixed forward b->q strand, the crossing backward a-fan spokes occur along b-to-q in increasing order of their outside p endpoints on that arc. Indeed the portions of these crossing spokes from the intersection to their p boundary endpoints in the cap of b-q are disjoint (they only share ground a, which is on the other cap side); reversing their boundary vs intersection order would make them intersect in that cap by Jordan separation. Similarly on a fixed backward p->a strand traveled toward a, crossing forward b-fan spokes occur in increasing order of their outside q endpoints (same cap argument reflected). The order is strict by generic distinct crossing points.

All consecutive switches select the same arc, because successive crossings share a spoke and its fixed outside endpoint. Write the two-fan sequence

  p_0->a, b->q_1, p_1->a, b->q_2, ..., p_(l-1)->a, b->q_l,

where p_0=r and q_l=r. Every return from one forward b-fan through a backward a-fan to the next forward b-fan strictly increases its q endpoint, by the monotone crossing-order fact. The first crossing has p_0<q_1. Thus p_0<q_l, even if there is just a single switch. But both are the same old center r. Contradiction. This elementary two-fan argument uses only chosen crossing direction and cyclic geometry, not unique pair patterns.

Thus the outside self case is impossible for a minimum bad walk. All possible forbidden endpoint types have been excluded. The actual straight-chord signed construction using ground-connector priority is sound for arbitrary repeated rank-two patterns on ANY triangle-free ground. Necessity J gives the exact iff. Hidden pair bound q+binom(q,2) follows from one per generic proper crossing plus one relay per uncrossed chord, not an optimized price.

## 6. Independent exact physical verification

The standalone replay generates triangle-free ground constraints with arbitrary repeated rank-two traces and old circular orders. It allows both kinds of locally admissible spoke crossings (actual ground edge or exchanged duplicate nonedge pattern), independently checks original J, and selects the sign rule of Section 1. It constructs generic rational proper intersections, actual matched-pole comparisons and planar rotations; verifies outer ring and complete literal BFS from every old label, including all known ground-ground and ground-center statuses, no self. It does not use the analytical cap/minimum-bad proof as a classifier.

Default mode (node replay.js): 4,000 accepted real stocks among 31,873 proposed configurations. 265 nonbipartite ground, 158 crossed ground graphs, 29 both. 40,068 original old labels, 21,373 actual paid pairs, 304,952 physically checked darts, 27,400 learned old relations (extras between centers allowed). 5,825 proper crossings, consisting of 4,433 spoke-spoke, 1,177 ground-spoke, 215 ground-ground. Includes 175 repeated exact two-root pattern occurrences, 104 actual proper duplicate NONEDGE spoke crossings (same-direction exchanged-incidence sign) and 15 proper duplicate crossings on actual ground edges (selected opposing sign). All actual physical stocks exact and no self.

Explicit whole physical controls:
- Ground C5 with duplicate outside trace {0,2} (a NONEDGE), order 0,X,Y,1,2,3,4. Genuine nonbipartite ground, one actual duplicate proper crossing plus two ground-spoke crossings. Exact verified witness 8 paid.
- Ground path 0-1-2-3, duplicate centers both trace NONEDGE {0,3}, order 0,1,2,3,X,Y. Endpoints 0,3 have opposite colors in any ground bipartition, but the crossing of duplicate nonedge spokes requires same A-to-B sign. This is beyond a simple single ground-color role orientation. Exact physical witness six paid.
- Ground C5 with duplicated demanded-edge trace {0,1}, order 0,X,Y,1,2,3,4. Choose opposite sign at the duplicate proper crossing even with exchanged incidences also allowed. Actual exact witness eight paid.

Large mode (node replay.js large), independently run before this proof: 50,000 accepted actual arbitrary repeated-rank-two triangle-free stocks among 450,823 proposals. 2,609 nonbipartite ground, 1,988 crossed ground, 204 both; 517,884 original labels, 281,278 actual paid pairs, 3,980,898 physically audited darts, 362,344 actual learned old demands, 79,576 proper crossings (60,819 spoke-spoke, 15,925 ground-spoke, 2,832 ground-ground). Every physical stock exact and no self. Its separate deterministic native summary is frozen; the default additionally counts the precise duplicate nonedge/edge crossing kinds. Finite testing validates physical construction; the unbounded theorem rests on Sections 1-5, not on these samples.

This theorem subsumes the previous global uniqueness and crossing-root-connector sufficient variants for triangle-free rank two, without affecting their historical scope. It does not claim the general arbitrary rank nonlinear theorem or the general arbitrary ground (triangles) B5 feasibility/price problem is solved.
