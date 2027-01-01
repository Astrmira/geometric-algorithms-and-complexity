# True physical pair-load mod-Poisson, two-shape decorrelation, and high-load availability for almost every tight demand

## Results and scope

Continue c4_physical_log_load_ld_shared_lower_final. Let f be a fixed comparable measurable angular density, L=log n, M=n^(6/5)L^(-1/5), H=θ/M with fixed θ>0. Work in a separated, compact, strictly strong two-double-contact chart of an analytic nonconic near-round germ (also its effective tangent model), on fixed arcs I,J and larger separated neighborhoods. Choose chart with nonzero compatibility determinant Δ=det(L_row,(L_row)_p,(L_row)_q) bounded away from 0. Such charts exist: regular strong triples have full pair measure, Δ analytic nontrivial, choose a regular base and a bounded strictly positive increment along its pair-support ray as in the previous packet. Choose a sufficiently small compact shape bank B (unit homogeneous coordinates v=(α,B1,B2), or normalizing actual SPD representatives) avoiding antipodal pairs. Every bank member considered physical has positive curvature at both contacts, strict support outside the two, and its root q=φ_v(p) a uniformly decreasing diffeomorphism, defined on a slight enlargement of I and lying in J^+ separated from I. We can shrink the bank and target arcs so all relevant roots stay in interior of J. These are uniform compact chart assumptions; the proof also works for necessary enlarged gates with isolated active endpoints from the previous packet.

For a physical shape v let Z_v count all actual pairs p∈I,q∈J that it strictly selects against every full-stock outsider and whose four true nearest guard gaps sum≤H. Write μ_v for its EXACT Poisson mean at intensity n f (not only limiting coefficient times L). Previous packet's exact first-order law gives μ_v/L→Λ_v with continuous positive Λ_v on such small banks, uniformly. Put

    Λ_v = θ^5/120 ∫_{I:φ_v(p)∈J}
                 f(p)^3 f(φ_v(p))^3 (1+|φ_v'(p)|) dp.

1. **Uniform complex mod-Poisson for two actual shapes, quantitative.** Fix γ∈(0,1). For v,w∈B of distance ≥H^γ, and any bounded complex t_1,t_2, there is c>0 such that

    E exp(t_1 Z_v+t_2 Z_w)
       = exp(μ_v(e^{t_1}−1)+μ_w(e^{t_2}−1)) [1+O(n^-c)].      (1)

Uniform in v,w and bounded t's, for Poisson and fixed-n stocks. The same one-variable statement holds without separation. This is multiplicative accuracy of the COMPLEX transform, stronger than logarithmic-speed large deviations. In particular, if k_i/μ_i stay in a fixed compact subset of (1,∞), and μ_i≈L, then actual joint high-load probability is

    Pr(Z_v≥k_1,Z_w≥k_2)
       = (1+O(n^-c)) Pr(Pois(μ_v)≥k_1) Pr(Pois(μ_w)≥k_2).    (2)

No independence of arbitrary physical shapes is assumed. Shape separation prevents an excessive number of identical pair demands shared by both shapes, but events may still share one or more stock points.

2. **True high-load availability.** Choose smaller target arcs I_0⊂interior I, J_0⊂interior J inside the regular strong-tritangent patch, and a compact positive-length strictly strong compatible shape segment through every pair (p,q) in I_0×J_0, contained in the chosen compact bank. This is possible by strong support+positive kernel and continuity, choose bounded near-round SPD shapes, a small open t interval away from 0, then shrink target arcs. Set Λ_- = inf_{bank}Λ_v>0, Λ_+=sup Λ_v. For any z>Λ_+ satisfying I_(Λ_-)(z)<6/5, where I_λ(x)=x log(x/λ)−x+λ, every such tight-guard demand has, uniformly conditionally on its six actual selected/guard points, probability 1−O(n^-c') of being served by some actual shape that also serves at least z L OTHER tight-guard demands in the full load chart. Parameters can always be chosen nontrivially by making the bank narrow (Λ varies continuously and positively). Consequently the number of tight demands in the target patch for which no such high-load physical shape exists is o_p(M), and its expectation is o(M), not merely o(M L).

These results quantify real entropy 6/5 of the one-dimensional compatible shape line; contrast previous all-shape high-cell collective threshold 6/5 from the two-dimensional candidate count minus demand budget. They do NOT assert that these high-load shapes together yield a particular optimal integer cover: incidences can overlap, and selecting a simultaneous cover is a separate problem.

## 1. Block decomposition with dependencies rather than disjoint bulk only

Use the actual physical guard event and local reduction of previous packet §1: for any bank shape v, qualifying pair has q within C H of φ_v(p); its full-stock strict selection is equivalent to four actual local guard inequalities (after equal-boundary affine normalization) because the strong restriction has positive angular second derivatives around p,q and is strictly positive elsewhere. All uniform constants apply. For each p interval of width w_0=H L², its φ-image has length comparable w_0, and all pairs rooted sufficiently far from block cuts take both endpoints and all true guards inside the union of that block and its image. Partition I as before with consecutive blocks of length w_0 except merge any final short remainder, so lengths comparable w_0. For each shape, define a bulk variable for each block, counting qualifying pairs whose p is >C H from that block's cuts. For remaining p near cuts, define a cut variable supported in the union of two angular windows of length O(H) about the cut and its φ-image, large enough to hold every possible q and both guards. Assign p to its unique region consistently (cuts disjoint for large n). Define endpoint cut windows as well, within fixed separated arc enlargements. Thus the full Z_v is the sum of these local variables, each pair counted exactly once according to p region. Each variable is determined by stock in its own union of separated two angular intervals. No conditioning on remote points, and no double counting: real nearest guard existence is determined locally for qualifying pairs because every required guard lies within the support.

Now take local variables for one or two shapes simultaneously. There are B_n=O(1/w_0) of them, indexed by i, each support union two arcs length ≤C w_0. Their intersection graph G has uniformly bounded degree D: within each shape, p-blocks/cut supports overlap only a bounded number of neighbors, as do φ-image blocks/cut windows. Across two shapes, in the p coordinate the same regular width partition bounds overlaps; in the q coordinate all image block lengths comparable w_0 and cut centers separated by ≳w_0 by uniform diffeo lower derivative. Any interval of length O(w_0) therefore meets O(1) supports of the other shape. The two coordinate groups are disjoint by fixed arc separation. Intersections only at endpoints can be included in graph, harmless. Disjoint unions are independent under Poisson. Each local variable Z_i=0 unless its support has at least six sample points (three each side); if total support count is exactly six, Z_i≤1 because unique guard-middle pair. Generally Z_i≤C N_i for count N_i in support: true physical selected pairs form an anisotropic Delaunay planar graph on the substock (or tangent fixed-shape lower lifting planar graph), as proved in previous packet; removal of outsiders preserves selection. For isolated enlarged gates, same linear bound by spacing of retained centers and q-root band length O(H). These linear bounds hold for all stocks, including extremely crowded rare blocks.

## 2. Block support of duplicate true pairs controlled by geometry of dual line map

The only new dependence event capable of two different local variables simultaneously nonzero while their union contains only six distinct points is that two shapes counted the IDENTICAL pair with its same four guards. Indeed each local variable requires three points on each of the disjoint coordinate arc groups, so all six are used, and middle points on either side are unique. Within one shape the p regions form a disjoint partition, so two different variables of same shape cannot both count it. Across shapes the common pair must satisfy

    |φ_v(p)−φ_w(p)|≤C H.

We show such p belong to a union of O(1) intervals of total length O(H/d), d=||v−w||, uniformly for d≥H^γ. Let L_row(p,q) be the real three-coordinate row of the homogeneous compatibility residual S, smooth analytic, nowhere zero with Δ bounded away from0 on enlarged angular rectangle. Normalize ℓ(p,q)=L_row/||L_row||. Along q=φ_v(p), ℓ·v=0; thus ℓ moves in the unit great circle of the plane v^⊥. Its speed uniformly bounded above and below: Δ≠0 implies derivative of ℓ in pair parameters has rank2, with singular values bounded below on compact chart, and direction (1,φ_v') has norm≥1. Parametrize this great circle locally by its angle; as p varies on interval, angular speed never vanishes, so fixed sign and bounded total variation (a lift of angle, no issue crossing seam). If φ_w−φ_v=O(H), smooth residual at w gives |ℓ(p,φ_v(p))·w|≤C H because ℓ(p,φ_w(p))·w=0. The projection of w onto v^⊥ has norm comparable to d, since bank avoids antipodal directions. The dot product along great circle is a sine/cosine with this amplitude. Its |.|≤C H sublevel consists of O(1) angular intervals total length O(H/d), as H/d→0. Pull back by monotone parameter with nonzero speed. Therefore the set of possible duplicate p lies in these O(1) intervals. This applies even if the two zero curves never meet; a sublevel near chart boundary is covered by the same intervals.

Mark every block/cut variable whose p counting region intersects this union. The number of marked variables is O(1+H/(d w_0)) for each shape, since p partition regular width w_0 and cuts sparse. Every connected cluster of ≥2 different variables all nonzero with only six stock points in their union contains a marked variable. This is the sole six-point dependence exception. No assumption that pairs with distinct labels are independent: their shared points are accounted for next.

## 3. Uniform connected-weight estimates including complex intensity

For bounded complex t_1,t_2 assign s_i corresponding to variable's shape and define Y_i=e^{s_i Z_i}−1. For a nonempty connected vertex set C of G define weight

    W(C)=E[∏_{i∈C} Y_i].

Let a_n=n w_0=O(n^-1/5 L^(11/5))→0. We will prove for some fixed c>0 uniformly over shape pairs with d≥H^γ, and over bounded s_i,

    max_i |W({i})|≤C a_n^6,
    ∑_{connected C: |C|≥2} |W(C)| exp(C_1 a_n^6 |C|)
       = O(n^-c)                                            (3)

for any fixed C_1. These bounds remain valid under normalized **complex Poisson intensity** α n f on the local arcs for |α−1|≤1/2. This functional is defined by the usual Poisson series with complex α (not a probability), factorizes algebraically on disjoint regions, and absolute estimates on any union of intensity mass m are bounded by e^(O(m)) times real-Poisson estimates at mean |α|m. In fact absolute terms e^(−Re α m)(|α|m)^k/k! are e^{(|α|−Re α)m} Poisson(|α|m), with |α|≤3/2. The factor ≤e^{C k a_n} on union of k support blocks is harmless. This complex-intensity detail is needed for fixed-n conditioning, not a separate probability claim.

For a singleton |Y_i|≤C exp(C N_i) 1_{N_i≥6}, so Poisson series gives O(a_n^6). For connected C of size k, each sampled point lies in at most D+1 of its supports (all containing a point are mutually adjacent), and the union has mass≤C k a_n. Thus

    |∏ Y_i| ≤ 2^k exp(C (D+1) N_union) 1_{all local variables nonzero}.

If all are nonzero, choose an independent subcollection of at least ceil(k/(D+1)) vertices by greedy graph coloring. Their supports disjoint, each requires six points, so union count≥6 ceil(k/(D+1)). For bounded k≥2 whose union contains no six-point duplicate exception, it in fact requires at least seven points. For a cluster containing no marked variable, §2 rules out six-point simultaneous nonzero; even marked clusters require at least six.

For any fixed bounded k, Poisson exponential moment above is O_k(a_n^r) if count≥r, r=6 or 7. Number connected k-vertex subsets containing a specified vertex bounded by C_D^k, e.g. traverse depth-first spanning tree walk of length 2(k−1) in bounded-degree graph (choose a canonical tree), overcount walks. For all k above a sufficiently large fixed k0 depending on D, use general count≥6k/(D+1). Chernoff/Poisson-series tail of exponential weight at mean≤C k a_n gives bound C_2^k (C_3 a_n)^{6k/(D+1)}: the exponential tilt by e^{C N} changes mean by constant factor and introduces exp(C' k a_n), and usual upper tail (e µ/r)^r for r≥6k/(D+1). Choose k0 large enough so 6k0/(D+1)>7. Sum geometric series of large connected clusters using C_D^k, including factor exp(C_1 a_n^6 k), bounded by O(B_n a_n^7) or smaller for large n. The small clusters of size2..k0−1 contribute

    O(B_n a_n^7) + O((1+H/(d w_0)) a_n^6)

by count of all connected clusters and marked-vertex exception. Quantitatively,

    B_n a_n^7 = O(n^7 w_0^6) = O(n^-1/5 polylog(n)),
    (H/(d w_0)) a_n^6 = O((H/d) L^11),
    a_n^6=O(n^-6/5 polylog(n)).

Since d≥H^γ, all polynomially small uniformly. This proves (3) with c any sufficiently small positive constant depending γ, degree, bounded t (polylogs absorbed). For one shape no duplicate exception needed. This step controls all connected clusters of local events, not merely pairwise covariances.

For singleton expansion, because Z_i∈{0,1} when N_i≤6, the same series as prior packet gives

    W({i})=(e^{s_i}−1) E Z_i + O(a_n^7),

also for complex intensity α uniformly, and ∑ |W({i})|²≤B_n O(a_n^12)=O(n^-c). Sum over singleton means is exact corresponding shape mean at intensity α. No approximation of measurable density or asymptotic mean is needed for these identities.

## 4. Relative complex partition expansion (avoid an absolute error against tiny MGF)

Write Z(t)=E exp(∑ s_i Z_i)= E∏(1+Y_i). Expand product over subsets of vertices; on connected components of each chosen subset the expectations factor by disjoint supports. Hence exactly

    Z(t)= ∑_{compatible family of nonempty connected C} ∏ W(C),

where compatible means disjoint and no graph edge between distinct components. This is a finite identity, no convergence assumption. Let u_i=W({i}), P=∏_i(1+u_i), nonzero for n large. We claim Z(t)/P=1+O(n^-c), uniformly even complex t. We prove rather than rely on positive weights.

For a subset U of vertices, let I(U) be the sum over independent subsets J⊂U of ∏_{i∈J} u_i. Define p_i=u_i/(1+u_i) (complex, |p_i|≤C a_n^6). Inclusion-exclusion over forbidden edges gives exact

    I(U)/∏_{i∈U}(1+u_i)
       = ∑_{F⊂E(U)} (-1)^|F| ∏_{i∈V(F)} p_i.

This follows from expanding the product over edges (1−1_{both endpoints chosen}) under formal independent Bernoulli weights p_i, valid polynomial/rational algebra also complex. Group any nonempty edge subset into its connected edge components; for each such component on k≥2 vertices number of possibilities ≤C_D^k times B_n (bounded-degree connected vertex set, then at most 2^(D k/2) edge choices), absolute weight at most (C a_n^6)^k. Thus sum of absolute connected component weights O(B_n a_n^12)=O(n^-c). The sum over any collection of disjoint components is at most exp(sum abs component weights), ignoring conflicts; subtract empty. Therefore

    I(U)/∏_{i∈U}(1+u_i)=1+O(n^-c)

uniformly for every subset U. This controls relative complex error, not only a real upper.

Now split compatibility families by their non-singleton components M. For fixed such family, allowed singleton vertices are U=V(G) without union of M and their graph neighbors. Contribution after division by P is exactly (∏_{C∈M} W(C)) I(U)/P. For empty M, U=all and ratio 1+O(n^-c). For nonempty, absolute value of singleton ratio bounded by

    (1+O(n^-c)) ∏_{i∉U}|1+u_i|^-1
       ≤ 2 exp(C_4 a_n^6 ∑_{C∈M}|C|),

since removed vertex count≤(D+1)∑|C| and |u_i| small. Summing abs all nonempty M, ignore compatibility, yields ≤2(exp(∑_{|C|≥2}|W(C)| exp(C_4 a_n^6|C|))−1)=O(n^-c) by (3). Thus claimed relative expansion.

Finally log P or its product Taylor expansion gives

    P = exp(∑_i (e^{s_i}−1) E Z_i) [1+O(n^-c)],

because summed errors O(B_n a_n^7) and O(B_n a_n^12) polynomially small. We obtain (1) for Poisson, and same exact formula at complex intensity α with μ_v(α),μ_w(α) the corresponding means, uniformly |α−1|≤1/2. This argument is a direct finite connected-component estimate, no unproved complex cluster theorem.

## 5. Multiplicative fixed-size de-Poissonization by Fourier smoothing

The previous log-LDP packet used only O(1) error when conditioning Poisson total n; here exact multiplicative ratio needed. Retain complement of local supports of fixed positive angular length, so untouched outside count has mean m_out≥c n (density comparable). For complex rescaling α near1, the six-point exact mean integral of §2 previous packet is

    μ_v(α)=(α n)^6 ∫ 1_{local pair event geometry}
                    e^(−α n m_guard) ∏ f(...) d(six coordinates),

with mark/gap/compatibility restrictions and m_guard=O(H) actual excluded mass. For isolated gates include whole isolation window; still O(H). Since integral at α=1 is O(L), and nH→0,

    |μ_v(α)−μ_v(1)|≤C L |α−1|

uniformly when α near1, by differentiating α^6 e^(−α n m_guard) or elementary uniform Lipschitz. Exact local physical event geometry independent of remaining stock beyond nearest guard exclusion by §1 previous packet; this is why the mean formula extends analytically. This remains true after deterministic deletion of a subset of p coordinates in our later conditional application.

Let N total Poisson n, let G(t)=E exp(t·Z). Fourier inversion at N=n gives numerator

    (1/2π) ∫_{−π}^π e^(−inu) E[e^(t·Z) e^(iuN)] du
       =(1/2π) ∫ e^{n(e^(iu)−1)−inu} G_(α=e^(iu))(t) du.

Identity follows by multiplying each Poisson k-point weight by e^(iuk) and normalizing complex intensity; valid finite exponential moments by linear local bounds (global count at most C N). On |u|≤L/√n, α close1 and complex MGF expansion §4 and mean Lipschitz show G_α(t)/G_1(t)=1+O(n^-c) uniformly after reducing c. On complement, use independent outside count directly:

    |E e^(t·Z+iuN)| ≤ E e^(Re(t)·Z) exp(−m_out(1−cos u))
                     ≤ exp(C L−c' n u²).

Meanwhile |G_1(t)|≥exp(−C L)/2 by §4. Thus tail after dividing by G_1(t) superpolynomially small for |u|≥L/√n. The same tail small for unweighted Poisson kernel. On central arc relative factor error O(n^-c) times integral of absolute Poisson kernel O(n^-1/2). Exact unweighted integral Pr(N=n)≈(2πn)^-1/2 by Stirling. Dividing by it yields

    E[e^(t·Z) | N=n] = G_1(t)[1+O(n^-c)],

uniformly for bounded complex t. Conditional law is fixed-n iid, proving (1) at required multiplicative precision. No bare probability conditioning loss in LD exponent.

## 6. Exact relative high-tail comparison via Fourier inversion after tilt

Take m=1 or2 shapes and k_j/μ_j∈[1+η,C], μ_j≈L. Set real τ_j=log(k_j/μ_j)>0 bounded away from zero. Exponentially tilt true stock law by e^(τ·Z)/G(τ). Under tilted law its characteristic function equals

    G(τ+iu)/G(τ)
      = exp(∑ k_j(e^(iu_j)−1))[1+O(n^-c)]

uniformly u∈[−π,π]^m by (1). This is independent Poisson(k_j) characteristic function times multiplicative error. Fourier inversion on lattice gives for EACH integer vector x absolute error of tilted point probability versus independent Pois(k_j) at most

    O(n^-c) ∏ (1/2π)∫ exp(k_j(cos u−1))du
      = O(n^-c L^(-m/2)),

using 1−cos u≥c u² on [−π,π]. Thus weighted tilted tail sum

    E_τ[e^(−∑ τ_j (Z_j−k_j)) 1_{∀j Z_j≥k_j}]

differs from independent-Poisson(k_j) version by ≤O(n^-c L^(-m/2)) ∏ (1−e^(−τ_j))^-1=O(n^-c L^(-m/2)). The independent version at least its x=k term, ≥c L^(-m/2) by Stirling. Hence relative error O(n^-c). Undo tilt multiplying G(τ)e^(−τ·k), which by (1) agrees with independent original means' tilt normalization to same relative accuracy. This proves (2) and single marginal version, uniform across threshold ratios. This avoids claiming total variation approximation suffices for polynomially tiny tails.

## 7. Conditioning on one actual tight pair: other load has same rare-tail law

Let target p∈I_0,q∈J_0 with its four actual guards at p−Ha,p+Hb,q−Hc,q+Hd, with marks in (0,1] and sum≤1. The six points distinct by separation. Pin these six coordinates and condition no other points between each endpoint and its two designated nearest guards. All remaining fixed-n sample points are iid from normalized density f outside exclusion of total angular length O(H) (mass m=O(H)); this follows directly from independent sampling and unique nearest guard designation. In Poisson Palm version remaining process is Poisson outside exclusion. We work with fixed n; available regular conditional laws for a.e. values, all bounds uniform in them.

Choose deterministic positive-length segment of compatible strong shapes through p,q, bounded effective B and away from minimal triple boundary, all actual SPD for small positive e. At tangent α=1 same, all shapes valid. Continuity of strong support construction allows choosing t interval fixed inside bank for each target p,q. Each satisfies φ_v(p)=q and strictly selects that pair against *every* other possible oval point (double-contact positive away from p,q), hence always serves actual target regardless of guards.

For each candidate v remove from its load count all pairs with selected first angular coordinate within C_5 w_0 of target p, for large fixed C_5. Since φ_v(p)=q and derivative bounded away zero, any other counted pair (first angle p' outside that region, second q' within C H of φ_v(p')) and all its true guard windows lie away from the six pinned coordinates and their excluded angular intervals around p and q. This is true uniformly even when target lies near load chart endpoint (inner margins chosen). More precisely guard and root band widths O(H)≪w_0, while |φ_v(p')−q|≥c |p'−p| on local interval. The removed region only affects load mean by O(L w_0), using bounded six-point integral conditional p, and deterministic removal of any intersecting p blocks/cut counting subregion if convenient, still O(w_0). All remaining load variables computed from residual random stock alone. Under conditional fixed-n law residual intensity represented by Poisson mean n−6 on f 1_{outside}/(1−m) and then conditioning N=n−6. On local supports that could intersect the excluded/pinned region, discard entire support if necessary by enlarging deleted p region by fixed O(w_0); number O(1) blocks per shape, and all actual qualifying p outside that larger region unaffected. Resulting support outside exclusion, density factor differs from original by 1+O(H+1/n). Uniform root/degree properties and six-point bounds unchanged for retained variables (some removed entirely). Their exact means differ from unconditioned full μ_v by

    O(L w_0) + O(L(H+1/n)) = O(n^-c_0)

for some c_0>0. (If Poisson mean n−6 conditioning, replace n by n−6 only in intensity; H still defined from original n and same asymptotics.) Complement of local supports retains fixed positive mass despite small exclusion, so Fourier deconditioning proof still works with n−6. The connected-graph argument also unaffected when deleting subset of blocks or restricting p regions; exceptional count no larger. Therefore the joint and marginal high-tail formulas hold conditionally for retained other loads, with means replaceable by original μ_v to relative O(n^-c) error: derivative of log Poisson upper tail in mean μ equals mass at k−1 divided by the upper tail, whose denominator is ≥mass at k, hence derivative≤k/μ bounded on threshold ratio range. Mean perturbation polynomially small suffices. This explains why conditioning on the true target and its guards does not spoil polynomially rare tail comparisons.

## 8. Many available high-load shapes on actual compatible ray

The shape segment through p,q has length bounded below and smooth parametrization uniformly bi-Lipschitz in its effective t coordinate after homogeneous normalization (B_K direction nonzero, t in fixed bounded interval; first homogeneous coordinate positive lower). Choose a deterministic sequence of K≈H^(-γ) shapes along it separated by at least H^γ up to fixed factor (choose step multiple and adjust γ slightly if necessary; constants in §§2–4 tolerate fixed factor). For z>Λ_+ with I_(Λ_-)(z)<6/5, choose γ<1 such that I_(Λ_-)(z)<6γ/5. Exact means μ_v/L→Λ_v uniformly by previous packet; Λ positive and continuous (for measurable f approximate in L¹ by continuous, composition with uniformly bi-Lipschitz converging root maps preserves L¹ convergence uniformly; endpoints J cut on set of vanishing measure). Choose k=ceil(z L). Ratio k/μ_v uniformly in compact subset of (1,∞). For each candidate let successful mean its retained other load≥k. Conditional probabilities p_v agree to relative O(n^-c) with Poisson(μ_v) upper tails by §§6–7. The exact Poisson tail rate from Stirling/Chernoff is I_Λ(z), continuous; since z>Λ_+, maximum rate attained at smallest mean Λ_- (I_λ(z) decreasing in λ<z). Thus there is fixed b<6γ/5 with p_v≥n^-b for all large n uniformly, including polynomial prefactor (choose strict exponent margin). Two distinct candidates obey conditional joint success probability (1+O(n^-c)) p_v p_w. Let S be successful count. Then

    E S ≥ c H^(-γ) n^-b ≥ n^ε,
    Var S ≤ E S + O(n^-c)(E S)²

for some ε>0 and uniform conditioned target. Chebyshev gives Pr(S=0)=O(n^-c') for fixed c'>0. Every successful actual shape serves target and ≥k OTHER true tight-guard demands across full stock (we only counted pairs in retained region, actual full load can be larger). This proves conditional availability. For nontrivial parameters, Λ_+=Λ_- up to any small factor by shrinking bank around a base strong shape whose graph crosses load patch with positive margin, using continuity above. Then I_(Λ_-)(Λ_+) can be made <6/5 and choose z strictly above Λ_+ still < rate threshold. Target patch shrink permits compatible t segment for all its pairs, length positive independent n.

Integrating over actual six labeled target/guard coordinates using the unconditional factorial density (with no extra points between guards, probability≤1) shows expected number of failed tight demands in I_0×J_0 ≤C n^6 H⁴ n^-c' = O(M L n^-c')=o(M). Markov gives o_p(M). This is stronger than saying an asymptotically all fraction of O(M L) tight demands has available high-load shape: failing requests can actually be paid individually at negligible leading cost. No assumption of independence across target demands, no rounding of a fractional cover, and no claim that the successful shapes can be assembled into optimal integer palette without overlap loss.

## 9. Consequence and boundary of present theorem

The previous physical lower used actual two-dimensional shape mesh count O(H^-2), high-cell rate >6/5 giving negligible combined demand mass. Here any typical demand can exploit its one-dimensional shape family of length bounded below to attain loads with rate <6/5, despite intricate shared stock and physical feasibility. Thus 6/5 is a genuine geometric entropy threshold on both sides of single-demand availability, not an artifact of independent incidence modeling. To turn availability into a sharp leading optimum, an integer simultaneous cover of many correlated high-load candidates still needs analysis. The abstract independent Bernoulli gap benchmark is separate and warns against identifying this with a fractional optimum. A next step can count high-load incident grid cells under the same conditional decorrelation, enabling genuine fractional physical upper bounds; integer pressure remains distinct.
