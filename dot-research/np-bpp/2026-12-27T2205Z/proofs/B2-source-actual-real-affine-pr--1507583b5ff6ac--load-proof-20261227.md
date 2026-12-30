# Actual real-affine unary/binary/ternary closure: projective aliases, linear virtual exact-one hypergraph, design-rank bound, and physical proof loads (2026-12-27)

Generalize the actual rank-one pins from N40320. For a true rational affine chart whose relevant Boolean coordinates must be binary, all unary, pair, and triple affine projection constraints can be mechanically acquired and used for exact forced-pin/alias closure. At a stable chart every nontrivial triple projection is a genuine signed exact-one relation; all distinct such triples form a LINEAR hypergraph (intersection at most one root). Its measured incidence density bounds residual affine dimension by an elementary normalized design-matrix rank estimate. A separate actual row-proof-load certificate controls near recourse when available. No generic dense virtual relation bank, small remaining dimension, or bounded physical load is claimed. This is target-free affine structure and actual constraints, not a universal source SAT algorithm.

## 1. Complete unary/binary affine projection and projective classes

Let a consistent rational affine equation system on n actual Boolean coordinate IDs have real solution chart
```
x_v = a_v + f_v(t),      t in R^d,
```
with fixed particular vector a and linear readouts f_v in (R^d)* from exact Gaussian elimination. We seek those chart points whose coordinates all belong to {0,1}, possibly subject to further genuine nonlinear constraints retained elsewhere. Every necessary restriction derived here is valid for all binary chart points. Empty affine chart proves contradiction. For native exact-one physical rows the system is the genuine integer row equations A x=1 over R, plus any already authorized pins/aliases; no relaxation substitutes for these equations in exact decision.

If f_v=0 then the coordinate is fixed: if a_v not binary no exact point, otherwise pin the actual value. Group all nonzero f_v by proportionality over Q, using normalized exact rational coefficient vectors. Pick an actual coordinate g in each class. Every member satisfies a true affine relation
```
x_v = c_v x_g + d_v,   c_v≠0.
```
The two possible binary representative values b=0,1 can be tested by evaluating every member. If neither makes all members binary, no binary point. If one works, force it and all actual class bits. If both work, each invertible affine map b->c_v b+d_v must permute {0,1}, so it is either identity (c=1,d=0) or complement (c=−1,d=1). Contract these already-true signed aliases on the actual coordinate IDs and retain every offset/backfill relation. No nonbinary scale with two allowed phases is possible.

This is a complete acquisition of unary and binary projections of the AFFINE chart, not a claim to know the binary feasible set's complete pair hull. Distinct remaining nonalias nonconstant representatives have linearly independent readout forms (two nonzero nonproportional vectors), hence their joint real affine projection is all R². Every pair of binary values for such a pair is attainable somewhere in the real chart, even if the extending other coordinates are nonbinary. The only pair restrictions implied by affine projection itself arise in constants or the tested proportional classes.

For ordinary physical exact-one inventory initially x=1/3*1+a where a belongs to the real zero-sum kernel, centered scale s=3x−1 has alphabet {−1,2}. The above pair test equivalently says real proportional nonzero centered readouts f_u=c f_v can be compatible only for c∈{1,−2,−1/2}; c=1 aliases, c=−2 forces u1/v0, c=−1/2 the reverse. Zero readout or other factor contradicts an exact binary word. A physical row of readout rank1 forces one exact onehot triple or contradiction, as independently tested on N40320. The arbitrary affine form is the proper extension after pins.

## 2. Complete ternary profile closure and exact-one classification

For every triple of distinct remaining free representatives, compute the rank of its three homogeneous readout vectors. As all pairs independent, the rank is either 2 or3. Rank3 means every real triple, hence all eight bit profiles in its affine projection. Rank2 admits one nonzero affine relation
```
a x_i+b x_j+c x_k=d
```
with all a,b,c nonzero; if a coefficient zero the other two readouts would be dependent. Its affine image is exactly this 2D plane. Evaluate all eight binary profiles exactly. This tests affine projection feasibility only, a safe necessary condition for true global binary points.

**Classification.** Such a plane with all three variable coefficients nonzero contains at most three cube vertices. Proof: projection onto (x_i,x_j) is injective because c≠0. If four bit pairs all occur, the third coordinate is an affine Boolean function on the entire binary square. At square corner (0,0) let its value be z0; coefficients a,b nonzero imply both adjacent corners have value 1−z0. Affine addition then forces the opposite corner's value 2−3z0, equal 2 or −1, not a bit. Hence four impossible. If exactly three cube vertices occur, complement some of the first two coordinates to make their projected pairs {00,10,01}. The coefficient nonzero argument forces the two adjacent third values equal opposite of z0. If z0=0, the relation on this affine plane is z=x+y, hence x+y+(1−z)=1. If z0=1 it is z=1−x−y, hence x+y+z=1. Undoing the optional complement signs gives a genuine signed exact-one ternary constraint on three distinct actual representative bits. Equivalently the homogeneous coefficients of the unique relation have equal absolute magnitude. These derivations identify the entire plane by its three affinely independent points, not merely a subset of its cube vertices.

If no cube vertex is feasible, exact NO. If exactly one, force all its bits. If exactly two, either some coordinate is identical in both patterns (then force it), or all three differ (then they are complementary patterns; force a signed equality or complement between any two coordinates). One can add all such true pins/aliases or choose any deterministic nontrivial one. At least one new affine equation reduces dimension: representatives were nonconstant and any distinct pair projected onto all R², so the newly derived pin or signed alias was not already an identity of the current affine chart. This is a binary necessity, not an invented real identity before adding it.

Iterate exact affine solve, projective class contractions, and all triple tests, until no new pin/alias can be forced or a contradiction found. At most n strict affine dimension decreases; existing affine aliases can be contracted without decreasing independent dimension but reduce representative count. The rational system always consists of original rational rows and newly added unary/alias equations of coefficients ±1 and binary constants, so Gaussian elimination bit sizes remain polynomial. Testing an affine projection of up to three coordinates needs only constant-small row rank and solving fixed row relations, O(poly(n)) each; all O(n³) triples per iteration, at most n iterations. At terminal collect the actual list of all rank-two virtual triples and their true signed exact-one pattern, with exact original-coordinate aliases and offsets. A virtual relation is a real consequence of the actual affine chart, not heralded as a new physical row or counted in its defect objective.

If the original affine system consists only of physical ternary exact-one equations plus the verified pins/aliases, then at terminal each original physical row, expressed in the retained reps with its actual signs/multiplicities, is either universally satisfied or a signed exact-one equation on three distinct free reps. Indeed if it has at most two nonconstant reps and is not identically satisfied, its linear equation contradicts the full real projection on those one or two reps. If it has three distinct reps, its actual row equation is a nontrivial ternary projection of the classified type. Thus in this specific input situation the remaining physical equations are a complete exact normal form with backfill of fixed/aliased coordinates; there are no silently dropped real equations. If the input had additional higher-arity affine equations, retain them explicitly; the triple classification alone does not ensure those equations generated by its virtual triples.

At the theorem's terminal chart, every binary solution of the original system and pins projects to all acquired restrictions, and a retained assignment satisfying the projected original equations and all retained nonlinear constraints backfills. Failure to force further bits or contraction NEVER establishes NO by itself. In particular this closure may leave a hard signed exact-one formula.

## 3. Terminal virtual ternary relation bank is a linear hypergraph

Use homogeneous readout normals of the free reps, denoted f_i; the affine constants remain carried separately. Every virtual triple relation of §2 has homogeneous coefficients ±1 after scalar normalization. Distinct reps have nonzero pairwise independent normals. We claim that, after deduplicating identical signed triple relations, the underlying triple hypergraph is linear: no two distinct triples share an unordered pair of reps.

Suppose two homogeneous triangle relations share i,j. Normalize each by overall sign so the coefficient of f_i is +1; independently replace the sign notation of the shared f_j in both expressions so the first relation has +f_j. Absorb the individual coefficients of their third normals into signed symbols f_k,f_l (this is only a sign notation, not identifying variables). If the relative sign of f_j agrees, the two equations imply f_k=f_l in signed notation. Distinct reps cannot have proportional normals, so the two supports are the same. On that same support the unique affine relation is the same up to scalar. Distinct signed exact-one patterns on that support could either have different homogeneous relative signs (would give a second independent relation, contradicting pair independence) or reverse all signs. The latter exact-one equations are inconsistent: in ±1 Ising coordinates each signed sum equals −1, and requiring its negative also equal −1 is impossible. Thus a consistent chart can only contain duplicate identical signed menus on a shared support.

If the relative sign of shared j differs and the third reps are distinct, the normalized relations give
```
f_k=−f_i−f_j,    f_l=−f_i+f_j,
so f_k+f_l+2 f_i=0.
```
The three reps i,k,l are pairwise independent (f_i,f_j independent and the distinct combinations not proportional). This is a real rank-two dependency with nonzero coefficients of UNEQUAL magnitudes, and its affine right-hand side is determined by their true readouts. By §2 such a triple cannot have three feasible bit profiles. It would cause contradiction or a new pin/alias, contrary to terminal closure. If instead third reps coincide, the two different relative sign relations already contradict pair independence as above. Thus no two distinct surviving triples can share two root IDs.

This conclusion applies to the complete virtual ternary bank and hence to the retained nonconstant physical rows after dedup. Physically repeated rows/aliases may give multiplicities on the same signed triple; keep all such physical IDs/weights for the objective. The linearity statement concerns distinct relation supports, not deleting physical occurrences. This is a structural consequence of real affine ternary closure, not an assumed sparse input property.

## 4. Quantitative design-matrix rank and conditional dimension acquisition

The terminal virtual readout points can be viewed as a real projective configuration with collinear three-point relations. The following elementary normalized design-matrix rank estimate, related in spirit to quantitative Sylvester–Gallai arguments, uses the actual signed relation matrix directly and needs no external geometric theorem.

Let m be the number of remaining free representative coordinates, and `A_virt` the matrix of distinct virtual homogeneous ternary equations with entries ±1 on each actual relation's three reps, zero elsewhere. From §3 each unordered variable pair co-occurs at most once. Let d_i be its virtual row degree (number of distinct relations using it). Every row gives a true homogeneous equation on actual affine variations. Thus the dimension of the current affine chart injects into ker A_virt (it is determined by its representative coordinates). Extra original affine equations can only reduce it.

For a set H of columns with d_i>0, consider the submatrix A_H formed by deleting other columns but retaining ALL original virtual rows. Scale column i by d_i^−1/2, yielding Gram G on H with diagonal1. Offdiagonal entries have square either 0 or 1/(d_i d_j), as there is at most one shared virtual row per unordered pair. Consequently
```
tr G = |H|,
||G||_F² = |H| + E_H,
E_H = 2 sum_(cooccurring unordered pairs {i,j} within H) 1/(d_i d_j).
```
Cauchy on the nonzero eigenvalues yields rank G≥|H|²/(|H|+E_H). Scaling nonzero columns doesn't change rank. Therefore the free representative chart dimension admits the exact-measured upper bound
```
d_chart <= (m−|H|) + |H| E_H/(|H|+E_H).
```
Indeed fixing the coordinates outside H can cost at most their number of real dimensions, and remaining homogeneous variations are in ker A_H. This argument does not require all outside vertices fixed in advance by target information; it is a dimension bound from actual columns. Empty H has trivial bound m.

Choose H to consist of all vertices with d_i≥D>0. Each i in H has at most 2d_i neighbors in H because the virtual hypergraph is linear. Thus its offdiagonal squared Gram sum≤2d_i/(d_i D)=2/D, and
```
E_H≤2|H|/D,
d_chart <= |outside H| + 2|H|/(D+2).
```
The measured E_H bound can be stronger; all terms rational and mechanically computable from the relation list. Try all distinct degree thresholds if useful and take the smallest true upper bound, not a presumed density. If every vertex has high virtual degree D≥m/polylog(m), or all but polylog(m) do with suitable D, this gives O(polylog N) affine dimension; specifically O(log²N) free dimension gives quasipolynomial exact enumeration. Find independent actual representative coordinate evaluations spanning the parameter dual, enumerate their binary values (2^d possibilities), reconstruct parameter by rational elimination and verify EVERY original physical/affine constraint. No assumed target or extra virtual objective is involved. More generally isolated/low-degree vertices explicitly contribute their number to the bound.

The density here is the MEASURED complete virtual collinear triple bank after closure, not original bounded occurrence. It can be sparse even on a hard input and no generic low dimension follows. A linear hypergraph by itself can still encode hard constraints.

## 5. Optional robust physical proof-load conversion (not assumed exact-target tolerance)

Suppose the initial affine equations are the true physical exact-one rows A x=1, with each physical row residual e_r=(Ax−1)_r. Additional initial equations must either be already guaranteed true in the comparison or have their own verified physical-residual provenance. Every affine relation on the tested coordinate subset follows by an exact rational row combination of the CURRENT affine equation system: its coefficient vector annihilates the homogeneous kernel and hence lies in the equation rowspace; its RHS is the corresponding combination evaluated on the particular solution. Store combinations of actual physical equations and already deduced unary/alias equations, not fictitious row labels.

For a tested coordinate subset T of size at most3, compute a basis of affine projection equations L_j(x_T)=0 (if no constraints none). Each necessary binary pin or signed alias g(x)=0 inferred from that projection has the property that every Boolean tuple violating g violates at least one projection equation. Enumerate the at most eight tuples; the minimum over violating tuples of sum_j |L_j(tuple)| is a positive rational gap gamma (if no violating tuple, restriction tautological). Then for ANY actual binary word, not necessarily exact,
```
1[g(x)≠0] <= gamma^−1 sum_j |L_j(x_T)|.
```
Substitute the stored row combinations and triangle inequality. Each earlier unary or signed alias equation has binary residual in {−1,0,1}, so its absolute residual equals its own Boolean violation indicator. Recursively substitute previous proof load vectors in the order they were proved. This builds a nonnegative rational physical load vector c_g with
```
1[g(x)≠0] <= sum_{physical r} c_g(r) |e_r|.
```
All operations are exact finite linear combinations; no constant bounded load or polynomial bit bound for a long recursively expanded bank is presumed unless separately verified. A single proof of exact contradiction when no tuple feasible can similarly yield a nonzero residual lower bound; it need not be a fixed positive fraction of rows.

To enforce all proved pins and signed aliases on an arbitrary actual binary candidate, use the final alias classes. For an unpinned class keep one actual root bit and replace each member by its required signed relation. For pinned classes set every member to its prescribed phase. The violated membership relation to each root, or direct pin, can be given a composite charge by combining proof loads along its chosen alias path (a mismatching endpoint pair requires at least one path violation); a pinned member likewise uses root pin plus its path. The number of actual flips on a class is bounded by the corresponding sum of charged violations (one per changed member). Let d_v denote the true number of original physical row occurrences at variable v; any flip can spoil at most d_v good physical rows. Consequently, with measured total per-row load
```
L_r = sum_v d_v c_v(r)
```
over the chosen clamp-membership certificates, the clamped actual word y satisfies
```
B(y) <= B(x) + sum_r L_r |e_r|.
```
For proper ternary exact-one physical rows, |e_r|≤2 on a bad row and zero on a good one, so a measured bound max L_r≤L gives B(y)≤(1+2L)B(x). This is a genuine additive near restriction guarantee when its physical coefficients are favorable. It says the pin/alias restriction can be imposed at a controlled real row cost; it does not say the clamped word is exact or that other affine rows remain equations on arbitrary near words. If loads high or only exact target-safe without provenance, use the exact equivalence only. Virtual row violations can likewise be charged through their own rational row-combination proof, but must never be counted as original physical errors without such a budget.

## 6. Scope and relation to fixed stock

On fixed N40320 real quotient, the already authorized rank-one physical row subset plus exact row-profile pass forced 240 of 480 retained alias bits; later parity and selector-star chart exposed all eight 3-root clauses and exact NO. This theorem is the complete general affine-ternary projection mechanism behind such progress, not an additional raw diagnostic or claim that the full virtual closure was run on that stock. Credit exact rowspace reasoning, standard rational linear algebra/rank inequalities, and the prior signed source/charts. No generic small residual dimension, favorable physical loads, or NP solver is claimed.
