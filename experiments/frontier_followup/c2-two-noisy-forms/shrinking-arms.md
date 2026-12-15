# Shrinking the sphere while trapping a repeated arm

Use the **dual** model of [clipped wins](clipped-wins.md). Select some of
N labelled open 3D balls to cover each listed point contained in ≥N/R
balls. Centers have diameter ≤A and points diameter ≤D, with 0<A,D≤1.
Radii are in an interval of length B≤A in [1,2]. Every ball-point
distance differs from the radius by at least η, 0<η≤1/64, R≥2. Write

    H=1+AD/η,     J=1+(AD)²/η,     W=1+BD²/η,      1≤J,W≤H.

**Candidate theorem.** For every fixed 0<ε<1/20, put

    E₀=√H max{1, J^ε (J³/H)^(1/10)},        E=max{E₀,√(HW)}.

The minimum number selected satisfies

    τ ≤ C_ε R log(2+E/R).                                             (1)

With **one common radius**, interchange A,D to obtain this also for
selecting points hitting heavy balls. Even replacing E₀ by its coarser
bound √H J^(1/5+ε) improves [trapped slopes](trapped-slopes.md).
For example A=D=1, η=R^(−7/5) gives worst cost Θ(R) (use ε=1/100).
More generally H≍R^a,J≍R^b,W≍R^c give Θ(min{H,R}) if

    a≤2,     a+c≤2,     4a+3b<10,

by choosing ε sufficiently small and using the known H bound and
singleton lower. This includes a=2,b<2/3,c=0. The last inequality
is strict; no epsilon-free endpoint or matching superlinear
common-radius lower is claimed.

**Dual interval consequences.** For unrestricted choice within the
budgeted interval the worst cost is

    Θ(min{H,R log(2R),R log(2+W),R log(2+√(HW)/R)})                    (2)

if W≳J^δ for some fixed δ>0 and E₀≲√(HW), e.g. W≥J^(2/5+2ε).
Indeed the old O(R log(2+J+W)) bound is then enough for the W term.
If E₀≲R, (2) holds for **every** W, with an additional kR in the
minimum if at most k distinct radii are allowed. Here (1) implies
both log bounds involving W; group by radius and use the concavity
argument of [moving lifts](moving-lifts.md) with E₀ for the kR bound.
For both statements the lower bound is the [dual span](dual-span.md)
tiled construction as checked in [common shrinkage §4](common-shrink.md).
It uses chosen radii, not an arbitrary prescribed discrete set.

The new step is to keep the full advantage and a nearly tied arm at
the **same exact, common** shrinkage on each cut. A third witness
needed to prescribe the shrinkage can be arbitrarily far: its
penetration is charged with the same small weight used in the lift.
Working in the slope chart of the repeated label, not linearizing
the entire patch, makes the loss sensitive to J/H.

## 1. Scales and local scores

The case W≥√J follows from [clipped wins](clipped-wins.md); bounded J
also follows there. Assume J sufficiently large depending on ε. Set

    λ=√(J/H),        d=√H/E,        l=1/(d√J),
    M=J^(2ε),        α=d λ M,       g=η/(AD)≍1/H,       e=BD/A.

Then J^(−1/4)≤d≤1, l≤d, Wd²≤1, AD≍λ² and e≲W/H≲l².
We also have e≲d λ since d³√(JH)≥1. The following bounds are useful:

    α ≤ J^(−1/5+2ε),     α d/l ≤ J^(−1/10+2ε),
    d√α/l ≤ J^(−3ε/2),   d/(√(Hα) l²) ≤ J^(−7ε/2).                   (3)

Substitute d≤H^(1/10) J^(−3/10−ε) and H≥J. In particular
α d=o(l), and 1/√H≲l.

Use the small patches of [common shrinkage §1](common-shrink.md),
shrinking their fixed diameters further as needed. Divide the
threshold among the boundedly many label patches and take unions.
In a patch write center i as (w_i,z_i), its radius as r_i, and
queries as (Dx,h). Set

    S(s)=√(1−‖s‖²),      ξ_i(x)=(w_i−Dx)/r_i,
    f_i(x,t)=√(r_i²−t−‖w_i−Dx‖²)−z_i.

At t=0 hits have f_i+h≥η and misses f_i+h≤−η. Divide scores by AD
and subtract the same cap with w=0 and radius the left endpoint
of the interval, also at shrinkage t. The resulting functions have
bounded first and second x derivatives for 0≤t≤1/16, by smoothness,
‖w_i‖=O(A) and B≤A. Add a common fixed quadratic in x to give
Hessians ≥Id. Denote these functions by G_i(x,t). Let b_i(x)
be their gradients at t=0, so

    b_j(x)−b_i(x)=−(∇S(ξ_j(x))−∇S(ξ_i(x)))/A.

Their distances are comparable to ‖ξ_j−ξ_i‖/A.

For all x,y in the patch there is a vector Ψ_i(y) (base x implicit)
with Ψ_i(y)=y−x+O(‖y−x‖²), independent of j, such that for
Δ_j=(f_j−f_i)/(AD) at t=0 and a=‖b_j(x)−b_i(x)‖,

    Δ_j(y)−Δ_j(x)=(b_j(x)−b_i(x))·Ψ_i(y)
                         + O((AD a²+e)‖y−x‖²).                       (4)

Indeed use u=D(y−x), s=ξ_i(x), and write
F(s,r,u)=r[S(s−u/r)−S(s)]. In the difference F(ξ_j(x),r_j,u)
minus F(s,r_i,u), replacing r_j by r_i costs O(B‖u‖²)
because the linear term in u is independent of r. At radius r_i
view F as a function of p=−∇S(s). It equals p·u+O(‖u‖²)
through two p derivatives. Taylor in p at the i value, with
Ψ_i(y)=∂_p F/D, proves (4). The cancelled first-order dependence
on a in the error matters when A,D are very unequal.

We also use, for ‖p−x‖≤3L and t=8D²L²,

    ∇(G_j−G_i)(p,t)=b_j(x)−b_i(x)+O((a+e)L).                          (5)

The shifted directions change their difference by O(BDL); applying
−∇S additionally costs O(AaDL) in that difference by smoothness.
Replacing both radii by √(r²−t) multiplies each shifted direction
by 1+O(t), with multiplier difference O(Bt). Divide by A.

## 2. Thin families at a bounded number of sizes

Use the size band t₀≤|I|<2t₀ on n labels, q=n/t₀. As in
[trapped slopes §§1–3](trapped-slopes.md), take a maximal family of
traces with pairwise intersection ≤b=⌊t₀/2^18⌋. It suffices to bound
its size by O_ε(q+E): sampling O_ε(q log(2+E/q)) labels and repairing
failed constant-fraction VC nets within the family then hits the band.
Take all labels for bounded t₀.

At each member's witness saturate the b highest hits with weights
1/(2b) and complete with any other b hits of weight 1/(2b), allowing
mixtures. At its own witness each such average beats all averages
from another member by ≥g, by the saturated common-hit argument of
[clipped wins §4](clipped-wins.md). Thus the compact convex sets of
marks x+∇G, with G the averages at t=0, are bounded and separated
by ≥2√g between members. Pay O(√H/d) members with mark diameter
≥d by segment packing, and O(√H/d) with a mark triangle of area
≥d/√H by area.

For each remaining member put r=max{l, mark diameter}, l≤r≤d.
Divide r into O_ε(1) groups u≤r≤U with l≤u≤U≤d and U/u≤M.
All arguments below are per group. In every member find ≥t₀/2
hits whose b_i have diameter O(r), within a strip of width

    O(w),              w=d/(√H u).

If the mark diameter ≥l, take a diameter direction; the triangle
bound gives the width estimate in the normal direction. In each
of these coordinates compare the bottom and top b-subset means
of optional gradients. After removing ≤2b extreme labels per
coordinate the remaining coordinate spread is at most twice
the corresponding mark spread. Discard mandatory labels too.
If mark diameter <l, only diameter control is needed: take any
axes and trim in the same way.

If an l-disk in gradient space holds ≥t₀/4096 hits, handle the
member separately as **concentrated**. Their count is O(q+E):
clip to a bin at label-direction scale l, using query squares
of side c d for small absolute c. The argument of
[clipped wins §§1,2,4](clipped-wins.md) applies since
J l² d²=1 and Wd²≤1. More explicitly the shallow restricted
clips cost O_s(m+√H/d) on m labels, as in §3 below with U=l
and the ordinary win bound. The clips still have size Ω(t₀)
and pairwise intersection ≤b (choose a whole gradient disk
rather than one sub-bin; the count below permits subsets).
Thus the sampling argument there bounds the family itself.
This handles all mark diameters <l, since trimming in two axes
leaves a square of side ≤2l covered by a bounded number
(<100) of l-disks.

Otherwise take as core all hits in the trimmed rectangle in
gradient space. Order along its long axis, breaking ties by
index. Clip to the middle quarter and call the first and last
eighths the two arms. Each has ≥t₀/32 hits for large t₀. Since
w≤α d=o(l), a length-l subinterval there fits in an l-disk;
each clipped i is separated along the axis from either arm by
≥c₀ l. These clips have bounded VC dimension: the disk, rectangle,
projection order with index tie-breaking, and full tests are
fixed-complexity semialgebraic tests on the labels. For instance
clear the positive cap denominator and square after splitting
by sign; fixed-degree polynomial tests lift to fixed-dimensional
linear inequalities on monomials.

## 3. Count restricted clipped signatures by actual witnesses

Use a Bernoulli sample S₀ of labels at rate C/t₀, C a sufficiently
large constant. In expectation a constant fraction of the members
have a nonempty, distinct restricted clip and full restricted size
≤s=8C. This is the unit-distance and Markov argument of
[trapped slopes §3](trapped-slopes.md), using clip size Ω(t₀),
pairwise intersection ≤b and bounded VC dimension. Keep these
members; the same argument works for the concentrated clips.

Use query grid side

    δ=c/(√J U) ∈ [c l,c d]

and within each query square bin the directions ξ_i at a fixed
query representative at side AU. A clip meets O(1) bins since its
gradients have diameter O(U), and displacement to the representative
changes a direction **difference** by O(BDδ)=O(AU). Assign the
whole clip to one such bin and include its constant neighborhood
in the group. On all participating clipped labels there the true
full tests are 3D halfspaces: apply [clipped wins (5)](clipped-wins.md)
at the representative with score error divided by η bounded by

    O((J U²+W)δ²) ≤ O(c²).

Thus the number of distinct retained signatures in that group
is O_s(1) times its participating label count: the full restrictions
on these labels are shallow, and each has ≤2^s subsets. A label
in a query square occurs in O(1) such groups. It suffices to
count incidences of sampled label i with squares containing an
actual query where i is a retained clipped hit. We claim

    O_s(|S₀|+√H/d).                                                    (6)

For concentrated members this follows immediately from the
half-sampled ordinary win count at side c d. We prove the claim
for the thin members.

## 4. One common lift, including the remote witness

Choose one actual witness per incidence. Apply the hierarchy in
[common shrinkage §§2–3](common-shrink.md) separately to each label.
Begin with a maximal δ-separated subset of witnesses (constant
coverage loss), and at L=δ,2δ,… keep a maximal 2L-separated subset
of the current L-separated set. Except O(1) free charges per label,
each removed witness x has witnesses y,z of that label with

    L≤‖y−x‖<2L,       T=‖z−x‖>8192L.

Indeed after the original diameter drops below 16384L in scale
units, only boundedly many removals remain by packing. Use the
larger change coordinate to take a grid cut of spacing L/8
crossing the middle half of [x,y]. The common-lift construction
there gives weights β_v on v=x,y,z with

    β_x,β_y≥1/8,    0≤β_z≤128 L²/T²,    Σβ_v=1,     p=Σβ_v v,

where p lies on the cut, ‖p−x‖≤3L, and the weighted mean of the
points X_v=(Dv,−f_i(v,0)) on sphere i has variance t=8D²L².
This puts the mean exactly on sphere i after subtracting t
from **all squared radii**. Factoring each competitor's power
as in that note gives the following two consequences. Write
h_v=(f_i(v,0)+query_height_v)/(AD)≥g, and G=Σβ_v h_v.

* For every j missing from the three original traces,
  (G_i−G_j)(p,t)≥c₁ G.
* For any j, |(G_i−G_j)(p,t)|≤C₁ Σβ_v |Δ_j(v)|.

The factors converting powers to score differences are uniformly
positive and bounded at all four locations. This is exact and
does not project back to the unshrunk sphere.

On each cut color removals of each same label in O(1) colors so
that within a color their x's are >10L apart, by L-separation.
Their projected positions are then >4L apart. Half-sample S₀
once more, keeping charges for which i survives and all other
sampled hits of the three witnesses are deleted. Each charge
survives with probability ≥2^(−3s). In this common subsample
all surviving i win at p with gap ≥c₁ G. Along the cut, positions
and derivatives both increase: two ordered positions of different
winners with gaps ≥V have product of position and derivative
increments ≥2V by convexity. For the same winner the derivative
increment is at least the position increment by strong convexity.
Thus on a subinterval of length a the count for gaps ≥V is

    O(1+√(a/V))       when V≲L²,                                      (7)

by Cauchy–Schwarz and the bounded derivative range. Use each color
separately. For L>d apply this at V=c₁g on the whole cut;
O(1/L) cuts summed geometrically cost O(√H/d).

## 5. Trapping the short arm

Let L≤d. Charges with G>α L² cost O(1/(√α L)) per cut by (7).
For G≤α L² we have h_x,h_y≤8α L². At x both arms have Ω(t₀)
hits outside the other two traces by the pairwise intersection
bound. Choose on each side those outside both. Take the nearer
median arm in projected distance from i. Retain its nearer half
as choices j, and the farther half of the opposite arm as choices k.
For any such pair the gradient differences along the axis have
opposite signs with lengths b',a' satisfying c₀l≤b'≤a'≤C d,
and transverse errors O(w). Here w≤α L/c since U/u≤M and L≥δ.

For v=y,z write L_v=‖v−x‖. Each of j,k hits x and misses v, hence
its score difference against i increases by at most h_x+h_v.
Use (4), with AD d²+e=O(α) and w=O(α L). After orienting the
strip unit axis n toward j we obtain

    b' n·Ψ_i(v) ≤ h_x+h_v+O(α L_v²),
   −a' n·Ψ_i(v) ≤ h_x+h_v+O(α L_v²).

Since b'≤a' this bounds the absolute change of Δ_j by
O(h_x+h_v+α L_v²). Using Δ_j(x)≥−h_x and Δ_j(y)≤h_y gives
|Δ_j(x)|+|Δ_j(y)|=O(α L²). The z term obeys the same **weighted**
bound β_z |Δ_j(z)|=O(α L²), since β_z h_z≤G and β_z T²≤128 L².
Hence at the common lifted point

    |(G_j−G_i)(p,t)|=O(α L²),     |∂_cut(G_j−G_i)(p,t)|≥c₂ l.          (8)

For the derivative, the y inequalities imply
|n·(y−x)|/‖y−x‖=O(α L/l+L); by (3) and small patches this
is small. The cut is normal to the larger change coordinate,
so n has a component bounded away from zero along the cut.
Use (5), e≲l² and w=o(l) to retain a constant fraction of b'.

Conditionally on the samples so far, take an independent sample
of all labels at rate C/t₀. For each charge, with probability
bounded below it includes some eligible j and at most 16C hits
from the three traces combined, by their sizes and Markov.
On its union with the half-sample at most 16C other scores can
exceed i at p. As in [trapped slopes §5](trapped-slopes.md),
the scores strictly above i, with i or j appended (or trading j
for i if already present), give two sums of the same bounded
positive size within O(α L²) of the maximum sum of that size,
with derivative gap ≥c₂l. Use the same list on the entire cut.

For each such size the maximum sum is convex with bounded slope
range. Its slope increases by Ω(l) in an interval of radius
C₂ α L²/l around p: use the two supporting tangents from the
near-optimal sums and compare secants with the value at p.
The cut can be extended slightly inside the original smooth
chart since α L/l=o(1). A maximal disjoint collection therefore
gives O_s(1/l) intervals of comparable lengths covering all
successful charges. Apply (7) with V=c₁g in each. Taking expectations
over both extra samples bounds the small-G charges per cut by

    O_s( (1+√(H α) L)/l ).

## 6. Sum

There are O(1/L) cuts. Summing the large- and small-G costs over
dyadic δ≤L≤d gives

    O_s(1/(√α l²) + 1/l² + √(H α) log(2J)/l) = O_{s,ε}(√H/d)

by (3). This proves (6). Taking expectations over S₀, adding only
O_ε(1) size groups, repairing, and summing geometrically over
doubling band thresholds proves (1).

Run `python3 -B shrinking_arms.py | diff -u SHRINKING-ARMS-CHECK.txt -`.
The finite checks test scales, Taylor cancellation, remote weighting
and the slope trap. They do not certify the asymptotic theorem.
