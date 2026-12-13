# Higher-dimensional graph planes improve inscribed simplicial facet transversals

For fixed integers s≥1 and d≥2+2s+s(s+1)/2, define D_s=d(d−1)/s−d+2. For every sufficiently large N there is an inscribed simplicial d-polytope with N vertices in which the largest vertex subset containing no complete facet has size
```
 O_(d,s)(N^(1−1/D_s) (log N)^(2(D_s−1)/D_s)).
```
The vertices can have rational coordinates of O_(d,s)(log N) bits. This is the **construction** side of the facet-transversal problem: it does not bound the extremal speed in the opposite direction. The previous denominator (d−1)^2+1 is D_1. As examples, the denominator drops from 65 to 29 at d=9, s=2, and from 170 to 146/3 at d=14, s=3. With the largest permitted s it is Θ(d^1.5), rather than quadratic. No constant is uniform in growing dimension.

The construction uses the hypergraph-container strategy of [Balogh–Solymosi](https://arxiv.org/abs/1704.05089) and the inscribed/sphere correspondence relevant to [Dobbins–Lee](https://arxiv.org/abs/2603.16298). The new step is a family with s-dimensional slope parameter that supports the needed co-degrees and simultaneously lifts its good edges to genuine facets; simply replacing planar lines by high-dimensional planes would not ensure the lift.

## 1. Graph-plane hypergraph and co-degrees

Choose integer q→∞ and large B polynomial in q, H=B^s, M=qB. The ground set is [q]^s×[M] with coordinates (x,y); take integer slopes j∈[B]^s, and graph planes y=j·x+c. Each direction has at most (s+1)M occupied intercepts, and each plane at most q^s points. Write z=√x_1, fix t=q^-3 and Y=y+t z. Define d−1 real features
```
 U=(Y, x_i, x_i x_j (i≤j), x_i Y, extra distinct odd powers z^5,z^7,…).
```
In each graph plane the span of (1,U) equals the span of distinct polynomial monomials 1, x_i, x_i x_j, z, x_i z, and the extra powers, viewing x_1=z². Indeed Y differs from t z by an affine form in x, and x_iY differs from t x_i z by a quadratic form already included. Thus these are linearly independent polynomials in z and the remaining coordinates. Define a d-set to be a good edge if it lies on a graph plane, any s+1 projected x are affinely independent, and its d rows (1,U) have full rank.

For a retained set V with |V|≥K M q^(s−1), set a=floor(|V|/[4(s+1)M]). For each slope, group the points within each plane into groups of size a, dropping remainders. At least 3|V|/4 points remain in groups in each direction. At each step while forming a tuple of at most d points from a group, exclude every affine non-general-position dependency with earlier projected points and the zero set of one nonzero linear combination of feature polynomials annihilating the earlier rows. Such a combination exists at rank below d, and is not an identically zero polynomial by the preceding basis argument. On the product grid [√1,…,√q]×[q]^(s−1), each forbidden polynomial of bounded degree has O_(d,s)(q^(s−1)) zeros by the elementary multivariate root bound. There are only O_(d,s)(1) forbiddens. With K large enough, each step leaves ≥a/2 choices. Good d-tuples are thus Ω_(d,s)(a^d) per group. Any one such tuple has a unique graph plane, by affine independence of s+1 projected points.

In the grouped hypergraph on V, average degree is Θ_(d,s)(H a^(d−1)), and maximum degree is O_(d,s)(H a^(d−1)). For j prescribed points in any edge, the projected positions give min(j−1,s) independent linear equations in slope, so there are at most B^(s−min(j−1,s)) possible slopes (solve for that many dependent coordinates); for each, one intercept and at most one group. Hence the j-fold co-degree for 2≤j≤d is at most a^(d−j) B^(s−min(j−1,s)). With τ=C/[a H^(1/(d−1))], the ratios of these to average_degree·τ^(j−1) are bounded by fixed constants times
```
 C^(1−j) H^[(j−1)/(d−1)−min(j−1,s)/s].
```
The exponent is nonpositive. For fixed container edge fraction 1/4 choose a sufficiently large C and then q sufficiently large. The standard co-degree container theorem (Balogh–Solymosi, Theorem 3.1) covers all independent sets by containers having at most 1/4 of these grouped edges, with log count O_(d,s)(|V|τ log(1/τ))=O_(d,s)(M H^−1/(d−1) log q). Removing 3/4 of the edges removes Ω_(d,s)(|V|) vertices by the max/average degree ratio. Rebuild groups in each container and repeat O_(d,s)(log q) times. True independent sets remain covered because each grouped edge is a good edge in the original global hypergraph. The terminal sets have size O_(d,s)(M q^(s−1)) and log count O_(d,s)(M H^−1/(d−1) log²q).

## 2. Sample and remove oversize planes

Take B=ceil((q log²q)^(d(d−1)/s)), hence H≍(q log²q)^(d(d−1)), and sample independently with p=c/(q^s H^(1/d)), c>0 a sufficiently small constant. Expected total sample size is c q H^(1/s−1/d), expected sample size in any terminal container is O_(d,s)(H^(1/s−1/d)), and the terminal log count is also O_(d,s)(H^(1/s−1/d)) by this choice of H. Chernoff and a union bound give the same order upper bound on every terminal intersection (increase the constant as needed). Meanwhile there are at most (s+1)HM(q^s)^(d+1) plane-contained (d+1)-sets before sampling. Their expectation after sampling is O_(d,s)(c^(d+1) q H^(1/s−1/d)). Markov and a lower Chernoff bound let us delete at most one vertex per sampled bad tuple, leaving at least c0 q H^(1/s−1/d) vertices with at most d per plane and independence number O_(d,s)(H^(1/s−1/d)) in the good-edge hypergraph. A surviving good edge is then the entire contact set of its own plane.

## 3. Strict empty spheres and rational realization

On a good plane y=j·x+c the polynomial (Y−j·x−c)^2−t²x_1 is zero; it is of the form Y² minus an affine function of U. Outside the plane it equals r²+2t z r for nonzero integer r=y−j·x−c, which is positive and at least 1/2 for large q. Use coordinates P=(Y,λ U_rest). For the target d rows, interpolate G=||U_rest||² in their full-rank affine U coordinates; call this interpolant I_H G. Then the residual of the square norm of P minus its affine interpolant on exactly those d points is
```
 (Y−j·x−c)^2−t²x_1 + λ² (G−I_H G).
```
Choose λ uniformly inverse-polynomial in q, small enough that every nonincident residual is >1/4. To see the necessary bounds, clear denominators (powers of q) of the affine feature determinant. Its nonzero value is an algebraic integer in a field generated by at most d square roots of integers ≤q. The degree is at most 2^d, every algebraic conjugate of the determinant is q^O_(d,s)(1), and the nonzero field norm is a nonzero integer. Hence every nonzero determinant has magnitude at least q^−O_(d,s)(1) in the original coordinates. Cramer's rule gives uniform polynomial bounds for all interpolation coefficients; clearing and column scaling preserve inverse-polynomial rank. The residual defines a strict empty sphere (its radius is positive because d distinct points realize equality), even if the original graph plane is not a Euclidean hyperplane in the final coordinates.

Rational grid perturbations of inverse-polynomial size preserve all determinant and strict sign conditions. They can simultaneously enforce affine general position and no d+1 cospherical points in R^(d−1): choose points successively, and avoid the finitely many nonzero bounded-degree algebraic constraints with earlier points. A local rational grid of polynomial cardinality per dimension suffices by the same root-count bound, since there are only polynomially many constraints in q. Finally inverse stereographic projection is rational and carries a strict empty sphere through d affinely independent points to a supporting (d−1)-simplex on the unit sphere: with X the projected vector, the residual ||P||²−c₀−η·P times (1−X_last) is 1+X_last−c₀(1−X_last)−η·X_first. All images are vertices; absence of d+1 insphere or affine hyperplane coincidences gives simpliciality. All numerators and denominators remain polynomial in q at fixed d,s.

Now f(q)=q H^(1/s−1/d)≍q^D_s (log q)^(2(D_s−1)). The displayed choice is monotone for q large and f(q+1)/f(q)→1. For a prescribed N select the least sufficiently large q with c0 f(q)≥N, construct, and delete surplus points (strict empty support is hereditary). Then f(q)=O(N); the independent-set upper bound is O(f(q)/q), yielding the claimed exponent and O(log N) coordinate bits.

## Replay

`python -B check.py | diff - CHECK.txt` checks independent rational examples with two exact strict supports in dimensions 9 and 14. They verify the sphere interpolation, support signs and rational unit sphere identity. The asymptotic construction is proved analytically, not extrapolated from these examples.
