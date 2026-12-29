
# Extensions of the cylinder sparse-incidence result

These follow from the preceding precision-free cylinder proof and projected-order entropy lemma; they do not require a new metric analysis. They enlarge the stock class but still do not resolve free 3D.

## 1. A slowly growing number of convex-projection stocks

Let \(P\) have \(N\) labels, prepartitioned into \(g=g(N)\) classes. In each class there is an invertible affine coordinate system \((X,Z)\in\mathbb R^2\times\mathbb R\) such that the distinct projections lie on a strictly convex compact planar boundary. The coordinate systems may differ between classes. Queries are arbitrary real balls. More generally, on every class suppose query-exclusive point sets are strictly plane separable and each query's trace on a projection fiber is an interval of the ordered points of that fiber. The latter two conditions are all the cylinder proof requires.

If \(g=o(\ln N)\), then the same conclusion holds for the whole stock:
\[
                       M\le\Lambda N^{1+o(1)}.                      \tag{1}
\]
Let \(k=\lceil c\ln N\rceil\), and work after the same equal-size shrinking/low-overlap extraction as in the cylinder proof (or assume that an equal-sized low-overlap subfamily is already obtained). Give each query one class in which it has at least \(k/g\) hits. Within that class run the angular-boundary ordered partition tree, with parameters \(t,K,D\) determined by the global size \(N\) and \(k/g\), not the individual class size.

Every within-class terminal result is charged to an actual adjacent pair within one fiber; there are at most \(N\) pairs summed across all classes. All other queries use the convex-cell entropy lemma, with group ID containing its class as well as parent node and ordered child indices. Given an actual marked point, its preassigned class is unique. Given its class and the parent depth, the parent is unique as in the cylinder proof. Therefore the conditional group information has the **same** bound \(\log_2(D+1)+K\log_2t\), independent of the number of classes. We can apply the entropy inequality globally to all projected groups, not pay a separate factor for enumerating classes. Its hypotheses are local within each group, where the appropriate affine coordinate system is common.

Write \(L=\ln N\) and \(H=\ln(k/g)\), which tends to infinity by the assumption. Choose \(K=\lceil\sqrt H\rceil\), \(\eta=2/K\), \(D=\lfloor H/(2\ln K)\rfloor\), and \(t=\lceil N^{1/D}\rceil\) for sufficiently large \(N\). Then \(K^D\le\sqrt{k/g}\), the remaining hits after all descents tend to infinity, and the quantitative excess exponent is \(O(L\ln H/\sqrt H)\), from exactly the same entropy computation. The polylogarithmic factor of extracting a low-overlap subfamily is absorbed. This proves (1).

In particular, one fixed planar projection may have \(o(\ln N)\) convex layers (each with strictly convex positions or with a chosen strictly convex curve through them); one need not fit one or a fixed number of common cylinders. The stock partition must be fixed, so that class identity is a deterministic function of a marked point. It cannot be selected anew for each query.

## 2. Projective maps and conical surfaces

The proof also tolerates a projective rather than affine identification of each class with a convex-projection extrusion. Assume a projective transformation maps that class into such an extrusion in an affine chart, with the original chart's denominator having one fixed nonzero sign throughout all stock points of the class. Then:
* A strict separating plane of exclusive points transforms to a plane with the same orientation up to the fixed sign. To see this algebraically, its homogeneous linear equation is transformed by the invertible projective matrix; clearing the chart denominator multiplies all evaluated signs by the same fixed sign.
* The preimage of any affine projection fiber line is a projective line. On the chosen chart/sign side, its real affine coordinate transforms by a fractional linear function with no pole on that side. On any nonconstant such line its order is monotonic, possibly reversed. Its intersection with an original open Euclidean ball is empty or an interval, so its induced ordered fiber trace is also an interval. Thus the terminal adjacency proof persists.

The canonical example is the double circular cone \(x^2+y^2=z^2\). Separate its two open nappes \(z>0\) and \(z<0\), deleting its apex if present (one point, so \(k-1\asymp\ln N\) hits remain). On either fixed-sign nappe use
\[
                    (x,y,z)\mapsto (x/z,y/z,1/z).
\]
The image lies on the unit cylinder. Subtracting two original ball powers gives an affine separator; clearing by \(z\), of fixed sign, yields a strict affine separator between the transformed exclusive point sets. An original ball on an individual ray gives an interval in \(z\); the map \(1/z\) reverses its order but does not fragment that interval. Hence all original arbitrary-ball traces on the cone satisfy (1), despite their images generally not being balls. The same reasoning applies to cones over a strictly convex base and their projective images satisfying a fixed chart sign. A stock on multiple such classes of count \(o(\ln N)\) is covered by part 1 with the transformed geometry chosen per preassigned class.

This result does not require the projective map to preserve distances, centers, radii, or balls. Only the two indicated properties (strict exclusive plane separation, ordered fiber intervals) are transferred. Shrinking real balls to equal-size traces takes place before the transformations.

## 3. Curves with a bounded line-section count

Strict convexity in the base can be replaced by any common ordered compact connected curve arc such that every line meets it in at most \(s\) points, for fixed \(s\). The disjoint consecutive subarcs associated to children are then met by any line in at most \(s\) places, by the same continuity argument applied to their convex hulls. Replace \(K\ge2/\eta\) by \(K\ge s/\eta\) in the cylinder proof. Numerical precision is still absent. A compact injective arc of an algebraic plane curve of fixed degree, with no line component, is an example: restriction of its defining polynomial to a line is not identically zero, and has at most its degree distinct real roots. A fixed finite collection of such injective arcs can be treated by prepartitioning points among arcs.

These are bounded line-section projection conditions, not a claim that arbitrary real 3D balls satisfy some such projection. In general, projected points may fill a 2-dimensional region and no comparable finite line-section bound is available.

## 4. Exact conical replay

Two independent cone banks on opposite chart-sign nappes, with rational angular parameters (one bank has denominator \(2^{240}\)), materialize 592 actual distinct conical points and 14 original Euclidean balls. All 4,144 physical sphere-power comparisons use literal rational coordinates of the cone and strict BigInt signs, with 598 hits. For every pair of exclusive points under a ball-power difference, the replay compares the original strict separator sign and the literal projective clearing identity, including negative-denominator chart reversal: 3,576 actual separator checks, 3,576 exact clearing identities and 3,576 chart-sign checks. It verifies 2,016 fiber intervals in both forward axial and reverse inverse-axial orders, 102,528 literal projected-line signs and 397,296 child-cell crossing checks. All 14 actual balls are retained in their respective pairwise-overlap-at-most-one banks; across tested tree/color constants there are 664 actual marks and 18 terminal-ray adjacent pairs. The finite color constants are regression controls for the combinatorial and projective transfer, not the asymptotic parameter choices. The growing-class and degree-curve extensions above follow directly from the group entropy bound and elementary line-section fact, and are proved independently of numerical experimentation.
