# Universal common-size circle clique threshold, short-arc scaling, and fixed-aspect dense bipartite contrast

## Statements

Fix a noncircular ellipse shape with prescribed major semiaxis a and aspect kappa>1, allowing only translation and rotation. Its exact-pair graph on a finite stock of distinct unit-circle points has edge uv when some actual ellipse of that one common shape strictly contains u,v and excludes every other stock point.

1. There are absolute c,C>0 such that, for all sufficiently large n, any stock with complete exact-pair graph K_n requires kappa>=c n^(3/2). Conversely, a true regular n-circle stock attains K_n with common a²=2 for kappa>=C n^(3/2) by the companion regular-circle scale theorem. Consequently the best possible asymptotic aspect order even when the circle stock is entirely free is exactly n^(3/2).
2. Uniformly for 0<D<=pi and sufficiently large n, restricting all n stock points to a circular arc of angular length at most D gives minimum aspect order Theta(n^(3/2)/D). The constants here do not depend on D. This has matching explicit equally spaced short-arc constructions.
3. For every given kappa>1, even arbitrarily close to 1, and every m, **one fixed common shape a=1,b=1/kappa** on some 2m-point circle stock realizes all edges of K_(m,m). The stock can consist of rational Cartesian unit-circle points; all traces are strict. Therefore despite the universal bounded clique order O(kappa^(2/3)), the same-shape graph can have quadratic many edges at every fixed noncircle aspect. The regular-stock O(n min(n,kappa)) edge-count bound does not extend to arbitrary stocks. No graph realization is asserted for non-bipartite edges of this construction.

The statements are confined to points on the same circle and true congruent ellipses; they do not settle arbitrary plane stocks or arbitrary freely scalable ellipses.

## 1. Physical scalar input

For any strict four-transition two-run trace, let the inside arc root angles be m1±alpha and m2±beta, d=(m2-m1)/2. In the minor-axis frame (m1+m2)/2 put A=cos(alpha), B=cos(beta), L=cos²d+kappa²sin²d. The positive quadratic circle score is a positive multiple of

    2(cos(theta+d)-A)(cos(theta-d)-B).

Its physical squared major semiaxis is

    a²=L K,
    K=1-(kappa²-1)(A+B)²/(4 kappa²)+(kappa²-1)(A-B)²/4.

For completeness, in this frame u=(A+B)cos d, v=(A-B)sin d, C0=cos(2d)+2AB, s=(kappa²+1)/(kappa²-1), G=s+u²/(s+1)+v²/(s-1)-C0=(s-cos2d)K>0. The actual ellipse has center (u/(s+1),v/(s-1)) and quadratic matrix diag(s+1,s-1)/G, and its score on unit circle equals the product above divided by G. Thus every legal four-root choice has a true positive ellipse of the scale given, and the converse follows by the four-zero trigonometric degree bound and sign. See prior detailed circle-scale packet for full gap/image theorem.

Normalize common scale by

    Z=(a²-kappa^-2)/(1-kappa^-2)
     = sin²d + L[1-(A+B)²/4] + L*kappa²*(A-B)²/4.

In particular Z>=sin²d. If d,alpha,beta all lie in [0,delta], then L<=1+kappa² delta², 1-(A+B)²/4<=delta², |A-B|<=delta²/2 by the cosine bound. Hence

    Z <= 2 delta² +(17/16)kappa² delta^4 +(1/16)kappa^4 delta^6.       (1)

All widths in an actual four-crossing trace are strictly positive. The nonnegative estimates also hold on their closures.

## 2. A stock-independent obstruction from a dense subarc

Any circle stock of size n has a semicircle containing m>=n/2 points (choose a generic half-circle and its complement). All pair traces of the original stock still hold on this chosen subset, with the same common shape. In an arc-restricted stock use the entire n points instead; the following argument works whenever its ordered angles satisfy t1<...<tm and tm-t1<=pi.

Let D0=t_(m-1)-t_2>0, the interior angular span. Assume m large (m>=102 suffices for at least 20 blocks below). For the pair of labels 2 and m-1 there are four cyclic transitions. Its first root midpoint m1 is <(t2+t3)/2; its second m2 is >(t_(m-2)+t_(m-1))/2. Hence d=(m2-m1)/2>=D0/4 and <=pi/2, with no folding ambiguity because all four roots lie within t1,...,tm. This pair demands

    Z >= sin²(d) >= D0²/(4 pi²).                                    (2)

On the other hand partition the m-2 interior labels into k=floor((m-2)/5) disjoint consecutive five-point blocks, ignoring the final remainder. Their non-overlapping spans sum to at most D0. Choose the block with smallest span delta<=D0/k. Its second and fourth labels form a nonadjacent pair; all four transition roots lie in the block's angular interval, so d,alpha,beta<=delta. The same common Z is bounded by (1). Combining and dividing by D0² gives

    1/(4 pi²) <= 2/k² +(17/16)(kappa D0)²/k^4
                           +(1/16)(kappa D0)^4/k^6.                 (3)

If k>=20 and kappa D0 <= k^(3/2)/2, the RHS is <=2/400+17/(64*20)+1/256<1/40, contrary to pi²<10. Thus kappa D0>k^(3/2)/2. Since k=Theta(m), D0<=pi and m>=n/2, every sufficiently large complete circle pair graph requires kappa>=c n^(3/2). If all labels occupy an arc length <=D, take m=n and use D0<=D to get the stronger kappa>=c n^(3/2)/D. No regularity, uniform gaps, or distribution assumptions occur in this lower proof. For circular disks (kappa=1) nonadjacent exact pairs on n>=4 points are impossible, so that case cannot circumvent the obstruction. In particular any pair graph's clique, when restricted to its clique labels, obeys the same bound.

## 3. Matching arbitrary short-arc construction

Fix D in (0,pi], n>=5. Put equally spaced nodes at angles t_i=i Delta, Delta=D/(n-1), i=0,...,n-1. Choose common

    a²=kappa^-2 + D²/2, b²=a²/kappa².

For every nonadjacent pair, d=(t_j-t_i)/2 in [Delta,D/2] when the roots are centered about the two labels. Choose both widths sufficiently small and equal: their scale tends to kappa^-2+(1-kappa^-2)sin²d <= kappa^-2+D²/4, strictly below the target. Meanwhile choose alpha=Delta/2,beta=Delta/8. Both are proper transition-gap roots; even for the two endpoint labels, the cyclic exterior gap is >=pi. Since Delta<=pi/4, |A-B|>=c Delta², L>=kappa² sin²(Delta)>=c kappa² Delta². Thus LK>=c kappa^4 Delta^6 for kappa>=2. Whenever kappa>=C n^(3/2)/D, with sufficiently large absolute C, that product exceeds a² (it is >=c C^4 D², while kappa^-2<=D²/(C² n³)). The connecting width path remains in the strict gap box and attains the target. Every nonadjacent pair is realized.

For adjacent pair use radial/tangential coordinates around its angular midpoint. Its endpoints are (x0,+/-y0) with x0=cos(Delta/2), y0=sin(Delta/2). We have a²>y0². The center c=x0+b sqrt(1-y0²/a²)>x0 along radial axis gives the two endpoint scores zero. All other stock nodes have x<x0, while the circle score (x-c)²/b²+(1-x²)/a²-1 is strictly decreasing for x<=x0. A sufficiently small inward shift of c therefore puts those two endpoints strictly inside and preserves strict exclusion of all other labels, with unaltered a,b. This proves the matching order.

The analytic equally spaced stock is actual, and strictness permits replacing it by rational Cartesian circle points. For an exact prescribed containing arc length D, use the construction with nominal length D/2 first (same order), leaving margin for those perturbations.

## 4. Dense bipartite strict pairs at every fixed kappa>1

Take positive angular offsets x_i=x_1*10^(-i+1), y_j=3x_j/2 for i,j=1,...,m, with x1<=1/20 radians. Stock angles are x_i and pi+y_j. Each cluster is geometrically spaced; all x_i differ from every y_j. For pair (i,j) use root arcs centered on x_i and pi+y_j and choose widths (alpha,beta)=(4t x_i/5,4t y_j/5), t in (0,1]. These arcs contain exactly the chosen label of each cluster: the nearest smaller offset is <=one tenth of it and the nearest larger is >=ten times it, so the entire allowable relative-width interval [one fifth, nine fifths] of that offset meets no other label. The other cluster is disjoint by the small offsets. All angles lift to a consistent full period, even if i or j is the outermost label.

For a common a=1, the scale difference normalized by 1-kappa^-2 is

    (a²(t)-1)/(1-kappa^-2) =
      -cos²d + L [1-(A+B)²/4] + L*kappa²*(A-B)²/4,
    d=(pi+y_j-x_i)/2.

At t=0 it is -sin²((y_j-x_i)/2)<0 by the staggered offsets. At t=1, since alpha,beta<1/10,

    1-(A+B)²/4 = (2-A-B)(2+A+B)/4
                >= (12/25)(alpha²+beta²)
                = (192/625)(x_i²+y_j²),

using 1-cos(z)>=(49/100)z² for |z|<=1/10 and A+B>=1.99. Also cos²d=sin²((y_j-x_i)/2)<=(y_j-x_i)²/4 <= (x_i²+y_j²)/4, since both offsets positive. As L>=1 the positive middle term alone exceeds the negative term. Thus continuity gives t in (0,1) at which a²(t)=1 exactly. The score and physical center construction in section 1 produce a strict ellipse of the same prescribed a,b for every cross pair, regardless of how small kappa-1 is. The argument does not assign strict ellipses to within-cluster pairs, and no such assignment is needed for the complete bipartite lower.

There are m² fixed-size true pair ellipses and a single common ellipse shape. For finite m, perturb the actual circle stock to rational points in the unit-circle stereographic parametrization: all finitely many score signs are strict, so a sufficiently small rational perturbation preserves every witness without changing even one ellipse. This yields rational Cartesian stock with exactly 2m distinct labels. Taking m arbitrarily large proves quadratic pair edge extremum for every fixed kappa>1 (unlike disks, and unlike the regular stock).

## 5. Independent real controls

The replay uses 52-decimal rational interval arithmetic, a rigorous Machin pi enclosure and the degree-64 cosine Taylor expansion with a degree-66 remainder bound; every rounding is outwards. It constructs actual rational Cartesian unit-circle stocks and verifies their exact unit length. For the two staggered clusters the true root scale a²=1 is bracketed with strict opposite endpoint signs and 28 dyadic bisection steps, then every actual physical circle score sign is enclosed from the product relation (positive rescaling). This includes aspect 1+10^(-12). For short equally spaced nominal arcs in units of pi (1/2,1/32,1/1024), an alternative target a²=kappa^-2+3q² lies strictly between the small-width scale and the large-asymmetric scale; after exact interval bisection all nonadjacent pair signs follow directly, and adjacent-pair signs are checked against the actual translated quadratic. Every stock point tested is exactly rational and on the true circle. Seventeen independent rational envelope arithmetic examples also check the universal lower obstruction, including nonuniform angular mesh examples (the analytic universal argument is (3)).

This is a new scale-restricted finite geometric result; it is neither a computational graph relaxation nor a blanket net theorem.
