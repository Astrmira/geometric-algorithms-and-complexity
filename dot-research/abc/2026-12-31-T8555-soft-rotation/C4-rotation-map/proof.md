# Exact circular ellipse palette via a periodic greedy rotation map

**Theorem.** For every finite distinct physical circle stock \(P\) of \(n\ge4\) points, let \(E(P)\) be its minimum strict SPD pair palette, \(\nu(P)\) the maximum number of pairwise disjoint actual nonadjacent-pair axis windows, and \(F(P)\) their fractional directional transversal/packing optimum. There is a monotone degree-one circle map obtained solely from the cyclic one-dimensional Voronoi partition, with no need to store the quadratic list of pair requests. Each evaluation of its lift can be performed in \(O(n)\) real-arithmetic comparisons. Every normalized orbit enters a finite cycle. If its cycle has length \(q\) and net integer winding \(p>0\), then
\[
   F(P)=q/p,\qquad E(P)=\lceil q/p\rceil,\qquad
   \nu(P)=\lfloor q/p\rfloor.
   \tag{1}
\]
The rotation number is \(p/q\), independent of the chosen starting point or cycle. Moreover one can construct a physical palette of at most \(E+1\) directions in \(O(nE)\) real-arithmetic time and \(O(n+E)\) memory without generating the pair list. An exact optimum (with both primal and dual fractional certificates if requested) is computable by cycle replay in worst-case \(O(n^3)\) time and \(O(n+q+E)\) memory; when the full fractional certificates are not requested the memory decreases to \(O(n+E)\). Thus the result is a storage-efficient exact structural description and near-optimal palette construction, **not a subquadratic worst-case exact time claim**.

The general interval scheduling/rotation correspondence may have classical equivalents. The scope here is the exact physical C4 circle interpretation, the direct single-partition evaluation including exclusions and modular lifts, and explicit integral/fractional certificates.

## 1. From physical ellipses to a periodic map

Use turns modulo one. Let the distinct stock points in circular order have open Voronoi intervals
\[
 V_i=(b_i,b_{i+1}),\quad b_0<b_1<\cdots<b_{n-1}<b_n=b_0+1 .
\]
Continue \(b_{j+n}=b_j+1\) for all integers j. We may rotate coordinates so \(b_0=0\). For two cells i,j let "allowed" mean \(j-i\pmod n\notin\{0,1,n-1\}\): the distinct point pair is nonadjacent. The established exact circle criterion says that, for every fixed nonround SPD eigenvalue ratio, the allowed pair can be selected strictly by that shape exactly for doubled larger-eigenvalue axes in its *open* sum arc \(V_i+V_j\pmod1\). Adjacent pairs are free. All allowed arcs are proper (their two disjoint Voronoi cells have combined length strictly less than one).

For a real lift \(x\), define directly
\[
 f(x)=\min_{\substack{0\le i<n,\ j\in\mathbb Z\\
    i,j\ {\rm allowed};\ b_i+b_j\ge x}}
          (b_{i+1}+b_{j+1}).
 \tag{2}
\]
The family of all intervals in (2) is exactly the periodic lift of all physical allowed arcs: varying j by n adds one to both endpoints, and the two orders of a pair only duplicate some requests. The minimum exists: there is at least one allowed pair since \(n\ge4\), starts go to infinity periodically, and every width is positive. The constraint on its lower endpoint is non-strict \(\ge x\), because the preceding greedy direction will be infinitesimally **before** x, not at x. In particular any allowed arc with lower endpoint exactly x must still be included.

As x increases, the availability constraint in (2) weakens the feasible set by removing intervals; hence f is nondecreasing. Every output is strictly greater than x, and \(f(x+1)=f(x)+1\). The normalized output \(f(x)\bmod1\) is always in the finite set of actual allowed-pair upper endpoints, with at most \(\binom n2-n\) distinct residues. This does not require continuity; in fact f is generally discontinuous and has one-sided steps.

## 2. Linear-time map evaluation and strict preceding-start query

For fixed i, the optimal j in (2) is simply the smallest allowed j with
\(b_j\ge x-b_i\), since \(b_{j+1}\) is strictly increasing in j. Normalize \(x\bmod1\in[0,1)\), accounting for the removed integer by degree-one periodicity. For increasing i the thresholds \(x-b_i\) decrease monotonically in \((-1,1)\). Use one pointer initialized at j=n (so \(b_n=1\) is above the first threshold) and decrease it while \(b_{j-1}\ge x-b_i\). It ends at the least index satisfying the threshold. The pointer decreases at most \(2n\) positions over the n rows. From that pointer, increase a *temporary* index by at most three positions to skip the three forbidden residues for this i, without changing the monotone threshold pointer. Evaluate the resulting upper endpoint, take the least over all i, and retain the actual lower endpoint and pair indices of a minimizer if a witness is desired. At wrap, \(b_j=b_{j\bmod n}+\lfloor j/n\rfloor\); no separate branch or pair-list sort is needed. This is \(O(n)\) comparisons and constant workspace beyond the input partition.

Similarly, the strict greatest allowed start less than e,
\[
 h(e)=\max_{\substack{0\le i<n,\ j\in\mathbb Z\\
    i,j\ {\rm allowed};\ b_i+b_j<e}}
        (b_i+b_j),
 \tag{3}
\]
takes \(O(n)\) time: for each i seek the largest j with \(b_j<e-b_i\) using a descending monotone pointer, then decrease a temporary index by at most three to avoid forbidden residues. Initialize the normalized pointer at n−1 and move down while it is at or above the threshold. In particular \(h(e)<e\) always, even if e is itself a start. Given finitely many desired output endpoints \(e_1,\ldots,e_k\), the positive common displacement
\[
 \epsilon=\tfrac12\min_i(e_i-h(e_i))
 \tag{4}
\]
ensures that any allowed lifted interval with lower endpoint strictly below e_i and upper endpoint at or above e_i contains \(e_i-\epsilon\) **strictly**. Thus a symbolic direction \(e_i^{-}\) can be turned into an actual real axis at no extra asymptotic cost and without enumerating all pair starts. Use half this doubled-axis angle for the physical larger-eigenvalue axis, with any common fixed nonround aspect ratio. If a stock was rotated to make its boundary b_0 zero, restore the corresponding doubled-axis shift in the output.

## 3. Integer cover and packing via winding inequalities

For any real starting x (it need not be a pair endpoint), and integer \(k\ge1\), suppose
\[
 f^k(x)\ge x+1.
 \tag{5}
\]
Let j be the least positive step at which this holds; \(j\le k\). Use lifted successive endpoints \(e_0=x,\ e_i=f^i(x)\) for \(1\le i<j\), and \(e_j=x+1\). For any allowed interval, choose the unique lift of its lower endpoint \(\ell\in[x,x+1)\). Let i be the first endpoint \(e_i>\ell\) (strict); then \(\ell\ge e_{i-1}\) and its upper endpoint is at least \(f(e_{i-1})\ge e_i\), by (2) and the choice of e_j. Directions \(e_i-\epsilon\) for \(i=1,\ldots,j\) therefore stab all requests strictly by (4), including the last periodic direction congruent to \(x-\epsilon\). This argument covers both equality and strict inequality in (5). It handles starts coinciding with selected endpoints by assigning them to the *following* endpoint.

Conversely suppose a physical palette of k actual directions exists. Put representatives \(z_0<z_1<\cdots<z_{k-1}<z_k=z_0+1\) in a periodic lift. Were \(f(z_i)\le z_{i+1}\), an interval attaining that minimum would have lower endpoint at least z_i and upper endpoint at most \(z_{i+1}\), missing both endpoints (open interval) and every other actual direction. This is impossible. Therefore \(f(z_i)>z_{i+1}\); monotonicity gives \(f^k(z_0)\ge z_0+1\). We have proved the exact equivalence
\[
 E(P)\le k\quad\Longleftrightarrow\quad
 \exists x\in\mathbb R:\ f^k(x)\ge x+1 .
 \tag{6}
\]

The complementary packing statement is also exact:
\[
 \nu(P)\ge k\quad\Longleftrightarrow\quad
 \exists x\in\mathbb R:\ f^k(x)\le x+1 .
 \tag{7}
\]
Indeed if the inequality holds, choose at each step an actual witness interval attaining (2), starting at or after \(f^i(x)\) and ending at \(f^{i+1}(x)\). They are disjoint **open** intervals in \([x,x+1]\), so also pairwise disjoint on the physical circle. Conversely a packing of k open arcs can be lifted in cyclic order starting at the first lower endpoint x, so each upper endpoint is at or before the next lower endpoint and the last ends at or before \(x+1\). Applying (2) and monotonicity to these lower endpoints yields \(f^k(x)\le x+1\). Thus equality in one winding is admitted on both sides.

## 4. Finite periodic orbit, rotation number and exact integer formula

After even one application of f to any real start, its normalized state lies in the finite set described after (2). Thus normalized deterministic iteration enters a cycle of length q (with at most \(\binom n2-n\) states); no continuity or fixed-point theorem is assumed. Lifting from a point e on that cycle gives
\[
 f^q(e)=e+p,\qquad p\in\mathbb Z,\ p>0
\]
because all increments are positive. By periodicity, the same p holds from every cyclic state. The limit \(\rho=\lim_{k\to\infty}(f^k(e)-e)/k=p/q\) exists by the periodic lift.

For any \(x\in[e,e+1]\), monotonicity and degree-one give \(f^k(e)\le f^k(x)\le f^k(e)+1\). Their average displacements therefore differ by at most \(1/k\); arbitrary real starting points reduce to this comparison by integer translation. Hence the rotation number is independent of start and cycle.

If a k-step positive winding as in (6) exists, repeating it periodically by monotonicity gives \(\rho\ge1/k\), and if the reverse winding as in (7) exists it gives \(\rho\le1/k\). For sufficiency, let \(e_t=f^t(e_0)\) denote the cycle lift, with \(e_{t+q}=e_t+p\) for all integers t. Average the k-step displacements across the q cyclic states:
\[
 \frac1q\sum_{t=0}^{q-1}(e_{t+k}-e_t)=kp/q=k\rho.
 \tag{8}
\]
This telescopes because the one-step increments are q-periodic and sum to p. If \(k\rho\ge1\), one displacement is at least one; if \(k\rho\le1\), one is at most one. Applying (6),(7) proves both integer formulas in (1), including equality when \(q/p\) is an integer. Notice that our proof neither assumes every initial orbit is periodic immediately nor uses continuity of a homeomorphism.

## 5. Fractional primal and dual certificates without a linear program

Define the fractional transversal as the minimum total nonnegative directional weight (finite support suffices) covering each actual allowed request with total weight at least one. The dual fractional packing assigns nonnegative weights to the allowed windows so that the weight of windows containing any direction is at most one.

Use a full cycle lift of q steps from \(e_0\) to \(e_q=e_0+p\). Include each of the cyclic directions \(e_1-\epsilon,\ldots,e_q-\epsilon\pmod1\), with weight \(1/p\). Use (4) for a common epsilon (if desired reduce it further so none of these lifts falls outside its step). Every physical open interval has exactly p lower-endpoint lifts in the half-open interval \([e_0,e_0+p)\). Each of these lifts has a first strict following e_i, and is hit by \(e_i-\epsilon\) by exactly the argument of section 3. The p lifts have pairwise disjoint interiors as physical arc length is less than one; a lifted hit cannot belong to two of them. The q direction residues are distinct, since the cycle states are distinct modulo one and epsilon is common. Thus every physical request receives weight at least p·\(1/p=1\). The fractional primal cost is q/p.

For a dual certificate, at every step t choose a real allowed witness interval \((\ell_t,e_{t+1})\) from (2) with \(\ell_t\ge e_t\). These q open intervals are pairwise disjoint in \([e_0,e_0+p]\). Project to the circle and assign each occurrence weight \(1/p\) (aggregate if a request were repeated). Every angle has exactly p lifts in a half-open p-turn interval; at most one witness contains each lift. No witness includes either outer boundary of the full lift. Thus total weight at any physical angle is at most one. The dual cost is q/p, and weak duality alone proves equality \(F(P)=q/p\). No unverified relaxation or numerical LP approximation is involved. Together with the integral formulas this proves (1) and the rounding relations.

## 6. Storage-efficient algorithms and complexity

One may start at any x and use the first j with \(f^j(x)\ge x+1\) to construct a physical palette, by section 3. If \(z\in[x,x+1)\) is the next angle of an actual optimal palette, then \(f(x)>z\): otherwise an interval attaining f would be wholly inside the open gap after x and before or at z and missed by all optimal directions. If x=z, the inequality follows from \(f(x)>x\) directly. From (6) applied to the optimal representatives beginning at z, \(f^E(z)\ge z+1\). Therefore by monotonicity \(f^{E+1}(x)\ge z+1\ge x+1\). Thus \(E\le j\le E+1\). Each evaluation of f is linear in n, and (3),(4) turn all j chosen directions into actual physical axes using the same cost per direction. The total time is \(O(nE)\), storage \(O(n+E)\) (including the input and output), and no list of pair arcs.

For an exact optimum, use Floyd's finite-state cycle detector on \(f(x)\bmod1\), then reconstruct the period and its net winding by replay. The total number of state queries for tail and cycle is at most a constant times \(n^2\), and each query takes \(O(n)\) comparisons. The cycle detector stores only a constant number of states. Let \(k=\lceil q/p\rceil\). Equation (8) guarantees a cyclic start satisfying (5); maintain two lifted streams \(e_t\) and \(e_{t+k}\) to locate such a start in at most \(q+k\) further queries, with constant additional storage until the chosen directions are generated. Equation (4) gives the physical directions. Total time \(O(n^3)\), storage \(O(n+E)\). If the explicit q-term fractional primal and dual certificates are required, retain these q outputs as well, with \(O(n+E+q)\) storage (or stream the witness list after computing the common epsilon). An optimal packing follows identically using the lower average condition in (8).

These complexity statements use unit-cost exact real arithmetic on the angular boundaries, or exact rational comparisons when the turns are rational. They are not bit-complexity bounds for arbitrary real Cartesian coordinates. They preserve all degeneracies of pair sums and all endpoint equalities. A direct quadratic-storage interval algorithm can of course be faster on some large-E inputs; the point of the map is the exact relation and the ability to evaluate/construct without a quadratic intermediate request table.
