# C7: four permutation blocks, every label present at least three times

## Theorem

A DS(3) word partitioned into four consecutive blocks, each containing no repeated label, has a strict rational cubic sampled realization whenever every label appears in at least three of the four blocks. The label set is arbitrary in size; up to one label may appear in all four. The realization uses four narrow bands about centers \(0,1,2,3\). For these centers the rational bit length is polynomial in \(n\). The construction also works at any prescribed four increasing rational centers, allowing subsequent physical cubic cloning into four occurrences of an existing label. This is not a theorem for arbitrary four-block DS(3) words with labels present only once or twice.

As usual, DS(3) is the condition that every two-label projection compresses to length at most four. Repetitions across boundaries can be compressed. A maximal DS(3) word satisfying this hypothesis is a literal whole-axis word by the previously proved maximal weak-to-literal bridge and a small generic perturbation.

## 1. Reduction to positive missing-center values

Write the four centers \(c_0<c_1<c_2<c_3\), \(R(t)=\prod_{j=0}^3(t-c_j)\), and define the cubic Lagrange basis
\[
 L_l(t)=\frac{R(t)}{(t-c_l)R'(c_l)}.
\]
A label of type \(l\) is missing precisely in block \(l\). Give it the preliminary cubic \(Q_i=v_iL_l\) for a positive \(v_i\). A label present in all four blocks has \(Q_i=0\). There is at most one such all-four label: two would appear together in every block, and their projection has at least five runs even when their orders reverse at every boundary.

Each active center has value zero, while the one inactive center has positive value \(v_i\). The derivative at an active center \(j\ne l\) is
\[
 D_{jl}v_i=\frac{R'(c_j)}{(c_j-c_l)R'(c_l)}v_i.
\]
We must choose the positive scalars \(v_i\) so that in every block the derivatives strictly decrease in the given actual letter order. Once this is done, the same local line-intercept construction as for three bands will give strict physical cubic samples.

The sign of \(D_{jl}\) is independent of actual spacings. For two labels of the same type, their order must alternate across their three common blocks: otherwise the compressed pair projection has length at least five. The derivative sign also alternates across these three centers (derivatives at the three simple roots of a cubic alternate). Thus the desired strict comparisons specify one consistent order on the \(v_i\) within each type.

## 2. Complete pair table

For different types \(a<b\), write \(A\) for a type \(a\) label and \(B\) for type \(b\). They occur together in two common blocks \(j<k\). DIRECT means the displayed signs of \(D_{ja},D_{jb}\) force the given order for all positive \(v\). The complete list of allowed orders in the two common blocks follows by inserting the two single-letter blocks (block \(a\) contains only \(B\), block \(b\) only \(A\)) and forbidding five alternating runs.

| Missing types \(a,b\) | Common centers \(j,k\) | Allowed raw orders | Needed extra inequality |
|---|---|---|---|
| 0,1 | 2,3 | AB, BA | Both DIRECT |
| 0,2 | 1,3 | BA, AB or BA, BA | Center 1 DIRECT; center 3 compares two negatives |
| 0,3 | 1,2 | BA, AB or AB, BA or BA, BA | Two same-sign comparisons, analyzed below |
| 1,2 | 0,3 | AB, AB | Both DIRECT |
| 1,3 | 0,2 | AB, BA or BA, BA | Center 2 DIRECT; center 0 compares two positives |
| 2,3 | 0,1 | BA, AB | Both DIRECT |

An all-four label \(A\), if present, and a three-block label \(B\) have a single possible raw order sequence in their three common blocks. For missing \(l=0,1,2,3\), these are respectively AB/BA/AB, BA/AB/BA, AB/BA/AB, BA/AB/BA. Direct differentiation shows that these are exactly the comparisons of 0 with \(v_B D_{jl}\). This handles every comparison with the optional all-four label.

It remains to coordinate only the three type-pair interactions \(2\!-\!0\!-\!3\!-\!1\), a path. We first solve its middle edge.

## 3. Types 0 and 3: positive interval representation

For a type 0 label \(A\) and type 3 label \(B\), both derivatives are negative in block 1 and positive in block 2. Thus in block 1 the order AB means \(v_A/v_B<\kappa_1\), and in block 2 the order AB means \(v_A/v_B>\kappa_2\), where
\[
 \kappa_j=\frac{(c_j-c_0)|R'(c_0)|}{(c_3-c_j)|R'(c_3)|}\quad(j=1,2),
 \qquad 0<\kappa_1<\kappa_2.
\]
For equally spaced centers \(0,1,2,3\) these are \(1/2,2\). The forbidden raw pair AB,AB is exactly the incompatible demand \(v_A/v_B<\kappa_1\) and \(>\kappa_2\). The other three combinations are locally possible.

Here is a simultaneous representation of all comparisons, not just pairwise feasibility. List type 0 labels \(A_1,\ldots,A_a\) and type 3 labels \(B_1,\ldots,B_b\) in increasing order of their desired positive values. For each \(B_j\), the block 1 comparison prescribes a lower cut \(p_j=\#\{i:v_{A_i}<\kappa_1v_{B_j}\}\); the block 2 comparison prescribes an upper cut \(q_j=\#\{i:v_{A_i}<\kappa_2v_{B_j}\}\). Each is an initial segment in the internal \(A\)-order, because each block gives a single total derivative order. Similarly both sequences of cuts are nondecreasing in \(j\), because the internal \(B\)-order is consistent in both blocks. The DS pair table forces \(p_j\le q_j\). These are the only conditions needed.

Place preliminary \(A_i\) at coordinate \(i\). Place ordered rational endpoints \(s_j\) in the open unit gap \((p_j,p_j+1)\), and \(t_j\) in \((q_j,q_j+1)\). Inside each gap place all starts in their increasing \(j\)-order, followed by all ends in their increasing \(j\)-order. This guarantees strict increasing starts, strict increasing ends, and \(s_j<t_j\), with all endpoints distinct. If \(b>0\), these can use common denominator \(2b+1\).

We need an increasing transformation \(\phi\) on these coordinates such that
\[
 \phi(t_j)=K\phi(s_j),\qquad K=\kappa_2/\kappa_1>1.
\]
The following elementary order-conjugacy gives it. Define \(f:\mathbb R\to\mathbb R\) to be the increasing piecewise-linear homeomorphism taking \(s_j\) to \(t_j\), with affine interpolation between the knots and constant positive displacement on both tails. Because \(t_j>s_j\), we have \(f(x)>x\) everywhere, by linearity. Take base coordinate zero, below every endpoint, and an increasing linear map from \([0,f(0)]\) onto \([1,K]\). Extend to other fundamental intervals by
\[
 \phi(f^r(x))=K^r\phi(x),\qquad x\in[0,f(0)],\ r\in\mathbb Z.
\]
This is well-defined, increasing and positive: the \(f^r(0)\) tend to both infinities since \(f(x)-x\) has a positive uniform minimum; the endpoints match. It satisfies \(\phi(f(x))=K\phi(x)\). At rational input every iterate or inverse iterate of \(f\) is rational and the initial linear map and \(K\) are rational, so the finitely needed \(\phi\)-values are rational.

Set
\[
 v_{A_i}=\phi(i),\qquad v_{B_j}=\phi(s_j)/\kappa_1.
\]
The strict order and both cuts now hold exactly: the upper threshold is \(\phi(t_j)\). If \(b=0\), simply use increasing positive rational \(v_{A_i}\); the case \(a=0\) is also covered by the construction (all endpoints in the one gap).

This is the key compatibility mechanism: transforming a proper ordered interval family into intervals with one common positive ratio. It simultaneously respects both comparison bands and arbitrary type sizes.

## 4. Extend the end types

The remaining nontrivial same-sign comparison of types 0 and 2 occurs in block 3, where both derivatives are negative. At equally spaced centers it compares \(-v_0/3\) with \(-3v_2\), so a type 0 label precedes a type 2 label exactly when \(v_0<9v_2\). At arbitrary centers replace 9 with the corresponding fixed positive derivative-magnitude ratio. For every type 2 label this specifies one initial cut in the ordered type 0 values. The cuts are nondecreasing in the internal type 2 order. Choose the scaled type 2 values strictly inside the indicated gaps, assigning multiple such values in their required increasing order within any common gap. All can be rational positive; for an initial empty gap use lower bound zero and for the last use any strictly larger finite upper bound.

Likewise types 1 and 3 have two positive derivatives at block 0 (respectively \(3v_1,v_3/3\) for equal centers); this compares \(9v_1\) against \(v_3\), and prescribes one cut in the already fixed type 3 values. Choose increasing positive rational type 1 values inside these gaps. Since type 1 and type 2 have only fixed-sign interactions with each other, there is no additional coupling. All pairs in every block now have their required strict derivative ordering.

## 5. Physical cubics and precision

In each block \(j\) enumerate its labels \(i_0,\ldots,i_{b_j-1}\) with strictly decreasing slopes \(d_h=Q_{i_h}'(c_j)\). Prescribe intercepts \(\beta_{i_0,j}=0\) and \(\beta_{i_{h+1},j}=\beta_{i_h,j}+(d_h-d_{h+1})(h+1)\). Their corresponding affine lines have the desired strict winners at arguments \(h+1/2\), with minimum active line gap at least half the minimum adjacent slope gap. Let \(C_i\) be the cubic interpolating these intercepts at active centers and zero at the missing center. Finally take
\[
 P_i(t)=Q_i(t)+\delta C_i(t),\qquad t_{jh}=c_j+\delta(h+1/2).
\]
Taylor expansion shows that after division by \(\delta\), each active sample converges to the corresponding line comparison; each inactive curve retains its positive central gap \(v_i\). A single sufficiently small rational \(\delta>0\) realizes every strict sample. As in the three-block theorem, arbitrary original rational centers also allow the substitution \(p_X+\epsilon P_i\) at four strict sample occurrences of an old label \(X\), using small \(\epsilon>0\) to preserve all outside winners.

For centers \(0,1,2,3\), there is a polynomial bit bound on these explicit data. Preliminary \(f\)-knots have denominator \(2b+1\), lie in \((0,a+1)\), and \(f(x)-x\ge1/(2b+1)\). To evaluate \(\phi\) at any needed nonnegative coordinate at most \((a+1)(2b+1)+1\) inverse iterations suffice. Each piece of \(f^{-1}\) is a rational affine map of \(O(\log(n+1))\)-bit coefficients, so the rational iterates and their \(4\)-powers have \(O(n^2\log(n+1))\)-bit scalar data. Inserting several values in a rational gap increases this bound only polynomially. All cubic interpolations use a fixed matrix. No exact bit bound on global literal perturbations is asserted.

For explicit strict samples let \(M\ge1\) be the maximum coefficient magnitude in all \(Q_i,C_i\), and \(\gamma\le1\) the minimum of 1, all positive inactive values and half of all adjacent slope gaps (drop an absent collection from the minimum). Set
\[
 \delta=1/\left\lceil1000 M(n+1)^2/\gamma\right\rceil .
\]
On \(|t|\le4\), the derivative bounds are \(|Q_i''|\le26M,\ |Q_i'|,|C_i'|\le57M,\ |C_i|\le85M\). Displacements are at most \(n\delta\). Each active scaled Taylor error is at most \((13n^2+57n)M\delta\); two errors sum to less than \(\gamma/2\). An inactive value changes by at most \((57n+85)M\delta<\gamma/4\), and an active value has magnitude less than the same bound. Thus all line/envelope inequalities are strict; samples in distinct bands remain ordered. The selected reciprocal integer \(\delta\) retains polynomial bit length.

## 6. Exact replay

The companion check.py independently tests the compressed two-label condition, constructs the rational missing-value ratios by inverse iteration of \(f\), verifies all actual derivative orders, and then evaluates all sample inequalities as homogeneous integer cubic powers with a common positive coefficient denominator. It enumerates every canonical four-block partial-permutation quadruple on up to four labels satisfying the high-occupancy hypothesis; extra independent random permutation quadruples are tested only if DS(3), and larger structured random banks through 64 labels test the construction on fresh genuine words. The stored hash covers the literal integer coefficients and all samples. The analytic proof is not a finite-enumeration extrapolation.
