# A scale-free birth-spectrum bound for every nonatomic circle measure

**Theorem (new universal bounds, not an exponent equality).** Let \(\mu\) be any nonatomic probability measure on a circle, with no uniform mass-decay assumption. Let \(E(P_n)\) be the minimal real SPD pair-palette size for n iid observations. For each mesh level \(k\ge0\) in a fixed integer base \(b\ge2\), use cyclic bins of length \(h=b^{-k}\) and their three-bin neighborhoods \(\mathcal N_i\) (central bin and its two cyclic neighbors, duplicates removed). In a Poisson point process of mean observation count \(t\), let
\[
 \alpha_i(t,k)=\Pr\{\mathcal N_i\text{ has at least three observations}\}.
\]
Define \(\beta_i(t,k)\) to be the probability that there is an observation p in the central bin with true immediate cyclic neighbor gap maximum \(g(p)\) satisfying
\[
 h/b<g(p)\le h.
\]
For fewer than three observations define no such births. The event is locally measurable inside \(\mathcal N_i\), as proved below. Put
\[
 B_k(t)=\sum_{s\bmod b^k}
       \min\!\left(1,\ 
       \sum_{\substack{i+j=s\bmod b^k\\
                  \mathcal N_i\cap\mathcal N_j=\emptyset}}
            \beta_i(t,k)\alpha_j(t,k)\right), \tag{1}
\]
with ordered center pairs (first birth, second active). Then universally
\[
 c\big(n+\sup_k B_k(n/2)\big)
 \ \le\ \mathbb E E(P_n)
 \ \le\ C_b\big(n+\sum_k B_k(2n)\big),           \tag{2}
\]
with harmless constant changes for tiny n. The upper is genuinely scale free: the series on its right is finite and at most \(O(n^2)\) without any quantitative mass-decay assumption. It counts only actual sparse-scale birth events, not all active unary ancestors. We also have a deterministic birth-occupied-sum upper underlying (2).

No equality between sum and supremum is claimed, no birth-probability monotonicity in t is assumed, and no bare multiscale antichain is asserted to determine the palette. The earlier non-Frostman fixed-law counterexample refutes the mere saturated active single-scale supremum. The present upper gives an alternative finite multiscale quantity.

## 1. Birth geometry and local measurability

For a finite circular stock of at least three distinct observations define \(g(p)\) as the larger of its two true immediately adjacent cyclic angular gaps, measured along the circle in turns. The exact circular pair criterion from c4_cyclic_palette_sumset_final/proof.md says a nonadjacent pair p,q is selectable by a nonround shape exactly when its doubled axis lies in the open angular sum \(V_p+V_q\) of their Voronoi cells. Adjacent pairs are always selectable. Assign p its unique birth level k with \(b^{-(k+1)}<g(p)\le b^{-k}\). Endpoints of levels may equivalently be assigned consistently; the stated half-open convention covers all positive gaps up to one turn. A birth center at level k is any central bin containing at least one observation born at that level.

If \(g(p)\le h\), both true immediate neighbors lie within angular distance at most h on their respective forward/backward cyclic arcs. Each such length-h one-sided arc lies entirely in p's three-bin neighborhood, including across angular wrap. Thus both true neighbors are in the same block and p's birth center is active (at least three distinct observations in such a block, including p). Conversely to decide whether a point in this bin has a birth at k, inspect the nearest observation in each of its two directed arcs of length h inside the block. If either is absent, \(g(p)>h\) and it is not a birth. If both exist and are distinct from each other, they are the **true global immediate neighbors**, since any closer cyclic point would also be in the inspected arc; compute their gaps and check the lower threshold. For small grids whose neighborhood is the entire circle, all global observations are known locally as well; if there are fewer than three, no birth or required active event. Therefore \(\beta_i\) is a function of the point process restricted to its neighborhood, not a nonlocal or assumed proxy event. Half-open cell conventions or duplicated neighbor indices at \(b^k=1,2\) are harmless as neighborhoods are sets and samples are distinct.

Define \(U_k(P)\) as the number of distinct cyclic central-bin sums \(i+j\bmod b^k\) for which i is a birth center and j is active (overlap allowed). Deterministically for every finite distinct stock,
\[
 E(P)\le C_b\left(1+\sum_{k\ge0}U_k(P)\right).  \tag{3}
\]
To show: for a nonadjacent pair p,q choose the coarser of their two birth levels k, say p is born there. Both \(g(p),g(q)\le h\), hence both blocks active; p's center is a birth. Since the width of either one-sided Voronoi interval is half the corresponding adjacent gap, \(V_p+V_q\) contains a one-sided open interval of length \(>h/(2b)\) starting from the pair angular sum. The actual sum of the two point angles lies in their central-bin sum interval modulo one turn, of length \(2h\) in a real lift. For every represented center sum place doubled-axis grid samples on this interval enlarged by \(h/(2b)\) in both directions, with spacing strictly smaller than \(h/(4b)\). A constant \(O_b(1)\) number of samples suffices, covering every one-sided possible interval from a point sum in it; use them modulo a turn. The exact physical criterion then selects all nonadjacent pairs with one chosen common nonround aspect. Adjacent pairs are free. If \(P\) has fewer than three observations, one shape suffices. Only finitely many birth levels occur in a finite stock, and \(\sum_k\#\text{birth centers}\le |P|\), since every point has one birth level. Thus (3) is scale free even for arbitrarily close points at fantastically separated resolutions.

Neighborhoods overlapping a fixed neighborhood have only at most five candidate centers (for tiny grids all \(B\le5\) centers). Consequently overlapping pairs, including identical centers, contribute at most a constant times the number of birth centers per level, and at most \(C|P|\) when summed over all levels.

## 2. Expectation upper via disjoint Poisson events

In the Poisson sample of mean t, for two disjoint neighborhoods the birth event at the first and active event at the second are independent because both are locally measurable and Poisson process restrictions to disjoint measurable bins are independent. Their probability is exactly \(\beta_i(t,k)\alpha_j(t,k)\). For fixed sum residue s, a union bound over disjoint center pairs (and cap at one) is the summand of (1). Thus the expected number of disjoint represented sums at level k is at most \(B_k(t)\). Equation (3) and the overlapping-pair total give
\[
 \mathbb E E(P_{\mathrm{Pois}(t)})
 \le C_b(1+t+\sum_k B_k(t)).
\]
The nonnegative series is finite: at each level \(\sum_j\alpha_j\le t\), because in a realized stock an observation is in at most three neighborhoods and each active neighborhood consumes at least three points. Across levels \(\sum_{k,i}\beta_i\le t\), since each observed point is born once. Hence \(\sum_k B_k(t)\le t^2\), without reference to a smallest geometric separation or density upper.

For fixed n use t=2n with coupling to a common iid sequence and independent Poisson count N. On event \(N\ge n\), monotonicity of pair palette under adding observations gives \(E(P_n)\le E(P_N)\). On \(N<n\) the trivial bound \(\binom n2+1\) holds, because any two nonadjacent circular points can be selected by an arbitrarily thin ellipse along their chord (no other circle point is on that line); adjacent pairs also feasible. The exceptional count probability is exponentially small. Taking expectations proves upper (2). **No comparison of \(\beta_i(2n,k)\) to \(\beta_i(n,k)\) is needed or claimed**; births depend on gaps and are not monotone in observation count. Markov gives a high-probability upper with any fixed exponent slack on the finite score in (2).

## 3. Per-scale physical lower

At a fixed level k in Poisson stock, focus on disjoint-neighborhood birth-active pair events for one residue s. Each unordered center pair with \(i+j=s\) has at most two ordered events (which center is the birth). Their event-dependency graph has bounded degree independent of k: every event uses at most six bins, and an overlapping event must have one of its centers within cyclic distance at most two of a center of this event (at most ten centers), with its other center uniquely determined by s. Accounting for two orders gives at most a fixed constant number of overlapping candidates. For tiny B without any disjoint neighborhoods the statement is vacuous.

Greedily color this graph by a fixed number K of colors; within one color the events depend on disjoint Poisson point-process regions and are independent. Choose the color having greatest sum of probabilities, at least \(1/K\) of all weights. The chance that at least one disjoint birth-active representation of s occurs is bounded below by this color's union probability, namely at least a fixed constant times
\(\min(1,\sum\beta_i\alpha_j)\), and the same expression bounds it above by union. Let W count occupied residues from disjoint birth-active pairs. Then \(\mathbb EW=\Theta(B_k(t))\), by summing over s.

Each occupied residue supplies a genuine pair demand: in the first block choose a birth point p (both true neighbors are there), in the other choose the middle of any three observations in that contiguous block. Because the blocks are disjoint, cyclic order can be unwrapped in each block (each block is a proper contiguous sector when disjoint pairs exist), and the chosen point's two immediate global neighbors are also in its block. They are nonadjacent across the two blocks. Their Voronoi cells are contained in respective neighborhoods. Hence the pair's allowed doubled-axis interval is contained in the cyclic sum of these neighborhoods, of width at most \(6h\) and start at the fixed central-bin sum index minus \(2h\). As distinct residues have starts a bin width apart, every single direction meets at most seven such containing intervals (or all at most B if tiny grid), so \(E(P_N)\ge W/7\).

For fixed n choose t=n/2. Couple Poisson count N and iid n-stock as above but use \(N\le n\) with exponentially high probability to get the lower. The negligible tail is controlled by \(W\le N^2\) and a Poisson moment bound. Thus \(\mathbb E E(P_n)\ge c B_k(n/2)-o(1)\), uniformly in k; take its supremum. The deterministic \(\Omega(n)\) lower for circular stocks (noncrossing selectable chords per fixed metric) supplies the baseline. This proves (2).

## Scope and next question

The true birth score retains all geometric scales without counting a unary occupied chain merely because it persists. It is strictly more sensitive than the active single-scale supremum in the non-Frostman construction. Whether and how these birth sums can be compressed into a matching universal lower is open: simply summing passive occupied windows is not justified, and an antichain of the **containing blocks** may itself miss direction information (separate deterministic comb counterexample). A birth probability is inherently nonmonotone under adding points; the fixed-size comparison was made only for the actual minimal palette, not for the birth score.