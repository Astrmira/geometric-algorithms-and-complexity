# C2: quantitative rational-degree obstruction from all-row retained contacts and constant-degree real algebraic separation

The free C2 short-bit hard-stock question remains open. This is an explicit **growing lower bound on algebraic embedding degree** for an important existing hard planar source construction. It improves the earlier fixed-degree no-go by strengthening the random source contact event to exponentially accurate full-row incidence and using a fixed-degree determinant obstruction on a compact coefficient-frame variety.

## 1. The theorem

For every sufficiently large admissible power-of-two k in the actual hard line grid of main Chapter 10, let M=2^(4k). There exist exact half-retained source stocks with the known hard-line property and the following additional property. If their complete underlying line traces are represented on actual labeled images by ordinary 3D balls using a rational map

P(x,y) = (A_1(x,y)/D_0(x,y), A_2(x,y)/D_0(x,y), A_3(x,y)/D_0(x,y)),

where all numerator and denominator real polynomials have total degree at most d and D_0 is nonzero only where the retained labels require it, then

d = Omega(sqrt(ln k)) = Omega(sqrt(ln ln N)),                (1)

where N=kM/2 is the number of retained lattice sites. There is no restriction on real polynomial coefficient magnitude or conditioning, on poles away from labeled inputs, on physical site positions, or on sphere center/radius magnitude. The constant is absolute after the fixed source parameter boxes below are chosen. Separate denominators of degree at most d yield the same asymptotic bound by conversion to one common denominator of degree at most 3d. Both open and closed actual ball conventions, even chosen differently across witnesses, are permitted.

The proof actually applies to **any** at most five-dimensional subspace of real degree-K polynomial sign witnesses, where K=2d for actual rational sphere powers. No additional physical-ball constraints are needed for this negative conclusion. Thus increasing algebraic degree is necessary in this source construction route, not merely increasing coordinate bit-height or using ill-conditioned maps. This is not a lower bound on arbitrary finite assignments, not a proof that arbitrary degree has no finite realization, and not a solution of free C2.

Dependencies:
- Packet 214, c2_double_hyperplane_function_dimension_and_rational_obstruction (exact six-function analytic double-line dimension theorem, actual hard source and retention proof). Its source is main paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197.
- Effective quantifier elimination with one existential block and one free real variable: Saugata Basu, Algorithms in real algebraic geometry: a survey, Theorem 2.16 (PDF printed page 12, https://www.math.purdue.edu/~sbasu/raag_survey2011.pdf; coefficient bits bound in the end of the theorem). This is used only as a standard effective real-algebraic separation estimate on a compact set.

## 2. A stronger all-row contact event at exponentially small normalized error

The source has k rows indexed 0,...,k-1 and M columns indexed 0,...,M-1. Allowed discrete lines have column j=bi+c, with integer 0<=b<M/(4k), 0<=c<M/2. Normalize x=i/(k-1), y=j/M and query B=b(k-1)/M, C=c/M. Choose a fixed rational compact target box

U = [1/16,1/8] x [1/4,3/8]

of target line parameters (B,C). For all large k, target approximations and the intercept shifts below lie in the original valid source family; all row-wise neighboring columns stay strictly in the column range.

Under independent Bernoulli-1/2 retention of sites, designate a query successful if for **every one of the k rows** its line label and both immediate neighboring labels in that row are retained. All 3k labels differ, so the exact probability of success is 2^(-3k). Let H=floor(2^(7k/2)), and for any fixed integer b,c0 with H units of valid intercept room, try shifts c=c0+3j for 0<=j<floor(H/3). The label stocks determining distinct shift-success events are disjoint, because at each row their three consecutive columns are disjoint, and distinct rows have distinct labels. Hence the probability that no shift is successful is

(1-2^(-3k))^floor(H/3) <= exp(-c*2^(k/2))

with absolute c>0. There are at most M² base b,c0 pairs; union bounding gives failure at most M² exp(-c*2^(k/2)). This is negligible compared with the probability Theta((kM)^(-1/2)) of exactly half retention. In particular it can be combined with the existing high-probability source hard-line event (as in 214), and both hold on some exactly half-retained hard stock for every sufficiently large k.

For each (B,C) in U, choose b nearest to BM/(k-1), c0 nearest to CM. Because B<=1/8 and C<=3/8, b<M/(4k), c0+H<M/2 for all sufficiently large k; the line columns and their immediate neighbors are valid at every row. The simultaneous property supplies **one** actual discrete successful line (b,c0+3j). Its normalized parameters (B',C') satisfy

|B'-B|+|C'-C|+1/M <= C0 2^(-k/2).                           (2)

For every row x_i=i/(k-1), that very same query therefore has three retained labels at y0=B'x_i+C', y0±1/M, with the central label selected and both neighbors excluded. Notice the deliberate use of exponentially many possible intercept choices rather than the logarithmic shifts in 214. All-row simultaneous retention is rare for one line but plentiful in its exponentially fine intercept neighborhood. There is no requirement that the target real query itself have any lattice labels.

## 3. Almost-double contact in a compact polynomial coefficient space

For an actual ball of center c and radius r>0, multiply its power at the label images P by D_0², strictly positive at every retained label. The resulting polynomial

f = sum_j A_j² - 2 sum_j c_j D_0 A_j + (|c|²-r²)D_0²

has degree K=2d and lies in one common subspace V of dimension at most five, independent of the ball. Its signs at actual labels are the actual open or closed memberships. It is nonzero for each successful query, since the selected and excluded neighboring signs have a strict inequality on at least one of the two classes. The behavior of the map between samples is irrelevant: the polynomial itself extends everywhere.

We now work with any such sign-witness space V. K=0 cannot realize a query with both a selected and excluded label. K=1 gives a dictionary of only three linearly independent polynomial coordinates; to avoid small-frame conventions, enlarge it to degree 2, changing K by at most a constant. For all larger K assume K>=2. If K+1>k the claimed lower bound is immediate; otherwise take the first K+1 distinct actual source rows x_i=i/(k-1), i=0,...,K. These rows may be close together; we will not use any inverse interpolation conditioning in the approximate direction.

Let L=binom(K+2,2), the number of monomials of total degree at most K in x,y. Identify polynomials with their real L-coefficient vectors. Extend V to a five-dimensional subspace W if needed (L>=6), and choose a Euclidean orthonormal coefficient frame A, an L-by-5 real matrix with A^T A=I_5. Every normalized polynomial f in V still belongs to W. For f normalized to coefficient Euclidean norm 1, on the unit square the absolute values of f, f_y, f_yy are bounded respectively by C(K+1), C(K+1)^2, C(K+1)^3 (Cauchy-Schwarz on the L monomials). Normalize each nonzero actual query polynomial by its positive coefficient norm; signs are preserved.

Fix any target q=(B,C) in U, take its single successful discrete witness from §2, and normalize its polynomial f. At each chosen row the three adjacent labels have the required inside/outside signs. Continuity gives a zero of the vertical polynomial between the selected central label and some excluded neighboring endpoint (possibly at the central label or an endpoint). The vertical polynomial also attains a minimum in the open interval between the two excluded endpoints: the central value is less than either endpoint for open membership, and also for closed membership. Thus its y derivative vanishes in that interval. The same assertions hold after positive norm normalization. By (2), the zero and the derivative-zero are within C0*2^(-k/2) of the target y=B x_i+C. All intervening coordinates lie in the unit square for large k. The derivative bounds imply

|f(x_i,Bx_i+C)|, |f_y(x_i,Bx_i+C)|
       <= C1 (K+1)^3 2^(-k/2) = eps.                             (3)

One and the same normalized f works at every chosen row for its target q, even though f and the ball may depend arbitrarily on q. This argument does not assume that the map or sphere powers converge or are bounded as k grows.

## 4. A constant-degree positive polynomial on the frame variety

Choose a product target grid Q inside U, with 5K+1 distinct equally spaced rational values along each coordinate interval (including its endpoints). Every target coordinate has denominator dividing J=80K. For each q, form a real 2(K+1)-by-5 matrix E_q(A): in its two rows for x_i, evaluate the five frame basis polynomials at (x_i,Bx_i+C) and evaluate their first y derivatives there. These entries are linear forms in the L*5 frame variables. Define

F(A) = sum_(q in Q) sum_(H subset of 5 rows) det(E_q(A)_H)^2.       (4)

This is a rational-coefficient nonnegative polynomial in the frame variables of degree at most 10, independent of K in its **total variable degree**. We prove that it is strictly positive on the compact real Stiefel variety A^T A=I_5.

Suppose F(A)=0 at some orthonormal frame. Then all 5-row minors vanish on Q. For each fixed choice of rows H the same determinant considered as a polynomial in the two variable target parameters B,C has total degree at most 5K: each evaluation entry after substitution is of degree <=K in those parameters (derivative entries are no larger). Since it vanishes at an entire Cartesian grid of more than 5K values in each variable, it is the zero polynomial, by iterated one-variable polynomial interpolation. Thus at every q in U the evaluation-plus-derivative matrix has rank at most four, and there is a nonzero frame combination f_q with zero value and first y derivative at all K+1 distinct x_i. Restrictions of these polynomials to the line y=Bx+C have degree at most K in x; the derivative restriction has degree at most K-1. Again exact polynomial interpolation at the K+1 different rows gives both identities on the whole line. Every q in the open interior of U therefore admits a nonzero f_q in the same five-dimensional real polynomial space W vanishing to double order along its line. This contradicts the previously proved six-function analytic double-line dimension theorem of packet 214 §2. No small-error interpolation has been used; only exact rank-zero and exact interpolation occur here.

Consequently the minimum m=m(K,k) of F over A^T A=I_5 is strictly positive, as this variety is compact and nonempty. This works for **all** orthonormal frames, not merely those arising from rational map powers.

We also quantify the actual approximate upper. Each row of E_q(A) has Euclidean norm <=C(K+1)^2 for any orthonormal frame, by the monomial evaluation bound and contraction of the orthogonal projection. From (3) there is a unit vector v in R^5 with every component of E_q(A)v at most eps in absolute value. Rotate the five column coordinates orthogonally so that v is the first coordinate vector. Absolute determinants are unchanged; the first column in any five-row minor now has norm at most sqrt(5) eps, and the other columns have norms at most C sqrt(5)(K+1)^2. Hadamard's determinant bound yields

|det(E_q(A)_H)| <= C2 (K+1)^11 2^(-k/2).

The number of q grid points is O((K+1)^2), and there are O((K+1)^5) choices of a five-row minor. Thus for the actual sign-witness frame

m <= F(A) <= C3 (K+1)^29 2^(-k).                               (5)

## 5. Effective lower separation with only constant polynomial degrees

We record explicit arithmetic complexity so no coefficient-size hypothesis on the original map is hidden. At each target q coordinate denominator dividing J=80K and source row denominator k-1, all monomial and derivative evaluations have common denominator dividing

T=[J(k-1)]^K.

This is because x_i and Bx_i+C have denominators dividing J(k-1), and differentiation changes total monomial degree by at most one and multiplies by an integer at most K. Their coordinates are in [0,1], so numerators under denominator T have absolute value <=KT. Each entry of E_q is a linear form in at most L frame variables with these integer numerators over T. Expanding determinants and squares shows that multiplying (4) by T^10 yields an integer polynomial F_int. Its coefficients have bit size at most

tau = O(K log(k(K+1))).

Indeed a five-row determinant has at most 5! L^5 expanded product terms, each numerator bounded by (KT)^5. Its square has at most the square of this number of terms; the number of minors and query points is polynomial in K. Taking logarithms gives at most 10 log T+O(log(K+1)) bits. No original map coefficients enter this integer input; they remain unrestricted frame variables.

The real set of scalar lambda satisfying

there exists A in R^(5L) with A^T A=I_5 and
                              F_int(A) - T^10 lambda <=0

is exactly the closed interval [m,infinity). It is specified using a single existential block of 5L=O((K+1)^2) real variables, one free variable, fifteen quadratic frame equations and one inequality of degree at most ten in all variables. All integer coefficient bit sizes have the same bound tau (including the coefficient of lambda). The effective real quantifier elimination estimate of Basu's survey Theorem 2.16 gives an equivalent univariate sign formula whose integer polynomial coefficients have bit size at most

tau' <= C4 tau 10^(C5 L) <= C6 K log(k(K+1)) exp(C7 K²).

This uses the theorem's coefficient bound tau*d^(O(block size) O(number of free variables)), with d constant (=10), a single block and one free variable. We need no practical runtime claim or actual execution of quantifier elimination.

At least one nonzero univariate polynomial appearing in the equivalent sign formula vanishes at the finite endpoint m>0: otherwise all nontrivial signs are fixed on an open neighborhood of m, contrary to [m,infinity). Remove any initial zero powers of lambda from that polynomial (m is nonzero); its nonzero constant integer coefficient has absolute value at least one. The elementary reciprocal Cauchy root bound then gives

m >= 1/(1+2^tau') >= exp(-C8 K log(k(K+1)) exp(C9 K²)).            (6)

In particular the coefficient amplification is exponential in O(K²), rather than K^(O(K²)). The constant-degree polynomial (4) is the reason for this gain over directly eliminating rational-map coefficients and all continuous query quantifiers.

Combine (5) and (6). For K+1<=k and all sufficiently large k, the polynomial prefactor in (5) is absorbed into its exponential decay, giving

k <= C10 K log(k(K+1)) exp(C11 K²).

If K>=sqrt(ln k) we already have the desired order. Otherwise K<sqrt(ln k), so taking natural logarithms bounds ln k by C11 K²+O(ln ln k), which again gives K>=c sqrt(ln k) for some absolute c>0. Since K=2d (or at most 6d for separate bounded denominators), (1) follows. Also ln N=4k ln 2+ln(k/2), so sqrt(ln k) and sqrt(ln ln N) have the same asymptotic order.

## 6. Scope and independent controls

This is a constructive source-regularity and algebraic complexity result, not a coordinate precision lower bound for arbitrary maps. A polynomial of degree Omega(sqrt(ln ln N)) can still have coefficients of very low bit size, and a lookup/interpolation map of much larger degree is not excluded. The free C2 logarithmic-coordinate-bit problem and free 3D-ball lower bound remain open. All-row contact selection (2), exact rank obstruction (4), and lower separation (6) are uniform over all coefficients and actual ball witnesses.

The accompanying exact native control verifies directly the common-denominator evaluation and determinant rank structure for small K, checks rank deficiency of the full six-dimensional quadratic dictionary at every queried line via the actual square of its line equation, checks positive five-minor certificates for diverse five-dimensional quadratic coordinate subspaces, and verifies the combinatorial disjoint-triplet/shift-scale mechanism. These are finite arithmetic controls, not an implementation of effective quantifier elimination or empirical verification of the asymptotic lower bound.
