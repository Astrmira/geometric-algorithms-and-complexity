# C4 exact shape-palette min-max on elliptical carriers; quartic separation on one fixed rotated rational oval

Let the stock lie on any fixed nondegenerate ellipse parameterized by
    X(theta)=o+p cos(theta)+q sin(theta), det(p,q)!=0.
The queried ellipses are co-axial E(r,h,v,W): r(x-h)^2+(y-v)^2<W, positive shape coefficient r and W>0. Translation of the carrier origin o does not affect the second harmonics, so take o=0 below. This theorem concerns the minimum number of shape coefficients needed to reproduce every relevant Boolean trace, not point-hitting nets.

## 1. Exact second-harmonic phase criterion

On the carrier, the residual of a query ellipse is the real trig polynomial
    f(theta)=A(r) cos(2theta)+B(r) sin(2theta)+C cos(theta)+D sin(theta)+E,
where the complex second-harmonic vector is
    V(r)=A+iB = r v_x+v_y,
    v_x=((p_x^2-q_x^2)/2, p_x q_x),
    v_y=((p_y^2-q_y^2)/2, p_y q_y).
At fixed r the real lower coefficients C,D,E are arbitrary: the translation terms in x,y induce an invertible map onto the two first harmonics (p,q independent), and the constant is adjusted by W. A desired polynomial with a strictly negative stock point yields W>0 by completing the square. Empty and full traces have trivial physical realizations.

Every strict trace is the empty trace, the full stock, a single proper cyclic block, or two nonempty separated cyclic blocks. This follows from the degree-2 trig root bound of four per period, counting multiplicities; identically zero yields the empty strict trace only. Boundary equality on a finite stock can be made strictly equivalent by an infinitesimal radius change.

For a two-block trace, fix the angular cut at any positive-sign stock point outside the two negative blocks. Use lifted angles in one turn from that cut. The four sign-changing gaps are disjoint intervals G_i=(l_i,u_i), in cyclic order, with all roots strictly inside under strict realization. A degree-2 trig polynomial realizing the trace has four distinct roots alpha_i in those gaps and necessarily
    f(theta)=K product_{i=1}^4 sin((theta-alpha_i)/2), K>0.
Indeed in the complex variable exp(i theta) both polynomials become degree-at-most-four ordinary polynomials after multiplication by exp(2i theta), and four distinct roots fix them up to scalar. The product is positive on the cut side, negative in exactly the prescribed alternating blocks, so K>0. Its second harmonic complex vector has phase sum_i alpha_i/2 modulo 2pi (the positive scaling does not change phase; expanding all four sine factors gives the coefficient of exp(2i theta) as exp(-i sum alpha_i/2)/16). Conversely, any choice of four roots with this phase can be positively scaled to match nonzero V(r); the arbitrary lower coefficients make it an actual ellipse. Positive samples ensure the sign assignment, negative stock points ensure W>0.

Therefore the exact legal shape set for a given two-block trace is
    arg V(r) in (L,U) mod 2pi,
    L=(sum l_i)/2, U=(sum u_i)/2.
This condition excludes V(r)=0. The arc has length 0<U-L<=pi since four stock gaps are disjoint subintervals within a full turn. Equivalently, for w_lo=(cos L,sin L), w_hi=(cos U,sin U), the two strict linear inequalities
    det(w_lo,V(r))>0, det(V(r),w_hi)>0
are necessary and sufficient. At arc width pi the inequalities coincide. Consequently every two-block trace has a single open interval of feasible r>0 (possibly empty): intersect these two affine half-line conditions with positivity. This argument needs no generic position, no monotonicity assumption about the carrier, and no approximate angle evaluation. Moving the cut to another positive-sign stock point shifts two or four root lifts by 2pi, preserving the phase modulo 2pi.

Each single cyclic block can be represented at every r>0. Choose two boundary gap roots alpha<beta<alpha+2pi, let mu=(alpha+beta)/2, delta=(beta-alpha)/2. The real first-harmonic polynomial cos(delta)-cos(theta-mu) has exactly the desired negative arc. Multiply by M+a cos(theta)+b sin(theta) with M>sqrt(a^2+b^2). The second harmonic convolves the nonzero first-harmonic complex coefficient u of the first factor with a+ib, giving u(a+ib)/2. Choose a+ib=2V(r)/u, then choose M as above; the sign pattern is unchanged and the arbitrary lower harmonics are physically realized. The case V(r)=0 is included (a=b=0).

## 2. Exact palette optimization for any elliptical carrier

Enumerate the O(n^4) possible two-block cyclic traces (four distinct stock gaps, two alternating signs). Compute their feasible r intervals. For an allowed r interval J, retain those with nonempty intersection with J, and filter further for any desired heavy-depth or selected-trace requirement. The minimum palette is exactly the maximum number of mutually disjoint such windows, with a floor of one if any trace is required. As in the hyperbola interval-piercing theorem, sorted upper-endpoint greedy gives an equal-size feasible palette and disjoint witness packing. This works for touching open intervals and singleton J. For a prescribed finite allowed ratio set use the analogous greedy piercing of ordered candidate subsets.

For rational p,q,o and rational stock, use the invertible carrier basis to recover rational unit-circle coordinates (c,s) of each stock point. In coordinates with cut at a chosen outside point, rational half-angle direction for the lifted relative angle theta in [0,2pi] is (1+c,s) for s>0 and its negative for s<0 (to keep the half-angle in [0,pi]); at theta=pi use (0,1), at endpoints use (1,0) or (-1,0). Products of the four complex half-angle directions give rational positive scalar multiples of w_lo,w_hi. Rotate the carrier basis by the rational cut unit vector. Then both affine inequalities in r have exactly rational coefficients. With rational allowed endpoints, the full palette minimization costs O(n^4 log n) rational arithmetic and O(n^4) storage, with bounded-degree, O(B)-bit intermediate endpoint ratios for B-bit input.

Physical root recovery at rational r strictly inside a window can remain rational as follows. In relative half-angle coordinates take any positive linear interpolation between the low and high rational endpoint directions in each gap. All gap angles increase strictly and simultaneously from their lower to upper ends. Their product phase increases through the desired arc. Bisection on the common interpolation parameter approaches the unique target phase from within this arc. At each bisection, take the first three rational directions and choose the fourth direction to be V(r) times the complex conjugate of their product (positive scaling immaterial); when all four lie strictly in their gaps, the phase is exact. This terminates by the interior margin. If each half-angle direction is (a_i,b_i), the product trig polynomial is the rational numerator product_i(a_i t-b_i)/(1+t^2)^2 in t=tan(theta/2). Its second harmonic vector is proportional to product_i(a_i+ib_i), with positive factor; scale and solve the two linear first-harmonic equations for center, then complete square.

In the axis-aligned carrier case (including a circle), v_x,v_y are antiparallel and V(r) has only two opposite nonzero phases, with one vanishing critical r. Each side therefore has a fixed trace palette; one ratio each side suffices. The critical ratio has only one-block traces, already available everywhere. The bound of two is attained on the four cardinal points of a circle: centered ellipses of the two types realize opposite two-point pairs, which are impossible at a common r, as seen by summing the strict inequalities on each opposite pair. A generic non-axis-aligned oval has noncollinear v_x,v_y and V(r) sweeps a nonconstant open phase arc of length less than pi.

## 3. Quartic lower bound already on one fixed compact rational oval, arbitrarily near queried circles

Fix p=(2,1), q=(-1/2,1), independent of n and of width. This is a rotated noncircular ellipse and
    V(r)=(15r/8, 1-r).
For r<1 near 1, positive phase phi satisfies z=1/r=1+(15/8)tan(phi).

Use precisely the integer four-sum labels L_j=j+M j^2+M^2 j^3+M^3 j^4, M=8m^4+1, from the hyperbola Sidon construction. Every unordered four-distinct sum is unique by no-carry extraction of the first four power sums and Newton identities. Put epsilon=w/(10^6 L_m^2), tau=epsilon/1000, assume 0<w<=1 is dyadic (replace arbitrary positive w by a comparable smaller dyadic). Place two stock points near theta=0 per cluster j, with half-angle parameter t=tan(theta/2)=epsilon L_j +/- tau. All are positive t and strictly ordered, and the Cartesian stock is rational via (cos(theta),sin(theta))=((1-t^2)/(1+t^2),2t/(1+t^2)), with O(log m+log(2+1/w)) bits.

For any four distinct clusters a<b<c<d take the two alternating negative blocks between their four inner gaps; there are exactly k=2[(b-a)+(d-c)] included points. The necessary phase interval, using the positive-side cut away from all four roots, is
    ( sum_{j in I} arctan(epsilon L_j-tau),
      sum_{j in I} arctan(epsilon L_j+tau) ).
All phases are tiny and positive. The center phases differ by at least epsilon- (8/3)(epsilon L_m)^3 > .999 epsilon, since 0<=t-arctan(t)<=t^3/3 for nonnegative t and the four sums of labels are different integers. Each endpoint is at most 4tau from its center by the derivative bound for arctan. These windows are strictly disjoint. Transformation phi -> z=1+(15/8)tan(phi) is strictly increasing and all phases are <=8 epsilon L_m, hence tan(phi)<=2phi and z<1+w<(1+w)^2. Thus the mandatory shape representatives have aspect sqrt(z)<1+w, and no positive r whatsoever serves two of these traces.

The explicit witnesses choose roots t_j=epsilon L_j. Their exact tan(phi) is Im Z / Re Z for Z=product_j(1+i t_j), so z and r are rational and physical ellipses exist by the preceding phase criterion. All witnesses can be checked by rational substitution. More explicitly, if P(t)=product_j(t-t_j)=c_0+...+c_4 t^4, the second-harmonic coefficients of P(t)/(1+t^2)^2 are (c_0+c_4-c_2)/8 and (c_1-c_3)/8. These are exactly Re Z/8 and Im Z/8. Positive scaling to match V(r) determines a physical ellipse after solving the two first-harmonic equations.

There are binom(m,4)=Omega(n^4) distinct mandatory windows, n=2m. The same heavy-threshold selection as the hyperbola construction yields Omega_eta(n^4) windows of trace size >=eta n for every fixed 0<eta<1, choosing the four cluster indices in initial, two separated central, and final windows with widths proportional to (1-eta)m. This is optimal by the O(n^4) general ratio chamber upper bound and by the carrier's own O(n^4) two-block trace count. Odd n adds one extra exterior stock point without changing the four mandatory internal sign changes.

Importantly, these are fixed physical stock ellipses, not arbitrary range families in a lift. The *same compact smooth rotated carrier* exhibits quartic unavoidable shape sampling even over arbitrarily narrow near-circle shape ranges. In contrast, an axis-aligned oval always needs at most two shape ratios. Neither statement implies a large point-hitting epsilon-net: all traces remain unions of at most two cyclic intervals.

## 4. Independent exact controls

The Fraction-only replay tests twenty rational stocks around complete ellipses (including aligned and generic rotated carriers, wraparound and both alternating signs). It compares all phase-window memberships at three test ratios with independent strict Fourier-Motzkin feasibility in the physical linear residual coefficients; for every nonempty phase interval it constructs exact rational root directions, completes the square and rechecks full-stock strict signs. A separate Sidon suite tests m=5,8,12,16, widths 1/8 and 1/65536, all forced windows, exact strict physical signs and rational stock bit sizes. No floating point or external geometry solver is used.
