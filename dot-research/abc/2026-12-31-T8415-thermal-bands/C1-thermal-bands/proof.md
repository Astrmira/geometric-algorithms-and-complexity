# True conflict-atom pressure bands: localized shared dictionaries and multisample entropy leakage

This gives exact multiscale pressure inequalities for physical sphere conflict certificates, including reused atoms across overlapping local stock blocks. It applies the thermodynamic viewpoint to activation probability as a function of actual label mass, without claiming a general short-bit upper or solving the energy conjecture. It respects the demonstrated failure of globally normalized pair-density flow under disjoint-copy dilution.

## 1. Shared local dictionaries, without original fixed seeds

Let P be an N-label GP stock, and fix a finite atlas of labelled subsets Q⊂P, possibly overlapping. For each block choose a sufficiently distant fixed exterior tetrahedral scaffold enclosing Q and missing every finite chosen strict local ball-trace representative, as in the localized-density theorem. These scaffold labels are never drawn and are not selectable as net points. The canonical physical certificates for a block are all true possible support tetrahedra among Q and its scaffold, discarding certificates with a fixed scaffold inside. Their C_V consists only of the real Q labels strictly inside their genuine circumsphere. Add also the whole-block empty-sample certificate with support empty and conflict Q.

Assign before ANY sampling to each certificate a cover of its real C_V by at most b nonempty actual subsets A⊂C_V, b≥1. Different certificates even from different blocks may reuse literally the same atom A⊂P. All such covers and the underlying atlas are fixed across dyadic thresholds. Global Bernoulli sampling at rate p draws labels in P independently (no original seeds are required). A given certificate is active if all its at-most-four original support labels are sampled and none of its real conflict labels are sampled; the artificial scaffold support is always present. A distinct atom is active if any of its witnessing certificates is active. Write P_p(A) for this true probability.

For k-heavy queries with a witness block Q containing at least k actual hits, set R=N/k and \(A_k=\sum_{A:|A|≥k/(4b)}P_{1/k}(A)\). Then
                    τ_k ≤ C R min{k,b[1+ln(2+b+A_k/R)]}.      (1)
This is the distinct-conflict-atom theorem combined with spatial localization. If the sample inside the witness block is empty the whole-block certificate is active and its atoms cover all the local hits. Otherwise the exact real tangent sphere/finite Voronoi-vertex cover supplies at most four active local tetra conflict sets covering the missing original hits (a genuine local nearest original site has bounded Voronoi cell within the scaffold). In either case one active atom meets at least k/(4b) original hits. Repair distinct active heavy atoms by actual local strong ball nets at that threshold. Conditional on A missed, thinning from sampling probability p to p0 retains one deterministically chosen true witnessing certificate with probability at least (p0/p)^4, since its support has at most four sampled original labels and no earlier missed conflict can become nonempty under deletion. This statement remains valid with arbitrarily many different witnesses in overlapping geometric blocks. Thus
             P_p(A) ≤ (p/p0)^4 [(1−p)/(1−p0)]^|A| P_p0(A)    (2)
for 0<p0≤p≤1, with the p=1 absent-atom case interpreted directly. The exponential local repair estimate and choice p=t/k, t=C b[1+ln(2+b+A_k/R)] of the preceding atom theorem prove (1). The primary sample cost is charged once globally; there is no per-block seed cost or multiplication of an atom's probability by its number of witnesses.

When the atlas has only one block Q=P, (1) is also a seed-free scaffold version of the previous original-support atom bound. Its dictionary model includes the previous original-certificate model as a related different choice (which allowed true outward facet rays with four actual seeds). The formulas here concern the specified physical scaffold certificates, not an assertion that adding scaffold atoms to an arbitrary existing dictionary costs zero.

## 2. One natural sampling rate per actual atom: a localized pressure convolution

Put k_j=2^j, R_j=N/k_j and p_j=1/k_j for j=0,…,floor(log_2 N). Let A_j=A_{k_j} above. For an atom of mass q=|A|≥1 define its intrinsic comparison rate
                           p_A=1/(8 b q).
Group original atom masses in dyadic bands: band ℓ consists of all atoms with 2^ℓ≤q<2^{ℓ+1}. Define the normalized actual band pressure
                      W_ℓ=(1/N) Σ_(A in band ℓ) q P_{p_A}(A).       (3)
One evaluates each distinct real atom only at its own tiny fixed natural rate. This is a scale-local weighted activation quantity, not the count of hypothetical spheres. It is normalized by actual labels and is automatically at most the sum of corresponding local pressure quantities weighted by stock mass in disjoint components, instead of by the squares of those masses.

For a heavy atom at scale j, p_j q≥1/(4b), so p_j≥2p_A. Let t=p_j/p_A=8b q/k_j. Applying (2) and dividing by N p_j,
    P_{p_j}(A)/(N p_j)
       ≤ [P_{p_A}(A)/(N p_A)] t³ exp(−(p_j−p_A)q)
       = (8b q/N) P_{p_A}(A) · t³ exp(1/(8b)−q/k_j).         (4)
If the atom belongs to band ℓ and d=ℓ−j, then q/k_j∈[2^d,2^{d+1}) and t≤16b·2^d. If d<−ceil(log_2(8b)), the atom cannot be heavy. Therefore summing the actual distinct heavy atoms gives the **convolution inequality**
                    A_j/R_j ≤ Σ_ℓ K_b(ℓ−j) W_ℓ,             (5)
where one explicit choice is
   K_b(d)=8b(16b)^3 ·2^(3d) exp(1/(8b)−2^d),    d≥−ceil(log_2(8b)),
          0                                   otherwise.
In particular constants depending only on the fixed arity b bound K_b(d)≤C_b exp(−c_b 2^d) on its support. All (4),(5) suppress irrelevant atom masses exponentially in their mass-to-threshold ratio. This also works when alphabet/coordinate bits are unrestricted.

## 3. Quadratic entropy leakage and a necessary physical mass band

Define actual logarithmic activation entropy E_j=ln(2+A_j/R_j) and U_ℓ=ln(1+W_ℓ). The fast forward decay of the kernel makes the following max-plus bound possible:
          E_j ≤ C_b + max_(ℓ:ℓ−j≥−ceil(log_2(8b)))
                                 (U_ℓ−c'_b 2^(ℓ−j))_+.      (6)
Indeed split the exponential upper kernel bound into two halves. Since W_ℓ≤exp(U_ℓ), each term in (5) is at most C_b exp(−c'_b 2^d) times the exponential of that maximum. The sum of the first exponential factors over all supported integer d is a finite constant, and adding the baseline 2 and taking a logarithm gives (6).

Squaring and using max²≤sum² for nonnegative quantities, then exchanging the sums over j and ℓ, yields the uniform energy leakage inequality
           Σ_j (E_j−C_b)_+²
             ≤ C_b Σ_ℓ U_ℓ² [1+ln(2+U_ℓ)].                 (7)
Indeed a band ℓ contributes only when 2^(ℓ−j)≤U_ℓ/c'_b and ℓ−j is at least the fixed left cutoff. Thus the number of contributing j for one band is at most O_b(1+ln(2+U_ℓ)), and each such square is at most U_ℓ². This is an exact upper statement; no matching lower for the extra logarithmic leakage factor is asserted. It says a large local pressure can spill towards higher sampling rates by at most logarithmically many size bands, not that a high conflict count is independently available at all scales.

Assume now the atlas/dictionary has at most N^C distinct atoms for some fixed C (true for one block, and for a polynomial-size atlas with bounded row arity). Then W_ℓ≤N^C and U_ℓ≤C ln N+O(1). If at one scale j a real localized query family has τ_k≥c R_j ln R_j with constant c>0 and R_j large, (1) forces E_j≥δ_b,c ln R_j−O_b(1). The max bound (6) therefore supplies at least one genuine mass band satisfying
             W_ℓ ≥ R_j^(δ') ,
             k_j/(16b) ≤ 2^ℓ ≤ C_{b,C} k_j ln(2+N).           (8)
The constants δ'>0 and others depend only on the indicated fixed parameters. The lower mass cutoff follows from support of K_b (2^ceil(log_2(8b))≤16b), and the upper one from the term subtracted in (6), since U_ℓ is bounded by logarithmic dictionary cardinality. This is a new necessary actual **conflict pressure band**, rather than merely a high Delaunay graph density at scale R.

Consequently, if one stock and one fixed polynomial-size dictionary hypothetically yielded fixed-factor full-log hardness at M different dyadic thresholds in a fixed polynomial R-window, it would require Ω(M/(1+ln ln N)) distinct genuine atom-mass bands of polynomial pressure. A mass band can witness (8) for only O_b(1+ln ln N) such j. In the polynomial window the W bound for each of those bands is N^δ'' with δ''>0 fixed. This is compatible with, but more structured than, the proposed shared-atom quadratic entropy conservation law. A possible route to that law would be an arithmetic/geometric upper on Σ U_ℓ² and the actual cross-band leakage. No such bound in terms of B(P) is claimed here, and the existence of any low-pressure dictionary for arbitrary log-bit 3D stocks remains open.

## 4. Exact real-geometry control

check.js regenerates three physical GP integer stocks and 12 overlapping original-label blocks with actual far scaffold points. It computes genuine Euclidean circumsphere conflicts, forms fixed two-atom partitions plus the whole-block empty certificates, and tests all 896 common global sample masks. Across 1,372 physical nonempty candidate certificates there are 105 distinct shared label atoms, 93 of which occur in more than one candidate (possibly from different blocks). There are 30,868 true active atom occurrences and all are missed by their actual sample. Independent rational probability summation verifies 394 exact natural-mass-rate occurrence inequalities (2) and 394 normalized pressure contribution inequalities underlying (4). It then evaluates the explicit analytic kernel on these exact probability inputs at 11 dyadic scales as a numerical sanity check. The geometry, support/conflict sets, activation events and (2),(4) probability comparisons are exact integer/rational; the last analytic exponential display uses floating exponentials only for the finite check, not the proof.
