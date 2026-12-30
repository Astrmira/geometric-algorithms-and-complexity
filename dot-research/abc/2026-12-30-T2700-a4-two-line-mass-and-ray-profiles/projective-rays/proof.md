# Projective explanation of the finite unit gap, and exact balanced-four-ray depth

## Results

1. If several projection lines concur at O outside the convex hull of all projected labels, their downward cap traces are **exactly equivalent** by an explicit horizontal projective transformation with positive denominator to a parallel-line instance. In particular two prescribed intersecting lines with no label at O and each line's labels on a single open ray from O have the parallel finite optimum 1+max(ceil(N/3),ceil(a/2),ceil(b/2)), not the smaller unrestricted intersecting-line optimum possible at N=3m+1. It is attainable on any prescribed pair of open rays. For concurrent g-line stocks outside O, the earlier parallel +3 and +4 integer inequalities also transfer.

2. If both lines have labels on both open rays and no label at O, let n_A^-,n_A^+,n_B^-,n_B^+ be the four ray counts. The maximum minimum downward pair cap cardinality satisfies
        d>=min(n_A^-,n_A^+)+min(n_B^-,n_B^+)+1.                 (1)
The weighted version is at least the sum of the two smaller ray masses plus the smaller weight of the two bracketing upper-edge endpoint labels on whichever row has higher upper-envelope value at O.

3. The balanced-four-ray subclass with prescribed counts a,a,b,b (a,b>=1) has the exact finite optimum a+b+1. Its normalized limit is 1/2, at any prescribed mass split between the two rows provided each row's two ray masses are equal. This contrasts the unrestricted two-line 1/3 regime and gives a second meaningful geometric conditioning of the otherwise solved profile. All results are restricted support statements, not a new global delta_down bound.

## 1. Projective invariance with positivity

Translate O to the origin in the horizontal plane. If it is outside the convex hull of the projected stock, strict separation provides a nonzero linear functional ell with ell(x)>0 for every projected label. Choose an independent horizontal linear functional u. Define the new horizontal coordinates and height
                 X=u(x)/ell(x), Y=1/ell(x), Z=z/ell(x).
The map is injective on the relevant positive half-plane because ell=1/Y and u=X/Y, and (ell,u) is an invertible linear chart. Every projection line through O maps to a distinct line of constant X, hence the lines are parallel. Given a downward cap z<=s dot x+c, write the linear form s dot x=A u(x)+B ell(x). Division by the positive ell(x) gives
                    Z<=A X+B+c Y.
This is a downward affine plane, and every such plane in the transformed chart arises conversely. Thus all strict and closed signs, masses, and pair depths agree exactly. No condition about a Euclidean metric is used; this is about the downward affine cap problem.

For two intersecting lines, O is outside the projected hull iff neither group contains O nor straddles O. One direction is immediate from a segment or point containing O; for the reverse choose a linear functional positive on the two selected ray directions (they are independent) and hence on every projected label. This is precisely the range in which the finite parallel-line proof transfers.

For sharpness on two specified rays, start with the exact parallel finite constructions. In the parallel chart first use a horizontal affine change so the varying coordinate is X>0 and the row constants are Y=0,1. The inverse map (x,y,z)=(1/X,Y/X,Z/X) gives support on two open rays of intersecting lines, with no point at their origin. An invertible horizontal affine map maps that origin and the two ray directions to the given ray arrangement. All cap traces persist by the displayed positive-denominator calculation and affine invariance. This gives exact attainment of the parallel finite count optimum even on a predetermined pair of open rays. The four-macro construction realizing the unrestricted intersecting-line unit gap instead has one row straddling O, precisely violating the positivity condition.

## 2. A four-ray lower bound

Use a signed coordinate on each projection line with origin at O; the lines can have arbitrary distinct directions. Each row contains both positive and negative coordinates and no origin labels. Let its upper envelope over that projected interval be the upper chain of its points in the vertical coordinate plane. Choose an upper edge crossing coordinate zero, with actual endpoints p negative and q positive, slope h, and upper-envelope height H at zero. Such an edge exists, as there is no origin label; if upper faces have collinear vertices use the edge or subedge crossing zero. For a cap containing both endpoints, its intercept at O is at least H by affine interpolation.

On the row of this edge, a cap of slope <=h containing q contains every label up to q inclusive, by comparison with the upper supporting line; a cap of slope >=h containing p contains every label from p onward. Therefore its count in that row is at least the smaller ray count plus one opposite-ray endpoint. In the weighted version its mass is at least min(w^-+w_q,w^++w_p).

Take this upper-edge pair on the row i with higher H. Its cap has intercept at O at least the other row's upper-envelope height. On that other row compare the cap slope to the supporting upper-edge slope crossing O. If the cap slope is no greater, every negative-coordinate label is contained; if no smaller, every positive-coordinate label is contained. It therefore costs at least the smaller mass/count of that other row's two rays. Sum these disjoint contributions to get (1) and its weighted statement. No parallelism or normal direction compatibility is assumed.

## 3. Exact real upper for balanced rays

By affine invariance choose coordinate axes and assume a>=b (otherwise exchange rows). Take four macros
 A=(-1,0,0), B=(1,0,0), C=(0,-1,-2), D=(0,1,-2)
 with counts a,a,b,b. The crossing diagonal AB lies strictly higher than CD at the origin. The five ordinary pair masks other than AB are exact two-macro caps:
 AC: z<=-4x-4y-2; AD: z<=-4x+4y-2;
 BC: z<=4x-4y-2; BD: z<=4x+4y-2;
 CD: z<=-1.
All are strict and cost at most a+b since b<=a. Each macro also has an ordinary strict singleton cap from z<=-4x-3, 4x-3, -4y-3, 4y-3 respectively.

For AB use a tangent plane through B with slope (-1,-4), intercept 1, containing A and C strictly and excluding D strictly. Its paid macro mass is a+b. Replace each macro by small parabolic microcopies on its own ray's line, with direction v=(1,0) for A,B and v=(0,1) for C,D, and height derivatives r=(0,-1,0,0), so the tangent slope at B agrees with its assigned r. Precisely x_{i,k}=x_i+(k/L)v_i, z_{i,k}=z_i+(k/L)r_i+(k/L)^2 for L=1000N. All stay on their indicated open rays. Ordinary strict signs persist. For AB with a prescribed B copy t0, adjust slope by 2t0 v_B and intercept in pivot-relative coordinates by -t0^2+1/(2L^2), giving residual (t-t0)^2-1/(2L^2) within B. Thus only that B copy is included, while all A and C copies remain strictly inside and D strictly outside. The original nonpivot margins >=1 dominate the small changes (<0.1 with these bounds). Consequently every pair is covered by at most a+b+1 actual labels. Combined with (1), this is exact for all a,b. By assigning arbitrary equal weights across the two rays of each row and splitting each macro into increasingly many equal-weight copies, the asymptotic 1/2 law holds for any fixed row masses.

## 4. Exact replay

A4-two-line-projective-ray-profile-replay.js constructs and verifies 172 actual balanced-ray stocks (all 1<=b<=a<=18 plus a larger N=270 case). Every pair is covered through the explicit full or tangent masks: 175,908 actual pair witnesses via 3,757 planes and 177,744 strict integer stock comparisons, with maximum exactly a+b+1. The separate rational projective test evaluates 9,000 before/after signed plane inequalities on 20 deterministic finite charts, using positive denominators and direct fraction arithmetic as well as exact inverse-coordinate checks.

The theorem's proof of sharpness uses strict comparisons and affine/projective transformations, not a particular positioning of the two actual prescribed lines. The +3/+4 finite obstructions for outside-concurrent stocks and the four-ray lower are additional geometric structure, not a claim about arbitrary support on three or more lines without a concurrency/positivity hypothesis.