# Sharp maximal K-subset metric palette on the sphere via double-root guards

Fix d>=3 and let D=d(d+3)/2 and K=floor((D-1)/2). For every sufficiently large N there is one rational N-point spherical stock such that every K-subset is a strict actual ellipsoid trace with a form arbitrarily close to identity, but the number of distinct SPD shapes required to cover all K-subsets, even allowing arbitrary SPD forms, is Theta_d(N^K). Here forms are counted up to positive scalar equivalence; centers and radii are free. More precisely, for N=3n, the construction has n distinguished cores, and **any one SPD shape realizes at most one of the binom(n,K) strict designated core K-subsets**. The universal upper for this stock is one shape per K-set. For fixed d and fixed rational eta>0, all sites and each of the near-I witnesses can have O_{d,eta}(log N) bits. This extends the earlier k<=d guarded-stock palette theorem to the *maximal spherical K* for d>=3. It does not assert the same exponent for intermediate d<k<K, nor a two-coaxial-metric contrast bound.

## 1. Two nested Chebyshev spaces on a common spherical curve

Use the rational stereographic base-five curve and the D-dimensional spherical quadratic space F of the companion sharp spherical trace theorem. Identify a restricted quadratic with its rational numerator polynomial after multiplication by the positive H(t)^2. There is a common small open interval (0,t0) on which every nonzero element of F has at most D-1 zeros counted with multiplicities, by the earlier leading-exponent Wronskians and Rolle argument.

Let L be the subspace of spherical restrictions of affine functions (dimension d+1). It has the same zero-count property with its own dimension: first divide the affine numerator polynomials H^2,X_1 H,...,X_d H by their common positive H(t), leaving H,X_1,...,X_d. These d+1 polynomials remain independent by the rational stereographic map and collision-free substitution (an affine function vanishing on the sphere must vanish identically). Row-eliminate this subspace separately by lowest exponents; as in the earlier proof every prefix Wronskian has nonzero Vandermonde leading term. Shrinking t0 if necessary gives a common interval on which nonzero elements of L have at most d zeros counted with multiplicity. The positive H does not change zero counts or multiplicities. No assertion that the original F basis starts with the L basis is needed.

Let pi:F->F/L be the linear projection to the shape quotient. Concretely use the fixed rational basis constant, linear terms, all quadratic monomials except x_d^2; pi discards the constant and linear entries. For a physical ellipsoid power x^T Q x+B dot x+C its quotient coordinates record the off-diagonal coefficients and Q_ii-Q_dd, i<d. Thus pi=0 exactly for a scalar metric Q on the sphere. If two actual ellipsoids use the same SPD shape up to positive scalar, their nonzero quotient vectors lie on the same positive ray.

For a finite set A of distinct parameters in this interval, write W_A={f in F:f(t)=f'(t)=0 for all t in A} and U_A=pi(W_A). We may equivalently impose double zeros on numerator polynomials, since H>0. If 2|A|<=D, then dim W_A=D-2|A|: the first 2|A| functions of the F Chebyshev basis have nonsingular Hermite evaluation matrix, since any nonzero combination satisfying all 2|A| zero conditions would violate their 2|A|-1 zero bound. If 2|A|>D-1, W_A={0}. Moreover pi is injective on W_A whenever 2|A|>d, because a nonzero element of L cannot have that many zeros. In particular it is injective for |A|=K,K-1, and also for K-2 when D is even. Indeed if D is odd, 2(K-1)=D-3>d for d>=3; if D is even, d>=4 and 2(K-2)=D-6>d. For all |S|=K, dim U_S=s=D-2K, either 1 (D odd) or 2 (D even).

Whenever pi is injective on a common encompassing space W_A, intersections of projections of subspaces W_{A union B} agree with the projection of their intersections. This follows because two vectors in W_A with equal projection are equal. With several subspaces the same argument applies to every projected vector. We will use this to translate combined double-root constraints into subspace intersection facts.

## 2. Generic core stock has pairwise disjoint maximal shape subspaces

We show that for n distinct suitably chosen rational core parameters t_1,...,t_n in (0,t0), all pairs of distinct K-subsets S,T satisfy

    U_S intersect U_T = {0}.

First show for each fixed pair of distinct abstract label sets S,T that some assignment of all n distinct parameters yields this disjointness.

### D odd, s=1

Choose a label t in S\T, and let A=S\{t}. Fix all other label parameters, including all of T. The quotient map is injective on W_A (2(K-1)>d). As the parameter of t varies over the interval avoiding all fixed parameters, the lines U_{A union {t}} are pairwise distinct: for any two distinct parameters t,t', their intersection is the projection of W_{A union {t,t'}}, which is zero because K+1 double roots exceed D-1. U_T is a fixed line. At most one variable parameter gives nonzero intersection with U_T. Choose another.

### D even, s=2

If S,T differ by only one label on each side, both share A of size K-1. Injectivity on W_A again gives intersection zero because their union has K+1 double roots.

Otherwise choose two distinct labels t,w in S\T; let A0=S\{t,w}, size K-2. Fix all other parameters, in particular all of T. Pi is injective on W_{A0} (2(K-2)>d). As w varies, the spaces U_{A0 union {w}} have dimension 4. Take any three distinct candidate parameters for w, avoiding the fixed labels. The intersection of their three projected 4-spaces is zero: in the encompassing W_{A0} injectivity identifies a common vector with a function having double roots at A0 plus the three new parameters, a total of K+1 double roots. Consequently the fixed 2-space U_T cannot be contained in all three 4-spaces. Fix a choice of w for which it is not contained, and write A=A0 union {w}. Then dim(U_A intersect U_T)<=1. Now vary t over the interval avoiding the other parameters. The projected 2-spaces U_{A union {t}} are pairwise disjoint outside zero, by injectivity on W_A and the same K+1 double-root contradiction. If U_A intersect U_T is zero, every t works; if it is a line, at most one of these pairwise disjoint 2-spaces contains that line and hence intersects U_T nontrivially. Choose a different t. This completes the pairwise existence proof even for disjoint S,T.

### Simultaneous rational generic choice, with controlled bits

Use the fixed rational polynomial basis of F and L. For each fixed distinct S,T, consider the homogeneous linear system on two full coefficient vectors f,g:

    Hermite_S f=0, Hermite_T g=0, pi(f)-pi(g)=0.

Here Hermite rows evaluate the numerator polynomial and its derivative at the selected variables t_i. Its entries are rational polynomials in the n parameters (for pi rows constant). Disjointness of U_S,U_T and injectivity on each W imply this matrix has full column rank 2D, and conversely full column rank excludes a common nonzero projection. The preceding existence proof shows at least one of its 2D-column minors is a nonzero polynomial. Select one such minor for every pair of distinct K-subsets. The product of these nonzero polynomials and all (t_i-t_j) is nonzero. A nonzero polynomial of total degree M cannot vanish on every point of a Cartesian grid with more than M values in each coordinate (successive polynomial interpolation, or induction on variables). All individual degrees are bounded in terms of fixed d, and there are O_d(n^{2K}) pairs, so the product degree is polynomial in n for fixed d. Choose a rational grid of that size inside a fixed compact subinterval of (0,t0). This yields distinct rational core parameters with O_d(log n) bits and simultaneous pairwise disjoint projected shape subspaces; reordering the core labels does not affect the property.

## 3. Two bracketing guards per core force the shape ray to select at most one designated K-set

At each t_i add two distinct guard parameters t_i-epsilon and t_i+epsilon, for one sufficiently small positive rational epsilon, with all 3n points distinct in the common interval. Keep the cores themselves. By the companion spherical Chebyshev theorem every K-subset of this entire 3n-point stock, including guard-bearing sets, is a strict trace of an actual near-identity SPD ellipsoid. We now lower-bound palette size using only the binom(n,K) designated core-only targets.

Suppose contrary to the claimed shape separation that for arbitrarily small positive epsilon one same shape can realize two distinct designated core K-sets S,T, with potentially different centers/radii. There are finitely many pairs so along a sequence epsilon_j->0 take S,T fixed. Let f_j,g_j in F be the two restricted ellipsoid powers, represented in the fixed coefficient basis, each normalized separately to unit coefficient norm by a positive factor. For each selected core of f_j, its power is strictly negative there and strictly positive at each of the two adjacent guards. Consequently its numerator polynomial has one zero between the left guard and core and one between the core and right guard. By Rolle it has a derivative zero between those two zeros. The normalized finite-dimensional polynomials and their first derivatives converge uniformly on a compact neighborhood of the core stock along a subsequence; each zero sequence and derivative-zero sequence tends to the corresponding core. Hence the limits f in W_S and g in W_T, each nonzero because its coefficient norm is one. This argument applies independently to all selected cores and to both witnesses, and does not rely on strict signs persisting in the limit. Since pi is injective on W_S,W_T, both limit projections are nonzero. For each j the projections of f_j,g_j are proportional (same shape up to scalar); vanishing of all their 2x2 minors survives the limit, so their nonzero limit projections are proportional. This contradicts U_S intersect U_T={0}. Thus a sufficiently small positive rational epsilon forces any one SPD shape to realize at most one designated core K-set. Scalar shapes cause no exception, since their zero projections could not survive with normalized nonzero limits in W_S.

## 4. Quantitative inverse-polynomial guard spacing

The compactness proof can be made bit-efficient. Use coefficient infinity norm in the fixed rational polynomial numerator basis corresponding to the original restricted quadratic basis (constant, linear, and nonredundant quadratic monomials), so pi simply extracts the shape coordinates, and \|pi(f)\|_infty<=\|f\|_infty. On a fixed compact subinterval covering every core and guard, choose a fixed constant C>=1 bounding the sum over basis polynomials of the absolute first derivatives and of second derivatives (e.g. sum of their coefficient absolute values times powers of their degrees on |t|<=1). For any actual witnessed core and its two guards, the two zero points and derivative zero by Rolle give

    |P(t_i)| <= C epsilon ||f||_infty,
    |P'(t_i)| <= C epsilon ||f||_infty,

by the mean value theorem. Hence ||Hermite_S f||_infty <= C epsilon ||f||_infty.

For each S, the stacked rational matrix M_S=[Hermite_S;pi] has full column rank by pi-injectivity on W_S. For each distinct pair S,T, the stacked two-vector system matrix M_ST of the preceding section also has full column rank. Because each matrix has fixed dimension and rational entries of O_d(log n) bits, there exist uniform bounds K1,K2>=1, polynomial in n with d-dependent constants, such that

    ||f||_infty <= K1 max(||Hermite_S f||_infty,||pi(f)||_infty)
    max(||f||_infty,||g||_infty) <= K2 max(||Hermite_S f||_infty,||Hermite_T g||_infty,||pi(f)-pi(g)||_infty).

To see the polynomial bound, choose in each full-column-rank matrix a square nonsingular row submatrix. Its determinant numerator is a nonzero integer after denominators of polynomial size are cleared, and each cofactor and each denominator have polynomial size at fixed dimension. Cramer's rule bounds the inverse row sums by a polynomial in n. There are at most polynomially many S,T for fixed d, and a common worst upper polynomial works. No numerical singular-value bound is needed.

Choose epsilon positive rational smaller than the separation needed for distinct core/guard parameters and smaller than 1/(4 C K1 K2). For any witness f, if pi(f)=0 or if ||pi(f)||_infty<||f||_infty/K1, the first inequality together with C epsilon<1/K1 is contradicted. Thus its shape projection is nonzero and ||f||_infty<=K1 ||pi(f)||_infty. For two same-shape witnesses multiply by positive factors so pi(f)=pi(g) and that common infinity norm is one. Then both full norms are at most K1, at least one full norm is >=1 (indeed both are). The matrix M_ST inequality gives

    1 <= K2 C epsilon K1 < 1/4,

contradiction. This directly establishes the same-shape exclusion, including scalar shapes and all translates, without nonquantitative limit assumptions. Since the minimum core spacing is inverse polynomial on the chosen rational grid and all inverse bounds are polynomial, epsilon may be inverse polynomial in n for fixed d. Consequently all parameters and physical coordinates use O_d(log n) bits. Interpolation from the companion theorem at these rational guarded parameters yields actual near-I witnesses of the same fixed-d, fixed-eta bit order.

Counting the binom(n,K) core-only targets gives the lower bound Omega_d((3n)^K). For arbitrary sufficiently large N use n=floor(N/3) and add at most two further generic distinct rational parameters in the same interval. The guard restriction remains valid, all K-subsets still have actual near-I witnesses, and the asymptotic order is unchanged. The upper is binom(N,K) by taking one witness per subset. The preceding proof specifically treats s=1 or2 at maximal K; it does not extend the pairwise zero-intersection argument to all lower k>d.

## 5. Exact finite controls

The independent replay verifies actual rational Hermite kernel shapes and all pairwise zero intersections by BigInt ranks on small d=3,4,5 spherical core banks (maximal K), including both determinant-parity cases and distinct pairs sharing fewer than K-1 cores. For a small dimension-three bank it also constructs an explicit rational inverse-matrix-derived epsilon, verifies strict actual near-I ellipsoid powers for every designated core K-set against all of the bracketing guard points, and certifies the one-shape cap by the quantitative inequalities. These finite tests are independent controls; the generic rank proof above, not extrapolation from them, establishes existence for arbitrary fixed d and growing N.
