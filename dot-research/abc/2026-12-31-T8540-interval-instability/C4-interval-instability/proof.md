# Circle palettes are unstable under arbitrarily small fixed relative window distortions

Two deterministic theorems concern circle stocks and their physical strict SPD pair palettes. These strengthen, but are distinct from, the earlier signed dominant-side packing refutation.

**Theorem 1 (sharp distortion instability).** Let \(A_{ij}=V(p_i)+V(p_j)\) denote the actual admissible doubled-axis arc of any nonadjacent pair of distinct circle points. For fixed \(\theta>0\), replace every arc by its concentric \(\theta\)-scaled arc (retain the exact true midpoint and multiply the radius by \(\theta\)), and let \(E_\theta\) be the minimum number of directions stabbing those transformed open arcs. Write \(E=E_1\) for the actual SPD pair palette. For every fixed \(\theta\ne1\) there exist real circle stocks of unbounded cardinality \(n=3m\) for which
\[
\begin{array}{ll}
0<\theta<1: & E=\Theta_\theta(n),\quad E_\theta=\Theta(n^2);\\
\theta>1: & E=\Theta(n^2),\quad E_\theta=\Theta_\theta(n).
\end{array}
\]
In particular an arbitrarily small fixed relative contraction or expansion of every true window, even with no center error, can change the answer by a linear factor. This is maximal in order among these examples, is independent of a digit representation of the circle, and applies to the physically valid Voronoi sum intervals; it does not claim lower bounds on all possible approximation algorithms.

**Theorem 2 (two-sided dominant mark remains insufficient).** Let \(\ell(p),r(p)\) be the actual left and right half-neighbor gaps of a circle point \(p\), and define the point-sum surrogate
\[
 K_{ij}=(p_i+p_j-g_{ij},\,p_i+p_j+g_{ij})\pmod1,
 \qquad g_{ij}=\max\{\ell(p_i),r(p_i),\ell(p_j),r(p_j)\}.
\]
There are real stocks with actual \(E=\Theta(n)\) and \(\Omega(n^{3/2})\) pairwise disjoint \(K_{ij}\). The same result holds if the left and right radii are separately \(\max(\ell(p_i),\ell(p_j))\) and \(\max(r(p_i),r(p_j))\). This applies even when the targeted cells themselves are perfectly symmetric about their stock points. It refutes a natural two-sided repair of the previous N2 conjecture and is not a statement about an invariant using the complete pair windows.

## 1. Physical model and modular convention

All angles are turns modulo one. For a cyclic stock, the open one-dimensional Voronoi interval of each point is bounded by the midpoints to its immediate predecessor and successor. For a nonadjacent pair \(p_i,p_j\), the established exact physical circle criterion says that for *any fixed nonround SPD eigenvalue ratio* the pair admits a strict ellipse of that shape if and only if its doubled larger-eigenvalue axis lies in \(A_{ij}=V(p_i)+V(p_j)\pmod1\). Adjacent pairs are free. Thus the true palette number is exactly the transversal number of the open circular arcs \(A_{ij}\). We freely use the shape-independent criterion, not a necessary-only direction restriction.

In the constructions below all arcs have lengths less than one, including scaled arcs by taking the number of groups sufficiently large depending on fixed \(\theta\). A scaled arc is formed using its true midpoint and radius in a short real lift and then reduced modulo one. Adding an integer to this lift does not change the arc. Feasibility and disjointness always refer to strict open intervals.

## 2. Common three-point stock geometry

Choose regular anchor turns \(a_i=i/m\), \(0\le i<m\). Let \(h_i>0\) be sufficiently small, each at most \(h_0\ll1/m\), and choose fixed \(\alpha>0\). Put the three real stock points
\[
  L_i=a_i+(\alpha-2)h_i,\quad
  C_i=a_i+\alpha h_i,\quad
  R_i=a_i+(\alpha+2)h_i \pmod1.
\]
Groups remain disjoint in circular order when \(2(\alpha+2)h_0<1/m\), including the cyclic wrap. The immediate neighbors of \(C_i\) are exactly \(L_i,R_i\); hence its equal left and right half-gaps are \(h_i\) and
\[
 V(C_i)=(a_i+(\alpha-1)h_i,\ a_i+(\alpha+1)h_i).
 \tag{1}
\]
For distinct centers the nonadjacent-pair sum arc, scaled concentrically by any \(t>0\), is exactly
\[
 A_{ij}^{(t)}
 =(a_i+a_j+(\alpha-t)(h_i+h_j),\
    a_i+a_j+(\alpha+t)(h_i+h_j))\pmod1 .
 \tag{2}
\]

Every guard \(L_i\) or \(R_i\) possesses an inter-group angular gap at least \(1/m-2(\alpha+2)h_0\), so its Voronoi interval has width at least half that quantity. Choose for the rest of the construction
\[
 h_0\le \frac{1}{100m(1+\alpha+c)}
\]
where \(c\ge1\) bounds the largest expansion factor in use. Then this guard Voronoi width exceeds \(1/(4m)\). Every unscaled pair window involving a guard has width at least this much; any expansion by a factor \(c\ge1\) retains this inequality. Such an arc contains a point of the uniform doubled-axis grid
\[
 \mathcal U=\{j/(4m):\ 0\le j<4m\}
 \tag{3}
\]
strictly, because its width exceeds the mesh spacing.

Whenever \(\alpha<c\), (2) with \(t=c\) contains the regular anchor sum \(a_i+a_j\) strictly and this sum is in (3). Together with the guard argument, **all** nonadjacent requests for the \(c\)-scaled system are therefore hit by this one grid: \(E_c\le4m\). There are at least \(m/2\) distinct residues of center pair sums modulo m (for instance fix \(i=0\) and use \(j=1,\dots,m-1\)). For each of them the expanded interval remains within distance \(2(\alpha+c)h_0<1/(4m)\) of its anchor sum. These arcs have disjoint neighborhoods across different residues including wrap; thus \(E_c\ge m-1\). This full-linear upper and lower do not ignore guard requests. For \(c=1\) they are statements about actual physical ellipses.

## 3. Proof of Theorem 1

Let \(b=\min(1,\theta)\), \(c=\max(1,\theta)\). Choose
\[
 \alpha=(b+c)/2,\qquad
 d=\alpha-b>0,\quad M=\alpha+b .
\]
Choose a geometric ratio \(R>2M/d\) and use \(h_i=h_0 R^{-i}\). By section 2, \(E_c=\Theta(m)\).

For any distinct pair of centers \(i<j\), (2) with \(t=b\) lies after reducing its regular anchor sum in the positive short annulus
\[
 (d h_i,\,2M h_i).
 \tag{4}
\]
Fix a circular sum residue \(s=i+j\bmod m\). Within that residue, the smaller index \(i\) of an unordered pair determines the other index \(j\) uniquely modulo m, so different pairs give different minimum indices. Their geometric annuli (4) are pairwise disjoint because \(R>2M/d\). Across different residues, disjointness follows from \(2M h_0<1/m\). These arguments include the residue-zero and final-residue wrap; every annulus lies immediately to the right of its anchor residue at a radius less than \(1/m\).

Consequently all \(\binom m2\) centered-pair \(b\)-scaled arcs are pairwise disjoint; \(E_b\ge\binom m2\). There are fewer than \(\binom{3m}{2}\) total nonadjacent requests, so \(E_b=\Theta(m^2)\). For \(\theta<1\), \(c=1\) yields the physically linear system and \(b=\theta\) the quadratic contraction. For \(\theta>1\) the roles reverse. This proves both directions using the same stock construction.

The ratio \(R\) may be very large as \(\theta\) approaches 1, and the resulting physical cells can be extremely thin. This is intentional: **point precision or a uniform positive lower bound on cell sizes was never assumed**. The result does not imply such instability on a fixed Frostman random stock, nor with a distortion parameter tending to zero too fast compared to a particular finite stock.

## 4. Proof of Theorem 2 by a deterministic finite-field coloring

The previous one-sided signed counterexample used unequal neighboring half-gaps; keeping both directions removes its specific obstruction. Here we use equal half-gaps instead.

Take an odd prime \(p\), \(m=p^2\), and use the same regular anchors and triple groups with \(\alpha=3/4\). Partition anchors into p colors indexed by \(c\in\{0,\ldots,p-1\}\) through
\[
   i_{c,r}=r+p((r^2+c)\bmod p),\qquad 0\le r<p .
 \tag{5}
\]
Indeed the low digit uniquely identifies r and then the high digit identifies c, so (5) is a partition of \(0,\ldots,p^2-1\). Assign \(h_i=h_0\,16^{-c}\) to every index of color c. Every true center cell in (1) contains its anchor; hence the grid (3) with \(t=1\) still covers all true pair requests, including guards. The actual \(E\) is \(\Theta(m)\).

For two distinct same-color centers \(i,j\) of color c, \(g_{ij}=h_i=h_j=h_0\,16^{-c}=h_c\). The two-sided max surrogate is now
\[
 K_{ij}=(a_i+a_j+h_c/2,\ a_i+a_j+5h_c/2)\pmod1 .
 \tag{6}
\]
The two-sided separate maxima coincide with it since all four half-gaps are exactly \(h_c\). Across different colors these positive annuli are disjoint at the same anchor sum residue, and across distinct residues all such windows are disjoint because \(5h_0/2<1/m\). It remains to count distinct residues attained by same-color unordered pairs.

Fix color c and a residue \(s=s_0+p s_1\) modulo \(p^2\). For an ordered pair \(r,r'\) in that color with sum residue s, its low digits satisfy
\[
 r+r'\equiv s_0\pmod p,\qquad
 \kappa=\lfloor(r+r')/p\rfloor\in\{0,1\}.
\]
The high digits then satisfy, over \(\mathbb F_p\),
\[
 r^2+(s_0-r)^2+2c+\kappa = s_1 .
\]
For either possible carry \(\kappa\), this is a degree-two polynomial equation in r with nonzero leading coefficient 2. It has at most two roots. The low congruence determines \(r'\) uniquely as an integer in \([0,p-1]\). Therefore across both carries at most four ordered pairs, hence at most two unordered distinct pairs, attain a given sum residue. This proof explicitly retains the modular carry and does not assume a direct product additive group.

Each color has \(\binom p2\) unordered distinct pairs; thus it attains at least \(p(p-1)/4\) distinct residues. Select one pair for each of its attained residues. Over the p colors there are at least
\[
    p^2(p-1)/4=\Omega(m^{3/2})
\]
selected pairs, whose arcs (6) are pairwise disjoint by the annulus calculation. Every selected pair is nonadjacent in the actual triples stock. Thus both dominant-max surrogate systems have this packing lower bound and actual palette n-linear. No random assignment or unknown existence claim is used.

## 5. Consequences for candidate geometric invariants

- For the earlier N2 signed counterexample, permitting either side with its separately retained max could indeed restore the regular anchor directions. The first half-gap there is \(3h_i/2\), the center displacement is \(h_i\), and the smaller displacement is at most \(h_i/16\); the retained left side already reaches the anchor sum. Broad guards are covered by the same grid. Theorem 2 shows this specific repair is *not uniform*.
- The new weakness exists even for perfectly symmetric true center cells: replacing the sum of two radii by their maximum loses the combined reach to a shared exact anchor on equal-scale pairs. The finite-field color partition amplifies this to a polynomial packing separation.
- Theorem 1 rules out a more general idea: even if a weighted mark recovers the exact center of each true pair window and its width within a constant relative error as small as desired, a fixed inward/outward radius distortion alone need not preserve the palette exponent. Directions common to many constraints may lie arbitrarily close to all their endpoints.
- These are not impossibility results for exact symbolic endpoint processing, adaptive uncertainty certificates, stock-specific precision, average-case regular laws, or other geometric summaries. In particular the exact interval transversal problem is still elementary after the quadratic list of true pair arcs is available; the challenge is a genuinely compressed **structural** invariant rather than re-encoding that list.
