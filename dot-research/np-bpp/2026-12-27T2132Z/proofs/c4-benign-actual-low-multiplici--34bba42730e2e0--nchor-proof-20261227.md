# Low multiplicity complete product profiles: exact Witt-length/rank image membership and constructive backfill, including characteristic two

2026-12-27. C4. Pure finite mathematics. Complement to the verified high-multiplicity matrix hyperbolic affine-image theorem and native robust-probe boundary. When multiplicity is too SMALL for full affine image, pure matrix-product/symmetrized-product complete local output does not require generic exponential local-menu enumeration: its true image has exact rank or quadratic-form Witt-length conditions, with constructive preimages polynomial in field bit size and row/matrix dimensions. For characteristic-two symmetric outputs including diagonals, bilinear polar rank alone is NOT enough (nonzero square on radical, or anisotropic residual plane); give elementary exact minimum product length, decomposition and lower proof by zero count. For alternating or Hermitian symmetrization, rank exactly gives minimum pairs; ordinary rectangular product rank standard. Actual affine perturbations only if a translation identity verified, not general arbitrary linear corrections (high multiplicity theorem handled those). Global profile coordination remains conditional on actual complete target profiles being available, e.g. unique affine solution or small residual output dimension; arbitrary simultaneous rank/Witt-constrained profile completion not solved. Strict genuine connected bounded-occurrence OR3 D4 source with h=1, arbitrarily large output rank and full affine span, two actual anchored target cases same polar rank2 but one YES hyperbolic, one exact NO anisotropic. This is not a generic hardness result, no NP inclusion.

## 1. Complete symmetric product output is a true quadratic form on coefficient coordinates

Let K=GF(2^s), explicit field arithmetic. Local actual variables of a pure hyperbolic-product profile are X,Y∈Mat_(r,h)(K), with h the number of pairs (small allowed). Output coordinates for a full symmetric coefficient table are

    g_aa = sum_l X_al Y_al,
    g_ab = sum_l (X_al Y_bl + X_bl Y_al)   for a<b.

A proposed COMPLETE table g defines a homogeneous quadratic form on a fresh test column z∈K^r,

    Q_g(z)=sum_a g_aa z_a² + sum_(a<b) g_ab z_a z_b.        (1)

The test column is only algebraic coefficient device, not an extra variable in actual problem. By ordinary field polynomial expansion, actual X,Y attain g iff

    Q_g(z)=sum_(l=1)^h L_l(z) M_l(z)                     (2)

as homogeneous quadratic form, where L_l=sum_a X_al z_a and M_l=sum_a Y_al z_a. Coefficients must agree, not just on an insufficient sample of field points. In K=GF(2), evaluation on all binary z still determines coefficients of this particular homogeneous form uniquely: z_a²=z_a, the diagonal gives the linear coefficient, offdiagonal quadratic; so no field-two ambiguity. Over all K, basis vectors and pair sums recover diagonal/cross coefficients directly, true equality of quadratic forms. Thus minimum number of allowed product pairs is exactly minimum product length of Q_g. Zero output length0. To handle fixed larger h, pad remaining X,Y columns zero. We now characterize that length explicitly and construct actual linear forms without enumerating K^r.

## 2. Characteristic-two quadratic form decomposition with radical

Write q for homogeneous quadratic form (1). Polar

    B(u,v)=q(u+v)+q(u)+q(v)

is alternating bilinear over K, its cross matrix computed from actual g (diagonal drops). Let rank B=2k and radical R of true polar (even rank standard by symplectic elimination: nonzero pairing splits nonsingular two-plane recursively). Compute a symplectic complement W to R with nonsingular alternating B on W, dimension2k, by ordinary alternating-form elimination. Every r∈R polar-orthogonal to all V, so q(r+r')=q(r)+q(r') and q(c r)=c² q(r). Therefore

    ell_R(r)=sqrt(q(r))

is a K-LINEAR form on R (Frobenius square root additive and sqrt(c²x)=c sqrt(x)), computed by evaluating on actual radical basis and field square roots. No conflation of polar radical with q-vanishing radical. There are two cases.

### 2.1 Nonzero radical square

If ell_R nonzero, choose r0∈R with q(r0)=1 by scaling a vector of nonzero q (square root inverse norm). Choose ordinary symplectic basis u_i,v_i on W with B(u_i,v_i)=1 and all cross pairs orthogonal. Replace each basis vector u_i by u_i+sqrt(q(u_i)) r0, same for v_i. Norm becomes zero because r0 in polar radical and q(r0)=1, in char2 the two equal q terms cancel. All polar pairings unchanged. Their projection onto V/R unchanged independent, so adjusted true 2k-dimensional subspace W' still symplectic complement. Pick radical basis r0 plus basis of ker ell_R (linearly independent since ell_R(r0)=1). In these genuine K-coordinates the full form is

    q = sum_(i=1)^k x_i y_i + z0².                       (3)

All cross terms with R vanish; other radical coordinates absent. This gives product length <=k+1 (one self-product z0*z0). Works even if W before adjustment was elliptic type; no additional anis plane term needed. For k=0 nonzero square length1. All transformations field linear and actual square roots known.

### 2.2 Totally singular radical

If ell_R=0, q vanishes on R and descends to nondegenerate quadratic form q_W on true symplectic complement, dimension2k. Need construct its hyperbolic plane decomposition, leaving at most one anisotropic binary plane, with exact type distinction. Use standard symplectic basis to start (only B). In one normalized B-plane with basis u,v, form in coefficients is

    a x² + x y + b y².

If a=0 or b=0 has obvious nonzero isotropic basis vector. Otherwise check whether a z²+z+b=0 in K: this is a true GF(2)-AFFINE LINEAR SYSTEM on the s binary field coordinates of z (squaring binary-linear). If solvable, (z,1) is nonzero isotropic. If none, no isotropic vector with y!=0 after scaling y to1, and y=0 case a≠0 forbids nonzero; thus that plane anisotropic. So isotropy of a two-plane mechanically tested without enumerating field.

For any current nonsingular form dimension>=4, get a nonzero isotropic vector as follows. Symplectic-decompose into orthogonal B-planes. If any plane isotropic, use its actual vector. If all anisotropic, choose any nonzero vectors p and r in two different planes, q(p),q(r) nonzero. Scale r by sqrt(q(p)/q(r)), so their nonzero norms equal. Their orthogonal sum has q=0 and is nonzero. Thus no high-dimensional anisotropic obstruction; an explicit isotropic vector available. Given isotropic u≠0, solve B(u,v)=1 for v by field linear algebra. Replace v by v+q(v)u: formula q(v+c u)=q(v)+c B(v,u)+c²q(u)=q(v)+c, so adjusted v isotropic and B unchanged. They form genuine hyperbolic plane, split orthogonal complement (nondegenerate because plane nonsingular), repeat. Stop at zero dimension or remaining dimension2, test as above. Outcome q_W decomposed into either all k hyperbolic planes or k−1 hyperbolic planes plus one anisotropic binary plane. Every split actual field basis computation. At most k splits, field operations polynomial in r,s. In hyperbolic case product length <=k. In anisotropic case last plane a x²+x y+b y² has explicit expression

    x(a x+y)+y(b y),

two products, so total <=k+1. If k=0 then q zero since radical totally singular, length0.

## 3. Exact minimum length lower proof (rank plus radical/type)

For any representation (2) by h products, map F:K^r->K^(2h), z↦(L_1,...,L_h,M_1,...,M_h) linear. Q_g is pullback of the split hyperbolic form Q_H(x,y)=sum_l x_l y_l and its nonsingular alternating polar of rank2h. Thus polar rank2k<=2h and h>=k. If h=k, rank forces F surjective onto K^(2k), and polar radical of Q_g is exactly ker F: for z in radical, Fz pairs orthogonally with all Fv hence with whole nonsingular output, so zero; converse immediate. Therefore q must vanish on radical, and induced quotient form IS isometric to split hyperbolic Q_H. In nonzero radical-square case h=k impossible, length>=k+1 (matching (3)). In totally singular radical case with anisotropic last plane, need prove quotient not isometric to all hyperbolic (regardless choice of decomposition). Use actual number of zeros invariant, elementary finite-field sign sum:

For any nontrivial additive character chi_c(z)=(-1)^Tr(cz) on K, c!=0, of a hyperbolic plane xy, sign sum over (x,y) is Q=|K|: x=0 gives Q, x!=0 inner sum zero by nontrivial character. For an anisotropic binary plane, only zero vector has q=0. By homogeneity degree2 and square-root scaling between any two nonzero field values, each nonzero value has same number of preimages, (Q²−1)/(Q−1)=Q+1. Hence sign sum against any nontrivial chi_c is 1+(Q+1)(−1)=−Q. For an orthogonal plane decomposition sign sums multiply across independent coordinates. Exact additive character average gives number of zeros of nondegenerate 2k-dimensional form:

    Q^(2k-1) + (Q−1) Q^(k-1)    all split hyperbolic;
    Q^(2k-1) − (Q−1) Q^(k-1)    one anisotropic plane.

These are distinct for k>=1. An isometry preserves zero count, so anisotropic-residual form cannot equal all split hyperbolic. This proves h=k impossible there, no dependence on arbitrary decomposition selection. Degenerate totally singular radical contributes same factor Q^dim R to number if comparing full forms, but quotient already sufficient.

Consequently the exact minimum product length is

    k       if radical q=0 and nondegenerate quotient split;
    k+1     if radical q nonzero OR nonsplit quotient.      (4)

Includes q=0, k=0 split. Both cases proven by actual constructions and true lower bound. In the nonzero radical case do NOT add a second bonus for possible original nonsplit complement, because adjustment by norm1 radical in §2.1 kills it. Characteristic2 distinction essential: polar rank alone misses both nonsplit and radical square. All decompositions known actual basis transformations; express their linear coordinate forms x_i,y_i,z0 and anis last x,y in original z coordinates by inverse matrix. Read off column vectors X_l,Y_l in (2), pad if needed and verify every requested actual output coefficient. Polynomial exact field arithmetic (square roots by repeated Frobenius, isotropy binary linear systems), no field cardinality enumeration. If requested h below exact minimum, verified no such product profile exists. This is complete full symmetric-output local profile membership/backfill, independent of global feature count r(r+1)s/2.

## 4. Other complete local matrix output types and translation criterion

### Ordinary rectangular product

Given complete Z in Mat_(r1,r2)(K), exact image of X Y^top with X r1-by-h,Y r2-by-h iff rank_K Z<=h. Necessity rank product; sufficiency Gaussian rank factorization Z=U V with U r1-by-t,V t-by-r2 for true t=rank, pad columns, Y=V^top. No linear corrections assumed.

### Alternating output only

If full output specified is alternating matrix G (offdiagonal symmetric entries, no independent diagonal product outputs) of X Y^top+Y X^top, its exact image iff rank_K G=2k<=2h. Indeed G is pullback/Gram of hyperbolic alternating form on K^(2h) by row vectors, rank upper. Conversely ordinary symplectic elimination brings G in congruence to k standard alternating two-planes and zero radical; use corresponding coordinate linear forms (coefficients) as paired products/wedges, equivalently factor G as F^top J F with J hyperbolic alternating size2h, F obtained by inverse basis transform into first k pairs. Choose row coordinates from columns F and verify. No condition on quadratic radical norms or Arf type because diagonal outputs explicitly NOT specified. Do not substitute this easier rank test for full symmetric-product table §1 (would ignore diagonal and fail true anisotropic example).

### Unitary Hermitian symmetrized output

Let K=GF(q0²) with bar and fixed subfield K0, actual prescribed full Hermitian matrix G with diagonals in K0. For actual X,Y r-by-h,

    G = bar(X) Y^top + bar(Y) X^top.

This is the Hermitian Gram matrix of r row vectors in true K^(2h) with hyperbolic Hermitian form gamma((x,y),(x',y'))=sum_l(bar x_l y'_l+bar y_l x'_l). Thus rank_K G<=2h necessary. It is also sufficient, including odd rank, with minimum h=ceil(rank G/2).
Proof use constructive Hermitian Gram elimination of previous unitary theorem: for any nonzero Hermitian restricted form find nonzero norm (basis diagonal or use p+a q with relative trace of nonzero offdiag), scale to norm1 by square root IN fixed field, orthogonal split, repeat until zero radical. Thus find K-coordinate congruence G=P^dagger diag(I_t,0) P (t=rank, dagger=bar transpose). Likewise nonsingular Hermitian hyperbolic space of dimension2h admits genuine orthonormal basis by same elimination (all Hermitian nondegenerate forms norm1-diagonalizable over finite quadratic extension; no anisotropic even-type distinction here). Let Q have those 2h orthonormal basis columns relative its hyperbolic Gram J, so Q^dagger J Q=I_2h. If t<=2h set F=Q[:,1:t] P[1:t,:]; then F^dagger J F=G. Interpret its columns as actual row vectors' paired coordinates X_a,Y_a, verify. This yields true complete local profile backfill with h=ceil(t/2) and zero padding. No field enumeration; same relative trace/square-root linear field operations. Unlike characteristic2 symmetric diagonal quadratic form, Hermitian specified diagonal is itself bilinear self-norm data and has no extra Arf case.

### Verified removable affine perturbations

The low-multiplicity exact tests above do NOT handle arbitrary binary-linear corrections of earlier high-multiplicity random recourse. They do handle a MEASURED removable-translation subclass. For actual pure quadratic map Q(X,Y) as above (or its full output table), if actual added linear function L(X,Y) equals pol_Q((X,Y), (X0,Y0)) for some fixed matrix shift (X0,Y0), then by exact polarization identity

    Q(X,Y)+L(X,Y)+c = Q(X+X0,Y+Y0)+Q(X0,Y0)+c.

All equations for existence of such actual fixed shift are binary linear in its entries (polar bilinear), compute by coefficient comparison on actual basis. If consistent, translate requested target by known Q(shift)+c, run exact pure profile test, inverse shift returned variables, verify actual entire expression. If inconsistent, no claim image membership by these pure tests. This covers actual affine origin changes and certain structured linear terms, not arbitrary linear corrections, not unknown partial profile. If full profile coefficient table is presented via injective linear output change, recover table by Gaussian; if only partial projection, membership becomes completion problem and not solved automatically by complete-table rank test.

## 5. Actual complete profile coordination, strict conditional scope

Suppose actual chart decomposes into independent local free variable blocks with zero cross polars and genuine complete product output tables as in §§1–4 (or verified removable shifts). Global actual target equations linear on those local COMPLETE output vectors. First solve their joint affine system in full output variables (including exact fields in binary coordinates). If inconsistent, exact NO. If it determines a unique profile tuple, run each exact local membership/backfill test; since genuine independent domains and literal global output equations, all local success yields real actual word, any failure exact NO. If residual affine profile dimension c small, enumerate its 2^c actual complete tuples and apply polynomial per-block exact tests; total 2^c polynomial chart work. More generally any verified solver for joint rank/Witt profile conditions can combine; merely outer linear hull feasibility is not enough. No general small c or efficient arbitrary matrix rank-constrained affine coordination claimed. This is a complementary low-local-multiplicity recourse to previous high-multiplicity full affine-image theorem: here images may be genuinely nonlinear or have enormous field-parameter counts, but given each complete profile we solve its exact existence and preimage in polynomial. Partial profile, large residual global coupling, arbitrary corrections remain separate.

## 6. Strict actual h=1 connected D4 source with same polar-rank YES and NO anchored profiles

Use true previous independently verified D4 group arithmetic packet compiler. Fix actual connected simple cubic graph on m vertices (prism works, m even), field K=GF(2^s) in explicit binary basis, r>=3 growing. At each vertex one field pair direction h=1: X_i,Y_i∈K^r free, all independent actual binary quotient bits. Define its complete symmetric product outputs

    G_(i,aa)=X_(i,a)Y_(i,a),
    G_(i,ab)=X_(i,a)Y_(i,b)+X_(i,b)Y_(i,a) for a<b.

No arbitrary linear perturbation or hidden constraints. Every actual graph edge imposes true field equality G_i+G_j=0 on each complete output coordinate. At one fixed root vertex pin the ENTIRE G_root to a specified input table G*. Thus actual connected equality equations uniquely determine G_i=G* for every vertex. Let R_sym=r(r+1)/2. Exact global output constraint span rank m s R_sym (edge incidence rank m−1 times field outputs, anchor adds remaining direction). The local image LINEAR SPAN is all complete output space: single entries obtainable as product X,Y with one row each (same row for diagonal, distinct for desired offdiagonal), scale arbitrary field coefficient. Thus affine/linear output span alone admits every G*, not exact membership. Here h=1 far below prior high-multiplicity matrix criterion for r growing. Relative actual polar algebra with standard B0 hyperbolic pair on row coordinates generated by diagonal matrices E_aa and symmetric E_ab+E_ba times trace dual scalars, graph projectors isolate vertex factors; full Mat_r(K) per vertex (same earlier proof). Local true multiplicity only one pair (two-dimensional multiplicity). No high-multiplicity affine-image saturation can be inferred; low-multiplicity exact form test needed.

Define two strictly comparable actual anchored outputs:
* YES target G* corresponds to Q(z)=z_1 z_2 (all other coefficients zero). Polar rank2, totally singular radical, hyperbolic, minimum product length ONE; choose X=e_1,Y=e_2 actual field vectors at every vertex (coordinate field1), true witness.
* NO target G* corresponds to Q(z)=z_1²+z_1 z_2+beta z_2², with beta in K having Tr_K/GF(2)(beta)=1. Such beta computed directly from a field basis since trace nonzero. Anisotropic binary plane: z_2=0 gives nonzero unless z_1=0; z_2!=0, divide by z_2² gives w²+w+beta=0, impossible since Tr(w²+w)=0, beta trace1. Other coordinates radical totally singular. Same polar rank2, but minimum product length TWO by (4), impossible h=1. Global true source NO. 
Optional third target Q=z_1 z_2 + z_3², polar rank2, nonzero radical-square, likewise min2. This shows both characteristic-two obstructions genuinely distinct from rank-only test on same actual h1 parameter. Output targets fixed by anchor; membership solved exactly by field polynomial operations, no exponential enumeration in r or field alphabet. No raw replay or outcome tuning. These are exact source YES/NO controls, not fixed-gap hardness stock.

### Actual proper bounded-occurrence ordinary OR3 realization and counts

Use same actual D4 commutator source compiler of earlier independently verified field/matrix arithmetic controls. Each binary coordinate of X independent rotation-axis generator (four actual categories), each Y reflection-axis generator, arbitrary central bits. No fixed opposite-axis constants needed (no linear observations here). Total Fgen=2m r s free generators. Each has its own fresh inverse and identity result, one true inverse multiplication and pinned identity. 
For each vertex i, every ordered row pair a,b and binary field basis pair u,v, create three actual intermediate/final group variables with three true forward multiplication factors computing commutator [X_(a,u),Y_(b,v)]. Actual central output r_D^(2 x y), independent of generator centers. Total P=m r² s² product commutators. All used, since each field basis product nonzero and contributes in at least one output coordinate for that ordered row pair, diagonal or unique unordered offdiagonal. Let H0 be number of nonzero binary structure constants for field multiplication in chosen basis (s<=H0<=s³). Each vertex full symmetric profile involves r² H0 ordered monomial appearances across its field output coordinates. For every physical semantic graph edge equation and each one of s R_sym binary output components, make fresh central aggregation chain from new pinned identity multiplying corresponding center-valued commutators of the two endpoints; final result pinned central0. Anchor G_root likewise one chain per output coordinate with specified target pin actual field bit; all chains nonempty. Number J=s R_sym(|E_graph|+1). Total aggregate multiplication factors H=(3m+1) r² H0 (cubic incidence3m plus anchor vertex once). Each chain J starts and H fresh result vars. Semantic group and multiplication counts

    g=3Fgen+3P+J+H,
    M=Fgen+3P+H,
    U_axis=Fgen,    U_single=Fgen+2J.

Unary singleton pins are inverse identities, aggregate identity starts, final output targets (including anchor), no extra fixed generator. Every group attached to actual factor. Product inverses/fresh forward intermediates exact unit pivots on their quotient/center values, final central pins impose exactly true field bilinear equations; quotient bits otherwise free, free generator central choices arbitrary given satisfying profile. This is actual elimination of true D4 rows, not abstract polynomial assumption.

Physical proper OR3 encoding retained exactly from prior audited compiler: one actual 8-state onehot packet per actual multiplication/unary occurrence, Kpkt=3M+U_axis+U_single; equality clone chains Kpkt-g true binary equality factors. Each packet 41 vars/62 OR3 rows, each true multiplication448 forbidden actual triples, equality112 rows and56 helpers, axis16 rows/8 helpers, singleton28 rows/14 helpers. Hence physical exact sizes

    n_bool=97Kpkt−56g+8 U_axis+14 U_single,
    n_rows=174Kpkt−112g+448M+16 U_axis+28 U_single.

Maximum actual indicator occurrence <=15+56+2·14=99, private helpers <=4, proper distinct signed OR3 clauses on actual labels. Every physical satisfying assignment projects to genuine D4 solution, each D4 exact state assignment true physical backfill (as earlier proved packet and factor truth encodings). Connected: within each vertex all product commutators feed original edge aggregations, field pairs and row pairs linked through actual generator/inverse/output group network; graph connected links those modules, anchor attached; clone chains and all private helpers attached. No disconnected inflate. For YES or NO anchor both physical counts identical (different singleton target labels only), source size polynomial in m,r,s, degree99 fixed; no exact5/highgirth or generic blind arithmetic-layout parser. This is actual controlled source family proving utility of low-multiplicity complete-profile test, no general NP inclusion.

## Scope

Exact constructive local product image membership: ordinary rank, alternating rank, characteristic2 full symmetric Witt length with radical-square and anisotropic distinction, Hermitian rank. Verified translation subclass only for linear corrections. Actual local complete target must be available, and true global output constraints still need coordination. High-multiplicity generic affine-image recourse and native robust-probe boundary remain separate; this new tool addresses genuine low-multiplicity nonlinear images polynomially on specified complete profiles. No generic small residual profile dimension, broad raw-native/source algorithm or NP containment.
