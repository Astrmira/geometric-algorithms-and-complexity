# Three signed lower edges of one triangle forbid every interior label

This is an exact additional obstruction beyond positive-chord angular feasibility. Suppose a triangular global convex hull has three orientation-preserving observations, one with each CCW hull edge as its strictly positive-slope unique lower chord. Suppose every observation has distinct projections and imposes the negative-only cup restriction of at most one edge. Then the stock cannot contain **any strictly interior point**. Consequently it cannot be jointly anchor-free with prescribed full ordinary cup widths a_i>=2.

The observation directions with all three signed lower edges can occur geometrically: by signed-chord-directions-classification.md their triangle is necessarily acute. The new obstruction relies on actual C-only cups, not the chord condition by itself.

## 1. Interior points forbidden by the descending upper edge

Let the triangle vertices counterclockwise be A,B,C, and its strictly positive interior angles A0,B0,C0 in (0,pi/2), with opposite side lengths a=|BC|, b=|CA|, c=|AB|.

Consider the signed observation whose lower edge is A->B. Normalize by a Euclidean rotation so AB has original tangent angle zero and A is origin. Its projection direction alpha lies strictly between A0-pi/2 and 0: this is exactly the positive-chord interval from section 2 of the signed direction theorem for an acute triangle. In that observation A is global minimum of both projections, B is x-maximum, and C projects strictly between them in x. C is also strictly higher than B in y. Indeed the CCW direction of B->C is pi-B0, so its angle relative to the observation x-axis is pi-B0-alpha, in (0,pi) because alpha>A0-pi/2 and A0+B0=pi-C0>pi/2. Thus its y projection is positive, while its x projection is negative.

Write the triangle coordinates in this observation as

    A=(0,0), B=(U,W), C=(V,Z),

with 0<V<U and 0<W<Z. Every strict interior point p has a unique positive barycentric vector (lambda_A,lambda_B,lambda_C), summing to one. It has X(p)<U and Y(p)<Z by strict interiority. If it additionally has X(p)>V and Y(p)>W, then C,p,B are in increasing x order and strictly decreasing y order, so both of their consecutive edges are negative. Since p is strictly inside the triangle below its upper edge C,B, triangle C,p,B is a strict cup. This is precisely the forbidden C-only two-edge cup.

Therefore every actual interior label must satisfy at least one of the strict inequalities X(p)<V or Y(p)<W (ties excluded by the distinct projection premise). Barycentric substitution yields respectively

    lambda_B < r_A lambda_A,    r_A = V/(U-V),
    lambda_C < s_A lambda_A,    s_A = W/(Z-W).             (1)

This is a genuine necessary disjunction from an actual forbidden upper-edge triangle in the A->B observation.

## 2. Exact strict bounds on the two coefficients

In the original AB-aligned coordinates,

    U=c cos(alpha),          V=b cos(A0-alpha),
    W=-c sin(alpha),         Z=b sin(A0-alpha).

For alpha in (A0-pi/2,0), the ratio V/U is strictly increasing in alpha: it equals

    (b/c)(cos A0 + sin A0 tan(alpha)).

The function r=ratio/(1-ratio) is strictly increasing on (0,1), so its supremum is the limit at alpha=0, where V is the projection of AC onto AB and U-V that of CB onto AB. Consequently

    r_A < b cos A0 / (a cos B0).

Likewise W/Z increases strictly with -alpha=delta in (0,pi/2-A0), because sin(delta)/sin(A0+delta) has derivative sin(A0)/sin^2(A0+delta)>0. Thus s_A is maximized in the limiting observation alpha=A0-pi/2, whose positive y direction is along AC. The projections W and Z-W there are those of AB and BC onto AC, yielding

    s_A < c cos A0 / (a cos C0).

All denominators are positive since the triangle is acute, and the strictness comes from the open angle bounds. The same calculation cyclically in the B->C and C->A observations gives

    r_B < c cos B0/(b cos C0),    s_B < a cos B0/(b cos A0),
    r_C < a cos C0/(c cos A0),    s_C < b cos C0/(c cos B0).

The cyclic necessary disjunctions analogous to (1) are lambda_C<r_B lambda_B or lambda_A<s_B lambda_B, and lambda_A<r_C lambda_C or lambda_B<s_C lambda_C.

## 3. Positive-barycentric cycle contradiction

For any putative interior label, choose one actually satisfied inequality in each of the three disjunctions. Draw an arrow from each of A,B,C to its selected right-hand neighbor on the left side of the inequality. This three-vertex directed graph has outdegree one everywhere and no loops. It contains a directed cycle of length two or three.

The products of the limiting upper-bound constants along every possible cycle are exactly one: the length-two cycles correspond to r_A*s_B, r_B*s_C, r_C*s_A, and the two length-three cycles to r_A*r_B*r_C and s_A*s_B*s_C. In each of those expressions replace the factors by the explicit cosine/length upper bounds above; all lengths and cosines cancel. Because every actual coefficient is strictly smaller than its positive bound, its actual product along the selected cycle is strictly below one.

Multiplying the selected strict positive-barycentric inequalities around that cycle now yields

    product(lambda_A etc on cycle) < product(coefficients) * product(lambda_A etc),

impossible as the product of barycentric weights is positive and the coefficient product is less than one.

Thus every strictly interior point is ruled out. General position excludes any other nonvertex hull-boundary label. If the full stock is jointly anchor-free for full ordinary cups of width at least two, each observation's lower chord must contain the two extreme endpoints and have its third hull vertex strictly above the chord. The triangle alone is therefore a cap in each observation, and has no requisite endpoint cup at all. Hence such a jointly signed core cannot exist.

## Scope

The proof assumes actual signed single lower chords on all three distinct CCW edges of the same hull triangle, with the negative-only cup restriction in each of these observations. It permits arbitrary differing full ordinary cup budgets >=2 and arbitrary finite extra views. Multiple-view stocks with only one or two distinct signed hull edges are not ruled out by this theorem. In particular this is not a claim that every set of directions failing a two-interval angular pattern necessarily uses three edges in every possible hull, unless that further angle combinatorics is checked separately.

The result sharpens the earlier signed chord geometry by an actual internal-point obstruction rather than an interval-only count. No abstract order type, numerical search or additional unproved realizability assumption is used.

## Projection-tie strengthening

The proof above was stated with distinct x and y projections. It also works if only x projections are required distinct and horizontal edges are allowed (but C means strictly negative slope). In section 1, avoiding the strictly negative two-edge cup C,p,B then gives the slightly weaker disjunction X(p)<V or Y(p)<=W. Barycentric substitution gives lambda_B<r_A lambda_A or lambda_C<=s_A lambda_A, and cyclic analogues. The actual coefficient bounds in section 2 remain strictly below their endpoint-angle limiting values. In the cycle step, even if all selected inequalities are weak, multiplication gives product(lambda)<=product(actual coefficients)*product(lambda) with product(actual coefficients)<1 and positive barycentric weights. This remains a strict contradiction. Thus horizontal ties do not supply an interior point either.
