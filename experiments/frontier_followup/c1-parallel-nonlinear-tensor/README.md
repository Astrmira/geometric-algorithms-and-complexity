# Arbitrary nonlinear parallel fibres cannot tensor a full logarithm

Let there be n base labels of positive weights with total W.
Fix one direction e. Label i has M ≥ 5 copies on its own
line parallel to e, with arbitrary strictly ordered heights
```
                 z_{i,0}<z_{i,1}<...<z_{i,M−1}.
```
The projection p_i onto e^⊥ is fixed for the label. Heights,
gaps, spans and their dependence on i are unrestricted.
Consider any finite family of base ranges A with these
ball-trace profiles on the same copy packing:

* for every internal index j=1,…,M−2, one **singleton
  profile** selects exactly the j-th copies of members of A;
* one **broad profile** selects both extreme copies of
  each member of A and **none** of the copies of nonmembers.
  It may take any intervening copies of members (in fact
  convexity automatically includes them here).

For M≥C log(n+1) with a sufficiently large absolute C the
base strong hitting number obeys
```
 τ(k) = O((W/k) · [1 + log(n+1)/log(M/(C₀ log(n+1)))]).
```
Here C₀ is an absolute constant and choose C≥2C₀. In particular
if M≥n^η for fixed η>0 this is **O_η(W/k)**, with
no upper bound on M. This rules out an arbitrary nonaffine
but parallel interval tensor of any full-log hard base
roster, in the regime of polynomially many shared ordered
positions. It does not impose the bounded lengths, near
affinity or bounded centers of the earlier
[three-copy](../c1-parallel-fibre-tensor/README.md) and
[five-copy](../c1-affine-fibre-five/README.md) results;
it instead requires many singleton controls. No restriction
on existence or arrangement of other ball traces is assumed.

For closed balls enlarge finitely many witness radii
slightly to make all included copies strictly interior,
preserving every listed profile. We use open balls below.

## 1. Two hits have height CDFs agreeing to two copies

Write F_i(t)=#{j:z_{i,j}≤t}, and define
d(i,l)=sup_t |F_i(t)−F_l(t)|, a pseudometric on labels.
The actual singleton ball at internal index j, with center
height c, strictly takes the j-th copy of every i∈A and
misses its two neighbours. Comparison on its vertical line
forces
```
                  z_{i,j−1}<c<z_{i,j+1}.
```
Consequently any i,l∈A have z_{l,j−1}<z_{i,j+1}
for every internal j, and conversely. If F_i(t)=m≥3,
choose j=m−2, within 1,…,M−2. Then
z_{l,m−3}<z_{i,m−1}≤t, so F_l(t)≥m−2.
The case m≤2 is automatic. By symmetry, A has
d-diameter at most 2. Ties between *different* fibres
do not affect any comparison.

## 2. Each small CDF cluster has exact disk traces

Fix a cluster of d-diameter ≤Δ=M/12 and one reference
label j in it. Choose fixed heights a=z_{j,floor(M/3)}
and b=z_{j,ceil(2M/3)−1}. For large M, every cluster label
has a clone in (a,b], because
F_i(b)−F_i(a)≥ceil(2M/3)−1−floor(M/3)−2Δ>0.
Also F_i(a)≥2 and F_i(b)≤M−1, so its extreme clones
strictly straddle [a,b]. Choose one actual clone in
(a,b] per label once for all ranges; it has the
same projection p_i as all other clones on that fibre.

For any base range use its broad ball, of center C
and radius R. At a cluster hit, both virtual points
with projection p_i at heights a and b are inside
by convexity. At a miss the chosen actual clone is
outside. Hence the planar disk of center π(C) and
squared radius
```
              R² − max{(e·C−a)²,(e·C−b)²}
```
has exactly A's trace on this cluster. For hits use
the farther virtual point. For misses any chosen
height in [a,b] has squared axial distance at most
that maximum, making membership in the projected
disk impossible. A nonpositive squared radius gives
an empty disk. Coincident projections can be pooled
by weight and lifted back to any actual label in
the pool, because membership within each cluster is
exactly the disk trace.

Thus the base ranges restricted to any Δ-cluster have
linear weighted strong nets. The classical disk input
again follows by planar paraboloid lift from
[Har-Peled et al., ε-Nets for Halfspaces Revisited](https://sarielhp.org/p/14/enet/enet.pdf).

## 3. Simultaneously keep all ranges in whole clusters

Independently pick a real radius ρ uniform on
[Δ/4,Δ/2] and a uniform permutation of all n labels.
Assign each label to the first center at d-distance ≤ρ,
creating clusters of diameter at most Δ. Fix any
nonempty subset A with diameter ≤g (initially g=2)
and a label x∈A, and write N_x(r)=#{i:d(x,i)≤r}.
If the first permuted label in the outer ball
B_d(x,ρ+g) lies in the inner ball B_d(x,ρ−g), it
covers all A before any eligible different center.
Conditional split probability is therefore at most
```
   1 − N_x(ρ−g)/N_x(ρ+g)
       ≤ ln N_x(ρ+g) − ln N_x(ρ−g).
```
For g≤Δ/4 the counts in the denominator and numerator
are positive. Integrate over ρ; the shifted integrals
cancel apart from two edge strips of length 2g, whose
difference is at most 2g ln(n+1). Hence the split
probability is at most 8g ln(n+1)/Δ.
The calculation needs no doubling or density assumption
and is valid for a pseudometric.

A single fixed singleton slice realizes every base
range by balls on n input positions, so the number
of distinct base ranges is at most (n+1)^5 (the weak
VC bound 5 from the three-dimensional paraboloid
lift suffices). With
```
 p = C₀ ln(n+1)/M ≤ 1/2,
 q = ceil(6 ln(n+1)/ln(1/p)),
```
where C₀≥192, draw q partitions independently. The
probability of any range being split in all q is at
most (n+1)^5 p^q<1. Fix a successful collection.
In each partition build a planar-disk net at threshold
k on each cluster (skipping light clusters), at total
cost O(W/k) per partition. Every k-heavy A is
preserved whole in one cluster of at least one
partition and hence hit there. This proves the bound.
The only use of randomization is to prove existence
of these finitely many partitions; everything about the
projection is exact.

### A partial singleton extension

It is sufficient that all ranges have a fixed common
subset of M effective controlled singleton indices,
with the same broad profile; discard other copies
and use the argument on these effective positions.
Alternatively allow the controlled indices to differ
per range, provided every consecutive g internal
indices contain a singleton control. Assume g≤M/96.
If F_i(t)=m≥g+2, choose a controlled
j∈[m−g−1,m−2], a full block of g internal indices.
Then F_l(t)≥j≥m−g−1. Thus the diameter is ≤g+1.
The same partition proof uses p=O(g ln(n+1)/M).
There are at most (n+1)^5 distinct ranges even when the
controlled indices vary: by convexity, the broad profile
contains every copy of each member and no copy of any
nonmember, so its restriction to any one fixed slice
realizes all base ranges. The same numerator O(ln(n+1))
in q therefore applies. In particular the conclusion
remains linear if M/g≥n^η for fixed η>0.
These expansions are through actual controlled
profiles, not interpolation of nominal height
labels. Five arbitrary singleton controls alone do
not yield the effective polynomial M hypothesis.

Run `check.py` for exact finite interleaving/CDF
controls, cluster projection and finite-metric
one-partition split bounds. The result concerns the
base of a tensor family, not arbitrary free 3D-ball
traces or a curved/nonparallel tensor.
