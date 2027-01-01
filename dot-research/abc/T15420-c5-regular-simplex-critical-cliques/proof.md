# Regular simplices and arbitrary paired chord lengths as real critical ball-trace cliques in every odd dimension

## Theorem
Let d=2k−1≥3, k≥2. For arbitrary a_1,...,a_k∈(0,1] there exists one connected compact C∞ embedded closed curve X⊂R^d of reach exactly one carrying two labels in each of k groups. Their within-group distances are 2a_i and every cross-group distance is exactly two. All their pairs have exact ordinary closed-ball witnesses of radius≤1; in particular their graph is K_{d+1}.

Consequently for every odd d≥3 a REGULAR d-simplex with all edge lengths two can itself be placed on a real reach-one smooth connected closed curve, with all (d+1 choose 2) pairs exact critical traces. This includes an ordinary regular tetrahedron in R³, so the special phenomenon is not restricted to nonpacking stocks. Within each designated pair at a_i=1 the length-two edge is not normal to the curve tangent (and hence its midpoint-ball intersection is connected), while all cross-group length-two edges are true disconnected contacts. This is compatible with the distinction in the earlier connectivity theorem. No universal independence/4-color or unrestricted H16 conclusion is implied.

This extends the prior odd-dimensional sharp clique construction, replacing the fixed small a=1/4 by arbitrary chord lengths through a stronger radial-circle and convex-curve argument.

## 1. Weighted center geometry and radial separation

Use pair directions u_i forming an orthonormal k-tuple in a k-dimensional subspace. Their center subspace is orthogonal and dimension k−1. Set s_i²=2−a_i²≥1 and
    λ=(Σ_i s_i^(−2))^(−1)>0.
In R^k with basis e_i for constructing the center subspace, let o=λ Σ_i e_i/s_i and c_i=s_i e_i−o. These c_i lie in o^⊥ with
    R_i²=||c_i||²=s_i²−λ>0,
    c_i·c_j=−λ for i≠j,
    ||c_i−c_j||²=4−a_i²−a_j²,
    c_i·(c_i−c_j)=s_i².
As in the prior odd/even clique constructions, define graph strands
    L_i(x)=x u_i + f_i(x)c_i.
With f_i(±a_i)=1, the labels p_i^±=±a_i u_i+c_i are exactly the desired within/cross distances. For arbitrary real points on distinct strands, expansion gives the exact identity
    ||L_i(x)−L_j(y)||²
     =4+Q_i(x)+Q_j(y)+||(f_i(x)−1)c_i−(f_j(y)−1)c_j||²,
    Q_i(x)=x²−a_i²+2s_i²(f_i(x)−1).
Thus Q_i≥0 everywhere guarantees every cross distance≥2, and all cross label chords are normal at both endpoints by first variation of their globally minimal squared cross distance.

## 2. Rounded inverted V profiles with arbitrary a_i, positive radial slack and unit curvature

For a single group ignore its index. Let g=R f and m=R a/s². The unsmoothed inverted V
    g₀(x)=R−m(|x|−a)
satisfies Q(x)=(|x|−a)² exactly. We use a common circular rounding radius ρ chosen so
    1<ρ< min_i s_i²/R_i.
Such a choice exists: since R_i²=s_i²−λ<s_i² and s_i²≥1, we have s_i²/R_i>√(s_i²)≥1 for every i.

In group i set b=ρ m/√(1+m²). The radius choice implies b<a because
    b/a = ρ R/(s²√(1+m²)) <1.
Inside |x|≤b replace g₀ by the tangent circular top cap
    g₁(x)=R+ma−ρ√(1+m²)+√(ρ²−x²),
and outside this interval retain g₀. This is even, concave, C¹, and piecewise smooth. The circular cap has curvature norm 1/ρ<1, the linear regions curvature zero, and the value and first derivative agree at ±b. It has bounded weak second derivative and first derivative magnitude≤m.

The crucial radial slack for arbitrary a up to one is now immediate without the earlier small-slope Taylor curvature estimate. On the rounded cap, for X=|x|≤b, substitution yields
    Q₁(X)=X²+a²+(2s²/R)(√(ρ²−X²)−ρ√(1+m²)).
Its derivative is
    Q₁'(X)=2X(1−s²/[R√(ρ²−X²)]) ≤0
by ρ<s²/R. Thus its minimum over the cap is its value at X=b, equal to the unsmoothed Q₀(b)=(b−a)²>0. Outside the cap Q remains exactly (X−a)². This works however close a is to one and in the endpoint a=1 case.

Smooth g₁ by convolution with a nonnegative even C∞ unit-mass kernel supported in [−η,η], where η>0 is sufficiently small for the finite set of groups. The resulting smooth even concave g has bounded slope≤m and equals g₀ where |x|≥b+η. In particular choose η<a−b so g(±a)=R unchanged. Jensen and Lipschitz continuity imply the additional decrease g₁−g is nonnegative and at most mη, confined to |x|≤b+η. By the previously proved strictly positive Q₁ slack on the cap and continuity, Q₁ has a uniform positive minimum over some fixed neighborhood of that cap not containing ±a; choose η small so the loss (2s²/R)mη is smaller than that minimum. Outside this modified set Q remains unchanged. Thus Q≥0 globally, with label locations as desired.

The convolution also preserves a strict curvature margin. The piecewise bounded second derivative of g₁ satisfies almost everywhere the exact weak inequality
    |g₁''(x)| ≤ (1+g₁'(x)²)^(3/2)/ρ.
The first derivative g₁' is uniformly continuous and bounded on the line (it is continuous, piecewise C¹ with bounded derivative and eventually constant at each end). For smoothed g, differentiate convolution in this weak sense to bound
    |g''(x)| ≤ ρ^(−1) sup_{|y−x|≤η}(1+g₁'(y)²)^(3/2).
Uniform convergence of the local first derivative oscillation to zero, and |g'(x)−g₁'(x)|→0 uniformly as η→0, imply the ratio of this supremum to (1+g'(x)²)^(3/2) is uniformly 1+o(1). Because ρ>1, choose η small enough that the curvature |g''|/(1+g'^2)^(3/2) is strictly less than one everywhere. This uses curvature norm, not the stronger |g''|<1 condition, which would fail for large a. Concavity is preserved by convolution. All graphs are still exactly their original linear inverted V tails outside compact intervals.

## 3. Planar convex graphs have the needed global reach guard

We record a direct elementary fact allowing the above larger-slope strands. A smooth convex planar graph with bounded slope and curvature norm≤1 satisfies the global quadratic unit-normal guard on its entire graph, including when isometrically embedded in a higher-dimensional space. The same is true of a concave graph by reflection.

To see this, orient a convex graph with increasing horizontal coordinate, write its tangent angle φ(s) for arclength s, and let the inward normal n(s) point into the epigraph. Then φ is nondecreasing with 0≤φ'≤1. All tangent angles lie in one interval of length strictly less than π because the slope is bounded. For p before q along this graph, the signed distance from p to the supporting tangent line at q is
    n_q·(p−q)=∫_p^q sin(φ_q−φ(s)) ds
                 ≥ ∫_p^q sin(φ_q−φ(s)) φ'(s) ds
                 =1−cos(φ_q−φ_p).
The inequality uses the nonnegative sine on the angle interval and φ'≤1. For q before p the analogous formula with sin(φ(s)−φ_q) gives the same lower bound. Since n_q·n_p=cos(φ_q−φ_p), the point p+n_p has signed distance at least one inward from EVERY supporting tangent line of the epigraph. Hence the open unit disk centered there is contained in the interior of the epigraph: every disk point satisfies all tangent halfplane inequalities (strictly), and any graph boundary point would violate strictness at its own tangent line. Similarly the opposite unit tangent disk centered at p−n_p lies outside the epigraph by the supporting line at p. Both open tangent disks therefore miss the entire graph. Expanding their two distance inequalities gives
    |n_p·(q−p)|≤||q−p||²/2.
For an ambient normal vector with out-of-plane component, only its planar normal component contributes to the dot product and has magnitude at most one, so the same bound holds. This proves the fact.

Apply it to each smoothed concave graph (x,g_i(x)) in the plane spanned by u_i,c_i/R_i. We obtain the full unit-normal quadratic guard on each separate strand with curvature<1. Between distinct strands Q≥0 and the exact separation identity prove distance≥2, hence automatically the unit-normal guard by Cauchy–Schwarz. Thus the entire infinite union has this guard jointly.

## 4. Close all actual strands into one thick curve; all pairs exact

The two eventual outgoing directions of strand i are proportional to ±u_i−m_i c_i/R_i. They are all distinct by the nonzero component in each unique orthogonal axis u_i. The previously proved final outward-ray closure principle T15190 (physical curve closure guard) §3b applies to these finitely many distinct directions in ambient d≥3, and preserves the full quadratic normal guard by sufficiently remote dilation of a disjoint connector template. Pair successive strand ends cyclically to get one connected compact C∞ embedded curve. Every label is unchanged and all cross label chords were distance two and normal at both endpoints; the whole-curve guard implies reach≥1, with any such midpoint having two nearest points and forcing exact reach one.

For a cross-group pair, any third label has squared distances four to both endpoints or four to one endpoint and strictly positive distance to the other (if it belongs to one of the two groups). Their sum is strictly greater than four, so the third label lies strictly outside the unit midpoint ball. For a within-group pair, its diametric ball has radius a_i≤1; any third label has squared distance four to both these endpoints, so is strictly outside by the midpoint sum test, also in the endpoint a_i=1 case. Thus all pairs are genuine exact closed-ball traces.

When all a_i=1 every pair of the d+1 labels has mutual distance two, so their set is a regular d-simplex of diameter two. At a within-group label ±a_i the curve derivative is u_i plus its finite radial center slope; hence its chord within the group, parallel to u_i, has nonzero tangent projection. If a_i=1 its unit midpoint ball therefore cannot have a disconnected antipodal contact set by the critical classification. It is a connected exact-pair contact arc. For a cross-group edge, the labels are nonconsecutive whenever a third label is encountered between them in each cyclic route; they then necessarily have disconnected witnesses. More generally the guard gives its antipodal nearest contacts, and because distinct group graph lines are linked only far away, no curve arc between these local labels lies in their compact unit midpoint ball; the earlier disconnected-contact classification then gives exactly their two singleton contacts. This includes any cross-group pair that happens to be consecutive in the finite stock order.

The result supplies actual GP clique examples with a continuum of permitted pair lengths, including fully separated regular simplex stocks. It does not state that arbitrary sphere packing contact graphs in R³ or other dimensions can be embedded into reach-one curves; nonlocal normals and local short-arc constraints remain essential.