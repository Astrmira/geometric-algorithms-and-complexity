# 281. Sharp all-dimensional square-root clearance union dictionary via Lorentz midpoint sampling

The multi-region angular exponent gap of 277 is closed here in every fixed dimension d>=2. For any full-dimensional finite Euclidean stock P, and any strict shrink eta<1, we obtain O_d((1-eta)^(-(d-1)/2)) actual finite/infinite Delaunay regions per site p. For EVERY query x outside the old stock, if p is any certified exact nearest site, the ENTIRE true open ball B(x,eta dist(x,P)) is covered by at most d of that site's selected regions. This holds over all space, not only inside the hull, and without any aspect ratio, clearance scale or Voronoi-cell boundedness assumption. The exponent is sharp in the same-site union-cover model of 277, even when arbitrary numbers of chosen regions are allowed per query (the lower example has p interior and hence no infinite regions at p).

The new geometric ingredient is a convex Lorentz-norm optimization that samples the midpoint of a boundary radial direction and a support normal together with a determinant comparison between such pairs. The proof below explicitly handles low alignment, arbitrarily different point scales and nonunique supports. The construction is finite and polynomial in stock size for fixed d and clearance; we do NOT claim the earlier O(N²) build time for this stronger optimal angular exponent. Nor do we claim nearest-search performance, actual ANN speed, full unshrunk range coverage, or a C1/C2 strong-net closure.

## 1. Reduce bounded cells to a radial envelope of shrunk tangent balls

Work first with an arbitrary compact convex body C⊂R^d containing zero in its strict interior, not necessarily smooth or polyhedral. In the Voronoi application C will be a bounded relative cell or its truncation. A selected center a∈C provides the true open tangent ball

    B_a=B(a,||a||).

Put 0<eta<1, gamma=1-eta², eps=sqrt(gamma). We will select O_d(eps^(-(d-1))) centers in C such that the union of their actual tangent balls covers EVERY B(y,eta||y||), y∈C without 0. No assertion that one single selected ball contains each query ball is made.

For unit direction v let s=s(v)>0 be the greatest nonnegative radius such that s v lies in one of the CLOSED target balls of center y∈C and radius eta||y||. Existence follows by compactness; positivity holds because C contains a neighborhood of zero. At this greatest radius,

    max_{y∈C} [2s v·y - gamma||y||²] = s².

If the maximum were >s², the outer point would lie strictly inside some target ball and its radial distance could be increased. Choose a maximizing y (unique by strict concavity, though uniqueness is not needed). Write

    r=||y||>0, u=y/r, h=v·y, k=h/r.

Since s is the outer root for this y,

    s²-2s h+gamma r²=0,    eps r<=h<=s<=2h,
    h-s/2=gamma r²/(2s) >= gamma r/(4k).                       (1)

The first-order normal condition for the maximizer of the differentiable concave quadratic gives a supporting unit normal n at y, directed along s v-gamma y. This vector is nonzero: otherwise y=s v/gamma would give objective s²/gamma>s². Thus

    beta=gamma r/s<=eps,
    lambda=||v-beta u|| ∈[1-eps,1+eps],
    n=(v-beta u)/lambda,
    v=lambda n+beta u.                                        (2)

The point y is on the boundary of C, and its supporting normal n need not be unique. The particular normal (2) suffices. Strict interiority of zero gives alignment kappa=u·n>0.

It is enough to select centers for which some a satisfies

    a·v > s(v)/2

for every v. Every nonzero point z in an open target ball lies along a radial direction v at radius t strictly smaller than s(v) (a small radial extension stays in the open target). Then 2a·z>||z||², proving membership in B_a.

## 2. Low-alignment optimizers: ordinary radial LP net

Fix a finite angular net of radius alpha0=eps/8192, and its closed maximizing-direction polyhedral cones. There are O_d(eps^(-(d-1))) such cones by elementary spherical cap packing. Every vector in one cone is within angle alpha0 of its central direction, and any two within angle 2alpha0.

For each cone select a center a maximizing its central linear functional over C intersected with that cone. If a query optimizer y from section 1 lies in this cone, the chosen center has

    ||a||>=r cos(alpha0),  angle(a,y)<=2alpha0.

If k<=64eps, this palette suffices. In fact k>=eps by (1), so the directional projection of a onto v is positive:

    v·(a/||a||) >= k-2alpha0 >0.

The projection loss relative to y is then bounded by

    h-a·v <= r[k-cos(alpha0)(k-2alpha0)] <=3 alpha0 r.

Here k<=1 and alpha0 is tiny. On the other hand (1) gives margin at least eps r/256 in this low-alignment case. Since 3/8192<1/256 we have a·v>s/2 as required. This works even if the curvature or radial scale is arbitrarily unfavorable. We use a linear objective rather than a possibly inconvenient farthest-point norm maximization.

The remaining high-alignment case k>64eps entails eps<1/64. From (2),

    kappa=(k-beta)/lambda > k/2 >=32eps.                       (3)

We handle it by a different angular palette, on the MIDPOINT directions of radial-normal support pairs.

## 3. Lorentz-norm optimizer supplies a true support pair for every midpoint direction

For any unit w, consider on C and the positive round cone 2(w·a)²>=||a||², w·a>=0 the Lorentz norm

    F_w(a)=sqrt(2(w·a)²-||a||²).

Equivalently maximize tau subject to a∈C, tau>=0 and

    || (a-(w·a)w, tau) || <= w·a.

This is a standard second-order cone optimization, and the maximum is attained on the compact feasible set. The optimum value is strictly positive because a small positive multiple of w lies in C. Therefore the optimal a is in the open positive Lorentz cone and F_w is differentiable there. The first-order maximum condition on C is valid in every feasible segment direction from a: the open cone imposes no local directional restriction. Its outward supporting normal is, after normalization,

    u'=a/||a||,
    m=2(w·u')w-u'.

Indeed this is the direction of the explicit gradient of F_w, has unit norm, and its alignment m·u'=2(w·u')²-1 is positive. Also (u'+m)/||u'+m||=w exactly. Thus solving ONE Lorentz program at a unit midpoint direction provides a genuine radial-normal support pair with precisely that midpoint. No approximate normal, unique-normal assumption, or invented off-body support is involved.

Choose a second fixed net of unit midpoint directions with chord covering radius at most eps/128 (an angular net of that radius suffices). For each net point choose the above actual center a. This requires only O_d(eps^(-(d-1))) further centers. We now prove that this net covers the high-alignment optimizers; there is no need to maximize alignment over a complicated set of nearby support pairs.

## 4. Quantitative comparison of two actual radial-normal pairs

Let (u,n) and (u',m) be unit radial/supporting-normal pairs of two nonzero boundary points y=r u and a=R u' of the SAME convex body C, with kappa=u·n>0 and kappa'=u'·m>0. Define their midpoint directions w,w' and auxiliary tangent vectors A,B by

    w=(u+n)/||u+n||,       A=(u-n)/||u+n||,
    w'=(u'+m)/||u'+m||,    B=(u'-m)/||u'+m||.

Then A perpendicular w, B perpendicular w', |A|,|B|<1, and

    u=(w+A)/sqrt(1+|A|²),   n=(w-A)/sqrt(1+|A|²),
    u'=(w'+B)/sqrt(1+|B|²), m=(w'-B)/sqrt(1+|B|²),
    kappa=(1-|A|²)/(1+|A|²), kappa'=(1-|B|²)/(1+|B|²).

Put Delta=||w-w'||, assume Delta<=1 and kappa>=24 Delta. The following estimates will be used:

    m·u >= kappa/8,    n·u' >= kappa/8,
    |kappa-kappa'| <=12 Delta,    kappa'>=kappa/2,
    0<=D_n=(n·u)(m·u')-(m·u)(n·u')<=8 Delta²,
    D_u=m·u'-(m·u)(u·u')<=8 Delta.                           (4)

Here is a full derivation. Let B0 be B carried to w's tangent space by the inverse of the shortest rotation taking w to w'. This rotation acts only in their plane; if w=w' use identity. Its operator difference from identity is Delta. More particularly, if e is the unit tangent toward w' and B0=b_e e plus an orthogonal component, then

    B=b_e(cos(theta)e-sin(theta)w)+that same component,

where theta is the angle of w,w'. As A is tangent at w,

    |A·B-A·B0| <=1-cos(theta)=Delta²/2.

Also w·w'=1-Delta²/2, |w·B|<=Delta, |A·w'|<=Delta. Thus writing

    U=w·w'-A·B =1-A·B0+E, |E|<=Delta²,
    V=w·B-A·w', |V|<=2 Delta,
    Z=(1+|A|²)(1+|B|²),

the two cross scalar products n·u', m·u are (U+V)/sqrt(Z), (U-V)/sqrt(Z), respectively. Since 1-A·B0>=1-|A| >=kappa/2, both numerators are at least kappa/2-3Delta >=kappa/4 under the stated kappa bound. As sqrt(Z)<=2, the first pair of inequalities in (4) follows.

The two supporting inequalities for the actual points are

    r(n·u) >= R(n·u'),
    R(m·u') >= r(m·u).

Multiplying is legitimate because the cross scalar products are positive, and gives D_n>=0. Now set

    D0=(1-A·B0)²-(1-|A|²)(1-|B|²)
       = |A-B0|² - (|A|² |B0|²-(A·B0)²).

This is nonnegative and at least (|A|-|B0|)². The latter follows by writing the squared difference as radial-length difference squared plus 2|A||B0|(1-cos t), and bounding the wedge-square term by 2|A|²|B0|²(1-cos t) <= that second summand; the zero-radius cases are immediate.

The exact actual determinant satisfies

    Z D_n = -D0 - 2(1-A·B0)E - E² + V²
          <= -D0 + 8 Delta².

As Z>=1 and D_n>=0 this proves D_n<=8Delta² and D0<=8Delta². In particular ||A|-|B||<=sqrt(8)Delta<3Delta. The scalar function (1-t²)/(1+t²) on [0,1] has derivative absolute value <=4, hence |kappa-kappa'|<=12Delta and kappa'>=kappa/2.

Finally let u0',m0 be u',m rotated back to the tangent-midpoint frame at w. Then m0·u0'=m·u'. A direct product calculation in that common frame yields

    m0·u0'-(m0·u)(u·u0')
      = [|A|²-|B0|²-(|A|² |B0|²-(A·B0)²)]/Z
      <=6 Delta.

The inequality uses the radial-length difference bound and Z>=1; if the numerator is negative it is already sufficient. Rotating m0,u0' forward changes each by at most Delta in Euclidean norm; the first scalar product is unchanged and the product of the two remaining scalar products changes by at most 2Delta. Thus D_u<=8Delta, completing (4).

This comparison uses only support inequalities of true convex points and the particular midpoint rotation. It does NOT assume a Lipschitz Gauss map, a smooth body, or a uniform lower alignment of all other support pairs. In particular at Delta=0, D0=0 forces A=B0 and hence the two actual support pairs agree (their common radial endpoint is unique); the comparison also handles different alignments quantitatively.

## 5. High-alignment projection loss and conclusion of bounded-cell dictionary

For the high case of section 2 take w=(u+n)/||u+n|| from the actual maximizing support pair in section 1. Choose a midpoint net direction w' within eps/128, and its Lorentz-optimized actual support pair (u',m) from section 3. By (3), kappa>=32eps is much larger than 24Delta, so all of (4) apply, including kappa'>=kappa/2>=k/4.

We need to lower-bound the projection a·v. It is positive in the relevant radial direction: by (2) and (4),

    v·u' = lambda n·u' + beta u·u'
           >= kappa/16 - eps
           >= k/32 - eps >0.

Also m·u>=kappa/8>0. The supporting inequality at a gives

    R kappa' >= r(m·u).

Multiplying by the positive v·u' gives the following exact projection loss bound:

    h-a·v <= (r/kappa') [(v·u)(m·u')-(m·u)(v·u')]
           = (r/kappa') [lambda D_n + beta D_u].

The equality uses (2). Since lambda<=2, beta=gamma r/s<=gamma/k, and (4) and Delta<=eps/128 hold,

    h-a·v <= (4r/k)(16 Delta² + 8 gamma Delta/k)
           <= gamma r/(128 k)
           < gamma r/(4k).

The middle bound follows from k>64eps and eps²=gamma: each of the two terms after multiplying by 4r/k contributes at most gamma r/(256k). By (1) the resulting a·v is strictly greater than s/2. Together with the low-alignment radial palette, every direction v has this property. Thus the O_d(eps^(-(d-1))) total selected tangent balls cover the union of all strict shrunk query balls of centers in C.

Notice both sets of samples depend only on C and eta; they do not depend on a particular query y. The proof maximizes each outer radial envelope direction separately but the output dictionary is fixed.

## 6. Constant subcover for each query, by inversion and Helly

A priori section 5 allows a different selected sphere for each point of a query ball. We now get the dimension-only constant subfamily guarantee without searching through all these choices individually.

Invert about zero, w=z/||z||². As in 279, an actual tangent ball B(a,||a||) becomes the open halfspace a·w>1/2, and a shrunk query B(y,eta||y||) becomes a genuine open ball, not containing zero. Coverage means the intersection of this open query ball with ALL selected closed complementary halfspaces a·w<=1/2 is empty. Helly's finite convex intersection theorem in R^d applies equally to open/closed convex sets. At most d+1 members of this family have empty intersection. Since ALL those complementary halfspaces share the point zero, the open inverted query ball must be one of the members of this empty subfamily. Thus at most d selected tangent balls suffice to cover the entire original query.

The same argument holds if the selected regions also include recession open halfspaces r·z>0, since these invert into themselves and their complementary halfspaces r·w<=0 also contain zero. A finite all-region dictionary therefore has the constant d subcover property even after the true Delaunay replacement. This is an existence statement; for fixed eta one may scan/solve a fixed-size convex separation problem to identify a witness subfamily. The cardinality guarantee is exact, not a VC approximation.

## 7. Unbounded cells, true finite/infinite Delaunay regions and whole-space existence

For an actual full-dimensional stock P, any relative ordinary Voronoi cell C_p is full-dimensional, pointed, and contains zero strictly. It need not be bounded. For each positive box radius L truncate it to C_{p,L}=C_p∩[-L,L]^d; this compact convex polytope contains zero strictly. Apply sections 1–6 and choose the two palettes of actual points a in that truncation, hence in the original C_p.

Replace each selected elementary B_a by the constant number of actual finite Delaunay circumballs and actual infinite hull-facet halfspaces of 278: decompose a in the ORIGINAL C_p into actual vertices plus a recession member, then decompose the recession direction into actual hull extreme rays. The associated union covers the entire elementary tangent ball globally. Consequently a dictionary of O_d(eps^(-(d-1))) true regions covers every shrunk query ball whose center is in the truncation.

The original pointed polyhedron has finitely many vertices and recession extreme rays; fix one representative per ray. The replacement outputs lie in this finite set of possible true regions. Let L tend to infinity through integers. The dictionary cardinality bound is independent of L, so one finite dictionary occurs along an unbounded subsequence. Every feasible center y∈C_p is in all sufficiently large boxes and thus its shrunk ball is covered by this same dictionary. Helly again extracts at most d actual regions per query. This establishes whole-space existence independent of any geometric aspect or truncation scale. It is not an algorithm for choosing the infinite subsequence.

There is also a finite constructive reduction that avoids this subsequence. Let H0 be a positive upper bound on norms of all original Voronoi vertices (the vertex set is nonempty). Represent any y∈C_p as a+r with a a convex combination of actual vertices, r in its recession cone, so ||a||<=H0. For D=||y||>=8H0/sqrt(delta), delta=1-eta, we have r!=0 and

    || y/D - r/||r|| || <=2H0/D <=sqrt(delta)/4.

Choose an angular sqrt(delta)/8-net and its closed maximizing-direction cones. For each cone with a nonzero intersection with the original recession cone, choose one feasible nonzero recession ray by a normalized linear feasibility program (same as 278). If r lies in such a cone, its chosen representative r' has unit direction chord distance to r at most sqrt(delta)/4. Thus the angle between y and r' has cosine at least 1-delta/8>eta. The actual empty halfspace r'·z>0 consequently contains the entire B(y,eta D). Each selected r' is replaced into constant true extreme hull rays as in 278. There are O_d(delta^(-(d-1)/2)) selected directions in this far palette.

For near centers truncate with L>=8H0/sqrt(delta), and apply the bounded theorem. Its complexity uses eps=sqrt(1-eta²) comparable to sqrt(delta), and thus matches the far palette's order. Combine true replacements of both. Every shrunk query ball in the entire relative cell is covered, and Helly gives the same at most d actual regions per query.

If H0 is not already available from a Voronoi diagram, one finite upper bound is obtained by enumerating all intersections of d linearly independent original Voronoi hyperplanes and taking the maximum norm of those points, without requiring feasibility (actual vertices are included). This may be costly but is a polynomial-size enumeration in fixed d. For rational fixed-bit inputs a suitable bound also follows directly from the fixed-size systems' determinant/bit bounds. No uniform fast Voronoi construction is smuggled into the existence claim.

## 8. Exact constructive optimization details and complexity scope

The radial palette uses ordinary fixed-dimensional LP. The midpoint palette uses a genuine second-order cone optimization as in section 3, with a positive Lorentz optimum. We do not claim expected-linear work for this latter subroutine on arbitrary C, so the fixed-dimensional O(N²) build bound of 274/278 is not inherited by this sharper angular theorem.

For an explicit finite polynomial real-arithmetic algorithm when C is a polytope with M inequalities, the Lorentz maximizer can alternatively be found by enumerating active affine spans. Put Q=2ww^T-I. At a maximizer of F_w with positive value, the Lorentz cone is locally inactive. Its minimal face in C has affine hull given by at most d independent active supporting equalities E a=f. Stationarity of the smooth quadratic a^T Q a along that face requires

    E a=f,     Q a in row-span(E).

These are linear equations in a and the corresponding multipliers. Enumerate every subset of at most d independent old constraint normals (including the empty subset), solve this linear stationarity system, and find a point of its affine solution set in C maximizing w·a by an ordinary bounded LP. If no such point or no positive w·a exists, discard it. The quadratic value is constant throughout each particular stationary affine solution set: if a,b both solve, their difference is in ker E, whereas Q(a+b) is in row-span(E), so Q-values differ by zero. We may therefore test the found point's quadratic value and keep it if >0. This, together with w·a>0, means it is in the true positive Lorentz cone. The global positive optimizer is represented in one of the enumerated active spans, so choosing the greatest retained quadratic value yields an actual Lorentz optimizer. This argument does not assume the restricted quadratic is strictly concave or that its stationary system is nonsingular. Every candidate is a genuine feasible point; degenerate stationary systems are handled by their affine constraint set.

There are O_d(M^d) active-span candidates per Lorentz sample; fixed-dimensional linear solving and expected O(M) ordinary LP work per candidate suffice. This gives a finite polynomial construction, potentially much slower than using an optimized SOCP solver. For rational C and rational unit midpoint net directions these linear systems have rational coefficients and all candidate LP optima can be rational, with fixed-dimensional rational bit-size bounds (including the chosen angular net/truncation coefficients). The actual Delaunay and hull replacements themselves use original-site fixed-rank systems. We make no claim of a bit-optimal or production-ready solver.

For each fixed eta the number of net directions and each site's output dictionary size are constants depending only on d,eta, even though this straightforward build cost is larger. The nearest oracle cost, retrieving a constant subcover efficiently when eta varies, dynamic maintenance, and full cavity enumeration are separate.

## 9. Final theorem and sharpness

For every fixed d>=2, full-dimensional finite P⊂R^d and 0<eta<1, there exist O_d((1-eta)^(-(d-1)/2)) true finite/infinite Delaunay regions per site p, all empty of the stock and touching p, such that every x outside the stock with p as any exact nearest site has its whole shrunk ball B(x,eta dist(x,P)) covered by at most d selected regions from that list. The storage bound follows from sqrt(1-eta²) comparable to sqrt(1-eta). All finite regions are actual Voronoi-vertex spheres; all infinite regions are actual outward hull-facet halfspaces, with the same co-spherical/non-simplicial qualification as 278.

The near-round Voronoi construction in 277 has an INTERIOR site p, hence no nonzero recession rays. Its entire same-site union dictionary requires Omega_d(delta^(-(d-1)/2)) actual balls to cover every shrunken query ball, regardless of how many regions it may use per query. Thus the upper is worst-order sharp in the same-site union-cover model for all fixed dimensions. The much larger single-containing-ball exponent d-1 from 277 is genuinely different. At eta=1 exact same-site full-range cover may require the entire Voronoi-vertex family (279).

This new argument combines the actual radial-normal pair relation, Lorentz-cone optimization, an exact midpoint comparison and finite convex Helly subcover extraction. It is a strict-shrink dictionary result, not full unshrunk coverage, not a strong-net theorem, and not a guarantee that any particular externally supplied approximate nearest site has the promised list hit.

Native controls check the exact midpoint formulas on rational points/support normals of small anisotropic polytopes, and independently check bounded-cone outer radial optimizers and the chosen support-pair/damped projection inequalities. The all-dimensional exponent and Helly subcover count are analytic conclusions rather than finite sample rank estimates.
