# Arbitrary query direction geometry and sharp planar arc degree

## Direction sets in any dimension

At one physical source translated to 0, let Ω be any set of unit query directions in S^{d−1}; allowed actual queries are nonnegative multiples of directions in Ω (or any subfamily thereof; q=0 is never bad). Put κ=1/λ∈(0,1), δ=1−κ², and α=acos[(1+κ)/2].

For every finite physical stock, a simple workload-aware upper bound is the covering number of Ω by subsets of Euclidean chord diameter ≤1−κ:

    minimum external λ-sink degree on Ω ≤ CovDiam(Ω,1−κ).

Proof: for each nonempty cover set A choose the actual nonzero physical site p maximizing

    score_A(p)=inf_{ω∈A} ω·p/||p||²

over the finite stock. If q=ℓ ω with ω∈A, ℓ>0, is genuinely bad because ||q−p_i||<κℓ, then for every ω′∈A,

    ||ℓ ω′−p_i|| ≤ ||q−p_i|| + ℓ||ω′−ω||
                 ≤ ||q−p_i||+(1−κ)ℓ < ℓ.

The strict slack is uniform over all ω′ because the first term is strictly below κℓ. Hence score_A(p_i)>1/(2ℓ), even if A is not closed. The maximizing chosen p has at least that score, and so strictly improves at q. Selecting one actual site per cover cell gives the result, with duplicate sites counted once. This is a load-dependent directional cover for genuinely provided support, not an inference of a real workload dimension, recall, or observed query distribution.

The uniform worst degree over arbitrary stocks also obeys the lower

    Pack_{Ω}(α) ≤ sup_P minimum external degree on Ω,

with Pack denoting strict angular separation >α. Take any strict packing of unit directions from Ω as the actual original unit sites. For each target use its radial private query just above the lower endpoint 1/(1+κ) of its open Apollonius interval: all other unit sites have projection strictly below ρ=(1+κ)/2, so a sufficiently nearby query threshold rejects all others but accepts the target. Query directions are exactly the specified Ω. Thus these are genuine mandatory neighbors.

These two bounds have different angular scales. The planar arc theorem below shows one cannot in general replace the upper chord scale 1−κ by the larger packing angle α with a universal constant.

### Exact thin line and angular tube directional entropy

If queries are in a relative ε-tube around a line, their normalized directions lie in two opposite caps, each of angular radius β=asin ε. Any two directions inside the same cap have chord distance ≤2 sin β=2ε. Therefore if ε≤(1−κ)/2, the two-cover bound gives at most two original neighbors. This is sharp over unrestricted ambient stocks because the two opposite unit sites on the line both require their own radial query. It improves the one-extra-coordinate fold degree bound in this special case, including its weak endpoint inequality (which is meaningful here because the original badness is strict).

For a k-dimensional source-relative span U, the relative ε-tube has each unit direction within angular radius β=asin ε of its normalized projection onto S^{k−1}∩U. Define θ=2 asin((1−κ)/2). If ε<(1−κ)/2, cover the actual projected normalized directional support by sets of angular diameter ≤θ−2β (not necessarily all of S^{k−1}). The preimages then have chord diameter ≤1−κ by the spherical triangle inequality. In particular the full projected sphere admits a cover of size O_k((θ−2β)^(−(k−1))) by the elementary fixed-dimensional sphere covering bound; θ−2β≥1−κ−2ε by asin derivative ≥1. Thus the degree may use the minimum of this support-dependent directional cover and the folded dimension bound D_{k+1}(1/(κ+2ε)). For a common affine query flat F of dimension k, use U_s=span(F−s) of dimension ≤k+1 at each physical source s; the actual angular radii and projected covers may be source-specific. Finite unions of support cells can mix these bounds and take the union of chosen physical sites.

## Sharp collective planar degree for a direction arc

For d=2 fix any specified circular direction arc I of angular length L∈[0,2π], allowing closed endpoints and also L=0 (a single ray). Let D_arc(L,λ) be the supremum over all finite planar stocks of the minimum actual external λ-sink degree for every query whose direction lies in I. Rotational invariance makes its location irrelevant. There are absolute constants c,C>0, uniform in L,λ, such that

    c [1+sqrt(L/δ)] ≤ D_arc(L,λ) ≤ C [1+sqrt(L/δ)].

This is a sharp scaling law for the **collective** minimum, not only for individually mandatory sites. Both lower and upper use the true external bad query semantics. For L=0 the exact answer is 1 (nontrivial stock on that ray). On a union of finitely many arcs one may add the upper costs of the components, possibly merging overlap and repeated selected sites.

### 1. Mutual-failure labels and the two angular budgets

Invert each nonzero original site p to w=p/||p||². The accepted-neighbor trace for an actual query q=r u (unit u, r>0) is the open halfplane 2q·w>1. A bad query has at least one actual target w_i which makes the source λ-bad and is accepted. Write R_i=||w_i||, r_i=w_i/R_i, c_i=u_i·r_i. Solving the actual open bad-ray quadratic gives c_i>sqrt δ and

    1/(2||q_i||) < g_i := ρ_i c_i R_i,
    ρ_i=(1+sqrt(1−δ/c_i²))/2.

Consider any finite set of such labels, each pointing to one actual bad target and real query in I, with the property that **every distinct pair mutually fails**: w_j is not accepted at q_i and w_i is not accepted at q_j. The targets must be distinct, since a label's own target accepts. Each u_i exposes its target w_i as the unique strict support maximum among all these targets and 0: its score s_i=u_i·w_i strictly exceeds the positive threshold 1/(2||q_i||), and all others do not exceed that threshold. Thus every target is a strict vertex of the actual polygon conv(0,{w_i}). Normals u_i are distinct (one direction cannot have two distinct strict maximizers).

For any mutually failing pair,

    u_i·(w_i−w_j) > (1−ρ_i)c_i R_i
                   = δ R_i/[2(c_i+sqrt(c_i²−δ))]
                   ≥ δ R_i/(4c_i).

The analogous reverse inequality gives, denoting the lifted positive normal angle gap between u_i,u_j by θ,

    θ ||w_i−w_j|| ≥ ||u_i−u_j|| ||w_i−w_j||
       ≥ (u_i−u_j)·(w_i−w_j)
       > (δ/4) (R_i/c_i+R_j/c_j).                  (1)

We used the chord bound ||u_i−u_j||≤θ, valid even for a lifted gap spanning more than a semicircle.

Sort these labels by their chosen normal angles in the prescribed interval I, using a single interval lift of length L (for full L=2π choose any cut avoiding finitely many labels). For a two-dimensional convex polygon, cyclic order of strict exposed vertices equals cyclic order of their outward supporting normal directions. Consequently consecutive labels in this lifted order are adjacent vertices of their polygon unless the origin vertex interrupts once. If the origin is not a vertex but belongs to the relative interior of a polygon edge, that edge alone has support height zero. Skip the at-most-one pair involving the origin interruption or this zero-height edge; the two possibilities are mutually exclusive. If the polygon is degenerate collinear there are at most two exposed nonzero vertices, already covered. We retain at least N−2 adjacent pairs for a set of N labels.

For a retained pair, orient the convex polygon boundary counterclockwise and let γ be the outward edge normal (lifted between the two chosen normals). Its positive support height is h=R_i A=R_j B, where

    A=cos(φ_i−γ)>0, B=cos(φ_j−γ)>0,

and φ_i,φ_j are the radial angles. Because 0 lies in the polygon and the edge does not pass through 0, their positive radial angle increment ψ lies in (0,π). Along the convex boundary away from a possible origin interruption, the radial increments total at most 2π: each ray from the origin cuts the convex polygon in an interval, and its outer endpoint is encountered in circular order (boundary rays through 0 were excluded). In particular no multiple winding occurs even for a full-circle normal interval or an origin at the hull boundary.

The actual edge length is

    ||w_i−w_j|| = h sin ψ/(AB),

by writing each endpoint's tangent coordinate on the supporting line as h tan(φ−γ). Also c_i≤A+θ and c_j≤B+θ by the 1-Lipschitz cosine bound, since γ lies between chosen outer normals. Define e=||w_i−w_j||/(R_i/c_i+R_j/c_j). Then

    e = sin ψ/[B/c_i+A/c_j]
      ≤ sin ψ/[B/(A+θ)+A/(B+θ)].

If max(A,B)≥θ, the denominator is ≥1/2: if both ≥θ use (B/A+A/B)/2≥1; if one <θ use the other's ratio over the smaller plus θ. Hence e≤2 sin ψ. If both A,B<θ, then c_i,c_j≤2θ, and the triangle inequality ||w_i−w_j||≤R_i+R_j gives e≤2θ. Thus in all cases e≤2(sin ψ+θ). This handles arbitrarily grazing normal directions without any uniform radial spread bound.

The two angular budgets are now

    Σ θ ≤ L,       Σ e ≤ 2Σ sin ψ + 2Σ θ ≤4π+2L.

From (1) each retained pair satisfies sqrt(θ e)>sqrt δ/2. Cauchy–Schwarz yields the exact bound

    N ≤ 2 + 2 sqrt[L(4π+2L)/δ].                    (2)

For L=0 only one distinct strict-support label is possible directly, and the eventual complete degree is exactly 1 on a single ray (choose the largest inversion projection). For finite L>0 the displayed uniform expression proves O(1+sqrt(L/δ)). This bound holds for ANY such mutually failing set of actual bad labels, not necessarily targets individually mandatory in the original full stock.

### 2. Collective degree via weighted graph duality and explicit cyclic hull rounding

Take the finite family of distinct actual bad-query traces (open halfplanes on the original inverted stock), each with one actual bad representative q_i and target w_i. Consider fractional hitting set primal with one nonnegative variable per original neighbor, sum at least 1 in each bad trace. Its dual has weights y_i≥0 per trace and constraint Σ_{i:j accepted at q_i}y_i≤1 for each original target index j. Let T=Σ y_i. The weighted directed coverage W=Σ_{i,j}y_i y_j 1_{w_j accepted at q_i}≤T by the original target constraints (even if representatives repeat target labels).

Define an undirected graph joining representative labels which mutually fail in the sense above. Its clique number P≤2+2 sqrt[L(4π+2L)/δ] by (2). The complementary unordered label pairs have at least one directed acceptance, and each diagonal is accepted. By the elementary weighted Motzkin–Straus inequality the total ordered mass of mutual-fail edges is ≤T²(1−1/P): after normalizing weights, move mass between two nonadjacent vertices to the endpoint with larger weighted neighbor sum without decreasing the edge sum, until a clique support of size≤P remains, then use Cauchy–Schwarz. Thus the ordered complement mass including diagonals is ≥T²/P, and W≥T²/(2P). Combining W≤T gives dual optimum ≤2P (zero mass trivial). Finite LP strong duality gives a fractional primal solution of cost F≤2P. If no bad traces exist, empty subset suffices.

### Exact planar rounding on the original hull

Transfer the fractional weights x_j to hull vertices without introducing new sites. For each inverted target w_j express it as a convex combination of at most three vertices of conv(W) (Carathéodory theorem in R²); copy its full weight x_j to each of those vertices. The total transferred weight Y is at most 3F. Any accepted open halfplane containing w_j contains at least one vertex of its chosen combination, because otherwise its average could not lie strictly inside the halfplane. Hence every actual bad trace still contains transferred vertex weight at least 1. This copying deliberately pays a constant factor, avoiding a need to split weight according to the convex coefficients.

In a nondegenerate convex polygon, any open halfplane's trace on its cyclic extreme vertices is a contiguous cyclic interval, possibly empty or all. In a degenerate segment the at most two extreme vertices suffice directly. On the ordinary cyclic hull, cut the order anywhere, scan from the beginning, accumulate weights of vertices not yet selected, and whenever the running total including the next vertex reaches at least 1/2, select that vertex and reset to zero. The number selected is at most 2Y, since each selection consumes at least 1/2 weight from a disjoint scanned block. Every linear run of unselected vertices has weight strictly less than 1/2 (otherwise the scan would have selected a vertex). The cyclic wrap gap is a concatenation of at most the initial and terminal runs, so has weight strictly less than 1. If no vertex was selected then the entire hull weight is <1/2, impossible when any bad trace has weight≥1. Every cyclic interval of weight≥1 must therefore contain a selected vertex.

Thus the strong hitting set consists only of actual original inverted hull sites, of size ≤2Y≤6F≤12P. The entire rounding is self-contained and valid for arbitrary real atomic weights; no perturbation of halfplane boundaries or external epsilon-net theorem is required. Combining with (2) gives an explicit collective upper
    D_arc(L,λ) ≤ 12[2+2 sqrt(L(4π+2L)/δ)]
for L>0 (or the separate exact value 1 for L=0); taking an integer floor of this upper is harmless. No exact leading constant or construction time is asserted.

### 3. Exact family proving the lower over all arc regimes

A single physical site requires degree 1, so it suffices to exhibit many sites when δ is small and L/δ large. Choose

    a=min(L/2,1/4),

for L>0, and use inverted vectors w(x)=(x,1−a x²) for equally spaced x∈[0,1]. These are actual original sites after inversion p(x)=w(x)/||w(x)||². At each x choose unit direction

    u(x)=(2ax,1)/sqrt(1+4a²x²).

Its direction belongs to a circular arc of length arctan(2a)≤2a≤L. The exact support difference between its own vector and any other x′ is

    u(x)·[w(x)−w(x′)]=a(x−x′)²/sqrt(1+4a² x²).

In particular the own score is s=(1+a x²)/sqrt(1+4a²x²)≥2/sqrt5, while R=||w||≤sqrt2; hence c=s/R≥sqrt(2/5). For δ≤1/4 we have c>sqrtδ, and the exact lost support to the upper bad threshold is

    s−g = δ R/[2(c+sqrt(c²−δ))] ≤ δ sqrt2/(2 sqrt(2/5)) = sqrt5 δ/2 <2δ.

Choose grid spacing Δ=2 sqrt(δ/a) when a≥4δ (thus Δ≤1), with all integer multiples of Δ up to 1. The support gap to any other grid point is at least (2/sqrt5) a Δ² = (8/sqrt5)δ >2δ. Thus max other score is strictly below the open upper bad threshold g. Choose actual query q=r u(x) with 1/(2r) sufficiently close to g from below, still above every other score and the lower root of the bad-ray threshold interval. The roots are distinct since c²>δ; the chosen threshold is positive. This is inside the true open Apollonius bad ball of p(x), while every other original neighbor fails to improve. Hence every actual site is individually mandatory. The number is floor(1/Δ)+1>sqrt(a/δ)/2, with no asymptotic replacement of the support or query inequalities.

If a<4δ, the single-site bound already dominates a fixed positive constant times 1+sqrt(L/δ), because L≤2π and a=min(L/2,1/4)≥L/(8π). Likewise if δ>1/4, L/δ≤8π is bounded. Otherwise the above grid gives the claimed uniform lower with absolute constants. Rotating the actual stock places the query interval anywhere in the specified arc I.

In particular, taking L comparable to α=acos((1+κ)/2) as λ↓1 yields L~sqrtδ, so D_arc≥c δ^(-1/4), whereas strict angular packing of such an arc at separation α is O(1). This is an actual geometric counterexample to any constant-factor upper depending **only** on the coarse angular packing of query directions at that separation. Query-direction span and convex support curvature both matter. The exact workload subspace/fold and the directional-cover results remain valid and complement this more refined planar-arc theorem.
