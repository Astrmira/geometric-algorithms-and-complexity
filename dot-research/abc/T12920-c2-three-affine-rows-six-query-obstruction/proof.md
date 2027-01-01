# 242. Six-query, three-affine-row obstruction for true 3D ball realizations of a planar line table

## Theorem
Fix three source rows t=0,1,2. A proposed physical realization of their source labels is row-affine if in physical R³ the label of each scalar coordinate x in row i is the actual point

 P_i(x)=a_i+x b_i,       b_i!=0,   i=0,1,2,

with a_i,b_i arbitrary real 3-vectors, unrelated across rows. Physical row directions can be almost parallel or rank-deficient, and all scales, translations, and bit heights are arbitrary.

For an integer M>=100, use the following six planar-line query parameter pairs:

 (u,v)=(0,0),(M,0),(2M,0),(0,M),(0,2M),(M,M).

For each query the designated row-i label is x_i=u+i v. Assume that this label and both neighboring labels x_i-1,x_i+1 are present in each corresponding physical row. The prescribed trace requires each designated label to be in its query's ordinary Euclidean ball and both neighbors to be outside the ball. All six queries can use unrelated real ball centers and radii, and outside other labels need not be constrained for the theorem.

Then no such row-affine physical realization in R³ exists. The conclusion also applies after any common shifts of the source intercept and slope parameters, since the row origins may absorb the shifted x_i coordinates. Open balls and closed balls give the same obstruction; actual equality at an admitted center or excluded boundary does not remove it.

This is independent of coordinate precision, row condition numbers, almost parallel limit, and all nonlinear dependencies of query centers/radii on (u,v). It is a no-go for a natural lifting architecture, not a no-go for arbitrary three-dimensional ball-trace maps.

## Proof
For each row put B_i=|b_i|²>0. For one actual query ball with center c and radius r define

 mu_i=(c-a_i) dot b_i / B_i,
 s_i=r²-dist(c,physical line i)²,
 s=|c|²-r².

Because the designated label x_i is admitted and the adjacent labels x_i-1,x_i+1 are excluded, the squared distance to x_i is no greater than to either adjacent label. In fact in either open or closed convention one of each pair of inequalities is strict, but the weak consequence suffices:

 |mu_i-x_i|<=1/2.

This follows by subtracting the quadratic squared-distance evaluations along the affine line. Similarly 0<=s_i<=B_i, since the line must meet the closed ball and the nearer of the two adjacent labels has line-coordinate distance at most 1 from mu_i while being outside. Write e_i=mu_i-x_i and note |e_i|<=1/2.

For each row the query's four-dimensional unknown (c,s) consequently satisfies two linear equations of the following form:

 (b_i/B_i) dot c = x_i + a_i dot b_i/B_i + e_i,

 (2a_i/B_i) dot c - s/B_i
    = |a_i|²/B_i - x_i² + E_i,

where E_i=-2x_i e_i-e_i²+s_i/B_i and |E_i|<=|x_i|+5/4. The second identity is obtained by substituting
 dist(c,line i)²=|c|²-2a_i dot c+|a_i|²-B_i mu_i²
into s_i. The coefficient matrix of these six equations depends only on the three physical rows, not the six queries. Its rank is at most 4, so its left nullspace in R^6 has dimension at least 2.

Let (alpha,beta) be the two triples of multipliers corresponding to the respective first and second row equations. We can choose a single nonzero left-null vector satisfying in addition

 alpha_0-2alpha_1+alpha_2=0,

one homogeneous linear equation on a space of dimension at least two. It is independent of all six queries. The kernel of alpha -> (sum alpha_i, sum i alpha_i) is exactly the line spanned by (1,-2,1), so our condition prevents the alpha part hiding entirely in that source-linear cancellation.

Multiply and add the six equations. Their left sides vanish by the chosen left-null vector. At all six parameter pairs, the real degree-two polynomial

 Q(u,v)=C+sum_i alpha_i(u+i v)-sum_i beta_i(u+i v)²

satisfies |Q(u,v)|<=E, where C is the fixed weighted sum of physical row constant terms and

 E=(1/2)||alpha||_1+(4M+2)||beta||_1 >0.

The error bound follows since |x_i|<=4M in the six queries. The strict positivity of E follows from nonzero (alpha,beta).

Elementary degree-two finite differences now bound the polynomial's nonconstant coefficients. On the three points (0,0),(M,0),(2M,0), subtract twice the middle evaluation from the outer ones to bound the u²-coefficient by 2E/M² and then the u-coefficient by 4E/M. The same holds for v² and v. The mixed difference Q(M,M)-Q(M,0)-Q(0,M)+Q(0,0) bounds the uv coefficient by 4E/M². Thus (writing A0=sum alpha_i,A1=sum i alpha_i and B_j=sum i^j beta_i)

 |A0|,|A1|<=4E/M,
 |B0|,|B1|,|B2|<=2E/M²,

where the mixed quadratic coefficient is -2 B1. The alpha auxiliary relation gives alpha_1=A0/3, alpha_2=(A1-alpha_1)/2, alpha_0=A0-alpha_1-alpha_2. In particular ||alpha||_1<=12E/M. The beta Vandermonde system gives beta_2=(B2-B1)/2, beta_1=B1-2beta_2, beta_0=B0-beta_1-beta_2, so ||beta||_1<=18E/M². It follows that

 E <= [6/M + 18(4M+2)/M²] E = (78/M+36/M²) E.

For M>=100 the multiplier is strictly below 1, contradicting E>0. No bound on the entries or inverse condition number of the physical matrix was used. The auxiliary nullspace condition is the key that handles exact and near rank degeneracies uniformly.

## Thin random line-bank consequence (scoped)
The primary Hoshen--Samotij line bank (arXiv:2608.11457, section 4) uses a prime P, r=Theta(log P) rows of step P, a grid [rP]^2, source lines

 (x,y)=(x0+h t,y0+P t), t=0,...,r-1,
 1<=h<=floor(P/2), 1<=x0<=rP/2, 1<=y0<=P.

Their sample retains labels with probability 1/2 independently. For each fixed y0, use the first three rows t=0,1,2, fixed base x0,h strictly inside the ranges, and the six parameter increments from the theorem with M=100. For large P they all lie inside the allowed x0,h ranges and all designated x labels and their adjacent x neighbors are within the grid. At most 54 distinct source labels are required. The probability all are retained is at least 2^(-54), independently for distinct vertical residues y0 because their physical source rows are disjoint. The event can also require the six full source lines to have each at least r/4 retained labels: conditional on the required local labels, the other labels on each line remain independent Bernoulli half, and a binomial tail plus union bound makes this extra condition fail with probability o(1) as r tends to infinity. The event for different y0 uses disjoint source label sets even on the full lines, since each line has vertical residue y0. Thus with probability tending to one some y0 gives a complete six-query pattern of genuine heavy source-line traces.

Consequently a random retained HS stock of this form almost surely cannot have *all these heavy source-line traces* realized by actual 3D balls under any map affine in x on each fixed physical source row y. A map of this type may vary its affine line completely arbitrarily across rows and even be chosen after seeing the random subset. The existence of one complete pattern suffices. Removing all other row labels or assigning arbitrary extra constraints cannot fix that contradiction. This does not show that an arbitrary nonlinear, non-row-affine lift of the same sampled stock is impossible. Nor does it assert impossibility for a selected subfamily of source lines that omits the obstructing six queries.

Primary source: Ilay Hoshen and Wojciech Samotij, Optimal lower bounds for epsilon-nets for lines in the plane, section 4, https://arxiv.org/html/2608.11457v1 . The actual six-query obstruction above is independent of their lower-bound proof.

## Scope and control
A natural 3D architecture puts each of a few horizontal source rows onto a straight physical line and chooses a ball whose projections onto those lines reproduce source-line intersections. The obstruction is not just the apparent lack of one coordinate for a squared line equation: it is an exact finite contradiction across six true ball membership requirements and both nearest adjacent outsider labels, robust to arbitrarily ill-conditioned rows. Its source interpolation dimension and physical linear unknown dimension meet in a left-null direction.

The native replay checks real physical single-row ball-selection equations, including closed and open test conventions, on exact integer rows, centers and squared radii, and tests the finite-difference coefficient bounds with independent integer coefficient polynomials. The universal contradiction is the analytic left-kernel proof, not an exhaustive numerical search over rows. It neither solves unrestricted C2 nor the proposed hyperbolic/radial square-root clearance upper.
