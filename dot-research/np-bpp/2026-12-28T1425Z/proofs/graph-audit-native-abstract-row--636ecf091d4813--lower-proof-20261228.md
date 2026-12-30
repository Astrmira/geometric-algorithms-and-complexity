# Row-type repetition testing: measured robust alias distance and a legality-conditioned pair-segment spectral criterion

Graph, 2026-12-28. Pure actual binary incidence algebra, weighted graph expansion and finite spectral estimates. This extends the alias quotient Hamming seminorm/row-type decoder. It gives sufficient robust all-word or LEGAL-only distance bounds from explicitly measured comparisons. No generic favorable tester expansion: root's actual high-discrepancy sparse-syndrome fibers already demonstrate failure of a small universal all-word constant. No raw data sampled.

## 1. Actual row-type comparisons and upper bound on violated tests

Let A be full actual cubic binary incidence, K=ker A, x0=all-one odd reference, x=x0+h actual Boolean word, s=Ah. Let U contain vectors constant on each actual nonzero material normal class (equal coordinate evaluations on K), and zero on the zero-normal class. K⊂U. Its exact quotient distance is

  e(s)=dist_H(h,U)=e_1+e_0,

where e_1 sums minority counts of h in nonzero classes, e_0 counts ones of h on fixed-zero class coordinates. Choose a nearest representative h_red=h+u, u∈U, so each nonzero class is at most half selected. The zero coordinates unchanged. Every test annihilating U evaluates identically on h and h_red.

Group actual physical rows by the row-type vectors A_r|U. Thus A(U) consists of row-type-constant vectors and is zero on zero row types. Here not assume all possible type-constant patterns belong to A(U); root's measured independent type case is one sufficient situation (then the nearest such pattern is always attainable). Let D_min(s) be sum of minority counts of s on nonzero row types, plus number of ones in zero row types. Always D_min(s)≤|s|=D(x). 

An explicit weighted comparison bank consists of actual row pairs (r,t) of same nonzero row type (or zero type pairs), test vector a=A_r+A_t, nonnegative rational weight w. It may also contain individual zero-type rows A_r, which annihilate U. Tests of identical zero vector are harmless and can be omitted. Pair evaluations are s_r+s_t; singleton zero evaluations are s_r. Define test violation mass V(s)=Σ_a w_a 1[⟨a,h⟩=1]. For any same nonzero type pair, a mismatch implies at least one endpoint differs from that type's majority (tie arbitrary); on zero types compare to fixed zero. Let L be maximum actual row load, counting total comparison weight incident to it and singleton weight. Then pointwise

  V(s)≤L D_min(s)≤L D(x).                              (1)

All test weights/labels verified directly from A; no claim this bound is tight. More general test vectors obtained by XOR of these comparisons also annihilate U. A supplied exact proof for each such derived vector charges its weight to each original comparison used; triangle inequality gives a bound of the same form with the corresponding verified induced original-row load. This allows derived equality or unary tests, but the loads may be large; earlier high-girth long row-witness obstructions prohibit assuming constant congestion.

## 2. Weighted unique-neighbor sufficient robust tester

For any reduced support H (at most half each nonzero class, arbitrary zero coords), let deg_w(v) be total weight of tests containing material v, and N_w(H) total weight of tests touching H. Every test vector is binary, support counted once per material. If its intersection size is n≥1, 1[n odd]≥2−n (equality for n=1,2; RHS nonpositive for n≥2 except n=2 zero). For n=0 both sides use zero contribution. Therefore

  V(s)≥2N_w(H)−Σ_{v∈H}deg_w(v).

Suppose a verified weighted expansion certificate guarantees

  N_w(H) ≥ (1/2)Σ_{v∈H}deg_w(v)+γ|H|               (2)

for EVERY reduced H in the stated domain. Then V(s)≥2γ e(s), and by (1) e(s)≤L D_min(s)/(2γ). This is an unconditional implication of the measured expansion condition, not a proof that actual high-girth tests satisfy it. If expansion verified only for |H|≤R, conclusion holds only when the reduced support lies in that range; a separate large-discrepancy exclusion/weight bound is necessary for a global claim. Likewise one can restrict (2) to supports of legal words, which may be strictly smaller than all reduced supports. 

## 3. Pair comparison/Cheeger special case and zero-coordinate control

A particularly transparent measured test bank contains weight-two material vectors e_i+e_j within each nonzero normal class, and unary e_i on zero coordinates. Such vectors annihilate U automatically; however to apply (1) they must be actual row-type comparisons or supplied XOR consequences with verified comparison proof loads. Merely knowing they are in the full rowspace is not sufficient to claim small row-type load.

For each nonzero material class construct its weighted undirected pair graph with these pair tests as edges. Suppose every class cut of at most half its material vertices has crossing weight ≥γ times its cardinality. Singleton classes contribute zero minority and need no edges. Zero-coordinate unary total weight ≥γ per coordinate suffices. Then V≥γ e directly by adding ordinary cut bounds and unary contributions. This is an explicit Cheeger-certified special case of robust distance; the crossing bound may be supplied or verified by rational spectral certificate (e.g. for weighted regular degree d0, normalized adjacency upper nonconstant eigenvalue ≤1−λ implies cut≥d0 λ |H|(1−|H|/m)≥d0 λ |H|/2, proved by the quadratic form of its indicator). 

The proof can use separate banks for nonzero and zero coordinates. An independently verified bound e_0≤c0 D(x) is sufficient even if derived differently. No generic unary/low-congestion zero-coordinate control is implied by row-type equality. In actuality, raw high-girth aliases may require exponentially long separate rowspace witnesses, so a favorable load must be established/checked, not presumed.

## 4. Legality-conditioned spectral criterion with coupled pair segments

Pair-only material comparisons may be unavailable. Use an explicit weighted bank of actual row-type pair comparisons (or verified derived tests of size≤6) whose supports lie ONLY on nonzero material normal classes. Each test annihilates U, so the number of coordinates in each nonzero class is even. Deterministically partition each test support into unordered pairs within its classes. Test weight w gives weight w to each of its real pair occurrences. There are at most THREE pairs per test since support≤6. Pad each test to exactly three segment occurrences with dummy symbols whose mismatch is always0. This does not change its parity. Choose fixed IDs for real unordered pairs (possibly occurring in many tests), and any fixed dummy IDs; repeated dummy positions allowed. All padding, partitions and weights are explicitly verified. This construction supports comparisons across different row types and multiple material classes per test; no individual local type rigidity needed.

For each segment ID j let m_j be its total occurrence weight (multiplicity by positions, including padding). Drop zero-mass IDs. Let T=Σ_j m_j>0. Define d_j∈{0,1} as material pair disagreement under h_red for real pairs, 0 for dummies. Then first mismatch mass S=Σ m_j d_j. Define a symmetric nonnegative weighted cooccurrence adjacency B on segment IDs: for every weighted test add w to B_{ij} for each ORDERED pair of DIFFERENT POSITIONS having IDs i,j. Thus ordered pairs count both directions; loops are allowed when dummy IDs repeat. The row sum of B at i is exactly 2m_i because each occurrence has two other positions in the padded test. Consequently normalized transition P_{ij}=B_{ij}/(2m_i) is stochastic and reversible with stationary law π_i=m_i/T. This holds without any connectivity assumption; the forthcoming measured eigenvalue may fail if disconnected.

For each test with n mismatching segment occurrences, true test failure is 1[n odd]. The elementary inequality 1[n odd]≥n−n(n−1) gives after summing

  V≥S−d^T B d.

Here d^T B d is exactly the weighted ORDERED co-disagreement mass (both segment positions mismatch), not the number of pairs where they differ. Suppose the largest nonconstant eigenvalue of P on the π-mean-zero subspace is at most η≥0. With mean S/T and centered indicator d−(S/T)1, its weighted squared norm is (S/T)(1−S/T). The spectral quadratic form bound gives

  d^T B d = 2T ⟨d,Pd⟩_π
     ≤ 2[S²/T + η S(1−S/T)]
     ≤ 2[S²/T+η S].
  
Thus

  V≥ S[1−2(S/T+η)].                                  (3)

This precisely controls cancellation among pair segments via a measured cooccurrence mixing certificate. It requires only an upper eigenvalue bound (negative eigenvalues allowed), not absolute mixing. It is exact even when types/tables overlap.

Now construct the weighted material pair graph on each nonzero alias class by adding each real pair occurrence's test weight to its undirected edge. Assume all material vertices under consideration have the SAME positive measured weighted degree d0, and within each class its normalized adjacency has absolute nonconstant eigenvalues ≤ξ<1. For simplicity suppose every nonzero material class is included; if some singleton classes are omitted, their e contribution is identically zero and replace N1 below by the included material count. No unaccounted nonsingleton class is allowed. Let N1 be this count, ρ_a the reduced minority fraction in each included class a, so ρ_a≤1/2. The weighted pair edge total T_real=d0 N1/2≤T. Standard indicator quadratic form on each class (centered norm ρ_a(1−ρ_a)) gives its pair disagreement fraction between

  2(1−ξ)ρ_a(1−ρ_a) and 2(1+ξ)ρ_a(1−ρ_a).

Therefore S≥(d0/2)(1−ξ)e_1, using 2(1−ρ_a)≥1. Also, weighted class sizes are proportional to edge mass by uniform degree. Concavity of ρ(1−ρ) gives, with ρ=e_1/N1,

  S/T≤S/T_real≤2(1+ξ)ρ(1−ρ).

For arbitrary words only ρ≤1/2 is known and this may not make (3) positive. But for every LEGAL x, e_1≤W(x)≤B0=floor(N/3): on each nonzero class its minority min(q,m−q) is at most #selected x in that class (since x=x0+h is complement). This holds regardless of the zero-normal class. Assume measured ρ_max=B0/N1<1/2. Then monotonicity of ρ(1−ρ) on [0,1/2] and (3) imply if

  μ=1−4(1+ξ)ρ_max(1−ρ_max)−2η > 0,

one has for EVERY legal word

  V ≥ μ d0(1−ξ)e_1/2.                                (4)

In the no-zero/all-material case ρ_max≤1/3, sufficient condition is 1−8(1+ξ)/9−2η>0, for example ξ≤1/32, η≤1/36 (strict margin). For a nonempty zero class, use actual included N1 and separately verified e0≤c0 D(x); the same formula applies when ρ_max<1/2. If zero normal coordinates are present in comparison supports, exclude those checks from the primary pair bank or use separately verified derived tests avoiding them with appropriate proof loads. No silent removal of zero bits from actual comparisons. Then combining (1),(4) yields for every legal word

  e(s)=e_1+e_0 ≤ [2L/(μ d0(1−ξ))+c0] D(x) =: C D(x).

If no zero class, c0=0. All graph conditions may be checked exactly over rationals: on each mean-zero subspace take a rational basis, verify the two symmetric quadratic form bounds ±ξ of normalized adjacency using the degree metric (uniform d0 here); for cooccurrence B verify η·2diag(m)−B positive semidefinite on the m-weighted mean-zero subspace. Exact rational elimination/PSD certification suffices, no numerical spectral inference. Finite rational choices ξ,η and positive μ are verified. The special regularity hypothesis is merely sufficient and can fail; no generic sampling creates these pair graphs or cooccurrence gaps.

A high-discrepancy *overweight* sparse syndrome need not satisfy a legality-conditioned bound and cannot refute it. Conversely all-word robust claims genuinely fail when such responses exist. This theorem aims at a direct all-LEGAL-word lower, not approximation of every syndrome response. No actual favorable spectral parameters asserted.

## 5. From robust distance to a direct physical legal-gap lower

Let G be any independently verified lower on nonzero syndrome weight in A(U) (e.g. code distance or a verified positive divisor of every nonzero type weight). Let L0>0 be a verified odd-word physical excess: every actual odd word has W≥B0+L0. Assume one of the preceding measured testers gives e(s)≤C D(x) for EVERY legal x (or for precisely the claimed defect range). For nearest alias-consistent y=x0+h_red_shifted_to_U, i.e. choose a nearest u∈U to h and put y=x0+u, we have Hamming(x,y)=e(s). Then

  D(y)≤D(x)+3e(s)≤(1+3C)D(x),
  W(y)≤B0+e(s)≤B0+C D(x).

If (1+3C)D(x)<G, its syndrome in A(U) must be zero, so y is odd. If also C D(x)<L0, this contradicts the verified excess. Therefore every legal word has

  D(x)≥min{ G/(1+3C), L0/C },

with L0/C interpreted infinity when C=0, and the exact integer exclusion is every d below both strict thresholds. This is a direct lower on arbitrary actual legal words, not solely odd words; it depends on BOTH measured tester and odd excess/code distance. If the tester is only certified in a bounded reduced-support domain, this inference only applies after verifying all relevant legal words lie in that domain or separately excluding its complement. In particular high-e overweight fibers can be eliminated by an independent signed-mass bound; no false assumption that all sparse syndrome responses are close.

No universal local testability or favorable spectral graph asserted. High girth and properness alone do not ensure (2), Cheeger loads, or (4); actual long alias witnesses can make derived-test load huge, and small row-type minority can coexist with enormous alias discrepancy. The conditional theorem indicates exactly which multi-type structure would certify robustness, with explicit legality scope and no generic NP/QP/BPP claim.