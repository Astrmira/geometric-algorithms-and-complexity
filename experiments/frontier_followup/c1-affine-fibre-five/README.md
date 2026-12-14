# Five shared slice controls eliminate the varying-length escape

The [three-copy projection theorem](../c1-parallel-fibre-tensor/README.md)
allows an O(b/a) cost for parallel row lengths a_i∈[a,b],
or loses for arbitrarily many occupied length classes. This
addendum removes that loss entirely for a genuine interval
tensor, without assuming the full interval library.

Let a_i>0 be arbitrary, e one unit direction, and p_i any
base representatives in R³ with positive weights of total W.
Place five copies of i at p_i+j a_i e for j=−1,0,1,2,3.
For each base range A assume balls realizing only these
three profiles on the whole five-copy roster:

1. exactly i∈A at slice j=0 and nowhere else;
2. exactly i∈A at slice j=2 and nowhere else;
3. all three slices j=−1,0,1 of every i∈A; no middle
   slice j=0 of any i∉A.

Profile 3 may take anything at the two other slices or at
the nonmiddle slices of nonmember labels. Radii and centers
may vary arbitrarily. For closed balls enlarge slightly to
preserve each finite trace and make its included labels strict.

**Theorem.** The strong base hitting number at any threshold
k is O(W/k) with an absolute constant, independently of the
distribution and total ratio of a_i. In particular one
single-scale full-log hard base family cannot have this
five-slice parallel affine tensor. The conclusion does
not use a dyadic table, common anchor or a center bound.

## 1. Two singleton controls calibrate the actual lengths

Write z_i=e·p_i and c_j=e·center(B_j) for the two singleton
witnesses of A. Comparing each hit against its two neighbouring
copies gives |c_j−z_i−j a_i|<a_i/2 for j=0,2. Subtract:
```
              a_i < c_2−c_0 < 3a_i     for every i∈A.
```
Thus c_2−c_0 is positive whenever A is nonempty, and the
whole hit roster A uses lengths in an interval of ratio 3.
No additional assumption for missed labels is needed.
In particular A hits at most three dyadic length classes.

For each occupied class [a,2a), use the singleton at j=0
and profile 3 on its labels only. The slab width a in the
linked proof covers hits in at most three slabs, and the
projection discourse uses exactly its positive all-three
and negative middle signs. The resulting cost is linear
at that class threshold. Buy these nets in all classes at
threshold k/3; every k-heavy A has one such heavy class.
Sum class masses, not the number of classes, giving O(W/k).

## 2. Exact robustness to row-specific timing errors

The five sites may instead be
```
              p_i+(j a_i+δ_{ij})e,     |δ_{ij}|≤ρ a_i,
```
for any fixed 0≤ρ<1/2. They need not be an arithmetic
progression and all δ can vary independently. The actual
neighbour bisectors are averages of two adjacent axial
positions, which change from nominal by at most ρ a_i.
Thus each c_j differs from z_i+j a_i by less than
(1/2+ρ)a_i and
```
       (1−2ρ)a_i < c_2−c_0 < (3+2ρ)a_i .
```
For each range, the occupied dyadic length classes are
therefore at most 1+ceil(log₂((3+2ρ)/(1−2ρ))).
In a class [a,2a), the actual central clone has two actual
neighbours at distance ≥(1−2ρ)a on opposite directions.
An all-profile ball taking those neighbours also takes the
two corresponding symmetric virtual sites by convexity.
The singleton itself forces axial height of the actual
middle clone within (1+2ρ)a of its center, by the actual
neighbour bisectors. Thus in this class the projection
proof works with fixed slabs of width (1−2ρ)a and O_ρ(1)
slabs per range. The total is again O_ρ(W/k).
This proof does not require tiny changes relative to the
realizing balls' numerical margins.

## 3. Arbitrary common unsymmetric times

More generally place copies at p_i+t_j a_i e for increasing
common times t_j. Let u<v be two interior times at least
two indices apart, with neighbouring gaps g_u^-,g_u^+
and g_v^-,g_v^+. Assume singleton profiles at both and
an all-profile at u and its two neighbours, with middle
misses as above. Define
```
 λ=v−u−(g_v^-+g_u^+)/2 > 0 ,
 Λ=v−u+(g_v^++g_u^-)/2 .
```
The two inward gaps together are ≤v−u, so λ≥(v−u)/2.
For every hit, a_i λ<c_v−c_u<a_i Λ.
Thus the number of occupied length classes per range is
≤1+ceil(log₂(Λ/λ)). Within each class, choose slab
width a min(g_u^-,g_u^+) around the actual u-copy and
use the virtual symmetric neighbours from convexity.
The singleton u heights span at most
a(g_u^-+g_u^+); hence the slab count is
≤1+ceil((g_u^-+g_u^+)/min(g_u^-,g_u^+)).
Their product bounds the constant multiplying O(W/k).
This states the needed timing shape explicitly; no
uniform constant is asserted for wildly lacunary time arrays.

Finally if the parallel direction e itself varies among
a palette, partition the base into direction classes and
apply the same proofs per direction. If each range hits
at most q distinct directions, class thresholds k/q give
O(qW/k) for the equally spaced or uniformly robust versions,
even when many directions appear globally. Unrestricted
directions are not addressed.

Run python3 -B check.py for exact interval and length-class
controls, including arbitrarily separated row lengths.
