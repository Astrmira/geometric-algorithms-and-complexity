# Quadratic worst-case cardinality of unrestricted SPD metric palettes realizing all strict pair traces

## Theorem

Fix dimension d>=2. For every sufficiently large n there is a rational d-dimensional stock P with N=(d+2)n points in affine general position, of O_d(log n) bits per coordinate, such that (i) every two-point subset is a strict exact trace of a positive-definite translated ellipsoid with free radius, yet (ii) any palette of SPD quadratic-form shapes realizing all these pairs needs at least

    binom(n,2)/binom(d,2)

shapes (integer ceiling understood). Shape means the form up to positive scalar; center and radius may vary independently for each pair. In particular, for every fixed d the worst-case minimum number of shapes is Theta_d(N^2), with universal upper bound binom(N,2). For d=2 each shape can realize at most ONE of the designated core pairs. This is a cardinality theorem for arbitrary SPD forms and arbitrary generic stocks, not a fixed coaxial law or an epsilon-net size statement.

For arbitrary total N, take n=floor(N/(d+2)) and add up to d+1 extra rational generic points (the fixed witness pair arguments below continue to apply). Thus the asymptotic is valid at all sufficiently large N. One can also omit the extras if only the infinite sequence of exact multiples is desired.

## 1. Core stock with no dependent forest of d chords

Choose n rational core points p_i such that every set of d distinct edges forming a forest in the complete graph on the core labels has linearly independent chord vectors (arbitrary fixed edge orientation). In addition choose the core stock affinely general position (every d+1 points affinely independent). Both are finite strict algebraic conditions. The determinant polynomial for any particular d-edge forest is not identically zero: assign each oriented forest edge its own coordinate vector by rooting each component and recursively assigning child coordinates. The d columns then form a signed permutation basis. The affine-general-position determinant polynomial for every (d+1)-subset is also nonzero. The product of all these nonzero polynomials is nonzero, and a polynomial of total degree T is nonzero somewhere on any Cartesian grid with >T distinct values in each coordinate (induction on the number of variables). There are at most O_d(n^{2d}) forest determinants and O_d(n^{d+1}) affine determinants, each of degree d. Thus all cores can be chosen integer coordinates of magnitude O_d(n^{2d}), with every forest determinant an integer of absolute value >=1. For d=2 there is also a direct core bank p_i=(x_i,x_i^2), x_i=(2n^2+1)i+i^2, i=1,...,n. The slopes x_i+x_j of distinct chords are distinct (equality forces both index sum and sum of index squares equal, hence the same unordered pair).

Let M>=1 be an integer bounding the absolute value of all chord coordinates.

## 2. Small simplex guards force a gradient bound

At each core p_i place d+1 guards p_i+delta g_{ih}, where the vectors g_{ih} are slight rational perturbations of the vertices e_1,...,e_d,-(e_1+...+e_d), each deviation at most 1/[2(d+1)] in Euclidean norm. The nominal simplex contains the centered ball of radius 1/(d+1): its facet inequalities have right side one and normals all-ones, or all-ones except a single component -d, each norm <=d+1. Support functions change by at most the deviation, so each perturbed guard simplex contains the centered ball of radius c=1/[2(d+1)]. Also ||g_ih||<=d+1. In particular, for any vector b one of the guards has b dot g_ih <= -c||b||.

Choose all guard perturbations generically, with the indicated strict deviation cap, so the entire accumulated stock is in affine general position. To do this greedily, each new guard avoids the finitely many affine hyperplanes through d earlier points. A rational grid in the permitted neighborhood with more values per coordinate than the number of hyperplanes always has a legal point, by the same product-of-polynomials argument. Because the stock size is O_d(n), a polynomial-size grid suffices, and the tiny delta chosen below is also an inverse polynomial, so all coordinates have O_d(log n) bits. No limiting or coincident guard is used. Extra sites for arbitrary N can be added by the same avoidance rule.

Suppose an ellipsoid of quadratic form Q realizes exactly a designated core pair {p_i,p_j}. Normalize the positive-definite Q so its maximum eigenvalue is one; scale the full quadratic power F(x)=x^TQx+B dot x+D accordingly. We have F(p_i)<0 and F(p_i+delta g)>0 for every one of its guards. Writing b=grad F(p_i)=2Qp_i+B and picking a guard with b dot g<=-c||b|| gives

    0 < F(p_i+delta g)
      = F(p_i)+delta b dot g+delta^2 g^TQg
      < -delta c||b||+delta^2(d+1)^2.

Consequently ||grad F(p_i)||< C delta, with C=2(d+1)^3. The same holds at p_j, independently of the particular ellipsoid realizing this pair. Subtract the two gradients:

    ||Q(p_j-p_i)|| < C delta.

This bound depends on Q's shape alone; it is independent of the translating linear term B, the radius, and the power constant D. If v is any unit maximum-eigenvector of Q, |v dot (p_j-p_i)|<C delta.

## 3. One shape hits only constantly many core pairs

Select

    delta=1/[2 d d! M^(d-1) C],

or any strictly smaller positive rational. If one shape realizes d core-pair edges forming a forest, let W be their d-by-d chord matrix. Its determinant is a nonzero integer. Each cofactor has absolute value at most (d-1)! M^(d-1) by expansion, hence each coordinate of the unit maximum-eigenvector v, recovered by v^T=(v^T W) W^-1, has absolute value <d! M^(d-1) C delta. Thus ||v||<=d max|v_l|<1/2, a contradiction. It follows that the graph of core pairs realized by any one shape has no forest of d edges. Equivalently its spanning-forest rank sum(component_size-1) is <=d-1. With component sizes k_1,...,k_s, the edge count is at most sum binom(k_i,2), which is at most binom(d,2): for nonnegative integers a_i=k_i-1, sum a_i(a_i+1)/2 <= (sum a_i)(1+sum a_i)/2. This includes disconnected components and all dependent triangle cycles. Hence covering all binom(n,2) designated core pairs needs at least binom(n,2)/binom(d,2) shapes. In the plane a single shape realizes at most one designated pair, regardless of eccentricity or orientation.

For fixed d the δ inverse denominator is polynomial in n (M polynomial), as claimed above. The argument uses strictly positive power at every guard; it does not require guards in uniformly separate blobs or use any unallowed ellipsoid restriction.

## 4. Every actual pair of the whole stock really is feasible

For any distinct stock sites a,b, no third site lies on their affine line by general position. Put w=b-a, center c0=(a+b)/2, and

    Q_tau= I - (1-tau) w w^T / ||w||^2,   0<tau<=1/2.

This SPD form has eigenvalue tau along w and eigenvalue one on its orthogonal complement. Each pair endpoint's squared Q-distance is tau ||w||^2/4. Every other point has positive Euclidean squared distance to the line through the pair, and its squared Q-distance from c0 is at least that quantity. The finite stock permits a sufficiently small positive rational tau so all outsiders' squared distances exceed tau ||w||^2/2. The ellipsoid of that squared radius consequently contains exactly the pair with all signs strict. This constructs an actual positive-definite witness for every pair (core-core, guard-core, guard-guard, and possible extra sites). Thus the upper bound of one shape per pair is attained as a valid universal budget and no pair impossibility is hidden inside the palette lower bound.

## 5. Exact physical controls

The companion replay constructs several explicit integer cores in d=2,3,4, verifies every d-edge forest determinant, constructs generic perturbed rational simplex guards on an exact common integer scale, verifies all (d+1)-site affine determinants and guard perturbation bounds, chooses the exact common δ above, and checks all actual pair witnesses by integer quadratic powers. At every tested stock the forest cofactor certificate implies the stated per-shape cap. No floating-point search, appeal to approximate emptiness, or enumeration of possible SPD forms is used.
