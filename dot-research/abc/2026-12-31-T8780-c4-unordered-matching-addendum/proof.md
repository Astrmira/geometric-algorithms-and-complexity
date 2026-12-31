# Addendum: ordered and unordered near-regular matching coincide through one spacing

All preceding physical circle perturbation results were stated for distinct stocks \(n\ge4\), with the indexing following actual circular order and lifts \(x_i=i+\xi_i\) in scaled period n, \(|\xi_i|\le\delta\). For \(0\le\delta\le1\), this ordering condition loses no generality if the original hypothesis instead gives an arbitrary bijective matching of the distinct stock points to the n equally spaced angular anchors with circular angular distance at most \(\delta/n\) turns. The same displacement bound admits a cyclic-order-preserving matching. Thus the previous coefficient laws and quadratic threshold apply equally to this unordered matching convention through \(\delta=1\). No claim is made for \(\delta>1\).

Choose the lift of each matched point within \([i-\delta,i+\delta]\) in units of anchor spacing, and continue periodically \(x_{i+n}=x_i+n\). For \(j\ge i+2\), one has
\[
           x_i\le i+\delta\le j-\delta\le x_j .
\]
If equality occurred at \(\delta=1,\ j=i+2\), the two lifts would be the same physical circle point, impossible for distinct matched anchors since \(n\ge4\). The inequality is strict for all these nonadjacent integer labels (also if the labels differ by a whole period). Hence every inversion \(x_i>x_{i+1}\) is between adjacent labels, and two inversion pairs cannot share an index, since consecutive inversions would imply \(x_i>x_{i+2}\).

Swap each inverted adjacent pair, periodically including a pair crossing the last/first label boundary, if present. Each swap preserves both anchor error bounds: if \(x_i>x_{i+1}\), then
\[
 i-\delta\le x_{i+1}<x_i\le i+\delta,\qquad
 i+1-\delta\le x_{i+1}<x_i\le i+1+\delta.
\]
Thus old \(x_{i+1}\) fits anchor i and old \(x_i\) fits anchor i+1. The inversion pairs are disjoint, so all swaps are simultaneous. Inside each swapped pair their order is now increasing. Across separate swapped/unswapped blocks, either adjacent point labels were already in increasing order or they now have original label difference at least two; the latter are strictly ordered by the earlier inequality. More explicitly, the only possible boundary cases are a swapped block next to a singleton or another swapped block: the last point of the left block had its smaller original label, or the first point of the right block its larger original label, so the original label separation is at least two. With no swap on either side, original adjacency was not inverted. This proves that the new sequence is strictly increasing on the entire integer lift. Periodicity is maintained by carrying out every swap along all period translates of its pair, including an inversion \(x_{n-1}>x_n=x_0+n\). The reduced circle sequence is therefore a genuine cyclic-order-preserving matching with the same error.

In particular there is no hidden crossover issue at the half-spacing boundary \(\delta=1/2\), nor at the one-spacing endpoint \(\delta=1\) as long as the physical points are distinct. The previously proved angular perturbation conclusions may use either labeling convention within this range.

Separate editorial correction to the exceptional-dimension proof: its source rotation law \(R(t)\) on \([0,2]\) is continuous and **nondecreasing**, not strictly monotone (there are plateaus). None of its inverse-branch coding arguments or its dimension conclusion assumes strict monotonicity of this parameter law; the branch maps themselves are strictly monotone, and irrational levels have unique parameters.
