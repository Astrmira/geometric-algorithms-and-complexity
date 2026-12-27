# Feige native compiler: exact odd-weight objective and raw majority canonicalization

Frozen 2026-12-27. Bridge-specific exact energy transfer on the actual cubic compiler, strengthening mere satisfiability recovery. This is also a monotone raw odd-word normalization to a canonical source assignment on the favorable rank-light random lift. It is NOT a method for optimizing the remaining ordinary source SAT.

Mother:
 root-b2-native-feige-triple-deficit-compiler-exact-base-GF2-real-chart-zero-pin-gradient-raw-ranklight-source-reconstruction-NAV-20261227-proof.md
 root-b2-native-feige-ranklight-uniform-mode-heavy-normal-frequency-blind-fiber-quotient-polynomial-recovery-proof-NAV-20261227.md
 root-b2-native-feige-ranklight-all-exact-targets-fiberconstant-ultranear-physical-defect-majority-exact-amplification-proof-NAV-20261227.md

Let ordinary original proper Feige exact-five source have n original variables, m=5n/3 actual clauses, arbitrary signs; connect as parent compiler by extra fresh-positive connector clauses, total M<=2m and fresh variables occurring only once. Use its exact partial complement/equality/zero/selector rows and cubic triple-deficit completion of N0=210M physical labels and rows. All original variable occurrence counts in the ORIGINAL source are exactly five; connector occurrences are additional, not counted in this five. Write OPT_src for minimum number of failed original (nonconnector) source clauses. We prove for the base:
      min_{native odd words} W = 70M + 2 OPT_src = N0/3 + 2 OPT_src.
A native odd word means every physical row has odd count, possibly three. W is actual selected material weight. This is an optimization identity, not an algorithm for its minimum.

On the favorable robust rank-light L-sheet typed lift (after controlled repairs), the corresponding global odd-weight minimum is
      N/3 + 2L OPT_src,    N=N0 L.
And there is a polynomial raw-only canonicalization procedure which from ANY supplied actual odd word of the accepted good lift returns a genuine repeated canonical odd word of no greater weight, together with its decoded original source assignment. It does not ensure a strict source improvement from an arbitrary odd weight decrease; it can simply remove auxiliary inconsistency/phase overhead.

## 1. Physical deficit-slot weight identity

By the exact parity chart theorem, all three partial copies of each label are tied in every base odd solution. Let x be their shared bit. Each missing incidence slot j of x has two distinct actual private labels u_j,v_j in three rows (x_1,u_j,v_j),(x_2,u_j,v_j),(x_3,u_j,v_j), giving parity u_j xor v_j=1 xor x. If x=0, minimum pair weight is 1 and in fact every parity choice has one selected. If x=1, u_j=v_j, so minimum pair weight 0, attained by both zero; both one is a non-minimal odd choice, contributing 2 excess weight and overfull slot rows. Non-minimal choices are allowed in the lower bound.

There are k_x=3-deg_partial(x) slots of each partial label, with total missing slots sum k_x=42M. For any odd base word its actual full weight satisfies
       W >= 3 sum_partial x + sum_partial k_x(1-x)
          = 42M + sum_partial deg_partial(x) x .
The last sum is the total selected incidence count across the partial rows of ONE copy. Every partial row odd, so its actual count is one or three. Write q for the number of these overfull count-three partial rows. There are R=28M partial rows, therefore
       W >= 42M+28M+2q = 70M+2q.
Equality is mechanically attained for any partial odd assignment by choosing every independent deficit slot pair at its minimum weight; all three rows of each slot then exact-one. This includes labels x constant from the parity chart, no special omission of t slots. Thus avoiding nonminimal slot choices cannot obstruct minimization, but arbitrary odd input is correctly charged by the inequality.

## 2. Exact partial odd energy on occurrence bits

Keep the compiler's actual rows:
 (a_i,b_i,z_i), (a_i,b_next,z'_i),
 for each external zero label z its three private rows (p,r,z),(p,r,s),(z,s,t),
 selector (h_i,neg_i,l_i), and clause (h1,h2,h3).

In GF2, z=1 xor a xor b for the relevant equality/complement occurrence row, and the zero gadget has s=z,t=1,r=1 xor p xor z. If z=0, p and r are complementary and all three of its gadget rows exact. If z=1, its (z,s,t) row overfull always, while p=r can both zero (the other two gadget rows then exact), or both one (two additional overfull rows). Thus minimum zero-gadget overfull count is exactly z, and any private p/r choices yield at least z.

For the occurrence row and its own external-zero gadget together, minimum overfull count as a function of actual a,b is
       F(a,b) = 0 if a!=b,
                1 if a=b=0,
                2 if a=b=1.
Check: unequal -> z=0, occurrence count1; both zero -> z=1, occurrence count1 but gadget cost1; both one -> z=1, occurrence count3 and gadget cost1. Each external zero has its own private gadget, so the costs sum without shared hidden private phases. Put c_i=1-b_i. Then F(a_i,b_j) is directed disagreement penalty between a_i and c_j: 0 on equality, 1 when a_i=0,c_j=1, 2 when a_i=1,c_j=0. The two occurrence rows give equality edges between a_i,c_i and a_i,c_next. For each source variable of k total occurrences including connectors, these are the edges of its actual alternating length-2k cycle of occurrence-bit vertices (for k=1 two distinct parallel equality rows). The sum of F is a nonnegative equality disagreement penalty E_eq; every cut edge incurs at least one. These are physical row costs, not arbitrary regularization.

For each actual selector row, odd equation l_i=1 xor h_i xor neg_i makes it overfull iff h_i=neg_i=1. Within a source clause, the h triple has odd count, so at least one h must be 1; if all three true, the clause head row itself is overfull. For fixed neg bits, minimize
       sum_{i in clause} h_i neg_i + 1[all three h_i=1]
over odd h triples. Minimum equals min_i neg_i, attained by setting exactly one h_i=1 at a minimum neg slot. If some neg_i=0 the clause's occurrence literal is true and this cost0, otherwise any one selector costs1. l_i then determined. No private phase restriction forces using all three h. Thus the minimal selector+clause penalty is exactly the ordinary OR disagreement count of the current occurrence literal bits. Positive source occurrence uses literal truth c_i=1-b_i; negative uses literal truth 1-a_i. The occurrence's observed underlying source bit is c_i for positive occurrence, a_i for negative occurrence. These underly potentially inconsistent copies of the original bit.

Combining yields for ANY partial odd assignment (arbitrary nonoptimal p/r/h/l)
       q >= E_eq + U_occ,
where U_occ is the number of source original OR clauses AND connector clauses whose three occurrence literals are all false. For prescribed a_i,c_i, choices realizing equality are independent: choose optimal p/r for each zero gadget, one optimal h per clause and its determined l. This establishes the exact minimum over private phases. No target known or zero pin assumed in this input odd word analysis: z may be 1, occurrence copies may disagree.

## 3. Majority canonicalization pays every changed original occurrence

For any supplied a_i,c_i occurrence bits from a partial odd assignment, choose for each ORIGINAL source variable the majority of its FIVE original occurrence observed source bits, ignoring connector occurrences. Each observed bit is interpreted as above (positive gives c_i, negative gives a_i). Changing all a_i,c_i of this variable to the chosen common phase can change at most two original occurrence bits, because majority among five. This choice is independent per original variable, no original source target assumed.

If the five observed original bits were not all identical, the actual alternating equality cycle contains both bit values. Any binary nonconstant assignment along a cycle has at least two cut edges (transitions around the cycle occur an even positive number of times; for k=1 parallel edges supply both cuts). Hence E_eq for that actual variable is at least two, regardless of extra connector occurrence vertices or their values. If all five observed original bits agree, the number of changed original occurrences is zero even if some unobserved or connector bits disagree, and the equality cost is nonnegative. Therefore the total number of changed ORIGINAL occurrence bits across variables is bounded by their original E_eq penalty. This proof uses exactly five ORIGINAL occurrences, not an unwarranted exact-five claim after connectivity connectors are added.

A formerly satisfied original occurrence clause can become false under canonical assignment only if at least one of its original literal truth values changes. Charge each such new false clause to one changed actual occurrence in it. Distinct clauses use distinct occurrence IDs, so the increase in true source defect is at most the number of changed occurrences. Hence the decoded genuine original source assignment w satisfies
       U_src(w) <= U_occ(original clauses) + #changed original occurrence bits
                 <= U_occ + E_eq <= q <= (W-70M)/2.
No need to preserve each already true clause individually; this is a global defect inequality paid by actual occurrence cycle disagreement. Connector penalties in U_occ are nonnegative and can be ignored for the lower direction. Fresh connector variables are set true in the canonical word, so every connector clause is satisfied regardless of original representatives, and its occurrence cycle is consistent.

Conversely, take ANY actual original source assignment w. Set all a_i,c_i of its original variable occurrences to the common source bit, include connector occurrences coherently, and set each fresh connector variable true. All occurrence mismatch penalties vanish, all z,z' zero, p/r complement, s=0,t=1. For each satisfied original clause select one true literal's h=1, all other h=0; for each unsatisfied original clause select any one h=1. In each selector use the actual parity value l=1 xor h xor neg. This gives exactly one overfull selector row for each unsatisfied original clause, all other partial rows exact; all connector selectors can choose their fresh true literal. Hence q exactly U_src(w). Choose every deficit pair at minimum as in Section 1. The resulting actual base odd word is genuine with
       W=70M+2 U_src(w).
This is not canonical exact backfill of a false clause: that clause's selected h with neg1 gives l=1 and deliberately ONE overfull selector row in each partial copy. The three-copy completion therefore has 3 U_src overfull physical rows outside private deficits, consistent with W-N0/3=2 U_src by incidence counting. All physical rows remain odd. Thus minimization over ALL odd base words equals the asserted identity. The lower bound covers non-minimal private choices and arbitrary occurrence gradients; the upper uses an explicitly attained canonical word.

## 4. Exact objective on the accepted rank-light typed lift

On the favorable controlled-repair distribution, every odd raw word x=1+z is either repeated-base (z in K0) or each fiber is eta-close to half in its bit count. In the latter case W(x)>0.4N for large L, by the uniform-mode theorem. Repeating any canonical source assignment's base odd word produces physical odd weight
       (70M+2 U_src(w)) L <= (70M+2m)L <=72M L = (12/35)N <0.4N.
Thus no nonbase odd word can attain global minimum. Every repeated-base odd word has weight L times that same base odd weight, irrespective of type-preserving repair. Consequently
       min_{raw native odd x} W(x) = N/3 + 2L OPT_src.
This is a sharp exact source-defect objective transfer, not merely the parent's fixed positive all-word gap bound. It uses the uniform-mode property of the accepted distribution, not every arbitrary random lift. It applies only to words satisfying all native odd equations; no inference that a non-odd near word has exactly this objective. For original source fixed gap OPT_src>=delta m, the odd weight min is correspondingly separated, but the native promise about arbitrary weight-legal non-odd words still relies on the parent's distinct all-word gap proof.

## 5. Polynomial RAW-ONLY normalization of a supplied actual odd word

Assume the good distribution and run the proved heavy-frequency extraction on the actual raw GF2 homogeneous kernel, recovering H=ann(K0) without base/deck IDs. Perform the exact raw pinned source-chart reconstruction (constant t pins, simultaneous private-pair leaf pruning, selector h/l and original source literal signs, actual row IDs). These pins are used here as SEMANTIC INDEXING of occurrence types and source gauges, NOT as an assumption that the supplied odd input itself already honors the pins. For each recovered original source variable fix its recovered representative gauge bit y_v.

Given arbitrary supplied actual odd x, test whether its homogeneous z=1+x belongs to the raw fiberconstant chart (H(z)=0). This is a direct affine readout test. If so, x is a repeated odd base word by the correct H theorem, even if its external zeros z_i and occurrence parity copies are inconsistent with an exact target. Every deduplicated selector type in the pinned indexing chart corresponds to one actual original occurrence (its unique H_i,L_i incidence), and its three physical affine labels are tracked. Keep an actual representative physical row of that selector type. The supplied x's bit on that row's physical neg_i material is the actual occurrence neg value of the repeated base assignment. Different typed lift copies of that same occurrence agree because x is fiberconstant; the three original partial copies also agree by full base parity ties, not by assuming z=0.

The recovered pinned affine sign tells whether its neg_i bit equals y_v or 1-y_v in a canonical assignment. If neg_i=y_v, interpret supplied occurrence observation as its actual neg bit. If neg_i=1-y_v, interpret it as one minus its actual neg bit. This is exactly the observed underlying source bit a_i or c_i in the recovered gauge (possibly globally complemented from the constructive base gauge), even when supplied x does not satisfy the pins. Read the FIVE ORIGINAL selector occurrences of each recovered original variable (do not count connector selectors). Take their majority. The proof in Section 3 applies unchanged under a whole-variable gauge complement of those observations and equality states; number of disagreements and majority change count unchanged, and every disagreement edge in the original orientation still costs at least one. Hence this raw procedure yields actual source defect U_src<= (W(x)/L-70M)/2.

Backfill its canonical **odd** word using the independent recovered affine parameter axes: choose all occurrence source bits consistent (a/c complement states), external zeros and their actual pins as in the pinned chart, p/r complements, actual h one-hot selecting a true literal when possible and otherwise any, actual l=1 xor h xor neg (allow the single overfull selector on an unsatisfied original clause). Fresh connector selector two-leaf pattern permits choosing its private literal true and selected h as in the recovery theorem. For every removed nonconstant deficit line choose actual u,v to minimize pair weight given its now-known anchor; rank-one constant-zero slot complements already choose one true, and actual t slot phases forced zero. These assignments are compatible with the whole pinned parity affine chart by its explicit independent source/H/P/U axes. Gaussian elimination can extend the representative physical readout pins to all actual material bits. No source deck labeling needed. Verify all N original row parities and measure actual physical weight exactly:
       W_new = N/3 + 2L U_src <= W(x).
The new word may still have original physical overfull rows when the decoded source assignment fails clauses; it is odd, not falsely called exact. If all source clauses satisfied, all physical rows are exact. Such canonicalization may change many actual core materials globally; it is not a local strict-source-gain-preserving decoder.

If H(z)!=0, the supplied odd word is nonbase, so its actual weight >0.4N on the good event. Choose any deterministic recovered original source assignment instead (e.g. all zeros in the recovered gauge), fill connectors and canonical odd auxiliary phases as above. Its weight <=(12/35)N strictly smaller. Thus ANY supplied actual odd word in the accepted good distribution can be normalized without weight increase. No satisfying source target is guessed.

An arbitrary off-distribution chart or a proposed backfill is always subject to full physical verification and actual weight comparison before acceptance. The polynomial routine normalizes but does not optimize the ordinary source bits. If one starts with a canonical word, a strictly better odd native word would decode to strictly fewer original source failures by the exact weight relation; this is a consequence for the exact objective, not a general promise of locally realizable improvement.

## 6. Scope and relation to amplification

The prior ultranear theorem shows all exact native targets fiberconstant, and any actually acquired sufficiently low-defect word D<=Theta(L/log N) can be decoded exactly by raw physical majority over H-quotient classes. The present result gives a complementary continuous-in-integer odd objective identity and a monotone canonicalization for any odd input. Finding an odd word of weight near N/3 with additive error <2L on YES, or an arbitrary native word with sublinear defect below the proved threshold, would suffice to recover an exact source assignment. Neither is established here. In fact exact odd minimization on this favorable distribution is precisely the original arbitrary Feige MAXSAT optimum up to scale, so recovering the chart has exposed, not removed, the hard nonlinear problem.

No padding, loss of fixed positive promise gap, source-girth assumption, general solver, NP inclusion, or algorithmic lower bound is asserted. Independent audit requested. No new raw run.
