# C2: nearest-stock exposure and bit-free radius-band compression from a local supporting disk

This is an unrestricted Euclidean ball lemma. It gives a local geometric structure forced by polynomially high incidence degree with low pair-codegree, and a radius-group compression for the important case of planar spread in a stock neighborhood. Its strongest version does not require any bound on the actual radii or coordinate spread.

## 1. Fixed stock-neighbor banks and incidence charge

For every label p in a distinct finite stock P of size N, choose its M nearest other stock labels, 1<=M<N, resolving distance ties by a fixed order. Denote that bank N_M(p), the M-th distance by rho_p>0, and the nearest distance by s_p>0. A hit incidence (A,p) of an actual ball trace is charged if A hits any of the bank labels. If the family of distinct traces has pair-codegree <=lambda, the number of charged incidences is at most lambda N M, just by charging to an ordered pair (p,q), q in N_M(p).

For every other, uncharged, incidence: all bank labels are actual nonhits; every other hit is at distance >=rho_p, with ties harmless. Assume the trace has at least two hits. For an actual query ball with center c, radius R, put w=c-p, L=||w||, and g(x)=R²-||x-c||². The triangle inequality on any other hit gives R>=rho_p/2. A nearest excluded anchor q0 at s_p gives R<=L+s_p. For every excluded bank label q we have

  g(p)+2w·(q-p)-||q-p||² <= 0.                         (1)

These weak inequalities hold for either open or closed balls. We use strict margins in the eventual nesting argument so both conventions are covered.

## 2. Local fatness and parabolic exposure at all smaller radii

If the convex hull of the M bank labels contains the entire ball B(p,h) for h>0, then maximizing w·(q-p) over that hull and using (1) yields

  2 L h <= rho_p²,     R <= s_p + rho_p²/(2h).

This also holds if L=0. In particular if h>=alpha rho_p, 0<alpha<=1, then rho_p >= (2/3) alpha R. Distinct uncharged hits of one query are separated by at least the maximum of their respective rho values: they are both actual hits outside each other's banks. Therefore every one query ball contains at most (1+3/alpha)^d uncharged labels whose bank convex hull is alpha-fat about the label, by packing disjoint open balls of radius alpha R/3 around them within the ambient ball of radius R+alpha R/3.

For a family of M_trace distinct traces of size at least k>=2, the fraction of hit incidences that are either charged or uncharged but alpha-fat is bounded by

  lambda NM/(k M_trace) + (1+3/alpha)^d/k.

For example if its average incidence degree is polynomially large relative to lambda and M, and k~ln N, choosing alpha=k^(-1/(2d)) makes both fractions small (using total incidence count rather than k M_trace for the first term if sizes vary). Thus such families must largely use stock labels close to the boundary of their own near-neighbor convex hulls, rather than only convexly thin whole traces.

There is a scale-free refinement. Suppose s_p<=rho_p/4, so L>=rho_p/4>0 by the preceding triangle inequalities, and set n=w/L (the inward unit direction). Every bank label satisfies

  n·(q-p) <= ||q-p||²/(2L) <= 2||q-p||²/rho_p.          (2)

For any smaller Euclidean radius r<=rho_p/4, every other stock label at distance <=r belongs to the bank. Its convex hull cannot contain a ball about p of radius greater than 2r²/rho_p, by (2). Hence an uncharged hit has a common parabolic supporting inequality on its neighboring stock at *every* such smaller radius. If s_p>rho_p/4 the small neighborhoods are empty, so no direction is asserted there. This nearest-distance ratio is not automatic: highly lacunary stocks can have s_p comparable to rho_p even with many labels in the bank.

## 3. Quantitative near-nesting and one-point radius compression

For L>0 put b=g(p)/(2L)>=0. A hit u=p+v with distance t=||v|| satisfies

  n·v >= t²/(2L)-b,

strictly for open hits. For two actual balls A,B containing p, with inward directions n_A,n_B, lengths L_A,L_B and margins b_A,b_B, suppose

  L_B >= 2L_A,   ||n_A-n_B|| <= delta.

Then every other hit u of A is strictly inside B if

  t/(4L_A) > delta+b_A/t.                             (3)

Indeed use the preceding A-hit inequality, b_B>=0, and
1/(2L_A)-1/(2L_B)>=1/(4L_A). The B signed margin in the normalized equation is at least t[t/(4L_A)-delta-b_A/t]>0. This is a literal inclusion of stock hits, not a statement about inclusion of the entire continuous balls.

If p is uncharged for A, s_p<=rho_p/4, its nearest missed label gives from (1)

  b_A <= s_p+s_p²/(2L_A) <= 3s_p/2.

Thus for any other hit t>=rho_p, condition (3) follows from

  L_A <= L_cut := rho_p/[8(delta+2s_p/rho_p)].          (4)

Assume a family of distinct traces has size at least k and any two share fewer than k labels, or simply that all traces are exactly k-uniform and distinct. A nested pair of such traces is impossible. Partition unit directions into cells of Euclidean diameter <=delta, with O_d(delta^(-(d-1))) cells. At a fixed p with s_p<=rho_p/4, consider all *uncharged* incidences in one cell. If their smallest L is <=L_cut then applying (3) to that smallest ball forbids every other L>=2 L_min. Therefore **all L values in this cell lie in [L_min,2L_min)**; otherwise every L in the cell exceeds L_cut (the genuinely near-flat regime remains). Since L<=R<=L+s_p with s_p<=L_min, the first cell's actual radius values lie in [L_min,3L_min), intersecting at most three dyadic radius bands. This is a radius-code compression independent of arbitrary bit precision, absolute radii or their spread, wherever a cell has one controlled-radius incidence. It does not assert that every occupied direction cell has such an incidence.

## 4. Exact local planar disk: no large-radius exception at all

Now suppose that for one fixed stock label p there is some radius r with 0<r<=alpha rho_p/16, 0<alpha<=1, such that the convex hull of its other stock labels within distance r contains a **two-dimensional disk centered at p** of radius alpha r on a plane E through p. All those labels belong to the M-nearest bank; there is at least one at distance <=r. Fix either unit normal m to E. The entire disk obeys the averaged linear implication of (1), in the form

  n·(q-p) <= r²/(2L)-b
  for all q in the local neighbor convex hull.

Taking the disk center p gives

  b <= r²/(2L).

Taking support in the direction of the projection of n onto E gives

  ||proj_E n|| <= r/(2 alpha L).

Since L>=rho_p/4, this projected norm is <=1/8 by r<=alpha rho_p/16. Thus each actual inward direction n belongs to one of the two caps about ±m, distinguished by the sign of n·m. Its Euclidean distance to that signed normal is at most sqrt(2)||proj_E n|| (by the unit-vector identity).

Take two uncharged incidences A,B at p in the same normal sign with L_B>=2L_A. Their true direction distance is therefore at most

  sqrt(2) (r/(2alpha L_A)+r/(2alpha L_B))
       < 2r/(alpha L_A).

With b_A<=r²/(2L_A) and all other hits t>=rho_p, the sufficient condition (3) reduces to

  t/4 > 2r/alpha + r²/(2t),

which holds because r<=alpha rho_p/16 and alpha<=1. Crucially this calculation keeps the actual L_A dependence of the angular deviation; replacing it by a rough rho_p-based angular bound loses the conclusion for large radii.

It follows that the entire actual trace A is contained in B, however huge their absolute radii. Thus in the above distinct k-uniform or low-intersection family, **in each of the two normal signs, every actual L belongs to one common factor-two band**, and the actual radii belong to one factor-three band, at most three dyadic radius codes per sign. In particular at most six dyadic radius codes per such stock label p suffice to describe *all* of its uncharged incidences, with no precision or very-flat exception. The disk depends only on the actual nearest-neighbor stock and not on the query family parameters.

The centered disk assumption also allows the disk to be contained in a 3D convex hull, not necessarily have all bank points in its plane. A disk centered at another point of E with displacement smaller than its radius gives a smaller centered disk at p, so that case is included.

## 5. Displaced planar disk, and a one-sided exact variant

For a smooth curved local stock, an exact disk centered at p may not exist. Suppose instead that the same neighbor convex hull includes a disk of radius alpha r parallel to E and centered at p+v, with ||v||<=beta r²/rho_p, beta>=0 fixed. Then disk support gives

  b <= r²/(2L)+||v||,
  ||proj_E n|| <= r/(2alpha L)+||v||/(alpha r).

Choose r<=alpha rho_p/[64(1+beta)] so the projections are small and the two normal signs well defined. For two uncharged directions of the same sign with L_B>=2L_A, their distance is at most

  2r/(alpha L_A)+3 beta r/(alpha rho_p).

Substitute these bounds in (3). After multiplication by L_A, its sufficient right side at t>=rho_p is at most

  2r/alpha+r²/(2rho_p)+4 beta L_A r/(alpha rho_p).

The last estimate uses r<=rho_p and alpha<=1. Hence if beta>0 and

  L_A <= alpha rho_p²/[64 max(beta,1) r],

the same strict nesting holds. This yields a common radius band for a normal sign whenever its minimum L lies below that large cutoff; otherwise the entire sign lies in the ultra-flat unresolved regime. The centered case beta=0 is handled by section 4, with no upper cutoff needed.

There is also a useful exact *one-sided* version for a displaced disk. If two considered balls satisfy n_A·v>=0 and n_B·v>=0, the disk-support inequalities recover the exact centered-disk inequalities of section 4 without the positive displacement term. Thus among incidences with n·v>=0 in one normal sign, the full radius compression holds without any L cutoff. In particular if v is normal to E, the sign pointing toward that displacement has this property. The opposite sign need not. This is why parabolic curvature offset, not just angular spread, creates a genuine distinction.

## 6. Scope and relation to C2

These results apply at each stock point p to its own fixed nearest-neighbor bank and (if available) its own local disk and normal. They require neither a global common plane nor a common coordinate grid nor a numerical precision bound. They address one missing ingredient in main note 103: giving a small per-mark menu of possible radius scale codes even for completely unbounded center/radius spread. In particular a costly low-overlap family supported substantially on uncharged incidences with locally centered planar spread has only six such scales per relevant stock mark.

They do not yet give a common projection/shape group for all marks, and do not assert that a high-multiplicity family necessarily has these exact centered disks. The first exposure theorem only forces near-boundary local structure; local stock may be globally exposed, line-like, very lacunary, or lie on a displaced curved sheet on its problematic inward sign. Those alternatives remain genuine directions of the free C2 problem. The generalized displaced case explicitly leaves an ultra-flat exception. We also distinguish pair-codegree (used to charge excluded-neighbor violations) from pairwise trace-intersection or exact uniformity (used to rule out literal nesting). The stronger latter hypothesis is necessary for that step.

The companion replay checks exact actual powers, nearest-bank ties, local planar and displaced disks, two-ball containment for equal-normal-sign compact and arbitrarily large radii, the local fat packing bound on real stocks, and controls showing the centered-disk or common-normal-sign hypotheses cannot be simply dropped.

The displaced-disk counterexample uses r=1/128, alpha=1/4, displacement v=(0,0,-r²), rho_p=1, and two actual balls with c_A=(0,0,L), c_B=(3L/128,0,3L), L=2^40. Both hit p, exclude the entire chosen near-neighbor bank, have the same inward normal sign relative to the disk, and L_B>2L_A. Nevertheless the label (-2,0,3/L) is hit only by A and (2,0,0) only by B; the two traces have the same cardinality and are distinct. This proves the exact centered or one-sided support assumption cannot simply be replaced by small parabolic displacement without the cutoff. The centered-disk positive controls include lengths up to 2^96, exact closed boundary labels, and distinct equal-cardinality traces with different small tilts but in the prescribed common radius bands.
