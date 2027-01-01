# A3 — exact ellipse axis-ratio transition for the actual universal noncrossing length equality

## Theorem

Let E be a Euclidean ellipse with semiaxes a≥b>0. For every finite distinct stock P⊂E, let U(P),C(P) be the true minimum total Euclidean length of an undirected strict all-ordered-pairs navigating graph, unrestricted and plane respectively. Then

    [U(P)=C(P) for every finite P⊂E]    iff    a/b≤sqrt(2).

The threshold is included. For a/b≤sqrt(2) the previously proved universal navigating-rim criterion on ellipses and the independent A3 rim-length equality theorem apply; every unrestricted length optimum is actually plane. For every a/b>sqrt(2) we now give genuine seven-site stocks lying on that very ellipse, with C>U. The negative direction is not a mere rim failure or a Delaunay/greedy-restricted optimum. It answers this natural full ellipse subclass exactly and does not determine the general strict-convex length coefficient outside it.

## 1. Parameters and actual seven points on the specified ellipse

Scale uniformly so b=1, and write K=a²>2. Choose

    max(0,(3−K)/(K−1)) < c < 1/(K−1).

This interval is nonempty for every K>2. Let q=sqrt(1−c²)>0, and define the right and left macro-sites R=(a q,c), L=(−a q,c), the top T=(0,1), bottom B=(0,−1). Write

    h=a q,       H=2h,
    A=sqrt(h²+(1−c)²),       D=sqrt(h²+(1+c)²).

Then H is the horizontal macro chord length, A the common top-side distance, and D the common bottom-side distance. The inequalities needed below are all strict:

    D²=K+1+2c−(K−1)c² >4,   D>A,   H<2A,   A<H.

Indeed the first inequality is the positive interval between roots (3−K)/(K−1) and 1 for D²−4; our chosen c lies there and is positive. D²−A²=4c>0. H<2A because A²=h²+(1−c)²>h², and A<H follows from (1−c)²<3K(1−c²), valid for c>0 and K>2. Additionally the squared distance from a site of ellipse y coordinate y to bottom B is

    D_B²(y)=K+1+2y−(K−1)y²,

and its derivative 2−2(K−1)c is strictly positive at our chosen c. Squared distance to top T is D_T²(y)=K+1−2y−(K−1)y² and has negative derivative there.

Use unit-circle angles before x stretch by a. Let θ∈(0,π/2) have sinθ=c and cosθ=q. For a sufficiently small angular offset ε>0 take actual labeled sites at these angles, in cyclic order:

    R0: θ+ε;       R1: θ+2ε;
    T0: π/2−ε;     T1: π/2;
    L0: π−θ;       L1: π−θ+ε;
    B: 3π/2.

Every actual site lies exactly on the given ellipse, so the stock is strictly convex with no three collinear. The limiting macro positions are R,R,T,T,L,L,B. Actual R0,R1 are slightly ABOVE the base height c; L0,L1 are at/below c; T0 has positive horizontal coordinate near the top, and T1 is the actual top. Write W0 for the compulsory nearest-other edge union length.

## 2. Local distance comparisons

We list the inequalities responsible for all actual rows; each is eventually strict as ε decreases to zero with K,c fixed.

(a) At the right pair R1 has smaller distance than R0 toward each actual top or left site, and R0 has smaller distance toward B. For top and bottom the derivative signs at c given above suffice, with the R y-coordinate strictly increasing through its two labels. More formally on parameter angle θ, the derivative of squared distance at the right macro toward T is 2q[(1−K)c−1]<0, toward B is 2q[(1−K)c+1]>0, and toward the left macro L is −4Kqc<0. Each actual target tends to its macro, so these strict derivative signs hold uniformly for the short angular interval between R0 and R1, by continuity. This proves the pair comparisons.

(b) At the left pair L0 has smaller distance than L1 toward each actual top or right site, and L1 has smaller distance toward B. This is the reflected comparison of (a): as y increases at fixed side of the ellipse near c, distances to top and opposite macro decrease, while distance to bottom increases. The left pair's angle increases while y decreases.

(c) T0 has smaller distance than T1 to each actual right site, and T1 has smaller distance to each actual left site. This follows from T0's positive x offset of first order ε and its y displacement of second order, with the actual target macro having x=±h nonzero. T1 is strictly closer to B than T0. For the latter write y=cosε at T0; its bottom squared-distance gap from T1 is

    D_B²(y)−4=(1−y)[K(1+y)−3−y]>0

for y sufficiently near 1 because K>2.

(d) L0 is closer than R0 to B since L0 has y=c and R0 has strictly greater y in the interval where D_B² increases. Conversely R0 is closer than L0 toward both actual top targets. Toward T1 this follows directly from the strict decrease of D_T² as y increases. Toward T0, compare the difference of squared distances to T1 and to T0:

    |R0−T0|²−|L0−T0|²
     = |R0−T1|²−|L0−T1|² −2(T0−T1)·(R0−L0).

The first difference is negative, and the second term is negative too for small ε because T0−T1 has positive horizontal displacement of first order ε, vertical displacement of second order, while R0−L0 has strictly positive limiting horizontal component 2h and vertical displacement tending to zero. Thus this reversal of pair comparisons is strict for the actual finite sites.

All comparisons between different macro lengths A,D,H,2 that we use are strict limiting comparisons from §1, and every within-cluster distance tends to zero. The proofs use the stated derivative comparisons only where limiting macro distances agree, so no comparison is inferred from a limiting equality.

## 3. Forced edges and actual free solution

The exact compulsory nearest-other union for sufficiently small ε is

    F={R0R1, T0T1, L0L1, T1B}.

Each of the three close pairs has its own unique nearest other label. For B, the distances to R/L sites tend to D>2, T0 is strictly farther than 2 by §2(c), and T1 is exactly at distance 2. Thus T1 is B's unique nearest other site, forcing T1B. All four edges must occur in every strict navigator.

Buy the following three additional edges:

    U_+={R1T0, L1T1, R0L0}.

They genuinely make F+U_+ a navigating undirected graph. Here is a complete verification by source and target groups (an own-cluster nonself target is direct by F):

- R0: its forced helper R1 improves every top and left target by (a). Its additional helper L0 improves B by (d).
- R1: R0 improves B by (a). T0 improves both top targets by the close-top property and both left targets because A<H.
- T0: T1 improves both left targets and B by (c). R1 improves both right targets by the close-right property.
- T1: T0 improves both right targets by (c), B pays the bottom row directly, and L1 improves both left targets by the close-left property.
- L0: L1 improves B by (b). R0 improves both top targets by (d) and both right targets by the close-right property.
- L1: L0 improves both top and right targets by (b). T1 improves B because |T1B|=2<D.
- B: T1 improves every right and left target because A<D, and both top targets by the close-top property.

Thus all 42 actual ordered rows are covered. In particular

    limsup_(ε→0) (U−W0) ≤ 2A+H.

The horizontal chord R0L0 crosses the compulsory T1B; we will prove such a crossing really saves cost compared to all plane graphs, not merely this displayed choice.

## 4. Exact limiting price of both genuine optimizations

Each of the four R/L vertices has an actual row unserved by F:

    R0→B,    R1→T1,    L0→T1,    L1→B.

For the two rows toward B this follows from its pair comparisons (a),(b); for the top rows from the opposite pair comparisons. Their only F incident edge is the pair edge. Thus every actual feasible graph must buy at least one optional edge incident to each of these four R/L vertices.

Moreover the row T0→R0 can only use an actual R candidate besides T0: the forced helper T1 is farther from R0 by (c), both L candidates have limiting distance H>A to R0, and B has limiting distance D>A. Hence every graph buys T0R_i for some i. Symmetrically the row T1→L0 cannot use T0 by (c), cannot use B by D>A, and cannot use an R candidate by H>A; some T1L_j must be bought. These two top-side purchases are distinct, with prices tending to A each, and together touch at most two of the four R/L vertices. Therefore at least two R/L vertices still require optional incidence other than those purchases.

If any additional horizontal R-L edge is bought, the additional price is at least H−o(1). If none is bought, each further optional edge is incident to at most one R/L vertex: the same-cluster pair edges are already F, so a new edge incident to R/L goes to T0,T1 or B. There must be two further such edges, each price at least A−o(1) because its macro length is A or D. Since H<2A, this yields in every case

    liminf_(ε→0) (U−W0) ≥ 2A+H.

Together with the literal free graph, lim(U−W0)=2A+H.

For any plane graph, all four possible R-L edges are forbidden by the mandatory vertical T1B. The actual endpoints lie strictly on opposite sides of x=0 and have y near c∈(0,1), so the crossings with the finite vertical segment are proper for small ε. Thus the four R/L active rows force four distinct optional edges, at least one incident to each such vertex, no single purchase can serve two of them. Each costs at least A−o(1). This gives liminf(C−W0)≥4A.

A literal plane solution attaining the matching limiting upper cost is

    F ∪ {R0T1, R1T0, L0T1, L1T1}.

The right top-side edges are nested in hull order; the left two share T1; all are noncrossing with the vertical T1B and the compulsory close-pair sides. R0 now improves B via T1 (2<D), replacing its former horizontal helper. L0 now improves top targets by the close-top T1 and right targets because A<H. All other source comparisons from the previous explicit free solution remain true (T0 and T1 retain their necessary opposite-side group helper, and B retains T1). This is again an exact all-row plane navigator. Hence lim(C−W0)=4A.

The resulting true residual ratio satisfies

    lim_(ε→0) (C−W0)/(U−W0)
        = 4A/(2A+H) = 2A/(A+h) > 1.                         (1)

In particular the actual C>U for every sufficiently small ε with K,c fixed. This proves the negative half of the ellipse threshold for every real K>2, however close to it. The argument did not require all unrelated pair distances to be distinct. If desired, a small additional generic perturbation of the finitely many angles on that exact ellipse avoids pair-distance coincidences while retaining the strict nearest, covering, crossing and separation comparisons. The gap C>U at each sufficiently small fixed ε also persists, since finitely many possible edge sets are present and all length inequalities between a chosen free upper and forbidden-plane lower have positive slack, and the proved mandatory/row necessities are strict.

For a/b≤sqrt(2) the full continuous normal-chord theorem in `A3-universal-rim-normal-curvature` proves universal navigating rims, including equality. Thus the prior theorem `A3-rim-navigation-exact-length-equality` gives universal U=C. This completes both directions of the original full ellipse subclass statement.

## 5. Quantitative lower near the critical aspect

In this construction A/h=sqrt(1+(1−c)/(K(1+c))). Varying c over its allowed open interval makes the limiting lower (1) largest as c tends downward to max(0,(3−K)/(K−1)). Thus the supremum over these explicit constructions equals

    2S/(S+1), where
    S=sqrt(2−2/K)     for 2<K≤3,
    S=sqrt(1+1/K)     for K≥3.

These are lower bounds on the true worst residual ratio for a fixed ellipse (not a global optimality assertion for the family across all possible stocks). As K=2+δ↓2, the lower expands as 1+δ/8+O(δ²). The positive gap can therefore be arbitrarily weak at the exact threshold but remains genuine for every supercritical aspect. At K=3 these formulas agree.

## 6. Exact controls and scope

The verifier samples rational points of the unit circle for c and a rational rotation through the small angle ε; x scaling by sqrt(K) realizes exactly the prescribed ellipse with rational K squared ratio. All orientation signs and squared distance predicates are exact rational values (positive x-axis scaling preserves orientation). It checks actual compulsory nearest choices, all free and plane rows, true proper crossings with T1B, and literal unique eligible helper clusters for the two necessary top rows. In addition it independently builds the full unpaid ordered-row incidence family, minimizes over actual optional-edge subsets by residual-mask DP (including all plane crossings and compulsory-edge blockers), and uses outward integer square-root intervals at scale 10^20 to certify a strictly larger actual plane lower price than the displayed free upper price in every bank.

Eight distinct rational K from 2.000001 through 100, two genuinely finite angular scales each, attain strict C>U by those rigorous intervals. The universal argument above is analytic and handles all real aspects, not only these controls. This theorem says nothing about the original strict convex global coefficient on arbitrary curves, nor whether the sharp universal rim condition from the other packet is a necessary condition for universal U=C on general smooth convex curves.
