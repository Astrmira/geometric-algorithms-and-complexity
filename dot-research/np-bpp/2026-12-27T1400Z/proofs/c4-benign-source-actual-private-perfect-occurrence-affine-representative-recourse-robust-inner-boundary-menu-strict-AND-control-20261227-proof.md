# Perfect private source components: robust affine representative recourse and a strict two-boundary limitation

2026-12-27, C4. Concise extension to actual source fixed-bad boundary 2SAT menus. This is a verified INNER response acquisition, analogous to affine matching recourse, not a universal affine policy or arbitrary private solver.

## 1. Exact occurrence LP after a binary boundary profile

For a proper OR3 (or its pinned OR1/OR2 residual) private component, use the actual representative conflict graph G with clause cliques and opposite-sign same-variable edges. Suppose G is mechanically verified perfect. Every triangle of G lies within a single actual clause: two clause edges in a triangle force all three vertices in one clause; one clause edge joins distinct variables so its other two edges cannot both be variable conflicts with a single vertex; three variable edges in a complete bipartite sign class cannot triangle. Thus cliques have size at most three and maximal clique inequalities are actual clause inequalities and opposite-sign pair inequalities (plus any singleton needed). They are explicitly polynomially many for this bounded-occurrence graph.

By the standard perfect graph stable-set polytope characterization, STAB(G) is exactly nonnegative occurrence weights x_o, all clique sums<=1. Given an actual binary boundary profile b, additionally require for every occurrence o of a boundary variable

        x_o <= its literal truth b_v or 1-b_v,

and every private source clause r

        sum_{o in r} x_o=1.

Boundary forbidden occurrences x_o=0 are faces of STAB by nonnegativity; boundary true upper bounds 1 are already valid. Clause equalities are saturation faces of valid clique inequalities. Hence the resulting polytope is an intersection of faces, a face of the integral stable-set polytope if nonempty, and has an integer point. That stable set chooses one genuinely true representative per private clause, respects all boundary bits and never opposite signs of any interior variable. It backfills actual private SAT. Conversely an actual private satisfying assignment supplies such occurrence weights. Therefore for every BINARY boundary profile this LP is an exact feasibility oracle. The corresponding arbitrary-pin perfect MWIS backfill remains polynomial by hereditary perfectness (false/satisfied occurrence removals induce subgraphs). Perfect graph polytope/MWIS references as in the earlier source occurrence proof.

## 2. Robust affine policy over a chosen actual boundary domain

Use a compact nonempty rational polyhedral candidate domain P in boundary phase coordinates (e.g. an actual box, an order polytope, or the standard linear relaxation of chosen binary 2CNF conditions). Actual physical boundary readouts may be the phase variables themselves or affine signed literals/fixed constants. It is enough that allowed binary phase assignments give binary physical boundary values and lie in P; P need not be integral for this sufficient test.

Seek one affine representative weight x_o(b)=alpha_o+beta_o·b for each actual occurrence over P. Require simultaneously for ALL b in P:
- nonnegativity and actual clique upper bounds;
- every private row clique sum exactly one;
- each boundary occurrence upper bound by its actual physical literal truth.

These are polynomially many affine robust inequalities. If P={b:M b<=d}, a condition c0+c^T b<=0 on all P is equivalently existence of lambda>=0 with M^T lambda=c, d^T lambda+c0<=0, by exact LP duality (P nonempty compact); equality uses both signs. Hence unknown alpha,beta and these dual multipliers form one rational LP of polynomial size in actual incidence, domain representation and coefficient bits. For a box one can also robustly bound by coefficient absolute/positive parts. This is mechanical actual policy acquisition, not enumerating exponentially many binary profiles or assuming a policy from a hidden target.

If the policy is feasible, EVERY allowed actual binary phase/boundary profile has a feasible private occurrence LP, hence a true private satisfying backfill by §1. It thereby certifies an INNER private response menu on ALL these profiles. If the domain's allowed binary phase patterns are expressible by 2CNF, combine with all fixed-B active OR2 clauses and solve actual global 2SAT, then exact component backfill; only positive existence is implied for a chosen inner chart. A failed affine-policy LP is NOT proof that some profile is impossible and NOT source NO. One may subdivide by a few actual anchor variables, acquire a policy in each cell, and verify each covered profile regime. No universal small anchor count or affine policy follows from perfectness alone.

## 3. Strict actual residual control: every profile feasible but no affine representative policy

Consider proper pinned residual source

        (not u OR b_1),    (not u OR b_2),
        (u OR not b_1 OR not b_2).

The private variable is u, boundary b_1,b_2. These actual OR1/OR2/OR3 residual lengths are allowed after real pins (this control is not a separate untouched exact-five inventory). The formula is equivalent to u=b_1 AND b_2, so every boundary cube profile has an exact private backfill.

Its actual occurrence graph is perfect. Name vertices a=not u,b=b_1 in row1; c=not u,d=b_2 in row2; e=u,f=not b_1,g=not b_2 in row3. Edges are row edges ab,cd and triangle efg, plus opposite-sign ea,ec,bf,dg. This is the triangle efg with induced C4 e-a-b-f-e glued along clique edge ef, and induced C4 e-c-d-g-e glued along clique edge eg. Each piece perfect and clique-sums preserve perfection (on any induced subgraph color both pieces optimally with the maximum clique count, align distinct colors at their common clique). Thus §1 exact LP applies.

Write x_e for representative weight of u in row3. Opposite-sign edges give x_e<=1-x_a=x_b<=b_1 and x_e<=1-x_c=x_d<=b_2. At (b_1,b_2)=(1,1), weights x_f,x_g=0 by their false boundary literals, so row3 requires x_e=1. If either b_i=0, x_e=0. Thus any feasible representative policy on the full cube must give x_e equal to Boolean AND at the four vertices. No affine function can take those four values (0 at 00,10,01 forces all coefficients zero, then cannot be1 at11). Therefore the robust affine LP is infeasible although EVERY actual boundary profile is privately realizable and the private graph is perfect.

One anchor split, b_1=0 versus b_1=1, suffices for piecewise affine policy. On b_1=0 choose not u in both first rows and not b_1 in third (u=0). On b_1=1 choose b_1 in first row, and choose not u / b_2 in second with weights 1-b_2,b_2, and not b_2 / u in third with weights 1-b_2,b_2 (u=b_2 at binary endpoints). Each affine policy satisfies all actual clique/row/boundary inequalities throughout its one-dimensional box cell by linearity from its endpoints. This strict control explains the need for measured policy/anchor success; exact component feasibility and perfectness do not imply universal affine recourse.

No new raw numerical test, no generic small phase or anchor parameter. Prior source proof: c4-benign-source-actual-exact5-literal-occurrence-conflict-odd-hole-run-characterization-no-long-odd-antiholes-perfect-MWIS-paid-owner-deletion-20261227-proof.md and c4-benign-source-actual-fixed-bad-boundary-protector-chart-acquisition-rank-overlap-private-bijunctive-menus-global-2SAT-paid-correction-20261227-proof.md.
