# A1/A3 — exact multi-gate separator component capacity in a true strict navigator

This theorem generalizes the single-articulation angular separation and external-query cap capacity packets. It concerns ordinary finite Euclidean strict site navigation, not a guarantee that greedy search for arbitrary external queries succeeds. The separator is an arbitrary nonempty subset of existing sites, not an auxiliary set chosen independently of the actual graph.

## 1. Model and nearest-gate angular runs

Let G be an undirected graph on distinct finite sites P⊂R^d. It is strict navigating if for every ordered pair of different sites (x,y), x has a neighbor z with |z−y|<|x−y|. Iterating gives a finite strictly decreasing path to y. Let S⊂P be a nonempty separator set of k actual sites; components mean connected components of the induced graph G−S. All arguments also hold for a directed strict navigator if components mean **weak** components of the induced directed graph (i.e. components of its underlying undirected graph); arbitrary strongly connected components would not give the needed path-through-S statement.

For any x,y in different components, each directed decreasing path between them must meet a gate in S. Consequently

    |x−y| > min_{s∈S}|s−y|   and   |x−y| > min_{s∈S}|s−x|.      (1)

The inequalities are strict, including nearest-gate ties. Assign each x∉S to a nearest gate σ(x)∈S, breaking ties by a fixed arbitrary convention. If x,y in different components both have σ=s, (1) gives |x−y|>max(|x−s|,|y−s|). By the law of cosines their unit rays at s have dot product strictly less than 1/2: if radii a≥b>0 then a²+b²−2ab cosθ>a², so cosθ<b/(2a)≤1/2.

Denote by κ_>(d) the maximum number of unit vectors with strict pairwise angular separation >60 degrees (strict kissing-code number, no weak-boundary convention). A gate has at most κ_>(d) different component labels in its assigned points; choose one representative of each label. Every component has some representative assigned to a gate, so

    #components(G−S) ≤ k κ_>(d).                              (2)

This is sharp for arbitrary true navigating graphs with exactly k gates. Choose k gate sites at mutual distances greater than 3 and place κ_>(d) unit-code leaves around each gate. Different clusters are more than unit distance apart, as are distinct leaves in the same cluster. Join all gates by a clique and every leaf to every gate, with no leaf-leaf edges. From any leaf toward another leaf, the latter's own gate (distance one to target) improves; any source or target gate is directly adjacent as needed. This is an actual strict navigator. Removing all k gates gives k κ_>(d) singleton components. The construction need not be plane or sparse; do not assert sharpness within trees or any restricted low-cycle-rank class.

In the plane κ_>(2)=5 (strict angle >60 requires fewer than six directions, regular pentagon realizes five). All directions of assigned points from different component labels are >60 degrees apart. Sorting their directions circularly, every transition of labels between consecutive directions therefore consumes a gap >60 degrees, so there are at most five cyclic label runs (if only one label, one run). Same-direction ties can occur only within a label. Each gate's directional component metadata can be stored as at most five angular-run intervals; this is an exact combinatorial statement, not a claim about how to compute the whole graph's minimum separator.

For example, if G is almost a tree, taking S to be endpoints of its surplus edges over a fixed spanning tree leaves a forest. In the plane that forest has ≤5|S| components by (2). Its total tree attachment edges into S is at most #components+|S|−1, since contracting each tree component in the spanning tree gives a tree on those components and S. Thus the number of attachment incidences is O(|S|) in this low-cycle-rank decomposition even if some components contain many vertices. This consequence does not imply the forest components themselves navigate globally (paths could leave via more than one gate), and is not a nearest-neighbor search complexity theorem.

## 2. External close-ball capacity, arbitrary number of gates

Let q be an arbitrary external query point and L=min_{s∈S}|q−s|>0. Fix radius 0<R<L and λ=L/R>1. We count the distinct components of G−S that have at least one actual site inside the open ball B(q,R). The corresponding closed ball has the same universal sharp bounds and achievable values.

Choose one actual representative x_i from every represented component. Let r_i=|x_i−q|≤R. For any two such representatives (1) and reverse triangle imply

    |x_i−x_j| > max(L−r_i,L−r_j) = L−min(r_i,r_j).            (3)

If one radius vanishes, there cannot be another representative since its distance is ≤R<L. For at least two representatives all radii are positive; let u_i=(x_i−q)/r_i. If r=min(r_i,r_j) and r'=max, triangle inequality gives

    |x_i−x_j| ≤ r |u_i−u_j|+r'−r ≤ r |u_i−u_j|+R−r.

Comparing with (3) yields r|u_i−u_j|>L−R, hence

    |u_i−u_j| > λ−1.                                       (4)

The angular code is now around the query, not around any individual gate. Let M_d(λ) be the largest cardinality of a unit spherical code in R^d with strict mutual chord length >λ−1, with one point always allowed; M_d(λ)=1 if λ≥3. Then the number of near components is at most M_d(λ), independent of how many gates there are. This improves merely summing single-gate capacities whenever k is large.

The bound is **sharp with arbitrary gate count**, and for every prescribed k≥M_d(λ). Choose a unit code attaining M_d(λ) (finite for λ>1 by compactness/packing; the finite maximum cardinality is attained by definition of existence, no assertion about maximum separation on the strict boundary). For each code direction u_i create one representative leaf x_i=q+r u_i with common r<R sufficiently close to R, and one dedicated gate s_i=q+L u_i. Strict inequality (4) permits choosing r uniformly so

    r|u_i−u_j| > L−r = |s_i−x_i| = |s_j−x_j|.

Join all gates by a clique and every leaf to every gate, no leaf-leaf edges. Again this is a true strict navigator: each leaf toward a different leaf improves via the target's dedicated gate, and all rows incident to a gate are direct. Removal of S leaves precisely the distinct singleton components, all in the open ball. Extra gates if needed may be distinct sites at distance ≥L, joined to every gate/leaf, without changing the argument. For λ≥3 a single leaf realizes the bound. The closed version is achieved by the same open construction. The λ=1 open-ball case still obeys individual gate packings below, but the global query-centered code only requires >0 separation and has no finite arbitrary-k bound in dimension ≥2, consistent with these constructions.

In particular for planar d=2 and 1<λ≤3, put θ=2 arcsin((λ−1)/2). A strict unit-circle code requires each circular gap >θ, hence mθ<2π for m≥2, and a regular m-gon attains whenever this holds. Thus

    M_2(λ)=max(1, ceil(2π/θ)−1)
          =max(1, ceil(π/arcsin((λ−1)/2))−1),       1<λ≤3,
    M_2(λ)=1,                                      λ≥3.

The ceiling minus one retains the strict angular boundary, e.g. M_2(2)=5, not six; M_2(3)=1. General spherical codes need not have an explicit formula.

## 3. Fixed k elementary additional bound; exact λ≥2 in any dimension

For each gate s, assign every chosen near representative to a nearest actual gate. Its unit direction at s lies in the cap centered at q−s of half-angle arcsin(R/|q−s|)≤arcsin(R/L)=arcsin(1/λ). Representative directions assigned to the same gate from different components are >60 degrees apart by §1.

Let H_d(λ) be the maximum strict >60-degree spherical packing in a closed cap of half-angle arcsin(1/λ); using closed caps is a valid upper for either closed or open ball. Then

    #near components ≤ min{M_d(λ), k H_d(λ)}.                 (5)

At λ≥2 every such cap has angular diameter ≤60 degrees, hence H_d(λ)=1. Thus the fixed-k bound is exactly

    #near components ≤ min{k,M_d(λ)},         λ≥2,

and the dedicated-gate construction of §2 achieves that value for every k (take a code subset of that size). λ=2 and λ=3 are strict boundaries; no near two-component case at λ=3 even with arbitrarily many gates. At λ<3 a two-gate example with opposite representative rays and r→R supplies two near components, so the gate-to-ball separation threshold three is sharp for allowing multiple gates.

For planar nearest-gate metadata, the cone of directions from each gate toward B(q,R) has angular width ≤60 degrees at λ≥2. Since distinct component run intervals are separated by >60 degrees, it intersects at most one component label's run interval. For each gate we can therefore retrieve at most one *potential* near component by this routing filter (it may be false positive because the radial coordinate is ignored). This is a meaningful low-cost component-label pruning rule; it does not by itself give an exact query time or end-to-end ANN search guarantee. If all gates are farther than three times a known near radius, there is at most one actual near component by §2, not necessarily just one angular potential.

The exact finite-k planar intermediate regime is a separate extension; no equality of the two upper bounds in (5) is asserted for 1<λ<2 here.

## 4. Scope and controls

The independent verifier constructs real rational gate-star groups, actual directed comparison witnesses for every ordered row of the symmetric gate/leaf graphs, exact nearest-gate assignment and strict angle separations, actual connected component counts after gate removal. For near-query capacities it uses rational unit-circle approximations of the sharp regular-code sizes, exact rational squared norm/cross-distance checks, and strict inward radii with the dedicated gates. General spherical packing bounds follow analytically from triangle inequality and strict navigation, not from the finite banks. These results do not equate internal site-navigation with greedy external-query navigation, or predict measured ANN recall, latency, graph density, or runtime.
