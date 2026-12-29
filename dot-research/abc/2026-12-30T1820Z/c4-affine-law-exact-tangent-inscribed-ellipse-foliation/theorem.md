# Exact maximal tangent-inscribed affine subsequence and tip foliation

Let 1<λ<3, E_s family of centered ellipses with axes a_s=e^{(λ+1)s+c}, b_s=e^{(λ−1)s+c}. Fix any actual point p on the boundary of E_s. Write its normalized coordinates (x0,y0), x0²+y0²=1 and w=x0². For d≥0 consider an original-family ellipse E_{s−d} at a smaller parameter, with freely chosen translation, required to fit inside E_s and be tangent to it at p (same outward normal). The following exact criterion holds:
        w e^{-2(3−λ)d}+(1−w) e^{2(λ−1)d} ≥ 1.             (1)
In particular put q=(λ−1)/2. If w≤q, every smaller parameter allows such tangent inclusion. If q<w<1, there is a unique positive threshold d_c(w), besides the zero root, and a proper smaller original ellipse fits tangent iff d≥d_c(w). If w=1 (the two exact distinguished horizontal tips), no d>0 fits tangent.

At d=d_c(w) the largest possible proper smaller tangent ellipse touches E_s at both p and its reflection across the horizontal center line. Its translated vertical center is exactly that of E_s. Both contacts lie in the strict central slab of this smaller ellipse, with normalized horizontal coordinate squared <q. Thus the entire vertical chord of the original ellipse at x=a_s x0 is contained in the smaller ellipse's central slab. Consequently **the complete original E_s except its two exact horizontal tip points is covered by central-slab slices of actual original-family subellipses contained in E_s**. Each such central slab is itself covered by the exact global Minkowski-chain replacements of the previous slab theorem. This is a geometric foliation/covering result, not yet a finite bounded-overlap reduction of whole heavy traces.

## 1. Maximal tangent unit disk in a general ellipse: exact criterion

Normalize a smaller ellipse E_{s−d} by its axes to the unit disk. The larger becomes axes L=e^{(λ+1)d}≥H=e^{(λ−1)d}, Q=diag(1/L²,1/H²), p=(Lx0,Hy0). Let n=Qp/||Qp|| be its Euclidean outward unit normal. The largest inscribed disk tangent at p has **exact** radius
                           r*=H²||Qp||.                     (2)
For sufficiency, a disk of radius r tangent at p from inside has center p−r n. Every displaced point p+z satisfies ||z+r n||≤r ⇒ n·z≤−||z||²/(2r). Its ellipse power is
   (p+z)^TQ(p+z)−1 ≤ (−||Qp||/r+||Q||op)||z||²,
which is nonpositive for r≤H²||Qp||. This proves containment.

If p_y≠0, use the reflected point p'=(p_x,−p_y) on the boundary. Its squared distance from the tangent disk center is r²+4p_y(p_y−r n_y), which is strictly below r² when r>p_y/n_y=H²||Qp|| (the same holds for negative p_y). Then a genuine point of the ellipse boundary would lie in the interior of a contained disk, impossible. If p_y=0, p is a horizontal tip and its local curvature radius is H²/L, equal to (2). A contained tangent disk cannot have larger radius there: its boundary graph at tangency would have smaller absolute second derivative than the ellipse's, and would cross outside it in every sufficiently small nonzero tangential displacement. This also follows by direct second-order expansion of the two circle/ellipse graphs. Necessity and (2) are proved. If L=H the formula simply says the enclosing circle's radius.

The radius-one disk hence fits exactly when
 r*²=H^4 (x0²/L²+y0²/H²)
     =w e^{-2(3−λ)d}+(1−w)e^{2(λ−1)d}≥1,
which is (1). The containing translated smaller ellipse, if it exists, has a uniquely determined center from the matched support normal and tangent point, since both ellipses are smooth strictly convex; (2) deals with existence rather than multiple placements.

## 2. Positive root and exact contacted smaller core

Let f_w(d) be the left side of (1). It has f_w(0)=1, is strictly convex, and
           f'_w(0)=2[(λ−1)−2w]=4(q−w).
Thus if w≤q it grows from equality and passes at every d≥0. If q<w<1, initial derivative negative and f_w(d)→∞, so there is a unique second crossing at some d_c>0, where f_w'(d_c)>0. If w=1 only the strictly decaying first term remains, yielding the stated failure.

At the positive root the normalized tangent unit disk is maximal. Equation (2) has ||Qp||=1/H², so its support point n has squared horizontal coordinate
                    n_x² = H^4 x0²/L²
                          =w e^{-2(3−λ)d_c}.
The derivative f'_w(d_c)>0 and f_w(d_c)=1 imply
       (λ−1)(1−n_x²)>(3−λ)n_x²,
hence n_x²<q. So the true boundary contact lies strictly in the smaller ellipse's central slab from the previous optimal chain theorem. The reflected point p' is also a tangency at equality. The disk center's y coordinate is p_y−n_y=0 because n_y=p_y/H² /||Qp||=p_y. Its physical horizontal center in the original ellipse coordinates is
                  c_x = a_s x0 (1−e^{-4d_c}),
with sign as x0. This follows from a_{s−d}(Lx0−(H²/L)x0) and cancellation of the affine exponents. Restoring the original ellipse center adds its horizontal and vertical center coordinates in the obvious way. The vertical chord between p,p' lies in the smaller ellipse by convexity; all its points share the same smaller normalized horizontal coordinate n_x, which is within its central slab. For w≤q simply use the original ellipse and its own central slab.

Every vertical chord of E_s at |x|<a_s thus lies in the exact central slab of some translated original-family ellipse contained in E_s, proving the claimed cover. For open original membership, chord interior points also lie strictly inside the smaller ellipse (strict convexity), and in its smaller open-support replacement V of the exact central chain, because their normalized horizontal coordinate is strictly within the core in the proper subellipse case. At w=q the previously proved slab endpoint interior argument applies. The two exact tips themselves are the only omitted boundary points in this reduction. In a set of distinct sample sites they account for at most two points per closed query; for weighted duplicate positions care is needed.

## 3. Parametrization and sharp approach-to-tip asymptotics

The positive root equivalently parametrizes boundary slices by
      w(d)=[e^{2(λ−1)d}−1]/
            [e^{2(λ−1)d}−e^{-2(3−λ)d}],           d>0.
It increases strictly from q as d↓0 to 1 as d→∞. Indeed along its positive root f'_w(d)>0 while ∂f/∂w<0, so implicit differentiation gives w'(d)>0. The maximal tangent smaller ellipses therefore move continuously in size and contact position from the core-slab endpoint towards the exact tip.

Writing ε=1−w and r=(3−λ)/(λ−1)>0, let U=e^{2(λ−1)d_c}; its second root satisfies
                ε U+(1−ε) U^{−r}=1.
For sufficiently small ε, the root U lies between 1/(2ε) and 1/ε: the first value has left side <1, the second >1, and both exceed the zero-gap root. It follows that
 d_c = [ln(1/ε)]/[2(λ−1)] + O_λ(ε^r),
the correction being nonpositive, by taking logs of ε U=1−(1−ε)U^{−r}. Hence the maximal tangent smaller axes behave as
 a_{s−d_c}=a_s ε^{(λ+1)/(2(λ−1))}(1+O_λ(ε^r)),
 b_{s−d_c}=b_s ε^{1/2}(1+O_λ(ε^r)).
Because λ<3, the horizontal exponent exceeds one; the smaller tangent-core interval is asymptotically much narrower than the distance a_s(1−sqrt(1−ε)) to the original tip. This quantifies the real geometric source of the remaining global net difficulty.

Boundary sites on one exact original ellipse at different horizontal slices cannot in general be serviced simultaneously by one of these maximal tangent subellipses: at d_c the smaller touches the larger only at its reflected pair (the quadratic sufficiency inequality is strict except for the matching tangencies, or direct analysis of the support equality gives the same). Arbitrarily many distinct near-tip boundary slices may therefore create arbitrarily many subellipse-core pieces. A uniform heavy-trace bound for their mass spread is still necessary to solve the original global primal order; do not infer it from the mere covering.

## 4. Exact rational controls

The companion replay chooses rational exponent cases (enter scale changes as rational powers) and checks both the exact sufficient tangent disk inequalities and strict reflected-point violation when the criterion fails, using a quadratic field for the actual disk normal. It also constructs exact instances on the positive-root curve using rational scale ratios and resulting rational squared contact coordinates, and independently verifies the actual translated center, shared opposite contact, and strict smaller central core. algebraic equality and signs are exact, not floating approximations.
