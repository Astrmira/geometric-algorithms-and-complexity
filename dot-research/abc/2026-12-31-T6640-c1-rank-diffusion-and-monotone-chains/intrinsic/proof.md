# C1/C3 addendum: grid-independent intrinsic rank-depth diffusion and anticoupling

This sharpens c1_rank_diffusion_countermonotone without changing its geometric scope (fixed bounded semialgebraic format, two coordinate-unimodal univariate summands). A single balanced dyadic rank tree can report an artificially early separation when two neighboring ranks straddle a split. The required diffusion and countermonotone limit in fact concern the intrinsic distance between an actual hit rank and its pivot rank, independent of any grid alignment.

For N stock labels rank both axes increasingly, refining coordinate ties by any fixed order. For query pivot u use its lower-bound rank c_X clipped to [1,N], and similarly c_Y. Define
\[
 \lambda_X(p)=\log_2\frac{N}{1+|\mathrm{rank}_X(p)-c_X|},
 \qquad
 \lambda_Y(p)=\log_2\frac{N}{1+|\mathrm{rank}_Y(p)-c_Y|}.
\]
For the hypotheses R=N/k->infty and tau_k>=cR ln R of the preceding theorem, fix xi<c/4. There is a common set of at most xi R ln R labels, after which every unhit heavy query satisfies on each axis, for every real interval of length w>=0,
\[
  \#\{p\in P\cap J:\lambda_X(p)\text{ in the interval}\}
       \le C_{\rm fmt,\xi}\, k\frac{1+w+\ln\ln(4R)}{\ln(4R)}.
\tag{1}
\]
The same for Y. Add the same o(R ln R) true domination rectangle net as before. The remaining heavy family still requires >=(c/2)R ln R marks. In any quadrant of remaining queries with at least beta k actual hits, all subsequential weak limits of the laws of
\[
   (\lambda_X/\log_2R,\lambda_Y/\log_2R)
\]
are supported on [0,1]^2, have bounded-density marginals, strictly antichain support, and exact reverse coupling of their marginal probability ranks F_1(U)+F_2(V)=1 a.s. This is an intrinsic rank obstruction rather than one particular partition's depth condition. The scope remains centered separable geometry; in particular no arbitrary free 3D ball implication is claimed.

## 1. Two nested shifted grids on actual label ranks

Let S=2^m be the least power of two >=16N. On the real rank line use the two dyadic grids at length 2^j with boundaries respectively
\[
 2^j \mathbb Z,\qquad 2^j(\mathbb Z+(-1)^j/3).
\]
Each is nested: for the second one the shift at level j+1, divided by 2^j, differs from the shift at level j by the integer -(-1)^j. At the top scale S all integer ranks 1,...,N lie in a single interval of each grid, since both nearest nonzero shifted boundaries have absolute displacement at least S/3>N. Use half-open intervals, so every label rank is assigned unambiguously, including any actual coordinate ties (which are distinct positions on the artificial rank line).

Write L=ln(4R), J=ln(2+L), and stop descending at depth
\[
 D=\min\{m,\lceil\log_2(SL^3/k)\rceil\}.
\]
The last cell length is at most k/L^3 if the second term governs, otherwise 1 (already at most one integer rank per half-open interval). Every level partitions the integer ranks; a cell can have zero labels but such cells cost nothing. For each pivot rank define exit depth e_g(p) in grid g in the same fashion as before (D+1 for no departure). Let E(p)=max(e_0(p),e_1(p)).

In the rank-window proof the only needed structure was a fixed nested binary interval decomposition of the ranks, total length D=O(L), and a common pivot cell per query. Indeed the window [a,b] of first exits is the outer interval at a-1 minus the descendant at b. The stock part is at most two rank side intervals. Each label occurs in at most 2^w possible descendant choices per outer level, independently of balancing or whether a child is empty. Thus the proof of c1_rank_diffusion_countermonotone, Sections 2--3, applies unchanged to these grids, using one sample and repairs for all window widths, **both grids and both axes**. In its occurrence bound replace the constant 4 by 8. The same constants may be enlarged once, so all integer exit windows on all four families simultaneously have the finite bound (1) with e_g in place of lambda. The rank interval restrictions add only a polynomial trace factor on finite samples. Side intervals still lie weakly entirely on one side of the appropriate actual pivot coordinate, despite refined coordinate ties: the lower-bound rank of the coordinate pivot was used. No geometric approximation occurs.

## 2. Comparing intrinsic distance with the maximum grid depth

Let d=|rank(p)-c| on one axis. If e_g<=D, its parent cell had length S/2^{e_g-1} and contained both ranks, so d<S/2^{e_g-1}. Hence for d>=1,
\[
 e_g\le 1+\log_2(S/d).
\]
For the reverse comparison choose a dyadic grid length s satisfying 4(d+1)<=s<8(d+1); it exists and is <=S. The interval between the two rank values has length d<s/3, while the two sets of grid boundaries at length s are disjoint and their union alternates with consecutive spacings at least s/3. Therefore the interval cannot meet boundaries of both grids. In at least one grid both ranks lie in the same half-open cell of length s (any equality at the right endpoint can affect only one grid; the strict separation still gives the other). That cell is at depth log2(S/s). If this depth is <=D, then its grid has exit depth strictly greater than log2(S/s); otherwise it does not exit by D. Thus
\[
 E\ge\min\{D+1,\log_2(S/(8(d+1)))\}.
\]

Discard as near ranks only d<=8 S/2^D+1. The number of these labels on an axis is O(S/2^D+1)=O(k/L^3+1), uniformly for every pivot (including either end). This is o(k), since the expensive hypothesis gives k>=c ln R. Outside these near ranks neither grid can retain both ranks to deepest depth (their distance exceeds that cell length), and the chosen common cell in the preceding lower argument occurs before the stopping level. Since S/N lies in [16,32) and (d+1)/d<=2, it follows that
\[
   |E-\lambda_X(p)|\le C_0
\tag{2}
\]
for an absolute constant C_0 outside the discarded near ranks. The same for Y.

If lambda lies in a real interval of length w, (2) puts E in an integer window of length at most ceil(w+2C_0)+1, intersected with [1,D]. At least one of the two grids has e_g=E, so the hit count outside the near ranks is at most the sum of the two grid window bounds. The near-rank count O(k/L^3+1) is absorbed by the right side of (1), because k>=c ln R and J->infty. This proves (1). In particular ranks with lambda/log2R>1+o(1) are negligible: outside the near ranks E<=D=log2 R+O(log ln R); inside them count is o(k).

## 3. Intrinsic countermonotone limit

Use the same common axis-aligned rectangle net at threshold rho k, rho=sqrt(J/L), of cost o(R ln R). If a query is still unhit, every closed rectangle from its actual pivot to any actual hit has fewer than rho k stock labels (up to rounding), because the rectangle is contained in the query by coordinate unimodality.

For two hits in the same quadrant of the pivot, lambda_X(q)>lambda_X(p) means that q's label rank is strictly nearer to the pivot rank than p's. On the same coordinate side this implies that q's actual X coordinate distance to the pivot is weakly smaller than p's. This is valid at ties and at clipped extrema. The analogous statement on Y holds if lambda_Y(q)>lambda_Y(p). Thus all strictly closer-in-both-ranks hits q within that quadrant lie in the actual domination rectangle of p. For a quadrant with M>=beta k actual hits, the probability of such a strict joint rank ordering for independent uniform p,q is <=(rho k+1)/M=o(1). This is the same finite concordance bound as before, but now it uses intrinsic distances rather than rank tree exit order.

The diffusion estimate (1) gives bounded-density marginal weak limits after normalization by log2R: for fixed real interval width h, the original lambda window has width h log2R and the probability bound is O(h)+o(1), divided by M>=beta k. The near-label estimate establishes support on [0,1]^2. Portmanteau for the strict concordance open set under the product probability law gives zero concordant-pair mass in every weak limit. Antichain support and exact reverse probability-rank coupling follow exactly as in Section 4 of c1_rank_diffusion_countermonotone: non-atomic marginals and absence of strictly increasing pairs imply F_1(U)=Pr(U'<U|U,V)=Pr(V'>V|U,V)=1-F_2(V) almost surely.

The combined selections cost less than (c/2)R ln R for large R, so the residual lower bound persists by adding any residual net to those selections. This argument is not an equivalence between arbitrary numerical distances and rank distances, and does not claim such a coupling forces a contradiction between thresholds on its own.

## 4. Independent exact controls
The companion replay computes all shifted grid cell identities using integer arithmetic (grid coordinates are rational thirds). It checks nesting and the constant-gap comparison for many rank pairs at arbitrary N, explicitly demonstrates a boundary adjacent-rank pair giving an artificially early departure in one grid and a late departure in the other, and verifies actual strict closer-rank dominance for rational ellipse hit labels with coordinate ties and clipped pivots. The prior physical unit-circle filler construction also realizes the intrinsic anti-diagonal asymptotically, with log-rank distances differing by only O(1) from its displayed exact exit depths. It remains a single-trace control, not a hard-family construction.
