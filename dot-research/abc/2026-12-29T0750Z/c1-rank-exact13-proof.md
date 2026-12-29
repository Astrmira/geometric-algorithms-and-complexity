# C1: exact (13,6) expanded optima, and recovery of a genuinely nested optimum pair

This closes the individual post-dilation sizes for the specified seed-12 symmetric parallel microsegment expansion. Surprisingly, the best pair of nets **can be nested again** after dilation, even though the original 24-site coarse optimum pair at depths 4 and 8 cannot be nested. The conclusion is about ordinary unrestricted geometric strong nets, not prescribed marks or midpoint-only nets.

Fix seed 12's 24 integer sites. For every odd integer \(\ell\ge65\), replace each site \(p_i\) by a segment of \(\ell\) equally spaced distinct sites
\[
        p_i+\epsilon\left(\frac{2j}{\ell-1}-1\right)e,
        \qquad 0\le j<\ell,\quad e=(1,128,16384),\quad
        \epsilon=2^{-256}.
\]
Then the exact unrestricted two-depth result is
\[
                    \boxed{\tau_{4\ell}(P')=13,
                           \qquad\tau_{8\ell}(P')=6.}
\]
There is a minimum \(8\ell\)-net that is **literally a subset** of a minimum \(4\ell\)-net on these same coordinates. The previous augmented rank obstruction proves the low lower bound 13 at this common scale; the full coarse witnesses prove the high lower bound 6. We now give sufficient constraints and explicit minimum nets proving the matching upper bounds and actual nesting.

## Rank projection sufficiency for all balls

Use a set \(S\) of occupied coarse clouds; in each place either one mark at normalized rank \(x_i\in[0,1]\), or both segment endpoints. Each normalized rank must be realized by a site of the given segment. Require \(S\) to be a legitimate old \(k\)-net. Enumerate the refined physical support bank introduced in the preceding obstruction: every four-site circumsphere, and every sphere through a triple whose center satisfies \(e\cdot z=e\cdot p_j\) for some old site index \(j\). The rational direction used here has distinct coarse projections, nonsingular triple/projection systems, and nonzero derivatives at all four-site supports, all checked exactly. Each vertex record consists of its strict interior \(I\), its three or four supporting sites \(B\), and the signs of its directional derivatives at these supports.

On every such sphere with \(I\cap S=\varnothing\), put \(m=|I|+|B\setminus S|\). The old net property ensures \(m\le k-1\) since this entire unmarked trace is obtained by independent strict sign choices at the support. For a **singly** marked support cloud define its maximum normalized missed-side contribution as
\[
 g_i=\begin{cases}
 x_i,&(p_i-z)\cdot e>0,\\
 1-x_i,&(p_i-z)\cdot e<0,\\
 \max(x_i,1-x_i),&(p_i-z)\cdot e=0 .
 \end{cases}
\]
For a **doubly endpoint-marked** support cloud use \(g_i=0\) at either nonzero derivative sign, and \(g_i=1\) at zero derivative. The sufficient certificate is
\[
                          \sum_{i\in B\cap S} g_i\le k-m
                              \tag{*}
\]
at every such refined sphere. Notice the conservative tangent contribution 1 for the two-endpoint choice; claiming zero there would be wrong for a ball that cuts a central portion of the segment.

We prove this sufficiency for the physical stock with the stated explicit scale. Suppose an open ball misses all chosen marks but has depth at least \(k\ell\). Let \(T\) consist of the touched unoccupied clouds and \(U\) the touched occupied clouds. By the full representative trace-bank stability (choose a hit in each of \(T\) and a missed mark in each of \(S\)), \(|T|\le k-1\). Consequently \(U\ne\varnothing\). A ball intersects each segment line in an open interval. In any singly marked cloud that it touches while missing its mark, it enters from only one side of the mark; its number of hits there is at most the number of sites on that side. The interval midpoint's projection along the common direction is exactly \(e\cdot z\), so, for a left-side hit, this center projection lies on the left of the mark's projection, and symmetrically for a right-side hit. A ball containing an interior point of a doubly endpoint-marked cloud while avoiding both ends must instead have its center projection inside that cloud's segment projection interval. Since those intervals are disjoint there is at most one such touched doubly marked cloud.

### Quantitative projection-region reduction

All cloud coordinate displacements are at most \(2^{-242}\), far smaller than the known \(2^{-96}\) full coarse trace-bank tolerance. Write the actual score in homogeneous normalized form \(f(x)=\alpha\|x\|^2+u\cdot x+b\), with \(\alpha>0\) and \(\|(\alpha,u,b)\|_\infty=1\), and center projection \(t=e\cdot z=-u\cdot e/(2\alpha)\).

For this actual ball choose one **closed coarse projection region** as follows.
- If \(t\) lies in any segment's projection interval, require the model center projection to equal that segment's original center projection \(e\cdot p_j\).
- Otherwise use the closed interval between the adjacent original projections that bracket it, or the analogous outside half-line.

In the second case the actual \(t\) satisfies the region already. In the first its error relative to the chosen coarse projection is at most \(\epsilon\|e\|^2\). Either region preserves the left/right relation of the actual hits to any singly marked site, except that it may introduce equality, for which both sides are safely budgeted by the tangent maximum. When a doubly marked touched cloud exists, the chosen region is precisely equality to its coarse projection.

Now impose the normalized finite linear slack program in \((\alpha,u,b,a)\) with \(a\ge0\):
- \(\alpha\ge0\), all five score coefficients of absolute value at most 1, and equality to \(+1\) or \(-1\) on one of the ten normalization facets;
- \(f(p_i)\ge-a\) on \(S\), \(f(p_i)\le a\) on \(T\), and \(|f(p_i)|\le a\) on \(U\);
- the chosen projection region expressed in homogeneous linear inequalities, with slack \(a\). For example \(t\ge A\) is \(u\cdot e+2\alpha A\le a\), and \(t\le C\) is \(u\cdot e+2\alpha C\ge-a\). Equality requires both. Finally bound \(a\le2^{32}\) to make the polytope compact.

The actual ball is feasible with a tiny slack: at any base site the score changes by at most 192 times its cloud's maximum coordinate displacement; the projection equality error is at most \(2\epsilon\|e\|^2\). Both are smaller than \(2^{-225}\). Every matrix coefficient in this slack program is an integer bounded by \(2^{21}\) in absolute value, because the base coordinates have absolute value at most 31 and each coarse projection is an integer with \(|2e\cdot p_i|<2^{21}\). For a nonempty compact program the minimum slack is attained at a vertex. Its six-variable determinant has magnitude at most \(6!\,(2^{21})^6<2^{136}\), so by Cramer's rule a strictly positive minimum slack would be at least \(2^{-136}\). The actual tiny slack contradicts this. Therefore an exact **zero-slack normalized score** with the designated memberships and projection region exists.

### Eliminating plane limits and locating a physical support vertex

If the exact zero-slack score has \(\alpha>0\), it determines finite ordinary ball parameters, with the required weak signs and designated projection region. At this step a degenerate zero-radius score is harmless; we use it only as a feasible parameter point before finding a supporting sphere with at least three distinct sites.

If instead \(\alpha=0\), the score is a genuine affine plane rather than a nonzero constant, since \(U\ne\varnothing\) consists of zero sites. There are at most three base sites of zero score because the base stock is in ordinary general position. Maintain their equality scores on approximation by \(\alpha'>0\); all other signs are strict.
- If the selected projection region is bounded (including equality), then \(u\cdot e=0\). Pick any finite target projection in the region. Solve the at most three zero-site equations together with \(u'\cdot e=-2\alpha' t_0\) at the fixed projection \(t_0\). These affine coefficient equations are independent: for three zero sites, their two differences and \(e\) are independent by the verified triple/projection condition, and the smaller cases follow as well. The required coefficient change tends to zero with \(\alpha'\).
- If the chosen region is an outside half-line and \(u\cdot e\ne0\), its sign forces the approximating projections to diverge in the correct direction. Preserve just the zero sites by a small coefficient adjustment. If \(u\cdot e=0\) instead, choose a finite projection in the half-line and use the previous fixed-projection equations.

This handles arbitrarily large-radius balls and even limits with directions perpendicular to all microsegments. In each case we obtain ordinary finite parameters satisfying the designated weak conditions and projection region. Constrain every other site's sign weakly to this finite sphere's sign, keep all equalities at \(U\), and retain the projection region. This is a nonempty polyhedron in four ordinary ball parameters. It cannot contain an affine line because any such line direction would annihilate all site normals, which span four-space. Hence it has a vertex. At a vertex at most **one independent projection normal** can be active, since the two finite projection bounds are parallel (or identical in the equality case). Thus at least three site constraints are active. The base general-position assumption permits at most four. If there are three, a projection-plane constraint is active; if there are four we have an ordinary circumsphere. Since at least three distinct sites lie on this sphere it has positive physical radius. Therefore this vertex is included in the refined physical bank enumerated in the certificate.

At the obtained refined sphere, its selected strict interior is empty, and \(T\subseteq I\cup(B\setminus S)\); also \(U\subseteq B\cap S\) by the preserved equalities. The projection region still guarantees every actual singly marked touched cloud's counted side is the one specified by the derivative sign at this vertex, or one of the two sides permitted by the tangent maximum. If a doubly marked cloud was touched, the preserved projection equality makes this cloud tangent, so its at most \(\ell-2\) unmarked hits are safely bounded by \(\ell-1\) times the tangent contribution 1. Other marked clouds can only increase the nonnegative sum in (*).

Consequently the actual missed depth is at most
\[
 |T|\ell+(\ell-1)\sum_{i\in U}g_i
 \le m\ell+(\ell-1)(k-m)=k\ell-(k-m)\le k\ell-1,
\]
a contradiction. This proof covers all true physical balls, including boundary contacts of arbitrary numbers of expanded collinear points. It only needs the coarse general-position property, not general position of the final expanded stock. The use of normalized affine limits and the explicit compact slack argument avoids assuming a positive bound on query radius or a transversal incidence condition on the segment sites.

## The exact nested construction

For low depth \(k=4\), take the following ranks on the coarse indices (labels start at zero):
- cloud 1: both segment endpoints (two marks);
- clouds 2, 6, 20: positive endpoint;
- clouds 3, 9, 11, 12, 16, 18, 19: exact midpoint;
- cloud 22: negative endpoint.

This marks 13 sites in 12 occupied clouds (mask 6101582). For high depth \(k=8\):
- clouds 6,20: positive endpoint;
- clouds 9,11,16,18: exact midpoint.

This marks six sites (mask 1378880). Every one is exactly the same selected rational site as in the low construction, not merely a site in the same cloud. Because \(\ell\) is odd these midpoint ranks are available. On every relevant augmented support sphere the two candidate rows satisfy (*), as follows from the literal integer rank sums independently checked by the replay. There are 852 relevant vertex patterns for the low configuration (645 three-site, 207 four-site, 55 tight; the doubled cloud is tangent in nine patterns) and 2,323 for the high configuration (1,700 three-site, 623 four-site, 25 tight). Minimum twice-scaled slack is exactly zero in both cases, so the proof must handle equality without adding artificial slack; the above final integer deficit \(k-m\ge1\) does this.

The previous unrestricted augmented rank lower bound rules out any at-most-12-mark low net for all \(\ell\ge65\) at this small scale. The old 8-net minimum is six, so projection rules out a smaller high net. Together with (*) the explicit constructions give the exact unrestricted minima 13 and 6 and a truly nested optimum pair.

## Exact replay and scope

The dependency-free independent replay reconstructs all 33,947 refined physical support patterns, confirms the directional nonsingularity assumptions, checks every applicable integer rank inequality (multiplying center-rank fractions by two), and checks literal position inclusion of the high subset in the low marks. The replay also constructs actual rational clouds at \(\ell=65,129,257\), verifies distinct projection intervals and independently chosen representative-bank signs on each, and verifies the actual integer rank labels of both selected sets. It checks the uniform coefficient determinant and projection-slack bounds in integers. The large family is justified by the uniform proof above, not by random ball sampling.

The original 24-site seed-12 stock had separately minimum costs 11 and 6 with no nested optimum pair. In the true small-segment expansion the low minimum genuinely rises to 13, the high minimum stays 6, and a minimum pair can now nest. This is a **negative result for amplifying the base optimal-incompatibility example by this dilation**, and a positive exact control for how geometry permits new optimal choices. It neither contradicts the original finite non-nesting theorem nor proves a large-sample free nesting separation. The thresholds remain fixed positive fractions of the expanded sample, and the points are distinct but collinear within each cloud; no whole central-window logarithmic bound is being asserted.
