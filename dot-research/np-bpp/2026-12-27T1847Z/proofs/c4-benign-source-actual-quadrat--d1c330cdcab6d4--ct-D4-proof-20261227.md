# Actual quadratic obstruction Hensel recourse: acquire the polar centroid nilradical, filter by ideal powers, then lift through exact coarse-dependent linear derivatives

2026-12-27. C4. The preceding centroid idempotents and self-adjoint operator algebra split some true quadratic source charts. Here we exploit the opposite type of algebra: a local NONSEMISIMPLE polar tensor centroid with no nontrivial idempotents. Acquire its nilradical by an exact binary Frobenius kernel; its ideal powers give simultaneous actual domain/output filtrations. When the true quadratic function respects those filtrations, the next-layer correction is exactly LINEAR, and its derivative depends ONLY on the coarsest actual quotient profile. Verified surjectivity of every layer yields exact Gaussian Hensel-style lifting and an exact count of all lifts above that base, no nonlinear higher-layer search. Strict proper bounded-degree D4 commutator source realizes multiplication in the truncated ring GF2[t]/(t^k) with a unit target: k actual independent quadratic obstruction equations, 2k quotient bits, zero common radical, centroid precisely the local ring with a genuine nilpotent ideal, but deterministic polynomial source-word construction through the acquired filtration. No generic favorable nilradical, preservation, coarse dimension, derivative surjectivity or NP inclusion.

## 1. Actual quadratic chart and its acquired full tensor centroid

Start from a complete actual binary quadratic equation chart P(v)=0 on V=F2^d with output E=F2^k. In the coherent class-two D4 source this is the full left-null obstruction of the real constant-coefficient center system, after exact quotient Gaussian elimination. All original physical row truth and actual center/group backfill retained. Write q(v)=P(v)+P(0) so q(0)=0, and desired q(v)=b=P(0). The genuine vector-valued polar map is

B(u,v)=q(u+v)+q(u)+q(v),

an alternating symmetric bilinear map read exactly from actual coefficients.

Use the previous safe elimination of pure affine output equations and common radical directions including their true linear images, if needed, so that span B(V,V)=E and common radical zero. The preceding centroid theorem then proves that the exact set

L={(A,C): A in End(V), C in End(E), B(Au,v)=B(u,Av)=C B(u,v) for all u,v}

is a commutative unital finite-dimensional GF2 algebra with componentwise compositions. Both coordinate projections are faithful because the polar image spans E and radical is zero. It is acquired by Gaussian solving those exact identities on actual basis pairs; multiplication of its members is computed by actual matrix pair multiplication. This is the vector-valued TENSOR centroid, not merely the scalar pencil commutant. Its linked action on BOTH V and E is essential below.

We do not assume semisimplicity. The prior Frobenius idempotent method may give only one primitive projection. The following uses a different actual invariant of this same acquired algebra.

## 2. Exact mechanical nilradical and its powers

Let h=dim_GF2 L. For every nilpotent a in L, the multiplication map M_a:L->L is a nilpotent endomorphism (a^r=0 implies M_a^r=0). Its nilpotence index is at most h, hence a^h=M_a^h(1)=0. Choose r with 2^r>=max(1,h). Since L is commutative in characteristic two, repeated squaring a->a^(2^r) is GF2-linear. Compute this linear map on the actual algebra basis and its kernel

J={a in L: a^(2^r)=0}.

This is exactly the set of ALL nilpotent algebra elements, not only some known nilpotent generators: one direction is immediate, the other follows from the bound above. It is an ideal because sums are killed by the same additive Frobenius and (ca)^(2^r)=c^(2^r)a^(2^r). This is the nilradical of the finite commutative algebra.

Moreover J is a nilpotent ideal. For a direct elementary proof, choose a binary basis j_1,...,j_s of J; each j_i^h=0. In any product of more than s(h-1) basis elements, commutativity and pigeonhole force at least h copies of some j_i, making the product zero. Products of arbitrary J elements are sums of such products. Thus J raised to this finite (polynomially bounded) power is the zero ideal. Compute all ideals J^ell by actual repeated span of products J^ell J, starting J^0=L. They are nested, every nonzero stabilized power would contradict nilpotence, so one can stop at the first zero, with at most h+1 strict dimension decreases. All this is polynomial matrix arithmetic. No factoring a potentially difficult symbolic polynomial system, no use of a guessed nilpotent ideal.

If J=0 the filtration below gives no nontrivial lifting; that is an honest measured outcome.

## 3. Filtration of the ACTUAL domain and output by the same centroid ideal

For a centroid element a=(A_a,C_a), write its domain and output actions as indicated. Define actual nested subspaces

V_ell = span { A_a v : a in J^ell, v in V },
E_ell = span { C_a e : a in J^ell, e in E }.

Compute bases from actual ideal/action bases by Gaussian. Because identity belongs to J^0, V_0=V and E_0=E. Both end in zero at the same or earlier terminal ideal exponent H where J^H=0. All inclusions are verified.

The key linked multiplicative filtration identity is

B(V_i,V_j) subset E_(i+j).                                 (1)

Indeed B(A_a u,A_c v)=C_a C_c B(u,v)=C_(ac) B(u,v) by the actual centroid identities, and ac belongs to J^(i+j). Extend by bilinearity and span. In particular B(V,V_ell) subset E_ell, and B(V_ell,V_ell) subset E_(2ell). This follows from the real tensor centroid, not assumed for an arbitrary domain-only algebra decomposition.

The remaining essential condition concerns the actual quadratic FUNCTION, not just the polar form:

q(V_ell) subset E_ell     for every ell>=1.                  (2)

This is mechanically testable by evaluating q on a basis of V_ell and testing output membership in E_ell. It suffices because for a sum of basis vectors q is the sum of their q values plus pair B terms, and (1) puts those pair terms in E_(2ell) subset E_ell. If this condition fails, the current Hensel backend cannot assume the quotient maps below are well-defined; decline or use another exact solver. Do not conflate polar filtration with full q compatibility.

Condition (2) is invariant under translating the actual quotient origin: q changes to q'(v)=q(v)+B(v,t0), and for v in V_ell this additional term lies in E_ell by (1). It is also invariant under a nonsingular binary coordinate change of V or E with corresponding centroid conjugation. Thus an arbitrary affine Gaussian chart origin does not destroy verified compatibility for the same system.

From (1)-(2), if w in V_ell, then q(v+w)+q(v)=q(w)+B(v,w) belongs to E_ell. Therefore the actual function modulo E_ell is constant on actual V_ell cosets. This supplies true quotient equations V/V_ell -> E/E_ell; no product terms discarded unsafely.

## 4. Exact coarse solve and Hensel-style linear layer correction

First solve the true coarse equation

q(v) = b mod E_1    on the domain quotient V/V_1.            (3)

Choose explicit binary quotient representatives and evaluate the actual induced quadratic coordinate polynomials. A complete quadratic-count or exhaustive solver on the actual coarse dimensions can be used; if inconsistent, the full system is inconsistent. This is a necessary AND well-defined actual projection, but absent later lifting conditions a coarse solution need not extend.

Fix a genuine coarse solution v0 modulo V_1, and choose one representative. We describe lifting through every deeper layer. Suppose v is a current representative with q(v)+b in E_ell, ell>=1. A correction w in V_ell leaves all earlier solved equations intact. The next-layer condition is

D_(ell,v)(w) := q(w)+B(v,w) mod E_(ell+1)
             = q(v)+b mod E_(ell+1),                        (4)

in the real output layer E_ell/E_(ell+1). Here the left belongs to E_ell by (1)-(2). It is LINEAR over GF2: its polar in w,w' is B(w,w') mod E_(ell+1), which is zero because 2ell>=ell+1 for ell>=1 and (1). Also its value at zero is zero. It factors through V_ell/V_(ell+1), since adding a vector from V_(ell+1) changes neither q(w) nor the bilinear term modulo E_(ell+1), by the same filtration. Thus (4) is an actual binary Gaussian linear equation on the layer quotient, not a Taylor approximation or formal power series assumption.

Crucially its coefficient map depends ONLY on the original COARSE profile v0 mod V_1. If v' is any other representative of that same coarse profile, the difference of D maps is B(v'-v,w) mod E_(ell+1), zero by (1) with indices 1,ell. This is why one can test all derivative maps before lifting: they do not change with arbitrary earlier correction choices. Mechanically obtain D_ell from any chosen representative v0, using actual basis evaluations of q(w) and B(v0,w) and the quotient output coordinates.

If every layer D_ell for ell=1,...,H-1 is SURJECTIVE onto the actual output layer E_ell/E_(ell+1), then EVERY prior valid residual has a correction. Solve (4) exactly by Gaussian and choose any representative w of a solution layer vector, replace v by v+w, and continue. The new residual lies in E_(ell+1), so induction reaches E_H=0, with an actual solution q(v)=b. All earlier corrections stay exact at their actual quotient level, and the final v belongs to the full original binary chart. Then undo all earlier affine/radical eliminations and solve the actual central system, reconstruct group/physical variables and verify all source rows. The process is a true nilpotent-filtration Hensel recourse theorem in finite binary algebra; no analytic convergence or approximation.

Surjectivity is an easily measured actual rank test on each map. There is NO assumption that all coarse solutions or arbitrary quadratic systems pass it. If a chosen coarse profile fails a layer-surjectivity test, it may still have real lifts, and even if one attempted particular lifting fails one must not assert that coarse profile infeasible without complete further analysis. One can enumerate all actual coarse profiles when small, checking for at least one passing profile, or use a separate exact backend. If a coarse solver returns a passing profile, exact YES follows deterministically. If coarse system is exact NO, full NO. If any failed derivative profile has not been exhausted by another exact method and none succeeded, answer UNKNOWN rather than false NO. When a proof of surjectivity for all actual relevant feasible coarse profiles is available, coarse solve and lifting give a complete exact decision method.

### 4.1 Exact lift multiplicity above a passing coarse profile

Let d_ell=dim(V_ell/V_(ell+1)), e_ell=dim(E_ell/E_(ell+1)). For a fixed feasible coarse profile passing every surjectivity test, each lifted valid profile modulo V_ell has exactly 2^(d_ell-e_ell) children modulo V_(ell+1) solving the next output layer: by (4), an affine fiber of a surjective linear map with those dimensions. Distinct layer choices are distinct finer domain profiles. All child profiles pass the same later surjectivity tests because those maps depend only on the fixed coarse profile. Consequently the exact number of full quotient solutions above that coarse profile is

product_(ell=1)^(H-1) 2^(d_ell-e_ell).                      (5)

This count is independent of the arbitrary representative/correction choices. If all coarse solutions pass, multiply by their exact count from the coarse system. Further center-lift and helper multiplicities, if needed, are counted separately; (5) counts full quotient profiles. This is genuine complete exact reconstruction and counting on the compatible filtered class.

Polynomial acquisition of the algebra, nilradical, actual ideal powers, filtrations and each derivative follows from the bounds above. Once a feasible passing coarse profile is known, the rest is polynomial Gaussian arithmetic. If the coarsest parameter dimension or coarse output obstruction rank is logarithmic (respectively log-squared), the previous count/enumeration backends give conditional polynomial (respectively quasipolynomial) search of coarse profiles, with the true surjectivity/UNKNOWN caveat as above. There is no generic small coarse dimension or favorable derivative assertion.

## 5. Strict nonsemisimple actual ring-product D4 source

Let R=F2[t]/(t^k), k>=2, with its actual k-dimensional binary coefficient basis 1,t,...,t^(k-1). Choose a target unit b in R, so its constant term is 1 (for example b=1+t). Consider the genuine quadratic system

XY=b,    X=sum_(i=0)^(k-1) x_i t^i,    Y=sum_(j=0)^(k-1) y_j t^j.      (6)

The equation means k actual binary truncated-convolution component equations in 2k independent quotient bits. All k equation polynomial rows are independent: any nonzero binary functional on R applied to XY+b is nonconstant since X=1 allows Y to range over all R. No inconsistent pure constant, no nonzero affine-only combination (the bilinear monomials for different output degrees disjoint). Its polar map is the actual R-valued form

B((X,Y),(X',Y'))=X Y'+X' Y.

The polar image spans R because B((1,0),(0,r))=r for every r. Its common radical is zero even though R has zero divisors: testing against (0,1) and (1,0) detects X and Y separately. Thus the preceding safe preprocessing leaves this true chart intact, and the full centroid theorem applies.

### 5.1 Exact full tensor centroid is the local ring R

Consider any centroid pair (A,C) in the true equation coordinates. For u=(x,0), v=(x',0), the polar is zero; the condition B(Au,v)=0 for all x' implies that the second coordinate of A(x,0) is zero (take x'=1). Similarly A(0,y) has first coordinate zero. Hence A preserves the two natural R axes as binary subspaces. Taking v=(0,1) for u=(x,0) yields that the first coordinate of A(x,0) is Cx. Taking v=(1,0) for u=(0,y) yields that the second coordinate of A(0,y) is Cy. Therefore A acts by C on both axes.

For general x,y the equality on u=(x,0),v=(0,y) says

C(x) y = C(x y).

Putting x=1 gives C(y)=c y, where c=C(1) is a ring element. Conversely simultaneous multiplication by any c in R on both input axes and the output satisfies all centroid identities by bilinearity/commutativity of actual ring multiplication. Thus the full centroid algebra is EXACTLY R acting by ring multiplication. This proof uses its actual unit, not an unjustified division in a ring with zero divisors.

The ring is local: elements with constant bit 0 form the nilpotent ideal (t), and elements with constant bit 1 are units (the finite geometric-series inverse of 1+a with nilpotent a). Its nilradical is precisely J=(t). Its only idempotents are 0,1: an idempotent with constant bit zero is nilpotent, hence zero; if constant bit one then its complement is a nilpotent idempotent, hence zero. Thus the earlier primitive-centroid splitting is trivial, while the new acquired nilradical is large and nonzero.

The actual ideal powers yield V_ell=(t^ell R)^2, E_ell=t^ell R, ending at H=k. These identities are mathematical consequences of the full acquired centroid, so under arbitrary binary Gaussian coordinate mixing the computed filtration is exactly the corresponding transformed filtration, without revealing ring labels to the solver. For q(X,Y)=XY (zero origin), q(V_ell) subset t^(2ell) R subset E_ell; compatibility holds at every layer, and remains true under any affine origin by the general argument.

### 5.2 Coarse quotient unique and every derivative onto

Modulo E_1=(t), the actual quotient V/V_1 has two bits x0,y0, and the true coarse equation is x0 y0=1, because b is a unit. Thus the unique feasible coarse profile is x0=y0=1. Every actual affine-coordinate representation is equivalent to this unique coarse profile; the solver can simply test the two-bit quotient equation.

For ell>=1, a layer correction in V_ell/V_(ell+1) is represented by (u t^ell, v t^ell), with u,v binary. Its product term is zero modulo t^(ell+1) because 2ell>=ell+1. Bilinear coupling with the coarse profile gives (x0 v+y0 u)t^ell = (u+v)t^ell in that layer. Therefore the actual D_ell is onto its one-bit output layer for EVERY ell=1,...,k-1. This is genuine exact derivative surjectivity measured by the acquired maps, independent of all earlier coefficient choices. The Hensel algorithm reconstructs an exact true quotient word using polynomial Gaussian arithmetic, without recognizing the input coefficient order or directly performing ring inversion. Nontrivial nonsemisimple local structure, rather than low global equation count, enables this solve.

Here d_ell=2, e_ell=1 for ell=1,...,k-1. Equation (5) gives exactly 2^(k-1) feasible quotient solutions above the unique coarse profile. This agrees with actual unit arithmetic: X any unit (2^(k-1) choices), Y uniquely b/X. This family is of course easy when its ring-product meaning is supplied; the point is coordinate-free mechanical nilpotent-ideal and layer acquisition even when no primitive block split exists. It is not a general solver for quadratic systems with k independent equations.

## 6. Actual proper bounded-degree D4 commutator physical realization

We realize (6) by the same explicit ordered D4 group constraints as the earlier finite-field product control, but with truncated polynomial convolution. Use the true D4 group of size eight with r^4=s^2=1, srs=r^(-1), center {1,r^2}; its verified commutator for axis inputs with quotient bits x and y is r^(2xy).

Take k generator groups A_i of rotation-axis type, k B_j of reflection/center-axis type, each with one free quotient bit and one free center bit. For each make its actual inverse by a multiplication with fresh inverse group and pinned identity result: 2k multiplication factors, 2k inverse groups, 2k identity groups. For every pair i,j with i+j<k, create three fresh actual multiplication intermediates

T_ij=A_i B_j,   S_ij=T_ij U_i,   C_ij=S_ij V_j,

using the verified actual inverses U_i,V_j. Then C_ij=r^(2 x_i y_j) exactly. The number of such pairs is a=k(k+1)/2. Every A_i pairs with B_0, every B_j with A_0, so this actual product network is connected; no unused pair intermediates required.

For each output degree ell=0,...,k-1, use one fresh pinned identity start and a chain of actual multiplication factors accumulating all C_ij with i+j=ell, exactly ell+1 terms. Pin the final product to the actual r^(2 b_ell). The total chain lengths sum to a; each intermediate result is a true fresh group with its own multiplication factor. All inverse and forward product equations have the same actual exact center/quotient elimination as before, with fresh output center coefficients one. Every commutator and aggregate has quotient zero, so all 2k generator quotient bits are free prior to center pins, and the only remaining actual obstruction equations are exactly the k truncated-convolution components of (6). All 2k generator center bits are unconstrained for each satisfying quotient profile, all other group values determined. Thus exact categorical solution count 2^(k-1)*2^(2k), not private helper completions.

For physical fanout, the semantic multiplication count is M=2k+4a (2k inverse, 3a commutator, a aggregate), semantic group count g=7k+4a (2k generators, 2k inverses, 2k inverse identities, 3a commutator intermediates, k aggregate starts, a aggregate outputs). There are 2k actual axis unary restrictions and 4k singleton pins (2k inverse identity, k aggregate identity, k final target). Create one physically distinct eight-state packet per incidence of a semantic variable in a multiplication/unary factor, count K=3M+6k=12k+12a. Join consecutive packets of each semantic variable by true eight-state equality factors, total K-g, so each packet belongs to at most two equality factors in addition to one original multiplication/unary.

Use the same verified proper OR3 encoding as the prior group proofs:
* Packet onehot8: 41 Boolean variables, 62 clauses, indicator occurrence15 (OR8 chain 5 helpers/6 clauses and 28 at-most-one pairs with one helper/two rows each).
* True multiplication: 448 actual forbidden-triple clauses; indicator occurrence56.
* True equality: 56 forbidden pairs each duplicated with opposite helper signs, 56 helpers/112 clauses; indicator occurrence14.
* Axis unary domains: four forbidden categories, each negative unit encoded by all four sign pairs on two fresh helper bits, total 8 helpers/16 rows; singleton pin 7 forbidden categories, 14 helpers/28 rows.

Thus actual physical counts are

Boolean variables = 41K+56(K-g)+8(2k)+14(4k)
                 =97K-56g+72k,
OR3 rows =62K+112(K-g)+448M+16(2k)+28(4k)
        =174K-112g+448M+144k.

All indicators have degree at most 15+56+2*14=99, all private helpers at most four, actual rows proper distinct signed clauses. Each actual pair commutator connects its two generator families, inverse and aggregate chains attach to them, and clone equality chains and physical onehot/helpers preserve actual connectivity. This is a proper connected bounded-occurrence OR3 source of size O(k^2), not an exact5 or high-girth source. A true semantic satisfying word extends to the exact physical source by the actual truth encodings, and every physical satisfying word yields the genuine group constraints. No field/ring of size 2^k is encoded by an exponential table; only binary coefficients and fixed eight-state group factors are used.

As in previous controls, the coherent group relation layout is supplied or genuinely verified; no generic arbitrary raw OR3 parser is claimed. The actual full quadratic chart can be computed by Gaussian and checked; thereafter our nilradical/ideal-power acquisition and coarse derivative test require no hidden truncated-ring coefficient labels. Arbitrary invertible affine quotient changes transport the same centroid and filtration, and q compatibility is invariant as proved. This gives a strict actual example using a nonsemisimple centroid rather than a helpful idempotent split or low independent-obstruction count.

## 7. Scope

The general theorem is a verified finite algebraic lifting mechanism: actual nilradical, linked actual filtration, full quadratic-function compatibility, actual coarse quotient solve, rank tests depending only on the coarse profile, then exact true Gaussian correction on each layer. Non-surjectivity, absent compatible filtration, an unhelpful coarse quotient or unknown determinant/polar structure do not imply general infeasibility. We have not proved that arbitrary balanced exact5 sources or high-girth native inventories carry a useful centroid nilradical or a surjective lift filtration. The ring control demonstrates a genuine new nonsemisimple acquisition route, not a source hardness reduction or a universal NP quasipolynomial/polynomial solver.