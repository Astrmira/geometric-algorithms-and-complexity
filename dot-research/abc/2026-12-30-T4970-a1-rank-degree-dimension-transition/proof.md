# A1: the sharp rank-certificate dimension transition, for every stock size and rank

## 1. Statement and dependencies

For a source x and M other actual distinct Euclidean stations, let a rank-t certificate (t≥1) be an outgoing set such that a strict greedy sink at x has fewer than t STRICTLY closer stations for every actual external query. Define D_d(M,t) as the maximum, over actual distinct stocks of size M+1 and choice of source, of minimum such outgoing degree. When t>M the value is zero. When 1≤t≤M, the sharp orders are
    d=1: D_1(M,t)=min(2,floor(M/t));
    d=2,3: D_d(M,t)=Θ(M/t);
    d≥4 fixed: D_d(M,t)=Θ_d(min(M,(M/t) log(2+M/t))).
In the last line the lower constant is absolute, independent of d, and the lower is already in true Euclidean dimension 4. The full two-parameter result includes t small enough that the minimum is M, and t of order M. It is a local source-degree worst case, not a lower bound on every source simultaneously or on total hierarchical memory.

Previously established A1 rank-list theorem supplies the inversion equality and general fixed-dimensional ε-net upper (A1-rank-certified-hierarchical-ANN-tradeoff.md, §§2–4). Its linear circle lower also supplies the sharp order for d=2,3 once using the known stronger halfspace ε-net result in these dimensions. We use two published mathematical results explicitly, not as new theorems of this project:
1. S. Har-Peled, H. Kaplan, M. Sharir, S. Smorodinsky, “Epsilon-Nets for Halfspaces Revisited,” https://arxiv.org/abs/1410.3154 (among several earlier references, Matoušek–Seidel–Welzl). Arbitrary finite point sets in R³ have strong halfspace ε-nets of size O(1/ε). The R² result follows by planar embedding.
2. J. Pach and G. Tardos, “Tight lower bounds for the size of epsilon-nets,” https://arxiv.org/pdf/1012.1240, v1 §2, especially Lemma 2.1 and the proof of Theorem 1. We use the specific explicit digit-rectangle lower bank rather than merely the asymptotic halfspace theorem. The new work is the strict same-dimensional actual Euclidean transfer and the exact arbitrary-(M,t) quantifiers.

## 2. Low dimensions, with correct strictness

On the actual line, separate the other M sites into the positive and negative sides of the source, with counts P and M−P. At a true external query q, all strictly closer sites lie on one side and form a prefix when ordered by distance from source along that side (translate source to 0: condition u(u−2q)<0). When a side has at least t sites, its t-th station hits every rank-heavy prefix. When a side has fewer than t, none of its ranges is heavy. Conversely a query sufficiently far along a side containing at least t sites has its entire side as improvement range, disjoint from the other side. Thus the exact optimum is the number of sides with at least t sites. Maximizing over P yields min(2,floor(M/t)).

For d=2,3 translate source to 0, invert w=u/||u||². The actual improvement trace at q is {w:q·w>1/2}. On a finite stock every open-halfspace trace is also a closed-halfspace trace after shifting its boundary strictly within the finite separation interval (and conversely every closed finite trace can be made strict); hence the known strong halfspace ε-net theorem applies to the actual inverted stock with ε=t/M. Result O(M/t). The previous rational-circle disjoint-group lower is floor(M/t)≥M/(2t). Thus the order is exact.

For d≥4 the earlier union double sampling bound gives the upper O_d(min(M,(M/t)log(2+M/t))). It remains to prove a genuine all-size lower.

## 3. The explicit base family employed

Use integer j≥2 and digit length D=3j−4. Consider the open dyadic-like rectangles of area 4^{-D} in the unit square with side lengths 4^{-h},4^{h-D} (h=0,…,D). The horizontal position is indexed by h digits u, the vertical by D−h digits v, both in base four. Retain the rectangles where the last digit of u equals the last digit of v, counting the last digit of an empty sequence as zero. The label count is
    N_j=(D+1)4^{D-1}=(3j−3)4^{3j−5}.
The range at a real planar point is the collection of these actual open rectangles containing that point. Every hitting list for all size-at-least-j ranges has at least N_j/2 labels. Specifically the cited Pach–Tardos Lemma 2.1 states the maximum cardinal of a subset containing no exactly-j range is ≤(j−1)(4−1)/(4−2)·4^{D−1}=N_j/2, which yields this conclusion by taking the complement of a hitting list. We do not claim this combinatorial lower result as newly proved.

These ranges include any special boundary point, with open rectangle convention. The next construction preserves all possible such traces, not merely interior cell traces (which might not preserve an open boundary trace). Only nonempty ones need a true geometric witness.

## 4. Strict 4D Euclidean realization including boundary traces

Represent rectangle (a,b)×(c,d) by four coordinates (a,−b,c,−d). At a planar query (x,y), containing this point is exactly the inequality of all four coordinates STRICTLY below (x,−x,y,−y). For each of the four coordinate lists independently replace its sorted distinct values by 8^e for zero-based integer ranks e. This gives distinct positive integer vectors p_i.

For a fixed nonempty trace let b_l be the largest available transformed coordinate whose original value is strictly less than the corresponding threshold (nonempty trace implies such a coordinate exists in every list). Then the trace is exactly {p_i: all p_{il}≤b_l}, including real queries at boundaries because cutoff uses strict comparison in the ORIGINAL coordinates. Put a_l=1/b_l. Membership implies a·p_i≤4, and nonmembership implies a·p_i≥8, because at least one coordinate exceeds its cutoff by a factor≥8. Thus
    range = {i:a·p_i<5},
with strict positive gap. This is dimension four, not the usual 5-dimensional homogeneous lifting.

Choose a single common exterior integer point o=T(1,1,1,1), with T=6 times the largest transformed coordinate. Every coefficient vector a is positive and a·o≥24, so a·o>5. The translated inverted vectors w_i=p_i−o are distinct, nonzero, strictly negative in every coordinate. Make physical stations
    u_i=w_i/||w_i||²
and source 0. Set the actual external query for that nonempty trace to
    q=−a/[2(a·o−5)].
Then exactly
    ||q−u_i||²<||q||²
    iff 2q·w_i>1
    iff a·p_i<5.
All physical comparisons are strict, including for original rectangle boundary queries. The instance is an actual rational Euclidean stock. This solves the origin-exclusion issue: the raw halfspaces may contain the old origin, but o is outside ALL of them, and the actual query comparison requires the source to be excluded from every strict improving range.

More generally, any finite chosen hard halfspace family in R^d can be transferred in dimension d up to factor two in its minimum hitting number. First strictify each finite trace. Choose a generic vector v not orthogonal to any nonzero range normal. Split the halfspaces according to the sign of their normals on v; since the union of hitting lists for both subfamilies hits the original family, at least one subfamily has hitting number≥half the original. Along +v or −v respectively one can choose a common exterior point o, avoiding all sites. Translate and invert as above, changing normalization of the halfspace constants. This observation is not needed for the explicit sharper no-loss positive-coordinate construction.

## 5. Exact arbitrary-(M,t) size by strict physical micro-clones and dummy labels

For base scale j, copy every point k=ceil(t/j) times in the inverted representation before inversion. An explicit integer choice is
    w_{i,l}=Q w_i + l e_1,  l=0,…,k−1,  Q=10k.
Replace each base query q by q/Q. To check strictness divide each new w by Q. For possible membership it changes a·p by at most a_1(k−1)/Q≤1/10, since all b_l≥1. The original gap from the threshold 5 was at least 1 inside or 3 outside. Thus all clone labels inherit exactly the same physical improvement trace at each witness. Clones of different base labels are distinct: original w are integer tuples, and separation multiplies by Q, larger than any clone offset difference. All are still negative in every coordinate. Inverting w_{i,l} yields genuine distinct actual stations, not duplicate points.

When kN_j≤M, add M−kN_j distinct additional inverted vectors e_1,2e_1,…,(M−kN_j)e_1. None can improve at any of these actual physical queries because q entries are negative, and none coincide with clones. The inverse physical dummy stations are nonzero and distinct. A base trace of ≥j labels is now a physical improving range of ≥kj≥t labels, with no dummy label. Any valid physical rank-t list has to hit it. Mapping chosen clone labels back to base labels produces a hitting list on the base bank, with cardinality no larger than the physical list. Therefore degree≥N_j/2. Adding extra true numerical dimensions by zero-padding preserves all these comparisons.

Choose the largest integer j≥2 with ceil(t/j)N_j≤M if one exists. Existence of this maximum follows from exponential N_j growth and k≥1. Put k=ceil(t/j); we have k≤2 max(1,t/j) and
    N_{j+1}/N_j=64j/(j−1)≤128.
Maximality implies
    M<ceil(t/(j+1))N_{j+1}≤128 kN_j.
Thus
    N_j/2 > M/(256k) ≥ (1/512)min(M,Mj/t).
Also M/t<2N_{j+1}, using ceil(t/(j+1))/t≤1/(j+1)+1/t≤2; hence for j≥2,
    log₂(2+M/t)≤log₂(4 N_{j+1})≤8j.
For the last inequality use N_{j+1}=3j·4^{3j−2} and log₂(3j)≤2j; the bound is deliberately conservative. Therefore the exhibited lower is≥(1/4096)min(M,(M/t)log₂(2+M/t)). If no scale j≥2 fits, already 12ceil(t/2)>M so M/t<12 since t integer. In this bounded ratio regime the earlier true rational-circle lower floor(M/t) suffices to achieve the same asymptotic order. This completes the ALL M,t result, not just a subsequence on a hard stock size.

## 6. Consequence for hierarchical ANN and exact controls

Insert the sharp linear rank list for dimensions 2 or 3 into the rank-certified hierarchy. The expected rank arcs become O(n²/t), instead of the additional log factor, while the aspect-independent hop bounds in the preceding theorem remain unchanged. In d=2 there is also an ordinary planar exact Delaunay/Voronoi-graph option requiring only O(n) storage per expected hierarchy; the rank-list theorem concerns uniform outgoing cap, not an assertion that Delaunay has this cap. In d≥4 one cannot remove the logarithm from the worst-case local rank certificate by exploiting the physical comparison model alone. The lower does not establish a global storage lower bound, a lower on full approximate search methods that are not strict greedy, or a wall-time performance comparison.

Native replay encodes three complete D=2,j=2 base banks with respectively k=1/2/5 clones and 0/3/7 dummy labels. Exhaustively tests all open-rectangle cell faces (sample grid includes every true boundary and every interior interval), 36 actual nonempty distinct traces per bank. Each hit-all-heavy minimum is SEVEN base labels (all 4096 masks checked), stronger than the cited six-label lower on this small bank; extra physical ranges might strengthen that, so seven is claimed only for these particular witness families, not the full physical rank optimum. Larger D=3,4,5 controls sample actual queries including boundary and high-coverage cells, not an exhaustive minimum. All checks are strict rational physical comparisons via the integer inversion formula; independent direct squared-distance integer comparisons use cleared denominators (all small-bank comparisons and a deterministic selection incl every membership from the larger stocks). Exact arbitrary-size scale inequalities and line degree combinatorics replay independently. Totals: 6 banks, 1956 original rectangle labels, 2102 actual distinct physical labels across banks, 1224 actual witness queries (750 boundary), 269 heavy queries, 103728 strict physical comparisons, 12288 base hitting masks, 46 large or small parameter-scale checks, 210 line cases, 148439 assertions. Larger integer exponents are generated by the compact radix recipe; no floating-point geometry is used. This closes the local rank-degree asymptotics.
