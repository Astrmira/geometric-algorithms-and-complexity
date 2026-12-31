# The missing HJ(4,3) body tetrahedron is locally obstructed in the 60-line saddle stock

**Scope.** This is a true finite geometric obstruction in an open neighborhood of the previously certified 64-point, 60-tetrahedron stock, not a global nonembeddability theorem for HJ(4,3). The missing body combinatorial line is {000,111,222,333}. At the exact fixed stock its segment is compatible with all 60 tetrahedra, but there is no arbitrarily small perturbation of all 64 labeled points making the segment into a compatible full tetrahedron while keeping the three axis tetrahedra through either 111 or 222. In particular increasing the correction order alone at this fixed stock cannot solve the missing line.

## Exact finite geometry

Use the stock from the preceding 60-line certificate, with integer coordinates after scaling by 10000 and IDs 16x+4y+z. The body points are (t+ε²g(t))(1,1,1), ε=1/100, g(t)=2t³−3t². Their coordinates are strictly ordered; their segment is parametrized by X(s)=(1−s)P0+sP63 for 0≤s≤1. For a nondegenerate tetrahedron T, a point is in T iff each signed replacement determinant has the same weak sign as vol(T). Along X(s) these are affine functions, so the interval is found by four exact rational halfline cuts. Our complete checker finds 36 empty intersections and 24 singletons (one for each existing line with a common body word), all exactly the prescribed common point. In particular the failure is not that the degenerate body segment already intersects some foreign simplex.

Let d=(1,1,1), and quotient projection π(x,y,z)=(x−z,y−z). For each internal body word p=21 or 42, let T_i be its three axis tetrahedra in cyclic order x,y,z. Define the closed planar dual cone K_i={w:w·π(q−p)≥0 for every other vertex q of T_i}. Enumerating the perpendicular rays to each projected displacement, retaining those satisfying all three inequalities, gives exactly two nonparallel extreme boundary rays of K_i. Why complete: a closed pointed full-dimensional polyhedral cone in the plane has its boundary rays among the active constraints; the computed two nonparallel feasible rays and the fact at least two constraint normals are nonparallel ensure precisely that situation. Every nonzero w∈K_i is a nonnegative linear combination of those rays, not both coefficients zero.

For p=21, the two extreme rays for T_x,T_y,T_z respectively are
(-199,-9901),(-121,-1939);
(10100,-199),(2060,-121);
(-9901,10100),(-1939,2060).
Every ordered determinant of rays from K_i then K_{i+1} (cyclic indices) is strictly positive: the recurring four values are 100039701,20420139,19607979,4008981. At p=42, the exact ray pairs are
(-121,-1939),(-341,-3159);
(2060,-121),(3500,-341);
(-1939,2060),(-3159,3500).
The recurring four positive determinants are 4008981,6827761,6548801,11172781.
By bilinearity the strict positivity extends to every pair of nonzero covectors w_i∈K_i, w_{i+1}∈K_{i+1}. Hence any such triple positively spans R²: the planar identity
det(w_1,w_2)w_0 + det(w_2,w_0)w_1 + det(w_0,w_1)w_2 = 0
has all positive coefficients and any adjacent pair is independent.

## Open-neighborhood proof

Suppose for contradiction a sequence of perturbed configurations tends to this fixed stock and each configuration gives a full body tetrahedron B meeting each of the three axis tetrahedra at the common internal vertex p and nowhere else. Each of these axis tetrahedra stays full in a neighborhood. The tangent cones at p of B and T_i are finitely generated pointed cones with trivial intersection: otherwise a short positive multiple of a nonzero common vector lies in both tetrahedra away from p. There exists a strict oriented separator n_i through p, with n_i·(q−p)>0 for every exclusive vertex of T_i and n_i·(b−p)<0 for every exclusive vertex of B. Indeed the union of the T_i ray generators and negatives of B ray generators does not have zero in its convex hull: a nonnegative dependence would give a nonzero cone intersection or a nontrivial positive dependence inside one pointed cone. Strict separation from zero gives the stated n_i.

Normalize n_i to length one and choose a convergent subsequence of all three. The limiting body vertex before p and the limiting one after p are strictly opposite nonzero multiples of d. The two weak limiting negative inequalities force the limit n_i^* orthogonal to d. As it has norm one, w_i^*=(n_{i,x}^*,n_{i,y}^*) is nonzero and lies in K_i by the limiting axis inequalities; n_i^*·x=w_i^*·π(x). Thus all three cyclic determinants are strictly positive.

For each perturbed stock project n_i orthogonally to d⊥, writing w_i=(n_{i,x}−(n_i·d)/3,n_{i,y}−(n_i·d)/3). By continuity and the strict limiting determinants, these projected covectors positively span R² for sufficiently far along the subsequence. The actual perturbed body vertices b_− before p and b_+ after p still have longitudinal coordinates d·b_−<d·p<d·b_+. Choose the strict convex combination h of b_− and b_+ whose longitudinal coordinate equals d·p. Then C=h−p lies in d⊥. Both exclusive body vertices are strictly on the negative side of each n_i, so n_i·C<0 for all i. But n_i·C=w_i·π(C), impossible for a positively spanning triple, including if C=0. This contradicts the assumed sequence.

The contradiction applies at either internal word independently. Its topological content is a three-axis normal cage: the unperturbed segment is allowed, but every sufficiently nearby nondegenerate body widening requires a transverse chord vector strictly on three mutually incompatible sides. This includes arbitrary small perturbations of all 64 points, not merely perturbations along the body. It makes no claim about configurations far from the fixed 60 stock, or arbitrary HJ(4,3) realizations.

## Reproduction

Run `node check.mjs stock.json`. Exact rational interval clipping, projected cone rays and all 24 cyclic determinant inequalities are in result.json; 288 assertions. The independent 60-line pair certificates remain in the predecessor package; this checker does not replace them.
