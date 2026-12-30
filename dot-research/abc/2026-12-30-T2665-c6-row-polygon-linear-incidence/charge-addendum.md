# Addendum: linear total incidence of nontriangular row faces

## Exact planar characterization

In the full four-dimensional row stock \(P(s,u)=(s,s^2,u,su)\), with pairwise distinct ordered \(s\), an affine line \(u=\alpha+\beta s\) containing at least three labels is a 2-face with precisely those labels if and only if the signs of
\[
                       u_i-\alpha-\beta s_i
\]
for the **other** labels, read by increasing \(s_i\), change at most once. For lines containing at least four labels this characterizes all nontriangular 2-faces.

For necessity, any exposing score of a face supported on a line with at least three labels vanishes on that line identically: substitution gives a polynomial of degree at most two in \(s\) with at least three distinct roots. Therefore the affine score on the row has the factorization
\[
            Q(s,u)=(u-\alpha-\beta s)(d+es).
\]
Its value on the other labels is strictly positive after choosing nonnegative orientation, so its nonzero multiplier \(d+es\) must have the same sign as the planar residual. Along ordered distinct \(s\), such a multiplier changes sign at most once. A nonzero multiplier is forced by the nonconstant exposing score. Since that score exposes exactly the face (take a normal in the relative interior of its normal cone), it is strictly positive at every outsider. Thus the multiplier cannot vanish at any outsider's \(s_i\). If the multiplier root coincides with a stock value, it must be the \(s_i\) of an on-line contact; its residual is zero and it may be assigned to either side of the cut without affecting either prefix or suffix support condition.

Conversely, for an outsider sign list with no change choose the multiplier as a constant of the appropriate sign. For one change choose an affine polynomial with a root strictly between the last outsider in the first sign block and the first outsider in the second sign block, with orientation chosen to match. The resulting \(Q\) is zero exactly on the line labels and strictly positive on every other row vertex. On that line the row coordinates are polynomials of degree at most two in \(s\), and at least three distinct \(s\) give affine dimension exactly two by their \((s,s^2)\) coordinates. Hence they are exactly the vertices of an exposed 2-face. This also proves the characterization for collinear triangular faces.

The previous proof shows every nontriangular face must be supported on such a line, with no exceptional labels.

## Linear incidence bound

Let \(\mathcal P\) be the set of all nontriangular 2-faces. Write \(k_L\) for the number of labels on their corresponding planar lines. Then
\[
              \sum_{L\in\mathcal P}(k_L-2)\le4(k-1),
 \qquad      \sum_{L\in\mathcal P}k_L\le8(k-1),
 \qquad      |\mathcal P|\le2(k-1).
\]
Here \(k\) is the total row size.

Indeed, for each qualifying line choose a cut between consecutive labels, possibly before all or after all labels, such that every outsider to the left lies on one fixed side of the line and every outsider to the right lies on the other side. Such a cut exists by the characterization; when all outsiders have the same sign use one empty side.

For each contact label in the left portion except its first contact there, charge the line once to that label's **prefix**. At the instant this label is the rightmost point of the prefix, the line supports the prefix and contains this point and some earlier contact. There are at most two possible lines through the rightmost prefix point that support the prefix and meet another prefix point: they have the minimum or maximum slope from it to an earlier point. Even in a collinear prefix this count holds. Thus over all qualifying lines each prefix label except the first has at most two charges.

Similarly charge each contact in the right portion except its last contact there to that label's **suffix**. A supporting line through the leftmost suffix point and some later contact again has one of two extremal slopes, so each suffix label except the last has at most two charges.

Every qualifying polygon line gets at least \(k_L-2\) charges because at most one contact is excluded from either portion. The total is at most \(4(k-1)\), proving the first bound. Since \(k_L\ge4\), we have \(k_L\le2(k_L-2)\) and \(k_L-2\ge2\). This gives the other two bounds.

## Consequence for triangular 2-faces

Each edge of a four-polytope has at least three incident 2-faces. The total incidence of the nontriangular 2-faces with edges is precisely \(\sum_L k_L\), because a convex polygon has the same number of edges and vertices. Thus
\[
             3T_2 \ge 3 f_1-8(k-1).
\]
Combining with the earlier independent bound gives
\[
        T_2\ge \max\{2 f_1/3,\ f_1-8(k-1)/3\}.
\]
In particular for nearly neighborly or otherwise quadratically dense tangent-lift rows, the triangular face count is at least the edge count minus only a linear term. All results are internal to the four-dimensional row geometry and do not assert global 5D facet incidence.

## Exact control

Run `python3 charge-check.py` (standard library) to repeat the coordinate stock from the previous geometric replay. It enumerates all actual facets, 2-faces and edges; separately enumerates all planar lines with at least four contacts and tests their ordered outsider sign changes. The inventories agree. Every charged prefix/suffix line is checked against exact rational extremal slopes; every per-label capacity and total incidence inequality is verified.
