# Shared-offset complete product profiles: exact global center acquisition by essential-support projection branching

2026-12-27. C4. Pure finite mathematics. A substantive NONLOCAL coordination theorem beyond the previous low-multiplicity complete local Witt-length solver (23,808B, independently audited C3 PASS). Actual connected system of equal-offset full profiles leaves a huge unknown common matrix/quadratic profile, not assumed uniquely anchored or small affine residual. Nevertheless for product-length bound h the unknown solution has low intrinsic support, and a projection argument obtains exact branching that increases actual support intersection with a comparator, without guessing its normal directions. At each step enumerate products on a mechanically acquired O(h²)-dimensional support space, branch on deduplicated actual violated-offset supports. Complete deterministic solver in m^{O(h)} |K|^{O(h³)} polynomial for shared full profiles, independent of original row width r; h fixed and field size polynomial gives polynomial, explicit QP parameter. Additional minimal-product representation support theorem gives sharper diameter-tight route and full h=1 |K|^8 case. Genuine connected proper bounded-occurrence D4 source with arbitrary explicit edge offsets, strict unanchored YES requiring nonzero unknown common profile and strict NO despite EVERY pairwise offset difference having product length at most two. No arbitrary graph CSP/rank-constrained affine coordination claim, no NP inclusion.

## 1. Actual complete profile problem and product-length oracle

Let K=GF(2^s), Q=|K|, actual complete symmetric-output profile domain on r coefficient coordinates z the space of homogeneous quadratic forms over K. Their coefficients are exactly physical/semantic outputs g_aa,g_ab from previous genuine matrix hyperbolic product profile of h pairs:

    q(z)=sum_a g_aa z_a² + sum_(a<b) g_ab z_a z_b
        =sum_(l=1)^h L_l(z) M_l(z)

for actual attainable profiles (free local matrix X,Y columns coefficient vectors of L_l,M_l). Let product length len(q) be minimum number of such ordinary products of homogeneous linear forms. We use the preceding exact characteristic-two Witt length algorithm, fully constructive polynomial in r,s:
* polar rank=2k;
* polar radical carries square of linear form, compute by actual field square roots;
* if square nonzero on radical, length k+1 (adjust symplectic basis by norm-one radical to get k hyperbolic products plus one square);
* otherwise nondegenerate quotient split hyperbolic => k, nonsplit residual anisotropic plane =>k+1 (construct symplectic/isotropic elimination, true additive-character zero-count type lower; rank alone insufficient).
It returns actual factor representation and verifies target coefficient table. Applying ANY K-linear map on the coefficient dual space to the linear factors of a product representation cannot increase product length. Sum of representations gives subadditivity len(q+q')<=len(q)+len(q'). No requirement len computable from polar rank alone. All forms/homogeneous coefficients interpreted identically even for K=GF(2), where diagonals evaluate as linear terms but are unique components of this homogeneous degree-two representation (single coordinate and pair-sum evaluations recover exactly).

Consider the specific global coordination problem: actual local complete profiles q_i, i=0,...,m-1, from independent actual product charts, with length<=h each, and constraints on a given connected finite graph

    q_i + q_j = C_ij                                   (1)

as FULL coefficient tables of the same field quadratic profile coordinate space. In characteristic two plus/difference same. Check the literal actual edge-offset equality cycle consistency by spanning tree: define D_0=0, D_i sum along a tree path from root, verify every actual edge D_i+D_j=C_ij. If inconsistent, exact global infeasibility. If consistent, every simultaneous tuple necessarily

    q_i = q_0 + D_i

for some UNKNOWN shared form q_0 on r coordinates, conversely these tuples satisfy all actual graph equalities. No small dimension of q_0 assumed; it can have r(r+1)/2 free field coefficients, often huge. Need solve the genuine product center feasibility

    find q_* such that len(q_*)<=h and
           len(q_* + D_i)<=h for every i, D_0=0.           (2)

If succeeds, earlier Witt oracle independently returns real h-pair local preimages and verifies all output table entries; original complete semantic source equations thereby satisfied whenever chart true equivalent, with genuine physical backfill. No anchor/known target profile supplied. This is NOT generic affine coupling between arbitrary different linear projections of q_i; identity/difference of COMPLETE tables is the essential premise.

## 2. Essential support of an actual homogeneous quadratic form

Let V=K^r the test-coordinate input, V^* its coefficient dual. Define true translation radical of q by R_0(q)={v: q(z+v)=q(z) for all z}. From actual polarization formula and setting z=0 this equals

    R_0(q)={v in rad B_q : q(v)=0}.

K-linear: polar radical is K-linear, and sqrt(q) on it linear as above. Define essential dual support S(q)=ann(R_0(q))≤V^*. Compute exactly by Gaussian of polar and the radical-square linear form; dimension is rank(B_q) plus1 if q nonzero on its polar radical, else rank(B_q). This is the MINIMAL dual support subspace on which q's homogeneous polynomial depends, not merely span of currently displayed monomials. Proof: in a basis of V extending R_0, all cross terms with R_0 zero and q|R_0=0, so q expressed by homogeneous quadratic coefficients of quotient V/R_0, whose dual is S(q). Conversely if q represented by linear readouts in subspace W≤V^*, all translations in W^perp leave it invariant, giving W^perp⊂R_0 and hence S(q)⊂W. This is an exact coefficient/function statement in characteristic two including K=GF(2) (diagonal recovered by basis value); no loss of radical square allowed.

Any product representation with L products uses at most 2L linear forms, so

    dim S(q) <= 2 len(q).                                (3)

Any K-linear map phi:V^*->V^* acts on homogeneous forms by applying it to coefficients' linear forms and extending multiplication/sum (ordinary induced symmetric square, well-defined actual homogeneous degree2 polynomial). It does not increase len, since applying to a representation with L products gives another L products (possibly zero). If phi identity on S(q), it fixes q. If two phi agree on S(q), they give same transformed q, independent of chosen original representation. Can compute induced maps on coefficients directly. In particular q that depends on J and has len<=h can be expressed by h products ALL factors in J: choose any actual projection of V^* onto J fixing it and apply to an arbitrary length<=h representation. This last statement avoids assuming a natural minimal representation already has its factor span in J. A stronger minimal representation identity is proved in Section4.

Precheck every input offset: for (2) any compatible q_*, D_i=q_*+(q_*+D_i) and subadditivity =>len(D_i)<=2h. If some fails exact Witt test, NO for (2). Otherwise compute all S_i=S(D_i), each dimension<=4h by (3). These are actual known offset supports, no guessed comparator normals. If h=0, all q_* must zero and all D_i zero, direct test. Assume h>=1 below.

## 3. General complete projection-branch center solver

Search parameter is a genuine subspace J of V^* spanned by some of the known actual supports S_i, initially J=0. We never demand J contained in true solution support, nor need its unknown basis.

At each node:
1. Compute exact basis of current J, dimension d_J.
2. Enumerate ALL homogeneous quadratic forms q supported in J that have a representation by at most h products of its linear forms. Easiest explicit enumeration: all ordered lists of h pairs (L_l,M_l) of vectors of J (zero allowed), total Q^(2h d_J). Form q=sum products, optionally deduplicate identical coefficient tables. By §2 every length<=h form supported on J occurs, regardless of actual basis and possibly nonminimal representation. Verify len(q+D_i)<=h for each actual i by exact Witt test.
3. If any candidate satisfies all conditions, return it and local actual backfills.
4. Otherwise for EACH failed candidate q choose one actual violated index i with len(q+D_i)>h (e.g. first in fixed order), collect distinct indices selected by these failures. Branch by replacing J by J+S_i for each collected index (deduplicate identical resulting subspaces; can skip no-growth J+S_i=J). Repeat. At measured depth cap 2h, perform candidate enumeration as usual, but no deeper branches. If all fail, no center (2).

All data derived from actual given offsets. Need not know which failed candidate is closest to comparator, no arbitrary LP or random guess of its factors. The selection of one violated index per candidate is sufficient and can be any deterministic rule.

### Comparator proof of completeness

Assume a fixed true solution q_* of (2) (only proof). Put S_*=S(q_*), dim<=2h. At a node J consider S0=S_*∩J and choose a linear complement S_out of S0 inside S_*, so S_*=S0⊕S_out. Then S_out∩J=0. There exists a K-linear projection phi onto J which fixes J and KILLS S_out (define on J⊕S_out and extend by zero on a further complement). Restricted to S_* it is the intrinsic truncation identity on S0 and zero on S_out. The transformed

    q_trunc=phi(q_*)

depends only on S0<=J and len<=h. Its representation in J exists by applying phi to any actual h product representation of q_*; thus q_trunc appears in the explicit candidate enumeration. Algorithm need not know it or compute this comparator projection.

If it is successful, node returns some actual center. Otherwise take the selected violated offset i for THIS actual candidate q_trunc, so len(q_trunc+D_i)>h. Let J'=J+S_i, an enumerated child. Claim

    dim(S_* inter J') > dim(S_* inter J).                 (4)

Suppose equality instead. Since J subset J', intersection contained in the latter and dimensions equal, S_*∩J'=S0. It follows S_out∩J'=0. There is now another linear projection psi onto J' fixing EVERY element of J' and killing S_out. Its restriction to S_* agrees EXACTLY with phi: both identity on S0 and zero on S_out. Therefore psi(q_*)=q_trunc. Since S(D_i)=S_i subset J', it also fixes the actual offset D_i. Product length cannot increase under psi. Hence

    len(q_trunc+D_i) = len(psi(q_*+D_i))
                      <= len(q_*+D_i) <= h,

contradiction. Thus (4) proved. Notice we did NOT need direct nonzero intersection S_*∩S_i outside J; it can be created by linear combinations of J and S_i. Using the entire sum J+S_i is the reason the proof works. Also we did not require one common projection fix ALL offsets simultaneously; the auxiliary psi depends on the SINGLE actual violated i, sufficient for contradiction. This makes the method robust to global shared-offset geometry.

Starting J=0, follow the child certified by (4) whenever current node not solving. True dimension potential dim(S_*∩J) strictly increases by >=1, bounded by 2h. At latest when J contains S_*, q_* itself supported on J and in enumeration, so node succeeds. Thus path length <=2h. Search explores all collected branches up to cap, never dropping a certified strict-growth child; hence complete. If no actual center found, (2) infeasible (given correctly computed full local product membership and actual graph offsets). This is not a mere heuristic comparator hit property. Exact correctness holds every finite h; complexity only interesting measured h small. If actual local chart is merely necessary/profile projected, exact global center infeasibility may exclude full targets, but successful center alone only solves the verified chart problem; physical sufficiency requires true chart equivalence, as in explicit source controls.

### Complexity and field bit scope

At each depth d≤2h, J sum of at most d known S_i, each rank<=4h, so dim J<=8h², independent of original profile width r, number of edges, and number of output coefficients. Candidate pair enumeration <=Q^(16h³), each requires polynomial exact field arithmetic/Witt tests over m offsets. Number of distinct violation branches per node <=m (not number of candidate forms); deduplicate indices and optionally subspaces, use rank checks to skip no growth. Tree <=m^{O(h)} nodes. Total deterministic

    m^{O(h)} Q^{O(h³)} poly(r,s,input size).              (5)

Field element enumeration cost Q^..., binary arithmetic polynomial in s=log2 Q (given field basis/table). With fixed h and Q polynomial in physical input size N, polynomial. If Q huge, (5) is exponential in s even for h fixed; no hidden polynomial bit claim. For strict N^{O(log N)} with m, r polynomial in N, sufficient h log m + s h³=O(log² N) (poly factors). In particular fixed field size and h=O((log N)^(2/3)) sufficient, or s=O(log N) and h=O((log N)^(1/3)) sufficient (constants and ordinary log bases irrelevant). The m^{O(h)} factor makes no arbitrary h-polylog statement. Early root success all len(D_i)<=h can simply choose q=0. Optional variable local budgets <=H and root h0 uses depth2h0, S_i dimension<=2(h0+h_i), analogous bound; main uniform theorem suffices. No generic small h, no universal graph-offset structure guarantee.

## 4. Minimal product representation support theorem and tighter h=1 case

There is a useful exact refinement: in ANY minimal-length product representation of a homogeneous quadratic form q, the span of ALL its listed factor linear forms equals S(q), not just contains it. Proof:
Let L=len(q)>0, representation q(z)=sum_(i=1)^L l_i(z) m_i(z) define linear map F:V->H=K^(2L) with standard split hyperbolic quadratic Q_H and q=Q_H∘F. Put U=F(V). Span of all factor normals equals ann(ker F). As above R_0(q)=F^-1(R_sing(U)), where R_sing(U)={w∈U:B_H(w,U)=0 and Q_H(w)=0}. Indeed translation invariance on all z characterized by polar zero against image and selfnorm zero. Suppose R_sing(U) contains nonzero w. Then U⊂w^perp. Find partner w' with B_H(w,w')=1 and Q_H(w')=0 (adjust by Q_H(w')w), split a genuine hyperbolic plane W=span(w,w') in full H and its nonsingular orthogonal complement H'. Since H split hyperbolic, H' also split hyperbolic: by additive character sign-sum classification in preceding Witt theorem, sum on H =Q^L, on W=Q, product ⇒sum H'=Q^(L−1) for every nontrivial character, hence cannot be nonsplit type. Every u∈U lies w^perp, so its component along w' is zero, projection u' on H' has same norm Q_H(u)=Q_(H')(u') (additional multiple of w normzero and orthogonal). Thus q=Q_(H')∘(projection⋅F) has representation by L−1 products, contradiction minimality. Therefore R_sing(U)=0, R_0(q)=ker F, and factor span ann ker F =S(q). If L=0 trivial. All dimensions and type arguments characteristic two covered by previous exact theorem; no arbitrary field orthogonal classification assumption. This support fact is stronger than general bound (3).

If there is an offset D of EXACT length 2h, any center q_* satisfying (2) yields D=q_*+(q_*+D) as concatenation of at most 2h product factors. Because D length exactly2h this is MINIMAL and each part uses exactly h. Hence every factor of q_* in this concatenation lies in S(D), dimension<=4h. Thus enumerate h product pairs supported only there, Q^{O(h²)} candidates, check all offsets; no support branching needed for diameter-tight condition. If field cardinality poly and h fixed polynomial. For h=1, either some offset length>2 NO, all <=1 choose zero, or some length2 diameter-tight, and enumerate two factors in at most4-dimensional support, at most Q^8 candidates. This is complete h1 shared-offset solver with exponent independent of original huge row/profile width. General Section3 handles intermediate distances when h>1 and no tight offset.

## 5. Other full product/rank profiles: scope of support-projection principle

The comparator proof is not special to quadratic form Witt length beyond three properties: every profile has a computable intrinsic support; length<=h bounds its dimension by O(h); applying a linear map to that support/factor space cannot increase length. If complete local profile membership/backfill at length h is exact, same projection argument coordinates shared offsets. This holds also for the pure full rank models from previous low-multiplicity theorem:
* For alternating full offdiagonal output (wedge sum), view the alternating tensor on dual coordinate space, support its column span (equivalently annihilator polar radical), dimension rank=2 len. Applying a linear map to both wedge factors preserves length upper, membership/backfill exact rank/2. J spans actual offset supports, enumerate h pairs.
* For Hermitian complete symmetrized profile over K/K0, regard as Hermitian form q on test coordinates, equivalently Gram matrix of actual paired rows. Its support is its row functional space (annihilator of radical), dimension rank<=2 len. It depends precisely on those linear readouts in first/second arguments; choose basis complement to true radical. Apply a K-linear map to linear readouts and conjugate map to conjugate-linear factors, preserving Hermitian hyperbolic product representation length. This induced action fixes forms whose support it fixes, and agrees on profile whenever maps agree on its support. Exact length ceil(rank/2), constructive Gram factorization as previous. Same projection proof, including huge field scope explicit.
* For an ordinary rectangular matrix product, left and right factor coordinate spaces are distinct. Work with their DIRECT SUM support: actual column and row supports (respectively coefficient spaces), total dimension<=2 rank. Maintain J split into left/right subspaces, and unknown comparator support split similarly. Define projections separately on left and right, each fixing relevant supports and killing chosen extra directions. The same contradiction if total intersection with J+offset support does not grow (then neither side grows), using linear maps on each factor side preserving rank. Enumerate at most h ordinary product factors with left form in J_left and right in J_right; exact rank membership/backfill. Same crude O(h²) support dimension and (5) bounds. 
These extensions require shared offsets of the SAME full coefficient profiles, over consistent actual field/model identification across local blocks. If graph factor maps mix domains by arbitrary linear/nonlinear output projections instead, or local linear corrections not removable by verified shifts, this projection argument not automatically valid. If known invertible coordinate congruence transformations align local profiles and preserve product length, one may use a verified common coordinate chart first; not infer arbitrary transformations preserve these exact image norms. No generic arbitrary CSP/global output rank solver.

## 6. Strict actual UNANCHORED connected D4 source controls with h=1

Same genuine proper bounded-occurrence actual D4 field arithmetic compiler as preceding anchored low-multiplicity source, remove anchor. Let actual simple cubic connected graph G on m vertices (prism m>=6 sufficient). Field K any GF(2^s) (even fixed GF2), row dimension r>=6 (can grow). At each vertex X_i,Y_i∈K^r, h=1, exact full symmetric product output table as in §1. Actual edge field equations g_i+g_j=c_ij on every coefficient of homogeneous quadratic profile, no anchor at any vertex. This is literal global offset graph (1), not supplied target. True exact coordinated profile q0 may have r(r+1)/2 free field coefficients, so previous unique-anchor or small-profile-nullity solver would not apply. Matrix-factor multiplicity one pair far below earlier affine image criterion. The new shared-profile center h1 solver applies independent of r.

Choose disjoint hyperbolic monomial forms P_1=z1 z2, P_2=z3 z4, P_3=z5 z6 on actual coefficient coordinates. All have length1, genuine polar rank2. Root offset D_0=0. 
* YES control: some vertex offset D=P1+P2, other vertex offsets0 (or repeated D). Set actual edge labels c_ij=D_i+D_j. Cycles consistent. Shared q0=0 fails because D length2 rank4; nonzero center q0=P1 works, other D vertices get P2, all length1 and actual generator quotient backfill. No anchor, need real shared choice.
* Strict NO control beyond pairwise distance: assign three vertices D1=P1+P2, D2=P1+P3, D3=P2+P3, root and rest0. Again c_ij=D_i+D_j, all cycles consistent. Every PAIR of offset forms has product length <=2 (between distinct nonzero D their difference the third such sum; to0 length2). Thus elementary pairwise distance necessary test passes everywhere. However no common length1 center. Each D_i exact length2, any feasible q0 factors must lie in EACH S(D_i) by Section4. These supports respectively span z1..z4; z1,z2,z5,z6; z3..z6, whose triple intersection zero. Hence q0=0, contradicted by length(D_i)=2. Exact shared-product obstruction, no approximate gap claim.
The general projection algorithm and simple h1 tight-offset enumeration both decide these actual profiles. They are controlled easy constructed sources, not hard NP reduction; r and m may grow with actual field size fixed. YES witness can be verified on original group/OR3 rows; NO proof concerns true equivalent source equations, not an outer hull. No new physical numerical run.

### Genuine proper bounded-occurrence physical source and counts

Use previously independently audited D4 profile compiler from anchored sibling (same construction, no anchor aggregation chains). Each binary coordinate of X_i actual free rotation-axis group generator, Y_i free reflection-axis; Fgen=2m r s generators, arbitrary center phases. Each generator has a fresh inverse and identity result via one true multiplication plus identity pin. For every vertex every ordered row pair a,b and binary field coordinate pair u,v, three true forward multiplication factors on fresh outputs compute commutator [X_(a,u),Y_(b,v)] actual central r_D^(2xy). Count P=m r² s². Each feeds at least one full symmetric field output (nonzero field basis products). Let H0 number of binary multiplication structure constant ones. Each vertex has r² H0 actual monomial appearances across complete symmetric table (diagonal r plus ordered offdiagonal), each incidence edge uses its endpoint's output. Number J=s R_sym |E_graph| edge component aggregation chains, R_sym=r(r+1)/2, each from fresh pinned identity, successive true central multiplication of indicated commutator factors, final central pin given actual c_ij coefficient bit. Total H=3m r² H0 aggregation multiplication terms (degree3, NO anchor). 
Semantic group count g=3Fgen+3P+J+H, multiplication factors M=Fgen+3P+H, unary axis U_axis=Fgen and singleton U_single=Fgen+2J. Every group has actual factor incidences. Inverses/fresh forward products determine actual quotient/center outputs, final central pins enforce precisely (1) with no extra nonlinear restrictions, all free generators' centers independent given satisfying profile. Thus actual eliminated source chart truly equivalent to shared profile equations, not synthetic imposed rank conditions.

Use same true proper 8-state occurrence packet clone compiler: Kpkt=3M+U_axis+U_single, equality links Kpkt-g, each packet one actual factor plus <=2 true equalities. Prior verified 41 vars/62 packet rows, true multiplication448 rows, equality56 helpers/112 rows, axis8 helpers/16 rows, singleton14 helpers/28 rows. Physical counts

    n_bool=97Kpkt−56g+8U_axis+14U_single,
    n_rows=174Kpkt−112g+448M+16U_axis+28U_single.

Every indicator degree<=99, helpers<=4, rows proper distinct signed triples on actual labels. Every satisfying source word true group projection and converse actual physical backfill. Connected: all row-bit monomial commutators attached via true generator factors to edge aggregations, graph connected, inverse/intermediate/start/final group packets and clone paths/private helpers connected. YES and NO controls same sizes and factor structure, differing ONLY prescribed edge central output bits. No anchor, no disconnected inflation. Physical size polynomial in r,m,s, fixed occurrence bound99, ordinary OR3 not exact5/highgirth. Actual arithmetic layout verified from explicit recipe, no arbitrary blind raw source parser.

## Scope

This is an exact global shared-offset product-profile center solver without assuming unique target tuple or small profile affine residual rank. It exploits support nonincrease under K-linear projection and exact local complete membership. It applies to genuine arrays of complete profiles coupled by full identity/difference constraints, with measured low product length h and field bit dependence as (5). Arbitrary mixed linear output projections, general q profile CSP, non-removable perturbations and raw native chart semantic acquisition remain unresolved. No generic h bound or NP containment claim.
