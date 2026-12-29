# Two remaining mirror classes: a scalar AM–GM obstruction through 2.235

This **restricted** result excludes direction classes 21 and 30 (canonical 35619836) through G=447/200=2.235. It does not imply a global bound this large, since the other 29 classes need a separate exact proof. The preceding global proof at 2.12 remains valid. Use the geometric notation of source chapter `paper/geometric-transversals/chapters/05-seven-lower.tex` and companion `c4-seven-color-split.md`. Again K=G², h=t²∈(0,1), J=hr<r, and s<C/v<C≤K. Set κ=p/t>0, d0=(1−h)(r+κ), A=H′, B=L′. We retain the bound E=r+J(C−2)−2C+2tU≥T6,L.

## A=L: eliminate the entire class by a one-variable inequality

The actual geometry provides T0,L≤T6,L−d0≤E−d0. On the other hand, b=(a+t)/p>t/p and the quadratic p²+2Up+C is positive by positive definiteness, so

    T0,L=b(p²+2Up+C) > (t/p)(p²+2Up+C)
         = hκ+2tU+C/κ.

Cancellation of 2tU, and then rearrangement using h r=J, give the strong new inequality

    κ+C/κ < J(C−1)−2C.

This uses no sign assumption on U and does not discard the horizontal separation term d0. Independently, the winning-diagonal comparison gives K>1+ell because the two positive energy terms are nonzero. Since ell=(r+κ)/(s−r), one must have

    r < (1−1/K)s−κ/K < (1−1/K)C−κ/K.

As J<r and C>1, combine the last two displays:

    [1+(C−1)/K] κ + C/κ < (1−1/K) C(C−1)−2C.

By AM–GM, after division by C,

    2√[1/K+(1−1/K)/C] < (1−1/K)(C−1)−2.

The left side decreases in C while the right side increases, so C≤K forces

    2√(2K−1) < (K−1)²−2K = K²−4K+1.

For the fixed G=447/200 this is false. Specifically K=199809/40000, L=K²−4K+1=9554196481/1600000000>0, and the **exact** squared gap 4(2K−1)−L² is 779537602447216639/2560000000000000000>0. Thus the coloring A=L is impossible throughout the allowed g≤G range. All inequalities above use the fixed K as an upper distortion bound, so no monotonic extrapolation in g is required.

## A=H, B=L: no first-site lower estimate needed

Because B is exactly L, the previous exact energy comparison retains T1,L/T6,L without the unnecessary factor 1/K. In the notation of the color-split proof set κ=0 (a relaxation of the physical κ>0), omega=K and delta=K. Then q=r, A0=(K−1)s−Kr>0, and

    K A0 E > K r P_s + K(1−h)r(s−r).

Using E0=r+J(C−2)−2C, D=2s(K A0+K r), and N=K r(J s²+r C)+K(r−J)r s(s−r)−K r s A0 E0, this is tUrD>N. The hyperbolic metric bound gives (K−1)²U²≤(K−1)²C−K(C−1)². Therefore if N>0, squaring forces P<0 with P=(K−1)²N²−r J D²[(K−1)²C−K(C−1)²].

The same four-cube parametrization from the original residual proof with b0=K/(K−1), C=b0+(K−b0)x, s=b0+(C−b0)y, r=1+[(1−1/K)s−1]z and J=1+w(r−1) contains all physically admissible variables. Exact rational tensor Bernstein subdivision excludes the entire cube: N of degrees (5,4,3,1) has two positive leaves with minimum 7178629152012129/510778329620000; P of degrees (10,8,6,2) has four positive leaves with minimum 91662382485260684265934328992641/1043578008037589477377600000000. Independent direct factored evaluation on 240 and 2079 rational collocation sites respectively, then inverse Bernstein interpolation and binomial subdivisions, gave precisely the same fractions. No prior sign estimate for U or auxiliary bound on E/C is required in this simplified proof. The independent audit also verifies the exact scalar squared gap for A=L.

Run `node c4-seven-residual-2235-replay.js` and `node c4-seven-residual-2235-audit.js c4-seven-residual-2235-result.json`.

The principal improvement is geometric, not numerical: keeping the physical horizontal displacement of site 0 causes the mixed term 2tU to cancel out of the entire left coloring, while combining its lower energy with the crossing coefficient preserves κ instead of bounding it separately. The whole previously residual orientation type is excluded through 2.235; the global critical ratio remains open.
