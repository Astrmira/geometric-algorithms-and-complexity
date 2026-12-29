
# Removing the bit-length and height-gap assumptions from projected-order entropy

This is a strengthening of main's note 102, a key input to the sparse incidence result of note 103. The proof works for arbitrary real coordinates and separators. It neither bounds coordinate precision nor assumes that consecutive column heights have a controlled ratio. The remaining localization/group-selection step of note 103 is not removed by this result.

## Theorem

Let \(\mathcal S\) be a set of \(N\) labeled points in \(\mathbb R^3\), and let \(I=1,\ldots,M\) be finite columns, each a subset of these points. Assume for any two distinct columns their respective exclusive points are strictly separable by a plane. This holds, in particular, for traces of open Euclidean balls (subtract their two powers).

Each column has a marked point \(p_I(g)\) for each color \(g=1,\ldots,K\), possibly with repetition. Fix \(0<\eta<1/100\). Assume:
1. For every distinct \(I,J\), at most \(\eta K\) colors of \(I\)'s marked points belong to \(J\).
2. In a single affine coordinate system \((X,Z)\in\mathbb R^2\times\mathbb R\), for each color there is a reference location \(q_g\in\mathbb R^2\), and
   \[
            \|X(p_I(g))-q_g\|\le\varepsilon
            \quad\text{for all }I,g.
   \]
   Every line's closed \(\delta\)-neighborhood contains at most \(\eta K\) reference locations, counted by colors, and \(0<\varepsilon<\delta/4\).

Choose a column \(I\) uniformly and an independent uniform color \(G\), and let \(P=p_I(G)\). With binary entropy \(h_2\),
\[
 \boxed{\quad H(I\mid P,G)\le h_2(11\eta)\lceil\log_2 M\rceil+
                    \log_2\lceil8/\eta\rceil .\quad}                 \tag{1}
\]
No rationality, bit length, numeric range, minimal height gap or upper/lower separator coefficient assumption occurs. The result applies to note 102 by taking \(\varepsilon=F^{-60}\) and \(\delta=F^{-12}\).

Consequently, without the bit hypothesis in note 102, any such one common projected group satisfies
\[
             M\le C_\eta N^{1/(1-h_2(11\eta))}.                        \tag{2}
\]
Also suppose columns are partitioned into groups \(J\), each with its own common affine coordinates and reference locations, but satisfying the same assumptions. If \(J\) is deterministic given \(I\), then the stronger useful grouping inequality is
\[
 (1-h_2(11\eta))\log_2 M
    \le \log_2 N+H(J\mid P,G)+O_\eta(1).                              \tag{3}
\]
In particular the original note 103 localization information, if available via other means, now pays only its information cost. It need not also control the bit length within the projected groups.

## 1. Common vertical order, with no precision requirement

The planar centerpoint theorem gives some \(o\) such that every closed half-plane containing \(o\) contains at least \(K/3\) reference locations, counting colors. Since every line's \(\delta\)-neighborhood contains at most \(\eta K\) colors, for each unit direction \(d\) there are at least \((1/3-\eta)K\) colors with \(d\cdot(q_g-o)>\delta\), and the same in the opposite direction. Removing any \(2\eta K\) colors still leaves such a location in each direction. Because marked projections differ by at most \(\varepsilon<\delta/4\), the convex hull of the remaining marked projections in every column contains the closed disk centered at \(o\) of radius \(\delta/2\). One can verify disk containment by support functions. No coordinate roundoff of \(o\) is needed.

For each column \(I\), remove any at most \(\eta K\) of its marked colors and intersect the convex hull of the remaining marked points with the vertical line \(X=o\). The intersection in height is a nonempty compact interval. These intervals for different deletions intersect pairwise: make the union deletion, deleting at most \(2\eta K\), and use the disk containment to find a common height. The one-dimensional interval Helly property gives a common height \(T_I\) for all deletion choices.

For two distinct columns \(I,J\), remove from each the marked colors belonging to the other column, permitted by assumption 1. The resulting vertical representative points \((o,T_I),(o,T_J)\) belong to convex hulls of their exclusive marked points. The strict separator extends strictly to those hulls. Therefore it is not a vertical plane, and \(T_I\ne T_J\). Order columns by increasing \(T_I\), and for each \(I<J\) fix one separator
\[
                     Z=A_{IJ}(X),
\]
where \(A_{IJ}\) is affine and all points exclusive to \(I\) are strictly below it, all exclusive to \(J\) strictly above it. In particular \(T_I<A_{IJ}(o)<T_J\). This fixes the orientation and ordering even for highly nonuniform real heights.

Whenever \(I<J<L\), the affine difference \(A_{JL}-A_{IJ}\) is positive at the projection of each marked point in \(J\) exclusive of both \(I,L\), since that point is below the former and above the latter. Its value at \(o\) is positive as well. Thus this affine function is either a positive constant or nonconstant, with a zero set that is a genuine line.

## 2. The key scale-free sign-transfer observation

Let \(D(X)\) be any one of the foregoing affine differences. For each color \(g\), either \(D\) is constant positive or its zero line exists and the distance of \(q_g\) to that line exceeds \(\delta\), except for at most \(\eta K\) colors. In the nonexceptional case the sign of \(D\) at every marked projection of color \(g\) is the same, since all are within \(\varepsilon<\delta\) of \(q_g\). In particular positivity at any one reference column's exclusive mark implies positivity at every other column's mark of that same color. There is no gradient estimate or parent height-interval length in this step.

This replaces the quantitative gradient comparison and midpoint-gap requirement in the original note 102. The affine difference's zero line is allowed to depend on an endpoint column; this is handled by endpoint-wise exception accounting below, not by charging a line common to all endpoints.

## 3. A balanced rank split, with a deterministic side predictor

Take any consecutive subset of columns of size \(s>\lceil8/\eta\rceil\), split it into its two halves by **rank**, and name the two last columns in the lower half \(B<C\), and the two first in the upper half \(D<E\). Mark these four reference columns exceptional. Every nonreference lower endpoint satisfies \(L<B\); every nonreference upper endpoint satisfies \(E<R\).

Define the following bad-color sets.

* For a lower endpoint \(L\), exclude colors with \(p_L(g)\in B\); with \(p_B(g)\in L\cup C\); or with \(q_g\) within \(\delta\) of the zero line of \(A_{BC}-A_{LB}\) (no exception for a positive constant). This excludes at most \(4\eta K\) colors, by the ordered-column overlap bounds and line dispersion.
* For an upper endpoint \(R\), exclude colors with \(p_R(g)\in E\); with \(p_E(g)\in D\cup R\); or with \(q_g\) near the zero line of \(A_{ER}-A_{DE}\). Again at most \(4\eta K\).
* Common to both sides, exclude colors with \(p_C(g)\in B\cup D\); with \(p_D(g)\in C\cup E\); or near either zero line of \(A_{CD}-A_{BC}\), \(A_{DE}-A_{CD}\). This excludes at most \(6\eta K\) colors.

Call a marked pair (column,color) good if it is not on a reference column and is outside its endpoint-specific and common bad sets. These sets depend only on the node, endpoint and color, not on any competing endpoint that might also mark the same point.

Suppose a good lower pair \((L,g)\) and a good upper pair \((R,g)\) had the same marked point \(p\). Because \(p\in L\setminus B\) and \(p\in R\setminus E\),
\[
                       A_{LB}(X(p))>Z(p)>A_{ER}(X(p)).
\]
Meanwhile the marks of the four middle reference columns are exclusive of their corresponding two neighboring columns. All four affine differences in the sign-transfer observation therefore are positive at their reference mark and, by goodness, positive at \(X(p)\). This yields the impossible strict chain
\[
 A_{LB}(X(p))<A_{BC}(X(p))<A_{CD}(X(p))
                     <A_{DE}(X(p))<A_{ER}(X(p)).                     \tag{4}
\]
Thus, given node, color and actual marked point, all good candidate columns are on one and the same side of the rank split.

A deterministic predictor chooses that side if any good candidate exists, and chooses either side otherwise. It is wrong only when the actual (column,color) is bad. Conditional on this node, \(I\) is uniform among its \(s\) columns and \(G\) is independent uniform. Hence its average error is at most
\[
                 4/s + (4+6)\eta \le 11\eta.                        \tag{5}
\]
This argument does not require independence of a sampled competing column, and automatically handles the endpoint dependence of the first and last affine differences. The four reference rows are never used as good endpoints.

## 4. Entropy accounting

Recursively split each node by rank until at most \(\lceil8/\eta\rceil\) columns remain. Tree depth is at most \(\lceil\log_2 M\rceil\), independently of all height gaps. Use the chain rule on the side decisions conditioned on \((P,G)\). Conditioned on the previously revealed tree path but averaged over the marked point and color, the predictor in part 3 has error at most \(11\eta\). For a binary choice, given a deterministic predictor based on available information, its conditional entropy is at most \(h_2\) of the average prediction error (the choice is uniquely determined by the predictor and its error bit). Thus every active level contributes at most \(h_2(11\eta)\); inactive branches may be padded with a fixed zero bit. The final within-leaf index needs at most \(\log_2\lceil8/\eta\rceil\) bits. This gives (1). Because \(h_2(11\eta)<1\) for \(\eta<1/100\), (2) follows from
\[
             \log_2 M=H(I\mid G)
                  =H(P\mid G)+H(I\mid P,G)\le\log_2 N+H(I\mid P,G).
\]
For groups \(J=f(I)\), uniformity inside each group and independence of \(G\) continue to hold. Apply (1) groupwise, average the resulting entropies, and use
\[
 H(I\mid P,G)=H(J\mid P,G)+H(I\mid P,G,J).
\]
Because \(\log M_J\le\log M\) in every group, this proves (3).

The finite values of \(\eta\) for which \(\eta K<1\) cannot satisfy nontrivial line dispersion with reference points; the theorem is conditional, so these cases require no extra rounding convention. Strict separators, constant positive affine differences, equal projected marks, repeated colors, median endpoint exclusions and arbitrarily small nonzero height gaps have all been handled.

## 5. Scope, and implication for note 103

The only group hypothesis still needed here is a common affine projection of marks with clustered reference colors and dispersion away from lines. Obtaining such groups with \(H(J\mid P,G)=o(\log N)\) for arbitrary real 3D ball stocks remains the missing step in the unrestricted sparse-incidence question. The localization and width-reduction steps in note 103 use bounded coordinate precision to ensure that few retained fractions and scale codes suffice. This theorem does not silently remove those hypotheses. It removes the bit-range dependence of the entire **final projected-order entropy step**, which is a distinct obstruction and can now be replaced by rank-based splitting.

The frozen replay is an independent exact algebraic/physical regression check of the sign-transfer mechanism, not an asymptotic proof.

## 6. Convex-cell version, with no numeric closeness

The same statements (1)–(3) hold if the common-location/metric-dispersion condition 2 is replaced by the following geometric condition: for every color \(g\) there is a common nonempty convex set \(C_g\subset\mathbb R^2\), all actual projections of that color belong to \(C_g\), and every line meets at most \(\eta K\) of these sets, counted by colors. No bound on their diameters is required.

Choose any \(q_g\in C_g\) and a centerpoint \(o\) of the reference multiset. Every directed line through \(o\) has at least \(K/3\) reference colors in each closed side. Discard all cells it meets, at most \(\eta K\). The remaining corresponding cells lie strictly in the respective open sides, by convexity. After any further deletion of \(2\eta K\) colors there remains at least one actual projected mark on both open sides of every line through \(o\). It follows by convex separation that \(o\) lies in the interior of the convex hull of those remaining marks. For the common vertical ordering it suffices that \(o\) belongs to every such hull; the original common numerical disk radius is unnecessary. The interval Helly argument is unchanged.

In the scale-free sign-transfer step exclude colors whose cells meet the relevant affine difference's zero line, instead of excluding nearby \(q_g\). On all other cells the sign is constant, automatically transferring between marks. The strict chain, endpoint-specific exceptions, predictor, and entropy count remain as stated.

This gives a completely combinatorial form suitable for hierarchical convex partitions. In particular, if projected data lie on a strictly convex planar curve, a collection of disjoint ordered curve arcs has convex hull cells meeting any line in at most two cells: a line meeting an arc's convex hull must meet the arc itself by continuity and convexity; a line meets the strictly convex boundary in at most two points. The absence of metric scale dependence is essential for arbitrary precision.

## Exact replay results

The replay includes 5 banks and 1,806,896 exact parabolic triple determinant checks establishing the two-color strip-dispersion bound. Three abstract banks have strict pairwise exclusive separator signs and intentionally shared marks across rank halves: two have extremely nonuniform height ranges of 3,393 and 4,931 bits. In one crossing both endpoint rows share a marked point while neither of the two reference rows contains it, exercising the endpoint-dependent zero-line exception rather than merely overlapping references. A fourth, large abstract bank has 840 columns / 208 colors and an actual rank split above the theorem's \(\lceil8/\eta\rceil\) cutoff with \(\eta=1/104\), an observed bad fraction 0.009547 (below \(11\eta\)), and four cross-half collisions correctly excluded. Its pairwise strict comparisons are checked at affine endpoints of the common parabolic mark pattern, so the intervening comparisons follow exactly by linearity. A fifth bank computes 25,866 literal squared Euclidean ball-power signs and 24,474 strict sphere-difference separator signs, with shared points between adjacent real spheres. Overall: 2,179,688 abstract strict sign checks; 705,884 overlap checks; 13 rank split nodes; 952 affine differences; 181,024 near-line tests; 540,501 exact sign transfers; 13 shared cross-half instances, all excluded by endpoint line tests. In the smaller artificial rank splits the proof's stopping cutoff is deliberately bypassed to exercise the collision lemma rather than its quantitative error bound. The large bank uses the actual cutoff.
