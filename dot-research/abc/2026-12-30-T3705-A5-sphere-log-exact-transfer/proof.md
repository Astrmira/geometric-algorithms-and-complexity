# A4/A5: sharp logarithmic continuous exact threshold transfer for an entire directional sphere

## Statement and relation to the invariant result

Fix any d>=2. Let 0<alpha<pi/3 and a=cos(alpha). There exists a continuous injective map

    Phi:S^{d-1}->S^{D-1},    D=O_d(1+log(1/alpha)),

which preserves every directional comparison, including exact boundary ties:

    sign(Phi(x)·Phi(y)-1/2) = sign(x·y-a), for ALL x,y in S^{d-1}.

Conversely every such transfer (even discontinuous) requires D=Omega(log(1/alpha)). Thus the optimal unrestricted dimension is Theta_d(1+log(1/alpha)). The map is generally not rotationally invariant; the earlier A4-hyperbolic-sphere-harmonic-transfer proves the different sharp Theta_d(alpha^{-(d-2)}) dimension for continuous rotationally invariant kernels when d>=3. These two results together exhibit an actual asymptotic cost of requiring symmetry. Our continuous non-invariant upper is not a claim of low-degree harmonics, equal error approximation, or globally invariant inner products.

Application: points all at true distance L>0 from a root in H^d have navigation comparison d_H(x,y)<L precisely when x·y>cosh(L)/(1+cosh(L)), by the hyperbolic cosine law, with x,y their unit directions. Put this quantity equal to a. The new map sends the entire shell to actual equal-radius Euclidean candidates: from Euclidean root zero, strict improvement to a unit target is equivalent to Phi(x)·Phi(y)>1/2. It preserves the entire directed table and its ties for every finite stock on that shell with the same labels. It does not merely preserve optima. The order of dimension at large L is therefore Theta_d(1+L), because 1-a=1/(1+cosh L) and alpha=Theta(exp(-L/2)).

## 1. Local patches with bounded intersection degree

Work with the Euclidean chord threshold

    delta = sqrt(2-2a), r=delta/3.

Choose a finite maximal r/2-separated set of unit centers c_1,...,c_N, so the balls of chord radius r/2 cover the sphere. Such a set exists by greedy compact packing: disjoint ambient open balls of radius r/4 around its centers fit in the ball of radius 1+r/4, giving N <= (1+4/r)^d. In particular log N=O_d(1+log(1/alpha)). Define continuous weights

    w_i(x) = max(0,r^2-||x-c_i||^2) / sum_j max(0,r^2-||x-c_j||^2).

The denominator is positive everywhere by coverage, weights nonnegative and sum to one. The active centers are those with w_i(x)>0.

Join distinct patch labels i,j in a graph if ||c_i-c_j|| <= delta+2r=5r. Its maximal degree Delta is bounded by 21^d: centers within distance 5r of a fixed center have disjoint open balls of radius r/4 within radius 5r+r/4. Delta>=1 and no patch is isolated. Indeed r<1/3 implies a single support ball cannot cover the sphere. If an isolated center existed, its open support ball would be disjoint from every other open support ball (center separations >5r>2r), contradicting connectedness of S^{d-1} and the cover. The active centers at any x form a clique, since they are within r of x. Write M=Delta+1, a uniform bound on their number.

Three important exact geometric facts:
- If ||x-y|| <= delta, every active patch at x is identical or adjacent to every active patch at y.
- If an active patch is shared by x,y then ||x-y||<2r<delta.
- The first fact includes equality at delta. A support boundary with w_i=0 contributes nothing and needs no tie-breaking.

## 2. Exact local feature blocks and unit normalization

Take constants

    eta=1/(8 Delta), beta=eta/4, b0=1/2-eta,
    V(x)=(sqrt(eta-beta a), sqrt(beta) x) in R^{d+1}.

They are positive; V(x)·V(y)=eta+beta(x·y-a)=v(x,y), and its squared norm v0=eta+beta(1-a) is constant, <=5eta/4.

For every graph edge ij create one shared block B_ij, and for every patch i one private block P_i. All blocks initially live in mutually orthogonal subspaces each of dimension d+1. The local vector H_i(x) at patch i uses V(x) in each of its incident shared edge blocks and c(x)e_0 in its private block. We will choose the same scalar c(x)>0 for all active patches; e_0 denotes the first coordinate of the (d+1)-dimensional block.

In the uncompressed weighted sum, the coefficient of shared block B_ij is w_i(x)+w_j(x), and the coefficient of P_i is w_i(x). Put

    L(x) = sum_{ij graph edge}(w_i(x)+w_j(x))^2 v0,
    c(x)^2=(1-b0-L(x))/sum_i w_i(x)^2.

This is well defined and positive. Indeed each w_i+w_j<=1, hence L(x)<=sum_{ij}(w_i+w_j)v0<=Delta*v0<=5/32. Also 1-b0=1/2+eta. Thus c is continuous. By Cauchy, sum w_i^2>=1/M, so c^2<=(1/2+eta)M<=5M/8. For EVERY patch i, whether active at x or not,

    ||H_i(x)||^2 = deg(i) v0+c(x)^2 <=5/32+5M/8 <= M.

The uncompressed map (sqrt(b0), sum_i w_i(x) H_i(x)) is exactly unit, because its local squared norm is L(x)+c(x)^2 sum_i w_i^2. The next step will preserve this norm while using far fewer dimensions.

Before compression, the block structure gives exact inner products between any two local vectors:
- i=j: deg(i) v(x,y)+c(x)c(y).
- distinct adjacent i,j: v(x,y), because their only common block is B_ij; their private labels are different.
- nonadjacent i,j: zero, since there is no shared block.

## 3. Bounded-degree conflict coloring and logarithmic sign codes

Construct a conflict graph on the block labels (shared edges and private blocks). Distinct blocks b,b' conflict if they belong to local supports of patches i,j with i=j or adjacent. A block belongs to at most two patches. Each of their closed patch neighborhoods has at most Delta+1 patches, each with at most Delta+1 blocks. Thus the conflict degree is at most 2(Delta+1)^2. A greedy proper coloring has K<=2(Delta+1)^2+1 colors, independent of alpha. In particular all the blocks of any one patch have DIFFERENT colors.

Write B for the total number of blocks, B<=N(1+Delta/2). Give each color its own mutually orthogonal Euclidean subspace R^ell tensor R^{d+1}. For each block b in that color choose a unit sign code u_b in R^ell, with pairwise same-color inner products bounded |u_b·u_b'|<=tau=eta/(2M) for distinct b,b'. This is possible with

    ell = ceil(2 tau^{-2} log(4 max(2,B)^2)).

Proof: choose independent uniform sign vectors, each coordinate +/-1/sqrt(ell). For each pair their inner product is an average of independent Rademacher signs. The Chernoff bound from E exp(t sign)=cosh t<=exp(t^2/2) gives probability <=2 exp(-ell*tau^2/2) for absolute inner product >tau. Union bound over fewer than B^2 pairs gives strictly positive probability of success. All constraints are finite; exact rational dot checks can also verify a successful sign-code draw. This graph-coloring approach avoids adaptive projection and is a bona fide logarithmic-dimension construction.

Compress a block feature z in R^{d+1} by sending it to u_b tensor z in its color subspace. Denote the compressed local vector H_i'(x). Two conflicting blocks become exactly orthogonal (different colors); same block preserves its dot product; distinct nonconflicting blocks can interact only within the same color.

For i=j or adjacent i,j, all distinct blocks in their local supports conflict, so ALL the exact formulas from section 2 remain true for H_i'(x)·H_j'(y). For nonadjacent i,j, supports have no shared label and at most one block of each color per patch. Hence by the coherence bound and Cauchy over colors,

    |H_i'(x)·H_j'(y)|
        <= tau sqrt(sum_{b in support i} ||feature_b(x)||^2)
               sqrt(sum_{b' in support j} ||feature_b'(y)||^2)
        <= tau M = eta/2.

This is a per-patch-pair bound, not an additive approximate guarantee on the entire comparison table.

Define the actual map

    Phi(x)=(sqrt(b0), sum_i w_i(x) H_i'(x)).

Its ambient dimension is D=1+K ell (d+1)=O_d(1+log(1/alpha)). It is continuous, all features and c positive or real continuous, and all codes fixed independently of x. At each x the active patches form a clique; all distinct block labels in their union conflict and so have orthogonal embeddings. Therefore its norm is exactly the uncompressed norm, i.e. one.

## 4. Entire exact threshold and injectivity

Always expand the cross-dot as b0 + sum_{i,j} w_i(x) w_j(y) H_i'(x)·H_j'(y). The total pair weight is one.

If ||x-y||<delta, all active pairs are identical or adjacent. For distinct pairs their local inner product is v(x,y)>eta; for identical pairs it is deg(i)v(x,y)+c(x)c(y)>=v(x,y)>eta, because deg(i)>=1, V dot is positive here and c positive. Hence the full dot >b0+eta=1/2. At equality ||x-y||=delta, all active pairs are distinct and adjacent (shared support would force a strict smaller distance). Every local dot then equals exactly v=eta, so the full dot is exactly 1/2, including every continuum boundary tie.

If ||x-y||>delta, no active label is shared. For adjacent pairs the local dot is v(x,y)<eta; for nonadjacent pairs it is at most eta/2. Thus its weighted average is strictly below eta, yielding the required strict miss. More quantitatively let W be the sum of weights w_i(x)w_j(y) over adjacent active pairs. We have the exact bound

    |Phi(x)·Phi(y) - [b0 + W*(eta+beta(x·y-a))]| <= (1-W) eta/2.

This crucial proportional factor 1-W makes the conclusion safe even when a far pair is arbitrarily close to the threshold and almost all the patch-pair weight belongs to adjacent patches. No fixed additive error is invoked at equality. If W=1 the formula is exact; if W<1 there is an additional strict negative gap from nonadjacent pair weight.

Injectivity: for separation at least delta the dot <=1/2, so images differ. Otherwise all active patch pairs are identical or adjacent; the union of all used block labels at x,y consists of mutually conflicting distinct blocks. Their images are therefore mutually orthogonal tensor subspaces, so equality of the compressed images implies equality of each original block feature. Select any active patch i, which has an incident shared edge ij by section 1. That block has positive coefficient w_i(x)+w_j(x). Its first coordinate is a strictly positive constant sqrt(eta-beta a) times this coefficient, determining it exactly. Equality of the remaining d coordinates, equal positive coefficient times sqrt(beta)x and sqrt(beta)y, then forces x=y. This proves continuous single-shot transfer without hidden dependence on a finite sample.

## 5. Matching unrestricted lower bound

Choose floor(2pi/alpha) equally spaced directions on a great circle. Their pairwise geodesic separation is at least alpha, so the images have mutually dot <=1/2 and Euclidean separation >=1. The disjoint open radius-1/2 balls around these unit images lie in the radius-3/2 ball of R^D; volume gives count <=3^D. Thus D>=log_3 floor(2pi/alpha)=Omega(1+log(1/alpha)). This does not require continuity, linearity or symmetry.

Even if unequal Euclidean radii are allowed and only the two directed strict signs are preserved, the same lower bound follows by normalizing every image vector to unit length: for two mutually non-improving directions the two inequalities imply their normalized dot <=min(r_x/(2r_y),r_y/(2r_x))<=1/2. The equal-radius map already proves the upper. The rotationally invariant power-law lower from the preceding packet used extra symmetry and is not contradicted by the present construction.

## 6. Independent exact geometric and leakage controls

The companion replay tests nine finite physical rational-stock banks on unit spheres with d=3,4,5 and thresholds a=15/17,63/65,255/257 (from stereographic t=1/4,1/8,1/16). It independently builds separated centers, a true chord-distance patch graph, actual rational continuous weights (squared-chord hats), bounds the conflict degree, greedy block colors, and every norm. For the finite checks it uses explicit Walsh-character frames of each color with the all-ones row removed and some columns sign-flipped. This supplies exact positive and negative small nonzero off-diagonal inner products, with magnitude 1/(H-1)<=tau; direct Walsh sums are spot-checked. The finite frames are deliberately large and serve as exact leakage controls, NOT as a claim that these small banks already compress dimension numerically. The logarithmic asymptotic bound uses the sign-code construction proved above.

All actual cross-dots are evaluated using rational block inner products and rational outward intervals (2^-100) for the private normalization radicals. Every near pair must have dot>1/2 and dot<1, every tie exactly 1/2, every far pair strictly <1/2 AND inside the proportional leakage interval above. The exact norms, all block conflict orthogonalities and all mutual code coherences are independently checked. The sample bank contains both shared-patch and disjoint-patch near comparisons, exact boundary ties, and far pairs having a mixture of adjacent and nonadjacent patch weights.

Totals: 702 real rational sites, 648 net centers, 4,214 blocks, 1,164,818 code-pair tests, 434,029 conflict exact-zero tests, 1,770 direct Walsh sum checks, 702 exact norm checks. 27,219 unordered geometric pair comparisons = 2,657 strict near, 24,532 strict far, 30 exact ties. Near 1,245 shared patch and 1,412 disjoint patches; all 2,657 near pair injectivity checks pass. Far 8,976 strictly positive leak, 12,486 strictly negative leak, 3,070 contain zero leak; 1,453 mixed-adjacency far pairs and 155,238 weighted nonadjacent patch-pair incidences. The exact comparison and leakage checks are over actual rational directional sites, not guessed sign tables. Run node A5-sphere-threshold-logarithmic-continuous-transfer-replay.js and compare to data JSON.

## Scope and baseline

The current main v5.5 navigation advances lists A5 equal-radius complete bipartite association dimension jumps and the Fano finite stock, and A4 fixed K / downward depth. It contains no such universal directional threshold transfer. This packet closes the unrestricted (indeed continuous non-invariant) dimension order for a fixed hyperbolic equal shell and exact Euclidean comparison signs. It does not claim a similar map for arbitrary unequal hyperbolic shell radii, solve the full fixed-dimensional A4 gap, or refute the sharp invariant harmonic bound.
