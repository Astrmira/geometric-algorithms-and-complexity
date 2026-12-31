# Addendum: double same-role clipped grids saturate the triangular-disc isoperimetric bound at every n≥12

This precisely links the clipped-grid lower theorem and the general signed 60°/120° nonpositive-curvature upper theorem. It is a sharp result for a specified reduction/metric subclass, not arbitrary feasible H. No global leading coefficient1/12 claim (four clipped corners already give1/8). Different from earlier square-track 1/16 sharpness for reduced bipartite o(n) ALL-boundary-triangle class.

## 1. General parameter count, exact irreducibility

Use double-cut parameters a,b≥3, u,l≥0 each ≤min(a,b)−1, and m=p=0. NW clips u old shared sources L_i=T_{u+1−i}, SE clips l shared sinks R_i=B_{a+b−l+1−i}. Exact clipped-grid theorem (arbitrary physical re-embedding) gives

     n=2(a+b)−u−l,
     h=t_min=ab−[u(u+1)+l(l+1)]/2.

All paid lattice cells (i,j) satisfy 1≤i≤a,1≤j≤b and u+1<i+j<a+b−l+1. Directed grid east/south in active A→B sheet; every paid hidden has exactly2 incoming,2 outgoing. Each old role A or B is pure (bipartite). All hidden arcs strict coordinate rank increase by1, likewise actual old-to-hidden and hidden-to-old comparison arcs in active sheet; hence no actual arc alternate directed path (would take at least two rank increments for a one-increment endpoint difference). SCC singleton, no prune because each paid site lies on row/column old witness, no degree-one hidden sign.

Also every hidden-hidden comparison has both strict bank changes, preventing exact equal-A/B reduction. On east step (i,j)→(i,j+1), old source T_{j+1} has column j+1, reaches latter not former; its row ≤i (if NW merged, row u+1−(j+1) < i by paid-site condition; otherwise row0). Old sink B_j has column j, reachable from former not latter, and row≥i (if SE merged, row a+b−l+1−j>i; otherwise a+1). Thus A grows strictly, B shrinks strictly. On south step use L_{i+1} and R_i by symmetric row argument. No other reduction applies. Original macro graph is already exact reduced carrier with all r_i=1, S=e0=0, h=t. This is universal for all allowed a,b,u,l, not a measured coincidence from small stocks.

## 2. Count every boundary triangle, distinguish T* from T

Add conceptual polygon boundary cycle along old labels (not a comparison). Use actual convex clipped rectangle (NE/SW uncut corresponding m=p=0, but polygon boundary closes via diagonals joining first top/left and last top/right etc). All faces of combined macro graph are ordinary unit lattice quadrilaterals or boundary half-unit triangles. Proof from grid lines and four diagonal cuts of integer offsets: each conceptual boundary edge either joins adjacent old terminals along one straight horizontal/vertical side, whose interior strip to adjacent grid sites forms a quadrilateral, or along one unit diagonal corner segment, whose two old endpoints share exactly one adjacent paid cell forming triangle; all other bounded faces unit grid cells. Old coordinates include each diagonal endpoint on side and each replaced diagonal grid point, so no boundary segment skips an integer lattice crossing; no pentagon or bigger face.

NW diagonal old sequence from L_{u+1}=(u+1,0) through u shared sources (u,1),…,(1,u) to T_{u+1}=(0,u+1). There are u+1 consecutive diagonal segments, each adjacent to one paid cell at coordinatewise maximum of endpoints (sum u+2). Each triangle has two same-sign old corners and one SAME-sign hidden corner, because both old source edges attach to the same input pole of that adjacent macro. Thus u+1 ordinary triangles (s(f)=3), even u=0 gives one triangle between L_1,T_1.

SE diagonal analogously l+1 triangles between old sink slots (role B), both incident comparisons attach one output pole, hidden same-sign, s=3. NE uncut diagonal joins T_b and R_1 with adjacent paid site (1,b); one input and one output incidence, hidden switches, thus one SPECIAL triangle (s=2, adjacent same corners are old endpoints). SW uncut diagonal joins L_a,B_1, likewise one SPECIAL triangle. These four corner strips disjoint under u,l≤min−1, n≥4, even if long NW/SE clipping.

Consequently:
   ALL boundary triangles T = (u+1)+(l+1)+2 = u+l+4.
   SPECIAL boundary triangles of signed 60°/120° metric T* = 2.
   All remaining bounded faces quadrilaterals.
In the 60°/120° triangular refinement there are no polygon centres c=0 (faces k3/4 only); ordinary triangles unit equilateral, ordinary quads unit rhombus split along appropriate short diagonal; only two special triangles need one extra boundary dummy each, completed rhombus. All original paid sites degree≥6 in refined triangulation, exactly h interior vertices (no auxiliary interior centres), boundary N=n+2. Thus ABH bound applies to h exactly, not just leading estimate:

       h ≤ floor(N²/12−N/2+1)
         = floor(n²/12−n/6+1/3).

Here we use same safe +1 form of Angel–Benjamini–Horesh triangular disk bound as prior metric packet. The square-track refinement has M=n+(u+l+4) instead and is not leading-tight when u+l=Θ(n). This explains why the 1/12 subfamily does not contradict earlier 1/16 subclass theorem.

## 3. Exact algebraic deficit for all sizes

Set x=u+l, d=a−b, y=u−l, s=a+b=(n+x)/2. Then

  ab=(s²−d²)/4,
  [u(u+1)+l(l+1)]/2=(x²+y²)/4+x/2.

Complete square in x:

 q = n²/12−n/6+1/3
       − (3/16)(x−(n−4)/3)² − (d²+y²)/4.

This exact identity quantifies the deviation from the triangular disk bound for arbitrary rectangular proportions and clip sizes. It is a new direct relation between forced coordinatewise comparison price and discrete isoperim extremality. Continuous equality would require d=y=0, x=(n−4)/3; integer constraints yield exact floor.

For every n≥12 write n=6M+r (M≥2,0≤r≤5). Choose:

r     a       b       u       l       deficit from unfloored bound
0     2M−1    2M      M−1     M−1     1/3
1     2M      2M      M−1     M       1/4
2     2M      2M      M−1     M−1     1/3
3     2M      2M+1    M−1     M       7/12
4     2M+1    2M+1    M       M       0
5     2M+1    2M+1    M−1     M       7/12

Every choice a,b≥3, u,l≤min(a,b)−1, satisfies old count n and exact two-corner theorem. Substitute into square identity to get displayed deficit; it is exactly fractional part of n²/12−n/6+1/3 in each residue class. Hence integer exact price q=floor(n²/12−n/6+1/3) achieves ABH interior-vertex cap for every n≥12. In particular sharp leading1/12 attained within subclass admitting reduced T*=o(n) for signed triangular metric. Finite exact statement here is saturation of interior count/price in this family (with no extra S/e0/c). For arbitrary reduced graph T*=2 may have S,e0 other nonzero cost, so do not claim exact same finite price cap for all such H. General leading bound1/12 with T*=o(n) survives because S,e0=O(n).

## 4. Native verification beyond six residue examples

66 actual full double-clip physical stocks: every n=12,…,72 and n=78,90,96,108,120. Coordinates choose exact table, actual physical rotations from clipped-grid theorem, all old reach/forbidden/self checked, all crossing and pair-disjoint threshold controls inherited. Independent on-site BFS bank checks for every active source/sink to/from hidden and distinct strict predecessor/suffix growth; every real directed arc coordinate sum increment exactly1. Total1,025,421 strict bank/redundancy controls. All 66 paid counts exact triangular cap, 3,054 old labels,14,155 actual paid pairs; largest n120, price1,180. Native auxiliary metric/refinement replays true macro faces: T*=2,c=0,S=e0=0,T=u+l+4 in every stock, all other faces quadrilaterals. Explicit triangulation31,364 triangles and square64,764 cells,127,228 polygon corner checks. Every signed metric, real simple disk, ABH interior cap, square-track checks exact/computational as in prior proof. Native data contains residue table sample and large sizes, scripts reproduce full.

References: Angel–Benjamini–Horesh Theorem 2, [An isoperimetric inequality for planar triangulations](https://arxiv.org/abs/1604.05863); prior B5 signed metric packet establishes refined hypotheses. Prior clipped-grid theorem gives actual lower, not merely large hard geometric disk. This addendum's contribution is exact parameter face count, algebraic deficit and complete all-n saturation table.

Scope fixed circular B5 only, no B2/NP/Q2/Q7.