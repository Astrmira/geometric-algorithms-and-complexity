# C1 dynamic disks: the three-release obstruction

The lacunary-height reduction makes a lower bound for planar disks intersected with time prefixes especially interesting. Here a direct attempt to encode the dyadic rectangle table fails already on three snapshots. Time can indeed supply the left endpoints of intervals, but the remaining disk power cannot supply the required **right-end releases** in this chart.

Queries have centers (u_s,t), where t runs over a consecutive integer vertical grid, u_s is arbitrary (not even monotone), and each row s uses one common prefix of a fixed site order. Heights, radii and locations here refer to planar disks, not the final 3D lift. We allow arbitrary planar sites and prove two exclusions:

1. Radii R_{s,t} may vary with both coordinates. The singleton guard sites specified below have one common first coordinate a. Their vertical positions are arbitrary. All other site positions are unconstrained.
2. Even the singleton sites may have arbitrary locations if R_{s,t}=R_s.

The radii and u_s need only satisfy their restrictions on the three indicated rows. Prefixes need not increase on these rows as long as each of the three released sites is still available at its tested absence. Nondecreasing time as a function of s suffices. This excludes neither all disk-prefix representations nor arbitrary 3D balls.

## 1. A three-row subtable

Write s=0,1,2 for the three observations. At each row a guard G_j must be hit exactly at t=j for every j on the vertical grid. Consider also three sites with the following hits:

    site        s=0        s=1        s=2
    P           J₁         J₁         J₁
    Q           J₂         J₂         empty
    T           J₃         empty      unrestricted

Here J_i are consecutive blocks of lengths w_i≥16 with w₃≥16w₂, at least three grid steps inside both ends. They need not be nested. Empty entries mean the site is present in the prefix but missed by the disk. Guards are present in each row because every one has a required hit at some t and the prefix is common across t.

In case 1 the vertical positions Y_j of guards are strictly increasing: at consecutive j and j+1, each is strictly closer to its own center than the other is, as the horizontal terms agree. Their midpoint lies strictly between j and j+1. In particular |Y_j−j|<1 for each interior j. At every t with two steps of grid on either side, use the missed neighboring guard to conclude

    0 < R_{s,t}² − (u_s−a)² ≤ 4.                                      (A)

In case 2 use a single interior guard and let a be its first coordinate. At its hit the difference is positive, while the closer of the two neighboring vertical grid values bounds the difference by one: if the guard vertical coordinate is Y and its intended t is j, then |Y−j|<1/2 from the two strict distance comparisons. The radius is independent of t, giving (A) everywhere.

## 2. Why two releases after a survivor are impossible

Let U_s=u_s−a and let d_i be the first coordinate of a site minus a. Its horizontal advantage is

    F_i(s)=d_i(2U_s−d_i).

For a live block of length w=w_i, (A) implies

    w²/8 ≤ F_i(s) ≤ w².                                               (B)

Indeed the farther of the two endpoints is at vertical distance ≥(w−1)/2, and its squared distance minus four exceeds w²/8. For the upper bound, the site's vertical coordinate must be between the two immediately exterior grid values: otherwise the nearer exterior value is closer than the far endpoint by more than four in squared distance, contradicting the miss and hit. The nearer of those exterior values is then at distance ≤(w+1)/2. The same location constraint ensures that on any tested empty row the nearest integer vertical value is within 1/2 and still has (A), whence F_i(s)≤1/4.

At s=0 choose horizontal reflection so U=U₀>0. Then 0<d_i<2U. Persistence of P gives

    2U₂−d₁ ≥ (2U−d₁)/8,      hence U₂≥U/8.

Release of Q gives 2U₂−d₂≤1/(4d₂). Since 2Ud₂≥w₂²/8, we get d₂≥U/4−4U/w₂²>U/5. At s=1 the advantage loss of T is at least w₃²/8−1/4, while Q is still active and loses at most w₂². The first loss is positive so U>U₁. Both losses equal 2(U−U₁)d_i for the corresponding i; their ratio d₃/d₂<10 contradicts w₃≥16w₂.

## 3. Exact extraction from the even-block roster

Use the dyadic table of note 49 with M=2^d, d≥13, keeping labels with both block indices even. Use the rows with horizontal addresses

    0, M/1024, M/64,

and just the even vertical addresses y=2t, 0≤t<M/2. Singleton guards are the retained labels [0,M)×[2j,2j+1). For P,Q,T take the horizontal intervals starting at zero of lengths M/32, M/64, M/1024 respectively and the vertical intervals starting at M/2 of lengths 32,64,1024 respectively. The block indices are even, and the three restricted lengths are 16,32,512. This gives exactly the specified hits. Common affine vertical rescaling is immaterial by a similarity; this does **not** allow arbitrary nonlinear spacing of the centers.

Thus the simplest dynamic implementation with activation at each rectangle's left endpoint is excluded under either restriction, even if every non-guard site is fitted independently. The original 3D unit-ball representation is not being challenged.
