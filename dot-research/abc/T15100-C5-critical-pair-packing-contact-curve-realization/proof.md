# Every packing contact graph is an exact critical-radius pair-trace graph on one thick connected smooth curve

## Main theorem
Let d≥3. Let P={p_1,...,p_n} be any finite nonempty set of distinct Euclidean points in R^{d−1} with pairwise distances at least 2. Define its unit-ball packing contact graph G(P) by edges ||p_i−p_j||=2 (contacts of radius-one balls with disjoint interiors).

Then there exists a single connected C∞ smooth embedded closed curve X⊂R^d of reach exactly one, containing the labels
   ̃p_i=(p_i,0),
and having vertical tangent line at every label, such that the exact two-label traces on these labels of all ordinary CLOSED balls of radius at most reach(X)=1 are **exactly the edges of G(P)**. In particular there is a genuine smooth thick curve for every planar penny graph, using d=3. The entire pair trace family is exact, not only a subgraph construction. The curve may contain additional unlabeled regions and control strands; they do not change the stock of tested labels.

This answers the realization side of the exceptional critical-radius disconnected pair regime in T15080. In contrast with the precisely solved subreach pair hitting number ceil(n/2), the critical closed-radius pair family on a connected spatial curve can have worst hitting number at least n−ceil(5n/16) for all sufficiently large n, via known coin graph constructions. The true exact unrestricted critical pair extremum is NOT claimed here.

## 1. Setup and goal: a global empty-normal inequality

We construct the entire closed curve so that at every point x∈X, every unit vector n_x orthogonal to its tangent line, and every y∈X,
   |n_x·(y−x)|≤||y−x||²/2.                               (1)
This implies reach at least one by a direct nearest-point argument: any ambient c at distance δ<1 from a compact smooth closed curve has a nearest x, and if δ>0 the vector (c−x)/δ is normal by first variation. For every y≠x,
   ||y−c||²−||x−c||²
      =||y−x||²−2(c−x)·(y−x)
      ≥(1−δ)||y−x||²>0.
At δ=0 uniqueness is obvious. Thus every ambient point in the open unit tube has a unique nearest point, as required by the definition of reach. At an actual pair of vertical-tangent core points distance two apart, their midpoint will have both as nearest points at distance one by the same weak inequality at δ=1; this forces reach at most one. We will ensure such a pair exists even if the input packing has no contacts.

If necessary add finitely many auxiliary horizontal centers far from all P and each other, except for one extra chosen pair at exact distance two. Choose the number of auxiliary centers so the total count m is even and at least two, and contains at least one contact pair. All auxiliary separations from original labels are at least two. This is plainly possible in R^{d−1}; for instance one can put the extra contact near a far translation and a further isolated center if needed for parity. These auxiliary labels define additional curve strands but will not be sampled. Relabel all horizontal centers as p_1,...,p_m for the construction. Set D=max_i||p_i||, a fixed finite positive constant (nonzero once m≥2 and separation at least two).

## 2. A large separated fan of vertical graph strands

We start with m vertical strands through the centers, in the core height slab |z|≤H for any fixed H>2. They will remain nearly vertical while fanning out to a very large horizontal scale S chosen later, using a common scalar scaling depending on height:
   x_i(z)=(s(z)p_i,z),   s(z)=1+α(z)².
Choose a smooth nonnegative even function α, equal to zero for |z|≤H, increasing for |z|≥H to a constant sqrt(S−1) by a sufficiently large height Z>H, and constant for |z|≥Z. We will use the core and fan strands only on −Z≤z≤Z, but it is convenient to keep their whole constant vertical extensions as graph curves for estimates.

The transition can be made arbitrarily slow: choose a smooth nondecreasing cutoff ψ from 0 to1, flat at its endpoints, and set α(z)=sqrt(S−1) ψ((|z|−H)/T) with T=Z−H as large as needed. It is smooth through zero because it is zero in a whole core neighborhood. Its first derivative is bounded by const sqrt(S−1)/T, and the second derivative of s is bounded by const (S−1)/T². Thus for any S already chosen and any positive prescribed bounds, T can be increased to ensure
   sup |α'|≤ε,   D sup |s''|≤1,
   c=(D²+D)ε² ≤1/4.                                      (2)
All tangents are nonzero because the height coordinate derivative is one. The flat cutoff ensures they are exactly vertical near their final constant-scale ends.

### Exact separation of any two different graph strands at all heights
Let i≠j and consider x_i(z),x_j(z') with t=|z'−z|. If t≥2 their Euclidean distance is at least two immediately. If t<2, the pairwise original horizontal separation and the scalar triangle inequality give
   ||s(z)p_i−s(z')p_j||
      ≥ 2 s(z) − D |s(z')−s(z)|.
Put α=α(z)≥0. The bound (2) gives |α(z')−α(z)|≤ε t and hence
   |s(z')−s(z)|≤ε t(2α+ε t).
Consequently the horizontal distance is at least
   2+2α²−2Dαε t−Dε² t²
      ≥2+α²−(D²+D)ε² t²
      ≥2−c t²,
where we used 2Dαε t≤α²+D² ε² t². The last lower bound is positive since t<2 and c≤1/4. The full squared Euclidean distance is therefore at least
   (2−c t²)²+t² =4+(1−4c)t²+c² t⁴ ≥4.
So **every** pair of different graph strands remains Euclidean-separated by at least two, even when compared at different fan-out heights or near the exact touching core. This is why the squared slow fan α² is used; mere small slope without this guard would not ensure exact separation at initially touching horizontal centers.

### Exact normal inequality on each individual graph strand
At x_i(z) its tangent vector is (s'(z)p_i,1). For another point on the same strand,
   x_i(z')−x_i(z)
       =(z'−z)(s'(z)p_i,1)+(E p_i,0),
where by Taylor's theorem |E|≤(sup |s''|/2)(z'−z)². A unit vector normal to the tangent annihilates the first term, so
   |n_x·(x_i(z')−x_i(z))|
        ≤ D sup|s''| (z'−z)²/2
        ≤ ||x_i(z')−x_i(z)||²/2
by (2) and the height-component lower bound on that Euclidean length. This is exactly (1) for pairs on a common complete graph strand, including its constant vertical extensions. For pairs on different graph strands the just proved distance≥2 gives (1) trivially by Cauchy–Schwarz.

## 3. Smooth disjoint connector arcs in a halfspace, with a finite normal guard

Since d≥3, any perfect matching of the m distinct points (p_i,0) on the horizontal hyperplane can be realized by m/2 pairwise disjoint compact C∞ embedded arcs in the closed upper halfspace {z≥0}. Their only points in the plane are their matched endpoints, and near every endpoint they follow the upward vertical ray exactly. Here is one direct construction.

Put an initial vertical stalk of length one above each endpoint, disjoint because horizontal centers are distinct. For each matched pair join the two top stalk endpoints by a polygonal V-shaped path through a generic intermediate point in {z>1}, keeping all non-stalk portions in z≥1. Choose the intermediate point so the two segments avoid all other constant stalks and every already constructed polygonal connector except their intended shared own endpoints. Such choices exist: for a fixed starting point and any other line segment not containing it, the directions of rays hitting that segment lie in a set contained in a two-dimensional cone within R^d, hence a Lebesgue-null set in d≥3 for the intermediate point; for a segment incident to the start, only its own line direction must be avoided to avoid unwanted overlap. There are finitely many existing segments. The same finite union of null exclusions from the other endpoint works simultaneously. Also avoid collinear intermediate points to make the two new segments meet only at their intended vertex. Proceed through the finitely many matched pairs, preserving disjointness. Smooth the finitely many corners in sufficiently small disjoint neighborhoods, preserving the initial portions of the vertical stalks. One may round corners inside their local planar two-segment plane with a smooth increasing-angle transition and preserve straight parts outside; the nonreversing bends ensured by genericity admit such embedded smoothing. Disjoint compact arcs and nonincident pieces have positive separation, so sufficiently small smoothings maintain embeddedness and disjointness. All nonvertical portions can be kept strictly above some fixed height η>0, say by smoothing only near the stalk tops and polygon vertices. This produces the promised compact smooth arc union, with a single uniform η for the finite construction.

As a finite disjoint union of compact smooth embedded one-dimensional manifolds with boundary, this connector union has the finite quadratic normal-cone constant L established by the earlier manifold-with-boundary proof, T15000 §1: all pairs x,y in the union and unit outward normal-cone vectors n satisfy n·(y−x)≤L||y−x||². In particular BOTH signs of a vector orthogonal to the full tangent line belong to that cone, even at the endpoints (the normal linear subspace is its lineality). Thus the bound with absolute value holds for the relevant normal vectors. This is from finite C² halfspace charts/Taylor with compactness, not an assumption that its reach is already one. We may scale the entire connector union by a uniform positive factor S to make its quadratic normal constant L/S as small as needed: the normals preserve unit length and positions' differences scale linearly, while squared differences scale quadratically.

## 4. Join two matchings into a single closed thick curve
Use the even count m and prescribe the upper matching
   (1,2),(3,4),...,(m−1,m)
and the lower matching
   (2,3),(4,5),...,(m,1).
Construct separate upper-halfspace arc unions as in §3 for these two matchings, before choosing the common fan scale S. The finite constants L_+,L_- and positive nonvertical height bounds η_+,η_- for them are now fixed. Choose
   S>1, S≥2 max(L_+,L_-), Sη_+≥2, Sη_-≥2.
For this S choose the fan-out graphs from §2 with the derivative bounds (2) and sufficiently large Z>H. Translate the scaled upper connector union to the interface z=Z:
   (x,z) ↦ (S x, Z+S z).
Its endpoints are exactly the final graph endpoints (S p_i,Z). Reflect vertically and translate the scaled lower-matching union by
   (x,z) ↦ (S x, −Z−S z),
matching the lower endpoints (S p_i,−Z). Each preserves the exactly vertical starter near its interface, and the graph strands themselves are exactly vertical in a neighborhood of their respective endpoints (or flat to all orders there), so the joins are smooth regular embeddings through the interface. All upper connectors lie above the upper interface and all lower ones below the lower interface except their endpoints. Their pairwise disjointness within each union and the separation of different graph strands ensure the complete joined curve is embedded. The two alternating matchings connect all m strands in one cycle, so the curve is a single connected compact smooth embedded circle, not a disjoint collection of thick curves. The m=2 case uses the same unique pair in both upper and lower union, which still gives one cycle.

We check the full global inequality (1) with no omitted mixed-region pairs:
- If both points lie on the core/fan graphs within −Z≤z≤Z, §2 proves it, whether on the same graph or distinct ones.
- If both lie in the upper connector union (or both in the lower one), the scaled normal inequality constant is ≤1/2 by choice of S. Their closed-circle tangent line is the appropriate connector tangent, including at endpoints, so both signs of its unit normals are in the cone covered by that bound.
- If one lies in the upper and one in the lower connector union, their heights differ by at least 2Z>2, giving (1) by Cauchy–Schwarz.
- If one lies on a connector and the other on a core/fan graph, consider the connector height measured from its interface. If it is at least Sη_+ (or Sη_-), their vertical separation is at least two, giving (1). If below that height, by construction it is on an initial exactly vertical stalk, which coincides with the constant extension of its associated graph strand x_i(z) at s=S. Both points can thus be estimated by §2 for the full extended graph strands, whether their labels are the same or distinct. The tangent along the connector there is the same vertical graph tangent, so the inequality holds in both directions.

At overlap interface endpoints the tangent descriptions coincide, so these cases exhaust all pairs. Hence the entire curve satisfies (1) and has reach≥1 by §1. There is at least one original-or-auxiliary horizontal pair at distance two and both corresponding z=0 points have vertical tangent lines. The midpoint is a normal displacement of length one from either. Inequality (1) forces all other curve points at distance at least one from that midpoint; the two distinct points both reach one, so nearest projection there is nonunique. Thus the reach is exactly one. All original labels (p_i,0) are actually present in the vertical core and retain vertical tangents.

## 5. Exact pair trace family, and quantitative contrast with strictly subreach

For the original (nonauxiliary) labels, their Euclidean distances are still exactly those of the supplied packing centers; all at least two. If a closed ball of radius≤1 contains two distinct labels, their distance is at most its diameter two, so it must be exactly two. The ball has radius exactly one and its center must be their midpoint, by the equality cases of the triangle inequality for its two radial vectors. Conversely that midpoint unit ball contains the two endpoints of any contact edge. It contains no third original label: if q distinct from both ends p,p' lay at distance≤1 from the midpoint c, then
   ||q−p||²+||q−p'||² =2||q−c||²+2 ≤4,
whereas pairwise original separation gives each term≥4, and their sum≥8, contradiction. Therefore that ball has exactly the two endpoints as its trace. This argument concerns exact traces on the chosen labels, not necessarily on the entire continuum; the latter remains outside its open interior by the normal inequality and may have additional unlabeled nearest contacts, which do not affect the label family. Every sampled pair contact is thus a true exact closed-ball witness, and by the first argument there are no other possible exact pair traces, for any radius ≤reach. This proves the exact graph realization, including the critical radius necessity for these separated stock labels.

In d=3 the packing P lies in R², so this realizes every penny/coin graph (contact graph of disjoint-interior congruent planar disks) as an exact critical-radius pair trace graph on a single smooth spatial closed curve. This is a sharp distinction from the proved strictly subreach regime: the latter has worst pair hitting number ceil(n/2) over arbitrary stocks, while these closed critical witnesses carry general packing contact graphs.

Even disjoint equilateral-triangle groups of packing centers yield pair hitting at least about 2n/3, since each triangle requires two hitting labels, independently of the others. A stronger existing coin graph result transfers immediately. Primary János Pach and Géza Tóth, On the independence number of coin graphs, PDF https://math.nyu.edu/~pach/publications/coincikk.pdf, directly states Erdős's 1983 independence extremal question on p1 and proves F(n)≤ceil(5n/16) for all sufficiently large n by a chain of 16-vertex blocks (Theorem pp2–3). Here F(n) is the minimum possible independence number of a planar n-coin packing contact graph. Rescale their unit minimum-distance convention to distance two if needed. Applying our theorem to each such physical packing stock transfers the independence upper to the exact critical pair-trace graph. Its hitting number is the vertex cover number n−α(G), so we obtain actual connected thick curve stocks with
   hitting ≥ n−ceil(5n/16)
for all sufficiently large n, asymptotic lower fraction 11/16 rather than the subreach 1/2. This is a use of a verified primary construction, not our solution of the still separate coin graph independence extremal problem.

The theorem works unchanged for R^{d−1}-dimensional unit-ball packing contacts in any d≥3 because the only dimension-dependent step was choosing disjoint halfspace connector arcs, valid in ambient dimension at least three. No converse for arbitrary critical pair trace graphs or claim about their exact maximum hitting fraction is made. In particular a sample with closer intra-curve points can have other pair traces and need not be a separated packing. Nor does this pair result imply any answer to the unrestricted free H(16,3) exact triple problem.
