# Exact thin-strip automata and guillotine potential: C≤1/11

**Theorem A.** Fix the number h of selected-request rows. The language of column masks satisfying the elementary same/adjacent-row and opposite-diagonal conflicts, and the width-debt dichotomy on *every* contiguous subrectangle, is regular. An explicit finite automaton below recognizes it exactly. Every actual physical disjoint-window pack belongs to this language. It need not be the language of exactly realizable physical stocks.

For h=2,3,4,5 the exact maximum cycle densities of this abstract strip automaton are respectively
  2/3, 5/6, 1, 6/5 selected requests per column.
They follow by integer potentials and literal cycles (no optimizer in the checker).

**Theorem B (physical strip obstruction to the naive rectangular conjecture).** The five-row density 6/5 is genuinely physically realizable in the limit, with one fixed seven-site first array and periodic gaps in the second. Thus the tempting bound P≤(m+2)(n+2)/6+O(1) for every fixed m is false: m=5 allows limiting P/(n+2)=6/5>7/6. This does not disprove the global C=1/12 conjecture, which involves the average over jointly distributed equal-size motif pairs, not the maximal density of an arbitrary unbalanced strip.

**Theorem C.** For every physical consecutive-neighbor sum-window disjoint pack with m,n≥2 and padded area A=(m+2)(n+2),
  P ≤ (2/11) A − 8/11.
Consequently
  1/12 ≤ C ≤ 1/11 = 0.0909090909...
This proof uses both the exact infinite-length strip automata and a modest rational four-side flag guillotine certificate. It supersedes the earlier upper 17/182. All constraints are independently verified using the standard library; no floating arithmetic in the frozen checker.

## 1. Width-debt language and earliest-start compression

We recall the necessary dichotomy. In a contiguous subrectangle, let r_i and c_j be the selected row and column counts of its restriction. Summing disjoint open window lengths gives
  Σ(r_i−1)a_i + Σ(c_j−1)b_j≤0.
After expanding each physical width into its two positive site gaps, if all integer coefficients are nonnegative they must all vanish; thus every row and column count is exactly one. Nonnegative coefficients mean:
- both first and last row counts at least one and all adjacent row count sums at least two;
- both first and last column counts at least one and all adjacent column count sums at least two.
Hence any actual subrectangle meeting both sets of conditions must be a perfect matching. This is precisely the previously proved width-debt dichotomy, and it remains necessary for every restriction.

Represent each incoming column by an h-bit mask C, forbidding vertically adjacent ones. If previous column has mask P, require C&(P|(P shifted right by 1))=0 to exclude horizontally adjacent and opposite-diagonal neighboring selected cells (rows indexed increasingly downwards, columns increasingly rightwards). Main diagonal adjacency is allowed. Further constraints arise from the subrectangle dichotomy.

For each contiguous row interval I={i,...,j−1}, project the incoming column mask to I. The count of this projection is c. A valid starting column for the dichotomy's column-side condition has positive projected count; it can extend to later columns until an adjacent projected count sum falls below two. At any time store the *earliest* such positive start whose interval to the current column contains no adjacent pair with sum below two, if one exists. We need not store its actual index. Track only:
- p1: the bitmask of rows appearing at least once from that start;
- p2: the bitmask of rows appearing at least twice;
- badCol: whether some column in this interval had count at least two.

If previous projected count plus current is below two, the old start cannot extend, so reset to the current column if its projected count is positive, otherwise to the empty state. If there was no start, the same reset applies. Otherwise accumulate the new projected mask W by
  p2 := p2 ∪ (p1∩W),  p1 := p1∪W,
  badCol := badCol OR (c≥2).
Counts beyond two are never needed.

Whenever the current endpoint count is positive, test the row nonnegative conditions from these truncated counts: first and last row bits in p1, and each adjacent row pair either has both its bits in p1 or at least one in p2. If the row conditions hold and p2 is nonempty or badCol is true, reject. Indeed the earliest-start rectangle has both row and column nonnegative conditions but is not a perfect matching. Conversely if all row conditions hold and p2 empty and badCol false, every row count is one; all column counts must be one because the endpoints are positive and each adjacent pair sum≥2 with counts≤1. This is a perfect matching, so the test does not wrongly reject it.

Why does checking only the earliest start suffice? A later positive start with no low-count adjacent column pair is contained in the earliest-start interval ending at this same column. If the later rectangle is bad, its row counts satisfy all nonnegative conditions and some row or column count is at least two. Adding earlier columns preserves all row nonnegative conditions and preserves the row or column witness of count≥2 (it also preserves the column conditions because the extended earliest start was defined that way). Hence the earliest rectangle is bad too. Thus no omitted suffix can violate the dichotomy undetected.

Maintain these finite triples for every row interval, as well as the previous full column mask. This is a deterministic finite-state update from the empty all-zero initial state. The breadth-first closure under all legal masks gives a finite graph accepting exactly the abstract language just described, for arbitrary lengths n, not merely a fixed maximum local window. Actual physical packs satisfy all of its rules. This establishes the regular-language statement.

## 2. Exact strip cycle-density certificates

Each transition to state v on a new column contributes weight w=popcount(column). For h=2,3,4,5, the checker builds the entire reachable graph by BFS: respectively 4/15/120/2238 states and 7/31/319/7901 directed edges. Assign claimed rational cycle upper ρ=p/d equal respectively to 2/3,5/6,1,6/5. Initialize integer potential q(v)=0 and repeatedly relax statements
  q(v) ≥ q(u)+d w−p
over all directed edges u→v. The checker reaches a fixed point in 2,3,2,4 passes respectively and verifies every resulting inequality using integers. Thus summing along a length-n path gives
  d Σ w ≤ n p+q(end)−q(start).
In particular every cycle of length n has weight at most nρ. Conversely the checker verifies exact cycles of those means, from the following literal repeated column masks (states are checked to close):
  h=2: (0,1,2);
  h=3: (0,5,0,1,2,4);
  h=4: (8,1);
  h=5: (1,18,0,21,0).
Every numbered state in the cycles is reachable from empty by construction. Repeating a reachable cycle gives the corresponding abstract limiting density. This proves exact abstract strip cycle values, including the long-horizon width-debt conditions; it does not rely on finite-window empirical extrapolation.

## 3. Five-row physical realization and a genuine obstruction

Let the first array have seven sites with gaps (1,1,1,9,1,1). Its five physical guard widths are (2,2,10,10,2), with partition breakpoints
  (0,2,4,14,24,26).
Let the second array have periodic site gaps (25,1,3,1,1). Its consecutive physical widths by periods are (26,4,4,2,26), giving period breakpoints
  (0,26,30,34,36,62).
For every period choose exactly the masks (1,18,0,21,0), i.e. in zero-based coordinates: column0 row0; column1 rows1,4; column3 rows0,2,4. The corresponding six real sum windows in one period are, in their sorted order,
  (0,28), (28,34), (34,38), (38,50), (50,56), (58,62).
They are genuinely disjoint open windows, obtained by the exact width construction. Subsequent periods translate them by 62. For n=5r columns use n+1 site gaps of the periodic list (n+2 sites with guards), giving precisely 6r disjoint selected requests. Any finite chosen period needs no unprovided site or boundary wrap. By the abstract strip upper of §2 and this lower, the physical worst limiting rate at h=5 is exactly 6/5. The fixed first pattern already attains that rate.

Consequently a proposed universal rectangular inequality P≤(m+2)(n+2)/6+O(1) with m fixed would give rate at most 7/6 for m=5, contradicted by this actual stock family. It rules out an attractive but false route to C=1/12. The exact finite motif mixture law, however, involves a symmetrized average of patterns simultaneously serving both roles. One unbalanced strip example alone yields neither a contradiction to that global conjecture nor a larger global lower bound.

## 4. Exact infinite thin-strip terminal bounds for the guillotine objective

Set K=55 and for any guillotine rectangle of dimensions m,n define padded area A=(m+2)(n+2), width-debt slack S=A/5−1−P and objective X=A−K S. The exact decomposition identities of earlier proofs remain:
- unary: X_parent=X_child−(K/5−1)·removed area;
- binary with bridge b∈{0,1}: X_parent=X_child1+X_child2−K(1−b).
Instead of continuing the decomposition to one-axis leaves, stop whenever the smaller dimension h is between 2 and 5. For these thin terminals use the previous full strip automaton to upper-bound X for *all* actual lengths.

For a strip h×n, denote its automaton's integer potential by q, denominator d and ρ=p/d as in §2. Per new column of weight w, the increment of X is
  K w − D,    D=(K/5−1)(h+2).
The initial constant at n=0, P=0 is
  X0=(1−K/5)·2(h+2)+K.
On automaton edge u→v, the transformed edge cost
  D − K w + (K/d)(q(v)−q(u))
is nonnegative (in fact strictly positive) because q(v)−q(u)≥d w−p, and D−Kρ>0 for every h≤5 here. For a path with total transformed cost ℓ ending at v, exact telescoping gives
  X = X0 + (K/d)(q(v)−q(start)) − ℓ.                  (2)
We can therefore maximize X over arbitrarily long accepted strips with specified length category and final blocking mask by a finite shortest-path calculation.

The exact size quotient used now is
  c(n)=n for n≤7,
  c(n)=8 for even n≥8,
  c(n)=9 for odd n≥9.
It is closed under both successor and the guillotine split operation c(a+b+2)=c(c(a)+c(b)+2). Extend each automaton state by the current length category, and three flag-history bits. The left-side full-blocking flag is determined by the first column (its mask union shift by +1 spans all rows). Store it unchanged. For the top-side full flag, the first column must contain the top row and each consecutive column pair subsequently contains a top-row selection somewhere in that pair, because the exterior row above is blocked by same-position and opposite diagonal from the preceding column. For the bottom-side flag, track the same consecutive-pair condition on bottom-row positions, and at the eventual end require the final bottom row selection as well. These two accumulated Booleans plus left flag are sufficient; the right-side full flag is computed from the final column (mask union shift by −1 covers all rows). This gives the **exact** four-side blocking mask from the elementary local conflicts for every accepted strip, not a guessed extra flag. At the automaton start (n=0) no mask history is active; the first transition initializes it as just described.

Use Dijkstra on this finite extended graph starting at the empty state, with the transformed nonnegative costs. To avoid all fraction roundoff the checker scales costs by the integer 5·den(K)·d and checks each conversion is exact. All distances and terminal comparisons use integers. For each reachable quotient length n≥h and four-flag mask, retain the largest X from (2). Every actual pattern of any such length maps to one of these extended end states with the stated quotient and mask, so shortest cost yields a valid upper, with all infinitely long strips covered. These are upper bounds over abstract strips, not assertions of physical realizability.

The finite extended graph sizes for h=2,3,4,5 are 94, 304, 1772, 20528, respectively. Their corresponding numbers of (length quotient,blocking mask) terminal pairs for n≥h are 52,69,72,63. Include transpositions to cover either dimension being the smaller one.

## 5. Remaining two-dimensional guillotine grammar

Use the same size quotient c for both dimensions, and four guaranteed-blocking flags top=1,bottom=2,left=4,right=8 as in the previous finite flag theorem. For min dimension between2 and5, terminalize with the exact infinite-strip excess bounds of §4. For the remaining one-axis and empty-axis terminals use their earlier direct exact pack/flag formulas. For perfect square matching of size≥6 use P=t and discard flags. For large size categories these direct terminal excess functions decrease with actual length of the represented parity (for one-axis increasing n by two adds area6 and one to P upper, decreasing X by K/5−6>0; empty-axis and large square matching are likewise directly decreasing). Thus evaluate them at the smallest category representative. The rectangle dimensions of any further internal node are both ≥6. There is no 1-by-1 terminal because the decomposition never splits a one-axis rectangle.

From all these terminal states close under the exact guillotine transition rules, **only when the parent is not a thin terminal**:
- unary removal of an empty boundary row/column keeps the opposite outer flag, discards others. Use removed area at least (orthogonal category+2).
- binary row cut keeps outer top flag from the upper child (zero if empty) and outer bottom flag from lower child, discards other flags; if both facing guaranteed flags hold, both separator rows are blocked on their full width, so bridge necessarily zero. Otherwise allow bridge one in the abstract grammar, even if not actually feasible. Analogous for column cuts.
These are sound upper transitions for actual physical packs, preserve only justified flags, and combine categories exactly. Thin terminals chose all actual local blocking flags, while propagated nonterminal masks are conservative guaranteed subsets, as required.

The finite closure consists of 643 states. The supplied rational (here integer) potential.json gives a value V for each state. The independent standard-library checker rebuilds all thin terminal shortest paths, the ordinary terminal list, and the entire grammar closure; it verifies exact state-set agreement and all inequalities:
  V(terminal) ≥ its excess upper,
  V(unary parent) ≥ V(child)−(K/5−1)(orthogonal category+2),
  V(binary parent) ≥ V(child1)+V(child2)−K·forced_zero.
All 535 terminal, 640 unary and 41,872 binary inequalities hold. The table has max V=15. Induction on the actual guillotine tree with terminalization at h≤5 yields X≤15. Since X=(1−K/5)A+K(1+P), rearranging gives (1/5−1/K)A−1+15/K=(2/11)A−8/11. This is Theorem C.

The LP used to discover V is unnecessary for verification; the supplied table and all elementary checks are exact. No optimality claim is made for the new enlarged grammar threshold.

## 6. Consequences and exact native controls

For a size-k padded motif pair, both interior dimensions are k−2, so the area is k². The established finite motif variational law and Theorem C imply C≤1/11. The conic circle/ellipse/parabola/single-hyperbola universality and analytic microscopic generic finite specialization give the same bound across their exact scopes. The lower 1/12 remains separate. The true fixed-oval global mass-bound also improves because the good-core coefficient is now 1/11 and the general bad-core coefficient remains 1/8, difference 3/88. The previously proved stationary cut-open analytic mass inequality b≤1−1/(2D_Γ) therefore gives
  limsup worst E/N²≤1/8−3/(176D_Γ).
As always this is not full arbitrary-oval C equality.

The checker additionally constructs 320 physical rational stock pairs in diverse magnitude and hierarchy regimes, exact greedy packs and guillotine trees with thin terminals. For each actual thin terminal it runs its physical column masks through the exact abstract automaton, checks terminal blocking flags, and for all nodes checks the objective X against the corresponding rational potential. Totals: 3,295 actual nodes, 1,525 leaves, 565 unary and 1,205 binary, 9,800 true requests and 764 actual guaranteed-side tests. The period construction of §3 is separately checked on exactly 120 selected requests across 100 columns and by the symbolic one-period interval translation certificate described in the proof.

This package records both the independent regular-language and genuine physical strip obstruction, and the sharper global upper. No external priority claim; no global sharp C proof. The remaining gap is now [1/12,1/11].
