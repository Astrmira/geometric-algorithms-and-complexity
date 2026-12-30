# Arbitrary finite metric compatibility tables on a fixed, arbitrarily short rotation arc

## 1. Geometry theorem (scope)

Fix an ellipse axis ratio strictly greater than one, or equivalently fix 0<r<1 in the trace-one SPD shape disk
    Q(x,y)=(1/2)[[1+x,y],[y,1-x]], x^2+y^2<1.
Allow only shapes on a prescribed nonzero closed short arc A of the radius-r circle, with angular length less than pi/2. This is an arbitrarily small fixed range of rotation angles of the fixed-axis-ratio ellipse. Centers and positive common scaling of the semiaxes are free per query, as in metric palette problems; overall size is not fixed.

**Theorem.** Given any finite family S_1,...,S_m of nonempty subsets of a finite k-element index set [k], there is one rational affine-general-position stock of
    4m + sum_i |S_i|
true planar labels, m designated pair requests (one request selects its two labels strictly and excludes every other stock label strictly), and distinct representative allowed metrics Q_1,...,Q_k on the prescribed arc, with the following exact properties:
1. On representative metrics, request i has a selecting physical ellipse under Q_j iff j is in S_i.
2. For every nonempty subfamily I of requests, one common allowed metric realizes all its requests iff intersect_{i in I} S_i is nonempty.
3. The exact minimum number of allowed metrics needed to realize all requests equals the least number of indices J subset [k] satisfying J intersect S_i nonempty for all i. A metric palette achieving this cardinal can be chosen from the representative Q_j; allowing all other metrics in the continuous arc cannot improve it.
4. If one drops the restriction to the fixed ratio arc and permits the whole SPD disk, every request admits the same round metric Q=I/2 on this very stock.

Thus the finite common-metric compatibility complex can be arbitrary on an arbitrarily narrow orientation interval (choose a representative index for each desired maximal compatible subfamily). The unbounded minimal-intersection example of the preceding ellipse circle/arc Helly failure packet is the special family S_i=[m] minus {i}. This theorem is geometric exact incidence and metric-palette realization, not an algorithmic complexity statement. It concerns specified pair requests (not all pairs of the stock), fixed axis ratio but variable size, and not arbitrary unconstrained SPD shape compatibility (which is convex as in preceding Helly results).

## 2. Choose orientation windows and implement their complements by strict halfplanes

Choose k distinct interior shape orientations z_j on the allowed arc A, ordered along the arc. Take disjoint open small subarcs W_j with center z_j, entirely inside A, and slightly enlarged open arcs V_j containing their closures, also pairwise disjoint and inside A. All angular lengths can be as small as desired. We use the representative metric Q_j=Q(z_j). For each row S_i we want local feasible orientations to be exactly union_{j in S_i} W_j within A.

The complement in A of these disjoint allowed windows is a union of |S_i|+1 closed angular intervals (including the intervals before first and after last window). Extend the first and last forbidden intervals slightly outside the endpoints of A, still in a short arc of length less than pi. Their closed-cap halfplane description now has strict exclusion margins at the endpoints of A as well. Denote the resulting forbidden intervals by K_{i,l}. For a forbidden interval with endpoint unit directions a,b along their short arc, define n=a+b and threshold tau=r(1+a·b). Then
    n·(r a)=n·(r b)=tau.
The strict halfplane n·z<tau excludes exactly the closed cap interval between these endpoints on the radius-r circle. Indeed a+b points along the midangle and n·z is |n| r cos(angle from midangle), at least tau on the short arc, strictly greater within, and smaller outside. Its homogeneous shape inequality is
    L(Q)=tau tr(Q)-n_1(Q11-Q22)-2 n_2 Q12 >0.       (1)
All norms of these 2D directions are nonzero and tau>0 since intervals lie in a short arc.

All these halfplanes strictly contain a **single opposite ideal anchor** on the boundary of SPD shape disk, opposite the central direction of A: its dot product with every forbidden interval's n is negative, while tau>0. This holds simultaneously for the finite row family; choose an ideal anchor from a rational pair unit direction nearby, preserving strict inclusion. All halfplanes are nonredundant (they exclude an internal subarc of radius r). Thus each row's whole local feasibility region is a convex intersection of ideal-anchored halfplanes in the SPD disk, although its intersection with the fixed-ratio circle is the desired disjoint union of windows. The round shape Q=I/2 strictly satisfies all such halfplanes because n·0=0<tau.

These are true whole-circle inequalities; no approximation by angular bins is used.

## 3. Physical local realization via exact pair guards

Use the local ideal-anchored pair metric-feasibility theorem proved in c4_pair_metric_helly_sharp_gadgets. For clarity its constructive facts are:
- In a pair chart with selected sites +/-e1, normalize Q to [[1,b],[b,c]], c>b^2. Any strict selecting ellipse can be shrunk then contracted about one selected site to an empty ellipse through both selected sites; conversely expand that slightly to select them strictly.
- An exact through-pair ellipse has score u^2+2b u v+c v^2+ell v-1. A lower guard (0,-v0), v0>0, and an upper guard (u,v), v>0, induce exactly one co-feasibility inequality c>m b+h if
      u=-m(v+v0)/2,
      v=(1/v0-m^2 v0/4)/(h+m^2/4),
  where h>-m^2/4 and v0 small. For finitely many constraints choose shared v0 with all |m|v0<2. A common ell exists exactly when every guard inequality holds strictly.
- Any nonredundant homogeneous metric halfplane L(Q)>0 with L(Q_anchor)>0 can be put in this chart as c>m b+h by dividing by the positive first diagonal entry. Nonredundancy gives h>-m^2/4.

Apply this to each row's |S_i|+1 forbidden halfplanes with the common anchor direction. A local row gadget consists of the pair, one lower guard, and exactly |S_i|+1 upper guards: total |S_i|+4 physical labels. Its feasible metrics in the fixed-ratio arc are precisely the union of the designated W_j open intervals. The entire SPD feasible region includes the round point. For each j in S_i, choose an actual ellipse under the representative metric Q_j passing through the pair and strictly excluding all its local guards (midpoint between strict lower/upper ell bounds), then enlarge radius slightly to put pair strictly inside; choose one additional round-metric actual selector too. All these are true selecting ellipses with finite physical extent, and the finite margin conditions are strict.

For an arbitrary given real orientation arc/ratio, the local construction may initially use real angular coefficients and guard coordinates. Rational stock follows by perturbation below; the witness metrics are allowed to be real. For rational radius and rational angle endpoints one can obtain rational local guards, metric witnesses and selecting ellipses exactly as in the replay.

## 4. One global stock, global continuous exclusion and exact retained compatibility

Translate all local gadgets extremely far from one another, using a separation bound on all finitely many selecting ellipse centers/radii and guard positions. The actual local selecting ellipses under each chosen Q_j and Q_round now strictly exclude every label outside their own gadget. All translations preserve metric shape/ratio. Thus each representative metric Q_j selects every request whose S_i includes j on the *same* global stock (separate ellipse query per request), and the round point selects every request. Do not infer the local feasible region remains unchanged everywhere after adding other gadgets; additional excluded labels can only shrink it, which is sufficient for the incompatibility part.

We want robustness to rational affine GP perturbations while preserving exact joint compatibility. For each row i the complement of union_{j in S_i} V_j in A is compact, and every point there lies strictly inside some original forbidden K_{i,l} (including endpoints of A due slight extension). Therefore the corresponding original homogeneous halfplane inequality (1) fails below -eta_i for some uniform eta_i>0. To see this, use positive continuous lower bound of the maximum of the finite forbidden excess functions on that compact complement. Equivalently trim each forbidden cap at its two ends to the closed complement of the enlarged windows; it is strictly inside the forbidden cap. Also every chosen representative Q_j with j in S_i satisfies all row inequalities with strict margin. The round point satisfies all strictly.

Choose translated pair endpoints rationally in general position, preserving strict local chart directions and separation; if initially irrational, approximate pairs slightly too. Perturb all guards to rational affine GP in sufficiently small neighborhoods, keeping the two sides of the pair chart unchanged in sign. The exact local linear guard inequalities are continuous homogeneous functions of Q and guard coordinates (and pair chart if perturbed). For upper guard (u,v), common lower (u0,v0), v>0>v0, their condition in the unnormalized pair chart is
    G(Q)=2(u-u0)b_raw +(v-v0)c_raw
        -[(1-u^2)/v-(1-u0^2)/v0] a_raw>0.
Originally G=k L for known positive scale k. Perturbations can be chosen so corresponding normalized affine coefficient differences of G'/k and original L on trace-one shape coordinates have entrywise l1 sum <eta_i/2, uniformly on the closed unit disk. This is a global shape-space inequality, not a check only at sampled orientations. Therefore the perturbed local pair feasibility region on allowed arc is still a subset of union_{j in S_i} V_j. Every selected central/private metric ellipse and round ellipse has strictly correct actual full stock scores before perturbation, and thus continues to select the same pair after sufficiently small perturbations. Finitely many strict inequalities suffice. Rational GP choices avoiding all lines through previously fixed pairs of labels exist in every sufficiently small open neighborhood; choose them successively, or generic perturb all. Separation and all feasibility/exclusion margins persist. These arguments also handle an initially real arc/ratio.

Consequently on the single rational GP stock:
    S_i does contain j ==> Q_j truly realizes i;
    some allowed Q truly realizes i ==> its orientation is in union_{j in S_i} V_j.
All V_j are mutually disjoint and their centers Q_j remain actual allowed metrics. A metric Q_j with j not in S_i is outside that union, hence cannot realize the request by the necessary guard inequality. Joint feasibility for any nonempty request subfamily I is now exact: if a common allowed shape exists, it lies in one unique V_j, so that j belongs to every S_i in I; conversely a common j gives the actual witness metric Q_j for all those requests. No extra orientations can create additional common compatibility. Any permitted palette metric serving any requests lies in one V_j and can be replaced by the representative Q_j which serves every one of those same requests. Hence minimal cardinality of a permitted palette equals the stated minimum index count. This proves all theorem items by direct finite geometric trace equivalence.

## 5. Exact control on an arbitrary small rational arc

The replay parameterizes the short arc using rational unit directions
    a(t)=((1-t^2)/(1+t^2),2t/(1+t^2)),
    -s <= t <= s
with s=1/100, 1/1000, or 1/10000. Parameter order agrees with short angular order. Choose k centers t_j spaced 2s/(k+1) apart, W_j of parameter halfwidth w=spacing/6, V_j halfwidth 2w. Forbidden intervals between allowed W_j and beyond arc endpoints have rational endpoints. Their halfplanes use unnormalized sum of endpoint directions, preserving exact rational coefficients. A complement gap's *trimmed core* outside enlarged V_j is a strictly inner rational parameter interval. For a short forbidden angular interval, the dot product with the endpoint-sum normal is minimized over this trimmed core at one of its two endpoints (cosine decreases toward either end away from middle). Hence both endpoint exact inequalities certify its whole continuous exclusion with positive margin. The replay verifies every original cap endpoint identity, both trimmed endpoint positive margins, and each admitted center's strict opposite gap for every forbidden halfplane. This is not an orientation sample mesh.

The replay then constructs each actual local pair and lower/upper guards from exact rational inverse formulas, all allowed central metric ellipse witnesses and a round witness per row, distant clusters, and rational GP perturbations with exact normalized homogeneous coefficient l1 error <eta_i/2 on the entire closed disk. Every final choosing ellipse's full stock scores are verified exactly. Finally small input incidence tables are independently checked for all subfamily intersections and the minimum representative column count. The geometric theorem's continuous exclusion makes these finite table results exact for the permitted continuous rotation arc, not just its k marked centers. No complexity-theoretic claim follows or is used here.

The three controls are the 7-line Fano incidence table, an 8-row six-column mixed cycle/parity table and an independent seven-row six-column mixed table. They have minimum allowed palette 3,4,3 respectively, while unrestricted round metric covers all requests in each.
