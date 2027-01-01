# Sharp global separated two-color B5 extremal coefficient 1/12, exact lattice count and stability deficit

**Status: PROVED.** For the full arbitrarily massive, feasible bipartite B5 family whose two color classes each occupy one contiguous circular block, the worst possible actual minimum paid price on n old roots is \(n^2/12+O(n)\). The coefficient 1/12 is now closed for this entire separated subclass, not merely the earlier particular two-cut construction. A finite universal upper, exact infinite-family lower prices, and an exact stability/deficit decomposition are proved. The global arbitrary circular-order and nonbipartite B5 extremal remain separate.

The sole main dependency is the preceding full separated-order price theorem: after deleting isolated old roots, a feasible graph is precisely a monotone row interval word on \(a_1,\ldots,a_a,b_b,\ldots,b_1\), with \(N(a_i)=[L_i,U_i]_{\!B}\), L,U nondecreasing, and all columns nonempty. It has price \(t=|\mathcal T|+\tau(H_{\rm res})\) with \(\mathcal T\) its thick maximal rectangles. There is a real physical paid-pair witness with one bank per maximal rectangle, and the optimum deletes certain star banks. We use that exact theorem, not a conjectured grid extremum.

## 1. Statement (all sizes and asymptotics)

Define \(F_{\mathrm{sep}}(n)\) as the largest exact physical minimum t among feasible graphs in this separated two-color circular order, on n old roots, arbitrary color sizes and with isolated roots permitted. For n≥2 (empty edge case price 0),
\[
 F_{\mathrm{sep}}(n)
 \le \left\lfloor \frac{(n-2)^2}{12}+\frac{n-2}{2}+1\right\rfloor . \tag{1}
\]
For every integer d≥1 there is a fully specified genuine circular graph with \(a=b=3d+1,\ n=6d+2\), whose exact paid price is
\[
 t=3d^2+d-1. \tag{2}
\]
It has zero residual edges, and all these paid pairs are forced distinct thick maximal rectangles in every physical witness. For an arbitrary n≥8 choose \(d=\lfloor(n-2)/6\rfloor\) and add at most five isolated roots to this graph, preserving its exact price. Thus
\[
 \boxed{F_{\mathrm{sep}}(n)=n^2/12+O(n).} \tag{3}
\]
The formula is a sharp leading coefficient, not a claim that the finite upper bound (1) is attained at each n. In fact the explicit optimal-coefficient family leaves a linear gap between its exact price and (1), and the exact finite maximum is a separate question.

There is also an exact nonnegative deficit formula (Section 4), yielding a rigidity conclusion: any near-extremal separated graph has an almost maximally used old boundary sequence and an almost balanced pair of grid coordinates, and its maximal-rectangle lattice is close in area to two opposite optimally clipped square-corner staircases.

## 2. Two monotone endpoint paths and exact discrete lattice count

Use the definitions of the preceding maximal-rectangle theorem:
- distinct right endpoints \(\mu_0<\cdots<\mu_{P-1}\), distinct left endpoints \(\lambda_0<\cdots<\lambda_{Q-1}\);
- \(i_p\) first row with \(U_i=\mu_p\), \(k_q\) last row with \(L_i=\lambda_q\);
- valid concept positions \(\mathcal V=\{(p,q):i_p\le k_q,\lambda_q\le\mu_p\}\); each position gives one distinct maximal rectangle \([i_p,k_q]_{\!A}\times[\lambda_q,\mu_p]_{\!B}\).

Write \(X=P-1,Y=Q-1\). Associate to each actual ordered A-root its row-concept point
\[
 R_i=(p_i,q_i)=(\text{index of }U_i,\ \text{index of }L_i).
\]
Associate to each ordered B column j its column-concept point
\[
 C_j=(P_j,Q_j)=\big(\min\{p:\mu_p\ge j\},\ \max\{q:\lambda_q\le j\}\big).
\]
These form two nondecreasing lattice paths from (0,0) to (X,Y), after deleting consecutive duplicate positions. Indeed every right/left level is attained contiguously in row order, so each move changes coordinates by 0 or 1; an actual change is east E=(1,0), north N=(0,1), or diagonal D=(1,1). For columns the distinct integer levels are crossed at most one at a time by j→j+1; the columns are all nonisolated, giving \(L_1=1,U_a=b\), and the two coordinate endpoints of the column path are also (0,0),(X,Y). The repeated positions have no effect on the drawn paths, but their old roots still count toward a+b.

Let \(s_R,s_C\) be the number of nonzero steps of these paths; \(s_R\le a-1,\ s_C\le b-1\), and \(S=s_R+s_C\le n-2\) with \(n=a+b\) nonisolated roots. If isolated roots were present initially, use their smaller nonisolated n' and the monotonicity of (1); an empty graph is trivial. Each path has exactly X steps with east displacement 1 and Y steps with north displacement 1; if \(d_R,d_C\) denote their counts of D, then
\[
 s_R=X+Y-d_R,\quad s_C=X+Y-d_C,\quad
 S=2(X+Y)-(d_R+d_C). \tag{4}
\]

At each integer vertical column p of the grid, let \([l_p,l'_p]\) be the q interval of the row path and \([u'_p,u_p]\) the q interval of the column path. These are possibly singletons, with \(l_p=q_{i_p}\), \(l'_p\) the last q at that p, \(u_p=Q_{\mu_p}\), and, for p>0, \(u'_p=Q_{\mu_{p-1}+1}\) (also \(u'_0=0\)). In particular the valid q indices at p are **exactly**
\[
 l_p\le q\le u_p. \tag{5}
\]
The first validity condition \(i_p\le k_q\) is equivalent to \(q\ge q_{i_p}\), and the second \(\lambda_q\le\mu_p\) is \(q\le Q_{\mu_p}\). All vertical slices are nonempty since the row with U=μ_p has L≤μ_p.

In each open strip p<x<p+1 the two paths are single straight E or D segments. The row path is on or below the column path, even in disconnected/degenerate adjacency cases. Its left height \(l'_p\le u_p\), since every row of that right level has L≤μ_p. For its right height \(l_{p+1}\le u'_{p+1}\), take column \(j=\mu_p+1\); nonisolated column j has some neighbor row with U≥j, hence row index at least \(i_{p+1}\). By monotone L, \(L_{i_{p+1}}\le j\), exactly the required inequality. Thus each strip gives a closed trapezoid of nonnegative area (possibly zero). Together with the integer vertical intervals in (5), this describes a monotone band; it may pinch or collapse along segments, so we use an exact sum rather than assume a simple polygon or generic-position Pick argument.

Denote the ordinary Euclidean area between the two paths by \(\mathcal A\). Direct trapezoids give
\[
 \mathcal A=\frac12\sum_{p=0}^{X-1}
 \left[(u_p-l'_p)+(u'_{p+1}-l_{p+1})\right].
\]
The number \(N=|\mathcal V|\) of all maximal rectangles is, by (5),
\[
 N=\sum_{p=0}^{X}(u_p-l_p+1).
\]
Let \(W=\sum_{p=0}^X(u_p-l_p)\), \(\alpha_p=l'_p-l_p\) and \(\beta_p=u_p-u'_p\). They count all vertical N-steps of the row and column path at p respectively. If X≥1, subtraction yields
\[
 W-\mathcal A=\tfrac12[(u_0-l_0)+(u_X-l_X)+
 \sum_{p=0}^{X-1}\alpha_p+\sum_{p=1}^{X}\beta_p].
\]
Because both paths start (0,0), \(u_0-l_0=\beta_0\); both end (X,Y), \(u_X-l_X=\alpha_X\). Thus \(W-\mathcal A=(\sum\alpha+\sum\beta)/2\). Exactly X east-displacing steps occur on each path, so \(S=2X+\sum\alpha+\sum\beta\). Adding X+1 to W proves the exact integer formula
\[
 \boxed{N=\mathcal A+\frac S2+1.} \tag{6}
\]
For X=0 both paths are vertical from (0,0) to (0,Y), the band has zero area, \(N=Y+1,S=2Y\), so (6) also holds. This is a genuine finite lattice equality, accommodating repeated neighborhoods, isolated-root deletion, disconnected demand graphs, touching paths, and zero-area strips. We did not approximate the discrete paid-pair count by a continuum area.

## 3. Exact isoperimetric area bound

For a monotone E/N/D step path from (0,0) to (X,Y) with d diagonal steps, the area *under* the path is at least \(d^2/2\), and at most \(XY-d^2/2\). For the lower bound, the j-th diagonal starts at height at least j−1 and contributes at least j−1/2 to the integral y dx; horizontal steps add nonnegative area. Equality is attained by ordering all horizontal E first, then all D, then all vertical N. The upper bound follows by centrally reflecting/reversing the path (equivalently exchange the step order), and is attained by N then D then E. These statements include zero counts of each step type.

Define nonnegative area losses
\[
 \delta_R=\text{area under row path}-d_R^2/2,
 \qquad
 \delta_C=XY-\text{area under column path}-d_C^2/2.
\]
Hence the band area is exactly
\[
 \mathcal A=XY-(d_R^2+d_C^2)/2-\delta_R-\delta_C. \tag{7}
\]
Put \(D=d_R+d_C\). Using (4) and elementary completion of squares gives the exact identity
\[
 \boxed{
 \frac{S^2}{12}-\mathcal A
 =\frac{(X-Y)^2}{4}
 +\frac{(d_R-d_C)^2}{4}
 +\frac{3}{16}(D-S/3)^2
 +\delta_R+\delta_C.} \tag{8}
\]
Indeed \(XY=(X+Y)^2/4-(X-Y)^2/4\), \((d_R^2+d_C^2)/2=D^2/4+(d_R-d_C)^2/4\), and \(X+Y=(S+D)/2\); the scalar term is \((S^2+2SD-3D^2)/16=S^2/12-3(D-S/3)^2/16\). Every term on the right of (8) is nonnegative. In particular \(\mathcal A\le S^2/12\).

The earlier physical all-maximal-rectangle witness uses N paid pairs; the exact price t cannot exceed N. Equations (6)--(8), and S≤n−2, prove
\[
 t\le N=\mathcal A+S/2+1\le S^2/12+S/2+1
 \le (n-2)^2/12+(n-2)/2+1.
\]
Taking the integer floor gives (1). It applies across all distributions of A/B roots, including arbitrary repeated neighborhoods and unequal color sizes, not just symmetric square bands.

## 4. Exact price defect and quantitative stability

Let z be the number of star concepts omitted by the exact separated price theorem, i.e. \(z=N-t= (\#\text{nonthick maximal rectangles})-\tau(H_{\rm res})\ge0\). This is an actual attainable pruning count, not a hypothetical area bound. Combining (6) and (8) yields
\[
 \boxed{
  S^2/12+S/2+1-t =
 (X-Y)^2/4+(d_R-d_C)^2/4
 +3(D-S/3)^2/16+\delta_R+\delta_C+z .
 }\tag{9}
\]
This fully decomposes the deficit from the relaxed optimal count at a given S into three balance terms, two actual staircase area losses, and the exact number of removable star banks.

The staircase loss has a concrete combinatorial interpretation. Swapping an adjacent inverted pair of distinct steps in a row path toward the total order E<D<N decreases its area-under exactly one: the difference of two paths's integral y dx is the determinant of the two distinct E,D,N displacement vectors in the appropriate order, all of magnitude 1. Thus \(\delta_R\) is exactly the number of inversions of its step word in E<D<N. Sorting by adjacent inversions requires \(\delta_R\) swaps and monotonically lowers its path. Dually \(\delta_C\) counts inversions relative to N<D<E, sorting monotonically raises the upper path. Therefore the band between the two sorted paths contains the original band, and the area difference is exactly \(\delta_R+\delta_C\). Touches, vertical segments and zero areas do not affect this integral interpretation.

As one precise quantitative consequence, if a graph on n old roots satisfies \(t\ge (1/12-\varepsilon)n^2\) for \(\varepsilon\ge0\), then
\[
 S^2/12-\mathcal A\le \varepsilon n^2+n/2+1=:E_0.
\]
Thus the absolute balance errors \(|X-Y|\), \(|d_R-d_C|\), \(|D-S/3|\) are each \(O(\sqrt{\varepsilon}\,n+\sqrt n)\), and the total staircase inversion loss is at most \(E_0\). Also the total defect in (9), and hence z, is at most \(E_0\), since \(S^2/12+S/2+1-t\le\varepsilon n^2+n/2+1\). Finally \(n^2-S^2\le12\varepsilon n^2+6n+12\), because t≤S²/12+n/2+1. As \(n+S\ge n\), this gives \(n-S=O(\varepsilon n+1)\). This controls all repeated/unused boundary steps and isolated old roots at near-extremality. Equations (4) and these balance bounds imply \(X,Y=n/3+O(\sqrt{\varepsilon}\,n+\sqrt n)\) and \(d_R,d_C=n/6+O(\sqrt{\varepsilon}\,n+\sqrt n)\) for \(\varepsilon\le1\). The associated actual maximal-rectangle band differs from its sorted two-clipped-corner band by area at most \(E_0\). Thus the sharp coefficient has a quantitative, discrete structural explanation, not just one maximizing numerical example. This is stability in lattice-band area, step counts and price-removal deficit; it does not assert every optimal physical embedding is geometrically close to a prescribed Euclidean layout.

## 5. Exact matching leading-coefficient family

Fix integer d≥1 and make two explicit monotone paths from (0,0) to (2d,2d):
\[
 R=E^dD^dN^d,\qquad C=N^dD^dE^d .
\]
List **every vertex** of each path once, including start and end. There are \(3d+1\) positions per path. The lower path R and upper path C meet only at their common endpoints; R lies strictly on the lower side away from these endpoints.

Construct actual row endpoint intervals from these path lists, not merely an abstract region. Index j=1..3d+1 the C path vertices (P_j,Q_j) in order. Define the distinct left levels by \(\lambda_q=\min\{j:Q_j=q\}\) and right levels by \(\mu_p=\max\{j:P_j=p\}\). These are strictly increasing integer sequences (each level occurs contiguously). For the ordered row vertices (p_i,q_i) of path R set \(L_i=\lambda_{q_i}, U_i=\mu_{p_i}\). These values are nondecreasing. Every row is nonempty because its point is below the C path: \(q_i\le u_{p_i}=Q_{\mu_{p_i}}\), which says \(\lambda_{q_i}\le\mu_{p_i}\). Every column j is nonempty because at x=P_j the minimum R height \(l_{P_j}\le Q_j\), so a row point at that coordinate has \(\lambda_{q_i}\le j\le\mu_{p_i}\). All p,q levels occur on the row path, so the row and column paths reconstructed from these interval endpoints are exactly the original two path lists. This gives a genuine feasible H; its physical grid/reach construction is precisely the preceding exact theorem, and no abstract unattested support is used.

Here \(X=Y=2d,\ S=6d,\ d_R=d_C=d\). By (7), both area losses are zero and \(\mathcal A=(2d)^2-d^2=3d^2\). Thus (6) gives
\[
 N=3d^2+3d+1. \tag{10}
\]
We now count its star concepts exactly.

A valid concept has a singleton A-side iff \(i_p=k_q=i\). It must then be the row concept of that single row (as the unique maximal rectangle with that source singleton), and its occurrence on R is the first time its p level is reached and the last time its q level is present. On \(E^dD^dN^d\), these are precisely the d+1 vertices of the diagonal segment, including its two endpoints \((d+k,k)\), k=0..d. Before that segment q=0 continues to a later row, so no singleton; after it p=2d was first attained earlier, so no singleton. Dually singleton B concepts are precisely the d+1 C diagonal vertices \((h,d+h)\), h=0..d: the first occurrence of the q level and last occurrence of the p level, by the defining extremal formulas for \(\lambda,\mu\). These two sets are disjoint for d≥1. Consequently all nonthick maximal concepts number \(2d+2\), and
\[
 |\mathcal T|=N-2d-2=3d^2+d-1.
\]

Every demand is covered by a thick rectangle. If its row or column concept is already thick there is nothing to prove. Otherwise it must have the singleton-A row concept \((d+k,k)\) and the singleton-B column concept \((h,d+h)\) for some 0≤k,h≤d; no other kind of thin row/column concept exists since the two thin sets are disjoint and each is on just its designated path. These positions are comparable in the west/north reach order, and their Manhattan grid distance is
\[
 (d+k-h)+(d+h-k)=2d\ge2 .
\]
All intermediate grid paths are valid by the concept rectangle completion property. An interior concept on such a path has both a predecessor and a successor concept, and hence cannot be a singleton A-side (any such maximal rectangle has no predecessor concept), nor a singleton B-side (no successor concept). It is thick and its trace contains the considered demand by the actual product reach property. Thus \(H_{\rm res}\) is empty. Exact price (3) of the preceding theorem therefore gives precisely (2): \(t=3d^2+d-1\), with a physical minimum witness obtained by contracting all \(2d+2\) thin star pairs. Both the all-witness lower (forced thick rectangles) and actual upper were fully proved in that prior theorem. This supplies the matching leading lower, completing (3) for the entire separated subclass.

## 6. Controls, provenance, and remaining scope

The standalone native replay computes both endpoint paths from the actual row/column stock, including repeated positions, and independently checks the exact integer version \(2N=2\mathcal A+S+2\), both diagonal-step area inequalities, \(12\mathcal A\le S^2\), and the finite integer upper. It exhausts all listed small monotone intervals and tests seeded larger words. For its indicated actual subset and all explicit clipped families, the replay also builds the actual full grid, splits every bank into two physical poles with rotation, removes unneeded stars via actual thin contractions, and checks exact old support/self/no old-old comparisons and plane Euler/rim. It checks every exact price and removal count of Section 5, not only areas.

The old two-cut lower mechanism had already suggested the 1/12 coefficient on a restricted construction family. The new ingredient is the exact arbitrary separated-order price theorem and the exact finite lattice count plus global isoperimetric deficit (8)--(9), proving a sharp upper for **every** stock in that order class. The scope excludes a circle whose A/B colors interlace. In particular do not infer a global 1/12 upper for all arbitrary signed-circle demand graphs (earlier nonseparated/nonpure examples have larger density), a universal bound on every geometric extremal graph, or an exact finite value of F_sep(n) from the leading term. No B2/NP or other frozen line is involved.
