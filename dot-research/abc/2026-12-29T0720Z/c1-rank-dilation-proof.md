# C1: rank-position obstruction to preserving all coarse optima under dilation

This is a genuine lower bound on unrestricted minimum nets of a specified expanded distinct point set. It improves the earlier midpoint-strategy counterexample: selecting an arbitrary point rather than the center in each occupied microcloud cannot restore the missing low-depth optimum. It does not yet identify the new exact low-depth optimum or prove its non-nesting against the high one.

## Necessary rank inequalities from actual supporting balls

Let \(P\) be an affine/lifted general-position stock. Choose a common direction \(e\) not tangent to any of the finitely many four-site supporting spheres at their support sites. Replace each point by \(\ell\ge2\) equally spaced points on a sufficiently short symmetric segment parallel to \(e\), so that the whole old trace family has the robust representative property. Fix an old optimum \(k\)-net \(S\). If an expanded net at threshold \(k\ell\) has exactly \(|S|=\tau_k(P)\) marks and projects to this \(S\), it must mark precisely one point per occupied cloud: projection is a valid old \(k\)-net and cannot have fewer than \(\tau_k(P)\) indices. Denote the selected rank from the minus end by \(r_i\in\{0,\ldots,\ell-1\}\) and the normalized rank by \(x_i=r_i/(\ell-1)\).

Consider any actual four-site circumsphere with support \(B\) and strict interior \(I\), satisfying
\[
             I\cap S=\varnothing,\qquad |I|+|B\setminus S|=k-1 .
\]
For \(i\in B\cap S\), take the literal
\[
 L_i=\begin{cases}
 x_i,&(p_i-z)\cdot e>0,\\
 1-x_i,&(p_i-z)\cdot e<0,
 \end{cases}
\]
where \(z\) is the center of this old sphere. Then a necessary condition for the expanded net is
\[
                         \sum_{i\in B\cap S} L_i\le1. \tag{1}
\]

**Physical justification.** At every marked support site use the *actual selected position* on its new segment as the perturbed supporting point. At every unmarked support use the farther endpoint in the direction of increasing old squared power. The resulting four supporting points remain affinely independent, so their new circumsphere parameters are close to the old ones. For each unmarked supporting endpoint, make an arbitrarily small negative power perturbation while keeping the powers of the marked supporting positions equal to zero (or slightly positive). The four power values are independently adjustable. All strict old off-support signs persist for the complete clouds. On each supporting segment the power is a strictly monotone function of its line coordinate, with the same derivative sign as at its original supporting site; this follows by choosing sufficiently small microsegment scale and from the finite nonzero original derivatives. Thus the resulting true open ball hits every site in all \(k-1\) unmarked clouds of \(I\cup(B\setminus S)\). It hits exactly \(r_i\) or \(\ell-1-r_i\) sites in each marked supporting cloud on its inward side while excluding the selected site. No other mark is hit. Its depth is consequently
\[
                        (k-1)\ell+(\ell-1)\sum L_i .
\]
Avoiding depth at least \(k\ell\) requires \(\sum L_i\le1\), since the hit counts are integers. Notice that these inequalities actually arise from balls whose boundary positions can adapt to the marks, not from a fixed midpoint test. Uniform smallness of the segments may be chosen independently of the label count and rank choices, since there are finitely many coarse supports and all potential supporting positions lie within the prescribed small boxes. The final tiny negative/positive power perturbations can be as small as needed for any finite label count.

## Directed comparison certificates of rank infeasibility

Each inequality (1) containing two distinct literals \(a,b\) implies the scalar comparison \(a\le\bar b\), where \(\bar b=1-b\) is its complementary literal. Introduce a directed graph on the two literals for each selected coarse index, with edge \(a\to\bar b\) labeled by the physical support that justified this inequality. Each directed path is a certified comparison. Having paths both from \(x_i\) to \(1-x_i\) and back forces \(x_i=1/2\). If an inequality (1) contains three such forced-half literals, it is impossible: even these three terms sum to \(3/2>1\). This yields a short rational infeasibility certificate without relying on a numerical LP solver.

## Actual expanded lower bounds for the two dyadic test stocks

Use the two 24-site integer general-position stocks whose optimal-mask lists were independently certified in the finite dyadic result. Choose \(e=(1,128,16384)\) and segment scale \(\epsilon=2^{-120}\), placing \(\ell\) rational sites including endpoints at offsets from \(-\epsilon e\) to \(+\epsilon e\). Exact BigInt computation verifies that all supporting sphere derivatives at all four supporting sites are nonzero for this direction. The representative tolerance \(2^{-96}\) from the full trace bank accommodates the segments, so old optimum projection is mandatory.

The replay enumerates the following physically certified capacity supports yielding inequality (1), and supplies three short bidirectional paths per optimizer:

| base stock | old optimum 4-net mask | capacity supports with ≥2 marked support sites | three-half contradiction support |
|---|---:|---:|---|
| seed 9 | 3434590 | 93 | {0,2,3,13} |
| seed 12 | 4805323 | 99 | {0,4,12,22} |
| seed 12 | 5853771 | 66 | {0,4,12,22} |

These are literally all the old 4-net optima, not a selection of unfavorable ones. In seed 9, labels 2,3,13 are each forced to normalized rank 1/2 by the short directed paths; their corresponding literals occur together on the indicated support. In both seed-12 masks, labels 0,12,22 are forced to 1/2 and lie together in the displayed support's literal sum. The JSON reports every path edge's support, interior, and literal signs; an independent validation rechecks that each directed step derives from a physical support with precisely three unmarked fully included clouds.

It follows for the **actual expanded free stock**, allowing arbitrary selected positions rather than only centers, that
\[
                     \tau_{4\ell}(P')\ge12
\]
for both seeds and every integer \(\ell\ge2\) with this sufficiently small segment scale. If cost were at most 11, the full old traces force exactly 11 occupied clouds corresponding to one of these old optima, with precisely one rank per cloud; all such rank assignments contradict (1). The earlier midpoint-safe high mask on seed 12 yields \(\tau_{8\ell}(P')=6\) for every odd \(\ell\ge3\) on this same expansion. This produces, for example, a free-point-stock dilation where a low optimum provably grows while the high one stays unchanged. It does not establish whether any 12-mark low-depth optimum can nest a minimum high-depth net.

## Explicit scale adequacy

For these integer stocks coordinate deviations of the representatives are \(\delta\le2^{-106}\) (since the largest component of \(e\) is \(2^{14}\)). Write the circumsphere equations in three coordinates for twice the center, with matrix rows of differences of the supporting sites. Differences are bounded by 62 and each old determinant is a nonzero integer. Perturbing each site coordinate by \(\delta\) changes the matrix determinant by at most \(6\cdot3\cdot64^2\cdot2\delta<2^{18}\delta<1/2\). The perturbed inverse has maximum row-sum norm less than \(2^{16}\) using the \(2\cdot64^2\) cofactor bound and the determinant lower bound 1/2. The old twice-center coordinates are less than \(2^{28}\), and the squared-norm right-hand vector changes by less than \(2^9\delta\). Consequently the twice-center change is less than \(2^{48}\delta\) by solving the perturbed system for the change. The directional derivative changes by less than \(2^{64}\delta\), since \(\|e\|_1<2^{15}\); its original nonzero value is an integer divided by the old determinant, hence greater than \(2^{-21}\) in absolute value. The off-support powers across representative choices change by less than \(2^{57}\delta\), again below their original nonzero absolute values (at least \(2^{-21}\)). Thus strict off-support signs and the derivative signs persist uniformly throughout all segments for every choice of supporting positions. The small final prescribed support power perturbation in the proof has arbitrary finite precision and can be made strictly smaller than these spare margins.

The dependency-free replay reconstructs 21,252 true circumsphere supports across the two stocks, checks all 425,040 strict off-support classifications and 85,008 nonzero directional derivatives, constructs the directed literal graphs, and validates the displayed rational-comparison paths independently from the graph traversal itself. It never enumerates expanded optimum nets by a heuristic or assumes the marks at the segment centers.

**Remaining gap:** actual independently optimal low-cost nets after dilation must be investigated at sizes 12 and above; the proof does not settle their exact cardinality or their relation to the high optimum. Nor does this fixed 24-site threshold dilation establish large-window full-logarithm extremality; its value is an exact obstruction to preserving even one separate optimum under true physical label multiplication.
