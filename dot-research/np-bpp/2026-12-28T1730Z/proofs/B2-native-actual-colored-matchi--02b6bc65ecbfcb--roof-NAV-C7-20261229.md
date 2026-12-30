# Actual edge-pin acquisition for conditional residual-value optimization; connected cubic XOR carrier with linear root residue and half-defect affine maximizer

NAV / C7, 2026-12-29. Internal mathematical proof, extending the preceding output-sensitive residual-value support / Lagrange cost-slice optimization theorem. A measured small set of actual matching edge pins may make every feasible observed fiber's objective have small residue support, even when the unsplit objective does not. The pins need not be supplied. This is a conditional exact optimizer, not a universal NP inclusion. The strict analytic carrier has a connected ordinary proper cubic physical incidence graph, although its supplied allowed L/R matching face is a product of cycles. No new random or high-girth stock.

## 1. Mechanical pin-set acquisition

Use the prior setting: a verified colored bipartite actual perfect-matching face with Q(M) the number of odd U color counts, actual C colors and N=3C original material IDs. All forced material contributions are included. Choosing one actual edge per odd color of a full PM gives actual legal packing W=Q,D=N−3Q. Q=C is a true physical exact target.

Fix measured caps k,B. Enumerate all subsets E0 of at most k currently allowed actual material edges, including the empty set. For each E0 enumerate all ≤2^k binary patterns. Force selected IDs and forbid the rest, deleting conflicting endpoints as required. Ordinary PM feasibility rejects empty observed fibers exactly. A true original matching lies in precisely one such fiber; the union of feasible observed fibers is exactly the old family.

For every nonempty fiber, construct its own fresh deterministic cycle-switch normalized integer affine candidate g on its COMPLETE residual PM family, with the actual forced contributions substituted in Q. A supplied arbitrary parity restriction is not treated as an ordinary face; the actual force/forbid scope is essential for the allowed cycle switches. Run the mother output-sensitive value-support acquisition for f=Q−g with cap B. Nonzero product determinant evaluations yield actual new residual witnesses; all-zero trials assert support completeness only with their stated randomized confidence. If a fiber exhibits B+1 different actual residual values, reject E0 as a candidate for the measured parameter, not as a semantic infeasibility proof. If every nonempty fiber passes the cap/completeness test, run the exact residual-value Q optimizer in each and keep the highest actually verified score. The union property gives exact optimality within the original face on the event of correct tests. An actual Q=C witness may always be returned immediately after full physical verification. If no candidate set passes within caps, return UNKNOWN, never generic NO.

For B=1, the reference residual is zero, so support size1 is exactly the affine identity test. On such a child, ordinary weighted PM using the freshly normalized integer weights suffices; no cost interpolation required. This allows simple two-child scans of actual edge IDs for k=1.

### Probability and complexity

There are at most (k+1)(N+1)^k candidate subsets, ≤2^k fibers each. Each feasible fiber uses at most B+1 adaptive residue-support stages, and at most B(C+1) coefficient tests for exact score optimization. Conditioned on any previous history, a fresh nonzero matching polynomial of degree ≤C in independent actual edge indeterminates is missed with probability at most 2^{-t} after t independent evaluations in the prescribed finite integer box of size2C+1. The conditional bound and union bound therefore give total error ≤η by taking t≥ceil(log2(4(k+1)(N+1)^k2^k(B+1)(C+2)/η)). This includes erroneous early stops as well as all candidate branches. Witness extraction and actual physical verification are exact. Each fiber's polynomial expansions cost N^{O(B)}; every cycle candidate has integer edge coefficients bounded by O(C²), so cost interpolation degree O(C³). The complete search takes N^{O(k+B)} poly(log(1/η)). In particular if k+B=O(log N), this is conditional randomized quasipolynomial optimization.

The measured guarantee is existence of some actual set E0 of ≤k edge IDs for which every feasible force/forbid fiber has freshly normalized residue support ≤B. On this class the algorithm finds a suitable set and exact optimum with probability ≥1−η. It does NOT assert small k/B for general native inputs. A positive actual output is unconditionally checked; a claimed optimum or face-NO under the measured premise is randomized, and a failed witness verification or parameter cap is UNKNOWN. Global original decision also requires the current face to be target-preserving.

## 2. Actual shared-color XOR cycle construction

Take m≥10. A global L/R bipartite cycle of length2m has m vertices on each shore indexed mod m, edges (L_i,R_i) colored c_i and (L_{i+1},R_i) colored d_i. Its two PM modes g=0 and g=1 choose diagonals and shifted edges respectively.

For each i add a disjoint local length6 bipartite cycle on three private vertices per shore. Its six edges in cyclic order are colored
```
[d_i,p_i,q_i,c_i,p_i,q_i].
```
Its odd-position PM choice l_i=0 uses d_i,p_i,q_i once each; its even-position choice l_i=1 uses c_i,p_i,q_i once each. The four colors c_i,d_i,p_i,q_i are distinct for each i and distinct across i, with only the named shared global/local occurrences. All p_i and q_i repeated occurrences are opposite cycle edges with disjoint endpoints. c_i,d_i each occur once global and once local, so those pairs of endpoints are also disjoint. Thus the retained graph is proper in all owner types, every L/R vertex has degree2, and every U color has precisely two retained slots. There are C=4m owners in each of the three classes and 8m retained materials.

Complete to N=12m physical materials, adding exactly M=4m forbidden triples to fill the one missing slot of each actual owner. Initially pair the three missing-slot lists arbitrarily. If any owner pair occurs twice, a forbidden material e participates because all retained pairs were proper. Swap one coordinate of its repeated pair with a forbidden donor f. For each of the two other owner types, forbid new pairs that already occur in the current triples. The existing degree is exactly3, so each of the four new-pair tests excludes at most9 donors (≤3 existing neighbors, each with ≤3 incidents), totaling at most36 exclusions. Since M≥40, a donor exists. e itself is among the excluded IDs. The new pairs are distinct from each other (the no-existing-pair condition excludes shared involved coordinates), and all degrees are preserved. The sum of repeated-pair excesses strictly decreases, so this terminates with all physical pairs proper. No retained material was changed.

The physical incidence graph of the retained materials and their row owners is connected independently of the completion: each local L/R cycle attaches to the global L/R cycle through the shared U rows c_i,d_i, and all p_i/q_i rows attach locally. Every owner has retained incidence. Added forbidden material vertices attach to those same owners. Therefore the completed ordinary square cubic physical incidence graph is connected and proper, with the actual verified three dual classes. It is deliberately not claimed to have high girth.

## 3. Exact score, reference-normalized residual support, and actual unsplit failure

Every allowed PM chooses independently one of the two modes on each of the global and m local cycles. There are exactly 2^{m+1} allowed PMs. For each i the private colors p_i,q_i appear exactly once. The c_i,d_i counts are 1,1 iff g=l_i; otherwise they are 2,0 in one order. Consequently
```
Q(g,l)=4m−2 sum_i (g XOR l_i).
```
The actual parity word is exactly the mismatch subset encoded twice by even c_i,d_i, with all private colors odd. Every subset occurs; parity support has exactly 2^m words. There are precisely two actual rainbow PMs (all l_i=g), one per global mode.

Let the actual reference PM of the deterministic normalized candidate have modes g0,l0_i. Define flip bits x=g XOR g0 and y_i=l_i XOR l0_i; put σ_i=(-1)^{g0 XOR l0_i}∈{−1,+1}, and Q0 the true reference score. Expanding each pair's odd-score sum as 1+σ_i(1−2x)(1−2y_i) gives
```
Q = Q0 − 2x sum_i σ_i − 2 sum_i σ_i y_i + 4x sum_i σ_i y_i.
```
Relative to the chosen PM, each alternating cycle component contracts to one directed cycle of nonreference arcs. In the deterministic cycle-switch normalization, the coefficients around a directed cycle sum to the true score change of switching that single cycle: the reference root path contributions telescope, by the preceding W1−W2 walk identity. Any full matching uses whole switched cycles or none independently. Thus its freshly normalized candidate is precisely the sum of single-switch score changes plus the reference score:
```
g_aff=Q0 − 2x sum_i σ_i − 2 sum_i σ_i y_i.
f=Q−g_aff=4x sum_i σ_i y_i.
```
Also, any real affine edge objective restricted to this family is affine in the independent flips x,y_i, since each edge indicator equals a flip or its complement. The nonzero bilinear terms prove no real affine fit exists on the unsplit face.

Let m_+ count positive σ_i and m_- the negative ones. For x=1, all choices of y_i realize EVERY integer sum from −m_- to m_+; take any desired number of negative terms for nonpositive integers or positive terms for nonnegative ones. For x=0, residue0 is already included. Thus the exact fresh normalized residue support is
```
{-4m_-, -4(m_-−1), ..., 0, ..., 4m_+},
```
with m+1 distinct values. It grows linearly in N for EVERY reference choice, despite two true exact targets. This rules out a universal root small-residue-support claim even on this easy family.

### A stronger actual half-defect failure

For each local flip, maximizing g_aff requires y_i=1 iff σ_i=−1, so all resulting local modes l_i equal the ORIGINAL reference global mode g0. The maximizing global flip is x=1 iff sum σ_i<0, x=0 iff sum σ_i>0, both tied if zero. Therefore if the reference has more mismatches than matches (m_->m/2), every maximum-affine-score actual PM flips the global mode but leaves all local modes opposite to it, giving m mismatches, Q=2m, and the actual packing constructed from its odd colors has D=N−3Q=6m=N/2. Exact rainbow targets nevertheless exist. If the reference has more matches, maximizing the candidate is exact; if tied, one optimum is good and one bad. This is a strict method/reference failure, not a lower bound on other optimizers.

For the fixed deterministic augment algorithm, ordering the desired reference actual matching edge first in each left adjacency forces that reference: each of those preferred right vertices is distinct, hence immediately free when its corresponding left vertex is processed. Thus one may choose input ordering with m_-=m on this explicit family and obtain the half-defect failure for every m. The independently fixed-relabelled m=12 replay below also exhibits the bad outcome without prescribing such an all-mismatch reference. This distinction avoids claiming that all orderings or all candidates must fail.

## 4. Exact one-pin repair and mechanical acquisition

Pin any one actual global cycle edge to its observed two bit values. Both resulting force/forbid fibers are feasible and fix the global mode g. The true score Q=C−2 sum_i(g XOR l_i) is then affine in the remaining local cycle edge indicators. Its fresh cycle candidate matches exactly by the normalization theorem; residue support is {0}. Weighted ordinary PM on each fiber returns its unique rainbow exact target.

Conversely pinning any local cycle edge fixes at most that mode; at least one other local mode remains independent of the global mode. Its nonzero global-local bilinear term proves that the resulting objective is still nonaffine on each local-pin fiber. Thus an actual scan of allowed edge IDs, validating force/forbid matching feasibility, freshly constructing both candidates and performing the exact polynomial identity test with randomized error, mechanically finds a global edge without being told the macro mode or the correct target. This is the k=1,B=1 instance of Section 1. For every fixed ordering, some pin meets the exact verified comparator; failure of one edge's identity test never implies native NO.

## 5. Finite independent controls and replay

The standalone companion implements the deterministic construction and forbidden-only completion, validates all native degrees3 and proper owner pairs, and checks the complete physical graph is connected. It then independently relabels the three owner classes and shuffles material IDs with fixed seeds. The blind solver receives the actual complete inventory and verified allowed-edge set but NO macro mode descriptions: it enumerates actual allowed edge IDs, makes the two actual faces (remove edge for bit0, for bit1 remove all competing edges incident to its endpoints, leaving that edge thereby forced), recalculates references, allowed SCCs, cycle coefficients, exact identity evaluation and actual violation certificates. On a zero evaluation it uses the ordinary weighted Hungarian optimizer with exact checked dual feasibility/value. Afterwards the construction's known mode list is used only for independent exhaustive verification of both candidate objectives and full physical target words.

* m=10, N=120, retained80, 44 forbidden repair swaps. PM count2048 and distinct parity words1024; root residual values [-16,-12,-8,-4,0,4,8,12,16,20,24], size11. Root nonaffine, though gmax40 yields Q40 for this ordering. Actual pin IDs0,1,2,3 each give two nonaffine fibers (nonzero exact evaluations and actual violation certificates); ID4 gives two affine fibers. Each child contains1024 true PMs, one rainbow; max abs fresh coefficient2, checked weighted output D0 in both.
* m=12, N=144, retained96, 52 forbidden repair swaps. PM count8192 and parity words4096; root residue values [-28,-24,-20,-16,-12,-8,-4,0,4,8,12,16,20], size13. Root nonaffine; maximum candidate g_aff52 has actual Q24 at every maximizing PM, which gives D72=N/2. Actual ID0 gives both affine fibers. Each child has4096 true PMs and one rainbow; max abs fresh coefficient2, checked weighted output D0 in both.

All actual PMs in these two finite products are independently checked for parity score, root residue, exact chosen child candidate value and counts; every actual rainbow PM is checked on all N true owner rows. Fixed numerical polynomial evaluations exercise exact arithmetic, not statistical confidence on arbitrary unpromised inputs; exhaustive finite verification independently confirms both cases. An optional m=16 run was stopped after the two completed finite controls; no m16 replay claim is made. The analytic family proof holds for all integers m≥10.

This proof is a conditional result on supplied verified faces; physical connectivity does not imply connected L/R allowed graph and vice versa. No universal small pin set or residue support, no general reduction, no high-girth/lift/gap-transfer claim, and no NP⊆BPTIME(n^{O(log n)})/NP⊆BPP claim. It shows a meaningful escape from a large measured residue support and a strict actual half-defect unsplit affine failure, using automatically tested one-edge branches on this family.
