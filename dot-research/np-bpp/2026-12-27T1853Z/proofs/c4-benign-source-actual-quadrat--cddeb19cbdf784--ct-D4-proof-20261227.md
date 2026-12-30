# Deficient actual quadratic Hensel lifting: weighted-degree symbolic layer elimination and exact Boolean ANF indicator backfill

2026-12-27. C4. The prior actual centroid nilradical filtration gives exact next-layer linear equations with derivatives depending only on the selected true coarse quotient profile. Surjectivity is sufficient but not necessary; this new solver handles NON-surjective derivatives exactly. Eliminate each layer's pivot variables symbolically in increasing filtration degree, leaving true deficiency polynomials in earlier free layer bits. Weighted degree stays bounded by output layer index. Multiply the actual deficiency zero indicators in squarefree Boolean ANF; nonzero polynomial is equivalent to existence, and coordinate conditioning gives real backfill. Complexity depends on weighted cokernel budget, not every layer's domain size or total nilpotence height. A strict actual bounded-degree D4 source based on a linked pair of truncated rings has genuine necessary nonlinear deficiency z1*w1=1, no passing all-surjective coarse profile, yet weighted deficit budget exactly three for arbitrarily large ring length. Its full centroid is a local fiber-product algebra, verified directly, and actual source word is reconstructed. No generic small weighted budget, favorable filtration or NP inclusion.

## 1. Actual compatible filtration and fixed true coarse element

Use the preceding complete actual quadratic chart and actual centroid ideal-power filtration (or any independently verified filtration with the same true properties). Write q(v)=P(v)+P(0), b=P(0), true goal q(v)=b in E, with V,E binary vector spaces and actual quadratic polar B. The actual filtration is

V=V_0 superset V_1 superset ... superset V_H=0,
E=E_0 superset E_1 superset ... superset E_H=0,

with BOTH verified conditions B(V_i,V_j) subset E_(i+j) (take E_l=0 past H) and q(V_l) subset E_l for all l>=1. These came mechanically from the linked tensor centroid nilradical action, with q compatibility actually checked on bases. Do not assume these for an arbitrary domain-only flag. They imply q modulo E_l is well-defined on V/V_l.

Fix one TRUE feasible coarse solution modulo V_1 of the induced equation q(v0)=b mod E_1, and choose its actual representative v0. We solve the exact lift problem above this specific coarse quotient profile. If the coarse system has multiple possible profiles, a full chart NO requires exhausting them by a complete backend; there is no automatic arbitrary-coarse-profile guarantee. The previous quadratic coarse solver or enumeration can obtain/test coarse profiles with its own measured complexity.

Choose actual binary layer complements U_l in V_l of V_(l+1), and F_l in E_l of E_(l+1), for l=0,...,H-1. Thus after fixing v0, all possible representatives have the unique form

v = v0 + sum_(l>=1) u_l, u_l in U_l.

The U_l and F_l are genuine linear complements with verified bases, not formal local symbols. The known coarse representative may have components in deeper layers; its class is fixed and it is kept in the actual polynomial expansions.

For every l>=1 the coefficient map of the next-layer equation is the earlier exact quotient derivative

D_l : U_l -> F_l = E_l/E_(l+1),
D_l(w) = q(w)+B(v0,w) mod E_(l+1).

As previously proved it is linear, and depends only on the actual coarse class v0+V_1: q's polar on V_l vanishes in the next layer, adding a V_(l+1) vector does not change it, and a change of v0 in V_1 contributes B(V_1,V_l) subset E_(l+1). Identify this map with its exact binary matrix on actual complement bases. Put d_l=dim U_l, e_l=dim F_l, rho_l=rank D_l and deficiency delta_l=e_l-rho_l. Surjectivity for every l was the previous sufficient easy case. Here we honor each measured non-surjective map.

## 2. Weighted-degree exact triangular equation form

Give each coordinate bit of u_l the positive integer WEIGHT l. Expand the actual squarefree Boolean polynomial for q(v0+sum u_l)+b, projecting onto each actual F_j. Its constant part is the actual q(v0)+b. Its linear monomial for a basis variable w in U_l has output coefficient q(w)+B(v0,w), which lies in E_l by the full-function and polar filtration. Thus its contribution to an output layer j<l vanishes. Its pair coefficient for basis variables w in U_l,w' in U_s is B(w,w'), lying in E_(l+s). Hence a monomial of total weight l+s can contribute only to layers of index >=l+s. These statements include all actual linear terms (a quadratic Boolean function restricted to a single bit has an actual linear coefficient), and do not assume homogeneous ring polynomials. Constant terms have weight zero.

It follows that each output layer j equation is an exact squarefree polynomial of WEIGHTED degree at most j in these actual layer coordinate bits. It contains no variable of weight >j. Every term involving a current layer j bit is LINEAR in that bit alone, because a pair involving another positive-weight variable would have weight >j. The linear coefficient of current layer variables is precisely D_j; it is constant from the fixed actual coarse profile. Therefore the actual vector equation on F_j can be written

D_j x_j = R_j(x_1,...,x_(j-1)),                             (1)

where x_j is the actual binary coordinate vector of u_j and R_j is a vector of degree-at-most-j weighted Boolean polynomials in earlier layers. This is not a leading-term approximation: projecting on all F_j and keeping all exact lower-layer contributions is equivalent to the original q(v)=b, and the already-satisfied output layer zero is unchanged by deeper variables.

No exponential expansion occurred in obtaining these initial layer equations: the original q is quadratic and its exact coefficients in the actual linear layer chart are computable by ordinary basis evaluation.

## 3. Symbolic Gaussian elimination preserves the filtration weights

Process j in increasing order. For each D_j, choose an actual row-echelon pivot form by constant binary Gaussian row/column operations (or reorder actual pivot columns and retain their original variables). In its consistent-rank row block, solve rho_j pivot coordinates in terms of the d_j-rho_j free actual current-layer bits and the appropriate row-linear combinations of R_j. The remaining delta_j rows are consistency conditions on R_j, giving actual obstruction polynomials G_(j,a) in earlier variables. They are the full left-null consistency conditions of D_j, not merely a subset.

Inductively substitute already-solved earlier pivot variables by their true polynomial expressions in earlier free bits. Every such pivot expression of weight l has weighted degree <=l. Indeed the base earliest layer has a constant RHS and linear current free bits; at layer j the RHS is the original R_j of weighted degree <=j, substitution of variables by polynomials with degree <=their own weights cannot increase weighted degree (every product expands with bounded total weight; Boolean reduction w^2=w only decreases it). Linear Gaussian combinations and the current free bits of weight j preserve the bound. The same argument shows each actual residual G_(j,a), after substitution, has weighted degree <=j, in genuine remaining free bits of layers STRICTLY less than j.

Retain full actual reconstruction expressions or equivalently the original layer pivot data for later numerical backfill. The result is an exact equivalence: for every assignment of all free layer bits, the pivot coordinates are uniquely determined recursively by the chosen formulas; all original layer equations hold iff EVERY residual polynomial G_(j,a) vanishes. For a true solution of the original lift problem, its actual free coordinates necessarily satisfy these residuals by the same Gaussian row operations, and its actual pivot coordinates equal those formulas. Thus there are no missing nonlinear constraints or false extensions.

Let

K = sum_(j=1)^(H-1) j*delta_j,     J_max=max{j:delta_j>0}

(with zero if no deficits). This is the measured WEIGHTED COKERNEL budget of the actual fixed coarse profile. If K=0 then every derivative is onto, and the previous direct Gaussian Hensel solver applies without any symbolic expansion. Otherwise J_max<=K. It suffices to process symbolic formulas through layer J_max. Every later derivative is onto, so once a true partial lift through J_max has been chosen, later equations can be solved numerically by the earlier Hensel algorithm regardless of the earlier chosen free bits. This matters for complexity: the maximum nilpotence height H may be much larger than K, and we need not build high-degree symbolic expressions in all those later surjective layers. All maps/ranks/filtration data and later numerical lifting still take polynomial arithmetic.

One can discard actual identically-zero residual polynomials and refine their measured total weight after computation; the stated unconditional cost uses the full rank deficiency K.

## 4. Complete exact lift decision by a low weighted-degree Boolean ANF indicator

Let z denote all free layer bits up through J_max, including any free bits which do not occur in a residual (they may be set arbitrarily). The conjunction of the actual residual equations G_(j,a)(z)=0 has the exact Boolean indicator

I(z)= product_(j,a) (1+G_(j,a)(z))    over GF2.              (2)

At any binary input it equals one iff all those equations hold. Compute its full squarefree Boolean algebraic normal form (ANF), multiplying and XOR-collecting monomials, always using z_i^2=z_i. Its weighted degree is at most K, the sum of upper bounds for the factors. NOT an ordinary real relaxation, and no hidden cancellation assumed. The squarefree ANF representation is unique as a Boolean function: by induction on variables, write f=f_0+z_n f_1. If it is zero on all binary words, both restrictions f_0 and f_0+f_1 vanish everywhere on the smaller cube, hence by induction both polynomials f_0,f_1 are identically zero. The converse is trivial. Therefore I is nonzero as a computed coefficient vector EXACTLY when there is at least one true feasible lift of the fixed coarse profile (up to the last deficit, and then surjective later lifting completes it).

If I is exactly zero, this coarse profile has NO full lift; unlike the earlier surjectivity-only guarantee, this is a complete exact rejection of that profile. If nonzero, reconstruct a witness by fixing free bits one by one. Substitute the value 0 into the current nonzero I; if the resulting squarefree polynomial is nonzero choose 0, otherwise choose 1 (since some nonzero restriction must exist). At end I=1 at the actual chosen word. This is exact conditional existence, not a probabilistic estimator. Reconstruct all pivot coordinates through J_max by the recorded Gaussian equations and true free bits (or evaluate the symbolic expressions), obtaining the actual partial v. At later layers D_j is surjective; solve each residual numerically, yielding q(v)=b exactly. Undo earlier true affine/radical backfills, solve actual central variables, reconstruct all group/physical labels and verify every original row.

The ANF is used for deciding existence, not claiming that a sum of its binary coefficients equals count. The uniqueness proof is purely algebraic and needs no exponential evaluation of all binary words.

### 4.1 Precise complexity and bit size

Let n bound actual chart dimensions, filtration/algebra data size and original physical input encoding polynomially (for example n can be the sum of their sizes plus two). The number of available symbolic bits is <=d<=n. Every such bit has weight at least one. A squarefree ANF of weighted degree <=s can contain only subsets of size <=s; their total number is at most sum_(i<=min(n,s)) C(n,i) <=(n+1)^(s+1). Actual weighted support can be much smaller. Each monomial is represented by its list of actual bit IDs (at most n) or an n-bit mask, and each coefficient is one bit. Thus storing any intermediate polynomial of weighted degree <=K costs n^{O(K)} bits, including its variable IDs. All layer expressions processed symbolically have weight <=J_max<=K. Products of any two such intermediate polynomials, before collecting, require at most the product of their term counts; exact pairwise multiplication and XOR dictionary collection therefore take n^{O(K)} bit operations. In the indicator product, partial products have nondecreasing upper weight bound at most K, so the same estimate applies. There are only polynomially many original coordinates, layer equations, elimination operations, substitutions and conditioning steps (the substitutions are done monomialwise using these bounded expansions), giving total n^{O(K+1)} exact bit work for fixed coarse profile, plus polynomial algebra/physical backfill. No blowup proportional to H exponent if all late layers are onto. Binary coefficients need no large integer magnitude arithmetic.

If K=O(1), this is polynomial; if K=O(log n), deterministic quasipolynomial (strict n^{O(log n)}); for larger K one should not claim a favorable uniform exponent. If all compatible coarse profiles must be checked, additionally enumerate them or use another complete coarse solver/budget: e.g. a coarse quotient domain of dimension d_0 can be exhausted with 2^d_0 times this measured per-profile cost (max budget or separate measured sum). A complete chart NO requires all relevant profiles exhausted, not only one failing coarse candidate. K is acquired mechanically from actual derivative ranks, which depend only on the selected true coarse base. No universal favorable value proven.

## 5. Strict actual linked truncated-ring system with genuine deficiency

We give a class-two source chart for arbitrarily large k>=3 where ALL feasible coarse profiles (there is exactly one) have non-surjective layer maps, but K is constant and the true deficiency is genuinely nonlinear.

Let R=F2[t]/(t^k) and S=F2[t]/(t^3), with natural coefficient notation X0 for constant bit, etc. Domain

V = R_X direct sum R_Y direct sum S_Z direct sum S_W,

so four ring-valued variables X,Y,Z,W, total binary dimension 2k+6. Output E=R direct sum F2 direct sum F2 direct sum S, true quadratic map

q(X,Y,Z,W) = ( X Y, X0 Z0, X0 W0, Z W ).

Choose target b=(1,0,0,t^2). The first component is the genuine truncated product in R, the last product in S, the other two actual scalar products of constant bits. All are full true binary quadratic polynomial components. Their coefficients have distinct cross-pair types, and the k XY output coordinates and three ZW coordinates each have a distinct nonzero bilinear monomial. Thus all k+5 output equations are independent in coefficient span and no affine-only combination (their polars independent). The full polar image spans E (choose only one relevant axis pair nonzero at a time, with one factor 1), and radical zero: XY tests detect X,Y, ZW tests detect Z,W; the extra scalar components do not cancel those distinct output coordinates. The safe initial preprocessing does not erase the genuine structure.

### 5.1 Full actual tensor centroid is a local fiber product of rings

Here the polar has separate output components for the four axis pairs XY, XZ (constant-bit product), XW (constant-bit product), ZW (S product). Let a=(A,C) be an arbitrary true centroid pair. We prove directly that A preserves each of the FOUR domain axes; do not merely assume the obvious ring multiplications exhaust the centroid.

For u in the X axis, test against v in the same X axis. Since B(u,v)=0, B(Au,v)=0 implies the Y component of Au is zero (test v=1 in R), and the constant bits of Z and W components of Au are zero. Test the centroid symmetry B(Au,v)=B(u,Av) with v in the Z axis. The left has a ZW output term from the W component of Au multiplied by v, whereas the right, with first argument purely X, has no ZW term. Testing all v in S, particularly 1, forces the W component of Au to be zero. Testing similarly v in W forces its Z component zero. Thus A maps X into X. Consequently C preserves each of the XY, XZ, XW output axes, by evaluating B(Au_X,v) for each other relevant axis; the input pairs span those respective output axes.

For u in Y, v in Y gives that the X component of Au is zero. Taking v in Z (Y,Z are nonincident domain axes of this polar tensor) gives B(Au,v)=0, hence W component zero via the ZW term; taking v in W similarly forces Z component zero. Thus Y is preserved.

For u in Z, v in Z forces the W component zero. Taking v in Y (zero polar pair) forces its X component zero from XY. Then v in X and C's preservation of the XZ output axis force its Y component zero (the XY term must vanish for every v, take v=1). Thus Z is preserved. The analogous argument for W yields preservation of W. Thus all four domain axes are actually invariant, and C also preserves the remaining ZW output axis by spanning pair values.

On the XY block the true centroid identities from simple pair multiplication give that A acts by the same multiplication c in R on X and Y, and C on the XY output is multiplication by c (as in the prior full ring-product proof: test the other axis input 1, then vary both). On ZW similarly obtain multiplication by d in S on Z and W and its output. For the XZ or XW scalar component, the two centroid actions require the constant coefficient c0=d0, and C acts on both scalar outputs by that common binary scalar. Conversely any such (c,d) clearly gives real centroid identities on all four pair types. Therefore the full centroid algebra is exactly

L = {(c,d) in R x S : c0=d0},

with its actual linked actions, a fiber product of local rings over their common residue F2. It is local with nilradical J=(tR,tS), since a pair with common constant 0 is nilpotent, and with constant 1 both components are units with common-constant-1 inverse. Its only idempotents are 0 and 1 by the same nilpotent/complement argument. Thus the earlier idempotent decomposition is trivial but the nilpotent filtration is genuine, and its linked action on all output types is exactly known. Under arbitrary binary quotient/equation mixing the acquired algebra/filtration is the corresponding transformed one, not dependent on labels.

Its ideal powers give, for l>=1,

V_l = (t^l R)^2 direct sum (t^l S)^2,
E_l = t^l R direct sum 0 direct sum 0 direct sum t^l S.

Indeed J^l=(t^l R,t^l S) as pairs with zero residue (each component independent), and the linked scalar output actions on XZ/XW vanish for l>=1. The true q respects these filtrations: XY and ZW products land in powers >=2l, and the constant-bit products vanish. The polar filtration is supplied by the true centroid. Thus all exact compatibility conditions are verified.

### 5.2 Actual derivative ranks and genuine nonlinear deficiency

The coarse equation modulo E_1 is

X0 Y0=1,   X0 Z0=0,   X0 W0=0,   Z0 W0=0.

It forces the unique coarse profile (1,1,0,0). For the R output, every positive-layer derivative is onto via x_l+y_l because the coarse X,Y are units. For the S ZW output, positive-layer derivative is identically zero because the coarse Z,W constants are zero. That output has positive layers 1 and 2 only. Thus delta_1=delta_2=1, all later delta_l=0, so the actually measured weighted deficiency budget is K=1+2=3. In particular this unique feasible coarse profile FAILS the prior all-surjective test at these two layers. No claim that its arbitrary earlier free choices lift.

At layer 1, the S output target coefficient is zero and the genuine deficiency condition is identically zero. At layer 2 with constants zero the actual S product coefficient is Z1 W1. Its target t^2 gives the true nonlinear obstruction

Z1 W1 = 1.

The layer-1 free coordinates Z1,W1 were unconstrained by the derivative (they do not participate in the R output). Thus the actual residual equation really depends on earlier free bits, not a fake constant rank deficit. Its zero-indicator in ANF is Z1 W1 (the obstruction polynomial is 1+Z1 W1), nonzero. The complete exact branch chooses both equal one; arbitrary earlier zero assignments would fail. Z2,W2 are unconstrained by the truncated S output. Later R layers lift by the surjective derivative. This verifies the strict non-surjective positive case and exercises the weighted-ANF backfill. The entire procedure has polynomial work with degree budget K=3 even as k grows, without source bit labels once actual centroid filtration and coefficients are computed. The system is structurally easy in its known ring form, not a lower bound on other methods.

The exact number of quotient profiles is 2^(k-1) unit choices X with unique Y=X^(-1) in R, times four choices of Z2,W2 with Z0=W0=0,Z1=W1=1; hence 2^(k+1). All actual generator center choices in the D4 realization below multiply this separately. Affine changes of origin/basis preserve the verified filtration, derivative ranks and existence tests as proved earlier; we use the natural coordinates only to verify the actual parameter control.

## 6. Proper degree-bounded actual D4 physical realization

Use fixed eight-state D4 with elementary binary quotient and center as before. There are three distinct nonzero one-dimensional quotient lines in F2^2. Restrict each X_i generator to line (1,0), Y_j and Z_a generators to line (0,1), and W_b generators to line (1,1), with arbitrary respective center bits. Their actual axis domains each have four group elements, affine quotient restriction plus free center. The true commutator of two groups on DISTINCT nonzero binary lines gives r^(2 times product of their scalar quotient bits), since the alternating commutator pairing of distinct nonzero F2^2 vectors is one. This includes the third line, not merely the rotation/reflection pair. All needed pairs (XY,XZ,XW,ZW) are on distinct lines, so their genuine central commutators realize exactly the desired binary monomials. No nonabelian group equation is approximated.

There are 2k+6 generator groups. Give each an actual inverse with identity-pinned result: same number of inverse groups, identity result groups, and inverse multiplication factors. Use three actual multiplication intermediates for every needed pair commutator (generator product then two inverses), as in the prior controls. The number of pairs is

a=k(k+1)/2 + 2 + 6 = k(k+1)/2+8,

counting all XY terms i+j<k, the two singleton scalar products X0 Z0 and X0 W0, and all ZW terms i+j<3. For each XY output degree and each ZW output degree, accumulate the appropriate actual central commutators from an identity-start group via chain multiplications and pin the final group to its desired bit. There are k+3 aggregate identity starts, a-2 aggregate multiplication factors (the two scalar-product outputs are directly pinned commutators), k+3 aggregate final pins, and the two scalar commutator pins. Thus

M (semantic multiplication factors) = (2k+6)+3a+(a-2)=2k+4+4a,
g (semantic group variables) =3(2k+6)+3a+(k+3)+(a-2)=7k+19+4a,
u_axis=2k+6,   u_singleton=(2k+6)+2(k+3)+2=4k+14.

All multiplications have distinct semantic port groups. Exact quotient elimination leaves the 2k+6 generator scalar quotient bits free, with the intermediate quotients determined and all pinned central commutator/aggregate outputs quotient zero. Exact center elimination via the inverse/forward unit pivots leaves precisely the true q components and targets above. Every generator center bit is free; the commutators depend only on their quotients, all other group states determined. Thus exact categorical word count is 2^(k+1)*2^(2k+6), separate from private physical helper completions.

Create one distinct actual onehot8 categorical packet for EVERY factor occurrence of a semantic variable in multiplication or unary domains, number

K_packets=3M+u_axis+u_singleton=12k+32+12a.

Join each semantic group's packet copies by a chain of true actual equality factors, K_packets-g links. Each packet is in one original factor and at most two equality factors. Do not confuse K_packets with the weighted deficit budget K=3.

Use the previously verified actual proper OR3 packet/factor truth encoding: each packet 41 Boolean variables and 62 rows, each multiplication 448 forbidden ordered tuple clauses, each equality 56 private helpers/112 rows, each axis domain 8 private helpers/16 rows, each singleton pin 14 helpers/28 rows. These axis counts apply equally to the third quotient line because its domain size is also four. Thus exact physical counts are

Boolean variables = 97 K_packets -56g +8 u_axis+14 u_singleton,
OR3 rows =174 K_packets -112g +448M +16 u_axis+28 u_singleton.

Every indicator actual degree <=15+56+2*14=99, private helper degree <=4. All rows have three distinct actual labels; signed rows distinct by construction. Actual physical connectivity holds: every X_i interacts with Y_0 and every Y_j with X_0 in their convolution; X_0 has the actual two cross-product connections to Z0,W0; every Z_a interacts with W0 and every W_b with Z0 in their convolution. Inverse and aggregate chains attach, as do clone equality paths and all packet/helper rows. Thus a proper connected bounded-occurrence OR3 family of size O(k^2), not an exact5 or high-girth source.

All physical clause groups are enforced exactly by the true onehot multiplication/equality/unary encodings proved earlier. Any semantic satisfying assignment has real private helper backfill; any physical satisfying word maps to precisely the stated actual group equations. The source provides/permits verification of its coherent group-table factor layout; we do not assert arbitrary raw OR3 recognition. The acquired actual quadratic obstruction chart needs no hidden target word; subsequent filtration and deficient-layer backfill are coordinate-free finite algebra.

## 7. General scope

This theorem makes the preceding Hensel method complete above any fixed coarse profile when its actual weighted deficient-layer budget is tractable, with precise true polynomial ANF representation and exact final physical checks. It does not prove small coarse spaces, small weighted budget, or the existence of a useful compatible centroid filtration for arbitrary high-girth native or bounded-occurrence source inputs. The strict linked-ring source shows a real nonlinear obstruction at a non-surjective layer and a genuine need to coordinate earlier kernel choices; it is not a complexity lower bound or a general NP inclusion proof.