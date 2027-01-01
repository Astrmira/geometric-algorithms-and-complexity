# C1–C3 / 320. Hereditary shallow-pair incidence, marked ownership and a bounded-alternation inverse

## 1. General theorem

Let P be a finite set of N labeled elements, and let F be any family of subsets of P. Write F|U for its traces on U⊂P, counting distinct sets. Assume the hereditary two-trace bound

    #{T∈F|U : |T|=2} ≤ C |U| A(|U|)                       (1)

for every U, where A(m)≥1 is nondecreasing on positive integers. We will use either A=1, or fixed-order Davenport–Schinzel overhead. For the latter we simply use the pointwise bound #2-traces ≤C_s λ_s(|U|); no monotonicity of λ_s(m)/m is assumed.

Fix an integer k≥2 and a finite bank of actual edges E∈F with k≤|E|≤2k and arbitrary nonnegative weights w_E. Repeated identical edges may be combined. Define the weighted pair load

    Λ = max_{u≠v} Σ_{E⊃{u,v}} w_E.

Define R=N/k≥1. For an order-s Davenport–Schinzel sequence let λ_s(m) be its maximum length, λ_s(0)=0, and let

    B_s(R) = max_{1≤m≤ceil(4R²)} λ_s(m)/m.

If the hereditary bound is C_s λ_s(m), then the simple pair graph G on P, whose edges are all unordered pairs contained in at least one bank edge, has degeneracy O_s(k B_s(R)). In the case (1) with A=1 it has degeneracy O(Ck). Moreover a SINGLE orientation of G gives marked subsets M_E⊂E satisfying

    |M_E| ≥ |E|/3,
    max_v Σ_{E : v∈M_E} w_E ≤ O_s(Λ B_s(R)),              (2)
    (1/N) Σ_E |E| w_E ≤ O_s(Λ B_s(R)).                    (3)

For A=1 the right sides are O(CΛ). These are unweighted cardinality marks (not selections based on an edge's weights); the pair graph orientation and marks work simultaneously for all choices of nonnegative weights on the fixed bank. Equation (3) follows also from direct pair counting. Thus no high-degree regularity hypothesis, independence hypothesis or random geometry is needed.

This is a structural inverse to the high-degree low-pair-load C1/C2 physical trace thinning criterion in packets 318–319. It is not a free ordinary 3D ball net theorem. Later sections give exact geometric classes admitting this inverse.

## 2. Random restriction and hereditary pair graph

For U⊂P of m labels, choose independently each label into S⊂U with probability p=1/k. For every graph edge uv∈G[U], fix one original bank edge E containing both (witness can be chosen without sampling). The event

    E∩S={u,v}

has probability p²(1-p)^{|E∩U|-2}≥e^{-2}/k², since |E∩U|≤2k and ln(1-p)≥-p/(1-p). On this event the pair uv is one actual distinct two-trace of F|S. Different graph pairs are different traces, so linearity of expectation yields

    e^{-2}|G[U]|/k² ≤ E[# actual distinct two-traces on S].  (4)

Here |G[U]| denotes the number of edges of the induced graph. There is no independence assumption across graph pairs.

For A=1 the expectation is ≤C E|S|=C m/k, giving |G[U]|≤e² C km. For the DS case let X=|S|, μ=m/k≤R, T=ceil(4R²). On X≤T, λ_s(X)≤B_s(R)X. A fixed-order crude bound λ_s(x)≤C_s(x+x²) follows by charging adjacent transitions to unordered symbol pairs: restriction to that pair alternates at most s+1 times after suppressing consecutive repeats. Using 1_{X>T}≤e^{X-T}, the binomial factorial moments give

    E[X² 1_{X>T}]
       ≤ (e μ+e² μ²) exp((e-1)μ-T)
       ≤ C μ.

Explicitly, E[X e^X]≤e μ exp((e-1)μ), and similarly E[X(X-1)e^X]≤e² μ² exp((e-1)μ). For μ≤R and R≥1 the final factor (1+μ)exp((e-1)μ-T) is uniformly bounded. The same estimate handles X itself. Therefore E λ_s(X)≤C_s B_s(R)m/k, including arbitrarily small μ. By (4) every induced graph has at most C_s k B_s(R)m edges. Each nonempty induced graph has a vertex of degree ≤2C_s kB_s(R); remove such a vertex recursively, orient its incident edges towards later vertices. This gives a single orientation of maximum outgoing degree D≤O_s(kB_s(R)). The same argument gives D≤O(Ck) in the linear case.

For a more general (1), the same proof works when a polynomial tail bound on the actual two-trace function is available (trivially at most binomial(X,2)), with A(ceil(4R²)) in place of B; one can also use the exact expectation in (4) directly. This explains why the relevant scale is m/k rather than N.

## 3. Marked ownership

Within a bank edge E of size a, every unordered pair is a graph edge and hence has exactly one direction. Sum of within-E outgoing degrees is a(a-1)/2. Mark v∈E exactly if its within-E outgoing degree is at least (a-1)/4. If b marks, sum ≤ b(a-1)+(a-b)(a-1)/4, hence b≥a/3. Every marked vertex has within-E outgoing degree at least (k-1)/4≥k/8. Consequently, for each v,

    (k/8) Σ_{E:v∈M_E} w_E
        ≤ Σ_{u:v→u} Σ_{E⊃{u,v}} w_E
        ≤ DΛ.

This proves (2) and, by summing and using |M_E|≥|E|/3, (3). All statements hold for exact integer labels independent of geometric distances, separation, coordinate bit lengths and radius scales. For k=1 singleton edges have zero pair load and the conclusion need not hold, so k≥2 is essential.

## 4. Bounded exclusive alternation gives hereditary DS two-traces

Suppose F is represented by a finite ordered list of ranges E_1,...,E_M such that for every pair of labels u,v, the ordered list of EXCLUSIVE signs

    + if u∈E_i,v∉E_i;  - if v∈E_i,u∉E_i

(after dropping all other positions) has at most s switches between + and -, for a fixed integer s≥1. Empty sign lists are allowed. This property is hereditary when labels are restricted. The following proof is purely combinatorial.

Initially order labels lexicographically by their entire membership bit string, with earlier one preceding zero and identical strings tied by any fixed label order. At every query E_i stably partition the current order into members followed by nonmembers. Within each of these two parts the prior order is unchanged. Such a stable partition is achieved by adjacent swaps only between inverted pairs (bubble the members left in their old order). For any pair u,v with an exclusive occurrence, its initial relative order agrees with its FIRST exclusive sign; otherwise it is never forced to swap. At a query where both have the same membership its relative order is unchanged. At an exclusive occurrence its relative order is set to precisely the sign. Thus the pair swaps exactly the number of exclusive switches, at most s. This constructs an actual piecewise-linear sweep: assign current ranks as real heights, let one adjacent pair of height trajectories exchange by linear interpolation during a unit interval, hold all others fixed, and between queries keep ranks for a small additional interval if necessary. Each crossing is simple, distinct in time from every other crossing, and exactly the indicated pair. Every E_i is a strict lower prefix at an actual time. This proof gives the known kind of s-intersecting curve representation directly, with no smoothness, drawability or genericity assumption.

Now restrict to m labels and use this sweep. Between adjacent crossings all heights are distinct. A change of the bottom TWO labels as an unordered set can occur only at a crossing with exactly one trajectory strictly below the crossing height (ranks two and three). No extra strict lower-prefix exact two-trace occurs at an equality; it must have both or neither tied trajectories and is already seen on nearby open intervals. Hence the number of distinct exact two-traces is at most 1+T_1, where T_1 counts crossings with at most one trajectory below.

Independently retain each of the m trajectories with probability 1/2. For every crossing counted in T_1 there is probability at least 1/8 of retaining its two defining curves and omitting the at most one below. On this event it is a genuine simple transition of the sampled LOWER envelope. Different crossings are distinct times. For any subset of m' trajectories its lower-envelope active-label sequence is an order-s DS sequence: an alternating subsequence of length s+2 on two labels would force at least s+1 distinct crossings by continuity and the strict active intervals. So the number of lower-envelope transitions is ≤λ_s(m') (zero for an empty subset), which in turn is ≤λ_s(m). Taking expectations yields T_1≤8 λ_s(m), and #exact two-traces≤9λ_s(m) for m≥1. For m=0 the count is zero. This proves the DS hypothesis of sections 1–3 for all ordered families with bounded exclusive alternation.

## 5. Actual 3D balls on true center curves and planes

Let P⊂R³ be actual finite labeled data. A fixed continuous allowed-center path c:I→R³ on a real interval I is assumed to have at most s connected components in the inverse image of every affine plane, for a fixed s≥1. Equality on an interval is allowed; the whole parameter interval counts as one component if it is all equal. On any finite selected bank of actual ordinary open or closed balls whose centers lie on that path, choose a parameter for each and sort by parameter (ties arbitrary). For labels u,v, whenever a ball contains u but not v, the true squared distance to u is STRICTLY smaller than that to v. The converse exclusive sign forces the opposite strict inequality. At equal center the signs cannot oppose regardless of the chosen radii or open/closed convention. Their difference as a function of t is affine in c(t). Distinct physical u,v have a nonzero difference direction; consecutive opposite strict signs require a connected zero component separated from all other such components by a strict sign. Hence at most s exclusive switches. Coincident data labels never occur exclusively. All restrictions retain the property. Section 4 proves the marked-load inverse with B_s(R) for actual balls on such a path. Fixed semialgebraic/o-minimal definable one-dimensional center sets have a finite such path decomposition by uniform finiteness of plane sections (see T11210). Isolated centers give nested ranges and fit s=1 with no exclusive switches.

Next let allowed centers lie in a fixed affine plane, identified by Euclidean isometry with z=0. Map data p=(x,y,z) to the 3D feature (x,y,|p|²). Squared distance to center (a,b,0) differs from the affine function |p|²-2ax-2by by constant a²+b², so each actual ball's trace is a true affine halfspace trace in the 3D feature space. For every m-label restriction of this feature stock there are at most 7m distinct exact two-label halfspace traces. Here is a proof with degeneracies.

First identify coincident feature positions. A two-label trace either consists of one coincident class of size two (at most m/2 possibilities), or two distinct singleton classes. Work on the distinct feature-position stock; consider all exact-two traces among its points, an upper bound on the second case. Finite open/closed halfspace traces can be strictified by slightly moving the threshold and then perturbing the linear objective to make all feature scores distinct while preserving the trace. A nonempty strict halfspace trace necessarily contains some convex-hull vertex. If both points of the trace are hull vertices, they are the bottom two of a strict linear objective; the second has an improving hull edge, by the tangent-cone generation of a convex polytope at a vertex. The only improving point in the entire stock is the first. Thus these two vertices are an actual hull edge. In dimension≤3 there are at most 3m hull edges, by planarity in dimension three, polygon/segment cases otherwise. If exactly one selected point p is not an extreme vertex, fix once for each such p a Carathéodory representation by ≤4 actual extreme vertices. Any halfspace containing p must contain at least one of those vertices (convexity of its complement). Its unique other label q therefore belongs to that fixed list, giving at most four choices per nonvertex. Combining gives at most 7m; indeed counting separate extreme vertices, nonvertices and coincident classes yields ≤4m+m/2, so the stated 7m is conservative. Zero-dimensional and singleton cases are included by the coincident case. This proof does not require a general-position perturbation of the stock. Consequently plane-center actual ball banks have (2)–(3) with an absolute constant and no coordinate or radius assumptions.

For a fixed finite union of plane centers and bounded-crossing paths, assign each bank edge to one component containing its actual witness center. The hereditary pair counts add. The theorem therefore holds with A constant times the maximum B_s(R) over the fixed components; alternatively orient their induced union graph with the summed degeneracy. All original actual ranges are preserved. No claim for unrestricted 3D centers or arbitrary curved two-dimensional patches is made.

## 6. Consequences for the high-degree contact construction direction

For fixed s, standard DS bounds give B_s(R)=R^{o(1)} and in fact B_s(R)=o(log R); for s≤2 it is bounded, for s=3 it grows on inverse-Ackermann scale. Thus for every bank as above the total weighted average degree divided by the maximum weighted pair load is at most O_s(B_s(R)), even before thinning. In particular a critical bank with k=Theta(log N), uniformly polynomial incidence degree and polynomially smaller pair load cannot be ordered with bounded exclusive alternation. No assertion that all actual 3D ball contact banks admit such an order is intended. For a possible future lower-bound construction, high weighted interaction is ruled out for arbitrary plane-center banks and all fixed tame one-dimensional center families. This is a deterministic witness-family structural constraint, rather than an inference from an already known net-size upper. It gives a large marked part of every actual range with uniformly bounded weighted load, even when degrees of the unmarked labels are arbitrary.

The proof generalizes to bands k≤|E|≤C_0 k with constants depending on C_0 (in (4) replace e^{-2} by e^{-2C_0}). For arbitrary sizes between k and K, applying separate dyadic bands gives the sum of corresponding overheads in the average-degree bound; a single-band marked ownership statement uses one band only. We do not claim a log-free result across arbitrary bands.

## 7. Provenance

- The property in section 4 is the transposed ordered incidence-matrix form of s-intersecting 0–1 vectors studied by S. Buzaglo, R. Holzman, R. Pinchasi, *On s-intersecting curves and related problems*, SoCG 2008, pp. 79–84, https://holzman.technion.ac.il/files/2012/09/p79-buzaglo.pdf (definition of t-intersection property on PDF p. 2 and curve realization discussion on p. 3). B. Keszegh and D. Pálvölgyi, *An abstract approach to polychromatic coloring: shallow hitting sets in ABA-free hypergraphs and pseudohalfplanes*, JoCG 10(1), 1–26 (2019), https://jocg.org/index.php/jocg/article/download/3067/2792/8170, discuss these families and the ABA-free/pseudoline correspondence. We do not assert novelty of the general representation idea or an external open-question resolution.
- Standard envelope/DS sequence estimates as in S. Pettie, *Sharp Bounds on Davenport–Schinzel Sequences of Every Order*, JACM 2015, https://arxiv.org/abs/1204.1086. The lower-envelope random-half appearance calculation is included explicitly, and its finite proof does not require a new DS estimate.
- Prior own T11210 established sublog strong-net upper for fixed tame one-dimensional center paths and linear for plane centers, with a sharp center-locus phase classification. The addition here is the general hereditary two-trace-to-weighted-pair graph inverse, common orientation/marked subsets, and explicit abstract bounded exclusive-alternation reduction. It is not a new proof claim for the earlier full center-locus net result.
- The pair-load motivation builds on T13860 and the stronger weighted Bernoulli thinning packets 318–319. This result excludes a substantial geometric architecture for that sufficient condition, but does not synthesize a new unrestricted hard bank or solve C1/C2/C3 original propositions.

Native controls verify the exact permutation-sweep realization and pair switch counts; complete finite subset sweeps and the exact half-sample visible-crossing bound; exact rational two-label restriction probability inequalities on every induced label substock; deterministic orientation and weighted ownership; actual integer sphere threshold queries on plane and polynomial center paths, including repeated/coincident feature labels. These are small finite controls, not asymptotic empirical claims.
