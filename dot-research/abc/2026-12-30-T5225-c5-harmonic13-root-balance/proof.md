# C5: symmetric 1,3 harmonic curve, exact six-root balance criterion and nearuniform safe-five theorem

## Geometric context

The real spherical curve
X(theta)=(alpha cos theta, alpha sin theta, beta cos(3 theta), beta sin(3 theta)),
alpha,beta>0, alpha^2+beta^2=1,
is the four-dimensional symmetric moment curve up to fixed coordinate scaling (the symmetric moment curve and its local neighborliness are classical; see Barvinok, Lee, Novik, *Neighborliness of the symmetric moment curve*, arXiv:1104.5168). In contrast to a general degree<=5 closed algebraic curve, six strict crossings are possible. The two-frequency template is also natural from the project's independent C7 construction, but the C5 omission problem is different. The result below is a new elementary zero-coefficient criterion for strict three-point cap traces of a finite cyclic stock on this curve, and a sufficient omission theorem. It does not resolve all angular distributions or unrestricted H(16,3).

An affine cap score evaluated on the curve is exactly a real trigonometric function
f(theta)=a_0+a_1 cos theta+b_1 sin theta+a_3 cos(3 theta)+b_3 sin(3 theta).
The second harmonic is missing. A triple is called cyclically separated if no two of its labels are neighbors in the complete cyclic order of all labels, so its three positive runs are isolated. We first discuss unsigned strict affine caps, which include all ordinary ball triples after projection from any common excluded pole.

## 1. Exact root-closure condition for separated triples

For a cyclic stock with at least six labels, a cyclically separated triple is a strict affine cap **iff** one can choose a root in each of its six incident open angular gaps (immediately before and after each of its three isolated selected labels) such that the six corresponding unit complex numbers sum to zero.

Necessity: The strict sign pattern changes at each of those six gaps, hence by continuity has a distinct real zero in each. The complex polynomial P(z)=z^3 f(theta), z=e^(i theta), has degree at most six. It has at least six distinct nonzero roots on the unit circle, so degree exactly six, exactly the chosen six roots, all simple. Its z^5 coefficient is zero because the second harmonic is missing. Vieta gives sum of the six roots zero.

Sufficiency: Given six such roots z_j=e^(i a_j), define the monic degree-six product Q(z). Its z^5 coefficient vanishes by their zero sum, and its z^1 coefficient also vanishes since all roots have modulus one and sum of their reciprocals is the conjugate zero sum. On the unit circle the function
z^(-3) Q(z) = (2 i)^6 exp(i sum(a_j)/2) product_j sin((theta-a_j)/2)
is real-valued up to a fixed nonzero complex phase. Multiply by an appropriate nonzero scalar to obtain real trigonometric f of degree three with both second-harmonic coefficients zero. It has precisely these simple roots, its sign changes at each, and the global sign is chosen to make the desired isolated labels positive. All labels are strict because roots lie in the open gaps, and there are no other zeros. Therefore it is an affine cap score on X (both alpha and beta nonzero). This is a statement about separated triples, not all possible triple run patterns. The converse is unsigned, not a common-pole claim.

The same necessity (six replaced by 2k) holds for a degree-k trigonometric function missing its (k-1)-st harmonic when exactly k isolated positive runs require all 2k zeros. For k>3 a root sum condition need not suffice because other harmonics may also be absent.

## 2. Strict geometric omission tests from unit-vector cancellation

If the six incident root gaps all lie in an open semicircle, their selected unit vectors cannot sum to zero. Thus that separated triple is absent.

More generally consider any pair i,j of the three isolated selected labels. Each contributes a pair of root unit vectors with sum R_i. If the previous and next angular gaps of i have lengths l_i,r_i and l_i+r_i<pi, then 
|R_i| >= 2 cos((l_i+r_i)/2),
and its argument lies between theta_i-l_i/2 and theta_i+r_i/2. This follows by writing the two roots on either side of theta_i:
e^(i a)+e^(i b)=2 cos((b-a)/2) e^(i(a+b)/2),
with b-a bounded by l_i+r_i and positive cosine. If the argument intervals for R_i,R_j have representatives in one interval of total width D<pi, then projection onto its midpoint yields
|R_i+R_j| >= (2 cos((l_i+r_i)/2)+2 cos((l_j+r_j)/2)) cos(D/2).
If this lower bound is strictly greater than 2, the third pair sum has magnitude at most 2 and cannot cancel it. Hence the triple is absent. This is a finite geometric sufficient absence test, without solving the full root equation.

One can use either test for every triple in a five-label set with no cyclic adjacencies. The set is then safe for all affine caps and consequently for ordinary balls from any excluded pole.

## 3. Explicit open nearuniform subclass at N=16

Suppose there are sixteen cyclically ordered sample parameters, and every cyclic gap has length at most
Delta = pi/8 + 1/1000.
Then **every five-label set of alternating indices i,i+2,i+4,i+6,i+8 (indices modulo 16) is safe** for all unsigned affine caps.

Take any triple from those five. Two of its three positions in the ordered five differ by at most 2 (otherwise all successive position differences >=3, impossible in an interval of 5 positions). Hence the angular index difference of that pair is at most four gaps, and the two root-pair direction intervals have total span D<=5 Delta. Individual root-pair magnitudes at least 2 cos Delta by the preceding bounds. Since 5 Delta<pi, their sum has magnitude at least 4 cos Delta cos(5 Delta/2)>2. This contradicts the required cancellation.

For explicit rigorous numerical margin in the last inequality, at pi/8:
cos(pi/8)>23/25 and cos(5pi/16)>11/20, by the usual half-angle radicals (both positive; compare squares). Thus 2 cos(pi/8)cos(5pi/16)>253/250=1.012. The absolute derivative of 2 cos x cos(5x/2) is bounded by 2+5=7. Increasing x by 1/1000 retains a value >1.005, as required. All sixteen cyclic starts give distinct safe fives. The same proof applies to any run of nine consecutive labels whose ten surrounding gaps (including the two outer neighbor gaps) satisfy this bound, regardless of remaining gaps, if its alternating five has no cyclic adjacency.

Another sufficient regime is any stock with eleven consecutive labels in an open semicircle: take every second among the nine interior labels (five labels); their six incident crossing gaps lie in that semicircle for every triple, so no separated triple can be a cap. These are sufficient angular regimes, not a universal six-root exclusion.

## 4. Exact physical controls and full trace enumeration

The data uses alpha=3/5,beta=4/5 and rational unit complex parameters (1-u^2,2u)/(1+u^2), including u=infinity when needed. Each corresponding XYZ sphere point is rational, and the fixed north pole (0,0,0,1) is distinct. For the first stock all 16 adjacent dot products are exactly >=9237/10000 and forward cross products positive. This implies every gap < pi/8+1/1000: cos(pi/8)<924/1000, sin(pi/8)>3/8 (half-angle radicals), and Taylor's inequality for cosine gives cos(pi/8+1/1000)<0.924-0.000375+0.0000005<0.9237. The exact checker confirms all 16 rotating alternating five sets contain no unsigned triple. The nearuniform stock is not assumed exactly antipodal.

The second stock has a cluster of seven consecutive angular points in an open halfcircle, with labels 1,3,5 selected. Their six incident gaps are confined there and this particular separated triple is absent even as unsigned cap. The third stock confirms six strict crossings really can occur: the cap 2 cos(3 theta)-1>0 selects exactly labels 4,9,14, separated by strict negative labels. Its normal on the actual sphere is (0,0,5/2,0), intercept 1; its north-pole image is an actual ordinary ball with rational center and squared radius. All 16 direct ball powers checked exactly. A degree<=5 argument alone would incorrectly rule out this positive control.

verify.py independently enumerates the entire strict unsigned and north-excluded cap catalogue using integer homogeneous rows and all rank-four support kernels in the five-dimensional coefficient space. For any sign chamber with a strict solution, its weak signed polyhedral cone is pointed because the homogeneous rows span rank five. Each weak extreme ray is a support kernel of four independent rows; conversely a combination of admissible weak extreme rays yields a strict sign pattern exactly when every label strict on at least one ray. The code collects the union of strict labels for every candidate triple and accepts iff the union contains the full stock (and pole if included). This handles extra zero degeneracies, not just generic arrangements.

Exact results (unsigned triples / ordinary triples, unsigned safe fives / ordinary safe fives): nearuniform 160/157,400/451; clustered 174/165,406/488; positive-separated 166/161,419/471. Total 12586 independent rank-four support checks and 16 direct ordinary-power checks. The two replays are byte-identical.

Exploratory angular optimization of the 1,3 and 1,5 templates and the full Clifford-torus two-angle template did not improve the current seven-safe-five genuine unrestricted stock; this is not a mathematical bound and is not needed for the results here. A wider angular omission theorem remains open, as does free H(16,3).
