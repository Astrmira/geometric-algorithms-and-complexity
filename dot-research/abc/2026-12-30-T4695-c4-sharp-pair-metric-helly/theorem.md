# Exact local SPD pair-feasibility gadgets and a sharp Helly-rank-three palette obstruction

## 1. Result and meaning

Let a metric mean a positive definite 2-by-2 quadratic form Q up to positive scaling. A physical pair trace of a finite planar stock is a designated two-label set selected strictly by some translated/scaled ellipse with that metric, every other stock label strictly excluded. Different traces using the same metric may use different ellipse centers/radii.

**Theorem A (local universality of ideal-anchored metric polygons).** Normalize metrics by trace Q=1 and identify their open disk of shapes (Klein/projective SPD disk). Let a finite intersection of strict affine halfplanes in this disk have a boundary ideal point strictly inside each defining halfplane. Every nonredundant such halfplane can be represented exactly by one upper guard and one shared lower guard relative to one actual requested pair. Thus the full metric-feasible set of that pair, for a local stock of the pair plus one lower guard and one upper guard per nonredundant constraint, is exactly this ideal-anchored convex intersection of the disk. For rational data and a rational orthogonal pair chart the guards and pair may all be rational. Local general position is not needed for this exact representation.

**Theorem B (sharp obstruction to pairwise compatibility, with real GP stock).** For every m>=2 there is a genuine rational planar point stock in general position (no three collinear), of exactly 5m labels, and m specified pair traces on disjoint two-label requests, such that:
- every two of these requests admit one common SPD metric (possibly different physical ellipses);
- no three of these requests admit one common SPD metric, anywhere in the entire SPD shape disk;
- therefore exactly ceil(m/2) metrics are necessary and sufficient to realize all m specified traces.
The metrics witnessing every pair of requests can all be chosen in an arbitrarily small neighbourhood of the round metric I. Thus the same obstruction holds if the shape palette is restricted to any fixed neighborhood containing I, with no bound on translation/radius.

In shape-space language the m metric-feasible regions are pairwise intersecting (their maximum disjoint-subfamily packing number is one), yet their minimum point transversal is ceil(m/2). The pairwise incompatibility graph is empty, while the minimal incompatibility hypergraph has rank three and contains all triples as edges. This is the sharp necessity of the triple Helly constraints arising from the fixed stock SPD-convexity bridge. This is a construction for **specified pair traces**; it does not assert every pair of the full 5m-label stock is realizable by this palette, nor improve the earlier arbitrary-all-pairs palette exponent.

## 2. Empty ellipse through a specified pair, and exact linear guard constraints

For fixed SPD metric Q, a strict ellipse selecting only two distinct sites admits an ellipse of the same metric through both sites with every other label strictly outside. Transform by Q^(1/2) to ordinary disks (or use homotheties directly). Start from the given selecting ellipse, shrink its radius about its center until one of the two selected labels lies on boundary. If the second one is not already on boundary, contract this closed ellipse by homothety about the first boundary point, with scale decreasing from 1 towards 0. The contracted ellipse remains inside the previous one by convexity, and the first selected label stays on its boundary for every positive scale. The second label starts inside and is eventually excluded; continuity gives a positive scale with both on boundary. Every excluded label remains strictly outside since it was outside the first entire closed ellipse. Conversely if an ellipse through both selected sites excludes all guards strictly, increase its radius a sufficiently small positive amount around its center; the selected pair becomes strictly inside and all guards remain strictly outside. These arguments are valid for finite stocks, including degeneracies; no genericity assumption needed.

By fixed affine physical similarity choose requested pair p=(-1,0), q=(1,0). In that pair chart normalize Q by its positive x-axis diagonal to
    Q = [[1,b],[b,c]], c>b^2.
An ellipse through both p,q can be written
    F(u,v)=u^2+2b u v+c v^2+ell v-1 = 0,
because their two score equations force the x-linear coefficient zero and constant -1. Conversely every such equation describes a real nondegenerate ellipse (complete the square, center -Q^{-1}(0,ell)/2 and squared Q-radius 1+center^T Q center>0). A guard r=(u,v) with v>0 is strictly excluded precisely when
    ell > (1-u^2)/v - 2 b u - c v.
For v<0 it requires
    ell < (1-u^2)/v - 2 b u - c v.
With one lower guard r0=(u0,v0), v0<0, and arbitrary finite upper guards, a single real ell exists iff every upper lower bound lies strictly below this one upper bound. Thus each upper guard gives exactly one strict linear condition in b,c:
    2b(u-u0)+c(v-v0) >
                  (1-u^2)/v - (1-u0^2)/v0.          (1)
This is an exact if-and-only-if pair feasibility criterion using the preceding shrinking argument.

General lower/upper coordinates may be perturbed as long as their signs stay the same. In the unnormalized pair chart write entries a,b_raw,c_raw. The homogeneous version of (1) is
    G(Q)=2(u-u0) b_raw + (v-v0)c_raw
         - [(1-u^2)/v - (1-u0^2)/v0] a >0.         (2)
This will permit uniform exact GP perturbation bounds in the trace-one disk.

## 3. Invert the guard condition: every ideal-anchored upper halfplane

Let lower guard be specifically r0=(0,-v0), with v0>0. To impose
    c > m b+h,
choose upper guard u=-m(v+v0)/2. Substituting in (1) and dividing by v+v0 gives exactly
    h=-m^2/4 + (1/v0 - m^2 v0/4)/v.
A halfplane c>m b+h is nonredundant on the open SPD domain c>b^2 iff h>-m^2/4. Indeed b^2-mb=(b-m/2)^2-m^2/4, so for h<=-m^2/4 it holds everywhere on the open domain; if h> -m^2/4 take b=m/2 and c slightly above b^2 to violate. For any finite prescribed nonredundant family of slopes/intercepts (m_j,h_j), choose a shared v0>0 with |m_j|v0<2 for all j, e.g. v0=1/(1+max|m_j|). Then
    v_j=(1/v0 - m_j^2 v0/4)/(h_j+m_j^2/4)>0,
    u_j=-m_j(v_j+v0)/2.
Each prescribed halfplane is realized *exactly*. For every metric satisfying the whole family choose ell midway between the largest upper-guard lower bound and the lower-guard upper bound; the strict gap is positive. This constructs a real ellipse through the pair excluding all guards, then slightly expand for strict pair selection. No other local constraints occur. Redundant halfplanes can be omitted. Rational slopes/intercepts give rational guard coordinates by these formulas.

Interpret the disk of trace-one SPD forms as shape coordinates (x,y):
    Q(x,y)=(1/2)[[1+x,y],[y,1-x]],  x^2+y^2<1.
Its ideal boundary consists of rank-one PSD trace-one matrices. Given any ideal anchor Q_0 on the boundary, choose orthonormal p,q with p spanning kernel of Q_0, so Q_0=qq^T and U=[p q]. Pair points are +/- p. If a strict affine halfplane in the disk contains Q_0 strictly, write its homogeneous linear form L(Q)>0 (multiply the affine constant by trace Q). In pair chart Q'=U^T Q U,
    L(Q) = alpha a + beta b_raw + gamma c_raw
where gamma=L(Q_0)>0. Divide by a>0 to obtain exactly c>m b+h with m=-beta/gamma,h=-alpha/gamma. Nonredundancy on the disk is equivalent to that of this inequality in c>b^2. Thus the preceding inverse guard construction realizes every entire finite intersection of these ideal-anchored halfplanes. If needed choose rational unit p (rational circle points dense) so the chart and anchor are rational and preserve strict anchor inclusion. This proves Theorem A. The anchor condition matters: arbitrary bounded interior convex polygons not touching the shape-disk boundary are not claimed feasible regions of a single pair.

## 4. Convex shape strips with all two-wise intersections and no triples

Choose distinct rational slopes s_i=(i+1)/(m+1)-1/2, i=0,...,m-1 (step Delta=1/(m+1), all |s_i|<1/2). Fix beta>0 rational small, e.g. beta=1/10. Use lines
    l_i(x,y)=y-s_i x-beta s_i^2=0
inside the shape disk. Pair i,j intersects at
    x_ij=-beta(s_i+s_j), y_ij=-beta s_i s_j,
strictly in a small compact subdisk, and by making beta small all pairwise witnesses can be arbitrarily close to (0,0), the round shape. For a triple i,j,k, define divided difference weights
    alpha_i=1/[(s_i-s_j)(s_i-s_k)] (and cyclic).
They satisfy sum alpha=0, sum alpha s=0, sum alpha s^2=1, so
    sum alpha_r l_r(x,y)=-beta
identically on the entire plane, not only SPD disk. As |alpha_r|<=1/Delta^2, choose
    delta=beta Delta^2/100.
There can be no point lying in three simultaneously even **widened** strips |l_i|<2 delta, since it would imply beta<2 delta sum |alpha|<=6 delta/Delta^2<beta. Each thin open strip |l_i|<delta intersects every other at the exact pairwise line intersection. Also each extends through the shape disk to the boundary: its line distance from origin is at most beta/4<1. Choose any ideal boundary point strictly inside this strip, then slightly approximate by rational boundary anchor of the form I-pp^T with rational unit p. This is possible by continuity and density. Each individual strip is the intersection of two nonredundant strict affine halfplanes, both containing its own ideal anchor strictly. All requirements of Theorem A are satisfied.

For each i, take physical local gadget: pair +/- p_i, one lower and two upper guards from A. Local feasible metric region exactly strip i within SPD disk. Two requests i,j have a common metric Q(x_ij,y_ij) strictly inside both regions. For each request, choose its actual local ellipse under that metric as described in §2–3, ensuring both selected labels strictly inside and all three local guards strictly outside. There are just m(m-1) oriented local witnesses (two per unordered request pair), with rational parameters if initial choices rational.

## 5. Realizing all gadgets independently on ONE stock

Keep physical pair orientations and local guard positions. The above finite local ellipses are compact, each with finite Euclidean extent relative to its local origin. Let L0 bound all these extents, all local guard/endpoint norms, and a feasible small perturbation radius. Such a rational bound is elementary: the minimum eigenvalue of a positive 2x2 metric >=det(Q)/tr(Q)>0, so the Euclidean semiaxis bound for squared Q-radius R2 is sqrt(R2 tr(Q)/det(Q)); add the norm of its center and round upward. Translate each entire local gadget to an origin T_i, with pairwise Euclidean separation >10 L0. These translations do not change any local pair feasibility region because a metric is translation invariant. Each of the finitely many pairwise local witnesses in a gadget now strictly excludes every other gadget's labels. Thus on the *single global physical stock*, every pair of requests has a common SPD metric (different centers/radii allowed) exactly realizing those two designated traces.

On the other hand, if any actual metric can select one global requested pair, ignoring all other gadgets still selects that local pair. By its exact necessary local guard inequalities that shape is in the corresponding thin strip. Hence no metric can select three distinct requested pairs because no three strips intersect. This implication is global over the SPD disk; the proof did not restrict allowed palettes to the compact region containing the pairwise witnesses.

The stock count is initially 5m distinct labels (each pair plus 3 guards). No requirement on other pair traces is used. Taking a matching of requests into arbitrary groups of two and one if needed, each group uses one metric from its verified pair witnesses, proving <=ceil(m/2). Since one metric realizes at most two requests, >=ceil(m/2). Pairwise compatibility graph alone encodes none of this obstruction.

## 6. Preserve exact obstruction while obtaining rational affine general position

We now impose no-three-collinear physical sites without weakening the claims.

First choose the separated translations T_i rationally and generically in a small open neighborhood of their intended far-separated locations, keeping all pair endpoints fixed in local coordinates. The 2m global pair endpoints can be chosen with no collinear triple: after previously placed pairs, the forbidden translations for the new pair to have either endpoint collinear with two old endpoints, or both new endpoints collinear with an old one, form finitely many affine lines (and possible collision points). They cannot cover an open disk; rational translations exist. Separation remains.

Perturb the three guards in each local pair chart by arbitrarily small rational amounts. Keep their v signs fixed, and preserve all finitely many strict local witness margins (pair endpoints stay fixed, ellipses can be kept fixed). All other gadgets are physically far, so cross exclusions persist as well. The global pairwise compatibility still holds exactly under the same witness metrics.

For no-triple exclusion require in addition that each perturbed pair feasibility region lies within its *widened* original strip |l_i|<2 delta. This follows uniformly by continuity of the two coefficients (2) as guard coordinates move away from v=0. More explicitly, the original computed guard inequality G(Q)>0 equals k L(Q)>0 for a positive scale k=(v+v0)/gamma using the notation of §3. Divide the new G'(Q) by this same constant k. The resulting linear form on trace-one shapes converges coefficientwise to the original affine L(x,y)=delta +/- l_i(x,y). On the entire compact closure x^2+y^2<=1, impose coefficient-difference l1 sum < delta/2, which implies |G'/k-L|<delta/2. If the new metric feasible region satisfies both G'>0 then both original strip inequalities L> -delta/2 and hence |l_i|<3 delta/2<2 delta. The divided-difference triple estimate excludes any three such widened regions anywhere. This uniform linear-coefficient argument, rather than only numerical pair sampling, protects global no-triple exclusion even near ideal boundary.

To ensure GP, perturbed guards may be chosen successively from their arbitrarily small open neighborhoods avoiding all lines through any two already fixed labels, including all requested pair endpoints. Finitely many forbidden lines cannot cover a neighborhood; density gives rational choices. Make all perturbations so small as to meet the finite strict margins and coefficient bounds above. This proves Theorem B on a true rational affine-GP stock with unchanged 5m labels. If desired perturb pair positions too with corresponding continuous chart adjustment, unnecessary here.

## 7. Independent exact reconstruction and checks

The replay builds rational anchor directions from circle parametrization (numeric guess only chooses a candidate, exact strip inclusion checked), rational guard formulas, rational pair intersection metrics near identity, and physical selecting ellipses by the strict ell midpoint method. The raw ruled-set feasibility identity is verified for multiple exact Q inputs; every guard perturbation explicitly checks trace-one disk affine coefficient bounds, rather than relying on visually small motion. Pair translates chosen rationally to ensure endpoint GP; each successive guard avoids existing label lines. Every final global triple orientation is checked exactly. Every pairwise ellipse witness's full global score table is checked with strict signs and exactly the two requested labels. Separate divided-difference identities verify all triples forbidden even in the widened strips. The count of metrics follows from the analytic no-triple and verified all-pairs compatibility; no numerical optimizer is needed.

This result uses standard projective SPD disk geometry and a constructive 2D pair empty-ellipse condition; it does not claim all arbitrary convex sets in the metric disk are exact pair feasible regions, only those with an ideal anchor strictly in all defining halfplanes. Additional global gadget labels can shrink a feasible region away from the tested compact metrics; they cannot add feasible shapes, and all selected pairwise witness metrics have been preserved.
