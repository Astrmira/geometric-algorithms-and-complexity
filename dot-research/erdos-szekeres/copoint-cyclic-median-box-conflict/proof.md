# Cyclic median walls and lower/upper conflict matching for critical boxes

## Scope

Use the same finite score stock, unit critical arcs and actual exact volume identity as the two-sided-box-flow packet. A root x has three distinct stage ranks with actual scores z_x=(a_x,c_x,d_x) and sum zero. Overlap boxes are indexed by triples of arcs, and have l=(v2,v0,v1), h=(u0,u1,u2), l≤h. A box is feasible iff sum(l)≤0≤sum(h). In the no-adjacent-overlap special case, no output label of the preceding role is also an input label at the same stage; then every coordinate inequality of an overlap box is strict. The conflict bound itself does not need this special case.

An arc's two endpoint roots are either equal or strictly ordinary comparable in that role (input root precedes output root). To see this directly, a positive mixed unit difference at (input i, output j) means that adding the input endpoint to the suffix increases the longest-chain length at output j, but not at the previous output. A maximum chain attaining the new larger value must use the input endpoint and the new output endpoint: without the input it cannot exceed the old suffix value, and without the new output it cannot exceed the previous prefix value. Its first root is the input endpoint and last root the output endpoint. Distinct endpoints have strictly increasing input and output scores.

For labels i,j,k, write cyc(i,j,k) when i→j is ordinary role 0, j→k ordinary role 1, and k→i ordinary role 2. This is a geometric oriented cycle with six strict comparisons.

## 1. Cyclic potential-negative walls

Let i,j,k be the output labels at stages 0,1,2 of an overlap box, so l=(a_i,c_j,d_k). Use the ordinary endpoint property of arcs and coordinate overlaps to get
    a_i ≤ a_j, c_j ≤ c_k, d_k ≤ d_i.
If sum(l)>0, then sum(l)=a_i+c_j+d_k>0, and subtracting the three roots' own zero sums gives, respectively,
    c_j−c_i > d_i−d_k ≥ 0,
    d_k−d_j > a_j−a_i ≥ 0,
    a_i−a_k > c_k−c_j ≥ 0.
Thus c_j>c_i, d_k>d_j, a_i>a_k, so all three roots are distinct; the first three weak inequalities are therefore also strict (stage genericity). Hence cyc(i,j,k). A bad lower wall can occur only at a cyclic output triple.

Let i',j',k' be the input labels at stages 0,1,2, so h=(a_i',c_j',d_k'). Now the comparison path through each arc yields
    c_i'≤c_j', d_j'≤d_k', a_k'≤a_i'.
If sum(h)<0, subtracting each root's zero sum gives
    a_j'−a_i' > d_k'−d_j' ≥ 0,
    c_k'−c_j' > a_i'−a_k' ≥ 0,
    d_i'−d_k' > c_j'−c_i' ≥ 0.
Again strictness in all six comparisons follows, proving cyc(i',j',k'). The nonpositive/nonnegative zero-wall boundary with three distinct labels under strict coordinate comparisons obeys the same strict cyclic pattern, since the complementary positive intervals cannot vanish.

These implications are necessary only. Cyclicity is purely order-theoretic, whereas signs of wall sums depend on actual additive coordinates. No claim that every cyclic wall can independently turn bad is made.

## 2. Bipartite conflict bound

Let O be the number of overlap boxes. Let L be the set of boxes whose output labels are cyclic and H the set whose input labels are cyclic (treat separate lower and upper copies if a box belongs to both). Make a bipartite graph on L,H, connecting a lower copy B to an upper copy B' when l_B≤h_B' coordinatewise. Under actual additive scores, such copies cannot simultaneously be bad: sum(l_B)≤sum(h_B'), while bad means respectively positive and negative. Thus the true collection of all bad lower and upper copies is independent in this bipartite graph. Its size is at most |L|+|H|−ν, where ν is maximum matching size, by König's theorem. A box cannot have both bad lower and bad upper because l≤h. Consequently
    V ≥ O−|L|−|H|+ν.
The same proof permits removing potential bad copies ruled out by any other proved necessary condition (e.g. a root dominating the lower wall or dominated by the upper wall), and keeping the induced conflict graph.

The naive forced-only bound O−|L∪H| is not enough even at no-adjacent-overlap loop-only stocks. The actual seven-root integer fixture has O=8, six noncyclic forced boxes, one lower potential and one distinct upper potential. The conflict edge between them gives ν=1 and hence bound seven, while actual V=8. This refutes only the forced-only proposed proof, not V≥n. It also shows that lower/upper conflicts can strictly improve the bound.

## 3. Replay and conjectural scope

Run node check.js for exact bounded controls of 2,500 actual integer stocks. Independently generated chain tables and arc boxes are checked against the earlier direct plane-degree body computation. Every actual sign violation is checked for its cyclic type; the conflict bound is compared to exact V. The actual seven-root fixture has zero adjacent overlaps, all arcs loops and the counts just stated.

The optional search.js is a deterministic local search over actual integer stocks, checking the conflict bound on every no-overlap candidate. It prints the number of qualifying candidate occurrences (not independent stocks), not a total stock classification. The abstract-search.js uses only three pair-consistent total orders (no actual sum constraints) and checks the purely ordinal conflict bound; it is likewise a limited search. The evidence does not prove that O−|L|−|H|+ν≥n in all no-overlap stocks. That statement, or its purely pair-consistent order strengthening, is a new proposed route.

For a hypothetical actual smallest counterexample, one can fix the strict stage orders and the strict signs of all currently bad box walls. Every stock in this strict region has V≤n−1; by minimality V must remain n−1, so all previously good walls must retain their feasible signs. This exact region observation is not a contradiction; it may be used to obtain linear implication certificates. It uses actual additive scores and the minimal-counterexample hypothesis, not just abstract order data.
