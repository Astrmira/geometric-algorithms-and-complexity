# A sharp high-local-dimension coefficient from order-spread Delaunay packing

This is a quantitative refinement for ordinary spatial balls using a classical graph-packing theorem and the sharp expected-graph coefficient inequality of packet 98. It complements the volume entropy bounds of prior main 67 and their alternate stop-cube proof 92. No new Delaunay spread theorem is claimed.

## 1. Statement

For a compact probability μ in R³ whose lower local dimension satisfies \(\underline d_\mu(x)\ge s\) for μ-almost every x, with \(2<s\le3\), its leading ordinary-ball strong-net coefficients satisfy
\[
 h(\mu),\ h_{\rm iid}(\mu)\le \frac{3}{s}-1=\frac{3-s}{s},
 \tag{1}
\]
with the empirical result almost sure simultaneously at all prefixes/thresholds of divergent R. The iid labels need not have been assumed GP separately: all compact uniform Frostman pieces of dimension greater than 2 have GP iid samples as shown below.

In particular if \(s=3-\epsilon\) approaches full dimension, the leading logarithmic coefficient is at most \(\epsilon/(3-\epsilon)=\epsilon/3+O(\epsilon^2)\), with an explicit universal leading slope. This is stronger than the unspecified absolute codimension constant that follows from main 67 (or 88/92). It is close to, but does not prove, the separately conjectured sharp information-deficit coefficient 1 of 91; indeed \( (3-s)/s\) is slightly larger than \(1-s/3\) for s<3.

For the more restrictive class of compact uniform ambient s-Frostman laws, \(2<s\le3\), the genuine expected and almost-sure eventual iid Delaunay edge counts obey
\[
 e(P_m)=O_\mu(m^{3/s}(\ln(2+m))^2)\quad\text{almost surely eventually},\qquad
 \mathbb E e(P_m)=O_\mu(m^{3/s}(\ln(2+m))^2).
 \tag{2}
\]
This intermediate graph upper is an application of classical order-spread packing with a simple occupancy estimate; its sharp net-coefficient consequence is new in this chain via 98. Packet 97's examples of large Delaunay graphs under strong regularity are compatible with (2); they do not claim any given graph exponent near or beyond this upper.

## 2. Prior true order-spread theorem

We use Jeff Erickson, Dense point sets have sparse Delaunay triangulations (or "...but not too nasty"), Discrete & Computational Geometry 33 (2005), arXiv:cs/0110030, author PDF https://jeffe.cs.illinois.edu/pubs/pdf/screw.pdf , specifically **Theorem 4.1** in Section 4.1 (PDF p.18). For a finite real 3D stock define its order-k spread Δ_k as its diameter divided by the radius of the smallest ball containing k sites. The theorem states the true Delaunay triangulation complexity bound \(O(k^2\Delta_k^3)\). This generalizes its Theorem 3.1 ordinary minimum-pair spread bound. In particular, if every ball of radius r contains at most K sites and the stock has more than K sites, its genuine GP triangulation complexity is \(O((K+1)^2(\operatorname{diam}/r)^3)\): the minimum radius containing K+1 sites is at least r. Equality of open/closed boundary conventions does not matter for this inequality; a strict radius <r would violate the given occupancy bound. We will ensure the bound even for closed balls.

Neither the order-spread theorem nor the usual volumetric packing/density-to-spread estimate is claimed as new here.

## 3. Uniform s-Frostman law gives (2)

Normalize the compact support into a fixed bounded box, and suppose \(\mu(B(z,r))\le C_\mu r^s\) at every actual Euclidean center and radius. Since s>2, (1) of packet 91 gives polynomial uniform sphere/plane slab anticoncentration (or directly cover a fixed sphere or plane patch by O(r^-2) radius-r balls and let r tend to zero). In particular fixed planes and spheres have zero mass. Conditioning sequentially on earlier iid observations gives actual GP and distinct labels almost surely, on one event for the entire sequence.

At prefix m set \(r_m=m^{-1/s}\). Cover the bounded root box by the regular grid of side r_m. Every cube has μ-mass at most \(C'_\mu r_m^s=C'_\mu/m\), since it is contained in a real ball of radius a constant times that side. The number of relevant cubes is \(O_\mu(m^{3/s})\). Each cube's iid actual label count is binomial with bounded mean. For \(L_m=\lceil A\ln(2+m)\rceil\) with a sufficiently large fixed A, the standard binomial upper-tail estimate
\[
 \Pr\{n_Q\ge L_m\}\le (e C'_\mu/L_m)^{L_m}
\]
gives per-cube failure smaller than any fixed inverse power of m eventually. The union over the polynomially many cubes can therefore be made at most \(m^{-B}\) for any prescribed B by the same eventual argument (choose B>4). Thus with summably small failure probability every cube has at most L_m sampled labels.

Any actual ambient ball of radius r_m, even closed, intersects only O(1) of these regular grid cubes, by its coordinate projection extents. Hence its occupancy is at most \(K_m=C_0L_m=O_\mu(\ln m)\) simultaneously over all centers. For m sufficiently large K_m<m. The actual order-(K_m+1) spread in Theorem 4.1 above is at most \(C''_\mu m^{1/s}\), because the sample diameter is bounded by the containing box. Thus on this high-probability event the true Delaunay edges number at most
\(C_\mu m^{3/s}(\ln m)^2\).
The event failures are summable over m, so Borel–Cantelli gives the almost-sure eventual statement. For expectation, charge the unconditional quadratic upper \(m(m-1)/2\) on the failure event, of probability ≤m^-B; its contribution is negligible. This proves both parts of (2) without an independent sampling approximation of the actual graph. Its exponent α in (6) of 98 is at most 3/s.

Packet 98's exact leading-coefficient graph inverse now gives
\[
 h(\mu),h_{\rm iid}(\mu)\le\alpha-1\le 3/s-1
\]
on this uniform Frostman class. In particular no generic constant multiplier on the coefficient is needed. The simultaneous empirical assertion uses the actual prefix edge-birth argument plus threshold mesh and the slow-ratio block transfer therein, not an assertion merely at a fixed m or k.

## 4. Lower local dimension only, and tail removal

Assume now just \(\underline d_\mu(x)\ge s>2\) μ-a.e. Fix \(s'\) with \(2<s'<s\), and δ>0. There is a measurable set G of mass at least 1−δ and a positive cutoff t₀ such that for every x∈G and every \(0<t\le t_0\),
\[
 \mu(B(x,t))\le t^{s'} .
\]
Indeed for each point this follows eventually from the strict inequality between its lower local dimension and s'; take a sufficiently far member of the increasing measurable sets defined by common cutoff (test rational radii and monotone limits). Normalize the restricted law \(\mu_G=\mu|_G/\mu(G)\). It obeys a uniform s'-Frostman bound for **every** actual center z: if B(z,t) meets G, choose x in that intersection and include its G-mass in \(B(x,2t)\), use the displayed bound when \(2t\le t_0\), and enlarge the constant for larger radii. Thus \(\mu_G\) satisfies the preceding result with coefficient at most \(3/s'-1\). The remaining mass \(p=\mu(G^c)\le\delta\), if positive, has the universal sharp leading coefficient at most one (main 09-switch, thm:profile, with the compact law/sample extension from 88–89).

Fix \(0<\varepsilon<1\). For any μ-heavy ball of mass at least 1/R, either its mass in G is at least \((1-\varepsilon)/R\) or its mass outside G is at least \(\varepsilon/R\). Take the corresponding conditional nets at inverse thresholds \((1-p)R/(1-\varepsilon)\) and \(pR/\varepsilon\). Their union covers all queried balls. The resulting coefficient bound is
\[
 h(\mu)\le \frac{(1-p)(3/s'-1)}{1-\varepsilon}
              +\frac{p}{\varepsilon}.
\]
For iid labels on the same actual sequence use their two conditional subsequences and almost-sure frequency limits; take integer ceilings of the two threshold fractions as in 89, so every original heavy ball hits one component threshold, including ties and small k. Packet 98's simultaneous component prefix bound applies to the actual random good-subsequence prefix length, and the prior uniform sharp finite bound to the other block. Thus the identical coefficient inequality holds almost surely for h_iid. Take ε=√δ and δ↓0 along countably many choices of G, then take s'↑s along a countable sequence. All empirical conditions hold on their common probability-one event. This proves (1).

An optional precise intermediate corollary for arbitrary μ is obtained by letting p be its mass with lower local dimension below any specified s>2, using the same argument first on the complementary conditional law. Optimizing the splitting fraction for that two-component bound gives
\[
 h(\mu),h_{\rm iid}(\mu)\le
 [\sqrt{(1-p)(3/s-1)}+\sqrt p]^2
\]
(up to the trivial universal cap 1), with the usual endpoint interpretations. This does not replace the separate sharp full-dimensional mass-budget estimate and is not an assertion of an average-dimensional exact coefficient.

## Scope and provenance

Erickson's order-spread graph upper is genuine prior mathematics, as is the mono/multiscale spread order bound of main note 68 and the entropy order theorem of note 67. What is combined here is the **sharp coefficient-one transfer from genuine Bernoulli Delaunay density** in packet 98 plus elementary iid occupancy at the dimension-dependent mass scale, followed by conditional high-local-dimension truncation. No proof of the exact entropy-deficit conjecture, no near-linear expected graph guarantee from high Fourier dimension alone, and no solution of critical C2 is claimed. The dense-Delaunay regular-law construction 97 is consistent with (2), and the known sqrt-log strong-net hard lower remains compatible with every coefficient bound here.
