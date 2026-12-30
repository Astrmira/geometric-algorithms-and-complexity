# Semantic coordinate-cut support rank: exact implicit skeleton by squared residual counts, neighborhood signatures, and affine/quadratic separation

2026-12-28, Graph/B4/C4. Pure finite-dimensional Boolean support geometry and exact rational matrix rank. Distinct from B4's point-feature/Veronese multiplier matroid atoms and C4's normal-space cut rank: here rows/columns are actual partial binary assignments on disjoint coordinate sets, with exact support membership. No generic favorable oracle or low rank.

## 1. Semantic flattening rank and exact neighborhood signatures

Let S subset {0,1}^n be an arbitrary finite support. Fix a partition of the actual coordinate IDs into X,Y (allow empty shore). Write U={0,1}^X, V={0,1}^Y, and define the Boolean flattening matrix

  M(a,b)=1 if (a,b) in S, else 0,   a in U, b in V.

The semantic real cut rank is rank_Q M, equal to real rank since M integer. This is not the rank of the original affine normal dictionary or of the degree-two feature matrix on S. Although M can be exponentially large, a set of actual pivot rows and columns can certify an exact rank skeleton under the oracle described below.

Suppose rank M=r, and choose actual row indices A=(a_1,...,a_r), column indices B=(b_1,...,b_r) with W=M(A,B) nonsingular. Then

  M=M(:,B) W^(-1) M(A,:).

This follows from full column span of the pivot columns, determining coefficients by restriction to A. Define the signature of partial assignment a as the binary vector sig_X(a)=M(a,B). Two a have equal signatures iff their entire rows of M are equal. The nontrivial direction follows from the factorization, or independence and spanning of the pivot columns. Thus the signature is exactly the neighborhood equivalence class with respect to all actual complement assignments b, not an approximate margin. Zero signature iff no completion. There are at most 2^r distinct signatures (including zero), potentially fewer. Symmetric statements hold for Y signatures using A. If pivot rows/columns have been verified over any other field, the same neighborhood implication holds via its factorization; 0 and1 are distinct, so modular equality of Boolean entries is actual equality. The acquisition below is specifically rational rank.

## 2. Conditional exact oracle for implicit skeleton acquisition

Require a point support membership oracle and exact counts on binary rectangles with PREFIX restrictions on the X- and/or Y-assignments. More precisely for any prefix-defined U' subset U, V' subset V (unrestricted permitted) and supplied fixed actual a_i,b_j, permit:

  N_0(U',V') = sum_{a in U',b in V'} M(a,b),
  G_L(j,j') = sum_{a in U'} M(a,b_j) M(a,b_j'),
  G_R(i,i') = sum_{b in V'} M(a_i,b) M(a_i',b),
  C(j,i) = sum_{a in U',b in V'} M(a,b) M(a,b_j) M(a_i,b).

Each is an ordinary cardinality of assignments satisfying at most THREE support predicates, with pinned coordinates and identified/shared variables as displayed. In particular C is not assumed available from mere separate marginal counts or one-copy affine counts. It tests three copies of the actual support predicate on actual shared free bits. The counts use exact integers (no signed probability/mass approximation); sizes have O(n) bits. This measurable oracle can arise when the supplied support representation admits exact fixed-copy counts, for example for a fixed number of quadratic Boolean equations via Walsh expansion and Gauss elimination, but no generic efficient implementation is claimed.

Suppose current actual pivot minor W of order t is nonsingular (possibly t=0 empty skeleton). For t>0 let L=M(U',B), D=M(A,V'), Q=W^{-1}, and consider restricted residual

  R'=M(U',V') - L Q D.

Its exact squared Frobenius norm is

  ||R'||_F^2 = N_0 - 2 sum_{j,i} Q_{j,i} C(j,i)
                       + tr(Q^T G_L Q G_R),

where G_L=L^T L and G_R=D D^T. Proof: expand squared norm. First term equals N_0 because Boolean M entries square to themselves. Cross term is sum over a,b of M(a,b)(sum_{j,i}L_{a,j}Q_{j,i}D_{i,b}), yielding exactly the stated triple support counts. Last term is tr((LQD)^T(LQD)) and cyclic permutation gives the displayed trace. This is a rational nonnegative number computed exactly, so zero iff EVERY residual entry on the rectangle vanishes. For t=0 use residual M and norm squared N_0. This avoids any unreliable cancellation-based test of a sum of signed residual entries. Inverse minor entries have polynomial bit length in t by Hadamard/determinant bounds; all count inputs and arithmetic polynomial in n,t and representation size.

At each stage evaluate restricted residual square on the full rectangle. If zero, the entire matrix equals its skeleton, rank exactly t (minor already gives >=t). Otherwise find an actual new nonzero residual entry by prefix self-reduction: fix one actual bit of a or b at a time, query one prefix half; if its squared residual is positive choose it, otherwise choose the other half, whose squared residual is positive because the disjoint halves' norms sum to previous positive value. After all n bits pinned, actual (a,b) has nonzero residual, as certified by exact rational arithmetic and if desired direct membership. This process does not use negative or probabilistic weights.

The new a cannot equal a previous pivot row and b cannot equal a previous pivot column, since residual vanishes identically on all those rows/columns by construction. Append them to A,B. The new minor determinant by the Schur complement formula is

  det W_new = det W * (M(a,b) - M(a,B) W^{-1} M(A,b)),

nonzero. Thus every expansion increases true attained rank by one. Start at t=0 and first nonzero M entry via counts, or report support empty if total count zero.

Given rank cap r, repeat up to t=r; if full residual still positive, one further nonzero minor certifies rank>=r+1. Otherwise return exact skeleton with attained rank<=r. Conditional on rank<=r the method completes after <=r expansions and one final test. Each residual evaluation uses O(t²) of the above counts and polynomial exact arithmetic; each expansion needs <=n prefix tests. Thus oracle calls polynomial O((r+1)^3(n+1)), not exponential enumeration of U,V or S. If attempted cap exceeded, no favorable rank claim; the actual minor is a rank lower certificate, not support infeasibility. A supplied exact skeleton factorization can also be verified by the same full residual squared test.

## 3. Affine normal cut connectivity versus semantic rank: exact identity in affine case

Suppose S is a NONEMPTY affine subspace of the entire binary cube over GF(2), S=o+K, dim K=d. For X,Y define projection ranks r_X=dim pi_X(K), r_Y similarly; these are the ordinary ranks of actual coordinate readout normals in the faithful affine chart. The matroid cut connectivity is lambda=r_X+r_Y-d, nonnegative. Local supported spaces K_X=K intersection E_X, K_Y=K intersection E_Y have dimensions d-r_Y and d-r_X respectively.

For each attained X partial assignment a, its Y neighborhood is a translate (coset) of pi_Y(K_Y) with exactly 2^{d-r_X} elements. Two attained X assignments have equal Y neighborhoods iff their difference is in pi_X(K_X): an intersecting Y completion implies the difference word (a-a',0) lies in K, and conversely such a difference translates any completion. Distinct neighborhoods are disjoint cosets. Thus the attained X assignments form exactly

  2^{r_X-(d-r_Y)} = 2^lambda

equivalence classes, with matching disjoint nonempty Y neighborhoods. The full support matrix splits into this many disjoint allones rectangles plus zero rows/cols. Choosing one actual row and column per rectangle gives identity minor, and each rectangle rank1. Therefore its rank is exactly 2^lambda over ANY field, and the number of nonzero actual neighborhood signatures is also exactly 2^lambda (possibly one additional zero signature outside the projection). This precise link explains why low linear cut ranks control semantic affine gluing, with an exponential transformation of the measured cut rank rather than equality.

It relies on S ITSELF affine over GF2, not merely its affine hull or an outer GF2 affine chart. A nonlinear support inside a product chart can have completely different semantic cut rank.

## 4. Strict quadratic full-affine-hull contrast and cross-characteristic distinction

Take X,Y each of size h>=1, and

  S={(a,b) in GF2^h x GF2^h : a dot b=0 over GF2}.

Its full binary affine hull is the entire 2h-dimensional cube: it contains (a,0) for all a and (0,b) for all b and the origin. Hence the ordinary affine normal cut lambda= h+h-2h=0. Nonetheless for real flattening matrix, M=(J+H)/2, where H_{a,b}=(-1)^{a dot b} is the size 2^h Walsh matrix and J allones. The Walsh orthogonality H H^T=2^h I follows by summing a nontrivial character (pair terms under one coordinate flip). Thus H invertible. Moreover H e_0=allones, so

  H^{-1}(H+J)=I+e_0 allones^T

is invertible over Q (rank-one determinant factor 1+allones^T e_0=2). Consequently real semantic rank is FULL 2^h. All 2^h neighborhoods distinct: for a≠a', choose b with (a-a') dot b=1; one membership differs. Over GF2 the very same 0/1 matrix is 1+a dot b, giving exact rank h+1: factor as the two full-column-rank matrices with rows (1,a) and (1,b), transposed on the right. This also demonstrates why field-of-flattening rank matters, and why the 2^r signature bound can be exponentially loose or tight in different contexts.

This support is defined by ONE simple quadratic equation, and the fixed triple-copy count oracle of section 2 is available via exact Walsh expansion on at most three quadratic conditions (plus affine pins). Nevertheless its real rank can be exponential even with affine cut rank zero. The example is pure Boolean support geometry, not a physical inventory or solver lower bound. It separates normal-space rank, point-feature degree, and semantic cross-cut membership rank.

All results conditional on the actual support representation/oracles and measured rank. No general low rank or cheap count oracle for arbitrary physical target sets, no generic algorithm complexity implication.
