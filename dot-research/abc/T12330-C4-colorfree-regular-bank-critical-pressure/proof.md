# Color-free regular compact bank: intrinsic critical concurrence intensity and rare matching law

## Scope and theorem

Fix the same actual analytic nonconic near-circle germ (positive sufficiently small e or normalized tangent), comparable measurable angular density f. Fix ONE compact regular separated root chart with two disjoint endpoint arcs I,J, compact rectangular physical shape bank Ω of positive area contained with collar margin in bounded effective shape chart B=(t,u). For every B in Ω and its collar the strong compatible root q=φ_B(p) exists in interior J with fixed margin for all p∈I (or compact enlargement of I), is strictly order reversing with derivative bounded away zero and infinity; raw compatibility residual S(B;p,q) affine in B, S_q positive bounded below near root, inverse derivative in p bounded; local four true nearest guards suffice against all outsiders on sufficiently small H strip; and Δ≠0 is regular. We shrink chart, if necessary, so along each B's root the unit normal A(p,φ_B(p))/|A| (A=∇_B S) rotates strictly monotonically with derivative bounded away zero and total angular variation <π/2. This condition is automatic in the Δ≠0 strong chart on a sufficiently short I: the compatible homogeneous row (A,s0) lies in the plane s0=−A·B; nonzero determinant of its p and q derivatives with itself forces its derivative along the root not proportional to itself. Projection of that plane to A coordinates is a linear isomorphism. Compact small patches give uniform derivative and angular bounds.

Fix r≥3, mark annulus Γ_a, critical H⁻¹ μ^(r−1)=Λ_n→Λ∈(0,∞), μ=n⁶H⁵, D=n⁶H⁴=S₀², S₀=n³H²; same isolated active centers with radius C_iso H. No color partitions or any fixed minimum pair-to-pair separation. The vertex set consists of true guarded demand pairs with endpoints in I×J and marks Γ_a (all actual outsiders); unordered r-subset is edge iff one actual B∈Ω serves all r demands strictly, with separate affine translations allowed. Let m_r count edges, ν_r maximum disjoint edge family.

Then m_r/D→Λ C_r in L², with explicit intrinsic coefficient below. Additionally E ν_r/(ΛD)=C_r+O(Λ)+o(1) in the small-Λ regime (absolute error one-sided below), and ν_r/(ΛD)→C_r in iterated probability/mean as Λ↓0 after n. This is genuinely color-free within a regular compact bank, including arbitrarily near parallel demand lines; it does not claim global all-shape C4 finite pressure or handle all singular charts.

Write, on the root q=φ_B(p), A=A_B(p), s=S_q=2κ_q>0, W=W_B(p,m)>0 raw derivative allowance width for actual normalized guard marks m∈Γ_a as established. Define density base
    g_B(p)=f(p)^3 f(φ_B(p))^3 / s_B(p).
Define
    R(B)=∫_{I×Γ_a} g_B(p) W_B(p,m) dp dm,
    J(B)=∫_{I²×Γ_a²} g_B(p)g_B(p') |det(A_B(p),A_B(p'))| dp dp' dm dm'.
These are bounded positive (J positive distinct p by regular row rotation). Then exact coefficient
    C_r = [1/(2(r−2)!)] ∫_Ω J(B) R(B)^(r−2) dB.            (A)

In particular R(B) is the leading actual fixed-shape true load intensity (E load∼μ R(B), interpreted integrated or at regular density points). C_r depends on shape volume only through an integral of a determinant measure times powers of scalar root pressure. No singular divisor from near parallel rows survives. All r use same R,J.

## 1. Uniform mesh envelope and negligible bad macro separation

Use H-spaced deterministic shape mesh in collar Ω^+, every B∈Ω within C H of some mesh center b, with O(H⁻²) mesh centers. If actual shape B serves a demand with isolated true guards, |q−φ_B(p)|≤CH and likewise |q−φ_b(p)|≤C' H by root Lipschitz. Fix the latter constant, and choose C_iso sufficiently large relative to all root/inverse derivative and strip-width constants (still fixed). For any such mesh center, all pairs in widened root band between true isolated centers form an order-reversing partial matching: distinct p and q separated >C_iso H, so at most one q for p, one p for q, and order reversal cannot be altered by strip errors. All distinct retained guard triples disjoint identities, as in preceding plateau theorem.

Fixed center b: expected number of ordered r-subsets of widened root-band demands ≤C μ^r, from 6r labels, 4r guard coordinates H and r root-band H factors; density/exclusion bounded. This also holds with additional restriction |p_i−p_j|≤η for any fixed pair of slots, multiplying by C min(1,η), because integrate the r macro p coordinates independently, q each strip. Each genuine edge counted by at least one mesh center. Therefore expected number of genuine edges with any p pair distance≤η is ≤Cη H⁻² μ^r=Cη Λ_n D. Likewise number whose every serving shape lies in distance η of ∂Ω (or with at least one serving shape there) bounded by C(η+H)Λ_n D, using mesh centers in expanded collar of boundary, O((η+H) H⁻²).

For a fixed η>0, actual edge with pairwise p separation≥η has every row pair uniformly transverse (angle rotation and root-strip closeness). For sorted-by-p demands d1,d2, exact B12 intersection exists and lies O_η(H) from any serving shape in Ω (residual O(H), inverse row matrix norm O_η(1)). If B12 in Ω with dist≥η from ∂Ω, there is no shape bank boundary constraint in leading offset calculation; if not, all its serving shapes lie within distance η+O_η(H) of boundary, or intersection even outside Ω but then still within O_η(H) of boundary. Discard these as above. Thus counting only edges with p separation≥η and B12 interior margin≥η changes E m_r by at most Cη Λ_n D+o(D), with C independent η (n large for fixed η). No actual near-parallel denominator bound needed for discarded patterns.

## 2. Exact good-edge factorial integral and cancellation of determinant denominator

Count good edges by sorting p_1<...<p_r (isolation ensures distinct). Conditional on p_i, p separation≥η, initially free q1,q2, exact B12 intersection. Root-compatible map
    B ↦ (φ_B(p1),φ_B(p2))
is injective: the two affine compatibility lines determined by output macro pairs have nonparallel normal rows by regular row rotation, so unique intersection. By differentiating S=0, shape derivative of root is −A_i/s_i; determinant of root map exactly |det(A1,A2)|/(s1 s2), uniformly nonzero for fixed η. It is a diffeomorphism onto its image including any compact interior B-domain by inverse line solution. Convert q1,q2 macro integration exactly to B12 and Jacobian. For i≥3 let q_i=q_i*+H ζ_i, q_i*=φ_B12(p_i). On fixed good region actual common shape test has the zonotope offset volume Q_r from preceding theorem, uniformly by O_η(H) error in ζ. True guards suffice locally for every selected pair independently, so integral factor of actual isolation void uniformly→1. Densities with shifted marks converge in bounded L¹ product as before. For q1 and q2 after shape change, composition f(φ_B(p_i)) is harmless under p_i integration, since φ_B uniform diffeo and translating q mark offsets bounded H. For q_i offset i≥3, likewise integrate over fixed containing ζ cube, conditional B and other coords; product telescope with indicator restricted to good domain costs no more than integral over full compact rectangle. Uniform Jacobian and test widths for fixed η suffice. Thus
 Em_good/(n^{6r} H^{5r−2}) → ∫_{p1<...<pr,p-gap≥η,B∈Ω margin≥η} 
     ∏_{i=1}^r f(p_i)^3 f(φ_B(p_i))^3
     Q_r |det(A1,A2)|/(s1 s2) dB ∏dp_i dm_i.

In this expression Q_r contains denominator ∏_{i≥3}s_i and the determinant formula with V rows A_i A12⁻¹. Multiplying by |det A12| transforms its:
- no oblique column term into |det(A1,A2)|∏_{i≥3} W_i,
- one oblique column terms into for each i≥3, |det(A_i,A2)| W1∏_{j≥3,j≠i}W_j, and |det(A1,A_i)| W2∏_{j≥3,j≠i}W_j;
- two oblique column terms into each 3≤i<j, |det(A_i,A_j)| W1W2∏_{l≥3,l∉{i,j}}W_l.
Therefore the intrinsic fully symmetric integrand is exactly
    [∏_i g_B(p_i)] · ∑_{1≤i<j≤r}|det(A_i,A_j)|∏_{l∉{i,j}}W_l.
This equality shows why close-line singular determinants cancel rather than need an arbitrary cutoff in final coefficient. Integrand bounded on whole bank (density bounded, strong derivative s_i lower, geometry bounded). As η↓0, omitted p-distance and shape-boundary sets have measure O(η); dominated convergence. By mesh bad-edge upper §1 the full Em_r/(Λ_n D) converges to this integral over sorted p. Integrand symmetric in the r demand pairs+marks now, so sorted p domain exactly 1/r! fraction of all I^r up to null coincidences. Integrating each of binom(r,2) identical summands factorizes into J(B) R(B)^(r−2). Thus coefficient (A). This is not just summing finite separated-color patches, which would double count edges served in more than one shape subbank.

## 3. Whole-bank overlap counting including nearly parallel shared lines

To prove concentration and rare matching, assign each edge to any mesh center whose widened root band contains all its demands (at least one). We need only upper count by all mesh-center pairs, not assign uniquely. For two centers b,c, widened root-band demand graphs are order-reversing partial matchings on the same ordered isolated p/q point sets. If their union contains alternating cycle of distinct edges, both matchings restrict to bijections between same p and q subsets and reverse order, hence must coincide; impossible. Thus union of distinct edges is a forest of paths. Repeated whole demands, appearing in both matchings, form separate connected components of one edge since both endpoint capacities already used in both matchings.

Consider two distinct genuine r-edges with t shared whole demands, 0≤t≤r−1, v distinct centers total. There are E=2r−t distinct demand pairs and v≤4r−2t. If t=0 and some center shared, v≤4r−1. Isolation ensures distinct centers use disjoint true guard triples. Factorial upper for fixed abstract overlap pattern and mesh centers b,c: v center triples contribute S₀^v, and each path edge contributes an H factor by integrating successive free endpoint constrained to width O(H) direct/inverse root band. Precisely choose one end of each path with unconstrained bounded coordinate, then traverse edges, each next vertex coordinate lies in O(H) interval uniformly conditional previously chosen one; distinct center coordinates retain bounded f³ and marks domain, so total macro volume ≤C H^E. The number patterns for fixed r is finite.

For each repeated edge component, choose p as the free starting coordinate. Both mesh root constraints force |φ_b(p)−φ_c(p)|≤CH. Since raw S affine in B,
    S(c;p,φ_b(p))=A_b(p)·(c−b),
and by bounded q derivative and closeness this has abs≤CH. From uniform row norm lower and monotone unit-angle rotation of A_b(p) along p with speed bounded below, the measure of allowed p is ≤C min(1,H/|b−c|) (if b=c take bound1). Indeed a unit angle interval where |cos|≤C H/d has length O(H/d) for d≫H, and total angle travel<π/2; inverse Lipschitz angle map gives measure. Each repeated component is disjoint from all others, so all t gains multiply:
 fixed b,c overlap pattern expectation ≤ C S₀^v H^(2r−t) min(1,H/|b−c|)^t.           (B)

This argument handles ALL near-parallel shared-line sets directly, no imposed macro gap. Sum over H-grid pairs in compact bank. For one b, shell of radius order kH has O(k) possible c, k=1,...,O(H⁻¹); also O(1) c within H. Thus
    ∑_{b,c} min(1,H/|b−c|)^t ≲
      H⁻⁴            t=0,
      H⁻³            t=1,
      H⁻² log(2/H)   t=2,
      H⁻²            t≥3.
Use S₀→∞. For t=0 and at least one shared center, (B) summation ≤ C S₀^(4r−1) H^(2r−4)=o(D²) since leading (Λ_n D)²=S₀^(4r) H^(2r−4).
For t=1, bound C S₀^(4r−2) H^(2r−4)=CΛ_n² D.
For t=2, ≤C S₀^(4r−4) H^(2r−4) log(2/H)=CΛ_n² log(2/H)=o(Λ_n² D) since D grows as fixed positive power of n at fixed r critical.
For 3≤t≤r−1, bound C S₀^(4r−2t) H^(2r−t−2)=CΛ_n² μ^(-(t−2))=o(Λ_n² D), ratio H/μ^(t−1)=μ^(r−t)/Λ_n→0.
Thus expected total distinct whole-demand edge conflicts ≤CΛ_n² D(1+o), uniformly Λ in any bounded positive interval before taking n (constants chart/r not Λ). Identical edge diagonal contributes E m_r=O(D).

Disjoint centers in m_r² expansion have 12r distinct labels; actual local guard+shape tests depend only those edge's own pinned centers/guards once isolation true. Drop cross-edge coordinate disjointness for upper, and compare shared residual void factor ≤1 to product of individual void factors ≥1−O(nH) uniformly. Fixed-size factorial ratio (n)_(12r)/(n)_(6r)^2→1. Therefore their contribution ≤(1+o)(Em_r)² without any shape-cell overcount. All shared-center contributions just bounded o(D²) as above; hence Var m_r=o(D²), L² convergence.

By deterministic m_r−O_r≤ν_r≤m_r, expected ν_r/(ΛD) lies in [C_r−C'Λ+o(1),C_r+o(1)] and Markov + L² m variance proves iterated probability. True integer common shape selection always realized by definition (actual SPD for each chosen edge, no fractional cover). No claim that ν_r alone determines global costs at r≥4; r=3 can combine with global hereditary pair reduction lower on ν_global, as before.

## 4. Interpretation and remaining boundary

For a fixed bank, the rare r-share coefficients form exponential generating pressure:
  ∑_{r≥3} C_r z^(r−2) = (1/2)∫_Ω J(B)(exp(z R(B))−1)dB.
Identity justified for every real z (bounded R,J; absolute convergence). This is a generating function of distinct fixed-r critical coefficients, not simultaneous all-r asymptotic at one n/H or finite-Λ matching pressure. Pairwise determinant J is an actual unoriented line-normal area interaction; no line-parallel divisor.

To pass to true entire all-SPD bank, one would need additivity under shape chart overlaps and control singular/high-curvature boundary regions including third contact/short chords. This theorem avoids shape multiplicity within a compact regular bank by using the first-pair line intersection and intrinsic cancellation; it does not justify blindly summing across globally different shape branches or degenerate charts. Full global finite critical coefficients remain open.
