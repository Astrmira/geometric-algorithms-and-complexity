# A3 | One nearest tie alone defeats residual bounds even with compulsory F a tree

The new tie-free arbitrary-interior Θ(n) result genuinely needs a nearestness condition, not merely acyclicity of the compulsory nearest graph. The earlier fixed-six tied-unbounded example had a compulsory cycle. Here there is exactly one tied target-distance comparison (two nearest choices of one station), F is a tree, one true interior site, no three collinear, and the residual ratio diverges. This is a distinct qualitative limitation, not another attempt at the already closed tie-free order.

## Explicit six-site family

For sufficiently small positive rational epsilon, write
\[
p_0=(0,0),\quad p_1=(-\epsilon,2\epsilon^2/5),\quad
p_2=\left(\frac{2\epsilon}{1+\epsilon^2},\frac{2\epsilon^2}{1+\epsilon^2}\right),\quad
p_3=p_2+(\epsilon^2,11\epsilon^3/10),\quad
p_4=(0,1),\quad p_5=(-2\epsilon/5,21/10).
\]
All coordinates rational. Exact polynomial signs after common positive scaling 10(1+epsilon²) give strict convex hull order (1,0,2,3,5), with station 4 strictly interior, and all 20 unordered triples noncollinear. This scaling also proves the following squared-distance orders (parentheses indicate the sole genuine tie):
\[
\begin{array}{c|l}
t&\text{increasing distance order}\\
0&0<1<2<3<4<5\\
1&1<0<2<3<4<5\\
2&2<3<0<1<4<5\\
3&3<2<0<1<4<5\\
4&4<(0,2)<3<1<5\\
5&5<4<2<3<1<0.
\end{array}
\]
The tie is exact because p2 lies on the unit circle centered at p4 through p0. At every other target all comparisons are strict. In particular five of the six stations have unique nearest neighbor; only station4 has two nearest neighbors. This is an all-ordered strict target comparison, not weak navigation.

The compulsory edges, using singleton first-step demand disjunctions (an edge is compulsory iff it is the sole possible improving response in some row), are
\[
F=\{01,23,04,24,45\}.
\]
It is a plane connected tree, including the mutual pair 01, mutual pair 23, the tie arrows from 4 to 0 and 2, and 5 to 4. There is no compulsory cycle. The only five unpaid ordered rows group as follows:
\[
\begin{array}{c|l}
2\to0\text{ or }1&02\text{ or }12\\
0\to2\text{ or }3&02\text{ or }03\\
1\to5&12,13,14,15.
\end{array}
\]

## Exact optima

For unrestricted feasibility, if 02 is selected, the third row requires some additional edge from its list; strict target-1 distance ordering makes 12 the unique cheapest such addition. If 02 is absent, rows in first two groups force 12 and 03, and |03|>|02| by the target-0 order. Thus the unique unrestricted graph is F plus {02,12}, with plane residual part (both share 2).

For plane feasibility, chords 12 and 13 both properly cross forced segment 04: their intersection with x=0 is strictly between y=0 and y=1, since endpoints have opposite x signs and positive order-epsilon² heights. Hence row 1->5 forces either 14 or 15, of which 14 is strictly shorter. Row 2->0 then forces 02, covering also second group. F plus {02,14} is actually plane (orientation check or hull geometry plus shared endpoints). Positive lengths give the unique plane optimum.

Consequently
\[
\frac{C-W_0}{U-W_0}=\frac{|02|+|14|}{|02|+|12|}
\sim\frac1{5\epsilon}\to\infty,
\]
since |02|~2epsilon, |12|~3epsilon and |14|->1. Both denominator and numerator concern residual lengths after subtracting the identical forced-tree total W0, precisely as in the new all-interior tie-free result. This rules out replacing unique nearestness by “compulsory graph is a forest”, and shows the failure with literal one nearest tie and one interior point, independent of residual crossings.

## Exact independent replay

A3-tie-forest-residual-unbounded-replay.js/-data.json: integer polynomials for coordinates after scaling, first nonzero polynomial coefficient for every distance/triple comparison, strict hull/interior, F/row table and feasibility/planarity. Independent actual rational evaluation at epsilon=1/K for K=10,100,1000 and enumeration of all 32,768 graph masks per bank (98,304 total); each has 608 feasible and 24 plane feasible masks, intersection of feasible masks yields exactly F, exact integer square-root interval cost comparison proves unique optima as above. Residual ratios approx 2.41235, 20.40123, 200.40012. The symbolic order argument proves the limiting family, not finite extrapolation.
