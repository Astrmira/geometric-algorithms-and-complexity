# Multiway contact under common differential splitting: alternating jet-hull chains

This is a local, physical extension of the simultaneous two-label
contact splitting theorem. It resolves a generic many-label
mixed-jet case and gives an exact local run count.

## Theorem

Let p_i be finitely many real polynomials of degree ≤d, and at
a time τ let a set S of h_0≥2 labels have a common expansion
through order m−1, for an integer 1≤m<d:

```
p_i(τ+x)=Q(x)+a_i x^m+b_i x^(m+1)+O(x^(m+2)),   i∈S.
```

Here the common Q has degree at most m−1, all a_i are
pairwise distinct, and the planar jet points (a_i,b_i) have
no three collinear. At τ the labels in S share the envelope
maximum and all outside labels are strictly lower.

Take any monic degree-d polynomial H with d distinct real roots.
Use the common differential operator T_e from the preceding
packet, and put

```
P_k(z)=(k!/d!) H^(d−k)(z),   0≤k≤d.
```

Let z_1<...<z_m be the roots of P_m. Let the upper and
lower convex hull chains of the distinct planar jet points,
ordered from smallest a to largest a, have U and L edges,
respectively, and let h=U+L be their total number of hull
vertices (for a two-point segment, U=L=1 and h=2).

For sufficiently small positive e the entire actual upper
envelope in a fixed sufficiently small neighborhood of τ is
described by alternating traversals of these two hull chains.
At root z_j, traverse the lower chain in increasing a order
if P_m'(z_j)>0, and the upper chain in decreasing a order
if P_m'(z_j)<0. The chains concatenate at their shared
extreme labels; consecutive repetitions are removed.

In particular the exact local run length is

```
m even: 1+(m/2)h;
m odd : 1+((m−1)/2)h+L.
```

The odd formula uses a monic H and the upper-envelope
convention, so the first crossing traverses the lower chain.
For m=2 cubic multiway equal-value-and-slope contacts,
the exact local run length is h+1. Interior jet points
never win in this sufficiently small unfolded neighborhood.
The claim refers to the local envelope, not the entire
real-axis word outside the contact neighborhood.

## 1. First scale

By subtracting the common transformed polynomial T_e Q
from all labels in S, comparisons within S are unchanged.
The outsiders stay strictly dominated in some fixed
neighborhood of τ by continuity, after any sufficiently
small transform.

The exact monomial identity from the operator gives, uniformly
over bounded z intervals,

```
e^(−m) [T_e p_i(τ+e z)−T_e Q(τ+e z)]
   = a_i P_m(z)+e b_i P_(m+1)(z)+O(e²).
```

Every pair has a root of multiplicity exactly m at τ before
the transform, because their a coefficients differ. By the
earlier simultaneous root-splitting theorem, for small e
its transformed difference has exactly m distinct simple roots
in the chosen fixed neighborhood of τ, one near each z_j
on the first e scale. Away from those clusters, the sign of
P_m selects the largest a or the smallest a as unique winner.

## 2. Second scale at a given root

At t=τ+e z_j+e²s, expand the previous exact expression
on a bounded s interval. As P_m(z_j)=0, subtract the
same common transformed term and use the next scale:

```
e^(−m−1) [T_e p_i(τ+e z_j+e²s)−T_e Q(τ+e z_j+e²s)]
  → a_i P_m'(z_j) s + b_i P_(m+1)(z_j).
```

The convergence is uniform on compact s intervals, and the
limiting slopes are pairwise distinct. By Rolle's theorem
P_m has simple roots, and the consecutive polynomials
P_m,P_(m+1) strictly interlace. In particular
P_(m+1)(z_j) is nonzero. Also

```
P_(m+1)'=(m+1)P_m.
```

At z_j the polynomial P_(m+1) is at an interior critical
point between two of its adjacent real roots. Its nonzero
value and its second derivative have opposite signs:
a positive local maximum has negative second derivative,
and a negative local minimum positive second derivative.
The critical point is simple. Hence

```
P_m'(z_j) · P_(m+1)(z_j) < 0.
```

Thus the line envelope at that root is exactly a support
scan of the jet hull. When P_m'(z_j)>0, the b coefficient
is negative: after positive scaling and a positive
reparametrization, maximize a_i s−b_i, which traces the
lower chain from minimum a to maximum a. When P_m'(z_j)<0,
the b coefficient is positive: maximize −a_i s+b_i,
tracing the upper chain from maximum a to minimum a.
No three collinear jet points implies no three distinct
lines concur, so each true line-envelope transition is a
simple crossing of exactly two winners strictly above all
other lines. All hull-chain vertices occur in order.

## 3. Why this is an entire local-word theorem

For every pair i,j∈S, its limiting line difference at the
j-th root cluster has distinct slopes, hence one finite simple
zero in the s coordinate. Choose a single finite R that
contains every such pair intersection on every cluster.
Their signs at −R and +R are strict and opposite. Uniform
convergence ensures one actual root in every pair's second-scale
window. There are m disjoint windows for sufficiently small e.
As each pair has exactly m simple roots in the whole
fixed neighborhood by section 1, there is exactly one
pair root in each cluster and no extra pair root outside them.

Now isolate the finitely many switches of the limiting line
envelope in an s window by disjoint small intervals. On
each such interval its two neighboring winners strictly
dominate all other lines, and this strict dominance persists
for the transformed scores. The single root of their pair
lies there; exactly that actual winner switch occurs.
On the compact portion away from these switch intervals,
the limiting winner is strict and has a uniform positive
gap, so that winner persists. The portions outside all
cluster windows contain no roots of any pair in S and must
retain the appropriate extreme winner label. Outsiders are
strictly dominated throughout the fixed τ neighborhood.

This proves the exact real local envelope word, not merely
a sampled lower subsequence. The cluster line signs follow
one another consistently, since P_m is monic with simple
roots and alternating crossing orientations. Adjacent
chains meet at the same extreme and concatenate. For m
even there are m/2 traversals of each chain; for m odd
the first and last are lower-chain traversals, so lower
is used (m+1)/2 times and upper (m−1)/2 times.
Counting the edges and initial label yields the formula.

The distinct-a and noncollinear-jet assumptions are deliberate.
Equal a values or collinear jet chains can require a
third or later scale involving higher jets; no blanket
conclusion for those degeneracies is asserted here. A full
degree-m contact with m=d has no next jet and the above
two-dimensional hull formula does not apply.

## Independent exact physical controls

For both of the following rational seven-label jet stocks,
take actual polynomials p_i(t)=a_i(t−τ)^m+b_i(t−τ)^(m+1),
τ=2/7, and one outside label equal to constant −100.
All seven labels are genuine tied maxima at τ before
splitting. The first stock is strictly convex:

```
a_i=i, b_i=i²+i³/100, i=0,...,6.
```

All seven points are hull vertices; the lower chain is
0,1,2,3,4,5,6 and the upper chain 0,6.
The second stock has

```
a_i=i,
b=(18,−32,35,45,22,−31,−49).
```

It has lower chain 0,1,6 and upper chain 0,3,4,6;
the hull has five vertices, so the two interior jet points
never appear after splitting. The checker verifies no
three collinear and pairwise distinct secant slopes for
both stocks, to avoid artificial pair-root coincidences.

For each stock, for (d,m)=(3,2),(4,3),(5,4), take H with
consecutive integer roots and rational e=1/10000. Exact
Sturm isolation in the physical window
[τ−(d+2)e,τ+(d+2)e] verifies all m roots of every pair,
no root involving the outsider, and complete separation
of all local roots. It evaluates every actual root cell
with exact rational arithmetic and compares the literal
winner word against the independently constructed upper
and lower monotone hull chains.

The results:

| Jet stock | d,m | Local pair roots | Literal local word | Length |
|---|---|---:|---|---:|
| convex, h=7 |3,2|42|GABCDEFG|8|
| convex, h=7 |4,3|63|ABCDEFGABCDEFG|14|
| convex, h=7 |5,4|84|GABCDEFGABCDEFG|15|
| two chains, h=5 |3,2|42|GEDABG|6|
| two chains, h=5 |4,3|63|ABGEDABG|8|
| two chains, h=5 |5,4|84|GEDABGEDABG|11|

All 378 isolated local pair roots and 384 root cells
in these six physical controls agree with the exact law.
Run `python check.py`. This provides a reusable
convex-geometric unfolding tool for polynomial envelopes;
it is not a universal cubic realizability theorem or a
general asymptotic DS3 bound.
