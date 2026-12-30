# Three distinct tangencies constrain the center-envelope dimension

The earlier three-line tangent query theorem derives a one-dimensional center locus by quadratic distance equations. There is a more general and geometric explanation: a smooth family of spheres with a moving center has at most two distinct tangent-contact points when the center family has hypersurface dimension. This yields the same total-trace bound for arbitrary fixed bounded-format semialgebraic smooth supports, and explains exactly why the R⁴ traceless-lift counter-control can have a two-dimensional center family with arbitrarily many distinct contacts.

## 1. Precise theorem

Fix \(d\ge3\) and finitely many \(C^1\) semialgebraic submanifolds \(S_1,\ldots,S_g\subset\R^d\) of bounded format. Individual supports may have dimension zero (points), one (curves), or higher, may be unbounded, and need not be disjoint. One may equally use finitely many regular smooth strata of bounded-format semialgebraic sets, counting the strata as supports. A sphere of center c and radius b>0 is tangent at a regular contact \(p\in S_i\) when
\[
                      \|p-c\|=b,\qquad p-c\perp T_p S_i .
\tag{1}
\]
No nearest-point or empty-ball assumption is required. In particular a contact at a zero-dimensional stratum is just a sphere-through-point contact. If the same support has several distinct tangent contacts, it may appear several times in a chosen triple.

For every triple of fixed support indices (allowing repetition), let \(\mathcal Q\subset\R^d\times\R_{>0}\) consist of sphere parameters for which there exist **three pairwise distinct** contacts \(p_1,p_2,p_3\) on those respective supports satisfying (1). Then
\[
                                   \dim_{\mathbb R}\mathcal Q\le d-2 .
\tag{2}
\]
The dimension here is semialgebraic dimension. Distinctness of the contact points is essential; three supports tangent at one common physical point do not meet the hypothesis.

In R³, on any m arbitrary input sites (which need not lie on the supports), the total number of distinct traces of open or closed balls with such three contacts on any g supports is
\[
                                 O((m+1)(g+1)^3).
\tag{3}
\]
The constant depends only on the fixed bounded format of the supports, not the actual numerical coefficients, center/radius magnitudes or stock placement. The same bound applies to finite closed-ball traces viewed as true open-ball traces by sufficiently little inflation. As before, this latter inflation need not preserve the exact tangencies.

The hereditary total-trace bound (3) yields strong-net size \(O(R\min\{r,\ln(2+R),\ln(2+g)\})\) in R³ by the standard shallow-cell net theorem and ordinary VC/full-stock bounds (with constants depending on format). Also for distinct r-uniform traces their average incidence degree is \(O(r(g+1)^3)\), regardless of pair-codegree. This theorem concerns exact three distinct tangencies to specified regular supports; it does not remove the need for a quantitative argument when ordinary balls merely make narrow intersections or pass close to a sphere boundary.

## 2. Fixed center fibers have only finitely many tangent radii

The support tangent bundle is semialgebraic (e.g. use \(C^1\) semialgebraic charts, their semialgebraic derivatives, and semialgebraic projection). Tangency conditions (1), contact distinctness, and existential choice of contacts therefore define a semialgebraic parameter set \(\mathcal Q\) of bounded format by quantifier elimination in fixed dimensions. The radius and center are physical Euclidean quantities as specified.

For a fixed center c, every tangent squared radius on a support S is a critical value of the \(C^1\) function \(p\mapsto\|p-c\|^2\) on that submanifold. The semialgebraic critical set has only finitely many semialgebraically connected components. The distance function is constant on each such component: any two points in a connected semialgebraic component can be joined by a piecewise \(C^1\) semialgebraic path in it, and the derivative of the function along that path vanishes by criticality on the support. Equivalently, stratify the critical set into finitely many smooth connected cells and use its continuous defining function. Thus each fixed center has only finitely many possible critical squared distances on that support, including support components lying wholly on a sphere.

In particular the fiber of the center projection \(\mathcal Q\to\R^d\) is finite. The semialgebraic fiber-dimension theorem gives
\[
                             \dim\mathcal Q=\dim(\operatorname{proj}_c\mathcal Q).
\tag{4}
\]
No genericity assertion about the supports was needed. Bounded-format statements above follow from the usual fixed-dimension semialgebraic cell decomposition, quantifier elimination, finite connected component and piecewise-smooth selection theorems.

## 3. A hypersurface of sphere centers permits at most two distinct contacts

Assume for contradiction that the center projection in (4) has dimension k≥d−1. By semialgebraic selection and a \(C^1\) refinement into finitely many cells, there is a nonempty regular k-dimensional submanifold M of center coordinates such that the selected radius and three selected contacts
\[
                     b=b(c)>0,\qquad p_i=p_i(c)\in S_i
\]
are \(C^1\) in c on M, obey (1), and are pairwise distinct at every c in M. In detail, choose a semialgebraic witness tuple for every center in the projection of \(\mathcal Q\), with radius and distinct contacts. Partition the domain into cells where this selection is \(C^1\). At least one has the maximum dimension k. If the supports were decomposed into regular strata, use that stratum assignment on a further cell. No uniqueness of the chosen tangent point is presumed.

Fix one center c in M and any tangent vector \(v\in T_cM\). Differentiate the identity
\[
                                 \|p_i(c)-c\|^2=b(c)^2 .
\]
Since \(dp_i(v)\in T_{p_i}S_i\), its dot product with \(p_i-c\) vanishes by (1). Thus
\[
                                (p_i-c)\cdot v=-b\,db(v).
\tag{5}
\]
The right side is independent of i. Hence the orthogonal projections of all the vectors \(p_i-c\) onto \(T_cM\) are identical. Their differences lie in the orthogonal normal subspace \((T_cM)^\perp\), of dimension d−k≤1. They all belong to one affine line or one point. Their lengths from c are all exactly b>0, so an affine line can contain at most two such sphere points (and a point at most one). This contradicts the selected three pairwise distinct contacts. Therefore \(k\le d-2\); equation (4) proves (2).

This elementary envelope differential argument is dimension-specific in precisely the right way. For \(d=3\), a two-dimensional center family would leave at most one normal direction, so three distinct contacts force dimension at most one. For \(d=4\), a two-dimensional center family leaves a two-dimensional normal plane; it can intersect the sphere in an entire circle. The R⁴ traceless-lift carrier construction indeed fits this latter case: its center surface \(c(x,y)=(x,y,x^2-y^2,2xy)\) has rank-two derivatives, all the carrier tangencies have the projections specified by (5), and their affine normal plane cuts a circle of possible contacts.

## 4. From dimension one to total trace count in R³

In R³ the set \(\mathcal Q\) for a fixed triple has dimension at most one and bounded semialgebraic format. For each original site x the actual strict or non-strict ball test is the degree-two polynomial
\[
                           F_x(c,b)=\|x-c\|^2-b^2.
\]
A bounded-format one-dimensional semialgebraic set can be partitioned into a bounded number of point cells and one-dimensional arcs. On any such arc, the zero set of one bounded-degree polynomial either contains a subarc or consists of finitely many isolated points, with a bound on the number of components depending only on the format. This is a direct consequence of fixed-dimension semialgebraic decomposition after intersecting the arc with that polynomial's zero set. Mark the endpoints of its zero subarcs and the isolated zeros. For m polynomial tests there are only O(m) marked points along each arc; between marks all signs, including those tests identically zero there, are fixed by continuity. Together with the bounded point cells, the number of sign vectors is O(m+1), with uniform constants. One can use a single compatible initial cell decomposition of \(\mathcal Q\) in this argument; additional mark positions for individual tests are along those fixed arcs and do not require a high-dimensional arrangement.

Taking signs <0 gives actual open-ball traces; taking signs ≤0 gives closed-ball traces. A closed-ball trace on a finite stock is also realized by an open ball after a sufficiently small radius increase, since there are only finitely many strictly outside sites. The argument is hereditary under site deletion. Sum over the at most \(g^3\) selected triples, including repetition if applicable, to obtain (3).

## 5. Curved-support sharpness of the center dimension in R³

The dimension-one center bound is attained even for genuinely curved regular supports and a *fixed* sphere radius. Let
\[
         c(t)=(t-t^3/3,t^2,0),\qquad |t|\le1/4 ,
\]
with derivative \(w(t)=(1-t^2,2t,0)\) of length \(1+t^2\). The rational planar unit normal is
\[
                  n(t)=\frac{(-2t,1-t^2,0)}{1+t^2},
\]
and let \(e=(0,0,1)\). Both are unit and perpendicular to w(t), and to each other. Take distinct unit normal combinations \(N_1=e\), \(N_2=-e\), \(N_3=n(t)\), \(N_4=3n(t)/5+4e/5\). At fixed radius \(b=1/10\), define four rational smooth support curves
\[
                                p_i(t)=c(t)+bN_i(t).
\]
Their derivatives are \(w+b N_i'\), and \(N_i\cdot w=N_i\cdot N_i'=0\). They are regular on the stated interval: \(\|w\|\ge1\) and \(\|N_i'\|\le 2/(1+t^2)\le2\), so \(\|w+bN_i'\|\ge4/5\). The normal combinations are distinct at every t. Consequently the sphere \(S(c(t),b)\) has four distinct exact tangent contacts on these specified bounded-degree rational curves. This gives a genuine one-dimensional center family even for fixed-radius balls. The theorem does not require that these spheres avoid other support points or the rest of the curves.

The earlier two-skew-line control also attains a two-dimensional family when only two contacts are required: for lines \(L_1=\{(a,0,0)\}\), \(L_2=\{(0,b,d)\}\), d≠0, the centers \((a,b,(a^2-b^2+d^2)/(2d))\) and corresponding tangent radii give the two distinct contacts for all real a,b. Thus it is precisely the third distinct contact and the normal-space dimension, not a failure of smooth center motion, that supplies (2).
