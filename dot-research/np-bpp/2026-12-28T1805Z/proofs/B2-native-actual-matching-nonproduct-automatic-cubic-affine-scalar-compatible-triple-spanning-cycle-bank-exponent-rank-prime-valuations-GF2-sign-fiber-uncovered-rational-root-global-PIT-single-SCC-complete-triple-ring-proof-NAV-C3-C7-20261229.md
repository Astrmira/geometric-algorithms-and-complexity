# Nonproduct automatic cubic scalar calibration by actual compatible triple-cycle exponent rank, sign fibers and rational uncovered roots

NAV / C3 / C7, 2026-12-29. Internal mathematical proof extending the preceding nonproduct quadratic alternating-cycle-bank calibration. Here the top mixed interactions come from actual compatible triples and can be calibrated by exact multiplicative linear equations using prime valuations and GF(2) signs, not a supplied complete product or hidden anchor quadruple. A measured polynomial-bit rational scalar comparator, full exponent rank, small sign nullity and unresolved-cycle count suffice. A strict physical complete-triple-plus-ring carrier realizes the cubic relation on a single nontrivial allowed SCC and defeats the earlier small-affine-residue route. No generic scope, high-girth transfer or new raw random stock.

## 1. Actual ordinary PM face and spanning alternating-cycle bank

Use the same actual ordinary complete colored bipartite residual PM face after true forced/unavailable material substitutions. There are C original colors and N=3C physical material IDs. Q(M) is number of odd full original color counts, integer0..C and degree≤3 Boolean polynomial in actual edge indicators. True Q=C gives physical exact D0; one edge per odd color gives legal packing D=N−3Q. The face is an ordinary matching family; arbitrary coupled parity restrictions are not used for free alternating switches.

Choose an actual reference PM M0, Q0=Q(M0). Contract each reference material to its matched pair, direct each nonreference material from its left reference pair to its right pair, remove all unavailable cross-SCC arcs (not in directed cycles). As in the preceding proof, root→vertex and vertex→root paths P_v,T_v and arc walks P_u+e+T_v and P_v+T_v decompose into directed simple cycles. The signed path identity 1_{P_u}+1_e−1_{P_v} as their cycle difference and flow cancellation show the bank spans the real circulation space. This is a polynomial bank of literal actual alternating switches M_K; each actual PM's nonreference incidence circulation is in its span. We do not presume bank cycles independently selectable.

For each actual bank cycle K compute Δ_K=Q(M_K)−Q0. For each bank pair K,L whose vertex sets in the contracted graph are disjoint, switch both actual cycles to compute
```
d_KL=Q(M_KL)−Q0−Δ_K−Δ_L.
```
For each bank triple K,L,R with pairwise disjoint CONTRACTED reference vertices, switch all three and compute the actual third mixed difference
```
d_KLR=Q(M_KLR)−Q0−Δ_K−Δ_L−Δ_R−d_KL−d_KR−d_LR.
```
This is standard full inclusion–exclusion on the eight actual simultaneous-subset PMs. Pairwise contracted disjointness implies simultaneous switch compatibility of true materials, not just disjoint arc IDs. No observation on an overlapping triple is invented. The actual score bounds give |d_KL|≤2C, |d_KLR|≤4C because the alternating eight-score sum has four positive and four negative scores in [0,C].

The measured cubic comparator is existence of an affine scalar h_orig on actual material indicators, shifted h_orig(M0)=0, and coefficients with δ≠0 such that
```
Q(M)=Q0+α h_orig(M)+β h_orig(M)^2+δ h_orig(M)^3
```
on ALL actual PMs of the complete ordinary face. Write t_K=h_orig(M_K). On simultaneously compatible switches affine score differences add. Hence the literal mixed observations obey
```
Δ_K=α t_K+β t_K²+δ t_K³
d_KL=2β t_K t_L+3δ t_K t_L(t_K+t_L)
d_KLR=6δ t_K t_L t_R.
```
The top mixed table is rank-one multiplicative on its compatible triple domain, even when lower pair interactions cancel. We use no artificial pair/triple compatibility or complete SCC product premise.

## 2. Exact normalized exponent rank calibration on the actual nonzero triple hypergraph

Take the hypergraph of ACTUAL vertex-disjoint bank triples with d_KLR≠0; let A be the set of bank cycles appearing in some such triple. Require nonempty A and choose any anchor K0∈A. Under the comparator, each active t_K is nonzero. Normalize u_K=t_K/t_K0 and κ=6δ t_K0³, so u_K0=1 and all active u_K,κ nonzero. The top triple equations are
```
d_e=κ product_{K∈e} u_K.
```
We seek these values without supplied h. Construct integer exponent matrix M with one row per nonzero actual triple; its first column (κ) is1 and one further column per active cycle except K0 is its 0/1 occurrence in the triple. There are |A| columns. Require full column rank over Q, mechanically checked (a measured structural comparator). This is stronger than connectivity and may fail; no generic rank guarantee. It allows arbitrary compatible triple hypergraph, not only complete or anchor-quadruple pattern.

### Polynomial prime valuation recovery, exact rational scope

Assume the true normalized κ and active u values are rational and have a stated polynomial-bit magnitude/exponent cap L (or equivalently require the recovered rational values to pass such a bound). In particular a rational normalized affine comparator with suitable polynomial-bit values suffices. The unnormalized original reals need not be known. We do not claim rational recovery of arbitrary algebraic/irrational factors.

Every observed nonzero d_e is integer with |d_e|≤4C. Factor its absolute value into primes by exact sieve/trial division up to4C, polynomial in physical input size; this is not a large-integer factoring assumption. For each prime p occurring in any observed absolute label, take the integer observed exponent vector v_e=valuation_p(|d_e|). In a rational representation, the unknown exponent vector on (κ, u_K except anchor) must satisfy
```
M z_p = v_p .
```
Solve over Q exactly. If inconsistent, or any coordinate not an integer, reject this measured rational comparator for the choice. Negative exponents are allowed in rational factors. Full column rank gives uniqueness. Every prime NOT appearing in any observed label has RHS0 and unique exponent vector0 under a rational comparator; hence no hidden prime factors must be inferred. We can reconstruct absolute values as products of these primes to their recovered signed integer exponents.

To ensure polynomial bit complexity, explicitly check |z_p|≤L (and optionally resulting numerator/denominator bit bound). Solving the linear system gives polynomial-bit exponent *representations* via Cramer but their numeric values alone need not be polynomial; this cap is essential, and is not inferred from rank. Reject any candidate exceeding the cap before materializing powers. With polynomial L, all p≤4C and polynomially many observed primes, the rational products have polynomial bit lengths. Under the stipulated rational normalized comparator with numerators/denominators of polynomial total bits, appropriate L indeed covers its true values. We do not claim full rank forces small magnitudes of factors.

### Exact signs and measured sign-fiber branching

Solve over GF(2) for sign bits of κ and the active u_K other than anchor, with same exponent matrix M reduced modulo2: observed label sign equals XOR of its factor sign bits. The anchor u_K0=1 is positive and removed from unknowns. If inconsistent reject. If solution affine space has actual nullity s, enumerate at most2^s exact sign assignments (or cap s and return UNKNOWN). Combine each sign assignment with recovered rational magnitudes. Verify every original actual nonzero triple label equation exactly on these candidate rational factors. Full rank over Q does NOT alone imply full rank over GF(2); signs are explicitly accounted for. Under the true rational comparator one actual sign branch recovers it, up to root normalization. If full rank fails or exponent/sign test fails, this only refutes the measured calibration route with this bank/reference, not existence of an exact matching.

## 3. Recover lower coefficients, zeros and rational unresolved cubic roots

For each calibrated candidate, set δ'=κ/6. Choose any pair K,L from one actual nonzero compatible triple; these two are vertex-disjoint and their recovered u_K,u_L are nonzero. Its actual mixed pair value may be zero (do not assume nonzero). Set
```
β'=(d_KL−3δ' u_K u_L(u_K+u_L))/(2u_K u_L),
α'=Δ_K0−β'−δ'.
```
Under the comparator these are the appropriately normalized β t_K0², α t_K0 because u_K0=1 and the observed mixed pair formula is exact.

For any bank cycle outside active A, if there exist TWO calibrated active cycles with which it forms an actual pairwise vertex-disjoint triple, its measured third mixed value is zero (otherwise it is itself active). Since both calibrated factors and κ are nonzero, its true normalized increment must be zero. Assign this u_K=0. The two others must also be mutually compatible; mere pairwise compatibility of outside cycle with each individually but not with each other is insufficient. All other outside bank cycles are unresolved; let k be their actual count. For each unresolved cycle the single-score equation
```
δ' u³+β' u²+α' u−Δ_K=0
```
is a nonzero cubic because δ'≠0. Enumerate exactly its rational roots; ≤3, branch over at most3^k assignments. The true branch is present when the original normalized scalar increments on unresolved bank cycles are rational (explicit extra comparator condition). If polynomial has irrational real roots, do not pretend they are rational or infer semantic NO. No generic k bound.

### Rational root enumeration without large integer factorization

For any constant-degree nonzero polynomial with rational coefficients, clear denominators to integer p(u)=A_d u^d+A_{d−1}u^{d−1}+...+A_0 with A_d≠0. If a/b is a rational root in lowest terms, multiplying p(a/b)=0 by b^d shows b divides A_d a^d (all other terms contain b), and coprimality forces b|A_d. Thus z=A_d u is an integer for every rational root. The transformed polynomial
```
A_d^{d−1} p(z/A_d)
 = z^d + A_{d−1} z^{d−1}+ A_{d−2} A_d z^{d−2}+...+A_0 A_d^{d−1}
```
is monic with integer coefficients and polynomial bit lengths for constant d. Use the preceding exact Hermite-trace rational inertia integer-root enumeration to find all integer roots z, then u=z/A_d. Exact substitution verifies each. No factoring large discriminants or enumerating all divisors is required. Degree ≤3 here, so each unresolved root set is constant size.

Verify every literal single equation, every actually compatible pair equation, and every actually compatible triple equation (zero or nonzero) on the assigned u, using recovered α',β',δ'. Inconsistency rejects this branch only. These checks are deterministic rational arithmetic. Under a true comparator, the correct normalized branch survives. Again checks on bank compatible subsets are NOT sufficient to establish global score identity.

## 4. Actual spanning affine scalar solve and global cubic PIT

Solve exact rational arc-weight equations sum_{arc e∈K} w_e=u_K for ALL literal bank cycles K. This is the prior spanning-cycle linear system with 0/1 coefficient matrix. If inconsistent, reject branch. Otherwise choose any rational solution by Gaussian elimination with free variables zero and polynomial bit size (rhs bit size bounded by the preceding recovered factors/roots). Assign reference edges weight0 and H(M)=sum selected nonreference arc weights. Under the comparator, its true normalized affine scalar is also realizable by net arc weights (subtract the selected reference edge coefficient at each arc's tail), and their sums on each bank cycle equal the true u. By spanning of the real circulation space, EVERY solution of this cycle system takes the same value as the true normalized scalar on every actual PM relative to M0. This does not assume all bank cycles or all simple cycles can be switched independently.

For each candidate, verify the full actual polynomial identity
```
Q(x)−Q0−α'H(x)−β'H(x)^2−δ'H(x)^3=0
```
on ALL original actual PMs in the complete ordinary face, by the signed determinant PIT (actual matched material monomials distinct; degree≤3 after Boolean reduction; polynomial term count for these constant degrees). A nonzero evaluation extracts an exact actual violating PM by same-evaluation cofactor, validates actual Q,H, and rejects candidate. Amplified zero tests accept identity with the prior randomized confidence. Under a true comparator meeting the exponent/bit/sign/unresolved scope the correct branch passes; conversely a valid full identity suffices to optimize no matter its hidden source. The actual existence of an affine relation or no fit is never equated with rainbow YES/NO.

Clear recovered rational H to an integer affine scalar (polynomial bit complexity), adjust α',β',δ' and use the previous exact bivariate specialization/root/modular cost optimizer: actual score function is known cubic of H with nonzero top coefficient, each q has ≤3 possible integer scalar candidates, union contains every attained scalar value, and Q is uniquely determined by H. Deterministic separating prime over that finite set yields exact modular cost slices, with actual PM witnesses/physical original verification. No numeric edge-weight magnitude bound required.

We may try the initial ordinary reference plus the earlier polynomial list of ordinary PMs obtained by forbidding one selected residual material at a time. These are merely alternative reference choices; always build and test the bank on original complete ordinary face, never restrict to the reference-finding subface. The measured comparator is existence of a tried reference with full exponent rank, polynomial bit cap/rational normalized increments, sign nullity s and unresolved k bounded as above. There is no generic such reference or small s,k.

Complexity: polynomial spanning bank, polynomial number of pair/triple true score observations (cubic in bank size), exact rank/valuation/sign systems and polynomial factorization of labels≤4C; branch at most2^s3^k, exact rational arc solve and degree-constant full PIT/root/cost backend polynomial after bit cap. Hence 2^{O(s+k)} poly(N,input bits,log(1/η)) conditional time, QP if s+k=O(log² N). Adaptive union of fresh randomized identity/absence tests across branches and references (each degree in independent edge variables≤C) gives total η with logarithmic amplification. Actual score observations, factorization, consistency, concrete witnesses and positive physical outputs are deterministic checks. If all candidates fail, UNKNOWN for this method, not general native NO. This is nonproduct: no independent component ANOVA premise is used.

## 5. Strict actual connected nontrivial SCC cubic complete-triple cube plus ring

Use the preceding actual cubic complete-triple carrier, with t≥5, E=binom(t,3), C=4E and N=12E. One disjoint local variable bipartite cycle per vertex i, one incidence slot for each complete source triple e containing i. Each triple has one actual shared color c_e and three actual private colors d_{e,i}. At distinguished incidence i*, c_e occurs on its local mode0 edge and d private on mode1; at the other two, c occurs mode1 and private d on mode0. For each triple add a fixed private actual left/right pair with its sole retained matching edge of color d_{e,i*}. Then all mode0 selects all original color owners exactly once. Actual degree≤3 and retained owner pair propriety were established: c has three distinct component occurrences, each private d has one variable occurrence plus at most one forced edge; left/right variable cycle degree2, fixed owners degree1. Original 7E retained materials, missing5E slots per type. True cube score for local mode1 count h is
```
Q=C−binom(t−1,2)h−h binom(t−h,2)−binom(h,3)
 = C−[binom(t−1,2)+binom(t,2)+1/3]h+t h²−(2/3)h³.
```
Every private-color parity identifies its local mode, so true local parity support size2^t, unique local rainbow all0.

To obtain a SINGLE nontrivial allowed SCC, choose a designated private-mode0 diagonal incidence at each variable component i as follows. The consecutive cyclic triple e_i={i,i+1,i+2 mod t} is distinct for every i (t≥5; each length3 cyclic interval has a unique initial vertex with predecessor outside). For that source triple choose distinguished incidence i+1: then i is NON-distinguished and its mode0 diagonal has private color ℓ_i=d_{e_i,i}. These ℓ_i are distinct and have only one prior retained occurrence (no forced edge of that label). Other triples have arbitrary distinguished incidence as before. Add one actual ring edge from designated left vertex of component i to designated right vertex of i+1 with color ℓ_{i+2}. This new edge's endpoints are in components i,i+1, whereas the prior occurrence of ℓ_{i+2} is in comp i+2, distinct (t≥5), so all L/color and R/color pairs remain proper. New L/R pairs are cross-component and distinct. Each designated L/R becomes degree3, each selected ℓ_i color goes from1 to2, no degree exceeds3. Retained material count7E+t, equal remaining deficiency5E−t>36. Fill missing slots by forbidden triples and repair repeated owner pairs using the prior ≤36-excluded-donors argument, strictly decreasing repeated-pair excess and never touching retained graph. Complete physical inventory remains ordinary proper degree3 square, physically connected through the complete-triple shared c rows and forced private edges. No high-girth assertion.

Relative to the all-diagonal/fixed reference, the contracted nontrivial digraph is the t local directed cycles plus global directed ring traversing their designated vertices. Thus these variable vertices form one SCC (the E fixed materials are literal isolated forced matched pairs and can be substituted). By the same simple-cycle argument as the quadratic cube-ring, actual complete PM family is either any subset of switched disjoint local cycles, or just the global ring switch; all fixed edges present. No other simple cycle exists, since a local detour from a ring vertex must return to it before exiting; repeating vertex disallowed. The ring mode replaces designated private diagonals by a permutation of the same ℓ labels, preserving full color count vector of all0. Thus Q_ring=C, actual target, and local cube still has its sole all0 target. There are exactly2^t+1 PMs, exactly2^t parity words (ring duplicates all0 word), exactly two rainbow PMs including ring. The true affine scalar h = sum of one marker actual edge for each local mode1 is h=count local1 on cube and h=0 on ring; the above true cubic relation holds globally. No supplied scalar or modes to acquisition in replay; the explicit comparator suffices for theorem.

The actual Boolean function on the independent local cube restriction has every triple's cubic term coefficient−4≠0. Any quadratic of an affine actual material scalar would restrict to multilinear degree≤2 on that cube, since actual edge indicators are individual mode bits/complements/constants. Hence NO quadratic affine-scalar representation of full score can exist here, despite the genuine cubic one. The preceding cubic sorted-chain lower for arbitrary affine residual also applies to local-cube fibers of any k_pin actual edge pins: choose a consistent local PM pattern (all added ring pins0, at most one local variable fixed per other pin); t'≥t−k_pin independent local modes remain in that fiber even if ring state also present. True cubic central curvature changes sign at half count, choose a convex/concave subinterval of at least floor(t'/2) attainable steps, sort affine coefficients accordingly; strictly monotone increments yield ≥ceil((floor(t'/2)+1)/2) different actual residual values. Thus small actual edge pins plus small affine residue support do not capture this family as t≈N^{1/3}. Prior SCC product univariate theorem is also inapplicable because the local cycles all lie in a SINGLE nontrivial allowed SCC. This is a strict method-parameter separation on an easy explicit YES carrier, not hardness of its actual PM problem.

### Favorable reference and exponent matrix

Any local-cube reference PM gives bank of exactly t disjoint local flip cycles plus one connector switch cycle to ring. The proof from quadratic case applies: ring symmetric difference uses either designated reference diagonal or a single alternating local path through the component, and global ring joins these paths into a single alternating cycle that intersects every local flip; other simple switches are individual local flips only. The bank spans, so necessarily includes all t+1 distinct cycles; fixed edges add no arcs. The normalized local h increments are ±1. Top actual third differences of every local triple of disjoint flips are nonzero ±4 (6δ times sign product), so the active nonzero-compatible triple hypergraph on these t bank cycles is complete 3-uniform; connector has no compatible triple, exactly one unresolved cycle.

The exponent matrix (κ column plus variables except root) has full column rank t over Q AND GF(2). Indeed in a homogeneous equation z_κ+z_i+z_j+z_k=0 for every triple, write anchor z_root=0; for any distinct i,j select two other vertices a,b (t≥4) and subtract their two triple equations, obtaining z_i=z_j, also over GF2. Therefore every z_i=0 by anchoring, and then z_κ=0. This proves ranks exactly, sign nullity0. Observed absolute labels4 factor as2², recovered normalized local magnitudes1, |κ|=4. The connector's single-score increment to ring corresponds to h=0 in the true cubic and has a rational normalized root; branch at most3. A correct actual arc solution and global identity therefore exist.

If initial ordinary reference happens to be ring, it is already an actual rainbow witness (explicit easy-carrier caveat). For representation acquisition, no two nonzero simple alternating switches from ring need be compatible: every alternative local PM excludes all selected ring edges. The preceding reference scan by forbidding one selected ring material obtains a feasible local reference; reconstruct its bank on original face. If initial reference local, it is already favorable, may be non-rainbow. No supplied target/phase needed for the measured representation on this family.

## 6. Independent fixed actual finite replay

The standalone companion constructs t=5,6 connected cube+ring carriers, deterministically completes forbidden slots, independently relabels all three row classes and shuffles actual IDs, verifies all physical degrees3, proper pair states and connectivity. It forms actual reference and polynomial spanning cycle bank on the original allowed graph, learns actual compatible pair/triple mixed values by true simultaneous switches, constructs actual exponent matrix, exactly factors observed small integer labels, solves rational prime valuations and GF2 sign system (full ranks verified), recovers normalized κ,α,β,δ and rational unresolved roots via monic conversion and exact Hermite integer roots. Then solves literal actual arc incidence weights, and full cubic score identity by exact signed determinant forced minors. Independent exhaustive list of the 2^t+1 actual PMs/proper counts confirms every numerical determinant polynomial coefficient sum and whole score identity. Integer cleared scalar cost set by exact root enumeration and deterministic separating prime; cost-residue determinant coefficients via true cube factor products plus ring monomial and fixed contribution, compared against complete actual PM signed sums. Actual target words checked all original owner counts1.

* t5: N120,C40, retained75, 10 fixed literal materials, 50 forbidden repair swaps. Initial ordinary actual reference is LOCAL with Q28 (not target), so favorable bank found without alternate ref. Full PM33, parity32, rainbow2. Bank6, calibrated5, unresolved1; 10 nonzero actual compatible triples, exponent and GF2 sign rank5, prime list{2}; κ=-4, α=-25/3, β=3, δ=-2/3, unresolved rational connector chosen -1. Full actual identity151 polynomial terms evaluated exactly zero and independently confirmed all33 PMs. Integer candidate cost set6, prime7, all6 cost coefficient checks; target cost -1 actual physical D0.
* t6: N240,C80, retained146, 20 fixed, 104 forbidden repair swaps. Initial ordinary LOCAL reference Q40, not target. Full PM65, parity64, rainbow2. Bank7, calibrated6, unresolved1; 20 nonzero compatible triples, exponent/sign rank6, prime{2}; κ=-4, α=-22/3, β=0, δ=-2/3, connector value -3. Whole actual identity279 terms exactly zero and independently all65 PMs; cost set7,p7, all7 checks, exact target cost -3,D0.

These are fixed analytic proper native low-girth controls, not random stocks or a high-girth lift. The general determinant zero/absence claims retain fresh randomized confidence; actual output verification is exact. Automatic compatible triple exponent calibration with measured full rank/rational bit scope and sign/unresolved caps is the only complexity claim. No general favorable cycle bank, representation, coverage, fixed-gap transfer or NP inclusion.
