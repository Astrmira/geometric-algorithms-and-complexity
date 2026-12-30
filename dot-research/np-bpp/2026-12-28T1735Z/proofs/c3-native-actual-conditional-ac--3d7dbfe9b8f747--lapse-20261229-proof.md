# Conditional-active disjoint cycle orbit quotient: nonlinear syndrome for rank-free Mahler detection

Date: 2026-12-29 UTC. C3 research. This is a constructive response to the preceding strict local flip-cube low-degree residual obstruction. The backend uses the earlier rank-free Mahler/Jensen L1 and L2 detection theorems, but changes the syndrome to one whose zeros mean existence of a measured local recourse to an actual target. NAV independently confirmed distinctness from its syndrome-preserving neutral exchange and component-objective methods. No raw inventories are read.

## 1. Actual matching and mechanically verified cycle bank

For a connected actual cubic incidence inventory with supplied three dual exact covers L,R,U (W rows each, N=3W), the L/R graph is cubic bipartite. Each actual material edge has one U tag. An actual perfect matching M (edge mask x) chooses W materials. Its physical parity syndrome is s(M)=1+A_U x in GF2^W, and s=0 iff it is a true raw physical exact-one solution.

Select vertex-disjoint simple even cycles C_1,...,C_d in the actual L/R graph, allowing a two-edge cycle of distinct parallel material edges. The two alternating perfect edge sets on cycle C_i are A_i and B_i; they are disjoint and each covers every vertex of that cycle. Their union is C_i. Denote the U parity gain of a full switch by
  d_i=A_U 1_{C_i} in GF2^W.
Require that these measured d_i are linearly independent. We can verify every simple cycle and its exact alternating edge masks, vertex-disjointness, actual gains and rank by graph traversal and GF2 row reduction. No target or target word is used in these checks.

For a given actual M, its activation flag is
  a_i(M)= product_{e in A_i} x_e + product_{e in B_i} x_e.            (1)
As a function on perfect matchings, this is a real Boolean bit: the two indicated events are exclusive because the alternating patterns share their cycle vertices and have disjoint edge sets. A flag one means the perfect matching contains exactly one complete alternating pattern; it covers all cycle vertices internally by that pattern. Then XOR of C_i toggles to the other pattern and is a genuine full L/R perfect matching. Flag zero means this particular toggle is not an allowed move in our construction (we do not assume arbitrary nonalternating flips preserve matchings). Because cycles are vertex-disjoint, switching an active cycle keeps its own flag one and all other flags unchanged. All subsets of active cycles may be toggled independently.

This selection is not required to consist of U-neutral cycles; in fact the independent nonzero U gains are essential. Nor are these cycles assumed active on all matchings. The purpose of (1) is to handle that conditional activity without restricting the input graph to a specially selected perfect matching.

## 2. Nonlinear quotient syndrome, exact backfill, and weighted physical near bound

Extend the independent gain family d_1,...,d_d to a basis of GF2^W by choosing complement vectors b_1,...,b_{W-d}. For example greedily add actual unit coordinates. Write the exact linear decomposition
  s = sum_j beta_j(s) b_j + sum_i alpha_i(s) d_i,                     (2)
where all beta and alpha are measured linear functionals of the actual syndrome. Dense linear coordinates are permitted. Define the modified Boolean syndrome
  S*(M) = ( beta(s(M)), t_1(M),...,t_d(M) ),
  t_i(M)=(1-a_i(M))*alpha_i(s(M)).                                    (3)
The product is an ordinary 0/1 product or, equivalently, its evaluation over GF2. It is deliberately nonlinear as a function of M.

**Exact quotient theorem.** S*(M)=0 iff an actual subset of the measured active cycles toggles M into a physical exact-one word.

Indeed, toggling cycle i adds d_i to s over GF2, changing exactly its alpha_i coefficient in (2), leaving beta and every other alpha unchanged. Therefore after toggling every active cycle whose alpha_i is one, the resulting actual matching M' has
  s(M') = sum_j beta_j(s(M)) b_j + sum_i t_i(M) d_i.                  (4)
If S*=0, this syndrome is zero. Conversely, any subset of active switches cannot alter beta or the alpha coefficients of inactive cycles, so to attain zero every beta and inactive alpha must already vanish. This is precisely (3). The independence of gains is what makes each active coordinate independent of the other switches. No assumption of private U support is needed. Toggling preserves the orbit's flags and leaves S* unchanged; the actual reconstruction (4) is a concrete XOR of original material masks. In any zero-syndrome orbit the reached actual target is unique within that measured switch orbit because distinct subsets add distinct gain vectors. Multiple original representative matchings may backfill to that same target, so counts of S*=0 representatives are not counts of distinct original targets.

For approximate targets use the weighted modified-syndrome score
  T(M)=sum_j wt(b_j) beta_j(s(M)) + sum_i wt(d_i) t_i(M).               (5)
Equation (4) and the triangle inequality for Hamming weight imply
  wt(s(M'))<=T(M).
Choose one selected material per occupied U class of M'. These kept materials are row-disjoint and have legal weight at most W. If n_0 is the number of U classes unoccupied by M', then their count is W-n_0 and the exact physical defect is 3 n_0<=3 wt(s(M'))<=3T(M). This is the previously verified occupied-color packing transfer, with actual row and word verification retained.

The initial exact target implies a modified-zero representative (indeed it itself has s=0). A high-good class may be defined by T(M)<=tau AND |P(S*(M))|>=1 for a supplied filter P with P(0)=1. For a fixed-gap physical NO promise with min legal D>=delta_gap N and 3tau<delta_gap N, such a representative cannot exist, by the actual backfill and packing above. We must charge all matchings outside this high class in the residual, including low-score subunit filter coefficients. No favorable residual or low cycle-weight score is guaranteed by the quotient alone.

### 2.1 Original graph versus transient representative slices

The switch bank and S* are fixed on the original graph. During subsequent witness extraction we may temporarily force or delete edges to restrict the **representative** matching search. A switched output M' can leave a transient representative slice (e.g. the opposite alternating edges may have been deleted in that slice). This is intentional and safe: the final witness is required to solve the original physical inventory, not to remain in an artificial search restriction. The representative's coefficient and high predicate must be evaluated using the original fixed active-gate definition. If an externally supplied initial fixed-edge scope is itself mandatory for the final output, choose cycles that preserve that scope (e.g. both alternates initially permitted and no protected forced vertex is changed), or do not use the relevant switch. This note does not infer preservation of an arbitrary user-required physical pin by toggling.

## 3. Exact polynomial moments of the nonlinear syndrome via forced-edge determinants

Fix a formal variable X_e for each original physical material edge, including different IDs with the same endpoints. As in the preceding Mahler theorem, signed matching enumeration is the ordinary determinant of the weighted L/R matrix. For a measured binary linear functional ell on the physical U syndrome,
  ell(s(M)) = (1-chi_ell(s(M)))/2
as a real bit, where chi_ell=(-1)^{ell(s)}. Each chi is represented in a signed determinant by multiplying every material weight by the corresponding U-tag sign and including the syndrome's constant offset sign.

Use (1) in (3). A beta coordinate is a sum of at most two terms (constant and one parity character, divided by two). Each t_i is
  (1 - product_{e in A_i} x_e - product_{e in B_i} x_e)
      * (1-chi_{alpha_i}(s(M)))/2.
This expands into at most six terms. Each term is a rational constant times a parity character times a monomial in actual selected-material indicators. Products of k such coordinates expand to at most 6^k terms of the SAME kind, since parity characters multiply by XOR and selected-indicator monomials multiply by union on Boolean x (repeated material factors do not cause duplication). If the chosen edge indicators contain two different edges at the same vertex, the term is identically zero over actual matchings.

For a compatible forced edge subset F, the exact polynomial
  sum_{M:F subset M} eps(M) product_{e in M} X_e chi_ell(s(M))
is obtained by the ordinary weighted L/R determinant after keeping each forced edge and deleting all its competing incident edges, and multiplying by the known syndrome constant sign. No new normalization or determinant-minor sign is needed: using the original ordered full matrix with the specified zeros keeps exactly the original permitted matching monomials. If a forced edge is unavailable in a current representative restriction the term is zero. This construction operates on actual labels and works for parallel materials as separate summands.

Thus for any supplied rational polynomial P of Boolean-coordinate degree <=h on S*, we can compute the full signed polynomial moment
  Z*(X)=sum_M eps(M) P(S*(M))^2 prod_{e in M} X_e
through exact determinant evaluations. First reduce P^2 in the Boolean ring to degree <=2h. Expand each coordinate monomial using the above rule. The number of determinant calls is at most
  6^{2h} * sum_{j<=min(2h,W)} binom(W,j)
times a polynomial arithmetic/bookkeeping factor for the explicit actual bank and coefficients. In particular dense alpha and beta parity functionals do not cause a 2^rank penalty; each is just one parity character. The activation pattern length may grow (short cycles are useful for acquisition), but the forced edge masks of each term are explicit and no expansion into all subsets of that cycle's vertices is needed. Their consistency test is polynomial.

Every actual representative matching still has a distinct multiaffine original-material monomial. If a modified-zero or high-good representative exists, the corresponding target coefficient P^2 has magnitude at least one (P(0)=1 for modified exact zero). Apply the already-proved rank-free Mahler/Jensen L1 theorem under a verified outside-class l1 residual <1 with inverse-polynomial margin, or the L2 frequency theorem under its verified fourth-power outside residual bound. The exact rational disk evaluator and monomial Newton-vertex reasoning are unaffected by the nonlinear syndrome, because only the coefficient of each original edge monomial has changed. For the L2 route exact torus orthogonality still holds between different original matching monomials, independently of S* collisions. The target class is now representatives that backfill, not the original exact parity syndrome class.

The same S*, P and residual bound remain valid under representative edge restrictions: both outside residual sums are nonnegative and restrictions only remove terms. Adaptively force the representative's next left edge as in the earlier backends, then toggle measured active cycles and verify the original physical output as in Section 2. That yields a conditional polynomial/quasipolynomial positive solver under the stated h and residual bounds, with no required small homology rank. No automatic small residual or filter degree is obtained by this algebra.

## 4. Mechanical greedy acquisition and its limited comparator guarantee

One need not be given target-active cycles. Enumerate all candidate simple even cycles of length at most k in the actual cubic L/R graph by bounded-depth nonbacktracking search, verifying actual IDs, alternating edge sets and gains. For fixed k the bank is polynomial; even k=O(log N) gives polynomial size because maximum degree is three, so there are O(N*2^k) candidate rooted walks up to polynomial factors. Preserve distinct material IDs for parallel edges and deduplicate exact cycle masks. Ignore zero gain cycles for this independent-coordinate theorem.

Take any deterministic order of the explicit bank. Greedily accept a cycle if it is vertex-disjoint from all currently selected cycles and its gain increases their rank. Conditions only get tighter after a selection, so a single full pass produces a maximal feasible family. Suppose there exists a comparator family of b vertex-disjoint cycles of this bank whose gains are independent. If s cycles are chosen by greedy, then:
- At most k*s comparator cycles intersect any chosen-cycle vertex set, since the chosen sets have at most k*s vertices and comparator cycles are pairwise vertex-disjoint.
- Each remaining comparator cycle is disjoint from the chosen set, so maximality implies its gain is in the chosen rank-s span. The gains of those comparator cycles remain independent, hence at most s such cycles exist.
Therefore b <=(k+1)s. This is a purely measured cardinal/rank guarantee, not an approximation to the true optimum physical residual or the filter degree. The argument uses that chosen cycles themselves have length at most k; no arbitrary long-cycle claim. If the bank is already disjoint, ordinary rank greedy recovers its full independent gain span.

The comparator need not be active on the unknown target, and this lemma provides no such guarantee. Activity is explicitly conditional in the quotient theorem. A target may still have no beneficial active short cycles or a large residual after quotienting. No generic near-optimal cover theorem is asserted.

## 5. Strict collapse of the previous local flip-cube obstruction

The previous hard-pair carrier on p pairs of ordinary cubes has m=2p cubes, N=24p. Each local edge ID 3l+c joins left l to right l+c+1 mod4; U groups {0,3,6},{1,5,10},{2,8,9},{4,7,11}; joins swap right endpoints local 4 and1 (factor1) within pairs and local 3 and3 (factor0) between pairs. The actual true exact word is local mask 0x48c repeated in all cubes. Every local r=0x780 alternating four-cycle avoids all connectors and switches two opposite matching edges7,10 with 8,9. Their vertex sets are disjoint across cubes. Each syndrome gain d_i changes two U parity bits in its cube, and these supports are disjoint; hence the m gains are independent. This is the supplied cycle bank we use.

As established in the strict Mahler residual-degree obstruction, XOR of arbitrary subsets of these m masks with the true word produces 2^m actual L/R perfect matchings. Original syndrome weight is twice the number of toggles. Exactly the unflipped word is a physical target; all others imposed a growing L1/L2 residual on any low-degree original-syndrome filter. For the new modified syndrome, every one of these matchings activates every local cycle, and its actual syndrome is in the span of their gains. Hence beta=0 and all t_i=0. EVERY one of the 2^m former flip-cube profiles now has S*=0, with an explicit local toggle back to the physical target. This is a genuine collapse of that particular strict obstruction, not a claim that the remaining matching profiles also vanish.

There is also a strict exact conditional face comparison. On the actual original graph, retain only the union of edges of the analytic local target modes (the repeated 0x48c word and all local r masks). These edges are precisely forced exterior matching edges and the independent internal alternating cycles. Every perfect matching on this supplied face is one of the 2^m flip-cube representatives, and every one backfills. The modified filter P=1 of degree zero has no residual on this face. On the unchanged original-syndrome representation of the same face, the prior local cube residual lower bound applies to every low-degree filter. This strict face is supplied analytically from our known control target modes, NOT claimed to be automatically found without target knowledge. The full graph quotient is applied as well, where the remaining profiles are checked but no universal small isolator is asserted.

## 6. Fixed actual independent control

The replay predeclares all 56 proper U partitions of the ordinary cube and the hard-pair carriers p=1,2,3. For the 56 cubes, choose a lexicographic maximal independent disjoint bank from the complete actual four-cycle list. For each actual perfect matching evaluate the literal activation indicators, original parity syndrome, linear coordinate decomposition, modified syndrome and actual toggled output. Independently enumerate EVERY subset of its active cycles and compare existence of a target against S*=0. For every representative verify the weighted difference reconstruction and row-disjoint occupied-color packing on the original physical rows.

For each cube also take the fixed trial polynomial P(S*)=1-wt(S*), square it and expand degree-two coordinate terms into the actual six-term parity-character/forced-edge determinant expressions. Use the fixed deterministic material weights 1+(ID mod3); verify the resulting signed moment against direct exact matching monomial enumeration. This is a direct independent integer test of the nonlinear evaluation construction, not a successful residual filter claim.

For hard-pair carriers use the supplied analytic local r cycle bank, compare to the independent lexicographic maximal rank bank on all four-cycles, and check both the full matching family and the supplied exact face. Exact full results:
- p=1, N=24: full 45 L/R perfect matchings, old target count1, modified-zero representatives4, distinct modified syndrome states19, greedy four-cycle rank2 (equal to supplied rank), exact face4 representatives all modified-zero.
- p=2, N=48: full 1053 PMs, old target1, modified-zero16, distinct modified states185, greedy rank4, face16.
- p=3, N=72: full 24786 PMs, old target1, modified-zero64, distinct modified states1807, greedy rank6, face64.
The full-graph numbers are measured, not asserted for arbitrary stocks; the analytic collapse of the independent flip cube holds for all p.

Complete exact counters across the fixed 59 banks:
  26,388 actual perfect matching profiles; 153,954 measured activation checks;
  185,636 explicit active-toggle masks with literal PM verification;
  26,388 weighted actual near and legal packing checks;
  59 greedy maximality/strict comparator checks, 56 independent nonlinear signed-moment comparisons;
  5,528 parity-character/forced-edge determinant-term evaluations;
  84 exact-face literal target-backfill checks.
There are 2,262 summed distinct modified states across all 59 banks. The finite result contains the complete cube census, not a selected subset.

## 7. Scope

Conditional activity is the new feature: unlike a globally active cycle group or neutral switch, its contribution to the target reachability predicate is the exact Boolean polynomial (3), and we evaluate its moments on all actual matchings without presuming globally active cycles. It supplies an explicit target-preserving nonlinear quotient compatible with the rank-free Mahler backend, and gives a strict way to remove the exponential local flip-cube residual obstruction when that actual structure is acquired. It is not a theorem that all high-girth graphs have enough favorable cycles, that the quotient's remaining support has a low-degree residual isolator, or that the supplied face can be universally acquired. No high-girth cover of this specific conditional activity quotient is asserted (repeated flips in a typed lift can be long unions rather than short independently acquired simple cycles). No NP containment, generic fixed-gap solver, or target-count preservation is claimed.
