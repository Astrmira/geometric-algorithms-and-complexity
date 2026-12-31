# Exact inverse from the two signed angular motions of one non-axis chord

The shared-principal-axis problem admits an exact inverse that does not need searching through candidate axes or scale, and no angle approximations are needed when the direction vectors are algebraic.

Take the positive local quadrant, midpoint angle β∈(0,π/2), reciprocal scale r>1, and absolute low/high motions a,b>0. Let t=tanβ, p=tan a, q=tan b. All angles here are in radians (divide by π to use the linear chart). Then

  tan(β−a)=(t−p)/(1+tp)=t/r,
  tan(β+b)=(t+q)/(1−tq)=rt.

Multiplying gives
  (1+t²)[pq(t²−1)+(q−p)t]=0.

Thus t is the unique positive root of

  pq t²+(q−p)t−pq=0, equivalently t−1/t=1/q−1/p.

This is independent of the scale r. Conversely for **any** p,q>0 with pq<1 (equivalently a+b<π/2), the displayed quadratic has one positive and one negative root. Evaluate at t=p to obtain p²(pq−1)<0 and at t=1/q to obtain 1−pq>0. Hence its positive root lies strictly between p and 1/q. Both reflected angle fractions are positive and finite, and
  r=(t+q)/(t(1−tq))=t(1+tp)/(t−p)>1.
The reverse identity follows directly from the quadratic. Its two transform motions are therefore exactly a,b. This proves a bijection between r>1,β∈(0,π/2) and the positive triangle a>0,b>0,a+b<π/2.

A common-axis realization now has a purely geometric invariant per non-axis direction. Its measured midpoint direction is x, and its actual signed motions satisfy u<0<v or u>0>v. Put a=|u|,b=|v|, s=sign(v−u), β=atan(t); the physical principal axis is uniquely reconstructed modulo π as α=x−sβ. For u=v=0 the chord must be either principal or perpendicular to it. For any finite sequence of direction triples, existence of a common reciprocal metric with r>1 is equivalent to:
(1) every nonzero motion pair has strictly opposite signs and a+b<π/2;
(2) inverse-reconstructed (α mod π,r) are identical for every nonzero pair;
(3) all zero-motion directions are on the two principal axes.
If there are no nonzero pairs, the directions must be supported on one orthogonal principal-axis pair, and any r>1 works. This is a complete test of the angular-transform portion only. It does NOT imply physical point realizability or empty ellipse owner inequalities; those remain separate.

The inversion yields a more direct exact terminal test than tangent-envelope consistency, and a future potential source of coupled interval certificates: cot b−cot a fixes the true axis position even when r is unknown. For a,b>0, β derivative with respect to a is sin²(2β)/(4 sin²a), and with respect to b is −sin²(2β)/(4 sin²b), directly from t−1/t=−2cot 2β. Therefore inverse bounds over a rectangle can be computed sharply at the two opposite corners, without multidimensional interpolation, away from the axes. In particular a larger a and smaller b force a larger β, for fixed arbitrary r. A direction of zero motion is handled separately rather than dividing by sin a or sin b.

Exact control: actual reciprocal transforms at many rational t,r reproduce the quadratic and both reconstruction formulas; independent arbitrary rational positive p,q with pq<1 recover a quadratic algebraic t and verify the two actual positive angle-motion fractions exactly in its quadratic field. This control checks the inverse without depending on floating inverse-angle calculations.
