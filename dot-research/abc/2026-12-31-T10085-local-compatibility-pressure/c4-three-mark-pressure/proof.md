# Three-mark stochastic interval pressure: exact subset-packing marginal LP is strictly insufficient

## Result

This is an independent mathematical model of the microscopic marked local coverage problem, not yet a realization by actual conic atoms on one oval. It has the same homogeneous Poisson interval process and renewal scaling as the C4 conic coefficient theorem.

For w>0, take two independent Poisson open-interval processes labelled R-only and B-only on the real line, each with intensity

    (4/3) w ell³ dv d ell,   ell>0,

where v is start and ell length. Take a third independent process, labelled F (flexible, either color), of the same form with intensity parameter z>0. On a finite block [0,L], consider only intervals wholly contained there. A palette is a finite set of points with colors R or B; a demanded interval must contain strictly in its interior some point of an allowed color (one specific color for R/B-only, either for F). Let C_L be the minimum number of colored points.

The true limiting pressure exists, and convergence holds in probability and in every fixed positive moment power:

    C_L/L -> C(w,z),
    E[(C_L/L)^u] -> C(w,z)^u for all fixed u>0.               (1)

Let r_w=c_*w^(1/5), c_*=1/(15^(1/5)Gamma(6/5)), the exact ordinary unrestricted one-color renewal rate. Set d=1/(10 r_w) and lambda=(5/16) z d⁴. Then

    2 r_w + lambda exp(-2 lambda d)/100 <= C(w,z)
        <= r_w + c_*(w+z)^(1/5).                             (2)

In particular the true pressure is strictly larger than 2r_w for EVERY z>0. Yet the continuum necessary LP given by *ALL subset-packing uncolored rates*, with color support restrictions, has optimum exactly 2r_w whenever 0<z<=30w. Thus even accounting for all subsets of the origin marks and their exact renewal packing constants, the analog of the marked marginal LP of c4_marked_shape_transport_lower_final need not be sufficient. Microscopic incompatible hitting-time demands create extra pressure even for just two allowable point colors and three interval mark types. The counterexample requires neither high-dimensional shape constraints nor any strange deterministic adversarial sequence.

The previous actual geometric LP is still a rigorous lower theorem. This abstract pressure refutes only a general assertion of sufficiency based solely on such marked subset-packing inequalities; no actual three-atom physical counterexample is claimed here.

## 1. Exact subset-packing LP value

Let x_R,x_B>=0 be the hypothetical density of selected points of the two colors. For a nonempty subset D of the three demand marks, ignore their internal individual color restrictions but insist that any point used to hit one has a color in the union V(D) of their allowable color sets. The exact uncolored packing rate for that union process is c_* (sum of its intensity parameters)^(1/5), by Poisson superposition and the proved ordinary renewal law. The resulting necessary inequalities are

    sum_(a in V(D)) x_a >= c_* (sum_(i in D) intensity_i)^(1/5)

for all seven nonempty subsets D. In particular x_R>=r_w and x_B>=r_w separately. Every other subset has V(D)={R,B}. Their strongest constraint is x_R+x_B>=c_*(2w+z)^(1/5). So the LP optimum is max(2r_w,c_*(2w+z)^(1/5)), equal to 2r_w when z<=30w. This includes the completely symmetric w=z case.

A finite combinatorial illustration already reveals the flaw of inferring sufficiency: one R-only interval and an overlapping B-only interval at a common location, plus one F interval well separated from both. Every subset-packing inequality permits one point of each color. The true optimum is three colored points. The task below is to show this obstruction costs POSITIVE leading density in the stationary continuous random law, rather than being a rare finite motif.

## 2. Independent optimal exclusive packings and their gap distribution

For each exclusive process separately, start at boundary 0 and use earliest-finish greedy on intervals with start at or after the current boundary, indefinitely. This is optimal packing for intervals contained in any finite block [0,L]: the chosen intervals with finishes <=L are exactly the greedy packing on that block, because any eligible interval with finish<=L would precede all candidates ending beyond L. The open interval endpoint convention permits starts equal to preceding end; a.s. no exact coincidences in these processes.

Recall the full previously proved Poisson renewal argument (c4_line_conic_renewal_single_atom_constant_final, ultimately T9335). At each greedy boundary the future-start Poisson process is fresh by the start-filtration stopping-time property. The next finish increment T has survival

    Pr(T>t)=exp(-w t⁵/15).

Let S be the gap from that boundary to the chosen interval START, so its length is ell=T-S. The iid cycle vector (T,S) has joint density in (t,ell), 0<ell<t,

    exp(-w t⁵/15) * (4/3) w ell³ dt d ell.

Indeed the earliest endpoint at t is an atom in the infinitesimal finish band, with no eligible atom finishing earlier; start-spin change v=t-ell has Jacobian 1. This also follows by the usual first-point law under mapping the eligible Poisson process to finish coordinate, then retaining the mark. Conditional on T=t, ell/t has density 4u³ on (0,1), and hence E(S|T=t)=t/5. Therefore

    E T = 1/r_w,    E S = (E T)/5.

In particular S has positive probability of being longer than any fixed sufficiently small d (indeed its support is unbounded). Let d=E T/10. Then

    alpha := E[(S-d)_+]/E T >= (E S-d)/E T = 1/10.            (3)

These are gaps in a chosen OPTIMAL exclusive disjoint packing, not gaps between all demanded intervals (the latter would be meaningless, since arbitrarily long intervals exist). This distinction is essential: any colored cover needs a separate appropriately colored point for each member of such a packing, no matter how it handles the remaining intervals.

## 3. There are positive-density common gaps without any stationarity assumption at the initial endpoint

For an exclusive process starting its greedy schedule at 0, let p(x) be the probability that the whole closed subinterval [x,x+d] of the positive real half-line is contained in one of its gap intervals preceding a greedy packed interval (touching endpoints has no effect on Lebesgue measure). It is enough to work with the independent ordinary renewal schedules as initiated at 0, without invoking a stationary coupling or any pointwise renewal density theorem.

In a realized schedule, each cycle ending by L contributes exactly (S_j-d)_+ length of eligible starting positions x within its preceding gap. All such x lie in [0,L-d]. The strong law for the iid cycles, finite E T and S<=T, and the ordinary renewal count asymptotic N_L/L->1/E T imply

    liminf_(L->infinity) (1/L) integral_0^(L-d)
          1{[x,x+d] lies in a greedy gap} dx
       >= alpha   almost surely.

Explicitly, lower bound the integral by the sum over completed cycles of (S_j-d)_+, then divide by L and use the reward strong law along N_L->infinity. Fatou gives

    liminf (1/L) integral_0^(L-d) p(x) dx >= alpha.            (4)

Both exclusive schedules have identical distribution and are independent, so the probability [x,x+d] lies wholly in gaps of BOTH is p(x)^2. Cauchy-Schwarz and (4) give

    liminf (1/L) integral_0^(L-d) p(x)^2 dx >= alpha².

This direct averaged argument is why no simultaneous regenerative coupling, mixing assumption or equidistribution of renewal phases is required. If [x,x+d] lies in a gap of either infinite greedy schedule, it misses every selected interval in that schedule's truncated optimal finite packing for [0,L]; the gap may even precede the first interval ending beyond L, which only helps.

## 4. Independently isolated flexible intervals force added points

Restrict the flexible Poisson process temporarily to candidate lengths ell in [d/2,d]. Its start-coordinate process is homogeneous Poisson of rate

    lambda = (4/3) z integral_(d/2)^d ell³ d ell
           = (5/16) z d⁴.

Retain a candidate only if there is no other candidate start at distance <=d from its start. Then all retained candidate intervals (each length<=d) are pairwise disjoint. For the lower in a block [0,L], additionally require start x in [0,L-d] and [x,x+d] lies in the two independent exclusive schedules' common gaps. Let K_L be this retained number. Candidate isolation can use the full infinite flexible candidate process, including starts outside [0,L]; this stricter condition only decreases K_L, and causes no difficulty for its mean estimate below. Every counted flexible interval is wholly inside [0,L], is disjoint from both exclusive finite optimal packings, and from every other counted flexible interval.

The elementary Poisson first-point/Campbell formula gives, using independence,

    E K_L = lambda exp(-2 lambda d) integral_0^(L-d) p(x)^2 dx.

For completeness the inserted candidate at x sees an independent remainder candidate process; the mean number of other starts in its length-2d exclusion neighborhood is 2lambda d, so the zero-count chance is exp(-2lambda d). Its length mark automatically qualifies, and independent R/B gap events have joint probability p(x)^2. Thus (3)-(4) give

    liminf E K_L/L >= lambda exp(-2lambda d) alpha²
                     >= lambda exp(-2lambda d)/100.          (5)

The following deterministic count is now valid for every realized process. The exclusive greedy packings have sizes N_R(L) and N_B(L). Any feasible colored cover needs N_R distinct red points in their disjoint red intervals and N_B distinct blue points in their disjoint blue intervals. Those points are distinct by color even if some have equal coordinate. None can serve a counted K_L flexible interval, since every counted such interval is disjoint from both packed interval sets. Also no single point serves two counted flexible intervals. Therefore

    C_L >= N_R(L)+N_B(L)+K_L.

Take expectations, use the proved exclusive renewal density E N_R(L)/L=E N_B(L)/L ->r_w, and (5). This yields the strict lower in (2). Importantly we have not assumed that a globally optimal colored cover actually uses the greedy packing's preferred positions: every cover must provide one point somewhere inside each packed interval. The disjoint flexible witnesses force extra cost regardless of any reoptimization of exclusive hit positions or recoloring of useful points. This is an obstruction to the LP itself, not to a particular greedy multi-color algorithm.

The upper (2) follows by combining all flexible intervals with the red-only process and hitting their union by red points (ordinary rate c_*(w+z)^(1/5)) and covering the blue-only process separately. Assigning every F to red is a valid but not claimed optimal policy.

## 5. Existence and typical pressure, including boundary effects

For each finite block all wholly contained intervals form finite sets a.s.: their intensity integral for each process is (4/3) w_i integral_0^L (L-ell) ell³ d ell = w_i L⁵/15, finite. Consequently the minimum cover exists with at most that random number of intervals, and has all finite moments for each fixed L. Open endpoints present no difficulty in choosing any finite hitting solution.

Partition [0,L] into q full blocks of a FIXED length B plus one shorter remainder. The processes of intervals wholly contained in the individual blocks are independent, because their parameter regions in (v,ell) are disjoint; by translation invariance their cover counts C_B^(j) are iid. They ignore crossing intervals. A point used for a contained interval in one block cannot also hit a wholly contained open interval in another block; thus

    sum_(j=1)^q C_B^(j) <= C_L.

Conversely use optimum colored covers within every block and the remainder, and put a red AND a blue point at every interior partition cut. Any interval not wholly contained in any block crosses at least one cut in its strict interior, because endpoints coinciding with deterministic cuts have probability zero. Those added points hit it regardless of its mark. Therefore

    C_L <= sum_(j=1)^q C_B^(j) + C_remainder + 2q.

The remainder has uniformly bounded moments in L for fixed B, bounded by candidate interval count in a block of length B. Taking means and dividing by L gives for every fixed B

    E C_B/B <= liminf_(L->infinity) E C_L/L
       <= limsup E C_L/L <= E C_B/B + 2/B.

The limsup is finite by B=1. Since B is arbitrarily large, the limsup and liminf coincide, defining C(w,z). The same fixed-block lower and upper with iid block averages tending in probability to E C_B/B (variance finite), then arbitrarily large fixed B, prove convergence in probability to that constant. Uniform bounds of all higher moments of C_L/L follow using just B=1, its finite-moment iid block counts, the upper bound and Minkowski for moment order>=1. For smaller positive moments use a larger one. Uniform integrability therefore gives (1) for every fixed u>0. All normalized mean lower estimates above are consequently genuine typical leading pressure bounds, not rare-event means.

The two-exclusive rates and their gap calculation apply for all fixed w>0; the exact LP contradiction follows by taking any 0<z<=30w. The model has independent short-window processes across marks; no true-stock C4 joint Poisson approximation is asserted by this theorem itself. But it is precisely the type of local marked process (origin-restricted conic guard windows) already occurring in C4, and shows marked covering pressure can require richer local state than rank/subset packing densities.

## Native controls

Standard-library Fraction checker: exact colored cover by dynamic programming over elementary open endpoint cells, greedy uncolored packing and all seven subset-packing LP inequalities. It verifies a bank of 84 deterministic overlapping-two-exclusive/disjoint-flexible strict counterexamples, and 1500 independent small interval families comparing both LP lower and the exclusive-packed-gap lower against exact optimum (193 with the latter strictly stronger than the subset LP). The conditional gap mean ratio 1/5 is also checked by exact beta-polynomial integration. Replay python check.py -> MATCH 84 1500 193. The positive leading stochastic pressure and its explicit lower follow from the rigorous renewal/Poisson/block proof, not simulation.

Dependencies: c4_line_conic_renewal_single_atom_constant_final/proof.md and original T9335 uniform circle renewal (earliest-finish renewal, survival and stopping-time proof); c4_marked_shape_transport_lower_final/proof.md (motivation: exact physical necessary marked measure LP, not previously claimed sufficient).
