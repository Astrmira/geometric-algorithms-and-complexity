# Second-order lift obstruction for rank-two direction banks, including common-sphere degeneracy

This extends proof.md from strict two-macro limiting supports to **arbitrarily many macro contacts in one common sphere or plane**. For nondegenerate second-order local lifts, all cross-facet pairs repeated in a macro belong to a union of at most two ordinary planar graphs on that macro's labels. Hence the entire class of intermacro facets with any local repeated pair can be avoided through a fixed constant-factor local restriction, without removing a macro color class. Only higher-order degeneracies and all-singleton macro facets escape. This is a genuine limitation of regular rank-two local banks, not a bound for arbitrary C6 polytopes.

## 1. Exact expansion and tangent support classification

Use the same fixed distinct macro sites p_i, local planar direction banks y_ia with no three direction points collinear, and actual ambient three-dimensional sites. Strengthen the expansion to
\[
x_{ia}(\epsilon)=p_i+\epsilon y_{ia}+\epsilon^2 z_{ia}+o(\epsilon^2).
\]
The y directions parallel a fixed two-dimensional linear plane T_i; they may lie in an affine translate of it. Fix the finite nonnegative-on-all-sites supporting power of an intermacro face, normalized to coefficient norm one, \(\Phi_\epsilon(x)=a_\epsilon\|x\|^2+b_\epsilon\cdot x+c_\epsilon\). Along any sequence ε→0 on which a finite labeled contact pattern recurs, take a convergent subsequence to nonzero \(\Phi_0\). If at least two macro labels occur, this is an empty/containing sphere of positive radius or an affine plane supporting the macro stock.

By proof.md §1, any pair of source labels in a cross facet either is a boundary edge of the planar direction hull or forces its limit support tangent to \(p_i+T_i\). For a tangent support with limiting coefficients \(a_0,b_0,c_0\), define fixed scalar heights
\[
h_{ia}=a_0\|y_{ia}\|^2+\nabla\Phi_0(p_i)\cdot z_{ia}.
\]
Choose fixed affine two-dimensional coordinates on the direction plane; denote those local coordinate vectors by \(\widehat y_{ia}\). Scalar heights h define a real 3D lifted bank \(L_{i,\Phi_0}=\{(\widehat y_{ia},h_{ia})\}\). Scaling the supporting power by a positive factor scales heights by that factor without changing the graph conclusions.

The at-most-two tangent-support theorem in proof.md §2 applies even when a common support has arbitrarily many macro contacts. We use the finitely many qualifying *oriented* supports (positive scalars identified), including the two different signs of a common sphere if the macro stock is entirely on it. For this extension there is no strict two-macro assumption. In particular, if the macros are co-spherical and each T_i is their radial tangent plane, both signs of that sphere are allowed, and no other tangent support is needed at that source. A common plane similarly yields its two signs.

## 2. Any repeated contact pair is a true second-order lower-hull pair or a direction boundary pair

Consider fixed distinct source labels a,b appearing in the same actual intermacro facet, and the normalized support subsequence above. If their limiting gradient projection to T_i is nonzero, they already form a direction boundary pair. Otherwise the limit is one of the at most two qualifying tangent supports, and put
\[
w_\epsilon=\operatorname{proj}_{T_i}\nabla\Phi_\epsilon(p_i)\to0.
\]
An exact quadratic expansion of the two site values, together with convergence of the power coefficients and the fixed second-order site expansion, gives for every pair c,a in this cluster
\[
\Phi_\epsilon(x_{ic})-\Phi_\epsilon(x_{ia})
=\epsilon\, w_\epsilon\cdot(y_{ic}-y_{ia})
+\epsilon^2(h_{ic}-h_{ia}+o(1)).
\]
The common normal first-order value cancels because all direction differences lie in T_i. The squared-norm cross and remainder terms after expansion are \(o(\epsilon^2)\); fixed b_i and z_i and bounded support coefficients ensure this uniformly over the finite label stock. The equality at contacts a,b and nonnegative comparisons against all outsiders remain as in proof.md.

There are two possible subsequence regimes:
* If \(\|w_\epsilon\|/\epsilon\) is unbounded, pass to a subsequence tending to infinity and normalize by \(\epsilon\|w_\epsilon\|\). A unit limit in T_i gives the genuine supporting line of the direction hull, hence the pair is a boundary edge (the no-three-collinear condition).
* Otherwise pass to a subsequence with \(w_\epsilon/\epsilon\to v\) in T_i. Dividing by \(\epsilon^2\) yields
\[
h_{ib}-h_{ia}+v\cdot(y_{ib}-y_{ia})=0,\qquad
h_{ic}-h_{ia}+v\cdot(y_{ic}-y_{ia})\ge0 \quad\forall c.
\]
Thus the two lifted local labels belong to a single genuine lower supporting face of \(L_{i,\Phi_0}\), with linear form \((v,1)\) in the local coordinates (the local affine coordinate basis merely changes v by an invertible linear map).

No bound on the rate at which global macro normals converge was presumed. The dichotomy proves the asserted inclusion for any pair recurring at arbitrarily small scales. Since there are finitely many labeled pairs and contact patterns, it holds uniformly for all sufficiently small positive ε: if an uncaptured pair occurred at arbitrarily small scales, fix its labels and actual contact pattern on a subsequence to obtain precisely the preceding contradiction.

## 3. Generic second-order lifts give constant-factor local deletion

Assume each of the qualifying second-order lifted banks \(L_{i,S}\) has either at most three labels or affine dimension three with no four labels coplanar. Then every lower-face pair is an edge of its ordinary 3D polytope graph. Indeed lower faces have at most three labels and are simplex faces; no other label lies strictly inside a face. Labels interior to the entire 3D hull do not occur in any such pair. In particular the graph is planar.

Each direction boundary edge is already an edge of any lifted hull graph (even on its lower boundary graph): a vertical supporting plane over the corresponding direction supporting line contacts exactly its two labels, and one may rotate the form slightly toward positive height coefficient because all other labels have a positive direction gap. If a second-order support bank doesn't exist, keep the direction cycle graph separately; it is planar including isolated labels.

Thus, for each i, collect the permitted pairs in a graph \(\Gamma_i\) which is a subgraph of a union of at most two planar graphs (or just the direction graph when neither bank is needed). For any induced subset of r≥3 vertices it has at most \(6r-12\) edges, so its average degree is strictly below 12. It is 11-degenerate and admits a proper 12-coloring. Small r are immediate. If the two qualifying oriented supports are the **opposite signs of one common sphere or plane**, their lifted banks differ just by height reflection. The two lower graphs together lie in the same ordinary 3D hull graph, so the permitted graph itself is planar; one may use the four-color theorem to retain one fourth. Likewise a single qualifying lift gives a planar graph.

There is a second useful planar case. If all direction points of a bank are in strict convex position in their planar order, each nondegenerate second-order lower graph is an outerplanar triangulation on that boundary polygon. The boundary cycle is common to both. Draw the first lower graph inside a circle with these cyclic labels and the other outside the circle (on the other disk of the sphere); their union is planar. This gives four colors even for two unrelated tangent supports in this convex-direction case.

Let \(I_i\) be any specified local selection that avoids the intra-cluster forbidden families. Select in every macro, independently, a largest color class of the appropriate proper 12-coloring restricted to \(I_i\). This retains at least \(\sum_i|I_i|/12\) labels (or \(\sum_i|I_i|/4\) if every bank is in one of the just-noted planar cases). Every actual intermacro full facet with at least two labels from some cluster contains a pair in that cluster's permitted graph. Such a facet cannot be wholly selected. This conclusion holds **even with arbitrarily large common-sphere/plane macro contact sets**, without requiring the macro pair graph to be sparse or dropping any macros. Four-singleton facets, with one point per four different macros, have no repeated pair; they must be avoided separately. A useful application is to restrict macros beforehand to a set avoiding all designated four-singleton macro patterns. Local selection then deals with all remaining cross facets at the stated constant factor cost.

This establishes a no-go for using the *generic* rank-two second-order bank as a mechanism generating dense local pair exposure families. It is not an impossibility theorem for inscribed four-polytopes with polynomially small total facet independence. A recursive construction or intentionally degenerate higher-order local lift may still be relevant.

## 4. Bounded-coplanarity variant

The same pair classification works if some second-order lifted banks are nonsimplicial, provided each is full-dimensional and the number of its labels lying in any one proper supporting face is at most h (fixed). Nonvertex labels on the boundary can lie strictly inside a facet, but no such label lies interior to an edge: projection would give three collinear direction labels. Build a bipartite planar incidence graph between selected labels U and face nodes for actual facets. Draw each facet node and its spokes to its labels inside that facet (boundary vertices identified on the polytope surface, nonvertex face labels in its interior). The graph is planar on the boundary sphere. Only facet nodes incident with at least two selected labels contribute a cofacial pair. For nodes with at least three selected labels, Euler's bipartite planar bound gives E≤2(|U|+F) and E≥3F, so F≤2|U| and E≤6|U|. Their cofacial pairs are at most
\(\sum\binom{r_F}{2}\le(h-1)E/2\le3(h-1)|U|\).
For facets with exactly two selected labels, suppress their degree-two nodes and simplify parallel edges; this is a planar graph on U with at most \(3|U|\) edges. Thus the cofacial-pair graph of a single second-order hull induces O(h|U|) edges (the explicit elementary bound is \(3h|U|\)) on every subset. A union of at most two such graphs is O(h)-degenerate and has a proper coloring with at most \(12h+1\) colors by the integral average-degree bound. The boundary graph edges are again already present, or form a cycle if no lift is needed. This gives at least \(\sum|I_i|/(12h+1)\) labels avoiding all repeated-pair intermacro facets under the bounded-coplanarity hypothesis.

The obstruction ceases to be uniform when a second-order local lift is entirely coplanar (dimension two) or has a proper facet carrying unboundedly many labels. Such a local plane may allow every pair to satisfy the limiting equality, leaving later-order geometry to decide; these are precisely the branches not resolved here.

## 5. Literal physical support replay

The independent exact replay constructs six actual rational site stocks: two with four macros on a common unit sphere and all tangent planes radial (all macro contacts of that sphere), one with interior direction labels and one with convex direction labels; four further generic macro position/normal banks. Every local tangent support candidate is computed by the exact first/last contact ratios in proof.md. Rational second-order normal offsets are picked only after testing every local lift 4-determinant is nonzero, and every exact lower-face triangle defines an allowed pair edge. The original direction-boundary pair list is checked to be contained in every such actual lower graph. A small rational third-order perturbation is included in each physical bank, as allowed by the hypotheses.

For each fixed physical bank all four-site affine cofactors and literal sign tests in the scaled paraboloid lift enumerate every strict actual tetrahedral facet (both sphere orientations and plane supports); nonsimplicial supports would fail the finite complete-inventory control. Every repeated local pair in every actual cross facet is checked directly against its allowed union of lower planar graphs. The checks are on actual sites of the four-dimensional inscribed polytope by the standard positive-denominator inverse stereographic map; there is no floating hull oracle.

All six physical stocks pass: 132 actual site labels, 527 actual strict facets, 417 cross-repeated facets with 873 repeated-pair checks, 44 tangent-support local lifted banks, 253 allowed pair edges, 102 wholly local facets (not constrained by this theorem), and eight four-singleton macro facets explicitly excluded from the claim. The micro exponent required is at most 12. The common-sphere controls are especially nonvacuous: 79 and 95 actual cross-repeated facets respectively, all covered by the planar local-pair graph. The theorem itself is the limit dichotomy and coloring argument above, not an inference from these finite tests.
