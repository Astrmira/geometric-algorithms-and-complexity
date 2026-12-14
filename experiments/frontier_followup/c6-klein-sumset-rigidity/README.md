# Additive rigidity in the Klein-four branch

Use the full three-column modular ball menu over p=2n+1 prime ≥5.
Suppose its Euclidean menu symmetry group is Klein four. Under the
normalization below, after a **single common multiplication** of the
field labels the endpoint coordinates for i=1,…,n necessarily satisfy

    x_i>0,      sign(y_i)=sign(z_i)=(−1)^i,      z_0>0.

This is not a restriction imposed as an ansatz: the arithmetic interval
and alternating signs are forced even when the sites are otherwise free.
No conclusion here for cyclic four, smaller symmetry or existence.

## Normalization and sign constraints

From the column-cycle exclusion and half-turn cap, the column kernel
is a half-turn about the Z axis. One swapping involution fixes the
third column pointwise and is a half-turn about the perpendicular X
axis. Use their common origin and shift each column by its fixed label.
In the zero-sum Latin coordinates write the labels in the exchanged
columns as i,j, and use −2k for the third column. Thus a query selects

    A_i=(x_i,y_i,z_i), B_j=(x_j,−y_j,−z_j), C_k=(c_k,0,0),
    k=(i+j)/2,    A_{−i}=(−x_i,−y_i,z_i), c_{−k}=−c_k.

In particular x_0=y_0=c_0=0 and we can orient Z so z_0>0.
For nonzero i, y_i≠0 since A_i differs from B_{−i}. A ball selecting
A_i,B_i,C_i can be averaged with its X half-turn via the monic
squared-distance residual. Its axial center must prefer C_i over C_{−i}
and A_i over A_{−i}; hence sign x_i=sign c_i≠0.

Put I={i:x_i>0}, J=I∪{0}. Thus I and −I partition the nonzero labels.
For i,j in J with k not in J, the center (v,w,u) has v<0 by comparing
C_k,C_{−k}. If i≠0 the preference for A_i over A_{−i} and B_{−i} gives

    w y_i>−v x_i>0,   u z_i>−v x_i>0.

Indeed the compared sites have equal norms, and neither is selected
since j≠−i. For i=0, preference for A_0 over B_0 still gives u z_0>0.
Likewise u z_j<0, and w y_j<0 if j≠0. Thus such a pair must have
opposite Z signs and, when both nonzero, opposite Y signs.

## The sumset step

Partition J into P,Q by positive and negative Z sign, assigning zeros
arbitrarily. Then 0∈P. With 2· denoting dilation, the last comparison
and skewness give

    P+P ⊆ 2·J,     Q+Q ⊆ 2·I.

The second inclusion uses 0∉Q+Q. Cauchy–Davenport gives the upper
bounds floor((n+2)/2) and floor((n+1)/2) on their respective sizes;
these sum to |J|, so both are tight. In particular no z_i vanishes,
since one could change the assignment. For n even, P+P=2·J with
size 2|P|−1. For n odd, Q+Q=2·I with size 2|Q|−1. Each active summand
has ≥2 elements and its sumset has size ≤p−2. Vosper's inverse theorem
therefore makes J (even case) or I (odd case) an arithmetic progression.
See the [formalized Cauchy–Davenport and Vosper theorems](https://isa-afp.org/entries/Cauchy_Davenport_Vosper.html).

Normalize the step to one. J cannot contain 0 in the interior of an
interval since it would contain ±1. If I is the interval, it and −I
partition the path 1,…,p−1 into two consecutive blocks, 0 excluded.
Either way, possibly reversing the step, I={1,…,n}. For 0≤i,j≤n,
the midpoint falls outside J exactly when i+j is odd, since the
representative is then (p+i+j)/2. All opposite-parity pairs therefore
have opposite Z signs; the same holds in Y on 1,…,n. Orient Y to
obtain the stated form.

Run python3 check.py for exhaustive skew-set and coloring checks p≤23
and parity controls up to p≤199. These test the necessary conditions,
not the existence of a Euclidean layout.
