# C7: all three-permutation-block DS3 words have strict rational cubic samples

## Theorem

Let a word on \(n\) labels be partitionable into at most three contiguous blocks, each containing no repeated label. A block may omit labels or be empty. Assume that every two-label projection, after deleting adjacent duplicate letters, has length at most four (the DS(3) condition). Then there exist rational cubics (of degree at most three) whose strict lower-envelope samples, in increasing time, give the word. If the word is itself insertion-maximal DS(3) on its label alphabet, it is therefore the literal whole-axis strict lower-envelope word after a sufficiently small generic rational perturbation, by the previously proved maximal weak-to-literal bridge. The weak realization has coefficient and sample bit lengths \(O(\log(n+1))\).

This is a sufficient criterion for an arbitrary number of labels, not a claim for all DS(3) words. In particular the word may have repeated letters across the cut itself if one only wants the sampled word; compress such repetitions for the usual envelope word.

## 1. Normalized slope partial order

Place three narrow sample bands near \(c_1=-1,c_2=0,c_3=1\), and write \(R(t)=t^3-t\). The desired central values of a preliminary cubic \(Q_i\) are zero at centers where label \(i\) is active and strictly positive at all other centers. Define its normalized slopes at active centers by
\[
x_{ij}=Q_i'(c_j)/R'(c_j),\qquad (R'(c_1),R'(c_2),R'(c_3))=(2,-1,2).
\]
Within each band the actual slopes must strictly decrease in the desired sample order. Thus the normalized slope order decreases in bands 1 and 3 and increases in band 2.

A label present in all three bands has \(Q_i=a_iR\), so its three normalized slopes must coincide. Call these labels anchors. A label present in exactly two bands \(j<k\) has one missing center \(l\) and its central value there will be \(v>0\). Let \(L_l(t)=R(t)/[(t-c_l)R'(c_l)]\) be the quadratic Lagrange basis. Every such cubic has the form \(Q_i=a_iR+vL_l\); hence
\[
 x_{ij}-x_{ik}
 =\frac{v}{R'(c_l)}\left(\frac1{c_j-c_l}-\frac1{c_k-c_l}\right)
 =\mu_{jk}v.
\]
For \((j,k)=(1,2),(2,3),(1,3)\) the constants are \(1/4,1/4,2\), respectively. In particular the exact required cross-band constraint is \(x_{ij}>x_{ik}\). A singleton label has no such constraint.

Construct a directed graph of strict descending normalized slopes. Each active label occurrence is a node, with all three nodes of an anchor identified. Each band orders its nodes by the required decreasing \(x\), and each two-band label has one directed edge from its earlier node to its later node.

**This graph is acyclic.** A directed cycle not containing an anchor cannot move backward between bands; if it stays within one band, its strict total order precludes a cycle. If it contains an anchor \(A\), leave \(A\) along the cycle. The next node must be strictly below \(A\) in the normalized order of its band. Within a band any descending edge from a node below \(A\) stays below. A two-band label \(B\) cannot change from below \(A\) in its earlier band to above \(A\) in its later band: for active-band pair \((1,2)\) the actual projected orders in these bands would be \(AB,AB\), followed by \(A\) in band 3; for \((2,3)\) they would be \(BA,BA\), preceded by \(A\); and for \((1,3)\) the orders would be \(AB,BA\) separated by \(A\). In all three cases the two-label projection contains the forbidden \(ABABA\). Also the relative normalized order of two anchors is identical in every band. Indeed they occur in all three bands, and if two successive raw two-letter orders fail to reverse, their total compressed projection has at least five letters. This proves that an edge cannot take the cycle from below \(A\) to \(A\) or above it. Contradiction.

Assign distinct positive integer normalized slopes by a topological ordering (an identified anchor receives one integer), bounded by the number of nodes, at most \(3n\).

## 2. Actual preliminary cubic and linear scales

Let \(B_i\) be the quadratic interpolating its three central values. An anchor has all values zero. For a two-band label use value \(v=(x_{ij}-x_{ik})/\mu_{jk}>0\) at the one missing center and zero elsewhere. For a singleton use value 1 at each missing center and zero at the active center. At any active center \(c_j\), put
\[
 a_i=x_{ij}-B_i'(c_j)/R'(c_j),\qquad Q_i=a_i R+B_i.
\]
This is independent of the active center chosen: for anchors it is tautological, and for two-band labels it follows from the exact slope-difference formula. These are rational cubics with the prescribed central values and slopes. No limiting assertion about nominal polynomials is needed at this point.

In block \(j\) with labels \(i_0,\ldots,i_{b-1}\), set \(s_h=h+1/2\) and \(D_h=Q_{i_h}'(c_j)\), so \(D_0>\cdots>D_{b-1}\) are distinct integers. Prescribe intercepts
\[
\beta_{i_0,j}=0,\qquad \beta_{i_{h+1},j}=\beta_{i_h,j}+(D_h-D_{h+1})(h+1).
\]
The lines \(D_h s+\beta_{i_h,j}\) have adjacent intersections at \(s=1,2,\ldots,b-1\) and strict sampled winner \(i_h\) at \(s_h\). Comparing a nonadjacent line is the telescoping sum of consecutive differences, all with the same strict sign at the appropriate sample. The minimum gap against any other active line is at least \(1/2\).

Interpolate a quadratic \(C_i\) having value \(\beta_{i,j}\) at each active center and zero at missing centers. Take the final polynomial and samples
\[
 P_i(t)=Q_i(t)+\delta C_i(t),\qquad
 t_{jh}=c_j+\delta s_h.
\]
At an active center,
\[
P_i(c_j+\delta s)=\delta[D_i s+\beta_{i,j}]+O(\delta^2).
\]
An inactive label tends to its strictly positive central value. Consequently all strict lower-envelope samples are as prescribed for small positive \(\delta\), and the three bands are correctly ordered.

## 3. Explicit rational precision

One can uniformly use
\[
 \delta=\frac1{10^6 n^5}.
\]
Here are ample elementary bounds. All \(x\) are integers in \([1,3n]\), missing values lie in \([1/2,12n]\), and the Lagrange quadratics are \((t^2-t)/2,1-t^2,(t^2+t)/2\). Thus every coefficient of \(B_i\) has absolute value at most \(36n\), \(|a_i|\le111n\), and every coefficient of \(Q_i\) has absolute value at most \(160n\). All preliminary coefficients have denominator dividing eight. The actual slopes at one center have absolute value at most \(6n\), and their range is at most \(6n\); summing the adjacent jump times weighted by \(h+1\le n\), the intercepts are bounded by \(6n^2\), and also by \(3n^3\) for \(n\ge2\) (for \(n=1\) they are zero). Every coefficient of \(C_i\) is at most \(20n^3\) in absolute value and has denominator dividing two.

For \(|t|\le2\), \(|Q_i''(t)|\le2240n\), \(|Q_i'(t)|\le2720n\), \(|C_i'(t)|\le100n^3\), and \(|C_i(t)|\le140n^3\). All sample displacements are at most \(n\delta\). After division by \(\delta\), the active-line Taylor error is at most \(1120n^3\delta+100n^4\delta\le1220n^4\delta\), so comparing two active curves changes a line gap by at most \(2440n^4\delta<1/2\). At an inactive center the value remains at least \(1/2-(2720n^2+140n^3)\delta>0.49\); an active curve's absolute value is less than \(0.01\), by \(\delta (6n^2+3n^3)+1220n^4\delta^2\). The three sample bands are disjoint. This gives the claimed logarithmic bit length and rational strict realization. Cubics of exact degree three may be obtained by adding a common rational cubic with leading coefficient avoiding the finitely many bad values.

## 4. Substitution into an existing weak cubic word

Suppose a strict sampled cubic word has a label \(X\) appearing in at most three specified sampled positions (as usual, first compress adjacent copies). At each occurrence choose its existing rational sample center \(c_j'\). Replace \(X\) there by an ordered block of new labels, no repeats inside each block, whose combined word is DS(3); all the new labels are disjoint from the remaining old alphabet. Then the substituted word is also weakly realizable by cubics. Indeed the preceding graph argument is independent of the spacing of three increasing real centers. For centers \(c_1'<c_2'<c_3'\), \(R=\prod_j(t-c_j')\) has derivative signs \(+,-,+\); with \(j<k\) and missing \(l\), the displayed coefficient \(\mu_{jk}\) is positive in every case (direct signs or cancellation), so the same proof and intercept construction apply. If fewer than three occurrences, pad with empty bands at arbitrary remaining distinct centers in increasing order.

Define each new label's polynomial as \(p_X+\epsilon P_i\), removing the old label \(X\), with the local \(\delta\) sufficiently small. Strict victories of \(X\) at the original centers persist against all other old labels in a small neighborhood. After choosing the finitely many new sample times, taking \(\epsilon>0\) sufficiently small preserves all old-label victories away from those centers and prevents a clone from losing to an old competitor at any new sample. Within the new family the common \(p_X\) cancels and \(\epsilon>0\) preserves all strict pairwise comparisons. Rational choices retain rational data. This is a physical cubic substitution, not a statement that arbitrary substitution preserves the DS(3) condition. The finite-word conclusion itself ensures DS(3) after compression.

## 5. Independent exact controls

The companion check.py uses no numerical solver. It generates all triples of partial permutations on up to four symbols, identifies canonical first-occurrence labeling, and tests the pairwise DS condition independently of the slope-DAG construction. For every valid word, it topologically sorts the graph, verifies the exact central values and normalized derivatives with Python Fraction, constructs the rational polynomial coefficients, and independently evaluates all actual sample comparisons as homogeneous integer cubic values. Additional independent random permutation triples for 5,6,8,12 labels are filtered by DS(3); larger sparse/dense mixed blocks through 64 labels use a separate structured generation and independently check DS(3). The totals and exact witness hash are saved in results.jsonl. The finite replay is a control of the analytic theorem; no step of the proof depends on exhaustive testing for arbitrary n.
