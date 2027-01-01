# Exact three-line physical concurrence intensity and first rare triple-matching coefficient

## Theorem (regular three-color bank, first critical power window)

Fix analytic nonconic near-circle germ at sufficiently small positive e or normalized tangent; comparable measurable angular density f. Work in one compact regular strong-contact shape bank Ω in bounded effective affine coordinates B=(t,u), Δ≠0, as prior physical proofs. Choose three small separated demand-coordinate patches P_i=I_i×J_i, i=1,2,3, with all six angular arcs disjoint, centered along one strong-compatible root graph, such that:
- every actual demand compatible line in a patch has uniformly nonzero transverse residual, strong two-contact support along bank, and lines from different colors have pairwise transverse slope separation;
- exact intersection B_12 of any two lines from P_1,P_2 lies interior of common bank with fixed margin; for all p_3∈I_3, φ_(B12)(p_3) lies interior J_3 with fixed margin; all root derivative/physical width bounds uniform.
These conditions possible by choosing three anchors along regular root, distinct slopes from Δ≠0, then shrinking as in three-color bonus construction of previous critical theorem. Angular patches/shape bank fixed for n. Fixed a∈(0,1), mark annulus Γ_a. Retain isolated active endpoints (radius C_iso H sufficiently large fixed) in each patch, both true guards≤H.

Let H^-1 μ²=n^12H^9→Λ∈(0,∞), μ=n⁶H⁵, D_scale=n⁶H⁴, S=n³H² (first critical α_2=4/3). Define actual restricted 3-partite hypergraph (mathcal H_Omega) whose demand vertices are these true isolated pairs in the three patches (colors by macro patch). Edge = one demand per patch, and some single ACTUAL shape B∈Ω serves all three strictly against full stock (separate affine terms allowed). Not just testing B12 itself; arbitrary common shape in bank. Let m=#edges, ν_Ω its max disjoint triple family.

We give explicit positive finite concurrence integral C_Omega below, and prove

    m/D_scale → Λ C_Omega                                  (1)

in probability and expectation. Moreover as Λ↓0 AFTER n→∞, the local restricted matching bonus has exact first coefficient

    lim_(Λ↓0) liminf_n E ν_Ω/(Λ D_scale)
      = lim_(Λ↓0) limsup_n E ν_Ω/(Λ D_scale) = C_Omega,

and iterated probability same. This is a first rare-triple **local physical matching coefficient**, not evaluation of full global finite critical window. Coupled with global hereditary pair reduction (previous critical packet), it gives a concrete geometric first-order decrease upper for expected global integer palette below left plateau, but global slope may include other color/shape regions and singular concurrent geometry. No claim exact global derivative or full critical coefficient.

Main calculation: at exact intersection B12, first two actual guard strips become a bounded parallelogram in rescaled shape displacement. Third demand's guard residual is affine in displacement plus q-offset parameter. Existence of COMMON shape equals interval width of a linear projection of that parallelogram added to third guard allowance. Thus leading triple concurrence volume is exact support-width sum, independent of guard interval asymmetry except widths. Expected count from 18 true sample labels and 13 small coordinate powers H; overlap pattern counting gives concentration and small-Λ matching loss O(Λ²D).

## 1. Geometry and explicit integral

At exact compatible pair (p,q) with shape B, pzero affine restriction W satisfies W(p)=W(q)=W'(p)=W'(q)=0, half curvatures κ_p,κ_q>0, chord-normal affine l has R=−l'(q)/l'(p)>0. Actual four normalized guard marks m=(a_p,b_p,a_q,b_q)∈Γ_a. Raw compatibility residual S(B;p,q)=W_pzero'(q), affine-linear in B. Let row A(p,q)=∇_B S (nonzero, depends macro pair and fixed e, not affine displacement). As earlier exact local guard expansion, admissible shape near compatible B has scaled raw residual in interval

    L_d=−κ_q b_q−R κ_p b_p,
    U_d= κ_q a_q+R κ_p a_p,
    W_d=U_d−L_d>0.                                        (2)

Call W_d derivative allowance width to distinguish width in shape or angle. Necessity with O(H) expanded endpoints and sufficiency with O(H) strict shrink once residual divided by H, uniformly compact chart. Follows eliminating free affine chord quantity from actual four nearest guard inequalities and strict support sufficiency for all other outsiders, as proven prior. Curvatures/margins uniform, mark total≥a ensures widths bounded positive. Raw S_q derivative wrt q at exact contact =2κ_q>0, from pzero affine differentiation at double contact. Shape derivatives A matrix rows.

For d_1 macro coords p1,q1∈P1 and d_2 macro p2,q2∈P2, their exact compatible lines intersect at B12 ∈Ω interior uniform margin (depends macro only, not marks). Let 2×2 row matrix A12 with rows A1,A2 at their macro coords, uniformly invertible. At p3∈I3 define q3*=φ_(B12)(p3)∈J3 interior; let d3* macro pair (p3,q3*). Compute A3,S_q3,κ_p/q,R and allowance W_i at B12 compatible pairs (d1,d2,d3*) with respective actual marks m_i∈Γ_a. Define row λ=A3 A12^-1=(λ1,λ2). Set

    Q(d1,d2,p3;m1,m2,m3)
      = [W_3+|λ1| W_1+|λ2| W_2]/S_q3.                      (3)

This is positive bounded on compact domain (transverse A12, finite rows, S_q3>0, positive W3). It is the exact first-order allowed q3-coordinate width divided by H for existence of a common shape, not just a sufficient subband.

Concurrence integral:

    C_Ω = ∫_{(p1,q1)∈P1,(p2,q2)∈P2,p3∈I3,
                       m1,m2,m3∈Γ_a}
            f(p1)^3 f(q1)^3 f(p2)^3 f(q2)^3
            f(p3)^3 f(q3*)^3
            Q(d1,d2,p3;m1,m2,m3)
                  dp1 dq1 dp2 dq2 dp3 dm1 dm2 dm3.           (4)

Finite strictly positive since densities comparable, domains positive, Q>0. No factor 3! since demand colors distinguished. Each demand's two endpoints distinguished by disjoint arcs, left/right guards by order, so 18 labels count without factorial symmetry beyond (n)_18. q3* depends on d1,d2,p3; f measurable accepted via inverse root derivative below.

## 2. Three actual strips: exact first-order concurrency window

Take actual guarded pairs d1,d2 macro coords as above and third with q3 variable, actual marks fixed positive in Γ_a. If common actual shape B∈Ω serves all, it serves d1,d2, so |S_i(B)|≤CH (actual four guards), i=1,2. Since S_i affine and common zeros at B12 and rows A12 invertible, |B−B12|≤CH. Write B=B12+H z, z bounded. Serving third then forces q3 within CH of φ_B(p3), hence within CH of q3* by root shape Lipschitz; write q3=q3*+H ζ, ζ bounded. All shape and endpoint perturbations O(H), within compact strong chart, all guards actual nearest. 
For first two actual demands, S_i(B)/H=A_i·z exactly. True guard allowable intervals at line B12 = [L_i,U_i] (2); actual necessary/sufficient inequalities differ by O(H) uniform. For third, joint Taylor at B12,p3,q3* gives

    S(B12+Hz; p3,q3*+Hζ)/H = S_q3 ζ + A3·z + O(H),

while its allowable interval [L3,U3] evaluated at root differs O(H) by smooth contact data. This expansion is independent of individual guard marks becoming small (prior derivative Taylor divide actual gap first). Strong support suff near p/q true guards ensures existence affine terms separately for all three; no mutual conflict between their center choices because each demand allowed own affine terms, only common shape. 
To first order first two restrictions give bounded parallelogram

    P12 = {z∈R²: A_1·z∈[L1,U1], A_2·z∈[L2,U2]}
         = A12^-1 ([L1,U1]×[L2,U2]).

Linear image A3·P12 interval [m_*,M_*], with width
    M_*−m_* = |λ1|W1+|λ2|W2.
Then third interval feasible iff

    ζ ∈ [(L3−M_*)/S_q3, (U3−m_*)/S_q3],

whose width is exactly Q in (3). Actual necessity: expand each derivative interval by C H, include Taylor error, so feasible ζ contained within O(H) enlargement of this interval (bounded A12^-1, S_q3 lower). Actual sufficiency: shrink first two intervals by C H and third by C'H, giving nonempty interior because widths ≥c; their projected interval shrink O(H) by bounded coefficients; every ζ interior to resulting allowed interval realizes some z satisfying all strict margin inequalities. Image of open box by linear map is open interval if row nonzero, otherwise point; either yields strict third feasibility for all ζ inside stated shrunk interval. A3 nonzero and A12 invertible so λ not identically zero; no degeneracy issue. B12 fixed positive margin and z bounded ensure actual B12+Hz inside Ω and physical SPD for H small. Thus true third q3 allowable set differs from leading interval (scaled by H) only by boundary bands width O(H²) in q coordinate. Even if exact interval boundary feasibilities subtle, bounded errors suffice for leading aggregate measure. No shape outside this O(H) neighborhood within Ω can serve first two, so full common-shape event in bank accounted. 
This calculation explicitly includes all possible normal displacements of common shape, unlike previous bonus construction fixed B12 exactly; extra terms |λ|W_i can substantially increase intensity.

## 3. Exact expectation of hyperedge count

All selected centers from six disjoint arcs, so distinct 18 labels for three isolated guarded demands. Poisson/fixed-size true factorial integral: label coefficient n^18 or (n)_18, integrate macro p1,q1,p2,q2,p3,q3, twelve real guard coordinates by actual positive marks H (Jacob H^12), and exclusion of any other point inside isolation windows of six centers (mass O(H), disjoint by arcs). Conditional exclusion probability exp(−O(nH)) or (1−O(H))^(n−18)→1 uniformly. Actual center+guards exactly specified and ordered, so unique representation each edge. Need no additional outsider constraints in integral because strong local selection suff using true guards for all three proved in §2. 
Replace q3=q3*+Hζ, Jacob H. ζ admissible interval as §2 with O(H) scaled boundary error uniform. f bounded means change integral by O(H) relative normalized (edge volume), negligible. Since q3* fixed interior J3, all such ζ allowed q range for small H; no root boundary loss. Densities at each guarded triple product f(p_i) f(p_i−H a_p) f(p_i+H b_p), similarly q. For d1,d2 ordinary translations L¹ continuity on angular circle yield product limit f³(p_i) f³(q_i). For d3 p3 same, q3*=φ_B12(p3) and its shifts Hζ, H guard offsets: for fixed other coordinates, φ_B12 is uniformly diffeomorphism in p3, so L¹ translations of f composed with it bounded by uniform inverse derivative times ordinary L¹ errors; integrate bounded ζ,marks. Product telescope by bounded f, all limits valid jointly. Thus expectation/(n^18 H^13)→ integral (4). At critical H^-1 μ²=n^12H^9→Λ,

    n^18H^13 = D_scale · (n^12H^9) = (Λ+o)D_scale.

Hence E m/D_scale→Λ C_Ω. This is independent of any independence approximation across actual hyperedges.

## 4. Second moment and concentration of true edge intensity

Two constructed hyperedges each one request per macro color. In product expansion m², if all twelve selected centers distinct (each guarded triple disjoint by isolation), 36 distinct labels, both common-shape tests local as in §2, depend only respective 18 coordinates. Their factorial integral upper≤(1+o)(E m)² by dropping mutual disjoint constraints, exclusion factors→1 and fixed-size factorial ratio; exact independent product integral of single-edge geometry. No lower needed for variance upper.

For overlapping patterns, use symmetric approximate concurrency necessary condition: if any three transverse-color lines have common serving B∈Ω, then exact intersection of ANY two lies within CH of B (their normalized raw residuals O(H), rows transverse), so remaining request q within CH of root at that intersection (inverse root if convenient). Intersection may lie slightly outside original Ω but in fixed enlarged strong neighborhood; bounds uniform. 
If two distinct edge occurrences do not share a whole request but share at least one selected center, choose colors1&2 free in each triple, color3 macro q constrained by corresponding pair intersection. Shared centers only within same color/coordinate because all six arcs disjoint. Colors1&2 free variables can share one center between distinct demands, reducing distinct center count; color3 two distinct demands may share p OR q:
- share p ⇒ p free, each q in separate O(H) root band.
- share q ⇒ q free, each p in O(H) inverse-root band.
- no sharing ⇒ p,p' free, each q constrained.
Always two independent H-volume factors, conditioning macro free colors1&2. Guard triples disjoint for distinct centers by isolation, each uses 3 labels and two H guard coordinates. If total v≤11 distinct centers, expected pattern count≤C S^v H² ≤C S^11 H² = o(S^12 H²) because S=n³H²→∞. Disjoint main expectation² scale S^12 H²~Λ² D_scale². Finite overlap patterns, negligible relative.

If sharing one or two WHOLE requests, choose shared color A free, another color B free in both edges (if two shared, pick other shared as B), color C constrained by A/B intersection with same symmetric necessary relation. Distinct remaining color-C requests impose two H factors even if share one center, using inverse root as above. With one shared whole demand, v≤10 distinct centers, expected≤C S^10 H²=C Λ² D_scale(1+o). With two shared, v≤8, ≤C S^8 H²=CΛ²(1+o). These are also negligible variance relative D_scale², and are exactly overlap-count bounds next. Three shared = identical occurrence diagonal contributes E m=O(D_scale), negligible. All guard coincidences between distinct isolated centers impossible; same center shares its actual guard triple, counted once v. Cases where center from different macro color coincide impossible arcs disjoint. 
Therefore E m² ≤(1+o)(E m)²+o(D_scale²), Var m=o(D_scale²). Together expectation gives convergence (1) in L² and probability (hence mean). Constants uniform neighborhoods of e if desired, but fixed Λ>0 before n.

## 5. Small-Λ matching first coefficient

Let O count unordered DISTINCT constructed hyperedge pairs sharing at least one demand vertex. Counting patterns in §4 with one/two full request shared gives

    E O ≤ C (Λ² D_scale + Λ²) (1+o)

for each fixed Λ, constants independent Λ within a bounded positive range (geometry fixed, nH→0). In line graph on hyperedges, removing one vertex per edge conflict leaves independent set, so max disjoint triple count ν_Ω satisfies deterministic

    m−O ≤ ν_Ω ≤ m.

Thus E ν_Ω/(Λ D_scale) between C_Ω−C'Λ+o(1) and C_Ω+o, giving stated iterated small-Λ exact coefficient. For probability, m/(ΛD_scale)→C_Ω for each Λ fixed, and Markov P(O/(ΛD_scale)>ε)≤CΛ/ε+o, then Λ↓0. 
This is a rigorous first-order virial coefficient for restricted bank triple matching; no need solve finite-Λ matching correlations. At large Λ not meaningful linear count bound (hyperedges overlap), and exact coefficient not claimed.

From previous global critical reduction, E_global=(D_random−ν_3_global)/2+o_L¹(D_scale), ν_3_global≥ν_Ω. Hence for small Λ,

    limsup_n E E_global/D_scale
        ≤ d_global,ann/2 − (Λ C_Ω)/2 + O(Λ²).

This quantifies a physically genuine critical improvement with explicit positive geometric integral (4), stronger than abstract cΛ bound. It is only an upper on global cost, not exact derivative: other regular color regions/shape banks contribute more triple edges and possibly near-parallel/degenerate configurations. A global exact first derivative would require summing all transverse concurrency geometry and controlling such singular regions uniformly as Λ→0. We do not extrapolate or assert its finiteness.

## 6. Generalization (proved in addendum below) and boundary

For j+1 co-sharing line strips in two-dimensional shape plane, first two transverse strips give bounded parallelogram P12 in shape displacement; every further demand q-offset imposes linear inequality on same z∈P12. The admissible offset vector region is Minkowski sum of projection of P12 into R^(j−1) and a product interval box, with Jacobians S_q factors. Volume could be computed via zonotope mixed volumes, not simply product of scalar widths because shared z couples all additional demands. At general critical (H^{-1}μ^j→Λ), if j+1 macros split into disjoint angular colors with pairwise slope transversality, analogous local edge intensity n^{6(j+1)} H^{4(j+1)+(j−1)} /D = H^-1 μ^j =Λ. This suggests a hierarchy of zonotope concurrence kernels for critical staircase windows. The addendum proves this regular-bank generalization, including all fixed-r overlap estimates; global finite critical pressure remains open.


# Addendum: the full regular-bank critical concurrence zonotope hierarchy

This extends the three-color theorem above, retaining its physical hypotheses and all-outsider sufficiency. Fix integer r≥3. At the (r−1)-st critical window assume H→0, H⁻¹ μ^{r−1}→Λ∈(0,∞), μ=n⁶H⁵, D=n⁶H⁴, S=n³H²; in particular nH→0, S→∞, μ→0. Fix r pairwise-separated macro demand rectangles I_i×J_i, all 2r arcs disjoint, all compatibility-line pairs uniformly transverse in one compact regular strong bank Ω. Every exact intersection of colors 1 and 2 lies uniformly inside Ω, and every root φ_B12(p_i), i≥3, uniformly inside J_i. Such patches exist for any fixed r by choosing finitely many distinct suitable strong roots along a regular root curve where the compatible line slope is nonconstant; shrink around them. Use the same annular positive marks Γ_a and full-stock isolated true guards. Form r-partite r-uniform hypergraph of actual demands, an edge iff some common single physical B in Ω serves all r demands strictly. Let m_r count edges, ν_r maximum disjoint edge family.

Theorem: there is an explicit strictly positive finite C_r, computed by a dimension-(r−2) zonotope volume, such that m_r/D→Λ C_r in L²; and as Λ↓0 after n, ν_r/(Λ D)→C_r in iterated probability and mean. This does not assert global exact critical-window slope or that maximum r-matching alone describes every higher critical cost.

## A. Exact leading zonotope

For macro pairs d1,d2 free, let B12 be their exact compatible intersection. For p_i∈I_i, i≥3, put q_i*=φ_B12(p_i); use d_i*=(p_i,q_i*) to define A_i,S_qi=2κ_qi>0, [L_i,U_i], W_i, precisely as the three-color theorem. For q_i=q_i*+H ζ_i and shape B=B12+H z, actual serving is up to uniform O(H) scaled errors equivalent to

 A_j z∈[L_j,U_j] (j=1,2),   S_qi ζ_i+A_i z∈[L_i,U_i] (i=3,...,r).

Define d=r−2, row matrix V with rows A_i A12⁻¹, and Dq=diag(S_q3,...,S_qr). The leading offset region is the full-dimensional zonotope

 Z= Dq⁻¹( ∏_{i=3}^r[L_i,U_i] − V([L_1,U_1]×[L_2,U_2]) ).

Indeed linear images distribute over Minkowski sums, and the two free shape-coordinate intervals give exactly the common variation permitted across all remaining requests. No product of individually allowed scalar widths except r=3: z is shared. All generator lengths and translations bounded; W_i≥c>0 ensure a box of uniformly positive volume, and Dq uniformly invertible. Actual offset set lies between two zonotopes replacing all intervals with O(H) expanded/shrunken ones; outer necessity from two transverse free colors bounds z, and inner sufficiency yields strict compatible z and all r separate affine terms under true full-stock guards. The difference of these volumes is O(H), e.g. use explicit polynomial volume formula below. This controls the exact edge-measurability integral with all marks even tiny.

Let V's two columns be v1,v2∈R^d. Set vectors g_1=W_1 v1, g_2=W_2 v2, and g_i=W_i e_(i−2) (3≤i≤r); signs of first two columns do not affect volume. Then
 Q_r=vol_d(Z)=(∏_{i=3}^r S_qi)⁻¹ ∑_{T⊂{1,...,r},|T|=d} |det(g_i:i∈T)|.
This standard elementary zonotope identity follows inductively: adding segment [0,g] increases d-volume by |g| times (d−1)-volume of projection perpendicular to g, via line fibers; apply induction on number of generators and ambient dimension, with degenerate projection by continuity. Base d=1 is sum of lengths; each corresponding new projected determinant times |g| is the full determinant containing g. In this specific case at most two columns in a term are oblique, giving simple sums of absolute entries and two-by-two minors:
 ∏ S_qi · Q_r =
 ∏_{i≥3}W_i
 +∑_{i≥3} (W1 |V_{i1}|+W2 |V_{i2}|) ∏_{j≥3,j≠i}W_j
 +W1W2∑_{3≤i<j≤r}|V_{i1}V_{j2}−V_{i2}V_{j1}|∏_{l≥3,l∉{i,j}}W_l.
Empty sums/products have conventional values. For r=3 exactly formula (3). The leading geometric compatibility of many strips is therefore governed by translated boxes, linear forms and second exterior powers, not independent pairwise compatibility.

## B. Edge intensity

Define
 C_r=∫ Q_r · ∏_{i=1}^r[f(p_i)^3 f(q_i*)^3] dp1 dq1 dp2 dq2 dp3 ... dp_r dm_1 ... dm_r,
over d1∈P1,d2∈P2,p_i∈I_i (i≥3), marks m_i∈Γ_a, where q1*=q1,q2*=q2. Comparable measurable f accepted. The same exact true factorial integral has 6r distinct labels, 4r guard H factors and r−2 offset H factors. The q_i offset domain may be nonproduct, but is uniformly bounded and squeezed between zonotopes with O(H) volume discrepancy. Root map uniformly diffeomorphic on each p_i independently when other coordinates fixed, so bounded L¹ translation telescope works identically, jointly integrating all offsets over a fixed containing cube with the domain indicator. Isolation void factors→1 uniformly since nH→0. Thus
 E m_r ∼ C_r n^{6r}H^{5r−2}=C_r D(H⁻¹ μ^{r−1}).
No r! due distinguished colors and oriented guard labels. C_r finite positive.

## C. Overlap count and matching coefficient

Disjoint 4r centers give independent factorial product as before up to 1+o(1), hence upper≤(1+o)(Em_r)². For any two distinct edges sharing t whole demands, 0≤t≤r−1, choose two free colors common to both edges so as to include min(t,2) shared whole demands. Pairwise transversality ensures any two colors can be used as free lines for necessary upper counting. Choose the patches sufficiently small around the common strong reference so that on a fixed collar containing all near-serving intersections, raw S_q stays positive and S_p stays bounded away from zero on each rectangle (root motion in p is uniformly nonzero by strict two-contact geometry). If an exact free-line intersection is outside the collar, no O(H)-close serving shape in the retained bank is possible. Thus even for free colors other than 1,2 the needed width bound holds directly by the one-variable derivative, whether or not an exact root belongs to the rectangle. Upon conditioning all free colors' macro variables, any remaining request has its q-coordinate in width O(H) band around root for its p-coordinate at the applicable exact line intersection; inverse root bound too. For a remaining color whose two requests distinct, there are two H factors, even if they share p (condition common p) or q (condition common q and inverse roots). For a remaining color shared whole demand, one H factor suffices. No more sharing possible because pairwise disjoint macro arcs. Independent guard triples per distinct center (each true isolated). If t=0 and some centers shared, at most 4r−1 centers, expectation O(S^{4r−1} H^{2(r−2)})=o(D²). If t≥1, v≤4r−2t and number H factors 2(r−2)−max(t−2,0), so expected overlap count bounded by
 C S^{4r−2t} H^{2(r−2)−max(t−2,0)}.
At critical, with Λ_n=H⁻¹ μ^{r−1}, D=S², compare Λ_n² D:
 t=1 exactly scale Λ_n² D,
 t=2 exactly Λ_n²,
 t≥3 exactly Λ_n² μ^{−(t−2)}.
For t≥2 ratio to Λ_n² D equals H/μ^{t−1} for t≥3, or 1/D for t=2 (same identity H/μ). Since t≤r−1, H/μ^{t−1}=μ^{r−t}/Λ_n→0. Therefore total expected O_r unordered edge conflicts (shared whole demand) ≤C Λ_n² D(1+o). Constants depend r, fixed geometry/marks/density bound, not Λ in bounded positive range. This also bounds all whole-demand overlap variance terms by o(D²), and identical edges count E m_r=O(D). Together edge count L².

Deterministic m_r−O_r≤ν_r≤m_r as previous. Thus E ν_r/(ΛD) between C_r−O(Λ)+o(1) and C_r+o(1), and iterated probability identical by Markov. All fixed r≥3 established. This is strictly local first-order coefficient across entire regular power critical hierarchy, not solved global finite Λ pressure/matching problem. 
