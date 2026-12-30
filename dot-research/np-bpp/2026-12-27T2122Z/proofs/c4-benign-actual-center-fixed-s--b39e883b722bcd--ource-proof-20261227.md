# Matrix hyperbolic recourse for all center-fixed simple adjoint types: symmetric tensor multiplicity, alternating core and genuine symplectic-type source

2026-12-27. C4. Pure finite algebra. Companion to actual noncommuting matrix hyperbolic rank-count recourse (28,618B) and mechanical simple matrix-unit acquisition (22,435B). The prior bank extraction used transpose-compatible units, so excluded a simple factor whose actual center-fixed involution has ALTERNATING natural Gram S. Here remove that restriction. Arbitrary verified matrix units from previous polynomial randomized acquisition suffice. The actual K-valued full B0 form factors EXACTLY as symmetric natural S tensor symmetric multiplicity form gamma; no alternating assumption on gamma when S alternating. The local actual linear-quotient core is intersected with the K-linear zero-self-norm hyperplane; its restricted gamma is a true alternating form and sufficient symplectic rank produces the same genuine private matrix bank. Actual relative coefficient matrices S T_j symmetric, even when T_j not symmetric. Thus center-fixed simple symplectic-type factors can give full affine images and verified recourse in polynomial time, with measured multiplicity/kernel rank. Explicit genuinely physical connected bounded-occurrence D4 OR3 source whose algebra is FULL Mat_r(K) with alternating S and NONalternating gamma, and which previous transpose-unit test must reject; new recourse passes. No generic arbitrary-algebra/involution guarantee, no unitary claim, no NP inclusion.

## 1. Actual simple matrix factor and its natural adjoint Gram

Take actual binary quadratic map q on verified free chart V, actual B0 nonsingular alternating, relative polars T_j=B0^-1 B_j. Work on one actual selfadjoint central block of a verified simple matrix factor A≅Mat_r(K) containing the restricted T_j, K finite field characteristic2 acting by actual central matrices. Distinct such central blocks B0-orthogonal and T_j invariant as previously; global q cross polars vanish, exact sum of local maps plus constants. Require K fixed pointwise by adjoint * with respect to actual B0. This is the CENTER-FIXED (first-kind) scope; no assumption of arbitrary involution. Arbitrary actual matrix units E_ab satisfying usual products and spanning A with K scalars available or acquired by previous random simple-eigenvalue/CRT theorem (verified true full Mat factors). No requirement E_ab^*=E_ba here. Natural matrix coordinates of each T_j exactly computed.

Previous mechanical unit theorem proved, using actual K-linear algebra automorphism tau(T)=(T*)^top, that there is an actual nonsingular SYMMETRIC natural r-by-r matrix S over K such that

    T* = S^-1 T^top S.                                   (1)

In brief tau inner by applying its images of units to a nonzero seed of tau(E_11) and forming a natural basis; involutivity makes S^-1 S^top scalar rho and rho^2=1 forces rho=1 in characteristic2. All tests on actual matrices. This works whether S alternating or not. The previous orthonormal basis conversion was deliberately restricted to NONalternating S. We no longer need it. We only retain (1) with genuine actual units and symmetric nonsingular S. If K not fixed, anti-automorphism may be semilinear, this proof not applicable. If block not a true verified full matrix algebra, return UNKNOWN. Field size need not be enumerated.

Actual V is a faithful module, identify it K-linearly with U^r where U=E_11 V and u=(u_1,...,u_r) maps to sum_a E_a1 u_a. This is true direct sum of images E_aa V, not necessarily B0-orthogonal individually; E_a1 maps U bijective onto that summand with inverse E_1a. Standard unit multiplication verifies the natural action T on row coordinates.

Because K acts selfadjoint, actual B0 is K-balanced. Using trace pairing recover K-valued nondegenerate alternating bilinear form beta_V by

    Tr(k beta_V(v,w))=B0(kv,w) all k in K.

As previously proved, trace pairing nondegenerate, beta_V K-bilinear and nondegenerate. Alternating because Tr(k² beta_V(v,v))=B0(kv,kv)=0 and Frobenius onto. Also for EVERY T∈A,

    beta_V(Tv,w)=beta_V(v,T* w).                           (2)

Indeed multiply first input by arbitrary k, commute k with T, use actual B0 adjoint, then trace nondegeneracy. This balances even non-selfadjoint matrix units.

## 2. Exact tensor multiplicity form S tensor gamma

For fixed u,v in U, define natural r-by-r K matrix C(u,v) with entries

    C_ab(u,v)=beta_V(E_a1 u, E_b1 v).

By (2), for any natural T∈Mat_r(K) and arbitrary field coefficient column vectors x,y, pairing T acting on x⊗u against y⊗v gives x^top T^top C y, and right side x^top C T* y. Hence

    T^top C = C T* = C S^-1 T^top S   for EVERY T.

Therefore C S^-1 commutes with all matrices, lies in field scalar center. So unique

    C(u,v)=gamma(u,v) S                                   (3)

with gamma:U×U->K K-bilinear (take fixed nonzero entry of S and divide corresponding C entry to compute). This is an exact structural identity on actual block, not assumed multiplicity form. Can independently check it on actual K-basis of U via polynomial matrix arithmetic. Since beta_V and S symmetric, C(v,u)=C(u,v)^top implies gamma symmetric. If u annihilates all multiplicity v under gamma, then every E_a1 u pairs zero against all V by (3), so nondegenerate beta_V and E_a1 injective imply u=0. Thus gamma nondegenerate. In coordinates,

    beta_V((u_a),(v_b)) = sum_(a,b) S_ab gamma(u_a,v_b).   (4)

If S NONalternating, some S_aa!=0, beta_V alternating gives S_aa gamma(u,u)=0, so gamma alternating. This recovers previous orthogonal-type multiplicity symplectic form after natural basis normalization. If S ALTERNATING, no such implication: gamma may be nonalternating symmetric, while S tensor gamma is still alternating (diagonal row terms zero, offdiagonal cancel in self-pairing). Both possibilities allowed. We need correct treatment of that norm below; assuming gamma alternating here would be a serious error.

For actual relative T_j selfadjoint, T_j^top S=S T_j by (1). Set M_j=S T_j, symmetric over K. Then the original actual jth scalar polar on this block is

    B_j(u,v)=Tr(beta_V(T_j u,v))
            =Tr(sum_(a,b) (M_j)_ab gamma(u_a,v_b)).        (5)

Matrix coefficients M_j not assumed alternating in general (actual scalar B_j alternating imposes appropriate consistency, automatically verified from original polars). They ARE symmetric because T_j selfadjoint. This is the correct coefficient pairing for matrix output when S not identity; using T_j directly without S could fail.

## 3. Actual linear quotient observations and alternating multiplicity core

Let E be actual binary equation/profile output space, q_i(v)=q(v)+q(0) on current block (so origin zero). Define

    pi:Mat_r(K)->E,
    pi(Z)_j=Tr(sum_(a,b)(M_j)_ab Z_ab),    P=im pi.

By (5) all true polar output values lie in P, taking actual matrix entries gamma(u_a,v_b). Thus L:V->E/P, L(v)=q_i(v) mod P is a genuine binary-LINEAR map. If P=0, local q_i linear and solve directly. Otherwise compute actual multiplicity subspace

    C={u in U : L(E_a1(k u))=0 for every a, all k in K}.

As before test field basis k only, stack actual linear equations, C K-linear. For any u_a in C the vector sum E_a1 u_a lies in ker L. No imposed independence of output linear observations across rows.

Now restrict to

    C_alt={u in C: gamma(u,u)=0}.                          (6)

This is K-LINEAR over finite field char2 even for nonalternating gamma. Indeed ell(u)=sqrt(gamma(u,u)) is K-linear: gamma(u+v,u+v)=gamma(u,u)+gamma(v,v) by symmetry and char2 cancellation, Frobenius square root additive; gamma(k u,k u)=k² gamma(u,u), so ell(k u)=k ell(u). Compute ell on a K-basis of C using exact square roots via Frobenius exponent; (6) is its kernel. Codimension at most one in C. Its true restricted gamma is alternating (and symmetric) though not necessarily nondegenerate. If gamma|C alternating already, C_alt=C. If not, rank loss from C to C_alt at most two: basis C_alt plus one extra vector, restricting its symmetric matrix removes one row and column, rank can drop by at most two. Compute restricted alternating rank exactly over K (no probabilistic norm filter). If it is >=2h for some h>=2r+3, obtain h actual mutually orthogonal genuine K-hyperbolic pairs p_l,q_l within C_alt by symplectic elimination, normalize pairings1. If rank insufficient, criterion fails, not original NO.

Use actual linear injection of the matrix bank

    phi(X,Y)=sum_(a,l) E_a1 ( X_al p_l + Y_al q_l ),
    X,Y in Mat_(r,h)(K).

Actual independence of multiplicity pair coordinates and distinct row images makes this injective. Since all p_l,q_l in C, image lies in ker L. For two bank inputs, gamma(u_a,v_b)=sum_l (X_al Y'_bl + Y_al X'_bl). In (5), M_j symmetric, so true polar output equals

    pi(X (Y')^T + X' Y^T).

Thus this is the same VERIFIED private matrix hyperbolic bank condition of preceding theorem, even when S alternating and gamma nonalternating on full U. To get actual requested output e with e mod P in im L, solve actual L(v0); shift along phi, q_i(v0+phi)+q_i(v0) in P and same polar, hence difference from pi(XY^T) linear. Choose binary section of pi, lift arbitrary F2-linear A(X)+B(Y); previous matrix rank-count lemma with h>=2r+3 produces random X whose true Y map onto Mat_r(K) with probability>=11/15, verify rank/Gaussian any desired matrix lift Z. Arbitrary origin shifts and linear observations accounted. Therefore full local image is precisely inverse image in E of im L modulo P, an actual linear subspace, not just its span. Global orthogonal block composition gives true affine image by Gaussian and independent verified local recourse, as before. Random operation complexity polynomial in explicit matrix dimensions and s=log field size; no field enumeration. Deterministic conditional expectation option if sr² small as previous theorem.

Importantly this requires only arbitrary genuine matrix units plus measured center-fixed symmetric S and alternating-core rank. It extends previous transpose-compatible-unit recursion to alternating S WITHOUT finding transpose-compatible units (impossible there). It does not assume all simple factors or V reveal enough multiplicity; no unitary-type or arbitrary nonsimple algebra claim. Actual acquisition of units is previous randomized polynomial under verified simple-factor scope; S construction exact.

## 4. Strict actual symplectic-type noncommuting D4 source carrier, full matrix algebra and nonalternating multiplicity form

Construct true connected bounded-occurrence ordinary OR3 source using previously verified actual D4 arithmetic packet encoding. This exhibits a genuine alternating natural adjoint block, which cannot pass earlier orthonormal transpose-unit test yet satisfies new tensor recourse. It is an explicit arithmetic/control family, no hard generic reduction, no new physical replay.

Let G connected proper simple cubic graph on m vertices (e.g. prism two cycles and matching, m even). Divide matrix row index set of total r into two disjoint sets A,B of sizes p,q, each EVEN and at least two (so r=p+q>=4). Choose a fixed partner involution a->bar a on each separate set, pairing rows within that set. Let S be corresponding symmetric permutation matrix swapping partners, an actual nonsingular ALTERNATING natural form (zero diagonal) over K=GF(2^s). Choose multiplicity t>=4r+10. At vertex i use actual independent free field variables Z_(i,a,l) for every row a∈A∪B and column l=1,...,t. True binary coordinate dimension mrts. For each cross pair a∈A,b∈B define field output

    g_(i,ab)=sum_(l=1)^t Z_(i,a,l) Z_(i,b,l).

Also observe last multiplicity column

    ell_i=(Z_(i,a,t))_(a∈A∪B).

Impose true field coordinate equalities on each actual graph edge ij

    g_i+g_j=c_ij,
    ell_i+ell_j=d_ij                                    (7)

with known supplied constants (e.g. zero, or consistent vertex potential differences). Global output equation coefficient span for consistent constants has rank s(pq+r)(m-1): cross row product polar coefficient matrices E_ab+E_ba independent over K (support in distinct unordered pairs), binary trace dual coordinates faithful, separate vertex tangent blocks independent, ell observations independent linear, and graph incidence rank m-1. Thus not a small global feature-rank construction.

On vertex block natural row module U^r with U=K^t, let gamma be identity bilinear form on multiplicity U (sum of elementwise products), symmetric nondegenerate NONalternating. Define actual binary reference B0 = trace of S tensor identity on this block and direct sum across vertices. This is nonsingular alternating: S alternating, identity symmetric, so full self-pair zero; trace pairing nondegenerate gives actual binary nonsingularity. Actual matrix units act on row index, with adjoint T*=S^-1 T^top S. This is genuine alternating natural S (not transpose-compatible type), while induced gamma from (3) is exactly identity, because V form chosen so. For each true cross output g_ab its relative polar operator is

    T_ab = S^-1(E_ab+E_ba)= E_(bar a,b)+E_(bar b,a),

times relevant field dual trace scalar. Selfadjoint because S T_ab symmetric. Observed ell outputs linear, zero polar.

### Full generated algebra, not assumed noncommuting block labels

On a vertex consider the cross generators T_ab, a∈A,b∈B. For distinct within-A indices i,c, choose a=bar i so c≠bar a, any b∈B and d=bar b. Multiply

    T_ab T_(c,d)
     = E_(bar a,c) = E_(i,c),

because expansion has two possibly nonzero terms: E_(bar a,b) E_(bar d,c) gives desired term since b=bar d, while E_(bar b,a) E_(bar c,d) vanishes since a≠bar c. Other products cross A/B index mismatch. Thus all offdiagonal within-A units generated. Similarly swapping the roles generates all offdiagonal within-B units. Each group size>=2, their products E_ij E_ji generate individual diagonals within it. Sandwiching T_ab by E_(bar a,bar a) and E_(b,b) now isolates E_(bar a,b); similarly opposite cross units. All natural matrix units generated, with field coefficients because trace dual basis of output components spans K and gives scalar1 and any specified scalar on a generator. Thus full Mat_r(K) (noncommuting, not mere formal operator upper bound).

In actual graph equations (7), each edge relative operator acts by same T_ab scalar on its two endpoint blocks, zero elsewhere. Using the above local products within that SAME edge's generators gives all local units simultaneously on its two endpoints, zero outside. Summing its diagonals gives identity exactly on the edge endpoint pair. These particular edge projectors commute. Distinct vertices' incident edge sets differ (simple cubic, at most one common edge and degree3). Products of edge projectors/complements isolate every vertex identity. Multiplying with an incident edge's generated matrix units gives all Mat_r(K) on that vertex with zero elsewhere. Reverse inclusion immediate, so generated actual algebra EXACT product of Mat_r(K) over vertices. Center K fixed under adjoint, each vertex central idempotent selfadjoint. Previous arbitrary matrix-unit acquisition succeeds conditional randomized polynomial. Actual adjoint Gram S is alternating invariant under natural change of basis/congruence, so previous transpose-compatible nonalternating conversion rejects even though full matrix factors acquired; this is not a fake missing factor.

### Actual alternating-core bank in this symplectic-type factor

From (5), M_j matrices are cross-coordinate E_ab+E_ba times trace scalars; pi of arbitrary Mat_r(K) has full cross-output incidence image K^(pq) at this vertex (choose cross entries one orientation arbitrarily, reverse zero), zero linears ell. Thus L mod P is precisely actual last-column contribution ell to its incident constraints. Multiplicity core C is (at least, indeed equals under all incident observations) first t-1 free columns, last coordinate zero. Gamma identity there. Its zero-self-norm condition is

    sum_(l=1)^(t-1) u_l²=0  iff  sum_l u_l=0.

This hyperplane has dimension t-2 over K and alternating restriction. Rank >=t-3: nondegenerate identity on t-1 dimensions loses at most two under codimension1 restriction. As t>=4r+10, t-3>=4r+7, hence enough even alternating rank for h=2r+3 hyperbolic pairs. Thus Section3 mechanically obtains sufficient private bank, despite full multiplicity gamma not alternating. True affine local image contains all indicated cross outputs and arbitrary last observation ell. Matrix recourse solves globally consistent (7) by Gaussian with local verified preimages. If asked output inconsistent, actual affine image provides exact NO under true arithmetic source equivalence. This extends previous actual noncommuting carrier to a genuinely different invariant adjoint type. It remains an easy explicitly structured source via its arithmetic layout; no broad hard source solve.

### Genuine bounded-occurrence OR3 encoding counts

Use true D4 arithmetic packet encoding from prior independently audited field/matrix controls. For every binary coordinate Z of a row in A use independent rotation-axis group generator (four allowed states, quotient bit z); for row in B use reflection-axis generator. No need equality alias across axes because only cross products used. Their centers independent. Add two fixed actual opposite-axis singleton generators r_D,s_D to represent observation bits via commutator. Generator count Fgen=m r t s free, G0=Fgen+2 total. For each generator add actual inverse group and identity result, one true multiplication factor and pinned identity; group count3G0 at this stage.

For every vertex, cross pair a∈A,b∈B, multiplicity column l and field basis coordinates u,v, compute actual three-multiplication commutator of its rotation and reflection generators, with fresh intermediates, central result r_D^(2 z_a z_b). Count m p q t s² such commutators. For each row last coordinate bit also one genuine commutator with fixed opposite-axis generator, count mrs, yielding its linear observation bit. Total P=m p q t s² + mrs commutators, each 3 fresh group vars and 3 multiplication factors. All product commutators feed at least one specified field output coordinate because product of nonzero field basis elements nonzero. Last observation commutators directly used.

Let H0 integer number of ones among structure constants of binary field multiplication (s<=H0<=s³). For each graph edge and binary coordinate of (7), actual aggregation chain from fresh pinned identity sequentially multiplies precisely relevant central commutators of the two vertices, final result pinned r_D^(2 desired bit). J=s(pq+r)|E_graph| nonempty chains. Total aggregation multiplication factors

    H=3m(p q t H0 + r s)

since each vertex contribution repeated at its three graph incidences. Each chain one fresh start and one fresh result per multiplication. Every generator bit used (each row has nonempty opposite side, every product basis pair contributes) and every last observation bit directly represented. Thus semantic group count g=3G0+3P+J+H, multiplication count M=G0+3P+H, axis restrictions U_axis=Fgen, singleton restrictions U_single=2+G0+2J. Every semantic variable has factor incidence.

Apply previous true 8-state categorical packet per actual multiplication/unary occurrence, Kpkt=3M+U_axis+U_single, equality chain between successive occurrences of same semantic group, Kpkt-g equality factors. Each packet onehot 41 Boolean variables/62 rows; multiplication 448 forbidden proper OR3 tuples, equality 112 rows/56 helpers, axis16 rows/8 helpers, singleton28 rows/14 helpers, exactly earlier verified encoding. Physical counts

    n_bool = 97Kpkt-56g+8U_axis+14U_single,
    n_rows = 174Kpkt-112g+448M+16U_axis+28U_single.

Every indicator degree <=15+56+2·14=99, private helpers <=4, all signed clauses proper on distinct physical labels and rows distinct. Every satisfying Boolean word projects to exact intended group constraints; every satisfying group word has actual original-row backfill. Inverse and commutator intermediate products have fresh unit center/quotient output eliminated; final aggregate products central identically, so quotient free bits indeed Z, no extra nonlinear constraints beyond true central equalities (7). Each free generator center arbitrary for a valid Z. All local product commutators attach to actual graph edge aggregation chains, joining multiplicity columns and both row groups (nonempty cross products), graph connected; actual fixed-axis/inverse/private helpers and clone chains attached. No disconnected rank-inflating padding. Size polynomial in m,r,t,s, physical occurrence bounded99. Explicit verified arithmetic layout as previous controls, no arbitrary raw-source parser, exact5 or highgirth claim. No new physical run; counts analytic and prior true factor compiler incorporated.

## 5. Scope

For measured simple full matrix algebra factors with center fixed by adjoint and actual sufficiently large alternating multiplicity core, no need orthogonal-type involution or transpose-compatible units. The true tensor form proof (3) and norm-zero subspace (6) cover symmetric alternating natural S and nonalternating multiplicity gamma rigorously. All actual matrix-product polar coefficients symmetric after S multiplication, so previous rank-count recourse applies despite noncommuting original relative operators. If natural adjoint unitary nontrivial center, simple-factor acquisition fails, actual S tensor conditions not satisfied, or private core has insufficient alternating rank, no general result inferred. Exact affine image only when verified criterion. This is a strict noncommutative semantic extension, not arbitrary NP containment.
