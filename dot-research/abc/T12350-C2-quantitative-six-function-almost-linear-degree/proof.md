# C2: almost-linear rational embedding degree via quantitative six-function rigidity

This is a stronger, elementary replacement for the quantitative separation estimate in packet 221. For the accumulating hard planar line construction, every exact rational-coordinate realization by ordinary balls in R³ requires degree almost linear in the original number of rows. The proof avoids all effective quantifier elimination. Its essential mechanism is an approximate moving polynomial in a five-dimensional power space, extracted by normalized maximal minors; a normal rescaling and a factorial-weighted coefficient norm make the six derivative functions quantitatively independent. A one-variable product estimate with only two fixed-degree factors then forces the desired rate.

## 1. Result and scope

Use the exact half-retained hard line stocks of packet 221, c2_quantitative_rational_degree_all_row_contacts, based on main Chapter 10 (paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197). They have k rows, M=2^(4k) columns, N=kM/2 actual retained lattice labels. In addition to the original hard-line property they have the following deterministic all-row contact property from 221 §2. For every target (B,C) in the fixed box

U=[1/16,1/8] x [1/4,3/8],

there is one actual line query with normalized parameters (B',C') satisfying

|B'-B|+|C'-C|+1/M <= C*2^(-k/2);

every actual row x_i=i/(k-1) has all three retained labels y_i=B'x_i+C' and y_i±1/M, with the middle label selected and both neighbors excluded. The same actual query works for all k rows. Existence follows by independent half retention: a full 3k-label triplet success has probability 2^(-3k); the roughly 2^(7k/2)/3 independent intercept shifts give exp(-c*2^(k/2)) failure at each base query, negligible even after the M² union and conditioning on exact half retention. Packet 221 gives the full proof and joint hard-line event.

**Theorem.** If all actual underlying line queries of these stocks admit exact ordinary 3D ball traces on a rational-coordinate image

P(x,y) = (A_1(x,y)/D_0(x,y),A_2(x,y)/D_0(x,y),A_3(x,y)/D_0(x,y)),

with each real numerator and denominator polynomial of total degree at most d, then

d = Omega(k/ln k) = Omega(ln N/ln ln N).                         (1)

As before coefficients are arbitrary real numbers, may diverge, and the denominator need only be nonzero at actual retained labels. No bound on physical centers, radii, margins or map injectivity between the labels is imposed. Separate denominators give the same asymptotic conclusion (combine three denominators, at most tripling degree). Open/closed actual ball conventions can be chosen arbitrarily for each query. More generally (1) holds with degree K for any at most five-dimensional common space of real polynomial sign witnesses, not merely rational sphere powers. There is no coordinate bit-height conclusion for arbitrary nonrational discrete assignments and no closure of free C2.

For an actual rational ball image the earlier exact power identity is

D_0² (|P-c|²-r²) =
    sum_j A_j² - 2 sum_j c_j D_0 A_j + (|c|²-r²)D_0².              (2)

It has degree at most K=2d and lies in the same span of at most five functions for every physical sphere. Its strict membership signs at actual retained labels are unchanged by the positive factor D_0². A successful query gives a nonzero polynomial, since the selected/excluded signs at its triplets include a strict inequality on at least one class. We therefore prove the claim for the general polynomial witness space.

## 2. Coefficient interpolation and the approximate double restriction

For a real or complex multivariate polynomial use coefficient l1 norm (sum of absolute coefficient values); for ordinary coefficient vectors we also use Euclidean norm. Multiplication is submultiplicative in l1. Evaluating a subset of variables at real values of absolute value <=1 contracts l1.

We will use two elementary polynomial facts.

1. If a polynomial of one variable of degree <=K is known at K+1 ordered nodes in [0,1] of successive separation >=c/K for fixed c>0, then its coefficient l1 norm is at most C_c^K times its largest absolute node value (increase the constant for small K). Indeed the j-th Lagrange polynomial denominator is at least (c/K)^K j!(K-j)! >=(c/(2e))^K, while its numerator, a product of K factors with roots in [0,1], has coefficient l1 norm at most 2^K. Sum the K+1 contributions and absorb K+1 in a fixed exponential. Here j!(K-j)!=K!/binom(K,j) >=K!/2^K and K!>= (K/e)^K. The identical estimate on any fixed nondegenerate closed subinterval of [0,1] follows by choosing equally spaced nodes there. In particular the supremum norm on [0,1] controls coefficient l1 by C^K.

2. The classical one-variable Markov polynomial derivative inequality on a fixed closed real interval of positive length bounds sup|p'| by C K² sup|p| for any real polynomial of degree <=K. For [0,1] the constant can be 2; for other intervals it is obtained by affine rescaling. Applying this successively to individual variables in a fixed box, holding the others fixed, bounds a second partial derivative by C K^4 times the original supremum. Only these elementary one-variable forms are used below.

Let the common witness space have dimension at most five and degree K. K=0 is impossible since it cannot contain nonconstant sign traces; if K<2 enlarge the dictionary to degree 2. Extend the space to a five-dimensional subspace W of the degree-K polynomial dictionary (dimension >=6), and choose an orthonormal monomial-coefficient basis w_1,...,w_5. Throughout proof constants are absolute, and may be changed finitely often. We may assume K <= epsilon_0 k for an arbitrarily small fixed epsilon_0>0: otherwise (1) is already true. Choose it sufficiently small to satisfy all of the explicit exponential comparisons below. In particular k>=2K+1.

Choose K+1 actual row indices i_j=floor(j(k-1)/K), j=0,...,K. Their normalized abscissae are in [0,1] with successive separation at least 1/(2K). For every target q=(B,C) in U, take the one same actual query from §1. Normalize its nonzero polynomial f in W to coefficient Euclidean norm 1 (positive normalization). On every chosen row, the selected middle and two excluded neighbors force at least one vertical zero between the endpoints and a vertical derivative zero in their open interval: endpoint values exceed the middle value for either open or closed convention. This minimum argument works for the polynomial itself even if the rational map has poles between labels. The target line value Bx_i+C is within C*2^(-k/2) of both zeros.

On the unit square the first and second y derivatives of any degree-K polynomial with coefficient Euclidean norm 1 have sup at most C(K+1)^3 (Cauchy-Schwarz on all at most (K+1)^2 monomials). Thus at the chosen rows the value and first y derivative on the target line are at most C(K+1)^3 2^(-k/2) in magnitude. Both the value restriction f(x,Bx+C) and the derivative restriction f_y(x,Bx+C) are polynomials in x of degree <=K. Fact 1 at these actual well-spaced rows gives their coefficient l1 norms at most

Delta <= exp(C_1 K)*2^(-k/2).                                    (3)

No interpolation of the physical map or continuity of its parameter choices is asserted: the polynomial sign witness alone supplies this.

## 3. Extract one polynomial query family by a maximal-minor scale gap

Let R(q) be the real matrix with five columns indexed by w_1,...,w_5, and rows indexed by all x coefficients of the value and first y derivative restrictions

w_i(x,Bx+C), (w_i)_y(x,Bx+C).

There are at most 2(K+1) rows, including harmless zero coefficients. Entries are polynomials in q of total degree <=K. On U every entry is bounded in magnitude by exp(C_2 K): this follows by expanding y=Bx+C in a polynomial whose coefficient l1 norm is at most sqrt(binom(K+2,2)), using |B|,|C|<=1 and the derivative factor <=K. For every q, (3) gives a unit vector v(q) in R^5 with every entry of R(q)v(q) at most Delta in absolute value. Thus every five-row minor of R(q) is at most exp(C_3 K) 2^(-k/2) in absolute value: orthogonally rotate columns to put v in the first column, use the Delta bound there and the exp(C_2 K) row norm bound on the other columns, then apply Hadamard. This holds for every q with no relation between the choices of v(q).

For r=1,...,5 let m_r be the largest supremum absolute value on compact U of an r-row r-column minor, and m_0=1. By taking epsilon_0 sufficiently small the preceding inequality gives m_5 <= exp(-b_0 k) for some fixed b_0>0. If m_5=0, choose the largest r in 0,...,4 with m_r>0, so m_(r+1)=0. Otherwise all m_r>0, and the product of the five ratios m_(r+1)/m_r equals m_5. Hence for some r in 0,...,4,

m_r>0,    m_(r+1)/m_r <= exp(-b_0 k/5).                         (4)

In the vanishing case (4) holds with ratio zero.

If r>=1 choose a specific r-by-r minor M(q) attaining supremum m_r, with its row set and column set fixed. Append one different column of R (possible as r<=4). Take the alternating r-by-r cofactors of this r-by-(r+1) submatrix, each divided by the scalar m_r, and extend them by zeros to a five-vector c(q). The component associated to the appended column is up to sign M(q)/m_r. Thus all c_i(q) are real polynomials of q degree <=rK, each of absolute value <=1 on U, and at some q* in U at least one has absolute value 1. The scalar m_r is strictly positive and may be arbitrarily tiny; dividing by it is precisely what provides a common normalized scale. For every full row of R, its scalar product with c(q) is an (r+1)-minor divided by m_r, or identically zero if the row repeats. Its absolute value is therefore at most the ratio (4). If r=0 take any constant coordinate unit vector c; the same bound follows from m_1/m_0=m_1.

Define a single polynomial of query parameters and source coordinates,

f(q,x,y) = sum_(i=1)^5 c_i(q) w_i(x,y).

It lies in the same W for every q, with its coefficient functions polynomial in q degree <=4K. By orthonormality its coefficient Euclidean norm at q* is at least one. On the entire U x [0,1], the restrictions

g_0(q,x)=f(q,x,Bx+C),
g_1(q,x)=f_y(q,x,Bx+C)

have absolute values <=2(K+1) exp(-b_0 k/5), since the x coefficients are the small components of R c. Absorbing the polynomial prefactor, for some fixed b>0 and every sufficiently large k,

sup_(q,x) (|g_0|+|g_1|) <= exp(-b k).                           (5)

This is a single approximate double-line family with uniform residuals. It is **not** presumed to be an actual ball family at arbitrary q; nor is that required. It was extracted merely from the common five-dimensional actual power space and its actual query witnesses.

## 4. Normal rescaling in a factorial-weighted coefficient norm

For degree <=K polynomials P(z)=sum_(j=0)^K p_j z^j set

w_j^* = j!/K^j,   ||P||_* = sum_j w_j^* |p_j|.

These positive factors satisfy

exp(-K) <= K!/K^K <= w_j^* <=1,
||P'||_* = K sum_(j>=1) w_j^* |p_j| <= K ||P||_*.               (6)

The first follows from monotonicity in j and the elementary factorial lower bound, the second directly from w_(j-1)^* j = K w_j^*. This norm is used only in the formal normal variable z.

Set rho=exp(-b k/(2K)), and make the polynomial substitution

G_0(q,x,z)=f(q,x,Bx+C+rho z).

Let

T = max_(q in U, x in [0,1]) ||G_0(q,x,.)||_*.

This is a positive attained maximum. We need a lower bound independent of all unknown frame conditioning. At q*, the original polynomial f(q*,x,y) has coefficient l1 norm >=1 from the Euclidean lower bound above. Invert the substitution by replacing z with (y-B*x-C*)/rho; its coefficient l1 norm is at most 3/rho. Since z degree <=K, the substitution submultiplicativity gives

||G_0(q*,x,z)||_1 >= (rho/3)^K.

For each z coefficient p_j(x) of this polynomial, its weighted supremum on [0,1] is <=T. Fact 1 and (6) imply

||p_j||_1 <= C^K exp(K) T.

Sum over K+1 coefficients, absorb the prefactor into a fixed exponential. The resulting lower bound on T is

T >= exp(-C_4 K) rho^K.                                         (7)

Normalize G=G_0/T. Its weighted normal norm is at most one for all q,x, and equals one at some q0,x*. The constant and linear z coefficients of G are exactly g_0/T and rho*g_1/T. By (5),(7) and rho^K=exp(-b k/2), their combined weighted absolute norm at every q,x is at most

exp(-b k/2 + C_4 K) <= exp(-b' k)                               (8)

for fixed b'>0, again taking epsilon_0 sufficiently small. Thus the rescaling keeps at least one substantial higher normal component while uniformly suppressing the first two. This holds without assuming any smooth convergence, nonzero physical limit, or a uniform lower original sign margin.

The degree of G in x,z is at most K in total (substitution y=Bx+C+rho z preserves this total bound), and its degree in q is at most 5K. For any fixed x, each weighted z coefficient is a real polynomial in q of degree at most 5K with absolute value at most one over U. Apply the one-variable Markov inequality successively in B,C and then sum the K+1 weighted coefficients to obtain the following uniform bounds:

||G_B||_*, ||G_C||_* <= C_5 K^3,
||G_BB||_*, ||G_BC||_*, ||G_CC||_* <= C_5 K^5.

The bounds are pointwise in every q in U and x in [0,1]. With (6), mixed derivatives with one q and one z derivative have weighted norm <= C_5 K^4. The argument uses only differentiation within the fixed parameter box, including its endpoints. It does not assume derivative control on any actual ball coefficients.

## 5. Six derivative functions force an extremely small normal differential relation

Write F=f/T, so G(q,x,z)=F(q,x,Bx+C+rho z). At q=q0 all six functions of x,z given by F and its first and second q derivatives, evaluated at y=B0x+C0+rho z and multiplied respectively by 1,rho,rho², lie in the same transformed five-dimensional space W. They are linearly dependent over the reals with one constant relation vector, which does not depend on x or z. Under the exact chain rule they are

G,
rho G_B - x G_z,
rho G_C - G_z,
rho² G_BB - 2rho x G_Bz + x² G_zz,
rho² G_BC - rho x G_Cz - rho G_Bz + x G_zz,
rho² G_CC - 2rho G_Cz + G_zz.

All functions in these formulas are evaluated at q0. For example derivative with B holding y fixed becomes derivative with B holding z fixed minus (x/rho) derivative in z; the same calculation with C gives the remaining identities. Since x is an independent source coordinate and rho is constant, no other terms occur.

Put H(x,z)=G(q0,x,z), and normalize a nonzero six-function relation to largest coefficient magnitude 1. Absorb the signs of the first derivative terms into the coefficient names. The leading normal derivative relation then has form

R(x,z) = lambda H + (a+b_1 x) H_z + (c+d_1 x+e x²) H_zz,        (9)

where max(|lambda|,|a|,|b_1|,|c|,|d_1|,|e|)=1. All the omitted q-derivative contributions have weighted norm <=C K^5 rho by §4, rho<=1 and |x|<=1. Hence

max_(x in [0,1]) ||R(x,.)||_* <= C_6 K^5 rho.                    (10)

This relation is a consequence of exact dimension five, not an approximate rank assumption at this stage.

## 6. A polynomial lower bound on the normal differential relation

At the maximizing x* of §4 we have ||H(x*,.)||_*=1. Its first two weighted coefficients sum to at most exp(-b'k) by (8). Consequently for some index j>=2,

|w_j^* [z^j] H(x*,z)| >= 1/(2K).

The weighted coefficient h_j(x)=w_j^*[z^j]H(x,z) is a real polynomial of degree at most K and supremum <=1 on [0,1]. Markov gives sup|h_j'| <=2K². There is therefore a closed one-sided interval I within [0,1] of length 1/(8K³), adjoining x*, on which |h_j(x)| >=1/(4K). Such an interval always fits on at least one side.

At least one of the coefficients in (9) has absolute value 1. If |lambda|=1, every x in I works for the next choice. Otherwise either the linear polynomial a+b_1 x or the quadratic polynomial c+d_1 x+e x² has a coefficient of absolute value 1. For any interval I of length ell inside [0,1], evaluating any polynomial of degree <=2 at three equally spaced I nodes gives its coefficient l1 norm <=C ell^(-2) times the largest absolute value (direct degree-two Lagrange formula, even for degree one). Thus one can choose x0 in I so that, with

alpha=lambda, beta=a+b_1 x0, gamma=c+d_1 x0+e x0²,

max(|alpha|,|beta|,|gamma|) >= c_0 K^(-6). At the same x0 the previously chosen higher weighted coefficient is still at least 1/(4K). This point choice needs no lower bound on the size of a generic analyticity patch; the Markov argument controls its width explicitly.

Let P(z)=H(x0,z)=sum p_j z^j, and define u_j=w_j^* p_j. Form the one-variable polynomials

U_*(s)=sum_(j=0)^K u_j s^j,
Q(s)=alpha s² + K beta s + K² gamma.

Their coefficient l1 norms satisfy

||U_*||_1>=1/(4K),           ||Q||_1>=c_0 K^(-6).

The first two u coefficients have combined absolute norm <=exp(-b'k) by (8); all alpha,beta,gamma have absolute value <=3. Using (6) coefficient-by-coefficient, the coefficient of s^(j+2) in Q U_* equals

alpha u_j + K beta u_(j+1) + K² gamma u_(j+2)
       = w_j^* [z^j](alpha P + beta P' + gamma P''),

where u_j=0 for j>K. The two lower coefficients are K² gamma u_0 and K beta u_0+K² gamma u_1. Relation (10) therefore bounds

||Q U_*||_1 <= C_7 K^5 rho + C_7 K² exp(-b' k).                  (11)

Here the factorial transform has moved normal derivatives into an ordinary degree-two polynomial multiplier, **without** paying a K! loss.

We need a sharp elementary product bound. For any complex polynomials S and Q of degrees at most K and two, respectively,

||Q S||_1 >= ||Q||_1 ||S||_1 / (4(K+2)²).                      (12)

To prove it, take a single factor (s-r)S(s)=V(s), with S degree d. Write v_j=s_(j-1)-r s_j, where s_(-1)=s_(d+1)=0. If |r|<=1, substitute backwards from s_d=v_(d+1), using s_j=v_(j+1)+r s_(j+1); then each |s_j| is at most a sum of subsequent |v|'s, and summing bounds ||S||_1<=(d+1)||V||_1. If |r|>=1 solve forwards s_j=(s_(j-1)-v_j)/r, giving ||S||_1 <=(d+1)||V||_1/|r|. Both arguments hold for complex coefficients by triangle inequality. Thus this factor increases norm by at least max(1,|r|)/(d+1) in the sense of a lower bound. Factor Q into at most two complex linear factors times its leading scalar; applying the inequalities successively uses d+1<=K+2. Also ||Q||_1 <= |leading scalar| product(1+|r|) <=4 |leading scalar| product max(1,|r|). This gives (12), including constant Q. This is stronger than a direct Mahler bound with exponential degree loss and is entirely elementary.

Apply (12) to Q U_*. Their preceding norm lower bounds yield

||Q U_*||_1 >= c_1 K^(-9).

Combining with (11) gives

c_1 K^(-9) <= C_7 K^5 exp(-b k/(2K)) + C_7 K² exp(-b'k).

Since K<=epsilon_0 k, the second term is eventually at most half the left side, uniformly. Hence exp(-b k/(2K)) >= c_2 K^(-14), and taking logarithms forces

k <= C_8 K ln(2+K).                                            (13)

For K<=k, (13) implies K>=c_3 k/ln k. When K>epsilon_0 k that conclusion was already immediate, so it holds without restriction. With K=2d in (2), or at most 6d for separate bounded-degree denominators, this proves (1). Since ln N=4k ln 2+ln(k/2), it has the stated N-form.

## 7. Interpretation, dependencies, and independent control

The quantitative separation is now almost linear in the contact-row count. The argument derives a single polynomial approximate query family from small maximal minors, then uses the dimension-five dependence as an exact constraint on six derivatives. A normal scale that is exponentially small in k while only taking a K-th root of the all-row error still leaves a detectable higher normal component. The weighted derivative estimates and the degree-two product inequality lose only polynomial factors in K; this is why the threshold is k compared with K ln K rather than the much smaller log log scales from general effective algebraic elimination. This is a substantial structural proof of robustness of the six-function double-contact obstruction in this polynomial model.

It depends on the genuine all-row retained source property of packet 221; it is not a result for arbitrary finite incidence tables in the absence of that property. Degree increasing at least (1) does not imply large coordinate bits for the resulting physical sites and does not exclude arbitrary high-degree interpolation maps. Free C2 therefore remains unresolved. The finite degree bound is the new conclusion, not the source hard-line property or the already known exact double-line qualitative obstruction.

Native controls independently replay the factorial-weighted convolution identity over exact integer coefficients (using a common integer scale), the fixed-degree product lower bound over diverse actual product polynomials, the exact six chain-rule polynomial identities after the affine normal substitution, and the well-spaced row interpolation denominator bound. They are algebraic mechanism checks; no numerical estimate of an asymptotic constant or actual free C2 solution is claimed.
