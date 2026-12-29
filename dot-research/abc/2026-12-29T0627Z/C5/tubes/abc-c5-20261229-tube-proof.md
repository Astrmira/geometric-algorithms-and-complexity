# C5 addendum: sharp bounded-radius persistence for sites near lines

This result concerns bounded-radius open balls and perturbations of sites transverse to lines; it does not impose an a priori bound on the centers. It cannot be applied to an unrestricted-radius sixteen-site extremizer without a separate radius bound.

**One tube.** Suppose the distinct projections of finite sites to one oriented line have consecutive separation at least s, and each perpendicular perturbation is at most η>0. If s≥2η, every open ball of radius
[ R \le R_*(s,\eta):=s^2/(4\eta)+\eta ]
has a consecutive trace in projection order. The threshold is sharp for the first possible three-site failure, even for planar sites.

**Proof.** If two sites P,Q are in an open ball of radius R and an intermediate site M is not, let their longitudinal distances from M's projection be l,r≥s. Set λ=r/(l+r), μ=l/(l+r), Y=λP+μQ. Then ||Y−M||≤2η by convexity of the transverse η-ball. Also λμ||P−Q||²≥lr≥s², so
[
 ||Y-c||^2=\lambda||P-c||^2+\mu||Q-c||^2-\lambda\mu||P-Q||^2<R^2-s^2 .
]
We have R>s≥2η since the longitudinal separation is at least 2s. Hence R≤||M−c||<2η+sqrt(R²−s²), which rearranges to R>s²/(4η)+η. This proves the assertion also for balls having M on their boundary.

For sharpness use projected coordinates −s,0,s with transverse offsets +η,−η,+η. The circumcenter is (0,s²/(4η)) and its radius is s²/(4η)+η. Moving the center slightly farther in the positive transverse direction makes both endpoints closer than the middle. Radii realizing the gap approach the stated infimum from above, including at s=2η. Thus no larger universal threshold guarantees actual contiguity.

**Consequences for five safe omissions.** If any nine sites in a sixteen-site set can be partitioned into two projected lists of the above kind on two lines (no condition on the angle or separation of the two axes), at least five of those nine can simultaneously be safely omitted for all balls of radius at most R_*. Indeed retain odd-indexed sites in each list, dropping arbitrary extras if more than five; any query missing every site outside these five has a consecutive block of length at most one per list, hence at most two sites. This is quantitatively robust under tube errors, unlike the unrestricted-radius arbitrary-perturbation conclusion, which is **not** claimed. Eight sites on two exact skew lines at 4+4 can still require four hits: scale the finite witnesses together to fit any prescribed positive radius budget, or fix the sites and take η sufficiently small so that R_* exceeds all finitely many needed radii. The sharpness statement for R_* is only for contiguity, not for the full nine-site omission statement.

**General threshold with several tubes.** For lists with respective s_i≥2η_i and query radii not exceeding min_i R_*(s_i,η_i), the maximum missed trace size is at most the sum of the per-list longest unhit run lengths. Thus a cost of
[
 \min_{q_i\ge0,\ \sum_i q_i\le r-1} \sum_i\left\lfloor n_i/(q_i+1)\right\rfloor
]
hits all such queries. This is an upper bound regardless of whether the independent interval product is realizable on the several tubes.

**Replay.** The attached program independently checks 252,945 integer three-site tube configurations with 8,853,075 integer centers as sanity checks, plus equality and realizing-side comparisons on 55 sharp circumcircles. These are finite verifications, not a replacement for the sharp proof.