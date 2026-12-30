# A local thin-ellipse limit: all unipotent shears, exact lattice bound and a nonlattice periodic lower

Consider the ordinary planar cover model in which a stock P must meet every translate of a unit disk after every real shear S_t(x,y)=(x,y−t x). Equivalently S_t P+closed unit disks covers the plane for each t∈R. For this **all-shear model**:
* among Bravais lattices the exact smallest closed-cover density is 1/2, achieved by the axis-aligned square lattice of spacing √2 (vertical period and inter-column spacing both √2); the open-cover infimum is the same;
* among arbitrary periodic finite-coset stocks, a necessary lower density is
       [π/2 + √2 − arcsin(1/√3)]^(−1) ≈ 0.422,
  with the square-lattice upper 1/2. The exact arbitrary-periodic optimum is not claimed.

This model arises from actual rotations of a thin ellipse after first-direction normalization: for κ=a/b→∞, the normalized map A^(-1)R_(-θ)A with θ=t/κ converges entrywise to S_t for each fixed t. We make **no unproved transfer** of the above infimum to the full rotating-ellipse thin limit with possibly varying nonperiodic or periodic stocks. Nor is this statement a strong ε-net theorem. The results also hold as lower bounds for open disk coverage, while spacing contraction realizes the upper in the open model.

## 1. Period lattices must have a vertical vector

Let a periodic stock be a finite union of n cosets of a full-rank period lattice Λ with covolume D. If Λ has no nonzero vertical vector, the horizontal projections of its two basis vectors have irrational ratio; their integer additive subgroup is dense, giving a vector v with arbitrarily small nonzero |v_x|. Divide its integer basis coefficients by their gcd to choose v primitive, decreasing |v_x|. Use shear t=v_y/v_x to make v horizontal. Since primitive v extends to a lattice basis, the transformed lattice lies on horizontal parallel rows with spacing D/|v_x| (the determinant is unchanged). The n transformed cosets have at most n parallel-row residues in one vertical period. Their largest gap is therefore at least D/(n|v_x|), which can be made >2. A point at the middle of that gap is outside all the unit disks. Thus every universal periodic stock has a nonzero vertical period vector.

For a Bravais lattice choose primitive vertical generator (0,h) and another basis vector (d,u) with d>0. Shear t=u/d makes it rectangular. Its actual covering radius is sqrt(d²+h²)/2, attained at the rectangle center. Conversely for every real shear choose the closest vertical column (horizontal distance ≤d/2), then closest point in that column (vertical distance ≤h/2). The same radius bound holds in every shear. It follows that universal closed coverage is equivalent to d²+h²≤4, so covolume dh≤2 and density ≥1/2, with equality exactly d=h=√2 (the shear tilt u is arbitrary because all shears are tested). This solves the Bravais case.

## 2. A finite-field line-cover lemma

Let p be prime and cover the whole finite plane F_p² by L distinct lines in K distinct **nonvertical slope classes**, each with fewer than p lines, i.e. no complete parallel class. Then

    L ≥ 2p−K+1.

There is no such cover with K=1. For K≥2 it suffices to consider p≤L≤2p−2: L<p cannot cover by counting, and larger L already satisfies the assertion. Write line equations Y=aX+b; their product polynomial F(X,Y)=prod(Y−aX−b) vanishes on all of F_p². Its reduction modulo X^p−X,Y^p−Y is identically zero because a polynomial of degree <p in each variable that vanishes on this full grid is zero (interpolate successively in the two variables). Any monomial of total degree L with both exponents <p survives unchanged, and no lower or other leading monomial can cancel it by a degree-decreasing reduction. Therefore the leading homogeneous polynomial H(X,Y)=prod(Y−aX) has vanishing coefficients whenever both exponents are <p.

Dehomogenize H(1,z)=h(z)=prod(z−a)^(n_a), with the distinct a ranging over K slopes, 1≤n_a<p. The coefficient gap is on exponents L−p+1,…,p−1, so h=z^p g+f with deg f,g≤L−p<p and g monic (in particular nonzero). Form W=f'g−fg'=h'g−hg' since derivative of z^p vanishes. This is nonzero: otherwise after canceling common factors the reduced fraction f/g has derivative zero, and both its degrees are <p, so it is constant (the numerator divides its own derivative and the denominator likewise, forcing each constant in this characteristic). This includes f=0. Then h=g(z)(z^p+c) would have a root of multiplicity at least p because F_p is perfect, contrary to n_a<p.

Each slope root a of h of multiplicity n_a contributes multiplicity at least n_a−1 to W, from the identity h'g−hg'. Hence L−K≤deg W≤2(L−p)−1, proving L≥2p−K+1. This is an elementary Rédei-polynomial-style argument; no historical novelty is asserted.

## 3. A real cylinder/torus strip-cover lemma

Let distinct real slopes a_1,…,a_K be given. Each W_i is a proper closed subset of R/Z that is a finite union of circular arcs and possibly singleton points. Suppose the bands

    {(t,y): y−a_i t mod 1 ∈ W_i}

cover every real t and every y mod 1. Then sum_i length(W_i)≥2.

First reduce real slopes to distinct integer slopes using a closed phase orbit. Write the vector a=C b where C is an integer K×r matrix and the real frequency coordinates b_1,…,b_r are rationally independent (take a rational basis of the Q-span of the slopes and clear all denominators into the frequencies). The continuous real orbit t b mod 1 is dense in the r-dimensional torus. This usual Kronecker fact follows, for example, by integrating each nonconstant torus character along the orbit: each average tends to zero by rational independence; trigonometric polynomials approximate continuous functions, so the orbit cannot omit a nonempty open set. Hence for every vector z in that torus, C z is in the closure of t a mod 1. Choose an integer vector v so that the K row dot products (Cv)_i are distinct (row differences are nonzero since the actual slopes are distinct; finitely many proper linear hyperplanes cannot exhaust the generic integer choices, e.g. v=(1,N,N²,…) for sufficiently generic integer N). The integer slope phase trajectory t C v lies inside this closure. Because every W_i is closed and the stock of strips finite, coverage for each fixed y passes to the closure. Thus the bands with these integer slopes cover the cylinder.

Now sample t and y on the grid p^(-1)Z/Z for large primes p. Integer slopes remain pairwise distinct modulo p for all sufficiently large p. Each W_i induces n_i sampled intercepts and covers those actual finite-plane lines; a proper closed W_i has an open complementary arc so n_i<p for large p, and n_i≤p length(W_i)+O(1) by its fixed finite arc count (singleton contributes at most one). The finite-field lemma gives sum n_i≥2p−K+1 (ignore empty slope sets). Let p→∞ to prove the asserted sum-length bound.

This bound is sharp for bands and does not require dense independent slopes. For example with slopes 0,2 use as allowed sets the complements of the open circular arc (−δ,δ) for some 0<δ<1/4. With middle slope 1 use the union of the two closed arcs characterized by 2u mod1 lying in the closed interval [−2δ,2δ]. If the two extreme bands both miss, the middle phase u satisfies 2u=(y)+(y−2t) mod1 and necessarily belongs to its allowed set. All three are proper and their lengths are 1−2δ,1−2δ,4δ, summing exactly to two. This is a true continuous cylinder cover, not a conjecture that all phases can be independently aligned.

## 4. Apply to arbitrary periodic all-shear physical point sets

By §1 choose a vertical period h>0 and horizontal period d>0 with second basis vector (d,u). In each vertical column of the periodic stock, write n_i for the number of distinct points per vertical period, and q_i=n_i/h. There are finitely many column cosets per horizontal period; every column's vertical offsets have their own actual phases. For a fixed horizontal query x, only the finitely many columns x_i with |x−x_i|≤1 can hit. In column i, put w_i=sqrt(1−(x−x_i)²) and let W_i⊂R/hZ be the union of intervals of halfwidth w_i centered at its periodic vertical offsets. In normalized vertical coordinate y/h a shear cover of all y,t says exactly that these W_i bands, with distinct slopes x_i−x (up to a harmless t/h rescale), cover the cylinder. Each union length is ≤2n_i w_i.

A full column W_i=R/hZ is possible only if q_i≥1/2 and |x−x_i|≤r_i:=sqrt(1−1/(4q_i²)), because full coverage requires 2n_i w_i≥h. Define the following nonnegative potential for each column:
* if q_i≥1/2 and |u|≤r_i, take F_i(u)=1;
* otherwise for |u|≤1 take F_i(u)=q_i sqrt(1−u²);
* outside that take zero.
If some potential equals one by the first case, their sum is ≥1. If no such potential exists then every W_i is proper, and §3 yields sum_i |W_i|≥2h, whence sum_i q_i w_i≥1, exactly the summed potential at this x. (This case avoids any mistaken comparison between 1 and large q_i w_i inside a full-column interval.) Thus pointwise sum_i F_i(x−x_i)≥1 for all real x.

For q≥1/2 and r=sqrt(1−1/(4q²)), the integral of one column's potential divided by q is

    2r/q + π/2 − [r sqrt(1−r²)+arcsin r]
      = π/2 + 3r sqrt(1−r²) − arcsin r,

since 1/q=2sqrt(1−r²). The derivative in 0<r<1 is (2−6r²)/sqrt(1−r²), so the maximum occurs at r=1/√3 with value J=π/2+√2−arcsin(1/√3). For q<1/2 the ratio is simply π/2≤J. Integrate the pointwise inequality over one full horizontal period, summing all period images of the finitely many columns. Translation/partition of the line gives

    d ≤ sum_i ∫_R F_i(u)du ≤ J sum_i n_i/h = J N/h,

where N is the number of actual points per fundamental period. The stock density is N/(dh), and is therefore at least 1/J. The upper 1/2 from §1 leaves an open gap for arbitrary periodic stocks. This proof uses genuine shear ellipses and phases; it does not presume independent phases or simultaneous one-column coverage.

## 5. Independent exact controls

The replay checks real shear covering of actual square/rectangular lattices, physical missed centers caused by arbitrarily small horizontal projections of a period lattice without a vertical period, and exhaustively tests the finite-field line-cover inequality in small prime fields/direction counts, including witness covers that show the coefficient gap reasoning. It verifies the actual sharp real-cylinder three-band construction by rational phase-grid evaluations and the underlying exact residue implications. It also checks the column full-coverage radius and potential implications on genuine multi-column vertical phase banks, and exact algebraic stationary derivative signs for the final integrated coefficient. The controls do not assert realization of the arbitrary-periodic lower density by a physical stock.
