# Addendum: pair-determined quarter rectangles sharpen the random torus expected independence to n/log n

The absolute empty-rectangle bound in proof.md uses one global threshold and yields an elementary logarithm-squared high-probability independence law. The following geometric refinement removes one logarithm in the expected edge count by conditioning on the actual two sampled endpoints. It supplies a different high-probability tradeoff: for every prescribed diverging omega(n), independence is \(\Omega(n/[\log n\,\omega(n)])\) with probability tending to one. It uses the same random models and retains all true facet pairs as possible candidate graph edges.

The idea resembles the empty-right-triangle approach to planar axis-aligned ellipses of Devillers–Erickson–Goaoc (Empty-Ellipse Graphs, https://jeffe.cs.illinois.edu/pubs/eellipse.html). Here an additional coordinatewise sine argument is needed because the cap lives on a wrapped product of circles, rather than on a Euclidean plane. The following proof is standalone.

## 1. Exact pair-determined empty quarter rectangle

For two distinct sites with distinct projected coordinates on each circle, consider the following sixteen open angular rectangles determined solely by their two angle pairs. In each coordinate there are two circular arcs connecting the two endpoints, and either endpoint of a chosen connecting arc determines its adjacent quarter-subarc. This gives four choices of subarc in each coordinate, hence sixteen products. Every such rectangle has normalized area at least \(\delta_\theta\delta_\phi/16\), where delta denotes the minimal normalized circular distances of the two original endpoint angles.

**Claim.** Whenever two such sites belong to a true supporting facet of a product-circle polytope and both support amplitudes are positive, at least one of these sixteen rectangles is free of all the sampled sites.

Write the empty upper cap in the unwrapped variables u,v in [-pi,pi] relative to its score phases, as in proof.md:
\[
a(1-\cos u)+b(1-\cos v)<s,\quad a,b>0.
\]
In transformed coordinates \(X=\sin(u/2),Y=\sin(v/2)\), which are separately monotone on that unwrapped interval, the cap is the strict interior of the actual ellipse \(2aX²+2bY²<s\). The two given facet sites transform to points P=(X_1,Y_1), Q=(X_2,Y_2) both on its bounding ellipse. Their coordinates differ in both axes. The two axis-cross corners (X_1,Y_2), (X_2,Y_1) have ellipse quadratic values summing to the values of P and Q, namely 2s. At least one corner C is therefore within the closed ellipse. By convexity the right triangle with vertices P,Q,C is contained in the closed ellipse. In particular the open rectangle extending from C by at most half of each of the two coordinate-side lengths lies strictly inside the ellipse: its normalized side fractions have sum less than one, so it consists of strict convex combinations involving both distinct P,Q and the corner. Strict convexity of the ellipse gives strict containment.

Now translate the half-width subrectangle back into arcs that are at least a quarter of the original angular box lengths. On any interval \([u_1,u_2]\subset[-\pi,\pi]\), the derivative of \(u\mapsto\sin(u/2)\) is nonnegative and concave (one half cosine). If its maximum on the interval is M, its full integral is at least \(M|u_2-u_1|/2\): use the two chord lower bounds from its maximum point to its nonnegative endpoint values. The integral over either the first or the last quarter-length subinterval is at most \(M|u_2-u_1|/4\), at most half the full integral. Thus either endpoint's adjacent angular quarter-subarc maps into the corresponding endpoint's adjacent half of the transformed interval. The same holds in v. Taking the two quarters adjoining the selected cross corner C therefore maps their open product strictly inside that empty ellipse, and hence the original score cap. This product is one of the sixteen pair-determined rectangles because each unwrapped coordinate interval represents one of the two possible circular connecting arcs. Its area is at least the claimed lower product. Both endpoints are excluded from the open product even without invoking the cap.

This proves the claim. If a support amplitude vanishes, at most one site can maximize its one-coordinate score under distinct angle coordinates unless two symmetric maxima tie; such a one-coordinate support can have at most two contacts, not a tetrahedral or higher facet of a four-dimensional hull. Thus for the almost surely distinct uniform-angle banks every actual facet uses positive amplitudes and the claim applies. The claim also holds directly for deterministic banks' facets with positive amplitudes and distinct coordinate angles.

## 2. Expected number of candidate pair edges

Define a graph on the sampled labels by joining i,j whenever at least one of their sixteen specified open angular quarter rectangles is empty of the remaining sample. The graph need not consist of true polytope edges, but by section 1 contains every pair of labels of every true facet in the uniform models. An independent set of this graph is therefore facet-independent.

First take iid uniform torus positions. Condition on the two endpoint positions. Every pair-determined rectangle is now fixed, and each of the other n−2 independently uniform sites avoids it with probability 1−area. A union bound gives
\[
\Pr(ij\text{ candidate}\mid \theta_i,\phi_i,\theta_j,\phi_j)
\le \min(1,16 e^{-(n-2)\delta_\theta\delta_\phi/16}).
\]
The two minimal normalized distances are independent uniforms on [0,1/2]. For \(c>0\) absolute,
\[
\mathbb E e^{-c n XY}=4\int_0^{1/2}\int_0^{1/2}e^{-cnxy}\,dy\,dx
=O(\log n/n).
\]
Indeed the integral on x<=1/n is O(1/n), and for x>1/n the inner integral is at most 1/(cnx). Hence the expected candidate edge count is O(n log n).

For deterministic equispaced first angles and iid uniform second angles, the first-coordinate distance is r/n, with at most n unordered pairs for each integer r in 1,...,floor(n/2). Each candidate quarter-arc in the first circle has length at least r/(4n), and thus contains at least r/4−2 other fixed first-angle labels. For r>=16 this is at least r/8. Conditional on the chosen two second angles, their corresponding quarter-arc length is at least delta_phi/4, and the other angle samples are independent. Thus each of the sixteen candidate rectangles is empty with probability at most \(e^{-r\delta_\phi/32}\) for r>=16. Integrating the uniform delta_phi yields O(1/r); small r use probability at most one. Summing over r gives the same expected O(n log n) edges.

The argument extends to quasi-uniform fixed first angles (minimum and maximum spacing comparable to 1/n) with changed constants, and to independent second-angle distributions whose density is bounded above and below by positive constants. In the latter case the conditional rectangle-avoidance exponential uses the lower density bound, and integrating the endpoint circular-distance distribution uses the upper bound.

We do **not** claim pairwise independence of these emptiness graph indicators. They depend on all sample sites through the empty rectangles, unlike the previous fixed hyperbolic threshold graph.

## 3. Expected and high-probability independence

Writing e for this candidate graph's random edge count, the random-order independent-set bound gives a deterministic \(\alpha\ge n²/(n+2e)\). Convexity of x -> n²/(n+2x) gives
\[
\mathbb E\alpha\ \ge\ n²/(n+2\mathbb E e)=\Omega(n/\log n).
\]
For any prescribed function omega(n) tending to infinity, Markov's inequality gives e=O(omega(n)n log n) with probability at least 1−O(1/omega(n)). Hence
\[
\alpha\ge \Omega\big(n/[\omega(n)\log n]\big)
\]
with that probability. For example omega=log log n gives a stronger size-order conclusion than the previous logarithm-squared theorem, though with slower failure probability. Both independently rule out a fixed polynomial independence saving in these random models. No concentration of the candidate graph beyond this Markov bound is asserted.

## 4. Exact deterministic control of all sixteen candidate rectangles

The independent replay uses actual rational torus points and enumerates strict four-contact support facets as in the earlier control. For each pair of site angles, it constructs all four endpoint-quarter-subarc membership masks in each coordinate **using rational arithmetic only**. To test whether a grid point w is in the first quarter of the oriented circular arc from u to v, rotate relative angles by complex multiplication with conjugate(u), and conjugate if using the reverse orientation. A first-quarter relative angle is strictly in (0,pi/2), so its rational unit coordinate has positive real and imaginary components. Raising that unit complex number to the fourth power gives an angle in (0,2pi), with no wrap; it is strictly smaller in the circular-order comparator than the oriented relative angle of v exactly when the original point lies inside the quarter arc. This gives exact membership, without numeric angle evaluation.

The replay builds the actual candidate edge graph by checking emptiness of at least one over all sixteen pairs of quarter-arc masks, then confirms every pair of every strict actual tetra facet belongs to that graph. It also independently checks the earlier exact inner-cap radical inequalities. The finite rational testing does not assume the iid probability model; the expectation and high-probability statements are established by sections 2–3.
