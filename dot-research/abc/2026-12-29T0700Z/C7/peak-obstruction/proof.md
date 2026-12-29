# Bounded peak-width decompositions cannot be universal, even on fully reducible full-dimensional cubic banks

The companion peak-width theorem bounds marked equal-width pairs by a linear multiple of N when the old cubic labels admit an order with bounded simultaneous local peaks. This note identifies a sharp geometric obstruction to that **method**, not to the unrestricted linear-pair conjecture.

For a total order of a bank, its kinetic peak width is the maximum number of strict local peaks of its sampled scores over all real abscissae where adjacent comparisons do not tie. A decomposition means a partition of the bank into k nonempty subbanks, with an arbitrary separate order of width w_j on each. An isolated label has width one. The conclusions below allow even different orderings in different subbanks.

## A general evaluation-grid obstruction

Suppose N=q^d for an integer q≥2, d≥2, and the labels are indexed by points g=(g₁,…,g_d) of {0,…,q−1}^d. There exist d evaluation abscissae t₁,…,t_d such that for each coordinate r:

1. All scores p_g(t_r) are distinct.
2. If g_r<h_r then p_g(t_r)<p_h(t_r).

Thus the score order at evaluation r refines the order of the r-th grid coordinate. The actual perturbations of ties need not be small or equally spaced.

For one ordered subbank of width w, at a fixed evaluation the sequence of adjacent comparison signs has at most 2w−1 sign changes. This follows by alternating peaks and valleys, including the two possible endpoint peaks. Cut the sequence of grid labels at all vertices where such a sign change occurs in any of the d evaluations, retaining a cut vertex as the shared endpoint of both pieces. At most 1+d(2w−1) pieces result. Within a piece there is a fixed choice of a sign for each coordinate so the signed original grid coordinates never decrease along the piece. Since the labels are distinct, every adjacent step strictly increases their **integer signed coordinate sum** by at least one. The sum's possible range has length d(q−1), so each piece has at most d(q−1) adjacent steps. If the ordered subbank has s labels (the s=1 case is immediate),
\[
 s\le 1+d(q-1)[1+d(2w-1)]\le 1+2d^2(q-1)w.
\]
For any decomposition therefore,
\[
 q^d\le k+2d^2(q-1)\sum_{j=1}^k w_j,\qquad
 \sum_j w_j\ge\frac{q^d-k}{2d^2(q-1)}.
\]
Since k≤Σw_j, the latter also gives Σw_j≥q^d/[1+2d²(q−1)]. In particular a bounded number of bounded-width orders does not suffice. There is no requirement that the original grid labels constitute any geometric neighbor graph.

## Rational full-rank cubic banks: sharp exponent 3/4

Set d=4, take evaluation times t_r=r−1, and let L_r(t) be their rational cubic Lagrange interpolation basis. Put I(g)=Σ_{r=1}^4 q^{4-r}g_r and δ=1/(4q⁴). The bank
\[
 p_g(t)=\sum_{r=1}^4 (g_r+\delta I(g))L_r(t)
\]
satisfies both evaluation-grid conditions. The linear map g↦g+δ I(g)(1,1,1,1) is invertible, so the coefficient vectors affinely span R⁴. Every coefficient is rational. Add a common cubic if needed to make all scores degree exactly three; this does not change the orders or widths.

The lower bound on Σw_j is Ω(q³)=Ω(N^{3/4}). It is sharp in exponent even without decomposition: use the lexicographic order with the last coordinate varying fastest. The q³ consecutive blocks of q labels have the same within-block score differences, a single fixed nonzero polynomial in t. Outside adjacent ties each block is therefore monotone with the same orientation. There is at most one peak per block (possibly no peak), and the kinetic width is ≤q³. This proves Θ(N^{3/4}) for the minimum total width over partitions and separately for the minimum width of a full-bank order.

These coefficient points form an affine grid parallelotope. Its scores can have a very short upper envelope, governed by its constant number of extreme points. Thus a high peak width is only one possible failure mode of the order-based bound.

## A fully reducible, full-affine-rank cubic counterfamily

Now set d=2, use rational parameters a=g₁+δ I(g), b=g₂+δ I(g) for I(g)=qg₁+g₂, δ=1/(4q²), and take genuine cubic scores
\[
                 p_g(t)=[(1-t)a+tb]^3 .
\]
The evaluations at t=0,1 meet the grid conditions because real cubing is strictly increasing. The width lower bound is Ω(q)=Ω(√N) for every decomposition. Lexicographic order gives width at most q by the same monotonicity argument, since each within-block difference of the underlying linear functions is the same (cubing preserves its sign). Therefore its minimum total width is Θ(√N).

All pair-comparison polynomials factor over Q with a rational linear factor or have degree less than three, by difference of cubes. If two underlying lines have equal slope their difference is a nonzero constant; the comparison then has no real zero, which is harmless for endpoint colors. Indeed any actual switch comes from a rational intersection of two distinct-slope lines. All old switch colors thus have rational roots, and the arithmetic cyclic-character linearity proof cannot use them.

For q≥4 the coefficient vectors of these cubic scores affinely span R⁴. Their affine rank is the rank of the evaluations of 1,a³,a²b,ab²,b³. A degree≤3 bivariate polynomial in a,b vanishing on the invertible affine image of the q×q grid must be zero: pull it back and interpolate separately in each grid coordinate. Finally expanding [(1−t)a+tb]³ amounts to a nonsingular fixed linear transformation of the four homogeneous cubic monomials, proving the rank. The upper envelope is exactly the upper envelope of the underlying lines under a strictly increasing scalar transform; it has at most N runs and in this particular affine-grid construction at most four. So its true paired-run count remains small despite the width obstruction. This rules out a proposed dichotomy that every fully arithmetic-exceptional bank either has affine rank≤3 or has a partition into constantly many bounded-width orders.

## All labels active: full-rank banks with unavoidable width N^{2/3}

The preceding examples had many permanently inactive labels. We now construct N=q³ rational cubic scores, **each of which wins at some point of one common bounded interval**, whose every peak-width decomposition has total width Ω(N^{2/3}).

Use the three rational parameters u,A,B and scores
\[
                 P_{u,A,B}(t)=-(t-u)^2(A+Bt).
\]
At the base (u,A,B)=(3,1,1/8), let J be the three-by-three matrix of derivatives of the evaluations at t=0,1,2 with respect to (u,A,B). Its columns are 2(t−3)(1+t/8), −(t−3)^2 and −t(t−3)^2. Dividing by t−3, they form a basis of all quadratics (the first divided column is nonzero at three and the other two span the quadratics vanishing there). Evaluation at the distinct times thus gives invertible J, with every entry in its first column nonzero.

Index q³ labels by g∈{0,…,q−1}³. Let I(g)=q²g₁+qg₂+g₃. Give its parameter increment the vector
\[
               r_g=J^{-1}g+\eta I(g)e_1
\]
with e₁ the first coordinate vector and sufficiently small positive rational η. For distinct g,h the first increment components are distinct: finite nonzero differences of (J⁻¹g)₁ remain nonzero for small η; equal ones are broken by the ordinal. The derivative evaluation vectors are Jr_g=g+η I(g)Je₁. They refine each integer coordinate order and have no ties, by the same smallness and the nonzero first-column entries. The map g↦r_g is invertible by continuity at η=0.

Give each label the parameters (3,1,1/8)+εr_g for a sufficiently small positive rational ε. At evaluation r, the difference of two scores is ε times the corresponding derivative evaluation difference plus O(ε²) for this fixed finite bank. All evaluation order refinements and strict inequalities therefore persist. Choose ε also so that every u lies in (2,4) and every A+Bt is strictly positive throughout [2,4], with B nonzero. Each label uniquely attains score zero at its own u, where every other score is strictly negative, so **every label is an actual strict winner** in that interval. All data are rational; one may find suitable η and ε by successive rational halving and the displayed strict tests. Applying the d=3 grid lemma gives the desired Ω(q²) bound for even an arbitrary partition of the active labels.

For q≥4 these scores also affinely span four dimensions. An affine relation among their coefficient columns is a polynomial of total degree ≤3 in (u,A,B). Pull it back by the invertible affine parameter transformation to the full q×q×q grid: separate interpolation forces it to be a polynomial identity. The polynomials 1,−u²A,2uA−u²B,2uB−A,−B are linearly independent (first set B=0, then vary A,u; finally vary B). Thus no nontrivial affine relation exists.

This all-active example does not specify the comparison-field rank or claim a superlinear envelope. It rules out a universal bounded-width partition even **after** reducing to those labels which genuinely occur on the old envelope. The unconditional linear marked-pair bound remains open here.

The independent replay checks the exact evaluation-order refinements and full affine rank, the integer signed-sum monotonicity proof, lexicographic order event widths at exact rational control points, and exhaustive orders on a small 2D cube of labels. The asymptotic lower bounds are analytic, not inferred from finite searches.