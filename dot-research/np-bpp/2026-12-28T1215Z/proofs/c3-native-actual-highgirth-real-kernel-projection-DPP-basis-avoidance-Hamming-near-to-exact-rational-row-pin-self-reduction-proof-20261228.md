# Actual highgirth real-kernel projection DPP: Hamming-near reference → exact via random row-basis avoidance

2026-12-28, C3. Given ANY actual binary reference b within HAMMING p of some true exact-one x*, sample actual material-coordinate REAL basis by projection DPP and pin sampled reference bits; avoids errors with probability exp(−O(p/g_inc)) under highgirth delocalization. No TU, integer chart, GF2 rank, hidden labels or low dimension required; rational bounded sampling and exact row solution. Genuine conditional Hamming-near repair (not parity defect→Hamming), randomized polynomial for p=O(log²N) on loggirth, QP p=O(log³N). Stronger deterministic projection contraction inside broader polynomial Hamming radius frozen separately. General measured DPP avoidance also contains residue acquisition but nonzero homogeneous highgirth GF3 residue support itself cannot be polylog; don't conflate. No raw or generic seed.

## 1. Actual material coordinate-basis projection distribution

Actual proper square cubic incidence A, N rows/materials, ordinary bipartite incidence girth g. Real kernel K=ker_R A dimension d, compute full rational basis R N×d and exact orthogonal projector
       P=R(R^T R)^(-1)R^T.
d=0 exact target impossible (only uniform1/3). Assume d>0. Projection DPP on material IDs selects size-d set S of coordinates with probability det(P_(S,S)). Support exactly real-independent row bases R_S (spans K^*), by det(P_S)=det(R_S)^2/det(R^T R)>0 iff independent. Cauchy–Binet total probability1.

Exact rational polynomial sampler, no floating eigenvectors: after selected prefix S, use orthogonal projector Q onto subspace {h∈K:h|_S=0} of remaining rank k=d−|S|. Sample material i with probability Q_ii/k (nonnegative rational, sum1). Chosen diagonal positive, so i not previously selected and new restriction independent. Update Q to
       Q− Q e_i e_i^T Q / Q_ii,
or recompute rational basis/projector of newly constrained kernel directly at each step (prevents cumulative coefficient growth; all inputs actual A and coordinate pins with polynomial-bit Gaussian/Gram inversion). This is exact conditional orthogonal projection. Schur complement determinant recurrence: Q is P−P_{:,S}(P_{S,S})^{-1}P_{S,:}; for new i the factor Q_ii is det(P_(S+i))/det(P_S), since selected Gram positive. Product over any ordered basis of these factors=det(P_S), denominators k product d!, so summing all d! orders gives exactly stated unordered law. No generic hidden rank assumption. Each step polynomial operations/bit-size.

For rational sampling use common denominator of finite probability list (at most N rational entries each polynomial-bit, product bit size polynomial), an exact uniform integer in range via fair bits with rejection acceptance≥1/2 (ceil log denominator choices). Couple implementation to infinite exact ideal sampling; cap trials at R=ceil log2(2T/eta) where T deterministic bound on all planned draws (d per sample). Conditional on past, abort chance≤2^-R, so total≤eta/2; no incorrect conditioning on global success (coupling on no abort). Gives bounded polynomial/QP runtime in number of samples requested and log(1/eta).

## 2. Exact mismatch-set avoidance determinant and real reconstruction

Supplied arbitrary binary b (not necessarily legal, no need parity assumptions). Hypothetical actual true exact-one x* differs on B={i:b_i≠x*_i}, |B|=p. On sampled basis S avoiding B, solve REAL affine system
       A x=1,      x_i=b_i for i∈S.
Restriction on homogeneous kernel is isomorphism (R_S full rank), so unique rational solution, equal x*. In general any assigned b_S defines unique real solution (uniform1/3 particular). Verify every actual x binary and every count-one row, weight N/3; accept only if verified. Thus avoidance event suffices for exact recovery, no need GF2/GF3 basis independence, TU, integer anchor chart or matching decomposition. Other bases may also succeed, not needed for bound. If no verified output after cap, UNKNOWN not target NO.

Exact avoidance probability:
       Pr[S∩B=∅]
       =det(R_(B^c)^T R_(B^c))/det(R^T R)
       =det(I_|B|−P_(B,B)).
First equality by Cauchy–Binet on rows outside B, denominator all basis weights. Second via Sylvester det identity using Gram inverse (or symmetric inverse sqrt), exact even if complement not spanning →0. Define λ_B=operator norm P_(B,B) = max_{h∈K,||h||=1} Σ_{i∈B} h_i² (norm of coordinate restriction composed with orthogonal projection), and leverage μ=max_i P_ii. If λ_B≤ρ<1, all principal eigenvalues a_j ∈[0,ρ], and −ln(1−a_j)≤a_j/(1−ρ), giving
       Pr[avoid B] ≥ exp(−tr(P_B)/(1−ρ))
                    ≥exp(−μ p/(1−ρ)).
This is exact measured covariance condition; B unknown, cannot generally certify it from b parity. If trace<1, also elementary product det ≥1−trace. Highgirth gives uniform small-support bounds next.

## 3. Incidence highgirth leverage and nonlocalization constants

Full 2N×2N incidence adjacency graph G with degree3 and girth g (ORDINARY incidence girth, not Berge half convention). h∈K embedded as vector supported MATERIAL shore, zeros on rows, is eigenvector of full adjacency [0 A; A^T 0] eigenvalue0 (order rows,materials), unchanged norm. No extra factor2 in mass or girth. 

Leverage diagonal bound, self-contained prior Christoffel proof: nonbacktracking polynomials p0=1,p1=x,p2=x²−3,p_t=x p_(t−1)−2 p_(t−2), applied to adjacency on unit at vertex. For t≤r=floor((g−1)/2), unique nonbacktracking paths of length≤r form tree and p_t adjacency applied to unit = sphere indicator at distance t. These supports disjoint between t, squared norm s0=1 and s_t=3·2^(t−1). For normalized eigen0 h, inner products with normalized spheres =p_t(0)h_i/sqrt(s_t). Bessel sum ≤1. Odd p_t(0)=0, even p_(2m)(0)=(-1)^m 3·2^(m−1), ratio squared/s=3/2. Thus |h_i|²≤[1+1.5 floor((g−1)/4)]^(-1) ≤4/g for g≥4. Taking maximum eigen0 material-shore vectors gives actual P_ii≤4/g. This independent of d, matches previous native nullity mother.

For small subset spectral bound use primary S. Ganguly, N. Srivastava, On Non-localization of Eigenvectors of High Girth Graphs, IMRN 2021, Theorem 1.2, https://arxiv.org/pdf/1803.08038 (PDF p3 theorem, screenshot verified exact expression). For (q+1)-regular graph degree q+1 with q≥2, ordinary g, normalized adjacency eigenvector, mass at least epsilon on S implies
       |S| ≥ epsilon q^(epsilon g/4)/(2 q²).
Apply q=2 (actual degree3) and epsilon=1/2. If p<2^(g/8)/16, then NO normalized real K vector can have mass≥1/2 on B, because material embedding is actual eigen0. Therefore λ_B<1/2 uniformly for all such sets. Using μ≤4/g:
       Pr[avoid actual mismatch] ≥ exp(−8p/g).            (1)
Constants conservative, no assumption spectral gap or randomness of graph. Covers genuine loggirth p=O(log²N) (or log³N) for growing N, below exponential threshold. No inference that D-small implies p-small.

## 4. Conditional recovery runtime and residue distinction

For known upper bound p under threshold, use M=ceil(exp(8p/g) ln(2/eta)) ideal independent samples (or conservative integer powers bound), cap exact fair-bit sampling as §1. Failure to avoid a fixed comparator support ≤exp(−M exp(−8p/g))≤eta/2, add abort eta/2. Each candidate solve/verify rational poly. Runtime exp(O(p/g)) poly(N,log 1/eta); actual loggirth g=Theta(log N), randomized polynomial for p=O(log²N), randomized N^{O(log N)} for p=O(log³N). Can try increasing caps p, actual YES accepted only via verification, no generic Hamming seed. Larger measured p with measured λ_B and trace bound likewise. This is conditional recovery of any Hamming-near true target (b arbitrary binary), not arbitrary near parity/weighted legal residual. Distinct stronger deterministic projection-rounding theorem achieves polynomial radius below different exponent with no DPP (frozen separately); DPP useful independently for basis avoidance formula and other measured λ/trace regimes, not best universal Hamming bound where stronger theorem applies.

Residue contrast: If integer T chart and every nonzero full real basis minor coprime3 (TU, verified Δ2) and seek u matching all but p affine GF3 residue equations, same sampled basis avoiding paid B reconstructs u by invertible T_S modulo3. Measured general covariance condition can yield such search. However in ACTUAL native chart residue w=3c+Tu mod3 homogeneous GF3, any nonzero support stopping set grows ≥1+3(2^floor((g−1)/4)−1), as separately frozen TU residue shift proof. Hence on genuine highgirth, nonzero paid p polylog IMPOSSIBLE. Do not claim nontrivial general highgirth polylog-residue acquisition from (1); Hamming mismatch B of arbitrary binary reference is not homogeneous and can genuinely be small. Also Δ2 residue acquisition alone not TU integer-decomposition rounding. No generic chart/paid/Hamming condition; no NP inclusion. No raw.
