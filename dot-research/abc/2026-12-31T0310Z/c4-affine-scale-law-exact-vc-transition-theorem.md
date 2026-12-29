# Exact primal VC dimension transition for the physical affine one-scale ellipse law

For fixed real lambda,c let the allowed physical queries be all translations of ellipses with semiaxes
    a_s=exp((1+lambda)s+c), b_s=exp((lambda-1)s+c).
Fix either ordinary open or ordinary closed queries throughout. Let S denote the allowed parameter set.

**Theorem.** If S contains a nonempty open interval, however narrow, the exact primal VC dimension is
    4 if |lambda|<3,
    3 if |lambda|>=3.
The lower witnesses realize every required trace strictly, and therefore work under both boundary conventions. The upper bounds hold even for arbitrary (possibly finite/disconnected) nonempty S. For the inner-slope lower it suffices that S contain an open neighborhood of one parameter and any one additional distinct parameter. No independent common scaling of each query, no rotations, and no free variable fourth physical parameter are used.

This gives a precise finite combinatorial phase transition at the same two slopes at which the original C4 affine-law pseudodisk/net transition occurs. It does not give the unresolved sharp primal epsilon-net asymptotic for |lambda|<3, |lambda|!=1.

## 1. Universal upper bound four

Let r=b_s^2/a_s^2=exp(-4s), p=(1-lambda)/2, A=exp(2c). The normalized residual of an actual ellipse at center (h,v) is
    r(x-h)^2+(y-v)^2-A r^p
      =r x^2+y^2+C x+D y+E
with C=-2rh, D=-2v, E=C^2/(4r)+D^2/4-A r^p.

For the upper bound relax r,C,D,E to four independent real variables. Every stock point defines one affine hyperplane in R^4, with the corresponding residual affine in these four variables. For n=5 affine hyperplanes, the number of full-dimensional sign patterns is at most sum_{i=0}^4 binom(5,i)=31<32 by the usual recurrence for regions of real hyperplane arrangements. Boundary patterns cannot increase the number for either chosen ordinary convention: any actual closed-ellipse trace changes into the same strict sign vector after decreasing the relaxed E slightly, while any actual open trace does so after increasing E slightly. Finite strict margins on the originally opposite signs persist. Therefore no five-point stock is shattered, even when all physical semiaxes are free.

## 2. The geometric obstruction at and beyond the two outer slopes

For any noncollinear stock triangle T of area Delta, the set of r for which an actual translated ellipse passes through all three vertices satisfies the exact circumradius equation
    product_edges (r dx^2+dy^2) = 16 A Delta^2 r^(p+1).             (1)
Indeed transform horizontally by sqrt(r); the transformed triangle has area sqrt(r) Delta and circumradius squared equal to the left side divided by 16 r Delta^2. The permitted transformed circle has squared radius A r^p.

The polynomial product has positive coefficients at at least two distinct powers between zero and three. This follows because a noncollinear triangle has at least one mixed horizontal/vertical edge, and nonnegative coefficient products cannot cancel. If p+1<=0 or p+1>=3, the quotient of this polynomial by r^(p+1) is strictly monotone on r>0: all terms have exponents of one weak sign and at least one is nonzero. Hence (1) can have at most one positive solution. Exactly these cases correspond to |lambda|>=3. Three distinct collinear points cannot lie on any ellipse boundary. It follows that two actual distinct ellipses with different r have at most two common boundary points. At the same r, transforming both to congruent circles gives the same assertion. The only coincident boundaries are identical queries.

Suppose four distinct points were shattered. Since ellipses are convex, none can lie in the convex hull of the other three; hence they form a strict convex quadrilateral in cyclic order q1,q2,q3,q4. The two alternating subsets would be witnessed by one ellipse E containing precisely q1,q3 and another F containing precisely q2,q4 from this stock. The diagonal intersection o belongs to the interior of both ellipses, by strict convexity of each even if its two included endpoints are on the boundary. Their positive boundary radial distances measured from o vary continuously with direction. Along the rays to q1,q3, E's radial distance is strictly greater than F's; along the rays to q2,q4 the inequality is strictly reversed. The comparisons are strict for BOTH conventions, since one included point and one excluded point in that direction compare with one strict and one weak inequality. The four rays occur in alternating cyclic order, so there are at least four distinct intervening radial directions of equality by continuity. Each gives a distinct common boundary point. This contradicts the two-intersection property. Thus VC dimension is at most three for the outer slopes, without any generic-position or strictification assumption on actual queries.

## 3. Three-point strict lower at any fixed scale

Choose any permitted scale and diagonally normalize its shape to the unit disk. For a sufficiently small triangle, all eight stock subsets are obtained by translating the unit circle. One explicit rational example is the three sites (0,0),(d,0),(0,d), where d=1/64. The full and empty signs are obtained by centers (0,0) and (3,0).

For the six other subsets, choose the following unit normal n and offset b. Put the disk center at (1+b)n.

| included sites (using labels 1,2,3) | n | b |
|---|---|---|
| 1 | (-3/5,-4/5) | -d/4 |
| 2 | (1,0) | d/2 |
| 3 | (0,1) | d/2 |
| 2,3 | (3/5,4/5) | d/4 |
| 1,2 | (0,-1) | -d/2 |
| 1,3 | (-1,0) | -d/2 |

The signs are strict by direct substitution into |q|^2-2(1+b)n dot q+2b+b^2. The replay verifies all 24 signs. Undo the scale normalization. Thus dimension at least three for every nonempty palette, even singleton.

## 4. Any two distinct inner-slope prescribed shapes can have four transverse intersections

Reflect the scale parameter and swap axes if necessary to reduce to 0<=lambda<3, without altering the physical trace problem. Normalize the shape at one selected parameter to the unit circle and choose the other at a larger parameter. Their actual equations, with appropriate translations, are
    E1: x^2+y^2=1,
    E2: r(x-h)^2+y^2=W,
where 0<r<1, W=r^p, p=(1-lambda)/2, and both vertical centers are zero. The horizontal translation h is free. Since p+1>0, rW<1.

Common boundary points correspond to the roots in (-1,1) of
    f(x)=(r-1)x^2-2rh x+rh^2-W+1 = 0,                      (2)
each paired with both signs y=+/-sqrt(1-x^2).

For 0<=lambda<1, one has r<W<1. Take h=0. Then f(0)=1-W>0 and f(+/-1)=r-W<0. The negative-leading-coefficient quadratic has two distinct roots in (-1,1). For 1<=lambda<3, one has W>=1 but rW<1. Choose h strictly in the interval
    sqrt((1-r)(W-1)/r) < h < min{ (1-r)/r, sqrt(W/r)-1 }.      (3)
The interval is nonempty:
    (1-r)(W-1)/r < ((1-r)/r)^2
is equivalent to rW<1, while the squared difference for the other endpoint is
    (sqrt(W/r)-1)^2 - (1-r)(W-1)/r
        = (sqrt(W)-1/sqrt(r))^2 >0.
Both upper endpoints are positive. The vertex x0=-rh/(1-r) then belongs to (-1,0), and
    f(x0)=rh^2/(1-r)-W+1>0,
    f(-1)=r(1+h)^2-W<0, f(1)<=f(-1)<0.
Again we have two distinct roots in (-1,1).

Thus in all inner cases the two physical ellipses meet at four distinct points, two on each of two vertical lines, with nonzero ordinates. The intersections are transverse: at a common point the determinant of their two spatial residual gradients is proportional to y f'(x), which is nonzero at these simple roots of (2). Every triple of the four intersection points is noncollinear. In particular the phenomenon persists for arbitrarily close distinct allowed scales; no parameter gap of fixed width is needed.

For a generic allowed set with just an open neighborhood of one parameter and a separated singleton, we can choose the two scales as above after reflection/swap and normalization, so either E1 or E2 has scale in the interior of S; the local argument below can use that ellipse.

## 5. Four intersections, a tangent rank of three, and fourteen strict sign vectors

Let P_i, i=1,...,4, denote the exact four intersections from §4. Consider the 4-by-4 evaluation matrix L with rows (x_i^2,x_i,y_i,1). Its kernel is nonzero since the difference between the two ellipse residuals is a nonzero linear combination of these columns, vanishing on all the P_i. Any three rows are independent (the three points are noncollinear, so their x,y,1 columns are independent). Thus L has rank exactly three. Let omega be a nonzero left null vector: omega^T L=0. Every component of omega is nonzero, or else three rows of L would be dependent.

At these four stock points, the vector of ellipse residuals, as the normalized physical parameters (r,C,D) vary along the prescribed law, lies in the three-dimensional hyperplane omega^perp. Indeed its difference from the residual zero vector of the first physical ellipse is L times the difference of their coefficient vectors (r,C,D,E). The derivative of this physical map also lies within omega^perp.

We claim its rank is exactly three at either of the two intersecting physical ellipses. Choose any three stock intersections; subtract the first evaluated residual from the other two. Their differences are
    r(x_j^2-x_1^2)+(y_j^2-y_1^2)+C(x_j-x_1)+D(y_j-y_1).
The two coefficient rows in C,D are independent by noncollinearity. Setting the differences to zero solves C,D uniquely as affine functions of r; these are exactly the transformed circumcenter's coordinates, since the three squared distances then agree. Substituting these functions into the remaining common residual gives the transformed circumradius squared minus A r^p, with exactly the zero equation (1). Both distinct positive parameters of the two intersecting ellipses solve (1).

For any triangle, divide (1) by r^(p+1), substitute z=log r, and use the same nonnegative coefficients as §2. The resulting function is a strictly convex sum of exponentials, with at least one nonzero exponent. At two distinct roots of the same constant level its derivative is strictly negative at the smaller and strictly positive at the larger: by strict convexity and the strict positivity of its second derivative, each endpoint derivative is strictly separated from the zero secant slope. Hence both roots of (1) are simple. The remaining common residual therefore also has a nonzero derivative at both r's when the two difference equations are imposed. The Jacobian of the three residuals in (r,C,D) is nonsingular, because the two independent difference directions and this third residual distinguish every infinitesimal direction. This proves the rank-three claim, so the derivative image is ALL of omega^perp.

For any of the fourteen signs sigma in {+1,-1}^4 other than sign(omega) and -sign(omega), there are both positive and negative terms among omega_i sigma_i. Choose a vector v with sign(v_i)=sigma_i and omega dot v=0, for example by balancing positive and negative term magnitudes. Since the derivative image is all omega^perp, there is a physical parameter direction whose derivative residual vector is v. Take a sufficiently small positive step in this direction from whichever of E1,E2 has an allowed open parameter neighborhood. Each resultant actual ellipse has the specified four STRICT signs by differentiability, and remains within S by the open-neighborhood condition. Each of the fourteen witnesses can be fixed once and for all. The sign patterns missing from this local construction are precisely sign(omega) and its complement; the exact intersection stock itself in fact cannot receive these two strictly from any axis-parallel ellipse because its entire evaluation vector belongs to omega^perp.

## 6. One physical stock perturbation supplies exactly the missing pair

At each of the original four intersection points P_i, take a spatial perturbation direction d_i solving the two linear equations
    grad E1(P_i) dot d_i = sign(omega_i),
    grad E2(P_i) dot d_i = -sign(omega_i),
where E1,E2 now denote their residual polynomials. This solution exists because the spatial gradients are independent, as proved in §4. Move the stock to P_i+delta d_i for a common sufficiently small delta>0.

For the two original actual ellipses E1,E2, differentiability now gives the missing two complementary STRICT sign patterns on the new four-point stock. Their parameters are unchanged. All fourteen already-fixed actual witness ellipses from §5 still have their strict sign patterns on this new stock for a sufficiently small delta, by the common minimum of finitely many positive strict margins. The stock remains distinct. The sixteen sign vectors correspond exactly to all sixteen subsets, and work equally for open and closed ellipses. Both the stock perturbation and the test ellipse perturbations can be arbitrarily small. This completes the dimension-four lower with the stated parameter restriction.

The proof is substantive despite the three physical parameters: the missing sign pair at an exact four-crossing intersection stock is repaired by the second distinct physical ellipse and a stock displacement. A dimension count alone would incorrectly predict at most three.

## 7. Independent exact physical checks

The standard-library Fraction replay chooses exact rational values of r and W on the fixed law for seven nonnegative rational inner slopes (including 0,1,2,29/10), two relative scale separations each. It constructs a rational shift h satisfying (3) using exact inequalities, computes rational enclosing bisections for the roots of (2), and rational square-root approximations for the ordinates. These are only approximate reference intersection positions: the FINAL four-point stock and all sixteen witnessing actual ellipses have exact rational parameters and are tested using the exact physical inequality, with no tolerance.

Replay exit 0: 14 four-point stocks (and their reflected negative-slope versions), all sixteen actual traces per stock, 1,792 strict physical signs, and 24 exact fixed-shape signs. No equality or unverified numerical witness is used.

For the fourteen local signs the checker directly solves rational linear systems for directions in the derivative image, takes a sufficiently tiny rational step in z=r^(1/Q) (when p=P/Q, W=z^P), and directly checks all signs. It constructs the final perturbation by the two-gradient linear systems and directly verifies the preserved fourteen and the two new opposite signs at the strictly separated perturbed points. Reflected negative-slope controls additionally verify the exact equality of normalized residuals after swapping axes, r to 1/r, W to W/r, and exchanging centers. Every final sign test uses the correct physical prescribed scale law. Very narrow relative scale controls and slopes close to the transition are included, not just well-conditioned opposite-axis cases.

The exact fixed-shape three-point witness is evaluated separately. The replay neither assumes a generic position floating point arrangement nor counts boundary equality as a strict separation.