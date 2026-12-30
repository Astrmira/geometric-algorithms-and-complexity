# Curvature-budget extension to arbitrary fixed degree

## Theorem

Let all polynomials have degree at most \(D\), and let the \(m\) chosen owner polynomials differ pairwise by affine functions. After subtracting their common nonlinear part \(h\), write donor polynomials as \(q_j=g_j-h\). For each donor put
\[
 c_j=\#\text{connected components of } \overline{\{t:q_j''(t)<0\}},
\]
where the closure is in \(\mathbb R\); the empty set has zero components. The number of owner strict runs on the entire real axis is at most
\[
                m+\sum_{j=1}^n c_j
              \ \le\ m+\lfloor D/2\rfloor n .
\]
This is sharp for every \(m\ge1,n\ge0,D\ge1\), with the constant-only case having maximum one. In particular a convex donor (\(q_j''\ge0\) everywhere) does not increase the number of owner runs. For cubics this gives at most one per donor that has some strictly negative curvature, and zero for all others.

The choice of common nonlinear part is unambiguous up to an affine function; hence all \(q_j''\) and these curvature budgets are intrinsic to the owner fiber.

## Proof

Use the same affine-owner envelope \(F\) and bad-set components argument as in the cubic proof. A connected component of \(\{q_j\ge F\}\) strictly internal to an original affine-owner run contains a local maximum of \(q_j-\ell\), where \(\ell\) is that affine line. This difference is nonconstant: a constant polynomial cannot have a bounded component in the interior with negative values on both sides.

At a nonconstant polynomial's local maximum, its first nonzero Taylor term after the constant has even degree at least two and negative coefficient. Its second derivative is strictly negative at points arbitrarily close to the maximum on each side (or at the maximum itself for degree two). Thus the maximum belongs to the closure of \(\{q_j''<0\}\), even if it is a flat isolated tie of order four or higher. This is why the closure can be used without charging isolated nonnegative curvature zeros.

On each component of this closure, \(q_j''\le0\) continuously, so \(q_j-F\) is concave and its nonnegative set is an interval. At most one global bad-set component meets each such curvature component. Therefore donor \(j\) creates at most \(c_j\) internal bad components, increasing the run count by at most \(c_j\).

For \(D\le1\) all adjusted donors are affine, so \(c_j=0\). For \(D\ge2\) the nonzero second derivative has degree at most \(D-2\); the closure of its negative set has at most \(\lfloor(D-2)/2\rfloor+1=\lfloor D/2\rfloor\) components. Indeed, each gap separating two negative components contains a positive open interval, with distinct zero endpoints; for \(k\) negative components the \(k-1\) positive gaps supply at least \(2(k-1)\) distinct zeros. If the derivative is identically zero, the negative set is empty. This gives the claimed inequality.

## Sharpness in every degree

Put \(s=\lfloor D/2\rfloor\) and take the same \(m\) owner lines \(f_i(t)=2it-i^2\). If \(s=0\) use all donors as permanently dominated constants relative to \(f_1\). If \(s\ge1\), place \(sn\) disjoint intervals \([u_{jk},v_{jk}]\) in \((1,5/4)\), with pair \(u_{jk}<v_{jk}\) and \(k=1,\ldots,s\) increasing for each donor \(j\). Define
\[
                 q_j(t)=f_1(t)-
                 \prod_{k=1}^s (t-u_{jk})(t-v_{jk}).
\]
Its excess over \(f_1\) is positive precisely on those \(s\) bounded open intervals, negative elsewhere except their endpoints. All these intervals lie inside the first owner affine run, so the full bank splits it into \(sn+1\) strict owner runs, and all remaining owners still win once. The degree is \(2s\le D\), with exact rational choices.

For proper degree \(D\ge1\), add a common nonzero degree-\(D\) polynomial to all curves, choosing its leading coefficient to avoid cancellation. If \(D=0\), multiple distinct constant owners cannot all win; in that trivial case the correct sharp maximum is 1, rather than \(m\) for \(m>1\). The asserted formula for every \(m\) is for \(D\ge1\) (and also \(D=0,m=1\)). No proper-degree assertion is needed when \(D=0\).

For odd \(D\ge3\), distinct proper leading coefficients of the donors are possible after the common addition by perturbing them rationally by small distinct multiples of \(t^D\), preserving one strict sample in each owner component and each gap. The same sample robustness works for even \(D\) too. The original universal upper bound then supplies exact sharpness.

## Reproduction

Run `python3 degree-check.py`. The script uses exact polynomial multiplication over \(\mathbb Q\) and literal strict winner evaluations for many degrees and different owner/donor counts, before and after the proper-degree and distinct-leading perturbations.
