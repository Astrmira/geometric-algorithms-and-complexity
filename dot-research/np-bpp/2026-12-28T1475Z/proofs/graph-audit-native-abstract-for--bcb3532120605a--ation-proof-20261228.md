# Formal colored homogeneous owner stress (Graph/B4 independent audit)

Scope: exact abstract finite algebra over GF(2). A verified full-word polynomial identity supported on actual failed owners gives a quantitative count lower bound. No generic existence or efficient acquisition of identities with growing lower bound is claimed. Parent separately verified small actual native controls, but no actual raw data were accessed here.

## 1. Linear acquisition of a nonlinear owner-count witness

Let X be a Boolean cube, with owner success predicates g_r(x)=0. Let U_r(x) be verified vector-valued functions in V=GF(2)^t, vanishing whenever owner r succeeds, and assume the full-cube identity sum_r U_r(x)=b. Verification can use squarefree coefficient comparison if these are supplied Boolean polynomials. For every r supply a spanning basis L_r of a subspace S_r containing the image of U_r; the coefficient span of its polynomial is sufficient and mechanical. Thus U_r=L_r y_r, with y_r=0 when r succeeds. This assertion uses a genuine basis (rather than arbitrary redundant generators). Let p=sum_r dim S_r and distinct formal variables Y_r for each owner basis.

Fix integer k>=1. Work in the FORMAL homogeneous polynomial ring (not the squarefree Boolean quotient). Seek a homogeneous degree-k form q on V with q(b)=1 and

   q(sum_r L_r Y_r)

having zero coefficient at every monomial involving variables from fewer than k distinct owners. These are homogeneous linear constraints in coefficients of q, together with one affine equation q(b)=1. Exact Gaussian elimination yields a certificate or reports no certificate in this bank. Because total formal degree is k, every surviving monomial involves exactly k different owners, once each. For any word x with fewer than k failing owners, substitution Y_r=y_r(x) therefore makes all surviving monomials zero. But the identity gives q(b)=1. Contradiction. Thus Q_fail(x)>=k for every word. This is an allword bound, not a conclusion restricted to the odd chart. For the native legal fixed-weight 3-uniform 3-regular model Q_fail<=3D/2, so it also yields D>=2k/3 (with integer rounding if appropriate).

Explicit acquisition needs at most binom(t+k-1,k) unknowns and binom(p+k-1,k) formal coefficient constraints. For fixed k and polynomial t,p this is polynomial, and for k=O(log N), quasipolynomial in N, under the same explicit input/bit assumptions. Such a bank is not guaranteed to have any stress. In particular a logarithmic count lower is not a fixed positive normalized gap.

## 2. Per-owner degree test

Assume sum_r S_r=V (otherwise restrict V to their sum, which contains b). Colored multilinearity is equivalent to: for each owner r, the formal polynomial q(Z+L_rY_r) has total degree at most one in Y_r, with Z independent. Sufficiency: substitute Z=sum_{s != r} L_sY_s. This bounds each group separately. Necessity: let J be any linear right inverse of the full surjective synthesis matrix L. Substitute the group vector JZ into the fully expanded colored polynomial, then add Y_r to group r. Since the polynomial is affine in all variables of that group jointly, total degree in Y_r cannot exceed one, even though coefficients may depend on all other groups and on the Z contribution in group r. The result equals q(Z+L_rY_r) as a formal identity. Thus the condition can be checked separately by owner expansion, with fewer variables than the full joint expansion when individual owner dimensions are small. For structured supplied q one may verify the condition by algebraic identities, without expanding all p variables. There is no claim of generic efficient arithmetic circuit identity testing beyond the explicit coefficient method.

## 3. Matrix rank stress is a special case

Suppose a linear map Phi:V -> Mat_k(GF(2)) satisfies rank Phi(b)=k and rank Phi(s)<=1 on each entire owner subspace S_r. Set q=det(Phi Z), a homogeneous degree-k formal form. Each 2x2 minor of Phi(L_rY_r) is a homogeneous quadratic vanishing at all Boolean assignments of Y_r. Such a homogeneous quadratic must be formally zero: one-variable evaluations identify square coefficients; two-variable evaluations then identify each mixed coefficient. This step cannot be replaced by a general claim that a higher-degree formal polynomial vanishing on the Boolean cube is zero.

Thus owner matrix Phi(L_rY_r) has rank at most one over the rational function field in all formal variables. Expand determinant of the sum by column multilinearity. Any summand choosing two columns from a single owner has determinant zero, since the two chosen columns lie in the same rank-one matrix. Therefore every surviving monomial uses k distinct owners. This is exactly the colored stress condition. Also det Phi(b)=1. Hence this construction subsumes span-safe rank-one matrix stress, while requiring no determinant representation.

## 4. Strict nonmatrix separation

Let V=GF(2)^{2m}, m>=3, basis e_1,...,e_m,f_1,...,f_m. Put q0(x,y)=sum_i x_i y_i. Take a dictionary T of all nonzero v with q0(v)=0, one binary owner variable a_v per dictionary entry, and impose the affine syndrome fiber sum_{v in T} a_v v=b=e_1+f_1. On this fiber U_v=a_v v and owner subspace S_v=span(v), failures a_v=1. This is an abstract affine-fiber example, not a physical exact-one instance. The colored homogeneous degree-two criterion applies to an identity on this fiber, or after an affine parametrization of the fiber by a Boolean cube.

The form q0 has q0(b)=1 and every owner diagonal coefficient q0(v)=0; hence k=2 certificate. Its bound is exact, since e_1,f_1 belong to the dictionary, and no singleton equals b.

We prove uniqueness among formal homogeneous quadratic certificates. Let q vanish on all T. Unit vectors kill square coefficients. Sums of two distinct e's or two distinct f's kill same-side coefficients. e_i+f_j with i!=j kills every off-diagonal x_i y_j coefficient. For i!=j, e_i+f_i+e_j+f_j has q0=0, which makes all remaining diagonal coefficients equal. Thus q is 0 or q0. The equation q(b)=1 uniquely selects q0.

Any 2x2 determinant of four linear forms has polar bilinear rank at most four, because every polar term lies in the span of the four forms. But q0 has nonsingular polar rank 2m>=6. Consequently no span-safe rank-two matrix stress can exist for this dictionary and b: if it existed, determinant would furnish exactly the unique q0, impossible. This is a strict separation from the matrix special case, without implying a solver lower or a physical fixed-gap family.

For m=3, count |T|: x=0 permits 8 y; each of 7 nonzero x permits 4 y; remove zero, giving 35. There are 21 homogeneous quadratic monomials. Exact row reduction of evaluations on these 35 vectors leaves nullity one, as the above proof predicts.

## 5. Actual use and boundary

An actual owner bank may first obtain the full scalar relation module via Gaussian elimination on known Boolean failure-supported test polynomials. Coordinate basis identities produce U_r and b simultaneously; every coefficient vector gives a sound owner span. The present linear constraints then search for homogeneous forms on this canonical relation space, without a random owner-line choice. Degree two corresponds to q(b)=1 and q restricted to every owner span identically zero. Checking basis elements and pairwise sums gives the complete degree-two restriction test, including formal squares.

Parent independently reported fixed tiny direct native controls: on all four actual NO examples a degree-two canonical form was found, with polar ranks 28/40/44/44; none was found on two YES controls. Every accepted identity was checked exactly. This is a measured actual count bound two, not a generic proof family and not a claim of impossibility of matrix stress on those controls; the abstract unique quadric supplies the strict comparison.

Independent B4 conceptual audit: PASS for owner-basis zero implication, colored monomial condition, formal-minor determinant proof, unique high-polar-rank quadric and m=3 count. Parent approved before freeze. No raw data accessed.