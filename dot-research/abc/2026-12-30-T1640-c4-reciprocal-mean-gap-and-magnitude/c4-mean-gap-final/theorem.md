# Sharp reciprocal mean angle-gap envelope, all direction pairs

Let two determinant-one endpoint quadratic forms be Q and Q^{-1} in the middle Euclidean frame, and let their principal stretch be r>=1 (eigenvalues r,1/r of Q). For any two projective directions with forward oriented middle angular gap A in [0,1], in units of pi, let B,C be the corresponding forward endpoint gaps. With q=(r+1/r)/2, define f_t(A)=1/2+atan(t tan(pi(A-1/2)))/pi, extended continuously at A=0,1. Then

    min(f_q(A), f_{1/q}(A)) <= (B+C)/2 <= max(f_q(A), f_{1/q}(A)).       (1)

For every fixed r and A both endpoints are attainable by the choice of orientation of the starting direction relative to the principal axes. This is a property of arbitrary two directions, not just a fixed atlas cut. In particular the signs of A-1/2 and (B+C)/2-1/2 coincide, including zero.

## Proof

Align the starting direction in all three frames as the common cut. Write the finite slope m=-cot(pi A), and endpoint slopes p,q_s. As in the reciprocal middle-frame lemma, for the rotated Q=[[a,b],[b,c]],

    p=c m+b, q_s=a m-b,
    ac-b²=1, a+c=2q.

Hence p+q_s=2q m, while their difference d=(c-a)m+2b satisfies

    d² <= [(c-a)²+4b²]*(1+m²) = 4(q²-1)(1+m²).

Therefore

    m²-(q²-1) <= p q_s <= q² m².

For m>0 the complex number (1+i p)(1+i q_s) has strictly positive imaginary part 2q m and real part 1-p q_s in [1-q²m²,q²-m²]. Its argument in (0,pi) is atan(p)+atan(q_s), since this sum has the same sign as p+q_s and lies in (-pi,pi). At fixed positive imaginary part argument decreases strictly with real part. The two extreme real parts are those of (1+i q m)^2 and (q+i m)^2, with the same positive imaginary part. Thus

    atan(m/q) <= (atan(p)+atan(q_s))/2 <= atan(q m).

For m<0 the same argument is sign-reversed by conjugation (or simultaneous slope negation), and for m=0 the angle sum is zero. This proves (1); the degenerate gaps 0,1 follow by continuity. Equality at the upper product bound corresponds to d=0, and equality at the lower product bound to the vector (c-a,2b) parallel to (m,1). As the cut rotates, this coefficient vector ranges around the entire circle of radius sqrt((r+1/r)^2-4). Both choices are attainable for every finite m (r=1 is trivial); at a horizontal or cut gap both bounds agree. This establishes sharpness without optimizing any particular stock.

## Exact universal affine rows

If r<=R, put Q0=(R+1/R)/2. The interval (1) continues to hold with Q0 since its lower/upper bounds widen monotonically in q>=1. For a nonnegative rational slope s, set

    H(s)=max over a∈[0,1], t∈{Q0,1/Q0} [f_t(a)-s a].

This is the sharp affine upper intercept for the mean gap. The lower intercept is 1-s-H(s) by f_t(1-a)=1-f_t(a). The maximum can be certified without sampling: at each t the only finite stationary values have m²=(t-s)/(t(st-1)), when this quantity is defined and nonnegative; also include both endpoints and m=0. Exact rational square-root brackets and monotone atan enclosures yield a rational upper intercept (outward rounded to millionths). Constant/degenerate derivative cases are covered by the endpoints. Thus every known directed angle-gap pair obeys both universal affine rows

    (B+C)/2 - s A <= H(s),
    -(B+C)/2 + s A <= H(s)+s-1.

These can be appended directly as base necessary rows, not as disjunctive assumptions. They are specific to reciprocal endpoint maps and can be much sharper than applying individual metric distortion rows separately. Appending them to an existing exact proof requires only a lossless old-suffix row-index shift, with every old and new row identity independently checked.

## Exact two-way nonlinear envelope cuts

For a rational threshold m*, let [a_lo,a_hi] enclose theta(m*) and [L,H] enclose the corresponding two mean bounds at Q0. The true mean endpoint gap is increasing as a function of the forward middle gap for fixed maps and starting direction (both endpoint gaps are strictly increasing). Therefore either of

    A >= a_lo OR (B+C)/2 <= H,
    A <= a_hi OR (B+C)/2 >= L

is a globally valid two-child covering disjunction; actual A below the first threshold cannot exceed its mean upper bound, and actual A above the second cannot fall below its mean lower bound. Use the exact common angle-order proof for the chosen directed gap A=theta0_j-theta0_i+k, k in {0,1}; the endpoint gaps use the same wrap. At m*=0 this gives the exact same-half pair sign condition. The row generator verifies the threshold and constructs these rational affine prefix alternatives without any phase-grid or lower-bound assumption.

## Controls

The replay independently constructs rational reciprocal SPD forms with varied cut orientations and slopes, checks literal product bounds and mean-angle brackets, and tests the analytic affine support rows and two-way cuts using rigorous rational atan intervals. Sharp equality in both product endpoints is independently checked at rational slopes with rational sqrt(1+m²), so the extremal orientations themselves have rational matrix entries. These are necessary geometric conditions, not a new global eight-site contrast result before full proof coverage.
