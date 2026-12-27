# Feige native compiler: linear graphic projection loss and orientation cohomology obstruction

Frozen 2026-12-27. Pure actual compiler geometry and finite matroid/linear algebra. This is a strict obstruction to the particular low-dimensional graphic-gradient/cohomology orientation route on rank-light compiler lifts; it is not a lower bound for original SAT or general highgirth native solving.

Base chart and physical pins:
 root-b2-native-feige-triple-deficit-compiler-exact-base-GF2-real-chart-zero-pin-gradient-raw-ranklight-source-reconstruction-NAV-20261227-proof.md
C4 orientation theorem:
 c4-benign-native-actual-directed-ternary-row-arc-no-owner-successor-DSU-exact-cohomology-rank-orientation-graphic-recognition-20261227-proof.md
C4 confirms that for every row orientation the entire gradient subspace W of the raw real homogeneous kernel K has codimension d_arc, and intersecting W with actual material-coordinate zero restrictions is exactly graph edge contraction on its quotient potential graph. We use that theorem, not a claimed arbitrary linear pin preservation.

## 1. Actual pinned compiler normal configuration

Use the actual native Feige triple-deficit base with n original source variables and m=5n/3 original clauses (ignore fresh connector variables and rows in the obstruction count). Parent bridge may connect components by additional fresh-positive connector clauses; these remain permissible. The actual exact-valid zero pins from the base chart theorem give a real tangent normal space with the following independent subspaces:
- source normals S_v, one independent axis per source variable, representing its a/b complementary occurrence bits with signs;
- for each actual source clause c, three H_{c,i} head normals, i=1,2,3, with H1+H2+H3=0, spanning an independent rank-two plane. Each pair is independent and all clause planes are in direct sum with the source axes and each other;
- each selector's l_i normal L_i=-H_{c,i} +/- S_v where v is that source occurrence's variable. (Exact sign depends on whether its neg bit is a or b.) Thus {H_{c,i}, S_v, L_i} is a genuine rank-two three-column circuit.

These are actual material-coordinate normals of the compiler's real affine chart after the exact-valid zero/t/private pins, not freely imposed source graph edges. Private zero phases and deficit phases provide additional independent axes but do not affect this subset. For the original variable/clauses subset, each variable occurs in exactly five original clauses, all proper. Connector incidences do not enter the following counts.

## 2. Graphic projection theorem, quantitative

**Theorem.** Let pi be any real linear quotient of the whole pinned actual normal space with kernel rank r. If the projected normal configuration is graphic (in particular if the projected normals are signed/scaled oriented graph edge gradients), then
         r >= (m-n+1)/8.
This is a lower bound even allowing zero columns, parallel aliases and their deletion/identification in a dictionary. To make edge counting precise, a graphic representation of the nonzero simple dictionary can be extended by parallel edge copies for separately indexed actual original column normals that project to parallel directions, and loops for zero projections. A graphic column matroid is enough; signed-unit magnitudes are not needed.

Proof. Classify original clauses as bad for any of:
(i) an incident source normal S_v is killed by pi;
(ii) its head plane loses rank under pi;
(iii) neither (i) nor (ii), but some incident pair pi(H_i),pi(S_v) becomes dependent.

There are at most r killed original source axes, by independence and rank of the kernel, hence at most 5r original clauses of type (i). Each type-(ii) clause plane contains a nonzero vector in ker pi; choosing one per such original clause gives independent vectors by the direct-sum clause planes. Thus at most r clauses of type (ii), counting only those not already bad if desired. For a type-(iii) clause choose one dependent incident pair. Both vectors have nonzero images, so there is a relation alpha H_i + beta S_v in ker pi with alpha,beta nonzero. For distinct original clauses the chosen relation has a nonzero component in its own private clause plane and none in the others; these relations are independent even when source variable axes overlap. Hence at most r type-(iii) clauses. In total m_good>=m-7r clauses are good.

Consider a graphic representation of the projected actual columns. Every good clause's three H columns are a rank-two 3-circuit, hence their graph edges form a triangle on three distinct vertices. Every one of that good clause's three selector triples is also a 3-circuit: its H and S images are independent and its L has nonzero coefficients of both. Thus for each of the three H edges, the graph edge representing its actual corresponding source variable S_v shares at least one endpoint with that H edge (two edges of a graph triangle meet). Consequently at least TWO distinct vertices of the good clause's H triangle are endpoints of original-source edge representatives; a single vertex cannot meet all three triangle edges. Select one of the three actual H edges joining two such vertices, which always exists inside a triangle. The choice may depend on this putative representation; it is only used in a contradiction argument.

Include in a graph subgraph every nonzero projected original source edge, separately indexed by its original variable (allow parallel copies), plus one such selected H edge for each good original clause (separately indexed by clause, even if its projection coincides with another column). If z original source axes were killed, this subgraph has n-z+m_good edges but all of its endpoints lie among the endpoints of the n-z source edges, at most 2(n-z) actual graph vertices.

In the ORIGINAL preprojection normal space this selected set of n-z source normals and one H normal per good clause is independent: the source axes are independent and each selected H lies in a distinct clause plane independent of them. Consequently rank after projection is at least
         n-z + m_good - r.
In a graphic graph on at most 2(n-z) incident vertices with at least one nonloop edge, rank is at most 2(n-z)-1; parallel copies do not increase rank. Thus
         m_good <= n-z+r-1 <= n+r-1.
If all source axes were killed, r>=n and the desired bound already holds (m=5n/3). If a good clause exists, its H edges are nonloop and some source axes survive; if no good clause exists, m<=7r is itself sufficient. In the remaining case the subgraph contains nonzero source edges, so the rank upper bound applies. Combining m-7r<=m_good<=n+r-1 gives
         8r >= m-n+1.
In particular with m=5n/3, r>=n/12+1/8 (round to an integer). This proves the theorem even for source formulas with no high source girth or arbitrary signs.

This lower bound derives from the compiler's actual three-selector circuits sharing source variables and its redundant original clause count. No source hardness assumption, hidden target, graph counting on a chosen favorable orientation, or random fixture is used. Even r=0 is impossible on this exact-valid pinned base chart. A graphic representation of the full unpinned base chart would remain graphic after imposing actual coordinate-zero tangent pins (graph edge contractions); hence that unpinned chart cannot be graphic either.

## 3. Apply to all native row orientations on a rank-light lift

Let an actual typed per-incidence lift of the cubic base (including type-preserving switches) have full real homogeneous kernel K, and K0 the repeated base real homogeneous kernel. K0 has dimension d0=56M by the base derivation. Write e=dim K-d0 >=0 for the actual extra real dimension. No universal small e is inferred from random lifts. If the extra GF2 dimension is r_2 on that lift, then e<=r_2 by the equality of base real/GF2 dimensions and rank_R>=rank_GF2 for actual integer incidence; in particular rank-safe GF2 implies rank-safe real.

For ANY cyclic orientation of every physical ternary row, use the C4 exact orientation theorem: its actual gradient subspace W subset K has
       codim_K W = d_arc,
and restriction of the actual material normal dictionary to W is graph-edge gradients on a quotient potential graph. The theorem describes the entire such W; hence enforcing zero tangent readouts of any actual material edges corresponds precisely to contracting those graph edges and remains graphic. Zero readouts (loops) require no new contraction.

If e=0, K=K0. Impose the actual exact-valid t/zero/slot pins of Section 1 on K (homogeneous coordinate zeros in its tangent), yielding the repeated pinned chart K1. Intersect W with those same coordinate-zero conditions, giving W1. This contracts actual graph material edges and retains graphic projected dictionary. Its codimension in K1 is at most d_arc (intersecting subspaces cannot increase the original codimension). By the pinned base theorem d_arc >= (m-n+1)/8. This holds for EVERY physical row orientation, not merely a discovered candidate.

For general rank-light e, first reduce to fiberconstant by a graphic-preserving stronger set of actual pins. The annihilator of K0 in K* is exactly spanned by the actual pair-difference normals p_u-p_v for materials in the same base fiber: their common zero space in K is the repeated base kernel K0 by definition of the typed lift. Choose e such actual difference vectors forming a basis (existence for this proof; the algorithm is not given their deck labels). On W, set BOTH participating actual material readouts p_u,p_v to zero for each of these e pairs. This costs at most 2e further independent linear equations. Importantly these are individual actual material coordinate pins, so they contract graph edges and preserve the gradient representation; we are not assuming directly imposing arbitrary differences of graph gradients would be graphic-preserving. Call the resulting subspace W' subset W. Since all basis differences vanish on W', W' subset K0. Its dimension obeys
       dim W' >= dim K - d_arc - 2e.
Since dim K0=dim K-e, its codimension in K0 is at most d_arc+e.

Now identify K0 with the repeated full real base tangent. Intersect W' with all the actual exact-valid material pins used to form the pinned base tangent K1; denote W''. These are again actual material-readout zero tangent equations, and the graph representation is preserved by contraction. We have
       codim_{K1} W'' <= codim_{K0} W' <= d_arc+e.
The material dictionary restricted to W'' is graphic. Because W'' is within K0, the repeated actual materials are copies of the same base readouts; restrict to representatives of the S/H/L original-source columns. This is exactly a graphical quotient of the pinned base chart as in Section 2. Apply the theorem with quotient loss codim_{K1} W'', obtaining
       d_arc + e >= (m-n+1)/8.
Equivalently d_arc >= (m-n+1)/8 - e. For a rank-safe lift this is linear in original source n; for e=o(n) it remains linear. If e is large, the bound may be vacuous. The additional artificial zero pins on graph-edge readouts are only a proof device for this codimension bound and are not asserted safe pins for any exact target.

This quantitative transfer addresses a subtle obstruction: restricting a graphic normal dictionary by arbitrary within-fiber equality of different graph edge gradients need not in itself be an ordinary graphic graph contraction. We instead annihilate both actual involved edges for an actual basis of e differences, paying at most 2e and preserving graphicity. We then contract the genuine material-coordinate zero pins of the base proof. The extra loss accounting is explicit and does not assume arbitrary quotient of a graphic matroid is graphic.

## 4. Reduction/algorithm scope

For the stated actual Feige compiler, m=5n/3, so the obstruction is (m-n+1)/8>=n/12. If the lift has polynomial blowup N=poly(n) and measured e=o(n), no choice of physical row orientations can make this full real cohomology rank d_arc polylogarithmic. This is a structural failure of an algorithm whose required sufficient condition is low d_arc on the FULL raw kernel; it does not preclude a solver exploiting the structure of high-rank labels, optimizing a smaller source-specific subchart, or using a different nonlinear method. The original source can be exact YES, so nongraphic/large orientation rank is not a certificate of original NO.

The parent randomized gap-retaining lift proof does not automatically establish rank safety or low e after its repairs. Our conclusion is explicitly conditional on measured e, and true for any such typed lift regardless of how its probability arose. The exact source reconstruction theorem separately shows what the correct GF2/fiber quotient yields, namely the original arbitrary Feige signs/clauses rather than a magical easy graph. Neither constitutes a general source solver, a promise reduction favorable trajectory, or an NP inclusion. No ETH or algorithmic lower bound. No new numerical source/lift run.

Independent audit requested for the graphic rank proof and its transfer to C4's actual graph contraction semantics.
