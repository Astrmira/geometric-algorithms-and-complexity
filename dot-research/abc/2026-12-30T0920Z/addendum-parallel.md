# Addendum: exact parallel-plane nearest-pair maxima, 29 for well-spread heptagons and 26 for regular heptagons

This is a stronger restriction on a natural special case of the three-column question. It also establishes independent sharp two-group ball-pair results. Neither sharpness statement is a construction of that many triples for all three groups.

## 1. Statement

Take two seven-site circles in R³ whose affine planes are parallel, with arbitrary centers, radii, and label orders. If all consecutive site angular gaps are <pi/3 in each group, at most **29** different endpoint label pairs can occur as a simultaneous strictly nearest choice from the two groups. This is sharp even for exact open-ball traces on the two groups alone, using distinct parallel planes. If the two polygons are regular heptagons, the exact maximum is **26**, again sharp for exact two-group ball traces with distinct parallel planes. Thus in the three-column Latin request problem even one such parallel pair of well-spread circle groups forces at most 29 possible requests; if both are regular, at most 26.

The two-group upper bounds depend only on the nearest-label geometry; unequal circle radii do not change that geometry.

## 2. Overlay of two planar angular fans

Project onto the common two-dimensional direction plane. Each group's strictly nearest site cells form an angular fan of seven sectors with origin at its projected circle center, as in proof.md. We count the number of nonempty intersections of an open sector of one fan with an open sector of the other. Each intersection is a convex open region and therefore is one cell in the combined overlay; the cells correspond exactly to achievable strictly nearest label pairs.

We can assume generic distinct projected origins, no rays along their center line, no rays through the other origin, and no equal ray directions across fans. Indeed any nonempty strict pair intersection has a witness avoiding all its sector boundaries. There are finitely many such pairs, so an arbitrarily small perturbation of the origins and circle rotations preserves every previously possible pair, while removing the listed degeneracies. The angular gaps assumption is open, and in the regular case rotation preserves regularity. Thus an upper bound in the generic case is sufficient. Sharp examples below are generic.

Orient and scale the common plane so its centers are A=(0,0), B=(1,0). The overlay graph on the one-point compactification sphere has two origins, a vertex for every actual crossing of an A-ray and B-ray, and the common point at infinity. If I is the number of crossings, there are I+3 vertices and 14+2I edges, since each crossing subdivides two edges. The embedded graph is connected by the common infinity vertex; Euler's formula gives the number of open cells
\[
F=(14+2I)-(I+3)+2=13+I.
\]

The crossing count depends solely on angular ordering. Rays in different open semicircles relative to the horizontal axis cannot intersect. In the upper semicircle, an A-ray of angle alpha and B-ray of angle beta intersect exactly when alpha<beta. To verify, solve \(t(\cos\alpha,\sin\alpha)-(s\cos\beta,s\sin\beta)=(1,0)\); both t and s are positive exactly when sin(beta−alpha)>0, hence alpha<beta in this semicircle. In the lower semicircle the reverse order alpha>beta is required because the two sine numerators are negative. Thus sort all fourteen directions counterclockwise from the positive horizontal axis, and split the two-color word at the negative horizontal axis. Count A-before-B pairs in the upper segment and B-before-A pairs in the lower segment.

## 3. Exact regular polygon formula

For regular n-gons, in angular units of \(2\pi/n\), the ray directions are \(i+a\) and \(j+b\), i,j=0,...,n−1, with phase parameters 0<a,b<1 in generic position. The upper segment consists of the directions below n/2, the lower of those above. For odd n=2m+1, each upper-ray count is m+1 if its phase is less than 1/2, and m otherwise. If a<b, then an upper crossing requires i<=j, and a lower crossing requires i>j. Write U_A,U_B for the upper counts, so U_A>=U_B. The upper crossing count is \(U_B(U_B+1)/2\), and the lower count is \(\sum_{i=U_A}^{n-1}(i-U_B)\). For \(a<b<1/2\) their sum is \(m(m+1)+1\); for \(1/2<a<b\) or \(a<1/2<b\) it is \(m(m+1)\). If a>b the reversed weak/strict index tests give the same possibilities, with the larger value at \(1/2<b<a\). Hence the exact maximum crossing count is \(m(m+1)+1\). For even n=2m the upper counts are both m and the total is always m² in generic phase order.

At n=7 the maximum is I=13, so the exact maximal number of nearest pairs is 26. For instance phases \(a=1/8,b=1/4\) attain it. With uniform circle site directions shifted by half a ray step, these are actual regular heptagon fans.

## 4. Exact exhaustive angular bound for well-spread seven-site circles

The gap between successive rays of each fan is the average of the corresponding two adjacent site angular gaps and hence is <pi/3 under our hypothesis. This is a necessary condition; for now we relax to arbitrary fans satisfying only this ray-gap condition. Measure angle in units \(\pi/3\), so the full circle has length six, with upper semicircle (0,3) and lower (3,6).

Every open semicircle contains at least three rays of either color: with at most two interior rays it would decompose into at most three consecutive gap pieces each of length <1, which cannot cover length 3. There are seven of each color, so each upper and lower count is either three or four. Every generic two-color word of fourteen rays with seven of each has a split index h in {6,7,8}, and both upper counts between three and four.

For each such word and split, ask whether there exist angles \(t_0<\cdots<t_{13}\) in (0,6), split by t_{h−1}<3<t_h. Add the strict same-color consecutive gap inequalities t_j−t_i<1, and for the wrap gap t_first+6−t_last<1, equivalently t_first−t_last<−5. This is a system entirely of strict difference inequalities of the form \(x_v-x_u<c\) for integer c, on 15 variables including a reference variable x_14=0. Angles/order bounds are likewise of this form using the reference.

There is a particularly simple exact feasibility test. A feasible strict system makes every directed cycle of these inequalities have strictly positive sum of integer right sides, hence sum at least one. A simple directed cycle uses at most 15 edges. Subtracting 1/16 from every edge weight therefore leaves all simple cycle sums positive. Conversely any feasible non-strict system with every edge weight shrunk by 1/16 is a strict solution to the original inequalities. Multiply weights by 16 and use the ordinary exact shortest-path negative-cycle criterion for difference constraints; the two systems are equivalent by this cycle argument. For a feasible system, shortest-path potentials shifted by the reference variable give literal rational angles. This does not rely on floating-point optimization or on the extra constraints relating site gaps to ray gaps.

The finite exhaustive replay traverses all binom(14,7) color words and the allowed split indices, retaining exactly **5,250** combinatorially eligible states. The exact integer difference-constraint check retains **538** feasible states. The crossing count from section 2 has maximum **16** over these states. Its distribution is:
\[
\begin{array}{c|rrrrrrrr}
I&9&10&11&12&13&14&15&16\\\hline
\#&8&44&108&148&130&72&24&4 .
\end{array}
\]
Hence 13+I<=29 for all actual well-spread seven-site circles. The count is a rigorously exhaustive finite bound on a relaxed necessary angular condition.

## 5. Actual sharp fan and actual rational ball-pair witness

The relaxed maximum is realized by actual well-spread circle site directions. One exact angular witness in units pi/3 has the following sorted fan ray types and angles:
\[
\begin{array}{c|rrrrrrrrrrrrrr}
\text{type}&A&A&B&A&B&A&B&B&A&B&A&B&A&B\\
19t&1&13&14&25&32&43&44&56&61&74&79&92&97&110 .
\end{array}
\]
Its upper split is after the eighth ray. The following actual site angles (cyclic order in the same units) have precisely these rays as the successive angular midpoints:
\[
19\alpha=(-8,10,16,34,52,70,88),\quad
19\beta=(5,23,41,47,65,83,101).
\]
Indeed the wrap period is 19*6=114. In each list all seven successive gaps including wrap are positive, one is 6/19 and the other six are 18/19, strictly below one. Directly taking midpoints verifies the displayed ray order and I=16. Thus the well-spread angular bound is attained by true circle fans.

For physical rational coordinates, we give the respective half-angle parameters with common denominator one million:
\[
\begin{split}
A:&\ (-224105,282773,471911,1360549,7211477,-2670881,-870901)/10^6,\\
B:&\ (138668,734997,2119042,3536405,-4462189,-1148236,-374408)/10^6.
\end{split}
\]
Send each parameter t to the rational unit point \(((1-t²)/(1+t²),2t/(1+t²))\) in its circle plane. The replay checks directly (without reliance on approximation quality) that the actual rational site gaps are <pi/3, the midpoint rays have exactly the asserted angular order, and all 29 nearest pairs exist. Put their circle centers at (0,0,0) and (1,0,2) respectively, with both radii one, so the circle planes are distinct and parallel.

Any projected center w achieving one strictly nearest pair from the two circles can be turned into a ball center in R³ that isolates just those two sites. If its chosen sites' squared xy-distances are D_A,D_B, choose the third coordinate \(z=(4+D_B-D_A)/4\). Then
\(D_A+z²=D_B+(z-2)²\), and strict within-group nearest advantages are unaffected by z. Choose squared radius strictly between that common selected distance and the minimum nonselected distance. This gives an actual open ball trace containing exactly the two desired sites. Thus all 29 nearest label pairs arise as true ball traces on these 14 sites, and similarly all 26 from the optimal regular phase configuration on distinct parallel planes (with exact algebraic regular coordinates).

The replay independently solves the literal strict two-dimensional linear nearest inequalities for all 49 candidate pairs by eliminating the y variable (pair every lower and upper bound, get strict x interval, choose rational x then rational y). For every feasible pair it performs the displayed exact distance equalization and verifies all 14 squared-distance signs of its actual rational ball. This establishes complete actual attainability, rather than just the combinatorial count. A rational near-regular phase example is also checked as a separate geometric control with exactly 26 pairs; the mathematical regular maximum and exact attainability are the angle argument in section 3 plus this z equalization.

## 6. Scope

The sharp count 29 requires only the well-spread circular site gap bound and parallel planes; the upper bound 26 requires exact regular polygons. The exact pair lower witnesses use distinct parallel planes. The three-group result is an upper restriction because every requested triple requires one of these achievable nearest pairs between the two specified groups. It neither supplies a 29-request three-group construction nor makes a claim about nonparallel freely chosen group placements.
