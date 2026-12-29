# A3 sharpening | Quadratic residual bound under unique nearest neighbors (no scale gap)

This supersedes the exponential-in-n coefficient in A3-unique-nearest-residual-finite.md. The constrained lifted triangulation lemma of that note is unchanged, but a stronger quotient-tree argument eliminates its scale-gap expansion. Combined with A3-one-interior-residual-unbounded.md it gives a sharp qualitative contrast at fixed n: a one-interior six-site configuration with nearest ties can have unbounded residual ratio, whereas without nearest ties the ratio is bounded by a polynomial of n on **arbitrary** planar stocks with no three collinear.

**Theorem.** For n≥3 distinct planar sites with no three collinear and a unique nearest other site at every site (nonnearest ties are allowed), let F be the compulsory edge set, W0 its total Euclidean length, and G any feasible strict undirected all-ordered navigation graph with residual length B=sum_{e∈G\F}|e|. There is a plane feasible graph of residual cost at most
    
    n(3n−6) B.
    
Taking G optimal gives C−W0≤n(3n−6)(U−W0). More precisely, with the single short communicating core A of k sites specified below, f=|F∩E(A)| and S_F=sum of these f forced lengths, the proof yields
    
    C−W0 ≤ (3k−6−f)(B+S_F) ≤ (3k−6−f)(f+1)B.
    
In particular the theorem is an O(n²) comparison, not merely a fixed-size finiteness result. It is still not an absolute constant. For n≤2 the residual cost is zero.

### 1. Contract at B, without expanding it

If B=0, the given G consists of F and is plane. For B>0 take the short stock to be **all** residual G edges and all forced edges of length at most B. Thus every edge outside it is forced of length >B. From unique nearestness, F is the plane nearest-neighbor forest (as verified in the preceding note; directed nearest cycles have length at most two). A tail of a long nearest arrow is isolated in the short graph because every other station is farther than B. Conversely a singleton component has its own nearest edge long: it is forced, so a short nearest edge would have connected this singleton.

Contract the short-stock components in G. Every long forced edge obtains its arrow from a singleton vertex. Parallel edges are impossible because a singleton has only one possible outgoing nearest arrow and a nonsingleton none. An undirected cycle containing a nonsingleton would need more distinct tails than available; a cycle of singleton vertices would force a directed nearest cycle of length at least three, also impossible. Connectivity of G makes the quotient a tree. Since B>0 there is a nonsingleton component, and the k−1 edges of any k-vertex quotient tree cannot be covered by outgoing tails if it contains two or more sinks (nonsingletons). Hence precisely one component A is nonsingleton.

Root the quotient tree at A. Every external singleton has exactly one outgoing nearest arrow; their number equals the quotient edge count. Thus every long edge has exactly one arrow (no mutually nearest long pair) and every such arrow points **toward** the root. The unique short core has at least three sites: if A consisted of two, their sole short edge would necessarily be their own unique nearest edge, leaving no possible positive-length residual edge in G. All F-core edges are short, because either tail in core has a short neighbor. The core diameter D≤B+S_F≤(f+1)B≤nB by summing the short stock's total length along a connected path. Every external singleton z satisfies |z−x|>B for every other actual site x. Every ordered row sourced at z is already paid using only F, since G has no residual incident edges there.

### 2. Strict descent forces a whole-branch geometric separation

For any external site z, let a0∈A be its root attachment (the core endpoint of the unique branch edge entering A). For every target t∈A, a strictly decreasing G-path from z to t must pass a0, whence
    
    |a0−t| < |z−t|.
    
The difference of squared distances is affine in t, so the inequality extends to every point of the entire convex hull K=conv(A). In particular z cannot belong to K itself. This is stronger than distance isolation: exterior singleton sites cannot be geometrically inside the short core hull, even if the core diameter is much larger than B.

Next let ba be a long nearest arrow b→a with **both** endpoints external. They belong to the same branch with root attachment a0. If the segment ba met K at p, the just-proved domination of parent a by a0 over K would yield |a0−p|<|a−p|, and
    
    |b−a0| ≤ |b−p|+|p−a0| < |b−p|+|p−a| = |b−a|.
    
This contradicts b's nearest point being a. Hence no forced external/external edge meets K. This argument replaces the previous scale-gap variance estimate completely. The only forced long segments entering K are from core attachment a to the first external b of a branch. Their portions inside K are the exact same noncrossing ray constraints as in the constrained-lifting lemma. There is no additional physical vertex inside K beyond A, and each entering ray exits at a distinct point of a hull side's relative interior. The last assertion uses no-three-collinear physical points and planarity of F.

### 3. Route every unpaid row to a short helper visible past these rays

Fix a core source x and any target t whose row is not already paid by F. Its improving helper y in G must be residual, so |xy|≤B and y∈A. If xy crosses a branch ray ab (b's nearest point a∈A), then either t is in that branch, in which case a is the unique closest core site by strict G-path descent, or t is not, in which case b's G-path to t passes a and |at|<|bt|. In the latter case use the crossing variance argument from the preceding note: with p the crossing, r=|xp|,s=|yp|,α=|ap|,β=|bp|, the strict nearest inequality averaged over x and y gives
    
    α²+2αβ < rs,
    
and hence |at|²≤|pt|²+αβ<|pt|²+rs<|xt|². In either case xa is also an improving helper, and α<s follows from |ab|<|by|≤|bp|+|py|, so |xa|<|xy|≤B. The process terminates by strict decrease among finite possible helper lengths. The new helper belongs to A (automatically even for a rootward replacement by any external-parent nearest arrow, since no external vertex is within B of any core station). Thus each previously unpaid row has a real core responder visible without crossing any of the entering forced rays.

### 4. Apply the exact lifted triangulation lemma

Use the original proof's constrained lift on K with the actual core sites, all F-core edges, and artificial ray exit vertices on the boundary. Give the artificial vertices high enough lifts that they can never improve any actual row; retain all original paraboloid lifts, and minimize the integrated piecewise-affine lift over triangulations containing the constraints. That lemma proves convex folds across every edge except the entering ray constraints: strictly concave flippable folds contradict minimality, nonflippable folds are ruled out by strict convexity or the artificial vertex's unique inward constraint, and F-core edges have Gabriel supporting planes. Consequently a visible core segment with strictly improving actual endpoint supplies an actual improving neighbor in the triangulation. Drop every artificial edge and restore all F. Sections 1–2 ensure no outside physical sites or other outside forced edges intersect K, so the graph is plane, and all ordered demands are now served.

The actual added core edges count at most 3k−6−f (exclude F-core), and each has length at most D≤B+S_F. This proves the refined bound and in particular n(3n−6)B. No use is made of a large multiplicative gap in forced lengths, or of a separation between core diameter and external nearest distance.

### 5. Additional independent controls for the new step

The new standalone replay starts with actual integer geometric feasible stocks G: targeted flat cores and different distant branch depths, and independently generated generic planar stocks. It optionally removes redundant nonforced edges, preserving every strict row. It computes an integral upper B by ceiling each nonforced length via exact integer square roots (the theorem permits such an upper budget). It contracts at that B, with no absorption or scale-growth loop, and independently verifies that the quotient is a tree with its nearest arrows directed rootward and a unique nontrivial component. It checks branch-to-core domination, convex-hull exclusion of every exterior station and every exterior/exterior forced segment, and the strict shorter-and-improving replacement of every cheap improving helper which crosses a long forced edge.

Of 420 generated banks, 335 had positive residual cost and distinct valid nearest geometry; 84 already had zero residual (F navigates) and one degenerate bank was discarded. Among the 335 valid nonzero banks, 94 have exterior sites, 241 have only the core. There were 153 actual long edges of which **67 have length between B and 2B**, explicitly testing instances that did not have the old separation gap. 36 long edges connect two exterior sites and the maximum external branch depth is two. There are 1,626 direct squared-distance branch/root domination comparisons, 372 strict short-helper transfers tested among cheap improving core pairs, 3,170 unpaid ordered rows, and 56,177 visibility/helper checks. The earlier independent exact lifted triangulation replay (60 banks, 132 triangulations, 140 convex-fold checks including 75 nonflippable) verifies the unchanged geometric conversion; the present replay tests the stronger quotient and visibility mechanism rather than claiming an optimized implementation.

**Scope remains precise.** Nearest ties are sufficient for the six-site divergence example and necessary for such a fixed-size divergence under the stated noncollinearity assumption, by the two theorems. This does not say a size-independent residual factor exists in the one-interior, tie-free model; n can still grow. It does not claim a computational lower bound or a new result on arbitrary complexity classes.