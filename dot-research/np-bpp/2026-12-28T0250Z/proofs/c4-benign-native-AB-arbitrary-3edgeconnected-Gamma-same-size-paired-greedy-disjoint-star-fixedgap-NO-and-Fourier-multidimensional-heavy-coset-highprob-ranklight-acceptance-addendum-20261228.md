# Arbitrary verified 3-edge-connected cubic bipartite interaction graphs: same-size paired native YES/NO families, greedy all-word gap, and multidimensional heavy-coset acquisition

Frozen 2026-12-28, C4. Immutable extension of the detailed paired A/B native base and blind rank-light high-girth decoder proof. No new hard stock, no generated high-girth numeric lift. Two substantive generalizations: (i) the interaction graph need not be a torus or have odd size/even-size split; for any verified connected simple 3-edge-connected cubic bipartite graph with sufficiently many vertices, construct SAME-SIZE exact YES and genuine fixedgap NO proper native bases, with a greedy disjoint collision certificate; (ii) the heavy-coset/alias decoder works for measured extra kernel dimension up to floor(log2 L/16), with joint high-probability acceptance derived from the earlier generic rank-light and per-fiber Fourier bias theorem. We explicitly state the inherited hypotheses, quantitative probability and checks. No unconditional gap guarantee per measured NO output, no generic raw high-girth solver or NP inclusion.

Prior immutable base/decoder:
  c4-benign-native-AB-colored-matching-paired-proper-cubic-YES-fixedgap-NO-ranklight-iid-loggirth-lift-raw-GF2-heavy-stabilizer-blind-frequency-mask-and-constant-unit-propagation-proof-20261228.md
Its actual GF2 kernel formulas, torus edge connectivity, heavy dictionary, wrong-branch weight and NO propagation were independently audited by Graph. NAV independently confirmed general typed-lift scope, per-fiber nearhalf, and all-word generic gap import. The multidimensional Fourier argument below is classical finite character inversion applied to those exact measured biases, not a new random-lift theorem.

## 1. General paired base construction on arbitrary verified Gamma

Let Gamma be any actual finite connected simple cubic bipartite graph on t A-nodes and t B-nodes, with no edge cuts of size one or two (verify directly, for example by actual connectivity checks after deleting each one or two edges). t sufficiently large (t>=10 for quantitative heavy separation; asymptotic family t→infinity). Cubic bipartite implies at least one perfect matching M0, found by ordinary matching (Hall follows directly from degree count). No assumption on interaction graph girth, torus structure, expansion, or parity of t is needed for the following base theorem. The verified 3-edge-connectivity is the only graph structure needed for distinct active cycle normals; it is polynomially tested, not guessed.

Place the same fixed A and B blocks as the previous detailed proof, with their actual material edges and colors:
* A: six edges (0,2),(0,2),(0,3),(1,2),(1,3),(1,3), local colors [0,0,1,2,1,2] (three active).
* B-positive graph: nine edges (0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4).
* B-good: colors [0,0,1,0,2,2,3,4,2], private 0,2, active slots 1,3,4.
* B-forced: colors [0,0,1,1,2,3,0,4,1], private 0,1, active slots 2,3,4.

At each A or B interaction node, assign its three active colors bijectively to its three actual incident Gamma edge IDs. Every active color then uses two distinct material edges of its A-block and one of its B-block. Every B block's private color rows are unique to that block and are non-star triples. Actual positive rows are the H block vertices and actual zero/color rows are the colors; each material belongs to its two positive endpoints and its one color row. As proved in the prior note and directly checkable from these fixed blocks, both base types have exactly

    n0=N0=15t actual rows and material labels,
    10t positive rows, 5t color rows (3t active and 2t private).

Every row contains three distinct material IDs and every material occurs in three distinct rows. No duplicate physical row scopes: no positive vertices share all3 edges inside any block; active color rows span two distinct blocks; private B color triple is explicitly not a positive star. Different color rows partition the edges. Incidence connected because each actual block connected and the active colors join them along connected Gamma. There may be short cycles, tolerated by the imported generic lift theorem; no base high-girth claim.

### 1.1 YES, any size t with actual M0

Use B-good everywhere. Assign A active slot0 and B-good active slot0 (local color1) to the same designated actual incident edge from perfect matching M0 of Gamma. The remaining two active slots arbitrary consistent edge-name choices. Exactly as before the actual physical word selecting a2,a3 in each A and b2,b3,b8 in each B-good is exact: all positive vertices covered, A chooses the two active colors outside M0, B chooses its M0 active color and both private colors. W=5t=n0/3. This works for every t, odd or even.

### 1.2 Same-size NO, greedy many disjoint forced collision stars

Use B-forced everywhere. We need many groups of one A node and two distinct B nodes neighboring it, so their forced color selections conflict in A's 2-of-3 menu. Obtain such groups mechanically by a single greedy scan: take any unused A with at least two unused B neighbors, group it with two such B nodes, mark those three vertices used. Continue until maximal. A one-pass scan also suffices because the set of unused B nodes only decreases. Let g be number of disjoint groups. Every ungrouped A has at most one unused B neighbor by maximality, and degree three gives at least two used B neighbors. Each of the 2g used B nodes has its group's chosen A as one actual neighbor, so at most two edges to ungrouped A nodes. Counting actual edges from ungrouped A to used B,

    2(t-g) <= 4g, hence g >= t/3.                            (1)

No Hall-type conjecture or graph expansion used. Assign each used B's forced active slot0 (local color2) to its actual Gamma edge to the group's A node. Remaining ungrouped B nodes choose any one of their actual incident Gamma edges as forced slot0. This creates the exact B-forced local response: when all six positive and both private rows exact1, its single active selected color is that designated edge, as independently exhausted in the prior true B response proof.

For any binary physical word, call an A clean if its four positive rows exact1, call a B clean if its six positive and two private rows exact1. In a grouped triple, if any member not clean, at least one actual positive/private row of its members is nonexact. If all clean, the two B's select their two distinct designated active colors meeting that A. That A selects precisely two of its three distinct colors, so must overlap one of the two already selected colors; that actual shared color row has count exactly2 and is nonexact. As proved before, groups are disjoint on all local positive/private rows and their possible charged shared color rows cannot belong to another group's A. Thus distinct physical nonexact rows are charged per group. This proof applies to every arbitrary binary word even if overweight or with count3 rows elsewhere:

    Q = # actual row counts !=1 >= g >= t/3 = n0/45.         (2)

For a B2 legal word W<=n0/3, real degree-three identity gives n2+2n3<=n0rows (n0rows denotes number of count-zero rows). Thus parity defect D=n0rows+n2>=2Q/3≥2n0/135. This is a true all-legal fixed positive gap on the constructed low-girth base (not a packing-only bound). It is the same size as the exact YES base on the given Gamma; exact YES/NO matched size, not different t families. The generic high-girth gap import below uses the all-word bound (2) with fixed beta=1/45.

## 2. Exact unchanged GF2 dictionaries and raw decoder on arbitrary Gamma

The prior detailed local GF2 equations are component equations on fixed material edge labels and private color rows, so independent of Gamma topology:
* A complete homogeneous readouts (u,u+l0,l0,l0,l2,l1), even active triangle l0+l1+l2=0, one independent private u.
* B-good (x,x+l0,l0,l0,x+l0,x,l1,l2,l0), even active triangle, independent private x.
* B-forced (l1,l1,0,l2,l0,l1,0,l2,l2), even active triangle, no private axis.

These formulas were independently audited; actual shared color rows identify each A parity with its B singleton. Thus active common l_e is the exact binary cycle space of actual connected cubic Gamma: dimension 3t-2t+1=t+1, plus private axes t (A) and t (B-good only). Full base homogeneous nullities d0^YES=3t+1, d0^NO=2t+1 remain exact. All active l_e nonzero and pairwise distinct because by verified no size1/2 cuts, singleton edge and pair edge indicators are not in the cut-space annihilator of the cycle space. Independent private axes distinguish remaining normals, as before.

YES designated M0 normal has multiplicity5 (A contribution2, B3), other 2t active normals frequency2, A private-axis pairs frequency1, B private-axis pairs frequency2. Histogram {1:2t,2:4t,5:t}; heavy base set H0 exactly M0. The direct material indicator of these heavy forms is precisely the above exact YES word, W=5t. This remains true if t is even. The previous proof used t odd to ensure the YES heavy set's translation stabilizer trivial, but that is not needed: the raw decoder's FIRST operation after frequency extraction is to output any exactly verified heavy-mask word. In the YES family it succeeds before using any stabilizer. Only the NO route must identify the repeated-subspace annihilator. NO H0 remains singleton zero, multiplicity2t (b2,b6 of every B), all other normal frequencies≤5 (and private A forms1). Thus singleton H0 trivial translation stabilizer for every t here.

For NO the raw unit-propagation contradiction in the repeated odd chart is unchanged: allones odd origin and homogeneous zero normals b2,b6 force physical bits1; actual positive rows force b0,b1,b5,b7,b8,b3=0 and b4=1. Therefore B-forced chooses its designated actual active singleton. For any one of the g disjoint collision groups, two forced B colors forbid both A material pairs on two active colors. Any two A color groups contain all3 actual materials of a positive row, so it becomes allzero, genuine contradiction. Each step is actual exact-one unit propagation on original rows with raw equal-normal aliases; full repeated alias groups propagate across all physical copies. No hidden Gamma roles needed by the solver. Global NO already follows at least one grouped A, and gap strength uses all disjoint groups, not just that one.

Thus all equations/normal counts from the older proof remain true for arbitrary verified Gamma and any greedy forced assignment as specified; no hidden torus assumption. Highwidth arbitrary cubic bipartite 3-edge-connected graphs can be used. The same-size paired choice may even use one and the same Gamma with different B colorings/designations. This is a true enlargement of the accepted family, not a new generic reduction.

## 3. Imported generic typed-lift rank theorem with multidimensional extra space

The prior generic rank-light proofs state, for ANY proper connected square cubic base and independent uniform per-incidence sheet permutations, L=n0^C with fixed sufficiently large C>=64:

1. Pre-repair E[2^{e_initial}] <= 2+o(1), where e is extra GF2 nullity relative to repeated base kernel. This gives Markov tail P(e_initial>=j) <=(2+o(1))2^{-j}. This expectation was proved uniformly in arbitrary connected proper cubic base, not bounded d0.
2. With probability 1-o(1) the separated typed repairs complete with e_final <= max(e_initial,1), actual connected graph and incidence girth G=2 floor(log2N/2000) (N=n0L), at most K=floor(L^{1/4}) switches.
3. On that same robust repair good event, **every** nonbase homogeneous kernel word, at every stage including final, has ones fraction in each actual material fiber in [1/2-eta,1/2+eta], eta=L^{-1/8}. The statement is not limited to e=1. Its proof excludes a sparse nonbase kernel component by the robust entropy and separated support argument; it explicitly applies regardless of current extra rank. This was independently audited in the frozen repair note (§5).

The base scope and tolerance were independently confirmed by NAV for the A/B family. We rely on those rigorous inherited events, not an assumption that ranklight implies uniform bias. In the prior paired proof, choosing trial acceptance e≤1 and verifying 1/32 bias gave a constant success probability. Here allow more extra directions, exploiting the full tail and high-probability uniformity.

Set

    k = floor((log2 L)/16).

Then P(e_initial>k) <= (2+o(1))2^{-(k+1)} = O(L^{-1/16}), by the inherited Markov tail (floor changes constants only). For large L, k>=1. On the high-probability repair event, e_final<=max(e_initial,1), so e_final<=k with probability1-o(1), jointly with connectedness/girth/bias. This is a different verified acceptance budget, not a claim that e≤1 occurs with high probability.

The typed generator measures output properness, connectedness, final actual girth, e_final relative to the exact known base d0, and e_final<=k. Choose any linear complement basis h_1,...,h_e of repeated base homogeneous space K0 inside full actual K' (typed incidence/fiber information at generation). This is Gaussian elimination using the actual known repeated subspace. Enumerate all nonzero extra coefficient vectors a∈F2^e, at most 2^k-1<=L^{1/16}. For each actual homogeneous combination h_a=sum a_i h_i, check the per-fiber one-count in [ (1/2-eta)L, (1/2+eta)L ]; for exact integer comparison one can use the slightly relaxed rational bound obtained by rounding eta upward to e.g. a dyadic bound at most2 L^{-1/8}, or compare rational integer powers directly (|k_v/L-1/2|^8<=L^{-1}). All other nonbase homogeneous words are h_a plus a repeated base word, which only complements an entire fiber, preserving the symmetric interval. Thus verifying these finitely many combinations checks **every** nonbase direction's uniform bias. Enumeration and fiber counts are polynomial in N for this k; no exponential hidden rank assumption. The raw solver will not be given this typed basis or fiber indices.

Since inherited good event and Markov tail imply all measurements pass with probability1-o(1), this broader generator accepts with high probability on its stated random distribution. A capped number of retries remains allowed; on failure report generation failure. This is not inferred from rank measurement alone, but from the inherited pre/post probabilistic proofs and actual measurable uniform-bias tests. If only a weaker measured fixed tolerance were available rather than eta shrinking, the higher-dimensional Fourier separation below would need re-evaluation; this argument expressly uses the stated eta=L^{-1/8} (or a constant-factor rounded bound).

## 4. Exact multidimensional per-fiber Fourier frequency estimate

Let e≤k be the extra kernel dimension, choose proof-only complement basis h_i as above. For a given actual material fiber f, each copy v determines an e-bit vector

    w(v)=(h_1(v),...,h_e(v)) in F2^e.

Let P_f be its empirical distribution over the L actual copies, and define normalized Walsh coefficients

    hat P_f(a) = E_{w drawn P_f} [(-1)^{a dot w}].

For a≠0, this is exactly the signed bias (1-2 one-fraction) of the actual homogeneous word h_a on that physical fiber. The measured nonbase test gives |hat P_f(a)|<=2eta (or constant-factor rounded eta). The zero coefficient is1. The elementary orthogonality of binary characters gives exact finite inversion

    P_f(w)=2^{-e} sum_a hat P_f(a) (-1)^{a dot w}.

For completeness, averaging (-1)^{a dot (u+w)} over all a gives1 if u=w and0 otherwise, proving inversion directly. Consequently every individual w has

    |P_f(w)-2^{-e}|
       <= 2^{-e}(2^e-1) 2eta < 2eta.

Thus all each-fiber extra readout frequencies satisfy the **relative** bound

    (1-delta)L/2^e <= frequency_f(w) <= (1+delta)L/2^e,
    delta = 2^{e+1} eta <= 2 L^{-1/16} = o(1).               (3)

In particular both/all raw forms above the same base restriction are present once delta<1. This derives approximate uniformity of the full multidimensional extra readout vector from the independently verified scalar bias of every nonzero combination. Uniform bias for basis directions alone would not suffice; the algorithm verifies all combinations as stated.

Let E=ann(K0) in K'^*, dim E=e. For a base restricted normal f with multiplicity m_f among actual base material labels, the raw forms restricting to f make up the entire E-coset of size2^e. Summing (3) over those m_f distinct fibers gives, for every raw form h in that coset,

    (1-delta)m_f L/2^e <= freq(h) <= (1+delta)m_f L/2^e.        (4)

This exact relative estimate is independent of a chosen complement basis; the basis was only for character proof. On accepted lifts the raw decoder need not find/given fiber indices to compute its actual full frequency dictionary.

### 4.1 Heavy threshold remains exact

Let raw H be the forms of weight at least half raw maximum, as before. For YES, m_heavy=5, m_light≤2. Once delta<1/9, the inequalities

    5(1-delta) > (5/2)(1+delta),
    2(1+delta) < (5/2)(1-delta)

hold strictly (first in fact only needs delta<1/3). Thus every raw form above a heavy base normal meets half max, and none above a nonheavy form does, by (4); maximum itself belongs to heavy. So H is exactly the full union of E-cosets over the t M0 active normals. Every actual material fiber's copies are either all selected by this mask or all not selected, yielding the true repeated exact YES word, even t. Verify all raw actual rows. No need to identify stabilizer on the YES path.

For NO, m_heavy=2t for base zero normal, all nonheavy≤5. When t>=10 and delta<1/9, heavy bounds strictly separate from half-max threshold: all heavy forms exceed half max, and 5(1+delta)<t(1-delta). Hence H is exactly the zero-restriction coset E. (It is not just a subset of E with a guessed subgroup.) Its translation stabilizer is exactly E, trivial base heavy stabilizer. As before compute all raw translations preserving H by choosing h0∈H and testing h+h0 for every h∈H. These exact candidates list the entire stabilizer, and Gaussian elimination yields a basis. Even in an arbitrary finite raw dictionary, the stabilizer of a nonempty H has size at most |H|<=N (it acts freely by translation of h0 into H). Thus enumerating all binary branch values of its recovered basis takes at most N branches; polynomial raw runtime does not rely on externally knowing L or the generator's quotient cap. On measured NO inputs this stabilizer is the true E.

### 4.2 Arbitrary e wrong-branch rejection and repeated UP

The full affine odd chart has origin allones. Every original exact physical word is in it. Branch on the actual computed E-basis values in tangent coordinates. On a measured NO lift, the allzero E branch is exactly K0's repeated tangent (double annihilator), while every nonzero E-value branch lies outside K0. For any word in a wrong branch, its tangent is a nonzero complement combination plus a repeated base word, so every physical fiber has selected fraction in [1/2-eta,1/2+eta] after adding the repeated word and allones; complements preserve the interval. Hence all such words have weight beyond N/3 for sufficiently small eta.

The raw solver verifies this independently of the typed proof by actual affine alias grouping: solve the branch equations, compute actual affine offsets and restricted normals, group equal normals, sum min of offset0/offset1 counts in each group. Every physical fiber is contained in one group because the branch tangent is K0. In that fiber each offset bit type occurs at least (1/2-eta)L. Summing group minima is at least sum fiber minima, thus the computed bound >=(1/2-eta)N>N/3. Each nonzero branch is rejected by this actual sound weight certificate, not hidden metadata.

On zero E branch, use the exact same physical original-row unit propagation with equal restricted-normal aliases/fixed zero normals as §6 of the detailed prior proof. The forced B rows propagate b2,b6 actual ones, b4 forced one, other active forced zero; at any one of the genuinely disjoint greedy collision groups two A colors prohibited and a whole actual row forced zero. Thus actual contradiction. Repeated aliases across fibers carry these forces on the raw physical rows independent of sheet rewiring. Every branch of the actual full odd chart excluded, so exact NO. For arbitrary other raw input, even if the computed stabilizer were unrelated to actual fibers, branch equations still partition its full actual odd chart; weight certificates and actual propagation contradictions are sound if all branches rejected, and anything unresolved reports UNKNOWN.

The same blind polynomial algorithm therefore works on the broader measured-generation distribution. A verified YES mask is returned first, so no odd t stabilizer requirement on YES; an actual measured NO has true E from singleton-base heavy and all branches rejected. No hidden Gamma, t, L, base rank, fiber or target information supplied to the raw solver.

## 5. Joint genuine fixed-gap high-girth distribution with high-probability rank acceptance

Apply the previous generic all-word iid lift gap proof to the new NO base bound (2), beta=1/45 fixed. With independent per-incidence bijections at same L=n0^C, it gives with probability1-o(1) true all-word physical nonexact defect >eta_gap N before repair, eta_gap=(beta/100000)^2. Separated typed switches change at most2K original row indicators, so for sufficiently large n0 every word after repair has Q>=eta_gap N/2. For all weight-legal words parity defect D>=2Q/3>=eta_gap N/3. This is a fixed positive original native promise gap, not chart-only. YES repeated exact word remains exact under all typed switches.

The broader measured rank/bias/girth acceptance event in §3 has probability1-o(1) by the rigorous inherited Markov and repair theorem, not constant-only. Intersect with the independently established high-probability gap event; no independence needed. Conditioning on high-probability acceptance preserves probability1-o(1). Thus one may use a capped independent trial generator, verifying its actual rank, all extra-mode bias, connectivity/girth, and reporting failure if no accepted output. Every measured accepted YES is exact; every measured accepted NO has exact NO by raw branch/UP proof, while the specified fixed legal gap is still a high-probability distribution property, not certified by rank/bias alone. This remains an accepted-family theorem, not a proof all arbitrary raw highgirth inputs are such. The common raw decoder polynomially distinguishes the resulting promised family. No new random lift run is claimed.

## 6. Same-size actual finite control and exact multidimensional synthetic arithmetic stress

Standalone no-dependency JavaScript replay:

    c4-abstract-native-AB-arbitrary-Gamma-paired-same-size-greedy-star-NO-blind-heavy-raw-normal-multi-extra-Fourier-synthetic-replay-20261228.js

Fixed non-torus interaction graph t=10 with A_i adjacent to B_i,B_{i-1},B_{i-3} modulo10. The graph is checked connected and all 465 one-/two-edge deletion cases for connectivity (30+binom(30,2)=465), hence verified 3-edge-connected. The YES construction uses same-index M0. The NO maximal greedy groups obtained by scanning actual adjacency produce g=5 disjoint A+two B groups, satisfying bound (1). Both actual native proper connected cubic bases have identical N0=150.

Exact raw base normals computed from the full actual physical GF2 incidence matrix, local formulas compared against every computed readout, active nonzero/distinct and rank tested:
* YES t10: d0=31, active rank11,30 distinct active normals,20 independent private axes; histogram {1:20,2:40,5:10}; heavy mask on10 normal types selects actual W50 and covers all150 true rows exactly, raw verified. t even, so no oddness assumption used by YES shortcut.
* NO t10: d0=21, same active rank11/30 active forms,10 private axes; histogram {1:20,2:5,3:5,4:15,5:5,20:1}; heavy singleton zero, physical mask not exact, actual raw constant/equal-normal UP contradiction in one full scan. Greedy all-word Q≥5, true exact NO; general legal parity lower ≥2Q/3 applies. No full-word brute solve.

Additionally exact **synthetic frequency arithmetic only**, not a new random lift:
For e=3,L_synth=1024, and e=4,L_synth=4096, attach to each actual base material normal a synthetic distribution on all 2^e extra labels with counts L/2^e ±1 along a specified nonzero Walsh character (chosen cyclically by material index). Compute every actual synthetic nontrivial character bias directly, aggregate all raw frequency types, and check heavy full E-cosets exactly. Enumerate every nonzero quotient branch and compute its synthetic actual alias minimum-weight lower bound. No claim these count tables came from an actual incidence lift or meet the asymptotic k cap at those small synthetic L; they are exact arithmetic/control of the multidimensional decoder logic beyond e=1.

Results for each of the same-size bases:
* e3: 1050 exact nontrivial per-fiber character sums, largest absolute signed numerator8 over1024, 7 nonzero branch group-min lower bounds checked, minimum 76712 of153600 physical-count total, all >1/3. YES heavy80 types, NO heavy8 with stabilizer size8.
* e4: 2250 character sums, largest numerator16 over4096, 15 wrong-branch group minima checked, minimum307120 of614400, all >1/3. YES heavy160, NO heavy16 with stabilizer16.

All exact arithmetic comparisons pass. The actual finite base pair verification and these synthetic frequency controls are distinct from the rigorous high-probability random-lift theorem import. No new sampled high-girth graph, raw hard stock, or optimizer tuning.

## 7. Scope

The paired actual native base family now ranges over every verified connected simple 3-edge-connected cubic bipartite interaction graph of sufficiently large size, with same-size exact YES and true all-word constant gap NO via a greedy disjoint collision construction. The common raw decoder applies to their high-girth typed lifts with verified e<=floor(log2L/16) and all nonbase per-fiber nearhalf from the established generic ranklight repair theorem; multidimensional frequency exactness follows by explicit Walsh inversion. Broader rank acceptance is high probability under those existing rigorous random-lift premises, not deterministic from rank measurement alone. Actual fixedgap NO is still highprob conditional accepted and exact NO raw verified on every measured accepted NO output. No generic NP inclusion, arbitrary hard solver, universal applicability, or new rank-safe transfer beyond the stated imported theorem.
