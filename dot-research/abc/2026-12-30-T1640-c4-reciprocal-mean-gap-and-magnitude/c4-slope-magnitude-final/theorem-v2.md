# Reciprocal midpoint slope magnitude: three-way exact angular disjunction

In the cut-aligned middle/endpoint frames the literal slopes satisfy p=c m+b, q=a m-b with a,c>0 and ac-b²=1. Thus

    p+q=(a+c)m=(r+1/r)m,

where r>=1 is the true determinant-one principal stretch (the eigenvalues of Q are r and 1/r). The last identity follows from trace Q; it is independent of the rotation of the cut. If r∈[RL,RH] with 1<=RL<RH, then the trace lies in [A,B]=[RL+1/RL,RH+1/RH]. In the current eight-site refinement one can use the already proved global lower contrast 10 to take RL=15811/5000<sqrt(10) and RH=8101/2500>sqrt(21/2), hence a genuinely narrow trace interval; or use RL=1 without that prior lower bound.

For rational slope thresholds m*,p*,q* satisfying

    p*+q* < min(A*m*,B*m*),

an actual direction cannot simultaneously satisfy m>m*, p<p*, q<q*. Indeed the trace is positive and T*m>T*m*>=min(A*m*,B*m*). The opposite forbidden pattern m<m*,p>p*,q>q* follows if p*+q*>max(A*m*,B*m*). This holds for any finite non-cut slope; the common cut direction itself must be omitted.

Write theta(t)=1/2+atan(t)/pi, strictly increasing on finite slopes, and let [l(t),u(t)] be its rigorous rational enclosure rounded outward to millionths. The first forbidden pattern yields the exact covering disjunction

    theta_0 <= u(m*) OR theta_+ >= l(p*) OR theta_- >= l(q*).

The opposite pattern yields

    theta_0 >= l(m*) OR theta_+ <= u(p*) OR theta_- <= u(q*).

Violating every row would enforce the forbidden strict slope pattern. Each is a three-way prefix partition in the 88-coordinate chart, independent of the global phase, no grid or additional variables. The generator verifies the exact rational inequality and regenerates the three rational angle comparisons using elementary alternating-series atan enclosures and Machin's pi interval. The numerical candidate search merely chooses rational thresholds by monotonic bisection, then checks their exact condition and all row violations. This strengthens the earlier sign-only midpoint constraints; it is not itself a new global contrast theorem.

The replay independently chooses actual rational reciprocal SPD matrices with eigenvalues in the narrow interval, actual rational cut-aligned directions and rational slope thresholds. It verifies both exact trace/slope identities and all generated disjunctions by independent rigorous angle intervals. The conformal reciprocal pair at r=1 passes the earlier sign-only tests but fails the narrow trace interval derived from the prior G=10 exclusion. A second independent actual nonreciprocal triangular pair p=m, q=m/2 passes the sign-only midpoint and both-shift tests at m=1 while failing the magnitude relation even with RL=1.
