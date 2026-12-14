# Planar mixed links of exact triples

Take a finite set of distinct sites in Euclidean three-space. Let G contain the exact two-site traces of bounded open balls and H its complement. Fix a site i. On the remaining sites draw the graph L(i) with an edge xy exactly when

* {i,x,y} is a full exact triple trace;
* xy is in G.

**L(i) is planar.** This is not restricted to triples with all three pairs in G: a path triple contributes at both endpoints. The claim needs neither minimum-net size nor general position.

## Boundary interpolation and proof

Write the score of a witness as f(p) = 2c·p + b − ||p||², positive inside the ball and negative outside after shrinking the radius slightly to clear ties. Given witnesses for {i,x,y} and {x,y}, interpolate the two scores until the value at i vanishes. All other sites keep their strict signs; the resulting quadratic is still a ball score, of positive squared radius since it is positive at x. Conversely any such boundary witness yields both traces by tiny opposite changes to b. Thus the opposite-pair condition is exact for this argument.

For each pair of disjoint edges xy,uv of L(i), subtract their boundary scores. The difference is an affine functional vanishing at i, strictly positive at x,y and strictly negative at u,v. After translation by i this is a strict homogeneous separation. All these finitely many strict separations survive a small generic perturbation of the sites: keep the linear parts and translate the functions to vanish at the perturbed i. We do not require the perturbed instance to have exactly G or the original trace family.

Draw the perturbed sites other than i by unit directions from i on the sphere. Join linked directions by their shorter great-circle arc. The directions are distinct and non-antipodal, and no three share a great circle by genericity. Each arc lies in the positive cone of its endpoints, so disjoint edges occupy opposite open hemispheres for their separating functional. Incident arcs only meet at their common endpoint since the supporting great circles are distinct and arcs have length less than π. No interior of an arc contains another vertex. Stereographic projection from a point off the drawing gives a plane embedding.

## Consequences usable on a partial induced roster

For a sixteen-site C5 instance with minimum strong net 12 at threshold three, every triple with two common H neighbors is an exact trace, by the five-site argument in [the five-site guard](../c5-h55-five-site-guard/README.md). Thus at i mark every G pair xy for which N_H(i) ∩ N_H(x) ∩ N_H(y) contains at least two sites. More generally any proved exact triples can be used, not just this rule. This subgraph of L(i) must be planar; no claim that arbitrary G triangles are traces is needed. Missing witnesses elsewhere cannot repair an existing nonplanar subgraph.

Every full exact triple is G-connected. Hence vertices in N_H(i) form an independent set in L(i). Each such vertex j has as neighbors precisely the sites completing the missing pair ij: any such x has ix and jx in G. There are at most three by the [completion lemma](../c5-completion-flips/README.md). On the ordinary G neighbors of i alone, add all pair edges between marked completions of each missing ij, even if the pair itself lies in H. This augmented graph must still be planar: delete the independent degree-at-most-three stars and join their neighbors around thin disjoint regular neighborhoods of those stars, suppressing parallel copies. This is the planar Y–Δ operation, not a claim that each added edge is a trace.

As an additional count, let a be the number of exact triples inducing a G triangle and b the number inducing a path. Then ∑ᵢ |E(L(i))| = 3a+2b. In particular for n≥4 this is at most n(3n−9); on each link Euler's bound may instead be applied to any subset with at least three sites. The obstruction is geometric; planarity alone does not suffice for realization.
