# The remaining seven-point mirror classes: exclusion through 53/25

**Restricted statement:** G=53/25=2.12 excludes the direction classes 21 and 30 (common canonical ID 35619836). The proof strengthens the previously verified 2.068 exclusion by using the actual two possible edge colorings separately and by retaining information about the first site's position. This is not on its own a global bound: the other 29 direction classes require their own certificates at the same G.

Use the notation, incidence, crossings and quadratic normalization of the pinned main chapter `paper/geometric-transversals/chapters/05-seven-lower.tex` (revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`) and the previous residual proof `c4-seven-orbit.md`. Put K=G²<9/2, 0<h=t²<1, J=hr, with v<r<s<C/v<C≤K and J>v>1. We retain the improved upper bound

    0<T6,L≤E=r+J(C−2)−2C+2tU.

The former argument gives tUrD_old>N_old using the original cube with lower endpoint K/(K−1). To establish the sign U>0 before any further argument, replay only its N_old polynomial at the new G=53/25, with the retained term (C−1)(r−J). Its four positive Bernstein leaves give lower bound 14025337/4769856>0. D_old>0, hence U>0. This does not use (nor claim) positivity of the old P.

## 1. A bound on E and a nonzero lower bound for p/t

The hyperbolic metric constraint (base chapter) gives

    U²≤C−K(C−1)²/(K−1)²,       p=(a+t)/b>0,

and the previous argument gives r<(1−1/K)s<(1−1/K)C. If 1<C≤2 then E≤r+C−2−2C+2√C<2√C−2<C. If 2≤C≤K, use J≤r and t≤1:

    E/C ≤ (1−1/K)(C−1)−2+2U/C
        ≤ (7/9)(C−1)−2+2√[C−(18/49)(C−1)²]/C.

Here 1−1/K≤7/9 and K/(K−1)²≥18/49 for 1<K≤9/2. The last expression is <1. The right side of 2√[C−(18/49)(C−1)²] < C(3−(7/9)(C−1)) is positive (3−(7/9)(C−1)≥5/18). Squaring reduces the claim to positivity of

    B(C)=C²[3−(7/9)(C−1)]²−4C+(72/49)(C−1)².

All degree-four Bernstein coefficients after C=2+5x/2 are positive: 52480/3969, 129095/7938, 335665/23814, 1345/504, 25/16. Thus E<C. The bound is a rational certificate independent of the orbit enumeration.

Write A=H′, B=L′ for the metrics supplying 03,04 and 16, respectively; they are distinct. From the physical winner 04,

    T0,A≤T6,A−d0,     d0=(u−t)(p+r0)=(1−h)(p/t+r)>0.

The ratio T0/T6 can change by a factor at most K. Therefore T0,L<K T6,L≤K E<K C. Since p=(a+t)/b implies b>t/p, and U>0 gives T0,L=b(p²+2Up+C)≥bC>Ct/p, obtain p/t>1/K>2/9. If A=L, its own inequality gives T0,L<T6,L≤E<C, and consequently the stronger p/t>1.

## 2. Avoid combining mutually exclusive worst cases

The actual winner 16 supplies the lower inequality T0,B≥(1+ell)T6,B+ell T1,B, with ell=(p+r0)/(s0−r0)> (r+kappa)/(s−r). The ratio change between A and B yields

    K≥1+ell+ell T1,B/T6,B + K d0/T6,A.

There are only two coloring cases, and importantly one of the two terms is exact in metric L in each case:

* A=L: T6,A=T6,L, T1,B/T6,B≥T1,L/(K T6,L), kappa=1.
* A=H, B=L: T1,B/T6,B=T1,L/T6,L, T6,A≤K T6,L, kappa=2/9.

The last inequality for a single energy uses the unit horizontal vector normalization, as in the source chapter. Let q=r+kappa, A0=(K−1)s−Kr−kappa. In case A=L set omega=1, delta=K²; in case A=H set omega=K, delta=K. Combining the respective exact term with T1,L>P_s=hs−2tU+C/s>0, T6,L≤E and d0>(1−h)q gives

    K A0 E > omega q P_s + delta (1−h) q(s−r).

In particular A0>0 and r<[(K−1)s−kappa]/K, so the lower bound on s and C improves to (K+kappa)/(K−1). Substituting h=J/r and E yields tUrD>N, where

    D=2s(K A0+omega q)>0,
    E0=r+J(C−2)−2C,
    N=omega q(J s²+r C)+delta(r−J)q s(s−r)−K r s A0 E0.

Since (K−1)²U²≤(K−1)²C−K(C−1)², positivity of N and

    P=(K−1)²N²−r J D²[(K−1)²C−K(C−1)²]

is impossible for a realization. We prove those signs on the entire closed cube, not on just sampled feasible points, using

    b0=(K+kappa)/(K−1), C=b0+(K−b0)x,
    s=b0+(C−b0)y, r=1+([(K−1)s−kappa]/K−1)z,
    J=1+w(r−1),        x,y,z,w in [0,1].

This covers the strict physical inequalities in each case without imposing artificial lower bounds on b or f.

## 3. Exact replay

The sparse rational polynomial construction yields degrees (5,4,3,1) and (10,8,6,2). An independent checker uses exact factored evaluations and inverse Bernstein collocation instead of polynomial multiplication, then evaluates the subdivisions by direct binomial identities. All minima agree exactly.

| Polynomial | Leaves | Minimum certified coefficient |
|---|---:|---|
| Preliminary N_old | 4 | 14025337/4769856 |
| A=L, N | 3 | 4823053/596232 |
| A=L, P | 5 | 8691228751921/88873149456 |
| A=H, N | 2 | 37863242090003/2173265640000 |
| A=H, P | 2 | 239729814085440058349987809/1180770885501152400000000 |

The independent check separately inverts the degree-four collocation system for B(C) and reproduces all five positive quartic coefficients. It uses 240 rational evaluations per N and 2079 per P. Run `node c4-seven-color-split-replay.js` and `node c4-seven-color-split-audit.js c4-seven-color-split-result.json`. The proof is for both actual colorings of the residual unoriented type, hence handles both reflected oriented classes. The full open problem still requires excluding all other direction types (or a direct global argument).
