# Linear nets for fixed one-parameter ball families under tame/quasianalytic regularity
Status: exact O(N/k) theorem, with a matching lower for every nonconstant regular C² center arc when radius is fixed. This strengthens352/353's distinction when radius itself is a prescribed single-parameter function.

## Theorem
Let B(t) be the actual ordinary ball centered at c(t)∈R³ of given positive radius r(t), where t lies on one fixed real interval or finitely many such parameter pieces. Suppose either:
(i) the parameter domain, center function and radius function are definable in a fixed o-minimal real expansion; or
(ii) the domain is compact [a,b], c and r extend to a neighborhood of it in a fixed quasianalytic Denjoy–Carleman Roumieu class of log-convex full derivative weights M_j, M_0=1, sum M_(j-1)/M_j=infinity (as in353).
Then for every N-label stock and threshold 1<=k<=N the family has a strong net of size O_{family}(N/k), supporting open or closed balls. The radius is prescribed as a function of the one parameter, not an additional independent query parameter.

If r(t) is any fixed positive constant and c contains a nonconstant C² regular arc, the worst-case net lower is Omega(1/epsilon), whether or not the center curve is tame. Therefore every fixed nonconstant compact extendible QA center curve, or infinite definable center curve, has the sharp linear order Theta(1/epsilon) for congruent balls. In contrast,353 supplies a single nonquasianalytic Beurling curve with all-congruent unit balls requiring Theta((1/epsilon)ln(1/epsilon)). This yields the strongest fixed-radius one-dimensional regularity phase. Arbitrary radii chosen independently at the same center are a different query family (352's sublog bound still applies there).

More generally any fixed definable set of ball parameters (c,r)⊂R³×(0,infinity) of o-minimal dimension at most one has the O(N/k) bound by finite curve parametrizations. A finite radius palette on a fixed tame/QA center curve also has linear order (take finite union). No lower for all prescribed varying-radius families: they can be nested.

## 1. Uniform interval components
Each data point p contributes the parameter membership set

    E_p={t: ||p-c(t)||²-r(t)²<0}

(with <= for closed balls). In the definable case the set of (p,t) for this membership is a fixed definable set. Uniform connected-component finiteness for definable fibers gives a constant C such that each E_p is a union of at most C real intervals, including singleton intervals and half-open/unbounded intervals. See Michel Coste, *An Introduction to O-minimal Geometry*, https://arxiv.org/pdf/2611.32426 , printed p.30 Theorem 3.12 (with Proposition 3.11), directly for this family. No changing description degree with stock size. Any definable one-dimensional parameter set (c,r) decomposes into finitely many curve parametrizations and points via Theorem 6.6, so the same conclusion per parameter piece applies.

For the compact QA case all powers lie in the fixed finite-dimensional vector space

    W=span(1,c_1,c_2,c_3,||c||²-r²).

Its functions are in the same QA class because log-convex derivative weights give M_a M_b<=M_(a+b) and the Leibniz rule, as353 §1. Every nonzero function in W has finitely many zeros on the compact parameter interval and finite order at each zero (Denjoy–Carleman uniqueness, extension past endpoints). There is a UNIFORM finite bound on the number of distinct zeros of any nonzero function in W, independent of its coefficients, as follows. Normalize coefficients in a fixed independent basis to unit Euclidean norm. If there were a sequence with unbounded zero counts, pass to a convergent coefficient subsequence yielding a nonzero limit f in W, with uniform convergence of each derivative on any slightly larger fixed compact subinterval. The finitely many zeros of f have finite multiplicities m_i. Around each such zero choose a disjoint small interval on which f^(m_i) is bounded away from zero; allow extension slightly past compact endpoints if needed. Uniform derivative convergence then makes each sequence function's m_i-th derivative nonzero there, hence at most m_i distinct zeros there by Rolle. Outside these neighborhoods f is bounded away from zero on the compact domain, so eventually no zeros there. Contradiction. This proof uses fixed-dimensionality and quasianalyticity, not analytic complex estimates or closure under all derivatives of the QA class.

The zero bound implies a uniform bound on membership interval components for strict negative or nonpositive powers, including possible isolated zero roots in the closed case. Identically zero powers give E_p empty (open) or full parameter interval (closed) and cause no problem. Thus the all-label component count is at most C N in either case.

## 2. Exact interval greedy, counting labels and endpoints
For each p, represent E_p by its disjoint connected components (intervals with their true endpoint inclusions); these form a finite interval bank of M<=C N pieces. At each parameter with at least k covering data labels there are at least k pieces containing it, and conversely because the components of each p are disjoint. Partition the line's parameter domain at all piece endpoints into a finite ordered sequence of open intervals and singleton endpoint cells, including the two outer intervals where applicable. Membership in every component is constant on each cell, and the cells occupied by one interval are consecutive. This explicitly deals with strict/closed/half-open endpoint ties and arbitrary unbounded intervals.

Repeatedly take the leftmost heavy cell not covered by a selected interval piece. Among all pieces containing it choose one with the rightmost END CELL in this order, and cover its consecutive cells. At the chosen cell there are at least k covering pieces. None of those pieces can contain any future selected cell, because all end at or before the chosen piece's last cell, and the future first uncovered heavy cell is strictly beyond that cell. Therefore charge k distinct previously uncharged pieces to each choice. There are at most floor(M/k) choices. Selecting the underlying stock label of each chosen piece (discard any repeats) covers all heavy query parameters with actual labels. This is a true strong net; it does not require selecting any point outside P or approximating sphere traces. Finite unions of parameter pieces use the union of their nets.

## 3. Matching fixed-radius lower on any regular C² arc
Let a C² arc c(t) have c'(t0) nonzero and let r>0 be fixed. Choose a sufficiently short compact subinterval about t0 on which a fixed unit tangent projection e·c'(t)>=v>0. Thus for points t,s in the subinterval,

    ||c(t)-c(s)|| >= v |t-s|.

Continuity of c'' gives a modulus omega(ell)→0 as the subinterval length ell→0. At each t choose a unit vector n_t perpendicular to both c'(t) and c''(t) (possible in R³ regardless of their proportionality). The integral Taylor remainder in that subinterval gives

    |n_t·(c(s)-c(t))| <= (omega(ell)/2)|s-t|².

Take ell small enough that r omega(ell)<=v²/2. Then the boundary point q_t=c(t)+r n_t belongs to the radius-r sphere about c(t), but for every different s in the subinterval

    ||q_t-c(s)||²-r²
      =||c(s)-c(t)||² -2r n_t·(c(s)-c(t))
      >= (v²/2)|s-t|² >0.

For any finite number N of distinct t_i in the arc, move each q_(t_i) a sufficiently small positive distance inward along its own n_(t_i), keeping all other strict exterior inequalities by finiteness and continuity. The resulting actual p_i lies strictly in its own radius-r ball and strictly outside every other selected query ball. These data points must be distinct because of these trace signs. Thus all N singleton queries force net size N when k=1. Taking N=floor(1/(2 epsilon)) (for small epsilon) yields the stated Omega(1/epsilon) lower with actual distinct data points, fixed radius, and no genericity or global convexity assumption. A nonconstant smooth curve has some regular subarc by the mean value theorem and continuity of derivative; an infinite definable one-dimensional carrier has a regular C² cell arc by finite cell decomposition. This proves the sharp fixed-radius order in the tame cases.

## 4. Scope and connections
Classical uniform fiber finiteness and the QA zero property are established ingredients; the interval charging is elementary. The theorem uses a prescribed single parameter for the whole ball, not merely for its center with radius independently varying. If radius varies freely on a curve, apply352/354 instead. Nonconstant prescribed variable-radius families need not attain a linear lower; the singleton argument uses exact fixed r. The congruent full-log nonQA curve of353 shows a genuinely sharp difference in possibility despite ultradifferentiable regularity. No C1 simultaneous polynomial stock-window or C2 short-bit closure asserted.

## Native controls
Independent exact controls: (1) true c(t)=(t,t²,t³), r(t)=(2+t)/8 balls with rational three-dimensional stocks. Exact degree-six Sturm isolation of all membership crossings gives ordered open-interval cells and true singleton boundary cells; both strict and closed membership interval banks are greedily covered at every threshold with explicit disjoint charge and true selected-label coverage checks. (2) actual radius-1 balls along small regular cubic arcs with data points offset along their unit binormals and slightly inside; outward dyadic square-root intervals rigorously verify every true pairwise distance sign, own ball only. These test endpoint logic and the physical singleton mechanism; the uniform interval bound in arbitrary QA/definable families is proved above, not inferred from finite banks.
