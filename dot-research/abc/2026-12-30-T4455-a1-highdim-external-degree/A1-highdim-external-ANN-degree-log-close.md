# A1: logarithm-close sharp high-dimensional external-ANN degree, independent of distance aspect ratio

## 1. The theorem

Fix d≥2. For every finite Euclidean stock P⊂R^d and external approximation λ>1, one may choose a directed outgoing list at every source so that every actual query and strict greedy sink is a λ-approximate nearest station, with per-source outdegree at most

    O_d((1−λ^{-2})^{−(d−1)/2} · log(2/(1−λ^{-2}))).

The worst necessary degree is at least Ω_d((1−λ^{-2})^{−(d−1)/2}) as λ→1. Thus the exponent matches the universal lower bound up to one logarithm, uniformly in all distance scales, stock size, and geometry. The preceding planar angular-product proof removes this logarithm in dimension two. The present multidimensional construction improves on both fixed angular-nearest-cone O_d((1−λ^{-2})^{−(d−1)}) and radial-annulus bounds that grow logarithmically with the data's distance aspect ratio. It uses only original station labels.

This is an existence/construction bound on directed graph degree, not an exact minimum-cost algorithm, running-time/production benchmark, or lower bound for more powerful ANN search models.

## 2. Exact bad-query criterion

Translate the source to 0, invert every other actual displacement u to w=u/||u||², and let α=1−λ^{-2}∈(0,1). For actual query q=t e (t=||q||>0, ||e||=1), being a sink for selected outgoing inversions Q is exactly h_Q(e):=max_{w∈Q} e·w≤1/(2t).

If an actual station u is too close, ||q−u||<||q||/λ, write r=||w|| and a=e·w/r. Expanding the actual Euclidean inequality gives
    h_p=e·w > 1/(2t)+α t r²/2,
so a>√α. It also gives the required strict support deficit
    h_p−h_Q > α t r²/2 > α r²/(4h_p)=α r/(4a).        (1)
This necessary deficit is scale-sensitive in the cosine a, which is how the construction avoids dependence on the range of actual radii.

## 3. Elementary absolute support approximation lemma

For a finite set S contained in the Euclidean ball of radius 2 in R^d and 0<ε≤1, one can choose O_d(ε^{−(d−1)/2}) labels Q⊂S such that for every unit direction e,
    max_{p∈S} e·p − max_{v∈Q} e·v ≤ ε.

For each point y of a Euclidean η-net on the sphere of radius 4, project y to the compact convex hull of S, and express the projected point as a convex combination of at most d+1 original S labels by Carathéodory. Include all these labels. Choose η=√ε. The sphere net can have O_d(η^{−(d−1)}) points by maximal separation and the ordinary disjoint spherical-cap area packing estimate (for fixed d each sufficiently small cap of chord radius η/2 has area bounded below by a constant times η^{d−1}).

For any direction e and support-maximizer p of S, take y*=p+t e on the sphere of radius 4, where t≥2. Choose a net point y with ||y−y*||≤η and its convex-hull projection p'. Projection optimality gives (y−p')·(p−p')≤0. Substituting y=p+t e+δ,
    t e·(p−p') ≤ −||p−p'||² − δ·(p−p') ≤ η²/4.
Thus support loss≤η²/(4t)≤ε/8≤ε. At least one selected label in the representation of p' has support at least e·p'. This proves the lemma including degenerate/lower-dimensional S; no approximate vertex labels are created.

## 4. Cosine scales, angular patches, and anisotropic kernels

For every dyadic scale a_k=2^k√α≤1 take a cover of the unit sphere by Euclidean chord balls of radius a_k/8, with centers on the sphere, and assign all inverted directions to a containing center using any fixed rule. There are O_d(a_k^{−(d−1)}) patches, each of direction diameter≤a_k/4, by the same elementary sphere packing. If a_k and 2a_k bracket a∈(√α,1], at least one such scale exists; the last scale includes the endpoint a=1. The number of scales is O(log(2/α)).

In each nonempty patch with center unit direction n, let R=max ||w|| among its inverted points. Include a label w_max attaining R. Define the anisotropic linear map
    T(w) = ((n·w)/R)n + (w−(n·w)n)/(R a_k).
The transformed patch lies in the ball of radius 2: axial magnitude≤1 and transverse magnitude≤1/8, since every assigned unit direction is within a_k/8 of n. Apply the preceding absolute support lemma with
    ε_k = α/(128 a_k²)≤1/128.
Include the original labels corresponding to the selected transformed points. Include w_max whether or not the support kernel already selected it.

For this scale, each patch needs at most O_d((a_k²/α)^((d−1)/2)) labels. Multiplying by the number of patches cancels the a_k dependence:
    O_d(a_k^{−(d−1)} · (a_k²/α)^((d−1)/2))
      = O_d(α^{−(d−1)/2}).
Take the union of selected labels at all scales. This gives the stated overall bound. The angular patches depend on the inverse directions, not on partitioning the actual radial scales; even a patch with enormous radial dynamic range has a single R.

## 5. Why all actual external queries are covered

Suppose a bad actual station exists for a query sink, with its e,t,w,r,a satisfying (1). Choose a scale a_k≤a≤2a_k and the patch of w at that scale.

If r≤R/2, the selected w_max has direction within a_k/4 of w's unit direction, so
    e·w_max ≥ R(a−a_k/4) ≥ 3Ra/4 > r a = h_p.
This contradicts h_Q<h_p already forced by (1).

Thus r>R/2. For any direction e, linear transformation gives e·w = (T^{-T}e)·T(w). The axial component e·n differs from a by at most a_k/8, so |e·n|≤17a_k/8. Hence
    ||T^{-T}e|| = R sqrt((e·n)²+a_k²||e−(e·n)n||²)
                  ≤ 3 R a_k.
The chosen patch kernel then gives a selected candidate with normal-dot support at least
    h_p − ε_k ||T^{-T}e||
        ≥ h_p − 3α R/(128 a_k).
But (1) requires a gap strictly larger than α r/(4a) ≥ α R/(16a_k), contradicting this approximation. No assumption is needed that the dangerous w is on the full inverted convex hull, or that h_Q is initially positive; the patch argument directly supplies support from a selected label.

Thus every sink obeys the λ factor. Strict exact greedy search decreases true distance at every step, so must stop after finitely many moves at such a sink. The per-source construction may be carried out independently; the resulting graph is directed.

## 6. Sharp lower exponent

Use source 0 and other stations on the actual unit sphere S^{d−1}. For any ring/sphere label u, put c=max selected u·v. If c≤1/2 or no label selected, query q=u is a strict sink at the origin despite the true nearest distance zero, failure. Otherwise q=u/(2c) is a sink, and u is truly closest among all unit-sphere labels, with distance 1−1/(2c), while origin distance is 1/(2c). Thus approximation demands
    c≥(1+1/λ)/2.
Hence the selected directions must cover all actual sphere labels by spherical arcs/caps of angular radius θ_λ=arccos((1+1/λ)/2)=Θ(√α) as λ→1. Choose finite labels forming a sufficiently fine net on the true sphere, of angular mesh ≤θ_λ (rational stereographic points can be used). Expanding each selected cap to radius 2θ_λ then covers the entire sphere. The ordinary cap area upper bound O_d(θ_λ^{d−1}) proves at least Ω_d(α^{−(d−1)/2}) selected labels.

Alternatively explicit separated finite stereographic grids show the same order: choose chart parameters in a fixed small cube of R^{d−1} with spacing proportional to √α. Their true chord distances under stereographic parametrization are comparable with chart distance on that cube. Choose a sufficiently large spacing constant so no distinct labels cover one another at θ_λ; then EVERY label is required. This establishes the lower even on actual rational unit-sphere stocks, not a continuum assumption alone.

## 7. Independent finite all-query control

The replay verifies genuine integer physical stocks in dimensions 3–5 with directions in rational Euclidean patches and wide radial range. It uses rational scales a_k (α chosen rational square), exact direction-to-center chord comparisons, and a small-stock constructive kernel verification independent of the outer-sphere proof: while removing scaled patch labels, explicitly check every original patch point has distance at most ε_k from a segment between two retained labels in the transformed metric (point-to-segment is enough for these finite controls, guarantees all unit support directions). Always retain the max-radius original label. This is a slower small-instance control for a valid absolute support subset, not the large-input packing construction itself.

For all physical candidate u, the actual bad-query region is the open Apollonius ball centered u/α with radius²=(1−α)||u||²/α². Independently validate its disjointness from the selected local sink polyhedron by exact Euclidean nearest-point calculation: enumerate linearly independent active subsets of at most d selected bisector constraints, compute the orthogonal projection of the center to their affine intersection via a rational Gram solve, and test those candidates satisfying every selected inequality. The unique nearest point to the convex sink polyhedron must occur among these candidates (possibly the center itself; KKT and conic Carathéodory). Verifying their squared distances are all at least the ball radius² therefore controls all real queries, not a sample. No assertion of an actual practical preprocessing complexity is extracted from this exhaustive small verifier.

The lower banks use separated exact rational stereographic sphere stocks in dimensions 3–5, verify every chosen pair falls outside the required angular cap, hence all labels individually necessary, and record a physical bad nearest-query witness when the corresponding label is absent.

Default exact replay: {"asserts":698994,"banks":24,"physicalCandidates":360,"scales":84,"patches":252,"kernelTests":1008,"kernelRemoved":720,"selectedEdges":169,"activeSubsets":3607,"centerTests":360,"projectionTests":54105,"feasibleProjections":5366,"ballSeparations":5366,"lowerBanks":10,"lowerLabels":1861,"lowerPairChecks":685652,"lowerBadQueries":1861}. The lower controls require all [[3,2,9],[3,4,25],[3,8,81],[3,16,289],[4,2,27],[4,4,125],[4,6,343],[5,2,81],[5,3,256],[5,4,625]] labels respectively. These are finite controls of the exact all-query guarantee, not index wall-time tests.
