# Dominant signed half-gap packing can be quadratic when the true palette is linear

**Theorem (deterministic counterexample to revised conjecture N2).** There exist real circular stocks \(P_m\) of \(n=3m\) distinct points for which the actual minimal SPD pair palette satisfies \(E(P_m)=\Theta(n)\), yet the disjoint packing number \(\nu_{\mathrm{dir}}(P_m)\) of the proposed **dominant signed half-gap windows** is \(\Theta(n^2)\). In particular the conjectured universal relation
\(\nu_{\mathrm{dir}}(P)\le n^{o(1)}(n+E(P))\)
is false as strongly as its maximal possible polynomial exponent. This is a genuine complete pair-palette upper across all pairs, including cross-group and guard demands, not merely a lower on some target windows.

The N2 conjecture in c4_shape_spectroscopy_revision_20261231.md is thereby explicitly withdrawn. The correct stochastic decorated-geometry invariant remains open; the counterexample shows that retaining only the maximum one-sided half-gap, even with its sign and exact point-sum anchor, discards decisive information from the **opposite** half-gaps. This result is distinct from the earlier bare containing-window antichain failures, which underestimated actual palette cost; here the inner dominant-side windows overestimate it quadratically.

## 1. Regular anchors and three actual guard points per anchor

Use turns modulo one. For each \(i=0,\ldots,m-1\) choose the equally spaced anchors \(a_i=i/m\). Let \(\varepsilon_i=\varepsilon_0 R^{-i}\) with \(R=16>4\), \(\varepsilon_0=1/(100m)\). Put three actual circle points at angles
\[
 L_i=a_i-2\varepsilon_i,\qquad
 C_i=a_i+\varepsilon_i,\qquad
 R_i=a_i+5\varepsilon_i \pmod1.
\]
There is no overlap of adjacent groups (including across the circle wrap): even the union of the positive/negative offsets of neighboring groups is at most \(7\varepsilon_0\ll1/m\). These are n distinct circle points, hence have no three collinear.

The actual immediate angular neighbors of \(C_i\) are exactly \(L_i,R_i\). Its open Voronoi interval is consequently
\[
 V(C_i)=
 (a_i-\varepsilon_i/2,\ a_i+3\varepsilon_i)\pmod1 .
 \tag{1}
\]
It **strictly contains its regular anchor \(a_i\)**, although the actual center point is displaced to the right. Its left and right half-neighbor gaps are respectively \(3\varepsilon_i/2\) and \(2\varepsilon_i\).

Use the established exact circular pair criterion: for nonadjacent actual circle points p,q, every fixed nonround eigenvalue ratio can select their pair precisely for doubled larger-eigenvalue axis \(2\phi\in V(p)+V(q)\pmod1\); adjacent pairs are feasible for every shape. This criterion is physical and strict, not a necessary-only angular condition.

## 2. Complete actual palette upper, including all guard demands

Take the uniform grid of doubled axis directions in turns
\[
 \mathcal U=\{j/(4m):\,j=0,\ldots,4m-1\},
\]
with any single prescribed nonround aspect ratio.

For any center-center pair \(C_i,C_j\), \(i\ne j\), (1) implies \(a_i+a_j\) belongs **strictly** to the open Voronoi sum. All such regular anchor sums modulo one are among the m grid points of \(\mathcal U\) at indices divisible by four. Hence every center-center request is covered.

Each guard point has an immediate neighbor gap stretching across the group boundary. For \(L_i\) it is the gap from \(R_{i-1}\) to \(L_i\), of length
\[
 1/m-2\varepsilon_i-5\varepsilon_{i-1}
 \ge 1/m-7\varepsilon_0 .
\]
For \(R_i\) the analogous outgoing gap to \(L_{i+1}\) has the same lower bound. Cyclic indices are used, and the estimate includes the wrap. Thus each guard's Voronoi interval has width at least
\(\tfrac12(1/m-7\varepsilon_0)=0.465/m>1/(4m)\).
For any pair involving a guard its permissible Voronoi sum interval has width at least the guard interval width, strictly larger than uniform mesh spacing \(1/(4m)\). If the pair is nonadjacent, it therefore contains a point of \(\mathcal U\) strictly, by the exact criterion. If adjacent it is already free. This covers **all** other unordered pairs, with no assumptions about their group labels.

Consequently \(E(P_m)\le4m\). The usual strict Delaunay noncrossing argument on convex circular stock gives \(E(P_m)\ge n/2\) for \(n\ge4\) (each fixed metric can select at most n−3 diagonals, total n(n−3)/2). Thus the true palette is \(\Theta(n)\), at actual physical nonround shapes and arbitrary freely chosen centers and scales.

## 3. Every center-pair dominant signed window is disjoint

For \(i<j\), the half-gaps of \(C_i,C_j\) have unique largest value \(g=2\varepsilon_i\), on the right of \(C_i\) because \(\varepsilon_i>\varepsilon_j\). Consequently the N2 dominant signed window for that actual nonadjacent pair is exactly
\[
 J_{ij}=(a_i+a_j+\varepsilon_i+\varepsilon_j,\ 
         a_i+a_j+3\varepsilon_i+\varepsilon_j)\pmod1.
 \tag{2}
\]
It sits strictly inside the true open Voronoi sum interval and has the prescribed positive sign; no choices on ties are involved.

Fix a regular sum residue \(s=i+j\bmod m\). The minimum index i of an unordered distinct pair determines its other index j uniquely modulo m, so distinct pairs with the same residue have different minimum indices. Since \(\varepsilon_j<\varepsilon_i\), each (2), after subtracting the anchor sum, lies inside the positive annulus \((\varepsilon_i,4\varepsilon_i)\) modulo the obvious short lift. These annuli for different i are pairwise disjoint because \(R>4\). Thus within one regular sum residue all its center-pair signed windows are disjoint.

Across two different residues, the anchor sums are spaced by \(1/m\); every window starts to the right of its anchor sum and remains within \(4\varepsilon_0=0.04/m<1/m\). Consequently the windows are disjoint across different residues also, including cyclic wrap. We have proved that **every one of the \(\binom m2\) center-center dominant signed windows is pairwise disjoint from all the others**. Therefore
\[
 \nu_{\rm dir}(P_m)\ge\binom m2=\Omega(n^2),
 \qquad n+E(P_m)=O(n).
\]
The trivial upper of \(O(n^2)\) on the number of pair requests shows the separation is maximal in order.

The conjectured dominant-side compression failed because although each \(V(C_i)\) reaches back to its regular anchor by a small but essential left half-gap, discarding that component and anchoring the demand on its displaced center forces a one-sided positive annulus at its individual scale. All true center-pair demands share their regular anchor direction within a sum residue; all signed surrogate demands in that group separate. Guard cross-pairs do not restore the true palette cost, because their large inter-group gaps were covered by the same uniform physical grid.

## 4. What remains

This is an exact deterministic counterexample for real circular stock and arbitrary SPD pair selection. It invalidates N2, not merely a proposed proof technique, and does not refute the full-support pressure theorems or the saturated occupancy spectrum on Frostman iid stocks. A universal decorated-window invariant must preserve the actual opposite-side contributions of the **two** local Voronoi cells, including where their overlap lies relative to their point-sum anchors. Merely retaining one longest half-gap and its sign cannot do so.