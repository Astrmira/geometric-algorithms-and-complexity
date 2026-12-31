# C1: A fixed non-atomic maximal leading-log hard law on one smooth curve, flattening to a line

This is a genuine counterexample to the newly proposed fixed-law leading-log smooth-coordinate invariance and planar-tangent zero principles. It also separates smooth curve geometry from fixed area/length-AC law geometry: the law is singular, in fact carried by a zero-Hausdorff-dimensional compact set. It does NOT refute the originally stated countably C² rectifiable **absolutely continuous** law conjecture, and does NOT solve the all-mass-scale single-stock C1/C3 question.

## Statement and precise input

For μ compactly supported in R³ let H(μ,R) be the minimum finite number of support points hitting all ordinary open balls of μ-mass ≥1/R. Let h(μ)=limsup_{R→∞} H(μ,R)/(R ln R). Let h_iid be the same all-prefix leading coefficient in the preceding conjecture, with k actual labels and R=N/k. Open/closed finite traces agree by radius adjustment; measure leading coefficients agree by the small inward/outward radius and threshold sandwich already established in the conjecture note.

There exists one compact non-atomic probability μ, supported on a fixed embedded C∞ curve in an arbitrarily small patch of the ordinary unit circular cylinder, with

    h(μ)=1,     h_iid(μ,ω)=1 almost surely.             (1)

The support can have Hausdorff dimension zero. The curve can be chosen as a height graph over the horizontal circular coordinate, with every strictly positive derivative of its height function zero at every support parameter. Thus all finite-order curve jets at supported points agree with a horizontal circle at that height. All normalized tangent probabilities of μ are supported in the actual tangent LINE.

There exists an ambient C∞ diffeomorphism of neighborhoods of this compact support sending the whole curve to a line and this law to a probability μ_flat on that line. Then h(μ_flat)=h_iid(μ_flat)=0, even for arbitrary finite label stocks on the line (ordinary ball traces are intervals). In particular even the zero-versus-positive version of smooth-coordinate invariance is false, as is the proposed planar-tangent-zero principle. The stronger all-orders circular-jet assertion shows this is not merely a finite-order curvature mismatch. No arbitrary singular curve theorem is inferred.

The finite mathematical input is **the same known sharp point-side axis-parallel ellipse theorem in the user's main branch**, not a dual rectangle system. See main paper/geometric-transversals/chapters/09-switch.tex, Theorem "Threshold profile" (label thm:profile), b=1, for planar axis-parallel ellipses:

    F_ellipse(1/L)=(1+o(1)) L ln L as L→∞,

where one may choose a different finite point set for each L. See also main paper/geometric-transversals/chapters/01-grid.tex Theorem thm:main / thm:restricted for the weaker absolute Ω(L ln L) on true explicit ellipses with strict signs. The same 09-switch theorem gives the matching leading upper for ordinary 3D balls. No assumption about simultaneous multi-threshold stocks is made. Our independent new step is the fixed smooth carrier, private recursive focal transfer and fixed probability, not that finite ellipse theorem. If one uses only 01-grid rather than the sharp coefficient theorem, every argument below already gives a strictly positive leading coefficient and refutes both conjectures.

## 1. Exact rational circular-cylinder transfer with freely chosen vertical scale

Write E(t)=((1−t²)/(1+t²),2t/(1+t²)). Identify horizontal unit circle vectors with complex numbers of modulus one. Let a parent point p=(E_p,v_p) lie on the unit cylinder, E_p a unit horizontal vector. We will use rational circle vectors and rational heights throughout the finite construction, though the limiting support need not be rational.

Take any finite true planar ellipse instance with point coordinates (x_i,y_i), and a finite list of actual ellipses with centers (a,b), semiaxes A,B>0 and strictly signed traces:

    (x−a)²/A²+(y−b)²/B² < 1.

By a tiny perturbation of this finite input retaining all strict signs, we may use rational distinct x_i, rational distinct y_i, rational ellipse parameters with positive semiaxes. For an original open ellipse whose exterior labels touch the boundary, first shrink its two semiaxes by a common tiny factor preserving every interior label, so all exterior labels become strictly outside. There are finitely many distinct traces; choose one such witness for each required trace. This allows arbitrary subsequent small rational perturbations preserving the entire chosen family and its finite lower bound.

With λ>0,H>0 define true cylinder child points

    P_i=(E_p E(λ x_i), v_p+H y_i).

For an ellipse as above set

    s=H² B²/(4 λ² A²)>0,
    c=(s E_p E(λ a),v_p+H b),
    r²=(1−s)²+H² B² >0.

This is one genuine finite-radius Euclidean ball; all points, centers and squared radii are rational whenever the finite inputs/scales and parent are rational. For every actual child, direct Euclidean subtraction gives

    (|P_i−c|²−r²)/H²
      = (y_i−b)²−B²
          +(B²/A²)(x_i−a)²/[(1+λ² x_i²)(1+λ² a²)].   (2)

Indeed the exact identity 1−E(u)·E(w)=2(u−w)²/[(1+u²)(1+w²)] yields the last term. The normalized power in (2) tends to the strictly signed ellipse power multiplied by B² as λ→0, **independently of H**. Thus choose one sufficiently small rational λ for the entire finite ellipse table, allowing subsequently arbitrary positive rational H as small as desired.

For any actual point X=(E,v) on the whole unit cylinder, not just mapped representatives, that same ball has actual power

    |X−c|²−r²=(v−v_p−Hb)²
                 +2s[1−E·(E_p E(λ a))]−H² B².       (3)

The angular term is nonnegative. Consequently its cylinder trace is contained in the genuine vertical interval (v_p+H(b−B),v_p+H(b+B)). This exact fact is the crucial inter-parent separation: arbitrarily close to a private focal sphere of radius one, these balls can still realize a full-log finite ellipse table, yet their true traces can be isolated by the parent height windows. If H/λ→0, all centers approach (0,0,v_p) and all radii approach 1 from below after H sufficiently small, since H² B²/s=4λ²A²<1 for small λ. In particular r²−1=−2s+s²+H²B²<0 for small enough λ,H. The limiting unit ball centered on the axis at v_p has cylinder power (v−v_p)². It strictly excludes every other vertical window. No false containment in the actual sphere is asserted for the support between those windows.

We may start in an arbitrarily short fixed angular arc, with all heights |v|<1/8, and choose all horizontal center offsets s<1/8 and radii>3/4. Then all selected witness balls also have a common fixed strict interior point, indeed contain the open ambient origin ball of radius 1/2 after these bounds. This extra common-kernel property plays no role in the strong lower bound.

## 2. Build one infinite nested hierarchy entirely on the fixed cylinder

Use a compact coordinate rectangle (t,v) within the chosen small angular patch, with t the rational stereographic circular coordinate E(t). Start with one rational parent representative in its interior and call this generation 0, with P_0=1 parent. At any stage there are finitely many parent rectangles with disjoint horizontal projections and also disjoint vertical projections, each representative interior. All previously selected ball traces have already been made strictly constant on every one of these parent rectangles (meaning constant on their genuine cylinder images).

At generation j≥1 there are P_{j-1} parents. Choose an integer L_j→∞ so large that

    ln L_j ≥ j(1+ln P_{j-1}).                         (4)

Use the finite ellipse theorem to choose a finite stock of m_j≥2 sites, with hitting number at threshold 1/L_j at least

    T_j ≥ (1−ε_j) L_j ln L_j,    ε_j→0.               (5)

For example choose ε_j=1/j for j≥2 and L_j large enough for that finite theorem. Use the same finite table at all parents of this generation. Strictify and rationally perturb as in Section 1. Finite m_j may be enormous; this is an existence theorem.

At each parent p choose a rational λ_p small enough for (2) to preserve every finite strict sign and for every resulting horizontal child representative to lie strictly inside its parent's horizontal interval. Use the composition of rational circle vectors; on the one small chart t is analytic, increasing in the angular argument. Distinct x_i therefore give distinct horizontal child coordinates within the parent. Since all parents' horizontal projections are disjoint, all child t coordinates are distinct globally.

After all λ_p have been selected, their finite horizontal child coordinate gaps have a positive minimum. Choose disjoint small provisional horizontal child intervals within their parents, with a positive minimum separation g_j between sibling intervals, and 0<g_j≤1/2. Further shrinking them only increases separation. Now independently choose rational vertical scales H_p as small as necessary to satisfy simultaneously the following finite conditions:

* all vertical child representatives are inside their parent's vertical interval; their heights are pairwise distinct because the y_i are distinct;
* the true vertical interval (3) for **every** selected ball at that parent has its closure strictly inside the parent's vertical interval, and the ball parameters obey the optional common-origin/radius bounds above;
* the vertical span of all sibling representatives at one parent is so small that, after shrinking vertical child neighborhoods, the span of their union is at most g_j^{j+1}.

Such H_p exist because all vertical offsets, including every b±B, are finite and scale linearly with H_p; shrinking H_p never invalidates the normalized strict signs in (2). Distinct heights allow choosing disjoint small vertical intervals for siblings. Different parents already have disjoint vertical windows. Thus every new true ball excludes every point in **all** other parent rectangle images by (3), not just their representatives.

Each new local witness has strictly signed incidence on all this generation's representatives (inside its parent by (2), outside by (3)). Each old witness also has strictly constant sign at each new representative, since representatives belong to the old closed rectangles on which its sign was preserved. There are only finitely many all-history witnesses and representatives at this stage. Continuity of the actual squared-distance powers lets us shrink all new child parameter rectangles about their representatives simultaneously, remaining strictly inside their parent, such that **every** past and present witness has its intended strict sign at **every actual surface point** in each closed child rectangle. We also shrink their diameters in ambient space to at most

    2^{-j} P_j^{-j},        P_j=P_{j-1} m_j,          (6)

and maintain the sibling vertical-span condition and disjoint horizontal/vertical projections. Shrinking does not violate any finite sign or interval containment requirements. This closes the induction for every finite generation. No ball from a future generation must preserve its sign outside its own parent except via the exact interval exclusion (3).

Let S_j be the union of the P_j actual closed child rectangle images, and K=∩_{j≥0} S_j. All S_j are compact nonempty and nested. Every infinite address of child slots gives one point of K by (6); disjoint children make the map from the product of discrete finite address spaces injective, and uniform diameter convergence makes it continuous. It is onto K by compact nesting. Give all m_j children equal conditional probabilities independently at a fixed generation, defining μ as the pushforward of the product uniform address law. Thus every depth-j component has exactly mass 1/P_j. Since m_j≥2, the law has no atoms; its support is the entire compact K (every address neighborhood has positive cylinder mass). Also (6) gives Hausdorff dimension zero: for each d>0 the sum of the d-powers of covering diameters at level j is at most 2^{-jd} P_j^{1−jd}→0.

For every saved generation-j local witness, the trace on this entire K is **exactly** the union of the corresponding depth-j address components demanded by its original finite ellipse trace, and none elsewhere. This follows from the strict sign preservation on the closed boxes, not from replacing any support point by its representative in an approximate test.

## 3. The support lies on one C∞ flat-height curve, not merely a smooth surface

Because horizontal child intervals are disjoint, each horizontal parameter t of K determines a unique address and one actual height f(t). Thus K is a graph over a compact set A_* of stereographic angular parameters. The map f:A_*→R is continuous by the nested box construction. For t,t' in A_* first differing at generation j, they lie in different siblings of the same parent, so

    |t−t'|≥g_j,       |f(t)−f(t')|≤g_j^{j+1}.        (7)

In particular for each fixed m≥1 the quotient |f(t)−f(t')|/|t−t'|^m tends uniformly to zero as distinct t,t' approach one another: the first differing generation must tend to infinity because the finitely many horizontal gaps at the earlier levels are positive, and (7) bounds that quotient by g_j^{j+1-m}≤2^{−(j+1-m)}. The heights are also distinct for distinct t because every generation has disjoint vertical intervals.

Extend f to an interval containing A_* by the actual smooth step across each complementary gap (a,b) between its endpoint values f(a),f(b), constant outside the two outer support endpoints. The fixed step has all positive-order endpoint derivatives zero. On a gap its m-th derivative is bounded by C_m |f(b)−f(a)|/(b−a)^m. By (7)'s uniform little-o property these bounds go to zero as gap lengths tend to zero. Set all positive-order candidate derivatives to zero on A_*. They are continuous there, using the flatness on fixed neighboring gap endpoints when the gap does not shrink. Differentiability with value zero on A_* follows by the first-order uniform difference bound between endpoints in A_* and the mean-value estimate from a nearby gap endpoint when the other point lies in a gap; iterate for higher-order derivatives using the next gap derivative bound. This is the same elementary smoothstep argument as the previous fat-Cantor example. Hence the extension is genuinely C∞ and every positive-order derivative is zero at every t∈A_*.

The curve Γ(t)=(E(t),f(t)) is a regular C∞ embedded graph in the cylinder and contains K. At t∈A_* all its jets agree with the local horizontal circle Γ_0(u)=(E(u),f(t)); in particular the tangent line is horizontal and tangent to the circle, even at every supported point of this zero-dimensional law. For any x∈K and any blow-up radius tending to zero, all normalized displaced support points in the unit ball have distance O(r) from the tangent line at x (ordinary smooth-curve Taylor expansion and local immersion inverse). Thus **every** normalized tangent probability is supported on that line, without any tangent-measure regularity assumption.

The construction has no positive length-AC component, since K has Hausdorff dimension zero. It is compatible with the earlier sublog theorems for fixed area densities on the analytic cylinder and for analytic or rectifiable AC laws. In fact no analytic local curve carries positive μ-mass: an accumulation of equality points forces the analytic curve tangent to this smooth graph, so it locally is an analytic height graph in t; the flat derivatives at an accumulation parameter would force that analytic height function locally constant by the first-nonzero-derivative isolation argument, whereas f is injective on A_*. This observation is not needed for the lower bound.

## 4. Strong lower bound on all support points at an unbounded mass subsequence

Set R_j=P_{j-1}L_j. Every local ellipse witness of at least m_j/L_j sites becomes an actual ball of μ-mass at least

    (m_j/L_j)/(P_{j-1}m_j)=1/R_j,

by the exact trace preservation and uniform child masses. Given any finite hitting set of points of K for all these witnesses, restrict it separately to each of the P_{j-1} parent components. Project its finite selected support points in that parent to the distinct child slots that contain them. A hit of a local witness is necessarily in one of its actual selected slots, so these slots form an ordinary strong net for the corresponding original finite ellipse stock. At least T_j distinct slots, hence at least T_j selected support points, are required in each parent. Balls at this parent exclude all other parents. Consequently

    H(μ,R_j) ≥ P_{j-1} T_j
              ≥ (1−ε_j)R_j ln L_j.

By (4), ln L_j/ln R_j→1, giving h(μ)≥1. The upper h≤1 follows from the sharp finite 3D-ball theorem: for fixed R and ε>0 approximate μ by finite actual iid samples uniformly in all balls, choose finite strong nets at threshold (1−ε)/R, and use compactness to extract a limiting tuple of support points at that same bounded cardinality. For every open ball of mass ≥1/R choose a closed strictly interior ball of mass ≥(1−ε/2)/R; eventually its finite count is sufficient and the limiting tuple hits the closed inner ball, hence the original. A uniform finite VC approximation ensures this simultaneously for every ball along the extracted sequence. Thus H(μ,R)≤F_balls((1−ε)/R), in the usual probability-fraction notation, and the sharp asymptotic upper divided by R ln R is ≤1/(1−ε). Send ε↓0. This proves h=1. The use of compactness needs only finite cardinalities (pad tuples by repeated support points as desired).

## 5. Actual iid strong-net lower with summable failure probabilities

Fix an iid sequence of actual labels with this single law μ. For each j choose N_j increasing deterministically, so large that N_j/R_j→∞ and

    Pr(any depth-j component has fewer than
       (1−η_j) N_j/P_j labels in the first N_j)
       ≤ P_j exp[−η_j² N_j/(2P_j)] ≤ 2^{−j},

where η_j↓0 with 0<η_j<1/4. This is the binomial Chernoff bound for the genuine address components, no independence between component counts is required. Enlarge N_j if needed to make η_j N_j/R_j→∞. By Borel–Cantelli eventually every component has the asserted count at every chosen N_j. Set k_j=floor((1−η_j)N_j/R_j)≥1 eventually. Every saved local witness now has at least k_j actual iid labels since it contains at least m_j/L_j whole components. Any chosen strong net of actual sample labels hits those same genuine components, so the exact slot projection argument of Section 4 gives

    τ_{k_j}(P_{N_j}) ≥ P_{j-1}T_j.

Since N_j/k_j=(1+o(1)) R_j and R_j→∞, its normalized size tends from below to 1. This supplies the claimed almost-sure all-prefix limsup lower; the universal sharp finite stock upper is ≤(1+o_R(1))R ln R uniformly at all admissible thresholds, so h_iid=1. Even for each fixed j one can instead choose all sufficiently large N with an adjusted k(N) at that mass scale using SLLN on its finite components. Nothing assumes a dependent observation clock or a sequence of different probability laws.

## 6. Smooth flattening and conjecture outcomes

On the compact chosen cylinder chart, the coordinates (t,v,r) with r=sqrt(x²+y²) and t=y/(x+r) are an actual smooth ambient diffeomorphism on an open chart neighborhood with r>0 and x+r>0. Its inverse is (r E(t),v). Compose further with the smooth triangular change of coordinates

    (t,v,r) → (t,v−f(t),r−1).

It is a C∞ diffeomorphism onto its image with smooth inverse. It maps the entire graph curve Γ into the horizontal coordinate line and the support K into that line. For points or a law on a line, ordinary open/closed balls give only interval traces; sorted labels or one-dimensional mass quantiles provide actual strong nets of size O(R) at every threshold. Hence both leading coefficients drop from their maximal value 1 to zero under a single fixed ambient smooth change of coordinates. Combined with Section 3 this also refutes the stronger conjecture that planar (indeed linear) tangent probabilities suffice for a zero coefficient.

The independent uniform polynomial power-anticoncentration conjecture is NOT refuted: the present law has no positive dimension under this construction and violates every such condition. Each depth-j box carries mass 1/P_j and has diameter ≤2^{-j}P_j^{-j}; a normalized affine plane slab of that width around its representative contains its whole component. For every fixed α>0 this mass exceeds any fixed constant times the slab width^α along large j. This gives a precise reason why the anti-concentration hypothesis remains interesting rather than contradicted by the smooth-chart failure.

Finally (4) is an intentionally sparse sequence of mass scales. No positive lower coefficient at every scale, no original all-threshold C1/C3 closure, and no log-bit C2 claim follows. The genuinely surprising theorem is a fixed dimension-zero law on a single C∞ curve with maximal coefficient, despite every tangent probability lying on a line and every positive-order height jet zero at support. It shows that leading-log hardness can live in indefinitely amplified higher-order geometry invisible even to all finite jets, not just a disjoint collection of finite hard inputs of vanishing masses.

## Independent 3-generation exact rational control

check.js chooses a genuine rational 4-site finite ellipse stock with distinct x/y coordinates and 10 strictly signed true pair/triple witnesses; exhaustive mask covering gives hitting number 3. It builds three actual rational circular-cylinder generations (4,16,64 representatives) with fixed parent ancestry, strictly disjoint horizontal/vertical windows and explicit dyadic child-box margin certificates. It compares (2) to direct squared 3D distance, independently reconstructs the realized local masks and verifies 3,12,48 required slots at the three levels. All 210 actual witnesses have the real private vertical windows and common origin kernel. At every level it tests every historical witness against every actual new representative and bounds whole closed-box power variation by the certified margin; all later descendant signs and the flat sibling-span inequalities are tested. The finite rational check is a control of the recursive geometric mechanism, not a proof of the asymptotic finite ellipse theorem or of an infinite probabilistic lower bound.

Exact replay: {"assertions":17238,"baseLabels":4,"baseWitnesses":10,"baseHitting":3,"generations":[{"level":1,"parents":1,"children":4,"newWitnesses":10,"totalWitnesses":10,"netLower":3},{"level":2,"parents":4,"children":16,"newWitnesses":40,"totalWitnesses":50,"netLower":12},{"level":3,"parents":16,"children":64,"newWitnesses":160,"totalWitnesses":210,"netLower":48}],"cylinderFormula":840,"allHistoryTrueSigns":14280,"exactBoxMargins":84,"verticalIsolation":210,"flatSiblingGaps":21,"physicalCommonKernel":210,"physicalPowerTests":14280}.
