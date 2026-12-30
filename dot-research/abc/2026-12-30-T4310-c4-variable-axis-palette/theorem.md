# Sharp weak piercing for a variable-axis palette on a unit circle

## Theorem

For p in [1,infinity], let K_p(a,b) be the centered planar lp body with semiaxes a>=b>0, i.e. |x/a|^p+|y/b|^p<=1 (box when p=infinity). Given lower minor-axis floor b0>0 and upper major-axis ceiling A>=b0, allow **every** shape with b0<=b<=a<=A, and every rigid rotation/translation. This is a variable-size palette, not a one-congruent-shape family.

Let Pi_palette be the minimum weak plane point set meeting all these bodies that intersect the unit circle (or that have an interior circle point, with interior hitting). Define H=min(1,A) and

      X = 1 + max(1,A)^(1/p)/b0
            + log^+(H/b0)/(p b0),                                (T)

with infinity exponent zero and the last term zero for p=infinity. Then

      Pi_palette = Theta(X),

with **absolute constants uniform over p,b0,A**.

For integer threshold 1<=k<=n on arbitrary n distinct unit-circle stock labels, R=n/k, the worst weak heavy-range net has lower Omega(min(R,X)), uniformly. For the ellipse palette p=2 this is matching with upper O(min(R,X)), because every ellipse trace has at most two circular runs, hence strong point net O(R). The same matching order holds for boxes, diamonds, and fixed even integer p (which have bounded circle-component count, giving O_p(R) second upper). Pure palette piercing (T) and finite-heavy lower hold for every real p uniformly; no arbitrary-p finite component upper is required.

Unlike the single-shape law, a logarithmic multi-scale cost appears when b0 is small and major sizes run over an interval below 1. The term has the correct uniform 1/p dependence, disappearing for rectangular p=infinity. For example the ellipse case with A=1 has pure cost Theta((1/b0)(1+log(1/b0))), whereas every individual fixed shape with a<=1 has cost only Theta(1/b). This is an actual ordinary weak multi-shape palette phenomenon.

## 1. Reusable square erosion and mesh facts

The earlier lp pure piercing theorem established, in axes coordinates, that for r<=b/4 every closed point of K_p(a,b) is within Euclidean distance at most

      D_r=2r+a(r/b)^p+b(r/a)^p

of the closed Euclidean eroded set E_-r (centers of closed r-disks contained in the body). For p=infinity the bound is 2r. The proof shrinks coordinate magnitudes by r with clipping, and for a near-zero coordinate caps the other to fit an axis-aligned square of half-side r inside the true body. Erosion is convex because the same offsets of any convex combination of its centers remain in the convex body.

We also use the following actual mesh construction. Suppose a family of bodies all have major semiaxis at least s, 0<s<=1, and every point of each body is within s/20 of its r-erosion with 0<r<=s/100. At any circle contact p choose an eroded point z within s/20. One far major endpoint is distance at least a>=s from z; its eroded substitute z' is at least 19s/20 away. Truncate their eroded segment to length s/2 from z, still within .55s of circle point p. Draw horizontal and vertical world grid lines of spacing s/8, and sample them at spacing r in the other coordinate, keeping samples in the distance-2s tube of the circle. The segment crosses one of the lines and a nearest sample is within r/2 of its eroded crossing, thus strictly interior to the actual body. It is in the specified tube. The number of samples is O(1/r) with absolute constants: cover that tube by O(1/s) disks of radius O(s), each meeting only O(1) grid lines and containing O(s/r) samples per line. For s=1 one can use a fixed bounded square instead. This geometric argument is independent of orientation, and even a tangent original circle contact gives a strictly interior hitting sample.

## 2. Upper: group small sizes by contact-order length scale

Fix a small absolute c=1/200 for all p. Suppose b0<=H, and group the allowed major sizes <=1 into multiplicative bands

      s <= a <= min(2^p s,H),        s starting at b0,

with consecutive starting s multiplied by 2^p. For p finite there are O(1+(log(H/b0))/p) bands. In each band use the **same** r=c b0 and s as group start, independent of actual a,b. We have a>=s,b>=b0 and b<=a, so for finite p

      D_r <= 2c b0 + a c^p + b(c b0/a)^p
          <= 2c s + (2c)^p s + c^p s < s/20.

The third bound follows b<=a and a>=b0, p>=1. This is why grouping by 2^p rather than by two is appropriate: the inward erosion depth grows with the p-th power of its requested radius. Section 1's universal group mesh gives O(1/b0) points **for all its sizes and orientations at once**. For p=infinity take just one small-size band with s=b0: D_r<=2r<=s/20 for every a,b. Thus all small sizes cost

      O( (1/b0) [1+ log(H/b0)/p] )

when that range is nonempty. Its baseline 1/b0 will be subsumed by the first-scale term of (T).

For A>=1 handle all a>=1 in one band, with s=1, common r=c min(1,b0/A^(1/p)) (or c min(1,b0) for p=infinity). For any such shape b>=b0,a<=A, so a(r/b)^p<=c^p and b(r/a)^p<=c^p because a>=1,b<=a. Therefore D_r<=2c+2c^p<1/20; the box again satisfies the simpler bound. The same fixed-region mesh of section 1 gives O(1+A^(1/p)/b0) points. These two groups cover every allowed shape, including b0>1 when no small band exists. Combining proves O(X).

## 3. Lower: a single weak point has bounded aggregate angular aperture across dyadic small scales

First consider any one shape at major a=A, minor b=b0. The earlier actual fixed-shape pure weak theorem gives lower Omega(1+max(1,A)^(1/p)/b0) uniformly in p, using the radial outer-inset family. We can recall its angle bound here: at direction u_theta, center at (1+a-epsilon)u_theta with major radial and minor tangent, the circle point u_theta is strictly inside for 0<epsilon<min(a,1/4). For a member x write polar angle phi, radius R0 and delta=phi-theta. Then t=R0 cos(delta)-(1-epsilon) is in [0,2a] and tangential magnitude <=b min(1,(p t/a)^(1/p)). Radial projection>=3/4+t, so one weak point's angle aperture in theta is O(min(1,b/max(1,a)^(1/p))), uniformly because p^(1/p)<=2 and t^(1/p)/(3/4+t)<=4/3. The box is the same with min bound 1 and exponent zero.

Now suppose b0<=H and p<infinity. Take dyadic small major sizes

      a_j=2^j b0 <= H,    j=0,...,L-1,
      L=1+floor(log_2(H/b0)).

At **every** size use minor b=b0, and common inward shift epsilon=min(b0/100,1/4), so around every direction u_theta these are legitimate actual strict-intersection bodies. For a fixed candidate weak point x of radius R0, let h=R0-(1-epsilon). Membership of any chosen body implies h>=0 because the radial projection is at least 1-epsilon. Also t<=h, and

      R0 <= (1-epsilon)+t+|tangential projection|
          <=1-epsilon+2a_j+b0 <=1-epsilon+3a_j.

Thus h<=3a_j. At the j-th scale, its angular direction aperture (length measure of theta for which it hits) is at most

      C b0 (h/a_j)^(1/p)

if a_j>=h/3, and zero otherwise. This follows directly from the tangential bound and positive radial denominator >=3/4, with uniform p^(1/p)<=2. For h=0 the aperture is zero; if h<0 no membership. For h>0, across all contributing scales the geometric sum obeys

      sum_(a_j>=h/3) (h/a_j)^(1/p)
         <= 3^(1/p) sum_(l>=0) 2^(-l/p)
         <= C p,                                                  (3)

with absolute C for p>=1. Consequently **one** weak point can cover at most C p b0 aggregate angular aperture summed over all the small scales, no matter how far from the unit circle it is placed. To pierce every orientation at every size, total required angular measure is 2pi L. Summing over weak points gives |W|>=c L/(p b0). For p=infinity we do not use this term. Combine with the first-shape lower from a=A. Maximum of the two lower estimates is within a constant factor of their sum, and the extra baseline L versus log is already dominated by the first-shape term. This is exactly the lower Omega(X). The proof does not assume the radial bodies at different scales are disjoint; it bounds their real total angular memberships at every possible weak point.

## 4. Finite n,k heavy lower on one same circle stock

For any integer n,k let m=floor(R), so m>=R/2. Take m evenly spaced directions. At every chosen small size a_j, use the same radial-inset direction family as above. Each unit-circle direction point is strictly inside every one of its finitely many corresponding bodies. Thus put k distinct true circle labels in a very tiny neighborhood of each direction point, all inside all bodies of its own direction and all these scales simultaneously. The finite strict margins guarantee such neighborhoods, and different directions can use disjoint neighborhoods. Add any remaining labels arbitrarily. Consequently each of the m L chosen bodies is an actual heavy range on a single stock; no separate stock per size.

One weak point's angular aperture bound at size a_j intersects the evenly spaced list of m directions at most 1+C m b0 (h/a_j)^(1/p) times when possible. Summing over scales and (3) bounds its total number of bodies hit by

      L + C m p b0.

The point may hit the same direction at multiple sizes; those are distinct required bodies and are counted accordingly. To cover all m L bodies requires at least

      m L/(L+C m p b0) = Omega(min(m,L/(p b0))).

For the large-size or single-shape contribution, use the analogous finite radial cloud lower at a=A with b0 (a separate worst-stock construction is allowed). Its count is Omega(min(R,1+max(1,A)^(1/p)/b0)) from the single-shape angular aperture bound. The worse of the two lower constructions supplies Omega(min(R,X)): for positive x,y, max(min(R,x),min(R,y))>= (1/2) min(R,x+y), and L versus log extra baseline is already dominated. For p=infinity or an empty small range, only the single-shape lower is needed. All stock labels may be rational Cartesian circle points because the selected finite body family contains open circle neighborhoods at the contact directions. The heavy threshold may be any k, not just k=1.

The pure upper grid yields O(X) for every stock. For p=2 every shape's quadratic restriction to the circle has degree at most two in angle, so its trace is a union of at most two runs (empty/full and tangencies included). Taking every ceil(k/2)-th circular label is a strong net of O(R) meeting all heavy ranges **regardless of axes in the palette**. This is also a weak net. Combined with pure upper and the finite lower, it gives the exact matching min(R,X) order for ellipse palettes. Diamonds and boxes have at most a fixed number of runs by straight-edge intersections; for fixed even integer p the single-body score polynomial has bounded trigonometric degree p uniformly axes, so ≤O_p(1) components. These give O_p(R) second upper in the specified cases as well. We make no unsupported uniform real-p component claim.

## 5. Consequences and actual controls

For ellipse with A<=1 and b0 small the result exposes an unavoidable logarithmic weak-piercing penalty purely from allowing all scales, even though each **individual** congruent shape at that size has pure weak complexity Theta(1/b0) and no such penalty. At large A the sqrt(A)/b0 contribution coexists with this multi-scale term. For contact exponent p, the number of effective small-scale bands is log(1/b0)/p, not simply the number of dyadic sizes; the box limit has no multi-scale penalty. This is a lower/upper match uniform even when p itself varies with the aspect or scale window.

The exact companion replay validates the use of a single group mesh across genuinely varying bodies, with minor b not always equal to its floor, p=1,2,4,8,infinity and several minor-floor/major-ceiling regimes. It checks coordinate erosion square containment, constructs true rational rotated shapes touching genuine rational circle points, finds the actual shared-grid segment crossing, and directly checks the sampled point lies strictly inside that shape. Separate rational power-root controls verify the dyadic summed aperture estimate, and a real finite same-stock cloud test verifies exact strict membership of each circle label across all its direction's dyadic sizes and actual body radial ratio inequalities. These are not separate stocks for separate axes; the cloud tests use exactly the same circle labels across each full chosen palette. The geometric proofs supply the uniform continuous assertions.
