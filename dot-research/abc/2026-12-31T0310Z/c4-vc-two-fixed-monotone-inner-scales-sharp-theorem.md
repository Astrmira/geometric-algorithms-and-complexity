# Exact primal/dual VC transition for EVERY nonempty allowed palette of the affine ellipse law

For fixed real lambda,c, actual translated axis-parallel ellipses have semiaxes
    a_s=exp((1+lambda)s+c), b_s=exp((lambda-1)s+c), s in a nonempty set S.
Only translations and the exact prescribed scales in S are permitted, with no independent overall size parameter. Both ordinary open and ordinary closed boundary conventions are included.

**Complete exact classification**
    primal VC = dual VC = 4 iff |lambda|<3 AND |S|>=2;
    primal VC = dual VC = 3 otherwise.
In particular two different permitted scales however close, even an isolated two-element palette, already attain the inner-slope VC transition. The preceding proofs covered the bounds, the case with open parameter neighborhoods, and all discrete opposing-axis cases |lambda|<1. This note completes the genuinely discrete monotone inner cases 1<=|lambda|<3. It actually uses any two prescribed shapes satisfying the ratios specified below, independent of how the shapes were chosen.

The ordinary outer and universal upper bounds of (3,3) and (4,4) were established already in the primal and dual notes: the former by the two-intersection property, the latter by the four normalized coefficients and the dual positive-square dependence. Singleton scales give pseudodisks after one affine transform; the three-point and three-disk strict lower applies to every nonempty palette. The earlier opposing-shape result handles a1<a2 and b2<b1. We now prove the remaining exact lower with precisely two monotone shapes.

## 1. Four transverse crossings placed on a common left semicircle of the larger ellipse

By swapping axes and reflecting parameter if needed take 1<=lambda<3. Normalize the first selected scale shape to the unit circle, and let the second scale be larger. Its semiaxes satisfy a>1, b>=1, a>b², since 1+lambda>2(lambda-1). Write
    r=b²/a² in (0,1), W=b²>=1, rW<1.
The query models have exactly these two fixed shapes. Select their centers as E1=(0,0) and E2=(h,0), where h satisfies
    sqrt((1-r)(W-1)/r) < h < min{(1-r)/r,sqrt(W/r)-1}.      (1)
As established in the prior VC proof this interval is nonempty: the first squared upper comparison is equivalent to rW<1, and the other difference of squares is (sqrt(W)-1/sqrt(r))²>0.

Write E1(x,y)=x²+y²-1 and E2(x,y)=r(x-h)²+y²-W for their physical normalized residuals. Their shared boundary points have horizontal coordinates at the two distinct roots x1<x2 in (-1,1) of
    f(x)=(r-1)x²-2rh x+rh²-W+1=0.
Indeed its vertex x0=-rh/(1-r) is in (-1,0), f(x0)>0, f(-1),f(1)<0 by (1), and its leading coefficient is negative. We have x1<0 (because x1<x0), and x2<h (because f(h)=1-W-h²<0 and x0<h). Thus ALL four intersections lie in the strict left-hand semicircle of the second ellipse about its own center. Let y_j=sqrt(1-x_j²)>0. Order the four points in the angular order around that left semicircle:
    P_1=(x2,+y2), P_2=(x1,+y1), P_3=(x1,-y1), P_4=(x2,-y2).
Every intersection is transverse, since the determinant of the two spatial residual gradients is proportional to y f'(x), nonzero at these distinct quadratic roots. This independent-gradient condition will let us specify independent residual offsets for the two shapes at each of the four points.

The strict-left-semicircle assertion holds also at the fixed-axis slope lambda=1 (W=1). It does not assume that all four points lie on the same half of the FIRST ellipse. Only the second shape needs the short arc.

## 2. Dual lower via two additional fixed translates and four local crossings

Use the above two base ellipses E1,E2 themselves as two of the four ground elements of the dual set system. For a third ground element E1', choose the translation of the first shape with center (2c,0) where
    c=(x1+min(x2,0))/2.
Then x1<c<min(x2,0) and c<0. On the exact four original boundary points of E1,
    E1'(x,y)=4c(c-x).
Thus E1' strictly contains the two x1 points P_2,P_3 and strictly excludes P_1,P_4. For the fourth ground element E2', translate the second ellipse vertically upwards by any fixed 0<d<2 min(y1,y2), retaining the same horizontal center and same two semiaxes. On the exact four original boundary points of E2 the new residual is d²-2dy; it strictly contains the two upper points P_1,P_2 and strictly excludes the lower pair P_3,P_4.

Consequently the two copy-ellipse signs (E1',E2') on the four original crossings realize all four combinations, while E1 and E2 have residual zero at each crossing. At any one transverse crossing the two base spatial residual gradients are independent. Hence a sufficiently small physical displacement in a suitable direction gives ANY desired combination of strict signs on E1 and E2, keeping unchanged both strict copy signs by continuity. Pick the crossing with the desired copy signs, and an appropriate nearby physical point for the base signs. This realizes all sixteen subsets of the same four actual ellipses, exactly two translates of each permitted shape. No shape perturbations or scale changes are involved. Thus dual dimension four is attained for this arbitrary fixed pair.

## 3. Primal baseline: eleven true traces on the short semicircle of shape 2

At the original stock P=(P_1,...,P_4), normalize shape 2 and its center to the unit circle. All four transformed points lie within one open semicircle in the above angular order. Each of the ten nonempty consecutive intervals of the linear order 1,2,3,4 is realized strictly by a translate of that SAME unit circle (i.e. of the same actual second shape). Indeed, enclose exactly the desired consecutive interval in an open angular subarc of length less than pi with endpoints avoiding the stock. This is possible for every interval including the whole stock since the whole stock lies in a strict semicircle. Let n be the unit midpoint direction of this subarc and theta its positive half-width (<pi/2). Translation of the circle's center to 2 cos(theta) n gives the strict boundary-stock test
    q dot n > cos(theta),
exactly selecting this subarc. Undo the diagonal shape normalization. Empty stock trace is obtained by a distant translate. Thus there are eleven already-strict baseline witnesses at the original intersection stock; fix one for every baseline trace.

The five remaining subsets are exactly
    {1,4}, {1,3}, {2,4}, {1,2,4}, {1,3,4}.
We will realize these by a single sufficiently small stock perturbation and translations at the two FIXED scales, preserving all eleven baseline witnesses.

## 4. Local fixed-shape translations as four affine line tests

At every P_i define for the second ellipse
    alpha_i = partial_h E2(P_i)=-2r(x_i-h)>0,
    m_i = partial_v E2(P_i)/alpha_i = y_i_coordinate/[r(x_i-h)].
Here the derivative is with respect to translation center coordinates h and v, while x_i,y_i_coordinate refer to the physical stock point in its specified order P_1,...,P_4. The ordered slopes satisfy
    m_1<m_2<m_3<m_4.
Indeed x-h is strictly negative at all crossings. On shape 2's left boundary its exact equation gives y/[r(x-h)]=-y/[sqrt(r) sqrt(W-y²)], a strictly decreasing function of y for |y|<sqrt(W). The two positive ordinates satisfy y2>y1 because x2²<x1²: the quadratic f has negative sum of roots x1+x2=-2rh/(1-r)<0 with x1<x2, hence |x1|>|x2|. Thus the ordered ordinates y2,y1,-y1,-y2 give the four strictly increasing slopes.

Prescribe arbitrary first-order residual offsets b_i^(1) for the first ellipse, and alpha_i b_i^(2) for the second ellipse. These can be obtained SIMULTANEOUSLY by a stock perturbation P_i+epsilon d_i: solve the two equations
    grad_space E1(P_i) dot d_i = b_i^(1),
    grad_space E2(P_i) dot d_i = alpha_i b_i^(2).
The gradients are independent at every crossing, so the four directions d_i exist independently. They are fixed once for the entire stock.

If the second ellipse's center is now changed by epsilon(H,V) but its semiaxes are NOT changed, its normalized residual at each perturbed point is
    epsilon alpha_i (b_i^(2)+H+m_i V)+o(epsilon).
The first-order membership is therefore exactly the affine line test b_i^(2)<l(m_i), where l(m)=-H-mV, whenever no equality is requested. As alpha_i>0 this is a physical strict negative residual. The two fixed translation parameters are all that is used.

## 5. Three missing traces supplied by shape 2 and two by shape 1

For the second ellipse choose
    (b_1^(2),b_2^(2),b_3^(2),b_4^(2))=(0,B,1,0),
where B is larger than 2 and larger than the value at m_2 of the affine function l_* defined by l_*(m_3)=2, l_*(m_4)=-1. Since m_3<m_4, l_* is strictly decreasing. The three following affine line tests are all strictly separated and yield the indicated missing traces:
    l=1/2: {1,4};
    l=l_*: {1,3};
    l=2: {1,3,4}.
For instance for l_*, l_*(m_1)>2, l_*(m_3)=2, l_*(m_4)=-1, and B>l_*(m_2), giving exactly the first and third points. Each l corresponds to a fixed center direction (H,V) as in §4. These are three actual witnesses of the second prescribed scale once epsilon is small enough.

For the first ellipse choose residual offsets
    (b_1^(1),b_2^(1),b_3^(1),b_4^(1))=(0,-1,+1,-1).
At its first crossing the derivative with respect to its translation center is nonzero. Choose a sufficiently small center direction g having positive dot product with this derivative, and small enough that the dot products of both +/-g with its translation derivatives at the other three points have absolute value <1. For the two actual first-shape ellipses translated by epsilon g and -epsilon g, the first-order signs at point1 are positive and negative respectively, and the remaining signs preserve (-1,+1,-1). Hence these two witnesses give precisely {2,4} and {1,2,4} on the perturbed stock, with strict signs for sufficiently small epsilon.

Use the same chosen offsets from both shapes when solving the four independent stock displacement systems in §4. There are only the five constructed new witnesses and the eleven old strict baseline witnesses. For sufficiently small common positive epsilon, the five new strict first-order patterns are all realized physically and the eleven original fixed actual ellipses preserve their strict signs by continuity. The new stock is still distinct. Thus all sixteen subsets occur with the same four-point stock and translations of exactly the two original prescribed shapes. Primal dimension four is attained.

This closes the discrete monotone inner-slope regime even when the two given shapes are arbitrarily close, so together with the earlier opposing-axis proof it closes the entire precise nonempty palette classification of the theorem. The count depends on whether at least two distinct inner scales exist, not on interval width, topology, cardinality beyond two, or any precision threshold. The result is about finite shattering over arbitrary real coordinates and strictly separated witnesses; no bounded-precision universal claim is implied.

## 6. Independent exact replay

For five rational slopes in [1,3), including lambda=1, 3/2,2,5/2,29/10, and two scale gaps each including t=65535/65536, the standard-library Fraction replay constructs the actual two prescribed shapes via r=t^Q,W=t^P for p=P/Q. It chooses h by verifying (1) exactly. The four reference crossings are represented by rational bisections and square-root approximations; no approximate reference residual is assumed to equal zero in the final sign checks.

For the eleven primal baseline traces, the replay explicitly chooses short-arc cut directions via rational approximate normalized circle coordinates and turns each selected arc into an actual translate of shape 2. It verifies every baseline sign exactly. Then it solves the four two-gradient displacement systems for both offset columns, checks the three affine line patterns on shape 2 and two translation directions of shape 1 exactly, and constructs the single final rational stock. Each final sign uses the FULL actual physical quadratic residual at one of the two exact permitted scales.

For the dual witnesses it explicitly constructs the two fixed translates of §2. Their signs at the rational reference crossings are checked, and it solves the two gradients for the desired two base signs around the correct crossing. A sufficiently small common rational displacement step supplies all sixteen actual strict four-ellipse patterns. Axis exchange also verifies the same final signs under reflected negative slopes, with no new scale.

Replay exit 0: 10 prescribed two-shape banks plus reflected versions, 1,280 primal and 1,280 dual exact strict physical signs. Maximum stock-coordinate bit length 2,644; maximum dual query-coordinate bit length 1,465. The finite controls are complementary to the analytic proof, including fixed-axis and highly separated-curvature near-critical cases.

Scope: This is the exact VC pair for arbitrary nonempty allowed scale sets; it does not close the separate sharp inner-slope primal epsilon-net growth question.