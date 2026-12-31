# Localized expected Delaunay density and mass-weighted fixed-partition deficiency flow

Two proved localization statements that are compatible with shielded disjoint-copy dilution, unlike the withdrawn global normalized deficit-flow-window guess. They give an exact spatial/atlas diagnostic for true 3D ball hardness and an appropriate local weighted conservation candidate. They do not prove the conjectured shared atom entropy or the general short-bit C2 upper.

## 1. A single global sample controls arbitrary overlapping label blocks

Let P be an N-label GP stock in real R³ and k≥1. Let a finite collection A of genuine stock-label subsets Q⊂P be specified, each of size |Q|≥k. The Q's may overlap arbitrarily. A query of interest is any true ordinary ball B such that for at least ONE of these prescribed blocks Q,
                          |B∩Q|≥k.
The query is allowed to hit other blocks and caps outside this block; it need not be geometrically contained in it. Put R=N/k, R_Q=|Q|/k. Let D_Q be the expected number of actual ordinary Delaunay edges of a Bernoulli 1/k sample of Q (for sizes ≤3 use all pairs). Define
                       Λ = (1/R) Σ_(Q∈A) (D_Q+R_Q).
Then there is a single physical strong net for all queries of interest of size
                   C R min{k,1+ln(2+Λ)}.                     (1)
If the family of queries is empty the assertion is trivial. All weights in Λ are in original label counts, never the number of points in a geometric bounding box. The result pays logarithmically for overlapping atlas loads, not a separate union of full nets for every block.

Proof. For each Q fix actual strict ball representatives of all the distinct query traces restricted to its labels (closed-boundary traces first adjust to strict). This finite list of real bounded spheres can be enclosed in a sufficiently large box for Q. Choose four generic exterior scaffold sites enclosing Q, so far that every local representative center is closer to every Q label than to any of its scaffold sites. These are fixed per Q proof devices, not hitting labels. They may differ among Q.

Sample the ENTIRE original P globally, independently at probability p=t/k with t≥2; when t≥k/2 take all P. For each block separately consider its actual sample S_Q. It is Bernoulli p on Q; any correlations between different Q are immaterial to the sum of expected local repairs.

If S_Q is empty, repair that entire block by a local VC strong ball-net of relative threshold k/|Q|, at cost O(R_Q ln(2+R_Q)). This ensures every query of interest with this witness block is hit. Its expected cost is
               O(R_Q ln(2+R_Q)e^(−t R_Q))=O(R_Q e^(−t/2))
because R_Q≥1 and t≥2.

If S_Q is nonempty, augment it by the four scaffold points, and use the exact tangent-sphere cover lemma from the expected Delaunay density theorem: any missed local representative ball with ≥k Q labels shares at least k/4 of its actual hits with the genuine conflict list of one true finite augmented Delaunay tetrahedron. Each actual core nearest-site Voronoi cell is bounded by the scaffolds, so the real tangent power is an affine combination of at most four physical Voronoi-vertex powers. Repair each such tetrahedron whose actual Q-conflict size q≥k/4 with a genuine local ball net at threshold k/4, of cost O((q/k)ln(2+q/k)). The same repair can safely be performed regardless of whether S_Q is empty; the previous separate all-Q repair handles that case.

For every possible physical scaffold/original support tetrahedron with no conflicting fixed scaffold, its actual occurrence has probability p^h(1−p)^q, h≤4 nonfixed Q supports. Comparing with baseline p0=1/k gives ratio at most t⁴ exp(−(t−1)q/k). The geometric mass tail times repair cost, summed as in that previous theorem, bounds the expected repairs for block Q by
                         O(t⁴ e^(−c t) D_aug,Q),
where D_aug,Q is baseline expected actual augmented tetrahedron count. Actual augmented Euler gives tet count ≤edge count; original-original edges belong to the genuine unaugmented Delaunay graph of S_Q, and edges involving the four scaffolds are at most 4|S_Q|+6. Hence
                         D_aug,Q≤D_Q+O(R_Q)
since R_Q≥1. This bound is valid even for baseline samples with no original site, and we did not introduce any original fixed seed per block.

Summing the local repairs and empty-block repairs over all Q gives
                O(t⁴ e^(−c' t) R Λ).
Choose t=C_1[1+ln(2+Λ)] for a sufficiently large absolute constant, so these expected costs are O(R). The initial shared sample costs tR regardless of the number of blocks. Some realization plus its physical repairs hits every original query with the prescribed block witness. This proves (1), with the all-label fallback when t≥k/2.

For a relative witness condition |B∩Q|≥α k, simply rerun the same theorem at the threshold ceil(αk). The block sizes and baseline probability then use that local threshold. No statement about an approximate geometric projection of B is needed.

## 2. True spatial multigrid consequence

Suppose an original query subfamily consists of true ordinary balls of radii in a bounded interval [r_min,r_max]⊂(0,∞), each having ≥k actual stock hits. Let L=O(1+ln(r_max/r_min)) denote the number of relevant dyadic side lengths. At each side a use the eight actual shifted cube grids, choosing coordinate shifts independently from {0,a/2}. Every ball B of radius r can choose a dyadic a with 8r≤a<16r. Its coordinate projection interval has length 2r≤a/4; the two shifted wall families alternate at a/2, so at least one chosen family has no wall on that closed interval, and the ball is contained in the interior of a grid cube of side a. One can choose the shift with additional positive boundary slack. Every actual true hit of B lies in that physical cell. Take A to consist of the actual stock-label subsets of all heavy (≥k) cubes across these grids/scales (identical subsets can be deduplicated if desired). Every label has at most 8L incidences, so Σ R_Q≤8LR.

Formula (1) now gives the genuine spatial-scale localized density bound
        τ_k(family) ≤ C R min{k, 1+ln(2+L+Σ_Q D_Q/R)}.        (2)
This applies without any minimum spacing and for arbitrary radius intervals. The number of global Delaunay edges between unrelated far-away pieces is absent from (2); it measures expected actual density within physically relevant local blocks. In a short-coordinate polynomial-radius window L=O(log N), if an actual full-log subfamily exists, (2) forces Σ_Q D_Q≥R^(1+δ(c)) when L=R^o(1). It does not require a single cell of global size R to have that many edges, nor claim that density is sufficient for hardness. The proof does not multiply sample construction cost by the number of grids or scales. It remains compatible with the shielded disjoint-copy family, whose graph can have vanishing normalized GLOBAL density but substantial mass of localized dense blocks.

If A is a genuine fixed disjoint partition, one can also run separate local density or atom nets to obtain the potentially sharper mass-weighted logarithmic bound
   τ ≤ C R Σ_Q (|Q|/N)[1+ln(2+D_Q/R_Q)]
for queries selecting a single heavy block. Discard blocks smaller than k. This bound weights density by data mass instead of by squared mass from a uniformly random pair across unrelated components.

## 3. Exact mass-weighted fixed-partition deficiency flow conservation

Let P=⊔Q be ANY fixed disjoint partition of the labelled stock. It is chosen once and does not change with scale. Write w_Q=|Q|/N. Ignore pieces |Q|<2, whose pair deficit has no role. Define the genuine deficiency curve f_Q(m) for every integer 2≤m≤|Q| as in the preceding flow packet: the expected missing pair fraction of a uniform m-subset of Q, a nondecreasing function between zero and one. For each dyadic k_j=2^j≤N, let R_{Q,j}=|Q|/k_j. For pieces with |Q|≥k_j set
       a_{Q,j}=max{2, floor(R_{Q,j}/2)},
       b_{Q,j}=min{|Q|, ceil(2 R_{Q,j})}.
Then a≤b; for size-two pieces both are two. Define the local weighted flow
        Ψ_j(A) = Σ_Q w_Q [ f_Q(b_{Q,j})−f_Q(a_{Q,j}) ],
summing only |Q|≥max{2,k_j}. It is always nonnegative and it obeys
                         Σ_j Ψ_j(A) ≤ 4.                      (3)

Indeed expand the window increment into sums of local adjacent-size differences f_Q(m+1)−f_Q(m). A fixed m≥2 lies in a window [a,b) only if
                      m/2 < R_{Q,j} < 2(m+1).
Here the ratio of upper to lower bounds is ≤6, so there are at most four consecutive dyadic choices of j. Thus each local nonnegative difference is counted at most four times. Telescope all local differences to at most one, then weight by w_Q and sum ≤4 because Σ w_Q≤1. The actual f_Q comes from true Delaunay blocker death and is not a proxy definition.

This is a non-diluting exact energy candidate for a fixed partition: equally sized unrelated copies have weights 1/J rather than 1/J², and their local deficiency increments contribute their true average. However (3) alone gives no upper bound on their strong nets, and a different arbitrarily chosen partition at every j could reuse the same budgets without control. Turning (3) into a meaningful C1/C3 theorem would require one actual geometry-dependent hierarchy that resolves across-cell mixed queries at acceptable cost and charges local flows only once. An entropy increment such as |Q|Φ(Q)−Σ_child |child|Φ(child), where Φ(Q)=min{B(Q),ln²(2+|Q|)} and B(Q) is a compatible intrinsic precision potential, would telescope algebraically, but this by itself supplies no geometric mixed-conflict bound. A hierarchy with antichain local masses and genuine transport of the flow budget is a research direction, explicitly not an asserted solution.

## 4. Independent exact physical controls

check.js uses three actual GP integer stocks, 15 overlapping actual stock-label subsets, and independent exterior scaffold data. It enumerates 6,530 true circumsphere support tetrahedra and 3,664 actual local sample masks. It checks 26,584 real original-edge containment comparisons, the actual augmented T bound, 90 rational block occurrence expectation identities and 12,555 support probability-factor checks. It also directly enumerates global sample masks and verifies the sum of local expected augmented tetrahedra for overlapping blocks in 18 cases (correlation does not alter linearity of expectation). All 15 empty local samples are represented. Finally 480 true real grid-confined sphere queries (174 actual stock hits) verify the shifted-cube containment geometry and 96 exact grid partition load identities. These verify exact geometric and sampling identities, not a generalized C2 bound or new energy hypothesis.
