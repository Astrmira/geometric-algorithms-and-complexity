# Actual three-anchor latent PSD quadratic recovery on matching products and gap-facing directional net optimizer

NAV / C3 / C7, 2026-12-29. Internal mathematical proof. This generalizes the preceding automatic UNIVARIATE rank-one score calibration to a measured positive-semidefinite multivariate quadratic score representation on a complete actual PM SCC product, with unknown latent directions. Three disjoint spanning anchor component collections enable exact rational Gram recovery and actual local affine learning. A rational near-isometry and constant-base direction net then give genuine approximate actual legal score without enumerating parity support, even when the true Q has no affine scalar quadratic/cubic representation. No generic low rank, three anchor collections, PSD shape or objective range bound. Fixed analytic native carriers only, no random raw/high-girth/gap-transfer claim.

## 1. Actual product, objective and measured latent comparator

Use the preceding verified colored bipartite ordinary matching face after actual force/forbid substitutions in cubic physical N=3C, original C color owners. The actual full perfect matching score Q is number of odd original U colors, integer 0..C and degree≤3 Boolean polynomial in true actual material indicators. Choosing one actual edge per odd color yields an actual legal packing W=Q,D=N−3Q. Q=C is exact true rainbow/physical target. Acquire actual allowed alternating SCC decomposition from a reference M0 by discarding nonreference arcs not lying on directed cycles; the complete ordinary matching family is exactly the product of its remaining local ordinary PM families F_i. Fixed edges included in score. This product is crucial; no arbitrary globally imposed parity restrictions compromising independence are silently ignored.

Use actual anchored score interactions H_i,H_ij,H_ijk relative to the reference, as previously derived by local color parities and inclusion-exclusion. Because every actual color has degree3, Q is exactly Q0+sum singles+pairs+triples, no higher component interactions. Each is a degree≤3 polynomial in the corresponding actual matching material coordinates, anchored to zero if any component uses reference. Actual determinant identity tests on the literal local matching product acquire genuine zeros/nonzeros with real witnesses, not just syntactic color edges.

**Measured latent comparator:** for some unknown real affine local vector functions y_i on actual edge indicators of F_i (anchored y_i(M0_i)=0), an unknown real vector y0 and real γ, the true score is
```
Q(M)=γ + || y0 + sum_i y_i(M_i) ||_2²
```
on the entire actual matching product. Let r be the dimension of the real linear span of ALL local variation values y_i(M_i) (ignore any perpendicular constant part of y0). Require r≥1 and some THREE disjoint collections of actual components, each of whose local variation values span this r-dimensional latent space. Require a measured constant K≥0 such that γ≥−K C (or it is enough that the final recovered completed-square constant obey this bound). For gap-facing use K fixed; if K grows, the explicit runtime dependence below applies. These are unknown structural comparators tested by the machinery, not guaranteed by native YES. No hidden supplied scalar, basis or anchor directions. r=0 is constant-score trivial if verified.

Expansion and anchored uniqueness imply
```
H_i=2 y0·y_i + ||y_i||²,
H_ij=2 y_i·y_j,
H_ijk=0.
```
The variation-space dimension r may be small even with exponentially many actual PMs. We will recover an exact rational Gram chart for these vectors using only actual score evaluations and identity tests; no numerical PSD fit.

## 2. Mechanical local matching-state bank and randomized triple anchor-group acquisition

In each actual residual SCC component with its local reference matching, acquire the previous deterministic bank of actual simple alternating-cycle switch PMs spanning its real circulation space (root paths P_u,P_v and T_v, decomposed closed walks, signed path difference identity). Equivalently their local feature differences span every actual local matching incidence difference. If the unknown y_i is affine and anchored, its values on this POLYNOMIAL actual state bank span the true local latent response space: apply the linear affine difference to the spanning feature vectors. No enumeration of all local matchings needed.

Given three disjoint collections whose union state banks each span latent dimension r, one may choose at most r actual states forming a basis in each, using ≤r actual components per collection (several state anchors may come from one component; that is permitted). To acquire collections without knowing them, independently assign every actual component uniformly to one of three groups A_all,B_all,C_all. For a fixed comparator select its at-most3r basis-supporting components across the three disjoint collections. Probability all those components are assigned to their designated groups is at least 3^{-3r}. Other components can be assigned arbitrarily. Hence with L≥3^{3r} ln(2/η) independent partitions (rounding up), at least one partition has each group spanning r with probability≥1−η/2. If r unknown use a measured cap r_cap. No generic existence of disjoint spanning collections is inferred from latent rank alone.

For each trial, calculate all actual cross state values H_ij(state_i,state_j)/2 between states from different groups by the literal reference/single/pair score substitution. They are rationals (half integers). Form cross matrices X_{AB} between all states of A_all and B_all. Under a successful comparator partition this cross matrix rank is exactly r: the latent response matrices of both groups span r and their pairing is Euclidean full on that space. Choose a nonsingular r×r minor by exact Gaussian elimination, selecting r basis anchor states a_1,...,a_r from A_all and b_1,...,b_r from B_all. Choose C anchor states c_1,...,c_r from C_all giving nonsingular cross with A anchors. Check cross with B anchors also nonsingular. If a trial's observable rank differs from cap, use measured positive rank d≤r_cap and verify all identities below; a wrong trial/rank can fail, while any found valid lower-dimensional chart is useful. On the successful comparator partition the chosen A,B,C anchor value columns are actual latent bases, so all specified cross matrices nonsingular. Within a group, anchors can be alternative states of the same component; only CROSS-GROUP pairs are evaluated here, so their actual product realizability is guaranteed by disjoint component assignments.

Write X_{AB},X_{CB},X_{CA} for these r×r actual cross observed state matrices. They use actual anchored score differences, not hidden vectors.

## 3. Exact Gram recovery, local coordinates and full score verification

If Y_A,Y_B,Y_C denote matrices of the corresponding unknown actual latent anchor vectors as columns in an orthonormal basis of their r-dimensional variation space, then X_{AB}=Y_A^T Y_B, etc. Their true bases are invertible. Thus the Gram of the A anchors is determined by cross observations alone:
```
G = X_{AB} (X_{CB})^{-1} X_{CA}
  = Y_A^T Y_A .
```
Indeed Y_B(Y_C^T Y_B)^{-1}Y_C^T=Id. This exact product/inverse order matters. Compute G rationally, require exact symmetry and positive definiteness by rational symmetric elimination. If no such PD Gram, reject this trial (not semantic NO). There is no covariance approximation at this acquisition step. Rational sizes polynomial from exact inverses/minors of bounded score cross matrices; r≤N. Under true comparator G is the Gram of actual independent anchors so PD and all checks succeed.

For component i **outside A_all**, use its actual cross anchored score functions to A anchor states as a column p_A(M_i) of H_{a_j,i}(a_j_state,M_i)/2. Define rational local vector
```
z_i(M_i) = G^{-1} p_A(M_i).
```
For i IN A_all, do not use potentially same-component A states; instead use its literal cross functions to B anchors column p_B(M_i), and set
```
z_i(M_i) = (X_{BA})^{-1} p_B(M_i),   X_{BA}=X_{AB}^T.
```
Under the comparator y_i=Y_A z_i, so both formulas recover exactly its coordinates in the A anchor basis. All coordinate functions are explicit rational polynomials of actual local edge indicators, of degree≤3 after fixed-state substitution, anchored zero at local reference. Each A anchor state must equal its corresponding actual canonical coordinate vector e_j; verify. Different groups ensure every queried pair is a genuine product of independent actual components.

Determine rational linear term b from actual SINGLE score of each A anchor state:
```
b_j=H_{component of a_j}(a_j_state)−G_{jj}.
```
Under comparator this is 2 y0·Y_A[:,j]. Thus the full target score formula after combining z=sum_i z_i is
```
Q(M)=Q0+b^T z+z^T G z.
```
Verify ALL actual identities on their literal complete local products:
```
H_i(M_i)=b^T z_i+z_i^T G z_i,
H_ij(M_i,M_j)=2 z_i^T G z_j,
H_ijk(M_i,M_j,M_k)=0.
```
Include absent score scopes as zero; do not omit potential zero pairs/triples. These are polynomially many degree-constant actual polynomial identity tests (up to degree6 in local indicators for quadratic coordinate products); exact signed determinant term evaluation as prior, nonzero gives actual local violating tuple. Coefficient bit complex and number of terms polynomial in N, r, because degree constant and actual color expansion. Correct identities imply the full score representation by anchored uniqueness, even if guessed latent comparator not otherwise known. No inference from sampled interactions alone to a global representation; all literal product identities verified with amplified randomized confidence.

Also certify each coordinate function z_{i,j} AFFINE in actual local edge indicators, not merely a polynomial readout. Use prior actual witness-span rational affine learner on complete local F_i. Solve exact rational equations on actual local feature rows (1,1_M) with target rational z_{i,j}(M); nonzero determinant identity evaluation adds actual violating feature row or certifies inconsistent dependence. At most polynomial local rank increments. Bit bounds by Cramer with actual rational RHS coefficient bits. Under comparator a real affine representation exists, hence rational feasible; verified output is an actual affine vector chart. The actual local cycle bank already spans its feature difference space, so one may also solve there with reference, then verify the full local identity by PIT. Either route avoids supplying the h coordinates. On the explicit two-mode controls each coordinate simply equals its alternative state's vector times one true marker-edge indicator, exact on both actual states.

After passing these tests, global z(M) is an actual rational affine material readout of dimension r. Complete the square
```
c = (1/2) G^{-1} b,
γ' = Q0 − (1/4) b^T G^{-1} b,
Q(M) = γ' + (z(M)+c)^T G (z(M)+c).
```
All exact rational. Under true comparator γ'=γ+norm² of y0 perpendicular to the latent variation span ≥γ: Q0=γ+||y0||² and subtracted quantity is squared norm of its projection on Y_A space. Thus assumed γ≥−KC supplies the same bound on recoverable γ'. More generally verify measured bound directly and use K sufficient for γ'≥−KC. If γ' too negative, the small additive-error estimate below is not inherited; need explicit larger K complexity. This is the only objective radius bound required, since Q≤C. No generic K.

## 4. Rational near-isometry, finite constant-base direction net and actual weighted optimizer

Suppose a verified rational affine PSD representation above has dimension r and γ'≥−K C. Given requested ε>0 (take 0<ε<1), set τ≤ε/(1+K), direction loss parameter δ=τ/2, relative metric approximation η_m=τ/4 (or smaller exact rational choices). We show deterministic physical near score construction conditioned on this actual representation, using only ordinary weighted matching and a net of cardinality constant^{r} for fixed ε,K.

### Exact rational near-isometry for the measured Gram

Compute exact rational LDL^T factorization G=L D L^T by positive-definite elimination, D positive rational diagonal. For each diagonal D_i choose positive rational s_i approximating its square root so that the EXACT rational inequalities
```
(1−η_m)D_i ≤ s_i² ≤ (1+η_m)D_i
```
hold. This is standard rational interval bisection/integer square-root at dyadic precision, polynomial bit work in D_i bits and log1/η_m; positive D_i may be tiny/huge but its numerator/denominator bit bounds give corresponding polynomial exponent precision. Explicitly one can refine a rational interval for sqrt(D_i) until choosing a dyadic s_i satisfies the two rational tests. Form rational T=diag(s_i) L^T. Then exact congruence gives
```
(1−η_m) G ≼ T^T T ≼ (1+η_m)G .
```
No eigenvector precision assumption or hidden floating comparison. The relative factorization works even when condition number of G large, because diagonal inequalities are exact.

### Mechanically enumerate rational directions

Let a=δ/(2 ceil(sqrt(r))) rational. Enumerate all nonzero z_d in lattice a Z^r with Euclidean squared norm ≤(1+δ)², by recursively fixing coordinates and pruning prefixes whose squared norm already exceeds radius; integer coordinate bound at each node from exact rational square-root floor. For any unit vector u, nearest lattice rounding gives z_d within Euclidean δ/4 (each coord error≤a/2, total≤a sqrt(r)/2≤δ/4), norm≤1+δ/4 and nonzero, hence it is included. This is an exact net acquisition with rational coordinates.

Cardinality bound independent of the dimension-dependent box overhead: each included lattice point has disjoint cube of side a centered there, all inside ball radius1+δ+a sqrt(r)/2≤1+2δ. Unit r-ball volume≤(2π e/r)^{r/2}, for example compare Gaussian integral (2π)^{r/2} on radius sqrt(r) where e^{-||x||²/2}≥e^{-r/2}. Since ceil(sqrt(r))≤2sqrt(r), ratio of that ball volume to a^r gives (O(1/δ))^r total grid points. Recursive prefix count is at most (r+1) times the full grid count because every norm-feasible prefix padded by zeros is itself a full grid point; iteration over allowed next coordinates creates only such prefixes. Thus acquisition/evaluation time polynomial in r times this constant-base r-net, not (sqrt(r)/δ)^r. All direction coords have polynomial bits.

### Actual weighted PM optimization and true score guarantee

Let v(M)=z(M)+c. For each net direction d optimize linear score d^T T v(M) by ordinary exact maximum-weight bipartite PM on actual complete allowed face. This is a rational affine edge objective (constant irrelevant), polynomial time and original actual matching witness. In a verified product, solving the independent component linear maxima is equivalent. Retain the achieved matching with highest ACTUAL Q, not a proxy score. Validate original owner counts and final packing.

Take M* maximizing true Q (unknown), equivalently maximizing ||v||_G². If Tv(M*)=0, PD implies all v=0 and score constant, any actual PM suffices. Else let u=Tv(M*)/||Tv(M*)||. Choose net d within δ/4. Its linear optimizer M' obeys
```
d·Tv(M') ≥ d·Tv(M*) ≥ (1−δ/4)||Tv(M*)||,
||d|| ≤1+δ/4,
||Tv(M')|| ≥ [(1−δ/4)/(1+δ/4)]||Tv(M*)|| ≥ (1−δ/2)||Tv(M*)||.
```
Thus squared ratio≥1−δ. Using the metric sandwich,
```
||v(M')||_G² ≥ [(1−δ)(1−η_m)/(1+η_m)] ||v(M*)||_G²
           ≥ (1−δ−2η_m)||v(M*)||_G² ≥ (1−τ)||v(M*)||_G².
```
All inequality directions hold for 0<τ<1. Hence
```
Q(M') ≥ Qmax−τ(Qmax−γ') ≥ Qmax−τ(1+K)C ≥ Qmax−ε C.
```
The last uses true Qmax≤C and measured γ'≥−KC. If the face preserves a true rainbow target, Qmax=C, and the returned actual one-per-odd-color packing has weight≥(1−ε)C and legal defect D=N−3Q≤3ε C=ε N. This is a genuine fixed-gap approximate output, not merely approximate latent score. For arbitrary face the true additive score loss bound holds. The true output Q,D are directly recomputed; an erroneous identity acceptance cannot fake a good physical word.

Net size `(O((1+K)/ε))^r`; no dependence on numeric gain magnitude or total parity support. For fixed K and fixed ε, this is constant^r, so r=O(log N) gives polynomial net and r=O(log² N) gives QP. If K,ε variable the explicit product dependence must be retained. It does not produce exact Q optimum solely from directional rounding and does not replace the earlier exact univariate root backend.

## 5. Acquisition probability, exact scope and whole pipeline

Use rank cap r_cap and independent 3-way partitions per Section2 (probability at least3^{-3r} on true three-collection comparator). For each candidate partition compute actual cross matrices, rank and bases; recover Gram, local coordinates, exact identities and affine fits with previous signed determinant PIT. Polynomial number of constant-degree polynomial tests and local witness rank increments per partition; amplify independently with union budget over all planned partitions/tests (adaptive conditional miss ≤1/2 per sample, degree in independent matching variables≤C). All nonzero witnesses exact. Choose enough partitions for probability≥1−η/2 of including one good measured comparator; allocate η/2 to identity/test errors. No assumption that a wrong candidate passing an accidental zero is correct. One can run all capped candidates or stop early ONLY after a true good physical packing is verified; otherwise UNKNOWN if none meet representation/cert/score cap.

Total time `3^{O(r_cap)} (O((1+K)/ε))^{r_cap} poly(N,input coefficient bits,log(1/η))` for the measured class (ordinary rational weighted PM polynomial). A successful true partition gives the exact rational PSD shape, gamma' measured radius guarantee, and deterministic net approximation. For fixed-gap B2 promise, if original face target-preserving and YES satisfying this structural comparator, choose ε less than desired gap to construct actual legal near with probability≥1−η; a verified physical word below the NO promise gap cannot be a false positive. But arbitrary YES need not satisfy any comparator, and no certificate of global NO from no favorable partition/low-rank shape. Hence conditional randomized polynomial/QP only. No general NP inclusion, no guarantee a favorable actual dual/ordinary face was acquired.

## 6. Strict rank-two native proper carrier beyond quadratic/cubic univariate scalar

For even t≥6 take t variable cycles with latent vectors v_i∈{(1,1),(1,2)}, half of each (so at least3 copies of each independent type). For each unordered pair i,j let positive integer w_ij=v_i·v_j ∈{2,3,5}. Make w_ij separate actual equality-pair color gadgets between the two variable components: two color IDs per copy, one mode0/mode1 occurrence in each endpoint's actual cycle with reversed assignment between endpoints (as in K_t equality-cycle proof). Give each variable component one diagonal/shift slot per incident copy, forming one actual bipartite even cycle. Since every w_ij≥2, proper left/right cyclic pair IDs and at least two slots per component. Each actual color has exactly two retained occurrences in separate components, L/R owners degree2, all retained pairs proper. Let W=sum_{i<j} w_ij, C=2W. There are C variable shore vertices and C colors, retained2C materials and physical N=3C. Equal deficits C>36 in all three types; add forbidden materials and exact donor repair as before (≤36 excluded donors, strict repeated-pair excess reduction, retained never changed). Physical graph connected via pair-specific actual color rows joining all component cycles, complete proper degree3, no high-girth claim.

The true independent variable mode vector x_i yields score
```
Q=C−2 sum_{i<j} w_ij (x_i XOR x_j).
```
Both colors per pair-copy odd iff endpoint modes agree. Every weight positive on complete graph, so exact rainbow all0 and all1, and no others. Full PM count 2^t; actual parity words 2^{t−1} because their cut labels determine x up to common complement. This is an easy structured YES; not algorithm hardness.

Put s(x)=sum_i v_i (1−2x_i). Then
```
||s(x)||² = sum_i ||v_i||² + 2W − 4 sum_{i<j} w_ij (x_i XOR x_j),
Q = [ W−(1/2) sum_i ||v_i||² ] + (1/2)||s(x)||².
```
Thus true latent dimension2, affine local vectors y_i=−sqrt(2) v_i x_i relative all0 (or complement about arbitrary reference), center sum v_i/sqrt2, γ=W−sum norms²/2 ≥0 (for t≥6, W≥t(t−1) and sum norms²≤5t). Three disjoint collections each spanning two directions exist because each vector type has ≥3 copies. No latent data supplied to the actual synthetic solver; it uses actual score interactions and anchor bank as before.

The true quadratic mixed coefficient on independent modes has absolute value4 w_ij (sign depends on reference complements). It is NOT rank-one: choose two distinct type(1,1) vertices i,j and two distinct type(1,2) vertices k,l. For these four, products of opposite pair interactions differ, because (2)(5)=10 ≠ (3)(3)=9; the common sign factor across four reference flips cancels. Hence no quadratic of a single affine scalar in actual material indicators can represent Q on the independent binary cube: such a scalar's mixed coefficients would factor as common curvature times scalar local weights, giving equality for those products. All pair interactions nonzero, so any cubic of an affine scalar with nonzero leading cubic would require nonzero scalar weight in every component; its triple coefficient6δ × three such weights nonzero, whereas actual Q is degree2 with all triple interactions identically0. Thus no quadratic OR cubic univariate affine-scalar representation of this whole cube. Linear also impossible. This is a strict representation gain for multivariate latent rank (the previous exact univariate methods need not apply), not a hardness or generic latent-rank theorem. Actual pair interactions form a clique; small profile cover absent as t grows.

## 7. Exact finite objective-only rank-two acquisition and rational net replay

The standalone companion builds t=6 and8 fixed analytic native proper physical carriers with forbidden-only completion, independently relabels all three row classes and actual material IDs, validates degrees3, pair properness, complete physical connectivity. It extracts actual ordinary reference/SCC components and literal complete two-mode actual menus (no source latent vector or target supplied), computes actual single/pair/triple score interactions, and scans independent fixed-seed 3-way component partitions for nonsingular 2-anchor cross bases. It recovers exact rational SPD Gram and local affine coords from actual cross formulas, checks every actual single/pair/triple identity and full score on all actual PM products. For these explicit two-mode controllers, local affine coordinates are their alternative actual marker edge times recovered vector, exactly checked on actual states. This is independent finite full menu validation of the general PIT/affine-learner scope. It also identifies explicit actual cross-product inequality witnesses showing no rank-one scalar.

The replay uses exact rational LDL near-isometry with η_m=1/32, lattice step1/32 (δ=1/8 for r=2), radius9/8. Thus δ+2η_m=3/16 and γ≥0 gives additive loss≤(3/16)C for any comparator optimum; actual outcomes here are stronger (D0). All4052 nonzero rational directions inside radius are enumerated, each exact linear PM optimum obtained by the proven literal independent two-mode component optimization (same ordinary weighted matching objective). Count distinct actual PM results, recompute true Q on each, check best physical word. Independent all-PM enumeration verifies actual optimum in these finite controls. No dense Hungarian or unknown latent-state oracle required for these small product menus; general method uses ordinary weighted PM and actual identity tests as above.

* t6: N288,C96, retained192, 100 forbidden repair swaps, PM64, parity32. Actual Q0=40, all20 triple interactions zero. Actual four-component opposite cross products −160 vs −144, rank-one impossible. Fixed partition succeeded trial32; anchors A=[1,5], B=[0,2], C=[3,4] actual parsed IDs. Recovered G=[[4,−6],[-6,10]], b=[−6,8], completed-square γ'=75/2=37.5≥0. Exact T=[[2,−3],[0,1]] (near-isometry actually exact). 4052 directions, only6 distinct actual chosen PMs, best Q=96 equals full optimum, all original physical owner counts1 D0.
* t8: N540,C180, retained360, 182 repairs, PM256, parity128. Q0=76, all56 triple interactions zero; actual opposite products −144 vs −160. Partition trial3, anchor groups A=[1,4], B=[6,7], C=[0,2]. G=[[10,6],[6,4]], b=[0,0], completed γ'=76≥0. Rational dyadic T=[[207243/65536,621729/327680],[0,5181/8192]] verified exact relative metric inequalities. 4052 directions,6 distinct chosen actual PMs, best Q180 exact D0.

All controls fixed analytic native low-girth, not sampled raw/high-girth stock. Random partition probability of general comparator acquisition is mathematical; fixed-seed finite replay additionally checks all its true menus and representations. Exact physical output verification and measured low-rank/anchor/γ premises are essential. No generic favorable latent quadratic shape, rank cap, 3-collection cover, fixed-gap lift or NP⊆BPTIME(n^{O(log n)})/NP⊆BPP assertion.
