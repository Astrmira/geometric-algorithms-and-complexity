# Linear nets for heavy ball traces with exact circle or line carriers throughout the polynomial threshold window

A new unconditional structural restriction on free three-dimensional heavy-ball families, independent of the number of their carrier circles/lines. It does not solve the original arbitrary-ball all-threshold problem; in particular the approximate tubes in the main necessary-condition theorem cannot be silently treated as exact carriers.

## 1. Statement

There are absolute constants \(C,C'>0\) with the following property. Let \(P\subset\mathbb R^3\) consist of \(N\) distinct sites, and let \(k\) be an integer satisfying
\[
 C N^{1/3}\le k\le N.
\]
There exists one strong net \(S\subset P\) of size \(C'N/k\) hitting **every open ball which contains at least \(k\) sites on some one actual Euclidean circle or straight line**. Its other hits need not lie on that carrier, and the carrier may be different for every ball. There is no bound on the number of circles, their locations, radii, incidences, the coordinates' precision, or the size of the entire ball trace.

Equivalently, if a heavy ball family at threshold \(k_0\) has at least a fixed fraction \(\alpha k_0\) of exact same-carrier hits in every heavy trace, then its transversal is \(O(N/(\alpha k_0))\) for \(\alpha k_0\ge C N^{1/3}\). A fixed finite collection of permissible carrier types or a fixed number of carriers per trace can be handled by choosing the richest one. In particular, one can choose nested nets for this family simultaneously at every threshold in the polynomial range above, each of size \(O(N/k)\), and the integrated absolute-threshold cost is \(O(N\ln N)\).

## 2. Incidence input and rich-curve remainder

Use Sharir and Solomon, *Incidences with curves and surfaces in three dimensions, with applications to distinct and repeated distances*, arXiv:1610.01560, Theorem 1.6, page 10 of its PDF:
https://arxiv.org/pdf/1610.01560 .

If there are \(m\) points and \(n_c\) distinct circles in \(\mathbb R^3\), with no plane or sphere containing more than \(q\) circles, their theorem gives
\[
 I=O\big(m^{3/7}n_c^{6/7}
 +m^{2/3}n_c^{1/3}q^{1/3}
 +m^{6/11}n_c^{5/11}q^{4/11}\ln^{2/11}(m^3/q)
 +m+n_c\big).
\tag{1}
\]
There is no extra \(m/n_c\) restriction on this theorem; it is the improved bound with no \(m^\eta\) loss, not the earlier weaker point-circle bound. We can harmlessly upper bound the logarithm by \(\ln(2+N^3)\), for \(m\le N\) and \(q\ge1\). For an empty curve collection there is nothing to count.

For lines use the Guth–Katz incidence bound, as also stated in the same paper's theorem 1.4 remarks on page 9, or Sharir and Solomon, *Incidences between points and lines in three dimensions*, https://arxiv.org/abs/1501.02544 :
\[
 I=O\big(m^{1/2}n_\ell^{3/4}
         +m^{2/3}n_\ell^{1/3}q^{1/3}
         +m+n_\ell\big)
\tag{2}
\]
when no plane contains more than \(q\) of the given distinct lines. The absolute-constant version follows from Guth–Katz, as explicitly recorded in the cited 1610.01560 version.

Set \(h=\lceil k/2\rceil\). A rich carrier in the current stock means one containing at least \(h\) current sites. Consider any stock of \(m\le N\) sites whose rich circles have at most \(h\) carriers on any plane or sphere. For these circles \(n_c\le I/h\), and we may take \(q=\min(h,n_c)\) if the collection is nonempty. In particular \(q\ge1\), and \(m\ge h\) whenever any carrier exists. Applying (1), absorb the \(n_c\le I/h\) term for large enough \(h\); if \(I\) exceeds a constant times \(m\) then at least one of the other terms bounds a fixed fraction of \(I\). Solving the three respective inequalities gives
\[
I=O\!\left(
m+\frac{m^3}{h^6}
+m\sqrt{\frac qh}
+\frac{m q^{2/3}}{h^{5/6}}\ln^{1/3}(2+N^3)
\right).
\tag{3}
\]
Here the exponent \(q^{1/2}/h^{1/2}\) comes from raising the second term to \(3/2\). Since \(h\gtrsim N^{1/3}\) and \(q\le h\), the first nontrivial term is \(O(N)\), the second \(O(m)\), and the last is at most \(m h^{-1/6}\ln^{1/3}(2+N^3)=O(m)\). Thus the total rich-circle incidence after controlling planar/spherical concentration is \(O(N)\). The finitely many small values of \(h,N\) can be absorbed by increasing the universal lower threshold constant or simply selecting the stock.

Similarly (2) for residual rich lines with at most \(h\) carriers in any common plane gives
\[
 I=O\!\left(m+\frac{m^2}{h^3}+m\sqrt{q/h}\right)=O(N)
\tag{4}
\]
under the same threshold. These are total incidence estimates on the *actual* residual point stock, not bounds per individual curve alone.

## 3. Rich-plane/sphere peeling with a global leakage budget

First handle circles. Start with the entire stock and repeatedly, whenever a plane or sphere contains more than \(h\) distinct circles each rich in the current stock, peel it as follows. Select any \(\lfloor h/4\rfloor\) of these circles. Distinct circles in \(\mathbb R^3\) share at most two points, so when adding the next chosen circle it intersects the union of previously chosen circles in at most \(2(\lfloor h/4\rfloor-1)\le h/2\) sites. Each chosen circle therefore contributes at least \(h/2\) new current sites. (For fixed very small \(h\) adjust constants trivially.) Consequently the peeled plane or sphere contains at least \(c h^2\) current sites with absolute \(c>0\).

Let \(P_i\) be all **currently remaining** sites on the peeled surface. Choose a strong net of size \(O(|P_i|/h)\) for the ball traces on this surface containing at least \(h\) of these current sites. On a plane this is the ordinary linear disk-net theorem (equivalently lift a disk query to a 3D halfspace); on a sphere the restriction of a ball power is affine since \(\|x-\text{sphere center}\|^2\) is constant, so use its 3D affine halfspace linear-net theorem. Then delete \(P_i\) from the stock and continue. The \(P_i\) are disjoint, so the net costs on peeled surfaces sum to \(O(N/h)\), and the number of peeled surfaces is at most \(c^{-1}N/h^2\).

Now fix any original ball carrying at least \(k\) hits on a particular actual circle \(C_*\). Until a peeled plane or sphere contains the entire circle \(C_*\), that surface intersects it in at most two points. Indeed a noncontained sphere meets the circle's plane in a distinct circle (or a smaller degenerate set), and a noncontained plane cuts that circle's plane in at most a line. Thus all those prior deletions remove at most \(2c^{-1}N/h^2\) of the actual hits on this carrier. Choose the threshold constant \(C\) in \(k\ge C N^{1/3}\) sufficiently large that this global loss is at most \(\lfloor k/2\rfloor\). It is important here to use the **number of whole surfaces peeled**, not the number of removed circles.

If \(C_*\) is ever contained in a peeled surface, consider its first such surface. At that moment its still remaining ball hits have count at least \(h\), and they all belong to \(P_i\) on that surface. Its already chosen actual net must hit the original ball. If \(C_*\) is never contained in a peeled surface, it retains at least \(h\) original ball hits on the final residual stock.

At termination no plane or sphere contains more than \(h\) rich circles of the residual set. That circle collection is finite because \(h\ge3\) and three distinct points on an actual circle determine it. By (3) its total incidence is \(O(N)\). On each such circle with \(m_C\ge h\) residual sites use a cyclic interval net of size \(\lceil m_C/h\rceil\): choose every \(h\)-th actual label in circular order, including an initial label. Intersecting an open ball with a circle gives one circular interval, the whole circle, or the empty set, since its power restricted to the circle is a constant plus a linear sinusoid. An interval of at least \(h\) labels therefore hits the cyclic net, including intervals crossing the order origin. The sum of these residual net sizes is at most \(2I/h=O(N/h)\). Together with the peeled-surface nets this hits every original ball with at least \(k\) hits on any actual circle, regardless of its other hits.

The line case is identical, peeling planes containing more than \(h\) rich lines. Distinct lines meet in at most one point and a line not contained in a peeled plane meets it in at most one point. Hence the same count of peeled planes and leakage bound apply. On the remaining rich lines use interval nets and (4). Union these two separately constructed nets to cover either carrier type. This completes the claimed \(O(N/k)\) result.

The proof remains valid for a specified finite list of actual carriers, by considering just its currently rich members at each step, if those carriers serve all queries under consideration. The full theorem uses the collection of all rich curves, so it imposes no finite input carrier list.

## 4. Simultaneous thresholds and approximate-to-exact precision control

For all integer thresholds \(k\ge C N^{1/3}\), take the dyadic lower representatives \(k_j\) beginning at \(\lceil C N^{1/3}\rceil\), doubling until \(N\). At threshold \(k\) use the union of the already constructed nets at representative thresholds at least the largest \(k_j\le k\). They are nested as the required count decreases, hit every ball with \(k\) carrier hits by the corresponding representative theorem, and have size bounded by a geometric sum \(O(N/k)\). Thus this exact-carrier subclass cannot support a full logarithmic lower bound simultaneously at these thresholds (indeed cannot even at one of them). The constant lower-end factor in \(C N^{1/3}\) is essential to the leakage calculation; no assertion at all smaller thresholds is made.

There is also a realization-independent **exact rational stability threshold** for approximate carriers. Suppose the rational site coordinates have numerators and positive denominators of absolute value at most \(2^B\), \(B\ge1\). Suppose a subset \(A\) of labels is at Euclidean distance at most
\[
\eta=2^{-32B-24}
\tag{5}
\]
from an arbitrary actual circle or straight line. Its points on that carrier need not have rational coordinates, and no bound on the carrier radius or center is needed.

Lift site \(p\) to its five-entry row \((1,p_1,p_2,p_3,\|p\|^2)\). Along an actual circle these rows have rank at most three (plane plus sphere relation); along a straight line they also have rank at most three (every entry is a polynomial of degree at most two in its scalar parameter). For each \(p\in A\), choose a nearest point on its carrier; the exact carrier rows differ from the rational site rows by at most \(5\cdot 2^B\eta\) coordinatewise, because \(\|p\|\le\sqrt3\,2^B,\ \eta\le1\), and the squared norm difference is at most \(\eta(2\|p\|+\eta)\). Both sets of row entries have magnitude at most \(12\cdot2^{2B}\).

Any four-by-four minor of four site rows differs from the corresponding zero minor of carrier rows by at most \(2^{20+7B}\eta\): replace rows one at a time, expand the four-by-four determinant as a sum of 24 products, and bound one error row and three bounded rows. On the other hand, for each site row multiply by the product of its three coordinate denominators squared, an integer at most \(2^{6B}\). This clears its entire row, including the squared norm. Hence a nonzero rational four-by-four minor has absolute value at least \(2^{-24B}\). By (5), its upper estimate is strictly smaller, so **every such minor is exactly zero**. The site lift rank is therefore at most three.

If the original site affine span has dimension at most one, the subset lies on a real line. If it has dimension two, the rank-three affine coordinate columns span also the squared-norm column, so \(\|p\|^2\) is an affine function of the site coordinates on their common plane. Completing the square after restricting to that plane gives a real circle (its radius is positive if three noncollinear points occur). Affine dimension at least three contradicts the rank bound. This rules out any non-circular/nonlinear subset under (5), without a robust-spanning-triple assumption.

Consequently the preceding \(O(N/k)\) theorem applies also to all balls with at least \(k\) hits in **one** tube of absolute width (5) around any circle or line, on such a rational stock. One can rescale coordinates by a rational similarity and use the resulting height bound \(B\), if needed. This is a sufficient arithmetic threshold, not a claim that the approximate tube width \(rR^{-\delta}\) in the main expensive-threshold necessary-condition theorem is always this small. For general log-bit inputs, its exponent may be far too weak. Nor are approximate tubes of arbitrary width or repeated-label weights asserted to satisfy the present exact-carrier theorem.

## 5. Exact controls

The replay constructs physically distinct rational circle-pencil stocks with shared endpoints on two planes and a rational multi-circle stock on a separate sphere. Further actual vertical circles cross a peeled plane in exactly two sites (including the designated rational intersection points), and independent circles cross a peeled sphere in exactly two sites. It constructs literal ball queries containing their designated carrier hits, performs peeling/deletion on these actual rational stocks, verifies the full leakage bound and the survival of each uncaptured carrier, and checks actual selected-site coverage of the literal designated balls. A separate true line stock controls plane leakage. The replay is a finite independent control of the proof's geometric peeling step; the asymptotic residual incidence estimates (1)–(4) are the cited established theorems, not inferred from numerical search. Additional rational lifted-rank checks verify all four-by-four minors of actual near-carrier stocks at the tiny displacement threshold and a separate non-circular rational control outside it.
