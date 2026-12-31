# A4: exact affine-line cross-rank game and stronger obstruction to fixed-line microcloning

## 1. Model and result

This is a local, geometric/combinatorial obstruction to a fixed common-gradient-line recipe for the original downward pair-depth problem. It complements the new hierarchical half-endpoint transfer. It is NOT a lower bound on unrestricted δ_down, nor a claim that arbitrary actual cap gradients must lie exactly on a macro limiting line.

Let A and B be two finite nonempty families of actual affine score functions of a real parameter t, with positive weights and total masses W_A,W_B. In physical terms, a fixed affine line of cap gradients g(t)=g_0+t v gives each actual microcloud label p the score f_p(t)=z_p−g(t)·x_p. For a label p in its own group, define its WEAK rank mass
    r_p(t)= sum_{q in same group: f_q(t)≤f_p(t)} w_q,
including all ties and p itself. For any nonempty permitted parameter subset T⊂R, define
    D = max_{p∈A,q∈B} min_{t∈T} (r_p(t)+r_q(t)).
Minima exist because ranks take finitely many values on T; the set T need not be connected or closed. A cap through selected actual endpoints p,q in the two clouds with gradient on this common line pays exactly this rank sum in their two groups, if the pair constraints are physically realizable; letting any t be used only relaxes those constraints. All outsiders and their cost are separate.

We prove:
1. A general weighted interval lower and stronger formula using individual minimum ranks.
2. For two families in which EVERY label can be individually isolated on the common permitted line, if weights are equal WITHIN each group, the value is exactly
    D=min(W_A+w_B, W_B+w_A),
where w_A=W_A/|A| and w_B=W_B/|B|. Hence in the large-cloud limit it pays one full endpoint group, not half, despite arbitrary ranks at other parameters.
3. For arbitrary internally hidden lines with **equal total group masses W** (arbitrary positive finite within-group weights), a stronger universal bound
    D ≥ (2−√2) W ≈ 0.585786 W.
This improves the earlier interval half-group bound in this fixed-line model. For equal unweighted stocks of N each, we give a sharper explicit finite swap-count inequality. The hierarchical special construction achieves W/2+o(W) by actual off-line gradients, thereby genuinely bypassing this restricted-line barrier. It is not a counterexample to the stated lower: its actual target tangent gradient line shifts with the chosen target microparameter and its first-order target lines are degenerate.

## 2. Weighted interval lemma and exact all-exposed value

Let w₀A,w₀B be the minimum individual weights in the groups. Let m_p=min_{t∈T}r_p(t), and M_A=max_{p∈A}(m_p−w_p), M_B similarly. For any real a≤t≤b, a competitor's affine score difference f_q−f_p is nonpositive at t only if nonpositive at a or b. Therefore
    r_p(t) ≤ r_p(a)+r_p(b)−w_p,                              (1)
because the two rank sets both include p. This is valid for all actual real t, including tied scores and arbitrary weight distribution.

Since every cross pair has a witness of joint rank≤D, define for p∈A its nonempty parameter set
    L_p={t∈T:r_p(t)≤D−w₀B},
and for q∈B use threshold D−w₀A. For each cross pair these two parameter sets intersect at a witness. Let I_p=conv L_p be its interval (potentially open/unbounded/singleton); then all cross-family interval pairs intersect. For finite families of intervals with this bipartite property, at least one family has common intersection. Indeed if every A pair intersects, finite one-dimensional Helly gives common A intersection (the statement also holds for nonclosed intervals). Otherwise take two disjoint A intervals, ordered left/right. Every B interval intersects both, hence contains a fixed point separating them (if they touch at an excluded boundary, that boundary point is still strictly between two actual selected points of every B interval). Thus all B intervals have a common point.

Suppose A is the family with common t*. Any t in I_p, being between two actual points of L_p, has r_p(t)≤2(D−w₀B)−w_p by (1). More strongly, choose t_p∈T attaining its minimal rank m_p; this point is in L_p. For any t∈I_p, either t=t_p or t lies between t_p and some actual point of L_p on the other side or farther in the same direction (use the defining interval convex hull). Equation (1) gives
    r_p(t)≤D−w₀B+m_p−w_p.
At t* choose a label p with largest affine score in group A (ties arbitrary). Its WEAK rank is exactly W_A. Consequently
    D≥max(W_A/2+w₀B+w₀A/2, W_A+w₀B−M_A).
The analogous inequality holds for group B if it is the common family. We obtain the general lower
    D≥min{
      max(W_A/2+w₀B+w₀A/2, W_A+w₀B−M_A),
      max(W_B/2+w₀A+w₀B/2, W_B+w₀A−M_B)}.                  (2)
In particular at least half the smaller total group mass is unavoidable, even with arbitrary hidden lines.

If every label is individually isolatable (strictly smallest) at some t∈T, then m_p=w_p and M_A=M_B=0. Formula (2) reduces to D≥min(W_A+w₀B,W_B+w₀A). For any specified cross pair, selecting an exposing t of its A label yields rank fee≤w_p+W_B, or selecting an exposing t of its B label gives ≤w_q+W_A. Thus D≤min(W_B+max_{p∈A}w_p,W_A+max_{q∈B}w_q). Equal individual weights within each group make the two formulas agree exactly. With arbitrary weights this is a sandwich differing only by the within-group extremes. Notably the equality requires no correlation between the slope intervals of the isolating labels; it remains true with all contacts/ties elsewhere and a disconnected allowed parameter set T.

## 3. Stronger counting lower for arbitrary hidden affine lines

First consider unit weights in groups of m and n lines, and let k be an integer such that every cross pair has a witness of combined rank≤k. We enlarge T to all R for this necessary condition. We may make line slopes distinct within each group and all pair crossing times (across and within the groups) distinct. Indeed choose one actual real witness for each demanded cross pair. Under sufficiently small generic perturbations of all affine coefficients, all strictly positive (higher) differences at each finite chosen witness stay positive. A formerly tied group can only break up, so its weak rank at that witness cannot increase. Thus the same cap-rank budget k remains feasible, and we can prove the necessary bound for a generic line arrangement. This handles equal original slopes, coincident lines, simultaneous ties and arbitrary allowed witness sets. Cross-family score crossings are irrelevant because the ranks are computed within groups, though our chosen perturbation may make those generic too.

As t sweeps from −∞ to +∞, the increasing score order in each group reverses its distinct slope order. Each pair of lines of a group crosses exactly once. At any event two ADJACENT ranks a and a+1 in one group swap while the other group's ranks remain fixed. The exact tie moment weak ranks are no smaller than their neighboring open-cell values for each tied label; it creates no additional lower-rank witness.

At any fixed open slope cell, the set of cross pairs with rank sum≤k is the staircase of rank pairs
    {(i,j):1≤i≤m,1≤j≤n,i+j≤k}.
Its size is the constant
    I_k(m,n)=# such integer pairs.
If the event swaps A ranks a,a+1, at most ONE new pair can enter this staircase: the improving label paired with the unique B label at rank k−a. If k−a outside 1,...,n, no new pair enters. Analogous for swaps in B. Thus only A boundary ranks a∈[1,m−1] satisfying 1≤k−a≤n are useful, and B ranks b satisfying 1≤k−b≤m. This is a count of new DISTINCT label pairs along the sweep, not a count of all cap cells or all crossings.

For each a=1,...,m−1, the number of A swaps across its rank boundary a is at least min(a,m−a): the initial set of the a lowest labels and its final reversed-slope counterpart differ by exactly that many exiting old labels, and only a swap at this boundary changes membership (one exit/entry at a time). Therefore the number of useful A swaps is at most
    C(m,2) − ∑_{1≤a<m, k−a∉[1,n]} min(a,m−a).
Similarly useful B swaps ≤ C(n,2) minus its nonuseful minimum sum. Since to witness every cross pair the union of low-rank staircases must contain mn different pairs, the following necessary inequality is proved:
    mn ≤ I_k(m,n)+C(m,2)+C(n,2)
          − ∑_{1≤a<m, k−a∉[1,n]} min(a,m−a)
          − ∑_{1≤b<n, k−b∉[1,m]} min(b,n−b).                (3)
It uses only the reversal and adjacent-swap property of affine lines. No bound on the complexity of a specific level, no convexity of each label's low-rank parameter set, and no independent probability assumptions are needed.

For m=n=N, k≤N and k≥ceil(N/2), we have I_k=C(k,2) and the nonuseful boundaries are a≥k. Each min(a,N−a)=N−a, so (3) becomes
    N² ≤ C(k,2)+N(N−1) − (N−k)(N−k+1),
or
    k(k−1)/2 ≥ N+(N−k)(N−k+1).                             (4)
For k≤ceil(N/2), monotonicity of the staircase means feasibility would imply feasibility at k=ceil(N/2). But that value violates (4) for every N≥2 (put h=N−k≥k−1, so the RHS N+h(h+1)>k(k−1)/2). Thus the relevant k exceeds half, or if k≥N+1 the following asymptotic is already automatic. Dividing (4) by N² and letting N grow yields
    (k/N)^2/2 ≥ (1−k/N)^2 + o(1),
so k/N≥2−√2−o(1). Equivalently the worst cross rank sum is at least 0.292893 of the combined two-group unit mass, instead of the interval bound 1/4 of total.

## 4. Arbitrary weights and local physical significance

When A,B have the same total W but arbitrary finite positive weights, approximate each group by exactly N equal copies, with copy counts approximating N w_p/W to within 1 (largest remainders, take large N so every positive label has copies). Form nearly identical affine score lines for the copies at each original label. At one chosen witness t of every original cross pair, preserve all original strict higher-score inequalities under one sufficiently small generic perturbation. Then any pair of copies of the two chosen original labels has combined count at that witness at most N D/W+O(|A|+|B|): ties between original labels are all counted in the original weak ranks, and perturbing copies cannot increase the rank beyond all copies of these lower/equal original labels. Thus the generic unit-weight condition holds with integer k at most N D/W+O(|A|+|B|). Apply (4) and take N→∞. This proves D≥(2−√2)W. For unequal total masses, approximate with a common small per-copy weight and proportional group copy counts, applying (3); we do not assert a simple universal sharp unequal-mass coefficient here.

For actual microclouds, if all requested physical caps are constrained to through-pair planes with gradients on one fixed affine line, their true endpoint-group costs are precisely weak rank sums at those gradients; hence (2),(3) are lower bounds even after relaxing the requirement that a plane actually pass through both chosen actual endpoints. This is why the fixed-gradient-line obstruction is useful. In the special hierarchical construction of the preceding packet, one target's tangent condition is g·d=κ+2t_j, which changes with that chosen target parameter t_j. Different selected target labels use different PARALLEL nearby lines, not one common line. The positive residual and two-scale factorization then pays W/2+1/m fraction rather than the greater (2−√2)W. One cannot argue that their macro-normal convergence to a common line preserves endpoint rank: the target exposure scores become degenerate on the limiting line (and normalized differences can be of smaller scale). This explicitly identifies a mechanism that a fixed-line asymptotic simplification would lose.

There is a conditional stable transfer which makes the distinction precise. Fix normalized finite microvector clouds (each label displacement/height increment scaled by its common positive small group scale; group scales may differ) and weights. Suppose arbitrarily small physical scales admit demanded through-pair caps, their gradients uniformly bounded and approaching a fixed macro line, and their paid endpoint-group cost ≤b. For every finite cross pair take a subsequence of gradients converging on the line (a diagonal subsequence exists across the finitely many choices). Strict normalized score inequalities at a limiting gradient eventually retain sign; any label with STRICTLY lower score than the selected endpoint must have been paid in that physical cap. The weak rank at the limit can exceed paid mass only by the mass of a tied score group. If along the line each equal-score group in A and B has total mass at most τ_A,τ_B, respectively, then D≤b+τ_A+τ_B. Apply the fixed-line lower to obtain b≥(2−√2)W−τ_A−τ_B for equal total W (and similarly the interval bound). In particular nondegenerate limiting affine score lines with at most double ties and individual weights tending to zero give a stable limiting obstruction IF this per-finite-shape small-scale passage is valid. We do not assume arbitrary evolving microcloud shapes have such uniform tie control and convergence; the hierarchical special target specifically can have a large completely tied first-order group. This is a local conditional obstruction, not a global lower on δ_down.

## 5. Explicit hidden rank games and independent exact controls

The exact BigInt replay computes all within-family rational crossing parameters, sorts the open slope cells, takes one actual rational parameter in each, independently evaluates every affine score and weighted weak rank, and obtains every cross-pair minimum. Every exact tie moment is tested not to improve the open-cell minimum. It verifies the union inequalities (1), its refined minimum-rank version, (2), and all-exposed exact formula for equal-within-group weights. For generic unweighted families it also checks every crossing swaps neighboring ranks only, the actual counts per rank boundary satisfy the reversal replacement lower, every low-staircase introduces at most one newly covered pair per event, and (3) at every allowable integer threshold.

Two rational hidden-line examples show that the all-exposed formula does not hold if individual exposure is dropped. Write each line as (slope,intercept):
- N=3: A=((0,0),(3,−12),(4,−12)), B=((0,0),(3,−3),(4,−8)). A/B both have unit within-group weights. Every cross pair has combined rank≤3, and some exactly3; A all exposed, B middle line has minimum rank 2. This reaches the finite lower (4) and interval bound. All-exposed value would be4.
- N=4: A=((0,0),(1,−10),(2,−12),(3,−12)), B=((0,0),(400,−1000),(420,−1400),(422,−1401)). Every cross pair has worst minimum rank4 (A all exposed, B one hidden), reaching the finite interval and crossing bounds. All-exposed value would be5.
These explicit rank games are not fixed macro physical cap realizations; the independent score model is a necessary condition for that local mechanism. Unrestricted line-family asymptotic sharp value between the lower (2−√2)W and the trivial exposed construction W+o(W) is not settled.

Replay: 38 banks, 1,155 exact open cells, 1,117 tie samples, 1,265 cross-pair minima; 20 fully generic unit-weight banks, 679 exact adjacent-score swaps, 213 threshold-bound tests, 193 rank boundary replacement tests. Ten all-exposed banks with equal weights within each group satisfy the exact closed formula, 28 arbitrary/hidden banks, two explicit hidden small extremals. Total 2,468,351 exact assertions, including 2,403,899 rank-union/refinement checks. The weighted and unweighted controls do not infer the asymptotic from finite samples; it follows from the reversal count and cloning argument.

This new combinatorial rank model helps distinguish a genuine geometric advance (hierarchical half-source fee) from merely assigning different planar circle tangencies on one fixed macro line. It remains a controlled local restriction on downward microclone construction, not a numerical claim about the original unrestricted δ_down.
