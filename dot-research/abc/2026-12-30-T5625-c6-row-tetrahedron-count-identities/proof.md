# A long polygon row with few outsiders necessarily has many tetrahedral facets

## Theorem

Let the full four-dimensional tangent row be

    P=conv{(s_i,s_i^2,u_i,s_i u_i)},

with distinct real s_i. Suppose an actual two-face G consists of m>=4 row vertices (the nontriangular polygon case), and let l be the number of other row labels. Then the number T of actual tetrahedral three-facets of P satisfies

    T >= max(0, m-2 binom(l,3)).                         (1)

In particular a row comprising a long polygon and only a fixed number, or o(m^(1/3)), of off-polygon labels cannot eliminate its tetrahedral facets. The case l=2 is exact: row P is the join of its two-dimensional base polygon and the segment joining its two outsiders, a full four-polytope, and has exactly m tetrahedral facets.

This is a quantitative obstruction for the long-polygon repair architecture. It is not a claim that every row has a tetrahedral facet regardless of its polygon sizes, nor that its tetrahedral facets necessarily extend to simplex facets of the full 5D polytope.

## 1. Reduce the base polygon to u=0

By the existing nontriangular row two-face classification, the G labels are precisely the stock labels on an affine line u=alpha+beta s in the (s,u) plane. One can also prove the fact directly: two independent exposing scores A_j(s)+D_j(s)u vanish at at least four distinct parameters; their degree-at-most-three eliminant A_1D_2-A_2D_1 vanishes identically. The two nonzero D's are independent and coprime, hence A_j=D_j times the same affine polynomial. Both scores vanish exactly on the corresponding affine line, giving the complete G stock. (If one D were identically zero or two were proportional the scores would be identically zero or dependent, impossible.)

Apply the affine invertible coordinate change

    u'=u-alpha-beta s,   (su)'=su-alpha s-beta s^2.

Then all G labels have u'=0, all other labels have u'!=0, and the actual polygon projects onto the parabolic arc (s,s^2), with its vertices in increasing-s cyclic order.

## 2. Each triple of outsiders can spoil at most two polygon edges

Take a boundary edge of G with parameters a,b (consecutive ascending s values or the closing edge between the extremes). Consider any proper three-facet F of P containing that edge but NOT containing all of G. An affine exposing score is

    Q(s,u)=A(s)+D(s)u,  deg A<=2, deg D<=1.

Restricting to u=0 gives A(a)=A(b)=0. A is not identically zero, since otherwise F would contain all G. Thus we may write its quadratic part as a nonzero scalar times

    A_e(s)=(s-a)(s-b)=s^2-Ss+P0,
    S=a+b, P0=ab.

If F contains three distinct outsider parameters x,y,z, with their respective nonzero u values, the three numbers A_e(x)/u_x,A_e(y)/u_y,A_e(z)/u_z must agree with one affine polynomial in their s parameters, by Q=0 and the affine D. Equivalently their second divided difference vanishes:

    L_2 - S L_1 + P0 L_0 =0,
    L_j=sum_{r in {x,y,z}} r^j / [u_r prod_{r'!=r}(r-r')], j=0,1,2.

The three L's do not vanish simultaneously: the three-by-three Vandermonde matrix is invertible and all three weights 1/[u_r prod(r-r')] are nonzero. Thus this is either empty or a proper straight line in the (S,P0) plane, for every fixed outsider triple.

**Edge-pair lemma.** Let a_1<...<a_m be arbitrary distinct real parameters. The m points (a_i+a_{i+1},a_i a_{i+1}) for i=1..m-1 and (a_1+a_m,a_1a_m) (closing edge) meet any straight line in at most two points.

A vertical line hits at most one ordinary neighboring pair because their sums strictly increase, and at most the one closing edge. A nonvertical line P0=mu S+nu yields

    (a-mu)(b-mu)=mu^2+nu.

If this value is negative, at most one ordinary consecutive pair straddles mu and there is at most the closing pair. If zero, the two parameters must include mu, and at most two polygon edges contain a given vertex. If positive, products of consecutive pairs both strictly below mu decrease strictly as the pair moves to the right, while products both strictly above mu increase strictly. Hence one ordinary pair at most on either side. If mu lies inside the parameter range, the closing pair has nonpositive product and cannot give another positive solution. If mu lies outside the range all pairs lie on only one side, giving at most one ordinary pair plus the closing pair. This proves the lemma, including endpoint equalities.

Therefore any particular outsider triple can belong to a three-facet along at most two of G's boundary edges, provided that facet does not contain all G. Summing over all outsider triples, the number of polygon edges having ANY such three-facet with at least three outsiders is at most 2 binom(l,3).

## 3. Unspoiled edges give distinct tetrahedra

For every boundary edge e of a two-face G of a full four-polytope, there exists a three-facet containing e but not G. To see this via the face figure: the figure of e is a two-dimensional polygon; G corresponds to one vertex in it, and three-facets containing e correspond to its edges. A polygon has at least three edges, only two of which touch that vertex. The remaining edge(s) correspond to the desired facets.

Any such facet meets G in exactly the edge e, because the intersection is a face of the polygon, contains e, and is not the whole polygon. It has dimension three and hence at least four vertices, so must contain at least two outsiders. If e is not in the set of at most 2 binom(l,3) spoiled edges, it cannot contain three outsiders in any such facet; hence it has exactly two outsiders, four total vertices, and is an actual tetrahedral facet. Distinct unspoiled base edges lead to distinct tetrahedra, as each of these facets meets G in precisely its own edge. This proves (1).

When l=2 and the full row has dimension four, the span of the base polygon (dimension two) and the two outsider points (segment) must generate affine dimension four, so their hull is the affine join. Its facet list consists of the base polygon joined to either outsider endpoint and each base edge joined to the outsider segment. Exactly the latter m facets are tetrahedra, proving sharpness for l=2.

## 4. Physical replay

Run check.py. For a collection of exact actual rational stocks containing an exposed long u=0 polygon and two to five off-line points, the checker independently enumerates all actual row facets using homogeneous integer cofactors, finds the base polygon's boundary edges, calculates all spoiled edges from real facet contact sets, and verifies that every remaining edge has an actual tetrahedral facet meeting the base exactly in that edge. It also directly enumerates every outsider triple consistency equation and counts its intersections among the physical polygon edge-pair points, always at most two. Several outsider stocks are intentionally chosen on an exact quadratic/rational chart through a designated base edge to create genuine non-simplex spoiling facets; generic controls are also used.
