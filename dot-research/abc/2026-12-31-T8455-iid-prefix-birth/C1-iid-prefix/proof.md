# Distribution-sensitive C1 all-prefix upper from true iid Delaunay edge births

This is a consequence and extension of the expected-Delaunay-density strong-net inequality, with a new simultaneous prefix coupling. It gives a broad conditional class of stochastic distributions for which one fixed-law all-prefix full-log lower is impossible. The condition is on true Euclidean iid Delaunay graph complexity; it is not a distribution-free theorem, nor an assertion that the known fixed-law lower examples satisfy the condition.

## 1. Assumption and conclusions

Let X_1,X_2,… be iid with a fixed real probability law μ on R³. Require that every finite sample is almost surely distinct and GP (no four coplanar, no five cospherical), as holds for an absolutely continuous law. For m≥1 let e_m denote the number of genuine Euclidean Delaunay edges of m iid sites from μ (all pairs if m≤3). Assume there are fixed C_μ>0 and a≥0 with
                 E_μ[e_m] ≤ C_μ m [ln(2+m)]^a
for EVERY m≥1. This is a geometric condition on the real sample law, not on one preferred heuristic graph or a rescaled point order. The case a=0 is expected linear Delaunay complexity. The moment curve, despite its linear strong nets, does not satisfy the condition because its actual Delaunay graph is complete; the hypothesis is sufficient, not necessary.

For P_N={X_1,…,X_N}, threshold 1≤k≤N, R=N/k:
(i) At any FIXED N,k, 
       E τ_k(P_N) ≤ C'_\mu R[1+a ln ln(4+R)].
In particular a=0 gives expected O_μ(R).
(ii) If a=0, for the dyadic scales k_j=2^j≤N the expected normalized squared energy is
       E Σ_j (τ_{k_j}(P_N)/R_j−C)_+² ≤ O_μ(1+ln N).
(iii) Almost surely, for ALL sufficiently large prefix lengths N and ALL integers 1≤k≤N simultaneously,
       τ_k(P_N) ≤ C''_{\mu,a} R min{k, ln(2+R), 1+ln ln(4+N)}.       (1)
The constant is deterministic from the law hypothesis but the starting prefix index can depend on the iid sequence, as usual in an almost-sure assertion. On every fixed polynomial R-window [N^α,N^β], α>0, this is O_μ(R ln ln R). Consequently one cannot obtain a fixed-factor full-log lower anywhere in such a window eventually under such a law. This does not say that arbitrary μ has even a sublog net bound; strong singular laws may violate the graph hypothesis.

We make no claim that this replaces sharper existing distribution-specific results with special structure (e.g. fixed Gaussian law upper or individual cylinder models), nor that the selected nets are one common prefix order. The simultaneous statement concerns the individual minimum strong net at each N,k.

## 2. Fixed prefix expectation and energy

Condition on a realized GP P_N. Its distribution-sensitive geometric upper from the previous density theorem is
      τ_k(P_N) ≤ C R min{k,1+ln(2+D_k(P_N)/R)},
where D_k(P_N) is the expected number of actual Delaunay edges in a Bernoulli p=1/k subset of this fixed realized stock. Averaging over the iid data, that independent Bernoulli subset has M∼Bin(N,p) sites; conditional on cardinality the selected sites are iid μ. Its expectation of true edges is therefore E[E e_M|M]. The binomial mean is R, and
       E[M (ln(2+M))^a] = O_a(R (ln(2+R))^a),   R≥1.
This elementary moment bound follows from the binomial exponential tail by grouping M into [0,2R] and subsequent doubled intervals. Consequently
       E[D_k(P_N)/R] ≤ O_μ((ln(2+R))^a).
By concavity of ln the fixed N,k bound follows. No interchange of a net chosen on different samples is used. If a=0, log²(2+x)≤C(1+x) for x≥0 gives a uniformly bounded expected squared normalized excess at each scale, and summing the O(1+ln N) dyadic scales gives (ii).

## 3. A genuine sample-prefix coupling eliminates the N factor in the union bound

Let L=2^h and consider every integer prefix length ν∈[L,2L]. Fix one dyadic k=2^j≤2L, put p=1/k and r=2L/k≥1. Independently keep each of the first 2L iid sites with probability p, and keep this ONE sample mask across all prefixes ν. At an actual insertion in GP, no edge between already existing sites can newly appear: if a true empty sphere witnesses that edge after the insertion, it would also witness it before. For samples of size up to three all pairs are present, and the same inclusion property holds. Hence every new edge in the incremental Delaunay history is an edge incident to the newly inserted label, and an edge once lost never reappears.

Let B be the number of distinct actual edges ever appearing anywhere in this sampled chronological prefix history up to 2L. Conditional on total selected count M∼Bin(2L,p), the selected subsequence consists of M iid μ sites in exchangeable order. At its m-th insertion, the distinguished inserted vertex is uniform in the m-sample, so its expected new degree is 2 E e_m/m. Thus
           E[B | M] = Σ_(m=2)^M 2 E e_m/m
                       ≤ O_μ(M [ln(2+M)]^a).
Averaging the binomial count as above gives E B≤C_\mu' r[ln(2+r)]^a. This is an exact actual newly-born-edge count, not the sum of all instantaneous prefix graph sizes.

Condition now on the full original realized data P_{2L} in its given chronological order (before the independent Bernoulli mask). Write Y_{h,j}=E_mask[B | P_{2L}]. For EVERY ν∈[L,2L], with k≤ν, the realized true graph on its sampled subset has edge count at most B. The conditional expectation of that instantaneous subset graph is precisely D_k(P_ν) because the mask restricted to its first ν labels is the usual independent 1/k selection. Thus deterministically on every such stock,
               max_{admissible ν} D_k(P_ν) ≤ Y_{h,j},          (2)
and E Y_{h,j}≤C'_\mu r[ln(2+r)]^a. This is why it is not necessary to union-bound separately over L prefix lengths in a block.

For h≥2 use Markov:
 Pr(Y_{h,j}>C'_\mu r[ln(2+r)]^a h^4) ≤ h^(−4).
There are at most h+2 dyadic k choices up to 2L. The total probability of any failure in the entire block is O(h^−3), summable over h. By Borel–Cantelli almost surely eventually every dyadic prefix block has NO failures for all those k. For ν∈[L,2L] and k≤ν, r=2L/k≤2ν/k=2R. Hence simultaneously,
           D_k(P_ν)/R ≤ O_μ(h^4[ln(2+R)]^a)
                       ≤ O_μ([ln(2+ν)]^(a+4)).
The true density-to-net theorem now bounds τ_k(P_ν) by O_μ(R[1+ln ln(4+ν)]); generic VC and the all-label bound give the min. Finally for an arbitrary integer k choose its greatest dyadic predecessor k_0 (k/2<k_0≤k). A net for the heavier family requirement at lower k_0 is valid for k, and R_0≤2R. This gives the simultaneous almost-sure statement (1) for every integer threshold. No separate data samples, selected landmark order, or stochastic point perturbation are inserted into the actual sequence.

The hypothesis holds for the standard examples of uniformly random volumetric cube/ball samples by known linear expected Delaunay complexity; see the discussion in D. Attali, J.-D. Boissonnat and A. Lieutier, "Complexity of the Delaunay Triangulation of Points on Polyhedral Surfaces," https://dattali.github.io/Publications/2003-cdtpps-dcg.pdf (the present proof uses the general edge expectation assumption directly rather than any particular law's proof). Care is required for samples on lower-dimensional supports or near co-spherical distributions, where true graph complexity and GP may behave differently.

## 4. Independent exact physical check of the coupling identities

check.js constructs true rational Euclidean circumsphere graphs on three independent actual integer GP stocks (6,7,8 points). It enumerates all 448 actual subset Delaunay graphs and all 46,080 full insertion orders. Genuine old-edge nonbirth is directly checked in 2,158,347 actual comparisons, and ever-history distinct edge counts equal actual new-endpoint births in 47,424 history checks (including subsequent sampled histories). It compares exact total backward average history sizes with the sum Σ 2D_m/m, clearing rational denominators, in all three banks. It also directly enumerates 1,344 Bernoulli masks over one fixed chronological sequence and verifies 11,328 actual prefix graph domination checks by the same sampled history and 72 exact conditional expectation envelope inequalities. These finite integer/rational controls certify the geometric prefix coupling and backward identity, not a proof of a particular μ's expected edge bound. The almost-sure result follows from the explicit probability proof.
