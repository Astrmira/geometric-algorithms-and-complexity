
# Data-dependent heavy-escape coding of arbitrary precision local projection scales

This provides a new low-information grouping step for the precision-free rank version of main note 112. The original note's example gives the selected-point group a dyadic cube scale, assuming the scale range is polynomial. The heavy-escape argument removes this assumption and also permits two independent unbounded dyadic widths. Crucially it loses only a \(1-O(\eta)\) fraction, so the fixed retained fraction needed in the large-overlap entropy recurrence is preserved.

## 1. A scale-free coding lemma for point-partition trees

Let \(P\) be a finite set of \(n\) labels, each following a unique root-to-leaf address in a possibly arbitrarily deep nested partition hierarchy. Infinite unary chains and more than one global root are allowed; every partition cell under consideration has positive stock mass, defined as the number of stock labels it contains. At each branching or unary node designate one largest-mass child heavy, with an arbitrary fixed tie rule, and call all other child edges light.

For any stock point \(p\), the number of light edges on its ancestor chain is at most \(\lfloor\log_2 n\rfloor\): at every light edge the child mass is at most half of the parent mass. This remains valid for unlimited depth or unbounded numerical spread; unary edges are never light.

For a cell \(Q\), let \(H_q(Q)\) be the descendant reached by following \(q\) successive heavy edges (if an actual tree terminates, repeat its leaf as unary children). Suppose a subset \(S\subset Q\) satisfies
\[
                          |S\cap H_q(Q)|\le \theta |S|.
\]
Delete these points from the selected subset, not from the full stock. Each surviving point \(p\) must diverge from the heavy path through a light edge within at most \(q\) levels below \(Q\). Thus the cell \(Q\) is among the at most
\[
                            q\lfloor\log_2 n\rfloor                 \tag{1}
\]
ancestors, within \(q\) steps, of the light edges on \(p\)'s own ancestor chain. This is a coding bound *conditioned on any surviving individual mark*, not an average over query points. It is independent of the number of levels, their absolute scales, and the branching pattern.

For nested dyadic cubes or intervals, use the usual half-open convention to make every point's address unique. The infinite upward chain need not merge into a single global root. The mass-doubling argument still bounds the total light ancestors because mass along the ancestor chain is bounded by \(n\).

## 2. Arbitrary real-stock isotropic cube localization

Let the stock be arbitrary real points in \(\mathbb R^3\). Fix one nested dyadic cube grid; cubes may have any integer scale, however small or large. Assume that for every column of the hard family (or a subfamily of large enough distribution mass in note 112) there is a common fixed constant \(c>0\), a dyadic cube \(Q\) of side \(s\) with center \(a\), and a set \(S\subset I\cap Q\) of at least \(ck\) hits.

For every arbitrarily small fixed \(\theta>0\), suppose the cube/selected set can be chosen so that in some orthogonal projection \(X\) of the normalized cube coordinates \((p-a)/s\), every planar line's \(4F^{-12}\)-neighborhood contains at most \(\theta |S|\) of the selected projections. Here \(F=F(n)\to\infty\), \(\ln F=o(\ln n)\), and the projection direction may depend on the column. No relation between the numeric cube size \(s\) and \(n\) is assumed.

Take
\[
                   q=\lceil \log_2(4\sqrt3 F^{12})\rceil .
\]
The heavy descendant \(H_q(Q)\) has side \(2^{-q}s\). Its diameter after cube normalization and orthogonal projection is at most \(\sqrt3\,2^{-q}\le F^{-12}/4\). Therefore all its selected projections lie in one line-strip of width \(4F^{-12}\). By dispersion at most \(\theta|S|\) of the selected hits lie there. Delete just these selected hits. At least \((1-\theta)ck\) remain, and for any such point \(p\), (1) bounds the possible cube group \(Q\) by \(q\log_2 n\). Thus the numeric cube scale and location can be encoded using
\[
                         O(\ln\ln n +\ln^+\ln F)=o(\ln n)
\]
conditional information given any remaining mark. No bit-length or spread bound is used anywhere in this coding.

The orthogonal frame can also be encoded without knowing its bit length. On the compact set of orthonormal \(3\times3\) matrices choose a finite \(F^{-62}\)-net in operator norm, with cardinal \(F^{O(1)}\) (a grid in nine entries plus one representative per occupied box suffices). Replace the actual frame by a nearest net frame, at cost \(O(\ln F)=o(\ln n)\). Since the original normalized cube is bounded, changing the frame moves every projected point by \(O(F^{-62})\). This preserves the looser \(F^{-12}\)-strip dispersion conditions needed for the entropy argument. All group members now have the exact common affine chart determined by cube and recorded frame.

For a target entropy parameter \(\eta\), take \(\theta\le\eta/10\). After the heavy-descendant deletion each normalized strip contains at most \(\theta/(1-\theta)\) fraction of the surviving hits, still \(O(\theta)\), and the retained fraction is at least \(c/2\) independently of \(\eta\). Uniformly sample \(K(\eta)\) colors from the survivors so that every other range's marked overlap and every relevant projected strip's marked fraction are at most their true fractions plus \(\theta\), using the constant-size VC sampling argument of note 112. Round the color projections to a grid of step \(F^{-62}\) and include the color list in the group. Every \(F^{-12}\)-neighborhood of a line meets at most \(\eta K\) of the corresponding small convex color cells, and this adds only \(O_\eta(\ln F)=o(\ln n)\) conditional information. All the marked-overlap and group-information hypotheses of the precision-free rank entropy theorem are satisfied with a retained fraction at least \(c/2\).

Consequently the hard distribution of main note 112 cannot occur if this isotropic dyadic-cube dispersion criterion holds for arbitrary real stock. In the strong-net formulation, fixed positive-fraction transversal lower bounds are excluded, so the strong transversal size is \(o(n)\) for columns with \(k\asymp\ln n\), under exactly this structural criterion.

This is not an unconditional upper bound on real balls. The fixed positive selected fraction and dispersion away from projected strips are genuine hypotheses. The new conclusion is that **once they hold, arbitrary cube scales and arbitrary aspect of the global stock no longer create an information obstruction**. Even a cube chosen at a depth exponentially larger than \(\ln n\) is admissible.

## 3. Two unbounded independent projection scales

There is a useful more general arrangement which does not require well-conditioned isotropic cubes. Fix two linearly independent real linear functionals \(f_1,f_2\) on \(\mathbb R^3\). They may be chosen per column from a known dictionary of \(n^{o(1)}\) functional pairs, which can itself depend on the stock and on fixed \(\theta\); its entries may have arbitrary real coefficients. Choose a fixed third functional completing each pair to a basis, so that these coordinates give an invertible affine coordinate system. No normalization of the third coordinate is needed in the rank-order entropy theorem.

Suppose each column has \(|S|\ge ck\) selected hits in a product of dyadic intervals \(Q_1,Q_2\), for the two scalar coordinates respectively. The intervals have arbitrary lengths \(s_1,s_2\) and centers \(a_1,a_2\), with no constraint on their ratio. Normalize the two projected coordinates as
\[
             X(p)=((f_1(p)-a_1)/s_1,\ (f_2(p)-a_2)/s_2).
\]
Assume the same strip dispersion after this normalization, at width \(4F^{-12}\) and proportion \(\theta\).

Build, for each functional of the dictionary separately, the dyadic interval hierarchy of the **entire stock's** scalar values (labels sharing one scalar value are retained with multiplicity in mass counts). Each has the heavy/light structure of part 1. In \(Q_i\) follow its heavy path down \(q=\lceil\log_2(4F^{12})\rceil\) steps. The points whose \(f_i\)-values lie in that descendant have normalized \(i\)-th coordinate in an interval of width at most \(F^{-12}/4\); regardless of their other coordinate they lie in a projected line-strip of width \(4F^{-12}\). Thus each such subset contains at most \(\theta|S|\) selected points. Delete the union of the two subsets, losing at most \(2\theta |S|\).

For any remaining point, each of \(Q_1,Q_2\) is independently recoverable among at most \(q\log_2 n\) possible cells by part 1. Given its mark the total information for the two interval groups is at most
\[
                         2\ln(q\log_2 n)=o(\ln n),
\]
plus \(\ln|\text{dictionary}|=o(\ln n)\) for the functional choice. In particular no exponent in \(s_1/s_2\), no scale ratio, and no denominator bound enters this estimate. The same VC sample and color rounding then satisfy the rank-order entropy hypotheses with retained fraction at least \(c/2\). Arbitrary translations and scalar interval boundaries are already determined by the recovered dyadic cells.

The proof also applies to two or any fixed number of shifted dyadic grid choices (include their fixed finite codes). It applies after a prechosen projective chart preserving strict exclusive plane separation on the relevant stock, with a dictionary of subpolynomially many charts handled by encoding the chart index. Bounds remain conditional on the actual mark; the tree is built on each entire transformed stock rather than on the query's selected subset.

## 4. Relevance to the local geometry proof in main note 103

In its thin-strip and curved-coordinate projections, the first \(X\) coordinate is the cube-normalized horizontal coordinate \(x\). Thus even if the second coordinate is arbitrarily ill-conditioned, confinement in a \(q\)-deep heavy cube already forces a thin vertical line-strip through the first coordinate, so the cube-scale coding in part 2 can still be performed (using the original chart, not rounding it). This observation removes the cube-depth contribution to the group information in that setting.

The separate slope, strip width, curvature and effective-affine-coordinate codes in note 103 are not yet all controlled by this theorem: if a functional's direction changes arbitrarily with every extremely small width, the common direction need not have a subpolynomial dictionary, and naively rounding it may be amplified by the second-coordinate normalization. Part 3 only handles these additional widths once the relevant functional pair is known from a suitably small dictionary. Likewise, the existence of a fixed retained fraction in the dispersive local stock is still a separate hypothesis. Therefore this is a concrete new precision-independent grouping lemma, not an unconditional closure of C2.

## 5. Exact extremely separated geometric scale controls

The replay uses a compressed dyadic hierarchy which records only real branching nodes but computes the exact uncompressed scale exponents of all light edges. It then separately walks \(q=100\) literal heavy descendants in each chosen query box and enumerates all candidate ancestor exponents arising from the surviving mark's light-edge dictionary. Thus the coding test does not merely count compressed nodes: the actual dyadic scale of the chosen ball's localization box must occur in the conditional dictionary.

* Isotropic bank: 644 actual rational (integer in common units) points in four widely separated cube stocks, with coordinate bit lengths up to 16,004. There are 2,576 literal strict sphere-power signs and exactly 161 hits per actual query ball, of which 64 are selected parabolic marks (fraction \(64/161\)). The normalized planar parabola has exact nonzero triple determinants, 41,664 checks; their minimum gives the required strip dispersion at \(F=256\). The compressed stock hierarchy skips 41,991 unary levels across its branches. For every chosen cube the 100-deep heavy descendant contains 98 stock points but just one selected mark. All 63 surviving marks per cube recover the actual cube exponent through their light dictionaries, with at most 110 candidate scales observed despite the 16,004-bit coordinate range.
* Two-axis bank: 483 actual points, three real ball traces (1,449 strict sphere-power signs), each with the same 64/161 selected fraction. Independent dyadic widths have log-base-two ratios 3,800, 8,700 and 14,400. The two scalar trees skip 38,982 and 14,965 unary levels. In each box, each coordinate-heavy descendant excludes just one selected mark, and 63 selected points per box escape both; the two actual interval scales are recovered simultaneously. Candidate counts observed are at most 205 on the first axis and 105 on the second. This explicitly tests enormous aspect ratios and coincident scalar values.
* Pure comb: 43 scalar stock points at exponentially separated dyadic exponents reaching 21,505 bits. There are 42 actual branching nodes and 20,952 skipped unary levels. The innermost core point follows no light edge at all; every point has at most one. This tests why total geometric depth alone cannot be the group information cost.

All sphere checks use literal squared Euclidean powers with exact BigInt coordinates. The determinant strip estimate and exact hierarchy coding tests are independent controls of the proof. The finite chosen stock also has a genuine constant selected fraction; the subsequent entropy contradiction is not asserted to apply to this small easy family.
