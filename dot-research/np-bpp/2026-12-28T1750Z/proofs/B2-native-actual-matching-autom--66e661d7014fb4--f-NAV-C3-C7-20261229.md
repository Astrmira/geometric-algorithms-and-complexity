# Automatic actual affine scalar recovery for quadratic and cubic univariate score objectives by anchored mixed-rank ratios

NAV / C3 / C7, 2026-12-29. Internal mathematical proof. This removes the supplied affine scalar premise for a measured class of the preceding bivariate low-degree relation solver on actual colored PM faces. The core is exact rank-one recovery of anchored pair/triple interactions using true component matching witnesses, rational local function extraction, all actual mixed identities, and local affine witness-span learning. It is conditional on existence of a nonconstant quadratic/cubic univariate score representation with enough active independent matching components. No universal favorable scalar or relation, no high-girth/gap-transfer claim, no new random stock. Fixed analytic controls include the quadratic K_t family and a genuinely cubic complete-triple physical family.

## 1. Actual component product and univariate representation comparator

Use the preceding actual matching SCC product decomposition: a complete residual ordinary PM face (after actual force/forbid choices), reference actual matching M0, allowed alternating SCC components j with complete local PM families F_j, and all original color-owner scores Q(M) counted on full actual matchings including forced materials. Thus the family is exactly the independent product of F_j. A global imposed parity restriction coupling components is NOT considered an independent product. Each color touches at most three remaining components, so the actual anchored ANOVA expansion is
```
Q=Q0+sum_i H_i(M_i)+sum_{i<j} H_ij(M_i,M_j)+sum_{i<j<k} H_ijk(M_i,M_j,M_k).
```
Each interaction vanishes if any of its coordinates is set to its actual reference. All are degree≤3 polynomials in actual edge indicators, mechanically constructed by color sign expansion or alternating reference substitutions. Their zero/nonzero identities on actual products are acquired by the previous signed determinant PIT, with actual local witnesses on nonzero evaluations and randomized confidence for zero.

Suppose there exists a real affine scalar on actual matching edges, shifted to be zero at M0, which separates additively as h(M)=sum_i h_i(M_i) with h_i(M0_i)=0, and a real polynomial of degree d=2 or3 such that
```
Q(M)=Q0+α h(M)+β h(M)^2+δ h(M)^3
```
on the entire actual product. For d=2 require β≠0,δ=0; for d=3 require δ≠0. Require at least d+1 components whose h_i are nonconstant. All other h_i are zero by anchoring. This is the structural comparator; it is NOT provided to the algorithm. The unknown affine scalar coefficients may even initially be real and huge. The theorem recovers a rational normalized version or returns UNKNOWN if its measured comparator fails. A found identity is independently checked on the actual product; failure of this representation is not no rainbow target.

A nonzero top coefficient and at least d+1 active components allow rank-one cross-interaction reconstruction with enough distinct anchors. Zero top coefficient falls into lower degree when applicable; insufficient active components is outside the stated comparator. One may also solve separately additive isolated/other interaction blocks, but this proof focuses on the single global univariate identity (all inactive components contribute constant Q).

By expanding the polynomial and uniqueness of the anchored decomposition, the implied interactions are:
```
H_i=α h_i+β h_i²+δ h_i³
H_ij=2β h_i h_j+3δ h_i h_j(h_i+h_j)
H_ijk=6δ h_i h_j h_k.
```
No other interactions. For quadratic, all triples zero and precisely the active components form a complete nonzero pair-interaction graph, because independent nonconstant anchored local h_i have actual states where h_i≠0. For cubic, the nonzero triple scopes are exactly all triples among active components; pair scopes may cancel for particular local supports, so DO NOT require their graph complete in the cubic acquisition test. In either case no inactive component may have a nonconstant standalone score contribution under the global single-scalar comparator.

## 2. Quadratic rank-one actual anchor acquisition

Acquire all actual pair/triple zero/nonzero identities, with witnesses via determinant PIT. For quadratic reject this measured shape if any genuine triple interaction is nonzero, or if the nonzero-pair active set has fewer than three vertices or is not a clique. Test the other identities below as well; these shape tests alone are not sufficient.

Choose any nonzero pair H_ab and recover a true pair of local states M_a*,M_b* where its value A=H_ab*≠0. Choose a third active component c. On its full actual local PM family, fix the actual state M_a* and test H_ac(M_a*,·); obtain a nonzero true local witness M_c*, B=H_ac*≠0. Evaluate C=H_bc(M_b*,M_c*) on these SAME chosen anchor states. Require C≠0. Under the comparator H_ij=2β h_i h_j, the nonzero first witness ensures both h_a*,h_b* nonzero; the second ensures h_c* nonzero, thus the third value is necessarily nonzero. There is no hidden simultaneous-state assumption; local product realizability and the actual fixed-anchor queries provide it.

Define
```
κ=A B/C .
u_a(M_a)=H_ab(M_a,M_b*)/A,
u_j(M_j)=H_aj(M_a*,M_j)/κ    for every active j≠a.
```
Inactive u_j=0. These are explicit rational local polynomials obtained by actual substitutions, degree≤3, anchored zero at reference. The reference normalization u_a(M_a*)=1 holds exactly. Under the comparator, κ=2β (h_a*)² and every u_j=h_j/h_a*. Set the recovered quadratic coefficients
```
β'=κ/2, α'=H_a(M_a*)−β', δ'=0.
```
The unknown original h could be irrational; the acquired values/coefficient polynomials are rational because actual H scores and fixed state evaluations are integers and κ≠0. We will learn rational affine representations of those values on each actual local PM family below.

Verify by exact matching polynomial identity tests on the true relevant products ALL pair identities H_ij=κ u_i u_j and all local single identities H_i=α'u_i+β'u_i², plus zero triples/inactive contributions. This includes any absent pair scope (take its H=0), and any inactive component, so failure cannot be hidden by a supplied graph. Products have constant degree (≤6), polynomial term count in N and polynomial bit sizes. Any violating local tuple is an actual independently checkable certificate that this recovered shape fails; it is not semantic NO. With correct identities, Q=Q0+α' sum u_i+β'(sum u_i)² on all actual PMs.

## 3. Cubic rank-one actual triple anchor acquisition

Acquire actual nonzero triple scopes and identify their union A_active. Require ≥4 active components and all triples within that set nonzero; no triple involving another component may be nonzero. Under the cubic comparator this holds exactly. Pair scopes are allowed to vanish where the cubic/quadratic cross expression cancels.

Choose any nonzero actual triple witness (a*,b*,c*) with A=H_abc(M_a*,M_b*,M_c*)≠0. Choose fourth active d. Fix the SAME actual a*,b* states and obtain a true local d* with B=H_abd(M_a*,M_b*,M_d*)≠0 via actual local nonzero identity query. Evaluate on these simultaneous chosen anchor states
```
C1=H_acd(a*,c*,d*), D1=H_bcd(b*,c*,d*).
```
Require C1,D1≠0. Under 6δ h_i h_j h_k the first witness ensures h_a*,h_b*,h_c* all nonzero, the second gives h_d* nonzero, so both remaining anchor values must be nonzero.

Normalize u_a*=1 and set exact anchor ratios
```
r_b=D1/C1,  r_c=D1/B,  r_d=D1/A,
κ=A/(r_b r_c).
```
Under the comparator, r_b=h_b*/h_a*, and similarly for c,d, and κ=6δ(h_a*)³. Recover the full local polynomials by actual anchor substitutions:
```
u_a(M_a)=H_abc(M_a,b*,c*)/(κ r_b r_c),
u_b(M_b)=H_abc(a*,M_b,c*)/(κ r_c),
u_j(M_j)=H_abj(a*,b*,M_j)/(κ r_b)   for every active j other than a,b.
```
Inactive functions0. These identities entail u_a(a*)=1, u_b(b*)=r_b, u_c(c*)=r_c; the other d ratio can be independently compared for consistency. The proof under the comparator directly yields u_j=h_j/h_a*. Again all functions are explicit rational degree≤3 local polynomials and denominators are nonzero actual measured quantities.

Set δ'=κ/6. Using the actual pair anchor score H_ab* solve
```
β'=(H_ab* − 3δ'(r_b+r_b²))/(2r_b),
α'=H_a(a*)−β'−δ'.
```
This uses the exact pair expansion with u_a*=1 and u_b*=r_b, and makes no presumption that the pair score is nonzero. Verify ALL actual mixed identities
```
H_ijk = κ u_i u_j u_k
H_ij  = 2β' u_i u_j + 3δ' u_i u_j(u_i+u_j)
H_i   = α' u_i + β' u_i² + δ' u_i³
```
on their respective actual products, including every inactive scope (zero u), actual pair cancellations, zero-triple scopes and any standalone contributions. These degree≤9 polynomial determinant tests have polynomial term count, constant degree and polynomial coefficient bits; an actual nonzero event is a checked local violating tuple. Under the comparator every identity holds after the shown normalization. Conversely if all identities are valid, their ANOVA sum gives the desired cubic in the sum of recovered u_i. The nonzero κ guarantees nonzero recovered cubic coefficient.

These formulas use actual score differences at true simultaneous anchor modes, not coordinate forms supplied by a hidden target. The anchor ratios do not require any optimization over a guessed continuous scalar.

## 4. Affine scalar learner and exact arithmetic optimizer

It is not enough that the recovered functions u_i are local polynomials: to get a global affine cost-slice scalar, certify that each u_i is affine in its actual local matching edge indicators. Use the prior exact witness-span affine learner on the COMPLETE local ordinary PM family F_i, with target function u_i (rational polynomial bits). Start with actual local feature rows (1,1_M). Solve their rational equations; if consistent, test whether the candidate affine function agrees with u_i on all F_i via the signed determinant identity of the rationally cleared difference. On nonzero evaluation obtain a true violating local matching: adding its row either strictly increases feature rank or gives an exact inconsistent row dependence. Thus ≤(#local actual edges+1) rank increments plus terminal verification suffice. Cramer's bound gives polynomial coefficient bit lengths with the polynomial-bit actual rational RHS function u_i. The argument needs no integer score or small numerical magnitude. The actual comparator ensures a real affine representation of u_i exists, so rational solving also succeeds (finite actual linear equation system with rational data). If any required local affine fit fails, reject the measured representation class only. In the finite two-mode cycle controls below, this learner reduces to an explicit affine marker term: any anchored scalar on a verified two-state cycle menu is its alternative-mode value times one actual marker-edge indicator.

Combine the verified affine local functions into the global rational affine u=sum_i u_i. Clear a common positive denominator d to form integer affine scalar H=d u. Under the verified identities, the actual relation is
```
Q = Q0 + (α'/d) H + (β'/d²) H² + (δ'/d³) H³.
```
This supplies the preceding bivariate relation solver with degree in H 2 or3 and degree in Q 1, after clearing rational coefficients. Every fixed-q horizontal specialization is nonzero (top coefficient nonzero), and each fixed-H vertical specialization has nonzero Q coefficient. Hence the exact integer-root enumeration produces a polynomial-size superset of attainable H values, with polynomial-bit integers. Use the preceding separating prime and modular cost coefficient identity to optimize Q exactly, choosing the matching having the desired actual cost H and recovering an actual word; score is directly verified. No generic favorable measured h is needed as input on this comparator class.

The anchor acquisition, all interaction verifications, each local affine fit and arithmetic root/cost slice optimizer are polynomial time with amplified randomized identity/existence checks on the measured class. Constant-degree expansions, polynomial-bit coefficients, polynomial number of scopes (≤O(N³)), local witness rank increments and actual-edge monomial degree ≤C ensure a polynomial total number of tests. Use independent fresh samples and a union error budget over every adaptive test. Nonzero actual witnesses/violations and positive physical solutions are exactly verified; claims of identities or no matching in a cost slice retain randomized confidence. If no representation is found or a promising identity fails, answer UNKNOWN for this low-degree scalar route, not general NO. There is no universal theorem that real Q on arbitrary native inputs has one of these univariate representations. Components must be a verified actual complete product; externally coupling parity constraints cannot be ignored.

## 5. Strict quadratic objective-only actual scalar acquisition control

Use the previously established K_t equality cycle physical carrier, t=7,8,10: independent bipartite cycles at t vertices, two colors per edge e of complete H=K_t with opposite endpoint mode assignments, both odd iff modes agree. Every owner has retained degree2 and deficits C=t(t−1)>36; forbidden-only completion yields connected ordinary proper cubic native N=3t(t−1). Actual Q=C−2k(t−k) for the sum k of the true oriented mode bits. The preceding proof established even ANY affine residual after k_pin small actual pins needs many values and interaction cover t−1; this is an easy constructed YES, not hardness. The new replay does not supply that oriented mode variable, nor use parity orientation equations nor a given target. It independently relabels original row classes and shuffles material IDs, extracts actual SCC two-mode menus by bipartite matching, chooses the first actual local mode as arbitrary reference, and obtains H_i,H_ij,H_ijk solely from true Q evaluations at those one/two/three-component flips. For a complete two-state component menu, each anchored interaction is determined by its value on the alternative mode(s), so checking the displayed finite identities is exact on all actual local tuples. The rank-one pair ratios recover a scalar orientation/weights ±1. Each local affine h_i is represented by its actual alternative-mode edge marker, verified on both actual mode states. The full score formula is independently checked on every actual PM of these finite controls.

t=7 N126,C42, retained84, 45 completion swaps, PM128, parity64. Actual reference Q0=18; κ=4, recovered α'=2,β'=2,δ'=0. Integer h weights [1,-1,-1,-1,1,1,-1]; exact root cost support size8, separating prime11; both target cost values -4 and3 yield verified D0 words.
t=8 N168,C56, retained112, 58 swaps, PM256, parity128. Q0=26; κ=4, α'=-4,β'=2. Weights [1,-1,-1,-1,1,1,1,1]; cost size9,p11; both target values -3,5 D0.
t=10 N270,C90, retained180, 92 swaps, PM1024, parity512. Q0=40; κ=4, α'=0,β'=2. Weights [1,-1,-1,-1,-1,1,1,1,-1,1]; cost size11,p11; both target values -5,5 D0.

The new route learns the scalar from actual OBJECTIVE interactions without being told which modes align to form a target; the old analytic scalar orientation proof found exact targets directly and remains an easier method on this explicit family. The merit here is the general measured rank-one representation acquisition theorem, not beating all competing methods on that control.

## 6. Genuinely cubic actual complete-triple cycle carrier

Let t≥5, E=binom(t,3), one variable component i for each vertex. For every complete 3-set e={i,j,k}, choose a distinguished incidence i* (e.g. least original index, used only in construction). Make one incidence slot on the variable cycle of each of its three vertices. Each component is a bipartite cycle with one diagonal and one shifted mode edge for every incidence slot; degree per shore2, total variable shore size 3E. For actual triple e introduce four distinct colors c_e,d_{e,i},d_{e,j},d_{e,k}. At distinguished incidence i*, the actual c_e edge is chosen in mode0 and private d_{e,i*} edge in mode1. At the other two incidences, c_e is chosen in mode1 and the corresponding private d edge in mode0. Add one new left/right vertex pair with its ONLY retained edge of color d_{e,i*}; it is forced in the retained allowed matching face. Distinct triples have disjoint color IDs. There are C=4E owners per class: variable shores3E and forced shores E, colors4E; retained materials6E+E=7E, physical N=3C=12E.

All actual retained color pair projections are proper: c_e has three occurrences in disjoint variable components, each private non-distinguished color has only one occurrence, and the distinguished d has one variable occurrence plus its actual private forced edge with distinct endpoints. L/R pairs in degree-two variable cycles are proper (each vertex's incidence count binom(t−1,2)≥6), forced pairs private. c_e degree3, each non-distinguished private d degree1, distinguished d degree2; variable L/R degrees2 and forced degree1. Thus every owner degree≤3, equal deficiency5E≥50 per class. Add 5E forbidden materials from owner slot lists and use the earlier exact donor repair excluding at most36 forbidden donors, decreasing repeated-pair excess, never modifying retained materials. The complete actual inventory is proper ordinary cubic. Physical connectivity follows from the complete triple family joining all variable cycles at shared c_e owner rows and each forced pair via its private d row. All private/other owners attach; added materials preserve connectivity. No raw random/high-girth assertion.

Every retained PM chooses one binary mode x_i for each of the t independent cycles and all E forced actual materials. The three private d-color parities for triple e, including its forced edge, are precisely 1−x_i,1−x_j,1−x_k. Its c_e parity is odd iff the sum x_i+x_j+x_k is even (toggle away from one c selection in the all0 state). Thus its contribution to Q is
```
4 − (x_i+x_j+x_k) − (x_i XOR x_j XOR x_k).
```
Let k=sum_i x_i. The sum of the linear incidences is binom(t−1,2) k, and the number of triples with odd mode sum is k binom(t−k,2)+binom(k,3). Therefore
```
Q=C − binom(t−1,2) k − k binom(t−k,2) − binom(k,3)
 = C − [binom(t−1,2)+binom(t,2)+1/3] k + t k² − (2/3) k³.
```
The true private colors identify every mode bit, so parity support is 2^t (equal to its actual PM count2^t). The unique rainbow target is all0, since any nonzero mode removes some private odd color and no score exceeds C. That all0 word simultaneously has exactly-one physical counts as directly constructed. This is an easy explicit YES; no arbitrary source hardness claim.

The true Boolean cubic term coefficient for each triple of distinct variables is −4, nonzero. Hence NO quadratic of an affine scalar in the actual material indicators could represent the complete Q on this product: every actual edge indicator on two-mode cycles is a flip bit or complement (or forced constant), and a quadratic of an affine combination has multilinear degree at most2 on the independent binary cube. Uniqueness of the multilinear Boolean expansion shows this genuinely needs cubic in the univariate class, not just the preceding quadratic scalar route. Its top triple interaction scopes remain all triples under changes of reference, since top coefficients only change signs on complementing flips. At least four active components as required.

Optional strict residue boundary: after any k_pin actual edge pins at most k_pin variable modes fixed. Let m=t−k_pin free flips (or actual number ≥ this lower); true mode sum ranges across an integer interval of length m with some already fixed ones. The cubic Q has second central difference 2t−4k. On the low side of t/2 it is strictly convex at interior integers, on the high side strictly concave. Choose a subinterval of attainable integer counts with at least floor(m/2) steps lying entirely on one of those sides (at most one middle crossover step is lost) by fixing some of the remaining bits and varying the rest. Any affine residual adds arbitrary linear coefficients to the score of the independent bits. On the convex subinterval order those coefficients nondecreasing, on concave order nonincreasing, and select a chain of prefixes. Its increments are strictly monotone, so no value appears more than twice (averages of two disjoint consecutive increment intervals cannot both be zero). Therefore every real affine candidate has at least ceil((floor(m/2)+1)/2) distinct residual values in the original pin fiber. Rational clearing scales the count-preserving curvature. Since physical N=12 binom(t,3), t grows as Θ(N^{1/3}); small-polylog actual pins with small-polylog residue cap do not give the general previous parameter there, despite the cubic scalar relation. This is a scoped method boundary, not hardness.

### Objective-only cubic replay

The same standalone companion builds t=5,6,8 complete-triple carriers, deterministic forbidden completion and independent fixed relabelings; actual full physical connectivity, properness, every owner degree3 checked. It extracts actual complete two-mode local matching SCC menus and fixed singleton materials from the actual allowed graph; no source target/phase labels or parity orientation used. Score-only actual anchored single/pair/triple values determine normalized triple ratios, full local rank-one functions and rational α,β,δ; every pair/single/triple identity is checked exactly. Local scalar marker representations are verified on the actual two-state menus. Whole score verification exhausts all actual matching mode products in these small controls, then integer root enumeration and exact modular determinant-product cost filtering recover the unique actual target. All original physical rows checked.

t=5 N120,C40, retained70, 55 forbidden repair switches, 10 fixed materials, PM/parity32. Actual Q0=22, κ=-4, recovered α=-13/3, β=1, δ=-2/3; marker weights [1,-1,1,-1,1]. Integer cost set size6, p7, all modular coefficients checked, target h=-2 D0.
t=6 N240,C80, retained140, 109 switches, 20 fixed materials, PM/parity64. Q0=40, κ=4, α=22/3, β=0, δ=2/3; weights [1,-1,1,1,-1,-1]. Cost set size7,p7, target h=3 D0.
t=8 N672,C224, retained392, 305 switches, 56 fixed materials, PM/parity256. Q0=94, κ=4, α=58/3, β=-2, δ=2/3; weights [1,-1,1,1,-1,-1,1,1]. Cost set size9,p11, target h=5 D0.

The companion also implements the preceding proof's general exact integer root enumeration by Hermite trace signature with exact rational inertia and half-integer interval splitting. It independently verifies a polynomial with repeated real root2, real root−3, nonreal conjugate pair and half-integer real root, obtaining exactly integer roots[-3,2], and another polynomial with single huge integer root2^100+17 and nonreal pair, obtaining that root exactly. Thus the exact root backend used for these recovered quadratic/cubic scores is exercised beyond the old quadratic-discriminant examples. For the explicit disjoint two-mode components, cost coefficient evaluation uses the product of true local signed matching factors and cyclic convolution into the p residue classes, exactly the summed modular determinant coefficients; compare every checked cost class to independent actual full matching signed sums. Same evaluated coefficient partitions extract checked actual targets, all original owner counts1.

The analytic guarantees and all finite controls are scoped exactly as above. No claim of a scalar favorable to every native instance or of a generic polynomial optimizer for the original NP-complete promise. The new contribution is automatic exact low-degree univariate representation acquisition from actual score interactions, with strict cubic as well as quadratic realization and any identity-test probability explicitly controlled.
