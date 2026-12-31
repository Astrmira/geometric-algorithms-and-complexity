# Positive-scale Lorentz closure criterion and genuine strict sign realization

This strengthens c2_lorentz_exact_and_approx_score_criterion to preserve a **uniform score sign convention**, rather than allowing different signs of individual row/query multipliers. It is a necessary-and-sufficient numerical closure criterion for full-rank finite score banks in all physical dimensions. For any finite strict score matrix satisfying it, the positive-scaled approximation realizes the original strict binary signs by genuine ordinary balls. It can serve as a constructive screening tool for candidate finite low-rank C2 incidence score models. It does not guarantee that a particular dyadic table satisfies the criterion, nor classify sign-only realizability when numerical scores are free to change.

## 1. Precise closure problem and statement

Write k=d+2, d≥1, and finite real M of rank k as M_ij=R_i^T f_j with full row/covector spans in R^k. Use **outside-positive** numerical scores: a physically hit label corresponds to M_ij<0. Let C_d^+ consist of matrices
                   M_ij=−a_i b_j (r_j²−||p_i−c_j||²),
                   a_i>0, b_j>0, r_j²>0,
with ordinary real physical points/balls in R^d. Thus all multiplicative factors are positive and there is exactly one uniform global minus sign, not independent sign flips. For inside-positive conventions apply the statement to −M.

Then M belongs to the entrywise closure of C_d^+ if and only if there is a nonzero symmetric real form Q and compatible orientation and infinity ray as follows:

1. Q has inertia (p positive, one negative, d+1−p zero), with 1≤p≤d+1. All rows satisfy R_i^T Q R_i=0.
2. Fix ONE time orientation of its nondegenerate Lorentz component. Every original row lies in the **closed future null cone**, allowing its nondegenerate projection to be zero (i.e. pure kernel). Concretely in a diagonalizing basis q(x,y,z)=||x||²−y² with z kernel, require y_i≥0 (or consistently choose the other orientation instead).
3. There exists one nonzero vector a with Q(a,a)=0 in the same closed future cone (possibly in the kernel), such that f_j^T a≥0 for all original query covectors. This is the weak common infinity ray sign condition.
4. If Q is nondegenerate, additionally f_j^T Q^−1 f_j≥0 for all j. In the degenerate case no extra dual inequality is required for the approximation limit.

All conditions refer to the chosen full-rank row/covector coordinate representation and are invariant under invertible changes of that representation. Zero original rows and query covectors are allowed as limits. The indicated cone/weak-ray conditions are genuinely needed to retain positive row and column scales; the previous arbitrary-scaling closure result did not impose them.

If every original score M_ij is nonzero, choose one sufficiently accurate approximant in C_d^+. Its true physical ball signs, after the uniform reversal, exactly equal the finite original signs. Thus the above is a sufficient geometric criterion for actual sign realization of such a strict score factorization, not just a claim that the exact numerical matrix need exist. It does not assert exact boundary zero preservation; for boundary queries one may separately perturb an available original score representation with correct convention, as in the explicit two-axis-ratio construction.

## 2. Necessity from physical sphere time orientation and infinity

Assume M_n∈C_d^+→M. Fix k linearly independent query columns of M. Use those coordinates for row banks R_i^n and corresponding uniquely determined covectors f_j^n of M_n, which converge to R_i,f_j (as in the previous criterion). For large n all these matrices have rank k. The exact ball factorization has row factors a_i X(p_i) and query factors −b_j L(c_j,r_j²), respectively, where
          X(p)=(p,||p||²,1),       L=(2c,−1,r²−||c||²).
Let G(z)=||z_{1:d}||²−z_{d+1}z_{d+2}. Every physical X(p) with its positive a_i lies in one common future null cone of G (both final coordinates nonnegative, last strictly positive). Each exact query factor −b_j L has coefficient +b_j on the norm coordinate. With an invertible linear change T_n from canonical score coordinates to this physical factorization, put Q_n=T_n^T G T_n and normalize it by a positive Frobenius factor to norm one as before. It has signature(d+1,1), null rows, and strictly positive actual dual query norms. Its time orientation is the pullback of the physical future cone. Take a_n a positive multiple of T_n^−1 e_{d+1}, normalized to Euclidean norm one. This is a Q_n-null vector in the same future cone, and f_j^n(a_n)>0 because the original query coefficient on e_{d+1} is +b_j. This is the actual physical infinity ray of the score representation, not an assumed common approximation.

Pass to a subsequence Q_n→Q, a_n→a. The earlier argument from full row span forces Q nonzero indefinite with at most one negative direction and at least one positive. Let n_n be a Euclidean unit eigenvector of Q_n for its unique negative eigenvalue, oriented so that all R_i^n and a_n have positive pairing with n_n, which is precisely their common future time orientation. The limit Q has a unique strictly negative eigenvalue, so by compactness (and a further subsequence) n_n→n, a unit negative eigenvector of Q. Then n·R_i≥0 and n·a≥0. After diagonalizing Q, this is exactly the closed future-null condition allowing kernel. The limit a is nonzero by unit normalization and remains Q-null. Also f_j^T a≥0 follows from the actual positive infinity evaluations. If Q nondegenerate, continuity of inverses gives f_j^T Q^−1 f_j≥0. All four conditions follow.

## 3. Sufficiency when the limit form is degenerate

Choose a fixed diagonalizing basis with Q=||x||²−y², kernel coordinates z of positive dimension, and future y≥0. Replace it with
                 Q_ε=||x||²−y²+ε||z||² ,
a nondegenerate Lorentz form of inertia(d+1,1).

For every original null row R=(x,y,z) with y≥0, replace y by
                        y_ε=√(y²+ε||z||²).
This tends to original y, gives exact Q_ε-nullity and leaves x,z unchanged. For a nonzero original row its new y_ε is positive: if y=z=0 then nullity implies x=0, a zero row. If an original row is zero, replace it instead by any tiny nonzero future Q_ε-null row, e.g. x along a positive coordinate of size ε, y=ε, z=0. These rows converge to the originals. Do the same explicit future-null deformation for the nonzero original infinity a, obtaining preliminary a_ε→a with kernel component a_z unchanged. Its perturbation is O(√ε) for the fixed finite input, also true when a lies entirely in the kernel.

Use the corresponding dual coordinates for an original covector f. Its Q_ε dual norm is
              q^*_ε(f)=||f_x||²−f_y²+ε^−1||f_z||² .
We perturb every query to a strictly positive infinity evaluation and positive dual norm simultaneously. Identify a with a covector h via the ordinary Euclidean pairing IN THESE FIXED coordinates. Then h(a_ε)→||a||²>0. For each original f with f_z≠0, set
                    f_ε=f+ε^(1/4) h .
Its kernel component stays nonzero, so its dual norm is positive for small ε. Also f(a_ε)≥−O(√ε), as f(a)≥0, whereas the new h term contributes positive order ε^(1/4), hence f_ε(a_ε)>0.

For each original f with f_z=0, choose in the nonempty dual kernel coordinate space a unit covector k with k(a_z)≥0 (if a_z≠0 choose its direction, otherwise arbitrary). Set
                    f_ε=f+ε^(1/4)(h+k).
The kernel component is ε^(1/4)(a_z+k), nonzero with norm≥ε^(1/4) since their dot is nonnegative. Its positive dual contribution is at least ε^(−1/2), hence dominates the bounded original nondegenerate dual values and perturbations even if originally timelike. Moreover k(a_ε)=k(a_z)≥0 exactly, so the h term again overwhelms any O(√ε) negative evaluation at preliminary infinity. This also treats zero covectors. Thus all query perturbations converge to their originals and satisfy both strict conditions.

For each small ε now move the preliminary a_ε, if needed, by an arbitrarily small amount within its future projective null cone to avoid all finitely many perturbed row rays. The strict query evaluation inequalities already hold and persist in a sufficiently small neighborhood. On a nondegenerate Lorentz cone any two future nonzero null rays that are not proportional have strictly negative mutual inner product. Hence for this chosen infinity a'_ε, every Q_ε(a'_ε,R_i^ε)<0, and all f_j^ε(a'_ε)>0. Under the exact criterion proof, the affine homogeneous row denominator is −2Q_ε(a'_ε,R_i^ε)>0, the query coefficient on the norm coordinate is f_j^ε(a'_ε)>0. The physical sign of each ball power therefore has exactly the uniform minus reversal with positive row/query multipliers. All actual radii are positive by strict dual norms. This gives M_ε∈C_d^+ with entries (R_i^ε)^T f_j^ε→M_ij.

## 4. Sufficiency when the limit is nondegenerate

Here keep Q fixed. Keep each nonzero original future null row; replace zeros by tiny nonzero future null points. The original nonzero future null a can remain the preliminary infinity. We construct covector perturbations with strictly positive dual norm AND strictly positive evaluation on a, including simultaneous equality cases.

* If f^T Q^−1 f>0 already, its dual positivity is open; when f(a)=0 add a tiny covector h with h(a)>0 to make evaluation strict, otherwise keep it.
* If f≠0, f^T Q^−1 f=0, but f(a)>0, choose g with f^T Q^−1 g>0 (for example g=Q f in Euclidean comparison coordinates) and add a tiny positive multiple. The dual becomes strictly positive, preserving the already strict infinity evaluation.
* If f≠0 and both dual norm and infinity evaluation vanish, then Q^−1 f is a nonzero Q-null vector orthogonal to a. It is proportional to a by the exact Lorentz null orthogonality fact, so f=κ Q a with real κ≠0. Choose a spacelike covector g with g(a)=0: in Lorentz space select a positive-norm tangent vector to a^⊥ away from its null radical, which exists for d≥1, and take its Q-dual. Also choose h with h(a)>0. Then set
                    f_ε=f+ε g+c ε² h
for a small enough fixed c>0. Its infinity evaluation is c ε² h(a)>0. Its dual quadratic expansion has leading coefficient on ε² equal to
                  g^T Q^−1 g+2 c κ h(a)>0
by choosing c sufficiently small (works for either sign κ); the ε-linear term vanishes because g(a)=0. Higher terms are O(ε³). Hence the dual norm is strictly positive for small ε.
* If f=0, choose any spacelike covector with positive evaluation on a, and multiply it by ε. Such a covector exists, e.g. add a sufficiently small positive-evaluation direction to a nonzero spacelike tangent covector from the previous case.

These all converge to the original f and achieve both strict inequalities together. Then make a tiny generic future null perturbation of a as needed to avoid perturbed row rays without losing any strict query evaluations. As in §3, the exact sphere coordinate criterion gives positive homogeneous row denominator and positive query norm coefficient for every entry, so uniform outside-positive reversal and actual ordinary sphere powers. This proves sufficiency also in the nondegenerate limit case.

## 5. Scope for C2 and precision

The condition can be checked for a supplied candidate finite rank-(d+2) numerical score model independently of choosing a particular affine sphere parameterization. In the degenerate case it extends the earlier arbitrary-scale Lorentz closure test by the two necessary time-cone/infinity conditions, and their sufficiency resolves the possible sign conflict in taking such a limit. It immediately gives strict finite sign realizability whenever those conditions hold, including the two-aspect positive example (whose explicit rational map remains preferable for quantitative bits and boundary handling).

This theorem is over real coefficients and does not yet assert a uniform linear bit-overhead bound for an arbitrary witness Q,a (they could have very high algebraic complexity). It can likely be made quantitative for supplied bounded-height witnesses using exact fixed-dimensional basis changes, controlled null perturbations and a bounded-height near-generic future chart, but the height details are not included here. We do not claim that a rank-(d+2) sign realization always chooses a numerical score representation meeting the criterion, or that the full C2 prescribed dyadic table does so.

## 6. Exact physical rational controls

Run node check.js. The reference constructs three full-rank degenerate Lorentz banks of ranks two, three, four in d=3, with all rows in the same future cone and an original pure-kernel weak common infinity. It checks original row/covector ranks, perturbs pure-kernel and nondegenerate null rows, and fixes formerly timelike query covectors while obtaining strict positive actual infinity evaluations. Instead of using a fixed potentially wrong chart, it builds a genuine rational change of Lorentz light-cone chart at a chosen perturbed future infinity: a complementary null vector is selected so the row homogeneous denominators and all query norm coefficients are positive. The reference then constructs real physical points, sphere centers, and positive actual squared radii, tests direct true sphere powers with positive scalar factors and uniform reversal, and bounds numerical approximation. A separate nondegenerate case has a dual-null query whose evaluation on infinity is zero and whose tangent perturbation must dominate a negative quadratic contribution; it verifies the exact positive-radius resolution. Across all examples all original STRICT nonzero score signs are preserved. Zero original scores are allowed as numerical limits and are not claimed to retain any specific boundary convention. All control arithmetic is rational.
