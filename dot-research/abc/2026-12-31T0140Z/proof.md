# General directional-defect Voronoi certificate for unguarded copies, with exact stronger linear lower bounds

This refines the previous Voronoi solid-angle theorem. Instead of integrating only unedited copies with their unique one-label high optimum, it integrates the *entire actual local selected set* of every copy. The local support cones of those marks partition the sphere separately in each copy. Combining this with exact lower bounds on the directional defect of all valid two-label local selections improves the quantitative copying obstruction for both of the new singleton-nonnesting source families.

## 1. Setup

As before, take the explicit weighted physical source with some heavy original sites \(H\), each of weight \(t\), and singleton others. Its threshold is \(s=at+b\), \(0<b<t\). Every actual copy is sufficiently tiny relative to its fixed distinct outer translation positions; its orientation, positive scale and microcloud arrangement may vary. The original strict local heavy witness balls are independent between copies. This is the ordinary attempted unguarded direct sum, not a guarded construction.

Let \(A\) be any actual global \(s\)-net of cardinality \(T\) on \(B\) such copies. Its local selected marks \(A_i\) in every copy are nonempty because the local heavy witness families are independent. Write \(S_i\) for their occupied source-index mask. Then \(S_i\) is a weighted coarse \(s\)-net by the old strict witness lower transfer. The number \(|S_i|\) is at most the local actual mark count \(|A_i|\), possibly smaller if more than one local mark lies in one cloud.

For a nonempty original-index selection \(S\), define its scalar *heavy directional defect*
\[
       h_S(n)=\#\{p\in H:\ n\cdot p>\max_{s\in S}n\cdot s\},
                      \qquad n\in S^2,\qquad
       D_S=\frac1{2\pi}\int_{S^2}h_S(n)\,d\omega .                 \tag{1}
\]
This is a real geometric support count over source centers, not a trace-count heuristic. If \(S\) is a weighted \(s\)-net, then \(h_S(n)\le a\) for every direction: if at least \(a+1\) heavy source centers lie strictly beyond the support of \(S\), choose a strict halfspace between their minimum score and that support, then approximate it by a sufficiently large actual ball on the finite source data. Its weight exceeds \(at+b\), contradicting the net. Rotation does not change \(D_S\).

## 2. General angular-defect inequality

**Theorem.** For fixed source, fixed \(B,t\), fixed distinct outer positions and sufficiently small relative copy and clone scales, every actual selected global \(s\)-net satisfies
\[
                             \boxed{\displaystyle
                       \sum_{i=1}^B D_{S_i}\le a(T+1).}           \tag{2}
\]
This holds without outer general position and for arbitrary selected labels and arbitrary local rotations. It properly accounts for copies with several marks whose same-copy Voronoi faces may be at tiny radii; we do not use those faces to predict heavy-cloud hits.

### 2.1 Only rays in the *actual local normal cones* need be used

For each actual mark \(v\in A_i\) let \(K^{\rm local}_v\subset S^2\) be the normal cone where it maximizes \(n\cdot v\) among all actual marks of that same copy. For almost every direction the maximizing local mark is unique, since the marks are distinct. These local cones partition the sphere separately within each copy, independently of the local mark count.

For \(n\in K^{\rm local}_v\), the ray \(v+r n\), \(r\ge0\), cannot hit a same-copy Voronoi face: for any other mark \(y\in A_i\), \(n\cdot(y-v)\le0\), hence \(2r\,n\cdot(y-v)\le\|y-v\|^2\) for every \(r\). If the ray leaves the *global* Voronoi cell of \(v\) at a finite facet, the other incident mark is in a different copy, and the radius of the empty ball on that face is at least a fixed constant times the minimum outer separation.

For small \(\eta>0\), use the robust source count
\[
 h_S^\eta(n)=\#\{p\in H:\ n\cdot p>\max_{s\in S}n\cdot s+\eta\}.
\]
The loss in its integral relative to \(h_S\) is \(O(\eta)\) uniformly over all source masks and rotations: for a heavy site not itself selected, a positive sign that fails the robust inequality lies in one of the finitely many spherical bands \(0<n\cdot(p-s)\le\eta\), each of area \(O(\eta/\|p-s\|)\). All nonzero source differences have a fixed positive length lower bound. A heavy site itself selected contributes nothing to either count.

At an outer-face empty ball incident to \(v\) as above, set \(n=(c-v)/r\). If a heavy original center is counted by \(h_{S_i}^\eta(U_i^{-1}n)\), where \(U_i\) is the rotation of its copy, then its entire \(t\)-point actual cloud is inside the ball once the relative copy and clone scales are sufficiently small compared with \(\eta\). This follows by the same exact power expansion used in the previous theorem:
\[
 r^2-\|v+\sigma_i U_i(p-s+e)-c\|^2
      =2r\sigma_i n\cdot U_i(p-s+e)
                           -\sigma_i^2\|p-s+e\|^2 .
\]
The actual mark projects to some \(s\in S_i\), and the support margin exceeds \(\eta\) against **every** source index in \(S_i\), hence this particular \(s\). Clone displacement errors \(e\) are uniformly tiny and radius \(r\) is bounded below by the outer separation. This ensures strict positive squared power for every label of that heavy cloud. All global selected marks are missed by the open empty ball. This argument works uniformly in their particular actual positions within the small clouds.

### 2.2 Integrate over the outer shared facets

Use the actual selected-mark Voronoi diagram and the solid-angle identities of the preceding proof. Its global recession cones have total solid angle \(4\pi\); each shared facet has equal infinitesimal solid-angle measure from either incident mark, and the sum of those shared-face measures, counted once, is \(2\pi(T-1)\).

Partition the sphere separately into local normal cones for each copy as in §2.1. On each local cone integrate its copy's robust defect \(h_{S_i}^\eta(U_i^{-1}n)\). Summed over all local cones in every copy, this is at least \(2\pi\sum_i D_{S_i}-C\eta B\). Global recession directions can remove at most \(4\pi a\), since they are a subset of the actual global recession cones and \(h_{S_i}^\eta\le a\). Every other counted ray reaches an **outer** facet, not a same-copy facet.

For a face incident to marks from different copies, charge the robust defect of each incident copy only in directions belonging to that mark's actual local normal cone; outside that cone its counted contribution is zero. If the two counted contributions summed to at least \(a+1\), §2.1 would imply that the actual empty ball contains entire heavy clouds of at least \((a+1)t>s\) labels. This contradicts the global net. Thus the sum of the two counted defect contributions is at most \(a\). Same-copy faces have no counted contributions. Integrating with the equal shared-facet Jacobian proves
\[
       2\pi\sum_i D_{S_i}-C\eta B-4\pi a
                               \le 2\pi a(T-1).
\]
Therefore
\[
                              \sum_i D_{S_i}\le a(T+1)+C'\eta B.
                                                                    \tag{3}
\]
The scales may be chosen so \(\eta\) is arbitrarily small uniformly over local selections. For fixed source and \(B,t\), there are only finitely many projected masks \(S_i\) and integer values of \(T\). If a sum in (3) strictly exceeds \(a(T+1)\), it exceeds it by a positive gap among these finite values. Taking relative scales sufficiently small over these gaps yields the exact statement (2). For the concrete rational lower bounds below one can instead choose the margin loss smaller than the rational grid spacing and round the integer inequality directly. This avoids any numerical assumption on gaps between exact solid angles.

This is a genuinely more general angular certificate than the earlier bound which counted only unedited singleton copies. It treats every local selected set through its actual support function and charges all outer facets even with an arbitrarily complicated global Voronoi diagram. It is still a necessary condition, not a construction of a globally good net.

## 3. Exact two-label defect lower bounds for the two weighted sources

For one selected source label which is the unique high singleton, \(D_S=H=13\), as already used. For a two-label source selection \(S=\{s_1,s_2\}\), a heavy source point \(p\notin S\) contributes the intersection of the two open hemispheres \(n\cdot(p-s_j)>0\), \(j=1,2\). If \(\theta_p\) is the ordinary angle between \(p-s_1,p-s_2\), its solid angle is \(2(\pi-\theta_p)\). Thus
\[
                          D_S=\sum_{p\in H\setminus S}
                                           (1-\theta_p/\pi).      \tag{4}
\]
This formula also explains why just counting added marks, without their angular quality, can underestimate the copying overhead.

The replay certifies lower bounds in (4) for **all** valid two-original-label weighted high nets of the two established sources. To avoid unverified numerical inverse cosines, use the rational lower bound \(\pi_0=314159/100000<\pi\) and the fixed angular grid \(m/128\), \(0\le m\le128\). For \(1\le m<128\), an exact rational upper bound for \(\cos(m\pi/128)\) is
\[
            C_m=\sum_{\ell=0}^{10}\frac{(-1)^\ell(m\pi_0/128)^{2\ell}}
                                                    {(2\ell)!}.
\]
Cosine is decreasing on \([0,\pi]\), and the even-last-term alternating Taylor sum is an upper bound at the smaller nonnegative argument (the terms decrease from the relevant initial range). Set \(C_0=1\), \(C_{128}=-1\); their strict monotone order is independently checked in rational arithmetic. For integer displacements \(x,y\), decide \(\cos\theta\ge C_m\) by the sign cases on their dot product and \(C_m\), squaring the comparison only with the appropriate order for like signs. This uses integer arithmetic on \((x\cdot y)^2\) and \(\|x\|^2\|y\|^2\). If true, it certifies \(\theta/\pi\le m/128\), hence a lower contribution \((128-m)/128\) in (4). Rounding this way is always a lower bound, never a floating estimate.

Scan every unordered pair of the 24 source indices against all true high-threshold weighted-heavy old masks. For each valid net use the above exact lower contributions. The results are:

| source | valid two-label high nets | exact angle checks | minimum certified \(D_S\) |
|---|---:|---:|---:|
| seed 9 | 116 | 1,367 | \(554/128\) (indices 8,13) |
| seed 12 | 151 | 1,793 | \(648/128\) (indices 3,7) |

These are lower bounds on the minima, not claims that the raw trigonometric minima equal the rational grid values. A local actual selection with two projected indices must be among these valid weighted nets. A two-mark actual selection projecting to just one index instead has the unique singleton index and defect 13, so it is even easier to handle.

## 4. Stronger all-placement cardinality consequence

For either source let \(C_*=13-d_2\) where \(d_2\) is its certified minimum two-label defect, replacing \(C_*\) by \(13/2\) if that would be larger. Then every valid nonempty local source selection satisfies
\[
                              D_S\ge13-C_*(|S|-1).                 \tag{5}
\]
For \(|S|=1\) it is equality by the unique singleton optimum. For \(|S|=2\) this is the above certified bound. For \(|S|\ge3\) the right side is nonpositive since \(C_*\ge13/2\), and \(D_S\ge0\). Since \(|S_i|\le|A_i|\) and \(\sum_i|A_i|=T\), summing (5) and applying (2) with \(a=11\) yields
\[
                          (13+C_*)B-C_*T\le11(T+1).
\]
Consequently the global actual high net on every sufficiently tiny unguarded union satisfies the stronger exact bounds
\[
\boxed{
\begin{array}{ll}
 \text{seed 9:}&
 T\ge\left\lceil(2774B-1408)/2518\right\rceil,\\[2mm]
 \text{seed 12:}&
 T\ge\left\lceil(2680B-1408)/2424\right\rceil .
\end{array}}                                                       \tag{6}
\]
Their leading factors are approximately \(1.1017B\) and \(1.1056B\), respectively, improving the former \(13B/12\) bound which only used unedited-copy contributions. For this rational conclusion one may take scales so the loss in (3) times 128 is less than one, then round the resulting integer linear inequality; no real-angle numerical separation issue arises.

The theorem applies regardless of which local masks are used by a minimizing global net, how the outer points are arranged, or how each source copy is rotated. It supplies a stronger necessary copying penalty and a general directional-defect integral framework for any such local sources. It does not provide an actual matching upper bound for the copied stock, and therefore does not infer a nesting gap in the polynomial-interior window.

## 5. Reproducibility

The exact replay rebuilds all actual old ball traces by integer four-support computations, uses the preceding seed-9/seed-12 weight profiles and their \(t\ge25\) lexicographic high thresholds, enumerates all valid two-label nets, and certifies (4) on the \(1/128\) angular grid using only rational calculations and integer signed-square comparisons. It reports all two-label net masks with their certified integer units, the minima and the coefficients of (6). Across both banks there are 267 valid two-index selections and 3,160 exact angle checks. This extends, rather than reruns, the preceding physical Voronoi and mixed-ball controls; the new ingredient is the complete local normal-cone directional integration and the exact numerical lower certificate for edited copies.

Dependencies: preceding c1_c3_voronoi_solid_angle_copy_overhead and c1_c3_free_weighted_singleton_nonnesting. This is another sharp obstruction to an unguarded transfer proof, not a proof of either general C1/C3 asymptotic objective.
