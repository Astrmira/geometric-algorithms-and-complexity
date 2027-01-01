# Stable homotopy universality of genuine ordinary ball-trace nerves

Status: proved, independent root audit pending. Pure ordinary Euclidean geometry, explicit rational construction, with exact finite native control. No unrestricted three-dimensional H(16,3) assertion.

## The theorem

Let B be any nonempty finite simplicial complex, with l>=1 maximal nonempty faces. Embed its vertex set in that of an m-simplex; add one spare vertex if necessary so B is a proper subcomplex of the simplex and each maximal face is proper. Then there exist:
- m+l+2 ordinary closed balls in R^{l+1} whose centers and squared radii are rational,
- the unit round sphere A=S^l, which has reach 1, with each radius at the exact center-dependent positive-reach threshold R_i^2=1+(1−dist(c_i,A))^2,
- just 2l+1 distinct rational unit points in R^{l+1},

such that the ordinary nerve of the ball sections on the continuous sphere and the ordinary nerve of the ball traces on these finite unit points are exactly the same simplicial complex
  D=(∂Δ^l_aux * Δ^m_orig) ∪ (Δ^l_aux * B).            (1)
In particular |D|≃Σ^{l+1}|B|. The union of the continuous sections is the entire round sphere. Thus, up to the explicit suspension exponent l+1, ALL finite simplicial homotopy types occur as actual critical restricted ordinary-ball nerves on round positive-reach spheres.

Moreover a strictly positive rational increase of each squared radius, as small as desired, can make every finite point-ball incidence strict WITHOUT changing the finite trace nerve. One can subsequently perturb the points by arbitrarily small rational amounts to ordinary affine and cospherical general position, preserving the full strict incidence matrix. This latter finite-stock statement does not require the continuous-sphere radii to remain at their critical threshold or the perturbed stock to be cospherical. In particular arbitrary suspended finite homotopy types occur also as strict ordinary ball-trace nerves of actual rational finite geometric stocks.

The dimension and number of balls depend on B, so this is not a universal three-dimensional result, nor an H(16,3) counterexample.

## Rational dependence configuration

Index the vertices of the ambient m-simplex by V (|V|=m+1), and write F_1,...,F_l for the maximal faces of B, all proper. Choose rational a∈(0,1) and rational eps>0 small enough that
  w_i=1−a−eps·#{F_j:i∉F_j}>0  for every i∈V.
For example a=1/2, eps=1/(4l+4) works. Write x=(x_i) for a point of the original simplex, x_i>=0, Σ_i x_i=1. In a new simplex on the original labels V plus auxiliary labels F_1,...,F_l,* (l+1 auxiliary labels) set
  λ_i=w_i x_i,
  λ_{F_j}=eps Σ_{i∉F_j} x_i,
  λ_*=a.
These coordinates are nonnegative and sum to 1. The map is affine injective and its image P is exactly the dependence polytope
  P={λ>=0, Σλ=1, Σ_j λ_j u_j=0},
where u_j are the columns of the rational (l+1)×(m+l+2) matrix specified by rows
  λ_{F_j}−eps Σ_{i∉F_j} λ_i/w_i=0,   j=1,...,l;
  λ_*−a Σ_all λ=0.
Indeed on the slice Σλ=1 the last row gives λ_*=a. Solving the others and setting x_i=λ_i/w_i yields Σx_i=1 because the sum of all coordinates is (1−a)Σx_i+a. The remaining inequalities are exactly x_i>=0. The rows are linearly independent (each face row has coefficient 1 in its own auxiliary coordinate, and the star row is the only row using λ_*). Thus the vectors have full linear span R^{l+1}. Every column is nonzero since its last entry is −a except for the star column, whose last entry is 1−a. For any interior x of the original simplex, all λ coordinates are positive (each F_j is proper), so the columns have a strictly positive dependence. Hence their nonnegative cone is R^{l+1}.

If S={i:x_i>0}, the zero coordinates of λ are exactly the absent original vertices and the auxiliary faces F_j with S⊂F_j. The star never vanishes. The rank-defect formula is exact. For a positive dependence with support J, the dimension of its relative-interior support face is
  |J|−1−rank{u_i:i∈J},
because 0 lies in the relative interior of the convex hull of the supporting vectors, so adding Σλ=1 to their homogeneous equations raises rank by one. The same face has dimension |S|−1 by the explicit simplex homeomorphism (its original support S remains recoverable). Thus, writing k=l+1,
  k−rank{u_i:i∈J}
   = #zero coordinates−codimension of the original face
   = #{F_j:S⊂F_j}.                                  (2)
In particular the bad rank-deficient support boundary subcomplex of P is exactly the image of B, not just homotopy equivalent.

A subset J of vector labels positively spans R^k iff it contains the support of some positive dependence of full rank. The forward implication follows from strictly positive coefficients on all of J, since the cone positively spans; conversely a contained full-rank positive dependence spans all of R^k conically. Formula (2) shows a full-rank positive dependence is supported on ALL auxiliary labels plus a nonface S of B among the original vertices. Conversely every nonface S (nonempty, as the empty face belongs to B) gives such a dependence by choosing x positive exactly on S. Therefore J positively spans iff it includes all auxiliary labels and its original part is not a face of B. Its non-positive-spanning complex is exactly (1).

For completeness (1) directly gives the suspension homotopy type, independently of the earlier general dependence-suspension theorem. The two joined subcomplexes ∂Δ^l_aux*Δ^m_orig and Δ^l_aux*B are contractible (each includes a simplex join factor). Their intersection is ∂Δ^l_aux*B=S^{l−1}*B, homotopy equivalent to the l-fold suspension. They are finite simplicial subcomplexes, hence their union is the homotopy pushout of two contractible spaces along the intersection. This pushout is the unreduced suspension of the intersection, giving Σ^{l+1}B. The construction assumes l>=1 and nonempty B, so the ordinary join/suspension conventions suffice.

## Actual sphere sections and a tiny rational finite stock

Let A be the unit sphere in R^k. Choose a rational scale b>0 sufficiently small that b||u_i||<1 for every i, and set actual ball center c_i=−b u_i and squared radius R_i^2=1+b^2||u_i||^2. Then dist(c_i,A)=1−b||u_i|| and these are exactly the critical positive-reach thresholds. (If some columns coincide or are proportional, one may use distinct small positive rational b_i for each label to ensure distinct centers; signs below are unaffected.) For a point p of the unit sphere,
  |p−c_i|^2−R_i^2 = 2b<u_i,p>.
Thus its membership is the closed hemisphere inequality <u_i,p><=0. A subfamily intersects A iff the normals in it fail to positively span all R^k (existence of a nonzero polar direction), so the continuous restricted nerve is (1). Every direction belongs to at least one hemisphere because the full list positively spans: all inner products strictly positive would contradict a positive dependence. Thus the union is A.

Now take the finite rational unit stock
  Q={+e_{F_1},..., +e_{F_l}, +e_*, −e_{F_1},...,−e_{F_l}}
in the row-coordinate system of the matrix, of size exactly 2l+1. The sign structure of its columns is simple:
- a face row has its own auxiliary coefficient +1, original coefficients nonpositive (strictly negative exactly outside that face), and all other auxiliary coefficients zero;
- the last row is strictly negative except for the star label, where it is positive.
Therefore at +e_{F_j} the actual ball membership includes every label except auxiliary F_j. At +e_* it includes every label except the star. At −e_{F_j} it includes all auxiliary labels and exactly the original vertices F_j. These are exactly the maximal faces in (1) (the first l+1 omit a single auxiliary label and include all originals, the last l use the full auxiliary set and a maximal face of B). Hence the nerve on the finite stock Q equals the full continuous restricted nerve EXACTLY, not merely an approximation. Every one of these witnesses is a rational ordinary point and all strict/non-strict signs are explicit.

To obtain strict finite incidences, let beta be the minimum strictly positive number among 2b_i<u_i,p> over excluded pairs (p∈Q, ball label i). It is positive and rational. Increase each squared radius by any common rational mu∈(0,beta); every previously included pair then has power at most −mu<0 and every excluded pair retains power at least beta−mu>0. Because finitely many strict inequalities have positive margins, small perturbations of Q preserve all of them. If affine general position and general-position norm lifts are desired, choose distinct rational perturbed points in these open neighborhoods avoiding the finitely many zero affine determinants on k+1 labels and norm-lift determinants on k+2 labels. These are nonzero polynomials on the full coordinate product (standard simplices and one extra point off their circumsphere give nonzero examples), so their combined zero set has empty interior. Rational density yields simultaneous avoidance, preserving the actual incidence signs. This perturbation is off the original sphere if necessary; the exact continuous critical threshold theorem is retained separately for the unperturbed spherical construction.

## Explicit rational RP^2 control: 17 balls, 21 points, ambient R^11

Use vertices 1,...,6 and maximal triangles
 123,126,135,145,146,234,245,256,346,356.
Each edge occurs exactly twice and the link of each vertex is a cycle on five vertices (verified by the attached exact check). This is a connected closed surface with Euler characteristic 6−15+10=1, hence RP^2. Its integral homology can also be checked directly: use the spanning tree of edges from 1, with cycle-basis variables ij for 2<=i<j<=6. The five triangles containing 1 kill 23,26,35,45,46. The other five triangles give
 34=24, 25=24, 56=−25, 36=34, 56=36.
Thus all remaining basis elements reduce to 24 with precisely 2·24=0; H_1=Z/2, and the triangle-boundary matrix has full column rank over Q so H_2=0.

Here l=10,k=11,m=5. Choose a=1/2,eps=1/44. Each original vertex is absent from five maximal triangles, giving w_i=17/44. Scale the face equations by 17 and the star equation by 2. The integer columns are then:
- original i: row F has −1 if i∉F, otherwise 0; last row −1, with norm squared 6;
- auxiliary F: 17e_F−e_*, with norm squared 290;
- star: e_*, with norm squared 1.
Choose centers c_i=−u_i/20 and squared radii 1+||u_i||^2/400. All centers have norm less than 1 (largest squared norm 290/400). The finite unit stock has the ten +e_F, the ten −e_F and +e_*; no other points. By the theorem the nerve has H~_12=Z/2 and no other nonzero reduced integral homology, being homotopy equivalent to Σ^11 RP^2. The continuous sphere itself is S^10 with torsion-free homology. Its restricted critical ordinary nerve thus has an actual torsion mismatch. There is an exceptional center at 0 because the nonempty bad support subcomplex provides a positive dependence in a proper subspace, and no other center can be exceptional for a round sphere in its own ambient dimension.

An independent exact replay is attached as audit.js. It reconstructs all 17 integer columns, all 63 nonempty original supports, their positive dependence weights, and exact BigInt row-elimination ranks. It matches each support's rank defect to the number of containing maximal faces. It enumerates all 131072 label subsets and compares the full-rank positive dependence containment criterion, the simplicial formula (1), and the actual closed 21-point ball membership masks. It also verifies strict finite membership equivalence after adding mu=1/20 to every squared radius: power times 20 is 2<u_i,p>−1, never zero, and its absolute value is at least 1. The exact output is audit-result.json, including all column coordinates and all maximal masks. Results:
- 32 full-rank support masks, rank-defect histogram {0:32,1:10,2:15,5:6};
- 32 positively spanning label subsets, 131040 nonspanning subsets including the empty set;
- all 21 actual maximal masks distinct; 357 exact point-ball powers checked;
- all 6 vertex links length five and all 15 edges incidence two;
- 263320 counted exact dependence/rank/subset/incidence checks, plus link and edge guards.

This is a finite ordinary physical witness of stable homotopy universality and torsion, not an output of a symbolic unphysical oriented matroid. Its continuous version lies exactly at the larger center-dependent reach threshold, and its strict finite version uses slightly enlarged radii. The full general construction uses no numerical search.

No priority claim is made regarding general nerve realizability or oriented-matroid complexes. The explicit dimension, stock size, ordinary ball geometry and sharp-reach realization distinguish the statement here.
