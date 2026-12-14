# A three-dimensional obstruction to a common interval fibre product

A natural attempt at one common hard multiscale sample is to
tensor any single-scale logarithmically hard base roster with
a long ordered fibre: put copies of every base label at all
fibre positions, and ask for each base range and any interval
of copies. Disjoint fibre intervals of different lengths
would each inherit the original transversal demand on the
**same** point cloud. This note shows a real geometric
obstruction without any dyadic, shift or address assumptions.

Let base representatives p_i∈R³ have arbitrary positive
weights with total W. Fix v≠0. Place the three copies of
label i at p_i−v,p_i,p_i+v. Consider any family of subsets A
of the base labels such that there are two open balls, of
arbitrary centers and radii, with these traces on the copies:

* the first selects exactly the middle copies p_i for i∈A,
  and no other copies;
* the second selects exactly **all three** copies for i∈A,
  and no other copies.

Then the strong weighted hitting number of this base family
at any threshold k>0 is **O(W/k)**. In particular no
single-threshold base family requiring Ω((W/k)log(W/k))
can have this parallel three-copy realization for unbounded
W/k. The theorem needs only those two trace profiles per
range, not all clone intervals, and does not assume an
extra common marker or slack on the excluded copies.
For originally closed balls, increase each radius slightly,
preserving the finite trace and making all included sites
strictly interior. Thus the same conclusion holds there.

## 1. Localization and exact projection

Write e=v/||v||, a=||v|| and z_i=e·p_i. For any i in A,
the first ball contains p_i but misses p_i±v, so p_i is
strictly closer to its center c than either lateral copy.
The squared-distance comparisons give |e·c−z_i|<a/2.
Thus the heights of all hits lie in an interval of length a.
Partition the entire base set into fixed half-open slabs J
of width a on the e axis. Then each A meets at most two
slabs, irrespective of how many are occupied overall.

For any such slab consider the second ball, center C,
radius R, and put d_J=dist(e·C, closure(J)).
Orthogonal projection onto e^⊥ gives a disk with center
π(C) and squared radius R²−(a+d_J)² (empty if nonpositive).
On the base labels in that slab its trace is **exactly** A:

* For a hit p_i the farther of its two lateral copies
  has axial distance a+|z_i−e·C|≥a+d_J. Since it
  lies strictly in the ball, π(p_i) lies in the disk.
* For a miss p_i its middle copy is excluded and
  |z_i−e·C|≤a+d_J. If π(p_i) were in the disk,
  its middle copy would be in the ball, contradiction.

Height ties and equality of projected positions do not
invalidate strict inclusion/exclusion. Use linear weighted
planar-disk nets in each slab at mass k/2, then lift each
selected projected point to one of its original labels in
that slab. Any disk includes all labels projecting there,
so ties can first be pooled by weight. Each heavy A has
mass at least k/2 in one slab. Summing slab costs gives
O(W/k); skip slabs of total weight <k/2. The linear net
input also follows from the 3D halfspace theorem by the
planar paraboloid lift; see [Har-Peled et al.,
ε-Nets for Halfspaces Revisited](https://sarielhp.org/p/14/enet/enet.pdf).
The weighted version follows from rational replication and
finite rounding (or directly from the measure version;
using half the target threshold absorbs any rounding).
See also [Matoušek's author-maintained corrected list](https://kam.mff.cuni.cz/~matousek/oldpaps.html)
for the original spread/halfspace net paper.

The displacements can instead be **row-specific symmetric
lengths** a_i∈[a,b], all on the same unit direction e.
The singleton comparison gives |e·c−z_i|<a_i/2≤b/2;
use the same fixed slabs of width a. For a hit the farther
lateral copy in the all-three ball is at axial distance
a_i+|z_i−e·C|≥a+d_J, so the projection disk is unchanged.
There are at most L=1+ceil(b/a) slabs per query, giving
O(LW/k). For unbounded length ratios partition the positive
a_i into their occupied dyadic classes, with masses W_j.
Each class has an absolute-constant linear bound on its
restriction. Assign the class threshold
k_j=k sqrt(W_j)/(Σ_h sqrt(W_h)); some nonempty class
contributes at least its assigned threshold to every heavy
range. The summed cost is
```
 O((Σ_j sqrt(W_j))²/k) ≤ O(number of occupied classes · W/k).
```
This is not a ratio-independent upper bound when mass uses
arbitrarily many length classes.

## 2. Any common fixed offset stencil straddling the middle

Let V be any finite common set of offsets, including zero,
such that 0 is in the relative interior of conv(V), with
positive affine dimension. Place p_i+w for w∈V at label i.
Assume the same singleton-middle and all-offset profiles,
with no extra requirement on partial profiles. Choose v≠0
and convex combinations of offsets with means +v and −v.
Write S_+,S_− for the respective weighted averages of
||w||². Since 0 is a relative interior point such choices
exist in its linear span; the combinations can use nonzero
offsets only by first deleting 0 before taking the hull.

In the singleton ball, for any nonzero w and hit i,
2(c−p_i)·w<||w||². Averaging gives
```
   −S_-/(2a) < e·c−z_i < S_+/(2a).
```
In the second ball a hit i gives p_i±v strictly inside
by convexity, and a miss p_i still excludes its middle
copy. The exact slab projection continues to hold. The
height localization now intersects at most
L=1+ceil((S_++S_-)/(2a²)) slabs, so τ(k)=O(LW/k).
In particular every fixed such stencil admits only a
linear base hitting number as the instance size grows.
For Q different common stencils assigned to different
base labels, first partition labels by their stencil;
the same argument gives O(Q L_max W/k) by testing each
class at threshold k/Q. A one-sided offset stencil in
which zero is an extreme point is not covered.

## 3. Quantitative nonparallel robustness

The same linear conclusion holds with actual lateral
positions p_i+w_i^+ and p_i−w_i^−, when for some common
v=a e we have
```
   ||w_i^±−v|| ≤ min(a/16, a²/(16M)),
```
where M≥max ||C−p_i|| over **both** types of actual
witness centers C and all base labels. Take any M>0
satisfying this inequality; radii are unrestricted.
In particular this allows different positive and negative
lateral displacements and does not assume incidence margins.

For the singleton of a hit, the two comparisons give
±2(c−p_i)·w_i^±<||w_i^±||². Transfer the dot products
to v at cost ≤a²/8, and use ||w_i^±||≤17a/16.
Thus |e·c−z_i|< a[(17/16)²+1/8]/2. This interval of
possible heights has width <1.26a and meets at most
four fixed slabs of width a/2.

For the all-offset ball, choose the sign of the lateral
site that increases the dot product for ideal displacement
±v. Its squared distance from C is at least
```
   ||p_i−C||² +(15a/16)² − a²/8 +2a|z_i−e·C|
       ≥ ||π(p_i−C)||²+(a/2+|z_i−e·C|)² .
```
Now use the same projection disk with slab width a/2.
Misses still exclude their unperturbed middle site.
The argument with k/4 proves O(W/k), with an absolute
constant not depending on the number of fibres. The
center bound is genuine; an arbitrarily far test center
can amplify small rotations and is not covered here.

## 4. Meaning for the unrestricted problem

With m base labels, M_f clones and a base lower bound
Ω(m) for hits of depth Θ(log m), an exact interval tensor
would force Ω((mM_f/k)log m) for k≈b log m: partition
the fibre into disjoint b-label intervals, use queries
supported on one interval and project selected labels to
the base. Choosing m,M_f=N^Ω(1) would cover a polynomial
band (and balanced replications handle integer rounding).
But as soon as those fibre positions contain a common
centered three-offset stencil and the interval library
includes its middle-only and all-three tests after
restriction, this precise natural construction mechanism
is impossible in 3D by §1. It is still open here whether
a nontranslational tensor, curved one-sided stencils, or
a partly coupled interval roster can achieve such reuse.
No upper bound for arbitrary free 3D point clouds is implied.

Run python3 -B check.py for exact squared-distance and
slab projection checks, including unequal stencil offsets,
one nonparallel finite control, and an equality boundary.
