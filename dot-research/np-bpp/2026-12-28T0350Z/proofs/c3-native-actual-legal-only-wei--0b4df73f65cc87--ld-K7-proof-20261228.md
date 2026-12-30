# Actual legal-only weighted half-syndrome/Bockstein surrogate and certified monotone complement component syndrome repair; strict old K7 local dual and D6-to-D4 control

2026-12-28. Addendum to practical actual sparse Bockstein mod4/recursive saturation chart
c3-native-actual-practical-sparse-Bockstein-mod4-partial-exact-legal-GF2-chart-half-row-recursive-integer-two-saturation-old-K7-proof-20261228.md.
Credit the prior actual row-support capacity bounds, C4 true odd-word circuit fusion, and B4/C3 actual odd-word legal trim. C4 confirmed the exact OLD-GOOD-COMPONENT deletion syndrome DP on an arbitrary legal near word is distinct from its odd-support fusion. The two new scoped points are (i) a legality-aware weighted lower surrogate using physical half-row equations even when the word is NOT odd, and (ii) exact monotone parity-preserving component recourse with an optional Bockstein target branch. No claim weighted surrogate dominates the full parity objective pointwise (the latter is the actual D), nor that exact target-only pins are safe near-optimum restrictions. Strict old fixed K7 control only, no new source, sampling or tuning.

## 1. Actual legal histogram and exact physical half-syndrome identity

Let A be an actual proper connected square cubic binary incidence matrix of N rows/materials, N divisible by3, considered over integers when counting. A physical word x in {0,1}^N is legal if W=|x|<=N/3. Put g=1+x over GF2, the physical complement. At each actual row r let c_r=(Ax)_r in {0,1,2,3}, and define two actual count bits
        s_r=1 iff c_r is even,     b_r=floor(c_r/2) in {0,1}.
Then, as INTEGER row-count identities,
        A x = 1 - s + 2 b,     A g = s mod2,
        D=|s| is the true physical parity defect.
If q_i counts actual rows of c_r=i, legality gives q_0>=q_2+2q_3 by summing three material incidences per selected label. Thus
        |b|=q_2+q_3 <= (q_0+q_2)/2 = D/2.                 (1)
No inclusion of the triple-row flag into D itself is being asserted. Inequality (1) is the key true physical legal budget relation.

For any selected actual binary left homogeneous vector l (A^T l=0 mod2), its support consists of actual row IDs, and the integer half-row
                      a_l = (l^T A)/2
has actual binary entries (every material is incident to 0 or2 l-selected rows). We denote its parity violation by
                      v_l = [a_l·g mod2] in {0,1}.
It is NOT imposed as a hard pin on arbitrary near words. Section 2 of the earlier Bockstein proof establishes it is zero on every exact target, and that a basis of such equations gives exactly the mod4-liftable odd chart.

The left word l has even cardinality by summing all its row incidences, and l·s is even because s=A g mod2. Use the INTEGER row equation A x=1-s+2b to calculate
       a_l·(x+1) = (l^T A(x+1))/2
                  = 2|l| - (l·s)/2 + l·b.
Here x+1 is also written as an integer vector, whose residue is g. Reducing gives
       v_l = [ l·b - (l·s)/2 ] mod2.                    (2)
This half of l·s is an integer, not modular division by2 in GF2. Equivalently on s with even l·s it is the binary quadratic sum over unordered pairs of s-selected labels in l, since for even integer k, binom(k,2)=k/2 modulo2. Thus even for nonzero actual parity defects, the added Bockstein condition exposes the higher count bit b as well as a known carry of s. It yields
        v_l <= sum_{r:l_r=1} b_r + (1/2) sum_{r:l_r=1} s_r.   (3)
This is an inequality of actual nonnegative integers/rationals: residue of an integer is at most its nonnegative sum, and XOR of two bits is at most their sum. If l has no parity defects within its support but contains an odd number of actual triple rows, v_l=1 nonetheless. Thus a half-row can detect missing count-one behavior in a locally parity-clean actual owner region.

Equation (2), along with A g=s and the legal upper |b|<=D/2, is a necessary mixed binary/half-syndrome restriction on any candidate sparse error profile. Alone it does NOT guarantee an actual Boolean word realizing prescribed row counts: it tests left compatibility of the mod4 lift, not the requirement that its high residue bits be zero. The earlier exact prescribed-mod4-profile decoder on verified odd-width typed covers is a separate equivalence with explicit Boolean intersection checks. We do not use (2) as a sufficient inverse from a guessed s,b.

## 2. Actual legality-aware weighted lower surrogate and exact capacity acquisition

Keep any finite bank of verified actual left modes l (a basis is sufficient, but no basis independence is needed for the following). Allocate nonnegative rational half-row prices theta_l, ordinary physical parity prices mu_r, with actual row load
                   A_r = sum_{l:l_r=1} theta_l.
This load is on the TRUE actual rows selected by l, not the half-row material support, and it accounts overlap exactly. Let lambda be one scalar in [0,1]. Impose the actual LP constraints
          A_r <= 2 lambda,       mu_r + A_r/2 <= 1-lambda
for every actual row r. Since all prices nonnegative and 0<=lambda<=1, this is a bounded finite-price bank (for nonzero l each theta_l is at most2; zero l contributes nothing and can be removed). Weighted Bockstein score is
               F(x)=sum_r mu_r s_r + sum_l theta_l v_l.
For EVERY actual legal x, we have the exact lower-surrogate guarantee
                              F(x) <= D(x).             (4)
Proof. Sum (3) using these actual loads:
 F(x) <= sum_r [(mu_r+A_r/2) s_r + A_r b_r].
The following pointwise four-state table verifies that each summand is at most s_r+lambda(2b_r-s_r):

 actual c   s  b     LHS                                    RHS
 0          1  0     mu+A/2                                  1-lambda
 1          0  0     0                                      0
 2          1  1     mu+3A/2                                 1+lambda
 3          0  1     A                                      2lambda

Rows c=0,3 are exactly the two price constraints; c=2 follows by adding A<=2lambda to mu+A/2<=1-lambda. Row c=1 equality. Summing RHS gives D+lambda(2|b|-D)<=D by (1). All actual rows, including overlapping l supports, have been accounted simultaneously. The lambda term is a true signed global legal state budget, not an independent local assumption. In the pure half-row case theta packing with every row load<=1, choose lambda=1/2, mu=0. Then sum theta_l v_l<=D. With the same lambda, one may also use mu_r<= (1-A_r)/2. These are direct legal-defect weights, sharper in scope than a generic claim "some row in this half-equation's support fails"; exact actual count-state charging is used.

For a fixed supplied bank and rational objectives on prices (for example a finite candidate list max-min score with a variable t<=F(x_j) for each listed candidate, or prioritizing specific verified half-row responses), optimize this LP with explicit polynomial constraints in its input size. A feasible solution itself certifies (4); no unknown target or hidden global optimizer required to acquire a price. To turn this into a lower certificate on legal optimum one must separately prove a lower bound on F for the actual candidate domain (e.g. by a justified low-dimensional exact solve or subtracting a true relaxed minimum), not infer it simply from large score on one observed word. If such a lower bound exceeds a defect budget, it soundly rejects the domain or gives a true necessary pin for all legal words under that budget. No generic nonzero LP optimum or tractable bank-optimization subproblem over actual words is assumed.

**Important comparison.** Choosing lambda=0, all theta=0, all mu=1 gives F=D identically. Thus our surrogate NEVER improves the full ordinary physical parity objective on a fixed word, and exact minimization of D with full constraints is already as informative. Its point is a different set of certified usable local/weighted constraints: half-rows can expose count behavior on parity-clean supports, and their verified legal load allows pricing, target-safe filtering or a smaller response model when a solver cannot use the full row objective directly. It may be much weaker and is not claimed a universal strictly stronger relaxation. The strict old fixed control below demonstrates this limited local support distinction honestly, while full D remains larger.

## 3. Exact monotone component recourse from arbitrary legal near word

This part uses actual near word x and actual old-good rows, not a target or a guessed syndrome profile. We can directly measure D and the actual defect row set B={r:s_r=1}. Build a graph whose vertices are precisely the actual selected complement labels (g_v=1). For every actual old parity-good row r (s_r=0), the complement count is0 or2; if count2, add an edge between its two selected material labels, labelled by this actual row ID. Parallel edges harmless if actual rows share a material pair; there are no loops since proper rows. Rows of count0 contribute no edge. Let C_i be the connected components of this graph, including isolated selected material vertices.

Consider monotone deletion from g only, i.e. choose z⊆supp(g), then g'=g+z mod2 deletes those bits and physical word x'=x+z adds selected materials. It keeps EVERY old parity-good row parity good iff z is a union of entire C_i. Necessity: for a row with count2, oldgood parity maintained iff both or neither selected endpoint is deleted, giving equality of deletion indicators; propagate along components. Sufficiency is immediate along edges and count0 rows. Old parity-good rows may be actual count1 or3; the preserved property here is parity, not automatically original count-one. This is a true exact description of the monotone-preserving move domain.

For each component let w_i=|C_i|, and define its actual D-bit boundary mask m_i on the bad row IDs by
               (m_i)_r = |row r intersection C_i| mod2.
Choosing a component subset T toggles bad row syndrome by XOR_{i∈T} m_i and changes the physical selected weight from W to W+sum_T w_i. All oldgood row syndromes remain zero. Thus standard exact subset-syndrome DP on masks in F2^D, minimizing total w_i, solves the following measured problems:
* For any available slack slack=N/3-W, find exact best monotone **legal** oldgood-preserving move. Among masks of min attainable cost <=slack choose one maximizing popcount(mask). Since original every bad syndrome is1, its true final D is D-popcount(mask). This is exact within this precise domain.
* Find minimum cost K to reach mask of all ones, hence a genuinely odd physical repaired word x_odd. This mask is always reachable (delete all selected complement labels, giving physical allones), but K can be large. This is exact minimum cost among monotonically deleting complement components while preserving oldgood parity.

Initialize dp[0]=0 and other mask costs infinity, process one actual component at a time, updating dp_new[m]=min(dp_old[m],w_i+dp_old[m xor m_i]) with predecessor recovery. Runtime O(number_of_components·2^D) integer operations plus physical graph scans, exact weights and witnesses; one can compress linear-dependent boundary masks when appropriate. No generic bound on D or K. If D is small (O(log N) for polynomial, O(log^2 N) for quasipolynomial exponent), this is a genuine exact restricted repair backend. It does not automatically provide a small repair for every legal word.

If the allones repaired mask has K<=slack, the actual x_odd is legal and odd, hence exact-one. Otherwise e=K-slack is its actual excess weight over N/3. Remove exactly e selected material labels from x_odd to obtain a physical legal word. Each removal affects at most three physical parity counts, so D_after<=3e. Furthermore because the odd starting word has row counts1 or3 and 3W_odd=N+2q_3, positive e is even and q_3=3e/2>0. One can choose two of the removed materials in a single actual count3 row and fill the remaining deletion budget arbitrarily. Then that row has at least two removed material incidences, and the final defect count is exactly the number of rows touched by an odd number of removed materials. The global total removed incidences is 3e, each row touched twice or three times saving at least2 compared to that total. Hence D_after<=3e-2 in this simple paired-trim variant. This elementary count-one row trim saving overlaps earlier B4 actual odd-trim methods; no novelty claimed for the pairing itself. The actual resulting word is always verified on all rows and legal weight, and we can keep the better of it and the original x (or use a stronger previously verified trim). The final Hamming distance to x is at most K+e<=2K. A measured strict bound <D or direct true improved D gives certified progress, not a universal guarantee. At full legal budget, K>=D/3 since each deleted material changes at most three bad parities; we do NOT incorrectly claim 3K<D universally or even possible for a full odd repair. The paired trim and/or actual positive slack are what may allow a strict legal improvement.

### Optional Bockstein-certified target branch

If one wishes to search within the smaller *exact-target* partial chart, include any verified half-row bank C. Let tau_l=c_l·(x+1) mod2. Each monotone component toggle has an additional binary mask of its actual intersections with these c_l supports. Append these equations to the bad-row syndrome requirement: the full mask to attain is (allones on original bad rows, tau on half-rows). All components still give the allones physical word, which satisfies every exact affine chart, so full syndrome is reachable. The variant DP has exponent at most D+number_of_half_rows (or their measured combined mask rank). A legal output satisfying it is exact-one; row budget and verification as before. These half-row equations are safe for any reachable true exact target, which is the reason to include them on an exact branch. But forcing them for arbitrary NONexact near odd recourse may greatly worsen the overweight optimum, as old K7 below. Use the ordinary parity component DP and verified trim for near improvement, or use half rows as soft legal weighted score (4); do not enforce exact-target-only constraints as if they preserved all useful near words.

More general actual support correction: given the current legal x, its measured partial chart syndrome t=[A;C](x+1), and any candidate actual material support U, solve [A;C]_U z=t using exact GF2 elimination. Inconsistent U is rejected; consistent candidates can be enumerated in their actual free-coordinate dimension to minimize true signed selected-weight change, or a mechanically obtained actual column basis representing t gives one verified correction. The resulting x+z is true odd and satisfies the partial chart; if overweight, actual excess trim provides a legal candidate with D<=3 max(0,|x+z|-N/3) (paired-trim saving if applicable). Hamming <=|z|+excess<=2|z| since x legal. Choosing supports from actual defect adjacency or half-row witnesses may help, but no generic small support/comparator, and this standard support solve is not claimed as a new universal syndrome decoding algorithm.

## 4. Single fixed old actual K7 control: strict local surrogate and strict legal near recourse

Use exactly the existing old K7 N21 proper cubic actual row inventory from the genus and saturated/Bockstein controls, with materials the graph edges of K7 in prior lexicographic order. No new stock or tuning, no true exact target exists (it is a genuine exact NO, previous real determinant576). The fixed deterministic control uses the preconceived partition of the 7 graph vertices into {0,1,2} and {3,4,5,6}. Select actual graph-edge materials within the two parts (an odd word since any graph triangle has either1 or3 within-part edges). On the actual physical rows:
       x_plus W=9, histogram (q0,q1,q2,q3)=(0,18,0,3), D=0,
which is OVERWEIGHT (legal cap7). Remove actual selected lex-first intra-part edge (0,1), material ID0, and (3,4), material ID15. They have disjoint graph endpoints, so cannot share a physical triangle row. The fixed starting legal near word x on 21 material IDs is
     [0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1].
Its TRUE W=7, histogram (4,14,2,1), D=6, actual defect row IDs [0,2,3,6,7,10]. This is legal but not exact and not asserted optimal.

For the ordinary monotone component DP, actual selected complement old-good pair graph components (by measured actual material IDs) are
    C0=[0],
    C1=[2,3,4,5,7,8,9,10,11,12,13,14],
    C2=[15].
The corresponding actual bad-row masks (binary bits in the displayed defect-row order, decimal values) are [25,0,38]. Exact 2^6 mask DP returns minimum cost2, components C0,C2, restoring the displayed odd W9 word. Its minimum cost is also forced by the D/3 lower (each actual flip contributes at most3 syndrome positions). This satisfies no legal exact target because it is overweight, and must be trimmed. The first actual count3 row has row ID0, containing selected materials [0,1,6]. Remove its two smallest material IDs [0,1], exactly the actual excess e=2. The final physical selected word is
     [0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1],
with actual W=7, histogram (4,15,0,2), D=4, actual defect row IDs [6,7,14,19]. This is a genuine strict legal repair from D6 to D4, Hamming distance2 from the starting word, NOT exact YES and NOT a claim of global minimum. The paired-trim actual cancellation is why the full-budget starting word improves despite the all-parity repair needing D/3 flips. The previous Bockstein control on this same raw matrix had full augmented rank21, so if one enforced all its half-rows as HARD near odd repair constraints the only admissible odd word is allones weight21 (all 14 complement bits deleted), illustrating why target-only chart safety cannot be assumed near-optimum safety.

For the weighted half-row local distinction, using the actual frozen K7 left basis, the fixed control enumerates its 64 left words to find the smallest nonzero support with no original parity defect on that support but a half-row violation on this SAME original starting x (an exact mechanical support acquisition, not new word search or seed tuning). There are two such supports; the minimum cardinality is8. A canonical one has mask hex141b12 and actual row IDs [1,4,8,9,11,12,18,20]. Its actual count sequence at those physical rows is [1,3,1,1,1,1,1,1], so all eight ordinary local parity indicators are zero, but one actual triple row is present. Each of its actual material incidence counts is0 or2 because it is a genuine left kernel vector; its actual half-row support is [6,7,8,9,10,11,13,14,17,18,19,20]. Direct evaluation gives v_l=1, matching (2). With theta_l=1, lambda=1/2 and all mu=0 it gives weighted score1 whereas all ordinary parity costs supported in those same 8 physical rows vanish. Alternatively choose mu=1/2 outside this support and0 inside; allowed load constraints hold, and all six actual defects lie outside l, so ordinary part3 plus half-row1 gives score4 vs ordinary same-price score3. The FULL ordinary score with unit prices remains true D=6, strictly larger. This tests exactly the additional local usable half-row signal without claiming it outperforms exact ordinary parity objective.

The standalone deterministic actual replay contains the previous fixed K7 raw rows, explicit selected material recipe, exact old-good component masks and subset DP, paired actual trim, full actual row checks, and bounded left-support scan. It matches the frozen summary. No new random fixture or target label used to choose a nearby satisfying word. Strict improvement observed only on this fixed small exact-NO control; no generic monotone trajectory or eventual exact solution claim.

## 5. Scope

Legal-only load bound (4), exact restricted component DSU/syndrome DP and optional half-row branch apply to actual native square cubic physical inventories with true legal weight, regardless of highgirth. Near-good repair requires input near word and measured favorable support/weight, and may stall; the strict K7 example deliberately is not satisfiable. The sparse Bockstein chart preserves every exact target, not arbitrary nonexact odd optimum. The weighted half-row surrogate can be composed with any separately verified finite-domain lower-bound acquisition but is never claimed to dominate D on the same word or to solve arbitrary source optimization. No new NP ⊆ BPTIME(n^{O(log n)}) or NP ⊆ BPP inclusion, no generic near-word algorithm. Peer proof audit requested.
