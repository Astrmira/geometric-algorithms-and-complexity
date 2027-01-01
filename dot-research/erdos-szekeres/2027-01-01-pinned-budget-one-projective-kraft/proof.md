# Exact pinned negative-gap budget one via two-pole projective product Kraft

Ordinary geometric Erdős–Szekeres weighted path dual and signed thin-composition research. This packet proves the full pinned mass bound when the local budget is one, with exact structural characterization and a product-prefix rectangle argument. It does not prove the bound for general pinned budgets or general signed tables. We also give an all-size negative control to an unjustified singleton-only extension.

## 1. Pinned budget and role in mixed signed composition

Fix a GP planar stock in increasing x order with two extreme endpoints a,b and a nonempty interior set P (all strictly between their x coordinates). Endpoint cup/cap step lengths U_xy,C_xy and H_xy=U_xy+C_xy refer to this whole pinned stock. For an increasing sequence J of some interior vertices (allow empty), consider the augmented sequence starting at a, following J, ending at b. With nonnegative integer costs t_p of interior points put

    G_ab(t) = max_J [Σ_(x,y consecutive in a,J,b)(H_xy−1)
                     − 1 − Σ_(p∈J)t_p].
    T = Σ_(p∈P) 2^(−t_p).

The baseline −1 is exactly the one connector contribution for a chain through the two pinned endpoints. With J empty, G≥H_ab−2. For any nonempty interior P, some triangle a,p,b is convex; its cup/cap split gives H_ab≥3 and G≥1. An empty gap has G=0.

Why pinned budgets matter: in a signed outer table of thin cluster composition, let δ_i be the nonempty local maximum net path score of child i; the exact outer effective cost is −δ_i. Nonnegative δ_i are positive anchors (including zero). Put S=Σ_(δ_i≥0)(δ_i+1) and Tneg=Σ_(δ_i<0)2^δ_i. Restrict an outer maximizing sequence to contain all positive anchors. Its score plus one, minus S, decomposes exactly into sums of pinned budgets for each interior negative-only gap between successive anchors, plus the analogous one-sided start and end budgets. Indeed positive connectors of cost δ_i supply their δ_i, all anchor-to-anchor bridges contribute baseline one each, and remaining path choices inside disjoint gaps are independent. For an interior gap, the negative-label cost t_i=−δ_i is a positive integer, and its surplus is precisely G_ab defined above (chain lengths between endpoints use only points between them in x order). Thus proving T≤G for these gaps bounds that part of mixed signed amplification. This packet settles exactly G≤1 (empty and budget-one interior gaps), not start/end or larger budgets.

## 2. Budget-one geometry forces nested anchored triangles

**Theorem.** If interior P is nonempty, G_ab(t)=1 if and only if (i) H_ab=3, and (ii) every interior point p satisfies

    t_p ≥ h_p := H_ap+H_pb−4.

For every stock satisfying H_ab=3,

    Σ_p 2^(−h_p) ≤ 1.                                      (1)

Consequently every budget-one pinned gap satisfies T≤1=G_ab(t).

Normalize the true stock by an affine transformation preserving increasing x order so a=(0,0), b=(1,0). If desired reflect y to exchange up and down; H is unchanged. If both sides of ab contain an interior point, those two points and a,b form a convex quadrilateral (a,b have extreme x, the other two are on opposite sides of their chord), so H_ab≥4. Therefore H_ab=3 implies every interior point is strictly above the chord (after reflection). A point p=(x_p,y_p) has 0<x_p<1,y_p>0.

Apply the projective map

    p ↦ (r_p,s_p)=(x_p/y_p,(1−x_p)/y_p).

Both coordinates are positive. They and the ratio t_p^ray=s_p/r_p=(1−x_p)/x_p are separately distinct across different points: equality of r corresponds to collinearity with a, equality of s with b, equality of ray slope to equal x. These are all excluded.

A point q lies in triangle a,p,b exactly when r_q≥r_p and s_q≥s_p. To check this, write original convex weights for a,p,b. The weight on p must be y_q/y_p, so x_q≥(y_q/y_p)x_p and 1−x_q≥(y_q/y_p)(1−x_p), which are exactly the two inequalities. Conversely they ensure the other two nonnegative barycentric weights. If both coordinates are comparable, one of the two triangles contains the other point. If they are incomparable, neither interior point lies in the triangle of the other and the anchors are x-extreme, so all four points are convex. Hence H_ab=3 means all transformed (r,s) pairs are totally ordered by both coordinates **in the same increasing order**, and conversely if all interior points are on one side and all transformed pairs are comparable, no convex four containing both anchors exists; there is a convex triple, so H_ab=3. We call this the nested stock.

## 3. Sending the anchors to infinity: exact rank meaning

For finite points above ab, the projective map has positive denominator and preserves ordinary convex-hull membership and hence convex position. In detail, if q=Σ μ_j p_j with μ_j≥0, Σμ=1, then under the map q'=Σ ν_j p'_j with ν_j=μ_j y_j/y_q≥0 and Σν=1. Conversely given ν, set μ_j=ν_j y_q/y_j; since r+s=1/y, the coefficients sum to one and recover q. Strict GP is preserved because the projective transformation is invertible on this open half-plane (its homogeneous linear transformation is nonsingular).

For a-pinned membership, q∈conv(a,S) if and only if its image lies in conv(S')+R_{≥0}(0,1). If original weights are λ at a and μ_j at other points, normalize as above: transformed r_q=Σν r_j, s_q=Σν s_j+λ/y_q. Conversely a representation this way recovers μ_j=ν_j y_q/y_j and λ=y_q times the vertical shift, whose sum equals y_q(r_q+s_q)=1. Therefore all finite vertices in a set with anchor a remain extreme exactly when the transformed finite points form the strict lower hull chain (cup in increasing r order). No finite vertex may belong to the upward closure of the hull of the other finite vertices. Distinct r and no collinearity imply precisely this lower-chain condition. Similarly b-pinned membership transforms to horizontal rightward closure conv(S')+R_{≥0}(1,0), so all finite points must form a strict left hull chain, i.e. cup in increasing s order using coordinates (s,r).

Write

    α_p = H_ap−2,
    β_p = H_pb−2.

Because H_ap is the max number of convex vertices with endpoints a,p (two maximal cup/cap chains share only endpoints), α_p equals the maximum **step count** of a transformed cup containing p among points q with original x_q≤x_p, or ray t_q^ray≥t_p^ray. Such convex anchored subsets have one anchor plus the finite chain, so subtracting two gives the step count. For β_p the angle condition is q with x_q≥x_p and hence t_q^ray≤t_p^ray, and transformed left-hull chain in increasing s. In the nested stock r,s increase together, and switching r and s reverses orientation while preserving point order, so this left chain is a cap in increasing r. Thus β equals the longest transformed cap step count containing p among the smaller-ray half of the stock.

## 4. Four threshold ranks and double prefix code

Treat the transformed points ordered by their distinct r. Let τ_{ij}=(s_j−s_i)/(r_j−r_i) be pair slopes. They are never equal to either endpoint ray threshold t_i^ray,t_j^ray: otherwise those two distinct rays coincide. In the dual diagram lines ℓ_i(τ)=s_i−τr_i, the pair crossing has both lines at the same nonzero height relative to the origin line. Hence a pair event τ_ij is strictly before both endpoint thresholds (above-origin crossing), or strictly after both (below-origin crossing).

Define four nonnegative rank lengths at p:
* A_p is the longest incoming cup ending p using slopes <t_p^ray.
* D_p is the longest outgoing cap starting p using slopes <t_p^ray.
* B_p is the longest outgoing cup starting p using slopes >t_p^ray.
* C_p is the longest incoming cap ending p using slopes >t_p^ray.

Then α_p=A_p+B_p and β_p=C_p+D_p exactly. For α, any eligible cup through p has its earlier vertices of r smaller and at least its ray slope, so the immediate incoming chord has slope <t_p^ray; its outgoing chord to larger r has slope >t_p^ray. Monotonic cup slopes give the asserted inequalities throughout the two halves. Conversely any incoming cup counted by A has all its earlier vertices q with ray t_q^ray>t_p^ray: the chord q→p has slope <t_p^ray as a weighted average of its consecutive slopes, so at t_p^ray its line ℓ_q is above zero. Likewise any outgoing cup counted in B uses only greater-ray points because its chords have slope >t_p^ray and these points are to the right. The two maximizing chains concatenate strictly at p (one set of slopes below, then above threshold). This proves both eligibility and equality. For β, the same argument with upper chain below origin gives incoming cap slopes >threshold and outgoing cap slopes <threshold, which concatenate in strictly decreasing order, with all their other rays strictly smaller. Endpoints and empty half-chains are allowed.

Now perform the usual two-coordinate slope scan in increasing τ. Start each p at (0,0). At edge i<j (in transformed r order), update

    X_j←max(X_j,X_i+1),   Y_i←max(Y_i,Y_j+1).

Record each coordinate increase as that many zero or one bits on the updated point's trajectory, and keep its word only up to its own ray threshold. At that threshold the coordinates are exactly A_p,D_p by the standard maximum-chain dynamic recursion (the reverse of a cap starting p follows increasing event times in decreasing index order). One may skip all below-origin events: each such event involves two points past their thresholds, so cannot alter any point still before its threshold; all events updating a point before its threshold involve only points still before theirs. Induction on the scan proves the same truncated ranks. At an above-origin crossing i<j, the coordinates immediately after the event satisfy X_i<X_j and Y_i>Y_j. These positions are strictly incomparable and both lie within the retained trajectories before their thresholds. Therefore their pre words cannot be prefixes of each other: along identical word prefixes all positions lie on a single coordinate-monotone trajectory and are comparable.

Likewise scan in decreasing τ from zero coordinates. Update outgoing cup and incoming cap coordinates

    X_i←max(X_i,X_j+1),   Y_j←max(Y_j,Y_i+1).

Retain words until each point reaches its threshold descending. Their lengths are B_p+C_p by the descending recursion. One may skip above-origin events by the symmetric argument. For a below-origin crossing both retained trajectories contain the strictly opposite inequalities, so their post words cannot be prefixes of each other.

Associate to each finite binary word its standard half-open dyadic interval in [0,1), of length 2^(−word_length). Associate to p the rectangle in [0,1)^2 formed by its pre and post intervals, of area

    2^(−A_p−D_p−B_p−C_p)=2^(−α_p−β_p)=2^(−h_p).

For every pair of distinct points the crossing is above or below origin. In the first case pre words have incompatible prefixes, so first-coordinate intervals disjoint; in the second case their second-coordinate intervals disjoint. Thus the rectangles are pairwise disjoint (including empty words, which represent [0,1)). Their total area is at most one. This proves (1). No unproven generalized Kraft extension is used.

## 5. Exact budget-one price characterization

Necessity: J empty gives H_ab−2≤G=1, so H_ab=3. The singleton J={p} has pinned score

    (H_ap−1)+(H_pb−1)−1−t_p
       = 1+α_p+β_p−t_p.

Thus G=1 forces t_p≥h_p.

For sufficiency, assume H_ab=3 and t_p≥h_p for all p. On its nested transformed stock, for any original interior indices p<q we have

    H_pq ≤ β_p+α_q.                                       (2)

Indeed select a maximizing convex subset with original x endpoints p,q, of cardinality H_pq; transforming it preserves convex position as proved above. It lies within the angular interval between p and q. Its transformed lower r-hull contains q, because the ray line through q has smallest slope among this subset and all other points strictly above that line (a supporting line of the hull from below). All lower-hull points have original x≤x_q, so the entire lower chain containing q is eligible for α_q. Its transformed upper r-hull contains p, because p's ray has largest slope and all other points strictly below (supporting from above). All upper-hull points have original x≥p, so this cap containing p is eligible for β_p (the nested r,s same-order condition is essential here). The lower and upper hull chains in distinct r-order meet only at their extreme endpoints; their summed step counts equal the total hull vertex count H_pq. This proves (2), also for a two-vertex polygon.

For any nonempty selected sequence J=(p_1,...,p_k), the pinned score can be rearranged exactly:

    (H_(a,p1)−1)+(H_(pk,b)−1)+Σ_(h<k)(H_(ph,p(h+1))−1)
                     −1−Σ_h t_(ph)
    =1+α_(p1)+β_(pk)+Σ_(h<k)(H_(ph,p(h+1))−1)−Σ_h t_(ph)
    <=1+Σ_(h<k)(H_(ph,p(h+1))−1−β_(ph)−α_(p(h+1)))
    <=1−(k−1) <=1.

The last inequality is (2), and the first inequality uses t≥α+β independently at every selected point. The empty J gives exactly H_ab−2=1, so G=1. Combining necessity and disjoint product Kraft gives T≤Σ2^(-h)≤1. If the negative slots require t≥1 (as they do in signed composition), that additional restriction does not alter the iff except ruling out t=0 cases; our proof allows all nonnegative costs.

## 6. Why the singleton-only extension fails for general budgets

For an arbitrarily large n≥2, take transformed points

    (r_i,s_i)=(i+1,(n+1)^2−(i+1)^2),    i=0,...,n−1,

strictly increasing in r and decreasing in s, on a strict concave parabola. Transform back p_i=(r_i/(r_i+s_i),1/(r_i+s_i)), with anchors (0,0),(1,0). The original x order equals increasing r; transformed points are an antichain rather than nested. All triples are GP (strict parabola internally, distinct r,s or rays for anchors). A subset pinned by both anchors corresponds to transformed finite vertices all on the lower-left boundary of their convex hull plus the nonnegative quadrant: this follows by combining the two normalized anchor weights in Section 3. For an r-increasing s-decreasing subset, this boundary consists precisely of a strict decreasing cup in (r,s), since its supporting slopes are negative. Thus H_ab−2 equals longest cup **vertex count** h in the transformed stock. Here h=2, H_ab=4.

In this antichain setting α is the incoming cup length in r order, since original angular predecessors have earlier r and p is their last endpoint. β is the outgoing cup length in r order: left-hull cups in increasing s reverse the r order, and swapping coordinates and reversing order together preserve the cup type. The transformation preserves H for interior endpoints because original interval x order equals r order. Thus precisely

    G_ab(t)=max(h,1+D^{cup,cup}(t)),

where D^{cup,cup}(t) is maximum over nonempty original/transformed interior sequences of L with incoming cup at the first point, outgoing **cup** at the last, both ordinary H connectors, minus costs. This is an exact ordinary geometric variant for the antichain family; no general inequality for it is asserted.

On the strict concave transformed chain, α+β=1 at each extreme and 2 at each other point. Consequently

    Σ 2^(−(H_ap+H_pb−4)) = 1+(n−2)/4 = n/4+1/2,

which exceeds H_ab−2=2 for all n≥7. Hence the tempting generalization of the product Kraft inequality with RHS H_ab−2 for all one-sided stocks is false. This is not a violation of the true pinned mass conjecture: taking t_p=h_p, the full pinned score G includes sequences with multiple interior labels and can be much larger than the empty-sequence baseline. Native n=10,16 controls give masses 3 and 4.5, but exact G=8 and14 respectively. It demonstrates why for larger pinned budgets it is necessary to use full path constraints.

## 7. Exact native validation

The replay generates increasing integer pairs r,s with GP transformed stock plus origin and GP original transformed-back stock plus anchors, all original coordinates scaled by an LCM of r+s. It computes exact endpoint ranks by sorted BigInt slope comparisons; separately computes all four ray-threshold ranks by per-ray restricted event scans and checks α,β exactly. It constructs pre/post bit words, tests every pair of intervals for the appropriate prefix incomparability, sums rectangle masses as exact dyadic integers, checks (2) for all interior pairs, and computes pinned G by direct weighted forward DP. All random nested controls use minimal costs max(1,h_p) and give G=1 exactly. Default: 770 nested stocks with 1–22 interior points, 442,750 physical triple determinants, 61,985 pair-event prefix separations, 35,420 independent threshold rank checks. Small mode 40 stocks n≤8. The separate true antichain control checks the projective variant identity using exhaustive sequences and gives the explicit failed singleton-only extension. The all-size theorems above do not depend on these finite tests.

The original weighted path-dual for arbitrary tables and the full Erdős–Szekeres conjecture are still open.
