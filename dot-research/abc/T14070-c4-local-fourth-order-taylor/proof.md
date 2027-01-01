# A rigorous preconditioned fourth-order logarithmic exclusion neighborhood in C4 chart4/123

This extends (and does not replace) the previously certified axis-aligned local polynomial cube of radius 1e-4. It is a local exact certificate against any chart4/123 complete-pair physical stock of contrast <=39.8; it does not establish that the isolated algebraic KKT solution is the global minimum, and does not itself prove all-chart G39.8.

## Physical necessary objective

Let U_q,V_q be the positive magnitudes of the two signed rank-four minors of the eight active crossing quadruples, as in the independently validated rational KKT packet. The four low and four high walls are the literal tuple lists in the checker. Each ratio r_q=U_q/V_q is strictly positive. If the physical contrast is <=G then max r_q/min r_q<=G^2, so for ANY two families of strictly positive weights w^−,w^+ with each sum exactly 1,

 F(p)=sum_{high} w_q^+ log(U_q/V_q) - sum_{low} w_q^− log(U_q/V_q) <= 2 log G.

The weights are rounded positive integers normalized separately on both groups; no exact KKT identity is required in this proof. The point p0 is the rational 17-digit center of the actual chart123 stock. The raw signed polynomial wall magnitudes are fixed by this center and shown to retain their signs throughout each neighborhood below.

## Exact fourth-order model

Set p=p0+L t, where L is an explicitly supplied invertible rational 12×12 matrix, and impose |t_j|<=R. We certify two different boxes in these coordinates, namely basis R=23/5000 and symmetric R=41/10000. The matrices were suggested by numerical Hessian information but are not trusted: their rational entries and exact inverse are checked, and the following complete inequalities are rational.

For each of the 16 positive minor polynomials D, expand it exactly in t to degree four and normalize by D(p0)>0:
 D(p0+Lt)/D(p0)=1+u_1+u_2+u_3+u_4.
Here u_j is homogeneous of degree j. Set a_j=R^j times the sum of absolute coefficients of u_j, U=sum a_j. The checker verifies U<1, hence D>0 everywhere in the box. With signed weights, sum the exact homogeneous polynomials of degree 1–4 of log(1+u), obtained from u−u²/2+u³/3−u⁴/4. They are
 H1=u1, H2=u2−u1²/2,
 H3=u3−u1u2+u1³/3,
 H4=u4−u1u3−u2²/2+u1²u2−u1⁴/4,
 combined with the signed weights across all 16 forms. This exact combination retains cancellation across distinct actual wall polynomials.

For each form separately, the discarded terms in powers u^k (k=1..4) of total degree >=5 have absolute bound the degree>=5 coefficients of (sum a_j z^j)^k at z=1, divided by k. The infinite remainder of the logarithm series has absolute bound U^5/[5(1−U)]. Multiply by the absolute signed weights and sum to obtain E. This bounds the full unexpanded remainder pointwise; the checker computes it exactly.

Let C_j be the absolute coefficient sum of the combined homogeneous degree-j polynomial H_j. The checker proves H2(t)>=d||t||_2² with d>0 by the rational diagonal-dominance lower bound using 2|t_i t_j|<=t_i²+t_j². For j=3,4, |H_j(t)|<=C_j R^{j−2}||t||², since any two factors of any monomial have absolute product <=||t||². Therefore
 F(p) >= F(p0) − C1 R − E − max(0,C3 R+C4 R²−d) * 12 R².
The base F(p0) is bounded below by exact atanh-series rational log enclosures, with outward 10^-30 rounding for each log. The target 2 log(199/5) is bounded above the same way. Subtraction yields strictly positive certified remainders of approximately 1.6676720e-5 (basis) and 2.2203460e-5 (symmetric), with exact lower rational bounds in the replay. Thus neither neighborhood contains a physical chart123 stock of contrast <=39.8. No derivative interval heuristic or floating approximation is used in the certificate.

## Exact transfer from a rank/ratio-cone domain, if used

The optional checker function ellipsoid_include tests whether an entire weighted rank-cone leaf lies inside one of these certified boxes. On each axis, divide the gap vector by its total span (positive). In the fixed T2300 gauge, each of the six free normalized coordinates is a literal prefix or suffix sum of gaps divided by that total, with orientation handled by the stored axis order. Every linear combination of the six coordinates is consequently a ratio of linear forms, with positive denominator. On a finitely generated nonnegative cone it lies between the minimum and maximum over its generating rays: use weights proportional to each ray's contribution to total span. Invert supplied L exactly. Each row of t=L^{-1}(p−p0) splits as an x-only linear form plus a y-only linear form minus a fixed rational constant. Compute the exact minima/maxima on the two cone ray sets independently, add/subtract constants, and check that the resulting entire interval is contained in [−R,R]. This is sufficient for every true physical stock in the leaf, regardless of inter-axis correlations. It may be conservative. A branch can be counted closed by this theorem ONLY if its exact cone-ray inclusion succeeds AND its parent path has complete valid branch coverage. This standalone packet does not assert a new globally closed original rank path.

Replay: python3 check.py [packet.json]. Standard library only. The packet's numerical-looking matrices are exact rational data. Scope is the two explicit local boxes and exact optional inclusion theorem.
