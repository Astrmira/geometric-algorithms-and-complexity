# Actual three-A-root central-hub cubic family: exponentially rare uniform odd exact/near mass, but blind bounded root packing on verified log-girth lifts

2026-12-27. Pure finite mathematics. An explicit actual connected proper cubic native base with three global material modes coupled by three central rows, exponentially many independent private hub phases, and exponentially SMALL exact-solution mass under the uniform full odd GF2 chart. Yet every actual row hits one of THREE true global material alias roots, and the verified raw signed-root packing/2SAT decoder is polynomial. A separate application of the previously audited GENERIC typed rank-light repair theorem yields true connected logarithmic-Berge-girth lifts with the same rare-mass property and a raw-only heavy-dictionary stabilizer decoder. This also gives a genuine low-degree certificate boundary on the uniform odd law, without obstructing other probability laws or structural decoders. Pure structured YES family, not fixed-gap NO reduction or NP inclusion. No numeric lift replay claimed.

Mother: NAV actual star-hub cubic root-packing base and verified rank-light lift alias decoder; B4 independently verified low-degree positive polynomial mass hypercontractive theorem (15,256B, 20261227). New construction differs from star-hub's constant uniform-odd exact mass: the three coupled global roots cannot all be set to the unselected default, so exactness requires an extensive private hub phase event.

## 1. Actual proper square cubic base construction, explicit deleted triples and central pairing

Take integer t≥4 and let h=t². For each class c=0,1,2 create h hub vertices indexed by (p,q)∈(Z/t)^2. In each class start with proper 3-uniform cubic toroidal incidence of hub triples
  e_{p,q}={(p,q),(p+1,q),(p,q+1)}.
They are distinct actual triples and every hub vertex incident to exactly three. Delete the two triples anchored at (1,0) and (2,2):
  e0={(1,0),(2,0),(1,1)},
  e1={(2,2),(3,2),(2,3)}.
For t≥4 these six vertices are distinct, anchors in different horizontal rows and outside column p=0. Number the slots in each displayed order j=1,2,3. For class c and j take one new SPECIAL actual material label A_{c,j}, incident to the jth hub vertex of e0 and to the jth hub vertex of e1, replacing their two deleted incidence stubs. All other nondestroyed triples in that class define ordinary actual A-material labels, one per retained triple incident to its three hub vertices. Every hub vertex now meets exactly THREE distinct A labels (ordinary or special). At this stage the special A labels have degree two, ordinary A labels degree three, and there are h−2+3=h+1 distinct A materials per class.

The retained hub hypergraph is connected EVEN before adding special incidences: each horizontal row cycle of vertices retains all but at most one of its horizontal edges from the original triples, since removed anchors occupy distinct q rows, so every such row remains connected; the vertical cycle along column p=0 retains every edge because neither removed anchor lies in that column. This connects all rows. This proof concerns connectivity of the actual incidence graph as well, since every surviving horizontal/vertical graph edge is realized by some retained actual hyperedge.

For each actual hub vertex j of class c introduce two fresh material labels p_j,q_j. For each of its three incident A labels create one actual physical row
  (A,p_j,q_j).
These are the three actual rows of that hub cluster. Its two local labels each degree three. Complete the special A material degrees with THREE actual central rows, for j=1,2,3:
  (A_{0,j}, A_{1,j}, A_{2,j}).
All three labels in a central row distinct across classes. Every special A now degree three (two different hubs + one central row). Every ordinary A degree3. All rows proper distinct, and local p,q pools distinct across hubs/classes; central rows distinct from every hub row and each other. No repeated variable inside a row.

Counts:
* 3h hub clusters ×3 actual rows =9h, plus 3 central rows => n0=9h+3 actual rows.
* 6h hub-local materials plus 3(h+1) A materials => n0=9h+3 actual materials.
Every material has degree three; square proper cubic. Physical incidence is connected: within each class all hubs connect along the retained hypergraph and their actual local/filler rows; each special A connects two hubs and its central row; central rows connect all three classes. There are short pair-sharing rows within a hub (local p,q twins), so this BASE IS NOT linear or highgirth. Section4 supplies the separate verified typed-lift import. No arbitrary source hardness claim.

For a finite suggested control t=4, h=16, n0=147. The actual deleted hub triples are precisely the two shown (disjoint modulo4), central pairing by corresponding slot j, no tuning/choice of target. Predicted rank and count below.

## 2. Exact odd affine chart and actual exact-word count

Take actual raw GF2 odd equations Ax=1. Subtract the three hub equations of a hub: all three A material bits touching that hub agree. Because the retained hypergraph of each class is connected, all A labels in class c (ordinary and special) are a SINGLE bit A_c. Each hub j of that class has
  p_j+q_j=1+A_c.
The central rows now all impose the SAME GF2 equation
  A_0+A_1+A_2=1.
Conversely any choice of A0,A1 (A2=1+A0+A1 determined) and one free p_j per each of 3h hubs gives an actual odd word, with all q_j forced and all actual rows satisfied modulo2. Thus the full actual odd dimension is d0=3h+2, rank A=n0−d0=6h+1. All coordinates independent as stated.

True INTEGER exactness in the central rows requires precisely ONE class selected A_c=1. For that chosen class, every one of its h hub rows has A=1, so p_j=q_j=0 forced. For either of the two unselected classes (A_c=0), every hub independently chooses between its p_j and q_j. Therefore the exact original word count is
  3 · 2^(2h).
There are three distinct chosen-class options, no overlap. This is the complete count, not just a lower bound. A true exact word exists, and every actual A label and each hub's p/q label is individually selected in some exact word. No hidden target used in solver.

Uniform sampling on the whole raw affine odd chart (independent fair parameters in ANY basis) yields exact success probability
  3·2^(2h) / 2^(3h+2) = (3/4)·2^(−h).
This decays exponentially in h. For t=4,h=16,N147, d0=50, rank97, actual exact word count 3·2^32=12,884,901,888, total odd words2^50, exact fraction 3/2^18. These counts follow analytically; no run or brute-force claim.

## 3. Blind alias/root packing polynomial decoder even with exponentially rare exact mass

Choose raw odd affine origin all-ones (valid cubic and corresponds A0=A1=A2=1; p=q=1). For its homogeneous tangent choose independent coordinates a0,a1 for A0,A1, with a2=a0+a1, and one independent hub coefficient y_j for each p_j. The ACTUAL homogeneous evaluation normals of all materials are:
* each A material of class c has common normal a_c; the three normals a0,a1,a0+a1 are nonzero distinct, each actual multiplicity h+1;
* each hub p_j normal y_j and q_j normal y_j+a_c (class c). These 6h normals are all distinct, each multiplicity one, and different from all A normals (independent y_j coordinate distinguishes). No other normal classes. This is an exact raw dictionary calculation, not a latent semantic-state assignment.

Given just the raw physical incidence, compute GF2 odd chart and actual homogeneous normal readouts. Same normal plus equal offset gives equal actual bit readouts in every odd word; opposite offset gives signed complement; here allones origin offsets all1, so same normal true equality. Group the actual aliases. Every physical hub row after this quotient has one of the three common A roots and its own two distinct private roots; central rows have the three A roots, each distinct. Thus the actual support-triple inventory is hit by the three A roots (every row contains at least one). No target labeling required: mechanical maximal disjoint support packing yields p≤3, and union at most nine actual root IDs hits ALL supports. Exact verification of hitting. Branch on these at most nine bit coordinates; each remaining physical count-one row then has scope≤2, express exact relation by 2CNF. Solve and write literal root readouts to every original material; verify INTEGER row count one on EVERY raw row. Could also identify three heavy classes directly and branch on them, but support packing proof needs no prescribed class-label recognition or choice of target mode. Any original exact target satisfies all raw signed aliases, so a successful exact branch exists. Polynomial total time. No need randomly sample exponentially rare exact words, and no need enforce extra high-order affine dependencies among different roots in the final Boolean formula: any assignment satisfying all actual integer rows defines a genuine odd word automatically.

### 3a. Uniform odd law has exponentially rare small INTEGER defect too

Let q_bad denote number of actual failed INTEGER row counts of a word sampled uniformly from the odd chart. (Its raw parity residual is zero even for bad count-three rows; legality weight then matters. Do not confuse these metrics.) The A pattern is uniform over four odd triples, three singleton choices and all-three.

For one selected A class, its h hub local p bits are independent fair. Every such hub with p=1 has q=1 and A=1, making all three of its physical rows count3; p=0 gives exact. The other classes A=0 always have p+q=1 hence their rows all exact. Central rows exact. Thus q_bad=3Y with Y∼Binomial(h,1/2). If all three A classes selected, the central three rows count3, and q_bad=3+3Y' with Y'∼Binomial(3h,1/2). These are full exact distributions.

For example event q_bad≤n0/16 implies in the one-selected case Y≤(9h+3)/48≤h/4, since h≥1; in all-selected case it implies at most that many bad hubs total, in particular among the first h independent hub bits. For fair independent Bernoulli sum Y of h terms,
  Pr[Y≤h/4] ≤ e^{(ln3)h/4} E[e^{−(ln3)Y}]
              = (2 / 3^(3/4))^h.
This constant is strictly below1. Markov bound on positive e^{-sY} gives the inequality. So even 1/16-fraction small true INTEGER row defect is exponentially rare under the uniform actual odd-word law. This is about raw odd samples themselves, not arbitrary later guided repair (which here can trivially repair hubs after choosing a mode).

By the independently verified B4 hypercontractive lemma (actual fair independent bit coordinates), for ANY real multilinear polynomial f of degree k with positive expectation under a fair independent cube, the positive event has mass at least 2^{−3k−2}. If such an f is nonpositive outside actual exact words of this uniform odd chart, then
  2^{−3k−2} ≤ (3/4)2^(−h),
  hence k≥(h−log_2 3)/3.
Likewise if nonpositive outside q_bad≤n0/16, the exponential bound gives k=Ω(h). This applies in ANY choice of independent affine basis for the raw odd chart: the uniform law is unchanged and the lower bound depends only on the actual success mass, not how a polynomial is expressed in other bases. No claims about coefficients or margin, nor about another distribution. In particular no uniformly logarithmic-degree positive signed threshold certificate on this raw sampling law, even though deterministic structural root capture solves exactly. This is a real separation of method parameters, not a computational lower bound. It complements the earlier B4 existence-to-sampling theorem rather than contradicting it.

## 4. Verified GENERAL rank-light log-girth typed lift import

To obtain a genuine highgirth family from this pair-sharing base, use exactly the previously independently audited generic cubic typed-lift construction of NAV (same archive stems as star-hub lift):
  root-b2-native-iid-cubic-lift-GF2-ranklight-exact-profile-entropy-Gaussian-parity-lattice-hopeful-pre-repair-proof-NAV-20261227.md
  root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md

These theorems explicitly allow ANY connected proper square cubic base with three distinct incidence neighbors at each row and degree three at each material, including base short cycles. Their independent iid L-sheet permutation model, with L=n0^C fixed sufficiently large C≥64, gives initial expected 2^extra≤2+o(1), initial excess ≤1 with probability ≥1/2−o(1), robust separated short-cycle repair in polynomial time preserving connectedness, incidence girth≥2 floor(log_2 N/2000), and final extra e≤1 on that intersection. Their §5 excludes sparse new kernel modes and establishes near-half bias in EACH physical material fiber for every nonbase homogeneous direction, with eta=L^(−1/8), throughout repair on the proved good events. Previous review confirmed this scope on the exact frozen proofs; no new probabilistic proof or source gap assertion needed here.

As in the star-hub lift theorem, additionally, the typed generator VERIFIES these useful properties rather than condition blindly on an unobserved good event. It knows its actual base and fiber map while generating, verifies actual proper connected cubic/girth and rank excess e≤1 (base repeated subspace persistent). If e=0 near-half requirement vacuous; if e=1 find one actual homogeneous direction z outside repeated K0 and require its selected count in EVERY actual material fiber between (1/2−τ)L and (1/2+τ)L, with τ=1/16 fixed. Every other outside direction differs by a repeated base word, flipping entire fibers, so this one exact check verifies the same bound for all of them. The generic robust event eventually guarantees eta<τ, so the extra test does not reduce constant lower acceptance probability. With bounded independent logarithmic retries, accepted true graph generated with high probability; if cap fails report generation failure, not pretend arbitrary output good. All accepted graphs have measured low excess and verified per-fiber bias, no random target source word used.

N=n0L=(9h+3)^{C+1} physical rows/materials, genuine incidence girth≥2 floor(log_2 N/2000), hence native Berge girth Theta(log N) growing (at least this logarithmic bound). Base proper degree cubic verified in §1. Same-type switches preserve repeat exact words. No fixed-gap NO conclusion and no claim random numeric lift replay here. The typed fiber metadata used to verify generation is DISCARDED for raw decoding below.

## 5. Blind heavy-dictionary stabilizer: recover the repeated affine branch with no base labels

Compute full actual raw homogeneous kernel K' of an accepted lift. Proof notation K0=repeat base kernel of dimension d0=3h+2, E=ann(K0)⊂(K')* of dimension e≤1; not given to decoder. Restriction π:(K')*→K0* is surjective with kernel E. Each actual material evaluation normal on K' restricts to its base normal; its fiber's actual normals lie in one E-coset. If e=0 one normal. If e=1, the verified near-half count of z outside K0 means BOTH normals of that coset occur in each type fiber, each with frequency between (1/2−τ)L and (1/2+τ)L. Sum counts across all fibers sharing a base restricted normal.

Use actual deduplicated normal frequency dictionary, take Fmax actual maximum frequency, and define heavy set T by freq≥(1/2)Fmax (integer exact comparison). By base §3 normal counts:
* e=0: exactly the three distinct A restricted normals have weight (h+1)L, all private normals L; threshold isolates those three (h≥16).
* e=1: each of the SIX lifts above the three A normals has weight between (7/16)(h+1)L and (9/16)(h+1)L. Every other raw normal above a private normal multiplicity one at most (9/16)L. Thus maximum is in A cosets, all six heavies exceed half maximum (7/16>9/32), and private normals excluded because (9/16)L < (7/32)(h+1)L for h≥16. This is a strict verified class frequency separation, no guessed group count or uniformity beyond the typed acceptance.

The three base heavy normals form {a0,a1,a0+a1}, a three-element set S0. Its translation stabilizer in K0* is trivial (a nonzero binary translation is an order-two fixed-point-free permutation, so any finite stable set would have even cardinal; |S0|=3). The actual heavy set is EXACTLY π^{-1}(S0), union of full E-cosets, so its raw translation stabilizer is E: any E shift preserves; a stabilizing full-space shift projects to one preserving S0, hence projects zero. Recover E mechanically by taking an arbitrary actual t0∈T, testing every candidate t+t0 (t∈T) for exact set equality T+h=T, and taking the basis of successful shifts. At most six candidates on accepted family. No latent A identity or type count input. This differs slightly from the star-hub lift's single-heavy-coset difference rule: here three equal heavy cosets, so use the actual stabilizer to avoid incorrectly taking all differences as E.

Write raw odd word x=1+u, u∈K', allones a repeated odd origin. Branch on actual recovered basis values of E, at most two. This partitions the entire raw affine chart. Zero E-values branch is exactly 1+K0. If e=1 wrong branch u outside K0, every type fiber of any origin in that branch has between (1/2−τ)L and (1/2+τ)L selected material bits (allones addition only complements). Compute the same certified raw signed-class weight lower bound as earlier lift decoder: group physical labels by equal homogeneous evaluation normal on the current branch directions, count actual 0/1 origin offsets per group, sum each group's min. Every assignment to its phase must select at least that many. Every actual type fiber lies entirely within one such class, and merging groups can only increase the sum-of-minima lower bound. Hence on wrong branch true measured
  W_min ≥ (1/2−τ)N = 7N/16 > N/3.
Every actual exact cubic word has selected weight N/3. Thus wrong branch rejected by actual raw weight certificate, no hidden type IDs. Correct repeated branch contains repeated true target and cannot be rejected by this bound.

Even if a different raw input did not satisfy the generator's conditions, branching on actual computed linear spaces and exact weight lower bounds remains sound as far as performed; no claim that useful phase collapse occurs or unprocessed branches NO. On the accepted family all needed conclusions justified by verified typed premises. The raw solver need not trust a sampled hidden target.

## 6. Raw alias/root packing exact solving, rare mass preserved in highgirth output

On the surviving actual repeated affine branch, materials with same homogeneous normal and equal affine offset are true equal signed aliases. Compute these using actual raw vectors; distinct types with same A normal collapse. Allones repeated origin makes offsets uniform on each such class. The actual three A alias classes remain distinct, and **each original physical lifted row** contains one of them: every base hub/central row did, and typed incidence swaps do not change which base material types belong in any row type. Thus a three-root support bank exists on the raw alias model, but the decoder need not know the three roots or their intended numerical names. Greedy maximal disjoint triples has p≤3, union≤9 actual root IDs; verify support coverage. Enumerate at most2^9 bit branches, exact 2SAT on physical row exactly-one constraints after pins, and verify all original N actual integer row sums and weight. No arbitrary lower-dimensional approximation. Physical fibers are constant in this alias model, so any success also repeated. This is polynomial deterministic raw solving of the accepted actual highgirth YES family with large dimension d0+e=3h+2+e.

The count of all genuine physical exact words is exactly the base count 3·2^{2h}: wrong branch impossible, repeated word exact iff each base integer row type exact, every base word repeats to true lifted word. Thus uniform sampling from the COMPLETE raw lift odd chart of size 2^{3h+2+e} hits exact with probability
  (3/4)2^{−h−e}.
Since N=n0^{C+1} with n0=9h+3, h=Theta(N^{1/(C+1)}). This is genuinely subexponentially-in-N rare but superpolynomially small (exponential in h), and raw nullity superlog. The actual structural alias/pin-bank decoder is polynomial regardless of that rarity.

For a uniform WRONG affine branch odd word, all physical rows are odd but total selected W≥7N/16 by the verified bias. If q_bad is integer row defect, every bad odd row has count3, so
  3W=N+2 q_bad,
hence q_bad≥(3·7N/16−N)/2=5N/32 >N/16. Thus no wrong-branch word has integer row defect below N/16. In repeated branch, every base row type occurs exactly L times and its three repeated bits are identical across its copies, so its integer defect count is exactly L times the base defect count. Conditional uniform on repeated branch is uniform base odd word (true affine bijection). Therefore even on full lift odd chart
  Pr[q_bad≤N/16] ≤ (2 / 3^(3/4))^h
using §3a (possibly additional 2^{−e} factor). This is a genuine actual rare-small-integer-defect family, not just rare exactness. It says nothing adverse about carefully guided repairs after sampling (here hub phases easily corrected structurally), nor about a different nonuniform law. For a positive signed polynomial on independent uniform raw affine coordinates that is nonpositive outside either of these actual events, B4 hypercontractive mass lemma forces degree Ω(h); in exact case
  k≥(h+e−log_2 3)/3.
Thus uniform raw-law low-degree signed certificate route can require polynomial-in-base degree even on this exact tractable highgirth family. No general sampling or complexity lower bound.

## 7. Scope

This gives a true actual proper cubic base with explicit counts and exponentially rare exact/low-integer-defect mass under uniform odd sampling, solved by actual signed alias root packing. By invoking the prior verified GENERAL cubic typed-lift theorem AND enforcing measured rank and bias acceptance, it yields real connected logarithmic-girth YES outputs with blind raw dictionary stabilizer exact decode, constant root bank, and superlog GF2 dimension. No new numeric lift experiment claimed. The proof does not rely on a hidden exact word, target oracle, field labels, source parser or recovered deck IDs. The easy structured base is not a gap-NO reduction or general source family; no NP inclusion or universal certificate obstruction. The distinction between structural solving and uniform raw sampling is actual and mathematically sharp.
