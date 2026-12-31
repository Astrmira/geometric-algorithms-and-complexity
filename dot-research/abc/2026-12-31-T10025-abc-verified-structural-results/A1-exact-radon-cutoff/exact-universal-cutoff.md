# Universal exact complete-mandatory plateau threshold (analytic, every dimension)

This supplement strengthens exact-large-d-cutoff.md and explicit-d126.md: no sufficiently-large or interval-computation restriction is needed. The preceding interval certificate remains a historical independent control.

## The theorem

Let M_d(λ) be the maximum cardinality of a distinct finite Euclidean stock in R^d whose every directed arc is individually mandatory for the true external λ-sink condition. Define Λ_d=sup{λ>1:M_d(λ)>d+1}, whenever nonempty.

- For d=1, M_1(λ)=2 for every λ>1.
- For d=2, Λ_2=(sqrt 3+1)/2. A stock of 4 sites all of whose directed arcs are mandatory exists iff 1<λ<Λ_2; for λ≥Λ_2, M_2(λ)=3.
- For every d≥3 let N=d+2, m=floor(N/2), n=ceil(N/2). Write k=1/λ and

      b_p=sqrt(2p/(p−1)),
      f_p(k)= [(b_p−k)²−1]/(1−k²), p≥2.

  There is a unique k_N in (0,K_N) with f_m(k_N)f_n(k_N)=1, where K_5=3/5 and K_N=3/8 for N≥6. Then

      Λ_d=1/k_N.

  An N-site complete-mandatory stock exists exactly for 1<λ<Λ_d, and M_d(λ)=d+1 for λ≥Λ_d, including equality. For λ below the cutoff the explicit construction is two balanced orthogonal regular simplices with appropriately chosen positive squared radius ratio. At the cutoff the strict actual open-ball conditions cannot be met.

For even N the root reduces to f_m(k_N)=1; for odd N the product root is the exact expression, and unequal radii may improve over equal-side simplices. The root is an explicit algebraic cubic after expansion. This theorem classifies the threshold of the d+1 maximum complete-mandatory plateau, not the exact value of M_d below it and not the full number of required edges in arbitrary noncomplete graphs.

## 1. Pure analytic concavity of the Radon weight function

Use the exact per-source Radon halfspace average from exact-large-d-cutoff.md. For a source of weight a∈(0,1), u=||s||²/A₂, η=B₂/A₂, δ=1−k², and v=1−a, necessary actual private arc inequalities imply

    [2/v−δ]u−δ η < 2k sqrt[u(1+u)/v].

Here A₂>0 is the source group's weighted squared norm. If the opposite group is a singleton at the Radon centroid, then B₂=η=0; the same inequality applies and u>0 since the sites are distinct. For η≥0 it forces u<u_+(a), where u_+(a) is the unique positive root (for η=0 the zero at u=0 is also present but is not the positive root). As before the exact formula is

    u_+(a) = v B / D,
    D=4a+δ² v²,
    B=δ η(2−δ v)+2k²+2k sqrt R,
    R=δ η[2+δ v(η−1)]+k².

The radical and B are positive for k>0, η≥0. Define g(a)=a u_+(a)=h(a) B(a), h=a v/D. We prove that g is strictly concave on [0,1] whenever 0≤η≤2/k², for every 0<k<1. This eliminates the previous local compactness step.

Put c=δ²∈(0,1] and regard D=4−4v+c v² as a function of v. Then

    h=v/4−(c/4) F(v),  F(v)=v³/D.

For 0<v≤1, D'≤−2, D''=2c≤2, D>0 and

    F′=v²(3D−vD′)/D² >0,
    F″/F′ = 2/v + (2D′−v D″)/(3D−vD′) − 2D′/D > 2/v ≥2.

Indeed, after bringing the last two terms over the positive denominator D(3D−vD′), their numerator is

    −4D D′−v D D″+2v(D′)² ≥ 8D−2D >0.

Consequently F″>0. Derivatives with respect to a satisfy h′=−1/4+(c/4)F′ and h″=−(c/4)F″<0 on a∈(0,1). When h′>0, we furthermore have −h″/h′=cF″/(cF′−1)>F″/F′>2.

Next B″≤0 because R is affine in a and square root is concave. Also

    B′=δ² η [1−k(η−1)/sqrt R].

For η≤1 this is nonnegative. For η>1, the identity

    R−k²(η−1)²=η[2−k²η+δ² v(η−1)]≥0

under η≤2/k² shows B′≥0. In all cases B′≤B: if η≥1, use B′≤δ²η≤δ η(2−δ v)≤B. For 0≤η<1,

    B−B′ =
      δ η(2−δ v−δ)+2k²
      + k[2R−δ²η(1−η)]/sqrt R ≥0,

because 2R−δ²η(1−η)=δ η[4−δ(2v+1)(1−η)]+2k²>0. In the η=0 case B=4k² is simply constant.

Now g″=h″B+2h′B′+hB″. For h′≤0 all terms are nonpositive and h″B<0. For h′>0, B′≤B and −h″>2h′ imply the sum of the first two is strictly negative; the third is nonpositive. Hence g″<0 on (0,1), and the expression extends continuously to [0,1]. This is a purely analytic strict Jensen theorem.

A source group with p≥2 labels and positive total weighted squared norm therefore gives, whenever 0≤η≤2/k²,

    1=Σ_s α_s u_s < Σ_s g(α_s) ≤ p g(1/p)=u_+(1/p),
    hence f_p(k)<η.

This argument covers η=0: the source group is opposite a singleton, and its positive root is exactly the formula above with η=0. At every source u>0 in that case because the singleton is a different site at the centroid; the true halfspace average is strict.

## 2. Applying Jensen in both groups without any a priori radius comparability

Restrict a completely mandatory stock to N=d+2 sites and take any Radon dependence. If both groups are singletons it would identify two distinct positions, impossible. A singleton group has zero squared norm; a group with at least two distinct vertices has positive squared norm.

If there is a singleton and its opposite has p≥2 labels, applying the preceding Jensen inequality with η=0 necessary gives f_p(k)<0. If neither is a singleton, take the group of larger weighted squared norm first. Its ratio η_small≤1 falls in the analytically proved concavity domain for any k∈(0,1). For its p labels,

    f_p(k)<η_small≤1.

If f_p(k)>k²/2, this yields η_large=1/η_small<1/f_p(k)<2/k². We can therefore apply Jensen also in the other group. With p,q the two sizes and η=B₂/A₂, the necessary conditions become

    f_p(k)<η,   f_q(k)<1/η,    hence f_p(k) f_q(k)<1

if factors positive. This one-sided-first argument is the crucial way to avoid any high-dimensional near-equidistance requirement.

## 3. Dimensions d≥4 (N≥6): exact balanced product

Consider k≤3/8. For every p≥2, b_p≥sqrt 2>707/500. Thus throughout this range

    f_p(k) ≥ [(sqrt 2−k)²−1]/(1−k²)
             > (1039/1000)²−1
             = 79521/1000000 > 9/128 ≥ k²/2.

In particular singleton Radon groups impossible and both groups satisfy the Jensen domain via Section 2. The factors are positive.

The balancing inequality follows analytically on this whole interval. With x=1/(p−1), b=sqrt(2(1+x))∈[sqrt 2,2], C=(b−k)²−1>0 and H=log(C/(1−k²)), we have C_x=2−2k/b>0, C_xx≥0. As in the earlier proof log f_p is decreasing in p; its second derivative has the sign of 2H_x+x H_xx. The numerator is

    C_x(2C−x C_x)+x C_xx C.

Now

    2C−x C_x = b²−3bk−2k/b+2k².

The right side is increasing in b∈[sqrt 2,2]: derivative 2b−3k+2k/b²>0. At b=sqrt 2 its value is 2−4 sqrt 2 k+2k²=2[(sqrt 2−k)²−1]>0 for k≤3/8<sqrt 2−1. Thus log f_p is strictly convex and decreasing for all real p≥2. For any integer group sizes p,q summing to ≤N, the product is minimized by the balanced split m,n. Consequently the actual necessary condition is f_m(k)f_n(k)<1.

For p≥2, f_p decreases strictly in k∈(0,1), by the derivative formula

    f_p′=−2 b_p(1−b_p k+k²)/(1−k²)²<0.

At k=0 both balanced factors exceed 1. Since m,n≥3, monotonicity in size gives at k=3/8 that both are at most f_3(3/8)<1. The latter is equivalent to 1/2+(3/8)² < (3/8)sqrt 3 and follows on squaring (1681<1728). Therefore the positive balanced product has exactly one root k_N in (0,3/8). Complete mandatory implies k>k_N whenever k≤3/8, and trivially if k>3/8. This proves the exact upper for every N≥6.

## 4. Dimension d=3 (N=5)

Consider k≤3/5. A singleton would have opposite size p≤4, yet f_p(k)≥f_4(3/5)>0 (sqrt(8/3)>8/5), contradicting the necessary f_p(k)<0. Hence both group sizes are ≥2, their sum ≤5 and each ≤3. In this range every factor satisfies f_p(k)≥f_3(3/5)>k²/2: since sqrt 3>17/10, the numerator at 3/5 exceeds (11/10)²−1=21/100>9/50≥k²/2. So both groups again satisfy Jensen. The possible size pairs (2,2) and (2,3) have product minimized by (2,3) by the monotonicity in p. Both factors are positive through k=3/5. At k=0 the product >1; at k=3/5, f_2=3/2 and f_3<1/2, since its numerator is 2+9/25−(6/5)sqrt3<8/25 and denominator 16/25. Derivative monotonicity proves unique root k_5 in (0,3/5). This gives the exact upper as before.

## 5. Exact realized lower in all d≥3

The balanced two orthogonal simplex construction with unequal squared radii in exact-large-d-cutoff.md is valid independently of dimension and k. For any k just above k_N and below K_N, its factors are positive with product <1. As proved there, the open interval (f_m,1/f_n) intersects the open cross-allowed radius-ratio interval

    (1/(1+2/(n−1)), 1+2/(m−1)).

Choosing such η, every cross arc is private at the target and every within-group arc has a true private query at the exact projection of its bad ball center onto the averaged other-group halfspace. The other-site inequalities were all checked in that proof: the projection is exactly feasible, and the strict ball intersection equivalence is f_m<η or f_n<1/η. The total dimension is exactly m+n−2=d. Strictness and monotonicity in λ then give existence for every k>k_N, whereas the Jensen upper excludes equality and k<k_N.

Thus the universal finite threshold is proved, with no unverified assumption about symmetric extremizers. The balanced construction is an optimizer in threshold value; it is not a uniqueness statement.

## 6. Plane and line

For d=2, restrict to N=4 sites and take a Radon dependence. A 2+2 partition is impossible for a complete-mandatory stock at any k<1: the larger weighted norm group has η_small≤1, for which Jensen would give f_2(k)<η_small, but f_2(k)=(3−k)/(1+k)>1. A singleton with opposite two labels is likewise impossible by f_2>0. Thus a complete four-stock must have a 1+3 Radon partition and the singleton Jensen requires f_3(k)<0, equivalently k>sqrt 3−1.

This bound is exactly attained as a strict threshold by a regular equilateral triangle centered at 0 plus its center. All cross arcs between the center and triangle are private at the target (the other triangle sites are either equally far from the center or strictly farther from the target than the center). For a within-triangle arc, the retained-center halfspace is q·s≥A₂/2, where A₂ is the triangle's squared circumradius. The projection calculation of exact-large-d-cutoff.md also applies with B₂=0 and no within-singleton arcs: gap Δ=L A₂*3/2−A₂/2>0, and the other triangle vertex constraint holds strictly at this projected point. Thus the actual open bad ball intersects exactly when f_3(k)<0. This proves Λ_2=1/(sqrt 3−1)=(sqrt 3+1)/2, with no four-stock at equality.

In d=1 any stock of at least three sites includes ordered s<j<i. Whenever target i strictly improves over source s, q lies strictly to the right of the midpoint of s,i, and the intervening j also strictly improves over s. Therefore the forward s→i arc cannot be individually mandatory for any λ. A two-site stock is completely mandatory. Finally, every d-simplex of d+1 equidistant vertices is completely mandatory for every finite λ: its actual target query makes that target distance zero and all other distances equal to the source's. This verifies the claimed exact plateau maximum in every dimension.

## Scope and context

This universal theorem builds directly on the geometric halfspace support and Radon product argument; all derivative and balancing signs here have pure analytic proofs. Prior interval and numerical controls remain useful independent checks but are not premises. The separate collective per-source packing theorem and all-source global edge lower still apply; M_d below the plateau and exact integer collective packing in general d remain different open questions.
