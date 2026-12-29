# A4/A5 — Fully directed shared-site cover is integral above an explicit high angular margin

The previous result treated symmetric shared-site service at normalized angular margin \(0.277\) or more. One-way relationships were shown to defeat that guarantee even at margin \(0.2833\). This follow-up gives an ordinary geometric universal directed integrality theorem at a higher margin, without any radius-spread, dimension, symmetry or support-layer assumption. It also gives a new seven-station directed geometric lower-bound family with gap \(6/5\) and margins arbitrarily close to \(1/3\), demonstrating a significant remaining interval.

## 1. Statement

The shared single-source navigation model is the same as in the preceding work. The original source is the origin; all other distinct nonzero stations are both candidates and targets, with unit costs. Inverted stations are \(x_i=r_i v_i\), \(r_i>0,\|v_i\|=1\), original stations \(p_i=v_i/r_i\). Directed service is equivalent to \(v_i^\top v_j>r_j/(2r_i)\). Assume every ordered pair obeys the angular margin
\[
       v_i^\top v_j\ge r_j/(2r_i)+\gamma
       \quad\hbox{or}\quad
       v_i^\top v_j\le r_j/(2r_i)-\gamma,
\tag{1}
\]
with service or nonservice respectively. Self-service is present at \(\gamma\le1/2\).

Let \(\rho\) be the unique root in \([.4,.5]\) of
\[
                     1-\rho-3\rho^2+\rho^3=0.
\tag{2}
\]
It satisfies \(0.4608111271<\rho<0.4608111272\).

**Theorem.** If \(\rho\le\gamma\le1/2\), the integral and fractional unit-cost single-source covering prices are equal for every such finite shared inventory in any Euclidean dimension. A direct geometric reduction followed by a radial greedy choice gives both a minimum cover and a feasible integral LP dual of the same size. In particular the result makes no assumption that the directed service relation is symmetric or transitive.

The threshold \(\rho\) is included. The strict inequalities needed at that endpoint come from actual positive radii and the strict direction of service in the reduced inventory, not from arbitrarily perturbing the given margin.

## 2. Dominance reduction without moving any station

Suppose \(r_i\ge r_j\) and
\[
                        \|v_i-v_j\|<2\gamma.
\tag{3}
\]
The candidate column of \(i\) dominates the column of \(j\): if \(j\) serves any target \(k\), then
\[
 v_i^\top v_k>v_j^\top v_k-2\gamma
           \ge r_k/(2r_j)-\gamma
           \ge r_k/(2r_i)-\gamma.
\]
Nonservice by \(i\) is therefore impossible by the promised margin dichotomy; hence \(i\) also serves \(k\).

Similarly the target row \(j\) is implied by target row \(i\): if any candidate \(k\) serves \(i\), then
\[
 v_k^\top v_j>v_k^\top v_i-2\gamma
          \ge r_i/(2r_k)-\gamma
          \ge r_j/(2r_k)-\gamma,
\]
so it also serves \(j\).

Thus deleting \(j\) as both candidate and target preserves each optimum price. A solution using \(j\) can replace its candidate weight or selection by \(i\) (merging duplicates if necessary), while any cover of the reduced inventory covers \(i\) and therefore also \(j\). These arguments hold with arbitrary other labels and with fractional nonnegative weights; no actual station is moved. If the radii agree, choose either as the surviving label.

Iterate until no such pair remains. In the remaining inventory, all distinct directions have distance at least \(2\gamma\). We may record each deletion and its surviving-at-that-time dominator. Transitivity of column and row inclusion along these finite deletion links ensures that any primal and dual feasible on the final reduced inventory can be lifted to the original inventory with the same respective objectives. For a primal, restore removed targets by their row implication and assign zero weight to removed candidates. For a dual, restore zero dual weights on removed targets; every removed candidate has its covered remaining targets contained in those of its final dominating candidate, so its dual constraint is also satisfied.

## 3. Every nonself service in the reduced inventory is strictly downward in radius

If two distinct labels serve each other, their unit-direction dot is at least \(1/2+\gamma\), since the maximum of their two radius ratios is at least one. Their squared distance is at most \(1-2\gamma\). For \(\gamma\ge\rho>.4\),
\[
                1-2\gamma<4\gamma^2.
\]
This contradicts the reduced pair separation. Thus there are no mutual-serving off-diagonal pairs in the reduced inventory.

If a smaller-radius candidate serves a larger-radius target, its threshold is the larger of the reciprocal ratios, so the larger-radius target necessarily serves it back, contrary to the preceding conclusion. The same holds for distinct equal-radius stations. Therefore every nonself service edge satisfies
\[
                        r_{\rm candidate}>r_{\rm target}.
\tag{4}
\]
In particular a largest remaining radius station can only be served by itself among the remaining candidates.

## 4. The geometric residual sparsity lemma

Fix a reduced-inventory service edge \(P\to B\). Consider any reduced target \(S\) that \(B\) serves but \(P\) does not. Put \(a=r_B/r_P\in(0,1)\) by (4) and \(b=r_S/r_B>0\). The margin requirements give
\[
 \begin{aligned}
   v_B^\top v_S&\ge\gamma+b/2,\\
   v_P^\top v_S&\le-\gamma+ab/2,\\
   v_P^\top v_B&\ge\gamma+a/2>\gamma.
 \end{aligned}
\]
Consequently
\[
 (v_B-v_P)^\top v_S\ge2\gamma+b(1-a)/2>2\gamma,\qquad
 \|v_B-v_P\|<\sqrt{2-2\gamma}.
\]
The reduced directions of \(B,P\) are distinct, so using \(w=(v_B-v_P)/\|v_B-v_P\|\) gives the **same fixed direction** for every such \(S\):
\[
                  w^\top v_S>h_\gamma:=
                    \gamma\sqrt{\frac{2}{1-\gamma}}.
\tag{5}
\]
If \(h_\gamma\ge1\) this residual target cannot exist. Otherwise all such targets lie in an open spherical cap about \(w\) with angular radius \(\arccos h_\gamma\). The angular triangle inequality bounds the Euclidean chord length between any two of their unit directions **strictly** by the cap diameter
\[
                    2\sqrt{1-h_\gamma^2}
                    =2\sqrt{1-\frac{2\gamma^2}{1-\gamma}}.
\tag{6}
\]
For \(0<\gamma<1\), this diameter is at most \(2\gamma\) exactly when
\[
                    1-\gamma-3\gamma^2+\gamma^3\le0.
\tag{7}
\]
The polynomial is strictly decreasing on \([.4,.5]\), since its derivative is \(-1-6\gamma+3\gamma^2<0\), and has opposite endpoint signs. Thus (7) holds throughout the theorem's interval up to its endpoint. It follows from the **strict** cap (5) that two such targets cannot both belong to the reduced inventory, in which all direction pairs are separated by at least \(2\gamma\).

We have proved the exact residual property needed below:

> If \(P\) serves a different station \(B\), then among all reduced stations not served by \(P\), at most one is served by \(B\).

This lemma does not assert transitivity: one such residual target is allowed, and the exact replay includes many such genuine nontransitive chains. It is stronger for the price argument than a general heuristic that high-margin directions tend to cluster.

## 5. Radial greedy with an exact integral dual certificate

On the reduced inventory apply the following elementary procedure until empty:
1. Select a station \(P\) of largest remaining radius (any tie is allowed).
2. Delete all currently remaining targets served by \(P\), including itself.
3. Repeat on the undeleted stations.

The selected stations \(D=\{P_1,\ldots,P_k\}\) are a cover of the reduced inventory. Assign LP dual weight 1 to each selected target \(P_i\), zero elsewhere. We check every reduced candidate's dual load explicitly.

A selected candidate \(P_i\) cannot serve an earlier selected station by (4), because earlier selected radii are at least its own (and a nonself edge requires strict inequality). Nor can it serve a later selected station, which would have been deleted on its selection round. It serves itself, so its dual load is exactly one.

A nonselected candidate \(B\) is first deleted on some round \(i\) when \(P_i\) serves it. Its radius is strictly smaller than that of \(P_i\) by (4), hence also strictly smaller than every preceding selected station. It cannot serve any of those earlier or same-round selected targets. All later selected stations were unserved by \(P_i\), since they survive that round. By the residual sparsity lemma, \(B\) serves at most one of them. Its total dual load is therefore at most one.

The dual is feasible and has value \(k\), equal to the integral covering cost of \(D\). Weak duality proves both optima are exactly \(k\), and section 2 lifts the equal-value integral primal and dual to the original inventory unchanged. All selections are original labels. The result gives an actual price certificate, not merely equality of two uncomputed optima.

One can alternatively read the residual lemma as showing that after selecting \(P\), each now-unneeded covered candidate could be replaced by its sole remaining served target's self-candidate, for integer or fractional prices alike. The displayed dual argument avoids even this separate replacement induction.

## 6. New seven-site directed lower-bound family: margin approaching \(1/3\) and gap \(6/5\)

This lower family uses a mandatory top candidate plus three intermediate and three bottom stations. It has no large clique of mutually serving intermediates, unlike the prior six-station directed counterexample.

Let \(P\) have north-pole unit direction. Let \(B_1,B_2,B_3\) have vertical coordinate \(1/3\), horizontal radius \(2\sqrt2/3\), and regular \(120^\circ\)-separated azimuths. Let \(S_i=-v_{B_i}\) be their opposite full unit directions. Give \(P\) a much larger inverted radius than the \(B\)-group, and the \(B\)-group a much larger inverted radius than the \(S\)-group, with each group internally equal-radius. The desired service matrix in this order is
\[
 \begin{pmatrix}
1&1&1&1&0&0&0\\
0&1&0&0&0&1&1\\
0&0&1&0&1&0&1\\
0&0&0&1&1&1&0\\
0&0&0&0&1&0&0\\
0&0&0&0&0&1&0\\
0&0&0&0&0&0&1
\end{pmatrix}.
\tag{8}
\]

Indeed \(v_P^\top v_{B_i}=1/3\), \(v_P^\top v_{S_i}=-1/3\), \(v_{B_i}^\top v_{B_j}=v_{S_i}^\top v_{S_j}=-1/3\) for distinct indices, \(v_{B_i}^\top v_{S_i}=-1\) and \(v_{B_i}^\top v_{S_j}=1/3\) for distinct indices. Write \(a=r_B/r_P\), \(b=r_S/r_B\). The positive forward margins are \(1/3-a/2\) and \(1/3-b/2\), while the top-to-small negative margin is \(1/3+ab/2\). Reverse edges have large destination/source thresholds and are absent with the required margins when \(a,b\) are sufficiently small. All within-group nonself edges are absent with margin \(5/6\), and self margins are \(1/2\). Thus for **every \(0<\gamma<1/3\)** small enough positive \(a,b\) give all signs of (8) with that angular margin. Equal-to-\(1/3\) margin is not claimed at finite radial ratios in this template. Strict slack allows rational unit direction approximations and rational radius choices.

The price calculation is explicit. Every cover must select \(P\), which is the only candidate serving itself. The remaining three bottom targets require at least two selected candidates: every other candidate serves at most two of them; two distinct intermediates suffice. Thus the integral optimum is 3. The fractional choice \(x_P=1,x_{B_i}=1/2,x_{S_i}=0\) is feasible at price \(5/2\); the independent dual \(y_P=1,y_{S_i}=1/2,y_{B_i}=0\) is feasible at the same value. Hence the LP gap is \(6/5\).

For a literal rational three-dimensional realization, set \((c(t),s(t))=((1-t^2)/(1+t^2),2t/(1+t^2))\), \(q=7071/10000\), and \((t_1,t_2,t_3)=(0,1732051/10^6,-1732051/10^6)\). Define \(v_{B_i}=(s(q)c(t_i),s(q)s(t_i),c(q))\), \(v_{S_i}=-v_{B_i}\), \(v_P=(0,0,1)\), and inverted radii \(10^6,10^3,10^3,10^3,1,1,1\). The exact replay checks all original-station comparisons and normalized angular margins, including a strict minimum margin greater than \(332/1000\). This provides independently checkable geometry rather than an abstract coverage matrix.

Thus in the fully directed shared-site model the threshold for universal LP integrality is not below \(1/3\) (in the sense that every strictly smaller margin has counterexamples) and is at most \(\rho<.460812\). The exact transition in this interval is open.

## 7. Exact independent replay

The attached BigInt rational replay:
- checks the two exact rational substitutions bracketing the root in (2);
- constructs 844 directed rational high-margin banks, all at margin at least \(461/1000>\rho\), from all 720 radius-order permutations of six nearly regular great-circle directions, induced stocks, 60 near-direction clone banks, and an explicit nontransitive three-station chain;
- checks 31,461 ordered angular and corresponding original-space squared-distance comparisons, 3,240 literal dominance row/column inclusions, 2,669 removed-candidate residual checks, and 1,060 actual nontransitive-chain cap-projection checks;
- independently verifies the original lifted integer primal and dual and exhaustive subset covering on all 844 banks;
- checks the seven-site lower example by 49 angular margins and 49 original-distance comparisons, all 127 nonempty candidate subsets, and 14 exact primal/dual constraints.

The original unrestricted A4 problem has no general positive margin condition and its two exact constants remain open. This theorem applies only to shared actual candidate and target inventories with the explicit normalized angular margin. The physical multiplicative Euclidean distance margin and the case of non-unit candidate costs are not asserted here.
