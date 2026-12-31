# A bare multiscale active-window antichain misses real geometry

**Theorem (deterministic counterexample, not a measure theorem).** Let \(\mathscr W(P)\) consist of the cyclic sum windows of **all pairs** of active three-bin neighborhoods on all dyadic scales, including overlapping neighborhoods and the same neighborhood twice; a block is active if it contains at least three distinct stock points. Permit at each scale any of the three shifts of the dyadic grid by 0, one third, or two thirds of the bin width, and even allow the two blocks in a sum to come from different such shifts. Every window is the actual angular interval sum of their containing neighborhoods (not the Voronoi sum of chosen observations). Let \(\nu_{\rm bare}(P)\) be the maximum number of pairwise disjoint such circular open windows. Then there exist deterministic n-point stocks on a single common circle, with distinct points and real strict affine-general-position pairs, such that
\[
 E(P)\ge c n^{3/2},\qquad
 n+\nu_{\rm bare}(P)=O(n\log n).
\]
The claim is for the sequence \(n=m^2\), \(m\to\infty\), and suffices for disproving any universal deterministic near-equivalence with an \(n^{o(1)}\) factor. It also applies if the bare window family is restricted to birth-active windows or disjoint neighborhood pairs, since this only decreases the packing number. It does not refute an invariant retaining the directional half-gap information of the true allowed Voronoi sums.

## 1. Finite dyadic Sidon anchors and geometric combs

Work with angular coordinates in turns. Fix \(m\ge4\) and take \(r=m\) points per core. Define integer Sidon anchors
\[
 \beta_i=M i+i^2,\quad i=0,\ldots,m-1,\quad M=4m^2.
\]
All unordered pair sums, even allowing a repeated anchor, are different: different index sums cannot be compensated by the smaller difference in squares, and the same index sum together with the same sum of squares determines the unordered pair. Choose the least integer \(K\ge3\) with \(2^K\ge 100(1+\max_i\beta_i)\), and set
\[
 a_i=1/8+2^{-K}\beta_i .
\]
Thus \(K=O(\log m)\); anchors are distinct dyadic grid boundaries at all levels \(k\ge K\) and occupy a short fixed arc. Different doubled core sums are separated by at least \(2^{-K}\) and have no wrapping collision.

Let \(\Delta=2^{-(K+10)}\) and \(\rho=32\). Place the r points of group i at angles
\[
 \theta_{i,\ell}=a_i+t_\ell,\qquad
 t_\ell=\Delta \rho^{-\ell},\quad \ell=1,\ldots,r.
\]
All are genuine distinct circle points, and different groups are well-separated relative to their very small within-group support widths. This is a one-sided geometric comb at every core, with many different depth scales.

## 2. Actual physical lower demands

For \(\ell=2,\ldots,r-1\), both immediate cyclic neighbors of \(\theta_{i,\ell}\) are in its own group, so its open angular Voronoi interval is
\[
 V_{i,\ell}=
 \left(a_i+\frac{t_\ell+t_{\ell+1}}2,\
       a_i+\frac{t_\ell+t_{\ell-1}}2\right).
\]
For each pair of distinct groups i,j and each same interior depth \(\ell\), their two points are nonadjacent. The exact circular ellipse criterion forces the doubled axis angle for selecting this pair into the open interval
\[
 \big(a_i+a_j+t_\ell+t_{\ell+1},\
      a_i+a_j+t_\ell+t_{\ell-1}\big).
 \tag{1}
\]
Across consecutive depths these intervals have exactly touching endpoints, and their interiors are disjoint; positivity of offsets shows all depths distinct in order. Across two different anchor sums they are disjoint since all offsets are within \(2\Delta\ll2^{-K}\). Each is nonempty and corresponds to actual selectable pairs (at any chosen nonround aspect); the round shape selects none of these nonadjacent pairs. Thus each shape selects at most one demand from this collection of pairwise disjoint open intervals. It follows
\[
 E(P)\ge \binom m2(r-2)=\Omega(m^2r).
\]
No asymptotic approximations to circle points or allowed axes are used.

## 3. Fine-scale bare windows all intersect anchor sums

Consider dyadic bin length \(h=2^{-k}\) and any of the specified shifts \(0,1/3,2/3\) times h. Three-bin neighborhoods are contiguous circular arcs of length \(3h\), or the entire circle when there are fewer than three distinct bins. At every fine scale \(k\ge K+3\), \(3h\le(3/8)2^{-K}\), whereas gaps between group supports are larger. Hence every active three-bin neighborhood contains points of just one group.

If it contains at least three distinct comb points of that group, let \(t_{\min}\) and \(t_{\max}\) be minimum and maximum offsets among them. Geometric spacing gives \(t_{\max}\ge\rho^2 t_{\min}\), so fitting them in a block of width \(3h\) implies
\[
 t_{\min}\le 3h/(\rho^2-1)<h/3.
\]
Since the dyadic core \(a_i\) is a grid boundary in the unshifted mesh at this depth, in each of the three shifted meshes its rightward distance to the next bin boundary is respectively \(h,h/3,2h/3\). Thus the comb point at \(a_i+t_{\min}\) lies in the same shifted bin as its core (use the standard half-open convention assigning an unshifted boundary to its right bin). The active neighborhood contains that bin, and hence contains the core or at least its closure, always with strictly positive rightward extension. This is the crucial loss of directional information: regardless of which comb levels caused the activity, the containing block includes the fixed core.

It follows that the sum of any two fine-scale active neighborhoods, even from different shifts or the same group, contains the corresponding anchor sum \(a_i+a_j\) in its closure with positive rightward extension. Only finitely many active scales exist (fixed distinct finite stock). Therefore all such fine windows associated to the same unordered anchor pair have a common positive right-hand segment, even if one insists on open windows and an anchor sum is a boundary point. Any mutually disjoint window family can contain at most one member per anchor pair. Thus at most \(m(m+1)/2\) fine-scale windows can appear in a bare antichain. This argument permits all active windows, not solely birth-active or disjoint blocks.

## 4. Coarse-scale bound

For \(k<K+3\), bin width is at least a fixed multiple of \(2^{-K}\), much larger than each group's support width \(\Delta\). Hence each group meets at most two bins for any allowed shift. Every active block contains an actual sample bin, so at most \(6m\) block centers per shift can be active. The number of sum windows at one scale, even allowing two different shifts, is consequently \(O(m^2)\). The number of such scales is \(O(\log m)\). Thus their total window count, and in particular their contribution to any disjoint packing, is \(O(m^2\log m)\).

Combine the coarse and fine bounds:
\[
 \nu_{\rm bare}(P)\le C m^2\log m,
 \quad E(P)\ge c m^2 r.
\]
With \(r=m,\ n=m^2\) this gives the asserted polynomial separation.

## Scope and consequence

This is a deterministic counterexample to the universal power-law equivalence of shape palette and the maximum disjoint **bare sum-neighborhood window** family, even across all scales and finitely many usual dyadic shifts. It is independent of the earlier fixed nonatomic no-Frostman counterexample to the maximum *single-scale* spectrum. Here no sampling measure or high-probability claim is needed. It does not refute a genuinely decorated birth-window invariant using actual half-Voronoi directions or signed asymmetry: the allowed intervals (1) move to successive positive annuli around the anchor sum, while the enlarged containing windows all touch the core sum and lose that displacement. A replacement must distinguish these successive physically disjoint demands.