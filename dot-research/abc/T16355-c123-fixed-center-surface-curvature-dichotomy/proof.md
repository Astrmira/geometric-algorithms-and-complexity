# Local nonplanarity dichotomy for fixed C² ball-center surfaces
Status: ordinary physical balls in R³, arbitrary radius (chosen to make all witnesses tangent to one line). Data unrestricted, no fixed-radius or low-bit claim.

## Statement
Let Sigma be a fixed connected C² embedded surface in R³. For balls with centers in Sigma and arbitrary positive radii, the worst-case strong epsilon-net size is:
- Theta(1/epsilon) if Sigma is contained in an affine plane (a nonempty surface patch);
- Theta((1/epsilon) ln(1/epsilon)) otherwise.

The logarithmic lower is local: every neighborhood of a point of nonzero second fundamental form supports it. More precisely the witnesses can be required to have centers in any sufficiently small prescribed surface chart around such a point; after choosing a line at any fixed prescribed positive distance R from that chart's reference center, all witness spheres are tangent to that line, all radii lie arbitrarily close to R, and all open balls share the reference center as a common interior point. Neither the surface nor the chart depends on epsilon; the finite center subset and data stock do. The result includes the umbilic case of any fixed spherical center surface. It does not assert congruent balls on every possible center surface.

The general upper is the known VC bound. The local lower constructs the entire aligned dyadic rectangle table of Pach–Tardos on actual physical open balls, using a directed tangent-concavity defect on the prescribed center graph, not changing that graph to a parabola. The full-log combinatorial transfer of this table is the existing Pach–Tardos construction, as spelled out in main notes/49_congruent_balls_tangent_to_a_line.md §§2–4 and notes/45_joint_sample_threshold_bounds.md §2 (and arXiv:2612.15139v2 §2). We claim a geometric extension, not a new combinatorial lower.

## 1. Local graph and uniform concavity
At a point with a nonzero second fundamental form, rotate orthonormal tangent axes so the v-direction has nonzero normal curvature; choose the sign of the normal so this curvature is negative. Place the actual reference center at (0,0,R) by Euclidean coordinates, with any R>0; the tangent plane is horizontal. The local graph of the given, FIXED surface is

    c(u,v)=(u,v,R+g(u,v)),   g(0,0)=0, Dg(0,0)=0.

Choose a compact closed parameter square around zero entirely in the chart, small enough that Z(u,v)=R+g(u,v)>0, and with uniform finite constants 0<kappa<=K:

    -K <= g_vv(u,v) <= -kappa <0.

This uses only continuity of the second derivative after selecting the one nonzero direction, not nonumbilicity or sign of the other curvature. Shrink further, so that for all anchors (u0,w) in the square,

    L(u0,w)=R+g(u0,w)-w g_v(u0,w) lies in [L_min,L_max],
    0<L_min<L_max<infinity.

Indeed L(0,0)=R. Set bounds M_u for |g_u| and M_v for |g_v| on the square. Set beta=kappa/(64 L_max)>0.

For the actual queries choose

    r(u,v)=sqrt(v²+Z(u,v)²)>0.

Every sphere is tangent to the x-axis, since its distance to (x,0,0) squared minus radius squared is (x-u)². The common point q=(0,0,R) is interior for all centers sufficiently near (0,0,R), as r→R. Radii tend to R continuously. Hence the initial square can enforce arbitrary localization of centers and radius and shared interior point before choosing any bank.

Define the pure directional tangent defect at anchor (u0,w):

    D(u0,w;v)=g(u0,w)+g_v(u0,w)(v-w)-g(u0,v).

The exact integral Taylor formula gives

    (kappa/2)(v-w)² <= D(u0,w;v) <= (K/2)(v-w)².            (1)

No treatment of mixed derivatives is needed; we will shrink the whole u-domain relative to the smallest vertical precision.

## 2. Two Cantor encodings on the fixed chart
Let d>=1, n=2^d, and s,t range from 0 to n-1. Read binary digits of t from most to least significant. Choose an integer B_v>=4 large enough (constant independent of d) that

    K/[2 L_min (B_v-1)²] <= beta/8.

Choose a fixed nu>0 so small that [0,nu] is in the chart's v-interval and beta nu²<=1/2. Put

    v_t = nu sum_{j=1}^d t_j B_v^(-j).

For a vertical aligned block with start w_index and size 2^(d-i), 0<=i<=d, write w=v_(w_index), h=nu B_v^(-i). If t is in the block, its first i bits agree with w_index and |v_t-w|<=h/(B_v-1). Otherwise the leading differing digit j<=i and the tail bound give |v_t-w|>=h(1-1/(B_v-1))>=h/2. There is no outside case if i=0, no difficulty if i=d. Thus (1) yields

    D/L <= (beta/8)h² in-block,
    D/L >= 8 beta h² out-of-block.                         (2)

Here L=L(u0,w); the first inequality uses L_min, second L_max.

Let h_min=nu B_v^(-d)>0. Choose an integer B_x>=4 large enough that 3*16/(B_x-1)<=beta h_min²/8. For binary digits of s read as the integer A_s in radix B_x, set

    u_s=alpha A_s,

where alpha>0 will be chosen very small. For an aligned horizontal block with start a_index and width 2^i, let u0=u_(a_index), theta=alpha B_x^i/16, x=(u_s-u0)/theta. In block all high bits agree and the block start has lower i bits zero, so 0<=x<=16/(B_x-1). Out of block, the highest differing bit has place value at least B_x^i; lower digit contributions have total at most that place value/(B_x-1), hence |x|>=16(1-1/(B_x-1))>=10. These bounds hold for all levels including endpoints.

Choose alpha smaller, as a function of d, such that all u_s are in the square, and simultaneously

    M_u alpha B_x^d / L_min <= beta h_min²/8,
    (alpha B_x^d)²(1+M_v²)/(4 L_min²) <= beta h_min²/8.     (3)

Zero M_u imposes no condition. These are simple upper constraints on one freely positive alpha. Thus all actual u coordinates and anchor differences are sufficiently small; theta<=alpha B_x^d. There is no perturbation of the prescribed center surface.

## 3. Actual data points and the sphere power
Consider each aligned rectangle

    [a_index,a_index+2^i) × [w_index,w_index+2^(d-i)).

Define u0, w, theta, h and L as above, then

    m=1-beta h² (1/2<=m<1),
    z=theta²/(2L)>0,
    p=(u0+theta m, -z g_v(u0,w), z).

Each rectangle is one actual data point. The actual query indexed by (s,t) is the open ball with center c(u_s,v_t) and radius r(u_s,v_t). Its exact signed power at p, divided by theta², is

    Pow/theta²
       =(m-x)²-1
        + theta²(1+g_v(u0,w)²)/(4L²)
        + D(u0,w;v_t)/L
        + [g(u0,v_t)-g(u_s,v_t)]/L.                      (4)

To verify this identity, tangency cancels the transverse center norm:
Pow=(p_x-u_s)²+p_y²+p_z²-2 p_y v_t-2 p_z Z(u_s,v_t).
Use p_y=-z g_v, p_z=z, 2z/theta²=1/L and the definition of D. This is a real three-dimensional ball, not a quadratic form in surrogate samples. All terms arising from arbitrary mixed g terms are in the signed last term, bounded in absolute value by beta h_min²/8 using (3) and the mean-value theorem at fixed v_t. The nonnegative second term in (4) is also at most beta h_min²/8.

Since beta h²<=1/2, m²-1= -2 beta h²+beta² h⁴ lies between -2 beta h² and -beta h². In-block horizontal x gives |(m-x)²-m²|<=3x<=beta h_min²/8 (x<=1). The actual signs are therefore:
- Both blocks hit: Pow/theta² <= -beta h² + 4(beta/8)h² = -(beta/2)h² <0.
- Horizontal hit, vertical miss: Pow/theta² >= -2beta h² -(beta/8)h² +8beta h² -(beta/8)h² >0.
- Horizontal miss: |x|>=10, m<=1, so (m-x)²-1>=80. The pure tangent defect and square term are nonnegative, and the signed error <1, making power positive irrespective of v.

Thus every actual ball hits exactly the rectangle labels containing its grid cell, with strict separation. Distinct aligned rectangles have different traces as a function of all query cells; if any two data points coincided their entire sign columns would coincide, contradiction. Distinct centers also follow from graph parameters and strict digit separation. We retain the ordinary point labels, not repeated weighted points.

This proof works for arbitrary finite d, including any arbitrarily small surface chart and fixed R. All constants can be chosen once for the square except B_x and alpha. There is no implicit curvature approximation at a rate independent of dyadic bit depth: the exact tangent inequality and final perturb bound (3) supply the margin at every level.

## 4. Strong-net lower and planar alternative
Restrict the full aligned rectangle bank to the even row/column representatives and the truncated horizontal prefix as in main note49 §4, or equivalently use the table transfer in arXiv:2612.15139v2 §2. The existing combinatorial result implies for all sufficiently small real epsilon>0 a stock of O(epsilon^-1 ln(1/epsilon)) labels and actual queries of weight strictly greater than epsilon times stock size whose strong net needs Omega(epsilon^-1 ln(1/epsilon)) labels. The exact sign table reproduction above satisfies its hypotheses. Thus no additional proof of the combinatorial lower is assumed from VC dimension alone.

If all centers lie in a fixed affine plane, take that plane as z=0. The map of actual data p=(x,y,z) to (x,y,x²+y²+z²) converts the ball inequality exactly to an affine halfspace in R³:

    P_3 -2u P_1 -2v P_2 < r²-u²-v².

Strong halfspace nets in R³ have size O(1/epsilon) (Matoušek–Seidel–Welzl; see Har-Peled et al. arXiv:1410.3154 Theorem 2.1). Feature collisions by opposite z do not matter: on a finite stock every trace has a strict representative; choose one representative for each trace, then perturb the finite feature point labels by arbitrarily small distinct perturbations preserving all their strict signs, and transfer the strong net back. For closed balls expand radius slightly; for open balls shrink slightly if needed. A linear lower follows using floor(1/(2 epsilon)) disjoint tiny neighborhoods centered at distinct surface points as singleton queries, for sufficiently small epsilon.

For a connected embedded C² surface, vanishing second fundamental form everywhere implies tangent plane locally constant by the derivative of the unit normal (or second derivative of local graph). Connectedness implies this plane direction globally constant even without a chosen global orientation, and the whole surface lies in a fixed affine plane: orthogonal height is locally constant, hence constant. Conversely a surface not contained in a plane has a point of nonzero second fundamental form. This completes the stated dichotomy.

## 5. Provenance and scope
Primary combinatorial input: Pach and Tardos, "Tight lower bounds for the size of epsilon-nets", https://math.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf ; also repo main notes 45/49 and https://arxiv.org/pdf/2612.15139v2 for the physical-table convention and thresholds. Existing main49 has exact congruent balls with centers on a particular circular cylinder. It is not necessary to replace a fixed arbitrary surface by that cylinder here. Our construction uses the exact prescribed graph and allows its tangency radii to vary. It includes sphere centers (with variable radii) and nonumbilic or parabolic points equally. It does not prove the stronger equal-radius claim, uniform single-stock across polynomial threshold windows, or logarithmic bit precision. Native controls use actual polynomial graph centers and spherical graph centers with outward dyadic interval algebra for the square root; all signs evaluated as true tangent-ball power. General analytic proof does not depend on numerical trials.
