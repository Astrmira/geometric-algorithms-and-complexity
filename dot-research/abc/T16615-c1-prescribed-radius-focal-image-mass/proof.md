# C1: focal-image mass obstruction for prescribed-radius center surfaces

Companion to packet 360. Ordinary Euclidean spheres with compact semialgebraic C^2 center surface and a fixed positive semialgebraic C^2 radius field. The inverse is a sharpened classification for physical weak-stock-limit or fixed-law hardness, not the unrestricted C1 solution.

## 1. Contact images and statement

Use the hypotheses not the safety conclusion of 360. For allowed c, a=grad_Sigma r, normal n, define the physical stationary-contact maps (for ||a||<=1)

    p_±(c)=c-r a±r sqrt(1-||a||²)n
    H_±(c)=I-aaᵀ-r Hess_Sigma r∓r sqrt(1-||a||²)S_n.

Define the compact dangerous actual data image Z to be the set of all p_±(c) with H_± PSD-singular. The definition is invariant under orientation reversal. Continuity in each chart and on the compact normal double cover, plus the closed conditions ||a||<=1 and PSD-singularity, give compactness. All fields and their derivatives are semialgebraic on those fixed extendible charts, so Z is semialgebraic as well.

For any sequence of N-label stocks P_N in R^3 whose empirical probability laws converge weakly to a law mu, for every sequence of integer thresholds k_N with R_N=N/k_N tending to infinity,

    limsup tau(P_N,k_N;Sigma,r)/(R_N ln R_N) <= mu(Z).          (1)

Here tau is the actual strong-net minimum for the center-dependent radii, open or closed; no restriction on data locations. Repeated labels may be included. In particular, if mu(Z)=0 all such sequences have sublog leading coefficient zero. This holds almost surely simultaneously over all threshold sequences and prefixes if P_N is drawn from one iid sequence of a fixed probability law mu.

Moreover Z has semialgebraic dimension <=2 always and hence zero ambient three-dimensional Lebesgue measure. Its non-grazing portion Z_ng, consisting of dangerous contact images with ||a||<1, has dimension <=1. Only the grazing portion Z_g with ||a||=1 can have dimension 2. These claims are about actual physical contact positions (not just the set of center parameters). They are independent of finite sampling.

For general o-minimal definable C^2 charts/fields, replace Z by Z' = Z union all actual grazing (||a||=1) PSD contacts, including PD ones, and the same leading bound (1) holds with Z'. Z' is closed within the compact physical contact locus; it has definable dimension <=2. This version does not use constant algebraic-description locally-fat object theory.

## 2. Off the image, the safe theorem is uniform

Fix delta>0. Restrict attention to actual labels with dist(p,Z)>=delta. At each allowed chart anchor, there are at most two stationary sites (one if they coincide). Any unsafe site belongs to Z; take its classification neighborhood of radius <delta/2, so that no good data label lies in this class. Choose every other class neighborhood as in 360. The local proof of 360 §2–7, including transverse lower-gradient bounds after excluding *all* stationary-site neighborhoods, now works verbatim for the remaining labels. No assertion that the Hessian is uniformly nondegenerate at all possible contacts is needed: omitted classes contain no labels. Compactness of the allowed center locus gives a finite cover for this fixed delta, with uniform constants on all such good stocks. Thus at relative ratio R_g=N_g/k_g>=1 their strong net size is bounded by

    C_delta R_g [1+ ln B_{s_delta}(c_delta R_g)+ log*(2+R_g)]
           = o_delta(R_g ln R_g) as R_g tends to infinity.     (2)

If R_g<1 no heavy trace exists. For bounded R_g>=1 this is O_delta(1). The tame variant works by excluding its enlarged unsafe image Z' to ensure all remaining PD contacts are non-grazing. The finite representative strictification argument 360 §6 is local to a good-stock chart/class and only uses a slightly enlarged geometric neighborhood; it need not retain global exclusion distance after perturbing auxiliary sites, because that condition was only used to classify original labels.

## 3. Physical image dimension, beyond the elementary two-dimensional bound

Both contact graphs are definable and have finite fibers over a center (at most two positions). Their graph dimension is <=2 by definable dimension theory, and projection to p does not increase dimension. This handles possible square-root degeneration at ||a||=1 without any unjustified Lipschitz assumption there.

For the stronger non-grazing image dimension, fix one sign in any graph chart where ||a||<1. The map p(c) is C^1, since the Gauss normal and a are C^1 and the square root is smooth on this open domain. For every c in it, F_{p(c)}(c)=0 and d_c F_{p(c)}=0. Differentiate the first identity in tangent direction v. The derivative with respect to c vanishes by stationarity, leaving

    (p(c)-c)·dp(v)=0.                                         (3)

Thus dp takes values in the plane perpendicular to the radius vector. Differentiate the second identity in a coordinate direction v, evaluating against any tangent w. Its derivative in c with p held fixed is Hess_Sigma F_p(v,w) at stationarity, while the derivative with respect to p is -2 w·dp(v). Hence

    w·dp(v)=(1/2) Hess_Sigma F_p(v,w) = H(v,w).                (4)

Projection from the plane (p-c)^perp onto the tangent plane of Sigma is an isomorphism because (p-c) has nonzero normal component at every non-grazing contact: its kernel on that plane consists of normal multiples and contains only zero. Consequently

    rank dp = rank H                                             (5)

at every such c, not just at an unsafe one.

A PSD-singular 2-by-2 H has rank <=1, so on the definable set of unsafe non-grazing centers, the full C^1 derivative of p has rank <=1. Take a finite definable C^1 stratification into manifolds on which its restricted map has constant rank (or use the definable rank/dimension theorem). Restriction cannot increase the derivative rank from (5), so each image stratum has dimension <=1. There are finitely many charts, hence dim Z_ng<=1. Its closure also has dimension <=1. In particular any law charging no definable curves and no finite sets gives zero mass to that part even if it has a singular surface density. No two-dimensional bound improvement is asserted for grazing contacts, and we show below that such an improvement is false in general.

## 4. Exact grazing rank-two example

We give a semialgebraic smooth generalized cylinder using a polynomial planar Pythagorean-hodograph curve whose arc-length parameter has a semialgebraic inverse. Explicitly let gamma(t)=(t-t³/3,t²) in R². Then gamma'(t)=(1-t²,2t), speed 1+t², arc-length parameter u=t+t³/3 is strictly increasing, with semialgebraic inverse near t=0. Let c(u,v)=(gamma(t(u)),v) in R³ on a small compact rectangle. This is a semialgebraic smooth embedded generalized cylinder, with intrinsic orthonormal metric du²+dv². Put r(u,v)=r_0+u for fixed r_0>0, positive on the rectangle. Then grad r=(1,0), Hess r=0 intrinsically. The only stationary boundary site is

    p(u,v)=(gamma(t(u))-(r_0+u) gamma_u'(u), v).

Here H=diag(0,1), a grazing PSD-singular contact. Its derivative in u has planar part -(r_0+u) gamma_uu''(u); curvature is nonzero near t=0, since the regular tangent angle rotates. Its derivative in v is the independent perpendicular unit vector. Thus p is a local rank-two immersion and its image contains a two-dimensional surface patch. This proves the sharp dimension distinction for Z_g without alleging that this example supports any log-hard actual ball stock. In fact at a grazing center the tangent derivative alone cannot be inverted as in (5), since the radius vector is tangent.

The semialgebraic use of u above is legitimate because the inverse of t+t³/3 is a smooth algebraic function on the small interval, and both c and r are definable on an extendible chart. One may also express r=r_0+t+t³/3 directly in the regular (t,v) graph chart; its actual contacts and intrinsic matrices are the same.

## 5. Leading mass bound

The proof is the threshold splitting argument of T11540, now using (2). For any sequence with R=N/k tending to infinity, if the normalized size has positive limsup, along a subsequence approaching it the trivial tau<=N forces k tending to infinity (otherwise k/ln R tends to zero). Fix 0<eta<1 and then delta>0. Split labels into bad B (closed delta-neighborhood of Z) and good G (its complement), with N_b,N_g counts. Take

    k_b=ceil((1-eta) k),    k_g=ceil(eta k).

Their sum is at most k+1. A ball containing k labels must have at least one of these respective counts, so the union of strong nets for the two stocks at these thresholds is a valid strong net of the original family. For the good labels use (2). Since R_g<=R/eta, their contribution divided by R ln R tends to zero, including bounded or oscillatory R_g.

For bad labels use the existing sharp unrestricted physical 3D ball bound, main paper/geometric-transversals/chapters/09-switch.tex, thm:profile b=1, blob 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, as in T11540: for R_b=N_b/k_b growing its leading bound is at most (1+o(1))R_b ln R_b, and for bounded R_b one may use the ordinary bounded VC estimate. This existing coefficient one is not a newly proved profile. Closed/open traces and repeated labels have this same upper by choosing a representative ball for each finite trace and shrinking (open) or growing (closed) the representative radius slightly, then perturbing label sites to strict distinctness. The representatives in this bad unrestricted auxiliary upper may indeed vary radii. Mapping the selected labels back preserves the original traces.

Since R_b<=R(N_b/N)/(1-eta) and ln R_b<=ln R+ln(1/(1-eta)), dividing by R ln R and taking limsup yields at most (1-eta)^-1 limsup N_b/N, with bounded R_b or absent heavy bad sets contributing zero. The closed delta-neighborhood and Portmanteau give an upper (1-eta)^-1 mu({dist(p,Z)<=delta}). Let delta decrease to zero, then eta decrease to zero, using compactness of Z and finite measure continuity from above. This proves (1). Empty Z follows directly from 360. The enlarged-image tame statement follows with the same argument.

For iid stocks there is a single probability-one event of weak empirical convergence; on that event the entire deterministic theorem holds over all sequences k_N and subsequences. No uncountable union bound is needed. The image dimension theorem shows the full Z is Lebesgue-null (definable dimension <=2); thus all absolutely continuous 3D laws satisfy the zero coefficient result. The stronger non-grazing dimension conclusion can apply to surface-supported or otherwise singular laws; for example if grazing is absent and the law charges no definable dimension-one set, mu(Z)=0.

No converse, no uniform linear net bound, and no general free C1/C2 closure is implied. The rank identity (5) explains why the physical envelope image, not just center-side principal-curvature matching, is the relevant hard-mass location. Grazing rank-two contact has a different differential geometry, requiring separate analysis.
