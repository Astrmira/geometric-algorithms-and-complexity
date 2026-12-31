# A local radial-growth bound for primal strong ball nets, without scale or precision assumptions

## Theorem

Let P be N distinct points of R^d, d fixed, K_0=k≥1, R=N/k. Fix H≥1 and any 0<η≤1, possibly depending on P or k. Consider **all** individual true Euclidean balls B=B(c,r), of unrestricted centers and radii, satisfying

     w(B):=|P∩B| ≥ k,       |P∩B(c,(1+η)r)| ≤ H w(B).

There exists a subset of the original physical labels that hits all these **unexpanded** B and has size

     O_{d,H}((N/k) [1+ln(1/η)]).

It is enough that each selected query separately have this growth property; P need not be a doubling measure and a different query can fail it. The same proof handles open or closed balls; the count hypothesis uses the chosen convention, while all auxiliary snapped objects fit strictly inside the expanded ball. Radius zero closed singletons can be hit by taking P in the only nonempty case k=1; open zero radii are empty. There is no bit bound, global radius list, minimum-separation, IID, prescribed center atlas, or assumption about directions or power margins. For fixed η the upper is linear in R; for η=(ln R)^(-a) it is O(R[1+ln ln R]); for η=R^(-o(1)) it is o(R ln R). This is a subclass bound, not the general free-ball linear-net theorem. The proof uses bounded VC dimension of true balls and elementary Euclidean grids, **not** the preceding directed-mark incidence theorem.

## 1. Dyadic size band, padded grids, clustered hits

First work at one threshold K with K≤w(B)<2K. Its expanded physical stock is then ≤2HK. For each radius r>0 choose T a dyadic power with r≤T<2r. Put

     g=g_T=η T/[128(1+sqrt(d))].

Use all 3^d nested dyadic grids obtained, independently per coordinate, with boundaries 2^l(n+u(−1)^l/3), u∈{−1,0,1}. Parent boundaries occur among child boundaries; at each scale the three boundary patterns in one coordinate are spaced by one third of the cell side. Every closed ball of radius g lies in a single half-open cube Q of one of these grids with side 6g<side(Q)≤12g: choose that dyadic side and in each coordinate a shift whose boundaries avoid the coordinate interval of length 2g (it meets at most one of the three patterns). These are fixed grids across all scales.

For each grid take all *inclusion-maximal nonempty physical footprint sets* P∩Q among its cubes with ≤2HK labels. There are only finitely many different footprints since P is finite; no infinite unary chain prevents selecting a maximal label set. These footprints are pairwise disjoint within this grid because cubes are laminar, even if two cubes with different side lengths have the same labels. Thus among footprints having ≥K/2 labels there are at most 2N/K. On each of those choose a constant-size strong VC net for true ball restrictions of relative mass ≥1/(4H). Their union over 3^d grids costs O_{d,H}(N/K). This part uses neither random sampling nor pairwise geometric separation of the actual query spheres.

For any physical query B at scale T, round c to its nearest point z of (g/sqrt(d))Z^d, so |c−z|≤g/2. Choose ρ a positive integer multiple of g with r+g≤ρ<r+2g (exact equalities permitted at the lower edge). The closed snapped ball U=closed B(z,ρ) contains every true hit of B and lies within distance r+5g/2 of c. For any p∈U, the physical ball closed B(p,g) and the entire padded cube Q covering it in the preceding construction lie strictly inside B(c,(1+η)r), since every point of Q is within 12 sqrt(d)g of p and (5/2+12 sqrt(d))g<ηr. Consequently Q has at most 2HK labels. If closed B(p,g) contains ≥K/2 *actual hits of B*, a maximal low-mass ancestor footprint containing P∩Q has at most 2HK and carries those hits. Its fixed guard already hits B. Hence every still-unhit B obeys, for every p∈U,

     |P∩closed B(p,g)|≤2HK,      |P∩B∩closed B(p,g)|<K/2.

This claim applies in particular to physical labels p∈U that themselves are true misses. It would be insufficient to check only p∈B when counting future block memberships.

## 2. An accessible radius library at each physical label, independent of spread

For each p∈P put m_p(t)=|P∩closed B(p,t)| and declare a dyadic T accessible precisely when

     m_p(g_T) ≤ 2HK,        m_p(3T)−m_p(g_T) ≥ K/2.

For every p∈U∩P of a residual B, these conditions hold. By §1 fewer than K/2 of the ≥K true hits are in closed B(p,g_T); all are within 2r+5g/2<3T of p. Thus the outer annular mass is actual, regardless of how many inner labels are nonhits.

Each p has at most (1+4H)L accessible levels with

      L=1+ceil(log_2(384(1+sqrt(d))/η)).

Indeed sort integer dyadic exponents by residue mod L. For two successive levels T<T' in one class, g_{T'}>3T, so their shells (g_T,3T] are disjoint and all earlier shells lie inside the current small ball. For any final level in a list of length t in this class, the t−1 preceding disjoint shells contribute ≥(t−1)K/2 physical labels inside its small ball of mass ≤2HK. Hence t≤1+4H. This applies to every finite sublist and so bounds the whole, even for unbounded scale ranges. The factor L is O_d(1+ln(1/η)). The proof is based on stock mass change at the same p, not on storing every numerical dyadic level between the smallest and largest possible radii.

## 3. Counting snapped ball blocks and paying for them logarithmically

For dyadic T, z∈(g_T/sqrt(d))Z^d and positive ρ∈g_T Z, T/2≤ρ≤T+2g_T, define candidate physical blocks

      A(T,z,ρ) = {p∈P: T accessible at p, |p−z|≤ρ}.

Keep used/candidate blocks with K≤|A|≤2HK. Each residual true B has such a witness: §2 gives A=U∩P for its selected parameters, while B⊂U⊂B(c,(1+η)r), as far as physical labels are concerned. Thus B hits at least K labels of A, i.e. a ≥1/(2H) fraction. The witness block can include genuine misses and is not asserted to be a subset of B.

For an accessible T at p, any candidate containing p has center at distance ≤2T, and its coordinate mesh is g_T/sqrt(d). There are O_d(η^(-d)) such center positions. There are O_d(η^(-1)) allowed radii. By §2, total candidate names per label are O_{d,H}(η^(-(d+1))[1+ln(1/η)]). The sum of candidate incidences divided by K bounds the number of kept (even tagged) blocks by

       M ≤ C_{d,H} (N/K) η^(-(d+1)) [1+ln(1/η)].

This step uses no finite count of all empty grid cubes or all physical scales.

Sample physical labels globally with probability p_0=min(1,C_{d,H}ln(2/η)/K). In the nontrivial p_0<1 branch, each kept block A has expected sample count between u=C_{d,H}ln(2/η) and 2Hu. At fixed relative threshold 1/(2H), the chance the sampled labels fail as a true-ball guard on A is at most C'_{d,H}(1+u)^{v_d}exp(−a_{d,H}u). Indeed binomial size below u/2 has an exponential Chernoff bound; conditional on size m≥u/2 the uniform m-subset has no worse failure probability than m independent draws augmented to a uniform m-subset. The ordinary VC double-sample inequality for actual balls gives a polynomial in m times exp(−const·m), decreasing past a fixed threshold; take the probability coefficient sufficiently large. Choose C_{d,H} so the displayed bound times η^(-(d+1))[1+ln(1/η)] is O_{d,H}(1), uniformly 0<η≤1. This is possible since u is proportional to ln(2/η), absorbing every fixed polynomial and the extra logarithm.

Repair each failed block with a constant-size true-ball strong guard at relative threshold 1/(2H). Regardless of dependence between blocks, expected repair cost is O_{d,H}(N/K). Initial sample cost is O_{d,H}((N/K)ln(2/η)); if p_0=1 the same bound already covers selecting P. Add the clustered-hit guard from §1. Taking a realization no larger than expectation gives the claimed band cost. Finally use K=2^j k, j≥0 through K≤N, and sum independent band nets; Σ_j N/(2^j k)≤2N/k. Thus no assumption on the full sizes of the original heavy rows or on preservation under trimming is needed.

## 4. Interpretation and comparison

For every fixed H and η=R^(-o(1)), there is a sublog strong net that removes all low-growth queries, so every remaining true heavy query has **more than H times its own current mass** after expanding the radius by just 1+η. Hence it gains more than (H−1)w(B) previously missed physical sites in a thin outer annulus. This is an inverse necessary condition for full logarithmic hardness, not a statement that any particular physical query is hard or that the heuristic net size is optimal in η.

For reference, the earlier empirical doubling-measure packet T5395 starts from a fixed law, local thickness and large random samples; T5570 gives common-stencil actual packing bounds and product-law restrictions. Here the condition is instead the query's actual empirical outer-growth ratio on arbitrary fixed stock; no IID or product assumption or interior miniature-ball lower count is present. The monograph's 11-contacts “outsiders” proposition uses a different per-hit witness involving other queries and directional motion; this proof counts actual physical labels newly admitted by dilation of the *same* query and imposes no access to other queries. No priority claim against the external literature is made.

Exact physical replay: 782 distinct three-dimensional integer sites, 676 true queries and 1,057,264 actual power tests. 439 low-growth rows pass, 237 actual high-growth queries are excluded; the constructive checks cover 16 clustered rows and 423 dispersed rows. The latter yield 34,933 accessible candidate member checks, including 470 genuine nonhit members; 175,950 label/scale tests validate the residue count on the finite range. The nested padded-grid guard replay uses five distinct maximal low-mass footprint keys. The integer replay uses g=ηT/512 and cubic grid mesh g/2 in d=3, which conservatively satisfy the proof's strict containment inequalities (and uses the corresponding larger residue stride). All 439 assigned queries are hit in the finite guard replay. These tests do not establish optimality or estimate asymptotic constants.
