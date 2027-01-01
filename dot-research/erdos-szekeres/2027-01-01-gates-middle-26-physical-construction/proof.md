# Two three-edge gates: sharp-scale physical lower construction

**Scope.** Let K≥6 and 3≤D≤K−3. There exists a finite general-position planar stock P=H∪Q, whose actual convex hull H=(v₀,…,v_{K−1}) has K vertices in CCW order, such that χ(P)=K and every line through two distinct Q points crosses both boundary arcs v₀→v₃ and v_D→v_{D+3} (indices modulo K). Moreover,

    |Q| = binom(K,D−1) + binom(K,D+1) − 4.       (1)

In particular K=6,D=3 gives 26 inner points and six outer vertices, with all inner pair lines separating v₀ from v₃. This is a **physical lower bound in the previously unclosed two-three-edge-gate case**, not the missing universal upper bound |Q|≤26. The 32-point lower bound for the ordinary seven-vertex Erdős–Szekeres problem is classical; the novelty being certified here is that this cardinality can satisfy the stated additional two-gate geometry, together with its general K,D construction.

**Attribution.** The lattice walk encoding and large-base threshold-vector realization are adapted from the repository notes experiments/erdos_szekeres_20261231/gates.md (main blob SHA 782c9590ba51e00712bdbae54b879c3030a7ed7163fcc4fc4e80990c488bc42b). The outer-arc criterion is the elementary geometric argument from gapcycle.md. The new ingredient is selecting exactly the two equal-first-and-last-step layers, yielding simultaneous exact endpoint balances for *both* turn-switch directions. The cited note gives lower/upper coincidence for up to four total gate edges, a separate five-edge construction, and leaves the six-edge case open.

## 1. The central two layers

Put U=D+1, V=K−D+1, N=U+V=K+2. Consider all monotone unit lattice walks starting at (0,D), ending at (U,D+V), and remaining in the band 1≤Y−X≤K−1. Let s=0,…,N denote step count and t=D+s the coordinate sum. Retain precisely those walks w for which the first and last steps are equal (both X or both Y). Write

    (X⁻,Y⁻)=(X(1),Y(1)),      (X⁺,Y⁺)=(X(N−1),Y(N−1)).

There are two cases:
* XX: X⁻=1,Y⁻=D; X⁺=D,Y⁺=K+1.
* YY: X⁻=0,Y⁻=D+1; X⁺=D+1,Y⁺=K.

In both cases,
    
    X⁺−Y⁻=0,      Y⁺−X⁻=K.                       (2)

The remaining middle K steps of an XX walk have horizontal count D−1 and vertical count K−D+1; their gap starts at D−1 and ends at K−D+1. Without the band restriction their number is binom(K,D−1). Exactly one such word hits 0: it must use all D−1 negative steps first. Exactly one hits K: it must use all K−D+1 positive steps first. These distinct words cannot hit both, because moving from 0 to K or K to 0 already costs K further steps, in addition to the positive initial distance. Thus the XX count is binom(K,D−1)−2. The YY count similarly is binom(K,D+1)−2 (gap starts at D+1 and ends at K−D−1). Since D and K−D are at least three, both first/last steps and their intermediate endpoints satisfy the band. This proves (1).

## 2. One strict planar stock for all retained walks

For any (not necessarily retained) band walk at t=D+s define

    a(t)=clip(floor((t−K+1)/2),0,2),
    b(t)=clip(floor((t+1)/2),D,D+2).

Both functions are nondecreasing. At every walk vertex at this time,

    a(t) ≤ X < b(t) ≤ Y < K+a(t).                (3)

Indeed, X+Y=t and 1≤Y−X≤K−1 give X≥ceil((t−K+1)/2), X≤floor((t−1)/2), Y≥ceil((t+1)/2), Y≤K−1+floor((t−K+1)/2). The truncations are valid because X≥0, X≤D+1, Y≥D, Y≤K+1. More explicitly, when a is clipped below to 0 the displayed upper bound on Y is at most K−1; when a is clipped above to 2 use Y≤K+1. When b is clipped above to D+2 use X≤D+1; when b is clipped below to D use Y≥D.

For each s=1,…,N−1 and integer r strictly above the minimum X_w(s) and at most its maximum, choose a distinct positive-horizontal vector u_{s,r}. Choose slopes strictly increasing in s, with distinct slopes also between thresholds at the same s. All slopes lie in one small open angle interval. Assign features (s,r) any distinct integer powers e(s,r)≥0. Set

    q_w = sum_{(s,r): X_w(s)≥r} B^{e(s,r)} u_{s,r}

with B sufficiently large. Distinct walks differ at some intermediate vertex. For any two walks, the highest power whose indicator differs dominates their difference. Its direction is the forward pair direction if the terminal walk has the indicator, and the reverse otherwise. Hence the forward pair q_x→q_y has positive horizontal projection, controlling feature (s,r), and X_x(s)<X_y(s) while Y_y(s)<Y_x(s). The actual forward angles have exactly the ordering of their controlling feature slopes (unless the feature is the same, which is harmless for disjoint pairs). At a common endpoint, two forward directions cannot use the same highest feature: the three indicator words are lexicographically ordered by powers and the highest differing feature for consecutive pairs cannot be the same; more generally, at a common start or end two directions may use the same feature if the common endpoint lies on one side of two others, but on a *consecutive forward path* the two consecutive features are distinct. In every left- or right-turn chain of same-direction edges the relevant feature times are therefore nondecreasing or nonincreasing as prescribed by their true angular motion. If slopes coincide at equal feature labels the times are equal and the coordinate comparison is still valid.

For clarity, noncollinearity of any three inner points follows by ordering them by horizontal coordinate. Their two consecutive forward differences have distinct highest features, therefore distinct limiting slopes and, for large B, strictly different actual slopes. This also proves the ordering assertion for any two differences with distinct highest features. If highest features coincide, their times are equal, so no order distinction is needed in the bounds below.

Place the K outer vertices on a sufficiently large circle centered at the origin. The first entry gate has boundary transitions at a=1,2; place v₁,v₂ on the reverse rays between the corresponding consecutive time slopes. The second exit gate has transitions at b=D+1,D+2; place v_{D+1},v_{D+2} on the forward rays between the corresponding slopes. If two time transitions coincide, choose distinct rays within the same open angular gap. Put v₃,…,v_D in a small lower angular interval and v_{D+3},…,v_{K−1},v₀ in a small upper angular interval, in CCW order. Both groups are nonempty because of the hypotheses on D. Choose the intervals so every angular gap <π, and no pair of vertices is antipodal. Every outer vertex is then strictly extreme, and the origin is strictly internal. At the origin every direction assigned to time s enters edge a(t) and exits edge b(t); the large outer radius preserves these strict signs for actual q pairs. In particular

    D(q_x,q_y)={v_{a(t)+1},…,v_{b(t)}}

is exactly the strict right-side outer set of a forward edge. A reverse edge has the complementary right-side set. Both sets contain at least two vertices as follows also from (3) and the strict inequalities at the pair. No outer-inner pair line passes through another vertex. No triple with two outer and one inner points is collinear, since no two outer rays are antipodal and the inner points are centrally bounded.

One may choose all data rational. The accompanying integer program chooses rational circle points, avoids every antipodal pair, takes integer direction numerators, clears denominators of the hull rays, and fixes a provably sufficiently large B. If C bounds all cleared integer ray and direction coordinates, take B=64C²+1. The difference of any two q points divided by its largest power is ±u plus an error whose individual coordinates are at most C/(B−1). Every determinant between distinct integer rays or feature vectors is a nonzero integer, so error at most 4C²/(B−1)+2C²/(B−1)²<1 preserves its sign. Every feature horizontal component is positive. Scaling the integer hull by R=100(C+Q_max)², where Q_max is the largest absolute inner coordinate, preserves all pair/H signs and both-outer/inner signs by direct determinant expansion: the nominal integer determinants have magnitude at least one and the lower-order terms are bounded respectively by 4Q_max² and 4C Q_max. This makes the construction genuinely finite, not an infinitesimal combinatorial surrogate.

## 3. No convex subset with more than K points

Write the positive-horizontal directions as forward and their opposites as reverse. On a left-turn forward chain, each edge increases the X coordinate of its controlling time by at least one. The times are nondecreasing (because they respect the actual forward angle and all different times have strictly ordered slopes); each walk's X is nondecreasing with time. Thus if the endpoints are u,w, the number of edges is at most X⁺_w−X⁻_u. Similarly on a left-turn reverse chain the controlling times are nondecreasing and each edge increases Y, so its length is at most Y⁺_w−Y⁻_u.

For a convex subset of inner points only, orient its polygon CCW and split at its leftmost and rightmost vertices (true horizontal coordinates are distinct). Its lower chain runs forward from u to w; its upper chain runs reverse from w to u. Hence their total edge count, which equals the vertex count, is at most

    X⁺_w−X⁻_u + Y⁺_u−Y⁻_w
      = (X⁺_w−Y⁻_w) + (Y⁺_u−X⁻_u) = K

by (2). One/two-point sets are automatic.

Now consider any left-turn chain of at least one edge with all strict right-side outer sets contained in some proper contiguous outer arc G of g≤K−1 vertices. Extend gate entry/exit indices as integers on a cyclic lift; each edge's right-side index interval (entry,exit] lies inside the same lifted G. At a common inner endpoint, a CCW turn rotates both intersections with the convex hull CCW. These entry/exit indices are nondecreasing within this lift: choose any outer vertex outside G, strictly on the left of both directed edges. Both directions then lie in the same open semicircle determined by the ray to this vertex. Their positive turn does not pass an intersection with that ray, hence neither entry nor exit can cross the excluded vertex. Indices can therefore be maintained in the single common lifted arc; no arbitrary full rotation or winding is being assumed.

There can be at most one switch between forward and reverse edges. Indeed, two switches would require either a forward entry a∈[0,2], a reverse entry b∈[D,D+2], and then a forward exit b′+K≥D+K (span at least K+D−2≥K+1), or the reverse-to-forward-to-reverse counterpart (span at least 2K−D−2≥K+1). Both contradict g≤K−1.

If all edges forward, let a₀ be the first entry and b₁ the last exit. The first walk coordinate is at least a₀ and the last strictly less than b₁ by (3), so length ≤b₁−a₀−1≤g−1. For all reverse use the same argument on Y with first b₀ and last a₁+K.

For forward followed by reverse, let a₀ be the first forward entry, a₁+K the last reverse exit, and w the shared switch vertex. The two segment lengths are bounded respectively by

    X⁺_w−a₀,    K+a₁−1−Y⁻_w.

Their sum is at most K+a₁−a₀−1, since X⁺_w−Y⁻_w=0. As the total lifted right-side interval fits into G, this is at most g−1.

For reverse followed by forward, let b₀ be the first reverse entry, b₁+K the last forward exit, and w the switch. Segment lengths are bounded by

    Y⁺_w−b₀,    b₁−1−X⁻_w.

Their sum is at most K+b₁−b₀−1 using Y⁺_w−X⁻_w=K. Again this is ≤g−1. These are the simultaneous endpoint-balance inequalities missing from the direct full six-edge construction.

Finally take a convex polygon including some selected outer vertices. Its consecutive selected outer vertices subdivide the hull boundary into arcs of edge counts d. On each arc, the polygon inserts q inner points. If q≥2, its internal directed chain edges are left-turn and have strict right-side outer vertices only among the d−1 omitted outer vertices on that arc. To see this when the selected endpoints A,B are distinct, the intervening convex chain lies on the right side of AB, and the line of each internal edge has A,B strictly on its left. Its intersection with the convex hull is connected and cannot cross segment AB, so its strict right-side outer vertices lie only in the corresponding cap. Thus apply the chain bound with g=d−1: q−1≤d−2, i.e. q≤d−1. If q=1, a one-edge outer gap cannot contain an inner insertion since its hull edge is supporting, so the same inequality holds. If exactly one outer vertex is selected, use the full circular gap d=K and G consisting of all other outer vertices; every internal edge has the selected vertex strictly left. Therefore the total number of polygon vertices is at most sum d=K. The hull itself has K vertices, establishing χ(P)=K.

## 4. Independent exact controls and limits

Run the standard-library check.py to regenerate 13 actual integer stocks (K=6 at eight feature power orders; both D for K=7; all three possible D for K=8). It checks every intermediate band vertex, every actual inner pair's strict right-side outer labels, all inside inequalities, all triples' general-position determinants, and all fixed endpoint maximum convex chain lengths computed on the actual coordinates independently of the walk estimates. For the first 32-point stock, an independent exhaustive census of every seven-element subset using exact hull turns also checks no convex seven-set. Result JSON is frozen.

The lower construction neither asserts all 54 original lattice labels can be occupied nor proves the 26 upper bound. The previously certified general two-gate K=6 upper bound is 42 inner points, via a different combinatorial relaxation and RUP proof. The missing bound remains open. No global ES proof or refutation is claimed.
