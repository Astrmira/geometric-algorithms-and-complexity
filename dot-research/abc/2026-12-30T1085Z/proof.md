# C6: random product-circle banks cannot give polynomial independence saving

This complements the iid interior-height guard obstruction in c6-regular-flip-cycle/addendum-divdiff-guards.md. It covers a natural random boundary law for which the central-disk guard hypothesis does not hold. The statement concerns all actual facets of random Clifford/product-circle point banks, including possible nonsimplex facets. It does not exclude structured deterministic choices of points on a torus.

## 1. Statement

Use normalized angles in the circle \(\mathbb R/\mathbb Z\). Let
\[
P_i=(r_1\cos(2\pi\theta_i),r_1\sin(2\pi\theta_i),
      r_2\cos(2\pi\phi_i),r_2\sin(2\pi\phi_i)),
\]
where r_1,r_2>0 are fixed (they may be chosen with \(r_1^2+r_2^2=1\), so all points are inscribed in S³). Consider either of the following laws:

1. \(\theta_i=i/n\) is the deterministic equispaced order and the \(\phi_i\) are independent uniform circle angles.
2. The \((\theta_i,\phi_i)\) are independent uniform points on the angle torus.

Then with probability tending to one,
\[
\boxed{\alpha(\operatorname{conv}\{P_i\})\ge c\, n/(\log n)^2}
\]
for an absolute constant c>0, where alpha is facet independence. Thus these random Clifford/product-circle laws cannot produce \(O(n^{1-\delta})\) independence for any fixed \(\delta>0\). The conclusion is uniform over the positive circle radii because they only rescale the support coefficients.

The same conclusion holds with deterministic first-circle grids whose minimum consecutive normalized angle gap is at least c_0/n and maximum gap at most C_0/n, with constants depending on c_0,C_0. Independent second-circle angles with a density bounded above and bounded away from zero still give \(\Omega(n/(\log n)^3)\) with high probability by the slightly weaker first-moment edge count (sufficient to exclude every fixed polynomial saving). The following proof gives explicitly the uniform-angle logarithm-squared bound.

Each random site is distinct almost surely, and actual vertices of the convex hull since they lie on the same sphere. Full dimension holds with probability one for sufficiently large n: in model 1 choose five distinct first-circle vectors, their three affine planar columns have rank three; the two continuous independent circle-coordinate columns can increase the rank to five for a suitable choice (e.g. vary two selected independent directions and keep others fixed), so the associated real analytic determinant is not identically zero and its vanishing set has measure zero. In model 2 similarly condition on distinct generic first angles. Alternatively the facet argument below applies directly whenever the random hull is full-dimensional.

## 2. Every facet fits within angular widths whose product controls an empty rectangle

A linear supporting score on the product circles takes the form
\[
f(\theta,\phi)=a\cos(2\pi(\theta-\alpha))+b\cos(2\pi(\phi-\beta)),\quad a,b\ge0
\]
for suitable phases alpha,beta, with circle radii absorbed in the amplitudes (at least one amplitude is nonzero). Let h be its maximum on the sampled points, and put s=a+b-h>=0. The strict region of score greater than h is empty of sampled sites:
\[
 a(1-\cos u)+b(1-\cos v)<s,\qquad
 u,v\in[-\pi,\pi]
\]
the actual signed wrapped angular differences from the two phases. All facet labels satisfy equality and thus are in its closure.

If s=0, every positively weighted coordinate is fixed at its phase for all contacts; either this forces one contact or the projected-coordinate distance product is zero for each contact pair. For the uniform laws all coordinates within either circle are distinct almost surely, so a proper facet has s>0. The following argument also applies to radius-zero-width limits by continuity.

Define W_a=pi if a=0, and otherwise
\[
W_a=\min\{\pi,\ \pi\sqrt{s/(2a)}\},
\]
and similarly W_b. Using \(1-\cos u\ge2u²/\pi²\) for |u|<=pi, every facet contact has |u|<=W_a and |v|<=W_b. (The displayed cosine inequality follows, e.g., from concavity of sin on [0,pi/2].) Conversely consider the open axis-aligned angular rectangle
\[
 |u|<W_a/4,\qquad |v|<W_b/4.
\]
It lies strictly inside the empty score cap. Indeed for a>0, \(a(1-\cos u)\le a u²/2\le aW_a²/32\le\pi² s/64\), and analogously for b; terms with zero amplitude vanish. The sum is less than s because \(2\pi²/64<1\). Thus the normalized arc-length product (torus fraction) of this empty rectangle is
\[
R=W_aW_b/(16\pi²).
\]

Let \(\operatorname{dist}(\cdot,\cdot)\) denote normalized circular distance in [0,1/2]. For any two facet labels i,j, their wrapped coordinate angular separations are at most 2W_a,2W_b by the triangle inequality on each circle. Hence
\[
\operatorname{dist}(\theta_i,\theta_j)\operatorname{dist}(\phi_i,\phi_j)
\le W_aW_b/\pi²=16R.
\]
This implication is deterministic, holds for every supporting facet (not just tetrahedra), and makes no independence assumptions on the angles.

## 3. Uniform empty angular rectangle bound

With probability at least \(1-O(n^{-8})\) for sufficiently large n, there is no empty open axis-aligned arc rectangle of normalized area greater than \(128\log n/n\) under either uniform law.

Here is an elementary grid proof. Put a deterministic grid of mesh \(1/n²\) on each angle circle. Any arc of length at least \(4/n²\) contains an open grid-endpoint subarc of at least half its length, since at most two grid cells are lost. An arc may wrap across zero; the same statement holds circularly, and full-circle arcs present no difficulty. A rectangle of area t>=128 log n/n has both side lengths >=t (the other side <=1); its grid subrectangle therefore has area at least t/4. There are at most n^8 grid-endpoint arc rectangle choices (at most n^4 arcs on either circle, ignoring a fixed constant for the full-circle choice).

In model 1 a grid theta-arc of length u contains at least nu−2 fixed sample first angles. For subrectangle area >=t/4 we have nu>=nt/4, so for large n this count is at least nu/2. The corresponding second angles are independent uniform. If the second arc has length v, the probability of its rectangle being empty is \((1-v)^{\#}\le\exp(-nuv/2)\). In model 2 the probability is \((1-uv)^n\le\exp(-nuv)\). A union bound over at most O(n^8) choices thus gives failure probability at most
\[
O(n^8)\exp(-nt/8)=O(n^{-8})
\]
at t=128 log n/n. Endpoint inclusions cause at most the indicated finite counts; strict empty rectangles use open arcs.

For quasi-uniform deterministic first angles with maximum gap <=C_0/n, a long arc contains at least nu/C_0−2 labels, so the same argument gives some constant multiple of log n/n with polynomially small failure. A density for the independent second angles bounded below by a positive constant likewise gives the same rectangle result with adjusted constants.

## 4. The hyperbolic-near-pair graph is sparse

On the high probability event of section 3, every actual facet has all its distinct label pairs in the graph G on the n sample labels given by
\[
ij\in E(G)\quad\Longleftrightarrow\quad
\operatorname{dist}(\theta_i,\theta_j)
\operatorname{dist}(\phi_i,\phi_j)\le K\log n/n,
\qquad K=2048.
\]
This follows from the empty cap rectangle and factor 16 in section 2. Larger harmless constants work as well.

We now bound the graph's number of edges, without conditioning on the empty-rectangle event. In model 1 the normalized first-coordinate distance is r/n for some \(1\le r\le\lfloor n/2\rfloor\), with at most n pairs for each r. For two independent uniform second-circle angles their normalized circular distance is uniform on [0,1/2], so the graph-edge probability is at most \(\min(1,2K\log n/r)\). Therefore
\[
\mathbb E|E(G)|\le n\sum_{r=1}^{\lfloor n/2\rfloor}\min(1,2K\log n/r)
=O(n(\log n)^2).
\]
The quasi-uniform minimum gap c_0/n gives the same bound with r times c_0/n.

In model 2 the two normalized distances are independent uniforms on [0,1/2]. For \(0<u\le1/4\), their product is <=u with probability
\(\int_0^{1/2}2\min(1,2u/x)\,dx=4u(1+\log(1/(4u)))\).
Taking u=K log n/n again gives expected O(n log² n) graph edges.

Moreover the edge indicators for any two distinct unordered pairs are **pairwise independent** for the two uniform laws. Disjoint pairs are independent. For pairs sharing one label i, condition on the angles of i (only the random second angle is needed in model 1). The other random sites are independent given i, and their conditional event probabilities do not depend on the conditioned angles because the relevant angle laws are translation invariant on the circle/torus. Hence the joint probability is the product even after removing the conditioning. In model 1 the probabilities can differ between pairs because their deterministic first distances differ; constancy in the conditioned second angle still proves the assertion. Thus
\[
\operatorname{Var}|E(G)|\le \mathbb E|E(G)|=O(n\log² n).
\]
Chebyshev implies \(|E(G)|=O(n\log² n)\) with probability tending to one (indeed failure O(1/(n log² n)) for a sufficiently large constant multiple). Combine this event with the independent-in-proof but not necessarily probabilistically independent empty rectangle event by a union bound.

If the second-angle density is only bounded above instead of uniform, the expected edge count remains of the same order; Markov gives O(n log³ n) with probability tending to one. Pairwise independence is not asserted then. The lower density bound was used only for empty rectangles.

## 5. Convert to actual facet independence

For any finite graph, the random vertex-order local-minimum argument gives an independent vertex set of size at least \(n/(1+\overline d)\), where \(\overline d\) is its average degree. Apply this to G: on the stated high-probability events it has an independent set of cardinality at least c n/log² n for uniform laws (or c n/log³ n in the bounded-density variant). No full four-dimensional facet can be contained in this set because every facet has at least two labels and **all** its label pairs are edges of G by section 4. Thus this is a true facet-independent subset of the actual random inscribed polytope. It is not a claim that the subset is independent in the polytope graph (many other polytope edges can be between more far-apart products).

The polynomial-rate impossibility in these random models follows since \(n/(\log n)^2=n^{1-o(1)}\). It applies irrespective of the number of facets and needs no upper bound on expected facet count or simpliciality. Together with the independent-height interior guard obstruction, it removes two natural iid random models as routes to the C6 goal. Deterministic correlations, nonuniform support laws depending on n, or substantially different geometry may still work.

## 6. Finite exact geometric controls

The accompanying replay uses actual rational unit-circle grids in both coordinate planes, rational radii 3/5 and 4/5, and several independent permutations of the second-circle labels. Each physical point lies exactly on S³. This rank-grid permutation model is a finite control of the deterministic geometric implication in section 2, not a sample of the iid theorem's probability law.

It independently enumerates actual strict tetrahedral facet supports, retaining only four-contact hyperplanes and checking each supporting sign. The normal amplitudes are square roots of rational squared lengths, not rounded floats. Exact one- and two-radical sign comparisons test that the smaller deficit conditions in the two angular coordinates define an empty product of circular grid arcs within each facet's strict empty cap. Exact rational squared-chord comparisons independently verify the contact-pair angular-width bounds. The asymptotic probability and independence conclusion are established by sections 3–5, not inferred from the finite geometry.

## 7. Deterministic discrepancy obstruction (no randomness)

There is a useful deterministic counterpart for low-discrepancy product-circle point sets. Suppose the angular sample of n labels satisfies an absolute discrepancy bound D>=1 for every product of two circular arcs:
\[
 |\#\{\text{labels in that rectangle}\}-n\,\operatorname{area}(\text{rectangle})|\le D,
\]
using normalized circular area. Then each empty rectangle has area at most D/n. By the same cap argument of section 2, every actual facet has all its pairs in the hyperbolic proximity graph with product cutoff \(t=16D/n\).

For a fixed label, the set of angle pairs within this product cutoff of it can be covered by \(O(1+\log(n/D))\) circular rectangles each of normalized area at most \(8t=128D/n\). For completeness assume t<1/4 (otherwise the resulting bound below is trivial after adjusting constants). Partition the first-coordinate circular distance into dyadic shells \((2^{-j-1},2^{-j}]\) for j>=1 down to a tail of width at most 2t. On such a shell the second-coordinate distance is at most \(2^{j+1}t\). Cover it by the centered rectangle of first-coordinate arc length at most \(2^{1-j}\), second-coordinate arc length \(\min(1,2^{j+2}t)\). Its product is at most 8t, including the saturated second-arc case. The final tail can use the entire second circle, with first arc length at most 4t. Boundaries can be included; discrepancy for closed arcs either follows by limits or may explicitly include both open and closed arcs in the hypothesis.

Each such rectangle contains at most \(128D+D=129D\) labels by discrepancy. Thus the proximity graph maximum degree is \(O(D(1+\log(n/D)))\), and its independent set, which is a true facet-independent set as before, has size at least
\[
\boxed{\alpha\ \ge\ \Omega\!\left(\frac{n}{D(1+\log(n/D))}\right)}
\]
for 1<=D<=n (using log truncated at zero in the trivial large-D case). In particular any deterministic low-discrepancy torus sampling regime with absolute rectangle discrepancy \(D=n^{o(1)}\) cannot achieve \(O(n^{1-\delta})\) facet independence for a fixed positive delta. The proof uses both upper occupancy and empty-rectangle dispersion from the same discrepancy hypothesis. It does not assert such a bound for an arbitrary torus bank whose discrepancy is large or for a point set on a different support surface.
