# Residual mirror classes 21/30: complete exclusion through 453/200=2.265

This is a new **restricted** rigorous bound for both orientations of the residual seven-site type, extending the old G=9/4 physical energy exclusion. It does not by itself establish a global bound at G=2.265: the other 29 classes require the corresponding complete angle certificates. Use the same pinned source geometry, notation and two-color decomposition as in `c4-seven-residual-2235.md`, `c4-seven-residual-225.md`, and `c4-seven-color-split.md`. Set G=453/200, K=G², m=1−1/K, h=t², J=hr, kappa=p/t, and C=C_L.

The two main improvements are to retain the dependence of the positive energy ratio on r in the A=L coloring, and to sharpen the E/C upper bound in A=H sufficiently to obtain a nonzero universal kappa lower bound. All numerical inequality certificates here are exact rational interval or Bernstein computations.

## 1. A=L: monotonicity eliminates J and r, leaving a two-dimensional exact proof

The earlier physical cancellation inequality and the crude owner-energy comparison give

    kappa+C/kappa < J(C−1)−2C,
    r < m C−kappa/K.

Write

    y=kappa+C/kappa,       r0=(y+2C)/(C−1).

Then r>J>r0 and r<rmax=mC−kappa/K. Combining these first inequalities as previously yields

    2 sqrt[1/K+m/C] < m(C−1)−2.

The left side decreases with C and the right side increases. At C0=49/10 the positive right side has smaller square than the left by the exact rational scalar test in the companion checker. Thus C>C0. The hyperbolic metric constraint gives

    U² <= C−K(C−1)²/(K−1)².

On [C0,K] its right side is decreasing, and its square-root upper bound at C0 is <7/10, as checked exactly. Also r0>=2sqrt(C)/(sqrt(C)−1)>=2G/(G−1)>7/2. The scalar upper inequality on (1+(C−1)/K)kappa + C/kappa from the same AM–GM argument implies 1/2<kappa<5 (coarse bounds, checked exactly).

For actual A=L, the owner energy comparison retains

    K > 1 + ell * (1+T1,L/(K T6,L)),
    ell=(r+kappa)/(s−r) > (r+kappa)/(C−r).

We dropped only the positive d0 term and used s<C. The lower bound T1,L>P_s=hs−2tU+C/s gives T1,L>J−2U_max+1, where U_max=sqrt[C−K(C−1)²/(K−1)²]. The upper bound T6,L<=E=r+J(C−2)−2C+2tU is bounded above by r+J(C−2)−2C+2U_max. Both the actual T6,L and the latter upper bound are positive. Its numerator lower bound is positive as well, since J>r0>7/2 and U_max<7/10. Thus

    T1,L/T6,L > [J−2U_max+1]/[r+J(C−2)−2C+2U_max].

For fixed r,C,Umax the derivative of this quotient with respect to J has sign

    r−3C+2+2U_max(C−1) <= −(3/5)(C−1)<0,

using r<C and U_max<7/10. Because J<r, replacing J by r decreases the lower bound, and both denominators remain positive along the interval. Put

    R(r) = (r−2U_max+1)/[r(C−1)−2C+2U_max].

Hence necessarily

    K > 1 + [(r+kappa)/(C−r)] (1+R(r)/K).

This right side is strictly increasing in r throughout the relevant physical interval. Indeed its nonconstant factor ell0=(r+kappa)/(C−r) has log derivative

    ell0'/ell0 = 1/(r+kappa)+1/(C−r) >= 1/(K−7/2)>1/2.

The denominator in R has the uniform lower bound

    r(C−1)−2C+2U_max > (7/2)(C0−1)−2C0 > 15/4.

Its derivative obeys R'(r)=[−3C+1+2U_max C]/[denominator]². The precise rational inequalities (3K−1)/(K(15/4)²)<1/4 and R>0 then give

    ell0'*(1+R/K)+ell0*R'/K > ell0*(1/2−1/4)>0.

Replacing r by r0 therefore yields the following necessary strict inequality (with C−r0>0):

    K > 1 + (r0+kappa)/(C−r0)
              * (1+(r0−2U_max+1)/(K*(y+2U_max))),

because r0(C−1)−2C = y. This is considerably stronger than bounding the entire positive energy ratio by a tiny universal eta.

### Two-dimensional exact interval exclusion

On C∈[49/10,K], kappa∈[1/2,5], the standard-library Fraction script `c4-seven-residual-2265-left-replay.py` bounds r0 by its monotonic decrease in C for fixed kappa and the minimum/maximum of kappa+C/kappa on the kappa interval. The minimum uses the two endpoints or the rigorous integer-square-root lower bound for the interior minimum at sqrt(C). It bounds U_max above by its value at the lower C endpoint (exact outward square root).

For every subrectangle, if lower(r0)>=upper(rmax) or lower(r0)>=upper(C), no physical point belongs there. Otherwise it evaluates a rigorous lower bound on the last displayed right side minus K, using lower(r0), lower(kappa), upper(C), upper(U_max), and upper(y) in the relevant positive terms. All intervals not decided by one of these checks are bisected dyadically along the larger normalized side. This produces the following complete cover:

    260 splits, 261 leaves, maximum depth 14.
    9 leaves exclude the physical interval entirely;
    252 leaves certify strictly positive inequality gap.

The minimal positive lower gap is the exact fraction

    667574574297251069707872965305319968135921 /
    40961965801054210026220739031169016602057240000.

The replay dynamically regenerates this exact finite tree and all scalar bounds; it uses no floating optimizer. The complete compact tree and counts are in `c4-seven-residual-2265-left-result.json`. This excludes A=L up to G=2.265.

## 2. A=H, B=L: nonzero kappa from a stronger exact E/C bound

Use the exact energy equations in `c4-seven-color-split.md` with omega=K, delta=K. First relax the positive kappa to zero and **only** certify N>0 on the resulting old closed four-cube. It has two positive Bernstein leaves (minimum 7799286874324329/545880273620000), so the strictly required tUrD>N implies U>0. No sign of the kappa-zero P is asserted.

The improved upper bound E=r+J(C−2)−2C+2tU satisfies E<C for 1<C<2, using r<C, J(C−2)<0 and 2sqrt(C)<2C. For 2<=C<=K use J<r<mC, t<1, to get

    E/C < m(C−1)−2 + 2 sqrt[C−K(C−1)²/(K−1)²]/C.

For B=7/5, the quantity B+2−m(C−1) is positive on this entire interval (its minimum at K is still positive). Squaring reduces the strict claim E/C<B to positivity of the quartic

    C² [B+2−m(C−1)]² − 4C + 4K(C−1)²/(K−1)².

The separate exact Fraction polynomial checker `c4-seven-residual-2265-E-replay.py` expands this after C=2+(K−2)x and certifies positive Bernstein coefficients on six dyadic intervals, depth five. Its exact minimum coefficient is

    654084423943296430720397795579222246549237 /
    32138740907898453074336808960000000000000000.

Thus E < (7/5)C for all physical C.

The actual A=H winner gives T0,H<T6,H, so the relative energy-ratio bound gives T0,L<K T6,L<=K E. Also b>t/p=1/kappa, and U>0 implies T0,L=b(p²+2Up+C)>C/kappa. Combining,

    kappa > C/(K E) > 1/[K*(7/5)] > 69/500.

The last exact rational gap is 884053/718231500. This retains a substantial positive first-site term, absent from the earlier residual proof at G=9/4.

Now substitute kappa0=69/500 in the identical A=H four-cube polynomial construction of `c4-seven-color-split.md` (as a *lower relaxation*, not an assumed equality of the physical kappa). Retaining that lower bound in q=r+kappa0, A0=(K−1)s−Kr−kappa0 and the improved cube lower limit (K+kappa0)/(K−1), the same geometric inequality tUrD>N remains necessary. The exact polynomial sign replay gives:

| Polynomial | Leaves | Max depth | Minimum coefficient |
|---|---:|---:|---|
| Preliminary N, kappa0=0 | 2 | 1 | 7799286874324329/545880273620000 |
| Retained N, kappa0=69/500 | 2 | 1 | 4625079558107331321/272940136810000000 |
| Retained P, kappa0=69/500 | 18 | 14 | 11785914834872416648958692360402590079952721/74496318281861516976100000000000000000000 |

The construction script `c4-seven-residual-2265-right-replay.js` generates the sparse exact polynomial and its tensor Bernstein subdivision. The **independent** direct factored point-evaluation and inverse-collocation audit `c4-seven-residual-2265-right-audit.js` recomputes the 240 exact grid points for each N and 2079 for P and reproduces all three stated positive rational minima exactly. It does not reuse the sparse polynomial arithmetic. Positivity of N and P contradicts the necessary tUrD>N under the same hyperbolic U bound.

## 3. Exact replay and scope

Run:

    python3 c4-seven-residual-2265-left-replay.py
    python3 c4-seven-residual-2265-E-replay.py
    node c4-seven-residual-2265-right-replay.js
    node c4-seven-residual-2265-right-audit.js c4-seven-residual-2265-right-result.json

All four were independently executed successfully with exact arithmetic. Their compact JSON results carry every subdivision and the stated rational minima, including the independent audit result. The two mirror classes 21/30 therefore cannot occur at any g<=453/200 by the actual physical energy geometry, including the endpoint. This improves the previous residual upper exclusion range 9/4 and is independent of the new angle wave proof. It does **not** claim any global lower bound higher than the other 29 classes' current complete checker. It also does not follow from the still-unresolved direct angle-relaxation residual charts, which were not needed.
