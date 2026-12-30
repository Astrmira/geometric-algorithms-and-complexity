# Exact four-root congruent scale law and regular-circle common-shape pair thresholds

## Result and scope

For a finite stock of distinct unit-circle points, fix an ellipse aspect ratio kappa>1. For any specified two nonempty cyclic point-runs separated by two nonempty excluded runs, a strict exact trace has four simple circle crossings. Writing their ordered angles as m1-alpha, m1+alpha, m2-beta, m2+beta, with suitable lifts to a full period, put

    d = (m2-m1)/2, A=cos(alpha), B=cos(beta),
    L = cos²(d)+kappa² sin²(d),
    K = 1 -(kappa²-1)(A+B)²/(4 kappa²)
          +(kappa²-1)(A-B)²/4.

Then the unique physical ellipse of this prescribed aspect and root set, containing the two prescribed arcs rather than their complement, has

    a² = L K, b² = a²/kappa²,
    major orientation = (m1+m2)/2 + pi/2  (mod pi).

Thus the feasible common squared major semiaxis for that trace is exactly an open interval, with endpoints computed by minimizing/maximizing LK over the **closed** four-gap box; the same assertion holds with a prescribed major orientation whenever its affine root-sum slice meets the open box. This is an exact fixed-size refinement of the earlier orientation-only palette result.

For the regular n-gon on the unit circle, n>=5:

1. For every kappa>=1, maximize over a>0 the number of exact unordered 2-point traces realized by translates and rotations of that one congruent shape (a,a/kappa). This maximum is Theta(n min(n,kappa)), with absolute constants.
2. The infimum aspect ratio at which there is one such fixed shape realizing **all** n choose 2 pairs is Theta(n^(3/2)) as n tends to infinity. The sufficient construction uses common a²=2. All traces here are strict actual ellipses, not arbitrary strips, contour-only intersections, or individual freely rescaled ellipses.

These statements concern the regular circle stock, not the unrestricted optimal-stock C4 threshold, zero-margin net asymptotics, or all two-run traces simultaneously.

## 1. Physical root law

Use the angle frame theta relative to bar m=(m1+m2)/2. Four roots have angles -d±alpha and d±beta. We have 0<d<pi, alpha,beta>0, and alpha+beta<min(2d,2pi-2d)<=pi. Therefore the following function has the two inside arcs as its strict negative set:

    f(theta) = 2(cos(theta+d)-A)(cos(theta-d)-B)
             = C - 2u cos(theta)-2v sin(theta)+cos(2theta),
    u=(A+B)cos(d), v=(A-B)sin(d), C=cos(2d)+2AB.

Indeed, each factor's positive arc is exactly one of the disjoint prescribed arcs, so their product is negative precisely in their union. Conversely, any conic score on the circle is a real trigonometric polynomial of degree <=2. Four distinct zeros determine that polynomial up to nonzero scalar because multiplication by exp(2i theta) gives a quartic in exp(i theta), and under the alternating signs its scalar has the positive sign relative to f. The nonzero degree-two coefficient is positive cos(2theta) in this frame, so the corresponding positive quadratic has its larger eigenvalue along the x/minor axis. No other orientation or center is possible for this root set and aspect.

Let

    s=(kappa²+1)/(kappa²-1)>1,
    W=u²/(s+1)+v²/(s-1), G=s+W-C.

Define q=1/G, Q=q diag(s+1,s-1), and center c=(u/(s+1),v/(s-1)). Its physical score (x-c)^T Q (x-c)-1 on the unit circle is q f. Direct factorization gives

    G=(s-cos(2d)) [1-(A+B)²/(2(s+1))+(A-B)²/(2(s-1))].

The bracket is K >= 1/kappa²>0 (since (A+B)²<=4), and s-cos(2d)>0. Therefore q>0 and Q is positive definite. Its major semiaxis squared is 1/[q(s-1)]=LK and its minor semiaxis is that divided by kappa². This proves existence, signs and uniqueness in true physical coordinates, not only restriction-polynomial equivalence.

Each strict ellipse realizing the two-run trace must cross each of its four transition gaps once by continuity, and has no further crossing since a nontrivial degree-two trigonometric polynomial has at most four zeros, counting multiplicity. Thus all four crossings are simple, and all four-gap choices work with the root construction. The open gap box is connected and LK continuous; its image is an interval. It is an open interval: alpha,beta are both locally free even under a fixed root sum, and K_A+K_B=-(kappa²-1)(A+B)/kappa²<0 because alpha+beta<pi implies A+B>0. Since sin(alpha),sin(beta)>0, the two derivatives in alpha,beta cannot both vanish. Hence every value admits actual neighboring values on both sides. The endpoints are extrema on the closure by continuity and compactness. For a fixed orientation, use the corresponding root-sum affine slices modulo 4pi. For a given trace the root-sum varies over interval width equal to the sum of its four disjoint gap lengths, at most 2pi, and the **mean** orientation varies over width at most pi/2, so any orientation with a feasible root-sum lift has one relevant slice. An exact feasible slice has its closed slice as closure (approach any boundary point by segments to an interior solution). This establishes the interval criterion and endpoint handling. With all root sets allowed, global infimum LK=kappa^-2 and supremum kappa^4 follow from K between kappa^-2 and kappa², L between 1 and kappa², and approaching (d,alpha,beta)=(0,0,0) and (pi/2,pi,0) through valid roots; these are only global limiting ranges, not trace thresholds.

## 2. Regular circle: simultaneous pair count

Let Delta=2pi/n. Adjacent pairs number n. Each nonadjacent pair has two singleton inside runs; all roots are in adjacent gaps. Consequently alpha,beta in (0,Delta); the midpoint of each root pair differs from its site angle by <Delta/2. If d0 is the folded site half-separation in [Delta,pi/2], the folded d differs from d0 by <Delta/2. Set

    f0(d)=1/kappa²*cos²(d)+sin²(d).

For the upper bound, kappa=1 gives only adjacent pairs (disk/circle intersection is one connected circular arc, or all/empty). If kappa Delta>1 the trivial n choose 2 upper bound is O(n kappa). Otherwise Taylor's elementary bound 1-cos(t)<=t²/2 gives

    0 <= K-kappa^-2
       <= C (kappa²-1) (Delta²/kappa² + Delta^4).

As L<=kappa² and kappa Delta<=1,

    0 <= a²-f0(d) <= C (kappa²-1) Delta².

For fixed a, possible sin²(d) therefore belong to an interval of length <=C kappa² Delta² after division by 1-kappa^-2. On [0,pi/2], for 0<=u<=v<=pi/2, sin²(v)-sin²(u)=sin(v+u)sin(v-u)>=sin²(v-u)>=4(v-u)²/pi². So all folded d occupy interval diameter O(kappa Delta). Allowing the additional +/-Delta/2 midpoint displacement, there are O(1+kappa) eligible discrete site separation classes, each comprising at most n pairs. This proves O(n min(n,kappa)).

For the lower bound fix common a²=1+(kappa²-1)sin²(Delta/2)/20. Consider a nonadjacent separation d0 in [Delta,pi/2] with

    |cos(d0)| <= (2/3) min(1,kappa sin(Delta/2)).

Choose root midpoints exactly at the two sites and alpha=beta varying from 0 to Delta/2, so both inside arcs contain their own site strictly for positive width. The physical scale is

    LK = f0(d0)+L(1-kappa^-2)sin²(alpha).

At alpha=0 the scale limit is <=1. At alpha=Delta/2, the increase over f0 is at least (5/9)(kappa²-1)sin²(Delta/2), since L/kappa²>=sin²(d0)>=5/9. But the deficit 1-f0(d0) is <=(4/9)(kappa²-1)sin²(Delta/2); the target excess above 1 is only (1/20) times the same quantity. Thus the target is reached with alpha strictly between 0 and Delta/2. The actual selected nodes are strictly inside, every other node strictly outside.

For n>=5, the allowable window toward pi/2 has width arcsin((2/3)min(1,kappa sin(pi/n)))=Theta(min(1,kappa/n)). Discrete separations are spaced pi/n and begin from distance 0 or pi/(2n) from pi/2. Even at kappa=1 the window contains this nearest separation: (2/3)sin(pi/n) > sin(pi/(2n)), by 4 cos(pi/(2n))/3>1. Thus at least c min(n,kappa) eligible separation classes remain after restricting to nonadjacent separations, for an absolute c>0, with finite n=5,6 cases covered directly by the nearest separation. Each class contributes n or n/2 pairs. For kappa=1 instead use one sufficiently small disk around each adjacent pair, all of common radius. This proves the matching lower.

## 3. Regular circle: all-pair common aspect threshold

Necessity for large n. The farthest pair has d within O(Delta) of pi/2, so every ellipse realizing this pair must satisfy

    a² >= f0(d) >= 1-C(1-kappa^-2)Delta².

The shortest nonadjacent separation is 2Delta, so for that pair d<=3Delta/2 after folding. Using L<=1+C(kappa²-1)Delta² and the expansion of K from section 2,

    a² <= kappa^-2 + C(Delta²+kappa² Delta^4+kappa^4 Delta^6).

When 1<kappa<=2 retain the common factor kappa²-1 in the expansion to get a²<=kappa^-2+C(kappa²-1)Delta². Combining with the farthest-pair lower and dividing by 1-kappa^-2 gives a contradiction for all sufficiently small Delta. For kappa>=2 the leading kappa^-2 is <=1/4 while the far lower is >=3/4 for small Delta; if kappa<=c Delta^-3/2 the additional terms are bounded by C(Delta²+c² Delta+c^4). Choosing the absolute constant c sufficiently small, then Delta sufficiently small, makes that additional bound <1/2. Therefore a common shape for all pairs requires kappa>=c' n^(3/2).

Sufficiency. Set common a²=2, b²=2/kappa². For every nonadjacent pair choose root midpoints exactly at the sites (d in [Delta,pi/2]) and vary alpha,beta in (0,Delta). Equal sufficiently small widths give scale near f0(d)<=1. Taking alpha=Delta/2, beta=Delta/8 yields |A-B|>=c Delta² for n>=5 by the cosine-difference identity and sin(t)>=2t/pi on [0,pi/2]. The positive base term of K is >=kappa^-2; thus for kappa>=2 the asymmetric term alone gives K>=c kappa² Delta^4. Also L>=kappa² sin²(Delta)>=c kappa² Delta². Their product exceeds 2 once kappa>=C Delta^-3/2 (large absolute C), uniformly in the separation. The continuous width path remains strictly within each transition gap; it attains a²=2 and produces the exact actual pair.

For adjacent pair specifically, take midpoint symmetry coordinates x0=cos(Delta/2), y0=sin(Delta/2); sites are (x0,±y0). With tangential major and radial minor, take center (c,0),

    c=x0+b sqrt(1-y0²/a²)>x0.

The two endpoints have physical score zero. At circle coordinate x<=x0 the score is (x-c)²/b²+(1-x²)/a²-1. Its derivative is 2[(1/b²-1/a²)x-c/b²]<0, so every other node (x<x0) has strict positive score. Moving c inward by a sufficiently small positive quantity makes both endpoints strictly negative while retaining every other positive sign. The shape is unchanged. This completes the all-pair upper proof.

## 4. Exact controls and limitations

The companion replay uses arbitrary-precision rational arithmetic to check the factorization, actual conic completions and real four-root identities, and rigorous rational trigonometric interval enclosures for regular n-gons. The regular pair lower control constructs actual common-size ellipses via the analytic equal-width formula, including kappa extremely close to 1. The independent all-pair control constructs an unequal-width root family at one shared major squared length 2, encloses the unique relevant width by monotonic scale bisection, evaluates the actual signed trigonometric conic at every site, and checks the adjacent-pair physical quadratic directly. There is no floating-point decision. The proof of the asymptotic exponents does not depend on finite experiments.

No claim is made that the constants n^(3/2) are exact, that the regular stock minimizes maximal aspect among all n-point circle stocks, or that a single shape reaches all possible two-run trace sizes. In particular the older unrestricted fixed-aspect all-trace theorem uses freely rescaled ellipses; it does not imply this congruent refinement.
