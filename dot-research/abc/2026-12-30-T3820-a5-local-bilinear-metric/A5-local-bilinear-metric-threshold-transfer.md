# A5 local bilinear threshold-transfer lemma: Euclidean and true hyperbolic distance-threshold graphs

## Result and scope

Let d be fixed. There is a smooth injective map of the ENTIRE Euclidean ball B_R in R^d, R>=delta>0, into a unit Euclidean sphere of dimension

    D = O_d(1+log(R/delta)),

such that every distinct or identical pair satisfies

    sign(Phi(x)·Phi(y)-1/2) = sign(delta-d_E(x,y)).

The same result on a true hyperbolic ball of radius R>=1 in H^d for d>=2, 0<delta<=1, has dimension

    D = O_d(1+R+log(1/delta)),

and the right side is sign(delta-d_H(x,y)). Both dimension orders are sharp by ordinary metric volume packing. Both maps are uniformly bi-Lipschitz for the truncated metric min(1,d(x,y)/delta) with constants depending only on d, and can be taken smooth embeddings (of the compact domains with boundary). Exact ties, not only approximate threshold signs, hold throughout each continuum domain.

This is a GENERAL DISTANCE-THRESHOLD GRAPH theorem, not a statement about unequal-radius navigation comparisons to a root. The latter thick-shell directional transfer is in the separate A5-hyperbolic-thick-shell-logarithmic-transfer. The new mathematical mechanism is a localization lemma allowing ASYMMETRIC feature factorizations on a shared pair block (not a globally positive definite raw metric kernel). It is a natural extension of the prior symmetric-patch construction for spherical direction thresholds.

## 1. Abstract local signed bilinear block lemma

Let a compact metric manifold region X have a finite maximal r/2-separated set of centers, r=delta/3, and smooth nonnegative partition of unity w_i(x) supported in the open metric radius-r balls of these centers. Let the patch graph join distinct centers whose distances <=delta+2r. Write Delta for maximum degree, M=Delta+1, B for its edge plus private-label block count. Every active support is a clique with <=M labels. If d(x,y)<=delta, all active pairs at x,y are identical or adjacent; a common active patch implies d(x,y)<2r<delta.

Suppose for each patch edge i<j there are local real features A_ij(x) for x active in i and B_ij(y) for y active in j, in a fixed dimension depending only on d, with squared norms <=C and exact dot

    A_ij(x)·B_ij(y) = 1 + F(x,y)/4,

where the symmetric function F has sign(delta-d(x,y)). Here a different endpoint feature is allowed in the same shared block, and neither its self-pair inner product nor F need be positive definite. Also suppose for each patch a smooth unit local tangent feature U_i(x) satisfies U_i(x)·U_i(y)>=3/5 when both x,y active in i.

Choose eta=1/[40 C (Delta+1)] (C>=1), beta=eta/4 and b0=1/2-eta. A local vector at patch i uses sqrt(eta) times its correct endpoint feature in every incident edge block, and c(x)U_i(x) in its own private block. The uncompressed weighted sum places

    sqrt(eta)[w_i(x) A_ij(x)+w_j(x) B_ij(x)]

in the edge block, and w_i(x)c(x)U_i(x) in its private block. Define Loc(x) as the sum of the squared shared-block norms, and unit completion

    c(x)^2 = [1-b0-Loc(x)]/sum_i w_i(x)^2.

By convexity/Cauchy,
   Loc <= C eta sum_edges (w_i+w_j)^2
       <= C eta sum_edges(w_i+w_j)
       <= C eta Delta <=1/40.
Thus c(x) is positive smooth, with c^2<= (1/2+eta)M. The norm squared of each local patch vector is <= C eta Delta+c^2<=M on its active patch.

Use the previous A5 conflict graph on block labels: distinct labels conflict if they are in the supports of equal or adjacent patch labels. Each block belongs to <=2 patches, so degree<=2(Delta+1)^2. Proper color into O((Delta+1)^2) mutually orthogonal subspaces. In each color choose low-coherence unit sign codes of length O(tau^-2(1+log B)), tau=eta/(2M); tensor with the fixed local block dimension. Existence by the elementary Rademacher probability and union bound already proved. Different colors are exactly orthogonal, same label dots exactly retained. Within each patch all block colors are different. Hence between nonadjacent patch local vectors (disjoint labels) the total compressed inner product has absolute value <=tau times product of their local norms <=eta/2, by Cauchy over shared colors. Between equal or adjacent patches every distinct block is exactly orthogonal, hence local dot formulas are preserved exactly. The global map includes the first coordinate sqrt(b0). Its norm is exactly one, since active labels at each x clique, and all distinct blocks in their union conflict. It is smooth.

## 2. Exact comparison and proportional error

For two distinct adjacent active patches, the local compressed dot is EXACTLY

    v(x,y)=eta+beta F(x,y),

because only their common edge block is shared and A,B were chosen as a genuine asymmetric factorization. For an identical patch active at both x,y we do NOT assume its incident self-block dots are positive. Each is >=-C eta by Cauchy, and the private contribution is >=(3/5)c(x)c(y). Since c(x)^2>=1/2-Loc>=19/40 (weight square sum <=1), the local dot is at least

    -C eta Delta + (3/5)(19/40) >= -1/40+57/200 = 52/200 > eta.

This quantitative private contribution is what permits arbitrary local signed self-block behavior. It is a genuine near pair because the patch support diameter is <delta.

The full map dot equals b0 plus the weighted average of local patch-pair dots, of total weight one. If d(x,y)<delta all active pairs are same or adjacent; distinct pair dots v>eta and same pair dot as above >eta. Thus the full dot>1/2. If d=delta, all active pairs are distinct adjacent, so their dots all equal eta and the global dot is exactly 1/2. If d>delta there is no same active patch; let W be the total weight over adjacent active pairs. Then precisely

    |Phi(x)·Phi(y)-[b0+W(eta+beta F(x,y))]| <= (1-W) eta/2.

Since F<0, subtracting 1/2 gives upper bound W beta F - (1-W)eta/2 <0. This proves every exact strict comparison and tie. Nonadjacent leakage is controlled proportionally, including arbitrarily close strict misses; no additive global approximation near a boundary is assumed.

## 3. Euclidean local signed feature

In a Euclidean ball use a maximal r/2-separated net and squared-distance smooth hats f(||x-c_i||^2/r^2) normalized, f(s)=exp(-1/(1-s)) for s<1, zero otherwise. The denominator at least exp(-4/3) follows from coverage. Anchor an edge at center c_i, i<j. Put p=(x-c_i)/delta, q=(y-c_i)/delta. Active x,y at its two endpoints have norms <=2 by adjacency and triangle inequalities (x is actually within r of c_i). Let

    A=(1,||p||^2,p),
    B=(1+(1-||q||^2)/4, -1/4, q/2).

Then A·B=1+(1-||p-q||^2)/4. Here F(x,y)=1-||x-y||^2/delta^2, exactly signed. Both features' squared norms <=32 (A <=21, B <=3); C=32 suffices. They are smooth for all x,y, and derivatives on active patches are O(1/delta). Set

    U_i(x)=(2,(x-c_i)/r)/sqrt(4+||x-c_i||^2/r^2).

When both sites active, its dot >=(4-1)/(sqrt(5)sqrt(5))=3/5. This supplies the lemma. Ambient packing of disjoint radius r/4 balls bounds Delta by a dimension-only constant and N <= C_d (1+R/r)^d, hence D=O_d(1+log(R/delta)).

## 4. True hyperbolic local signed feature

Use Lorentz hyperboloid coordinates (t,v) with t^2-||v||^2=1, t>0 and Minkowski inner product t_x t_y-v_x·v_y=cosh d_H(x,y). For any center, use the true Lorentz isometry sending it to (1,0); write the transformed coordinates t',v'. If center c=(t_c,v_c), the explicit rational boost is

    t' = t_c t - v_c·v,
    v' = v + [(v_c·v)/(t_c+1)-t] v_c.

It preserves the Lorentz form and positive sheet, as also checked by direct expansion; it sends c to (1,0). Let h=cosh(delta)-1, and define u=(t'-1)/h, w=v'/sqrt(h). For an edge anchored at center c_i, both active points are within distance 2delta of c_i. Hence

    0<=u <= [cosh(2delta)-1]/h = 2(cosh delta+1)<6,
    ||w||^2 <= sinh^2(2delta)/h =4(cosh delta+1)cosh^2 delta<48,

using 0<delta<=1 and cosh 1<2. The signed normalized comparison has exact local bilinear form

    F(x,y)=[cosh delta-cosh d_H(x,y)]/h
          = 1-u_x-u_y-h u_x u_y+w_x·w_y.

Choose

    A=(1,u_x,w_x),
    B=(1+(1-u_y)/4, -(1+h u_y)/4, w_y/4).

Their dot is exactly 1+F/4. The displayed bounds, h<1, give squared norms <=100 (A<=85, B<8); use C=100. For active points all derivatives in the hyperbolic metric are O(1/delta): t'-1 is of order delta^2 with derivative O(delta), v' of order delta with derivative O(1), and h=Theta(delta^2). The functions themselves are smooth.

Use the normalized smooth hats f((cosh d_H(x,c_i)-1)/(cosh r-1)); since metric ball of radius r/2 covers, the argument for one center is <=1/[2(cosh(r/2)+1)]<=1/4, so denominator is bounded below by exp(-4/3). Derivatives of the argument on active balls are O(1/r), using sinh d<=O(r) there and cosh r-1=Theta(r^2). Set private tangent feature

    U_i(x)=(2,v_i'(x)/sinh r)/sqrt(4+||v_i'(x)||^2/sinh^2 r),

where v_i' uses the boost centered at c_i. Active points have ||v_i'||<sinh r, so its common-patch dot >=3/5 as required. These are true hyperbolic metric expressions, not Euclidean approximations of local comparisons.

Packing radius r/4 balls around the separated centers inside a radius 5r+r/4 ball yields Delta=O_d(1), since all such radii are bounded and hyperbolic small-ball volumes are comparable to radius^d. The centers of the full radius-R domain are in a radius R+r/4 packing region. The standard hyperbolic ball volume omega_{d-1} integral_0^R sinh^{d-1}(s) ds gives N <=C_d exp((d-1)R) r^-d for R>=1 and r<=1/3. The graph-code dimension is thus O_d(1+R+log(1/delta)).

## 5. Smooth embedding and truncated metric lower and upper

All maps above have positive smooth completion c. At each x, neighboring active patch derivatives are bounded as follows: every weight derivative O_d(1/r) by the bounded active count and positive denominator; each incident feature derivative O_d(1/delta) on its active patch; Loc derivative O_d(1/r) by the product rule over bounded active incident blocks; denominator sum w_i^2>=1/M and c bounded away from zero. This gives |Dc|=O_d(1/r); the private local tangent feature derivative is also O_d(1/r). The whole compressed map derivative is O_d(1/r), since block codes are fixed isometries on each individual feature and the number of active local summands is bounded. Integrating along shortest geodesics inside the original metric ball gives the upper Lipschitz C_d d(x,y)/r, and unit norm gives upper 2.

For d(x,y)<=delta all distinct used block labels in their union conflict, hence the squared image difference equals the uncompressed difference. It is at least the private-block sum. Put a_i=w_i(x)c(x), b_i=w_i(y)c(y) and s=sum_i a_i b_i. Their respective squared sums are >=19/40=k0. For each patch,

    ||a_i U_i(x)-b_i U_i(y)||^2
       =(a_i-b_i)^2+a_i b_i ||U_i(x)-U_i(y)||^2.

If s<=k0/2, the sum of coefficient differences alone is >=k0. Otherwise the positive-product patch labels are active for both points. The normalized U coordinates above recover their tangent coordinate xi by dividing the tail by the first coordinate and multiplying by 2. With first coordinate >=2/sqrt(5), the inverse ratio estimate is Lipschitz constant at most sqrt(5)+5/2<5. In Euclidean coordinates ||xi_x-xi_y||=d_E(x,y)/r. In hyperboloid spatial coordinates v the induced metric is I-vv^T/(1+||v||^2), bounded above by Euclidean metric. A straight path in v-space therefore proves ||v_x-v_y||>=d_H(x,y). Also sinh r<=2r on r<=1/3, so ||xi_x-xi_y||>=d_H(x,y)/(2r). Thus each common private U difference is >=d(x,y)/(10r) in both cases. If s>k0/2, the summed second term above is at least k0 d(x,y)^2/(200r^2). If d(x,y)>=delta, the exact target threshold gives image distance>=1. Combining proves the uniformly truncated lower bound (in particular smooth injectivity and positive lower tangent differential). The compact smooth injective immersion is a smooth embedding.

Sharpness of dimension: any maximal set of points separated by >=2delta has its corresponding radius-2delta balls covering the original metric ball. Euclidean volume gives at least (R/(2delta))^d such points when this ratio is large. Hyperbolic volume gives at least c_d exp((d-1)R) delta^-d (for R>=1,delta<=1; constant regimes are absorbed by an additive 1 in log). Every two distinct such points strictly miss, so their unit images have separation >=1. Ambient volume packing bounds their count by 3^D, yielding the matching logarithmic upper orders. This argument needs neither smoothness nor injectivity as a separate hypothesis, since far comparisons themselves force distinct images.

## 6. Exact rational and radical end-to-end controls

The companion replay constructs actual rational Euclidean stocks in R^2,R^3 and rational true Lorentz-hyperboloid stocks in H^2,H^3. In the latter use rational stereographic coordinates t=(1+||u||^2)/(1-||u||^2), v=2u/(1-||u||^2), choose cosh r rational from tanh(r/2)=1/12, and obtain exact threshold cosh(delta)=cosh(3r) and adjacency cosh(5r) by the ordinary triple/quintuple multiple-angle polynomials. Separation r/2 is compared via squared cosh and (cosh r+1)/2. Include the actual true threshold tie directions by rational tanh triple-angle. Finite weights use squared positive rational hats instead of smooth exponentials (smoothness is proved independently). All Lorentz boosts are checked to preserve the unit hyperboloid identity. Every active-patch pair local bilinear formula and feature bound are independently checked from physical distances and rational geometry.

Use exact prime affine-polynomial graph frames as in the earlier finite-field packet for the compressed blocks, with some sign flips; all conflict orthogonality and coherence is checked. For the two endpoint block vectors, rational head coordinates and rational tails divided by known positive square roots encode the actual features. Every shared/private product is evaluated with outward rational radical intervals at 2^-100; perfect-square rationals are recognized exactly, so actual continuum-boundary samples are not rounded into approximate ties. The checker verifies exact norm, all induced threshold comparisons, all exact equalities, actual far proportional leakage, and a conservative clipped squared-distance certificate (Euclidean exact squared distance, hyperbolic cosh distance increment as equivalent local scale).

Four overlap-rich actual banks, 189 distinct sites, 189 centers, 4,121 blocks, 2,543,151 code pair checks, 2,522,791 conflict exact zeros, 170 actual affine graph root checks, 41,736 local feature norm checks and 115,745 exact local bilinear factor comparisons. All 4,609 genuine metric pair comparisons pass: 2,320 strict near, 2,228 strict far, 61 exact ties, with all 4,609 clipped-distance lower certificates. In particular 948 same-patch near incidences and 998 mixed adjacency-weight far pairs exercise the self-patch deficit and proportional leakage branches; 486 strictly positive and 507 strictly negative leakage cases. Codes in the small finite checker are intentionally generous-dimensional exact frames; the asymptotic dimension theorem comes from the independently proved logarithmic sign-code compression.

Run node A5-local-bilinear-metric-threshold-transfer-replay.js and compare to the data JSON. The method uses exact ordinary Euclidean or hyperbolic distances and does not claim arbitrary metric spaces without local bounded-dimensional signed feature and packing hypotheses.
