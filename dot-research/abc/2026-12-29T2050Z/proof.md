# C1/C3: uniform radial inner-depth profile for actual free-3D balls

Main Chapter 10 `10-proxies.tex` proves a radial approximation bound for a given inner shrink \(\delta\) and hit fraction \(a\), namely \(O((R/a)\ln(1/\delta))\) (and its exterior expansion variant). Here we use the very same auxiliary grid family in a **single** weighted-threshold/repair argument over all shrink levels. This obtains a uniform distributional statement about the relative depths of actual hits for all ball witnesses of a difficult trace. It is a free-three-dimensional result, with no coordinate-height, surface, separation-tree or precision assumption. The general C1 simultaneous full-log question is not resolved.

## 1. Uniform inner radial profile theorem

Let \(P\) consist of \(N\) labeled points of \(\mathbb R^3\); distinct sites are sufficient and the mask argument also allows repeated labels. A ball radius is assumed positive when its trace is nonempty. For an open ball \(B\) write \(S(B)=P\cap B\) and \(n=|S(B)|\). For integers \(h\ge h_0=6\) set
\[
                         \delta_h=128\cdot 3^{-h}.
\]
Thus \(0<\delta_h\le1/2\) and the shrink radii increase to the original radius. Define the inner radial profile
\[
            \Lambda_{\rm in}(B)
                 =\sup_{h\ge h_0}\frac{|P\cap (1-\delta_h)B|}{h+1},
                                                        \tag{1}
\]
where scaling is concentric. This supremum is attained whenever it is positive, since the numerator is at most \(N\) and the denominator increases unboundedly.

For a fixed \(0<\eta\le1\), let \(\mathcal I_\eta(r)\) consist of original traces of depth at least \(r\) for which **some** actual ball witness satisfies \(\Lambda_{\rm in}(B)\ge\eta |S(B)|\). Then
\[
                    \boxed{\tau(\mathcal I_\eta(r),P)
                                      =O((N/r)/\eta).}    \tag{2}
\]
The constant is absolute in three dimensions. In particular the shrink level is allowed to vary arbitrarily across queries, and no extra \(\log(1/\eta)\) is incurred by dividing levels into ranges and paying separate nets. For \(\eta r<1\), buying all labels already obeys (2), so assume the absolute profile threshold \(u=\eta r\) is at least one in what follows.

### Actual inner/outer auxiliary masks, with precision-independent hereditary count

We recall the explicitly geometric grid construction underlying main `10-proxies.tex`. Use the eight nested ternary grids, with each coordinate's shift either zero or half of the side length at every level. They are nested since the branching base is odd. At a chosen integer level let parent side \(\ell\) satisfy
\[
                                8R_B\le\ell<24R_B
\]
for the ball radius \(R_B\). At every coordinate, the projection of the concentric outer ball \((1+\delta_h)B\) has length at most \(3R_B<\ell/2\), so at least one of the two shifts places it in a single parent interval. Choose those three shifts to enclose it in one parent cube. Subdivide this fixed parent into descendants \(h\) levels below. Every label in one such cell is within \(\delta_h R_B/4\) of its cell center, since the descendant side is at most \(24R_B3^{-h}\).

Let \(\mathcal T_h\) be the family of all unions of these depth-\(h\) descendants of a parent, among the eight grids, selected by ball tests on their cell centers. For our queried ball take the proxy sets \(T_-,T_+\) by testing the centers at radii \((1-\delta_h/2)R_B\) and \((1+\delta_h/2)R_B\), respectively. The cell-center distance bound gives the strict true containment sandwiches
\[
              (1-\delta_h)B\cap P\subseteq T_-
                    \subseteq S(B)\subseteq T_+
                    \subseteq (1+\delta_h)B\cap P.       \tag{3}
\]
All auxiliary traces are on the original labels; the parent and every depth-\(h\) subcell are actual geometric cells. Nothing is inferred from a proxy crossing an unaccounted coordinate cutoff.

On any restriction to \(m\) labels, the number of distinct masks of \(\mathcal T_h\) is
\[
                             O(m\,e^{C h}).              \tag{4}
\]
As in main, a parent mask that is nonempty and not the entire set of labels in that parent requires branching of the occupied ternary hierarchy within the following \(h\) levels: two labels in the parent with different mask statuses must lie in different descendant cells. There are at most \(m-1\) occupied branching nodes per grid, even when the original number of empty numeric levels is unbounded. Each such branching node has at most \(h\) ancestors within these levels. A parent has \(3^{3h}\) descendant centers; the fixed VC growth bound for balls on those centers yields only \(e^{O(h)}\) masks. Whole-parent sets are laminar with at most \(2m-1\) distinct nonempty sets per grid. Combining the finite grids and absorbing \(h\) proves (4). Thus the auxiliary VC dimension \(v_h=O(h+1)\), by comparing (4) with \(2^m\) on a shattered restriction. No coordinate gap or numeric depth count appears here.

### One sample and repair over all inner scales

For each integer \(h\ge h_0\), consider all inner proxies \(T_-\) in (3) that have at least \(u(h+1)\) labels. Group these by absolute size bands \(k\le |T_-|<2k\), taking integer \(k\)'s by doubling from \(\lceil u(h+1)\rceil\). If the smallest depth exceeds \(N\), there is no such band; hence only finitely many \(h\)'s need be considered, independent of actual coordinates.

In each band take a maximal list of representatives among these \(T_-\)'s having pairwise symmetric difference greater than \(k/2\). The direct packing argument of main's proxy theorem, applied to (4) and VC dimension \(v_h\), gives
\[
             M_{h,k}=O\!\left((N/k)(h+1)e^{C'h}\right)   \tag{5}
\]
representatives. Indeed a restriction to at most \(\min(N,O(v_hN/k))\) labels preserves a fixed fraction of these separated traces as distinct; its total auxiliary trace count (4) bounds their number by (5). Here even the total trace count is linear, so a separate shallow-size power in the restriction is not needed. This is exactly the main direct packing calculation with \(A_h=e^{O(h)}\); it uses the growing \(v_h\) explicitly.

For any original ball in this \(h,k\) class, maximality gives a representative \(T_0\) with \(|T_-\triangle T_0|\le k/2\). Because \(T_-\subseteq S(B)\), it follows that \(|S(B)\cap T_0|\ge k/2\). Since \(|T_0|<2k\), a \(1/4\)-net for **original ball ranges** restricted to \(T_0\) protects this entire class of neighbors. The original ball VC dimension is fixed; the growing \(v_h\) only entered (5).

Draw one global sample of \(\lceil C_2 N/u\rceil\) independent uniform labels from \(P\) (buy the whole stock if this many already exceed \(N\)). The expected number falling in a representative of size at least \(k\) is at least \(C_2 k/u\). Conditional on the draw count there they are iid uniform among its labels, so a standard fixed-relative-threshold VC random-net estimate and binomial tail give \(C_3\exp(-c C_2 k/u)\) probability that the sample inside it fails to be the needed local net. Repair any failed representative by a constant-size local ball net.

The expected number of repairs, summed jointly over every \(h\) and depth band, is
\[
 \begin{aligned}
 &O\left(\sum_{h\ge h_0}\sum_{\substack{k\ge u(h+1)\\
                                     \text{doubling depth bands}}}
              (N/k)(h+1)e^{C'h}\,e^{-c C_2 k/u}\right)\\
 &\hspace{20mm}\le O(N/u)\sum_{h\ge h_0}
                                     e^{-(c'C_2-C')(h+1)}
                     =O(N/u)
 \end{aligned}
\]
for sufficiently large \(C_2\). In the second line the geometric sum of \(1/k\) is \(O(1/[u(h+1)])\) and the first-band probability is already exponentially small in \(h+1\). A realization of this one sample plus its repairs thus has total \(O(N/u)\) labels and hits every qualifying original trace. Indeed a witness of (1) at relative threshold \(\eta\) has some \(h\) with inner trace at least \(u(h+1)\), so its contained proxy is covered by the corresponding representative. This proves (2) with no prior choice of a particular shrink level.

## 2. A simultaneous radial necessary condition at every expensive free-3D threshold

For a fixed integer \(D\ge h_0\), combine (2) at \(\eta=D^{-1}\) with the exterior proxy corollary of main at the **single** scale \(\delta_D\), outer ratio cap \(2^D\), and \(a=1\). That exterior family consists of traces with some witness satisfying
\[
                       |(1+\delta_D)B\cap P|\le 2^D\,|S(B)|.
\]
Its net cost in main is \(O(R\ln(2\cdot2^D/\delta_D))=O(RD)\). Monotonicity makes this one outer check a uniform condition for all coarser expansions: there is no need to pay separate scales for the outside part.

The union of these two easy trace families thus has a net of \(O(RD)\). Suppose a free three-dimensional stock actually has
\(\tau_r(P)\ge c R\ln R\) at a given threshold, and \(D=o(\ln R)\) along the considered growth regime. The remaining original trace family must itself have net cost at least
\[
                              c R\ln R-O(RD).
\]
Every remaining trace has, for **every** physical ball witness of that trace, the simultaneous profile restrictions
\[
 \begin{split}
   \frac{|(1-\delta_h)B\cap P|}{|S(B)|}
                                 &< (h+1)/D
                                    &&\text{for all }h\ge h_0,\\
   \frac{|(1+\delta_h)B\cap P|}{|S(B)|}
                                 &>2^D
                                    &&\text{for }h_0\le h\le D .
 \end{split}                                             \tag{6}
\]
The first follows since the trace is outside \(\mathcal I_{1/D}\). The second follows from failure at \(h=D\) and outer-radius monotonicity toward smaller \(h\). These constraints on all witnesses are stronger than choosing a predesignated witness or one fixed inner proportion/shrink pair. They involve actual interior/outside data counts, not distances in an approximate model.

If the hypothesized full-log lower bound holds throughout a polynomial window \([N^\alpha,N^\beta]\), with constants \(0<\alpha<\beta<1\), choose \(D=\lfloor(\ln(2N))^{1-\epsilon}\rfloor\) for any fixed \(0<\epsilon<1\), with the harmless lower clamp \(h_0\). Since \(\ln R\ge(1-\beta)\ln N\), at **every** threshold of that window the easy cost is \(o(R\ln R)\). Thus the hard residual family for every threshold retains essentially the original required price and obeys (6). This is a per-threshold removal result, not a statement only about most harmonic scales. It does not assert that any traces meeting (6) are necessarily hard, or that a stock achieving the full-price window exists.

A depth-distribution version is convenient. For an actual hit \(x\in B\), let \(d(x)=R_B-\|x-c\|>0\) denote its strict inward radial depth and define
\[
                     Z(x)=1+\ln(R_B/d(x))\ge1.
\]
In a residual ball (6), choose the first \(h\) for which \(\delta_h<\exp(1-t)\), replacing by \(h_0\) when already smaller. Its \(h+1\) is \(O(1+t)\), and all hits with \(Z(x)\le t\) belong to that inner ball. Hence for every \(t\ge1\)
\[
            \frac{\#\{x\in S(B): Z(x)\le t\}}{|S(B)|}
                                      \le\min(1,Ct/D).   \tag{7}
\]
In particular an arbitrary fixed quantile of significant hit mass lies in a relative shell of exponential thickness \(\exp(-\Omega(D))\). For a more precise moment statement, for each fixed \(p>0\) the layer-cake formula gives
\[
 \mathbb E_{x\in S(B)} Z(x)^{-p}
      =p\int_1^\infty t^{-p-1}\Pr(Z\le t)\,dt
      \le C_p\begin{cases}
                  D^{-1},&p>1,\\
                  (1+\ln D)/D,&p=1,\\
                  D^{-p},&0<p<1.
                \end{cases}                             \tag{8}
\]
The integral estimate splits at \(t=D\); all hits are strict interior labels, so \(Z\) is well defined. Equations (6)--(8) are new simultaneous profile/distribution forms of the radial necessary condition, entirely precision-free on arbitrary physical 3D stocks. They complement rather than replace the separate plane-separator and independent-motion rank restrictions of main. In particular they do not show that the residual far/near three-dimensional geometry is impossible.

## 3. Exact multi-scale radial proxy controls

The accompanying replay builds 92 rational labels from spherical stereographic directions, varying concentric radial factors \(1\pm3^{-k}\), ordinary interior labels and far labels. It evaluates 24 actual rational balls of different centers and radii, with shrink levels \(h=6,7,9,13,20,30,45\). All parent grid shifts, nested subcell indices, centers and squared-distance signs are exact rational operations; large numeric gaps do not cause explicit enumeration of empty descendant cells.

There are 168 independently checked inner/outer actual sandwiches, 14,231 occupied-label subcell-center slack checks, 336 partial-nonempty parent branch charges, and a direct occupied-tree bound on the distinct branching nodes for each selected grid. It separately checks monotonicity of 144 inner/outer profile steps. The pooled inner representative replay uses one absolute profile threshold \(u=1\), all tested levels and the appropriate varying depth bands. The 116 qualifying original trace/level classes use 39 maximal symmetric-difference representatives, with 77 explicit representative coverage comparisons; all 116 actual original traces have at least the required half-band overlap with one selected representative. These finite controls verify the nested physical masks and the pooled actual-trace coverage property. The hereditary mask count, packing and probability/repair estimate in Section 1 prove the uniform all-scale bound; the replay does not purport to estimate it from finite geometry.
