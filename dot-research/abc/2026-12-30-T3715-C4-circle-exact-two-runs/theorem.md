# Exact trace system and strong-net constants on a circular stock at fixed noncircular aspect

## 1. Model and result

Fix any exact aspect kappa>=1; allow translation, rotation and arbitrary positive uniform scaling of that aspect (the two physical semiaxes are NOT individually fixed). On any n distinct sites on one geometric circle, the literal finite trace family is precisely:

* for kappa=1, arbitrary unions of at most ONE cyclic interval of the site order;
* for **every** kappa>1, arbitrary unions of at most TWO cyclic intervals of the site order.

Empty and whole-stock traces are included. This classification holds for open or closed ellipse tests, with strict actual witnesses for every permitted trace. Consequently for integer threshold 1<=k<=n, the exact primal strong hitting number is
    tau_1(n,k)=ceil(n/k)                          (kappa=1);
    tau_kappa(n,n)=1                             (kappa>1);
    tau_kappa(n,k)=ceil((n-e)/(q+1))               (kappa>1, k<n),
where q=floor((k-1)/2) and e=k-1-2q ∈{0,1}.
For the closed heaviness threshold |trace|>=n/R and any R>1, the worst over all finite circle stocks is exactly ceil(R) for kappa=1 and exactly ceil(2R) for every kappa>1. At R=1 both are one.

For the dual ground family of arbitrary ellipses of the prescribed aspect, with deep query points restricted to the same circle, the sharp worst leading constants as R→∞ are respectively R+O(1) and 2R+O(1), in the sense of matching upper and lower up to absolute additive constants.

In particular every pair on an arbitrarily large circular stock is strictly selectable by a true ellipse of ANY prescribed noncircular aspect, even kappa arbitrarily close to one. This yields K_n for the pair-trace graph, unlike the manuscript's two fixed **coaxial** metrics question. It obstructs a general linear shallow-pair-trace argument for the free-rotation/model even at small bounded aspect; it does not contradict the linear primal net order on this fixed carrier. DO NOT conflate fixing an aspect with fixing both individual semiaxis lengths.

## 2. Exact full quadratic / quartic projective correspondence

By a physical similarity reduce the carrier circle to unit circle. Choose a rational stereographic parametrization
    u(t)=((1-t²)/(1+t²), 2t/(1+t²)).
For the five-dimensional space of quadratics
    G(x,y)=c + lx x + ly y + u2(x²-y²) + v2 xy,
the function (1+t²)^2 G(u(t)) ranges over ALL real polynomials of degree at most four. Explicit basis numerators are
    (1+2t²+t⁴), (1-t⁴), (2t+2t³), (1-6t²+t⁴), (2t-2t³).
They are independent. For P(t)=p0+p1 t+p2 t²+p3 t³+p4 t⁴, the exact coefficients are
    u2=(p0+p4-p2)/8,  c=(p0+p4)/2-u2,
    lx=(p0-p4)/2, ly=(p1+p3)/4, v2=(p1-p3)/4.
The omitted sixth quadratic basis direction is the unit-circle equation F0=x²+y²-1, which vanishes identically on the carrier.

Any nonempty proper subset of the finite circular stock consisting of at most two cyclic runs has at most four desired sign transitions. Choose a stereographic cut avoiding all stock points (after rotating the representation of the circle if needed). Put one simple real root strictly in every sign-changing gap between consecutive finite ordered parameters. If the first and last signs in this linear order differ, include one extra root beyond one extreme parameter to implement the wrap transition. Total degree is then even and at most four. Multiply by the appropriate scalar sign. This polynomial has strictly negative values exactly on the selected labels. Empty/full sign patterns use constants. Apply the explicit lift G above; its signs on the circle are exactly the same. If its traceless quadratic part A=[[u2,v2/2],[v2/2,-u2]] vanishes, add an arbitrarily small nonzero second harmonic u' (x²-y²) to G, preserving all finite signs and guaranteeing A≠0.

For any prescribed kappa>1 put
    s=sqrt(u2²+(v2/2)²)>0,
    eta=(kappa²-1)/(kappa²+1)∈(0,1),
    epsilon=eta/s>0.
Now the genuine quadratic ellipse test
    F(x,y)=F0(x,y)+epsilon G(x,y) < 0
has positive-definite quadratic matrix I+epsilon A, its two eigenvalues being exactly 1+eta,1-eta. Consequently the aspect after completing squares is exactly sqrt((1+eta)/(1-eta))=kappa. On every carrier point F=epsilon G because F0 is zero, so multiplying by this possibly large positive epsilon has NO effect on the strict signs. If the desired trace is nonempty, the strict negative value at one selected point proves that the positive-definite quadratic describes a nonempty genuine ellipse rather than a point or empty conic. If the desired trace is empty, choose a distant actual ellipse instead. Whole-stock trace obtained the same way (or a sufficiently large ellipse). This proves all permitted patterns admit exact physical aspect witnesses for every kappa>1. No claim is made that the individual axes lengths of these separate witnesses coincide.

Conversely, after an arbitrarily small single uniform enlargement (for closed convention) or shrink (for open convention) about the ellipse's own center, the same trace on the finite circle stock becomes strict; its aspect is preserved. A nonidentical ellipse boundary intersects the carrier circle at at most four distinct points (Bezout, or the explicit degree-four numerator including the omitted parameter). Every signed change between cyclically consecutive strict stock labels forces a crossing on the intervening open circle arc; these arcs have disjoint interiors. Thus at most four sign changes, i.e. at most two cyclic runs. If the ellipse is a disk, F restricted to the circle is affine in x,y, hence at most two changes; every single cyclic run is realized by an affine threshold on the circular sites, itself a disk trace: for a unit vector w and chord value a0 in (-1,1), the disk with center w and squared radius 2-2a0 realizes w·p>a0. Constants cover empty/full. This establishes the exact classification including boundary ties.

## 3. Exact primal strong cost

For kappa>1, choose h>=1 marked sites as a candidate net. The unselected cyclic gaps between successive marked sites have nonnegative integer sizes a_1,...,a_h, sum n-h. When h>=2, the maximum size of a permissible avoiding trace is the sum of the TWO largest gap sizes: either may be zero, and both complete gaps themselves form a permitted union of two runs. With h=1 only the single gap n-1 is possible; thus h=1 suffices exactly at k=n.

Let T=k-1 and h>=2, and write q=floor(T/2) and e=T-2q. If the two largest gaps have sum <=T, the second largest is <=q, so the total gap capacity is at most T+(h-2)q=h q+e. Conversely the gap capacities q+e,q,...,q have top-two sum T, and one can reduce them to reach any desired integer sum <=h q+e without violating that condition. Such a gap composition is realizable by marking corresponding successive positions on any circular stock. A net of size h therefore exists iff n-h<=h q+e. For k<n the resulting smallest h=ceil((n-e)/(q+1)) is at least two (including the n=2,k=1 case), proving the exact formula. For disks the corresponding condition is every gap size<=k-1, so n-h<=h(k-1), yielding ceil(n/k), including k=n.

Take the heavy threshold k=ceil(n/R). For every n, the noncircular formula is <=ceil(2n/k)<=ceil(2R) and the disk formula is <=ceil(R). Conversely choose arbitrarily large even k and n=floor(Rk) with R>1. Then ceil(n/R)=k and k<n for sufficiently large k. For kappa>1 the formula is ceil(2(n-1)/k), tending to ceil(2R) and equal to it eventually (the unrounded values tend to 2R from below); the disk case gives ceil(n/k)=ceil(R) eventually. This proves the exact worst values even when R is not integral. At R=1 only the whole-stock trace is heavy, so a single mark suffices.

## 4. Sharp dual leading constants on the same circular carrier

Fix any finite ground family of m ellipses. There are only finitely many distinct query containment patterns on the circle, and it suffices to cover one circle point for each heavy pattern. Order those witnesses cyclically. Every ellipse has <=j cyclic interval components on this finite query stock, with j=1 (disks) or j=2 (other aspects), by Section 2 and individual strictification for boundary data. Let k=ceil(m/R) be the heavy depth threshold.

If no heavy witnesses, finish. Otherwise take one heavy witness p0 as cut. If an interval component is the whole circle witness list, choose its ellipse and finish. Among the interval components containing p0 choose the one going farthest clockwise from p0 and the one farthest counterclockwise. Their corresponding at most two ellipses together cover every part of every interval component through p0, because a cyclic interval containing p0 extends in these two directions with connected coverage. Charge these at least k initially incident components (at most one per ellipse). Thereafter order witnesses from the cut clockwise and repeatedly choose the leftmost still-uncovered heavy point, and the interval component through it reaching farthest right. Select its whole ellipse and charge every component through this point. None of the previously charged wrap components containing p0 can meet an uncovered point. Each newly charged component is a linear interval not containing p0, all its still-to-the-right witnesses through its endpoint being covered by the selected farthest-reaching interval; it can never be charged again at a later uncovered point. Every step charges at least k new components. At most jm components exist in total. Thus the number of selected ellipses is <=2+floor((jm-k)/k)<=jR+1. Counting a whole selected ellipse may cover additional interval components and never harms this proof.

For noncircular lower choose B consecutive disjoint blocks of m0 circular sites each, with one actual ellipse for every all-but-one pattern on each block. Such a pattern has at most two cyclic runs, hence is geometrically realized at the prescribed fixed kappa by Section 2. These ellipses are distinct because their traces are distinct (take m0>=3); no ellipse covers any other block. Total ground size Bm0, every block point has depth m0-1, and covering a block needs two ellipses (two distinct omitted labels suffice). For any large R set m0=ceil(R²)+2, B=floor(R(m0-1)/m0). Then all these points are globally heavy, since Bm0/R<=m0-1; the dual cover cost is >=2B=2R-O(1). For disks take B=floor(R) disjoint single-run block traces, one ellipse per block, each block requiring one, giving R-O(1). Other possible query patterns on the complete circle can only increase the cover requirement, while the upper handles all. This proves the asserted sharp leading dual constants without asserting an exact additive finite-R optimum.

## 5. Independent additional finite quartic table transfer to true strictly convex stocks

The same exact conic span also realizes ANY finite strict table y_i<P_j(t_i) for real quartic polynomials P_j, on a genuine strictly convex-position planar stock for rotated ellipses arbitrarily close in both axes and centers to one circle. Here unlike Sections 2–4 we allow small variation of the actual aspect and axis lengths from column to column; the following common-epsilon radial perturbation argument does not prescribe an exact common aspect for general nonzero row heights.

Make abscissas distinct by finite strict perturbation if necessary; rationalize all finite data preserving signs. A common affine reparametrization of t_i can confine them to any chosen small parameter subinterval of the circle. Put H_i=(1+t_i²)^2, and define G_j by the exact lift in Section 2 for the polynomial -P_j. For one common epsilon>0 write
    p_i = (1+epsilon y_i/(2 H_i)) u(t_i),
    F_j(p)= F0(p)+epsilon G_j(p).
Then exactly F0(p_i)=epsilon y_i/H_i + epsilon² y_i²/(4 H_i²), while G_j(p_i)=G_j(u(t_i))+O(epsilon)=-P_j(t_i)/H_i+O(epsilon). Thus the signs of the actual F_j(p_i) agree with y_i-P_j(t_i) at sufficiently small epsilon by the finite strict comparison margin. Each matrix I+epsilon A_j is positive-definite and F_j(0)<0 for small epsilon, giving a genuine ellipse arbitrarily close to the original circle. Points remain in strictly convex position: at epsilon=0 every u(t_i) is uniquely exposed by its own tangent support normal, with finite positive gaps over the other sites, so all these strict support differences persist after the tiny perturbation. Rational data and rational epsilon yield rational site and conic coefficients.

As an explicit diagnostic, on a tiny monotone convex circle arc take four consecutive rational roots r1<r2<r3<r4, P_A=product(t-r_i), P_B=-P_A, and five ordered samples t before/between/after the roots with y_i=0. The actual two ellipses realize the full exclusive word ABABA, on a single monotone arc (all sample t in (1/4,1/3), if desired). The fixed-aspect circle construction already realizes this, but arbitrary quartic nonzero-height comparison tables also transfer by the radial argument. This demonstrates why the coaxial/axis-parallel convex carrier exclusion of five terms has to be changed for arbitrary rotations. In particular any finite strict maximum-envelope winner schedule of actual quartic polynomials transfers to a rotated-ellipse singleton-incidence word on a strictly convex-position stock, by choosing row heights between the winning and second-largest values before applying the transfer. No unproved sharp asymptotic real quartic-envelope result is inferred from this reduction.

## 6. Independent exact controls

replay.py enumerates all <=4-transition cyclic masks for actual rational unit-circle stocks of sizes 5,9,12, checks the quartic numerator formula exactly, and checks strict actual fixed-aspect signs and positive-definite eigenvalue ratios at kappa=1+10^-20, 3/2,2,100 using rational squares (epsilon=eta/sqrt(s²), so the true signs on the circle reduce exactly to G). This includes 1,482 admissible cyclic masks and 66,224 exact fixed-aspect strict score sign comparisons. Independent exhaustive support-set hitting checks against all admissible masks for n<=10 give 55 exact threshold numbers. Finally 19 genuine quartic table embeddings use actual rational SPD conic scores and strict convex exposure, including the ABABA diagnostic; there are 1,144 strict sign and 1,316 strict point-exposure comparisons. The finite computations validate the geometry and exact threshold formula; the constructions and combinatorial arguments give the full universal assertions.
