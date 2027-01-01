# Full sharp switch-bank profile on arbitrary nonflat center patches with one common tangent line
Status: geometric strengthening of existing dot T11165-c1-curved-ball-centers-radius-phase, and of our independent simpler PT construction351. T11165 already establishes the nonflat fixed-center-surface dichotomy and even a fixed cylindrical DATA support with the full sharp profile. We do not claim that bare curvature dichotomy as new. Here the new simultaneous geometric restriction is that EVERY true witness sphere is tangent to one fixed axis, while still transferring the complete Chapter9 b=1 switch profile on any given nonflat C² center patch. The stock is unrestricted for general patches; no claim of the old fixed-cylinder data support under this extra restriction.

## 1. Theorem
Let Sigma contain a local embedded C² surface through o with a nonzero second fundamental form at o. Fix any open center neighborhood U of o, any desired positive radius r0, and any positive radius width eta. Choose a fixed line l parallel to a tangent direction at o at distance r0 along its normal. Even with all actual query centers constrained to Sigma∩U, all positive radii in (r0-eta,r0+eta), all spheres tangent to that SAME line l, and all balls sharing o as an interior point, the unrestricted sharp ordinary 3D strong-net profile holds:

    (1+o(1)) N (1-exp[-ln(R)/k]), R=N/k→infinity.

Here N distinct actual data labels, integer 1<=k<=N. The common compact critical-window leading result (k/ln R in a fixed positive compact interval) transfers as well, with precisely the existing quantifiers of the source theorem. All data may additionally lie in any prescribed neighborhood of the point q on l nearest o. We do not assert a single N-stock simultaneous over the entire original C1 polynomial threshold window, or C2 logarithmic bits, or a fixed-data-law statement.

For a fixed spherical center patch of radius rho>0, we may choose the axis through its sphere center, r0=rho. Then every witness radius is strictly below rho, and all output queries at a given switch start have exactly the same radius. Hence the prior sharp sphere-radius-palette profile T11960 also transfers at least in the one-sided band (max(0,rho-eta),rho) with the extra common-line tangency requirement. All original seed sites lie on a fixed horn about the chosen axis, with transverse length w²/[2 sqrt(rho²-w²)]; strict replication can be done on that horn. The radius-palette leading result itself is old and is not claimed new.

The same construction on the fixed radius-r0 circular center cylinder about l gives congruent radius-r0 tangent balls, and the same horn data condition. This is a direct full-profile switch-table realization (not just the earlier main49 PT order construction). We explicitly recognize all existing main unit-ball and prior tangent-line constructions; the geometric extension to arbitrary fixed nonflat center graphs with common tangent line is the main novelty.

## 2. Fixed physical graph and exact signed power
Choose tangent axes as in351, with one signed normal curvature negative in the v direction, translate so o=(0,0,r0) and the chosen axis l is the x-axis. On a sufficiently small fixed compact square the actual graph is

    c(u,v)=(u,v,r0+g(u,v)), g(0,0)=0, Dg(0,0)=0,
    -K<=g_vv<=-kappa<0.

Write Z=r0+g>0, choose the true tangent radius r(u,v)=sqrt(v²+Z²). It is positive, within the prescribed radius band and all balls contain o after shrinking the square. All spheres are tangent to l exactly, not approximately. For a row anchor (w,y) in this square define

    L(w,y)=r0+g(w,y)-y g_v(w,y),   0<L_min<=L<=L_max,
    t=w²/(2L), p=(w,-t g_v(w,y),t).

Here w>0 is a horizontal data parameter and y a vertical output parameter. Distinct (w,y) give distinct data: p_x=w, and p_y/p_z=-g_v(w,y) strictly increases in y by uniform negative g_vv. All p tend to q=0 when w→0 uniformly for y in the square. The true ball-power at p, divided by w², equals

    x²-2x + D(w,y;v)/L + w²(1+g_v(w,y)²)/(4L²)
                  + [g(w,v)-g(u,v)]/L,   x=u/w,             (1)
    D(w,y;v)=g(w,y)+g_v(w,y)(v-y)-g(w,v).

Indeed the transverse query norm is exactly canceled by our prescribed tangent radius; expand actual squared distance as in351. Integral Taylor gives (kappa/2)(v-y)²<=D<=(K/2)(v-y)², so D/L uniformly comparable to (v-y)² (zero iff y=v). The last two terms of (1) tend uniformly to zero on any finite bank as all horizontal w,u are contracted together (the signed g difference is bounded using a finite g_u on the square). Unlike fitting the angular center locus of T11165, (1) uses an exact concave defect of the fixed arbitrary surface graph and makes the common-axis tangency exact.

## 3. Exact Chapter9 switch geometry with reversed horizontal code
Existing combinatorial/geometry input: repo main paper/geometric-transversals/chapters/09-switch.tex, thm:profile, lem:switch, sec:intervalgeom and sec:switch-groups (prior frozen T11165 cites source blob6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f). We use its full b=1 switch-bank comparisons as prescribed. In the old geometric version data horizontal parameter decreases in the address H; reversing it here permits x=u/w rather than the old w/A. This is just a physical realization of the same switch incidences.

For finite mixed radices m_i>=2 define A_z=3^z, B_1=1, B_(i+1)=16 A_(m_i-1) B_i, H_h=1+sum_i A_(h_i) B_i, T(v)=sum_i C^(-3 A_(v_i) B_i) as in the source. Let C sufficiently large, then choose one very small q0>0. Put

    w_h=q0 C^(+4H_h),    u_a=8 q0 C^(+4H_a).

Thus x=u_a/w_h=8 C^(-4(H_h-H_a)) exactly. For the output address v(h) of a row and target output a' of a query use y=b_j+T(v(h)), v=b_l+T(a') for arbitrarily many finite angular groups indexed by offsets b_j. Choose the distinct offsets first in the fixed small chart interval; choose C sufficiently large afterwards so digits stay in isolated offset neighborhoods. For a single group no offset difference matters.

If h<=a in the source input ordering, x>=8 so x²-2x>=48; the nonnegative defect and sufficiently small horizontal error give strict nonmembership. If h>a, the highest differing input digit at level i has z=h_i>a_i. The source bounds, directly from radix growth, are

    .6 A_z B_i < Delta=H_h-H_a < 1.1 A_z B_i,
    0<x=8 C^(-4Delta)<1.

Hence the magnitude 2x-x² of the negative term in (1) is in [8 C^(-4Delta),16 C^(-4Delta)].

For a selected same-offset group and exactly equal output addresses y=v, D=0, so membership is strict for h>a once q0 small. If outputs differ, let j' be the earliest differing output digit and E=A_min(v_j'(h),a'_j') B_j'. By the source base separation, |y-v| lies between (1/2)C^(-3E) and 2C^(-3E). Therefore D/L is between fixed positive multiples of C^(-6E) with constants from the actual chart. As C grows, comparison with the negative term has the exact strict sign of the source integer test 3E>2Delta. There is no equality: if j'<i then 3E<=3B_i/16<2Delta; if j'>i then 3E>=48 A_zB_i>2Delta; if j'=i, min digit>=z gives 3E>=3A_zB_i>2Delta, while min digit<z gives 3E<=A_zB_i<2Delta. The integer exponent gap absorbs the fixed chart constants. This is precisely the Chapter9 switch rule. A different offset group is strictly excluded: its |y-v| is bounded below by a fixed positive offset separation once C large, while the negative term's magnitude for h>a is at most 16 C^-4.

Choose that one C first, including all finitely many group parameters and comparison constants. The finitely many leading comparisons have uniformly strict nonzero margins, because even as horizontal scale varies the defect is bounded by the fixed chart constants in the direction controlling the sign (and equal outputs give exactly zero defect). Choose q0 sufficiently small so every w_h,u_a lies in the chart, and the last two terms of (1) are smaller than every relevant finite strict margin. Thus all physical sign tests match the entire source table exactly, including arbitrarily many isolated groups. No approximation of the sphere radius or the center surface itself occurs.

The source finite replication step can put distinct points arbitrarily close to each actual seed, preserving all true strict traces with multiplicity; arbitrary leftover filler sites can be chosen on l at x<0, which are strictly outside every sphere since all u_a>0 and the power at (x,0,0) is (x-u_a)². All seeds and fillers, including replicas, can be made in any prescribed neighborhood of q.

## 4. Full sharp profile and spherical shared-radius specialization
The established source thm:profile for D=4,b=1 has finite strict switch witness banks. Its dense large-threshold proof uses finite disjoint groups, replication, filler; its compact positive critical k/ln R proof uses one randomly-retained source table and finitely many isolated angular groups, querying one group at a time for b=1. Sect.3 implements exactly every such finite bank with the same incidences, so its entire pointwise leading and compact critical-window lower, including the smaller thresholds by the same monotonicity, transfer without changing the combinatorial constants. The unrestricted ordinary ball upper remains valid.

For a center sphere with radius rho and c0=(0,0,rho) relative to its sphere center, take Z(u,v)=sqrt(rho²-u²-v²). Then r(u,v)²=v²+Z²=rho²-u², exactly independent of the output coordinate. With u_a>0 arbitrarily small all radii are in the prescribed lower band and every start has one common physical radius across every output and group. The seed p is particularly explicit: g_v(w,y)=-y/Z(w,y), L=Z+y²/Z=(rho²-w²)/Z, so

    p=(w, w² y/[2(rho²-w²)], w² Z(w,y)/[2(rho²-w²)]),
    sqrt(p_y²+p_z²)= w²/[2 sqrt(rho²-w²)].                (2)

Thus the seed stock lies on one fixed smooth horn for w>0 approaching q=0 (not a regular surface at the apex). The exact radial form is (2); w²/(2rho) is the exact form for the circular center cylinder below. At each seed w>0 the parameter map is continuous with locally distinct points, so local replication may stay on the horn if desired. Filler can also stay in its negative-w branch by taking w<0 sufficiently small and a fixed angular parameter in the chart: for x=u_a/w<0 the term x²-2x>0 and D nonnegative; finite positive query u_a give strict exterior as w→0 (or use the axis when no horn restriction). Hence the radius-palette lower of T11940/T11960 with M allowed shared-start radii transfers exactly to this further restricted tangent-line family. The upper for spherical center palette in T11960 applies unchanged by restriction.

For the center cylinder Z(v)=sqrt(r0²-v²), radius exactly r0, L=r0²/Z; the corresponding seeds have transverse length exactly w²/(2r0). Here the same switch proof gives the complete pointwise/critical-window profile on one fixed parabolic horn, with genuine congruent tangent balls. Replicate/fill as just above. No claim is made that all points of the old fixed sample cylinder of T11165 can simultaneously be used under the new tangent-line restriction.

## 5. Scope and provenance
Old exact curvature/profile theorem: dot-research/abc/T11165-c1-curved-ball-centers-radius-phase/proof.md (arbitrary nonflat center graph, full profile with fixed sample cylinder; not imposing this common-line tangency on queries). Old shared-radius palette and sphere upper: dot-research/abc/T11940-C1-curved-patch-shared-radius-palette/proof.md and T11960-C1-sharp-sphere-palette-profile/proof.md. Our earlier351 was a direct PT common-axis proof, not a new bare curvature dichotomy relative to T11165. The present result strengthens the actual geometric realization to the full source switch profile while retaining that exact common-axis restriction. Chapter9 switch combinatorics, dense/sparse estimates and leading constants are existing inputs, not claimed novel. In the sphere specialization no equality-radius full-log claim is made, consistently with T11165's linear singleton-radius theorem. In the cylinder specialization equal radii are genuine. No low-bit estimate or simultaneous polynomial-width common-stock theorem asserted.

## Native control
Exact outward-dyadic interval arithmetic evaluates direct genuine tangent-sphere powers on a spherical center graph, circular center cylinder, and mixed nonquadratic graph at two switch depths, with two separated output groups and different bijective output address orders. Checks the integer switch comparison, cross-group exclusion, equal-output signs, actual common interior point, and sphere same-start/cylinder constant radius identities by interval enclosure (these identities are exact algebraically above). High precision is deliberate; not C2 evidence. The finite control does not replace the source switch combinatorial theorem.
