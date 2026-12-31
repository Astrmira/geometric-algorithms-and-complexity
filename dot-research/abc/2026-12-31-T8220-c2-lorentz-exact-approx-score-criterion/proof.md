# Coordinate-free Lorentzian criterion for exact and approximate ordinary sphere score factorization

This abstracts the previous reciprocal-axis ellipse negative/positive constructions into a general finite-score algebraic test. It applies in any fixed physical dimension d≥1, and in particular d=3 for C2. It concerns numerical score matrices with arbitrary nonzero multiplicative row and column scalings. Its approximate form is a complete classification for full score rank d+2. It is NOT a criterion for arbitrary sign-only realizations, because nontrivial row/column scaling signs or freely changed magnitudes may change the incidence interpretation.

## 1. Setup and physical Lorentz form

Put k=d+2. Let M be a finite real matrix of rank exactly k. Choose any full rank factorization
                       M_ij=R_i^T f_j,
                       R_i,f_j∈R^k .
Equivalently choose k independent columns of M and take each R_i as the row vector of its entries in those columns, regarded as a column; the corresponding f_j are unique coefficient vectors (the selected ones are standard basis). Both banks span R^k. Exact score realizability up to nonzero row/column scaling does not depend on the choice of this full-rank factorization.

For an ordinary physical point p∈R^d its actual lifted vector is X(p)=(p_1,…,p_d,||p||²,1). Its homogeneous form
                   G(z)=Σ_{a=1}^d z_a²−z_{d+1}z_{d+2}
has inertia (d+1 positive, one negative). Its symmetric matrix has identity in the first d coordinates and off-diagonal entries −1/2 in the last two. A real positive-radius ball with center c, squared radius r²>0 gives covector L=(2c,−1,r²−||c||²), so the actual ordinary power is X(p)^T L. In particular its **dual** Lorentz norm is
                    L^T G^(−1) L=4r²>0,                    (1)
where in matrix expressions G denotes the associated symmetric matrix. The inverse's last two off-diagonal entries are −2.

## 2. Exact criterion

A finite full-rank score matrix M admits exact real ordinary positive-radius ball powers up to nonzero independent row and column multipliers IF AND ONLY IF:

* every R_i is nonzero;
* there exists a nondegenerate symmetric real form Q of inertia (d+1,1) with R_i^T Q R_i=0 for ALL i;
* every query covector satisfies f_j^T Q^(−1) f_j>0.

The third condition includes nonzero query covectors. If zero-radius balls are permitted, positive dual inequalities may be made weak with nonzero query covectors retained.

**Necessity.** For any exact representation absorb row multipliers into the true lifted point vectors and column multipliers into actual ball covectors. These form one full-rank factorization of M. Any two full-rank factorizations of the same rank-k matrix are related by an invertible T: the new row and covector coordinates have Z_i=T R_i, L'_j=T^(−T)f_j. By the actual sphere row null form and dual property (1), Q=T^T G T has the required inertia, null rows, and strictly positive dual query norms (query multipliers are squared in the dual quadratic). Physical homogeneous row vectors and their nonzero multiples cannot vanish. This proves necessity.

**Sufficiency.** Given Q, choose a nonzero Q-null vector a whose projective ray is not any row R_i's ray and for which f_j^T a≠0 for every query. Such a ray exists: the real projective Lorentz null cone is a sphere of dimension d≥1 after choosing a time orientation and normalizing time magnitude. It spans R^k, so no nonzero linear covector vanishes identically on it; its zero set there has empty interior (equivalently the nonzero affine restriction on a unit sphere cannot vanish on an open spherical subset). Finitely many such zero sets and finitely many row rays cannot exhaust the sphere. Two nonzero Q-null vectors are Q-orthogonal only if proportional, by the equality case of Cauchy-Schwarz in diagonal Lorentz coordinates.

Find an invertible coordinate change T with T^T G T=Q and T a=e_{d+1}, the standard null ray at infinity. Such a choice follows explicitly from a Lorentz hyperbolic basis: choose w with Q(a,w)≠0, subtract a suitable multiple of a to make w null, then scale it to b with Q(a,b)=−1/2. The orthogonal complement of span(a,b) is positive definite; choose its orthonormal basis and map the resulting basis to the canonical G basis. Put Z=T R_i and L'=T^(−T) f_j. The last coordinate Z_{d+2}=−2 a^T Q R_i is nonzero by the choice of a. Therefore
                  p_i=(Z_1,…,Z_d)/Z_{d+2}
is an actual real physical point and Z/Z_{d+2}=X(p_i) by nullity. Also the norm coefficient L'_{d+1}=f_j^T a is nonzero. Multiply L' by −1/L'_{d+1} to make that coefficient −1, identifying actual center c=first d coordinates divided by two and last coordinate K=r²−||c||². Its actual radius is strictly positive:
                    r² = [f_j^T Q^(−1) f_j]/
                              [4 (f_j^T a)²] >0 .
This proves it is a genuine positive-radius ordinary sphere. The original M entry is exactly −Z_{d+2} L'_{d+1} times its actual sphere power, the required nonzero row/column product. No external or artificial query shape is necessary.

**Sign of the scaling factors.** If one wants all row and column multipliers positive up to one single global score reversal (and thus preservation of binary score signs after that reversal), there is the following further exact condition: choose the above null infinity a so that a^T Q R_i has one common nonzero sign across all rows and f_j^T a one common nonzero sign across all query covectors, with the resulting global product sign as desired. This condition is necessary from actual physical rows with last coordinate one and actual powers with norm coefficient −1, and sufficient by the same construction. It is not covered by arbitrary independent multipliers automatically. The two-ratio ellipse construction supplies this positive-scaled version explicitly; the general criterion here otherwise allows different row/query multiplier signs.

## 3. Complete closure criterion for approximate scores (arbitrary nonzero multipliers)

Let C_d be the set of finite matrices that are numerical real sphere-power matrices up to arbitrary nonzero row/column scaling, for positive-radius ordinary balls in R^d. For a finite matrix M of rank exactly k=d+2, the following two alternatives give a necessary-and-sufficient test for M belonging to the entrywise closure of C_d:

(A) There exists a NONZERO symmetric form Q with inertia (p positive, one negative, d+1−p zero), for some 1≤p≤d, and R_i^T Q R_i=0 for every row. This is a degenerate indefinite Lorentz-limit form. No extra query dual inequality is required in this degenerate case for approximate numerical scores with arbitrary multipliers.

(B) There exists nondegenerate Q of inertia (d+1,1) with every row null and f_j^T Q^(−1) f_j≥0 for every query.

Rows and queries allowed to be zero in the target limit can be handled by perturbation even though they cannot be zero in an exact full-rank representation. This criterion is independent of the chosen full-rank coordinates. It describes a closure of scaled numerical score matrices, not closure of sign-preserving geometries with uniform multiplier sign.

**Necessity.** Take any sequence of exactly realizable scaled matrices M_n→M. Select k fixed columns of M forming a full-rank submatrix and keep those coordinates for the row banks R_i^n. For large n these submatrices remain full rank, so M_n has rank k (ordinary sphere power rank≤k) and R_i^n→R_i. The other query column covectors f_j^n converge to f_j as well: choose any k fixed independent rows of the selected column submatrix and solve the invertible k×k coefficient system, whose inverse is continuous. The exact criterion gives nondegenerate Lorentz forms Q_n with null rows and positive dual query norms. Normalize each Q_n by a positive Frobenius factor to have norm one. A subsequence converges to a symmetric nonzero Q, still vanishing on every limit row. By eigenvalue continuity its inertia has at most d+1 strictly positive and at most one strictly negative direction. It cannot be positive or negative semidefinite: all such a form's null vectors lie in its kernel, whereas the original R_i span R^k, forcing Q=0, excluded. Hence it has exactly one negative direction and at least one positive. If degenerate we are in (A). If nondegenerate Q_n^−1→Q^−1 (after our normalization) and f_j^n→f_j, so all limit dual query values are ≥0, giving (B).

**Sufficiency for a degenerate indefinite form (A).** Use a fixed basis expressing Q in coordinates (x,z,u,v) as
                  Q(R)=||x||²−uv
with x∈R^(p−1), kernel z∈R^(d+1−p) of positive dimension, and u,v real. Let
                  Q_ε(R)=||x||²+ε||z||²−uv ,
which is nondegenerate of inertia (d+1,1) for ε>0. Perturb each original Q-null row to a Q_ε-null nonzero row tending to it:
* If u≠0, keep x,z,u and replace v by v+ε||z||²/u. If u=0,v≠0, keep x,z,v and similarly replace u. The exact product identity uses original ||x||²=uv.
* If u=v=0, nullity implies x=0. When z≠0, choose u'=sqrt(ε), v'=sqrt(ε)||z||². When z=0 too (zero row) choose u'=sqrt(ε), v'=0 and keep x,z zero. These are nonzero Q_ε-null rows converging to the original.
Thus we obtain R_i^ε→R_i. In dual coordinates (f_x,f_z,f_u,f_v), the Q_ε inverse norm is
            ||f_x||² + ε^(-1)||f_z||² −4 f_u f_v .
For original covectors with nonzero kernel component f_z, this is strictly positive for sufficiently small ε even without perturbing the covector. For those with f_z=0, choose an arbitrarily fixed unit vector in the nonempty dual kernel coordinate space, and add ε^(1/4) times it to f_z. This tends to zero but contributes ε^(−1/2) to the dual norm, which overwhelms any fixed finite negative value. The zero covector case also becomes strictly positive this way. Hence all perturbed covectors f_j^ε→f_j are strictly Q_ε-spacelike. The exact criterion applies to these finite, genuinely nondegenerate null-row/spacelike-covector banks (their ranks remain full for sufficiently small ε by continuity). It yields actual positive-radius ordinary sphere powers after nonzero independent row/query factors, with entries equal to (R_i^ε)^T f_j^ε→M_ij. This proves (A) sufficient. No sign-preserving scale assertion is made by this general argument.

**Sufficiency for (B).** Keep nonzero original rows. If an original row is zero, perturb it to a tiny nonzero Q-null vector. If a dual query norm is already positive, keep it. If a nonzero query has zero dual norm, perturb f toward a covector g with positive dual bilinear pairing f^T Q^−1 g>0; e.g. g=Q f in arbitrary Euclidean comparison coordinates gives ||f||²>0. Then a sufficiently small positive step makes the dual norm strictly positive. If f=0, perturb toward a fixed spacelike covector. All these changes tend to zero. Invoke the exact criterion for each perturbed finite matrix to obtain numerical convergence. This completes the necessity-and-sufficiency proof.

## 4. Consequences and limits for C2 constructions

The general test identifies an intrinsic barrier to exact or approximate ordinary sphere scores BEFORE attempting a particular coordinate formula. If candidate rank-five row coefficients admit no nonzero indefinite homogeneous quadric of an allowed Lorentz signature, even arbitrary independent row/column scaling and arbitrarily ill-conditioned physical embeddings cannot approximate those scores. This matches the earlier three-aspect reciprocal-axis ellipse finite witness. If the only form available is a degenerate Lorentz form, exact representation fails but approximate scores are always possible in the arbitrary-scaling sense regardless of the original finite query coefficient choices. This explains the two-aspect positive construction from a general perspective (there rank-two q=(A−ρ_1 B)(A−ρ_2 B) is the degeneration, and explicit favorable chart additional sign structure makes its approximation preserve finite strict incidences). For a nondegenerate Lorentz row form, positivity of dual query norms is the additional genuine physical radius condition. It must not be forgotten when treating an arbitrary homogeneous null embedding as ordinary sphere incidence.

This criterion is not a solution to C2 sign realization: an original sign matrix may admit innumerably many numerical score matrices, and arbitrary independent multipliers may flip some row/column incidence classes. The positive-sign chart condition above can be checked as a separate geometric question; no general positive-sign approximation classification or small-bit bound follows from the abstract closure argument. The earlier rational two-ratio construction provides those stronger scoped features explicitly. The present theorem suggests searching for candidate dyadic low-rank score maps with a common degenerate Lorentz null form rather than attempting an impossible exact projective lift of the full constant-area ellipse coefficient family.

## 5. Independent exact physical replay

Run node check.js. The replay uses d=3 original rank-five finite coefficient banks with rank-two, rank-three and rank-four indefinite forms. It independently tests row/query full rank, includes true kernel-only rows and initially timelike dual query vectors with zero kernel component. For three rational dyadic perturbation scales it constructs the exact nondegenerate null rows, strictly spacelike covectors, true real physical row points, actual sphere centers and strictly positive squared radii by rational lift. The tested fixtures explicitly use a chart with nonzero last row coordinate and nonzero query norm coefficient (including negative projective row multipliers on purpose). Every actual direct squared-distance ball power is matched to the corresponding perturbed numerical score with the derived multipliers, and its error to the fixed original score is bounded. The generic existence proof handles charts where a different infinity ray is needed; the finite replay checks the exact physical factors and the less obvious kernel-row/timelike-query perturbations.
