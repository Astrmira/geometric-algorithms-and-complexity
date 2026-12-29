# Linear compatible pair/triple-ratio cubic scalar calibration; strict single-triple rank gain on connected allowed face

NAV / C3 / C7, 2026-12-29. Internal proof addendum to nonproduct compatible-triple cycle-bank cubic calibration. The earlier top-triple multiplicative approach required full exponent rank, rational factors and sign/valuation checks. A new LINEAR system built from actual lower compatible-pair / top compatible-triple ratios can recover a rational normalized cubic scalar from a REAL comparator under a different measured rank condition, even when multiplicative exponent rank is only1. It captures a single nondegenerate active triple (three active cycles) and needs no fourth anchor. Unresolved real roots may use the preceding exact algebraic tensor/rounded-cost backend. No generic rank, coverage, favorable cubic score representation or NP inclusion. Strict proper connected actual low-girth controls, no new raw random stock.

## 1. Actual ordinary face and compatible bank score differences

Use the preceding actual ordinary complete PM face after true forced/unavailable edge substitutions, full physical C colors, Q(M) the number of odd original color counts. A true rainbow Q=C has actual physical D0; a packing selecting one actual edge per odd color has D=N−3Q. Actual reference PM M0, Q0. Acquire the deterministic polynomial bank of real circulation-spanning literal simple alternating cycles from contracted reference paths/W1−W2 as previously proved. Every cycle is a true matching switch. For each cycle K observe Δ_K=Q(M_K)−Q0. For actual vertex-disjoint bank cycle pairs observe mixed score d_KL=Q(M_KL)−Q0−Δ_K−Δ_L. For actual pairwise-disjoint triples observe d_KLR by complete inclusion–exclusion over the eight true jointly switched subset matchings. These are actual material owner scores; incompatible switches are never fabricated. This does not require independent SCC product or an arbitrary parity-constrained PM family.

The comparator is a REAL affine scalar h, anchored h(M0)=0, and cubic Q=Q0+α h+β h²+δ h³ (δ≠0) valid on the whole actual PM face. For t_K=h(M_K) the literal compatible mixed differences necessarily obey
```
d_KL = 2β t_K t_L + 3δ t_K t_L(t_K+t_L)
d_KLR = 6δ t_K t_L t_R.
```
Take hypergraph of observed nonzero compatible triples, active cycles union A. At least three active required, every t_K for K∈A nonzero under comparator. Choose anchor K0∈A, normalize u_K=t_K/t_K0 so u_K0=1. Write recovered/scaled cubic coefficients α',β',δ', κ=6δ' (unknown initially), so top d_e=κ u_i u_j u_k. Prior multiplicative exponent matrix has one row per observed nonzero triple and columns κ plus active u except anchor; it may be rank deficient. We now use additional literal pair observations.

## 2. Linear ratio recovery from actual compatible pair/triple observations

For each ACTUAL nonzero compatible triple e={i,j,k}, define the rational measured ratio
```
r_{e,k} = 2 d_ij / d_e
```
and similarly r_{e,i},r_{e,j} by opposite compatible pairs. These pair scores exist because the whole triple's contracted vertices are pairwise disjoint. Pair d may be zero; only top d_e is required nonzero. Under cubic comparator,
```
2 d_ij/d_e = [2β'/(3δ') + u_i+u_j]/u_k .
```
Indeed divide the exact pair formula by the nonzero top product 6δ'u_i u_j u_k then multiply by2. Set common unknown c=2β'/(3δ')=4β'/κ. Thus each opposite pair/triple yields the LINEAR equation
```
r_{e,k} u_k − u_i − u_j = c.
```
These are literal rational equations across all active cycles plus one common c, with anchor u_K0=1 fixed. There are exactly |A| unknowns (u except root, and c). Perform exact rational Gaussian elimination. Require consistency and FULL COLUMN RANK of this measured linear system. Unknown true REAL normalized u,c must solve it; if full rank their unique values are therefore rational automatically, with polynomial bit complexity by Cramer on polynomially many rational ratios of bounded integer actual scores. No top exponent full rank, prime valuation/integer-exponent cap, GF2 sign-fiber search, or hidden rational original comparator needed under this alternative linear-rank premise. If the system rank is deficient, this method gives UNKNOWN; it is not semantic NO and a different exponent calibration may still work.

Verify each active recovered u nonzero, then choose any nonzero triple e and set
```
κ=d_e/(u_i u_j u_k),   δ'=κ/6,
β'=c κ/4,   α'=Δ_K0−β'−δ'.
```
The scale κ is nonzero, and under the comparator these are true normalized coefficients. Explicit verify all top label and pair label formulas, single-score equations on recovered cycles, and the original ratio equations; no rank test alone accepts the representation. Pair cancellations are allowed. All rational operations polynomial bits under this construction. The actual unknown original affine weights may have been irrational; the covered normalized active values and coefficients are recovered rational because of unique linear system.

### Nondegenerate triple criterion and rank sufficient structure

For e={i,j,k}, rearrange its three equations:
```
(r_{e,k}+1)u_k = u_i+u_j+u_k+c,
```
and analogously for each member. Since all true active u nonzero, under a real comparator either all three r+1 values are zero (DEGENERATE triple with common sum+c=0), or all three nonzero (NONDEGENERATE). A mixed zero/nonzero triple is inconsistent with the contemplated comparator. In a nondegenerate triple, pair ratios immediately give
```
u_i/u_j = (r_{e,j}+1)/(r_{e,i}+1).
```
Thus if the co-occurrence graph formed only by the nondegenerate compatible triples connects ALL active vertices to the root, these literal rational ratios propagate every u uniquely, nonzero, and any equation determines c. This ensures full column rank of the linear system: in any solution linked nondegenerate equalities force the ratios, anchor sets scale, and c then determined. A single nondegenerate active triple of three vertices suffices. More generally degenerate triple sum equations can still make the system full rank; check actual Gaussian rank rather than presuming connectivity necessary. If every triple degenerate, equations reduce to c+sum_{i∈e}u_i=0, so their matrix is exactly the earlier exponent incidence matrix with anchor column removed/replaced by RHS and c column; full exponent rank implies full linear rank in that particular all-degenerate case. No universal linear-rank-from-exponent or reverse implication outside stated scopes.

This also explains the distinction from the earlier ≥4 actual anchor components and full multiplicative exponent-rank recovery: pair information is genuinely useful and may determine values even with only one top triple. No use of logarithms or solving unknown multiplicative ranks.

## 3. Outside cycles, full actual representation/optimizer

Any bank cycle outside active A which forms a measured compatible triple with TWO other calibrated active cycles (all three contracted vertex sets pairwise disjoint) has top mixed difference0, otherwise it would be active. Under nonzero κ and both calibrated factors, its true normalized increment must0; assign0. Merely separately compatible with two others does not suffice if they overlap. Remaining k outside cycles unresolved. Use the previous real-algebraic unresolved-root theorem: each must solve the observed single-score cubic δ'u³+β'u²+α'u−Δ_K=0. Enumerate ALL distinct REAL roots (≤3 each); one branch true under real comparator. Rational roots suffice when they exist as in the controls; otherwise choose real isolated algebraic root and use tensor quotient chosen embedding, multiplication-characteristic zero comparisons and exact rounded-cost cluster optimizer. No rational restriction on unresolved roots now. Cap actual k and return UNKNOWN if no comparator branch passes; no generic low k.

For any assigned branch, verify all actually observed compatible pair/triple and single equations; solve actual rational cycle incidence matrix for scalar arc weights with assigned rational/algebraic RHS evaluated at chosen roots. Because bank spans entire real circulation space, the true comparator's normalized scalar values on all actual perfect matchings equal the recovered affine weights on a consistent true branch. Finally test full actual matching identity Q=Q0+α'H+β'H²+δ'H³ by the signed determinant PIT over that actual ordinary face, polynomial term expansion degree≤3, real embedding exact zero checks when needed. Actual nonzero violation witnesses exact; all-zero amplified trials probabilistic. Bank equation checks alone are NOT sufficient for global acceptance, since overlapping bank cycles needn't be product switches.

Optimize Q via finite score-determined scalar roots and deterministic separating-prime exact cost slices (or certified rounded integer clusters for real algebraic coefficients of H, rational φ), recover actual PM and check original colors and legal packing D. Complexity polynomial for linear calibration and 3^{O(k)} poly(N,input bits,log(1/η)) overall with prior tensor dimension≤3^k, actual reference trials, and polynomial-size bank. No extra multiplicative sign-nullity factor or prime-valuation numeric exponent cap in this linear active route. Rational coefficient bits forced by the unique ratio linear system. True positive witnesses exact; identity/optimality/absence randomized with explicit sample union across cap-bounded branches; measured rank/coverage failure not semantic NO.

## 4. Strict physical single-active-triple carrier with actual exponent rank1 vs linear rank3

Construct three variable components (binary local cycles) labelled i=0,1,2, with two types of repeated actual color gadgets; m≥8 triple copies and r≥2 pair copies per unordered source pair. There is no source-variable mode supplied to the acquisition solver.

* For each of the m copies of the single source triple {0,1,2}, use the earlier genuine cubic gadget: four colors c_e,d_{e,0},d_{e,1},d_{e,2}; choose a distinguished incidence i*. In that component's local mode0 edge use c_e, mode1 private d; at other two incidences reverse (mode0 private d, mode1 shared c). Add one private left/right pair with its fixed-only allowed matching material of distinguished d color. The private d parities are 1−x_i for the three local binary modes, c_e odd iff their sum even. Thus triple-copy contribution to true Q is 4−sum x_i−(x_0 XOR x_1 XOR x_2).
* For each of the3 unordered source pairs and each of r copies, use two actual shared colors c,d with reversed mode0/mode1 occurrence assignment between those two components, as in equality-cycle construction. Both colors odd iff endpoint modes agree, giving contribution 2−2(x_i XOR x_j).

Give each variable component one actual slot (diagonal mode0 edge, shifted mode1 edge of its long bipartite cycle) for each incidence of either type. Thus m+2r slots per component (≥12), allowed cycle endpoints distinct/proper, each variable L/R owner has degree2. Shared c triple colors occur in three distinct components, shared pair colors in two, private d at one actual variable incidence plus at most one fixed-only material with private endpoints. No repeated owner pair. Fixed L/R owners degree1. Total C=4m+6r row IDs per type (variable shores3m+6r, fixed shores m, matching actual colors C), N=3C; initial retained 7m+12r materials and equal degree-slot deficiency5m+6r.

The full local mode cube contains 8 actual PMs, each with all m fixed materials. For h=sum_i x_i (0..3) true total score
```
Q=C−m[h+parity(h)]−2r h(3−h)
 = C −[(13/3)m+6r]h + (3m+2r)h² − (2m/3)h³.
```
The parity polynomial identity on these four integer counts is parity(h)=(2/3)h³−3h²+(10/3)h (or direct triple XOR expression). Private d colors distinguish every mode vector so parity support8. Only h=0 local all0 is rainbow (m,r>0). Every distinct-mode triple coefficient nonzero, no quadratic-of-affine scalar can represent this full local cube. All three variable cycles are independent local modes.

### Connect variable cycles into ONE allowed SCC with one actual connector

Choose a different triple copy e_i for every i (e.g. first3 copies), with its distinguished incidence chosen to be someone OTHER than i, say i+1 mod3. Then its private d_{e_i,i} is selected in mode0 and has only one retained occurrence in comp i (not a forced label). Denote its diagonal slot's color ℓ_i, all distinct. Add 3 actual ring edges from designated left vertex of comp i to designated right vertex of comp i+1, colored ℓ_{i+2} (indices cyclic). Its color's previous private endpoint pair belongs to the third component i+2, disjoint from new edge's endpoints. Ring labels distinct. Thus all retained L/R pairs and L-color/R-color pairs remain proper, designated L/R degrees3, selected private colors degree2, all owner degrees≤3. Equal residual missing degree slots5m+6r−3>36. Complete with forbidden materials only using the previously proved ≤36-excluded donor repair, strict repeated-pair excess reduction, degree preserved. Retained physical graph is connected through the shared triple/pair colors and fixed private pairs; completion preserves. The complete actual ordinary square cubic inventory proper, no high-girth claim. Retained material count7m+12r+3.

Relative to all0/fixed reference, contracted variable graph consists of three disjoint local directed cycles and the connector directed ring visiting each designated vertex. It is single nontrivial allowed SCC (fixed material pairs are isolated forced edges). Every directed simple switch is a local cycle or whole connector ring; any use of ring must visit all three, a local detour returning to same designated vertex would repeat it, invalid in a simple cycle. Thus actual PM family is local cube8 or one ring PM plus fixed edges, total9. The ring replaces designated diagonals by a permutation of same private label multiset, true Q=C as all0. Consequently h from one marker actual edge per local mode1 has h=0 on ring, same cubic relation valid on entire connected allowed face. True parity support8 (ring duplicates all0), exactly two rainbow words including ring. This is an easy finite representation control, no general solver hardness claim.

Relative to ANY local-cube reference, simple alternating cycles are exactly three individual local flips and one connector switch to ring (same symmetric-difference designated-path proof as earlier; connector intersects each local cycle, local flips mutually disjoint). The actual spanning bank necessarily contains all four distinct cycles. The only nonzero compatible triple is the trio of local flips; connector cannot participate in any compatible triple. The earlier multiplicative exponent matrix therefore has only ONE row and three columns, rank1<3, and the earlier complete-product cubic theorem requiring fourth active component does not apply. These are exact structural failures, not implementation failures. The new linear ratio calibration has full rank3.

To see rank directly, in all0 reference the true k=h polynomial has β=3m+2r and δ=−2m/3. Thus c=2β/(3δ)=−3−2r/m. All local normalized increments1, so the single local triple has sum u+c=−2r/m≠0 (r>0). Equivalently observed top difference d_e=−4m and each actual compatible pair difference2m+4r, so r_{e,k}=−1−2r/m and r_{e,k}+1≠0. Single triple NONDEGENERATE implies unique linear ratios and c, rank3. Under arbitrary local reference with old count h0 and anchor local increment λ=±1, normalized u_i are original ±1 /λ, sum=(3−2h0)/λ. Shifted/scaled cubic coefficient gives c'=(c+2h0)/λ. Hence sum+c'=(3+c)/λ=−2r/(mλ) stays nonzero; every local reference favorable. Ring connector is one unresolved cycle; actual single-score cubic roots include true normalized shift (−h0/λ), so a rational branch suffices here. Global identity verification confirms chosen root. Initial ordinary PM may ring exact target, in which case prior actual one-edge forbid reference scan obtains a local PM and rebuilds bank on original allowed face; no target mode orientation provided. In the finite replays below initial ordinary reference happened to be local non-target, so calibration applies directly.

## 5. Exact finite actual signed determinant replay

The standalone companion constructs m8,r2 and m9,r3 deterministic proper physical cube+ring carriers, forbidden completion, all physical degrees3, owner pairs and connectivity verified, independently relabels and shuffles all actual material/owner IDs. Without source phase/target labels it obtains ordinary reference and actual directed cycle bank, computes literal disjoint pair/triple scores, solves the rational linear ratio equations and exact ranks, recovers global scalar via one unresolved rational cubic root, solves actual edge-cycle incidence equations, and evaluates the FULL signed forced-term determinant score identity. Independently all 9 actual PM words' signed matching monomials and score values are enumerated, checking the exact determinant identity, actual parity and all original physical target rows. Integer Hermite real/integer root backend yields finite scalar costs, separating prime, modular coefficient checks via verified local-cube plus ring actual signed matching factors, and actual backfill.

* m8,r2: N132,C44, retained83, fixed8, 52 forbidden repair swaps. Initial actual local reference non-target Q20. PM9, parity8, rainbow2. Bank4, active3, actual nonzero compatible triples1, exponent rank1, linear ratio rank3, nondegenerate triples1, unresolved1. Recovered c=−1/2, κ32, α=−4/3, β=−4, δ=16/3, selected connector normalized root2. Full actual score identity polynomial143 terms tested value0 and independently confirmed all9 matching words. Integer cost set4, separating prime5; all4 coefficient classes exactly checked, true target cost2 with actual D0 original physical counts.
* m9,r3: N162,C54, retained102, fixed9, 59 repairs. Initial actual local reference Q24 non-target. PM9, parity8, rainbow2. Bank4, active3, actual nonzero triple1, exponent rank1, linear rank3, nondegenerate1, unresolved1. c=1/3, κ−36, α=3, β=−3, δ=−6, connector root−2. Full determinant identity173 terms exactly zero, independently all9 true words checked. T4,p5, all4 exact coefficient checks, target cost−2 actual D0.

The finite numerical PIT zero checks are exact arithmetic backed by independent complete actual enumeration, not a deterministic general polynomial identity oracle. The analytic measured-rank theorem applies beyond these strict low-state examples. Comparing exponent rank1 versus linear rank3 is a method parameter separation, not a claim that nine-state instances are hard. No general cubic representation, full ratio rank, small unresolved root count, high-girth or fixed-gap transfer, or NP inclusion asserted.
