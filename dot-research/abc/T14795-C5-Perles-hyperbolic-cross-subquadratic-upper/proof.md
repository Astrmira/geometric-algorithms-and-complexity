# Hierarchical Hermite correction gives a hyperbolic-cross upper bound for strict neighborly embeddings

## Main theorem

For every intrinsic dimension k≥1 and neighborliness order r≥1, put C_k=3·2^{k−1} and
   H_{k,r}={α∈Z_{≥0}^k : ∏_{j=1}^k(α_j+1) ≤ C_k r}.
Let V_{k,r} be the real polynomial space spanned by the monomials x^α for α∈H_{k,r}. There is a smooth strictly r-neighborly embedding of R^k into R^{|H_{k,r}|−1}. In particular
   P ≤ C_k r (1+log(C_k r))^{k−1}−1.                       (1)
For fixed k this is O_k(r(1+log r)^{k−1}), strictly subquadratic as r→∞ for any fixed k, and for k=2 it is O(r log r). For k=1 the classical moment curve is better in constants. For varying k and r this estimate need not beat the earlier O(r²k) bound, so one may take the better of the two.

This is an upper-bound improvement for Perles's **strict** neighborly embedding dimension problem, not just the generally neighborly finite-stock notion or interpolation in general position. Every arbitrary set of at most r distinct sites in the entire image has an affine form vanishing exactly there and strictly positive at every other site. A stronger positive correction property within a universal sparse polynomial space is proved below.

Primary external question: Micha Perles's 1982 problem as formulated in Kalai–Wigderson, Neighborly Embedded Manifolds, Discrete Comput. Geom. 40 (2008), 319–324, DOI 10.1007/s00454-008-9065-y, PDF https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf, Problem 1 p2, known general upper Theorem 2 p3 P≤2r(r−1)k and their explicit question about a bound closer to O(rk). This proof supplies a fixed-intrinsic-dimension subquadratic upper, not the full O(rk) target for all k. Focused searches located the original general upper but did not constitute exhaustive priority review.

## Strong polynomial correction lemma

Fix the closed cube Q_k=[−1,1]^k. Let g be any real C² function on an open neighborhood of Q_k. Given any nonempty set S⊂Q_k of at most r distinct sites, there exists P∈V_{k,r} and a constant c>0 (which may depend on g and S) such that
   G(x):=g(x)+P(x) ≥ c dist(x,S)^2   for every x∈Q_k,
   G(s)=0                          for every s∈S.         (2)
In particular every selected site is an exact zero, with a quadratic strictly positive lower bound away from the finite set. No separation margin, general position or coordinate-distinct hypothesis is imposed. The degree support is independent of the geometry and background g. Polynomial coefficients may become large; no uniform conditioning assertion is made.

We prove this by induction on k. A useful immediate consequence, used in the induction, is finite value interpolation: for any distinct sites S of size ≤r and arbitrary real numbers b_s, some P∈V_{k,r} satisfies P(s)=b_s. Indeed choose a smooth function g on a neighborhood of the cube taking the values −b_s at S (for example use finite disjoint smooth bump functions in the ambient space). Applying (2) gives the desired values. This consequence only uses the correction lemma in the dimension where it has already been proved.

### Base k=1: Hermite interpolate and dominate

Write the distinct selected nodes a_1,…,a_t, t≤r, and p(x)=∏_{i=1}^t(x−a_i). Let H(x) be the Hermite interpolation polynomial matching both g(a_i) and g'(a_i), degree at most 2t−1. Existence and uniqueness follow from the usual confluent interpolation: the homogeneous problem forces divisibility by ∏ (x−a_i)^2, of degree 2t, and the evaluation map is square.

The function g−H and its derivative vanish at all selected nodes. By Taylor's estimate at a nearest node,
   |g(x)−H(x)| ≤ M dist(x,S)^2
with finite M on the cube. There is c₀>0 such that p(x)^2≥c₀ dist(x,S)^2: near each root the other factors are bounded away from zero, and away from all roots this follows by compactness. Choose a sufficiently large A>0 and put P=−H+A p². Then (2) holds, and P has degree at most 2t≤2r, so its monomials satisfy α+1≤2r+1≤3r=C_1 r. This proves the base and its value-interpolation consequence.

### Inductive split into rows of different multiplicities

Assume the assertion established for dimension k−1. Write the coordinates as (x,y)∈R×R^{k−1}. Partition S by its distinct first coordinates a_1,…,a_t. In row a_i write S_i={y:(a_i,y)∈S}, of multiplicity m_i≥1. Thus ∑m_i≤r. Distinctness holds within each S_i.

We will add polynomial corrections to g in waves, descending through the distinct multiplicities m from largest to smallest. Let G_prev denote the current C² function. At the wave for multiplicity m, define I_m={i:m_i≥m}, of size N_m≤floor(r/m). The rows with m_i>m have already been corrected; they must be preserved, including derivative conditions.

For each current row i with m_i=m:
- The restriction y↦G_prev(a_i,y) is C² on a neighborhood of Q_{k−1}. By the induction hypothesis choose A_i(y)∈V_{k−1,m} such that
    G_prev(a_i,y)+A_i(y) ≥ c_i dist(y,S_i)^2
  on the entire lower-dimensional cube, equals zero at all y∈S_i, and c_i>0.
- By the induction's value-interpolation consequence, choose D_i(y)∈V_{k−1,m} taking the specified values
    D_i(b)=−∂_x G_prev(a_i,b),  b∈S_i.
  Only these finite derivative-matching values are required; D_i is not required to cancel the high-degree derivative function everywhere along the row.

For every previously processed larger-multiplicity row i∈I_m put A_i=D_i=0 (the entire polynomials zero).

Now realize all these polynomial-valued value and derivative conditions by a single bivariate block P_m(x,y). For every monomial y^α in the common basis of V_{k−1,m}, take its coefficients in the prescribed A_i,D_i as the desired value and first derivative at a_i for the scalar coefficient polynomial in x. There are N_m distinct x nodes. Ordinary one-variable Hermite interpolation provides a coefficient polynomial of degree≤2N_m−1 matching all 2N_m conditions. Sum these coefficient polynomials times their y monomials. The resulting P_m satisfies, as polynomial identities in y,
   P_m(a_i,y)=A_i(y),  ∂_x P_m(a_i,y)=D_i(y) for i∈I_m.

Set G_new=G_prev+P_m. At all current rows we have the desired strict quadratic lower bound and all selected zeros, plus ∂_x G_new(a_i,b)=0 at every selected b∈S_i. At every previously completed row its value restriction and first x derivative function are unchanged, because both correction polynomials there are identically zero. The lower-multiplicity rows are deliberately left free to be corrected later.

The sparse-support bound is the crucial point. Every monomial x^l y^α used in P_m has
   l+1 ≤2N_m≤2r/m,       ∏_{j=1}^{k−1}(α_j+1) ≤ C_{k−1}m.
Their product is at most 2 C_{k−1}r=C_k r. Thus EVERY correction lies in the same universal hyperbolic-cross space V_{k,r}, regardless of how many waves occur. We can use large x degrees only when the y-correction multiplicity is small; high-degree corrections on few large rows need not be constrained at all lower rows. This avoids the full dense mixed-product support of a single simultaneous interpolation.

After all waves let G₀ be the resulting C² function. At every row,
   G₀(a_i,y) ≥ c_i dist(y,S_i)^2,       G₀(a_i,b)=0 for b∈S_i,
   ∂_x G₀(a_i,b)=0 for b∈S_i.                            (3)
The polynomial correction G₀−g is in V_{k,r}.

### Final transverse domination and exact quadratic lower bound

Let p(x)=∏_{i=1}^t(x−a_i). For x in a sufficiently small neighborhood of one row a_i and y∈Q_{k−1}, put h=x−a_i and d_i=dist(y,S_i). By the derivative zeros at selected row sites in (3) and bounded mixed second derivatives of G₀ on the compact cube,
   |∂_xG₀(a_i,y)|≤L_i d_i
using a nearest selected site and the mean value estimate along the straight segment in the lower-dimensional cube. Uniform Taylor expansion in x gives
   G₀(x,y) ≥ c_i d_i²−L_i |h| d_i−M_i h²
           ≥ (c_i/2) d_i²−M'_i h²
for finite constants, by completing the square. Choose disjoint small x neighborhoods of all rows. Within the i-th one p(x)^2≥c'_i h², with c'_i>0, because all other factors are uniformly bounded away from zero.

Adding A p(x)^2 with A sufficiently large makes the preceding lower bound at least
   (c_i/2)d_i² + h²
within every such neighborhood. This is at least a positive constant times dist((x,y),S)^2, since the squared distance to S is at most h²+d_i² from the nearest selected point on this row. Off the union of row neighborhoods, p² has positive uniform lower bound and G₀ is bounded below on the compact cube. Increase A if needed so G₀+A p²≥1 there; since dist((x,y),S)² is bounded on the cube, this gives the same type of quadratic lower after decreasing the common constant c. At every selected point p(a_i)=0 and G₀(a_i,b)=0, so exact zero is retained.

The added univariate polynomial A p² has degree≤2t≤2r, thus each monomial is in V_{k,r} because C_k≥3. This completes the induction proving (2) for every k. There was no recursive loss of a geometric margin assumption, and no reliance on generic rows.

## Strict neighborly embedding and count

Map R^k diffeomorphically onto the open cube (-1,1)^k, for example q(x)=(tanh x_1,…,tanh x_k). Form the coordinate vector of all nonconstant monomials q(x)^α indexed by H_{k,r}. It is a smooth embedding because the ordinary linear coordinate functions belong to the index set and recover q(x) continuously and smoothly. For any selected ≤r sites, apply lemma (2) with g=0 to their cube images. The resulting polynomial is zero precisely at those sites and strictly positive everywhere else in the cube. Its constant and monomial coefficients define an affine supporting form of the actual feature embedding, with strict positivity at every other manifold site. Its hyperplane is nontrivial because the image contains infinitely many other sites.

Counting positive integer tuples n_j=α_j+1 with product≤T, denote their number by A_k(T). A_1(T)=floor(T)≤T. Recursively
   A_k(T)=∑_{n≤T} A_{k−1}(T/n).
If A_{k−1}(u)≤u(1+log u)^{k−2} for u≥1, the sum is at most
   T(1+log T)^{k−2} ∑_{n≤T}1/n ≤ T(1+log T)^{k−1}.
Thus |H_{k,r}|=A_k(C_k r) satisfies (1).

This is a constructive finite-dimensional supporting space, not an existence theorem that rechooses the feature coordinates per target. All target-dependence is only in the affine supporting coefficients, chosen by finite Hermite interpolation, lower-dimensional correction and finite domination constants. The embedding itself is fixed for each k,r. No numerical approximation or exact arithmetic experimentation is needed to establish the continuum statement.

## Scope and further direction

The upper bound is subquadratic in neighborliness order r with k fixed and provides O(r log r) in the first genuinely multivariate domain R². It does not by itself prove the desired O(rk) for every pair of parameters, nor an exact low-dimensional minimal strict embedding. The logarithmic factors and the exponential dependence of C_k on k may be improvable. The construction can be combined with bounded stereographic normalization preserving affine support via a positive denominator and metric-completion embeddings to obtain an isometric and fixed-radius extension, to be archived separately.

This result concerns strict neighborliness of continuous embeddings and universal nonnegative polynomial correction. It does not resolve the finite low-dimensional ball-trace extremal problem H(16,3).
