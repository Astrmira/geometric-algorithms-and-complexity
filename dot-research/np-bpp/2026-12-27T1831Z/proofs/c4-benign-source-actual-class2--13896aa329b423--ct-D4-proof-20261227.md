# Actual class-two central obstructions: common isotropic control-space acquisition and randomized exact affine-fiber backfill with many nonlinear equations

2026-12-27. C4. Companion to the coherent class-two elementary-binary group chart and quadratic central-obstruction Walsh-count theorem. The new backend does NOT enumerate all nonlinear obstruction equations or all globally free quotient bits: acquire a common isotropic direction space for the actual quadratic polynomials by Gaussian, sample a parallel affine fiber, and solve the complete restriction by Gaussian. The method has a precisely determined one-sided success probability; it is not automatically positive inverse-polynomial. A strict actual D4 commutator arithmetic source family encodes multiplication in GF(2^k), has k independent nonlinear obstructions and 2k quotient bits, every nonzero obstruction polar form has full rank 2k, and yet the same mechanical isotropic acquisition and random affine-fiber solver finds an exact physical source word in expected at most four trials. The family has proper bounded occurrence OR3 after explicit actual equality-clone wiring. This is a source-table structural control, not a general source compiler, exact5 result, or NP containment. A direct field-product solver would also be easy if the field semantics were used; the point is the actual coordinate-free backend.

## 1. Actual quadratic center-lift chart

Use a completely verified coherent class-two group chart, with elementary-binary center and quotient and all actual local truth/backfill tables retained. Ordered section lifts give bilinear center cocycles; actual group isomorphism corrections are quadratic. The preceding theorem proves that all true quotient equations are affine linear, with free quotient parameter t in F2^d after exact Gaussian, and central compatibility is the complete actual system

M z = Q(t),

where M is constant over GF2 and Q is a vector of degree-at-most-two squarefree Boolean polynomials. With a basis Y of the full left kernel of M, a true center lift exists exactly when Y Q(t)=0. Reduce the actual polynomial coefficient rows and let P=(P_1,...,P_k) be a basis of their function span. Every polynomial has degree at most two, and common zeros of P are precisely the quotient profiles admitting a center word. Inconsistent quotient equations or a constant-one polynomial in the span give immediate exact NO on this complete chart. Otherwise this is the only nonlinear obstruction considered here.

All of the following computations use the actual coefficient vectors and the actual quotient-coordinate chart, not a supplied hidden target. They can also be applied to any complete true quadratic Boolean chart of this form. A purported chart must itself be verified target-complete, exact backfill. Nothing here recognizes arbitrary OR3 as coherent class-two equations.

For each P_j define the polar bilinear form

B_j(u,v) = P_j(u+v)+P_j(u)+P_j(v)+P_j(0)   in F2.

Each B_j is alternating and symmetric. Compute its matrix directly from actual pair coefficients, with zero diagonal. For any subspace W of the quotient tangent space, call W COMMON ISOTROPIC when B_j(u,v)=0 for every u,v in W and every j. This is a condition on the whole obstruction system, not only one chosen equation. It is unchanged by changing the polynomial basis of the obstruction span. Under an invertible affine change of quotient coordinates, the tangent forms change by the corresponding nonsingular linear congruence; common isotropic spaces correspond exactly. No natural source labels are required to exploit the condition.

## 2. Mechanical greedy common-isotropic acquisition

Begin W=0. Given a basis w_1,...,w_s of the current W, form its simultaneous orthogonality space

C(W) = {u : B_j(u,w_i)=0 for all j=1,...,k; i=1,...,s}.

This is the kernel of an explicitly computed binary matrix. Since W is common isotropic, W is a subspace of C(W). If C(W) strictly contains W, choose by Gaussian any actual vector in C(W) outside W and append it. Alternation gives B_j(u,u)=0, and its prescribed orthogonality makes the enlarged space common isotropic. When equality holds stop. The result is inclusion-maximal common isotropic; at most d successful additions and polynomial total matrix work. Fixed basis ordering gives a deterministic polynomial acquisition. This does not claim maximum possible dimension.

At termination W=C(W). If s=dim W then C(W) is cut out by at most ks binary equations. Thus s >= d-ks, or

s >= ceil(d/(k+1)).

This is a weak unconditional dimension guarantee (for k=0 it gives W equal to the full tangent space). In general it does NOT guarantee that the residual coset count, or the probability of a feasible coset, is favorable. Nor may one assume that all constant-coefficient affine restrictions on W have full row rank. Both are measured or separately certified.

Choose any linear complement U of W by extending its basis in F2^d. The quotient parameters have unique representation t=u+w, u in U, w in W. All vectors and basis changes belong to the actual chart.

## 3. Exact affine restriction and genuine backfill

Polar vanishing means that for each j the restriction w -> P_j(w)+P_j(0) to W is additive, hence F2-linear. For u in U and w in W, the defining identity of B_j gives

P_j(u+w) = P_j(u) + (P_j(w)+P_j(0)) + B_j(u,w).

The last two terms together are a linear function of w. In the chosen W basis, put the vector columns

L(u)_{:i} = P(u+w_i)+P(u).

Then the complete restriction of ALL obstruction equations on u+W is just the actual affine system

L(u) a = P(u),

where w=sum_i a_i w_i. Gaussian decides the fiber exactly and returns w if consistent, even when L(u) has deficient row rank. If the fiber is consistent, t=u+w is a true common zero, not a relaxation. Solve Mz=Q(t) by Gaussian, reconstruct each actual coherent group state with its stored section and central coordinates, and perform the original local true truth/backfill checks and final physical row verification. An accepted output is an exact true chart/source solution.

This applies to affine quotient coordinates with nonzero constants and to any arbitrary affine origin used in the original chart. The polynomial values above already include those constants; no missing origin adjustment. Over GF2 reversing the sign of the RHS is the same operation.

Deterministic complete enumeration of U gives exact solving in 2^(d-s) times polynomial work. That can complement the previous 2^k obstruction-count and common-radical backends. More importantly, random coset selection can be much faster even when d-s is large.

## 4. Exact success probability and measured rank

Take u uniformly from U by independent fair coordinate bits and perform the test in Section 3. Let Z={t:P(t)=0} be the true quotient zero set, and let Z/W denote the SET OF COSETS of W meeting Z (not a quotient group unless Z is invariant). The exact probability of an accepted genuine solution in a trial is

p = |Z/W| / 2^(d-s).                                       (1)

Indeed every distinct coset has exactly one representative in U, and the affine restriction is exact. This identity is useful even when a direct solution count |Z| is enormous or very small; it is the number of feasible fibers, not |Z|/2^d, that matters. If a separate exact structural bound says at most H zero profiles in any one coset and at least T globally, then p >= T/(H 2^(d-s)). If p >= p0>0 is proved on an actual family, R independent trials fail with probability at most (1-p0)^R <= exp(-p0 R). Every success is independently verified, and on true NO there can be no successful trial. With only a trial cap and no structural success guarantee, a failure is UNKNOWN, not exact NO.

One useful sufficient condition is high probability that L(u) has full row rank k. This is an actual matrix that can be measured per trial. Full row rank immediately implies consistency for every specified P(u). For clarity, the following exact expression bounds this sufficient event; it does NOT require full rank for the algorithm itself. For each nonzero lambda in F2^k and w in W define the linear map

D_lambda: U -> W*,  (D_lambda u)(w)=sum_j lambda_j B_j(u,w).

The row lambda^T L(u) is an affine function of random u, with this exact linear part. It vanishes either with probability zero (if its affine equation is inconsistent) or with probability 2^(-rank D_lambda). A union bound over the nonzero lambda therefore yields a lower bound on the full-row-rank probability, truncated at zero. Uniform high-rank bounds, if actually certified without enumerating the entire lambda space, can make this useful when k is large. Enumerating all lambda merely for the bound also takes 2^k and is not a faster general acquisition. We make no theorem of generic high rank, no inference from minimum polar rank alone, and no assumption that this union bound must be useful. The strict control below instead exploits lower-dimensional affine solution fibers even when L(u) often has rank deficiency one.

If one has a quantified inverse-polynomial lower bound p0, this is a conditional randomized polynomial exact-word acquisition with arbitrarily small one-sided error. If p0 is only inverse-quasipolynomial, the corresponding controlled repetition is quasipolynomial. This is an explicit condition on the real obstruction zero set/fiber geometry, not a randomized solver for unrestricted quadratic systems.

## 5. High-obstruction field-product control, independent of quotient coordinate labels

Fix k>=2, a finite field F of order q=2^k, an actual binary basis e_1,...,e_k of F, and a nonzero b in F. The genuine Boolean equations are

XY=b,   X=sum_i x_i e_i,  Y=sum_j y_j e_j,

as k binary component equations in the 2k independent quotient bits x,y. One can build F using any degree-k irreducible polynomial over GF2 with its verified addition/multiplication in the usual polynomial basis. The construction below only needs its binary structure constants, not a table with q^2 entries. An irreducible polynomial exists for every k; we may include one as the explicit control parameter, and modular-power/gcd tests verify irreducibility in polynomial arithmetic. No field table of exponential size is supplied.

The k component equations have independent polynomial coefficient rows. Indeed for any nonzero binary linear functional ell on F the function ell(XY+b) is nonconstant, because X=1 allows Y to range over the whole field. Consequently their obstruction span has dimension k and does not contain constant one.

Their common polar map is the field-valued alternating bilinear form

B((X,Y),(X',Y')) = X Y' + X' Y.

Every nonzero scalar linear combination ell(B) has rank 2k over F2. To see this, for a nonzero tangent pair (X,Y), if X!=0 let Y' range over F and X'=0; multiplication by X is invertible, so some ell(XY')=1. If Y!=0 instead use X' in the same way. Thus no nonzero vector is in its radical. In particular the common radical is zero. The previous small-number and common-polar-radical enumeration backends, when used simply with their measured parameters, can take exponential time in k on this family. We do not assert that these are lower bounds on every possible implementation.

Now apply the GREEDY common-isotropic algorithm of Section 2 to these actual polynomials, even in an arbitrary invertible affine quotient coordinate chart and an arbitrary independent polynomial basis. Its first nonzero tangent vector corresponds to a field pair (c,d) != (0,0). The common orthogonality condition with that vector is precisely

c Y' + d X'=0.

The full solution is the F-line {(c u,d u): u in F}. This is a binary k-dimensional subspace, and it is itself common isotropic: the polar expression of any two members is cd(uv+vu)=0 in characteristic two. Every subsequent vector admitted by the greedy algorithm lies on this same line. Conversely all its vectors are orthogonal to all previous vectors on the line. Therefore every inclusion-maximal common isotropic W containing the first vector equals this field line, and the greedy algorithm reaches dim W=k. This argument holds after affine coordinate changes: translation does not alter polar forms and tangent linear maps are invertible. It does not require that the solver recognizes F, the field basis, or the source x,y labels.

The number of parallel cosets is q. The genuine zero set XY=b contains exactly q-1 points: choose any nonzero X and uniquely Y=b/X. For each affine coset (X_0,Y_0)+(c,d)F, the product equation becomes

cd u^2 + (X_0 d + Y_0 c)u + X_0Y_0+b = 0    over F.          (2)

This is degree at most two in the single field variable u, and degree at most one over the binary affine fiber because squaring is F2-linear. For cd!=0 it is a nonzero degree-two field polynomial, so at most two roots, including characteristic-two cases with repeated roots. If c=0, then d!=0. If X_0!=0, this is degree one with exactly one root; if X_0=0 the constant b is nonzero, hence zero roots. The case d=0 is symmetric. Therefore every coset has at most two genuine zero profiles. There is no overlooked identically-zero polynomial when b!=0.

Equation (1) gives

p >= (q-1)/(2q) >= 1/4.                                    (3)

This bound holds for EVERY greedy choice of first vector and every affine-coordinate representation of the same chart. A more precise count depends on the field line and actual b, but the uniform bound suffices. Expected at most four trials find a true quotient word; R independent trials fail with probability at most (3/4)^R. Each trial consists of polynomial-size Gaussian rank/consistency tests, not enumeration of the q possible field values. If the line is vertical/horizontal the success is (q-1)/q. For nonaxis lines one can have rank deficiency one for many cosets (a genuine binary quadratic map u^2 + lambda u has kernel of size two for nonzero lambda); it is essential that the algorithm tests consistency rather than demanding full row rank.

Thus there are actual coherent group source charts with k and d-s both growing, and no common radical, on which this distinct measured acquisition yields bounded one-sided randomized exact solving. This is a family-specific positive result, not a general assertion that multiple quadratic equations with high polar rank are easy. The field-product equation is itself easy with its field semantics; the point is that the coordinate-free greedy linear algebra solver operates on arbitrary actual quotient-obstruction coefficients and succeeds here without needing those semantics.

## 6. Actual bounded-occurrence OR3 realization through a fixed D4 alphabet

We detail the physical source so the control is not only an abstract quadratic form. The same actual D4 group alphabet of size eight is used throughout. Its presentation is r^4=s^2=1, srs=r^(-1). Its center is {1,r^2}, and quotient is binary dimension two. Use the actual section r^x s^y and central coordinate z with element r^(x+2z) s^y. The preceding proof computed the genuine central cocycle (x+y)x'; its commutator value is

[g,h]=g h g^(-1) h^(-1)=r^(2(x y'+y x')).

All groups below are explicit categorical variables in this same actual group table, with coherent verified identity labelings. The categorical multiplication constraint c=ab is a TRUE ordered Latin relation; no claim that nonabelian multiplication is a Mal'tsev polymorphism.

Let beta_{ell,i,j} in {0,1} be the actual structure constants of the chosen F binary basis: e_i e_j=sum_ell beta_{ell,i,j} e_ell, and put h=sum beta_{ell,i,j}. Each product e_i e_j is nonzero, and each coordinate appears in at least one product because multiplication of all field elements is surjective. In particular h>=k and every output aggregate below has at least one input (also h<=k^3).

Use 2k generator groups A_i,B_j, with A_i restricted to actual rotations {r^a}, hence quotient (x_i,0) and arbitrary central bit, and B_j restricted to {1,r^2,s,r^2 s}, quotient (0,y_j) and arbitrary central bit. These are actual unary domains of four elements; their exact quotient/center representation is one zero quotient coordinate with center free.

For each A_i choose a distinct inverse group U_i and a distinct identity result I_i, enforce A_i U_i=I_i and pin I_i=1. For each B_j similarly use V_j,J_j with B_j V_j=J_j, J_j=1. For every ordered pair (i,j) use three fresh intermediate group variables T_{ij},R_{ij},C_{ij}, enforce

T_{ij}=A_i B_j,   R_{ij}=T_{ij} U_i,   C_{ij}=R_{ij} V_j.

All inputs/outputs are distinct semantic variables in each multiplication factor. Its true unique evaluation gives C_{ij}=[A_i,B_j]=r^(2 x_i y_j).

For output coordinate ell, introduce one new pinned identity group E_{ell,0}, and for all pairs (i,j) with beta_{ell,i,j}=1 in any fixed order introduce successive fresh products E_{ell,a}=E_{ell,a-1} C_{ij}. Pin the final E_{ell,t_ell} to r^(2 b_ell), where b_ell is the binary field target coordinate. There are exactly h of these multiplications and k identity-start and k final singleton pins. Every C_{ij} feeds at least one output chain.

All categorical multiplication constraints are genuine actual Latin factors, and all axis / singleton restrictions are precisely allowable affine quotient and constant-coefficient central fibers. The exact categorical source is satisfiable if and only if XY=b, and for every such quotient pair all 2k central bits of the A_i,B_j are independent and every other group value is uniquely determined by the indicated true multiplication/inverse evaluation. Hence there are (q-1)*2^(2k) categorical solutions for b!=0, not counting private physical helper choices. On eliminating the linear quotient variables all 2k generator quotient bits are free: inverse and multiplication quotient equations determine all other quotient coordinates, and commutator and aggregate final quotient zero holds identically. No extra hidden quotient equation.

Eliminate center variables in this same order after constant identity pins. Every inverse equation has unit coefficient on its inverse center, and every forward multiplication has unit coefficient on its fresh result center. Thus the only remaining center constraints are the k final singleton pins on the computed central aggregate values. They are exactly the field-product component equations. All other left-kernel obstructions produced by a different exact Gaussian elimination are linear combinations of these (row substitution by actual center pivots). In particular the full actual obstruction polynomial rank is k, not merely the rank of a selected subset of necessary equations. This also remains true after actual equality clones below: their central and quotient equations simply identify duplicate copies.

### 6.1. Explicit degree-bounded physical fanout

Let M=2k+3k^2+h be the number of semantic multiplication factors and G=7k+3k^2+h the number of semantic group variables. The latter counts 2k generators, 2k inverses, 2k inverse identity results, 3k^2 pair intermediates, k aggregate starts, h aggregate outputs. There are 2k axis unary restrictions and 4k singleton restrictions (2k inverse identity, k aggregate identity, k final target), total 6k unary factors. Every semantic group variable has at least one factor incidence.

Create one separate categorical eight-state packet for EACH actual incidence of a semantic variable in a multiplication or unary factor. Thus the number of physical packets is K=3M+6k. For each semantic variable, order its occurrence packets and join consecutive pairs by a true equality relation of their eight categorical states. These K-G equality factors force exactly the intended common group value; each physical packet belongs to one original multiplication or unary factor and to at most two equality factors. The equality relations are actual identity group maps, compatible with coherent heaps; their quotient and center equations are simply equality. No nonlocal high-degree Boolean variable is used. Multiple uses of the same C_{ij} or inverse are precisely represented by these actual clone chains.

Use the following fixed ordinary proper OR3 encoding for every categorical packet and factor. Every OR3 row has three distinct Boolean variables.

* One packet: eight actual indicator bits. Exactly one is true via at-least-one OR8 chain with five private Boolean helpers and six ternary clauses, and all 28 at-most-one indicator pairs. Each at-most-one forbids two true indicators with two clauses (not a OR not b OR z), (not a OR not b OR not z), a private helper z. This gives 62 clauses and 41 Boolean variables per packet (eight indicators, five chain helpers, 28 pair helpers). Each indicator has physical occurrence 1+14=15. The usual chain is (a1 OR a2 OR h1), (not h1 OR a3 OR h2), ..., (not h4 OR a6 OR h5), (not h5 OR a7 OR a8); its satisfiability projects exactly to the original positive OR8. Each helper is local and backfill is direct.
* Each multiplication factor: for each of the 8^3-8^2=448 forbidden ordered category triples (a,b,c) with c!=ab in the actual D4 table, add the single three-negative-indicator clause. The packet onehot law makes precisely a forbidden tuple impossible. Each involved indicator appears in exactly 56 such clauses: with that category fixed, 64 choices of the other two, eight correct. All factor port packets are physically distinct.
* Each equality factor: for each of the 8^2-8=56 forbidden unequal category pairs, encode the corresponding two-negative-indicator clause by two ternary clauses with a new private helper of opposite signs. Thus 112 clauses and 56 helpers per equality, each indicator appears 14 times. This is an exact TRUE binary equality factor, not an approximation.
* For a unary category prohibition use four clauses with the negative indicator and all four signs on two fresh helper bits. The projection is precisely the negative unit requirement. An axis domain forbids four categories, giving 16 rows/eight helpers; a singleton forbids seven, giving 28 rows/14 helpers.

Every row and helper in this encoding is actual. The source has

Boolean variables = 41K+56(K-G)+8(2k)+14(4k) = 97K-56G+72k,
OR3 rows = 62K+112(K-G)+448M+16(2k)+28(4k)
        = 174K-112G+448M+144k.

All indicators have physical occurrence at most 15+56+2*14=99 (a unary-only original port has at most four unary occurrences instead of 56). Private helpers occur at most four times. Every clause is proper; signed clause rows are distinct, including distinct actual helpers and packet IDs. This is not an exact5 source, and no growing-girth claim is made. The size is polynomial in k, specifically O(k^3), rather than in q=2^k. All source counts and constants follow from the explicit factor construction. Exact physical satisfying-word backfill extends every satisfying categorical assignment, and any physical satisfying word projects to exactly such a group assignment.

The physical incidence is connected: for every i,j the multiplication T_{ij}=A_i B_j ties the two generator families through the actual group network; inverse factors and all intermediate products remain attached. Each aggregate chain is attached because its output coordinate has at least one nonzero structure constant. Clone chains replace each semantic variable by a connected collection of actual packets, and each packet, equality factor and private clause helper belongs to that same connected physical source. No disconnected padding changes the nonlinear rank.

### 6.2. What the solver needs, and what this control does not prove

The actual coherent group factors and equality / unary domains are verified from their explicit physical truth encoding, and keep all actual row-local backfills. The control supplies the real group relation layout as part of the construction, not a hidden satisfying word; the polynomial backend does not need field labels after the exact obstruction chart is obtained. One can recognize these factors from a verified construction or any successful actual group parser. We make no assertion that arbitrary OR3 files admit blind recognition of this layout, or that field semantics are necessary for every algorithm on this easy family.

The obstruction rank k, quotient dimension 2k, zero common radical and greedy W of dimension k are exact invariants of the verified chart up to invertible affine quotient changes. An arbitrary Gaussian elimination may mix all generator bits, but the polar proof and bound (3) still apply. On this family the true coefficient calculation and isotropic solver have polynomial arithmetic and expected at most four trial backfills, with one-sided verification and fixed repetition to obtain any desired constant error. No dimension bound derived merely from high girth or degree, no universal favorable random affine-fiber probability, and no relation to a general NP inclusion is claimed.

## 7. Next actual acquisition question

The important general issue is not simply maximizing dim W: it is whether some mechanically obtained W gives enough consistent affine fibers, or whether a combination of independently decomposable obstruction subsystems makes their conditional fiber probabilities tractable. The greedy dimension theorem is unconditional but weak, and the field-product counting argument is a strict structured control rather than a random-matrix heuristic. In general one must verify a genuine lower success bound or keep the result as a capped one-sided search. A null trial cannot be made into an exact NO by treating the omitted fibers as infeasible.