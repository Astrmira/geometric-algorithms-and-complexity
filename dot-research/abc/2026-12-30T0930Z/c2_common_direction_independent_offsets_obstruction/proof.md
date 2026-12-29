
# Common direction does not replace the affine coupling of height offsets

This is an exact obstruction to a hypothetical shortcut for the ten-equation first-moment endpoint. Rounding a single thin affine residual into \(m\) bins and then allowing each bin its own independently chosen halfspace offset cannot in general be repaired by an \(O(R\log m)\) common net, even when every bin uses the same tangential direction. The factor \(m\) is genuinely necessary for this relaxed range family. The proof uses actual latitude-circle geometry and an exact averaging identity.

## 1. Relaxed model and physical realization

Use \(m\) colors, each with \(n\) labels at equally spaced angles on a circle. The colors may lie at distinct heights on \(S^3\):
\[
       x_{b,j}=(\sqrt{1-z_b^2}\cos(2\pi j/n),
                 \sqrt{1-z_b^2}\sin(2\pi j/n),0,z_b),\qquad 0\le j<n ,
\]
where the \(z_b\)'s can be any distinct numbers in a fixed open interval of \((-1,1)\), even an arbitrarily small one. Thus the labels really are distinct spherical points. At a common direction angle \(\theta\), permit an arbitrary projection threshold separately for each color. Their union is a relaxed range. The same direction is used in every color but the \(m\) thresholds are independent. Let the absolute heavy threshold be \(k=mn/R\).

These ranges are **not** required to come from one affine test on \(S^3\). Such a test would constrain each color threshold by a common affine function of \(z_b\), which is precisely what this relaxation removes. No conclusion about the original separated ten-equation first-moment problem follows merely from this obstruction.

## 2. Exact mean number of missed labels in one color

Fix any selected subset \(S\) in a color, of size \(r\ge1\). Measure the circumference in units of the grid spacing, so its length is \(n\). Let \(g_1,\ldots,g_r\) be the cyclic gaps between consecutive selected labels; each is a positive integer and \(\sum g_i=n\).

At direction \(\theta\), take the open cap of labels having strictly larger projection than the nearest selected direction. This is exactly the open circular arc centered at \(\theta\), with angular radius equal to its circular distance from the nearest selected label. It avoids all selected labels. Inside a gap of length \(g\), parameterize the angle by \(t\in[0,g]\) from the preceding selected label. Its nearest-selected distance is \(\min(t,g-t)\). For almost every \(t\in[0,g/2]\), the number hit is \(\lfloor2t\rfloor\), and the second half is symmetric. Its integral on that gap is therefore
\[
        2\int_0^{g/2}\lfloor2t\rfloor\,dt
                       =\frac{g(g-1)}2 .
\]
The finite directions with an exact angular tie have measure zero; the strict threshold remains valid there too. The expected hit count for a uniformly random common angle is the exact identity
\[
             \boxed{\mathbb E_\theta H_S(\theta)
                 =\frac1{2n}\left(\sum_{i=1}^r g_i^2-n\right)
                 \ \ge\ \frac12\left(\frac{n}{r}-1\right).}        \tag{1}
\]
The inequality is Cauchy--Schwarz. For \(r=0\), the cap can include all \(n\) labels at every direction. Thus in all cases
\[
             \mathbb E_\theta H_S(\theta)
                         \ge \frac12\left(\frac{n}{r+1}-1\right). \tag{2}
\]

## 3. A common direction witnessing the lower bound

Let a candidate strong net have \(T\) selected labels, with sizes \(r_b\) in the colors. At each angle choose the above empty cap separately in each color. Their union is one legitimate relaxed range, avoiding the entire candidate net. Crucially the angle is a **single** shared variable, so summing the integrals gives
\[
 \mathbb E_\theta H(\theta)
   \ge\frac12\left(\sum_{b=1}^m\frac n{r_b+1}-m\right)
   \ge\frac12\left(\frac{m^2 n}{T+m}-m\right).                     \tag{3}
\]
There is some actual common angle with at least this many hits. To hit all relaxed ranges of size at least \(k=mn/R\), it is necessary that the right side of (3) is strictly smaller than \(k\). Equivalently,
\[
             T+m>\frac{mR}{2+R/n}.
\]
For \(n\ge R\) and \(R\ge6\), this gives \(T>mR/3-m\ge mR/6\). A matching order upper bound comes from taking ordinary linear circular-arc nets of inverse fraction \(R\) independently on every color. Any heavy relaxed range is relatively \(1/R\)-heavy in some color. Therefore the worst order here is
\[
                          \Theta(mR)
\]
for the indicated parameter regime. This remains true in one shared planar projection direction and on latitude circles within an arbitrarily narrow slab.

The result excludes using only the common direction of the rounded height-bin caps as a substitute for their actual affine coupling. It does not exclude a better net bound when the offsets belong to the single affine profile of a genuine separated query. It also does not claim any obstruction from the strict margin of the original C2 problem. The exact averaging proof deliberately uses independent offsets.

## 4. Independent exact control

The replay computes actual angular-distance comparisons using integer angular units: circle labels lie at integer grid positions and directions are midpoints of half-grid angular intervals, represented by odd integer quarter-units. The projection order on a unit circle is exactly the circular angular-distance order, since cosine is strictly decreasing from zero to \(\pi\). The caps' independent thresholds can be the projection value of the nearest selected label; the strict larger-projection test is integer-distance exact. These circular points can be interpreted as roots of unity on the physical latitude circles above, so the check uses their literal projection order, not an approximate Cartesian rasterization.

The midpoint quadrature is exact because the set of points strictly closer than the nearest selected point changes only at half-grid endpoints. Across all subsets on circles of sizes 2 through 12 it checks all 8,188 subsets, 2,015,216 angular comparisons, the exact mean formula (1), and its uniform \(r+1\) inequality. Four multi-color controls have \((m,n,R)=(8,64,32),(16,96,64),(32,128,64),(64,128,96)\). The common angles are exhaustively scanned, verifying (3), the exact aggregate mean numerator, and a genuine heavy relaxed range avoiding every selected label in those test selections. Their maximal escaping hit counts are 140, 252, 546 and 720 respectively.

All numerical evaluations in the replay are integer order and counting checks. The lower bound against *every* candidate net is the analytic averaging argument, not the four sampled selections.

In fact these very same latitude-circle labels all have third coordinate zero, so they lie in one three-dimensional affine subspace of the original ambient four-space. Their **genuine** affine-test family has ordinary three-dimensional halfspace nets of size \(O(R)\), with no dependence on the number of colors or height spacing. The linear-factor gap between the relaxed family and genuine family is thus present on the identical physical stock. This makes the example an especially direct control against replacing the shared affine height profile by independent offsets.
