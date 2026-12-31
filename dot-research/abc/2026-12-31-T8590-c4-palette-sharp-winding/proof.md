# Sharp-order winding and period of the physical circle palette map

**Theorem.** The greedy rotation map of actual circular strict SPD pair palettes can have reduced positive winding numerator of order n and normalized period of order \(n^2\), both maximal possible orders. In particular its fractional palette need not be integer or half-integer; fractional denominators can be linear in n. There is an explicit deterministic family of real angular stocks, with no random existence argument and exact rational angles, on
\[
    n=51(6d+1),\qquad d\in\{2,3,\ldots\},
\]
whose fractional pair palette, integer pair palette, and integer disjoint-window packing are exactly
\[
 F=\frac{Q}{d},\quad E=\left\lceil\frac{Q}{d}\right\rceil,\quad
 \nu=\left\lfloor\frac{Q}{d}\right\rfloor,\qquad
 Q=(8d+1)\,17(6d+1).
 \tag{1}
\]
There is a normalized cycle with period \(Q/\gcd(d,17)\) and net winding \(d/\gcd(d,17)\) in the map's lift. Its rotation number is \(d/Q\). For \(17\nmid d\) this is a reduced fraction with winding d and period Q. Even on the excluded multiples the reduced denominator is at least \(d/17\). Thus the orders hold along the entire explicit family.

This is a sharp-order statement about the already-established exact circular physical palette map, not a lower bound on every algorithm for solving the palette. In particular the \(O(n^3)\) worst-case orbit-replay time of the storage-efficient algorithm is not certified necessary for all algorithms; what is now tight is the possible length of one exact map cycle. The family has integer palette only \(\Theta(n)\) despite its quadratic period.

## 1. A separated complete additive basis: construction on a finite cyclic grid

Fix \(K=17\) and define the residue classes
\[
 B_1=\{0,1,3\},\qquad B_2=\{8,9,11\},\qquad
 A=\mathbb Z_{17}\setminus(B_1\cup B_2).
\]
For either \(i=1,2\),
\[
              A+B_i=\mathbb Z_{17}.                     \tag{2}
\]
To see this, if residue s had no such representation, the reflected triple \(s-B_i\) would be contained in \(B_1\cup B_2\). A reflected triple lies in a circular interval of length three integer grid spacings. The two groups have a gap of at least five spacings between them in either cyclic direction, so the triple would have to be wholly within one group. Since both groups have three elements, it would equal that group. But each group is a translate of \(\{0,1,3\}\); its cyclic gap sequence is \((1,2,14)\), whereas that of its reflection is \((2,1,14)\). These are not cyclic rotations of each other, as the unique gap 14 fixes the cyclic position. This proves (2).

Put
\[
 L=8d+1,\quad M=6d+1,\quad m=17M,\quad Q=Lm .
\]
Partition the cyclic integer grid \(\mathbb Z_Q\) into m consecutive blocks of L positions. Write each block label uniquely as \(t=17u+r\), \(0\le u<M,\ 0\le r<17\). Pick one grid point from each block:
\[
   a_t=t L+X_t,\qquad
   X_{17u+r}=
   \begin{cases}
      d+u,&r\in A,\\
      d,&r\in B_1,\\
      7d,&r\in B_2 .
   \end{cases}                                           \tag{3}
\]
All offsets are integers in \([d,7d]\). Adjacent picked points in cyclic order have gap at least \(L+d-7d=2d+1\), including the wrap from the last block to the first. Thus \(S=\{a_t\}\) is a separated grid set of m points.

**Complete two-distinct-summand claim.** Every residue \(s\in\mathbb Z_Q\) has a representation as the sum of two *distinct* picked grid points.

Write \(s=s_0+L s_1\) with \(0\le s_0<L\). If \(s_0\ge4d\), choose \(z=s_0\), \(\kappa=0\); otherwise choose \(z=s_0+L\), \(\kappa=1\). Then \(z\in[4d,12d]\) and \(z=s_0+\kappa L\). Choose group \(B_i\) with constant offset \(X_B=d\) for \(z\le8d\), or \(X_B=7d\) for \(z>8d\). In either case \(z-X_B\in[d,7d]\). The required A-type high block digit is consequently
\[
               u=z-X_B-d\in\{0,\ldots,M-1\}.
\]
Let \(k=s_1-\kappa\bmod m\). From (2), choose \(r\in A,\ r'\in B_i\) such that \(r+r'\equiv k\pmod{17}\). Write the carry \(\gamma=(r+r'-(k\bmod17))/17\in\{0,1\}\). Pick the B-type high block digit \(v=\lfloor k/17\rfloor-u-\gamma\bmod M\). Then the block labels \(t=17u+r,\ t'=17v+r'\) satisfy \(t+t'\equiv k\pmod m\), and their offsets sum to z. Hence from (3),
\[
          a_t+a_{t'}\equiv L k+z \equiv s\pmod Q.
\]
Their residue types belong to disjoint sets, so they are distinct. The two modular carries \(\kappa,\gamma\) were handled explicitly. This proves the claim and supplies a constructive representation for each residue. It uses no probabilistic coloring, nor an assumption that digit sums have no carry.

## 2. Turning the basis into a physical circle stock

Place three physical circle points for each picked grid anchor \(\alpha_t=a_t/Q\) in turns:
\[
  C_t=\alpha_t,\qquad L_t=\alpha_t-d/(2Q),\qquad
  R_t=\alpha_t+d/(2Q) \pmod1.                            \tag{4}
\]
There are \(n=3m=51(6d+1)\) distinct points. The group separation is strict because anchors are at least \((2d+1)/Q\) apart and the entire width of each triple is only \(d/Q\). This includes the cyclic wrap, and the actual neighbors of each center are its two guards.

The open center Voronoi interval is
\[
 V(C_t)=(\alpha_t-d/(4Q),\ \alpha_t+d/(4Q)),
 \quad |V(C_t)|=d/(2Q).
\]
A guard has one immediate gap of length \(d/(2Q)\) toward its center and another inter-group gap of length at least \((d+1)/Q\), so its actual Voronoi width is at least \((3d/4+1/2)/Q>d/(2Q)\). **Every** actual point's Voronoi width is consequently at least \(d/(2Q)\).

For each distinct center pair, the exact physical permitted doubled-axis interval is the open arc
\[
 (\alpha_t+\alpha_{t'}-d/(2Q),\
   \alpha_t+\alpha_{t'}+d/(2Q)) .
\]
They are nonadjacent physical points in the triples stock. By the complete sum basis, among these actual requests all Q regularly spaced arcs
\[
 I_s=(s/Q-d/(2Q),\ s/Q+d/(2Q))\pmod1,\quad
 s=0,\ldots,Q-1                                         \tag{5}
\]
occur. Other requests, including every guard pair and cross-group pair, have actual arc widths at least \(d/Q\), as each of their two true Voronoi lengths is at least \(d/(2Q)\). All are proper arcs because the two distinct Voronoi cells belong to a strictly positive circular partition. We are using the exact physical criterion for nonadjacent circle pairs: for any common fixed nonround SPD shape ratio, a pair is selectable strictly precisely for doubled axes in its Voronoi sum arc. Adjacent pairs are free.

## 3. Exact integer and fractional palettes, including all guard requests

Take the Q directions \(\{s/Q+\delta:0\le s<Q\}\) with a common offset \(\delta=1/(8Q)\). Actual point angles are multiples of \(1/(2Q)\), hence true Voronoi boundaries and pair-window endpoints are multiples of \(1/(4Q)\). The direction set is disjoint from all endpoints. Every physical allowed arc has length at least \(d/Q\), so it contains at least d of these directions strictly. Give each direction fractional weight \(1/d\). This covers the **entire** actual family with cost Q/d.

Conversely choose one actual center pair realization of each of the Q arcs (5) and assign it dual weight \(1/d\). Each angle lies in at most d of these equispaced arcs of length \(d/Q\); if at an endpoint, an open interval can only remove incidences. Thus these weights are a feasible fractional packing of total Q/d. Weak duality yields the exact fractional optimum in (1).

For the integer optimum the fractional lower gives \(E\ge\lceil Q/d\rceil\); the uniform grid of \(k=\lceil Q/d\rceil\) angles has spacing at most \(d/Q\), so it hits all allowed requests strictly if given a generic common phase (avoid the finitely many endpoints in the equality case). The integer lower is attained by physically selectable directions. For packing, \(\lfloor Q/d\rfloor\) of the center arcs (5) with center residues \(0,d,2d,\ldots,(\lfloor Q/d\rfloor-1)d\) are pairwise disjoint (touching endpoints allowed for open arcs). Their last-to-first cyclic spacing is at least d. The fractional optimum gives the matching upper on integer packing. Hence all three formulas in (1) can be proved independently of the rotation-map theorem.

## 4. Exact long periodic orbit and its reduced arithmetic

Let \(f(x)\) be the direct greedy lift of the physical circular stock: it is the least right endpoint of a lifted actual allowed-pair interval with left endpoint at least x. Consider the regularly spaced upper endpoints of (5),
\[
    e_s=s/Q+d/(2Q).
\]
Whenever \(x=e_s\), there is an actual center arc of (5) with left endpoint exactly \(x\), namely the lifted arc of center residue \(s+d\), and right endpoint \(x+d/Q\). Conversely every other allowed interval whose left endpoint is at least x has width at least \(d/Q\). It follows exactly, **including equality at the left endpoint** (the greedy direction is infinitesimally before x), that
\[
             f(e_s)=e_s+d/Q=e_{s+d}.                     \tag{6}
\]
Iteration on these endpoints is the cyclic integer shift by d on \(Q\) residues. Its normalized cycle length is \(Q/\gcd(Q,d)\), with net lifted winding \(d/\gcd(Q,d)\). As \(L\equiv M\equiv1\pmod d\), \(\gcd(Q,d)=\gcd(17,d)\). This proves the stated long-period and large-winding result and exhibits an actual finite physical cycle, not only a rational lower bound on fractional cost. The rotation number is independent of initial state as established in the direct map theorem. The regular cycle itself already gives a certificate of the reduced fraction.

For any distinct circular stock with n points, the map outputs normalized pair endpoints from a universe of at most \(n(n-3)/2\) distinct residues. A cycle has period at most that number. Moreover, starting at any allowed pair lower sum \(b_i+b_j\) of the cyclic partition, repeatedly increment both boundary indices. The resulting pair remains allowed. By definition of the successor minimum and monotonicity,
\[
 f^k(b_i+b_j)\ \le\ b_{i+k}+b_{j+k},\quad k\ge1,
\]
where the boundaries are lifted periodically. At \(k=n\) the right side is \(b_i+b_j+2\). Repeating with the degree-one property shows rotation number \(\rho\le2/n\), and hence every period q, winding p satisfies
\[
                  p=q\rho\le n-3 .
\]
Our construction has n proportional to d and Q proportional to \(d^2\), and the lost common factor is at most the fixed constant 17. Thus both maximal possible abstract orders hold for actual physical stocks.

## 5. Scope and structural interpretation

Many ordinary random small stocks have reduced winding 1 or 2, with integer or half-integer fractional cost. That phenomenon cannot be a universal arithmetic simplification of the physical palette. The long-period family is not an abstract set of circular intervals inserted by hand: it is built from one genuine stock with all predecessor/successor cells, guards, axis windows, and nonadjacency constraints correct. The arithmetic obstruction comes from synchronizing the *combined* physical window widths with a separated additive basis whose sums fill an entire finite circle grid.

The dual certificate in section 3 is dense, and the regular orbit in section 4 really can have quadratic length even though the optimal integer palette is linear. This explains why the preceding exact map's cycle replay can require quadratically many successor evaluations; the theorem does not rule out accelerating its evaluation, exploiting arithmetic structure, or using other exact algorithms.

## 6. A ten-point non-half-integer control

The large structured family is not necessary to see the first nontrivial denominator. For the physical stock whose successive angular gaps in units \(1/22\) are \(1,2,2,2,3,4,1,1,1,5\), the cumulative points are \(0,1,3,5,7,10,14,15,16,17\) in those units. The normalized Voronoi boundaries in units \(1/44\), after subtracting the first boundary, are
\[
        0,6,9,13,17,22,29,34,36,38 .
\]
The direct exact greedy lift on its 35 nonadjacent pair arcs has the cycle, in the same units,
\[
0,7,14,23,31,42,47,53,60,70,79,87,93,99,109,116,124,132.
\]
The last value is \(3\cdot44\), and all preceding 17 values are distinct modulo 44. Thus \(p=3,q=17\), fractional cost \(17/3\), integer palette 6, and packing 5. The exact replay independently enumerates all 35 physical pair arcs for this compact instance, checks every successor minimum and the fractional cover/packing witnesses, and checks integral stabbing/packing optima on the full list. The explicit asymptotic family above establishes sharp growth orders, whereas this small example serves only as an accessible arithmetic control.
