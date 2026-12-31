# C1 corollary: Every fixed countably real-analytic rectifiable law in R³ has vanishing full-log strong-net coefficient

This is a separate consequence of the already established nonumbilic analytic curvature-line theorem (c1_nonumbilic_analytic_curvature_line_nets), the ambient AC theorem and analytic-curve theorem. It does not assert the corresponding arbitrary \(C^2\) rectifiability conjecture.

## Law class and conclusion

Suppose a fixed probability \(\mu\) on \(\mathbb R^3\) is the sum of a countably atomic part and countably many finite measures, each absolutely continuous with respect to \(\mathcal H^d\) on some embedded real analytic \(d\)-dimensional submanifold chart, with \(d\in\{1,2,3\}\). Each component may use an arbitrary measurable subdomain and arbitrary integrable density. No common algebraic, analytic, support size, curvature or density bound is required. Components and charts may overlap. Real analytic here is genuine local analytic regularity at the points of the supporting chart, not merely a Lipschitz parametrization or a smooth curve approximating an analytic one.

For all ordinary Euclidean ball queries, unrestricted centers and radii, open or closed:
\[
 \lim_{R\to\infty}\frac{\tau^\mu(R)}{R\ln(2+R)}=0,
\qquad
 \lim_{M\to\infty}\limsup_{N\to\infty}
 \max_{1\le k\le N,\;N/k\ge M}
 \frac{\tau_k(P_N)}{(N/k)\ln(2+N/k)}=0
 \quad\text{a.s.} \tag{1}
\]
Here the first quantity uses actual support points and ordinary balls of mass at least \(1/R\), and the second uses actual labels in iid infinite sample prefixes. This is a fixed-law obstruction, not the original unrestricted finite-stock all-scales C1 or short-bit C2 closure.

## 1. Nonumbilic versus totally umbilic: the analytic dichotomy

Work first inside one connected real analytic regular surface chart on an open connected parameter domain. Its induced metric \(G\) is positive definite, and a locally chosen unit normal from the coordinate cross product is real analytic (normalize by the positive analytic square root of a strictly positive analytic expression). Thus the second fundamental form and shape operator \(S=G^{-1}II\) are analytic in parameters. The discriminant
\[
 \Delta=(\operatorname{tr}S)^2-4\det S=(\kappa_1-\kappa_2)^2
\]
is a real analytic nonnegative function. It is independent of the sign chosen for the normal.

If \(\Delta\) is not identically zero, its zero set has planar Lebesgue measure zero in the chart. For completeness, a nonzero real analytic function on a connected open set cannot be identically zero in a neighborhood of any point (identity theorem). At any point some finite derivative is nonzero; choose a direction whose directional derivative of that order is nonzero, possible by the nonzero homogeneous derivative polynomial. In a sufficiently small rotated rectangle this derivative remains nonzero. On each line segment parallel to that direction the restriction has at most that many distinct zeros by Rolle (order zero gives no zeros). Fubini shows the zero set is null on this neighborhood, and a countable cover proves the claim. Because the metric Jacobian is positive and locally finite, this also gives zero surface area. Thus any measure absolutely continuous with respect to surface area assigns zero mass to these umbilic points.

At every remaining nonumbilic point, the two eigenvalues \(\kappa_1,\kappa_2\) are locally analytic from the trace, determinant and positive square root of \(\Delta\). The analytic rank-one projectors
\((S-\kappa_2 I)/(\kappa_1-\kappa_2)\) and its complementary projector yield locally nonzero analytic principal direction fields (choose projected basis vector that is nonzero at the point, shrink its neighborhood). They are transverse and orthogonal in the induced metric. Analytic flowbox coordinates for one nonvanishing analytic line field supply an analytic local first integral \(x\) constant along that field; a first integral \(y\) of the other field gives independent differentials at the point. The analytic inverse function theorem then gives local analytic curvature-line coordinates \((x,y)\). In these coordinates the off-diagonal first and second fundamental coefficients vanish. These are precisely the coordinates used in the fixed nonumbilic analytic theorem. Taking small compact coordinate rectangles in their interiors gives regular analytic embedded charts extending to a neighborhood and bounded away from umbilic at every point. The original parameter domain is second countable, so the nonumbilic open part admits a countable such compact patch cover; for instance take countable rational subrectangles of a countable selection of analytic coordinate neighborhoods. Restrict the original density to a countable measurable partition subordinate to this cover. Each component is absolutely continuous with respect to its patch area, regardless of overlaps or holes. The just-proved curvature-line theorem therefore applies to every such fixed patch law.

If \(\Delta\) is identically zero, the self-adjoint shape operator is \(S=\kappa I\) for a locally analytic scalar function \(\kappa\). On a connected oriented small chart, the Codazzi equation of a regular Euclidean surface is
\[
 (\nabla_U S)(V)=(\nabla_V S)(U)
\]
for tangent vector fields \(U,V\). Substitution yields \(U(\kappa)V=V(\kappa)U\), so two independent tangent directions have both derivatives of \(\kappa\) zero. Hence \(\kappa\) is constant on each such connected local chart. The Weingarten identity is \(dn=-S\,dX=-\kappa\,dX\). If \(\kappa=0\), the normal is constant and \(n\cdot X\) is constant, so the chart lies in a plane. If \(\kappa\ne0\), \(d(X+n/\kappa)=0\), hence \(X+n/\kappa=o\) is a fixed vector and the chart lies on the sphere \(\{|X-o|=1/|\kappa|\}\). This local conclusion needs no global orientation or global connected component classification. Countably many such planar/spherical charts cover the totally umbilic part.

The usual strong linear net theorem for planar disks and halfspaces in \(\mathbb R^3\) then suffices for these totally umbilic patches. In fact only the 3D halfspace theorem is needed: a planar point stock lifted by \(x\mapsto(x,|x|^2)\) to the paraboloid converts a disk inequality to a halfspace. For a sphere of center \(o\) and radius \(s>0\), actual points \(x=o+y,\ |y|=s\) in a ball of center \(c\) and radius \(r\) satisfy
\[
 (c-o)\cdot y\ge \tfrac12(s^2+|c-o|^2-r^2)
\]
or its strict version. This is exactly a halfspace trace (including full or empty when \(c=o\)). Thus every finite label stock on such a patch has an \(O(N/k)\) ball strong net, by the standard actual-point theorem for halfspaces in three dimensions. A direct modern source is Har-Peled, Kaplan, Sharir and Smorodinsky, *Epsilon-Nets for Halfspaces Revisited*, theorem giving \(O(1/\epsilon)\) for 3D halfspaces, https://arxiv.org/abs/1410.3154. This is preferable to relying on an unrevised conference proof of the historical result. Open versus closed finite trace membership can be made strict by moving a threshold a sufficiently small distance in the indicated direction; for repeated labels, replace identical coordinates by extremely close distinct points preserving every finitely many strict traces, apply the finite theorem, and map labels back. There is no loss of original hitting validity. For any fixed measure on the patch, the measure-net version follows by selecting a finite iid sample in its support uniformly approximating the fixed-VC ball family at the prescribed threshold and applying the finite theorem. Then (1) holds here even with linear bounds.

## 2. Other dimensions and atoms

The fixed 1D compact embedded analytic curve theorem shows that a real ball trace in its parameter order has at most a chart-dependent finite number of component intervals/singletons: the analytic power belongs to the fixed finite-dimensional span of \(1,Y_i,|Y|^2\), with uniformly bounded distinct zeros unless it is identically zero. Choosing every \(\lceil k/L\rceil\)-th label hits the component of size at least \(k/L\) of each heavy trace. Thus line-chart laws are covered for arbitrary measurable subdomains and repeated labels. Compact exhaustion of the chart deals with unbounded or noncompact domains, using the mixture argument below.

Three-dimensional AC chart measures are ambient absolutely continuous (the regular dimension-three chart Jacobian is nonzero, and its image is locally open). The ambient AC theorem proves both limits in (1) for every fixed such law, without density assumptions.

For atoms, retain any finite set of atoms carrying mass at least \(1-\epsilon\); buy the corresponding support points, or one sample label at each retained atom if present. A missed heavy ball then has only residual labels. SLLN bounds residual count by \(2\epsilon N\) eventually almost surely, and its generic ball strong net costs \(O(\epsilon R\ln(2+R))\); the finite chosen atoms cost \(O_\epsilon(1)\). The measure version uses the residual mass at absolute threshold \(1/R\) and has the same limit. Send \(\epsilon\) to zero. Alternatively regard each retained atom as a one-point component in the mixture.

## 3. Countable mixture: exact mass and prefix quantifiers

Each patch restriction is a finite measure. Normalize its nonzero mass and tag it as a component; after the countable chart decomposition above, and countably many original components, write \(\mu=\sum_j w_j\mu_j\), \(w_j>0,\sum w_j=1\), including atoms as desired. Each component law satisfies both limits in (1), with its own constants. Overlaps do not matter because the measures add. For iid samples realize the mixture using independent tags of probabilities \(w_j\), and for each tag draw from its independent infinite iid sequence of the corresponding law. This gives an ordinary iid sequence of marginal law \(\mu\), with the tag-j substock always a genuine prefix of its own sequence. The components' probability-one events hold on their countable intersection, and by SLLN the number \(N_j(N)\) of each tag divided by \(N\) tends to \(w_j\). All support points or selected original labels are valid for the original full measure/stock, regardless of tagging.

Given \(\epsilon>0\), retain finitely many components, count \(m\), of total weight at least \(1-\epsilon\). For the measure problem, any \(\mu\)-ball of mass at least \(1/R\) either has residual mass at least \(1/(2R)\), handled by a generic restricted-measure ball net costing \(C\epsilon R\ln(2+R)\), or some retained component contributes mass at least \(1/(2mR)\). The normalized component threshold is then \(1/(2m w_j R)\); its effective ratio \(2m w_j R\) tends to infinity and is at most \(2mR\). Its net is \(o(R\ln R)\) because of the component limit; summing a fixed finite number preserves this little-o. The union is a valid measure net. Taking successive upper limits and then \(\epsilon\downarrow0\) proves the first claim.

For iid prefixes, at all sufficiently large \(N\) the residual count is at most \(2\epsilon N\). Select a generic ball net at absolute threshold \(\lceil k/2\rceil\) on that residual substock, size at most \(C\epsilon R\ln(2+R)\), zero if its count is below threshold. Any missed \(k\)-heavy ball has at least \(k/2\) labels in the retained subsystems, thus at least \(\lceil k/(2m)\rceil\) labels from some retained tag. For each retained \(j\), use its genuine prefix of length \(N_j(N)\) and threshold \(k_j=\lceil k/(2m)\rceil\); ignore the case threshold exceeds the count. Since \(N_j/N\to w_j>0\), for all sufficiently large \(N\) and all large \(R=N/k\),
\[
 c_j R\le N_j(N)/k_j\le 2mR
\]
with positive \(c_j\) depending on the fixed component (rounding is bounded by a constant times \(k\), even for \(k=1\)). These thresholds are therefore legitimate for large \(R\), and the component's uniform all-prefix large-ratio little-o bound applies simultaneously to all original thresholds. For a fixed finite retained collection, the union of component nets costs \(o(R\ln(2+R))\) in exactly the two-stage limit of (1). Add the residual bound and then take a countable sequence \(\epsilon\downarrow0\), on a common probability-one event.

This proves (1) for exactly the law class stated.

## Consequence for the broader conjecture and limitations

The analytic subclass of the earlier countably \(C^2\)-rectifiable-law conjecture is now covered, including genuine nonspherical/nonrotational patches through their local nonumbilic geometry, and arbitrary surface density holes. A fixed-law positive full-log coefficient cannot be supported entirely as such a countably real-analytic rectifiable mixture. The full \(C^2\) conjecture still requires a new idea: analytic Noetherian finite differential order and o-minimal uniformity, essential to the signed focal rectangle argument, may both fail for arbitrary smooth curvature-line charts. No claim is made that every geometrically rectifiable set is countably analytic-rectifiable up to null mass, or that arbitrary deterministic worst stocks can be controlled by this fixed-law theorem. No finite computational test was used to infer the analytic zero-set, Codazzi, or mixture argument.
