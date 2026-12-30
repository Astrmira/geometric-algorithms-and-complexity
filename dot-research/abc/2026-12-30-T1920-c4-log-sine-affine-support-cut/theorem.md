# Stronger 2k+1-way affine log-sine support cut for a physical length-ratio cycle

In every nondegenerate planar triangle the side ratio is the ratio of positive sines of opposite angles. A literal cycle of edge ratios therefore yields a product equality, or equivalently

    sum_i f(a_i) = sum_i f(b_i),   f(t)=ln sin(pi t), 0<t<1.

Here the angles a_i and b_i are affine rational chart rows in units pi. The exact positive sine-product box cut of the companion module already strengthens componentwise acute dominance. A still stronger branch exploits strict concavity f''(t)=-pi^2 csc^2(pi t)<0 on the whole (0,1), with no fold choice.

For each numerator angle select rational interval (l_i,h_i) strictly within (0,1), and choose an affine line L_i(t)=m_i t+c_i lying below f on [l_i,h_i]. For each denominator angle choose a rational tangency parameter t_i in (0,1) and a global affine upper line U_i(t)=M_i t+C_i>=f(t) on (0,1). Then for all physical equal-product cycles at least one of these at most 2k+1 nonstrict alternatives holds:

    a_i <= l_i OR a_i >= h_i for some i,
    OR sum_i L_i(a_i) - sum_i U_i(b_i) <= 0.

If none hold, every numerator lies in its certified secant domain and the last inequality is strictly violated, implying sum f(a)>sum f(b), impossible. Prefix partition regenerates the child cells from these rational affine rows. Equality of any threshold is handled by the nonstrict branch. Reversing the cycle sides is allowed. No cancellation or approximation of geometry is required.

## Exact rational affine lines

The included independent oracle regenerates every slope and intercept from the rational input thresholds.

- For each endpoint x in (0,1), get positive rational lower and upper bounds on sin(pi x) using the sine-box Taylor intervals. Optionally round outward to 10^-18 bounds to limit denominator growth. For a positive rational y, scale by an integer power of two to [1,2]. For z=(y-1)/(y+1) in [0,1/3], use the elementary series ln y=2 sum_{j>=0} z^(2j+1)/(2j+1); truncate at 24 terms with positive tail at most 2 z^49/[49(1-z^2)]. The same rational bound at y=2 encloses ln 2 for the rescaling. This gives exact rational lower and upper bounds on f(x).
- For the secant choose m_i as a downward 10^-6 rounding of the slope connecting the endpoint *lower* bounds. Choose c_i no larger than either endpoint lower bound minus m_i times its endpoint, again rounded downward. The affine line therefore lies below f at both endpoints, and by concavity throughout the closed interval.
- For a tangent, f'(t_i)=pi cos(pi t_i)/sin(pi t_i). At the acute reflected angle obtain rational cosine bounds by alternating Taylor at pi_lower times the angle and Lipschitz correction for the PI enclosure (and reflect the cosine sign if t_i>1/2). Combine positive sine bounds and positive Pi bounds to enclose the derivative. At t_i=1/2 derivative is exactly zero. Choose a rational slope M_i by rounding the midpoint of this derivative interval to 10^-6, with error E_i the maximum distance to its two endpoints. The global upper intercept is any C_i>=f_upper(t_i)-M_i t_i+E_i, rounded upward. Indeed by concavity f(t)<=f(t_i)+f'(t_i)(t-t_i), whose difference from the chosen line is bounded by the derivative error times |t-t_i|<=1, plus the function-value error. No input angle domain beyond (0,1) is needed for the upper line.

The numerical chooser merely selects local intervals and tangent parameters; the rational line generator is authoritative and does not depend on any numerical log. A candidate violating the aggregate row can often allow interval margins of order sqrt(log-product residual), whereas the product box needs first-order margins. This is local heuristic motivation, not a theorem on proof-tree size or a new global g8 bound. Even if no aggregate cut separates a candidate, the exact old search remains sound and unchanged.

See replay.py for independent exact support evaluations (rational angle samples) and literal physical cycles with independently enclosed actual triangle angles; every tested real physical cycle obeys all-cover alternatives. The abstract mixed-size cycle array from the preceding sine-box proof is also separated with a certified aggregate row. Integration into production atlas scripts is a separate stage and any resulting full proof must still be independently rechecked.
