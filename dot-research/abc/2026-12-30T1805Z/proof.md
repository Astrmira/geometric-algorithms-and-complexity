# A4/A5 — Directed high-margin integrality: residual chains lower the threshold to \(0.40407148\)

This sharpens the preceding directed shared-site integrality theorem at margin \(\rho\approx0.4608111\). The earlier singleton-residual criterion is unnecessarily strong: a removed candidate may serve several later stations, provided those stations form a downward service chain. This permits a substantial decrease in the universal sufficient angular margin.

## 1. Exact theorem

Use a shared finite single-source Euclidean inventory with original source at the origin, original nonzero distinct stations \(p_i\), inverted stations \(x_i=r_i v_i\) where \(r_i>0,\|v_i\|=1\), and unit candidate costs. Every station is simultaneously a candidate and a target. Candidate \(i\) serves target \(j\) if and only if \(v_i^\top v_j>r_j/(2r_i)\), equivalently \(\|p_i-p_j\|<\|p_j\|\). Require every ordered pair to satisfy one of
\[
   v_i^\top v_j\ge r_j/(2r_i)+\gamma,\qquad
   v_i^\top v_j\le r_j/(2r_i)-\gamma.
\tag{1}
\]
The corresponding sign gives service or its absence. All self-service edges are present when \(\gamma\le1/2\).

**Theorem.** For
\[
       \boxed{\rho'=\frac{\sqrt{97}-5}{12}
                  \le\gamma\le1/2},
       \qquad .4040714834<\rho'<.4040714835,
\tag{2}
\]
the integral and fractional unit-cost single-source covering prices are equal, in any Euclidean dimension and with arbitrary prescribed positive radii and directed relation. An explicit dominance reduction followed by largest-remaining-radius greedy produces both an integral primal cover and a feasible integral LP dual of the same cardinality.

This includes the exact endpoint in (2) and supersedes the weaker sufficient bound \(\rho\approx.4608111\) within the same model. It does not extend the symmetric result at margin .277 to arbitrary asymmetric tables. The independent seven-site directed counterexample family at margins arbitrarily close below \(1/3\) from the preceding work still applies. Consequently the current directed universal-integrality threshold lies in the bracket \([1/3,\rho']\); its exact value remains open.

## 2. Dominance reduction and strictly downward edges

We reproduce the essential reduction to make the strengthening self-contained. Suppose \(r_i\ge r_j\) and \(\|v_i-v_j\|<2\gamma\). If \(j\) serves target \(k\), then
\[
 v_i^\top v_k>v_j^\top v_k-2\gamma
       \ge r_k/(2r_j)-\gamma\ge r_k/(2r_i)-\gamma.
\]
The margin dichotomy prevents nonservice, so \(i\) also serves \(k\): candidate column \(i\) dominates column \(j\). If any candidate \(k\) serves \(i\), then
\[
 v_k^\top v_j>v_k^\top v_i-2\gamma
        \ge r_i/(2r_k)-\gamma\ge r_j/(2r_k)-\gamma,
\]
hence \(k\) also serves \(j\): target row \(j\) is implied by row \(i\). Delete \(j\) as both candidate and target. This preserves each optimum, since weight or selections on the dominated column can be reassigned to its dominator, and covering the larger-radius target also covers the deleted smaller-radius one. Equal radii can be resolved with either surviving label.

Iterate to a bank where distinct unit directions all have distance at least \(2\gamma\). Record the finite row/column dominance links. Any solution and LP dual on the surviving bank lift unchanged in objective to the original bank: deleted target rows are implied by their final surviving rows, and deleted candidate columns are contained (on surviving targets) in their final surviving dominating columns, so if deleted dual rows have zero weight their column constraints hold too.

For \(\gamma\ge\rho'>.4\), any distinct mutually serving pair would have direction dot at least \(1/2+\gamma\), hence squared chord length at most \(1-2\gamma<4\gamma^2\); this contradicts the reduced pair separation. Service from a smaller to a larger radius would imply the reverse service, since the smaller-to-larger threshold is at least the larger-to-smaller threshold. Thus every reduced nonself service is strictly downward in radius. There is no service between distinct equal-radius labels in the reduced bank.

## 3. Residual chains, not residual singletons

In the reduced bank, consider distinct \(P,B\) with \(P\to B\). Let \(S\) be any station served by \(B\) but not by \(P\). Set \(a=r_B/r_P\in(0,1)\) and \(b=r_S/r_B>0\). From (1),
\[
 (v_B-v_P)^\top v_S
 \ge 2\gamma+b(1-a)/2>2\gamma,
 \qquad
 v_P^\top v_B\ge\gamma+a/2>\gamma.
\]
Therefore the fixed unit cap axis \(w=(v_B-v_P)/\|v_B-v_P\|\) satisfies
\[
              w^\top v_S>h_\gamma,\qquad
              h_\gamma=\gamma\sqrt{\frac{2}{1-\gamma}}.
\tag{3}
\]
If \(h_\gamma\ge1\) the residual set is empty; otherwise (3) puts every such station in the same **open** spherical cap of angular radius \(\arccos h_\gamma\).

For two distinct residual stations \(S,T\), the angular triangle inequality yields strictly
\[
        v_S^\top v_T>2h_\gamma^2-1
                      =\frac{4\gamma^2}{1-\gamma}-1 .
\tag{4}
\]
The earlier theorem compared their chord distance to the dominance separation \(2\gamma\), trying to rule out two residual stations entirely. The present stronger comparison is only with the largest possible dot of a pair that does not serve in either direction. Such a pair must have
\[
        v_S^\top v_T\le
        \frac12\min(r_S/r_T,r_T/r_S)-\gamma
        \le\frac12-\gamma.
\]
But for \(0<\gamma<1\),
\[
 \frac{4\gamma^2}{1-\gamma}-1\ge\frac12-\gamma
 \quad\Longleftrightarrow\quad 6\gamma^2+5\gamma-3\ge0.
\tag{5}
\]
The positive root is exactly (2); (4) remains strict at equality. Hence any two distinct residual stations are joined by at least one service direction. Combined with the strictly downward edge property, their radii must be distinct and the larger services the smaller.

We have proved the strengthened residual lemma:

> For a reduced nonself edge \(P\to B\), the entire set of stations served by \(B\) and not by \(P\) is totally ordered by its radii, and every earlier (larger-radius) station serves every later (smaller-radius) station.

This is an actual directed complete chain; it need not be a singleton. No transitivity of the whole bank has been assumed.

## 4. Greedy and integral dual

In the reduced inventory repeatedly select a station of largest remaining radius and remove all currently remaining stations it serves. This covers the reduced bank. Put dual weight 1 on each selected target, zero on the others.

A selected candidate covers no other selected target: earlier selected targets have radii at least its own, so nonself downward service to them is impossible; later selected targets survived its deletion round. A nonselected candidate \(B\) is first removed by some selected \(P\). Its radius is strictly smaller than \(P\)'s, hence it serves no selected target at or before that round. Every later selected target survived \(P\)'s round, so if served by \(B\) it belongs to the complete downward residual chain of section 3. At most one selected target can belong to that chain: of any two, the earlier selected target has larger radius and serves the later one, which contradicts survival to its later selection round. Therefore every candidate has dual load at most 1.

The primal selection and feasible dual have identical objective. By weak duality they give the integral and fractional optima; the recorded dominance links lift them to the original bank. This proves the theorem without assuming the earlier stronger singleton statement.

## 5. Exact four-station demonstration of a genuinely nonsingleton residual chain

To see the improvement is more than a different bound on an impossible pattern, take four rational unit directions
\[
 \begin{aligned}
 v_P&=(-2040/3889,0,3311/3889),\\
 v_B&=(2040/3889,0,3311/3889),\\
 v_{S_1}&=(2911/3361,1680/3361,0),\\
 v_{S_2}&=(2911/3361,-1680/3361,0),
 \end{aligned}
\]
with respective inverted radii \(10^9,10^6,10^3,1\). All are exact unit vectors; the first two come from the rational circle parameter \(17/60\) and the latter from \(15/56\). The original physical stations \(p_i=v_i/r_i\) are rational and distinct.

The true service matrix is
\[
                  \begin{pmatrix}
                  1&1&0&0\\
                  0&1&1&1\\
                  0&0&1&1\\
                  0&0&0&1
                  \end{pmatrix}
\]
with exact minimum normalized angular margin \(13587117679/30248642000>.405\). The exact margin computations include the corresponding original-source squared-distance comparisons.

No station is removed by the dominance reduction at \(\gamma=.405\). Selecting \(P\) initially deletes \(P,B\); the deleted candidate \(B\) serves **two** remaining targets, \(S_1,S_2\). Their chain \(S_1\to S_2\) lets the next greedy step select just \(S_1\), yielding price 2 and the dual on \(P,S_1\). Thus the stronger argument is necessary for this proof at the larger parameter range; the earlier residual-singleton property itself is false here.

## 6. Independent exact replay

The companion standalone BigInt rational replay independently verifies the two rational signs bracketing the root (2), and 845 actual rational high-margin banks with \(\gamma=.405>\rho'\). It includes all 720 radius-order permutations of six nearly regular rational great-circle directions, induced stocks, 60 close-direction cloned banks, an explicit nontransitive chain, and the above new nonsingleton residual chain.

The replay checks 31,477 ordered margin/original squared-distance comparisons; 3,240 actual row/column dominance inclusions; 2,671 residual removed-candidate checks; 1,062 actual nontransitive-chain cap projection checks; the literal nonsingleton residual relation; and primal/dual feasibility and exhaustive integral subset cover of **all 845 banks**. It also independently retains the seven-site directed gap \(6/5\) control (49 angular margins, 49 original-space comparisons, 127 candidate subsets, 14 primal/dual constraints).

The stronger theorem applies to the shared single-source inventory with the normalized angular margin only. No assertion about unnormalized length margins, arbitrary costs, independent candidate/target stocks, or the unrestricted A4 maximum gap follows.
