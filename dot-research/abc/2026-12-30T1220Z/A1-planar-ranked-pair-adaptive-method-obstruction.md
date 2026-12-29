# A1 method obstruction: ranking by smallest feasible distance fails even after the first exact probe

The companion \`A1-separated-planar-mixed-three-winner-threshold.md\` proved the full sharp mixed threshold if the actual possible-winner inventory has at most three stations. It additionally showed that taking the two sites of smallest feasible minimum distance excludes outside-projection bad mirror pairs below the threshold. This note shows why that rank rule cannot resolve interior-projection obstructions, even if the minima are recomputed after the first exact call.

For **every positive additive noise bound** \(d>0\) (with \(h=1,\epsilon=0\)), we give a rational three-station geometry with a known convex covered query region and a single legal noisy transcript, with all three stations actually possible unique winners. Let \(m_X\) denote the infimum feasible true distance at station \(X\). The policy that first reads the station with smallest \(m_X\), then recomputes the minimum feasible distances over the remaining compatible actual positions and reads the second station with smallest conditional minimum, cannot distinguish two queries with different unique winners. Strict ranks make this independent of tie breaking. The nonadaptive two-smallest ranking fails on the same bank. The claim is about those particular probe selection rules, **not** a three-exact-call lower bound for all adaptive procedures at small noise.

## 1. Exact parametric bank

Put \(r=3/4\), with \(A=(-r,0)\), \(B=(r,0)\), \(C=(0,r)\). All separations are at least one: \(AB=2r\), \(AC=BC=\sqrt2r>1\). Let \(t>0\) be rational with \(t\le1/20\), and write
\[
D=1+t^2,\quad E=1-2t-t^2,\quad s=rD/E-rt^3,\quad
c=(1-t^2)/D,\quad v=2t/D.
\]
Then \(c^2+v^2=1\), \(E>0\), and \(r<s<2r\). Use four query points
\[
q=(-r+sc,sv)=(x,y),\quad q'=(x,-y),\quad
q_B=(s-r,0),\quad q_A=(-(s-r)-rt,0).
\tag{1}
\]
All coordinates are rational. Here \(y-x=rt^3E/D>0\) and
\(x=r(2t/E-t^3(1-t^2)/D)>0\). In particular \(0<x<y\). The distances of \(q,q'\) to \(A\) both equal \(s\), and their distances to \(B\) coincide, because they are exact mirror partners across \(AB\). The first \(A\) distance of \(q_B\) is also \(s\).

The query \(q\) strictly prefers \(C\) to \(B\) because
\[
 |q-B|^2-|q-C|^2=2r(y-x)>0.
\]
It strictly prefers \(C\) to \(A\) because the difference of squared distances is \(2r(s(c+v)-r)>0\) (here \(s>r\) and \(c+v>1\)). Thus the unique winner is \(C\). At \(q'\), \(B\) strictly beats \(A\) because \(x>0\), and also beats \(C\) because the difference is \(2r(x+y)>0\). At \(q_A,q_B\), the unique winners are respectively \(A,B\) by their positions on the left and right portions of the segment \(AB\).

Put \(R=|q-C|\). Since \(0<x<y<r\), we have \(R<r\), because \(R^2=x^2+(y-r)^2<2y^2-2ry+r^2<r^2\). But \(R\) exceeds the distance from \(q_B\) to \(B\):
\[
\begin{aligned}
 R^2-(2r-s)^2
 &=|q-B|^2-(2r-s)^2-2r(y-x)\\
 &=4rs(1-c)-2r^2t^3E/D\\
 &=\frac{2rt^2}{D}(4s-rtE)>0.
\end{aligned}
\tag{2}
\]
This strict inequality is the quantitative feature needed for the conditional ranking.

The exact sitewise minimum distances across the four points (1) are
\[
   \underline m_A=2r-s-rt,\qquad
   \underline m_B=2r-s,\qquad
   \underline m_C=R.
\tag{3}
\]
They are attained respectively by \(q_A,q_B,q\), and strictly ordered
\(\underline m_A<\underline m_B<\underline m_C\). The first equality follows because \(q,q',q_B\) are all at distance \(s>r\) from \(A\). For \(B\), among all points of the circle of radius \(s\) about \(A\), its closest point is \(q_B\), whose distance is \(2r-s\); \(q_A\) is farther away. For \(C\), the reflected query \(q'\) is farther than \(q\), and \(q_A,q_B\) are on the horizontal axis, with \(C\)-distance at least \(r>R\).

## 2. Actual coverage and common noisy reports

At \(t\le1/20\), \(s/r\le(1+1/400)/(1-1/10-1/400)<9/8\). Then \(y\le2st\le(9/4)rt\), so \(|q|,|q'|\le2y\le(9/2)rt\). Also \(s-r< (5/2)rt\) by the explicit formula \(s-r=r(2t+2t^2)/E-rt^3\), so \(|q_B|<(5/2)rt\) and \(|q_A|<(7/2)rt\). In particular \(x+y<r\); \(q\) is in triangle \(ABC\), as are the two segment points. Take the true query region to be the convex hull of \(A,B,C,q'\). It is the union of triangles \(ABC\) and \(ABq'\) (their third vertices are on opposite sides of the line, and the crossing segment between those vertices meets the relative interior of \(AB\)). The entire region is covered by unit balls about \(A,B,C\): every point \(p\) of \(ABC\) has nearest distance at most \(r\), since with any barycentric coefficients \(\lambda_i\) for it one has
\(\sum_i\lambda_i|p-P_i|^2=r^2-|p|^2\le r^2\). Every point of \(ABq'\) has horizontal coordinate between \(-r,r\) and vertical coordinate between \(-y,0\), hence distance to the nearer of \(A,B\) at most \(\sqrt{r^2+y^2}<1\).

All four actual queries tend to the origin as \(t\downarrow0\). More explicitly their mutual diameter is at most \(9rt\), so by distance Lipschitzness the range of their distances to each fixed station is at most \(9rt\). Choose any rational \(0<t<\min(1/20,2d/(9r))\). Use report
\[
                 \widehat r_X=\underline m_X+d
\tag{4}
\]
at every station \(X\), repeating it for every noisy reread. The actual distance to \(X\) at every one of the four queries lies in \([\underline m_X,\underline m_X+2d]\); thus (4) is legal at every station for every query. Moreover, for **any** query compatible with the transcript (even outside the declared covered region), the report's lower annulus bound is exactly \(\underline m_X\). The listed four queries are in the actual region and attain the minima (3). Therefore the actual feasible minima are exactly these values, not just sample-based proxies.

## 3. Failure persists under conditional recomputation

By (3) the global smallest-feasible-distance rule strictly selects \(A\) first. Choose either \(q\) or \(q'\) as the hidden query. The first exact distance is \(s\) in both cases. The remaining feasible set still contains \(q,q'\) and \(q_B\); in particular \(B\) and \(C\) are still possible unique winning labels. Their conditional minimum distances **remain** \(\underline m_B,\underline m_C\), respectively, attained at \(q_B\) and \(q\), both on the exact first circle. Lower annulus bounds forbid any smaller values. The conditional ranking therefore strictly chooses \(B\). But \(q,q'\) have the same two exact values at \(A,B\) and different unique winners \(C,B\), an indistinguishability obstruction for this algorithm. The two-smallest fixed-pair policy fails for the identical reason.

This does not contradict the at-most-three-winner upper theorem: the triangle is nonobtuse, and the shortest pairs \(AC\) and \(BC\) are safe below the mixed threshold; the ranking selected the longer side \(AB\). Moreover that theorem excludes all outside-projection bad winners for the ranked pair, and this example indeed places \(C\)'s projection strictly within \(AB\). The result warns that neither a global distance-minimum ranking nor its natural adaptive one-step version is by itself sufficient for general planar threshold closure.

## 4. Exact controls

The standalone replay verifies 96 rational parameter banks \(t=i/10^k\) for \(2\le k\le33,\ i=1,2,3\), with explicit additive bound \(d=5rt\) tending to zero. Exact BigInt rational comparisons certify all squared separations, 384 strict covered nearest labels, 288 literal first/mirror distance equalities, the strict ranked minima, the conditional minimum, and 288 exact common-report interval inequalities. The actual reports can involve square roots of these exact squared minima; this is permitted as a real-valued oracle. No numerical or approximate ranking is needed.

Run: node A1-planar-ranked-pair-adaptive-method-obstruction-replay.js.
