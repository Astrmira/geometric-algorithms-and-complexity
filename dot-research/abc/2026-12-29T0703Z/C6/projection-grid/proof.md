# Dropping the square coordinate in the line-grid lift leaves a large independent set

This concerns a particular four-dimensional projection route from the monograph's five-dimensional line-grid construction (Chapters 13–14). The existing conic projection obstruction in 14-projection.tex counts only retained rich original lines. Here we control **every facet**, including those not on prescribed lines and those with just four contacts. The result is for the stated full rectangular grid and projection; arbitrary projections, subsets and perturbations are not covered.

Let q≥4, M≥4, choose 0<x₁<⋯<x_q, set u_i=√x_i, and use every label (i,j), 1≤i≤q, 1≤j≤M, at
\[
           v_{ij}=(x_i,Y_{ij},x_iY_{ij},Y_{ij}^2),\qquad
                    Y_{ij}=j+\lambda u_i .
\]
This is the fixed projection discarding x² from the five-coordinate square-root lift (x,x²,Y,xY,Y²). For every sufficiently small λ>0 their convex hull Q_λ is a 4-polytope with all qM displayed points as vertices, and
\[
 \alpha(Q_\lambda)\ge(q-2)\Big\lceil\frac{M-2}{2}\Big\rceil
   +\Big\lceil\frac{q-2}{2}\Big\rceil\Big\lfloor\frac{M-2}{2}\Big\rfloor .
\]
In particular for growing q,M the independent ratio is at least 3/4−o(1), so its transversal ratio is at most 1/4+o(1). This is a restriction on this dimension-reduction attempt, not a universal four-dimensional inequality. The projected polytopes are not asserted inscribed.

## Each row is an actual facet and every label a vertex

The affine functional F_j=(Y−j)²−λ²x vanishes throughout row j. At v_{il} with l≠j it equals (l−j)²+2λ(l−j)u_i, strictly positive when 2λu_q<1. On row j the homogeneous feature columns span 1,u,u²,u³: use Y=j+λu and xY=j u²+λu³. Since q≥4 the row has affine dimension three, and the presence of another row shows full ambient dimension four. Its points in turn are all vertices, for the strictly exposing functional x−2u_i(Y−j)/λ+u_i²=(u−u_i)² on that row. Thus all points are vertices of Q_λ and every row is a facet.

## At most two consecutive rows on an entirely interior face

Call an index interior when 1<i<q and 1<j<M. We claim that, for all sufficiently small positive λ, a face containing any two interior labels from distinct rows can use only a consecutive pair of rows **among its interior labels**.

Otherwise for a sequence λ→0 there is a supporting affine functional
\[
                    F=e+a x+bY+c xY+dY^2
\]
nonnegative at every label and zero at two fixed interior labels (pass to a subsequence) with row indices j,l differing by at least two. Normalize (e,a,b,c,d) to norm one and take a convergent subsequence. At λ=0 the limiting functional is nonnegative on the full grid. On row j it is affine in x and vanishes at an interior x, so the entire affine function on this row is zero. Thus a+cj=0 and e+bj+dj²=0; similarly for row l. We obtain a=c=0 and a nonzero quadratic in j vanishing at two nonconsecutive interior indices and nonnegative at every integer row index from 1 to M. It cannot have negative leading coefficient because both roots are interior and some tested row is outside them; nor can it be linear with two roots. Positive leading coefficient is impossible because an integer between the two roots gives strict negativity. Contradiction. Normalization prevents the zero polynomial. Notice both row indices must be interior: the two extreme rows could indeed be roots of a concave nonnegative quadratic on all tested rows.

## A row contributes at most two consecutive interior contacts

For λ>0 restrict any support F to one row j and substitute x=u²,Y=j+λu. This is a polynomial of degree at most three in u. If it vanishes identically, the whole row belongs to the face. Otherwise suppose the support has no zero at either end label of the row. It is nonnegative at all sorted u_i and strictly positive at both ends. It has at most two distinct zeros among them: three distinct interior zeros would exhaust degree three, forcing opposite signs on the two outer samples. If two distinct zeros are nonconsecutive in the row, a positive sample between them and the two positive outer samples force each of the two isolated zeros to cost at least two roots counted with multiplicity in the respective sign-positive interval. These intervals have disjoint interiors, requiring degree at least four. Thus two interior contacts must be adjacent indices.

## An independent set of asymptotic density 3/4

Discard both extreme x indices and both extreme y indices. Among the M−2 interior rows, take alternately all q−2 interior x indices, and only alternating interior x indices (ceil((q−2)/2) choices), starting with a full interior row. Let S be this collection. It cannot contain a full horizontal row facet, since the two end labels are omitted in every row. If some facet had its entire vertex set in S, its supports could use at most two consecutive interior rows by the limiting claim, and at most two contacts per row by the degree-three argument. If two rows are involved, one is an alternating row, on which two adjacent contacts cannot both belong to S. Thus it would have at most three vertices, impossible for a dimension-three facet. This proves the independent-set bound.

The same argument handles any exposed sets that are degenerate or involve many label ties; there is no genericity assumption on the support. It does not extend directly to arbitrary extra perturbations that split an entire horizontal row facet into tetrahedra.

## Explicit small rational parameter for integer square x coordinates

Take x_i=i². Put K=(1+q+M)^4, B=120 K^5 and D=4B. Each homogeneous feature entry 1,x,Y,xY,Y² is a polynomial in λ with integer coefficients and coefficient absolute-sum at most K. Thus the absolute-sum of coefficients of any square minor of the full feature matrix is at most B (including minors of size up to five). For 0<λ≤1/D, every nonzero minor polynomial has constant sign, equal to its lowest-degree nonzero term: this term has integer coefficient of magnitude at least one after its power of λ is factored, whereas higher terms have summed magnitude at most Bλ≤1/4. Identically zero minors remain zero. Therefore the ordered signed determinants and the independence of four-point sets are fixed for this whole interval.

For completeness this suffices to make the facet lists constant: each facet has four affinely independent contacts. For each independent quadruple, the signs of the five-row determinants for adding each possible label determine whether all other points lie on one side and which are coplanar. These signs decide every supporting facet, including the degenerate ones with many contacts. The earlier qualitative limiting result therefore holds throughout (0,1/D], and 2u_q/D<1 is automatic. This gives an explicit rational full-grid family with O(log(q+M)) bit length per coordinate.

The independent exact replay enumerates all supporting quadruples and deduplicated facets using homogeneous integer minors, proves the full row facets and membership of every label, checks the claimed interior face restrictions on each facet, and verifies that no facet is fully contained in S. The density 3/4 result is analytic and does not depend on the number of finite cases tested.