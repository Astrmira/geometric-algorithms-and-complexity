# Local equiaffine curvature phase transition in the full common-metric pair incidence system

**Theorem A (negative equiaffine curvature: exact parabolic specialization).** Let a plane C⁴ regular curve have nonzero Euclidean curvature and negative equiaffine curvature at a point. Choose local affine coordinates and the tangent abscissa x so that the point is the origin and the curve is
y=f(x)=x²+κx⁴+o(x⁴), κ<0.
Let T=(t_0<...<t_{N−1}) be any fixed real stock with distinct sums for distinct four-element index subsets. For sufficiently small ε>0, consider the actual curve stock P_ε={(εt_i,f(εt_i))}. The complete family of subsets of unordered pair-requests that can be realized simultaneously by a *single* SPD metric (with individual ellipse centers/radii for each request, all outsiders strictly outside) is exactly the same as for the parabolic stock {(t_i,t_i²)}. This includes every common-metric incidence category—not only individual traces, cardinalities, or palette size. In particular the finite-stock optimum metric palette is identical for all sufficiently small ε. The threshold may depend on T and the curve; no uniform-in-N scale is asserted.

**Theorem B (positive equiaffine curvature with nonzero derivative: new simultaneous incidences).** Suppose instead the curve is C⁵ with positive equiaffine curvature and nonzero equiaffine curvature derivative at the point. In affine coordinates as above after possibly reflecting x, write f(x)=x²+κx⁴+d x⁵+o(x⁵) with κ>0,d>0. For any fixed stock T, the two-parameter quintic limit defined in §5 yields actual single-metric joint pair incidences whenever its finite guard inequalities are strict. In particular there exists a fixed four-sum-generic 12-site T and two requests with four distinct endpoints, both endpoints interior in the order, whose parabolic pair windows have strictly separated closures but which are simultaneously realizable by one genuine SPD metric on P_ε for all sufficiently small ε. Therefore the complete parabolic incidence specialization of Theorem A strictly fails in this positive varying-curvature case.

No assertion is made for zero equiaffine curvature or positive curvature stationary to first order, nor that the displayed quintic feasible system is always a full iff for positive curvature.

## 1. Affine meaning of the normalized coefficients

Translations, tangent-axis alignment and a nonzero vertical rescaling give a graph y=x²+a x³+b x⁴+o(x⁴) at any nonflat smooth point. Apply the affine shear X=x+(a/2)y, Y=y. Because dX/dx=1 at zero, the graph remains well-defined, and substitution x=X−(a/2)Y eliminates the cubic coefficient and gives Y=X²+(b−5a²/4)X⁴+o(X⁴). The same transformation preserves C⁵ and gives the claimed quintic coefficient when that regularity is assumed.

For a graph with f''=h>0, equiaffine arclength satisfies ds=h^(1/3) dx. Differentiating the normalized tangent shows det(P_s,P_ss)=1 and
P_sss=−K P_s, K=(3 h h''−5(h')²)/(9 h^(8/3)).
Indeed P_s=h^(−1/3)(1,f'), P_ss=(0,h^(1/3))−h' h^(−5/3)(1,f')/3, and in P_sss the two remaining vertical terms cancel. At the above normalized origin h=2, h'=0, h''=24κ, so K has sign κ. If C⁵, h'''=120d and K_s=h'''/(3h²)=10d there. Reversing x changes the quintic sign but not quartic sign. Invertible affine changes of physical coordinates preserve the entire common-SPD incidence system by congruence of metrics.

## 2. Exact full-stock outsider ratio test

For a strictly convex graph stock with increasing abscissae x_a, let L_ij denote linear interpolation at the requested endpoints x_i,x_j. Fix Q=[[A,B],[B,C]] SPD, and G_Q(x)=A x²+2B x f(x)+C f(x)². Any ellipse equation with these two prescribed zeros can be written on the graph as
F(x)=G_Q(x)−L_ijG_Q(x)+w[f(x)−L_ij f(x)]
for some real w, since the remaining affine linear/constant coefficients are forced by the two endpoint equations.

For an outsider x_a, the denominator f(x_a)−L_ij f(x_a) is strictly negative when i<a<j, strictly positive outside the endpoint span. Put
R_Q(a)=[G_Q(x_a)−L_ijG_Q(x_a)]/[f(x_a)−L_ij f(x_a)].
Then F>0 on all outsiders iff the chosen −w is simultaneously less than each outside R_Q(o), greater than each inside R_Q(h). Equivalently every finite full-stock guard inequality
R_Q(o)−R_Q(h)>0                                  (1)
holds for every o outside and h inside the endpoint interval. If either class is empty, the inequalities are vacuous and such w exists. The SPD quadratic with two distinct zeros has negative value at their midpoint, so the constructed ellipse is genuine. This gives an exact physical criterion without assuming a designated ellipse center or radius.

For the parabola, substitute f(x)=x². The two-node divided difference ratio (using three arguments x_i,x_j,x_a) is A+2B h_1+C h_2, where h_1(x,y,z)=x+y+z, h_2(x,y,z)=x²+y²+z²+xy+xz+yz. Thus (1) is
C(t_o−t_h)(t_i+t_j+t_o+t_h−z)>0, z=−2B/C.
As Q ranges over SPD, z can be any real number. The exact pair window is J_ij=(l_ij,u_ij) with
l_ij=t_{i−1}+t_i+t_{j−1}+t_j if a left outsider and an interior outsider exist, and −∞ otherwise;
u_ij=t_i+t_{i+1}+t_j+t_{j+1} if a right outsider and an interior outsider exist, and +∞ otherwise.
The immediate left outsider and largest interior parameter give the strongest lower bound; the immediate right outsider and smallest interior parameter give the strongest upper bound. Adjacent and extreme-chord pair windows are the whole line. This is the same parabolic criterion as our preceding conic theorem, proved here independently for pair support.

## 3. Negative curvature: uniform metric limit including arbitrary near-singular SPD

Normalize Q by trace: A+C=1, so A,C>0 and |B|≤1/2. For x=εt and fixed distinct i,j,a, the ratio in §2 is the ratio of second divided differences of G_Q and f in the three parameter nodes. By the Taylor expansions
f(εt)=ε²t²+κε⁴t⁴+o(ε⁴),
2x f(x)=2ε³t³+O(ε⁵),
f(x)²=ε⁴t⁴+O(ε⁶),
and the identities (t^r)[t_i,t_j,t_a]=h_{r−2}(t_i,t_j,t_a) for r≥2, the ratio is
R_Q(a)=A+2B ε h_1+(C−κA) ε² h_2+o(ε²).           (2)
Here the error is uniform over all normalized SPD Q and all the finitely many nodes of fixed T. This follows directly from bounded A,B,C, denominator ε²[1+κε²h_2+o(ε²)] and fixed distinct divided-difference nodes. It does not require any fixed lower eigenvalue.

Since κ<0, D=C−κA≥min(1,−κ)>0 uniformly. Define z=−2B/(εD). Divide each guard difference by positive ε²D and use (2):
[R_Q(o)−R_Q(h)]/(ε² D)
=(t_o−t_h)[t_i+t_j+t_o+t_h−z]+o(1),                (3)
uniformly over all normalized SPD Q, including metrics whose z diverges as ε→0. The uniformity is important: all errors in (2) are already uniform because B is bounded, and D has a uniform strictly positive lower bound.

Every physical pair supported by Q therefore has z within a uniform o(1) relaxation of each finite parabolic window bound. If two parabolic windows have a strictly positive gap between their closures, their relaxed windows are disjoint for all sufficiently small ε. This excludes their simultaneous support by **any** normalized SPD Q.

Conversely, for a fixed z in the open parabolic windows of a given request family, set A=C=1/2, D=(1−κ)/2 and B=−εD z/2. The metric is SPD for all sufficiently small ε, and every required guard has strictly positive limit on the right-hand side of (3). Thus the given family is physically jointly feasible. The family is finite, so a single sufficiently small scale works for all its guards.

## 4. Structural touching and full incidence equality

It remains to exclude common metric supports of two open parabolic windows that merely touch at a finite endpoint. By the four-sum-generic hypothesis, equality of a finite upper bound and another finite lower bound entails equality of their underlying four distinct site index sets. If the upper-bound pair is (i,j), then its adjacent successor index pairs are (i,i+1),(j,j+1). They are disjoint because j≥i+2. In the sorted list of these four indices the only decomposition into two disjoint consecutive-index pairs is the original decomposition. The lower-bound pair must therefore be (i+1,j+1). The chords interleave i<i+1<j<j+1.

For small ε, the local graph is strictly convex: f'' is positive near the origin. The interleaving chords cross in their relative interiors. Two crossing chords cannot both be strict pair traces for the same SPD Q. In fact, subtract their two elliptic quadratic equations; their shared quadratic terms cancel, leaving an affine function strictly negative on the two endpoints of one chord and strictly positive on the endpoints of the other. At the crossing point the affine function would have both strict signs. Contradiction. This exclusion is exact at every such stock, with no asymptotic margin assumption.

We have now shown that any physically simultaneous request family has pairwise-intersecting open parabolic windows, for all sufficiently small ε. There are only finitely many request-pair comparisons for fixed T, so the scale may be chosen uniformly over them. A finite family of open real intervals, including unbounded ones, has nonempty intersection iff all pairs intersect. The converse in §3 supplies the physical metric for each such family; because the full set of request families is finite, take the minimum of the finitely many sufficient scales. This proves exact equality of the entire common-metric feasibility system and hence equality of its set-cover/palette optimum.

The four-sum condition is a clean sufficient genericity hypothesis, not claimed necessary. The theorem is about all common-metric families of pair traces, not full ellipse range-space traces of all cardinalities.

## 5. Positive curvature: genuine interior osculating form and quintic model

When κ>0, the cancellation metric Q_0=diag(1,κ) is genuinely positive definite. At d≠0 we may choose d>0 by the reflection described above. For any fixed u,v define the scaled family
Q_ε=[[1,ε²u/2],[ε²u/2,κ+εv]].
For each fixed u,v these matrices remain genuine SPD at sufficiently small ε. Subtract the affine term y from their quadratic restrictions. Since
x²−f(x)=−κε⁴t⁴−d ε⁵t⁵+o(ε⁵),
ε²u x f(x)=ε⁵u t³+o(ε⁵),
(κ+εv) f(x)²=κε⁴t⁴+ε⁵v t⁴+o(ε⁵),
their residual is
G_Q(x)−f(x)=ε⁵[u t³+v t⁴−d t⁵]+o(ε⁵).
Subtracting f from G_Q shifts every ratio in §2 by the same constant 1 and does not change guard differences. The denominator is again ε²[t²][t_i,t_j,t_a](1+o(1)). Consequently the scaled guard differences have limit
(t_o−t_h)[u+v S(i,j,o,h)−d H(i,j,o,h)],            (4)
where S is the sum of the four indicated t-parameters and H is their degree-two complete homogeneous symmetric polynomial (sum of the four squares and six pair products). For a finite family, if every right-hand side of (4) is strictly positive, the family has one actual common SPD metric Q_ε at all sufficiently small ε.

This is a genuine new two-parameter osculating model. The positive sign permits cancellation of the whole quartic leading profile; the strict negative sign in §3 forbids such cancellation even as the SPD metric tends to its singular boundary. We do not assert a necessity statement exhausting possible variable or unbounded (u,v) at positive curvature.

## 6. Explicit positive curvature witness incompatible in the parabolic limit

Take N=12 and t_i=i+2^i/2^24, i=0,...,11. This is four-sum-generic: two distinct four-index sums either differ in their integer part and the perturbations total less than one, or have equal integer parts and differing binary sums. Consider the two nested, four-distinct-endpoint interior requests (1,8) and (2,4). On the unperturbed integer stock their respective parabolic windows are (16,20) and (10,14); the small perturbation preserves positive gap between their closures. Hence no single parabolic metric supports both.

Take u=−251d, v=136d/5. For d=1 and unperturbed integer t, the 24 finite signed guard margins sign(t_o−t_h)·[u+v S−H] for (1,8) have minimum 4/5, attained at o=0,h=7; the nine for (2,4) have minimum 24/5. This finite exact calculation is checked independently below on the actual perturbed t as well. To verify stability directly, each parameter changes by ≤1/8192; the |v ΔS| term is ≤(136/5)·4/8192 and the change of H (ten degree-two terms, arguments in [0,12]) is ≤10·24/8192, together <1/20. So all signed margins on T exceed 1/2. Multiplying by any d>0 preserves strict positivity. By §5 both requests have a common SPD physical metric on P_ε for sufficiently small ε, proving Theorem B. This witness demonstrates a true change of joint compatibility not merely a change in limiting coordinate normalization.

## 7. Independent exact controls and scope

Four negative-quartic polynomial graph stocks y=x²+κx⁴+d x⁵ at tiny rational ε use 6,8,10,12 four-sum-generic rational parameters. The checker forms every actual full-stock outsider ratio row. It certifies all finite representative open line-window metric cells by exact rational SPD metrics, and all strictly separated window request pairs by interval bounds over the entire allowable variable A/D∈[0,−1/κ] (thereby excluding *every* SPD choice, not numerical sampling). Structural equal-bound conflicts are exact crossing requests. It verifies strict convexity via every triple determinant. The total positive checks are 1,730 actual pair supports and 10,656 guard rows, with 1,488 strictly separated exclusions and 94 structural crossing exclusions. Separately the positive-quartic actual polynomial stock verifies both nested requests and all 33 guard rows by the single explicit rational SPD matrix, with minimum ideal signed guard margin greater than one-half. The strict limiting proof handles the broader C⁴/C⁵ classes.

No claim of external novelty or of a new universal coefficient for arbitrary smooth curves. The theorem exhibits a sharply defined local differential-geometric mechanism for exact pair-incidence preservation and failure.
