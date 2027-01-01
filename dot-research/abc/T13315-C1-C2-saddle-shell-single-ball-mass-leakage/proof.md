# 252. Physical transfer obstruction: a constant number of ordinary balls cannot faithfully recover the logarithmic saddle-shell bands, even with vanishing leakage

## Context and statements
Packets249–250 construct a positive annular product band as an actual 3D slab or concentric spherical shell on the physical saddle stock/law p=(X,Y,XY) with both coordinates independent binary-in-base-eight Cantor addresses. Their fixed-stock and fixed-law full logarithmic hardness does not transfer automatically to single ordinary balls. This packet gives a precise obstruction to recovering those particular bands by a few actual ordinary-ball traces, including an approximate mass-leakage version. It does not rule out other physical embeddings or other high-overlap ordinary-ball mechanisms, and it is not a general C1/C2 upper bound.

Use either the infinite product Cantor law (uniform independent binary digits read in base 8, with points on the physical saddle), or the uniform actual finite full n-bit product stock of packet249. Let q=(x,y) be a query address pair in the corresponding coordinate stock or support. For L>=2, put T=8^(-L) and w=2^(-L). For the finite stock regard only scales L<=2n and put d=min{L-1,2n-L+1}; for the infinite law put d=L-1. The particular shell/slab trace to be recovered is

              A={p: T/2 < (X-x)(Y-y) < 2T}.            (1)

As proved in 249–250 by the digit-gap comparisons, (1) decomposes into at most d disjoint actual data-prefix rectangles, one for a valid first-difference split i+j=L when the two query bits at those positions agree. Each such block has mass w under the indicated law. There is just one common-sign choice at a split for a fixed query q, determined by its bits. For a finite stock measure means its normalized counting measure, so w is the exact fraction N^(-1) times the rectangle population.

Theorem A (exact trace-contained obstruction). For any actual open or closed ordinary 3D Euclidean ball whose trace on this product stock/support is contained in A, the trace has mass at most 24 w. More precisely at most twelve different first-difference splits in each of the two equal-sign quadrants can be hit. For the query x=y=0 all d eligible blocks of A have positive sign, and the sharper upper is 12 w. Consequently covering the entire A for this query by ordinary-ball traces each contained in A requires at least d/12 such balls.

Theorem B (robust mass leakage). For any actual open or closed ordinary 3D Euclidean ball B, let
 m=mu(B intersect A), ell=mu(B minus A).
If m>=96w, then

                   ell >= m³/(1440 d² w²).              (2)

In particular when one ball captures an absolute constant fraction of the largest shell-band mass dw, its false-positive mass cannot tend to zero relative to that mass. More generally, for any fixed number of balls, capturing a fixed positive fraction of the full x=y=0 band as L grows requires a nonvanishing relative false-positive mass in their union. These statements concern actual spheres, not only a bounding-box or tangent-plane approximation.

## 1. Physical cross-section lemma

Let B have physical center (c_x,c_y,c_z) and radius r. Its exact sphere power on the saddle, with C0=r²-|c|², is

 f(X,Y)=C0+2c_x X+2c_y Y+2c_z XY-X²-Y²-X²Y².           (3)

For open B, included points have f>0, excluded points f<=0; for closed B they have f>=0 and f<0 respectively. In either convention the power at an included point exceeds that at an excluded point strictly.

Fix one equal-sign quadrant, writing X=x+sigma xi, Y=y+sigma v where sigma in {+1,-1} is fixed and xi>0 for our selected X. For this X the exact function of v is

      f(X,y+sigma v)=constant(X)+2D(xi) v-A2(X) v²,
      A2(X)=1+X² in [1,2],
      D(xi)=sigma(c_y+c_z X-(1+X²)y).                  (4)

All data X values lie in [0,1/7], justifying the stated bounds on A2. Crucially D is an ordinary polynomial of degree at most two in xi, independent of which Y-probe is tested. We allow both signs of its quadratic term and both sign quadrants; no monotonicity assumption or restriction on the physical center or radius is made.

Suppose B includes one point p_s=(X_s,Y_s,X_sY_s) from the band in each of five splits in this quadrant, put xi_s=|X_s-x|, eta_s=|Y_s-y|, index them so
        0<xi_1<xi_2<...<xi_5,
and assume xi_(s+1)/xi_s>=256. Since T/2<xi_s eta_s<2T, the eta_s strictly decrease. Assume B excludes the following outside-band probes:

* For every s a lower probe (X_s,Y_s^0,X_sY_s^0), with |Y_s^0-y|<=eta_s/16. The special exact choice Y_s^0=y is allowed.
* For s=2,3,4,5 an upper cross probe (X_s,Y_(s-1),X_sY_(s-1)).

All of them are actual product-support points when their coordinate values belong to its coordinate sets. They lie outside (1): the lower probe has absolute product at most xi_s eta_s/16<T/2; the upper probe has positive product xi_s eta_(s-1)> (xi_s/xi_(s-1)) T/2 >=128T>2T.

Use exact power comparisons in (4). Writing v0=sigma(Y_s^0-y), the included value at eta_s is strictly above the excluded value at v0, and eta_s-v0>0. It follows that
       D(xi_s)> A2(X_s)(eta_s+v0)/2
              >=15 eta_s/32 > T/(5 xi_s).
At s>=2, the included eta_s has greater power than the excluded upper value eta_(s-1)>eta_s, so reversing the difference sign gives
       D(xi_s)< A2(X_s)(eta_s+eta_(s-1))/2
              <4T/xi_(s-1).

Now interpolate the degree-at-most-two polynomial D at xi_3,xi_4,xi_5 and evaluate at xi_1. Since these three positive node values are separated by factors at least two and xi_1<xi_3, each absolute Lagrange coefficient at xi_1 is at most four. To see this directly, each node gap |xi_u-xi_v| is at least half the larger of the two nodes, while each numerator factor |xi_t-xi_1| is at most xi_t; pairing numerator and denominator factors gives at most 2*2 (or a smaller ratio). For nodes s=3,4,5 the positive lower bound and upper bound above give |D(xi_s)|<4T/xi_2. Therefore
      D(xi_1) <= sum_s |L_s(xi_1)| |D(xi_s)|
               <48T/xi_2.

This contradicts D(xi_1)>T/(5xi_1) together with xi_2/xi_1>=256>240. We have proved: whenever an actual ball includes such five separated band points, at least one of these nine physical cross probes is included as well. This is a geometric statement for true power functions; cross points use the Cartesian-product structure before checking their saddle lift.

## 2. Exact contained traces

For any point with first-difference x-position i from q, its positive xi has magnitude between (6/7)8^(-i) and (8/7)8^(-i). If two such positions differ by at least three, their xi values in the increasing-distance order are separated by a factor at least (6/8)*8³=384>256. Therefore if a trace-contained B hit at least thirteen distinct split positions in one equal-sign quadrant, choose points from the first, fourth, seventh, tenth and thirteenth of those positions in their distance order. Consecutive positions differ by at least three, so they meet the five-point hypothesis of section 1. The lower probes Y_s^0=y are actual support points and the upper cross points are in the support because it is the full coordinate product. All are outside A, and trace containment would exclude all of them, contradiction.

Thus at most twelve splits can be hit in each sign quadrant. Every such split block contains mass w (or zero when its required query bit signs are not equal). This proves Theorem A, for both finite product stocks and the infinite product law, simultaneously for open and closed ordinary balls. It also proves the stated exact decomposition lower for the full zero-address band: it contains every valid split, all positive, of total mass dw.

The obstruction is not a claim about an ordinary ball hitting part of a shell that also has false positives. That is handled quantitatively next.

## 3. Turn the physical probe contradiction into positive leaked mass

The band A at a fixed query has at most d disjoint block rectangles, each of mass w. Let B be arbitrary with m=mu(B intersect A)>=96w and define

                   eta=m/(2dw),                       (5)

so 0<eta<=1/2. Call a block good when its physical hit mass is at least eta w. The nongood blocks together contribute less than d eta w=m/2. Since a good block's hit mass is at most w, there are at least m/(2w) good blocks.

Partition the good block positions by the common-sign quadrant and by first x-difference index modulo three, giving at most six classes. In each class sort by increasing xi scale and form disjoint groups of five consecutive members, discarding any final leftovers. There are at least (m/(2w)-24)/5 >= m/(20w) such groups, using m>=96w. For any possible choices of points in five of these separated blocks, all consecutive first x-distance ratios are at least 384, so the lemma of section 1 applies.

Fix such a group of five. Independently for s=1,...,5 sample a label p_s from the actual conditional probability law of B intersect its good block. In the finite setting this means uniform choice among the finite actual hits. Each choice is supported on a Cartesian prefix rectangle of total mass w with relative hit probability at least eta. Its two coordinate marginals have densities at most 1/eta with respect to the normalized corresponding one-axis prefix-cylinder laws (because restriction to B followed by normalization has joint density at most 1/eta). Different s choices are independent.

For each lower probe choose Y_s^0 independently from the coordinate cylinder sharing the first j_s+1 bits of the query address y. For a finite stock replace j_s+1 by min(j_s+1,n); if j_s=n this makes Y_s^0=y exactly. These cylinder choices belong to the actual coordinate stock/support. Their distance from y is at most 8^(-(j_s+1))/7 (or zero for the finite endpoint), while eta_s=|Y_s-y| >=(6/7)8^(-j_s). Hence |Y_s^0-y|<=eta_s/48<=eta_s/16. The combined lower-probe rectangle is disjoint from the band for all such coordinate pairs by the same product bound. Its mass is at least w/2: the X prefix length is i_s, and the new Y prefix length is at most j_s+1. The distribution of the actual random lower probe (X_s,Y_s^0) has density at most 1/eta relative to the normalized product law on this rectangle.

For each upper probe s>=2 use X_s and Y_(s-1) from the independently selected hit points. Its product rectangle has mass
              2^(-i_s-j_(s-1))
            = w * 2^(i_(s-1)-i_s) >= w.
It is entirely outside the band (the two chosen x scales are separated, have the same sign quadrant, and xi_s eta_(s-1)>2T uniformly over these two cylinders). Because its two marginals come from independent different sampled labels, the probe's distribution has density at most 1/eta² relative to the normalized product law on this rectangle. Thus both types of probe have density at most 1/eta² relative to normalized laws on rectangles entirely outside A and of mass at least w/2.

For every realization of the independent included labels and lower probes, the physical cross-section lemma implies at least one of the nine probes belongs to B. Consequently by the union bound at least one of the nine individual probe-hit probabilities is at least 1/9. The probability-to-measure density bound just established implies that the corresponding actual outside-band rectangle contains leaked mass at least

                   (1/9) eta² (w/2) = eta² w/18.       (6)

This does not require any interior clearance assumption on the included ball hits, and it also applies to the finite support with exact boundary conventions. Using independent probe distributions rather than just a single cross point is important: a single outside probe on an infinite product law might itself only have mass zero.

For different disjoint groups of five, all their possible leaking rectangles use X coordinate cylinders belonging to distinct first-difference positions of the form "first differing bit from x at i" (and a definite sign). Distinct such cylinders are disjoint. Hence the particular leakage rectangles selected via (6) are disjoint across the groups; their actual leaked masses may be added. The at least m/(20w) groups together give

       ell >= (m/(20w)) (eta² w/18)
            = m eta²/360
            = m³/(1440 d² w²),

as claimed in (2). Every calculation uses the true product measure and actual ball trace. There is no assumption that points of B inside the individual blocks are uniformly distributed; the marginal density bound specifically accommodates arbitrary hit subsets.

## 4. Consequences for shell-to-ball approximation

At the zero-address query, all d split blocks are real and equal-sign eligible, so mu(A)=dw. For every ordinary ball capturing m>=alpha dw for any fixed alpha>0, once d>=96/alpha, equation (2) gives
       mu(B minus A)/mu(A) >= alpha³/1440.

For any fixed integer C>=1 balls whose union captures at least alpha mu(A), one of them individually captures at least alpha dw/C. At sufficiently large d their union leakage, which includes that ball's leakage, is at least
       (alpha/C)^3 mu(A)/1440.
Thus a bounded number of actual single balls on this same physical product stock cannot even approximately represent a constant fraction of the positive shell band with a vanishing relative false-positive error. The exact-contained statement is stronger in the zero-leakage limit and gives an explicit linear-in-d number of pieces.

This is a scoped rigorous geometric obstruction to the obvious transfer of our new all-scale shell hardness into ordinary single-ball C1/C2 by covering each shell range with a constant number of ball ranges, or by accepting negligible label leakage on this same physical product stock. An alternative data re-embedding could change the cross-point geometry; other ordinary-ball high-overlap hard stocks are not constrained by this result. The independent shell/slab lower is unchanged.

## Exact control
The native replay uses exact rational ordinary-ball power on explicit five separated first-difference block families, for both positive and negative coordinate quadrants. It varies actual physical sphere centers/radii, chooses open and closed inclusion conventions, verifies the degree-two interpolation identity and power comparisons, and computes the finite conditional cross-probe probabilities/density bounds on genuine Cartesian prefix sample rectangles. The full measure theorem is analytic/probabilistic and does not rely on interpreting the finite probe sample as a substitute for the whole Cantor law.
