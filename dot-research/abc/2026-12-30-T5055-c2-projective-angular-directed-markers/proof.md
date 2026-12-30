# Directed-marker projection counts and the exact common-anchor angular chart

This extends the preceding global laminar balanced-projection theorem and the common-anchor mass-band grouping. It needs only directed overlap of selected markers with other actual rows, not bounded full-row overlap. Angular projective coordinates retain exact affine exclusive separators at arbitrary radial spread. We obtain genuine near-linear counts for angular-core and angularly wide marker subclasses of the remaining radial chains; arbitrary direction-conditioned thin angular chains remain open.

## 1. Common-score formulation and actual interval property

Suppose physical stock labels are embedded injectively into a three-dimensional chart \((X,z)\in\mathbb R^2\times\mathbb R\), with rows defined by the actual strict negative signs of
\[
 f_B(X,z)=\Phi(X,z)+a_B\cdot(X,z)+b_B
\]
for a common function \(\Phi\) on the stock. Its value on convex combinations is NOT used. Differences of two scores are genuine affine functions, strictly negative on A-exclusive hits and positive on B-exclusive hits.

For each row B let \(F_B\) be its actual full trace and choose actual markers \(S_B\subseteq F_B\). Assume directed overlap
\[
 |S_B\cap F_A|\le s\quad(A\ne B).
 \tag{1}
\]
The full intersections may be much larger. Let \(\pi(X,z)=X\). Assign B a membership \(Q_B\) of stock labels and suppose
\[
 |S_B\cap Q_B|\ge t,\qquad
 \pi(Q_B)\subseteq\operatorname{conv}\pi(S_B\setminus D)
 \quad\text{for every deletion }|D|\le2s .
 \tag{2}
\]
Order the actual row identities by decreasing coefficient of z in their affine part, breaking ties arbitrarily once. For A<B the vertical coefficient of \(f_A-f_B\) is nonnegative.

Fix a physical stock label p. Among rows assigned memberships containing p, in that global order, the **actual hit rows** form a consecutive interval. If A<C actually hit p and a middle B misses it, remove from S_B all markers hit by A or C (union size ≤2s). Since p∈Q_B, (2) gives \(y=(\pi(p),z_y)\) in the convex hull of the remaining B markers. On these markers both A,C are true misses, so the affine differences have the same strict signs on y. Consequently
\[
 \begin{array}{ll}
 (f_A-f_B)(p)<0,&(f_A-f_B)(y)>0,\\
 (f_B-f_C)(p)>0,&(f_B-f_C)(y)<0 .
 \end{array}
\]
Both differences have nonnegative z slope along this vertical line. Zero slope already contradicts the displayed signs; positive slopes give \(p_z<z_y\) and \(p_z>z_y\). This is impossible. Notice that only the middle row's marker hull was used, and order works even at ties. Nonlinear common scores were canceled before extending the affine differences to y.

## 2. Laminar and interval membership counts allowing full-trace overlaps

For a laminar family of memberships Q_B, adjoin singleton labels and form its finite inclusion forest. At a node keep the globally ordered list of all rows assigned to that node or ancestors. Relative order of inherited rows never changes, and a row is inserted exactly once. Each inserted row creates at most two new adjacent oriented pairs, so at most 2M distinct adjacent pairs occur anywhere in the forest, where M is the number of rows.

For p's singleton leaf, mark the actual hit interval from §1. For each marked incidence p∈S_B∩Q_B, charge to p itself if B is the first actual hit on the leaf list. Otherwise its immediately preceding row A is also an actual hit; charge the marked incidence to the oriented adjacent pair (A,B). This pair receives only labels in \(S_B\cap F_A\), at most s by (1), even if both actual balls have much larger full overlap. The first-hit charges sum to at most N. Consequently
\[
 tM\le N+2sM,\qquad M\le N/(t-2s)\ (t>2s).
 \tag{3}
\]
If each B chooses a union of \(h_B\) disjoint memberships from the same laminar family, insert one occurrence per component; occurrences of the same row never coexist on a leaf list. There are at most \(2\sum_B h_B\) distinct oriented original-row adjacency pairs and the same charge gives
\[
 tM\le N+2s\sum_B h_B.
 \tag{4}
\]
The robustness (2) covers the whole union.

For a second variant, take any fixed total order of stock labels and let Q_B be a union of h_B disjoint intervals of that order. Sweep the ordered labels, inserting each interval's row at its start and deleting it at its end. A row's multiple intervals do not overlap. Execute simultaneous events one at a time, using the final list for the label. Inserting in the fixed global row order creates at most two new adjacencies; deleting creates at most one. Thus at most \(3\sum_Bh_B\) oriented pairs occur (including intermediate transition states). The same actual-hit interval proof and charge give
\[
 tM\le N+3s\sum_B h_B .
 \tag{5}
\]
A difference of nested dyadic memberships is the union of at most two intervals in the fixed depth-first stock order, for example. These bounds require no sum over the lengths of all inherited lists. They remain valid for positive label weights if all incidences, s,t and allowed marker deletions are interpreted by weight, replacing N by total weight. Individual lower bounds t_B may replace tM by their sum.

## 3. Fixed markers give directed overlap by thinning, even for arbitrary full-row sizes

Assume point-pair codegree λ on actual physical stock: every unordered pair of distinct labels is hit by at most λ actual row identities. If each row has already selected at most K_0 distinct markers, make a directed bad edge A→B between different rows when two or more markers of A are actually hit by B. The outdegree of A is at most \(\lambda\binom{K_0}{2}\), by charging each bad edge to a pair in S_A. The underlying undirected average degree is at most twice this. The elementary bound on independent-set size by \(M/(1+\text{average degree})\) follows by choosing a uniform random row ordering and keeping each vertex preceding all its neighbors. It gives a subfamily of size at least
\[
 M/(1+2\lambda\binom{K_0}{2})
\]
with directed overlap (1) for s=1. The loss has no full-row-size parameter. This also suffices for the earlier precision-free projected-order entropy theorem, whose overlap condition is on each row's actual marks falling in any other actual row.

A bounded marker kernel preserves robust coverage of a polygon with b corners. Suppose deletion of any ≤2s eligible actual marker labels leaves each corner in the angular projected convex hull. At each corner start a ternary witness tree: at a node with deletion set D choose a Carathéodory witness of ≤3 projected labels among the eligible labels outside D. At depth <2s branch on appending each element of that witness to D. Depth-2s nodes also choose witnesses. The hypothesis guarantees existence at every node. Take the union of all witnesses for all b corners, at most \(3b(1+3+\dots+3^{2s})\) original labels. If any ≤2s-label deletion D* of this kernel destroyed one corner's containment, it would meet every witness of that corner. Starting from the root follow at each step an element of D* in the witness. This element is new because the witness is disjoint from all its path deletions. At depth |D*| there is a witness disjoint from D*, contradiction. This finite kernel thus preserves the original robustness at the same deletion budget; no disjoint-triple assumption or extra allowed deletion is needed. It works with coincident angular projections.

For s=1 and a square (b=4), add any fixed t≥3 actual inner markers to the witness kernel. Then (2) holds for a constant K_0 independent of full row size. Thinning yields the s=1 hypotheses of (3), or (5) for t>3h with h intervals.

## 4. Exact angular projective chart about any common anchor

Fix a geometric anchor o. For actual physical stock labels relative to o, choose one of six coordinate directions as positive first axis, restrict to the dominant-coordinate sector \(x>0,\,x\ge\max(|y|,|z|)\), and set
\[
 u=y/x,\quad v=z/x,\quad w=1/x .
\]
This chart is injective on identities and \(|u|,|v|\le1\). The projected pair (u,v) depends only on the actual ray direction about o, not its radial magnitude. Labels on one ray may have equal angular projections, and are still distinct in the full chart.

For an actual ball of center c=(c_x,c_y,c_z) relative to o and radius r, put \(D=\|c\|^2-r^2\), its true outside power at o. Division of its actual physical power by the positive x gives exactly
\[
 {f_B(x,y,z)\over x}=
 \underbrace{{1+u^2+v^2\over w}}_{\Phi(u,v,w)}
 -2c_x-2c_yu-2c_zv+D w .
 \tag{6}
\]
The true signs remain unchanged. This is the common-score model above, with affine exclusive separators in (u,v,w) and vertical affine coefficient D when the projection is angular (u,v). The formula works whether o is hit or missed (the anchor itself is excluded from the sector). In particular arbitrarily small radial terms and angular margins are not discarded. Row order is by decreasing actual D in this chart.

For a fixed common anchor and sector, any laminar square memberships in the angular stock may be used in (3). If a codegree-bounded row has at least t≥3 actual hits inside one angular dyadic cell and after arbitrary two eligible label deletions the angular convex hull of its eligible actual row markers still covers that cell's four corners, the constant witness kernel and thinning above imply a bound \(O_{\lambda,t}(N)\) on the number of these rows in this stock. This holds regardless of radial spread, angular cell width, coordinate precision, or full trace size. It is a positive count of a genuine angular-core subclass, not just a sufficient geometric detection test.

For a related strong-net statement on actual heavy rows, suppose each row of size≥r chooses a membership with at least a times its true hit count and robust angular projected coverage after any deletion of at most b times its hit count. Then the preceding laminar balanced-projection packing-to-net theorem applies to (6), because its rows preserve the original actual ball range space and its constant VC dimension. With g fixed choices of such laminar chart/membership families the resulting cost is \(O_{a,b}(R[1+\ln g])\), R=N/r. If there are group-specific stocks of total size ≤C_G N and every row places its indicated inner hit fraction and robust witnesses in one such group, the band packing count instead is \(O_{a,b}(C_G N/u)\) at band u; the same sampling plus local-repair proof gives \(O_{a,b}(R[1+\ln C_G])\). The fractional inner-hit hypothesis is real; the existence of merely a few lacunary marks does not yield it.

## 5. Global row-dependent anchors and angular-wide marks

Use the mass bands of the preceding frozen theorem: across the 27 dyadic grids, mass bands of factor T with \(J=1+\lceil\log_T N\rceil\) indices and fixed actual representatives of terminal nodes, the collection of common-anchor group stocks has total size at most \(27TNJ\). A long actual row-dependent lacunary chain supplies a subsequence in one such group and a common actual anchor near its innermost original mark radius. This gives the angular chart (6) inside the group stock and one of six fixed sectors. Assign each qualifying row one witness context before thinning, even if it admits many. Summing the angular robust-core count of §4 across those groups yields a global \(O_{\lambda,t}(TNJ)\) row count, hence near-linear at T=N^δ for arbitrarily small fixed δ. This is an additional genuine low-codegree count inside the true-center horizon regime. It uses the total duplicated stock budget, not the number of metric levels nor the number of group choices visible from an arbitrary marker.

There is a second useful angular-wide count from the previous depth-independent projected-order entropy theorem, not requiring containment of the whole square. Fix a target ε>0. For each qualifying row suppose, after a common-anchor stock and one angular sector have been chosen, it has a sufficiently large fixed number K_1 of actual markers in an angular square of side d>0, with at most a sufficiently small fraction α of those markers in the \(d/H^3\)-neighborhood of any affine line, where \(H=N^\xi\) and ξ is chosen sufficiently small after the fixed constants. This is quantitative two-dimensional local angular spread, and can be on an arbitrarily tiny angular square.

Use the shifted adjacent grids in dimension two (nine choices), enclose the square in a cell of side between 3d and 6d, and descend the heavy-child path in the **whole angular group stock** to side ≤d/H^4. Count original stock labels, even for coincident angular projections. The final cell contains at most αK_1 marks by the line-tube condition. Discard these. Every retained label has a light edge among the O(log H) levels below the enclosing cell, and each light edge halves whole-stock label counts. Thus, given any retained label, there are only \(O((1+\log H)(1+\log N))\) possible angular normalization cells, even with arbitrary real directional scales. This is the prior light-edge ownership proof in angular coordinates; no second radial scale code is needed.

Normalize the enclosing cell by an affine change of the angular coordinates (leaving the third coordinate w unchanged). This preserves strict affine exclusive separability from (6). Choose a fixed sufficient number K of retained marks and round the bounded projected color centers to mesh O(H^-60). Any line tube of scaled width H^-12 around the rounded centers pulls back to a tube far within d/H³ in the actual angular stock, including the rounding error. Choosing α small enough gives the required bound ηK from the previous projected-order theorem. Thin by §3 to directed overlap ≤1 with K large enough for \(1\le\eta K\), losing only a fixed fraction. No full-row-size assumption is used. The full precision-free projected-order entropy theorem from the separate packet c2_precision_free_projected_order_entropy applies here: only actual affine exclusive separators, common projected color centers in a bounded square, no large narrow-line marker group, directed marker overlap, fixed pair codegree, and \(H^8\gg_\eta\log M\) are required. The last holds for N large because codegree and at least two marked hits bound the number of row identities by λ times the stock-pair count. The actual vertical w coordinates need no bit/spread condition.

For each fixed outer common-anchor group stock size n_U, given any retained label the angular cell code has polylogarithmically many possibilities, and the rounded list of K color centers contributes O(K log H) bits. Apply the previous entropy theorem within each fully specified group; its final equal-size selected-mark subsets preserve the light-edge ownership. Using its arbitrarily small entropy fraction ζ and the uniform-row/selected-label-color chain rule gives
\[
 (1-\zeta)\log M_U
 \le \log n_U+O_K(\log H+\log\log(2+N)).
 \tag{7}
\]
Constants can depend on λ, ζ and the fixed markers. Since n_U≤N, choose ζ sufficiently small, then the required fixed K and α, and finally ξ sufficiently small. Equation (7) yields \(M_U\le n_U N^{\varepsilon'}\) for an arbitrarily small specified ε'>0 (N sufficiently large). Sum n_U using \(27TNJ\) and the six sectors, with δ sufficiently small, to get \(N^{1+\varepsilon}\) for this angular-wide row-dependent-anchor class. This is independent of whether the actual angular hull covers every other stock projection in that cell, unlike the angular-core count.

The remaining rows may be angularly very thin at all useful local scales or themselves angularly lacunary. A true-center horizon great circle projects to a straight line in these exact projective angular coordinates; arbitrary tiny departures may still correlate with radial heights. No assumption that such departures satisfy either angular core or local angular-wide conditions is justified. This packet does not close unrestricted C2.

## 6. Independent exact controls

Three rational sphere banks of 5, 13 and 21 actual queries have nonnested overlapping stock-order intervals, true full overlaps of five neighboring labels, but directed selected-marker overlap at most one. Physical scales range up to 2^150. The replay independently checks direct sphere powers and the exact identity (6) at every original label, every exclusive affine difference, all two-marker deletion projected hull membership tests, and the globally ordered active lists and their actual hit intervals. It verifies all directed marked charges and adjacency creation events on insertion/deletion. Thus the new directed condition is checked even where full-row overlap≤1 fails.

Three other true opposite tangent-sphere banks have actual angular cells of width down to 2^(-150), and lacunary far physical ratios up to 2^20. The replay builds the actual branching Carathéodory witness kernel, then independently checks all at-most-two-label deletions of that resulting marker stock by exact hull membership at the four square corners. It verifies true physical signs and strict affine difference identities in the enormous-range projective radial chart. The angular-wide extension invokes the prior independently controlled precision-free projected-order entropy theorem; the new controls test the new exact chart, directed marker/interval method, and robust witness extraction, not a new implementation of that previous entropy proof. Counts are in results.json.
