# A4 further topology of shallow cap subset regions: exact min-tie deformation retraction

This strengthens the no-hole theorem in the companion \`A4-convex-boundary-cap-shadow-Euler-nohole.md\`, which uses the region \(\mathcal R_J\) formed by closures of all full-dimensional true \(L\)-set cells on \(S^2\) that contain a specified label subset \(J\). The new result gives an explicit geometric deformation retraction to the **minimum-tie part of the normal fan of the subset itself**, and an exact local component count for any pair of actual extreme vertices, even in a stock with other interior sites.

The result does not assert that every possible \(s\)-subset is connected, and it is not a complete cardinality bound for arbitrary interior supports.

## 1. Explicit strong deformation retraction

Let \(P\) be a finite generic 3D bank of \(n\) points, \(2\le|J|\le L<n/2\), and assume that all members of \(J\) are vertices of \(\operatorname{conv}P\). Other labels of \(P\) need not be hull vertices. Define
\[
 \mathcal M_J=\{u\in S^2:\ \min_{p\in J} p\cdot u
                       \text{ is attained by at least two labels}\}
\]
and \(\mathcal Z_J=\mathcal R_J\cap\mathcal M_J\). Then:
\[
 \boxed{\mathcal R_J\text{ strongly deformation retracts onto }\mathcal Z_J.}
\tag{1}
\]
If \(\mathcal R_J=\varnothing\) the assertion is empty; otherwise \(\mathcal Z_J\ne\varnothing\).

For every hull label \(p\in J\), choose once and for all a unit support direction \(v_p\) uniquely maximizing that label over the entire bank. Take \(u\in\mathcal R_J\) where \(p\) is the unique minimum among \(J\), and define
\[
 d_j(u)=(j-p)\cdot u>0,\quad d_j(v_p)<0 \quad(j\in J\setminus\{p\}).
\]
On the unnormalized segment joining \(u\) and \(v_p\), let
\[
 T(u)=\min_{j\in J\setminus\{p\}}
          {d_j(u)\over d_j(u)-d_j(v_p)}\in(0,1).
\]
At \(t=T(u)\) the label \(p\) first ties another member of \(J\) at the minimum; until then, it remains strictly below every other member of \(J\). Define the homotopy
\[
 H(u,\lambda)=
 \frac{(1-\lambda T(u))u+\lambda T(u)v_p}
      {\|(1-\lambda T(u))u+\lambda T(u)v_p\|},
 \qquad 0\le\lambda\le1,
\tag{2}
\]
and for a direction already in \(\mathcal Z_J\), let \(H(u,\lambda)=u\).

### Why all motion remains in the true cap region, not just a tied rank relaxation

First take a generic direction \(u\) in a genuine full-dimensional \(L\)-set cell containing \(J\). Let \(p\) be the lowest member of \(J\) in this direction. There are at least \(n-L\) labels strictly below \(p\) at \(u\), none belonging to \(J\). Every one of these labels stays strictly below \(p\) at all points of the segment toward \(v_p\), because \(v_p\) strictly exposes \(p\). Up to the first tie time, every member of \(J\) is still at least as high as \(p\). Therefore those at least \(n-L\) outsiders remain strictly below **every** member of \(J\). At every time up to and including the endpoint a sufficiently nearby generic direction preserving these strict inequalities has all of \(J\) among the first \(L\). Thus the exact direction is in the closed true occurrence region \(\mathcal R_J\). This includes intermediate ties with outsiders, and the final minimum tie.

If \(u\) is a nongeneric point of \(\mathcal R_J\) but has a unique minimum label \(p\) inside \(J\), approximate \(u\) by directions from full-dimensional cells containing \(J\); for sufficiently close approximants the lowest label is still \(p\). The finite minimum of the continuous stopping-time quotients \(T\) varies continuously within this unique-minimum region. Taking limits of (2) proves the same claim for \(u\), since \(\mathcal R_J\) is closed.

The denominator in (2) never vanishes: the only way a nontrivial positive combination of the two unit directions vanishes is \(u=-v_p\), where \(p\) would be uniquely last and so cannot be among the top \(L<n\). Finally, at a boundary between unique minimum regions, some \(d_j(u)\to0\) while its corresponding \(d_j(v_p)<0\) stays fixed. Even if the minimizing label changes along a sequence, the finite set of candidate support directions assures that the stopping time tends to zero. Thus (2) tends to \(u\) uniformly in \(\lambda\) at each such transition. It is continuous throughout its domain, begins at the identity, fixes \(\mathcal Z_J\) pointwise, and ends inside \(\mathcal Z_J\). This proves the strong deformation retraction.

## 2. Local consequence for an extreme pair: exact component count

For a pair \(J=\{p,q\}\) of actual hull vertices, the minimum-tie locus is the great circle of normals to the line \(pq\). On this circle both labels have equal projection. A direction belongs to \(\mathcal Z_J\) if and only if at most \(L-2\) other sites are strictly above their tied projection. At a third-site tie exactly \(L-2\) strict upper labels still allow the chosen pair to occupy the two remaining slots; the local affinely independent triple can be perturbed to select that pair. Conversely \(L-1\) or more strict upper labels make simultaneous inclusion impossible.

As the direction rotates once around the great circle, the upper count changes by one at each other-site crossing. General position makes these crossings distinct (no-four-coplanar), and their opposite-direction counts add to \(n-2\) away from ties. The shallow-count set is therefore a finite union of disjoint closed intervals. There are no isolated shallow points, because a third-site crossing has one side with its strict upper count and the other with count one greater. The entire circle cannot be shallow since \(n>2L\). Each interval has exactly two endpoints at crossings between \(L-2\) and \(L-1\).

A triangle \(\{p,q,w\}\) whose shallow oriented plane has \(L-2\) sites above gives exactly one such endpoint in the whole rotation: its opposite oriented plane has \(n-3-(L-2)=n-L-1>L-2\). Hence with \(t_{pq}\) defined as in the manuscript \`17-depth.tex\` at level \(L-2\), namely half the number of such qualifying triangles incident to the pair, the interval count is exactly \(t_{pq}\). By (1):
\[
 \boxed{b_0(\mathcal R_{\{p,q\}})=t_{pq},\qquad
       \mathcal R_{\{p,q\}}\ne\varnothing\Longleftrightarrow t_{pq}>0.}
\tag{3}
\]
All positive components are contractible, and every component has precisely one shallow interval in its retract. This is a **local** realization of the plane-depth rotation multiplicities for hull pairs even when other sites are interior. When all sites are in convex position, summing (3) gives \(\sum_{p<q} b_0=3e_{L-2}/2\), agreeing with the pair Euler identity in the other proof and explaining its component interpretation.

## 3. Higher subsets retract to finite forest subgraphs

For \(|J|\ge3\), the locus \(\mathcal M_J\) is the spherical one-skeleton of the minimum-support normal fan of the convex hull of \(J\): arcs where two labels tie at the minimum and vertices where at least three tie. If \(|J|=3\) it is the familiar three-arc graph connecting the two antipodal normal directions to the triangle. For \(|J|\ge4\), the hull is full-dimensional by general position, and the locus is the graph dual to its polytope facets/edges on the sphere.

The intersection \(\mathcal Z_J\) is a finite graph subcomplex after subdividing arcs at the finitely many projection-comparison events; it can include isolated vertices. The earlier all-hull no-hole theorem gives \(H_1(\mathcal R_J;\mathbb Q)=0\). By (1), \(H_1(\mathcal Z_J;\mathbb Q)=0\) as well. A finite graph with zero first homology is a forest. Thus every nonempty actual cap-region component retracts onto a tree (one point allowed). Since a tree is contractible, each original component is itself contractible.

This supplies a precise geometric representative for every counted Euler component in the higher-subset shadow bound. In particular it allows separate counting of component intervals along lowest-pair arcs and their genuine minimum-triple attachment vertices, rather than only a global alternating sum. It does not assert every component contains a minimum-triple direction: an entire interval can lie strictly inside a lowest-pair arc. The remaining arbitrary interior-site shadow problem and the exact weighted convex-boundary K5 gap beyond the current algebraic bound are not settled by this retraction alone.

## 4. Independent exact controls

The companion standalone replay independently constructs the full \(L\)-set normal-cell graph by BigInt orientation predicates. At each full cell it sums its incident outward oriented triple normals, then adds a verified generic small integer perturbation to get a strict exposing direction with the given \(L\)-label set. For each actual hull vertex it likewise sums its incident outward hull normals and checks its support direction strictly exposes it. Genericity and strict exposure are verified literally, not assumed from floating coordinates.

For every all-hull \(J\) of sizes two through four in the tested true cells, the script computes the first tie time as an exact positive rational quotient and checks both midpoint and endpoint, proving all previously lower outsiders stay strictly below all members of \(J\), and that at the endpoint the minimum has an exact tie. It also separately counts connected components in the true pair-cell adjacency graph and compares them with the actual oriented-triple threshold rotation counts (3).

There are 102 actual rational geometry/L-set banks, 5,766 full cells, 705,840 orientation signs, 16,300 strict hull exposure inequalities, 47,539 true subset retraction moves, 3,009,340 exact lower-outsider/projection checks, 47,539 literal endpoint ties, and 4,707 all-hull pair component counts against 10,542 oriented threshold endpoints. The analytic proof covers all subset sizes and the entire continuous spherical regions; the finite replay independently verifies its geometric mechanism.
