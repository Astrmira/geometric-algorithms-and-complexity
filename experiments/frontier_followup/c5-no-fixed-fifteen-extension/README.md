# No sixteen-point extension of the canonical sharp fifteen-point sample

Let P be exactly the fifteen integer sites of notes/39 §7 (the repository's original sharp witness). For **every** new point q outside P, some four old points together with q contain no full three-point bounded open-ball trace of P∪{q}. Thus every extension has τ₃≤11. In particular, this specific sharp fifteen-point sample cannot produce H₁₆=12 by adding a point anywhere. The same universal-over-q conclusion holds for all old configurations in some open neighborhood of P. This strengthens the earlier five clone neighborhoods, but does **not** settle H₁₆ globally.

## 1. A finite exact extension criterion

For an old pair S, set ε_i=+1 on S and −1 otherwise. Write g_(b,c)(x)=b·x+c−||x||². The closed parameter polyhedron for old pair S is
```
C_S = {(b,c) : ε_i g_(b,c)(p_i) ≥ 0 for all old points p_i}.
```
Its lineality is zero: the old lifted constraint normals (p_i,1) span R⁴. Hence if nonempty it is the convex hull of its vertices plus the pointed recession cone. A vertex has four independent active old point constraints, and its sphere is the corresponding unique four-point sphere. A nonzero extreme ray has three independent active constraints and is the corresponding oriented plane through three old points. These are precisely the candidate templates enumerated below; ties on the four sphere contacts are symmetrically retained. A closed cone ray is a linear function ℓ(x)=b·x+c, with no squared-norm term. Inactive signs give the exact feasibility test for each template.

A candidate vertex supplies a strict old-pair sphere by a sufficiently small affine perturbation assigning +1 or −1 to the four boundary sites according to their pair membership. Four-contact sites are affinely independent. Thus a pair restriction has strict points whenever its closed parameter polyhedron has any vertex. Such strict points really are positive-radius bounded balls, since they contain two prescribed distinct old points. For a new point q, the exact criterion for S∪{q} to be a full trace is that there is at least one vertex with g(q)>0 or at least one recession ray with ℓ(q)>0, with the pair polyhedron nonempty. Necessity uses the vertex/ray decomposition in parameter space and the fact that the vertices' weights sum to one for the common −||q||² term. Sufficiency uses a convex combination with a strict old-pair point in the vertex case, or adding a large multiple to one such point in the ray case. These are witnesses in the space of true spheres, not arbitrary four-dimensional halfspaces regarded as balls.

Exactly the same argument gives an old triple test by enumerating all four-point vertices and keeping all allowed choices of boundary ties. A recession direction by itself cannot create a new old triple missing from the nonempty pointed polyhedron's vertex list.

## 2. Exact exhaustive proof for this P

The solver enumerates 1,198 compatible pair sphere templates, counted with their pair labels, across 82 old pairs; and 134 compatible pair rays across 17 pairs. It verifies no affine four-point degeneracy and no fifth site on any generated sphere. The old sample has exactly 178 triples, yielding 198 independent old four-sets.

For every q outside the cube ([-55,55]^3), use the four-set F=(1,11,13,14), with the book's zero-based indices. None of its six pairs has a recession ray; every vertex ball for those pairs is strictly inside the cube. This is checked using the exact integer square-root bound, not a sampled bounding radius. Old three-point traces in F are absent by the independent four-set test.

Inside the cube the replay bisection checks the following finite covering proposition: in each terminal closed dyadic box there is one of the 198 four-sets for which all the candidate pair sphere polynomials and plane directions are **strictly negative everywhere in that box**. Each check is elementary exact mathematics. For a ball polynomial b·x+c−d||x||² with integer d>0, maximize each of its three concave summands over [l_i/D,h_i/D]; the maximizing coordinate is b_i/(2d) clipped to the interval. Multiplication by the positive factor 4dD² yields integers at either clipped endpoint and at the interior vertex, where the contribution is b_i²D². A plane maximum uses the sign-selected endpoints and the single common denominator D. The tree subdivides cyclically by x,y,z; its output records every level, and the checker rejects if any box is left unresolved. Finite valid terminals cover the entire root cube, including inter-box boundaries. No approximate search is used by the replay. It verifies 950 strict terminal boxes, 38 distinct four-set choices inside the cube, maximum depth 26, and zero unresolved boxes.

For any q, the chosen F already contains no old triple trace even after adding q (restriction could only make a trace on a smaller sample easier). Each triple containing q would require one of the forbidden old pairs in F, blocked by the exact criterion. Thus F∪{q} has no exact triple. If a ball missing its complement contains more than three points, first tighten to strict inequalities, perturb the center generically, and shrink to its three nearest sites. That gives an exact triple in F∪{q}, a contradiction. The complement of this set is a true strong net of size 11.

## 3. Robustness and scope

The old-plane and sphere nondegeneracies persist in a neighborhood. Consequently the pair vertices, ray templates and original triple roster retain their same combinatorial labels, with geometry varying continuously (affine interpolation at four contacts and cross products at three contacts). The exterior witness has a strict enclosing-cube margin. Each finite leaf witness has a strict bound by construction. By continuity and a finite intersection of open neighborhoods, all those witnesses remain valid simultaneously for every distinct q in their boxes and in the common exterior. This proves open stability of the full obstruction, without needing a numerical radius. It rules out only extensions of this sample and nearby samples; other configurations of the original fifteen old sites might still extend to a global sharp sixteen-point example.

Replay, standard library only:
```
python -B check.py
```
