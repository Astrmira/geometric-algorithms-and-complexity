# A genuine critical-radius pair counterexample: disjoint K4 blocks on a single thick spatial circle

## Theorem

For every positive odd integer M there exists one connected compact C∞ embedded closed curve X in ordinary Euclidean R³ of reach exactly one, and a finite labeled stock P⊂X with |P|=4M, whose exact two-label trace graph for all closed Euclidean balls of radius at most one is the disjoint union of M copies of K4.

Consequently the independence number of this critical pair graph is exactly M and its hitting number exactly 3M. In particular the asymptotic critical pair independence infimum of such connected curves is at most 1/4, strictly smaller than the planar penny-graph independence infimum, which is at least 9/35 by Csizmadia's classical bound as reported explicitly on p1 of János Pach and Géza Tóth, *On the independence number of coin graphs*, https://math.nyu.edu/~pach/publications/coincikk.pdf (primary paper screenshot independently read, p1). No modern strengthening of the coin bound is required. This **refutes** the previously proposed equality between the two asymptotic infima. This theorem does not identify the actual critical pair infimum below 1/4, and has no implication by itself for unrestricted C5 H(16,3).

The stock is not a packing. Each K4 has two short local edges and four exactly critical separated contacts. This is the essential mechanism; using only mutually separated packing centers cannot realize it in R³ with all parallel tangents.

## 1. Global normal guard and one analytic core

We will construct the entire curve with the global property
    |n_x·(y−x)| ≤ ||y−x||²/2                               (1)
for every x,y on the curve and every unit vector n_x normal to its unoriented tangent line at x. A compact smooth curve satisfying (1) has reach at least one: if c has nearest point x at distance r<1, c−x is normal, and for y≠x,
    ||y−c||²−||x−c||² ≥ (1−r)||y−x||² >0.
At r=0 the nearest point is trivially unique. A distance-two chord normal at its endpoints then shows equality of reach to one by the same calculation at r=1, because its midpoint has two nearest points.

Let
    a=1/2, h=√(4−2a²)=√(7/2),
    m=a/h, C=√(h²+a²)=√(4−a²), R_s=6/5.
Take the four sample labels
    A=(a,0,0), D=(−a,0,0),
    B=(0,a,h), C_label=(0,−a,h).
All four cross edges between the lower pair {A,D} and upper pair {B,C_label} have length exactly two. The two remaining edges have length 2a=1.

We construct two complete smooth graph lines
    L(x)=(x,0,z(x)),   U(y)=(0,y,h−z(y))
such that z(a)=z(−a)=0, z agrees with the even V graph z₀(x)=m(|x|−a) outside a small interval strictly inside [−a,a], |z'|≤m, |z''|<1, and all cross distances between L and U are at least two, with equality exactly at the four specified pairs. Each same-graph pair automatically satisfies (1) by the uniform second derivative bound, because the Taylor linear term is tangent and the absolute remainder is ≤(x−x')²/2, itself at most ||L(x)−L(x')||²/2. Cross pairs then satisfy (1) by Cauchy–Schwarz.

For the unsmoothed V graph, write X=|x|,Y=|y|. Direct expansion gives
    ||L₀(x)−U₀(y)||²
      =X²+Y²+[h−m(X+Y−2a)]²
      =4+(X−a)²+(Y−a)² +m²[(X−a)+(Y−a)]².             (2)
The linear cross terms vanish because hm=a. This is already a strict separation with quadratic slack away from the four contacts. We smooth the central V corner without losing it, and with enough curvature margin to retain (1).

First round the V by a tangent circle of radius R_s over |x|≤b, where
    b = R_s m/√(1+m²) = R_s a/C < a.
Let z₁(x)=z₀(x) outside this interval and
    z₁(x)=R_s√(1+m²)−ma−√(R_s²−x²)
inside it. The value and first derivative agree at ±b. This is an even C¹ convex graph, with Lipschitz derivative bounded by m and almost-everywhere second derivative at most
    K=(1+m²)^(3/2)/R_s <1.
For example K²=(15/14)^3*(5/6)^2=84375/98784<1. Its vertical rounding increment Δ(X)=z₁(x)−z₀(x) vanishes for X≥b and, for X≤b, satisfies
    0≤Δ(X)≤K(b−X)²/2 ≤K(b/a)²(a−X)²/2.
The first inequality follows from convexity of the circular arc above its tangent; the second is Taylor at b; the third uses (b−X)/(a−X)≤b/a. 

The vertical gap in (2) before rounding is H₀=h−m(X+Y−2a), which is at most 4/h. Replacing the graphs by z₁ decreases H₀ to H₀−Δ(X)−Δ(Y). If H₀≤0 this can only increase the squared distance. If H₀>0 the decrease of squared distance is at most 2H₀(Δ(X)+Δ(Y)). Using the previous bound, this is at most
    ζ[(X−a)²+(Y−a)²],   ζ=4 R_s C/h⁴<1.
Indeed ζ²=(4 R_s C)²/h⁸=(16·36/25·15/4)/(49/4)²=6912/12005<1. Hence after rounding the cross distance² remains at least
    4+(1−ζ)[(X−a)²+(Y−a)²].                             (3)

Finally convolve z₁ with any nonnegative even smooth unit-mass kernel supported on [−η,η]. The resulting even C∞ graph z is convex, agrees with the original V where |x|≥b+η, and has |z'|≤m, 0≤z''≤K<1 by convolution of its bounded weak derivatives. Choose η<a−b, so z(±a)=0 exactly. By Jensen and Lipschitz continuity, 0≤z−z₁≤mη, supported on |x|≤b+η. If the second smoothing alters either of the two compared heights, the slack in (3) is at least (1−ζ)(a−b−η)²; its additional possible loss of squared distance is at most (8/h)·2mη. To see the loss bound, the post-first-rounding vertical difference is no larger than H₀; if nonpositive it again cannot cause loss. For an explicit choice take η=1/1000. The exact inequalities b<1/3, ζ<4/5, m<1/3, h>3/2 imply a−b−η>1/7, so the slack is greater than 1/245 and the possible loss is less than 32/9000<1/245. Thus this fixed η is valid. If neither height was altered, (3) remains valid unchanged. Thus every cross distance is at least two, with equality only at |x|=|y|=a. By the same-graph Taylor calculation both complete graph lines satisfy (1) jointly.

At the four contact pairs, the chord is perpendicular to both graph tangents: at x=±a, z'(x)=±m; at y=±a the upper graph derivative is ∓m; taking the corresponding dot products reduces to −a+hm=0 and a−hm=0 respectively. Alternatively these chords minimize the cross distance on two smooth lines, which gives the same first-order conclusion.

## 2. Exact pair traces of a core

For any cross edge the midpoint unit ball contains its two endpoints and no other of its four labels. The squared distances of the two excluded labels from that midpoint are both 1+2a²=3/2>1. This follows directly by changing the sign of either of the nonzero horizontal endpoint coordinates in the midpoint formula. For either short edge the midpoint ball of radius a contains exactly its two labels: the other two labels are at distance √(h²+a²)=C>a. These are real closed ordinary balls of radius at most one and no abstract graph data. Hence the four labels have all six exact pair traces.

The four eventual outgoing straight ray directions of the graph union, with offsets, are
    v_1=(1,0,m), v_2=(−1,0,m), b_L=(0,0,−ma),
    v_3=(0,1,−m),v_4=(0,−1,−m), b_U=(0,0,h+ma).
They are four distinct unit directions after normalization e_g=v_g/||v_g||. The exact straight rays follow directly from the smoothing agreeing with z₀ outside |x|≤b+η.

## 3. Two elementary closing principles, with global guard

### 3a. Separated parallel ray bundles at an outgoing end

Suppose a finite family of straight parallel outgoing rays has common axial unit direction e, with perpendicular offsets p_i in e^⊥ pairwise separated by at least two. We can join any partial matching of these rays in the outgoing halfspace, leaving an unmatched ray straight to infinity, while satisfying (1) jointly on the fan, all the matched connectors, and the unmatched ray.

Here the construction needs to preserve (1) also with the constant straight backward extensions of the original ray pieces. Use axial coordinate t and replace the rays above an interface t=T by graphs
    x_i(t)=t e+s(t)p_i,   s(t)=1+α(t)^2,
with α zero for t≤T and constant √(S−1) for t≥Z. We retain also their fictitious complete constant extensions for estimates. For fixed S>1 take Z−T large enough to have
    ε=sup|α'|, D=max_i||p_i||,
    D sup|s''|≤1,  c=(D²+D)ε²≤1/4.
The usual smooth cutoff from zero to one, flat at its ends, scaled to this long transition gives arbitrarily small derivative bounds. Assume D>0; a single zero-offset ray can simply be left straight.

For points on distinct complete graphs at heights t,t', let u=|t−t'|. If u≥2 their distance is ≥2. Otherwise put α=α(t)≥0. The perpendicular distance is at least
    2s(t)−D|s(t')−s(t)|
      ≥2+2α²−Dε u(2α+ε u)
      ≥2−c u²>0,
since 2Dαεu≤α²+D²ε²u². The full squared distance is at least
    (2−c u²)²+u²≥4.
Same-graph normal inequality (1) follows from Taylor remainder D sup|s''| u²/2≤u²/2. Thus the full semi-infinite fan including its backward extensions and eventual straight extensions satisfies (1).

Before choosing S, make a disjoint family of compact C∞ embedded connector arcs for the matched endpoints p_i at axial height0 in the closed upper halfspace. Each begins with a straight vertical starter, all its nonstarter points above one common height η₀>0. Any unmatched endpoint is instead extended by its complete upward straight ray. Such arcs can be made one at a time by first extending vertical stalks to height1, connecting their tops by two generic polygonal segments via an intermediate point above height1, and smoothing the finitely many non-reversing bends. For any fixed endpoint, the choices of intermediate point whose joining segment hits a given other segment or ray lie in a set of three-dimensional Lebesgue measure zero (a subset of a two-dimensional cone). Avoid all finitely many existing pieces, including the unmatched ray, and the other vertical stalks. Disjointness and the positive height guard for nonstarter parts persist under small supported smoothing preserving straight initial portions.

The compact smooth arc union has a finite quadratic normal constant L: locally use Taylor in finitely many regular C² arc charts, and away from a common chart use compactness, positive separation and Cauchy–Schwarz. For the union including the infinite unmatched straight ray this still holds: on the ray the normal dot vanishes, and its distance to the compact disjoint connector union is positive, so the mixed estimate follows by dividing Cauchy–Schwarz by that separation. Choose S≥2L and Sη₀≥2, dilate this entire connector geometry by S and translate in the axial direction by Z. It attaches to the fan endpoints at exactly Z e+S p_i. Both tangent lines and all derivatives agree along the straight starters (flat cutoffs suffice, or choose a constant neighborhood). Within the connector union with unmatched ray the scaled normal constant is at most 1/2. Mixed pairs with an earlier fan or backward extension are either separated axially by at least two (nonstarter connector), or one is a straight starter/unmatched ray point identical to its constant full-graph extension, where the already proved full-graph estimates apply in both orientations. This proves the claimed global guard for the bundle.

All nonbackward parts of this fan and connector construction remain at bounded perpendicular distance from the central axial ray; the bound is finite and independent of T because translation by T along e leaves their perpendicular coordinates unchanged. The unmatched ray continues to infinity with a fixed new perpendicular offset, and the other matched strands terminate in smooth connectors.

### 3b. Final closure of four outward directions

More generally suppose a finite proper embedded smooth curve union satisfying (1) has compact central part and four eventual straight outgoing rays in distinct unit directions e_g, each in the form t e_g+b_g with b_g perpendicular to e_g. Then any matching of those four ends can be attached far enough away, with no loss of the global normal guard (1).

For completeness take the normalized truncated star Star={t e_g:0≤t≤1}. Choose a fixed union of two disjoint compact smooth connector arcs pairing the four points e_g in the exterior of the open unit ball. They follow radial outward straight segments for a positive initial length at every endpoint. One can first extend these starter segments outward to norm3, join the respective outer endpoints by polygonal paths in the path-connected region of norm>2, avoid all other starters and previously constructed paths by generic small perturbations of intermediate vertices (in R³ a finite collection of nonincident line segments can be so avoided), and smooth finitely many bends in small disjoint neighborhoods while preserving initial straight portions. More explicitly the exterior region is path connected, a compact path in it has a finite interior ball cover and hence a polygonal path with positive clearance from its complement. A finite generic perturbation of its intermediate vertices preserves that clearance and removes all intersections with the finite previously fixed line segments, with any own nonincident segment, and with the other starters, whose intersection events are lower dimensional. Fixed incident endpoints are allowed only at their prescribed own joins. This ensures each connector remains embedded, distinct arcs remain disjoint, and the nonstarter compact union stays at positive distance from Star. Declare a sufficiently short preserved straight segment at each endpoint to be the starter; the remaining arc portion has positive separation from Star by compactness.

Truncate the actual four rays at axial parameter T≫1 and scale this template by T. Correct the endpoint offsets by the normalized small ambient diffeomorphism
    Φ_T(w)=w+Σ_g χ_g(w)b_g/T,
where the fixed C∞ cutoffs χ_g equal one throughout the designated short starter neighborhoods and have pairwise disjoint supports near those starters. These neighborhoods can be chosen disjoint across the four distinct endpoints. For large T, Φ_T is a diffeomorphism since its derivative perturbation is uniformly <1 and it equals the identity outside a compact set; injectivity follows by the Lipschitz perturbation bound and surjectivity by contraction solving w=u−(Φ_T(w)−w). All starter segments are translated by b_g/T exactly. Thus the actual connector arcs TΦ_T(start template) attach to the actual truncated ends with exactly straight extensions of the original rays. At joins the tangent/derivative compatibility is exact.

The normalized perturbed arc unions tend in C² to the fixed smooth disjoint embedded template, so their finite normal constant is bounded uniformly. This follows from common finite local regular arc charts (parameters have uniformly bounded second derivatives and distances are uniformly comparable to parameter differences on sufficiently short arcs) and compact positive separation for parameter pairs not in a common local chart. Scaling by T makes the full connector normal constant at most 1/2. The normalized truncated original curve union is contained in an O(1/T) neighborhood of Star, since the entire non-ray part is compact and the actual ray offsets are fixed. Each perturbed nonstarter arc stays at positive normalized distance from Star; for large T its physical distance to the original truncated curve is at least two. Mixed pairs involving a starter are pairs already belonging to the original infinite union, including their tangent lines, and so satisfy (1) by hypothesis. All other pairs are in the original union or connector union, which satisfy their respective guards. Embeddedness follows from the same nonstarter separations and exact straight attachments. This proves the final closure principle. The matching determines the connected components of the resulting closed curves.

## 4. Arbitrarily many cores on one connected curve

Take M odd and translate the two complete graph lines of §1 vertically by H j e_z, for j=1,...,M, where H=10 suffices. These translated copies jointly satisfy (1). Within each copy, this is already proved. Between two lower or two upper graphs of distinct copies, if the same horizontal-axis coordinates differ by less than two then the graph height variation is at most 2m, so the vertical gap is at least H−2m>2; if their coordinates differ by at least two the horizontal separation alone suffices. For lower and upper graphs of different copies, if their horizontal separation is less than two then |x|,|y|≤2, and |z(x)|,|z(y)|≤1.5m<1/2 since z(a)=0, z is even and m-Lipschitz. The vertical gap is at least H−h−1>2. The other case is immediate from horizontal separation. Thus all cross-copy distances are actually strictly bigger than two: at horizontal separation exactly two the vertical gap bounds above still work. All global pair guards follow.

Beyond a bounded central region the entire union consists of four outgoing parallel-ray groups, one group for each e_g, with M parallel rays in the group. In a group their perpendicular offsets have pairwise separation at least H/√(1+m²)>2 because the orthogonal projection of e_z to e_g^⊥ has that norm factor 1/√(1+m²). They may have different initial axial parameters but all are straight beyond a common finite threshold.

Use §3a on each group. On lower positive group rays pair copies according to
    (1,2),(3,4),...,(M−2,M−1), with M unmatched;
on lower negative group use
    (2,3),(4,5),...,(M−1,M), with 1 unmatched.
The analogous matchings on upper positive and upper negative groups work too. By following the original per-copy lower graph between its two ends, and following connectors alternatingly, these two lower matchings form a single through path with two unbounded ends, one in direction e_1, one in e_2. There is no separate cycle: the path visits copies 1,2,...,M in that order, alternately using the two matchings. Similarly the upper copies form a second through path with ends e_3,e_4. M=1 uses no partial matchings and the two original graph lines themselves serve.

The connections in different groups do not interfere with any part of the actual geometry. To prove this rigorously, first choose the matchings, connector templates and scale S_g for each group, then the corresponding finite fan transition length, all independently of the eventual outgoing axial interface T₀. All new portions in group g have axial parameter at least T₀ and are at a fixed bounded perpendicular distance B_g from the central e_g ray; the unpaired straight ray to infinity has finite fixed perpendicular offset as well. The original union outside its bounded central part consists of the four original ray groups, similarly with bounded perpendicular offsets and nonnegative axial parameters after increasing the central part if necessary. For distinct e_g,e_h, there is a positive constant
    c_{gh}=√(1−max(0,e_g·e_h)^2)
such that ||t e_g−u e_h||≥c_{gh}t for t≥0,u≥0 (minimize the square over u). Hence, subtracting the bounded perpendicular offsets, every new point in group g is separated by at least two from all original or new points in other groups if T₀ is chosen large enough. It is also separated from the bounded central region by choosing T₀ larger again. All mixed pairs with same-group original rays use §3a's complete backward constant graph extension and mixed connector estimates. All original-original pairs retain the original (1); within a group all new-new pairs have already been proved in §3a. This produces a two-component proper smooth union with the global guard (1) and four sole eventual outgoing rays of mutually distinct directions, with no other noncompact geometry. All four labels of every original core are retained, since the interface is chosen beyond the entire core region.

Finally apply §3b pairing e_1 end with e_3 end and e_2 end with e_4 end. As there were exactly two through paths, the result is one compact connected smooth embedded closed curve. It obeys (1) globally. Every original critical contact chord is unaffected and is distance two normal at its two endpoints, so its midpoint forces reach exactly one by §1.

All chosen 4M labels lie on this single curve. Cross-copy labels are at distance strictly greater than two, so no radius≤1 ball can contain one label from each of two different copies. Each original core's six midpoint balls from §2 still contains exactly its original two labels, because any third label in such a ball would be at distance at most two from either endpoint by the triangle inequality, contradicting the cross-copy separation. Thus the exact two-label trace graph is precisely the disjoint union of K4 blocks, not merely a supergraph. Its vertex cover number is 3M and its independence number M. Taking positive odd M→∞ proves the stated critical asymptotic separation from packing.

This construction uses the whole curve's geometry and exact normal guards, not merely the coordinates of an isolated four-point stock; in particular the nearest projection condition is checked for all added connecting portions. The curve is smooth but not asserted real analytic, and its stock is not asserted general-position. The exceptional cross contacts are for CLOSED critical balls, which is essential. For strictly subreach radii they disappear, leaving only the two local short edges in each core, consistent with the previously proved subreach pair extremal one-half. The theorem applies unchanged to spatial curves in R^d for d≥3 by isometric linear embedding; the comparison with planar pennies is specifically the ambient R³ case.