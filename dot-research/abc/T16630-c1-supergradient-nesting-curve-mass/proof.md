# C1: supergradient nesting removes the grazing surface of possible hard mass

This is an improvement of 360–361. In any fixed tame C^2 prescribed-radius family of physical ordinary balls over a two-dimensional center surface, a one-dimensional actual data image contains all potentially leading-log hard mass. In particular the two-dimensional grazing contact image exhibited in 361 cannot by itself contribute where it occurs on an open eikonal patch. This conclusion is not the unrestricted C1 theorem.

## 1. Setup and theorem

Let M be a C^2 embedded two-dimensional surface with finitely many extendible definable graph charts in one fixed o-minimal expansion of the real field, and let Sigma be a fixed compact allowed center locus in M. For the definable dimension statements below assume Sigma is definable (the upper bound also applies to any compact subset with the corresponding image containment qualification). Let r>0 be one fixed C^2 definable radius field defined on a surface neighborhood of Sigma. Each allowed query is the real ball B(c,r(c)) for c in Sigma, not arbitrary radii at a given center. Denote a=grad_M r.

Let E be the interior in M of the set {c:||a(c)||>=1}, using the neighborhood of Sigma where r is defined. Thus E is open and definable, and each point of E has a whole chart neighborhood satisfying this supergradient inequality. Every point with ||a||>1 belongs to E.

At non-grazing stationary boundary contacts ||a||<1 use p_± and H_± in 360–361. Define a new exceptional physical image Y as the union of:

(i) all p_±(c) for c in Sigma, ||a||<1, H_± PSD-singular;
(ii) all grazing p(c)=c-r a(c) for c in Sigma, ||a||=1, c notin E.

The second category may include some safe contacts; it is a conservative exceptional set. Y is compact: a limit with ||a||<1 has the same closed PSD-singular condition; a non-grazing sequence converging to ||a||=1 cannot enter E, because every member with ||a||<1 lies outside the open E, so its limit grazing contact is in (ii). Grazing limits in (ii) also remain outside E. In a finite compact center chart cover the same argument proves the union closed; all positions are bounded. Both categories are definable when Sigma is; hence Y is compact definable.

**Theorem.** For every delta>0, arbitrary actual finite stocks whose labels lie at distance >=delta from Y have uniform strong net size

    O_delta( R [1 + ln B_s(cR)] ) = o_delta(R ln R),           (1)

where R=N/k and constants depend only on the fixed geometry and delta. Here B_s is the fixed-order Davenport–Schinzel overhead from T11390. Moreover dim Y<=1, including the grazing part. Consequently for any empirical weak limit mu of stocks, for every sequence of thresholds with R tending to infinity,

    limsup tau(P_N,k_N;Sigma,r)/(R ln R) <= mu(Y).             (2)

For iid stocks this holds almost surely for all thresholds and prefixes simultaneously. For example any fixed law charging no definable curves or points has leading logarithmic coefficient zero. This includes absolutely continuous data in R^3 and any data law absolutely continuous with respect to two-dimensional area on a regular surface, even the grazing surface of 361, because dimension-one definable sets have zero two-dimensional Hausdorff measure. No data-side regularity is needed for the general bound (2).

The proof works for general tame charts and radius fields, not just semialgebraic ones: unlike 360's fat-cap branch, all retained positive contacts are non-grazing or are handled by the new monotone flow argument. Open, closed and repeated labels are included via finite representative perturbation.

## 2. New local supergradient lemma: physical balls nest along the radius-gradient foliation

Fix o in E. Choose a compact extendible small chart neighborhood contained in E, so ||a||>=1 on it. The C^1 tangent vector field

    X=a/||a||²

satisfies dr(X)=1 and ||X||<=1. A local C^1 flow box, with a transverse level arc of r, gives a C^1 diffeomorphic parameterization c(x,y), with x in a bounded open interval, y in (-h,h), and

    r(c(x,y))=r(o)+y,     d_y c=X.

Take a slightly enlarged vertical flow box containing a smaller intended query patch and having bottom and top at fixed levels y=-h,h; ensure the flow is defined on these closed intervals. Such a box follows from the ordinary C^1 local flow theorem because a is nonzero; its transverse section can lie in r=r(o) by the implicit function theorem. All chart functions used to define positions and powers in the original physical chart are fixed definable functions. We do not assume the entire flow map itself is definable.

For fixed x and y1<y2 the center displacement is bounded by the path length, at most y2-y1, exactly the radius increase. Therefore the **actual Euclidean balls are nested**:

    B(c(x,y1), r(o)+y1) subset B(c(x,y2), r(o)+y2).            (3)

For open balls, the strict inequality for an included point survives the triangle inequality; for closed use non-strict. This geometric nesting is scale-free and exact. It holds even on ||a||=1 where the Hessian has a grazing zero direction, and without any curvature assumption.

A query over this flow box is thus a lower/upper threshold in the vertical coordinate for each actual data label. To apply the partial-graph-envelope net theorem we next show uniform piece/crossing complexity without requiring definability of the flow coordinates.

## 3. Genericization in the original physical chart

Fix any finite original stock. Select one representative center in the smaller flow patch for each distinct nonempty original trace (or for every nonempty heavy trace, which is enough). These finitely many representatives are fixed throughout. Make all representative comparisons strictly correct and sites distinct by the actual radial micro-perturbation from 360 §6: at equality the site p is uniformly away from the anchor and moving it infinitesimally along p-o strictly increases its true squared distance to every center in the sufficiently small patch; use outward for originally open and inward for originally closed. Preserve already strict comparisons. There is then an open set of permissible auxiliary site configurations. Every original representative has the same included label set, and the final selected label subset transfers back.

Within that open set choose generic auxiliary physical sites as follows. Use the original definable surface chart slightly beyond the flow box. For p, the true power is F_p(c)=||p-c||²-r(c)². At any physical zero in the flow box,

    d_y F_p = -2(p-c)·X - 2r <= 0.

Equality requires ||a||=1 and p-c=-r X=-r a. These grazing sites are the image of a fixed definable map from a dimension-two chart, hence form a definable dimension<=2 subset of R³ with Lebesgue measure zero. Choose every perturbed site outside this entire exceptional image. Then at every zero in the flow box, including bottom and top, d_y F_p<0, so there is a unique boundary crossing on a vertical fiber if there is any; its threshold is C^1 by the IFT.

Also choose sites so every pair of true zero curves F_p=F_q=0 is transverse in the original chart, and every triple has no common zero there. To justify availability in any permissible open label perturbation neighborhood: on the joint pair incidence space the map (c,p,q)->(F_p,F_q) has rank two at every common zero, since the derivative in each independent site coordinate is 2(p-c), respectively 2(q-c), nonzero because r>0. The 0-set is a C^1 (indeed C^2 in original graph coordinates) manifold of dimension six, and its projection to the six site coordinates has a parameter critical value precisely when the two c-gradients are dependent. Sard's theorem in equal dimensions (C^1 suffices) gives a null exceptional set; countably many local charts suffice even if the extended chart is open. The same argument for triple incidence yields a C^1 manifold of dimension eight projecting to nine site coordinates, hence a null image by local Lipschitzness. Every finite pair/triple can be made generic simultaneously, by the finite union of these null restrictions. This is a genericization of actual cap powers, not fictitious independent graph shifts.

For each generic pair, its common-zero set in the original definable chart is discrete, hence finite, with a uniform bound s independent of sites by the uniform finite component theorem in o-minimal geometry. This absolute finite bound also applies to its subset in the possibly non-definably parameterized flow box. Every resulting pair of threshold graph functions has at most s intersections and all are simple, because transverse boundary curves remain transverse under a C^1 diffeomorphism and have finite threshold derivatives. No triple threshold intersection exists. This is precisely the geometric genericity needed for the envelope construction.

## 4. Finite domains despite a possibly nondefinable flow

Put f_-(p,x)=F_p(c(x,-h)), f_+(p,x)=F_p(c(x,h)). By the nesting and strict derivative at all zeros, on the interior vertical interval each site is in exactly one of the following regimes at a given x:
- f_-<=0: its cap contains every interior y;
- f_->0 and f_+<0: its cap is exactly y>g_p(x) for one C^1 threshold -h<g_p(x)<h;
- otherwise: its cap contains no interior y (this includes f_+=0 with f_->0).

These are exhaustive: if f_-<=0 then the cap contains all interior y by (3), with strict entry immediately after a bottom equality. It cannot later leave. If f_->0, any interior entry requires a unique strictly decreasing zero crossing, and then strict negativity at the top unless crossing exactly there (no interior inclusion). The open auxiliary comparison is exactly correct under these regimes.

The bottom and top flow arcs are pieces of the fixed level curves r=r(o)±h. Shrink the original local chart so some coordinate derivative of r never vanishes; each such level arc then lies on the graph of a definable C^2 function over the other chart coordinate. Choose the flow box small enough that each level arc is one such graph segment. Even if its x parameter is not definable, it is a homeomorphism of an interval onto this segment; in the other chart coordinate the segment is a definable interval with its two real endpoints. Consequently the signs of F_p on these level arcs have uniformly bounded numbers of components, as uniformly definable families in the original chart. Reparameterization by x preserves their component counts. In particular {x:f_->0,f_+<0} is a union of at most L open intervals, for a fixed L independent of sites, and {x:f_-<=0} is a union of at most L intervals or singleton pieces, with their exact endpoints allowed.

For the first (full) category treat each interval or singleton as a selectable piece label, attached to its original site. On the finite representative x positions its membership is a contiguous subsequence. Select one piece containing the earliest unhit heavy x whose rightmost contained representative is furthest right. At the next earliest unhit heavy x, none of the earlier witness's containing pieces can recur: they all end no later than the chosen furthest-right representative. Each heavy witness charges at least the allocated threshold many distinct pieces, and every site has at most L pieces. Therefore O(L N/k) pieces suffice to hit all heavy full-category traces at the appropriate threshold. This elementary 1D interval greedy argument handles all endpoints by working directly on the finite ordered representatives, including multiple center representatives with the same x.

For the partial threshold category, make each open-interval domain a separate piece label attached to its site. Reflect y if necessary to get lower graph regions of the form y<g. Every finite representative contained by a partial piece has its x strictly inside that piece's domain. Trim the domains slightly to bounded open intervals preserving all such included representative comparisons; choose their endpoints mutually distinct and avoiding all finite graph crossings and representative x positions. This can only remove inclusions not needed by the representatives, and cannot add an inclusion. Ignore pieces containing no representative if desired. For generic perturbed sites, distinct labels' graph crossings were already simple and bounded by s, triples absent. Different pieces of the same site have disjoint domains. Thus the trimmed graphs meet exactly the required generic hypotheses of T11390 §2's partial-graph-envelope sampling-and-repair argument after its preliminary genericization step. The assumption there of uniform crossings under arbitrary vertical shifts was used solely to achieve that preliminary step; no shifts are used after it. In the present proof we achieved actual physical genericity directly, so the remainder applies with the bound s just established on unshifted crossings. This yields O_s(R'[1+ln B_{s+2}(R')]) selected partial piece labels, at any given absolute heavy threshold, where R' is the total piece count divided by that threshold. 

For clarity the machinery used after genericization is purely combinatorial/analytic in the resulting graphs: maximal envelope cells are defined by at most three labels, contain all labels of a missed trace in a single conflict list (including endpoint transitions), have expected count controlled by Davenport–Schinzel sequences, and their conflict repair uses bounded VC dimension from finitely many pair crossings/domains. It requires no definable formula for the graph itself, and no bound on crossings after another hypothetical shift. All its hypotheses hold here; see T11390 §2 for the detailed sampling proof.

A representative heavy in the original local family has at least half its included labels in the full or partial category. Use integer ceilings and union the two category nets; k small is absorbed in O(R). Map selected pieces to their attached labels, and from auxiliary sites back to the original stock. The union hits every original heavy representative, and hence every heavy original trace in the local query patch. We have proved (1)'s sublog form locally at every o in E, without needing any exclusion of data labels there.

## 5. Remove only the lower-dimensional exceptional images

At any o outside E, cases are as follows. If ||a||<1, the stationary sites are non-grazing. Those with PSD-singular H belong to Y and their small neighborhoods can be excluded for good data with dist(p,Y)>=delta, exactly as in 361. The others are PD non-grazing pseudo-disks or negative Hessian direction graph classes, handled by 360; transverse cases are the same. If ||a||=1, the single grazing stationary site belongs to Y, so exclude its small neighborhood even if its particular Hessian is safe, and use transverse graph classes on the rest. Case ||a||>1 is impossible outside E by continuity. Thus every point outside E has a fixed local sublog net for the good data, and every point inside E has the new local sublog net for arbitrary data. Compactness of Sigma gives finitely many such local patches at fixed delta; their union proves (1).

For dimension, the non-grazing part in (i) has dim<=1 by the exact differential rank identity (5) of 361. The grazing center set in (ii) lies in the boundary of the definable open set {||a||<1}: it is outside the interior of its closed complement and lies in that complement. A definable open set on a two-dimensional manifold has boundary dimension<=1 (cell decomposition). Its grazing map p=c-r a is C^1 and definable; image dimension cannot increase. Thus both parts have dimension<=1, and so does Y. For any possibly nondefinable compact allowed Sigma, apply these dimension arguments on the fixed full definable chart neighborhoods, not on Sigma itself: the restricted Y is contained in a finite union of dimension<=1 definable full-chart images; compactness of the restricted Y remains true, so in particular its Hausdorff dimension is <=1 and it is area-null. We do not claim the restricted Y itself is definable if Sigma is not.

Finally apply the same threshold splitting proof of 361 §5/T11540 to (1): good labels outside a fixed closed delta-neighborhood of Y get negligible leading coefficient, bad labels use the unrestricted sharp b=1 3D ball upper from main 09-switch.tex thm:profile; split k by ceil(eta k),ceil((1-eta)k), use weak convergence and Portmanteau, then delta↓0 and eta↓0. This yields (2), and the one iid empirical weak-convergence event gives all prefix/threshold sequences simultaneously. Area-nullity of dimension-one definable sets follows by finite C^1 stratification and countable local Lipschitz curve covers. It is valid in the arbitrarily rotated data carrier, not just the center surface.

## 6. Why this advances beyond 361

The semialgebraic generalized cylinder of 361 §4 with r=1+u and ||a||=1 has a genuine two-dimensional dangerous contact image for the raw PSD-singular criterion, but every center is inside an extendible open eikonal patch E. It therefore has an all-stock sublog upper by the new flow lemma, irrespective of whether data are concentrated on that full grazing image. This is a precise necessary-not-sufficient separation for 361. The refined one-dimensional exceptional image includes actual non-grazing focal images and genuine transition curves approaching them. It does not prove that even a full mass on Y yields logarithmic hardness; nor does it give a global linear net or solve unrestricted C1/C2. It identifies a substantially smaller, geometric bottleneck for fixed two-parameter physical ball families.

Native controls verify exact nesting and monotonic memberships in genuine prescribed-radius Pythagorean-hodograph cylinders (both equality-gradient and supergradient cases), with no approximate lifted query treated as a ball. Analytic genericity and graph-envelope transfer are proved independently above.
