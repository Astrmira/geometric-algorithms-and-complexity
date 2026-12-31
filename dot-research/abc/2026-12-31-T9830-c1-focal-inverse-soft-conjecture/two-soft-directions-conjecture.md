# Discovery conjecture: two independent soft directions are necessary for a leading ball-net logarithm

**Status: conjecture, not a theorem and not an estimate inferred from validation.** This is a cross-dimensional geometric explanation, rather than a reformulation of a remaining local bound. It is compatible with the scenery-atomicity conjecture but has a different, differential mechanism. It may be false; a counterexample would be valuable.

Let M^m⊂R^d be a smooth regular embedded manifold, m≥2, and μ a fixed compactly supported probability absolutely continuous relative to its m-dimensional area. At x∈M consider all normalized nontrivial stationary actual sphere-power limits
\[
 F=a|X|^2-2b\cdot X+c,\quad a\ge0,\ a^2+|b|^2=1,
 \quad b-a x\perp T_xM.
\]
The parameter a=0 includes true sphere-at-infinity plane limits; c has no role in the Hessian. Let II_x be the vector-valued second fundamental form. The tangent Hessian at stationarity is 2[a g_x−(b−a x)·II_x], with g_x the induced metric. Define the **focal soft dimension**
\[
 q(x)=\max_{(a,b)\text{ as above}}\dim\ker\big(a g_x-(b-a x)\cdot II_x\big).
\]
This is coordinate independent, and the stationary normalized parameters form a compact set; the integer maximum exists.

**Two-soft-directions conjecture.** If q(x)≤1 for μ-almost every x, then the leading R ln R complexity of unrestricted ordinary Euclidean ball strong nets disappears: τ^μ(R)=o(Rln R) and the analogous eventual iid all-prefix/all-threshold coefficient is zero. More broadly, the leading coefficient is bounded by the ambient sharp universal coefficient (or any valid ambient universal coefficient if sharp unknown) times μ({q≥2}). This latter implication would follow from the first and a fixed measurable mass split, if the first extends to such area-law restrictions.

Why this is deep: the usual tangent-space dimension and smoothness are insufficient explanations; tiny ball traces near focal centers can be arbitrarily anisotropic and arise at even macroscopic radii. The conjecture says independent logarithmic hardness needs at least two simultaneously soft tangent directions of a physical contact, not merely a flat derivative of arbitrary high order in one direction. It is a geometric principle across dimensions and area laws, with unrestricted centers, radii and sample-selected queries. For 2D surfaces in R³ it says **every nonumbilic smooth area law** has zero leading log, even if a positive-area ridge set is infinitely flat and non-open. Indeed at every nonumbilic point q≤1 by the distinct principal curvatures. For smooth hypersurfaces of higher dimension with distinct principal curvatures it gives the same conclusion. It also points to a spectrum-based distinction for higher codimension, without assuming a common normal or separable parameter chart.

Evidence is not required for posing it, but the relation to established independent mechanisms is clear:
- 113 shows ridge-free smooth nonumbilic surface charts have h=0 by actual transverse valley ODEs, not just tangent approximation.
- 114 shows even exact channel (locally identically Dupin) soft directions, including zero curvature, contribute h=0. The exact circle/line curvature-sphere pencil and disconjugate valley preserve one transverse restoring force.
- 115 isolates a genuinely infinitely-flat singular focal parameter set as the only unresolved positive mass under the 2D differential conditions. The conjecture predicts even such singular non-open **one-direction** freezing is not enough.
- The zero-dimensional hard law on a fixed smooth cylinder curve (78) is not a counterexample: it is singular relative to 2D area and the manifold dimension in its own curve interpretation is one. Similarly the analytic-cylinder area law exhibiting R ln ln R at certain scales is compatible with little-o(R ln R), not with a uniform O(R) assertion.

The most consequential falsification would be one fixed smooth manifold area-density law with q≤1 almost everywhere but positive leading log, preferably on a nonumbilic C∞ surface with singular ridge mass in R³. This would show that a single infinitely flat contact direction plus one or more genuinely restoring directions can synthesize all the logarithmic set-cover entropy, and would force a different notion of contact complexity. A high-dimensional counterexample with simple principal curvatures would also be informative: it would reveal interaction across hard range families not captured by stationary Hessian nullity. Conversely, proving the conjecture would separate true logarithmic geometric hardness from ordinary smooth diffuse geometry much more generally than the existing analytic/channel subclasses.

No rate stronger than little-o is proposed for arbitrary densities: mixtures can put very small masses on exceptionally hard stocks at arbitrarily disparate scales. Nor does the conjecture assert that q≥2 implies hardness; sphere/plane patches are standard counterexamples to such an equivalence.
