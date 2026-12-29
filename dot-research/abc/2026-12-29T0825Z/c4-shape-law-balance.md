# Shape laws: the exact meaning of balanced secants and rough fixed laws with linear nets

This result augments the curvature-endpoint theorem in the published shape-law chapter `paper/geometric-transversals/chapters/05-shape-law.tex` at pinned main revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`. The existing theorem gives the sharp curvature budget m_lambda=6−2λ²/3 for the whole class |g'|≤λ (0<λ<3), |g''|≤m_lambda, and the sharp whole-class Lipschitz endpoint modulus criterion. The new observation is a more flexible **individual-law sufficient condition** for linear primal and dual strong nets at that critical curvature. It does not contradict the sharp class-level bad-law result when the modulus is weaker.

## 1. Exact characterization of the balanced-secant hypothesis

Use the source shape quantities A=exp(2s−2g/3), B=exp(−2s−2g/3), and U=−B'/A'. At the critical curvature budget A'>0 and U is nonincreasing. Change parameter to y=A(s), a strictly increasing C¹ coordinate. Let nu be the nonnegative drop measure −dU in this coordinate. For an interval [a,b] in y, let S denote the source's chord secant −(B_F−B_E)/(A_F−A_E), the average of U over [a,b]. Fubini gives the exact identities

    S−U(b) = (1/(b−a)) ∫_[a,b] (y−a) dnu(y),
    U(a)−S = (1/(b−a)) ∫_[a,b] (b−y) dnu(y).

For nonzero nu([a,b]), divide each by the total mass. Thus the source's crucial balanced secant condition is exactly that the barycenter of the normalized drop measure lie in the interval [δ,1−δ] in normalized y coordinates, uniformly over sufficiently short intervals. Intervals with zero drop have S=U(a)=U(b) and are automatically balanced.

This is equivalent to each of the following **endpoint nonconcentration** formulations, with constants adjusted as needed:

* There exist 0<theta<1/2 and eta>0 such that the mass in either terminal theta-fraction of any sufficiently short interval is at most (1−eta) times its total mass.
* There exist C,alpha>0 such that for all 0<rho≤1, the mass in either terminal rho-fraction of any sufficiently short interval is at most C rho^alpha times its total mass.

Proof: if the barycenter is at least δ away from both endpoints, use theta=δ/2. Writing p for the mass fraction in the first theta portion, the normalized mean is at most p theta+(1−p). A mean at least δ gives p≤(1−δ)/(1−theta)≤1−δ/2. Reflect for the other endpoint. Conversely, a fraction eta outside the first theta segment contributes at least theta eta to the mean, and reflection gives the other bound. Iterating the terminal-theta mass inequality on nested intervals sharing an endpoint proves the power inequality with alpha=log(1−eta)/log theta and C=theta^(−alpha). Conversely choose theta small enough that C theta^alpha≤1/2. The source shape coordinate A' is continuous, bounded above and positively bounded below, so these conditions are equivalent to the corresponding uniform ones in the original parameter s after changing constants.

In particular a fixed law with this property satisfies the exact balanced-secant hypothesis used in the source's local coloring/anchor argument. Its linear O(R) upper bounds on both primal and dual strong-net sizes and hereditary linear union complexity follow unchanged, since the remainder of that argument uses only a fixed balance constant, monotonicity of U, and the normalized bounded shape chart. The equivalence here is to the balanced-secant mechanism, **not** a claim of necessity for all possible linear-net proofs.

## 2. A simple endpoint sufficient condition much weaker than Lipschitz curvature

Let e be a saturating endpoint with |g'(e)|=lambda and g''(e)=m=m_lambda, and put t=|s−e| and w(t)=m−g''(s)≥0 near that endpoint. Suppose w is nondecreasing in t and obeys a finite dyadic doubling inequality w(2t)≤D w(t) whenever both points lie in that endpoint neighborhood. No Lipschitz condition at t=0 is needed.

The source formula is

    −U' = [6U/(9−g'^2)] h,
    h=(m−g'')+(2/3)(lambda+|g'|)(lambda−|g'|).

At the left endpoint necessarily g'(e)=−lambda (positive g'' moves g' inward); at the right it is +lambda. By continuity g''≥m/2 in a sufficiently small neighborhood. Thus lambda−|g'| lies between mt/2 and mt, and the factor lambda+|g'| lies between lambda and 2lambda. The positive multiplier in −U' is bounded above and below. Therefore the local drop density is comparable to H(t)=t+w(t), with fixed constants.

H is nondecreasing and satisfies H(2t)≤E H(t), E=max(2,D). On any interval [a,a+l] in distance coordinates the half-to-three-quarter subinterval [a+l/2,a+3l/4] has length l/4 and lies at t≥(a+l)/2. Thus its H density is at least H(a+l)/E by monotonicity and doubling, while the total mass is at most l H(a+l). A fixed fraction ≥1/(4E) of H mass lies in this interval, away from both endpoints. The same conclusion holds for the actual drop density by comparability, and in A coordinates after bounded distortion. This proves balanced secants locally at e.

At every interior parameter, h>0: its vanishing would require |g'|=lambda and g''=m>0, contradicting the derivative test at an interior maximum or minimum of g'. At nonsaturating endpoints h>0 as well. Compactness on the complement of the saturating endpoint neighborhoods gives a positive lower bound on h there. Choosing a short fixed interval length and overlapping neighborhoods therefore gives one uniform balance constant for the whole fixed law. Hence if the above doubling deficit condition holds near all saturating endpoints, the fixed law has linear primal and dual strong nets.

### Two explicit very rough good laws

Choose the left-endpoint law with g'(0)=−lambda, g''(0)=m, and define g''(t)=m−w(t) on a sufficiently short interval, integrating twice. Any continuous w(t)→0 with 0≤w(t)≤m/2 makes this a valid C² law and preserves the two budgets after shortening. Two examples:

* w(t)=c t^alpha for any 0<alpha<1. It is nondecreasing, has doubling ratio 2^alpha, and g'' is not Lipschitz at zero.
* w(t)=c/log(e/t), w(0)=0 locally on a short interval (the e in this formula is Euler's base). This is nondecreasing, positive off zero and has finite dyadic doubling ratio log(e/t)/log(e/(2t)). It is not bounded by t^alpha for any alpha>0, so g'' is not Hölder at zero of any positive exponent.

Both give linear nets by the individual-law theorem. The second can even have third weak derivative not in L^p for any p>1, while the bad examples in the class theorem can have substantially stronger Sobolev regularity. This is a concrete distinction between raw smoothness and the distribution of curvature drop.

## 3. Monotone deficit alone does not guarantee balanced secants

A separate analytic control shows why the quantitative doubling condition matters. Define t_n=2^(−4^n), a_n=t_n^(1/4), and ramp width d_n=t_n^(3/2). Let a continuous nondecreasing w start at zero, rise linearly from a_(n+1) to a_n on [t_n,t_n+d_n], and stay at a_n until the next larger ramp begins. These countably many ramps and plateaus fit disjointly near zero; w→0 there. This defines a valid C² endpoint law after integrating g''=m−w and choosing the final interval short enough.

For the model density H=t+w on J_n=[0,t_n+d_n], the mass before its final ramp is at most t_n²/2+a_(n+1)t_n = (3/2)t_n² because t_(n+1)=t_n^4 and a_(n+1)=t_n. The mass of the final ramp is at least a_n d_n/2=t_n^(7/4)/2. Hence the earlier mass divided by ramp mass is at most 3 t_n^(1/4)→0, while d_n/t_n=t_n^(1/2)→0. The normalized drop barycenter tends to the right endpoint. Actual −U' is comparable to H, so the same concentration persists; the A coordinate also has bounded positive derivative. Therefore no uniform balance constant exists. The standard-library exact control script checks these mass estimates at six nested rational dyadic scales and doubling of the good sqrt-deficit model at sixteen scales.

This last control establishes failure of the *balanced-secant proof hypothesis* for one monotone-deficit C² law; it is not a demonstration of a superlinear net-size lower bound for that particular staircase law. It shows why individual-law sufficient conditions should track concentration or doubling rather than just monotonicity of g''.

Replay `python3 c4-shape-law-balance-controls.py`. The exact barycenter identities and equivalences above are analytical and do not depend on finite experiments.
