# Sharp bounded-witness-radius compactification: the only nonconstant continuous limit is a one-axis circle, and its own radius is the exact cap

This is a rigidity consequence of 147–149, with a new sharp actual-lift converse. The given repository already contains unit/congruent/tangent ball lower-bound constructions; we do not claim their existence is new. The distinction here is the **classification of all possible nonconstant continuous stable limits under bounded physical witness radii**, and its sharp optimal radius cap for each collapsed circular chart.

## 1. Statement

Retain exact full ellipse trace correspondence on locally dense finite original stocks in connected open U, with local uniform convergence of actual distinct \(X_n\) to a finite continuous X (not assumed injective). Suppose for **each fixed** genuine axis ellipse E compactly contained in U there exist actual witness choices whose physical radii stay bounded in n (the bound may depend on E). If X is nonconstant then it must be an original single-coordinate Möbius/anti-Möbius map into an ordinary physical circle, not a line or a positive-two-axis planar chart.

Let \(R_*>0\) be that circle's actual physical radius. If such a continuous limit is realized, then for every fixed E and every sequence of exact actual witness choices,
\[
                              \liminf_n r_{n,E}\ge R_* .           \tag{1}
\]
This remains true without any bounded-radius assumption for those particular witness choices (if they diverge the inequality is automatic). In particular any common uniform radius cap for the whole exact finite trace family must be at least \(R_*\).

Conversely every one-coordinate fractional **circle** chart of 145, finite on the corresponding original coordinate projection of U, is attainable as a locally uniform limit of actual injective finite maps realizing the entire exact compact ellipse trace family, with **all selected actual representative witness balls having radius at most \(R_*\)** for every n, and with their radii converging uniformly over each n's finite representative bank to \(R_*\). Thus the cap is sharp, including equality after a final similarity correction tending to the identity. We do not assert exact equality of all finite radii or a new generic lower-bound profile; existing true unit-ball constructions in main are distinct.

Under the bounded physical map and diffuse-source nonvanishing empirical variance hypotheses of 149, one may drop the assumed continuous physical limit: if the per-fixed-ellipse bounded-radius witness choices exist, every subsequence has a further locally-uniform convergent subsequence whose limit is one of these circle charts. In that case boundedness/nonvanishing empirical variance excludes the concentrated constant branch, not by mere diameter normalization.

## 2. Bounded actual witness limits and exclusion of the other chart types

Fix a genuine ellipse E compactly inside U. If a subsequence of its actual witness radii is bounded, their centers are bounded too: by density take actual labels in a fixed relatively compact open patch inside E for all sufficiently large n. They are true inside hits, their mapped positions are bounded by local uniform convergence to continuous X there, and the distance from center to any such mapped hit is at most its radius. Pass to a convergent subsequence of centers \(c_n\to c\), radii \(r_n\to r\ge0\). Their ordinary normalized sphere powers have finite limiting coefficients and still leading physical quadratic coefficient one.

For every source point strictly inside E choose actual labels approaching it from that side, and analogously every point outside the closure; actual trace membership and local uniform convergence give the corresponding weak sphere-power signs for X there. By continuity of X and the true genuine boundary's two sides, the limiting sphere power vanishes at **every** source boundary point:
\[
                        |X(p)-c|^2-r^2=0 \quad(p\in\partial E).
\]
We have not assumed exact boundary correspondence at finite nongeneric labels; the strict sides force the limiting equality. If r=0, all these boundary images equal one point, which will not be the case for the nonconstant chart types below.

By 147–148 and 146, every continuous stable exact limit is constant, globally injective positive-axis-scaled planar Möbius/anti-Möbius, or an original one-coordinate fractional map into a line/circle (145).

If X is a globally injective planar chart, choose a compact genuine axis ellipse whose axis-scaled semiaxes are unequal. Such ellipses exist in any nonempty source open patch. Its scaled boundary is not a generalized circle (substitution into any circle power leaves a nonzero cos2θ mode unless semiaxes equal, and no line contains its nonempty open arc). A planar Möbius or anti-Möbius transfer and its inverse preserve generalized circles, so its actual limiting boundary image in the plane is not contained in any circle or line. It cannot be in the intersection of that physical plane with a finite sphere, which is a circle, point or empty set. Thus no sequence of actual witness radii for this fixed E can have a bounded subsequence. This excludes that chart under the bounded-for-each-fixed-E hypothesis, consistently with 140/142.

If X is a nonconstant one-coordinate fractional chart into a physical line, take any genuine compact ellipse E. Its surviving-axis coordinate along the boundary ranges over a nontrivial closed interval because its semiaxes are strictly positive. The fractional parameter is finite and injective in that coordinate, so at least three distinct boundary images are collinear in that physical line. No finite ordinary sphere can have three distinct collinear boundary points (restrict its power to the line, a quadratic with positive leading coefficient). Thus again this fixed E can have no bounded witness-radius subsequence.

The only nonconstant remaining possibility is a one-coordinate circle chart. For any genuine compact E its boundary has at least three distinct actual limiting circle points (indeed an angular open arc of the circle, since a nontrivial interval of the surviving coordinate maps injectively continuously into its generalized circle). If some actual radius subsequence converges to a finite r, the limiting sphere above must contain those three noncollinear circle points and hence their circle. Precisely: its intersection with the circle's physical plane is an ordinary circle passing through those three noncollinear points, uniquely the original circle of radius R_*. The slice radius is at most the sphere radius r. Thus \(r\ge R_*\), which proves (1) by considering any finite subsequential lower limit smaller than R_*. This also establishes the necessity of any common cap \(\ge R_*\).

With the additional 149 empirical nonconcentration assumptions and uniformly bounded actual physical sites, every subsequence has a further locally uniform nonconstant classified limit (rank-one concentration would give variance tending to zero). For the per-fixed-ellipse radius assumption that convergent subsequence still admits the specified bounded actual witnesses for each E. The same exclusion argument makes every such limit a circle chart.

## 3. Normal form of the desired circle and the actual thin lifting family

For the sharp converse it suffices to realize a prescribed circle-valued fractional chart before a fixed planar similarity/reflection and physical plane embedding. Any nonconstant Möbius or anti-Möbius function of one real coordinate taking it into an ordinary circle (not a line) has its pole off that real coordinate axis. By writing the fractional formula as constant plus nonzero scalar times reciprocal of the shifted coordinate, and expressing complex reciprocal as ordinary planar inversion followed by reflection, it suffices to use the ordinary inversion of the straight line
\[
                     (u,v,z)=(x-p_x,-p_y,0),\qquad p_y\ne0.
\]
Its physical circle has radius \(R_0=1/(2|p_y|)\) and center \((0,-1/(2p_y),0)\). The desired target circle chart differs by a fixed three-dimensional similarity (and possibly a reflection) taking that plane and fractional expression to the desired one; its radius is \(R_*=k R_0\) if the scale is k. Absorb any surviving coordinate multiplier into the pole, similarity and translations. If the surviving coordinate is y rather than x, interchange the original source axis roles in what follows (the axis-ellipse family remains invariant under that interchange).

Fix a finite stock P_n. Choose one **genuine** compactly contained source ellipse representative per realized trace, strictifying finite boundary labels (shrink open or enlarge closed slightly) as in 141 while keeping its trace. There are finitely many such representative ellipses, whose full compact closures and all actual labels have finite coordinate extents for this n. In the translated noncollapsed coordinate \(u=x-p_x\) write each normalized representative power
\[
                     q(u,y)=u^2+C y^2+D u+E y+F,\qquad C>0,
\]
with the strict source signs at all actual labels. Fix a positive t_n tending to infinity (e.g. n). Choose a collapsing axis scale ε>0, to be sufficiently small **after** this finite bank and t_n have been chosen. Set
\[
       v=\epsilon y-p_y,\qquad
       H=t_n(v^2-p_y^2),\qquad
                         Z=(u,v,H).                              \tag{2}
\]
For each fixed actual n bank, ε→0 gives H→0 uniformly on its actual labels; in particular we will require \(t_n\epsilon_n\to0\). On compact source subsets, the resulting pre-sites approach the indicated straight line at offset \(-p_y\), with nonzero offset.

In (u,v) coordinates the source ellipse is still genuine axis-parallel, with
\[
  q'=u^2+C'v^2+D u+E'v+F',\qquad
  C'=C/\epsilon^2,\quad E'=2 C'p_y+E/\epsilon,\quad
  F'=C'p_y^2+E p_y/\epsilon+F .
\]
Use the following actual ordinary normalized sphere power on physical Z of (2):
\[
 \mathcal P(Z)=|Z|^2+D Z_1+E'Z_2
        +(C'-1)Z_3/t_n+F_{\epsilon},
        \qquad F_\epsilon=F'+(C'-1)p_y^2 .                      \tag{3}
\]
Substitution of \(Z_3=t_n(v^2-p_y^2)\) cancels the added constant exactly:
\[
                           \mathcal P(Z)=q'(u,v)+H^2=q(u,y)+H^2.  \tag{4}
\]
For sufficiently small ε, the vanishing H² errors retain all finitely many strict source signs on the finite label bank, and the actual powers have true positive squared radii. For the latter, at each representative's actual lifted source center the source power is strictly negative, and H² tends to zero for that point as ε→0 with n,t_n fixed, giving a negative value of the true normalized quadratic sphere power. Thus it has a genuine nonempty ordinary interior ball.

At the true physical inversion origin (3) has value
\[
                 F_\epsilon
                        =2C' p_y^2+E p_y/\epsilon+F-p_y^2>0       \tag{5}
\]
for sufficiently small ε, because p_y≠0 and C>0. Also choose ε sufficiently small that the scaled source coordinate pole \(u=0,v=0\) is outside every representative's scaled compact closure and every actual label (since the corresponding original y=p_y/ε escapes their finite coordinate ranges). Although a scaled source point with v=0 would have nonzero H here, this extra strict exclusion is easy to ensure. Most importantly (5) is the actual **physical sphere's** strict positive power at the true inversion origin, with the full H correction. Thus ordinary 3D inversion maps every sphere of (3) to an actual ordinary ball retaining its oriented membership. Apply that actual inversion to all distinct Z sites (none at the origin).

Their physical images converge locally uniformly on source labels to the inversion of the target line as desired whenever \(\epsilon_n\to0,\ t_n\epsilon_n\to0\). To see this, on every compact source subset v→−p_y and \(t_n(v^2-p_y^2)=t_n(-2p_y\epsilon_n y+\epsilon_n^2 y^2)\to0\); pre-sites remain positively separated from the inversion origin there. The actual finite placement may additionally be uniformly bounded globally in n by choosing ε small enough that all its original label y values satisfy \(|\epsilon y|\le |p_y|/2\), giving \(|Z|\ge|p_y|/2\) and \(|Z/|Z|^2|\le2/|p_y|\). These choices can always be made for each finite bank.

## 4. Uniform radius convergence over the whole finite representative bank and the exact cap

The actual pre sphere (3) has center and squared radius
\[
      c=-\tfrac12(D,E',(C'-1)/t_n),\qquad
      r_{\rm pre}^2=|c|^2-F_\epsilon.
\]
By (5), its ordinary inverted sphere has center \(\widehat c=c/F_\epsilon\) and radius \(\widehat r=r_{\rm pre}/F_\epsilon\), exactly by the inversion substitution formula. Holding n,t_n and the individual representative fixed while ε↓0 gives
\[
 \widehat c\ \longrightarrow
       \left(0,-\frac1{2p_y},-\frac1{4t_n p_y^2}\right),\qquad
 \widehat r^2
       =|\widehat c|^2-\frac1{F_\epsilon}
       \ \longrightarrow\
                 \frac1{4p_y^2}+\frac1{16t_n^2p_y^4}.              \tag{6}
\]
Indeed divide the expressions for E',C'-1,Fε by C/ε²; as ε→0 their limits are \(2p_y,1,2p_y^2\), respectively, and \(D/(C/\epsilon^2)\to0\). This holds for every genuine positive-definite representative regardless of its aspect, as long as n's bank is fixed and C>0. There are finitely many of them. Thus choose ε_n sufficiently small **simultaneously** to retain all strict actual trace memberships/positive genuine radii and pole exclusions from §3, ensure \(t_n\epsilon_n\le1/n\), and make every representative's actual inverted radius and center differ from the formulas on the right of (6) (taking the nonnegative square root for radius) by at most 1/n. No uniform margin across arbitrarily chosen stock sizes or ellipse families is presupposed; ε_n is adapted after the finite representative bank.

As \(t_n\to\infty\), the limiting radii in (6) tend to \(R_0=1/(2|p_y|)\), and all actual representative radii therefore approach R₀ uniformly over each n's finite bank. Their centers converge uniformly over the bank to the actual limiting circle center. Apply the desired fixed physical similarity/reflection/plane embedding, giving the desired target chart and radii approaching \(R_*=k R_0\) uniformly over its bank. Let \(R_{\max,n}\) be the maximum of those finitely many actual positive witness radii; it tends to R_*. Apply one last ordinary physical scaling, about any fixed target reference point, by
\[
                           s_n=\min\{1,R_*/R_{\max,n}\}>0 .
\]
It tends to one; all actual sites remain distinct and their local uniform limiting chart remains unchanged. It brings **every chosen actual witness radius ≤R_*** for every n. This similarity preserves all their exact trace memberships. For every ellipse of the original allowed family its realized trace on P_n is that of one selected representative, whose actual witness satisfies the cap. Thus the entire finite exact trace family has such witnesses, not merely a predetermined list of ellipses. Uniform radius convergence to R_* over the bank still holds. This proves the exact upper cap and sharpness.

## 5. Scope

The cap is about actual physical ordinary balls and actual collapsed limits, with fixed source coordinate scaling. It is not an approximation of un-oriented hyperplane incidence or an exact equality of all finite radii. Our canonical construction allows a common upper cap and tends uniformly to the circle radius from a finite bank followed by global similarity; it does not prove all chosen finite radii can be made identical. The earlier main repository true unit/congruent ball results are not displaced by this classification.

The theorem distinguishes the nonconstant continuous stable limit class. Without nonconcentration or a prior continuous limit, bounded diameter can still admit rank-one line-exception spikes as in 149; we do not claim bounded witnesses alone rule them out. No finite-bit, arbitrary approximate-trace or unrestricted C1/C2 strong-net closure follows solely from this compactification result.

Native controls independently check the exact true sphere powers (3)–(4), strict positive physical origin powers (5), true inversion and radius/center formulas (6), actual circle convergence with t growing and ε shrinking, and the final common-cap scaling on a finite representative bank. The universal proof uses actual exact traces with finite bank selection, not a finite replay as its substitute.