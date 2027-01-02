# Complete actual no-four-cap weighted theorem for cost alphabet {1,3} (finite certificate)

Let P be any finite actual GP x-ordered stock with no four-cap, and let E,F,t,D be arbitrary legal integer labels as previously defined. Assume every cost t is either 1 or 3. Then

    W=Σ 2^(−t) <= D+1,

for every integer D>=0. This is a computer-assisted finite exclusion proof, not an empirical claim, and does not assume a bounded number of rows or a canonical label table. The full cost alphabet {1,2,3} remains separate and open.

## 1. Finite row state and established actual lemmas

Use the actual backward state recurrence A_(h,i)=min(E_i,min_(j>i)[A_(i,j)−1+t_i 1(cap(h,i,j))]), lambda_i=min(E_i,min_j(A_(i,j)−1)), e_i=max over singleton and actual incoming states. The established lemmas give lambda<=A<=e<=E<=lambda+t, distinct increasing e in same-lambda row, and exact type-one/type-two edge facts:
- an edge is type two iff it begins a two-edge cap; then it is larger than every incoming slope at its source, and transfers the maximal state e_source+1 to the destination edge;
- otherwise type one, its edge state equals lambda_destination, and lambda increases at least one;
- if e_i>lambda_i, there is a point in row lambda_i+1 after i; the first such subsequent point r is a witness, with h,i,r a cap for every earlier h whose lambda_h>=lambda_i, and i->r type one.

Each row state is its x-ordered list of (e−lambda,E−lambda,t), with first two coordinates integers 0<=e−lambda<=E−lambda<=t<=3, e offsets strictly increasing. Enumerating all t=1,2,3 states gives 560 including empty; restricting t=1 or3 gives 210. All actual rows including empty levels have such states. Mass m is measured in eighths: t1 contributes4, t3 contributes1.

The analytic double-head run lemma forbids three consecutive rows in which the first has two t1 plus an extra point, and the next two each have two t1. Indeed localization forces any extra in the first row to have t>=4, impossible. This particular forbidden triple does not need a computational check.

## 2. Necessary exact local compatibility checker

The replay's feasibleRows is an exhaustive finite search on complete consecutive selected rows, with lambda translated by a common integer. It may admit unrealizable patterns, but never excludes an actual matching row window. Its rejection is thus a valid certificate. The justification for every exclusion rule follows.

Enumerate all x-interleavings preserving within-row order. If an earlier vertex has lambda at least that of a later vertex, their edge cannot be type one, hence is type two, forcing the later e at least the earlier e+1. This proves the interleaving pruning. If earlier e>=later e, edge cannot be type two, so must be type one. A known type two forces every predecessor triple cup; a known type one forces every successor triple cup. The next-row witness lemma forces the specified first-subsequent caps and successor cups. These witnesses are included whenever the next row is included, since rows are complete. Actual e>lambda is required for this check.

A cap triple i,j,k forces i->j type two and j->k type one: otherwise a cap could extend with an additional point, making a four-cap. A cup extension from a singleton starts from lambda_i and adds one per edge; if its first edge is type two it starts instead from e_i. These give the immediate sign impossibilities and forced signs. For four x-ordered points, their four triple orientation signs in lexicographic triple order have at most one sign change (the ordinary planar signotope property, derivable from ordered slopes/affine determinants). Two consecutive cap triples are forbidden by no-four-cap. The finite constraint closure enumerates all allowable sign completions for each 4-tuple, setting a sign only if every possible completion agrees. Then exhaustive binary DFS over any remaining signs covers all actual possibilities. These are necessary constraints, not a sufficiency theorem for straight-line realizability.

For each partially assigned sign table, compute longest known cup/cap paths U,C between every pair, using only assigned compatible triples. Actual ranks are no smaller, so U+C−1<=E_j−S_i (S=E−t) is necessary. Also propagate actual incoming edge-state lower bounds forward: A_(i,j)>=lambda_j and lambda_i+1; if known type two then >=e_i+1. Every triple h,i,j gives A_(i,j)>=A_(h,i)+1−t_i 1(cap); an unassigned sign uses the weaker cap penalty. Known type-one edge upper is exactly lambda_j; otherwise upper e_j. Any propagated lower above upper is impossible. This includes mixed cap/cup paths, not just ordinary cup rank.

For the additional backwards lower interval, all potentially tight outgoing successors k from j have lambda between lambda_j−2 and lambda_j+3. Indeed rows differing by at least 3 cannot interleave in the wrong x-order (forced type-two state exceeds the lower row's cost bound), and if lambda_k>=lambda_j+4 then A_(j,k)−1>=lambda_j+3>=E_j, irrelevant. On a consecutive selected window indexed 0,...,R−1, for lambda_j<2 omitted preceding lower rows might occur to the right; use conservative base lambda_j (all actual states and singleton minima at least this). Otherwise no omitted earlier row can be to the right. For omitted future rows >=R, when they can affect, their recurrence terms at least R−1; include this conservative base. Now reverse-propagate lower state via exact recurrence on selected outgoing points, giving unassigned cap flags their lower boost zero, and clamping to already known lambda and forward lower. The singleton lower must not exceed lambda_j; incoming lower must not exceed its upper. All these are lower bounds on actual recurrence states, never assumptions of their exact equality. When testing a complete suffix plus actual tail, no future rows omitted, and actual final singleton is forced last in x. The known budget D relative to translated suffix is included through S_i+v_i<=D; v_i computed from selected cap paths is a lower rank bound.

Every pruning step thus preserves actual assignments; exhaustive rejection of a row pattern is sound. This is the sole local proof obligation. The separate exact control on 242 true GP stocks and 5,199 complete 2/3/4-row windows also observed no rejection, though the theorem depends on the foregoing necessity argument, not this control.

## 3. Conservative finite graph and terminal certificates

The replay generates the complete 210-state allowed set and checks every ordered pair (44,100 checks) using the exhaustive necessary checker, retaining every admitted edge. Any actual consecutive pair survives. It also independently recomputes the attached finite list of ordered triples, accepting the certificate only if each is rejected. An actual row sequence follows surviving pair edges and avoids these triples and the analytic double-head forbidden triple.

For final regular row y=D−1, every nonlast member has outgoing type two, hence v>=2 and S<=D−2. In normalized state coordinates this says d=E−lambda<t for every nonlast member; this is the top-eligible filter. It is only necessary, intentionally conservative.

Actual final row Y is unique, has singleton e=E=lambda and t>=Y−D, so Y−D<=3. Every earlier tail row D+a contains only nonfinal points with S<=D−1, and each nonlast same-row point S<=D−2. Thus finite tail candidates are generated by retaining all permitted row states satisfying those simple inequalities, including empty rows; their total mass is at most8 by the established actual tail comb. This deliberately retains geometrically impossible candidates too. The replay verifies every listed safe terminal triple (previous row state, last regular state, remaining debt b): exhaustively reject all generated tail candidates of mass m_tail>8−b by the necessary checker on last two regular rows plus complete tail. Therefore any actual unfinished debt interval at such a terminal has tail mass<=8−b.

## 4. Global finite debt exhaustion implies arbitrary D

Partition regular rows 0,...,D−1 greedily: with no pending debt, any row of mass<=8 is paid; at the next row of mass>8 begin an interval and track integer debt b=Σ(m−8). Extend until b<=0, paying this disjoint interval. At most one interval finishes at the top with b>0.

The replay runs a finite breadth-first search from every allowed overfull state, preserving all conservative pair transitions and all nonexcluded analytic/triple windows. It keeps states (last two rows,positive b), allowing every continuation with b>0. A transition to b<=0 closes the current interval and is not continued. The verifier requires that no reachable positive debt exceeds8, and any reachable top-eligible state has its exact last-pair/debt terminal certified safe. Since the search is finite and complete on these states, every actual incomplete terminal interval has b<=8 and tail pays b. Every completed interval costs at most its row length. Thus total W<=D+1. D=0 follows directly from the independent tail comb.

This proof needs no assumption that actual geometry is characterized by the finite graph; the graph is a universal necessary relaxation, and its entire reachable debt space is exhausted. The supplied executable builds all allowed transitions and checks every finite exclusion and terminal certificate before BFS, so no reliance on discovery search or random tests is required.

## 5. Independent certificate replay result and four-point justification

The fresh replay (not the discovery graph) tested all 44,100 ordered pairs of 210 allowed states and retained 33,703 conservative edges. It independently rejected all 229 listed triples and all 8 dangerous tail combinations for 4 listed safe terminals. There were 291 allowed tail candidates, 10 overfull start states, 207 reachable positive-debt states and 641 examined surviving debt transitions. Maximum reachable debt was only 3 eighths (the verifier's safety cap 8 was conservative). No unsafe terminal or overflow. These are exact exhaustive finite checks, not sampled geometry.

For completeness, the four-point signotope property used in the local checker follows directly from divided differences. For x_0<x_1<x_2<x_3, the four second divided differences f[0,1,2], f[0,1,3], f[0,2,3], f[1,2,3] have consecutive differences respectively (x_3−x_2), (x_2−x_1), (x_1−x_0) times the same third divided difference. Hence the sequence is monotone and its signs have at most one change. Their signs equal the respective oriented triangle signs because all x differences are positive. GP precludes zero. The remaining four-cap exclusion is exactly that first and last consecutive triple signs cannot both be cap.
