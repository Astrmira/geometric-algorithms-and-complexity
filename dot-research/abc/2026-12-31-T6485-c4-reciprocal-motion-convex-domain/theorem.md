# Reciprocal midpoint metric normalization: exact convex two-motion locus and common-anisotropy law

For a planar chord direction in a fixed simultaneous principal-axis frame, compare the Euclidean midpoint direction with its two reciprocal anisotropic scalings diag(1,1/r) and diag(1,r), r>=1. The upper bound R>1 on r corresponds to upper bound R² on the endpoint axis-ratio contrast. Denote the two absolute angle motions by a,b>=0 in radians, with a for the first map and b the second. The signed motions are opposite (or both zero), as independently proved by the exact phase-cancellation packet. Define s=a+b, d=a−b.

**Theorem.** As r ranges over [1,R] and the true physical chord direction ranges over the full projective circle, the complete attainable absolute-motion set is precisely

 0 <= s <= arccos(2/C),  |d| <= D_C(s),

 where C=R+1/R>2 and D_C(s)=acos((C cos s+2/cos s)/(C+2)).

This compact locus is convex in (a,b), equivalently in (s,d), with D_C strictly concave in the open nondegenerate s interval. Each nonzero motion pair determines one unique r>1 and one absolute midpoint slope, by explicit formulas below. Thus actual motion pairs of different chords of the same two-metric stock must yield the **same** r, a necessary condition stronger than independently lying in the convex domain. The result concerns directional metric consistency, not arbitrary realization of an entire chord inventory by physical sites or a new global contrast lower bound.

## 1. Physical equations and inverse

For a non-principal-axis direction with absolute tangent t in (0,+infty), the tangent formula for the actual opposite directed angle motions gives positive A=tan a and B=tan b:
 A=(r−1)t/(r+t²), B=(r−1)t/(1+r t²).
These are finite, positive for r>1. The sum of absolute motions is the actual direction change under positive reciprocal scaling. The dot product between the two scaled nonzero vectors is positive, giving s<pi/2, hence AB<1.

Set q=A/B. Direct cancellation gives

 q = (1+r t²)/(r+t²),  t²=(qr−1)/(r−q),
 AB=(qr−1)(r−q)/(q(r+1)²).

Thus q strictly increases with t², ranges in (1/r,r), and

 r+1/r = (q+1/q+2AB)/(1−AB)
       = (A²+B²+2A²B²)/(AB(1−AB))
       = (sin² a+sin² b)/(sin a sin b cos(a+b)).             (1)

With a,b>0 and s<pi/2 the value K on the right is strictly >2. Conversely, if such a,b yield K<=C then r=(K+sqrt(K²−4))/2 lies in (1,R]. Because K=(q+1/q+2AB)/(1−AB) and AB>0, one has q+1/q<K, so 1/r<q<r. The reconstructed t²>0 is finite. The actual tangents A',B' from the displayed physical formula have A'/B'=q and A'B'=(K−q−1/q)/(K+2)=AB; positive values force A'=A,B'=B. This proves sufficiency. The zero pair comes from r=1 or a principal-axis chord.

For signed physical angles, sign of the high-end motion gives the sign of the midpoint tangent. A nonzero actual pair determines both r and the signed tangent, and in a projective midmetric chart with known chord direction theta, the horizontal axis can be reconstructed as theta−atan(signed t) modulo pi. Thus if there is at least one non-axis chord, any physically consistent three-frame direction inventory has one common reconstructed r and one common axis; (1) itself does not suffice to ensure that arbitrary directions come from an actual common site set.

## 2. Closed form and strict convexity

For a,b>0, use sin²a+sin²b=1−cos s cos d and sin a sin b=(cos d−cos s)/2. Inequality K<=C from (1) becomes

 2+C cos²s <= (C+2) cos s cos d.

As cos s is positive, let f(s)=(C cos s+2/cos s)/(C+2). The condition f(s)<=1 is equivalent to cos s in [2/C,1]. On the nonzero interval f(s)>cos s, so D_C(s)<s, which ensures a,b>0 when s>0. This proves equivalence, including the zero pair by continuity, and D_C(0)=D_C(smax)=0.

To prove concavity, write x=cos s, 2/C<x<1. Then
 f=(C x+2/x)/(C+2),
 (f')²=(1−x²)(2/x²−C)²/(C+2)²,
 f''=(4/x³−2/x−C x)/(C+2).
Differentiate D_C=acos f:
 D_C''=−[f''(1−f²)+f(f')²]/(1−f²)^(3/2).
The exact rational factorization of its numerator is

 f''(1−f²)+f(f')²
 = 4(x−1)²(x+1)²(C²x²−Cx²−2)/(x^5(C+2)^3).

It is strictly positive because C(C−1)x²−2 > C(C−1)(2/C)²−2 = 2−4/C>0. Thus D_C strictly concave on the open interval, continuously extends to both endpoints, and the nonempty region between D_C and −D_C is a convex set. As s→0, the right tangent slope is sqrt((C−2)/(C+2))=(R−1)/(R+1), by the first nonzero quadratic Taylor term, giving the ratio inequalities a<=Rb,b<=Ra. Alternatively these follow directly by tangent ratio q and concavity of atan.

## 3. Exact rational support lines and C4 branch application

For a rational R>1 and rational t>1, form the positive physical A,B above at r=R. Then A>B, d>0, and this is a true upper boundary point. Its supporting slope m=D_C'(s) is exactly rational:

 m=(A+B)/(A−B) * [C−2(1+A²)(1+B²)/(1−AB)²]/(C+2).

The intercept is h=d−ms=(1−m) atan A−(1+m) atan B. Concavity gives ±d<=m s+h throughout the full attainable region. Divide by pi and bound h/pi outward using alternating rational atan series, argument reductions and Machin's pi enclosure. The companion checker uses 13 specified rational t values plus the exact origin tangent and an independent outward upper smax=2atan((R−1)/(R+1)). No floating value enters a necessary row. Each child is the genuine convex halfplane outer approximation to a physical region of signed motion; the two sign cases from the previous opposite-motion proof jointly cover every real stock.

At a strictly crossing low-owned chord e and high-owned chord f, their weighted rank-one variances imply |t_e|>|t_f|, including zero/infinite slopes. By the monotonic ratio q=A/B, if both non-axis then q_e>q_f. Therefore every real crossing must satisfy either a_e>=a_f or b_e<=b_f, because the reverse strict componentwise pattern would reverse the tangent ratio. This weak disjunction also holds at the two principal axes: if e vertical its b=0, if f horizontal its a=0. In signed angle variables each absolute-value condition is a union of two polyhedral cones; together a four-child exact alternative. A separate two-child ratio bound is immediate, and remains a valid independent predecessor.

## 4. Reproducible exact controls and scope

control.py uses only the Python standard library. It recomputes 240 literal rational motion identities, 6720 outward supporting halfplane inequalities independently with tighter alternate atan bounds, and 120 exact strict-concavity factorizations. The physical source constructs two endpoint contrasts and directions, not fake angle arrays. crossing-control.py repeats the true class-4 eight-point witness, computes actual crossing interpolation owner inequalities and checks 196 rational motion identities plus 21630 slope monotonicity and crossing-motion order pairs, including principal-axis cases. Original actual pair witness and earlier phase and projective cross-ratio packets remain unchanged.

The convex domain is an exact theorem about one physical chord's two reciprocal motions under bounded anisotropy. It is valid for all R>1, not only the present C4 value R approximately sqrt(10.25). Intersecting finitely many support halfplanes is only a necessary outer approximation and must not be called equivalent to the continuum domain. Complete per-stock directional consistency still requires common reconstructed r and axis, and actual Chord data physical realization requires additional constraints. No new global lower bound is claimed without all seven physical chart certifications.