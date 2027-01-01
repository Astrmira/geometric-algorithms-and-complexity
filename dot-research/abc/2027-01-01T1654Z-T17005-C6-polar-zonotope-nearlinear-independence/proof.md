# A near-linear facet-independent set in every four-dimensional polar zonotope

## Theorem (restricted architecture, all real degeneracies allowed)

Let Z be any full-dimensional centrally symmetric zonotope in R^4 with its center translated to zero. Write P=Z^polar, let N be its number of vertices, and let alpha(P) be the maximum number of vertices containing no entire facet. There is an absolute c>0 such that

  alpha(P) >= c N/log(2+N).

This holds even for nonsimplicial P, and the forbidden sets are complete actual facet vertex sets, not all tetrahedra lying in a facet. In particular a family of simplicial polar zonotopes cannot realize the power-saving alpha(P)=O(N^(1-delta)) of the general C6 question for fixed delta>0. It is not a bound for all four-polytopes or all centrally symmetric polytopes.

There is also a linear lower bound whenever the distinct generator directions in RP^3 have no line containing kappa times their number, for a sufficiently small absolute kappa. The proof treats all sizes of proper flats; no general-position assumption is used.

## 1. Arrangement correspondence

Combine parallel generators and rescale any positive lengths into their normal vectors. Let g_1,...,g_n be nonzero pairwise nonparallel generators spanning R^4; their perpendicular hyperplanes form an essential central arrangement A. Its cones form the normal fan of the Minkowski sum Z=sum_i[-g_i,g_i]. Indeed h_Z(x)=sum_i|g_i.x|; on each full-dimensional chamber cone C this is a single linear form z_C.x, and crossing a chamber wall changes its gradient by a nonzero generator. The facet in P corresponding to C is C intersect {h_Z(x)=1}. Its vertices are exactly the extreme rays of C intersect this hyperplane. Every ray of the fan is an extreme ray of a chamber, and each full chamber is pointed and has at least four spanning extreme rays. Thus N counts *oriented* rays of A, with each projective ray counted twice. It suffices to select many oriented rays containing no entire chamber.

A ray direction is uniquely the orthogonal complement of a rank-three subspace spanned by generator directions. In RP^3 terminology, the projective rays are in bijection with spanned projective planes. An affine chart containing the entire finite generator set always exists, so incidence estimates for ordinary affine points apply to this projective stock.

Two classical inputs:
- Jozsef Beck, "On the lattice property of the plane and some problems of Dirac, Motzkin and Erdos in combinatorial geometry," Combinatorica 3 (1983), 281–297, DOI https://doi.org/10.1007/BF02579184 . For k=1,2 there are constants a_k,b_k>0 so that n points have either a k-flat containing at least a_k n points, or at least b_k n^(k+1) spanned k-flats. This precise statement is also reproduced as Theorem 5 of "Two theorems on point-flat incidences", Comput. Geom. 101681, https://www.sciencedirect.com/science/article/pii/S0925772120300754 .
- Boris Aronov, Jiri Matousek, Micha Sharir, "On the sum of squares of cell complexities in hyperplane arrangements," JCTA 65 (1994), 311–321, DOI https://doi.org/10.1016/0097-3165(94)90027-2 , https://www.sciencedirect.com/science/article/pii/0097316594900272 . In a real planar arrangement of m lines, the sum of squared numbers of all boundary faces of its full cells is O(m^2), without general-position assumption.

Choose fixed a_2, and 0<kappa<a_1 a_2/2. Constants below depend only on these absolute choices and the dimension.

## 2. No rich plane: bounded mean ray multiplicity

Suppose no generator plane contains a_2 n directions. Beck's k=2 result gives N>=2 b_2 n^3. A hyperplane H of A carries an induced central arrangement of at most n-1 distinct planes in its three-dimensional space. Every original arrangement ray on H is the intersection in H of two linearly independent such plane restrictions. Thus H contains O(n^2) oriented rays. With m_r = number of original hyperplanes containing the oriented ray r,

  sum_r m_r = O(n^3) = O(N).

At least N/2 rays have multiplicity bounded by an absolute constant M. Near any such oriented ray r, signs of hyperplanes not containing r are fixed. Signs of the m_r hyperplanes containing r are exactly the sectors of their rank-three central arrangement on R^4/span(r). Its full chamber count is at most m_r^2-m_r+2. This classical elementary bound follows by inserting one plane at a time: its intersection with i existing planes comprises at most i distinct lines through the origin, creating at most 2i new regions. Hence a low-multiplicity ray is incident to at most an absolute C chambers.

There are at most CN/4 chambers whose entire ray sets consist of low-multiplicity rays. In each of these designate four distinct rays; choose all low-multiplicity rays independently with a sufficiently small fixed probability p>0, and delete one whenever a designated four-set was fully chosen. The expectation of the remaining size is at least pN/2 - p^4 CN/4 >= c_0 N. Any other chamber already has a ray not selected. This is a bona fide linear independent set against even nonsimplicial facet vertex sets.

## 3. A rich plane but no rich line

Suppose there is a projective plane E with m>=a_2 n generator directions, and no projective line anywhere with kappa n directions. E has rank three: otherwise a single line contains all its generator directions. Write k=n-m; essentiality gives k>=1 and k<=((1-a_2)/a_2)m.

After an invertible linear change of dual coordinates, write the E generators as (v_i,0) (i=1,...,m) and every other generator as (p_j,1) (j=1,...,k), with distinct p_j in R^3. In the primal coordinates (x,t), the first m hyperplanes are pulled back from v_i.x=0 on R^3. Their common kernel U is the t-axis. Let Q be this rank-three quotient arrangement. Each projective ray of Q corresponds bijectively to a line spanned by two generators in the projective plane E. The no-rich-line hypothesis and choice of kappa give no more than kappa n <= (kappa/a_2)m < a_1 m directions on any such line. Consequently by planar Beck, the number q of projective rays of Q satisfies

  b_1 m^2 <= q <= binom(m,2).

Call an original oriented ray of type 2 if it is not on U and lies on at least two hyperplanes of the E family. For each nonzero oriented quotient ray x, the full type-2 fiber over its direction consists exactly of

  (x,-p_j.x), with t-values deduplicated.

In fact two independent E equations force x to lie on a quotient ray; to have original rank three, at least one other equation must be present, fixing t. Conversely every such choice imposes three independent equations: two on x and one nonzero coefficient of t. Distinct oriented quotient rays have disjoint fibers. Let K_x be the number of different t-values, 1<=K_x<=k, same for the antipodal quotient ray.

For each unordered off-plane pair p_i,p_j, equal t-values occur precisely on quotient directions orthogonal to p_i-p_j. Dually, their corresponding spanning lines of E must contain the fixed projective point [p_i-p_j] of E. There are at most m distinct such lines: each contains a generator other than the fixed point, and distinct lines through it share no such generator. If C_x counts colliding unordered pairs for each projective quotient ray, then

  sum_x C_x <= m binom(k,2).

The multiplicities of the projection's distinct t-values have total k and sum of squares k+2 C_x. Cauchy–Schwarz gives K_x >= k^2/(k+2 C_x). Applying Cauchy–Schwarz a second time (equivalently Jensen) gives

  sum_x K_x >= q*k^2/(k+2*sum_x C_x/q) >= c_1 q k,

since q>=b_1 m^2 and k=O(m). The type-2 fibers therefore contain Theta(m^2 k) oriented original rays. All others number at most 2+2m binom(k,2)+2binom(k,3): on U there are at most two; with E rank at most one, every ray must use an independent triple with at most one E generator. As k=O(m) and m>=3, this shows

  N=Theta(m^2 k).

It remains to select a constant proportion of the type-2 weights while avoiding entire full chambers. On the unit sphere of the quotient arrangement let p_C be the vertex count of a spherical chamber C. The AMS planar cell-square theorem implies

  sum_C p_C^2 = O(m^2).

For completeness, choose a dehomogenizing projective line avoiding all quotient vertices. The projective polygon corresponding to a pair of antipodal chamber cones has a convex lift; cutting it by this line yields at most two affine regions. Each original quotient vertex belongs to the boundary of one of these regions, with no original vertex on the cutting line. Thus its squared vertex count is bounded by twice the sum of squared complexities of the corresponding affine cells, using (a+b)^2<=2(a^2+b^2). The antipodal spherical pair adds another factor of two. Distinct projective chambers produce distinct affine regions. This establishes the bound with degeneracies.

Choose a sufficiently large absolute D. Remove any quotient ray incident to a chamber having more than D vertices. The removed count is at most sum_{p_C>D}p_C <= (1/D) sum p_C^2=O(m^2/D); their total fiber weight is O(m^2 k/D). For D large enough, at least half of the original type-2 weight remains. Every large chamber has lost every boundary vertex. In each chamber of at most D vertices, forbid every triple of remaining vertices. There are at most

  sum_{p_C<=D} binom(p_C,3) <= O(D) sum_C p_C^2 = O_D(m^2)

such triples, with repetitions harmless. Select each remaining quotient ray independently with probability p, then for every fully chosen forbidden triple delete one of its vertices. Fiber weights are at most k and their total remaining weight is at least c_2 m^2 k, so expected retained weight is at least

  p c_2 m^2 k - p^3 O_D(m^2) k >= c_3 m^2 k

for sufficiently small constant p. There exists a weighted selection of this size, containing at most two quotient rays in each spherical chamber.

Select the entire type-2 fiber over each retained oriented quotient ray. If an original chamber C had all its extreme rays selected, the projection of C would lie in one closed quotient chamber because it has fixed signs for the E hyperplanes. A quotient arrangement ray lying in this closure is an extreme ray of that cone: the arrangement fan is face-to-face. Consequently at most two quotient directions occur among the alleged selected extreme rays of C. Their span in the quotient has dimension at most two. Lifting and including the one-dimensional kernel gives dimension at most three, contradicting full-dimensionality. This yields another linear independent set, now in the rich-plane/no-rich-line regime.

Together sections 2 and 3 prove the claimed linear theorem in the absence of a sufficiently rich line.

## 4. Rich-line peeling with exact chamber inheritance

Suppose the generator directions contain a projective line L with at least kappa n points. Their hyperplanes form a pencil through a fixed two-dimensional subspace U. Modulo U, this pencil is a two-dimensional central line arrangement. Its hyperplanes, modulo antipodes, occur in a cyclic order. Properly 3-color this cyclic adjacency graph (when it has two vertices, the graph is a single edge). For any assigned set B of original arrangement rays lying on at least one pencil member, each ray not on U belongs to exactly one member. Choose a color class maximizing total number of assigned rays on its members, and also select every assigned ray lying on U. The selection has size at least |B|/3.

In any full arrangement chamber, its projection into R^4/U is contained in a sector wedge between two consecutive pencil hyperplanes. A ray of B in its closure can project only onto these boundary lines or to zero. The two lines have distinct colors; hence if all chamber extreme rays were selected, their projections would span at most one dimension. Together with U this could span at most three dimensions. Thus the selection is independent.

Now iteratively remove all hyperplanes of a kappa-rich line while the remaining arrangement is essential; stop if either rank drops below four or no rich line remains. At every removal assign to that stage all as-yet unassigned original rays lying on any removed hyperplane. Write B_1,...,B_s for these disjoint ray sets. Any as-yet unassigned original ray is still a ray of the current essential arrangement: its original rank-three defining hyperplanes all remain. Each stage's chosen color class is therefore independent in the current arrangement.

The following subtle inheritance fact guarantees independence in the ORIGINAL arrangement. If every extreme ray of an original chamber avoids all previously removed hyperplanes, then no previously removed hyperplane contains a facet of that chamber. Every facet contains extreme rays, because the chamber is a pointed polyhedral cone. All its facet-defining supporting halfspaces are therefore still present. Their intersection equals the original chamber. The current chamber containing this original chamber is the intersection of the remaining sign halfspaces; since those include all its original facet supports, the current chamber equals the original one. It follows that a hypothetical original chamber wholly within a selection from B_i would be the same chamber of the current arrangement, contradiction.

Each nonterminal removal reduces the generator count by a factor at most (1-kappa). There are s=O(log(2+n)) removal stages. If rank drops below four, at most two original rays remain unassigned: their rank-three defining normals would have to be in the remaining set, whose rank is at most three. If the rank remains four, the final arrangement has no rich line; write B=sum |B_i| for all assigned rays and N_f for final ray count. Every surviving unassigned ray exists in the final arrangement, so N_f>=N-B. The final arrangement's ray set is a subset of the original one (any independent triple of remaining hyperplanes is also an original triple). Apply the section 2–3 linear theorem to this final arrangement, with absolute constant c_f>0, and discard any assigned rays. This leaves at least c_f(N-B)-B selected rays; by the inheritance fact this is independent in the original arrangement.

If B<=c_f N/(2(c_f+1)), the latter lower bound is c_f N/2. In the other case some B_i has size at least Omega(N/log(2+n)), and its independent color class has a third of that size. The rank-loss stopping case satisfies the same conclusion (small finite N absorbed into the absolute constant).

Finally n<=binom(N,3). Each hyperplane H of the original arrangement is spanned by three linearly independent arrangement rays: its induced arrangement is essential in H, because a vector in the common kernel of the restricted original normals and H would belong to the original common kernel {0}. A full chamber of this induced arrangement is pointed in H and contains three independent extreme rays, each an original arrangement ray. Three independent oriented rays determine at most one hyperplane. Hence log(2+n)=O(log(2+N)). This proves the theorem.

## 5. Independent finite controls and scope

Run node check.js; compare its JSON stdout against control.json. It uses exact integer determinants to enumerate all projective rays and then both orientations. For every possible chamber sign mask, the complete list of compatible rays is computed; the sign mask is realized by a full chamber precisely when every hyperplane has a compatible ray with that sign strictly nonzero. Necessity follows because the cone's extreme rays generate it, and sufficiency follows by summing all compatible rays (all row signs weakly consistent and each strict somewhere). Thus chamber vertex sets are exhaustive, including nongeneric incidences. Tested generic moment generators, genuine rich planes with collisions, and rich pencils with both essential residual and rank-lost residual. All selected sets independently exclude every entire actual polar facet, and surviving original chambers match the exact remaining arrangement ray lists where applicable.

The finite controls test the geometry, fibers and inheritance, not the asymptotic constants of Beck/AMS. The novelty claimed here is the combination into the scoped near-linear facet independence theorem; no claim that either incidence theorem, the elementary pencil coloring, or the arrangement correspondence is new. The general C6 power-saving construction remains open.

