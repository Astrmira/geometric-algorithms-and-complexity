# C1: exact support criterion for a one-center dilation net

For a fixed coarse net, selecting just the original sites in centrally symmetric tiny microclouds sometimes preserves its exact cost at a multiplied threshold. The following criterion completely decides when this midpoint construction works for sufficiently small generic parallel symmetric segments. It is a criterion for that marking strategy, not for all possible expanded optimum nets.

Let \(P\) be in affine and lifted general position, and let \(S\subset P\) be an old \(k\)-net. For every four-site support \(B\), let \(I\) be the strict interior trace of its ordinary circumsphere (excluding its four supporting sites). Call \(B\) **dangerous for \((S,k)\)** when
\[
 I\cap S=\varnothing,\qquad |B\cap S|\ge3,\qquad
                  |I|+|B\setminus S|=k-1 .
\]
These are actual physical ball supports, not a symbolic hypergraph surrogate.

**Midpoint criterion.**
1. If there are no dangerous supports, replace each original site by any sufficiently small centrally symmetric cloud with odd cardinality \(\ell\ge3\), containing the original center plus \((\ell-1)/2\) opposite pairs. The center marks of \(S\) form an actual \(k\ell\)-net for every such cloud choice. In particular if \(S\) was optimum then \(\tau_{k\ell}(P')=\tau_k(P)\).
2. Conversely if there is a dangerous support, choose a common generic direction \(e\) with nonzero radial derivative at each supporting mark of this sphere. Replace each site by an odd equally spaced symmetric microsegment along \(e\). For each fixed \(\ell\ge3\) and sufficiently small segment scale the center marks of \(S\) fail to hit an actual \(k\ell\)-heavy sphere.

## Sufficiency and the limiting face

Take clouds small enough for the full representative trace-bank stability of the preceding dilation results. Any ball missing all the center marks has at most \(k-1\) touched unmarked coarse clouds: choose included representatives there and the actual center in each marked cloud, to obtain a legitimate old trace avoiding \(S\). It partially cuts at most four total clouds. Indeed, five partially cut clouds would, by independently choosing an inside or outside representative in each, force all \(2^5=32\) trace patterns on five old sites. This is impossible by the four-dimensional ball-parameter arrangement bound (at most 31 patterns). Each touched marked cloud contributes at most \((\ell-1)/2\) hits, because a convex open ball cannot contain both of an opposite pair while missing its midpoint.

If there are at most \(k-2\) touched unmarked clouds, the total hits are at most \((k-2)\ell+4(\ell-1)/2=k\ell-2\). If exactly \(k-1\) unmarked clouds are touched and at most two marked clouds are touched, the total hits are at most \((k-1)\ell+(\ell-1)=k\ell-1\). Thus a counterexample requires exactly \(k-1\) unmarked touched indices \(T\), and at least three partially cut marked indices \(U\).

Suppose such counterexamples persist for arbitrarily small microclouds. Since the base index set is fixed, pass to a subsequence on which \(T,U\) stay fixed. Normalize the ball functions \(f(x)=\alpha\|x\|^2+u\cdot x+b\) by \(\|(\alpha,u,b)\|_\infty=1\), with \(\alpha>0\), and pass to a convergent subsequence. The limit has \(\alpha\ge0\), \(f\ge0\) on \(S\), \(f\le0\) on \(T\), and \(f=0\) on \(U\). If \(\alpha=0\), this is a genuine plane (not a constant score since at least three zeros exist); ordinary general position implies exactly three zeros, namely the indices of \(U\). Approximate it by a finite sphere preserving those three equalities and all other strict signs: set \(\alpha>0\) small and solve the three independent affine equations for a small adjustment to \((u,b)\). This retains all required signs. If \(\alpha>0\) the limit is already a physical circumsphere or sphere, as it passes through distinct points.

In ordinary four ball parameters, constrain the signs of all sites weakly to those of this resulting finite sphere, keeping the equalities at \(U\). For any other site of zero power, assign one weak sign that preserves the required conditions on \(T,S\). The resulting nonempty polyhedron contains no affine line, because its recession line directions would annihilate the spanning site normals. It has a vertex. There precisely four coarse site equalities are active, giving a support \(B\supseteq U\). Its interior \(I\) misses \(S\), and every \(T\)-site belongs to \(I\cup(B\setminus S)\). All of the latter union can be included in a strict physical trace avoiding \(S\) by independently choosing the four local signs near this general-position vertex. By the old \(k\)-net property its size is at most \(k-1\). Thus its size is exactly \(k-1\), and the support is dangerous, a contradiction. This argument is uniform in odd cloud cardinalities, since the finite index-set counterexample extraction did not require a fixed \(\ell\).

## Quantitative sufficiency on the integer test stocks

When all original site coordinates are integers of absolute value at most 31, and the trace-bank tolerance is already certified at coordinate displacement \(2^{-96}\), the above argument yields this same explicit tolerance for the no-danger predicate (no asymptotic hidden rate is needed).

For any putative \(T,U\) as above, introduce slack \(a\ge0\) and solve the normalized linear inequalities in six variables \((\alpha,u,b,a)\):
\[
 \alpha\ge0,\quad\|(\alpha,u,b)\|_\infty\le1,\quad
 f(p_i)\ge0\ (i\in S),\quad f(p_i)\le a\ (i\in T\cup U).
\]
Choose in turn one of the ten normalization facets fixing one of the five score coordinates to \(+1\) or \(-1\), and bound \(0\le a\le 2^{16}\) for compactness. At \(a=0\), the same plane/sphere-to-vertex proof above produces a dangerous support, so these systems have no zero-slack feasible point if the predicate is safe. Every feasible compact system has a minimum attained at a vertex. The constraint coefficient matrix entries are integers of absolute value at most 2883 (the maximum site squared norm). Thus any square six-variable vertex determinant has absolute value at most \(6!\,2883^6<2^{82}\). Cramer's rule implies every positive minimum slack has size at least \(2^{-82}\). On the other hand, a real ball giving the required touched points supplies a normalized score with slack at most \(192\epsilon\) if their coordinate motions are bounded by \(\epsilon\le2^{-96}\); this is the bound on the difference of the normalized squared-distance polynomial. It is smaller than \(2^{-82}\), a contradiction. The coefficient determinant and the inequality are checked exactly in the replay.

## Necessity for generic symmetric segments

Fix one dangerous support \(B\) and its sphere. For all selected members \(p_i\in B\cap S\), choose a common rational direction \(e\) avoiding the finitely many planes \((p_i-z)\cdot e=0\) for this circumsphere center \(z\). Put symmetric equally spaced sites on a tiny segment centered at each base site, retaining its center as the chosen mark. In the four ball parameters perturb the sphere to give each selected support site small positive power of order \(\epsilon^2\), and each unselected support site negative power \(-C\epsilon\) with \(C\) large enough that all its segment sites are included. These four prescribed values are possible by independent site normals; the parameter perturbation is \(O(\epsilon)\). All strict off-support signs remain as before. For each selected support, the radial derivative along \(e\) remains bounded away from zero; at each noncenter site the linear power term of order \(\epsilon\) dominates the center power and quadratic term of order \(\epsilon^2\), once \(\epsilon\) is sufficiently small for the fixed odd \(\ell\). Thus exactly half its noncenter sites enter while its mark misses. The ball contains all \(k-1\) unmarked coarse clouds of \(I\cup(B\setminus S)\), and half of at least three selected ones. Its depth is at least \((k-1)\ell+3(\ell-1)/2\ge k\ell\), and no old center mark hits. This is a strict physical ball witnessing failure.

## Two exact stock controls

The complete lists of old optimal masks were independently certified in the prior dyadic package. Recompute all 10,626 circumsphere supports for each of its two integer stocks by BigInt arithmetic, checking 212,520 off-support signs per stock. Count dangerous supports literally for every optimal 4/8 mask. The results are:

| stock | depth | number of optimal masks | minimum / maximum dangerous-support count | number with zero |
|---|---:|---:|---:|---:|
| seed 9 | 4 | 1 | 39 / 39 | 0 |
| seed 9 | 8 | 4 | 10 / 11 | 0 |
| seed 12 | 4 | 2 | 32 / 54 | 0 |
| seed 12 | 8 | 447 | 0 / 26 | 17 |

For example seed 12 has a safe optimal high-depth mask 4700 (labels 2, 3, 4, 6, 9, 12). By the quantitative sufficiency result every odd symmetric cloud expansion preserving the stated representative tolerance gives **exactly** \(\tau_{8\ell}=6\); this is an unrestricted global optimum since the old full-trace witnesses give the converse bound.

There is also an explicit physical lower-threshold midpoint-strategy failure shared by **both** old optimal 4-nets of seed 12. The support \(\{0,6,12,14\}\) is wholly marked in each, and its strict interior has exactly three unmarked sites (mask 2359328). Use direction \((1,128,16384)\), microsegment factor \(\epsilon=2^{-120}\), and shrink this original sphere's squared radius by \(\epsilon^2\) without changing the center. For each odd multiplicity \(3,5,9,17,65\), the exact rational replay verifies that all three unmarked inner clouds and half the noncenter labels in each of the four marked support clouds lie inside the new ball. The ball misses every center mark of either old 4-optimum and has depth exactly \(5\ell-2\), above \(4\ell\). This is a true ball on an explicitly expanded distinct sample, not a combinatorial capacity estimate.

**Open distinction:** Noncenter markings of size 11 at threshold \(4\ell\) have not been excluded. Hence the exact preservation of the seed-12 high optimum and the shared low midpoint-strategy leak do not establish an expanded optimum incompatibility. The criterion is sharp for the center-mark choice within generic sufficiently small symmetric parallel expansions, not for all net choices or all perturbation geometries.
