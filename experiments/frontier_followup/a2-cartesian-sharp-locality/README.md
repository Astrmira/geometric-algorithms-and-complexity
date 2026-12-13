# A2: sharp-scale locality for arbitrary weighted Cartesian gap ratio

Let the input be a full planar Cartesian product of two finite, ordered rational coordinate menus. Every undirected edge is available with arbitrary nonnegative rational cost. A demand \((s,t)\) is satisfied if some purchased edge from \(s\) leads to a strictly closer site to \(t\). Write \(h,H\) for the smallest and largest consecutive gaps across nontrivial axes and \(\Gamma=H/h\).

**Exact locality for every ratio.** It suffices to keep demands with
\[
 \|t-s\|_\infty\le R=H^2/h+2H .
\]
Then all physical candidate edges that can pay retained demands have length \(<2\sqrt2 R\). This removes the range \(\Gamma<3\) limitation in [the earlier rectangular locality theorem](../a2-cartesian-weighted-locality/README.md). Its exact active-mask sweep applies verbatim with grid-index span \(L=\lceil3R/h\rceil=O(\Gamma^2+\Gamma)\), time \(2^{O(w L^3)}\operatorname{poly}(n,\mathrm{bits})\), \(w=\min(|X|,|Y|)\). In particular fixed ratio and fixed thinner dimension are polynomial regardless of coordinate range or cost bit length. This is not an assertion of polynomial time for unbounded ratio and width.

**Sharp leading scale.** For every integer \(H\ge5\) there is a true Cartesian instance with smallest gap 1, maximum gap \(H\), in which keeping *all* demands at any radius strictly below \(H^2-2H\) gives weighted optimum 0 while the actual optimum is 1. The upper cutoff's leading constant 1 therefore cannot be decreased as the gap ratio becomes large. This is a geometric radius lower bound for the exact truncation model, not a lower bound on index span, all possible compressions, or computational complexity.

## 1. A genuine corner payer cannot be arbitrarily parallel to the bad diagonal

Reflect around the source so a quadrant target has offset \((X,Y)>0\), and let \((a,b)\) be its genuine nearest corner with positive consecutive gaps \(a,b\in[h,H]\). Axial targets themselves reduce directly to the corresponding nearest axis. An edge paying the horizontal axial target \((a,0)\) has correctly signed first displacement and \(|\delta_y|<\delta_x\), since \(\|\delta\|^2<2a\delta_x\le2\delta_x^2\). Therefore if \(X-Y\ge a\) the horizontal axial demand dominates \((X,Y)\), and similarly for \(Y-X\ge b\). In the only remaining case \(X-Y<a\), \(Y-X<b\) and hence \(|X-Y|<H\). If the target exceeds the displayed cutoff then **both** \(X,Y>H+H^2/h\).

An edge paying the corner with both components nonnegative also pays such a target by componentwise dominance. The both-nonpositive case is impossible. For a mixed displacement \(\delta=(-r,s)\) with \(r,s>0\), Cartesian geometry gives \(s\ge b\). Put \(\eta=r/s\). Its strict corner condition says
\[
 2sb-2ra>s^2+r^2,\qquad
 b(1-\eta^2)>2a\eta .
\]
The second inequality follows by dividing the first by \(s\) and using \(s\ge b\). In particular \(\eta<1\) and
\[
 \frac{s}{s-r}=1+\frac{\eta}{1-\eta}<1+\frac{b}{a},
\]
because \(2a\eta<b(1-\eta)(1+\eta)\le2b(1-\eta)\). The target dot product is
\[
 \delta\cdot(X,Y)=(s-r)Y-r(X-Y)
 \ \ge\ (s-r)Y-ra
 \ \ge\ sb-ra>\|\delta\|^2/2
\]
whenever \(Y\ge b+b^2/a\). The mirrored mixed case uses \(X\ge a+a^2/b\). Both thresholds are at most \(H+H^2/h\). Thus *every* edge paying the true corner also pays the far target, rather than merely some possible edge paying it. Keeping the corner and relevant axis demands preserves the acceptance set for all edge prices, with no numerical near-tie tolerance. The final physical edge crop follows from the strict triangle bound in the earlier sweep proof.

One useful nonuniform variant is the local rectangle of potential unresolved targets: if no axial dominance holds, any particular corner-paying mixed-sign edge already suffices once its relevant coordinate exceeds \(b+b^2/a\) or \(a+a^2/b\), respectively. The proof only uses the actual two desired gaps, not the two opposite gaps or a global quasi-uniformity inequality.

## 2. Native sharp leading-constant family

Fix integer \(H\ge5\) and set
\[
 a=1+1/H,\quad N=H-2,\quad T=NH=H^2-2H,\quad
 q=a-1/T,\quad r=H-a.
\]
Take
\[
 X=\{-r,-1,0\}\cup\{a+jH:0\le j<N\}\cup\{T\},\qquad
 Y=\{-q,0,H,2H,\ldots,NH\}.
\]
Every point is real in the Cartesian product. The minimum gap is exactly 1, attained from −1 to 0, and the maximum exactly \(H\); \(q>1\) and the two short end gaps also exceed 1. At \(s=(0,0)\), the only free spokes are to
\((a,-q),(-r,H),(-1,0),(0,-q)\).
All edges not incident to \(s\) are free; all other spokes cost 1.

All negative-x or negative-y targets are paid by the respective free straight edge. The two positive axial demands are paid by their respective free diagonal edges. For every old positive column \(a+jH\) and a positive y level the difference \(Y-X\) is either at most \(-a\) or at least \(H-a\). In the former case \((a,-q)\) pays because its dot product is at least \(a^2+(a-q)Y\), and \(q<a\); in the latter \((-r,H)\) pays since its dot product is at least \(a^2+H(H-a)\), exceeding its squared-length half by \(a^2/2\). In the last column \(X=T\), every y level below \(T\) still lies in the first case. But for \(t=(T,T)\) the two diagonal dot products are respectively \(1\) and \(aT=H^2-H-2\). They do not exceed thresholds \((a^2+q^2)/2>1\) and \(H^2-H-1+a^2/2\). Both straight negative spokes fail there too.

This is the **only** unpaid order pair: any target and source distinct from \(s\) have their free direct edge. For any other source targeting \(s\), the distinct site \((-1,0)\) is the unique closest noncenter site, so its edge pays; \((-1,0)\) itself has its free spoke. Thus buying the direct omitted \(st\) attains true optimum one and deleting the single distant requirement can lower the optimum to zero. Making all free edges cost 1 and multiplying the nonfree-spoke costs by any large common number makes the ratio unbounded with strictly positive costs. This witness uses every original strict comparison, no missing Cartesian points, and no assumed perturbation. It proves the cutoff's asymptotic leading constant even though its column index spread is only linear in H.

## Replay

Run python -B check.py and compare to RESULTS.json; no dependencies beyond the standard library. It checks the upper implication against every competing candidate for sampled genuine far targets on a large strongly nonuniform rectangle and the full sole-miss lower construction for five H values, including the exact rational distances. No Git or general arbitrary planar claim.
