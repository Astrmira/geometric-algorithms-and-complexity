# C2: precision-free conditional entropy for robust common projections at bounded point-pair codegree

## Theorem and exact scope

This strengthens the counting lemma in main `notes/102_projected_ball_order.md` for a bank with bounded **point-pair codegree**. It eliminates both coordinate bit length and height spread. It does **not** eliminate the separate geometric grouping and repeated localization costs in note 103, nor does it prove the unrestricted C2 incidence or net problem.

Let a finite geometric stock consist of N distinct labelled real points in R³. Let there be M indexed rows (sets of real stock labels) whose exclusive parts are strictly affinely separable; in particular, they may be actual open-ball traces. Every row i has one marked label $p_{i,g}$ in each of K colors g=1,...,K. Marks may repeat a label in different colors. Suppose:

1. For every two distinct rows i,j, at most ηK colors of i have $p_{i,g}$ in row j (an actual hit in j, whether marked there or not).
2. Every two distinct stock labels belong together to at most λ rows, where λ≥1 is an integer.
3. There is one common real invertible affine coordinate system (X,Z) in R²×R, and common centers $q_g$ in [-2,2]², such that $|X(p_{i,g})-q_g|\le F^{-B}$ for every i,g. Every line has at most ηK of the centers, counted by color, within distance $F^{-12}$.
4. Let $0<η<1/1240$, $m_0=\lceil\max(8,λ)/η\rceil$, $G_0=20(2m_0+1)$, and $B\ge G_0+40$. The integer $F\ge 64$ satisfies $F>100\eta^{-1}\ln(2+M)$.

There are deterministic retained color sets $C_i\subseteq\{1,...,K\}$, with $|C_i|\ge K/16$ in every row. Sample I uniformly from the M rows, then sample G uniformly from $C_I$, and let P be the real marked label $p_{I,G}$. In bits,
$$
 H(I\mid P,G)\le a(η)\log_2 M+\log_2(4m_0),
 \qquad a(η)=620η[1+\log_2(1/(620η))+\log_2 e].
$$
In particular $a(η)\to0$ as η→0. The bound is independent of the stock's coordinate precision, the smallest positive separation, and its height spread, even doubly exponentially deep height sequences. It replaces a per-metric-layer entropy payment by a payment proportional to the actual information split.

The retained marking distribution is a deliberate change from 102's independent uniform colors; it still satisfies $H(I\mid G)\ge\log_2 M-4$, since $H(G\mid I)\ge\log_2 K-4$ and $H(G)\le\log_2 K$. Consequently the same entropy bookkeeping can be used when such banks form a grouping J: $\log M-4\le\log N+H(J\mid P)+H(I\mid P,G,J)$. This says precisely which part of 103's proof is strengthened, not that its other bit-dependent steps disappear.

## 1. Common disk and robust heights

Take a centerpoint o of the multiset of planar centers. It belongs to their convex hull. Every directional halfplane through o contains at least K/3 centers. The line-dispersion condition means that in every unit direction at least (1/3−η)K centers have projection more than $F^{-12}$ above o. Perturbing a mark by at most $F^{-B}$ and deleting up to 2h color indices, where $h=\lfloor K/8\rfloor$, leaves the projected convex hull containing the common closed disk
$$
 D=D(o,\delta),\qquad \delta=F^{-12}/2 .
$$
Indeed $2h\le K/4<(1/3−η)K$, so every directional support of the surviving hull exceeds δ. All projected marks and centers are within L=6 of o.

For each row i, take the vertical slices at X=o of the convex hull after every deletion of at most h colors. Each is a nonempty compact interval; any two have common point by deleting the union of the two deleted color sets. The whole finite interval family therefore shares a height $T_i$. Any choice is valid; no rational arithmetic is required.

The exclusive marked parts of two rows still project around D, since at most $s=\lfloor ηK\rfloor\le h$ colors must be deleted to obtain them. Their strict affine separator cannot be vertical and can be written as an affine graph $Z=A_{ij}(X)$. The two robust heights lie on strict opposite sides. Order the distinct heights as i<j, and choose $A_{ij}$ so that labels exclusive to i are strictly below, and labels exclusive to j strictly above. Then
$$
 T_i<A_{ij}(o)<T_j.
$$
For i<j<l, $A_{jl}-A_{ij}$ is strictly positive on all projected marks of j not contained in i or l. At most 2s colors are lost, so it is positive throughout D. If all three heights are within an interval of length Δ, its gradient has norm at most Δ/δ=2F¹²Δ, and everywhere within L of o its absolute value is at most (g\Delta), where $g=1+L/\delta\le 1+12F^{12}$.

These facts depend only on original marks, not the retained color sets defined later. Multiple colors with the same physical label cause no problem: all deletions, supports, and fractions in this section count color indices.

## 2. A single relative-gap separation test

Consider a node containing rows in height interval of diameter Δ. Suppose
$$
 L'<B'<C'<D'<E'<R'
$$
are six rows in this order, $T_{D'}-T_{C'}\ge 2\Delta F^{-(G_0+1)}$, and marks of (L',R') in a color g equal the same actual label p. (Primes distinguish row names from global constants B and L.) Suppose also:

* p is not in either of the actual traces (B',E');
* the g-mark of (B') is not in (L') or (C');
* the g-mark of (E') is not in (D') or (R').

We claim the color g is in a fixed exceptional set of at most (5ηK) colors, depending on the four references but **not** on the endpoints (L',R').

Put $U=A_{D'E'}-A_{B'C'}$. This is positive on D, by inserting $A_{C'D'}$ and using the preceding triple comparison twice. At o, $U(o)>T_{D'}-T_{C'}\ge2\Delta F^{-(G_0+1)}$. At the projection of p, the separator signs give $A_{L'B'}>Z(p)>A_{E'R'}$. The differences $A_{B'C'}-A_{L'B'}$ and $A_{E'R'}-A_{D'E'}$ are positive at the respective g-marks of (B',E'); each has gradient at most $2F^{12}\Delta$, and all three projections are within $F^{-B}$ of q_g. Thus $U(X(p))\le8F^{12-B}\Delta$. The gradient of U itself is at most $2F^{12}\Delta$ by positivity on D and its center value at most Δ. Hence $U(q_g)\le10F^{12-B}\Delta$.

Apart from at most 4ηK fixed colors whose C' mark lies in B' or D', or whose D' mark lies in C' or E', the two triple differences composing U are both positive at their corresponding marks, and therefore $U(q_g)\ge-4F^{12-B}\Delta$. For a repeat outside these fixed exceptions, $|U(q_g)|\le10F^{12-B}\Delta<U(o)/2$. If U is constant this is impossible. Otherwise $|\nabla U|\ge U(o)/(2L)$, as both q_g and o are within distance L. Consequently the distance of q_g from the line U=0 is at most $60F^{G_0+13-B}<F^{-12}$. There are at most ηK such colors. This proves the claim. The constants are intentionally conservative; only the inequality B≥G₀+40 matters.

## 3. A deterministic height decomposition, independent of metric depth

For every node containing m>4m₀ rows, write its ordered heights as t₁<...<t_m, total span Δ, and central span $D_*=t_{m-m_0}-t_{m_0+1}>0$.

### 3.1 Regular branch: $D_*\ge\Delta F^{-G_0}$

Set $w=D_*/F$, and try the grid cuts $x_j=t_{m_0+1}+jw$ for integers $F/4\le j\le3F/4$. A cut assigns heights ≤x_j to its left and the rest to its right. Both actual sides contain at least m₀ rows. Call the cut bad when the closed buffer of radius w about x_j contains more than η times the smaller actual side.

There are fewer than $8\ln m/\ln(1+η)+8$ bad candidates. To see this, put $l_j=\#\{t_i\le x_j\}$, $r_j=m-l_j$, extending the grid by two indices. The closed buffer is contained in the half-open interval (x_{j-2},x_{j+2}], so its count is at most (l_{j+2}-l_{j-2}). If (l_j\le r_j) and the cut is bad, (l_{j+2}>(1+η)l_{j-2}). Partition j into four residue classes modulo 4. The intervals of grid indices in each class are in order with no interior overlap. Monotonicity and (1\le l\le m) give the stated logarithmic count. When (r_j<l_j), use the reverse multiplicative inequality (r_{j-2}>(1+η)r_{j+2}). The hypothesis on F makes the central candidate set larger than this bound. Pick any good candidate, recurse into both actual sides, and record its buffer and reference rows only for the entropy argument (they are never deleted from the decomposition).

If the smaller side is left, discard from consideration the buffer and take its last two remaining rows B'<C', and the larger side's first four remaining rows D₁<E₁<D₂<E₂. They exist since each actual side has at least m₀, the buffer contains at most η times the smaller side, and m₀≥8/η. Temporarily ignore these six reference rows. Every other opposite-side pair of nonignored rows is ordered as in §2 with either reference pair. Both gaps $T_{D_j}-T_{C'}>2w\ge2\Delta F^{-(G_0+1)}$. If the smaller side is right, reverse the height axis (which also reverses separator signs), with the identical construction.

### 3.2 Comb branch: $D_*<\Delta F^{-G_0}$

Let $c=(t_{m_0+1}+t_{m-m_0})/2$, and begin with radius $a_0=\Delta F^{-G_0}$. All but at most 2m₀ rows are at distance <a₀ from c. The largest distance is at least Δ/2. List the distinct distances greater than a₀, in increasing order after a₀. There are at most 2m₀ consecutive ratios, and their product is at least $F^{G_0}/2$. Some adjacent ratio is >F¹⁹. Choose that gap (a,b), partition into the inner rows J of distance ≤a and the nonempty outer rows of distance ≥b, and make the outer set one terminal leaf (size ≤2m₀). Recurse only into the inner set. Inner height diameter is at most 2a; every outer height has distance at least b−a from all inner heights, in particular greater than $4g\operatorname{diam}T(J)$ since $F\ge64$ and $g\le1+12F^{12}$.

This yields a finite binary row tree: each regular split has two nonempty children and each comb peel removes at least one row. Stop any node of size ≤4m₀. There is no bound on geometric depth and none is needed.

## 4. Prune only the outer terminal leaves, preserving a constant fraction of each row

We prove a simple real-label privacy lemma for the inner set J of any comb branch. Let a,b be its smallest and largest heights, e any strictly intermediate row if available, Δ_J its diameter, and $A=A_{ae}$. Every real point of an interior row j not in either extreme trace, with projection within L of o, lies in the convex slab $|Z-A(X)|\le4g\Delta_J$. Indeed it is bracketed by $A_{aj},A_{jb}$. All such separator graphs differ from A by at most $4g\Delta_J$ on that projection region: if a<j<e<b link $A_{aj},A_{je},A_{eb},A_{ae}$ by consecutive triple differences, then compare $A_{aj},A_{jb}$. If a<e<j<b use $A_{ae},A_{ej},A_{jb},A_{aj}$. The case j=e needs only one triple.

Suppose an outer row i has at most h−2s of its marked colors with labels outside the union of the full traces of J. Delete those colors and any in a or b, at most h colors altogether. All surviving marks lie in the convex slab. Its convex hull contains $o,T_i$ by robust height choice, contradicting the strict gap of §3.2. Thus at least h−2s+1 of its colors have labels **outside every actual inner trace**. If J has at most two rows the same lower bound is immediate by the pair-overlap condition. In particular, $h−2s+1\ge K/8−2ηK\ge K/16$.

For each row that terminates as an outer leaf, retain precisely those private colors (or any subset retaining this cardinality). All rows terminating in an ordinary small leaf retain their original colors. Each row is processed only once. An outer leaf need not have privacy among its own rows, and no union bound over their number is used. At a comb node the two children have disjoint allowed marked labels: an allowed outer mark is not even in any inner trace. Therefore $H(\text{child}\mid P,G,\text{node})=0$ exactly at every comb node. This is why arbitrarily many unbalanced comb peels cost no conditional entropy while retaining uniform row marginal.

## 5. Relative entropy charge at regular branches

Fix a regular node, m rows, smaller side of l rows, \$\alpha=l/m\le1/2\$. Under the final sampling distribution conditioned on arriving at that node, I is still uniform on its rows, and each specified incidence (row,color) has probability at most 16/(mK). Given P,G and the node, draw two independent rows from the posterior. Both have that same marginal incidence law. Suppose they choose opposite sides. Use the smaller side as left by the possible reversal of §3.

There are the following exceptions.

* If either row is in the buffer or among six references, their total probability is at most $2(ηl+6)/m\le4η\alpha$.
* On a cross pair with none ignored, use its common label p and color g. The smaller-side row L' fails either of the two six-row tests for one of the following small-side or fixed-color reasons: p is in B', E₁ or E₂ (≤3ηK colors per L'); B's g-mark is in L' or C' (≤2ηK); E_j's g-mark is in D_j (≤2ηK); one of the two fixed exceptional color sets of §2 occurs (≤10ηK); or $p_{E_1,g}=p_{E_2,g}$ (≤ηK since that label is then actually in E₂). Thus there are at most 18ηK bad colors per small-side row. Either posterior sample may be the small-side row, so this category has probability at most $2\cdot16\cdot18η\alpha=576η\alpha$.
* Otherwise all conditions of the j-th six-row test, except possibly membership of its E_j mark in R', hold and the color is not in its exceptional set. Hence the larger-side row R' contains BOTH distinct labels $p_{E_1,g},p_{E_2,g}$. For every fixed color at most λ rows contain both. The marginal incidence probability of this event in either posterior sample is at most $2\cdot16λ/m\le32η\alpha$, because $l\ge m_0\geλ/η$.

Hence the posterior disagreement probability is at most $612η\alpha\le620η\alpha$. In particular the Bayes error for the binary child is at most this. To check this even for an uneven posterior, its two probabilities are x,1−x, so the conditional disagreement is $2x(1−x)\ge\min(x,1−x)$. Averaging proves the assertion. Binary conditional entropy is at most the binary entropy of its average Bayes error by concavity. Put β=620η<1/2. Then
$$
 h_2(\beta\alpha)\le \beta\alpha[\log_2(1/\alpha)+\log_2(1/\beta)+\log_2 e]
 \le a(η) h_2(\alpha),
$$
using $h_2(\alpha)\ge\alpha\log_2(1/\alpha)\ge\alpha$.
The child entropy without observing P,G, conditioned on the node, is exactly $h_2(\alpha)$, since the row marginal is uniform. The critical point is the relative factor α in the charge, not an absolute per-level error.

## 6. Chain rule and implications

The row tree is deterministic before sampling from the retained color sets. By the entropy chain rule along this finite tree, $H(I\mid P,G)$ is the sum of node probabilities times their binary conditional child entropies, plus the average conditional terminal-leaf entropy. Ordinary leaves have at most 4m₀ rows and outer leaves at most 2m₀. The sum of **unconditional-on-P,G** child entropies weighted by node probabilities is at most $H(I)=\log_2 M$, because these choices determine a leaf of this deterministic row tree. Combining the zero comb cost and relative regular-node charge proves the claimed inequality.

As a standalone consequence, for fixed λ and any target ε>0 choose η small so $a(η)<\epsilon/(1+\epsilon)$. Grouping-free stock bounds give
$$
 (1-a(η))\log_2 M\le \log_2 N+4+\log_2(4m_0),
$$
and thus $M=O_{\lambda,\eta}(N^{1+\epsilon})$, with no coordinate bit bound, for the stated robust common-projection geometry. A group J incurs $H(J\mid P)$ in the identical inequality. The new geometric precision exponent may be chosen $B=O(\lambda/η)$ is an arbitrarily fine **relative local common projection** condition, not a bound on actual input bits or heights; it can be generated by a finer color grid at a cost depending on B if an appropriate local affine grouping already exists.

The argument does not produce that grouping for arbitrary free real ball stocks. Note 103's steps that repeatedly shrink cubes and strips and enumerate absolute scale codes still require separate work. This result addresses one real obstruction (unbounded height scale debt) using low point-pair codegree and true original trace privacy. It does not equate those other obstructions with the one solved here.

## 7. Independent exact replay and its limits

`check.js` constructs two banks of genuine balls in R³. Its common projection centers are 8,192 distinct rational unit-circle sites (four rotations of a short rational arc) plus the origin. At least three distinct circle sites would occur in any four-center strip. A nonzero rational three-circle-point orientation determinant has absolute value at least \(D_{\max}^{-3}\), where \(D_{\max}\) is the common individual denominator bound; a strip of width \(2F^{-12}\) forces determinant at most \(16F^{-12}\). The exact inequality checked in the replay therefore certifies the required dispersion, counting at most three colors in any such strip.

The actual ball centers are \(c_i=(\sigma_i/(64D_H^2),0,H_i/D_H)\), where \(\sigma_i\) alternates between ±1, and squared radii are \(1+c_{ix}^2+a g_i^2/(16D_H^2)\), where \(g_i\) is the nearest height gap in integer numerator coordinates. At unit-circle sites the exact scaled power is \(2a g_i^2-32(H_i-H_j)^2+\sigma_i q_x\). The mixed comb bank takes \(a=1\); the adjacent-share bank takes \(a=9\). Thus factorizing signs by row-height pair is rigorous, not a random sampling estimate. All circle sites in a row have private physical labels; the origin is common. The second bank adds real points halfway between adjacent heights at two alternating circle projections, each genuinely hit by exactly two adjacent balls, giving true point-pair codegree at most two. Actual trace membership is used in pruning, not marked overlap alone.

The mixed bank combines a regular split with ten extreme-scale peels, actual rational height denominator of 36,544 bits, and further regular splits. The replay checks 122 rows and 999,477 actual stock labels via 62,291,968 factorized actual ring signs, with 38,020 individually evaluated rational ball signs, 2,652 true midpoint signs, 356 exact height order and 118 actual triple-gradient comparisons (244 oblique separators), 81,920 private-color checks, 10 exact zero-comb-disagreement and 6 relative-disagreement checks. It classifies 2,367 true repeated-mark opposite-side posterior incidences. The two-reference residual category is empty in these real examples, so a separate labelled abstract incidence control checks the codegree marginal budget 729 times; that control is **not** described as a physical sphere realization.

To avoid a huge physical replay solely to satisfy a conservative terminal cutoff, the two actual banks deliberately use the smaller cutoff parameter \(m_0=6\). This exercises and checks both exact geometric branch mechanisms and the actual posterior disagreements; it does not pretend these examples verify the full parameter regime of the theorem. A separate 65,569-height decomposition test uses the literal \(m_0=\lceil8/\eta\rceil\) with \(\eta=1/2048\) and the literal F inequality. Three further adverse clustered-height stocks exercise nine genuinely bad cuts and exact multiplicative inequalities. The theorem for arbitrary real geometric data follows from §§1–6, not these numerical controls.
