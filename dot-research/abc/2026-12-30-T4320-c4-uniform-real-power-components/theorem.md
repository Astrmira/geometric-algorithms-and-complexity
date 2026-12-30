# Uniform explicit circle-component bound for all real planar power bodies

## Theorem

Let

    F(x) = |ell_1(x)|^p + |ell_2(x)|^q - 1

where the two real affine functions have an invertible linear part and 1<=p,q<infinity are arbitrary real exponents. The open or closed power body is the corresponding sublevel set. Its intersection with the unit circle has at most **45 connected components**, uniformly over all affine transformations and both exponents. If p=q, the bound is **43**. Infinite-exponent boxes have at most four components. These are explicit upper bounds, not claimed sharp.

Consequently the number of circular runs of every finite trace is at most 45 (43 for common exponent), including boundary ties. On an arbitrary stock of n distinct unit-circle points, one single strong set of at most ceil(45 n/k) labels hits every trace of size at least k, simultaneously for all such affine transformations and all finite real exponents. For common exponents including boxes replace 45 by 43.

This closes the missing all-real-exponent finite bound in both the fixed-shape and variable-axis weak-piercing laws. In the notation of the variable-axis palette with b0<=b<=a<=A and common fixed p in [1,infinity], the worst full finite weak net over all n-point circle stocks has uniformly matching order

    Theta(min{R, 1+max(1,A)^(1/p)/b0
                  +log^+(min(1,A)/b0)/(p b0)}), R=n/k.

Use 1/p=0 for boxes. The same conclusion holds for any prescribed single shape after deleting the multiscale logarithm and writing its b instead of b0 and its a instead of A. All implicit constants are absolute, independent even of a nonintegral or very large p. The prior pure weak uppers and same-stock finite lower constructions are unchanged; the proof below supplies their missing O(R) upper.

## 1. Rational chart and global logarithmic derivative

The circle except for one point has parametrization

    x(t)=((1-t²)/Q(t),2t/Q(t)), Q=1+t², t real.

Write ell_1(x(t))=P/Q, ell_2(x(t))=S/Q, with polynomials P,S of degree at most two. Set D_P=P'Q-PQ', D_S=S'Q-SQ'. Their degrees are at most two: the cubic terms cancel. All four polynomials are nonzero: each affine row has nonzero linear part, so its restriction to the circle is nonconstant, in particular neither identically zero nor identically stationary. Remove all their real zeros. At most eight distinct cut points produce s<=9 open intervals.

On each interval A=|P|/Q and B=|S|/Q are strictly positive, real analytic, and both derivatives have constant nonzero sign. Put f=A^p+B^q-1. If A',B' have the same sign, f' never vanishes. If opposite, f'=0 holds exactly when

    L(t)=log(p/q)+(p-1)log A-(q-1)log B-log(-B'/A')=0.

All logarithm arguments are positive. Differentiation gives

    L'=(p-1) P'/P -(q-1) S'/S
        +(q-p) Q'/Q + D_P'/D_P - D_S'/D_S.

Sign choices have disappeared: this rational expression is the same on every opposite-derivative interval. Multiplication by PSQD_PD_S gives a polynomial numerator H of degree at most nine. Indeed in each summand one of five factors of degree at most two is replaced by a derivative of degree at most one. If p=q cancel the absent Q term and denominator factor: a common numerator of degree at most seven over PSD_PD_S suffices. These are degree bounds regardless of leading cancellations, repeated roots or coefficients.

## 2. Root count with all degeneracies

Suppose first H is not identically zero and write h=9, or h=7 when p=q. Across **all** opposite-derivative intervals collectively, L' has at most h distinct real zeros. If j<=s intervals have opposite signs, Rolle gives at most h+j zeros of L in their union (sum at most one extra per open interval). The same upper holds for f' in the union of all s intervals, since the other ones are strictly monotone. Rolle again gives at most h+j+s<=h+2s distinct zeros of f there. These statements also exclude infinitely many roots approaching an omitted endpoint or infinity, because any finite sublist already forces one fewer interior derivative roots. f cannot be identically zero on an interval in this case: that would either contradict same-sign monotonicity or imply H identically zero.

A continuous nonconstant function on an interval with z distinct zeros has at most z+1 connected components in either its strict or closed negative sublevel set. For a nonempty component other than a possible left-end component, assign its left boundary zero, distinct from all other assigned zeros; this also covers isolated retained zeros. Summing on the s intervals gives at most h+3s components. Restoring at most s-1 isolated chart cut points and the missing point of the circle increases the number by at most s. The total is thus at most h+4s<=45, or 43 when exponents agree.

If H is identically zero, on each opposite-derivative interval L is a constant. When it is zero, f' vanishes identically and f is constant. Otherwise f' is nowhere zero and f strictly monotone; same-sign intervals are always strictly monotone. In each case every open interval contributes at most one component, with partition endpoints and the missing circle point adding at most s. The count is at most 2s<=18. This handles coincident circular regions, including the whole circle as boundary when p=q=2 and the body is the unit disk. No perturbation or root simplicity was assumed.

For a box, membership is the intersection of four affine halfplane inequalities, strict or non-strict. Each individual excluded set on the circle is a possibly empty or full circular arc, possibly one point or the circle minus one point. A union of at most four such excluded arcs/points leaves at most four components unless every exclusion is empty (whole circle has one).

## 3. Single strong net, all boundary choices

Intersecting each component of a circle sublevel set with an arbitrary finite cyclic stock produces a single cyclic run or none. Therefore a trace of at least k labels must contain a run of at least L=ceil(k/J) consecutive labels, J=45 or 43. Select positions 0,L,2L,... until the end. Their cyclic gaps are at most L, including the wraparound; every run of L consecutive labels meets this set. The count is ceil(n/L)<=ceil(Jn/k). If k<J select all labels. This deterministic proof does not depend on query parameters or family size.

The weak-net upper is the lesser of this strong bound and the independently verified pure weak construction. The earlier variable-palette lower uses exactly the same stock across chosen sizes; the fixed-shape finite lower uses one shape. Hence the matching asymptotic orders hold with original quantifiers. No lower for a larger mixed-exponent palette is claimed here.

## 4. More general definable convex-body corollary

The same qualitative finite conclusion holds for every fixed compact convex body K0 definable (with parameters) in an o-minimal expansion of the ordered real field. There is no regularity hypothesis beyond definability. Consider the definable membership relation in parameters of an invertible affine copy and the rational circle chart coordinate t. For open bodies use definable interior. Cylindrical cell decomposition in the parameter-first variable order gives finitely many cells; each one's one-dimensional fiber is empty, one point, or one interval. Every fiber therefore has a uniformly bounded number of connected components, independently of even unbounded affine parameters. Add the omitted circle point. Combining with the previously proved arbitrary-body cap-width pure law (and physical finite lower) gives, for D=diag(a,b), a>=b, the matching finite order

    Theta_K0(min{ R, 1+1/(b g(a)) }),

where g(a) is the smaller of the two end-section widths at normalized inward depth min(L0/4,1/a), as defined in that earlier theorem. This corollary is restricted to fixed K0 or a uniformly definable family with appropriate geometric constants. For general infinitely oscillatory convex bodies a uniform run count can fail, and the circle strong-net step must not be generalized without hypotheses.

For cylindrical cell decomposition and its uniform component consequence, see Michel Coste, *An Introduction to O-minimal Geometry*, lecture notes, Theorem 3.12 (author posting https://arxiv.org/abs/2611.32426). Arbitrary real powers are uniformly definable via x^p=exp(p log x) for x>0 (extend at zero for positive p), by Wilkie's real exponential field theorem: A. J. Wilkie, JAMS 9 (1996), 1051–1094, https://doi.org/10.1090/S0894-0347-96-00216-0. The explicit constants above use only elementary calculus/polynomials, not this theorem. Definable examples include semialgebraic and suitable restricted-analytic bodies; logarithmic end-cap widths are also covered whenever the body is definable in the exponential structure.

## 5. Independent actual controls

Companion replay.py builds rational actual affine coordinates, including rotations, translations, sheared copies, thin axes, centered disk and diamond, and mixed rational exponents. Every rational/algebraic power score is determined by exact integer-powered root brackets, no float tolerance. Independent derivative interval checks agree with the logarithmic comparison via integer powers; the rational H identity is verified independently and its global degree/distinct real root cap checked with exact Sturm counts. Coincident unit-circle boundary, isolated tangent labels for a diamond, four disconnected lobes, and infinity box tangency are explicit controls. The cyclic guard lemma is independently enumerated over every binary circular stock through size 13. This tests actual exact controls; the theorem over all real exponents follows from sections 1–2, not sampling.
