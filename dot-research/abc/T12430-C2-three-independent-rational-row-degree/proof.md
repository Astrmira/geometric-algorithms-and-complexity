# C2: three independently parameterized rational rows already force growing degrees

Unlike packets 222–223, this concerns **arbitrary independently chosen physical row curves**, not one bivariate formula or a small bank of shared formulas. A rational parametrization on each of just three source rows, with arbitrarily unrelated coefficients, is incompatible with the accumulating line contact bank at bounded degree. A new row-by-row normalization after semialgebraic selection prevents any row from disappearing in the limiting five-dimensional sphere-power space. Effective separation gives a growing quantitative bound, even for three adjacent source rows.

## 1. Statement and source

Use the all-row contact hard stocks of 221, c2_quantitative_rational_degree_all_row_contacts. They have k rows (k a large power of two), M=2^(4k) columns, N=kM/2 retained labels, and for each target q=(B,C) in the fixed compact box U=[1/16,1/8] x [1/4,3/8] one common actual line query with normalized parameters within C 2^(-k/2) of q, for which all rows have the true retained hit-and-two-neighbor triplets. The original hard-line property holds simultaneously. We will use only three specified rows; their normalized abscissae may vary with k, even be adjacent rows of separation 1/(k-1).

Suppose all actual underlying line traces of this stock are represented by ordinary 3D balls on any labeled physical images. For three distinct source rows i=1,2,3 suppose their assigned physical points arise from independent real rational parametrizations in their normalized vertical label y,

P_i(y)=(A_(i,1)(y)/D_i(y),A_(i,2)(y)/D_i(y),A_(i,3)(y)/D_i(y)),

where numerator and denominator polynomials each have degree <=d, allowed to vary arbitrarily by row and source size. Each D_i is nonzero only at required labels on its own row; no coefficient, curve, center, radius, power margin or conditioning bound is imposed. All other labeled images may be assigned by absolutely arbitrary maps. Then

d >= c ln k / ln ln k = Omega(ln ln N / ln ln ln N)              (1)

for all sufficiently large k, with a uniform absolute c>0. A constant degree is therefore impossible on **any three source rows**. If a row-specific rational formula is assigned to every row, all but at most two rows must themselves have degree at least the bound (1), by choosing three low-degree rows otherwise. Separate bounded denominators change d by at most a factor three. Genuine open and closed ball conventions remain allowed.

The theorem is about three independent univariate row formulas for this specific hard line source. It neither assumes a globally smooth map of the plane nor establishes arbitrary finite line-incidence sign-rank lower bounds, coordinate bit-height lower bounds, or free C2.

Dependencies:
- 221 source simultaneous all-row contacts; main Chapter 10, paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197.
- 216 c2_semialgebraic_family_narrow_strip_obstruction, especially §4 generic algebraic branch lemma: a real semialgebraic function on a product (0,t0) times an open parameter patch admits, after one finite ramification of positive t and shrinking the open patch, a jointly analytic expansion with a finite pole in t. Its proof via algebraic root equation, discriminant chart, finite monodromy, pole removal and branch stabilization applies to finitely many functions jointly.
- Standard semialgebraic curve selection and effective quantifier elimination (Basu, *Algorithms in real algebraic geometry: a survey*, Theorem 2.16, https://www.math.purdue.edu/~sbasu/raag_survey2011.pdf, output coefficient-size estimate in the theorem). The semialgebraic choice used here also has a short direct proof in §3.

## 2. A fixed-degree semialgebraic approximate contact predicate

Fix d and a positive rational separation eta. Consider arbitrary real coefficients a of the twelve univariate polynomials in the three rational row maps (three numerator and one denominator per row). Let the three ordered row abscissae x_1<x_2<x_3 belong to [0,1] with x_(i+1)-x_i>=eta. Let 0<delta<1.

Consider the predicate Phi(a,x,delta) that for every q=(B,C) in U there exists one physical sphere center c in R³, radius r>0, and for each row a vertical triplet

y_(i,-)<y_(i,0)<y_(i,+),  all in [0,1], with
             |y_(i,j)-(Bx_i+C)|<delta for j=-,0,+.

Require D_i to be nonzero at all these triplet labels, and require the actual powers to classify all three triplets with each middle label inside and the two neighbors outside. A common open convention (middle <0, neighbors >=0) or common closed convention (middle <=0, neighbors >0) is allowed for each query. This is expressed as a disjunction, not as a different choice of ball per row. In particular one actual center and radius must satisfy the nine labeling inequalities.

To express these conditions algebraically multiply each power by D_i(y)², positive at the tested labels. The resulting polynomial at row i is

F_i(a,c,r;y) = sum_j A_(i,j)(y)²
                - 2 sum_j c_j D_i(y) A_(i,j)(y)
                + (|c|²-r²) D_i(y)².                            (2)

On every row it has univariate degree <=2d, and the vector of the three row polynomials for any center/radius belongs to a common space of dimension at most five: the simultaneous three-row functions sum_j A_(i,j)², the three vectors D_i A_(i,j), and the vector D_i². Formula (2) has the true membership signs at every triplet, and its polynomial on **each row** is nonzero by strict separation of at least one of the selected/excluded classes. All input coefficient magnitudes in (2) remain arbitrary parameters.

The feasibility predicate exists(a,x) Phi(a,x,delta) is semialgebraic in delta by Tarski-Seidenberg. We first prove its feasible positive delta are bounded away from zero for every fixed d and eta>0, independently of all row map coefficients. No actual finite label requirement is needed for this qualitative separation.

## 3. One semialgebraic degeneration and one analytic choice of all physical powers

Suppose on the contrary that this fixed-d, fixed-eta predicate is feasible at a sequence delta tending to zero. Compactify the coefficient coordinates semialgebraically, as in 216 (a -> a/(1+|a|) coordinatewise), keep the x coordinates in their compact closed separation box, and take a closure point with delta=0. Semialgebraic curve selection yields a continuous semialgebraic positive-parameter arc t -> (a(t),x(t),delta(t)) in the original feasible set (after undoing the coefficient compactification), with delta(t)->0 and x_i(t)->x_i^*. The limiting x_i^* remain three distinct points because eta is fixed and positive. The coefficients may be unbounded.

For every sufficiently small t>0 and every q in U, some ball and associated nine triplet labels witnessing Phi exist. Choose them jointly as semialgebraic functions of (t,q). For clarity, semialgebraic choice on this finite real fiber needs no regularity assumption. It follows from Tarski-Seidenberg and the elementary one-dimensional selection construction: for a nonempty semialgebraic fiber in R choose zero if present, otherwise restrict to a nonempty positive or negative part. On the positive part let a be its infimum; it is finite and definable by quantified order conditions. If a is in the fiber choose it. Otherwise the finite interval/point decomposition of a one-variable semialgebraic set gives a first open interval starting at a, whose right endpoint or unboundedness is again definable. Choose its midpoint if finite and a+1 if unbounded. For a negative part apply the same argument after reflection. All these choices are semialgebraic by projection/quantifier elimination. For a fiber in R^m choose its first coordinate this way on the projected fiber, then specialize to that chosen coordinate and repeat successively. This constructs a semialgebraic joint selector for every nonempty fiber. Applying this to the center, radius and triplet variables provides the required choice even if the ball boundary convention varies.

Along this arc and selector, coefficients of the actual row powers F_i(t,q;y) in (2) are real semialgebraic functions of (t,q) on (0,t0) times the interior of U. Apply 216's generic algebraic-root branch lemma to all finitely many coefficients successively, shrinking to a smaller nonempty open q patch and using a common finite ramification t=s^m. After this change each coefficient is jointly real analytic in (s,q) across s=0 after multiplying by a fixed nonnegative integer power of s to remove a finite pole. Identically zero coefficients cause no difficulty. The lemma needs no continuity of the chosen ball before this generic analytic restriction, and applies to these semialgebraic coefficient graphs.

For **each row separately**, let l_i be the smallest Laurent exponent in s for which at least one coefficient of F_i(s^m,q;y) has a non-identically-zero analytic coefficient function of q on the connected open patch. Such a finite exponent exists for every row: each actual tested row polynomial is nonzero for every positive s,q by its signs, so its analytic coefficient functions cannot all have identically vanishing expansions. Exponents before l_i vanish identically on the patch. Multiply the entire row polynomial by s^(-l_i)>0, independent of q. Then

G_i(s,q;y)=s^(-l_i) F_i(s^m,q;y)

is jointly analytic in s,q up to s=0, and its limit G_i(0,q;y) is nonzero as a polynomial on a further common nonempty open q patch. Indeed choose for each row one nonzero analytic leading coefficient function and avoid the union of their zero sets; a finite union of these proper analytic zero sets cannot contain the open patch. Shrink to a connected open neighborhood where all chosen leading coefficients are nonzero.

This independent row normalization is crucial. A single common coefficient norm could converge to a vector supported on just one physical row, invalidating a finite-row six-function argument. Here the scale on each row is fixed as a function of s alone, not adjusted with q. Consequently the dimension bound is preserved: for each fixed positive s the vector G(s,q) of three polynomials belongs, for every q, to the common at most five-dimensional vector space obtained by rowwise linear scaling of (2)'s five generators. The positivity of the row scales also preserves every actual tested sign.

## 4. The Grassmannian limit has nonzero double contact on all three rows

The ambient coefficient dictionary is now fixed and finite-dimensional: the direct sum of three degree-2d univariate polynomial spaces. Along a sequence s_n->0 of positive parameters, pass to a subsequence for which the scaled spaces in §3 have constant dimension <=5 and their orthogonal projection matrices converge. The limit is a symmetric idempotent matrix of the same rank, projecting onto a fixed space W of dimension <=5. This is the standard compact Grassmannian argument of 214. For every q in the common open patch, G(s_n,q) converges coefficientwise to G(0,q); the equality projecting G(s_n,q) to itself passes to the limit, so G(0,q) belongs to W. The same space subsequence works for all q because the analytic limits themselves exist without q-dependent subsequences.

For a fixed q, the actual triplet y coordinates lie within delta(s^m)->0 of Bx_i(s^m)+C; their limiting y is Bx_i^*+C on row i. Their selected/excluded powers keep the sign convention after positive normalization. As in 214, opposite signs at the middle and endpoints force a value zero within their shrinking interval, and the middle value strictly below both endpoints forces a first derivative zero in its interior (for either open or closed convention). Coefficient convergence of the row polynomials gives convergence of both polynomials and their first y derivatives on compact y intervals. Hence the analytic family f(q)=G(0,q) in W satisfies on **all three rows**,

f_i(q,Bx_i^*+C)=0,
(f_i)_y(q,Bx_i^*+C)=0,
f_i(q,.) not identically zero.                                  (3)

This last clause is supplied by §3 on the common q patch. No condition on actual sphere radii or coordinate convergence is needed.

## 5. Three-row six-function dimension theorem

Here is the exact finite-row analogue of 214's analytic double-hyperplane theorem. Let x_1^*,x_2^*,x_3^* be distinct real numbers, W any finite-dimensional space of tuples of three polynomial (or locally analytic) functions of one vertical coordinate, and f(q) in W an analytic family in q=(B,C) on a connected open box satisfying (3). Then dim W>=6.

Write ell_i(q,y)=y-Bx_i^*-C. For each row choose h_i>=2 as the least exponent with a non-identically-zero coefficient in the analytic expansion of f_i(q,ell_i+Bx_i^*+C) in ell_i on this patch. This finite exponent exists since f_i is not identically zero. The lower coefficients vanish identically in q. At some common q0 all three leading h_i coefficient functions are nonzero, by shrinking to an open subset after avoiding their analytic zero sets. Locally one has f_i=ell_i^(h_i) g_i(q,y) with g_i(q0,B0x_i^*+C0) nonzero. Different rows may have different contact multiplicities h_i; no equality of multiplicities is assumed.

The six vectors f, f_B, f_C, f_BB, f_BC, f_CC at q0 belong to W because differentiating a finite-dimensional analytic family in a fixed linear space keeps it in that space. Consider a constant linear relation among them. Restrict to row i, divide by ell_i^(h_i-2) on the nonzero locus and extend to ell_i=0. Only second-parameter-derivative leading terms survive. Their common nonzero factor is h_i(h_i-1)g_i at the contact point; their remaining coefficients are (x_i^*)², x_i^*, 1. The relation thus gives one degree-at-most-two polynomial in x_i^* vanishing at three distinct values. All its coefficients are zero, so all second derivative coefficients vanish. Divide the remaining relation on each row by ell_i^(h_i-1) and restrict to contact; the first derivative coefficients give a linear polynomial in the distinct x_i^*, hence both vanish. The f coefficient then vanishes because f nonzero. The six vectors are independent, as claimed.

Apply this to (3). It contradicts dim W<=5. Thus for every fixed positive eta and integer d, the feasible positive deltas of §2 are bounded away from zero. The argument crucially uses actual relative signs on every row and row-wise leading scales; it is not the earlier continuum-source polynomial dictionary argument with a possibly missing row.

## 6. Effective degree consequence even for adjacent rows

We extract a simple quantitative consequence using real-algebraic separation. For actual k fix eta=1/(k-1), a positive rational number. The qualitative no-small-delta conclusion for this **particular** eta holds by the preceding proof. We do not take k->infinity in that step, so distinct limiting rows are always guaranteed there.

The univariate feasibility set S_(d,k) of positive delta<1 is given by a first-order formula with the quantifier blocks

exists (all twelve polynomials' coefficient parameters and x_1,x_2,x_3)
forall (B,C)
exists (three center coordinates, radius, and nine triplet y coordinates).

The block sizes are 12(d+1)+3, 2, and 13, with one free variable delta. All atom counts are absolute constants. The polynomial degrees, counting parameter variables as well as ordinary coordinates, are O(d+1): for example (2) has degree at most 2d+4, and triplet order, distance, unit boxes, row separation and nonzero denominators fit the same bound. After clearing the fixed rational box denominators and eta=1/(k-1), all integer coefficient bit sizes are O(log(k+2)+log(d+2)). No actual physical coefficients appear as integer inputs; they are quantified parameters.

Effective QE in Basu Theorem 2.16 gives an equivalent univariate sign formula with integer polynomial coefficient bit sizes bounded by

tau' <= (log(k+2)+log(d+2)) * (d+2)^(C(d+1)).

Here only one block has size O(d); the other blocks and the free variable count are fixed. If S_(d,k) is empty there is no realization. Otherwise its positive infimum m exists in (0,1), by §5. At least one nonzero polynomial in the equivalent univariate sign formula has root m: without that root all signs would be constant on an open interval around the finite positive endpoint. Remove initial zero powers of the variable and apply the elementary reciprocal Cauchy root lower bound to this nonzero integer polynomial. It yields

m >= exp(-C' (log(k+2)+log(d+2))*exp(C''(d+1)ln(d+2))).          (4)

For the retained hard stock, take any three specified actual distinct rows x_i=j_i/(k-1); they satisfy the eta separation. Their proposed rational curves and the true ball of each actual underlying line query satisfy the predicate with delta at most C_0 2^(-k/2) (choose a slightly larger constant for strict triplet proximity). This is exactly the all-row source property from §1, with no row-coordinate approximation error: the predicate uses the actual x_i and (B',C') are exponentially close to target. Even if all three rows are adjacent, the source triplets are present on those same rows.

Compare this feasible delta to (4). Unless d>=k (already stronger), the logarithmic input factor in (4) is O(log k). Hence

k <= C_1 log k * exp(C_2(d+1)ln(d+2)).

Taking logarithms gives (d+1)ln(d+2)>=c_3 ln k, and thus d>=c ln k/ln ln k for all sufficiently large k (enlarge the threshold for the small constant-degree cases). Since ln N=Theta(k), (1) follows. This use of eta preserves uniformity for any three actual rows: the decreasing separation enters only through the bit-size O(log k) of the fixed rational coefficient in the first-order predicate.

## 7. Scope and control

This is a row-specific obstruction connecting the previously separate affine-row and analytic-moving-map no-go mechanisms. It works for three rows regardless of how the other exponentially many labels are assigned. A limiting power supported on only one row is not enough to constrain three independent normals; the semialgebraic joint choice and fixed-per-row leading-order scaling are the new structural ingredients avoiding that pitfall. The bound uses effective QE only to quantify an already rigorous qualitative obstruction; it is not a practical decision algorithm.

An arbitrary discrete physical assignment on a row may need vastly more than this rational degree, so the theorem does not exclude such an assignment nor solve free C2. It only rules out low-degree row interpolation construction routes. Independent native controls test exact rational three-row derivative rank under diverse row-specific multiplicities and extremely unequal leading degeneration orders, and verify the row-scaled common-space limitation and effective parameter-block arithmetic. They do not implement semialgebraic quantifier elimination or assert arbitrary finite geometric impossibility.
