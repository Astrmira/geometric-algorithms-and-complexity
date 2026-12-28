# Exact minimal-face discrepancy reduction before coordinate reattachment

2026-12-28 C7. Strengthens the previous actual discrepancy affine-hull acquisition/reinstallation theorem, exact stem `B2-native-actual-factor-incidence-boundary-copy-discrepancy-affine-hull-mechanical-linear-optimization-coordinate-reattachment-small-rank-exact-restoration-proof-20261228.md`. Uses STANDARD exact rational polytope strong-separation/strong-optimization theorem of Grötschel–Lovász–Schrijver, not an LP integrality claim. Mechanically obtains the face of the true relaxed discrepancy hull containing origin, then acquires its actual affine rank and reattaches only those independent discrepancy coordinates. Strict analytic positive AND factor family shows real gain over full affine rank. No generic favorable face rank.

## 1. Actual discrepancy set and exact oracles

Use previous verified original factor ownership, chosen necessary class literals preserving every exact target, true complete local exact-one menus/private witnesses, retained incidence width w after a chosen edge deletion set E' of size m. Every relaxed state z assigns global shared phases and full local patterns, satisfying retained consistency. Define actual delta_e=b_c−local_copy_e∈{-1,0,1} on every deleted incidence; D is the finite set of all attainable actual delta vectors. If relaxed state set empty, already exact NO. True original exact solution exists iff 0∈D, by actual shared/private witness backfill. Let P=conv(D), a rational polytope; do NOT assume 0∈P suffices for exact zero.

Previous exact DP minimizes/maximizes any rational objective mu·delta over D, with witness z and actual delta. It is separable: shared c contributes (sum deleted e at c mu_e)b_c, each factor subtracts sum mu_e local_copy_e; objective charged once at forget. For complete explicit factor states or finite commutative aggregate states, the same exact retained-width DP and deleted-copy minimum-cost fold apply. If K=max(2,max factor state domain/monoid size), each call costs K^O(w+1) poly(input, objective bit length, output actual witnesses). No arbitrary weighted high-rank deleted-code oracle.

## 2. Exact rational origin separation LP, no numerical margin assumption

We use the standard exact GLS theorem for a well-described rational polyhedron given a strong separation oracle: one can strongly optimize any rational linear objective (and choose an attaining vertex for nonempty bounded polytope) in oracle-polynomial time with polynomial-bit arithmetic. Crucially this includes lower-dimensional rational polyhedra, not just weak/full-dimensional ellipsoid approximation. Primary book: Grötschel, Lovász, Schrijver, *Geometric Algorithms and Combinatorial Optimization*, 2nd edition, Rational Polyhedra chapter, https://doi.org/10.1007/978-3-642-78240-4. Verified author exposition Grötschel and Nešetřil, *The Mathematics of László Lovász*, section 11 and the exact well-described strong optimization/separation statements, https://www.zib.de/userpage/groetschel/pubnew/groetschel-nesetril.pdf . No new LP theorem claimed.

Consider the bounded rational margin polytope

    Q = { (mu,t) : mu∈[-1,1]^m, 0<=t<=m, mu·d>=t for every d∈D }.

It is nonempty at (0,0). Its exponentially many possible defining inequalities have coefficients in {-1,0,1}, right sides among 0,1,m; per inequality actual encoding length O(m+log m) (or any larger explicit polynomial upper). Thus it is a well-described polyhedron in dimension m+1 with known polynomial facet-complexity bound, independent of |D|. This applies even if Q has no full-dimensional interior. A strong separation oracle for a rational query checks the box constraints, then asks the exact actual DP for d attaining min mu·d. If this value below t, return the violated rational inequality −d·mu+t<=0 (normal nonzero). Otherwise all inequalities hold. This is exact strong separation with polynomial-size returned inequalities; not a heuristic sample test.

Apply exact GLS strong optimization to maximize t and return a rational optimum. If t>0, all actual attainable discrepancies have strictly positive mu·d, so 0∉P and exact NO. Conversely if 0∉P, strict separation between compact nonempty P and origin gives some linear functional positive on every point in P. Rescale to max coefficient magnitude<=1; its positive minimum on D is <=m, so Q admits t>0 (m=0 trivial origin case). Thus exact optimum t=0 iff 0∈P. No arbitrary numerical tolerance, approximate separator, or unproved margin bound; exact rational optimization.

For explicit bit check, vertices of either Q or the support box polytope below solve independent active linear equations in the ambient dimension, including when polytope lower-dimensional, because a vertex needs full spanning active normals (otherwise move a small distance in both directions preserving all finitely many defining inequalities). Cramer's rule and Hadamard for integer matrices with coefficients bounded by 1 and RHS magnitude<=m give numerators/denominators of bit length O(m log(m+2)); a conservative polynomial bound suffices. GLS returned rational queries and solutions have polynomial bit complexity by the standard well-described theorem. Every separation call is previous exact finite-state DP on such a rational query, so total oracle implementation costs polynomial in m and input times prior optimization cost.

## 3. Acquire an exposing support vector for the minimal face

Now 0∈P. Define bounded support-vector polytope

    C={ mu∈[-1,1]^m : mu·d>=0 for every d∈D }.

Again well-described with known small integer defining rows, nonempty at zero, strong separation by exact DP min mu·d. It includes scaled representatives of EVERY linear functional supporting P at origin from below. We compute a basis of span(C) by repeated exact GLS optimization, not enumerating all constraints or all vertices.

Start V_C={0}. For each basis direction nu of V_C^perp, exactly minimize and maximize nu·mu over C. If any nonzero value, take an attaining mu∈C outside V_C, add it to the basis. Repeat until all annihilator basis functionals have both extrema zero; then C⊆V_C, while collected points lie in C, so V_C exactly span(C). At most m additions, O(m^2) exact rational LP optimizations. Choose attaining vertices (exists for bounded nonempty C); rational bit bounds as above. Gaussian elimination on these polynomial-bit rational matrices gives polynomial-bit annihilator objectives at each round (since the entire stored basis consists of original bounded-bit LP vertex points, no repeated transformation growth). Let mu_1,...,mu_s be the collected INDEPENDENT support points. Set

    mu* = sum_i mu_i.

For each actual d∈D, every mu_i·d>=0. Hence mu*·d>=0, with equality iff every mu_i·d=0. The span property and box scaling show this is exactly annihilation by ALL support functionals at origin. The sum need not lie in the box C, but is still a supporting functional. Its rational encoding length polynomial (sum at most m bounded-bit vertex vectors; common denominators product of their denominators has polynomial bit length).

Since 0∈P, min mu*·d=0; some actual d attains zero (finite convex hull, nonnegative values). Define D_F={d∈D:mu*·d=0} and F=conv(D_F)=P∩{x:mu*·x=0}. This is precisely the minimal face of P containing 0: every exposed face containing origin has a supporting functional nonnegative on P and zero at origin, which scales into C and hence vanishes on D_F. All polytope faces are exposed; equivalently, if 0 not in relative interior of F, a further supporting functional nu on F positive somewhere there extends to P by adding sufficiently large positive multiple of mu* (finite actual D, strictly positive mu* on points outside F), contradicting annihilation by all supporting vectors. Thus F is minimal and origin lies in its relative interior. Handles C={0}, mu*=0, F=P; or singleton origin face, D_F={0}. This is exact geometry of ACTUAL attainable discrepancy convex hull, not substituting an outer relaxation.

## 4. Lexicographic DP on actual face states and exact reattachment

To optimize any rational nu·d restricted to D_F, run the prior exact retained-incidence DP with cost PAIRS compared lexicographically:

    ( mu*·delta, nu·delta ).

Add pairs coordinatewise, use same shared/factor separable cost terms transformed to pairs. Deleted-copy aggregate fold keeps lexicographically minimum attainable pair per product with backpointer; lexicographic order is translation-invariant under addition, so each prefix minimum suffices for every later continuation, and acceptance still depends exactly on product. Standard DP state induction and joins similarly preserve lexicographic optimizers. The first objective is always nonnegative on every full feasible state and has global minimum0, so returned actual state attains first cost0 and minimizes second precisely on D_F. Maximize second by negation. No unsafe large integer penalty or arbitrary tie-break; both objective components exactly accounted. Polynomial rational bits with previous bounds. This also mechanically verifies attainable face existence by demanding first cost0.

Run previous actual affine hull witness acquisition using this face oracle. It returns exact V_F=aff(D_F), a linear subspace since 0∈conv(D_F). Measured rank k_F=dim V_F<=dim aff(D). Choose k_F actual deleted incidence coordinates whose projection injective on V_F by Gaussian pivot rows.

Reattach exactly those original equality incidences, extending decomposition by adding ONLY their Boolean class endpoints to all bags, keeping number of factor vertices per bag unchanged. Solve new relaxed incidence problem minimizing mu*·delta over remaining full states (where reattached delta coordinates zero). For reattached coordinates their objective cancels exactly since original global and copy phases now same; other coefficients separable as before. Recompute deleted-copy objective fold on still omitted incidences. Every resulting feasible state is an OLD actual relaxed state with selected delta coordinates zero.

If new relaxation empty, or its exact minimum mu* cost >0, original exact NO: any original exact target survives and has all delta=0, cost0. Negative minimum impossible by previous global support inequality. If minimum=0, returned actual discrepancy lies in V_F and selected projection zero, so full delta=0. Actual local witnesses therefore backfill every original row exact; legal W=N/3. Check all original physical rows.

Time polynomial acquisition (GLS calls, exact lex DP affine hull min/max rounds) times K^O(w+1) poly(input), final exact reattachment 2^O(k_F) K^O(w+1) poly(input) because only Boolean shared endpoints added. For fixed w, polynomial K, polynomial actual menu/witness data, measured k_F=O(log N), deterministic polynomial EXACT solver, independent of fixedgap promise. If k_F=0 (origin a vertex of P), no edge reattachment even needed: any state minimizing mu* achieves actual delta0. If 0 in positive-dimensional minimal face but k_F large, no generic efficient conclusion. Convex origin membership alone nowhere used as proof of exact zero; e.g. a symmetric pair of nonzero discrepancies can average zero without any zero point. The coordinate constraints and attainable face witness are essential.

## 5. Strict actual positive AND factor control: full rank m to face rank0, boundary not affine-pinned

Analytic fixed template repeated m times; no raw sampling. Global fresh force gadget (F,G,H,P) with rows (F,G,P),(F,H,P),(G,H,P) forces F=G=H=0,P=1 in exact Boolean words. For each i use distinct boundary labels x_i,y_i,z_i, fresh private auxiliary labels (none shared across i except known F).

Central factor C_i has five proper distinct positive exact-one rows (indices i omitted):

    (x,x',F),
    (h1,h2,h3),
    (h1,s1,x'),
    (h2,s2,y),
    (h3,s3,z).

Here x'=1−x. Exactly one h_j is chosen and it must be on a true literal among (x,1−y,1−z), since its row gives h_j+s_j equal that literal. Conversely any truth assignment satisfying x OR not y OR not z chooses one true literal and all s_j=literal−h_j. Hence its complete boundary menu of (x,y,z) is the seven patterns other than (0,1,1), with actual private witness.

Leaf factor L_i has four proper distinct rows

    (y,y',F), (z,z',F),
    (x,y',p), (x,z',q).

Its complete boundary menu is precisely x<=y and x<=z, five patterns, with unique complement and slack values. No hidden other constraints. All rows globally proper and distinct, each private label fresh, every label used; actual logical incidence connected via common F to each pair of factors and their shared boundary labels. Total original logical rows M=9m+3.

Apply established proper connected positive 21-times occurrence-cloud compiler, choose verified within-cloud aliases and the genuinely forced F phase as constant. Physical owner assignment: logical payload copies to their corresponding gate/leaf or force factor; shared x,y,z cloud internal rows allotted to one incident factor, private cloud rows to own factor, F cloud internal rows to force owner block. These internal rows extend any allowed aggregate bit and contain only cloud aggregate and fresh local split labels. Every actual row owner covered exactly once, private class disjoint, original full exact physical witness equivalent to logical payload exactness plus extending cloud splits. N=21(9m+3). Factor-incidence graph consists of K_{2,3} blocks C_i,L_i sharing only their three particular boundary class vertices x_i,y_i,z_i (plus isolated force factor when F represented constant). This outer graph need not be connected; actual physical stock is connected. Width2; delete only (L_i,x_i) incidence for each i, leaving K_{2,2} blocks plus central x leaf vertices, still width2. Complete explicit factor menus size<=7.

For any feasible relaxed state, let X=b_x global central phase, beta leaf local copy phase. If beta=1 then y=z=1 by L_i menu on retained global y,z; C_i requires X=1. Otherwise beta=0 and X>=0. Thus discrepancy delta_i=X−beta∈{0,1} always. Both values attainable independently per i: zero by common x=y=z=0, mismatch1 by y=z=0,X=1,beta=0 (all local rows extend). Other factor/private/force labels independent across i except fixed F. Hence actual D={0,1}^m, full affine rank m; minimal origin face {0}, k_F=0; one support vector mu*=allones exposes it. The exact face method returns an exact original witness with no coordinate reattachments; plain affine-rank bound alone allows m reattachments. No stochastic or numerical assumption.

True original exact shared relation is x=y AND z, with four attainable triples (0,0,0),(0,0,1),(0,1,0),(1,1,1). These are affinely independent over Q and GF2 (three differences have determinant ±1), so no nontrivial necessary affine equation on these chosen boundary bits alone; all individually vary, no pair alias among them. Across independent i full shared affine hull product has dimension3m. We do not assert absence of every further auxiliary alias in strongest full physical saturation; chosen verified cloud/constant class bank sufficient and boundary-only non-affine relation genuine. This is an easy structured YES calibration, not hardness or generic rank improvement.

No arbitrary topology/menu acquisition, no universal small face, no raw stock, no NP claim. Independent audit requested.
