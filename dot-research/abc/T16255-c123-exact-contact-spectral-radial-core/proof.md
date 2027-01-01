# Spectral mixing obstruction for exact sphere-contact banks, via a densest projective subspace

## Statement

Let P be N distinct ordinary 3D points, and a finite bank of actual sphere witnesses with full contact sets E_e = P intersect boundary sphere. Strict interior blockers unrestricted. More generally labels carry arbitrary nonzero vectors f_v in a real rank-R vector space, and each designated contact consists of labels annihilated by one specified nonzero linear functional (full contact membership). Attach any nonnegative incidence weights W_{ve} supported on contacts, normalized sum W=1, and omit zero-marginal rows/columns. Define stationary point/parent weights alpha_v=sum_e W_ve, beta_e=sum_v W_ve. Define
    eta = max_v sum_{e: v belongs to the GEOMETRIC full contact E_e} beta_e.
Notice eta uses full geometric membership, not merely positive W support (they coincide when every incidence is positively weighted).

Let sigma be the second/nonconstant singular norm of the normalized incidence operator (conditional expectation point→parent, subtract stationary mean). Suppose R>=2. Then
    sigma² >= (1−eta)/(R(R−1)).                                   (1)
For ordinary spheres use f_v=(1,p_v,||p_v||²), R<=5. In particular for full rank R=5,
    sigma >= sqrt((1−eta)/20).
If all labels are projectively radially balanced in rank R (dimension-density inequalities below), and every parent contact spans at most q<R, stronger:
    sigma² >= (R−q)/(q(R−1)).                                    (2)
For rank5 ordinary spheres q=4 gives sigma>=1/4; entirely circular contacts q<=3 give sigma>=sqrt(1/6). Unlike sign-rank/Forster-style obstructions, no high-product regularization or signed incidence-label imbalance assumption is needed here; exact CONTACT equalities are essential. Mixed weights, no genericity, even arbitrary parent blockers permitted.

Qualitative consequence: if sigma→0, some actual label belongs to (1−o(1)) of the weighted true contact parents, regardless of dense-subspace degeneracy. Thus a very mixing exact-contact bank with no near-universal contact label cannot be the sought geometric C2 high-overlap construction. This concerns parent contacts, not arbitrary strict ball incidences; it is a necessary structural condition, not a lower/upper net theorem in the free case.

## 1. Densest rank subspace and radial isotropic limit

Choose nonempty subspace L spanned by some labels maximizing mass per rank:
    w/r,  S={v:f_v belongs L},  w=sum_{v∈S}alpha_v, r=dim L.
Finite choice of spans suffices; all positive marginals retained. Since full space mass1 and rank R, w/r>=1/R. For any T⊂S its linear span has rank r_T and contains all its labels, so density maximality gives
    r sum_{v∈T}alpha_v/w <= r_T.
Let target a_v=r alpha_v/w>0, sum_S a_v=r. Represent the vectors in L as rows of a full rank n×r matrix F. We will find a sequence of positive diagonal scalings giving leverage scores converging to a_v, without assuming strict density or exact balancing.

For variables x_v and D_x=diag(exp(x_v/2)), set
    g(x)=log det(F^T D_x² F)−sum_v a_v x_v.
By Cauchy–Binet det is sum over row bases B of positive coefficients det(F[B])² times exp(sum_{v∈B}x_v). Thus logdet is smooth convex in x. Order x descending, T_j prefixes. Greedy linear matroid basis maximizes sum x on bases, with every prefix basis count rank(T_j). Therefore maximum basis weight is
    r x_last + sum_j (x_j−x_(j+1)) rank(T_j)
              >= r x_last + sum_j (x_j−x_(j+1)) sum_{v∈T_j} a_v
              = sum_v a_v x_v.
All coefficients of differences nonnegative; ties/negative x harmless. Taking minimum positive determinant coefficient proves g bounded below. This is the single-global-matroid version of324's local balancing argument, akin to weighted radial isotropic position, but we give an elementary limiting proof.

Minimize g(x)+h||x||² for h>0. By lower bound and coercivity minimizer exists. Comparison with x=0 gives h||x||²<=g(0)−inf g so first-order gradient ||∇g(x)||=2h||x||→0 as h↓0. Let G=F^T D_x² F positive definite. Define transformed column vector z_v=exp(x_v/2) G^(-1/2) f_v^T in R^r (row coordinate convention); then
    sum_v z_v z_v^T=I_r,
    ell_v=||z_v||² = derivative_v logdet -> a_v>0.
For each finite scaling let u_v=z_v/||z_v|| be unit. Since all ell_v tend to positive a_v and finite labels,
   sum_{v∈S} (alpha_v/w) u_v u_v^T
    =(1/r) sum_v (a_v/ell_v) z_v z_v^T -> I_r/r.                   (3)
Thus we have approximate radial isotropy on S through finite invertible linear transforms and positive row scalings. This correctly handles equality cases of density constraints; no assertion of an exact finite transform or preservation of rank by a singular limit.

All local contact equalities are preserved as linear dependence hyperplanes for these finite transforms. No physical coordinates actually changed; only the feature vectors used in proof.

## 2. Spectral contraction of matrix features

Define operator T from scalar functions of v to functions of e by
    (Tg)(e)= E[g(v)|e]=sum_v W_ve g(v)/beta_e.
Stationarity: E_beta Tg=E_alpha g. On centered functions it is a contraction, sigma = its norm on mean-zero L²(alpha) to L²(beta), equivalently the norm of the normalized W matrix orthogonal to stationary sqrt marginals. If disconnected, sigma can equal1. For matrix-valued g with Frobenius norm, applying scalar inequality coordinatewise gives
   E_beta ||Tg−E_alpha g||_F² <= sigma² E_alpha ||g−E_alpha g||_F². (4)

Use at each finite scaling g_v=1_{v∈S} u_v u_v^T, a symmetric r×r feature. Its mean A=E_alpha g tends by (3) to (w/r) I_r. Since ||u_v u_v^T||_F²=1, we have
   E_alpha ||g−A||_F² = w−||A||_F² -> w−w²/r.

Call parent e GOOD if its actual contact functional annihilates all L, equivalently geometrically contains every label of S (because S spans L). Otherwise its restriction to L nonzero, and every contact feature from S lies in a proper hyperplane within L. After each finite invertible transform and normalization, their span still proper. Hence M_e=(Tg)(e), the weighted PSD conditional covariance on those contacts, has rank<=r−1 for non-good parents, including if no S contact mass. It has a unit nullvector n_e. Thus ||M_e−A||_F >= |n_e^T(M_e−A)n_e| = n_e^T A n_e >= lambda_min(A). This is valid even though trace M_e need not equal w and nullvector may rotate with scaling. Take squared (4), lower bound on all non-good parents, and limit (3):
   beta(non-good) w²/r² <= sigma² (w−w²/r).                     (5)

Since all good parents contain every v∈S and S nonempty, beta(good)<=eta. If r=1,w=1 the variance on right is zero; then (5) forces every positive-weight parent good, eta=1, (1) trivial. Otherwise w−w²/r>0. Rearrange
   sigma² >= (1−eta) w/[r²(1−w/r)]
           >= (1−eta)/(r(R−1))
           >= (1−eta)/(R(R−1)),
using w>=r/R and denominator1−w/r<=1−1/R. Proves (1). If R=1 all lifted points proportional and exact contact either all or none; every positive edge necessarily contains all if the functional vanishes there, trivial. No division by R−1 claimed in that case.

The full-contact definition matters: if actual contact equality holds for all S, but some designated incidences omitted artificially, they are still geometrically good and counted in eta. This guards against misusing a sparse selected subbank of labels on an otherwise common sphere.

## 3. Full-stock radial balance and local rank q

Assume alpha(T)<=rank(T)/R for all subsets, so choose L full and w=1 as in §1. Then A→I_R/R. For each positive-weight parent, conditional matrix M_e has trace EXACTLY1 (all labels now in S) and rank<=q<R from actual contact span. For trace1 PSD rank<=q, ||M_e||_F²>=1/q by Cauchy–Schwarz on eigenvalues. Thus
   ||M_e−I_R/R||_F² >= 1/q−1/R.
Apply (4) and take limit A→I_R/R. Cross-term changes uniformly vanish since every ||M_e||_F<=1; no rank limit assumed. Global feature variance tends 1−1/R. Therefore
   sigma² >= (1/q−1/R)/(1−1/R)=(R−q)/(q(R−1)).
This is (2). For q=R−1 get sigma>=1/(R−1). For rank5 ordinary sphere q<=4; for circles q<=3 (coplanar contact affine dimension2, lift on sphere is affine) gives sigma>=sqrt(1/6). For lower dimension sphere/plane stock free strong nets already linear (true ball restrictions are halfspaces on common sphere or disks on plane); no novelty claimed in those cases.

## 4. Consequences, example and limits

If sigma²≤δ then (1) says eta>=1−R(R−1)δ. Thus a very mixing exact-contact parent system must have a real label hitting almost all parent weight. On regular k-uniform bank with uniform incidence and parent weights, eta=k/N in regular degree situation (vertex incidence fraction), so full-rank small k<<N has sigma>=~1/sqrt20 even without dimension balance. This is not a contradiction for moderately expanding sparse banks, nor does it itself bound minimum net size. It isolates a structural obstruction stronger than sign-only rank on some exact incidence targets.

The eta correction is ESSENTIAL. Take H rational points of a common unit circle z=0 and G additional points p_j=(1,0,2j). For each integer j=1..G actual sphere center (0,0,j), squared radius1+j²: boundary exactly circle plus p_j; points p_t with t<j are strict interior and t>j strict exterior. Contact equality bank, not necessarily empty. With uniform parent and incidence, each circle vertex has alpha=1/(H+1), each additional p_j alpha=1/[G(H+1)], beta=1/G. Normalized column Gram is
     [H/(G(H+1))] J_G + [1/(H+1)] I_G,
so sigma=1/sqrt(H+1)→0 while eta=1. Thus no positive universal spectral floor without excluding common contact mass; large circles give real counterexample, not abstract incidence.

For matrix-valued features the same argument gives approximate variant on already-balanced unit vectors: if each parent conditional covariance has a direction of energy at most gamma_e, then its Frobenius distance from isotropic mean is at least (1/R−gamma_e)_+ (and averaged version follows from (4)). But arbitrary original near-sphere residual may be amplified by ill-conditioned balancing; no unconditional approximate-contact or sign-only inverse claimed. That caution is important for rational finite precision.

Provenance: construction uses elementary matroid base/logdet scaling as324, conceptually related to Barthe radial isotropic position/Forster sign rank; spectral contraction is Hilbert-space conditional expectation. Earlier325 sign-rank perturbation inverse handled high-product and misclassification mass; here exact local zero/rank gives stronger numerical floor under exact contacts and alternative universal-core conclusion. No claim of solving LP-type/NP lines or external open problem.

## 5. Native controls
Independent replay builds actual rational sphere witnesses for every retained contact set on a two-radius octahedral stock, with all-cross-pair, exactly four-contact and exact triple-contact banks; all signed boundary labels checked, impossible/extra-contact candidate spheres rejected. The stock has an explicit full radial isotropic transform: on radius r=1 or2, choose an invertible map on (1,r²) sending the two radius vectors to orthogonal vectors of length sqrt(2/3)r and leave xyz unchanged. Unit vectors become two group coordinates sqrt(2/5) and direction coordinates sqrt(3/5); symmetry yields covariance I_5/5. The circle-core controls use rational quarter-turn orbits and explicit conditional unit features (1/sqrt3,sqrt(2/3)x,sqrt(2/3)y), and a further bank mixes exact shared-circle parents with 2-circle+2-off-circle actual bridges. Their physical sphere powers and exact contact sets are tested in rational arithmetic. Normalized spectrum/covariance/Frobenius replays use double precision (diagnostics, not exact proof); the universal-circle Gram eigenvalues also have the explicit formula above. This separates actual geometry verification from numerical spectral illustration.
