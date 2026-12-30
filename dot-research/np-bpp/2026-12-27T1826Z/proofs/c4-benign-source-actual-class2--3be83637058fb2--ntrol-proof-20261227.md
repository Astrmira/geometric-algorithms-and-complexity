# Actual class-two elementary-binary group charts: quadratic central-lift obstructions and exact Walsh counting with large quotient rank

2026-12-27. C4. This extends the actual coherent nonabelian Latin/center-extension theorem beyond enumeration of all quotient profiles. In a class-two group with elementary-binary center and quotient, an ordered section has a genuinely bilinear central cocycle; actual group isomorphism transports give quadratic section corrections. Eliminating all central variables yields explicit quadratic equations on the affine quotient parameters. Exact quadratic character sums decide and backfill when the measured number of independent obstruction polynomials is small, even with large quotient size and polar rank. A strict genuine proper bounded-occurrence D4 commutator-product source has quotient dimension 4m with one nondegenerate quadratic obstruction, exact counts, and exponentially many central lifts. Credit standard quadratic Gauss sums, C3 analogous actual wedge/bilinear character counting and the prior C4/NAV true center/quotient backfill; the new application is the actual class-two central obstruction system. No generic low obstruction count, no arbitrary group solver, no NP containment.

## 1. Actual coherent group chart and elementary-binary structure

Use the verified actual nonabelian Latin heap acquisition: each ordered multiplication relation becomes in common chosen per-coordinate group origins the true equation

c = k_0 theta_A(a) k_1 theta_B(b)

with actual constants in the output group, and actual group isomorphisms theta_A,theta_B into it. The order of multiplication is essential. Shared physical coordinate heaps are verified coherent, all original relation and private backfill tables retained.

In each actual group G_v verify its center Z_v by commutation and quotient Q_v=G_v/Z_v by cosets, and verify both CENTER and QUOTIENT are elementary abelian 2-groups (possibly trivial). This means their genuine finite products are commutative and every element squares to identity. Then choose actual binary bases in their explicit group tables by exact span/expression (or the verified elementary abelian presentation) so Q_v and Z_v become vector spaces over GF2. Their actual representative/coordinate maps are checked. Quotient abelianness means all commutators in G_v are central. We make no such elementary-binary premise for arbitrary nonabelian groups; the earlier general class-two quotient-enumeration backend remains applicable where appropriate.

Any group element g is uniquely s(q) times a central element z, for a true section s of quotient Q with s(0)=identity. We use a particular mechanically acquired section that exposes exact quadratic structure.

## 2. Ordered lifts give a bilinear central cocycle

Choose a quotient basis e_1,...,e_d and one actual group lift g_i∈G above each basis element. Define

s(q)=g_1^{q_1} ... g_d^{q_d}   in this fixed order, q_i in {0,1}.

This is a section because its actual quotient is q. Define the true center-coordinate cocycle

B(q,q')=central coordinates of s(q+q')^{-1} s(q) s(q').

It belongs to Z by the quotient property. The group operation in coordinates (q,z) meaning s(q) times central element z is exactly

(q,z) · (q',z') = (q+q', z+z'+B(q,q')).                         (1)

We prove B is bilinear over GF2 for this ordered section. Multiply the two ordered lift products s(q)s(q'). Move the second occurrence of g_i left past every later g_j of the first product as needed. Each commutator factor is central because G/Z abelian; a swap contributes its fixed actual central commutator power q_j q'_i, with j>i. Centrality permits collecting those factors in any order. Combining the two powers of each lift gives g_i^{q_i+q'_i mod2} times the central element (g_i²)^{q_i q'_i}, since its quotient generator has order two. The final ordered noncentral factors are exactly s(q+q'), with all extra factors central. Their center sum is a fixed sum of central vectors times pairwise products q_j q'_i and q_i q'_i, hence bilinear. In the binary center commutator inverse has the same coordinates; the actual chosen orientation can alternatively be retained explicitly. This is exact, not a truncated BCH approximation.

Mechanically compute the actual values B(e_i,e_j) and optionally verify (1) and B(q,q')=Σ q_i q'_j B(e_i,e_j) on all true quotient/group table entries. The proof gives the relation under the elementary-binary hypotheses; direct checks use only measured finite tables. No arbitrary non-bilinear section or odd-prime carry cocycle is assumed bilinear without separate verification.

For D4 in semantic presentation g=r^a s^b, write a=x+2z,b=y with x,y,z binary, and section r^x s^y. Multiplication (a,b)(a',b')=(a+(-1)^b a',b+b') gives

B((x,y),(x',y')) = (x+y)x'.

Indeed adding the two low r bits has carry xx' for y=0; for y=1 subtract the low x' and the borrow bit gives xx'+x'. Center coordinate is the high r-power bit. Its antisymmetric/symmetrized commutator term is x y'+y x', as used in the control below.

## 3. True group isomorphism transport is quadratic in quotient coordinates

Let theta:G_A→G_C be an actual known group isomorphism from coherent Latin coordinates. It maps center onto center and induces an actual linear isomorphism L:Q_A→Q_C and M:Z_A→Z_C, verified on the elementary group tables. With actual sections selected in both groups, define the center correction eta(q) through the actual identity

theta(s_A(q)) = s_C(Lq) eta(q).

The correction belongs to the center and eta(0)=0. It follows directly from preservation of products of two section values, using (1), that

eta(q+q')+eta(q)+eta(q')
  = B_C(Lq,Lq') + M B_A(q,q') =: D(q,q').                         (2)

Indeed the central component obtained by applying theta to s_A(q+q')B_A equals eta(q+q')+M B_A, whereas multiplying the two theta section values gives eta(q)+eta(q')+B_C. All signs coincide in GF2. The right-hand side is bilinear. Because the left-hand side comes from a real function and is symmetric with zero diagonal, D has those same properties (these can be verified exactly).

Consequently each coordinate of eta is an exact degree-at-most-two Boolean polynomial on quotient basis bits:

eta(q)=Σ_i q_i eta(e_i) + Σ_{i<j} q_i q_j D(e_i,e_j).           (3)

This follows by successively adding the basis vectors present in q and using (2) and bilinearity, with eta(0)=0. Thus the full isomorphism in section coordinates is

theta(q,z)=(Lq, Mz+eta(q)).

No hidden nonlinear higher-degree correction is asserted. Verify the polynomial table representation if working directly from actual finite group tables.

In any actual Latin equation c=k_0 theta_A(a) k_1 theta_B(b), use the genuine ordered constants and the operation (1) repeatedly. Its quotient equation is affine linear in quotient coordinates. Its central equation is linear in the central z variables, with constant coefficient linear maps, plus a polynomial of degree ≤2 in the quotient q variables: constants contribute fixed quotient/center values, θ contributes its linear/eta parts, and each multiplication adds a bilinear B between affine quotient partial sums. This is exact by composition; it never commutes a noncentral constant or drops representative terms.

Additional actual restrictions such as fixed full category states give fixed quotient and central coordinates; center-coset restrictions give fixed quotient with true affine central constraints. More generally a supplied exact relation may join this backend if its full truth table is verified equivalent to stated affine quotient equations and constant-coefficient center equations with quadratic quotient RHS. We do not presume every additional nonlinear relation has that form; otherwise use a separate exact backend or keep that part unresolved.

## 4. Eliminate quotient linear equations and all central variables

Stack the actual quotient affine equations and solve Gaussian. Inconsistency proves this chart infeasible. Otherwise parameterize all quotient profiles by free actual binary coordinates t∈F2^d (d now denotes their full free dimension). Substitute the affine quotient expressions into all central equations induced by the real multiplication relations and verified restrictions. Squarefree Boolean polynomial reduction t_i²=t_i yields the exact system

M z = Q(t),                                                       (4)

where M is a known constant binary matrix on all central-coordinate unknowns and Q(t) is an explicitly computed vector of degree-at-most-two polynomials. Its coefficients are actual from the coherent group chart; no guessed source phase. Constant field and matrix sizes polynomial in the explicit group/relation data.

Let Y be any basis of the full LEFT kernel of M, so Y M=0. For a given actual t, there exists a center lift z exactly when

Y Q(t)=0.                                                         (5)

This is the column-image annihilator criterion in finite-dimensional linear algebra. The converse is exact because the full left kernel spans the annihilator, so solve (4) by Gaussian after (5) passes. Every returned quotient and center word reconstructs actual group states using (1) and stored sections, and all original multiplication/other verified constraints and physical source clauses are checked.

Compute the coefficient vectors (constant, all linear, all squarefree pair terms) of the actual polynomials in (5). Gaussian row reduction in this polynomial vector space removes identical and dependent equations. Let k be their span rank, retaining a polynomial basis. If their span contains constant1 the system is immediately inconsistent; otherwise this same k-equation basis has exactly the true zero locus, because each original is a linear combination of basis functions and conversely. No quadratic monomials are treated as independent Boolean assignment variables for feasibility; only the equations' coefficient space is used.

Thus the true remaining nonlinear obstruction number k may be much smaller than quotient dimension d or than the left nullity of M (many left dependencies can yield identically zero or dependent actual polynomial obstructions). It is mechanically measured. No proof k is generically small.

### 4.1 Section invariance of the obstruction function (fixed chart/quotient coordinates)

Changing a section s_v(q) by multiplying it by any actual central function c_v(q) changes center coordinates z by the corresponding translation c(q) for the same actual group states. In (4) this changes the RHS by M c(q) (binary signs equal), with the same constant central matrix M. Therefore its LEFT-kernel obstruction Y Q(q) is unchanged as a FUNCTION of the quotient coordinates. This is an intrinsic center-lift compatibility function for the fixed coherent chart, not an artifact of a chosen representative. A non-bilinear section can obscure its polynomial presentation but not this obstruction. Changing center bases or independent left-kernel basis makes an invertible linear re-expression, and changing free quotient affine basis composes its polynomial functions with an invertible affine map; ranks of their function span preserved. These statements do not claim invariance across arbitrary unrelated group charts or changed physical constraints.

## 5. Exact polynomial quadratic character sum and small-obstruction counting

Let a quadratic Boolean polynomial on d free quotient bits be

q(t)=c+Σ_i a_i t_i+Σ_{i<j} b_{ij} t_i t_j.

Compute its exact integer exponential sum S(q)=Σ_{t∈F2^d} (-1)^{q(t)} by the following elementary elimination (standard quadratic Gauss sum technique, also related to earlier C3 actual wedge character counting).

If some pair coefficient b_{ij}=1, rename those variables u,v and write

q=uv+u L(w)+v M(w)+q0(w),

where the two L,M are affine linear and q0 quadratic in the remaining w. For any particular w,

Σ_{u,v∈F2} (-1)^{uv+uL+vM} = 2 (-1)^{L M}.

For example summing u gives zero unless v=L; at v=L it gives 2 times (-1)^{L M}. Therefore S(q)=2 S(q0+L M) on the remaining d−2 variables. The updated polynomial remains degree≤2, squarefree reduced exactly. Iterate. If no pair term remains, q is affine linear: sum zero if any linear coefficient nonzero, otherwise (-1)^constant times 2^(number of current bits). This computes S(q) in polynomial coefficient-arithmetic time (straight elimination polynomial in d) and polynomial bit length integer (magnitude≤2^d). No stochastic sign or cancellation estimate.

For the k true quadratic obstruction basis polynomials P_1,...,P_k, exact character orthogonality gives

# {t : ALL P_j(t)=0}
  = 2^{-k} Σ_{lambda∈F2^k} S( Σ_j lambda_j P_j ).                (6)

The character average is exactly the indicator of the zero syndrome at each actual t, so (6) is an exact nonnegative integer count. Compute it using 2^k polynomial-time quadratic sums; no enumeration of the 2^d actual quotient words. If zero no center lift exists. If positive, fix actual independent quotient coordinate bits t_i one by one: substitute zero and recompute the exact count; if positive choose zero, otherwise choose one (the previous count was positive). This conditional-count self-reduction returns an actual satisfying t using at most d such count tests. Substitution preserves degree≤2. Then solve (4) for a genuine central word and backfill original groups/physical clauses. The count measures feasible quotient profiles, not the number of center or private-helper completions; it suffices for existence.

Hence verified k=O(log N) gives polynomial exact solving (polynomial group/table sizes assumed), k=O(log² N) gives deterministic quasipolynomial, regardless of d, central free dimension and quadratic polar rank. No universal favorable k. This is a structured class-two lift solver, not an arbitrary quadratic equation solver with unbounded independent equation number.

A complementary exact measured parameter is the common quadratic radical. For each P define its polar bilinear form B_P(u,v)=P(u+v)+P(u)+P(v)+P(0). Compute the intersection of their radicals R={h:B_P(h,v)=0 for every v and P} by binary elimination, codimension r. On each chosen coset t0+R, every P becomes affine on R (its quadratic polar part on R vanishes and cross polar term with t0 vanishes). Thus enumerate the 2^r cosets and solve a genuine linear equation system there. This can be cheaper when r small. The character method above works even when r large and k small, as the strict control demonstrates.

## 6. Strict actual D4 commutator-product control: huge quotient and polar rank, one obstruction

Use the genuine D4 group presentation of §2, center GF2 and quotient F2². For m≥2 introduce m independent pairs of D4 category variables A_i,B_i. For each i create distinct category variables U_i,V_i,I_i^A,I_i^B,P_i,Q_i,C_i and the actual multiplication relations

A_i U_i = I_i^A,     B_i V_i = I_i^B,
A_i B_i = P_i,
P_i U_i = Q_i,
Q_i V_i = C_i,

with actual unary restrictions I_i^A=I_i^B=identity. Every multiplication relation has three DISTINCT group variable IDs and is a full Latin relation before unary restriction. Thus U,V are inverses and C_i is the usual commutator A_i B_i A_i^{-1} B_i^{-1}. Create aggregate product chain D_2=C_1 C_2, D_j=D_{j-1} C_j for 3≤j≤m, each new actual distinct output label, and restrict final D_m to central element (r²)^b for any fixed b∈{0,1}.

This is an actual coherent group relation instance; its multiplication output roles and input orders may be specified by the verified arithmetic layout for this control, without supplying any satisfying word. The earlier D4 binary grid proof gives a separate blind orientation/packet acquisition result; here we do not claim a blind reconstruction of arbitrary commutator-circuit wiring.

### 6.1 Quotient and central elimination, actual exact counts

In the quotient F2² write A_i coordinates (x_i,y_i) and B_i coordinates (u_i,v_i). All 4m bits are independently free: inverses have same quotient as their input (binary), product quotients forced by sums, each commutator quotient becomes zero, and the aggregate/final identity quotient conditions impose nothing else. Thus the quotient linear system has exactly 2^{4m} profiles, not a small quotient family.

In the actual D4 law of §2 the commutator center bit is

B((x_i,y_i),(u_i,v_i)) + B((u_i,v_i),(x_i,y_i))
  = y_i u_i + v_i x_i.

It is independent of the input center bits. This follows directly from the actual class-two multiplication law (or compare A_i B_i and B_i A_i, whose quotients match and central discrepancy is the displayed sum, then multiply by inverses in the shown order). All C_i lie in the center, so their aggregate center adds. The final central target restriction is therefore exactly ONE quadratic obstruction

Q = Σ_{i=1}^m (x_i v_i + y_i u_i) = b.                           (7)

For any input quotient choices, the central coordinates of every A_i,B_i are independently free; all derived category states U,V,P,Q,C,D are uniquely fixed by actual multiplication and inverse equations, and both identity inputs fixed by pins. Thus eliminating the center variables can leave only (7), with rank-one actual nonzero polynomial span: explicit elimination expresses each intermediate linearly in preceding centers plus known quadratic quotient terms, then substitutes into the final central pin. No other lift requirement remains. This is a constructive check of the measured k=1, not inferring it from a known satisfying word. The polar form of (7) is nondegenerate on all 4m free quotient bits (two independent cross pairings per term), so its common radical is zero: both complete quotient enumeration and radical-coset enumeration would cost 2^{4m}. The small obstruction count algorithm instead uses two quadratic character sums.

Exact count: for a fixed pair (x_i,y_i)=(0,0) the sum over u_i,v_i of (-1)^{x_i v_i+y_i u_i} equals four; for any other pair the nonzero linear phase is balanced, giving zero. Thus the exponential sum per independent module is 4, and S(Q)=4^m=2^{2m}. Equation (7) has exactly

2^{4m-1} + (-1)^b 2^{2m-1}

genuine quotient profiles. For each such profile, the 2m input center bits of A_i,B_i are freely assignable, giving precisely 2^{2m} categorical group assignments per profile (derived category labels uniquely forced). Thus the total number of genuine CATEGORY assignments is 2^{2m}(2^{4m-1}+(-1)^b 2^{2m-1}). Actual Boolean private-helper completions may have further multiplicity; this count does not pretend to include them. Both target choices b are tested by the same exact character count, and actual t and center state backfill give genuine witnesses, not supplied targets.

### 6.2 Physical proper OR3 encoding and degree/count audit

Use the actual onehot-eight category encoding from the preceding D4 grid proof: six proper AL1-chain clauses with five private helpers, and for each of 28 indicator pairs two actual AMO ternary rows with their own helper and opposite signs. This gives 62 owned physical rows and 41 actual variables (eight indicators plus 33 helpers) per group variable; each indicator occurs 15 times in its owned gadget, helpers degree2. True local zero-loss states exactly onehot.

Each actual multiplication constraint on three such distinct groups is encoded by its 448 proper negative OR3 clauses for all forbidden category tuples of the full D4 Latin table, as before. Each category label appears in 56 of these rows per factor. A unary restriction to a specified category (identity or final central target) is separately encoded by forbidding the other seven categories, each with four proper clauses (¬indicator OR ±p OR ±q) using two private fresh helper labels. Thus 28 actual physical rows and 14 helpers per such pin, true exact category restriction.

There are 9 group variables and 5 multiplication factors per commutator module, m−1 additional group variables D_j and m−1 aggregate multiplication factors. Total group variables 10m−1, multiplication factors 6m−1, unary singleton restrictions 2m+1. The complete physical source counts are

actual variables = 41(10m−1)+14(2m+1)=438m−27,
actual rows = 62(10m−1)+448(6m−1)+28(2m+1)=3364m−482.

Each actual group variable participates in at most two multiplication factors: input/inverse labels reused at most twice, each intermediate appears as output and next input, final pin group only once, identity-output groups once. Thus each indicator degree at most 15+2·56=127 for unpinned twice-used groups; pinned groups used once have degree at most 15+56+4=75. Helpers degree2 or4. Maximum occurrence127 fixed, not exact-five. Every original clause is proper with distinct labels, signed scopes distinct: fresh private helper labels per onehot/pin clause group, and actual multiplication constraints have distinct triples of group IDs with their own forbidden categorical indicator choices. In particular all factors listed in §6 share only intended group state IDs, not actual row ownership. The physical incidence connected via the five multiplication rows per module and the aggregate chain, plus internal onehot and unary helpers. Not a claimed high-girth or high-width source in this particular commutator-chain control; its strict separation is huge quotient/polar rank versus one actual nonlinear obstruction.

The algorithm consumes the actual verified categorical multiplication factors and full unary pins; all physical subgroup/group tables can be checked by their actual rows, all returned category assignments expanded to onehot indicators and genuine helper completions. There is no hidden target. This is an analytic actual control, not a new numerical benchmark. Its easy special structure does not imply any general source approximation or runtime lower.

## 7. Scope

The nonlinear obstruction basis is an explicitly computable piece of a genuine coherent class-two elementary-binary group chart. It can remain high in arbitrary local relations or group networks; no universal low k or common polar codimension is proved. Group multiplication graphs still are not generally preserved by the learned heap, and no Mal'tsev CSP solver is invoked for this nonabelian multiplication step. Other center exponents/cocycles or additional nonquadratic constraints require different reasoning. Exact source/native physical backfill is only as in the stated verified categorical source relations and earlier compiler conditions. This is a new algebraic route to avoid enormous quotient enumeration when actual quadratic obstruction rank is small, not an NP containment theorem.