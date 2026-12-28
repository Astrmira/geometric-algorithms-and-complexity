# Actual mixed A/B odd optimum ⇒ all-word fixed integer gap via verified expansion of the interaction graph; constructive clean partial matching and sparse T-join retraction

Frozen 2026-12-28, C4. Companion to c4-actual-native-mixed-AB-cubic-full-normal-support-stabilizer-blind-active-private-plane-parser-exact-global-odd-chart-Tjoin-verified-ranklight-loggirth-lift-proof-20261228.md, 26,651B, independently reviewed Graph §§1–5 PASS. That proof mechanically recovers the true repeated chart on measured rank-light lifts of arbitrary mixtures of the actual A/B-good/B-forced blocks, parses the physical normal-plane dictionary, and minimizes original odd-word defect by weighted T-join. Positive minimum odd defect alone does NOT certify an all-word/fixed legal gap. The present new theorem supplies a quantitative bridge on a **verified expanding base interaction graph**. It works for any actual base mixture and arbitrary designated incident edges, not only the earlier explicitly disjoint colliding two-star configurations. The graph retraction is constructive on any actual base input word; no arbitrary lifted legal optimum or universal expansion is claimed. No new raw stock/lift run.

## 1. Setup and actual clean block responses

Let Γ be actual connected simple 3-edge-connected cubic bipartite interaction graph with t vertices on each shore, n=2t vertices. The actual native proper square cubic base from the companion has N0=15t=(15/2)n rows and materials. Each A block uses the four positive rows and six material edges of the 2×2 bipartite endpoint graph with two parallel edges on each diagonal; local active color labels [0,0,1,2,1,2]. Each B block uses six positive rows, nine actual material labels, and two private color rows, either type good or forced (as in the complete companion). Each actual Γ edge yields one shared color row with two actual A materials and one actual singleton B material. Arbitrary independent slot permutations allowed.

For any binary physical base word y, define integer defect

    Q(y) = # actual original physical row IDs whose selected count is not 1.

No parity or weight requirement on this word. Let Q_loc count failed actual positive/private rows, and Q_sh count failed actual shared rows, so Q=Q_loc+Q_sh (partition of true physical rows). A block is dirty if any of its local positive or private rows fail; at most d≤Q_loc dirty blocks since these actual local rows are disjoint across blocks. Every other block is clean.

At a clean A, all four positive rows exact implies a true perfect matching on its 2×2 material endpoint graph: either choose one of a0,a1 and one of a4,a5, or choose a2,a3. In both cases exactly two DISTINCT active colors supplied one each, and one omitted color supplied zero. Call its omitted interaction edge its desired edge. At a clean B, six exact positive rows imply exactly three selected materials, the two exact private color rows each consume one, so exactly one of its three active singleton edges selected. Its selected interaction edge is its desired edge. In B-forced, clean implies this is its designated slot0: its local true parity solution forces physical b2=b6=1 (the companion homogeneous tuple has zeros at these coordinates); these two selected positive material edges leave only b4=(1,4) to cover the two remaining positive row vertices. Thus selected active edge is exactly b4, which is active slot0. This uses clean actual rows, not a guessed source assignment.

For an edge e=AB whose two endpoints are clean, its actual shared row has count

    (1 − 1_{e desired by A}) + 1_{e desired by B}.

Therefore if the shared physical row is exact, one endpoint desires e iff the other does; if both desire it must be exact. This is exact actual material counting.

Make M the set of Γ edges mutually desired by two clean endpoints. It is a genuine matching because each clean block desires one edge. Every endpoint included in M is clean, and if a B-forced node is matched then M uses its designated forced slot0 (so pays no forced penalty). No need to solve a matching at this step: M is directly read from the arbitrary physical word and its true clean blocks.

Let U be Γ vertices unmatched by M and k=|U|=n−2|M|, even. Every dirty vertex is unmatched. If a clean vertex is unmatched, its desired edge either touches a dirty vertex or the actual shared row fails (if both endpoints clean and row exact, the mutual desire would be in M). There are ≤3d clean endpoints adjacent to dirty vertices; for every failed shared row there are at most two clean endpoints desiring its edge (in fact at most one when both clean, but not needed). Thus

    k ≤ d+3d+2Q_sh ≤ 4Q,   k≤n.                       (1)

This uses actual disjoint owner counts. It is NOT claiming that every partial matching extends to a perfect one with a small local exchange.

## 2. Sparse parity retraction via nearest BFS balls on a verified expander

Assume Γ has a verified closed-neighborhood vertex expansion constant α∈(0,1]:

    |N_Γ[S]| ≥ (1+α)|S|  for every nonempty S⊂V, |S|≤n/2. (2)

This is a hypothesis/certificate, not inferred merely from cubicness, high girth, or connectedness. Section4 gives a polynomial exact rational sufficient verification from its actual graph Laplacian.

We prove an elementary general graph lemma. For any even set U of k vertices (k>0), there exists a constructively obtainable edge subset J with odd-degree set exactly U and

    |J| ≤ k [ 1 + (ln(n/k)+1)/ln(1+α) ].               (3)

If k=0 use empty J. No assumption on location of U, same-side/same-color or pairing given.

Construction: when s≥2 even unmatched marks remain, let r(s)=floor(log_(1+α)(n/s))+1. The actual closed ball of radius r(s) around any mark has size strictly greater than n/s: by (2), repeated growth factor≥1+α while previous ball ≤n/2; if ball exceeds n/2 earlier, it is already >n/s. If s such balls were pairwise disjoint, their union would have >n vertices. So some two intersect, giving a pair of marks at graph distance≤2r(s). Find a nearest pair by actual BFS, choose any shortest path, and remove these two marks. Repeat. Paths may intersect, use other still-marked vertices internally, or repeat edge IDs across paths; no disjointness required. XOR the chosen actual paths (symmetric difference of edge sets) to form J. Every path contributes odd incidence at its two endpoints only, so ∂J=U over GF2. Cancellation can only reduce |J| below summed path lengths.

Write m=k/2, a=ln(1+α)>0. Path length sum bounded by

    Σ_(j=1..m) [2 + (2/a)ln(n/(2j))]
       = k + (2/a)[ m ln(n/2) − ln(m!)]
       ≤ k + (k/a)[ln(n/k)+1],

using ln(m!)≥m ln m−m (integral of ln). This proves (3). Nearest BFS and XOR path backfill polynomial; no generic high minimum odd-distance lemma used. This is **parity** repair not a perfect matching augmenting path: degree3 at some vertices allowed and charged in the actual odd cost. It avoids any unsupported assertion that short alternating paths necessarily preserve a hard forced matching.

## 3. Exact actual odd objective and robust all-word bridge

The companion's exact actual base odd-chart minimum Q_odd is

    Q_odd = min_(Z⊂E(Γ): all vertices odd)
               [ Σ_(e∈Z) w_e − 3t ],
    w_e = 3 + c_e ∈ {3,6}.                              (4)

Here c_e=3 precisely if e is a B-forced nondesignated edge (three true repeated-zero rows {0,l_e,l_e} in its projected row dictionary); otherwise0. Core vertex active plane multiplicities4 (A) and2 (B), so cost count3 at a vertex is r_v(deg−1)/2. Private-plane rows always attain 0 defect for any active odd profile by choosing their exclusive labels, and all actual material backfills verified. This is exact original physical integer count on odd words, not a surrogate for arbitrary y. For any Γ perfect matching, Q_odd≤3t=N0/5; Hall ensures a perfect matching exists.

For the arbitrary physical word y of §1, form actual partial M and J from §2 using U unmatched. Let Z=M Δ J. In GF2 its incidence parity is allones because ∂M is 1 on matched vertices,0 on U and ∂J=1 on U,0 elsewhere. Therefore every Γ vertex has selected degree1 or3 and (4) gives an actual original odd physical word by its exact private backfill. Every e∈M has w_e=3 since it uses only a clean preferred B choice, including the correct designation for every matched forced B. Since all w_e between3 and6, symmetric difference gives

    Q_odd ≤ Σ_(e∈M)3 + Σ_(e∈J)6 − 3t
          = −3k/2 + 6|J|
          ≤ 6|J|.                                     (5)

Indeed edges removed by XOR only decrease the upper bound, and overlap cannot worsen it. If k=0 then M is a perfect matching with no forced cost and Q_odd=0. Thus every actual y can be retracted constructively to an odd physical word of defect at most (5). This does not assert small physical Hamming distance between y and reconstructed word (private phases and entire local blocks may change); it controls the TRUE integer row defect only.

Define f_n(x)=x[1+(ln(n/x)+1)/a] for 0<x≤n and f_n(0)=0. This function is increasing: derivative 1+ln(n/x)/a positive, and continuous limit0. Equations(1),(3),(5) yield universal actual base inequality

    Q_odd ≤ 6 f_n(min(4Q(y), n)).                       (6)

For normalized q=Q(y)/N0 and δ=Q_odd/N0≤1/5, if q≤1/30 (so 4Q≤n because N0/n=15/2), set x=30q=4Q/n. For q=0, (6) forces δ=0. For q>0,

    δ ≤ (4/5) x [ 1 + (ln(1/x)+1)/ln(1+α) ].           (7)

This is a stronger implicit monotone bound, with q log(1/q) behavior at small q. An explicit rational conservative gap follows:
* for 0<x≤1, x≤sqrt(x), and x ln(1/x)≤sqrt(x), since setting z=sqrt(x), 2z ln(1/z)≤2/e<1 by elementary max;
* for 0<α≤1, ln(1+α)≥α/(1+α)≥α/2, integrating 1/(1+s) or using monotonic derivative.

Then RHS(7)≤sqrt(x)(1+4/α), and hence

    q ≥ δ² / [30(1+4/α)²].                            (8)

If q>1/30 then (8) holds trivially because 0≤δ≤1/5. Thus for ALL actual binary base words, including nonodd/overweight, a measured exact positive odd optimum δN0 certifies

    Q(y) ≥ β N0,   β = δ²/[30(1+4/α)²].              (9)

If δ tends to zero, β also tends to zero; this does NOT imply fixed positive gap from exact NO or mere positive Q_odd. If expansion α and normalized odd optimum lower δ both bounded below by positive constants for a family, (9) gives fixed β>0 independent of N0. No restriction to explicit collision groups or planted known target. This is the central gap bridge: a polynomial exact structured odd optimizer plus a verified graph expansion certificate gives a true all-word gap proof, not just odd/packing gap. The constants deliberately loose and independent of any conjectural source-hardness statement.

The same argument yields a closer nonlinear upper transfer (6) from any all-word defect bound to a verified odd output; on base expanders, if some unknown word has q=o(1), optimal odd q_odd=o(1). Since the exact T-join optimizer finds that optimum, no hidden comparator needs to be read. Conversely, an optimal odd word trims to legal D≤2Q_odd, as in the companion. This is not a universal optimal legal solution formula.

## 4. Mechanical expansion witness

Given actual Γ (known generation graph or recovered exactly by raw plane parser), one sufficient expansion certificate is a rational positive ℓ such that

    L_Γ − ℓ(I−11^T/n) is positive semidefinite.          (10)

L_Γ is actual unweighted Laplacian of the recovered simple cubic graph. This is exact rational PSD feasibility for a fixed claimed ℓ and checkable in polynomial bit complexity by symmetric rational elimination/LDL (zero pivot in PSD requires zero corresponding offdiag; otherwise negative quadratic witnessed). It certifies nonzero Laplacian eigenvalues ≥ℓ, but no floating threshold reliance.

For set S size s≤n/2, let v=1_S−(s/n)1. Then v^T L_Γ v=|δ_Γ(S)| (true crossing edges), ||v||²=s(1−s/n)≥s/2. Equation(10) gives |δ_Γ(S)|≥ℓ s/2. Every outside neighbor meets at most3 such crossing edges (actual cubic degree), hence |N[S]\S|≥ℓ s/6. Choose α=min(1,ℓ/6)>0. This proves (2), with explicit rational α usable in (9). No claim optimal expansion certification; if no suitable constant witness ℓ supplied or found, inequality with measured small ℓ is still valid but may give no fixed gap.

For actual mixed family the raw support/plane parser recovers graph H=Γ exactly up to permutation; generator can compute exact Q_odd via T-join on its true base and test δ/rational lower. One may verify a chosen rational ℓ by exact arithmetic. This is entirely mechanical on actual base construction, no hidden original row type or source word assumed by decoder. For arbitrary raw stock where the full mixed base/typed hypotheses are not verified, cannot conclude all-word gap merely from a graph observed in one affine slice.

## 5. Legal parity gap and generic verified log-girth lift transfer

For a legal cubic base word W≤N0/3, row count histogram s0,s1,s2,s3 satisfies

    3W=s1+2s2+3s3 ≤ N0=s0+s1+s2+s3,
    s2+2s3≤s0.

So actual parity defect D=s0+s2 and integer defect Q=s0+s2+s3 obey Q≤(3/2)D. Hence base legal D≥2βN0/3 whenever (9) holds. No row-count conflation.

To get genuine high-girth promised NO, use independently audited generic theorem in B2-native-generic-iid-typed-cubic-integer-defect-gap-entropy-transfer-seven-Fano-mode-highgirth-two-sided-raw-root-packing-proof-20261227.md §§1–5. Its hypothesis ANY proper connected square cubic base with actual all-word integer gap β>0 fixed is met exactly by (9) when δ,α have fixed positive lower bounds. For independent uniform bijections along every actual base incidence, before any repair, theorem gives

    Pr[∃ physical binary word with Q≤ξ N] ≤
          (L+1)^(11 n0) exp(−β n0 L/24000),
    ξ=(β/100000)²,  N=n0L.

For fixed β and polynomial L=n0^C with C≥64 this tends to0. Actual separated same-type switches ≤K=o(N) change at most2K row counts for any fixed word, so after repair whp all words have Q≥ξ N/2 and all legal D≥ξ N/3. Repeated exact base words persist on YES. Compatible independent ranklight/nearhalf theorem gives actual log-girth and measured full-support accepted charts; the earlier companion decoder computes exact full-odd optimal Q on those accepted lifts and distinguishes exact YES/NO without relying on entropy gap certification. The fixed legal gap itself is a **high probability distribution theorem** for verified generators satisfying base expansion and fixed δ, not an automatic consequence of rank acceptance or raw odd optimum. No arbitrary accepted rare lift gap claim, no claim that arbitrary cubic base is an expander.

For these mixed bases any time δ>0, decoder proves actual exact NO, but to assert fixed-gap NO as needed for the B2 promise one must have constant base δ,α in this new theorem (or prior separate all-word gap witness such as disjoint collision groups). The new bridge is broader and verifiable, without introducing any new NP hardness claim.

## 6. Scope / controls

The companion's fixed raw mixed controls N45/60/150 gave exact Q_odd=0/3/3 and legal D=0/2/2. No new raw enumeration here, and these three finite values are not an asymptotic fixed δ family. For illustration, (6) is a constructive statement for *every* graph and arbitrary actual base word under (2), including dirty blocks and any forced slot choices. Unlike prior collision witness it derives a lower bound from the globally optimized odd objective even if conflicts involve a larger Hall obstruction. No assertion that the resulting δ always linear on NO, nor that arbitrary highgirth sources meet the mixed parser. General all-word gap among arbitrary native graphs/NP inclusion remains open.

The proof is self-contained except the previously independently reviewed generic iid lift gap and ranklight repair imports, applied within their exact hypotheses. Standard graph BFS, parity incidence, T-join path cancellation, and Hall matching credited; new contribution is actual clean physical-block partial matching with all disputed owner rows accounted, sparse parity repair in Γ, and fixed all-word gap extracted from the blind true odd optimizer's measured value and an exact expansion witness.
